"use client";

import { create } from "zustand";
import type { PlayerTrack } from "@/lib/player-helpers";

export type { PlayerTrack };

interface PlayerState {
  queue: PlayerTrack[];
  currentIndex: number;
  isPlaying: boolean;
  volume: number;
  // signal counter the audio element watches to force a (re)load + play
  loadToken: number;

  current: () => PlayerTrack | null;
  playQueue: (tracks: PlayerTrack[], startIndex?: number) => void;
  playTrack: (track: PlayerTrack) => void;
  toggle: () => void;
  setPlaying: (playing: boolean) => void;
  next: () => void;
  prev: () => void;
  setVolume: (v: number) => void;
}

export const usePlayer = create<PlayerState>((set, get) => ({
  queue: [],
  currentIndex: 0,
  isPlaying: false,
  volume: 0.8,
  loadToken: 0,

  current: () => {
    const { queue, currentIndex } = get();
    return queue[currentIndex] ?? null;
  },

  playQueue: (tracks, startIndex = 0) => {
    if (tracks.length === 0) return;
    const { queue, currentIndex, isPlaying } = get();
    const target = tracks[startIndex];
    const currentTrack = queue[currentIndex];
    // If the same track is already loaded, just toggle play instead of restarting.
    if (currentTrack && target && currentTrack.id === target.id) {
      set({ isPlaying: !isPlaying });
      return;
    }
    set((s) => ({
      queue: tracks,
      currentIndex: startIndex,
      isPlaying: true,
      loadToken: s.loadToken + 1,
    }));
  },

  playTrack: (track) => {
    const { queue, currentIndex, isPlaying } = get();
    const currentTrack = queue[currentIndex];
    if (currentTrack && currentTrack.id === track.id) {
      set({ isPlaying: !isPlaying });
      return;
    }
    const existing = queue.findIndex((t) => t.id === track.id);
    if (existing >= 0) {
      set((s) => ({
        currentIndex: existing,
        isPlaying: true,
        loadToken: s.loadToken + 1,
      }));
      return;
    }
    set((s) => ({
      queue: [...queue, track],
      currentIndex: queue.length,
      isPlaying: true,
      loadToken: s.loadToken + 1,
    }));
  },

  toggle: () => {
    if (get().queue.length === 0) return;
    set((s) => ({ isPlaying: !s.isPlaying }));
  },

  setPlaying: (playing) => set({ isPlaying: playing }),

  next: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return;
    const nextIndex = (currentIndex + 1) % queue.length;
    set((s) => ({
      currentIndex: nextIndex,
      isPlaying: true,
      loadToken: s.loadToken + 1,
    }));
  },

  prev: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return;
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    set((s) => ({
      currentIndex: prevIndex,
      isPlaying: true,
      loadToken: s.loadToken + 1,
    }));
  },

  setVolume: (v) => set({ volume: Math.min(1, Math.max(0, v)) }),
}));
