import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { AnalyticsEventType } from "@/lib/types";

export const runtime = "nodejs";

const VALID: AnalyticsEventType[] = [
  "album_play",
  "song_play",
  "song_complete",
  "song_skip",
  "video_view",
  "photo_view",
  "donation",
  "subscribe",
  "visit",
];

export async function POST(request: Request) {
  let payload: {
    event_type?: string;
    target_id?: string | null;
    metadata?: Record<string, unknown> | null;
  };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const event_type = payload.event_type as AnalyticsEventType;
  if (!VALID.includes(event_type)) {
    return NextResponse.json({ error: "Invalid event" }, { status: 400 });
  }

  const db = getSupabaseAdmin();
  if (db) {
    try {
      await db.from("analytics_events").insert({
        event_type,
        target_id: payload.target_id ?? null,
        metadata: payload.metadata ?? null,
      });
    } catch {
      /* analytics is best-effort */
    }
  }

  return NextResponse.json({ ok: true });
}
