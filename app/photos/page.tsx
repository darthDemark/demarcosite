import { getPhotos } from "@/lib/data";
import { PhotoGallery } from "@/components/photos/PhotoGallery";
import { TrackEvent } from "@/components/analytics/TrackEvent";

export const metadata = {
  title: "Photos",
  description: "Editorial photography — studio, performances, and behind the scenes.",
};

export default async function PhotosPage() {
  const photos = await getPhotos();

  return (
    <div className="shell py-12 sm:py-16">
      <TrackEvent type="visit" />
      <header className="max-w-3xl">
        <p className="eyebrow mb-4">Gallery</p>
        <h1 className="display-type text-hero">Photos</h1>
        <p className="mt-6 text-lg text-gray-dark">
          An editorial archive in grayscale. Studio sessions, performances,
          behind the scenes, promo, and lifestyle.
        </p>
      </header>

      <div className="mt-12">
        <PhotoGallery photos={photos} />
      </div>
    </div>
  );
}
