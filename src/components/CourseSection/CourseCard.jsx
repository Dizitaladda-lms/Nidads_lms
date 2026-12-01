"use client";

import React from "react";
import Link from "next/link";
import styles from "./CourseCard.module.css";

// Single constant to easily adjust the maximum tools displayed per card
export const MAX_TOOLS = 3;

const BADGE_COLORS = [
  "#3b8bff",
  "#2f5bff",
  "#06b6d4",
  "#8b5cf6",
  "#f59e0b",
  "#10b981",
];

const TOOL_LABELS = {
  Python: "Core programming",
  "Python & Pandas": "Data manipulation",
  "NumPy & Pandas": "Data manipulation",
  SQL: "Database querying",
  "SQL & NoSQL": "Database querying",
  "SQL & BigQuery": "Cloud & SQL",
  "Google BigQuery": "Cloud warehouse",
  Tableau: "Data visualization",
  "Power BI": "BI dashboards",
  DAX: "Analytics formulas",
  dbt: "Data modeling",
  Excel: "Data analysis",
  "Advanced Excel": "Spreadsheet modeling",
  "Data Visualization": "Visual storytelling",
  Statistics: "Statistical analysis",
  "Machine Learning": "Predictive models",
  "Deep Learning": "Neural networks",
  "Big Data & Cloud": "Cloud pipelines",
  "Model Deployment": "Production AI",
  MLOps: "AI operations",
  GitHub: "Version control",
  "Generative AI": "LLMs & GenAI",
};

function getBadgeColor(name) {
  const index = name.charCodeAt(0) % BADGE_COLORS.length;
  return BADGE_COLORS[index];
}

function normalizeTools(course) {
  if (Array.isArray(course.tools) && course.tools.length > 0) {
    return course.tools;
  }
  const topics = Array.isArray(course.topics) ? course.topics : [];
  return topics.map((topic) => ({
    name: topic,
    label: TOOL_LABELS[topic] || "Core skill",
    icon: null,
  }));
}

/**
 * Renders a crisp SVG icon for recognized tools, falling back to a letter badge.
 */
function ToolIcon({ tool }) {
  if (tool.icon) {
    return (
      <img
        src={tool.icon}
        alt=""
        className={styles.toolIcon}
        aria-hidden="true"
      />
    );
  }

  const key = tool.name.toLowerCase();

  // Python
  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} aria-hidden="true">
        <path
          d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4v1.5h3.2v.5H7.5S5 5.1 5 8.5s2.2 3.3 2.2 3.3h1.3v-1.6s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V3.9S16.8 2 11.9 2zm-1.8 1.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4v-1.5H12v-.5h4.5s2.5.3 2.5-3.1-2.2-3.3-2.2-3.3h-1.3v1.6s.1 2.2-2.2 2.2H9.6s-2.1 0-2.1 2v2.1S7.2 22 12.1 22zm1.8-1.2c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  // GitHub
  if (key.includes("github") || key.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} aria-hidden="true">
        <path
          fill="#e2e8f0"
          d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
        />
      </svg>
    );
  }

  // Excel
  if (key.includes("excel")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#1D6F42" />
        <path
          d="M8.5 8l3 4-3 4h2.1l1.9-2.7L14.4 16h2.1l-3-4 3-4h-2.1l-1.9 2.7L10.6 8H8.5z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  // Power BI / Dashboards
  if (key.includes("power bi") || key.includes("dax") || key.includes("dashboard")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} aria-hidden="true">
        <rect x="4" y="13" width="3.5" height="8" rx="1" fill="#F2C811" />
        <rect x="10.2" y="8.5" width="3.5" height="12.5" rx="1" fill="#F59E0B" />
        <rect x="16.5" y="4" width="3.5" height="17" rx="1" fill="#FBBF24" />
      </svg>
    );
  }

  // Tableau
  if (key.includes("tableau")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} aria-hidden="true">
        <path stroke="#E97627" strokeWidth="2.2" strokeLinecap="round" d="M12 3v6M9 6h6" />
        <path stroke="#5B8FA8" strokeWidth="2" strokeLinecap="round" d="M6 10v4M4 12h4" />
        <path stroke="#E97627" strokeWidth="2" strokeLinecap="round" d="M18 10v4M16 12h4" />
        <path stroke="#4E79A7" strokeWidth="2.2" strokeLinecap="round" d="M12 15v6M9 18h6" />
      </svg>
    );
  }

  // SQL / BigQuery / NoSQL
  if (key.includes("sql") || key.includes("bigquery") || key.includes("data")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7" ry="2.8" fill="#38bdf8" />
        <path
          d="M5 6v5.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6"
          stroke="#38bdf8"
          strokeWidth="1.8"
          fill="#0284c7"
          fillOpacity="0.35"
        />
        <path
          d="M5 11.5V17c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5.5"
          stroke="#60a5fa"
          strokeWidth="1.8"
          fill="#1d4ed8"
          fillOpacity="0.35"
        />
      </svg>
    );
  }

  // dbt
  if (key.includes("dbt")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} aria-hidden="true">
        <polygon points="12,3 20,8 20,16 12,21 4,16 4,8" fill="#FF694B" />
        <circle cx="12" cy="12" r="3" fill="#ffffff" />
      </svg>
    );
  }

  // NumPy / Pandas / Statistics / Visualization
  if (key.includes("numpy") || key.includes("pandas") || key.includes("stat") || key.includes("visual")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
        <path d="M7 16l3.5-4.5 3 2.5L17 8.5" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Machine Learning / Deep Learning / AI / MLOps
  if (key.includes("learning") || key.includes("ai") || key.includes("ml") || key.includes("cloud")) {
    return (
      <svg viewBox="0 0 24 24" className={styles.toolIcon} fill="none" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="3" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.7" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="#60a5fa" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.5" fill="#38bdf8" />
      </svg>
    );
  }

  // Fallback colored letter badge
  return (
    <span
      className={styles.toolBadge}
      style={{ backgroundColor: getBadgeColor(tool.name) }}
      aria-hidden="true"
    >
      {tool.name.charAt(0).toUpperCase()}
    </span>
  );
}

