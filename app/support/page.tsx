import { DonationForm } from "@/components/support/DonationForm";
import { TrackEvent } from "@/components/analytics/TrackEvent";

export const metadata = {
  title: "Support",
  description: "Support Heron Demarco directly.",
};

export default async function SupportPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;

  return (
    <div className="shell py-12 sm:py-20">
      <TrackEvent type="visit" />

      {status === "success" ? (
        <div className="mb-10 rounded-xl bg-ink px-6 py-5 text-inverse">
          <p className="font-condensed uppercase tracking-[0.2em]">
            Thank you — your support means everything.
          </p>
        </div>
      ) : null}
      {status === "cancelled" ? (
        <div className="mb-10 rounded-xl bg-surface px-6 py-5">
          <p className="font-condensed uppercase tracking-[0.2em] text-gray-dark">
            Checkout cancelled. No charge was made.
          </p>
        </div>
      ) : null}

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow mb-4">Support the work</p>
          <h1 className="display-type text-hero">Tip Heron</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-gray-dark">
            Dangerous Ink is independent. No label, no algorithm — just the
            music and the people who listen. Every contribution funds studio
            time, film, and the next record.
          </p>
          <ul className="mt-10 space-y-4 text-gray-dark">
            <li className="flex gap-4">
              <span className="font-display text-2xl">01</span>
              <span>Directly funds recording and production.</span>
            </li>
            <li className="flex gap-4">
              <span className="font-display text-2xl">02</span>
              <span>Keeps the catalog free and open to all.</span>
            </li>
            <li className="flex gap-4">
              <span className="font-display text-2xl">03</span>
              <span>100% goes to the artist.</span>
            </li>
          </ul>
        </div>

        <DonationForm />
      </div>
    </div>
  );
}
