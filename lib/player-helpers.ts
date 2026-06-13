import type { Project, Track } from "@/lib/types";

export interface PlayerTrack {
  id: string;
  title: string;
  artist: string;
  artworkUrl: string;
  audioUrl: string;
  projectSlug?: string;
}

export function trackToPlayerTrack(
  track: Track,
  projectSlug?: string,
): PlayerTrack {
  return {
    id: track.id,
    title: track.title,
    artist: "Heron Demarco",
    artworkUrl: track.artwork_url,
    audioUrl: track.audio_url,
    projectSlug,
  };
}

export function projectToQueue(project: Project): PlayerTrack[] {
  return (project.tracks ?? []).map((t) =>
    trackToPlayerTrack(t, project.slug),
  );
}
