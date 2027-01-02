import { buildMeta } from "@/lib/seo";
import SkillingWithSchoolingClient from "./SkillingWithSchoolingClient";

export const metadata = buildMeta({
  title: "Skilling with Schooling | AI, Python & Data Skills for School Students",
  description:
    "Learn Python, Machine Learning, SQL, Excel, and Statistics alongside school education up to Class 12. Hands-on projects and beginner-friendly tech training at NIDADS.",
  path: "/skilling-with-schooling",
  noIndex: true,
});

export default function SkillingWithSchoolingPage() {
  return <SkillingWithSchoolingClient />;
}
