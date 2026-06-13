import Stripe from "stripe";
import { env, isStripeConfigured } from "@/lib/env";

let stripeClient: Stripe | null = null;

/**
 * Returns a configured Stripe client, or null when no secret key is present.
 * API routes must handle the null case and respond with a friendly message.
 */
export function getStripe(): Stripe | null {
  if (!isStripeConfigured()) return null;
  if (stripeClient) return stripeClient;
  stripeClient = new Stripe(env.stripeSecretKey, {
    apiVersion: "2025-02-24.acacia",
    appInfo: { name: "Dangerous Ink", version: "1.0.0" },
  });
  return stripeClient;
}

export { isStripeConfigured };
