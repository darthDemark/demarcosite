import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";
import { formatYear } from "@/lib/format";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/music/${project.slug}`} className="group block">
      <div className="card-hover relative aspect-square overflow-hidden rounded-lg bg-surface">
        <Image
          src={project.artwork_url}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="font-display text-lg uppercase tracking-tight text-inverse">
            {project.title}
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-condensed text-sm uppercase tracking-[0.15em]">
          {project.title}
        </span>
        <span className="text-xs uppercase tracking-[0.2em] text-gray-medium">
          {project.type} · {formatYear(project.release_date)}
        </span>
      </div>
    </Link>
  );
}
