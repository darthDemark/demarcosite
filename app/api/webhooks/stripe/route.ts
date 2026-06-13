import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { env } from "@/lib/env";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe || !env.stripeWebhookSecret) {
    return NextResponse.json({ received: true, configured: false });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const raw = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      raw,
      signature,
      env.stripeWebhookSecret,
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const db = getSupabaseAdmin();
    if (db) {
      try {
        await db.from("donations").insert({
          amount_cents: session.amount_total ?? 0,
          currency: session.currency ?? "usd",
          supporter_name: session.metadata?.supporter_name || null,
          message: session.metadata?.message || null,
          status: "succeeded",
          stripe_session_id: session.id,
        });
        await db
          .from("analytics_events")
          .insert({ event_type: "donation", target_id: session.id });
      } catch {
        /* best-effort */
      }
    }
  }

  return NextResponse.json({ received: true });
}
