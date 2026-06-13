import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Video } from "@/lib/types";
import { formatCount } from "@/lib/format";

const categoryLabel: Record<string, string> = {
  "music-video": "Music Video",
  live: "Live",
  interview: "Interview",
  visualizer: "Visualizer",
  documentary: "Documentary",
};

export function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={`/videos/${video.id}`} className="group block">
      <div className="card-hover relative aspect-video overflow-hidden rounded-lg bg-surface">
        <Image
          src={video.thumbnail_url}
          alt={video.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bg/90 text-ink">
            <Play size={22} fill="currentColor" className="ml-1" />
          </span>
        </div>
      </div>
      <div className="mt-3">
        <p className="eyebrow">{categoryLabel[video.category] ?? video.category}</p>
        <h3 className="mt-1 font-condensed text-base uppercase leading-tight tracking-wide">
          {video.title}
        </h3>
        <p className="mt-1 text-xs text-gray-medium">
          {formatCount(video.views)} views
        </p>
      </div>
    </Link>
  );
}
