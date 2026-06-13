/**
 * Domain types for the Dangerous Ink platform.
 * These mirror the Postgres schema in `supabase/schema.sql`.
 */

export type UUID = string;

export interface Track {
  id: UUID;
  project_id: UUID;
  title: string;
  track_number: number;
  duration_seconds: number;
  audio_url: string;
  artwork_url: string;
  plays: number;
}

export interface Project {
  id: UUID;
  slug: string;
  title: string;
  type: "album" | "ep" | "single" | "mixtape";
  description: string;
  credits: string;
  artwork_url: string;
  release_date: string; // ISO date
  is_latest: boolean;
  plays: number;
  tracks?: Track[];
}

export type VideoCategory =
  | "music-video"
  | "live"
  | "interview"
  | "visualizer"
  | "documentary";

export interface Video {
  id: UUID;
  title: string;
  description: string;
  category: VideoCategory;
  thumbnail_url: string;
  video_url: string;
  views: number;
  likes: number;
  published_at: string;
}

export type PhotoCategory =
  | "studio"
  | "performances"
  | "behind-the-scenes"
  | "promo"
  | "lifestyle";

export interface Photo {
  id: UUID;
  title: string;
  category: PhotoCategory;
  image_url: string;
  width: number;
  height: number;
  views: number;
  likes: number;
  published_at: string;
}

export type CommentTarget = "album" | "track" | "video" | "photo";

export interface Comment {
  id: UUID;
  target_type: CommentTarget;
  target_id: string;
  author_name: string;
  body: string;
  created_at: string;
}

export interface Donation {
  id: UUID;
  amount_cents: number;
  currency: string;
  supporter_name: string | null;
  message: string | null;
  status: "pending" | "succeeded" | "failed";
  created_at: string;
}

export interface EmailSubscriber {
  id: UUID;
  email: string;
  created_at: string;
}

export interface Livestream {
  id: UUID;
  title: string;
  description: string;
  status: "scheduled" | "live" | "ended";
  scheduled_for: string;
  stream_url: string | null;
}

export type AnalyticsEventType =
  | "album_play"
  | "song_play"
  | "song_complete"
  | "song_skip"
  | "video_view"
  | "photo_view"
  | "donation"
  | "subscribe"
  | "visit";

export interface AnalyticsEvent {
  id: UUID;
  event_type: AnalyticsEventType;
  target_id: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}
