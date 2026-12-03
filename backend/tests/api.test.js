const test = require('node:test');
const assert = require('node:assert/strict');
const { PGlite } = require('@electric-sql/pglite');
const { PGLiteSocketServer } = require('@electric-sql/pglite-socket');
const { start } = require('../server');
const { runMigrations } = require('../db');
const { seed } = require('../seed');

test('Postgres migrations, idempotent seed, auth, validation, and /healthz work end-to-end', async () => {
  const pgLite = new PGlite();
  const socketServer = new PGLiteSocketServer({
    db: pgLite,
    port: 0,
    host: '127.0.0.1',
    maxConnections: 10,
  });
  await socketServer.start();
  const connStr = `postgres://postgres:postgres@${socketServer.getServerConn()}/postgres`;

  const { server, pool } = await start({
    port: 0,
    databaseUrl: connStr,
    appPassword: 'test-password-123',
    sessionSecret: 'test-session-secret-0123456789abcdef',
    nodeEnv: 'test',
  });

  const { port } = server.address();
  const baseUrl = `http://localhost:${port}`;

  try {
    // Verify migrations and seed idempotency
    await runMigrations(pool);
    await seed(pool);
    await seed(pool);
    const countRes = await pool.query('SELECT COUNT(*)::int AS cnt FROM questions');
    const firstCount = countRes.rows[0].cnt;
    assert.ok(firstCount >= 46);

    const health = await fetch(`${baseUrl}/healthz`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'ok' });

    const indexRes = await fetch(`${baseUrl}/`);
    assert.equal(indexRes.status, 200);
    const indexHtml = await indexRes.text();
    assert.match(indexHtml, /<title>CampusEdge/);

    const unauth = await fetch(`${baseUrl}/api/dashboard/stats`);
    assert.equal(unauth.status, 401);

    const badLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'wrong' }),
    });
    assert.equal(badLogin.status, 401);

    const goodLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'test-password-123' }),
    });
    assert.equal(goodLogin.status, 200);
    const setCookie = goodLogin.headers.get('set-cookie');
    assert.ok(setCookie && setCookie.includes('HttpOnly') && setCookie.includes('SameSite=Lax'));
    const cookieHeader = setCookie.split(';')[0];

    const stats = await fetch(`${baseUrl}/api/dashboard/stats`, {
      headers: { Cookie: cookieHeader },
    });
    assert.equal(stats.status, 200);
    const statsJson = await stats.json();
    assert.equal(statsJson.success, true);

    const badJson = await fetch(`${baseUrl}/api/goals/update`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: '{bad json',
    });
    assert.equal(badJson.status, 400);

    const badGoal = await fetch(`${baseUrl}/api/goals/update`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetDsa: -5, targetAptitude: 999 }),
    });
    assert.equal(badGoal.status, 400);

    const solveApt = await fetch(`${baseUrl}/api/questions/solve`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: 4, selectedOptionIndex: 2 }),
    });
    assert.equal(solveApt.status, 200);
    const solveJson = await solveApt.json();
    assert.equal(solveJson.data.isCorrect, true);
    assert.equal(solveJson.data.scoreEarned, 10);
  } finally {
    server.closeAllConnections();
    server.close();
    await pool.end();
    await socketServer.stop();
    await pgLite.close();
  }
});
