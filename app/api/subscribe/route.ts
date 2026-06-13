import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const db = getSupabaseAdmin();
  if (db) {
    try {
      await db.from("email_subscribers").upsert(
        { email },
        { onConflict: "email", ignoreDuplicates: true },
      );
      await db
        .from("analytics_events")
        .insert({ event_type: "subscribe", target_id: null });
    } catch {
      // Persisted best-effort; still report success so the gate never blocks.
    }
  }

  return NextResponse.json({ ok: true });
}
