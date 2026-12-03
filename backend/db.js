const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const schemaPath = path.resolve(__dirname, 'schema.sql');

function createPool(databaseUrl) {
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to create a PostgreSQL pool.');
  }

  const useSsl =
    databaseUrl.includes('sslmode=require') ||
    process.env.PGSSLMODE === 'require' ||
    process.env.DATABASE_SSL === 'true';

  return new Pool({
    connectionString: databaseUrl,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  });
}

async function runMigrations(pool) {
  const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
  await pool.query(schemaSql);
}

module.exports = {
  createPool,
  runMigrations,
};
