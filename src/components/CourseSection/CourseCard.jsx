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
 * Reusable Dark Course Card Component
 */
export default function CourseCard({ course }) {
  const visibleTools = normalizeTools(course).slice(0, MAX_TOOLS);
  const academy = course.academy || "NIDADS Academy";
  const reviewsCount = (course.reviews ?? course.students ?? 0).toLocaleString();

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
                  {tool.icon ? (
                    <img
                      src={tool.icon}
                      alt=""
                      className={styles.toolIcon}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className={styles.toolBadge}
                      style={{ backgroundColor: getBadgeColor(tool.name) }}
                      aria-hidden="true"
                    >
                      {tool.name.charAt(0).toUpperCase()}
                    </span>
                  )}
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
