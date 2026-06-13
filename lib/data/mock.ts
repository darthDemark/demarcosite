import type {
  AnalyticsEvent,
  Comment,
  Donation,
  EmailSubscriber,
  Livestream,
  Photo,
  Project,
  Track,
  Video,
} from "@/lib/types";

/**
 * Mock dataset. Used as a graceful fallback whenever Supabase is not
 * configured, so the platform is always fully browsable in any environment.
 *
 * Artwork uses deterministic picsum.photos seeds; audio uses public-domain
 * sample tracks so the persistent player actually plays.
 */

const art = (seed: string, size = 1000) =>
  `https://picsum.photos/seed/${seed}/${size}/${size}`;

const landscape = (seed: string, w = 1280, h = 720) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

const SAMPLE_AUDIO = [
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
];

function makeTracks(
  projectId: string,
  artworkUrl: string,
  titles: string[],
): Track[] {
  return titles.map((title, i) => ({
    id: `${projectId}-t${i + 1}`,
    project_id: projectId,
    title,
    track_number: i + 1,
    duration_seconds: 180 + ((i * 37) % 140),
    audio_url: SAMPLE_AUDIO[(i + projectId.length) % SAMPLE_AUDIO.length],
    artwork_url: artworkUrl,
    plays: 12000 - i * 700 + ((i * 911) % 500),
  }));
}

const aftermathArt = art("dangerous-ink-aftermath");
const nocturneArt = art("dangerous-ink-nocturne");
const monochromeArt = art("dangerous-ink-monochrome");
const ritualArt = art("dangerous-ink-ritual");
const ghostArt = art("dangerous-ink-ghostlight");

export const mockProjects: Project[] = [
  {
    id: "proj-aftermath",
    slug: "aftermath",
    title: "AFTERMATH",
    type: "album",
    description:
      "A study in restraint and weight. Recorded across two winters, AFTERMATH is Heron Demarco's most considered work — sparse arrangements, cavernous low end, and a voice that refuses to raise itself.",
    credits:
      "Written & produced by Heron Demarco. Mixed by R. Vance. Mastered at Greyroom. Strings by the Hollow Ensemble.",
    artwork_url: aftermathArt,
    release_date: "2026-03-21",
    is_latest: true,
    plays: 482311,
    tracks: makeTracks("proj-aftermath", aftermathArt, [
      "Aftermath",
      "Cold Open",
      "Paper Walls",
      "Slow Exit",
      "Hollow",
      "Static Prayer",
      "Undertow",
      "The Long Way Down",
    ]),
  },
  {
    id: "proj-nocturne",
    slug: "nocturne",
    title: "NOCTURNE",
    type: "album",
    description:
      "Night music. NOCTURNE collects the late sessions — pieces written between 2am and dawn, untouched and unhurried.",
    credits:
      "Written & produced by Heron Demarco. Engineered by L. Okafor. Mastered at Greyroom.",
    artwork_url: nocturneArt,
    release_date: "2024-10-04",
    is_latest: false,
    plays: 731204,
    tracks: makeTracks("proj-nocturne", nocturneArt, [
      "Nocturne I",
      "Low Light",
      "Velvet Hours",
      "Sleeptalk",
      "Black Glass",
      "Nocturne II",
    ]),
  },
  {
    id: "proj-monochrome",
    slug: "monochrome",
    title: "MONOCHROME",
    type: "ep",
    description:
      "Five tracks in grayscale. A deliberate stripping-back of color and ornament.",
    credits: "Written & produced by Heron Demarco.",
    artwork_url: monochromeArt,
    release_date: "2023-05-19",
    is_latest: false,
    plays: 298440,
    tracks: makeTracks("proj-monochrome", monochromeArt, [
      "Grayscale",
      "Ash",
      "Charcoal",
      "Silver",
      "Carbon",
    ]),
  },
  {
    id: "proj-ritual",
    slug: "ritual",
    title: "RITUAL",
    type: "album",
    description:
      "Repetition as devotion. RITUAL leans on loops, drone, and the slow accumulation of detail.",
    credits: "Written & produced by Heron Demarco. Mixed by R. Vance.",
    artwork_url: ritualArt,
    release_date: "2022-02-11",
    is_latest: false,
    plays: 512903,
    tracks: makeTracks("proj-ritual", ritualArt, [
      "Procession",
      "Offering",
      "Vigil",
      "Threshold",
      "Benediction",
      "Ritual",
      "Aftercare",
    ]),
  },
  {
    id: "proj-ghostlight",
    slug: "ghostlight",
    title: "GHOSTLIGHT",
    type: "single",
    description:
      "A single candle left burning on an empty stage. The ghostlight — and the song named for it.",
    credits: "Written & produced by Heron Demarco.",
    artwork_url: ghostArt,
    release_date: "2021-09-30",
    is_latest: false,
    plays: 188210,
    tracks: makeTracks("proj-ghostlight", ghostArt, ["Ghostlight", "Ghostlight (Reprise)"]),
  },
];

