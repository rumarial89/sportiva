
const SUPABASE_URL = 'https://lgvzmtmscfvzlyqukbeb.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_Vo6x3DZtmYFWmzL5v416sw_0SlR41X7';

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  }
);
