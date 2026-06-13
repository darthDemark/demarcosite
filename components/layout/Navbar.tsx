"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/music", label: "Music" },
  { href: "/videos", label: "Videos" },
  { href: "/photos", label: "Photos" },
  { href: "/live", label: "Live" },
  { href: "/support", label: "Support" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bg/80 backdrop-blur-md">
      <nav className="shell flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl uppercase tracking-tight"
          onClick={() => setOpen(false)}
        >
          Dangerous Ink
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-condensed text-sm uppercase tracking-[0.2em] transition-opacity hover:opacity-100 ${
                  active ? "opacity-100" : "opacity-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/admin"
            className="font-condensed text-xs uppercase tracking-[0.2em] text-gray-medium transition-colors hover:text-ink"
          >
            Admin
          </Link>
        </div>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-ink/10 bg-bg md:hidden">
          <div className="shell flex flex-col py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 font-condensed text-lg uppercase tracking-[0.2em]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="py-3 font-condensed text-sm uppercase tracking-[0.2em] text-gray-medium"
            >
              Admin
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
