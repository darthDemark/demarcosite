"use client";

import { useEffect } from "react";
import type { AnalyticsEventType } from "@/lib/types";

/**
 * Fire-and-forget analytics beacon. Renders nothing.
 * Used to record visits / views from server-rendered pages.
 */
export function TrackEvent({
  type,
  targetId,
}: {
  type: AnalyticsEventType;
  targetId?: string;
}) {
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event_type: type, target_id: targetId ?? null }),
      signal: controller.signal,
      keepalive: true,
    }).catch(() => {
      /* analytics must never break the page */
    });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
