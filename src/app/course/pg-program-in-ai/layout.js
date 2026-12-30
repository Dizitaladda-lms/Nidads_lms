import { buildMeta } from "@/lib/seo";
import pgProgramAiSchema from "@/data/course-schemas/pg-program-in-ai.json";

export const metadata = buildMeta({
  title: "PG Program in Artificial Intelligence | Placement Support",
  description:
    "Enroll in our Post Graduation Program in Artificial Intelligence with hands-on AI projects, industry certification, expert mentors, and placement support.",
  path: "/course/pg-program-in-ai",
  ogImage: "https://www.nidads.com/Nidads-2.webp",
  keywords: [
    "post graduate program in artificial intelligence",
    "artificial intelligence course",
    "ai course",
    "artificial intelligence certification",
    "ai certification",
    "ai and machine learning course",
    "artificial intelligence and machine learning",
    "post graduate ai program",
    "ai engineering course",
    "ai course with placement",
    "artificial intelligence certification course",
    "machine learning and ai course",
    "generative ai course",
    "professional ai certification",
    "advanced artificial intelligence course",
    "artificial intelligence training",
    "ai career program",
    "ai engineer course",
    "ai training institute",
    "ai certification with placement",
    "deep learning course",
    "nlp course",
    "applied artificial intelligence",
    "job oriented ai course",
    "post graduate program in artificial intelligence with placement",
    "PG program in AI",
    "postgraduate AI program",
    "masters in AI Delhi",
    "UGC approved PG AI",
    "NIDADS PG program",
    "artificial intelligence masters India",
  ],
});

export default function PgLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pgProgramAiSchema) }}
      />
      {children}
    </>
  );
}
