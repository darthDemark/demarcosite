import { getVideos } from "@/lib/data";
import { VideoCard } from "@/components/cards/VideoCard";
import { TrackEvent } from "@/components/analytics/TrackEvent";

export const metadata = {
  title: "Videos",
  description: "Music videos, live performances, and documentaries.",
};

export default async function VideosPage() {
  const videos = await getVideos();
  const [feature, ...rest] = videos;

  return (
    <div className="shell py-12 sm:py-16">
      <TrackEvent type="visit" />
      <header className="max-w-3xl">
        <p className="eyebrow mb-4">Watch</p>
        <h1 className="display-type text-hero">Videos</h1>
        <p className="mt-6 text-lg text-gray-dark">
          Official videos, live recordings, visualizers, and long-form film.
        </p>
      </header>

      {feature ? (
        <div className="mt-12">
          <div className="mx-auto max-w-4xl">
            <VideoCard video={feature} />
          </div>
        </div>
      ) : null}

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
