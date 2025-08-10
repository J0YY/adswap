import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string;

if (!supabaseUrl || !serviceRoleKey) {
  console.warn(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY for server-side Supabase client.",
  );
}

export const supabaseAdmin = createClient(supabaseUrl || "", serviceRoleKey || "", {
  auth: { persistSession: false, autoRefreshToken: false },
});

export default supabaseAdmin;


