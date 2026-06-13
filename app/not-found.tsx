import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="display-type text-hero">Off the record</h1>
      <p className="mt-6 max-w-md text-lg text-gray-dark">
        This page isn&apos;t part of the catalog. Let&apos;s get you back to the
        music.
      </p>
      <div className="mt-10">
        <ButtonLink href="/">Return Home</ButtonLink>
      </div>
    </div>
  );
}
