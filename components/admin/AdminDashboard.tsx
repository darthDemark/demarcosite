"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BarChart } from "@/components/admin/BarChart";
import type {
  Comment,
  Donation,
  EmailSubscriber,
  Photo,
  Project,
  Video,
} from "@/lib/types";
import type { AnalyticsSummary } from "@/lib/analytics";
import { formatCount, formatDate, formatMoney } from "@/lib/format";

type Tab =
  | "analytics"
  | "music"
  | "videos"
  | "photos"
  | "comments"
  | "subscribers"
  | "donations";

const TABS: { id: Tab; label: string }[] = [
  { id: "analytics", label: "Analytics" },
  { id: "music", label: "Music" },
  { id: "videos", label: "Videos" },
  { id: "photos", label: "Photos" },
  { id: "comments", label: "Comments" },
  { id: "subscribers", label: "Subscribers" },
  { id: "donations", label: "Donations" },
];

export function AdminDashboard({
  summary,
  projects,
  videos,
  photos,
  comments,
  subscribers,
  donations,
  protectedMode,
  demoMode,
}: {
  summary: AnalyticsSummary;
  projects: Project[];
  videos: Video[];
  photos: Photo[];
  comments: Comment[];
  subscribers: EmailSubscriber[];
  donations: Donation[];
  protectedMode: boolean;
  demoMode: boolean;
}) {
  const [tab, setTab] = useState<Tab>("analytics");
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="shell py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">Dashboard</p>
          <h1 className="display-type text-display">Admin</h1>
        </div>
        {protectedMode ? (
          <button onClick={logout} className="btn-ghost btn-sm">
            Sign Out
          </button>
        ) : null}
      </div>

      {demoMode ? (
        <p className="mt-6 rounded-lg bg-surface px-4 py-3 text-sm text-gray-dark">
          Open demo mode — set <code>ADMIN_PASSWORD</code> to protect this route,
          and connect Supabase to persist uploads.
        </p>
      ) : null}

      <div className="marquee-mask mt-10 flex gap-2 overflow-x-auto pb-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-full px-5 py-2 font-condensed text-xs uppercase tracking-[0.18em] transition-colors ${
              tab === t.id
                ? "bg-ink text-inverse"
                : "bg-surface text-gray-dark hover:bg-gray-light"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {tab === "analytics" ? <AnalyticsTab summary={summary} /> : null}
        {tab === "music" ? <MusicTab projects={projects} /> : null}
        {tab === "videos" ? <VideosTab videos={videos} /> : null}
        {tab === "photos" ? <PhotosTab photos={photos} /> : null}
        {tab === "comments" ? <CommentsTab comments={comments} /> : null}
        {tab === "subscribers" ? (
          <SubscribersTab subscribers={subscribers} />
        ) : null}
        {tab === "donations" ? <DonationsTab donations={donations} /> : null}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl bg-surface p-6">
      <p className="eyebrow">{label}</p>
      <p className="mt-3 font-display text-4xl">{value}</p>
      {sub ? <p className="mt-1 text-xs text-gray-medium">{sub}</p> : null}
    </div>
  );
}

function AnalyticsTab({ summary }: { summary: AnalyticsSummary }) {
  const pct = (n: number) => `${Math.round(n * 100)}%`;
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <StatCard label="Album Plays" value={formatCount(summary.albumPlays)} />
        <StatCard label="Song Plays" value={formatCount(summary.songPlays)} />
        <StatCard label="Completion Rate" value={pct(summary.completionRate)} />
        <StatCard label="Skip Rate" value={pct(summary.skipRate)} />
        <StatCard label="Video Views" value={formatCount(summary.videoViews)} />
        <StatCard label="Photo Views" value={formatCount(summary.photoViews)} />
        <StatCard
          label="Returning Visitors"
          value={pct(summary.returningRate)}
          sub={`${formatCount(summary.visits)} visits`}
        />
        <StatCard label="Subscribers" value={formatCount(summary.subscribers)} />
        <StatCard
          label="Donations"
          value={formatMoney(summary.donationTotalCents)}
          sub={`${summary.donationCount} contributions`}
        />
      </div>

      <div className="mt-10 rounded-xl bg-surface p-6 sm:p-8">
        <p className="eyebrow mb-6">Plays &amp; Views — last 14 days</p>
        <BarChart data={summary.daily} />
      </div>
    </div>
  );
}

function Notice({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <p className="mt-4 rounded-lg bg-surface px-4 py-3 text-sm text-gray-dark">
      {text}
    </p>
  );
}

