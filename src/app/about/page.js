import Section1About from "@/components/AboutSection/section1about";
import AboutSection2 from "@/components/AboutSection/AboutSection2";

import StudentReviews from "@/components/homeSections/StudentReviews";
import FounderSection from "@/components/AboutSection/FounderSection";
import { buildMeta } from "@/lib/seo";
import aboutPageSchema from "@/data/about-page-schema.json";
import Expert from "../../components/homeSections/ExpertMentors"

import MissionSection from "@/components/AboutSection/MissionSection"
import StatsSection from "@/components/AboutSection/StatsSection"

import Form from "../../components/homeSections/formend"

export const metadata = buildMeta({
  title: "About Us | Best Data Science & Analytics Institute in Delhi",
  description:
    "Meet the team behind our Data Science & Data Analytics Course. Learn our mission, mentors, and proven track record of student success worldwide.",
  path: "/about",
  keywords: [
    "about nidads",
    "data science and data analytics institute",
    "Best institute for data science and data analytics course",
    "best data science training institute",
    "Best Data Science Institute",
    "Best Data Analytics Institute",
    "Data Science Institute with Placement",
    "Data Analytics Institute with Placement",
    "Data Science Certification Program",
    "Data Analytics Certification Program",
    "Advanced Data Science Program",
    "best data science institute near me",
    "best data analytics institute near me",
  ],
});

export default function AboutPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <Section1About />
      <StatsSection />
      <AboutSection2 />
      <MissionSection />
      <FounderSection />
      <Expert />
      <StudentReviews />
      <Form />
    </main>
  );
}