/**
 * Reusable Dark Course Card Component
 */
export default function CourseCard({ course }) {
  const visibleTools = normalizeTools(course).slice(0, MAX_TOOLS);
  const academy = course.academy || "NIDADS Academy";
  const numericReviews =
    typeof course.reviews === "number"
      ? course.reviews
      : course.students ?? (Array.isArray(course.reviews) ? course.reviews.length : 0);
  const reviewsCount = numericReviews.toLocaleString();

  return (
    <article className={styles.card}>
      {/* Top 16:9 image area (no text overlay) */}
      <div className={styles.imageWrapper}>
        <img
          src={course.image}
          alt={course.title}
          className={styles.image}
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className={styles.body}>
        <h3 className={styles.title}>{course.title}</h3>

        {/* Academy on left, Duration pill on right */}
        <div className={styles.metaRow}>
          <span className={styles.academy}>{academy}</span>
          <span className={styles.durationPill}>{course.duration}</span>
        </div>

        {/* Star rating row */}
        <div className={styles.ratingRow}>
          <span className={styles.star} aria-hidden="true">
            ★
          </span>
          <span className={styles.ratingValue}>{course.rating}</span>
          <span className={styles.reviews}>({reviewsCount} reviews)</span>
        </div>

        {/* Tools list (capped at MAX_TOOLS) */}
        {visibleTools.length > 0 && (
          <ul className={styles.toolsList} aria-label="Tools covered">
            {visibleTools.map((tool) => (
              <li key={tool.name} className={styles.toolRow}>
                <div className={styles.toolLeft}>
                  <ToolIcon tool={tool} />
                  <span className={styles.toolName}>{tool.name}</span>
                </div>
                <span className={styles.toolLabel}>{tool.label}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Bottom action buttons (always aligned at bottom) */}
        <div className={styles.actions}>
          <Link href={`/course/${course.slug}`} className={styles.readMoreBtn}>
            Read more
          </Link>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.dispatchEvent(new Event("openEnquiryPopup"));
              }
            }}
            className={styles.enrollBtn}
          >
            Enroll now
          </button>
        </div>
      </div>
    </article>
  );
}
