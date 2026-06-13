"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { usePlayer } from "@/lib/store/player";
import { formatDuration } from "@/lib/format";

export function PersistentPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const {
    queue,
    currentIndex,
    isPlaying,
    volume,
    loadToken,
    toggle,
    next,
    prev,
    setPlaying,
    setVolume,
  } = usePlayer();

  const current = queue[currentIndex] ?? null;
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);

  // Load a new source only when the load token changes (track switch),
  // never on simple re-renders — this preserves playback across navigation.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    audio.src = current.audioUrl;
    audio.load();
    const p = audio.play();
    if (p) p.catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadToken]);

  // Reflect play/pause intent without reloading the source.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    if (isPlaying) {
      const p = audio.play();
      if (p) p.catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, current, setPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  function onTimeUpdate() {
    const audio = audioRef.current;
    if (audio) setCurrentTime(audio.currentTime);
  }

  function onLoadedMetadata() {
    const audio = audioRef.current;
    if (audio) setDuration(audio.duration || 0);
  }

  function onSeek(e: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    const value = Number(e.target.value);
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = (value / 100) * audio.duration;
      setCurrentTime(audio.currentTime);
    }
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={next}
        preload="metadata"
      />

      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-bg/95 backdrop-blur-md transition-transform duration-500 ease-smooth ${
          current ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="shell flex h-[5.5rem] items-center gap-4">
          {/* Now playing */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {current ? (
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-surface sm:h-14 sm:w-14">
                <Image
                  src={current.artworkUrl}
                  alt={current.title}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
            ) : null}
            <div className="min-w-0">
              <p className="truncate font-condensed text-sm font-semibold uppercase tracking-wide">
                {current?.title ?? "—"}
              </p>
              <p className="truncate text-xs text-gray-medium">
                {current?.artist ?? "Dangerous Ink"}
              </p>
            </div>
          </div>

          {/* Controls + progress */}
          <div className="flex flex-[2] flex-col items-center gap-1">
            <div className="flex items-center gap-5">
              <button
                aria-label="Previous"
                onClick={prev}
                className="text-ink/70 transition-colors hover:text-ink"
              >
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button
                aria-label={isPlaying ? "Pause" : "Play"}
                onClick={toggle}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-inverse transition-transform hover:scale-105"
              >
                {isPlaying ? (
                  <Pause size={18} fill="currentColor" />
                ) : (
                  <Play size={18} fill="currentColor" className="ml-0.5" />
                )}
              </button>
              <button
                aria-label="Next"
                onClick={next}
                className="text-ink/70 transition-colors hover:text-ink"
              >
                <SkipForward size={20} fill="currentColor" />
              </button>
            </div>
            <div className="hidden w-full max-w-xl items-center gap-3 sm:flex">
              <span className="w-10 text-right text-[11px] tabular-nums text-gray-medium">
                {formatDuration(currentTime)}
              </span>
              <input
                aria-label="Seek"
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={onSeek}
                className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-gray-light accent-ink"
              />
              <span className="w-10 text-[11px] tabular-nums text-gray-medium">
                {formatDuration(duration)}
              </span>
            </div>
          </div>

          {/* Volume */}
          <div className="hidden flex-1 items-center justify-end gap-2 md:flex">
            <button
              aria-label={muted ? "Unmute" : "Mute"}
              onClick={() => setMuted((m) => !m)}
              className="text-ink/70 transition-colors hover:text-ink"
            >
              {muted || volume === 0 ? (
                <VolumeX size={18} />
              ) : (
                <Volume2 size={18} />
              )}
            </button>
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : Math.round(volume * 100)}
              onChange={(e) => {
                setMuted(false);
                setVolume(Number(e.target.value) / 100);
              }}
              className="h-1 w-24 cursor-pointer appearance-none rounded-full bg-gray-light accent-ink"
            />
          </div>
        </div>
      </div>
    </>
  );
}
