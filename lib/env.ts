/**
 * Centralized, typed environment access.
 *
 * Reading env through this module guarantees we never throw at import time
 * when a value is missing — instead we expose helpers so features can degrade
 * gracefully (the platform must boot with an empty `.env`).
 */

export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  stripePublishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  adminPassword: process.env.ADMIN_PASSWORD ?? "",
} as const;

export const isSupabaseConfigured = (): boolean =>
  Boolean(env.supabaseUrl && env.supabaseAnonKey);

export const isSupabaseAdminConfigured = (): boolean =>
  Boolean(env.supabaseUrl && env.supabaseServiceRoleKey);

export const isStripeConfigured = (): boolean => Boolean(env.stripeSecretKey);

export const isStripePublicConfigured = (): boolean =>
  Boolean(env.stripePublishableKey);
