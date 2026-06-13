import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-surface">
      <div className="shell py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4">Heron Demarco</p>
            <h2 className="display-type text-display leading-none">
              Dangerous
              <br />
              Ink
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Explore"
              links={[
                { href: "/music", label: "Music" },
                { href: "/videos", label: "Videos" },
                { href: "/photos", label: "Photos" },
              ]}
            />
            <FooterCol
              title="Connect"
              links={[
                { href: "/live", label: "Live" },
                { href: "/support", label: "Support" },
                { href: "/admin", label: "Admin" },
              ]}
            />
            <FooterCol
              title="Listen"
              links={[
                { href: "https://open.spotify.com", label: "Spotify" },
                { href: "https://music.apple.com", label: "Apple Music" },
                { href: "https://www.youtube.com", label: "YouTube" },
              ]}
            />
          </div>
        </div>

        <div className="hairline mt-12 flex flex-col gap-2 pt-6 text-xs uppercase tracking-[0.2em] text-gray-medium sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Dangerous Ink</span>
          <span>A premium digital music platform</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <ul className="space-y-2">
        {links.map((l) => {
          const external = l.href.startsWith("http");
          return (
            <li key={l.href}>
              {external ? (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-condensed text-sm uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
                >
                  {l.label}
                </a>
              ) : (
                <Link
                  href={l.href}
                  className="font-condensed text-sm uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
                >
                  {l.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
