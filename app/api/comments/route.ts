import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { Comment, CommentTarget } from "@/lib/types";

export const runtime = "nodejs";

const VALID_TARGETS: CommentTarget[] = ["album", "track", "video", "photo"];

export async function POST(request: Request) {
  let payload: {
    target_type?: string;
    target_id?: string;
    author_name?: string;
    body?: string;
  };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const target_type = payload.target_type as CommentTarget;
  const target_id = String(payload.target_id ?? "");
  const author_name = String(payload.author_name ?? "Anonymous").slice(0, 60);
  const body = String(payload.body ?? "").trim().slice(0, 2000);

  if (!VALID_TARGETS.includes(target_type) || !target_id || !body) {
    return NextResponse.json({ error: "Invalid comment" }, { status: 400 });
  }

  const comment: Comment = {
    id: `local-${Date.now()}`,
    target_type,
    target_id,
    author_name,
    body,
    created_at: new Date().toISOString(),
  };

  const db = getSupabaseAdmin();
  if (db) {
    try {
      const { data, error } = await db
        .from("comments")
        .insert({ target_type, target_id, author_name, body })
        .select()
        .single();
      if (!error && data) {
        return NextResponse.json({ comment: data as Comment });
      }
    } catch {
      // fall through to echoing the optimistic comment
    }
  }

  return NextResponse.json({ comment });
}
