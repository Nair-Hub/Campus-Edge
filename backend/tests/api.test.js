const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server');
const { initDatabase } = require('../db');
const { seed } = require('../seed');

test('Auth, validation, and /healthz work end-to-end', async () => {
  await initDatabase();
  await seed();

  const { server } = createApp({
    port: 0,
    appPassword: 'test-password-123',
    sessionSecret: 'test-session-secret-0123456789abcdef',
    nodeEnv: 'test',
  });

  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const baseUrl = `http://localhost:${port}`;

  try {
    const health = await fetch(`${baseUrl}/healthz`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'ok' });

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
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
