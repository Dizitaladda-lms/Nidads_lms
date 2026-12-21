import dynamic from "next/dynamic";
import CareerPrograms from "@/components/homeSections/CareerPrograms";
import HomeScrollAnimator from "@/components/homeSections/HomeScrollAnimator";
import HomeSection1 from "@/components/homeSections/homeSection1";
import PlatformRatings from "@/components/homeSections/PlatformRatings";
import TrustedCompanies from "@/components/homeSections/TrustedCompanies";
import WhyLearnWithNidads from "@/components/homeSections/WhyLearnWithNidads";
import ExpertMentors from "@/components/homeSections/ExpertMentors";
import WhatYouWillLearn from "@/components/homeSections/WhatYouWillLearn";
import NewSection from "@/components/homeSections/placement";
import ProjectComparison from "@/components/homeSections/ProjectComparison";
import PostGraduationProgram from "@/components/homeSections/PostGraduationProgram";

// Lazy-load below-the-fold interactive sections to reduce initial JS bundle & improve FCP/TBT
const CourseSection2 = dynamic(() => import("../components/CourseSection/CourseSection2"));
const VSCodeLabSection = dynamic(() => import("@/components/homeSections/VSCodeLabSection"));
const IndustryHiringInsights = dynamic(() => import("@/components/homeSections/IndustryHiringInsights"));
const ProjectsShowcase = dynamic(() => import("@/components/homeSections/ProjectShowcase"));
const CertificateSection = dynamic(() => import("@/components/homeSections/CertificateSection"));
const GallerySection = dynamic(() => import("@/components/homeSections/gallerySection"));
const Videostest = dynamic(() => import("@/components/homeSections/videostest"));
const VideoTestimonials = dynamic(() => import("@/components/homeSections/VideoTestimonials"));
const StudentReviews = dynamic(() => import("@/components/homeSections/StudentReviews"));
const TechStackMarquee = dynamic(() => import("@/components/homeSections/TechStackMarquee"));
const FormEnd = dynamic(() => import("@/components/homeSections/formend.jsx"));
const Hero8 = dynamic(() => import("@/components/homeSections/Hero8"));
import { buildMeta } from "@/lib/seo";
import { getHomeFaqs } from "@/lib/home-faqs";
import { getVideoReviews } from "@/lib/video-reviews";
import homePageSchema from "@/data/homepage-schema.json";
import styles from "./homepageSections.module.css";

const _baseMeta = buildMeta({
  title: "Data Science & Analytics Institute in Delhi | NIDADS",
  description:
    "Learn Data Science, Analytics and AI at NIDADS, Delhi. Explore Python, SQL, Power BI, machine learning, practical projects and expert-led training.",
  path: "/",
  keywords: [
    "Data Science and Data Analytics Course",
    "data science course",
    "data analytics course",
    "python for data science",
    "artificial intelligence and data science",
    "data science course for beginners",
    "data analytics course for beginners",
    "Data Science Course with Placement",
    "Data Analytics Course with Placement",
    "data science Course in Delhi",
    "data analyst course in delhi",
    "data science institute in delhi",
    "data analytics institute in delhi",
  ],
});

export const metadata = {
  ..._baseMeta,
  title: {
    absolute: "Data Science & Analytics Institute in Delhi | NIDADS",
  },
};

export const revalidate = 3600;

export default async function Home() {
  const homeFaqs = await getHomeFaqs();
  const storedVideoReviews = await getVideoReviews({ publishedOnly: false });
  const videoReviews = storedVideoReviews.filter((review) => review.isPublished);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }} />
      <HomeScrollAnimator className={styles.sections}>
        <HomeSection1 />
        <PlatformRatings />
        <WhyLearnWithNidads />
        <CourseSection2 />
        <VSCodeLabSection />
        <VideoTestimonials reviews={storedVideoReviews.length ? videoReviews : undefined} />
        <StudentReviews />
        <TechStackMarquee />
        <NewSection />
        <IndustryHiringInsights />
        <ProjectsShowcase />
        <TrustedCompanies />
        <ExpertMentors />
        <WhatYouWillLearn />
        <CareerPrograms />
        <ProjectComparison />
        <CertificateSection />
        <PostGraduationProgram />
        <GallerySection />
        <Videostest />

        {/* <PrSection /> */}
        <FormEnd />
        <Hero8 faqs={homeFaqs} />
      </HomeScrollAnimator>
    </>
  );
}
