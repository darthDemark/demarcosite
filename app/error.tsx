"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error in logs without crashing the UI.
    console.error(error);
  }, [error]);

  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow mb-6">Something broke</p>
      <h1 className="display-type text-hero">Static &amp; noise</h1>
      <p className="mt-6 max-w-md text-lg text-gray-dark">
        We hit an unexpected error. The session is still safe — try again.
      </p>
      <div className="mt-10">
        <Button onClick={reset}>Try Again</Button>
      </div>
    </div>
  );
}
