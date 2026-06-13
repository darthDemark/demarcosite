import { getLivestreams } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { TrackEvent } from "@/components/analytics/TrackEvent";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Live",
  description: "Live streams and listening sessions.",
};

const statusLabel: Record<string, string> = {
  scheduled: "Upcoming",
  live: "Live Now",
  ended: "Ended",
};

export default async function LivePage() {
  const streams = await getLivestreams();
  const next = streams[0];

  return (
    <div className="shell py-12 sm:py-20">
      <TrackEvent type="visit" />

      <header className="max-w-3xl">
        <p className="eyebrow mb-4">Live</p>
        <h1 className="display-type text-hero">Sessions</h1>
        <p className="mt-6 text-lg text-gray-dark">
          Intimate broadcasts and listening sessions, streamed straight from the
          room. Livestream chat and ticketed shows are on the way.
        </p>
      </header>

      {next ? (
        <div className="mt-14 overflow-hidden rounded-2xl bg-ink text-inverse">
          <div className="aspect-[21/9] w-full bg-gradient-to-br from-gray-dark to-black" />
          <div className="p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-inverse/10 px-4 py-1.5 font-condensed text-xs uppercase tracking-[0.2em]">
              <span
                className={`h-2 w-2 rounded-full ${
                  next.status === "live" ? "animate-pulse bg-inverse" : "bg-gray-medium"
                }`}
              />
              {statusLabel[next.status] ?? next.status}
            </span>
            <h2 className="display-type mt-6 text-display">{next.title}</h2>
            <p className="mt-4 max-w-xl text-gray-light">{next.description}</p>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-gray-medium">
              {formatDate(next.scheduled_for)}
            </p>
            <div className="mt-8">
              {next.status === "live" && next.stream_url ? (
                <ButtonLink
                  href={next.stream_url}
                  variant="secondary"
                  className="border-inverse text-inverse hover:bg-inverse hover:text-ink"
                >
                  Watch Live
                </ButtonLink>
              ) : (
                <ButtonLink
                  href="/support"
                  variant="secondary"
                  className="border-inverse text-inverse hover:bg-inverse hover:text-ink"
                >
                  Get Notified
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-14 rounded-2xl bg-surface p-12 text-center">
          <h2 className="display-type text-section">No sessions scheduled</h2>
          <p className="mt-4 text-gray-dark">Check back soon for the next broadcast.</p>
        </div>
      )}

      {streams.length > 1 ? (
        <div className="mt-12">
          <p className="eyebrow mb-6">Schedule</p>
          <ul className="divide-y divide-ink/10">
            {streams.slice(1).map((s) => (
              <li key={s.id} className="flex items-center justify-between py-5">
                <span className="font-condensed text-lg uppercase tracking-wide">
                  {s.title}
                </span>
                <span className="text-sm uppercase tracking-[0.2em] text-gray-medium">
                  {formatDate(s.scheduled_for)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
