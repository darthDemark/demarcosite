"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import type { CommentTarget } from "@/lib/types";
import { formatCount } from "@/lib/format";

export function LikeButton({
  targetType,
  targetId,
  initialLikes,
}: {
  targetType: CommentTarget;
  targetId: string;
  initialLikes: number;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const storageKey = `di_like_${targetType}_${targetId}`;

  useEffect(() => {
    try {
      setLiked(Boolean(window.localStorage.getItem(storageKey)));
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  async function toggle() {
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes((n) => n + (nextLiked ? 1 : -1));
    try {
      if (nextLiked) window.localStorage.setItem(storageKey, "1");
      else window.localStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
    try {
      await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target_type: targetType,
          target_id: targetId,
          delta: nextLiked ? 1 : -1,
        }),
      });
    } catch {
      /* keep optimistic state */
    }
  }

  return (
    <button
      onClick={toggle}
      className="btn-ghost btn-sm"
      aria-pressed={liked}
    >
      <Heart size={16} fill={liked ? "currentColor" : "none"} />
      {formatCount(likes)}
    </button>
  );
}
