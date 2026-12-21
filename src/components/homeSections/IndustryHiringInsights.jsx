"use client";

import { Building2, Landmark, ArrowRight } from "lucide-react";
import PopupButton from "@/components/PopupButton";
import styles from "./IndustryHiringInsights.module.css";

const MARKET_STATS = [
  {
    value: "26%+",
    label: "Annual Hiring Growth",
    sub: "India Data Science & AI job openings growing YoY",
  },
  {
    value: "1.1M+",
    label: "Talent Demand in India",
    sub: "Analytics & AI specialists needed across enterprises",
  },
  {
    value: "₹6.5–18 LPA",
    label: "Industry Salary Band",
    sub: "From entry Data Analyst to ML & GenAI roles",
  },
  {
    value: "97%",
    label: "NIDADS Placement Rate",
    sub: "Job-ready portfolios with 100% placement support",
  },
];

const ROLE_SALARIES = [
  { role: "Data Analyst (SQL, Excel, Power BI)", salary: "₹5.5 – 8.5 LPA", pct: 54 },
  { role: "Business Intelligence & Analytics Lead", salary: "₹6.5 – 11 LPA", pct: 66 },
  { role: "Data Scientist (Python & Machine Learning)", salary: "₹9.0 – 16 LPA", pct: 84 },
  { role: "Machine Learning & GenAI Engineer", salary: "₹11.0 – 20 LPA", pct: 96 },
];

const PRIVATE_COMPANIES = [
  "TCS",
  "Infosys",
  "Accenture",
  "Deloitte",
  "Amazon",
  "Flipkart",
  "HDFC Bank",
  "JPMorgan Chase",
  "Paytm",
  "Zomato",
  "Wipro",
  "Cognizant",
];

const GOVT_ORGS = [
  {
    name: "ISRO",
    work: "Satellite imagery, remote sensing & geospatial AI models",
  },
  {
    name: "NIC (Digital India)",
    work: "National e-Governance dashboards & citizen data analytics",
  },
  {
    name: "DRDO",
    work: "Computer vision, predictive defence & autonomous AI systems",
  },
  {
    name: "UIDAI (Aadhaar)",
    work: "Large-scale biometric analytics & real-time data engineering",
  },
  {
    name: "RBI & NPCI",
    work: "UPI fraud detection, credit risk & financial data pipelines",
  },
  {
    name: "NITI Aayog & ONGC",
    work: "Public policy AI analytics & predictive energy forecasting",
  },
];

const GROWTH_POINTS = [
  { year: "2022", index: 100, x: 48, y: 145 },
  { year: "2023", index: 128, x: 146, y: 118 },
  { year: "2024", index: 162, x: 244, y: 88 },
  { year: "2025", index: 204, x: 342, y: 55 },
  { year: "2026", index: 256, x: 440, y: 24 },
];

