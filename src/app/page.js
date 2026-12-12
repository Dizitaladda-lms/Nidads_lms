import dynamic from "next/dynamic";
import CareerPrograms from "@/components/homeSections/CareerPrograms";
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

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Nidads",
  "image": "https://www.nidads.com/Nidads-2.webp",
  "@id": "https://maps.app.goo.gl/jKRJLQA2zwRaeJMu9",
  "url": "",
  "telephone": "919205436796",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Savitri Cinema, Space time building, Greater Kailash II",
    "addressLocality": "New Delhi",
    "postalCode": "110048",
    "addressCountry": "IN"
  }
};

const collegeOrUniversitySchema = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  "name": "National institute of data analytics and data science",
  "alternateName": "nidads",
  "url": "https://www.nidads.com/",
  "logo": "https://www.nidads.com/Nidads-2.webp",
  "sameAs": [
    "https://www.instagram.com/nidads_official/",
    "https://in.linkedin.com/in/national-institute-of-data-analytics-and-data-science-28b709381"
  ]
};

export const revalidate = 3600;

export default async function Home() {
  const homeFaqs = await getHomeFaqs();
  const storedVideoReviews = await getVideoReviews({ publishedOnly: false });
  const videoReviews = storedVideoReviews.filter((review) => review.isPublished);
  const dynamicFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collegeOrUniversitySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dynamicFaqSchema) }} />
      <div className={styles.sections}>
        <HomeSection1 />
        <PlatformRatings />
        <WhyLearnWithNidads />
        <CourseSection2 />
        <VideoTestimonials reviews={storedVideoReviews.length ? videoReviews : undefined} />
        <StudentReviews />
        <TechStackMarquee />
        <NewSection />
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
      </div>
    </>
  );
}
