// Loads the project-root .env (one level up), falling back to server/.env.
// Exits with a clear message if a required key is missing. Never prints values.
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

const rootEnv = path.join(__dirname, '..', '..', '.env');
const serverEnv = path.join(__dirname, '..', '.env');
if (fs.existsSync(rootEnv)) dotenv.config({ path: rootEnv, quiet: true });
if (fs.existsSync(serverEnv)) dotenv.config({ path: serverEnv, quiet: true });

// SUPABASE_URL should look like https://<project-ref>.supabase.co. If a
// dashboard link was pasted instead (.../dashboard/project/<ref>/...),
// derive the API URL from it so the app still runs.
if (process.env.SUPABASE_URL) {
  let url = process.env.SUPABASE_URL.trim();
  const dash = url.match(/\/project\/([a-z0-9]+)/i);
  if (dash && !/\.supabase\.co/i.test(url)) {
    url = `https://${dash[1]}.supabase.co`;
    console.warn('WARNING: SUPABASE_URL in .env is a dashboard link; using https://<project-ref>.supabase.co instead. Please fix .env.');
  }
  process.env.SUPABASE_URL = url.replace(/\/+$/, '');
}

function requireEnv(keys) {
  const missing = keys.filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(
      `ERROR: missing ${missing.join(', ')} in .env. Copy .env.example to .env at the project root and fill in your Supabase credentials.`
    );
    process.exit(1);
  }
}

module.exports = { requireEnv };
