import Link from "next/link";
import { buildMeta } from "@/lib/seo";

export const metadata = buildMeta({
  title: "UG & PG Courses",
  description:
    "NIDADS UG & PG Courses — UGC-aligned undergraduate and postgraduate pathways in Data Science, Data Analytics, and Artificial Intelligence.",
  path: "/ug-pg-courses",
  noIndex: true,
});

export default function UgPgCoursesPage() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        background: "#f8fafc",
      }}
    >
      <section
        style={{
          maxWidth: "720px",
          width: "100%",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "20px",
          padding: "48px 32px",
          textAlign: "center",
          boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            padding: "6px 14px",
            borderRadius: "999px",
            background: "#eff6ff",
            color: "#1d4ed8",
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "16px",
          }}
        >
          NIDADS Degree &amp; PG Pathways
        </span>
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 700,
            color: "#0f172a",
            margin: "0 0 14px",
          }}
        >
          UG &amp; PG Courses
        </h1>
        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.65,
            color: "#475569",
            margin: "0 auto 28px",
            maxWidth: "560px",
          }}
        >
          Our dedicated UG &amp; PG Courses hub is being prepared. You can
          explore our Degree Program in AI, PG Program in AI, or Diploma
          programs below.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <Link
            href="/course/degree-program-in-ai"
            style={{
              padding: "12px 24px",
              borderRadius: "10px",
              background: "#2563eb",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "15px",
              textDecoration: "none",
            }}
          >
            Degree Program in AI
          </Link>
          <Link
            href="/course/pg-program-in-ai"
            style={{
              padding: "12px 24px",
              borderRadius: "10px",
              background: "#f1f5f9",
              color: "#0f172a",
              fontWeight: 600,
              fontSize: "15px",
              textDecoration: "none",
            }}
          >
            PG Program in AI
          </Link>
        </div>
      </section>
    </main>
  );
}
