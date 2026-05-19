import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://cwkjeoguwdjuopfkzefi.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_H3OsU1BSUpmgOcy4sV3AsA_AoUzc7Xp';

export const supabase = createClient(supabaseUrl, supabaseKey);
