import dynamic from "next/dynamic";
import { buildMeta } from "@/lib/seo";
import { getVideoReviews } from "@/lib/video-reviews";
import SkillingWithSchoolingClient from "./SkillingWithSchoolingClient";

const VideoTestimonials = dynamic(() =>
  import("@/components/homeSections/VideoTestimonials")
);
const StudentReviews = dynamic(() =>
  import("@/components/homeSections/StudentReviews")
);
const ProjectsShowcase = dynamic(() =>
  import("@/components/homeSections/ProjectShowcase")
);

export const metadata = buildMeta({
  title: "Skilling with Schooling | AI, Python & Data Skills for School Students",
  description:
    "Learn Python, Machine Learning, SQL, Excel, and Statistics alongside school education up to Class 12. Hands-on projects and beginner-friendly tech training at NIDADS.",
  path: "/skilling-with-schooling",
  noIndex: true,
});

export const revalidate = 3600;

export default async function SkillingWithSchoolingPage() {
  const storedVideoReviews = await getVideoReviews({ publishedOnly: false });
  const videoReviews = storedVideoReviews.filter((review) => review.isPublished);

  return (
    <>
      <SkillingWithSchoolingClient />
      <VideoTestimonials
        reviews={storedVideoReviews.length ? videoReviews : undefined}
      />
      <StudentReviews />
      <ProjectsShowcase />
    </>
  );
}
