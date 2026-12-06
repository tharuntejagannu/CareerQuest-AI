// Creates the applications table, its stage check and RLS policies.
// Runs migrations/001_init.sql over a direct Postgres connection (DATABASE_URL),
// because table changes cannot go through the Supabase REST API.
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const { requireEnv } = require('./lib/env');

async function migrate() {
  if (!process.env.DATABASE_URL) {
    console.error(
      'ERROR: DATABASE_URL is not set. Find it in Supabase: Settings -> Database -> Connection string -> URI (Session mode, port 5432).'
    );
    process.exit(1);
  }
  const sql = fs.readFileSync(path.join(__dirname, 'migrations', '001_init.sql'), 'utf8');
  const client = new Client({
    // An sslmode in the URL would override the ssl option below, so drop it.
    connectionString: process.env.DATABASE_URL.replace(/[?&]sslmode=[^&]*/g, ''),
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  try {
    await client.query(sql);
    console.log('Migration complete: applications table and RLS policies are in place.');
  } finally {
    await client.end();
  }
}

module.exports = { migrate };

if (require.main === module) {
  requireEnv(['DATABASE_URL']);
  migrate().catch((err) => {
    console.error('Migration failed:', err.message);
    process.exit(1);
  });
}
