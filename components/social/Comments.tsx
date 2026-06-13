"use client";

import { useState } from "react";
import type { Comment, CommentTarget } from "@/lib/types";
import { formatDate } from "@/lib/format";

export function Comments({
  targetType,
  targetId,
  initialComments,
}: {
  targetType: CommentTarget;
  targetId: string;
  initialComments: Comment[];
}) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = body.trim();
    if (!text) return;
    setStatus("loading");

    const optimistic: Comment = {
      id: `local-${Date.now()}`,
      target_type: targetType,
      target_id: targetId,
      author_name: name.trim() || "Anonymous",
      body: text,
      created_at: new Date().toISOString(),
    };
    setComments((prev) => [optimistic, ...prev]);
    setBody("");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target_type: targetType,
          target_id: targetId,
          author_name: optimistic.author_name,
          body: text,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { comment?: Comment };
        if (data.comment) {
          setComments((prev) =>
            prev.map((c) => (c.id === optimistic.id ? data.comment! : c)),
          );
        }
      }
    } catch {
      // Keep the optimistic comment; nothing else to do for the MVP.
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div>
      <p className="eyebrow mb-6">
        {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
      </p>

      <form onSubmit={submit} className="mb-10 space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name (optional)"
          className="w-full max-w-xs border-b border-ink/20 bg-transparent pb-2 text-sm outline-none focus:border-ink"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Leave a comment…"
          rows={3}
          className="w-full resize-none border-b border-ink/20 bg-transparent pb-2 outline-none focus:border-ink"
        />
        <button
          type="submit"
          disabled={status === "loading" || !body.trim()}
          className="btn-primary btn-sm disabled:opacity-40"
        >
          {status === "loading" ? "Posting…" : "Post Comment"}
        </button>
      </form>

      <ul className="space-y-6">
        {comments.length === 0 ? (
          <li className="text-sm text-gray-medium">
            No comments yet. Be the first.
          </li>
        ) : null}
        {comments.map((c) => (
          <li key={c.id} className="border-l-2 border-ink/10 pl-4">
            <div className="flex items-baseline gap-3">
              <span className="font-condensed text-sm font-semibold uppercase tracking-wide">
                {c.author_name}
              </span>
              <span className="text-xs text-gray-medium">
                {formatDate(c.created_at)}
              </span>
            </div>
            <p className="mt-1 text-gray-dark">{c.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
