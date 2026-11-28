import { buildMeta } from "@/lib/seo";
import UniversitiesClient from "./UniversitiesClient";

export const metadata = buildMeta({
  title: "100+ Partner Indian Universities & Colleges | NIDADS",
  description:
    "Explore NIDADS tie-ups with 100+ leading Indian universities and colleges. Discover Data Science, AI, and Analytics degree, diploma, and certification programs offered across campuses.",
  path: "/universities",
});

export default function UniversitiesPage() {
  return <UniversitiesClient />;
}
