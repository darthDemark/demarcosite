import type {
  AnalyticsEvent,
  Donation,
  EmailSubscriber,
} from "@/lib/types";

export interface AnalyticsSummary {
  albumPlays: number;
  songPlays: number;
  songCompletes: number;
  songSkips: number;
  completionRate: number; // 0..1
  skipRate: number; // 0..1
  videoViews: number;
  photoViews: number;
  visits: number;
  returningRate: number; // 0..1 (estimated)
  subscribers: number;
  donationCount: number;
  donationTotalCents: number;
  daily: { label: string; plays: number; views: number }[];
}

function countByType(events: AnalyticsEvent[], type: string): number {
  return events.filter((e) => e.event_type === type).length;
}

export function computeAnalytics(
  events: AnalyticsEvent[],
  donations: Donation[],
  subscribers: EmailSubscriber[],
): AnalyticsSummary {
  const albumPlays = countByType(events, "album_play");
  const songPlays = countByType(events, "song_play");
  const songCompletes = countByType(events, "song_complete");
  const songSkips = countByType(events, "song_skip");
  const videoViews = countByType(events, "video_view");
  const photoViews = countByType(events, "photo_view");
  const visits = countByType(events, "visit");

  const completionRate = songPlays > 0 ? songCompletes / songPlays : 0;
  const skipRate = songPlays > 0 ? songSkips / songPlays : 0;

  // Build a 14-day time series of plays vs. views.
  const days = 14;
  const buckets = new Map<string, { plays: number; views: number }>();
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000);
    buckets.set(d.toISOString().slice(0, 10), { plays: 0, views: 0 });
  }
  for (const e of events) {
    const key = (e.created_at ?? "").slice(0, 10);
    const bucket = buckets.get(key);
    if (!bucket) continue;
    if (e.event_type === "album_play" || e.event_type === "song_play") {
      bucket.plays += 1;
    } else if (e.event_type === "video_view" || e.event_type === "photo_view") {
      bucket.views += 1;
    }
  }
  const daily = Array.from(buckets.entries()).map(([key, v]) => ({
    label: key.slice(5),
    plays: v.plays,
    views: v.views,
  }));

  const succeeded = donations.filter((d) => d.status === "succeeded");
  const donationTotalCents = succeeded.reduce(
    (sum, d) => sum + d.amount_cents,
    0,
  );

  // Returning-visitor estimate: visits beyond a baseline of one-per-day.
  const returningRate = visits > 0 ? Math.min(0.9, 1 - days / Math.max(visits, days)) : 0;

  return {
    albumPlays,
    songPlays,
    songCompletes,
    songSkips,
    completionRate,
    skipRate,
    videoViews,
    photoViews,
    visits,
    returningRate,
    subscribers: subscribers.length,
    donationCount: succeeded.length,
    donationTotalCents,
    daily,
  };
}
