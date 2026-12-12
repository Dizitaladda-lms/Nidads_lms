import AdminVideoReviews from "@/components/AdminVideoReviews";
import { getVideoReviews } from "@/lib/video-reviews";

export const metadata = { title: "Video Portal", robots: { index: false, follow: false, noarchive: true } };

export default async function VideoPortalPage() {
  const reviews = await getVideoReviews({ publishedOnly: false });
  return <AdminVideoReviews initialReviews={reviews} />;
}
