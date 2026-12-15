import { buildMeta } from "@/lib/seo";
import UniversitiesClient from "./UniversitiesClient";
import StudentReviews from "@/components/homeSections/StudentReviews";

export const metadata = buildMeta({
  title: "100+ Partner Indian Universities & Colleges",
  description:
    "Explore NIDADS tie-ups with 100+ Indian universities and colleges offering Data Science, AI, and Analytics degree, diploma, and certificate programs.",
  path: "/universities",
});

export default function UniversitiesPage() {
  return (
    <>
      <UniversitiesClient />
      <StudentReviews />
    </>
  );
}
