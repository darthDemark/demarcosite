import Image from "next/image";
import Link from "next/link";
import {
  getLatestProject,
  getPhotos,
  getProjects,
  getVideos,
} from "@/lib/data";
import { projectToQueue } from "@/lib/player-helpers";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PlayAlbumButton, TrackList } from "@/components/player/PlayControls";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { VideoCard } from "@/components/cards/VideoCard";
import { TrackEvent } from "@/components/analytics/TrackEvent";
import { formatCount, formatYear } from "@/lib/format";

export default async function HomePage() {
  const [latest, projects, videos, photos] = await Promise.all([
    getLatestProject(),
    getProjects(),
    getVideos(),
    getPhotos(),
  ]);

  const queue = projectToQueue(latest);
  const durations = (latest.tracks ?? []).map((t) => t.duration_seconds);
  const previous = projects.filter((p) => p.id !== latest.id);
  const latestVideos = videos.slice(0, 3);
  const latestPhotos = photos.slice(0, 6);

  return (
    <>
      <TrackEvent type="visit" />

      {/* HERO — latest project as the centerpiece */}
      <section className="shell pt-10 sm:pt-16">
        <p className="eyebrow mb-6 animate-fade-up">Latest Project</p>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h1 className="display-type text-hero animate-fade-up">
              {latest.title}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-dark animate-fade-up">
              {latest.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up">
              <PlayAlbumButton tracks={queue} label="Play Album" />
              <ButtonLink href={`/music/${latest.slug}`} variant="secondary">
                View Project
              </ButtonLink>
            </div>
            <div className="mt-8 flex gap-8 text-xs uppercase tracking-[0.2em] text-gray-medium animate-fade-up">
              <span>{latest.type}</span>
              <span>{formatYear(latest.release_date)}</span>
              <span>{formatCount(latest.plays)} plays</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-xl bg-surface shadow-soft animate-fade-up">
              <Image
                src={latest.artwork_url}
                alt={latest.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRACKLIST */}
      <Section>
        <SectionHeading eyebrow="Tracklist" title={latest.title} />
        <div className="mt-8 max-w-3xl">
          <TrackList tracks={queue} durations={durations} />
        </div>
      </Section>

      {/* PREVIOUS PROJECTS */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Archive"
          title="Previous Projects"
          action={{ label: "All Music", href: "/music" }}
        />
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {previous.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>

      {/* LATEST VIDEOS */}
      <Section>
        <SectionHeading
          eyebrow="Watch"
          title="Latest Videos"
          action={{ label: "All Videos", href: "/videos" }}
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {latestVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </Section>

      {/* LATEST PHOTOS */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="Gallery"
          title="Latest Photos"
          action={{ label: "All Photos", href: "/photos" }}
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {latestPhotos.map((photo) => (
            <Link
              key={photo.id}
              href="/photos"
              className="card-hover relative aspect-square overflow-hidden rounded-lg bg-bg"
            >
              <Image
                src={photo.image_url}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover"
              />
            </Link>
          ))}
        </div>
      </Section>

      {/* SUPPORT CTA */}
      <Section>
        <div className="rounded-2xl bg-ink px-8 py-16 text-center text-inverse sm:px-16 sm:py-24">
          <p className="eyebrow mb-6 text-gray-medium">Support the work</p>
          <h2 className="display-type text-display">Tip Heron</h2>
          <p className="mx-auto mt-6 max-w-md text-gray-light">
            Independent music, made without compromise. Your support keeps the
            record turning.
          </p>
          <div className="mt-10 flex justify-center">
            <ButtonLink
              href="/support"
              variant="secondary"
              className="border-inverse text-inverse hover:bg-inverse hover:text-ink"
            >
              Tip Heron
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
