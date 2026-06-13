"use client";

export function BarChart({
  data,
}: {
  data: { label: string; plays: number; views: number }[];
}) {
  const max = Math.max(1, ...data.map((d) => Math.max(d.plays, d.views)));

  return (
    <div>
      <div className="flex h-56 items-end gap-1.5">
        {data.map((d) => (
          <div
            key={d.label}
            className="group flex flex-1 flex-col items-center justify-end gap-1"
            title={`${d.label}: ${d.plays} plays, ${d.views} views`}
          >
            <div className="flex w-full items-end justify-center gap-0.5">
              <span
                className="w-1/2 rounded-t bg-ink transition-all"
                style={{ height: `${(d.plays / max) * 180}px` }}
              />
              <span
                className="w-1/2 rounded-t bg-gray-medium transition-all"
                style={{ height: `${(d.views / max) * 180}px` }}
              />
            </div>
            <span className="hidden text-[9px] text-gray-medium sm:block">
              {d.label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-6 text-xs uppercase tracking-[0.15em] text-gray-medium">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-ink" /> Plays
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-gray-medium" /> Views
        </span>
      </div>
    </div>
  );
}
