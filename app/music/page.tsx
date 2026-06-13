import { getProjects } from "@/lib/data";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { TrackEvent } from "@/components/analytics/TrackEvent";

export const metadata = {
  title: "Music",
  description: "The complete discography of Heron Demarco.",
};

export default async function MusicPage() {
  const projects = await getProjects();

  return (
    <div className="shell py-12 sm:py-16">
      <TrackEvent type="visit" />
      <header className="max-w-3xl">
        <p className="eyebrow mb-4">Discography</p>
        <h1 className="display-type text-hero">Music</h1>
        <p className="mt-6 text-lg text-gray-dark">
          Albums, EPs, and singles. The complete catalog — press play on any
          cover and it follows you across the platform.
        </p>
      </header>

      <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
