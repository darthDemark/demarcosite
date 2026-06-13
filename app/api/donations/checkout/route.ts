import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { env } from "@/lib/env";

export const runtime = "nodejs";

const MIN_CENTS = 100; // $1
const MAX_CENTS = 1_000_000; // $10,000

export async function POST(request: Request) {
  let payload: { amount_cents?: number; message?: string; name?: string };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const amount = Math.round(Number(payload.amount_cents ?? 0));
  if (!Number.isFinite(amount) || amount < MIN_CENTS || amount > MAX_CENTS) {
    return NextResponse.json(
      { error: "Please choose an amount between $1 and $10,000." },
      { status: 400 },
    );
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        error: "not_configured",
        message:
          "Donations are not yet configured for this environment. Add Stripe keys to enable checkout.",
      },
      { status: 503 },
    );
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: amount,
            product_data: {
              name: "Tip Heron Demarco",
              description: "Support the work — Dangerous Ink",
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        supporter_name: (payload.name ?? "").slice(0, 80),
        message: (payload.message ?? "").slice(0, 280),
      },
      success_url: `${env.siteUrl}/support?status=success`,
      cancel_url: `${env.siteUrl}/support?status=cancelled`,
    });

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Unable to start checkout. Please try again." },
      { status: 500 },
    );
  }
}
