import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: { target_type?: string; target_id?: string; delta?: number };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const target_type = String(payload.target_type ?? "");
  const target_id = String(payload.target_id ?? "");
  const delta = payload.delta === -1 ? -1 : 1;

  if (!target_type || !target_id) {
    return NextResponse.json({ error: "Invalid like" }, { status: 400 });
  }

  const db = getSupabaseAdmin();
  if (db) {
    try {
      if (delta > 0) {
        await db.from("likes").insert({ target_type, target_id });
      }
    } catch {
      /* best-effort */
    }
  }

  return NextResponse.json({ ok: true });
}
