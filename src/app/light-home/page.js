import { buildMeta } from "@/lib/seo";
import LightHomeClient from "./LightHomeClient";

export const metadata = buildMeta({
  title: "Data Science & Analytics Institute in Delhi | NIDADS",
  description:
    "Learn Data Science, Analytics and AI at NIDADS, Greater Kailash, Delhi. Explore Python, SQL, Power BI, machine learning, practical projects and expert-led training.",
  path: "/light-home",
});

export default function LightHomePage() {
  return <LightHomeClient />;
}
