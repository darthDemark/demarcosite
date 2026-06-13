import {
  getAllComments,
  getAnalyticsEvents,
  getDonations,
  getPhotos,
  getProjects,
  getSubscribers,
  getVideos,
} from "@/lib/data";
import { computeAnalytics } from "@/lib/analytics";
import { isAdminAuthed, isAdminProtected } from "@/lib/admin-auth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthed();
  const protectedMode = isAdminProtected();

  if (!authed) {
    return <AdminLogin />;
  }

  const [projects, videos, photos, comments, subscribers, donations, events] =
    await Promise.all([
      getProjects(),
      getVideos(),
      getPhotos(),
      getAllComments(),
      getSubscribers(),
      getDonations(),
      getAnalyticsEvents(),
    ]);

  const summary = computeAnalytics(events, donations, subscribers);

  return (
    <AdminDashboard
      summary={summary}
      projects={projects}
      videos={videos}
      photos={photos}
      comments={comments}
      subscribers={subscribers}
      donations={donations}
      protectedMode={protectedMode}
      demoMode={!protectedMode}
    />
  );
}
