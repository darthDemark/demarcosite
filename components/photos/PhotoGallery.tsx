"use client";

import Image from "next/image";
import { useState } from "react";
import { Share2, X } from "lucide-react";
import type { Photo, PhotoCategory } from "@/lib/types";
import { Comments } from "@/components/social/Comments";
import { LikeButton } from "@/components/social/LikeButton";
import { formatCount } from "@/lib/format";

const CATEGORIES: { value: PhotoCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "studio", label: "Studio" },
  { value: "performances", label: "Performances" },
  { value: "behind-the-scenes", label: "Behind The Scenes" },
  { value: "promo", label: "Promo" },
  { value: "lifestyle", label: "Lifestyle" },
];

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<PhotoCategory | "all">("all");
  const [active, setActive] = useState<Photo | null>(null);
  const [shared, setShared] = useState(false);

  const visible =
    filter === "all" ? photos : photos.filter((p) => p.category === filter);

  async function share(photo: Photo) {
    const url = `${window.location.origin}/photos#${photo.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: photo.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 1800);
      }
    } catch {
      /* user dismissed share sheet */
    }
  }

  return (
    <div>
      <div className="marquee-mask -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.value}
            onClick={() => setFilter(c.value)}
            className={`shrink-0 rounded-full px-5 py-2 font-condensed text-xs uppercase tracking-[0.18em] transition-colors ${
              filter === c.value
                ? "bg-ink text-inverse"
                : "bg-surface text-gray-dark hover:bg-gray-light"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
        {visible.map((photo) => (
          <button
            key={photo.id}
            onClick={() => setActive(photo)}
            className="card-hover block w-full overflow-hidden rounded-lg bg-surface"
          >
            <Image
              src={photo.image_url}
              alt={photo.title}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="h-auto w-full object-cover"
            />
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-bg lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-bg/90 text-ink"
            >
              <X size={18} />
            </button>

            <div className="relative flex-1 bg-black">
              <Image
                src={active.image_url}
                alt={active.title}
                width={active.width}
                height={active.height}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="max-h-[50vh] w-full object-contain lg:max-h-[90vh]"
              />
            </div>

            <div className="flex w-full flex-col overflow-y-auto p-6 lg:w-96">
              <p className="eyebrow">{active.category.replace(/-/g, " ")}</p>
              <h2 className="mt-2 font-condensed text-xl uppercase tracking-wide">
                {active.title}
              </h2>
              <p className="mt-1 text-xs text-gray-medium">
                {formatCount(active.views)} views
              </p>

              <div className="mt-4 flex items-center gap-3">
                <LikeButton
                  targetType="photo"
                  targetId={active.id}
                  initialLikes={active.likes}
                />
                <button onClick={() => share(active)} className="btn-ghost btn-sm">
                  <Share2 size={16} />
                  {shared ? "Copied" : "Share"}
                </button>
              </div>

              <div className="mt-8 border-t border-ink/10 pt-6">
                <Comments
                  targetType="photo"
                  targetId={active.id}
                  initialComments={[]}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
