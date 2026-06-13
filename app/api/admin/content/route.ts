import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { isAdminAuthed } from "@/lib/admin-auth";

export const runtime = "nodejs";

const TABLES = new Set([
  "projects",
  "videos",
  "photos",
  "comments",
  "livestreams",
]);

export async function POST(request: Request) {
  if (!(await isAdminAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: { type?: string; data?: Record<string, unknown> };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const type = String(payload.type ?? "");
  if (!TABLES.has(type) || !payload.data) {
    return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
  }

  const db = getSupabaseAdmin();
  if (!db) {
    return NextResponse.json(
      {
        error: "not_configured",
        message:
          "Connect Supabase (service role key) to persist new content. The dashboard runs on sample data until then.",
      },
      { status: 503 },
    );
  }

  try {
    const { data, error } = await db
      .from(type)
      .insert(payload.data)
      .select()
      .single();
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ item: data });
  } catch {
    return NextResponse.json({ error: "Insert failed" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") ?? "";
  const id = searchParams.get("id") ?? "";
  if (!TABLES.has(type) || !id) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const db = getSupabaseAdmin();
  if (!db) {
    return NextResponse.json(
      { error: "not_configured", message: "Connect Supabase to manage content." },
      { status: 503 },
    );
  }

  try {
    await db.from(type).delete().eq("id", id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
