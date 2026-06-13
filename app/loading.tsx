export default function Loading() {
  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center">
      <div className="flex items-end gap-1.5" aria-label="Loading">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="w-1.5 animate-pulse rounded-full bg-ink"
            style={{
              height: `${12 + (i % 3) * 10}px`,
              animationDelay: `${i * 120}ms`,
            }}
          />
        ))}
      </div>
      <p className="eyebrow mt-6">Loading</p>
    </div>
  );
}
