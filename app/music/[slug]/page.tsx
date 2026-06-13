import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getComments, getProjectBySlug, getProjects } from "@/lib/data";
import { projectToQueue } from "@/lib/player-helpers";
import { ButtonLink } from "@/components/ui/Button";
import { PlayAlbumButton, TrackList } from "@/components/player/PlayControls";
import { Comments } from "@/components/social/Comments";
import { LikeButton } from "@/components/social/LikeButton";
import { TrackEvent } from "@/components/analytics/TrackEvent";
import { formatCount, formatDate } from "@/lib/format";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const queue = projectToQueue(project);
  const durations = (project.tracks ?? []).map((t) => t.duration_seconds);
  const comments = await getComments("album", project.id);

  return (
    <div>
      <TrackEvent type="visit" targetId={project.id} />

      <section className="shell pt-10 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface shadow-soft">
            <Image
              src={project.artwork_url}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="eyebrow mb-4">
              {project.type} · {formatDate(project.release_date)}
            </p>
            <h1 className="display-type text-display">{project.title}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-dark">
              {project.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PlayAlbumButton tracks={queue} label="Play Album" />
              <ButtonLink href="/support" variant="secondary">
                Tip Heron
              </ButtonLink>
              <LikeButton
                targetType="album"
                targetId={project.id}
                initialLikes={Math.round(project.plays / 12)}
              />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gray-medium">
              {formatCount(project.plays)} plays
            </p>
          </div>
        </div>
      </section>

      <section className="shell grid gap-12 py-16 lg:grid-cols-[2fr_1fr]">
        <div>
          <p className="eyebrow mb-6">Tracklist</p>
          <TrackList tracks={queue} durations={durations} />
        </div>
        <aside>
          <p className="eyebrow mb-6">Credits</p>
          <p className="leading-relaxed text-gray-dark">{project.credits}</p>
        </aside>
      </section>

      <section className="shell border-t border-ink/10 py-16">
        <Comments
          targetType="album"
          targetId={project.id}
          initialComments={comments}
        />
      </section>
    </div>
  );
}