export default function IndustryHiringInsights() {
  const polylinePoints = GROWTH_POINTS.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = `48,170 ${polylinePoints} 440,170`;

  return (
    <section
      className={styles.section}
      id="industry-hiring-insights"
      aria-labelledby="industry-insights-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Real-World Industry &amp; Hiring Data</span>
          <h2 id="industry-insights-heading" className={styles.title}>
            Real-World <span className={styles.highlight}>Data Science &amp; AI Job Market</span> Statistics
          </h2>
          <p className={styles.description}>
            Discover verified industry hiring growth, role-wise salary benchmarks, and top private &amp; Indian government organizations actively building with Data Science and AI.
          </p>
        </header>

        {/* 4 Key Statistics */}
        <div className={styles.statsGrid}>
          {MARKET_STATS.map((stat) => (
            <article key={stat.label} className={styles.statCard}>
              <p className={styles.statValue}>{stat.value}</p>
              <h3 className={styles.statLabel}>{stat.label}</h3>
              <p className={styles.statSub}>{stat.sub}</p>
            </article>
          ))}
        </div>

        {/* 2 Visual Graphs */}
        <div className={styles.chartsGrid}>
          {/* Chart 1: Hiring Demand Growth SVG */}
          <article className={styles.chartCard}>
            <div className={styles.chartHead}>
              <h3 className={styles.chartTitle}>India Data &amp; AI Hiring Growth Index (2022–2026)</h3>
              <p className={styles.chartSub}>Indexed job demand across Analytics, ML &amp; GenAI roles</p>
            </div>
            <div className={styles.svgWrap}>
              <svg
                viewBox="0 0 488 200"
                className={styles.chartSvg}
                role="img"
                aria-label="Line graph showing India Data and AI hiring growth from index 100 in 2022 to 256 in 2026"
              >
                <defs>
                  <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[40, 85, 130, 170].map((yLine) => (
                  <line
                    key={yLine}
                    x1="32"
                    y1={yLine}
                    x2="464"
                    y2={yLine}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />
                ))}

                <polygon points={areaPoints} fill="url(#areaFill)" />
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylinePoints}
                />

                {GROWTH_POINTS.map((pt) => (
                  <g key={pt.year}>
                    <circle cx={pt.x} cy={pt.y} r="5.5" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
                    <text
                      x={pt.x}
                      y={pt.y - 11}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#1d4ed8"
                    >
                      {pt.index}
                    </text>
                    <text
                      x={pt.x}
                      y="190"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="#475569"
                    >
                      {pt.year}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </article>

          {/* Chart 2: Role-Wise Salary Benchmark */}
          <article className={styles.chartCard}>
            <div className={styles.chartHead}>
              <h3 className={styles.chartTitle}>Average Annual Package by Role (India)</h3>
              <p className={styles.chartSub}>Real-world compensation ranges for skilled Data &amp; AI talent</p>
            </div>
            <div className={styles.barList}>
              {ROLE_SALARIES.map((item) => (
                <div key={item.role} className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{item.role}</span>
                    <span className={styles.barSalary}>{item.salary}</span>
                  </div>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div className={styles.barFill} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* Private & Government Organizations */}
        <div className={styles.orgsGrid}>
          <article className={styles.orgCard}>
            <h3 className={styles.orgCardTitle}>
              <Building2 size={18} color="#2563eb" aria-hidden="true" />
              <span>Top Private Companies Hiring</span>
            </h3>
            <p className={styles.orgCardSub}>
              Leading IT, consulting, fintech, and e-commerce giants hiring Python, SQL, Power BI, and ML professionals.
            </p>
            <div className={styles.companyChips}>
              {PRIVATE_COMPANIES.map((company) => (
                <span key={company} className={styles.companyChip}>
                  {company}
                </span>
              ))}
            </div>
          </article>

          <article className={styles.orgCard}>
            <h3 className={styles.orgCardTitle}>
              <Landmark size={18} color="#2563eb" aria-hidden="true" />
              <span>Indian Government &amp; PSU Organizations Using Data &amp; AI</span>
            </h3>
            <p className={styles.orgCardSub}>
              Major public-sector bodies actively running real-world Data Science, AI, and analytics missions:
            </p>
            <div className={styles.govtList}>
              {GOVT_ORGS.map((org) => (
                <div key={org.name} className={styles.govtItem}>
                  <p className={styles.govtName}>{org.name}</p>
                  <p className={styles.govtWork}>{org.work}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* SEO-Friendly Lead CTA Button */}
        <div className={styles.ctaWrap}>
          <PopupButton className={styles.ctaButton}>
            <span>Get Free Data Science &amp; AI Career Roadmap &amp; Counselling</span>
            <ArrowRight size={18} aria-hidden="true" />
          </PopupButton>
          <p className={styles.ctaNote}>
            Speak with a NIDADS career advisor for Diploma eligibility, syllabus, and 97% placement support.
          </p>
        </div>
      </div>
    </section>
  );
}
