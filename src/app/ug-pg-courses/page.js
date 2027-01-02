import { buildMeta } from "@/lib/seo";
import UgPgCoursesClient from "./UgPgCoursesClient";

export const metadata = buildMeta({
  title: "UG & PG Courses | Data Science, Analytics & AI Programs",
  description:
    "Explore NIDADS UG & PG Courses — 4 Undergraduate and 5 Postgraduate programmes in Data Analytics, Data Science, Data Engineering, and AI.",
  path: "/ug-pg-courses",
  noIndex: true,
});

export default function UgPgCoursesPage() {
  return <UgPgCoursesClient />;
}
