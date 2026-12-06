import { createClient } from '@supabase/supabase-js';

// Browser client. Only the publishable key is used here, never the secret key.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.warn('Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in client/.env');
}

export const supabase = createClient(url || 'http://localhost', key || 'missing-key');
