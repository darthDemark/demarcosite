import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, isSupabaseConfigured, isSupabaseAdminConfigured } from "@/lib/env";

/**
 * Server-side anon client (read-mostly). Returns null when not configured.
 */
export function getSupabaseServer(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Service-role client for privileged writes (admin, webhooks).
 * Returns null when the service role key is not configured.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured()) return null;
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export { isSupabaseConfigured, isSupabaseAdminConfigured };