function useCreate(type: string) {
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function create(data: Record<string, unknown>) {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, data }),
      });
      const json = await res.json();
      if (res.ok) {
        setNotice("Saved.");
        return true;
      }
      setNotice(json.message ?? json.error ?? "Could not save.");
      return false;
    } catch {
      setNotice("Network error.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  return { create, notice, busy };
}

function MusicTab({ projects }: { projects: Project[] }) {
  const { create, notice, busy } = useCreate("projects");
  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    artwork_url: "",
  });

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="eyebrow mb-4">Upload Project</p>
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            await create({ ...form, type: "album", is_latest: false });
          }}
        >
          <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
          <Field label="Slug" value={form.slug} onChange={(v) => setForm((f) => ({ ...f, slug: v }))} />
          <Field label="Artwork URL" value={form.artwork_url} onChange={(v) => setForm((f) => ({ ...f, artwork_url: v }))} />
          <Field label="Description" value={form.description} onChange={(v) => setForm((f) => ({ ...f, description: v }))} textarea />
          <button className="btn-primary btn-sm" disabled={busy}>
            {busy ? "Saving…" : "Add Project"}
          </button>
          <Notice text={notice} />
        </form>
      </div>

      <div>
        <p className="eyebrow mb-4">{projects.length} Projects</p>
        <ul className="divide-y divide-ink/10">
          {projects.map((p) => (
            <li key={p.id} className="flex items-center gap-4 py-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-surface">
                <Image src={p.artwork_url} alt={p.title} fill sizes="48px" className="object-cover" />
              </span>
              <span className="flex-1 font-condensed uppercase tracking-wide">{p.title}</span>
              <span className="text-xs text-gray-medium">{formatCount(p.plays)} plays</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function VideosTab({ videos }: { videos: Video[] }) {
  const { create, notice, busy } = useCreate("videos");
  const [form, setForm] = useState({
    title: "",
    description: "",
    thumbnail_url: "",
    video_url: "",
  });
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="eyebrow mb-4">Upload Video</p>
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            await create({ ...form, category: "music-video" });
          }}
        >
          <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
          <Field label="Thumbnail URL" value={form.thumbnail_url} onChange={(v) => setForm((f) => ({ ...f, thumbnail_url: v }))} />
          <Field label="Video URL (embed)" value={form.video_url} onChange={(v) => setForm((f) => ({ ...f, video_url: v }))} />
          <Field label="Description" value={form.description} onChange={(v) => setForm((f) => ({ ...f, description: v }))} textarea />
          <button className="btn-primary btn-sm" disabled={busy}>
            {busy ? "Saving…" : "Add Video"}
          </button>
          <Notice text={notice} />
        </form>
      </div>
      <div>
        <p className="eyebrow mb-4">{videos.length} Videos</p>
        <ul className="divide-y divide-ink/10">
          {videos.map((v) => (
            <li key={v.id} className="flex items-center gap-4 py-3">
              <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded bg-surface">
                <Image src={v.thumbnail_url} alt={v.title} fill sizes="80px" className="object-cover" />
              </span>
              <span className="flex-1 font-condensed uppercase tracking-wide">{v.title}</span>
              <span className="text-xs text-gray-medium">{formatCount(v.views)} views</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PhotosTab({ photos }: { photos: Photo[] }) {
  const { create, notice, busy } = useCreate("photos");
  const [form, setForm] = useState({ title: "", image_url: "", category: "studio" });
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="eyebrow mb-4">Upload Photo</p>
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            await create({ ...form, width: 1200, height: 800 });
          }}
        >
          <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
          <Field label="Image URL" value={form.image_url} onChange={(v) => setForm((f) => ({ ...f, image_url: v }))} />
          <div>
            <label className="eyebrow mb-2 block">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full border-b border-ink/20 bg-transparent pb-2 outline-none"
            >
              {["studio", "performances", "behind-the-scenes", "promo", "lifestyle"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <button className="btn-primary btn-sm" disabled={busy}>
            {busy ? "Saving…" : "Add Photo"}
          </button>
          <Notice text={notice} />
        </form>
      </div>
      <div>
        <p className="eyebrow mb-4">{photos.length} Photos</p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {photos.map((p) => (
            <span key={p.id} className="relative aspect-square overflow-hidden rounded bg-surface">
              <Image src={p.image_url} alt={p.title} fill sizes="120px" className="object-cover" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommentsTab({ comments }: { comments: Comment[] }) {
  return (
    <div>
      <p className="eyebrow mb-4">{comments.length} Comments</p>
      <ul className="divide-y divide-ink/10">
        {comments.map((c) => (
          <li key={c.id} className="py-4">
            <div className="flex items-baseline gap-3">
              <span className="font-condensed text-sm font-semibold uppercase tracking-wide">{c.author_name}</span>
              <span className="text-xs text-gray-medium">
                {c.target_type} · {formatDate(c.created_at)}
              </span>
            </div>
            <p className="mt-1 text-gray-dark">{c.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SubscribersTab({ subscribers }: { subscribers: EmailSubscriber[] }) {
  return (
    <div>
      <p className="eyebrow mb-4">{subscribers.length} Subscribers</p>
      <ul className="divide-y divide-ink/10">
        {subscribers.map((s) => (
          <li key={s.id} className="flex items-center justify-between py-3">
            <span className="font-sans">{s.email}</span>
            <span className="text-xs text-gray-medium">{formatDate(s.created_at)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DonationsTab({ donations }: { donations: Donation[] }) {
  const total = donations
    .filter((d) => d.status === "succeeded")
    .reduce((s, d) => s + d.amount_cents, 0);
  return (
    <div>
      <div className="mb-8 rounded-xl bg-ink p-6 text-inverse">
        <p className="eyebrow text-gray-medium">Total Raised</p>
        <p className="mt-2 font-display text-5xl">{formatMoney(total)}</p>
      </div>
      <ul className="divide-y divide-ink/10">
        {donations.map((d) => (
          <li key={d.id} className="flex items-center justify-between gap-4 py-4">
            <div>
              <span className="font-condensed text-lg">{formatMoney(d.amount_cents, d.currency)}</span>
              <span className="ml-3 text-sm text-gray-dark">
                {d.supporter_name ?? "Anonymous"}
              </span>
              {d.message ? (
                <p className="mt-1 text-sm text-gray-medium">“{d.message}”</p>
              ) : null}
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-gray-medium">
              {formatDate(d.created_at)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <div>
      <label className="eyebrow mb-2 block">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full resize-none border-b border-ink/20 bg-transparent pb-2 outline-none focus:border-ink"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border-b border-ink/20 bg-transparent pb-2 outline-none focus:border-ink"
        />
      )}
    </div>
  );
}
