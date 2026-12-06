// Supabase clients.
// - userClient(token): publishable key + the user's own access token, so
//   row-level security applies. Used by the API routes.
// - adminClient(): secret key, bypasses RLS. Used ONLY by seed.js.
const { createClient } = require('@supabase/supabase-js');

const authOptions = { persistSession: false, autoRefreshToken: false };

function userClient(token) {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_PUBLISHABLE_KEY, {
    auth: authOptions,
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
}

function publicClient() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_PUBLISHABLE_KEY, {
    auth: authOptions,
  });
}

function adminClient() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
    auth: authOptions,
  });
}

module.exports = { userClient, publicClient, adminClient };
