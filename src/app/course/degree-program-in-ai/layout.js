import { buildMeta } from "@/lib/seo";
import degreeProgramAiSchema from "@/data/course-schemas/degree-program-in-ai.json";

export const metadata = buildMeta({
  title: "Degree Program in Artificial Intelligence | Career",
  description:
    "Enroll in our Degree Program in Artificial Intelligence and gain AI skills, hands-on projects, industry certification, and placement support.",
  path: "/course/degree-program-in-ai",
  ogImage: "https://www.nidads.com/TensorFlow%20(1)/Diploma%20in%20Data%20Analytics%20&%20AI%20(12%20Months)%20SQL.png",
  keywords: [
    "artificial intelligence degree program",
    "artificial intelligence degree",
    "artificial intelligence course",
    "ai degree program",
    "artificial intelligence certification",
    "ai certification",
    "ai course",
    "artificial intelligence and machine learning",
    "ai engineering course",
    "btech artificial intelligence",
    "artificial intelligence course with placement",
    "ai certificate course",
    "artificial intelligence engineering",
    "machine learning and ai course",
    "generative ai course",
    "professional ai certification",
    "advanced artificial intelligence course",
    "artificial intelligence training",
    "ai career program",
    "artificial intelligence program",
    "ai and machine learning certification",
    "artificial intelligence online degree",
    "job oriented ai course",
    "ai training institute",
    "ai training with internship",
    "degree program in artificial intelligence",
    "degree program in AI",
    "UGC approved AI degree",
    "DU SOL AI",
    "Amity University AI",
    "NIDADS degree",
    "artificial intelligence degree Delhi",
  ],
});

export default function DegreeLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(degreeProgramAiSchema) }}
      />
      {children}
    </>
  );
}
