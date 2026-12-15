import VideoTestimonials from "@/components/homeSections/VideoTestimonials";
import StudentReviews from "@/components/homeSections/StudentReviews";
import { getVideoReviews } from "@/lib/video-reviews";
import { buildMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = buildMeta({
  title: "Student Video Reviews | NIDADS",
  description: "Watch student experiences and reviews of NIDADS data science, analytics, and AI courses.",
  path: "/reviews",
});

export default async function ReviewsPage() {
  const storedReviews = await getVideoReviews({ publishedOnly: false });
  const reviews = storedReviews.filter((review) => review.isPublished);
  return <main><VideoTestimonials reviews={storedReviews.length ? reviews : undefined} showAll /><StudentReviews /></main>;
}