export const mockVideos: Video[] = [
  {
    id: "vid-aftermath",
    title: "Heron Demarco — Aftermath (Official Video)",
    description:
      "The official video for 'Aftermath'. Directed in a single unbroken take across an empty concert hall.",
    category: "music-video",
    thumbnail_url: landscape("vid-aftermath"),
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    views: 1240553,
    likes: 84120,
    published_at: "2026-03-21",
  },
  {
    id: "vid-coldopen",
    title: "Cold Open — Visualizer",
    description: "Official visualizer for 'Cold Open' from AFTERMATH.",
    category: "visualizer",
    thumbnail_url: landscape("vid-coldopen"),
    video_url: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    views: 402117,
    likes: 21044,
    published_at: "2026-04-02",
  },
  {
    id: "vid-live-nocturne",
    title: "Nocturne I — Live at Greyroom",
    description: "A stripped live performance recorded in a single room.",
    category: "live",
    thumbnail_url: landscape("vid-live-nocturne"),
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    views: 678990,
    likes: 39201,
    published_at: "2024-11-18",
  },
  {
    id: "vid-interview",
    title: "In Conversation — Heron Demarco on Restraint",
    description: "A long-form interview on craft, silence, and the color gray.",
    category: "interview",
    thumbnail_url: landscape("vid-interview"),
    video_url: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    views: 92044,
    likes: 7203,
    published_at: "2025-01-09",
  },
  {
    id: "vid-doc",
    title: "The Making of AFTERMATH — Documentary",
    description: "Two winters, one record. A short documentary.",
    category: "documentary",
    thumbnail_url: landscape("vid-doc"),
    video_url: "https://www.youtube.com/embed/ScMzIvxBSi4",
    views: 211765,
    likes: 15890,
    published_at: "2026-03-28",
  },
  {
    id: "vid-ritual-live",
    title: "Ritual — Live Ceremony",
    description: "The full RITUAL performance, candlelit.",
    category: "live",
    thumbnail_url: landscape("vid-ritual-live"),
    video_url: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    views: 334210,
    likes: 22118,
    published_at: "2022-03-01",
  },
];

const photoCats = [
  "studio",
  "performances",
  "behind-the-scenes",
  "promo",
  "lifestyle",
] as const;

export const mockPhotos: Photo[] = Array.from({ length: 24 }).map((_, i) => {
  const category = photoCats[i % photoCats.length];
  const tall = i % 3 === 0;
  return {
    id: `photo-${i + 1}`,
    title: `${category.replace(/-/g, " ")} — frame ${i + 1}`,
    category,
    image_url: `https://picsum.photos/seed/dangerous-photo-${i + 1}/${tall ? 800 : 1200}/${tall ? 1100 : 800}`,
    width: tall ? 800 : 1200,
    height: tall ? 1100 : 800,
    views: 4000 + ((i * 311) % 9000),
    likes: 200 + ((i * 53) % 1400),
    published_at: `2026-0${(i % 9) + 1}-1${i % 9}`,
  };
});

export const mockComments: Comment[] = [
  {
    id: "c1",
    target_type: "album",
    target_id: "proj-aftermath",
    author_name: "greyroomradio",
    body: "Album of the year. The silence between the notes does the heavy lifting.",
    created_at: "2026-03-22T10:12:00Z",
  },
  {
    id: "c2",
    target_type: "album",
    target_id: "proj-aftermath",
    author_name: "M.",
    body: "Played this on a loop all winter. Restraint as a superpower.",
    created_at: "2026-03-25T18:40:00Z",
  },
  {
    id: "c3",
    target_type: "video",
    target_id: "vid-aftermath",
    author_name: "filmgrain",
    body: "One take. Unreal. The camera never blinks.",
    created_at: "2026-03-22T09:00:00Z",
  },
  {
    id: "c4",
    target_type: "photo",
    target_id: "photo-1",
    author_name: "anon",
    body: "The grain on these is perfect.",
    created_at: "2026-04-01T12:00:00Z",
  },
];

export const mockDonations: Donation[] = [
  {
    id: "d1",
    amount_cents: 2500,
    currency: "usd",
    supporter_name: "A friend",
    message: "Keep making the quiet stuff.",
    status: "succeeded",
    created_at: "2026-05-01T14:00:00Z",
  },
  {
    id: "d2",
    amount_cents: 5000,
    currency: "usd",
    supporter_name: "greyroomradio",
    message: "For the next record.",
    status: "succeeded",
    created_at: "2026-05-03T16:30:00Z",
  },
  {
    id: "d3",
    amount_cents: 1000,
    currency: "usd",
    supporter_name: null,
    message: null,
    status: "succeeded",
    created_at: "2026-05-06T09:15:00Z",
  },
];

export const mockSubscribers: EmailSubscriber[] = Array.from({ length: 18 }).map(
  (_, i) => ({
    id: `sub-${i + 1}`,
    email: `listener${i + 1}@example.com`,
    created_at: `2026-0${(i % 9) + 1}-1${i % 9}T08:00:00Z`,
  }),
);

export const mockLivestreams: Livestream[] = [
  {
    id: "live-1",
    title: "AFTERMATH — Listening Session",
    description:
      "A one-night listening session streamed live from Greyroom. Full album, front to back, in the dark.",
    status: "scheduled",
    scheduled_for: "2026-07-15T20:00:00Z",
    stream_url: null,
  },
];

export const mockAnalytics: AnalyticsEvent[] = (() => {
  const events: AnalyticsEvent[] = [];
  const types = [
    "album_play",
    "song_play",
    "song_complete",
    "song_skip",
    "video_view",
    "photo_view",
    "donation",
    "subscribe",
    "visit",
  ] as const;
  let n = 0;
  for (let day = 0; day < 14; day++) {
    for (const type of types) {
      const count = ((day * 7 + type.length * 3) % 40) + 5;
      for (let k = 0; k < count; k++) {
        events.push({
          id: `evt-${n++}`,
          event_type: type,
          target_id: null,
          metadata: null,
          created_at: new Date(
            Date.now() - day * 86400000 - k * 60000,
          ).toISOString(),
        });
      }
    }
  }
  return events;
})();

export function getMockProjectBySlug(slug: string): Project | undefined {
  return mockProjects.find((p) => p.slug === slug);
}

export function getMockVideoById(id: string): Video | undefined {
  return mockVideos.find((v) => v.id === id);
}

export const mockAllTracks: Track[] = mockProjects.flatMap((p) => p.tracks ?? []);
