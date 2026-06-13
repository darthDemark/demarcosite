import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getComments, getVideoById, getVideos } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { VideoCard } from "@/components/cards/VideoCard";
import { Comments } from "@/components/social/Comments";
import { LikeButton } from "@/components/social/LikeButton";
import { TrackEvent } from "@/components/analytics/TrackEvent";
import { formatCount, formatDate } from "@/lib/format";

export async function generateStaticParams() {
  const videos = await getVideos();
  return videos.map((v) => ({ id: v.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const video = await getVideoById(id);
  if (!video) return { title: "Video" };
  return { title: video.title, description: video.description };
}

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const video = await getVideoById(id);
  if (!video) notFound();

  const [comments, all] = await Promise.all([
    getComments("video", video.id),
    getVideos(),
  ]);
  const related = all.filter((v) => v.id !== video.id).slice(0, 3);

  return (
    <div className="shell py-10 sm:py-14">
      <TrackEvent type="video_view" targetId={video.id} />

      <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-ink">
            <iframe
              src={video.video_url}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="display-type text-section">{video.title}</h1>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gray-medium">
                {formatCount(video.views)} views · {formatDate(video.published_at)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <LikeButton
                targetType="video"
                targetId={video.id}
                initialLikes={video.likes}
              />
              <ButtonLink href="/support" variant="secondary" small>
                Tip Heron
              </ButtonLink>
            </div>
          </div>

          <p className="mt-6 max-w-2xl leading-relaxed text-gray-dark">
            {video.description}
          </p>

          <div className="mt-12 border-t border-ink/10 pt-12">
            <Comments
              targetType="video"
              targetId={video.id}
              initialComments={comments}
            />
          </div>
        </div>

        <aside>
          <p className="eyebrow mb-6">Related</p>
          <div className="space-y-8">
            {related.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
