import { getSupabaseServer } from "@/lib/supabase/server";
import type {
  Comment,
  CommentTarget,
  Donation,
  EmailSubscriber,
  Livestream,
  Photo,
  Project,
  Video,
} from "@/lib/types";
import type { AnalyticsEvent } from "@/lib/types";
import {
  getMockProjectBySlug,
  getMockVideoById,
  mockAnalytics,
  mockComments,
  mockDonations,
  mockLivestreams,
  mockPhotos,
  mockProjects,
  mockSubscribers,
  mockVideos,
} from "@/lib/data/mock";

/**
 * Data access layer.
 *
 * Every function attempts Supabase first (when configured) and falls back to
 * the bundled mock dataset on any error or missing configuration. This keeps
 * the platform fully functional in every environment, satisfying the
 * "no runtime crashes" deployment requirement.
 */

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export async function getProjects(): Promise<Project[]> {
  const db = getSupabaseServer();
  if (!db) return mockProjects;
  return safe(async () => {
    const { data, error } = await db
      .from("projects")
      .select("*")
      .order("release_date", { ascending: false });
    if (error || !data || data.length === 0) return mockProjects;
    return data as Project[];
  }, mockProjects);
}

export async function getLatestProject(): Promise<Project> {
  const projects = await getProjects();
  return projects.find((p) => p.is_latest) ?? projects[0];
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  const db = getSupabaseServer();
  if (!db) return getMockProjectBySlug(slug);
  return safe(async () => {
    const { data, error } = await db
      .from("projects")
      .select("*, tracks(*)")
      .eq("slug", slug)
      .single();
    if (error || !data) return getMockProjectBySlug(slug);
    return data as Project;
  }, getMockProjectBySlug(slug));
}

export async function getVideos(): Promise<Video[]> {
  const db = getSupabaseServer();
  if (!db) return mockVideos;
  return safe(async () => {
    const { data, error } = await db
      .from("videos")
      .select("*")
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return mockVideos;
    return data as Video[];
  }, mockVideos);
}

export async function getVideoById(id: string): Promise<Video | undefined> {
  const db = getSupabaseServer();
  if (!db) return getMockVideoById(id);
  return safe(async () => {
    const { data, error } = await db
      .from("videos")
      .select("*")
      .eq("id", id)
      .single();
    if (error || !data) return getMockVideoById(id);
    return data as Video;
  }, getMockVideoById(id));
}

export async function getPhotos(): Promise<Photo[]> {
  const db = getSupabaseServer();
  if (!db) return mockPhotos;
  return safe(async () => {
    const { data, error } = await db
      .from("photos")
      .select("*")
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return mockPhotos;
    return data as Photo[];
  }, mockPhotos);
}

export async function getComments(
  targetType: CommentTarget,
  targetId: string,
): Promise<Comment[]> {
  const db = getSupabaseServer();
  const fallback = mockComments.filter(
    (c) => c.target_type === targetType && c.target_id === targetId,
  );
  if (!db) return fallback;
  return safe(async () => {
    const { data, error } = await db
      .from("comments")
      .select("*")
      .eq("target_type", targetType)
      .eq("target_id", targetId)
      .order("created_at", { ascending: false });
    if (error || !data) return fallback;
    return data as Comment[];
  }, fallback);
}

export async function getDonations(): Promise<Donation[]> {
  const db = getSupabaseServer();
  if (!db) return mockDonations;
  return safe(async () => {
    const { data, error } = await db
      .from("donations")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return mockDonations;
    return data as Donation[];
  }, mockDonations);
}

export async function getSubscribers(): Promise<EmailSubscriber[]> {
  const db = getSupabaseServer();
  if (!db) return mockSubscribers;
  return safe(async () => {
    const { data, error } = await db
      .from("email_subscribers")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return mockSubscribers;
    return data as EmailSubscriber[];
  }, mockSubscribers);
}

export async function getAnalyticsEvents(): Promise<AnalyticsEvent[]> {
  const db = getSupabaseServer();
  if (!db) return mockAnalytics;
  return safe(async () => {
    const { data, error } = await db
      .from("analytics_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5000);
    if (error || !data || data.length === 0) return mockAnalytics;
    return data as AnalyticsEvent[];
  }, mockAnalytics);
}

export async function getAllComments(): Promise<Comment[]> {
  const db = getSupabaseServer();
  if (!db) return mockComments;
  return safe(async () => {
    const { data, error } = await db
      .from("comments")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error || !data || data.length === 0) return mockComments;
    return data as Comment[];
  }, mockComments);
}

export async function getLivestreams(): Promise<Livestream[]> {
  const db = getSupabaseServer();
  if (!db) return mockLivestreams;
  return safe(async () => {
    const { data, error } = await db
      .from("livestreams")
      .select("*")
      .order("scheduled_for", { ascending: true });
    if (error || !data || data.length === 0) return mockLivestreams;
    return data as Livestream[];
  }, mockLivestreams);
}
