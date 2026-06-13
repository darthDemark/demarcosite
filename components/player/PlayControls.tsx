"use client";

import { Pause, Play } from "lucide-react";
import { usePlayer, type PlayerTrack } from "@/lib/store/player";
import { formatDuration } from "@/lib/format";

export function PlayAlbumButton({
  tracks,
  label = "Play Album",
  small,
  variant = "primary",
}: {
  tracks: PlayerTrack[];
  label?: string;
  small?: boolean;
  variant?: "primary" | "secondary";
}) {
  const { playQueue, queue, currentIndex, isPlaying } = usePlayer();
  const current = queue[currentIndex];
  const isThisQueue =
    current && tracks.some((t) => t.id === current.id) && isPlaying;

  const cls = [
    variant === "primary" ? "btn-primary" : "btn-secondary",
    small ? "btn-sm" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={cls}
      onClick={() => playQueue(tracks, 0)}
      disabled={tracks.length === 0}
    >
      {isThisQueue ? (
        <Pause size={16} fill="currentColor" />
      ) : (
        <Play size={16} fill="currentColor" />
      )}
      {isThisQueue ? "Now Playing" : label}
    </button>
  );
}

export function TrackList({
  tracks,
  durations,
}: {
  tracks: PlayerTrack[];
  durations: number[];
}) {
  const { playQueue, queue, currentIndex, isPlaying } = usePlayer();
  const current = queue[currentIndex] ?? null;

  return (
    <ol className="divide-y divide-ink/10">
      {tracks.map((track, i) => {
        const active = current?.id === track.id;
        return (
          <li key={track.id}>
            <button
              onClick={() => playQueue(tracks, i)}
              className="group flex w-full items-center gap-4 py-4 text-left transition-colors hover:bg-surface/60"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center text-sm tabular-nums text-gray-medium">
                {active && isPlaying ? (
                  <Pause size={16} className="text-ink" fill="currentColor" />
                ) : (
                  <>
                    <span className="group-hover:hidden">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Play
                      size={16}
                      className="hidden text-ink group-hover:block"
                      fill="currentColor"
                    />
                  </>
                )}
              </span>
              <span
                className={`flex-1 truncate font-condensed text-base uppercase tracking-wide ${
                  active ? "text-ink" : "text-gray-dark"
                }`}
              >
                {track.title}
              </span>
              <span className="text-sm tabular-nums text-gray-medium">
                {formatDuration(durations[i] ?? 0)}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
