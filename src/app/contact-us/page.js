import ContactSection from "@/components/ContactSection/ContactSection";
import { buildMeta } from "@/lib/seo";
import contactPageSchema from "@/data/contact-page-schema.json";

export const metadata = buildMeta({
  title: "Contact Our Data Science & Data Analytics Training Experts",
  description:
    "Contact our experts for Data Science and Data Analytics Course details, fees, syllabus, certification, admissions, and placement assistance.",
  path: "/contact-us",
  keywords: [
    "data science course admission enquiry",
    "data science course free demo class",
    "data analytics course fees and contact details",
    "data science course near me contact number",
    "data science course book free counselling session",
    "Contact Data Science Institute",
    "Enroll in Data Science Course",
  ],
});

export default function ContactPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactSection />
    </main>
  );
}
