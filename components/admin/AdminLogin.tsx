"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="shell flex min-h-[70vh] items-center justify-center">
      <form onSubmit={submit} className="w-full max-w-sm">
        <p className="eyebrow mb-4">Restricted</p>
        <h1 className="display-type text-display">Admin</h1>
        <p className="mt-4 text-gray-dark">Enter the admin password to continue.</p>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Password"
          className="mt-8 w-full border-b border-ink bg-transparent pb-3 text-xl outline-none"
          autoFocus
        />
        {status === "error" ? (
          <p className="mt-3 text-sm text-gray-dark">Incorrect password.</p>
        ) : null}
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary mt-8 w-full disabled:opacity-50"
        >
          {status === "loading" ? "Checking…" : "Enter Dashboard"}
        </button>
      </form>
    </div>
  );
}
