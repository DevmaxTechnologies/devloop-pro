
const SUPABASE_URL = "https://eivszgwwcxkucjkiuztw.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_03V5Jwj6KcT5ysWB26MMLg_9PBS2kQO";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

window.devloopSupabase = supabaseClient;
