import { buildMeta } from "@/lib/seo";
import SkillingWithSchoolingClient from "./SkillingWithSchoolingClient";

export const metadata = buildMeta({
  title: "Skilling with Schooling | NIDADS Skilling Programme",
  description:
    "NIDADS Skilling Programme for 10th pass and above learners — 5 beginner-friendly courses in Machine Learning, Python, SQL, Excel, and Statistics.",
  path: "/skilling-with-schooling",
  noIndex: true,
});

export default function SkillingWithSchoolingPage() {
  return <SkillingWithSchoolingClient />;
}
