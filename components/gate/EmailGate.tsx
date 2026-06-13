"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "di_entered";

export function EmailGate() {
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(true);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  useEffect(() => {
    setMounted(true);
    try {
      const has = window.localStorage.getItem(STORAGE_KEY);
      setEntered(Boolean(has));
    } catch {
      setEntered(false);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });
    } catch {
      // Never block entry on a network/config failure.
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setEntered(true);
  }

  function skip() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "skipped");
    } catch {
      /* ignore */
    }
    setEntered(true);
  }

  if (!mounted || entered) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-bg">
      <div className="shell flex h-16 items-center">
        <span className="font-display text-xl uppercase tracking-tight">
          Dangerous Ink
        </span>
      </div>

      <div className="flex flex-1 items-center">
        <div className="shell grid w-full gap-12 py-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-6">Heron Demarco</p>
            <h1 className="display-type text-hero">
              Enter
              <br />
              the record
            </h1>
            <p className="mt-6 max-w-md text-lg text-gray-dark">
              A premium listening experience. Drop your email to step inside the
              latest project and the full archive.
            </p>
          </div>

          <div className="w-full max-w-md justify-self-end">
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="eyebrow block" htmlFor="gate-email">
                Email address
              </label>
              <input
                id="gate-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="you@email.com"
                className="w-full border-b border-ink bg-transparent pb-3 text-2xl outline-none placeholder:text-gray-medium focus:border-ink"
              />
              {status === "error" ? (
                <p className="text-sm text-gray-dark">
                  Please enter a valid email address.
                </p>
              ) : null}
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full disabled:opacity-50"
              >
                {status === "loading" ? "Entering…" : "Enter Site"}
              </button>
              <button
                type="button"
                onClick={skip}
                className="block w-full text-center text-xs uppercase tracking-[0.2em] text-gray-medium transition-colors hover:text-ink"
              >
                Continue without email
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
