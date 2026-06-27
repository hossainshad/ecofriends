import "server-only";
import { createClient } from "@supabase/supabase-js";

// Uses the SECRET key — bypasses RLS. Never import this into a client component.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
  { auth: { persistSession: false } }
);