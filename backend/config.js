const fs = require('fs');
const path = require('path');

function loadDotEnv() {
  const envPaths = [
    path.resolve(process.cwd(), '.env'),
    path.resolve(__dirname, '..', '.env'),
    path.resolve(__dirname, '.env'),
  ];

  for (const envPath of envPaths) {
    if (!fs.existsSync(envPath)) continue;
    const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIdx = line.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
    break;
  }
}

function getConfig(overrides = {}) {
  loadDotEnv();
  const env = { ...process.env, ...overrides };

  const port = Number(overrides.port ?? env.PORT ?? 5000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error('PORT must be a valid TCP port number.');
  }

  const databaseUrl = overrides.databaseUrl ?? env.DATABASE_URL;
  const appPassword = overrides.appPassword ?? env.APP_PASSWORD;
  const sessionSecret = overrides.sessionSecret ?? env.SESSION_SECRET;
  const nodeEnv = overrides.nodeEnv ?? env.NODE_ENV ?? 'development';

  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is required.');
  }
  if (!appPassword) {
    throw new Error('APP_PASSWORD environment variable is required.');
  }
  if (!sessionSecret || sessionSecret.length < 16) {
    throw new Error('SESSION_SECRET environment variable is required (at least 16 characters).');
  }

  return {
    port,
    databaseUrl,
    appPassword,
    sessionSecret,
    nodeEnv,
    isProduction: nodeEnv === 'production',
  };
}

module.exports = { getConfig, loadDotEnv };
