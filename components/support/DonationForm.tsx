"use client";

import { useState } from "react";
import { formatMoney } from "@/lib/format";

const PRESETS = [500, 1000, 2500, 5000];

export function DonationForm() {
  const [amount, setAmount] = useState<number>(1000);
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [notice, setNotice] = useState<string | null>(null);

  const effectiveAmount = custom
    ? Math.round(parseFloat(custom) * 100)
    : amount;

  async function donate() {
    setNotice(null);
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 100) {
      setNotice("Please choose an amount of at least $1.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount_cents: effectiveAmount,
          name,
          message,
        }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url as string;
        return;
      }
      setNotice(
        data.message ??
          data.error ??
          "Unable to start checkout right now. Please try again.",
      );
    } catch {
      setNotice("Network error. Please try again.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div className="rounded-2xl bg-bg p-6 shadow-soft sm:p-10">
      <p className="eyebrow mb-6">Choose an amount</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PRESETS.map((preset) => {
          const active = !custom && amount === preset;
          return (
            <button
              key={preset}
              onClick={() => {
                setAmount(preset);
                setCustom("");
              }}
              className={`rounded-full py-4 font-display text-2xl transition-colors ${
                active
                  ? "bg-ink text-inverse"
                  : "bg-surface text-ink hover:bg-gray-light"
              }`}
            >
              {formatMoney(preset)}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <label className="eyebrow mb-2 block">Custom amount (USD)</label>
        <div className="flex items-center gap-2 border-b border-ink/20 pb-2">
          <span className="font-display text-2xl">$</span>
          <input
            type="number"
            min={1}
            inputMode="decimal"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="Other"
            className="w-full bg-transparent font-display text-2xl outline-none placeholder:text-gray-medium"
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="w-full border-b border-ink/20 bg-transparent pb-2 outline-none focus:border-ink"
        />
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Leave a message (optional)"
          className="w-full border-b border-ink/20 bg-transparent pb-2 outline-none focus:border-ink"
        />
      </div>

      {notice ? (
        <p className="mt-6 rounded-lg bg-surface px-4 py-3 text-sm text-gray-dark">
          {notice}
        </p>
      ) : null}

      <button
        onClick={donate}
        disabled={status === "loading"}
        className="btn-primary mt-8 w-full disabled:opacity-50"
      >
        {status === "loading"
          ? "Redirecting…"
          : `Tip ${formatMoney(effectiveAmount || 0)}`}
      </button>
      <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-gray-medium">
        Secure checkout via Stripe
      </p>
    </div>
  );
}
