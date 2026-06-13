import type { ReactNode } from "react";
import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h2 className="display-type text-section">{title}</h2>
      </div>
      {action ? (
        <Link
          href={action.href}
          className="eyebrow shrink-0 whitespace-nowrap pb-2 text-ink transition-opacity hover:opacity-60"
        >
          {action.label} →
        </Link>
      ) : null}
    </div>
  );
}

export function Section({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`shell py-16 sm:py-24 ${className ?? ""}`}>
      {children}
    </section>
  );
}
