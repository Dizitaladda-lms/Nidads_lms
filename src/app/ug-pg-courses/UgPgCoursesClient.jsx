"use client";

import { useState } from "react";
import { ToolLogo } from "@/components/homeSections/WhatYouWillLearn";
import styles from "./ugPgCourses.module.css";

const UG_PROGRAMMES = [
  {
    id: "ug-1",
    stage: "UG Programme 1",
    title:
      "3-Year Comprehensive Bachelor's (Data Analytics / Data Science / Data Engineering)",
    timeFrame: "6 Semesters • 3 Years (36 Months)",
    accent: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
    tag: "Bachelor's Track",
    tools: ["Excel", "Python", "Power BI", "Tableau", "Scikit-learn", "Spark"],
  },
  {
    id: "ug-2",
    stage: "UG Programme 2",
    title: "Certification in Data Analytics and AI",
    timeFrame: "3 Months (12 Weeks)",
    accent: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)",
    tag: "UG Certification",
    tools: ["Excel", "Power BI", "MySQL", "Python"],
  },
  {
    id: "ug-3",
    stage: "UG Programme 3",
    title: "Applied Data Analytics with Python and SQL",
    timeFrame: "12 Weeks (96 Hours)",
    accent: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
    tag: "Python & SQL",
    tools: ["Python", "NumPy", "Pandas", "MySQL", "Jupyter"],
  },
  {
    id: "ug-4",
    stage: "UG Programme 4",
    title: "Business Intelligence with Power BI and Tableau",
    timeFrame: "10 Weeks (80 Hours)",
    accent: "linear-gradient(135deg, #15803d 0%, #22c55e 100%)",
    tag: "BI & Dashboards",
    tools: ["Power BI", "Tableau", "Excel", "MySQL"],
  },
];

const PG_PROGRAMMES = [
  {
    id: "pg-1",
    stage: "PG Programme 1",
    title:
      "2-Year Masters Program (Data Analytics / Data Engineering / Data Science)",
    timeFrame: "4 Semesters • 2 Years",
    accent: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
    tag: "Master's Track",
    tools: ["Python", "MySQL", "Power BI", "Tableau", "Scikit-learn", "Spark"],
  },
  {
    id: "pg-2",
    stage: "PG Programme 2",
    title: "Diploma in Data Analytics and AI",
    timeFrame: "12 Months (48 Weeks)",
    accent: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%)",
    tag: "PG Diploma",
    tools: ["Excel", "Power BI", "MySQL", "Python", "Pandas"],
  },
  {
    id: "pg-3",
    stage: "PG Programme 3",
    title: "Diploma in Data Science and AI",
    timeFrame: "12 Months",
    accent: "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%)",
    tag: "AI & Deep Learning",
    tools: ["Python", "MySQL", "Scikit-learn", "TensorFlow", "PyTorch", "Spark"],
  },
  {
    id: "pg-4",
    stage: "PG Programme 4",
    title: "Advanced Certification in Data Analytics and AI",
    timeFrame: "6 Months (24 Weeks)",
    accent: "linear-gradient(135deg, #0f766e 0%, #10b981 100%)",
    tag: "Advanced Track",
    tools: ["Excel", "Power BI", "MySQL", "Python"],
  },
  {
    id: "pg-5",
    stage: "PG Programme 5",
    title: "Advanced Certification in Data Science and AI",
    timeFrame: "6 Months (24 Weeks)",
    accent: "linear-gradient(135deg, #7e22ce 0%, #a855f7 100%)",
    tag: "Data Science & ML",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "Jupyter"],
  },
];

export default function UgPgCoursesClient() {
  const [activeFilter, setActiveFilter] = useState("all");

  const openEnquiry = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("openEnquiryPopup"));
    }
  };

  const showUg = activeFilter === "all" || activeFilter === "ug";
  const showPg = activeFilter === "all" || activeFilter === "pg";

  const renderCard = (prog) => (
    <article key={prog.id} className={styles.card}>
      <div>
        <div
          className={styles.cardCover}
          style={{ background: prog.accent }}
        >
          <span className={styles.coverStage}>{prog.stage}</span>
          <span className={styles.coverTag}>{prog.tag}</span>
        </div>

        <div className={styles.cardBody}>
          <span className={styles.durationBadge}>⏱ {prog.timeFrame}</span>
          <h3 className={styles.cardTitle}>{prog.title}</h3>

          <div className={styles.toolsSection}>
            <span className={styles.toolsLabel}>Tools Covered</span>
            <div className={styles.toolsRow}>
              {prog.tools.map((tool) => (
                <div key={tool} className={styles.toolChip} title={tool}>
                  <span className={styles.toolIcon}>
                    <ToolLogo name={tool} />
                  </span>
                  <span className={styles.toolName}>{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <button type="button" className={styles.cardBtn} onClick={openEnquiry}>
          Apply / Enquire →
        </button>
      </div>
    </article>
  );

  return (
    <div className={styles.page}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <span className={styles.campaignBadge}>
              UG &amp; PG Career Pathways
            </span>
            <h1 className={styles.heroTitle}>
              Career-Focused{" "}
              <span className={styles.heroAccent}>UG &amp; PG Courses</span> in
              Data Science, Analytics &amp; AI
            </h1>
            <p className={styles.heroSubtitle}>
              Structured undergraduate and postgraduate programs built around
              industry tools, live semester projects, capstone training, and
              placement preparation — for college students, fresh graduates, and
              working professionals.
            </p>

            <div className={styles.heroPills}>
              <span className={styles.heroPill}>
                🎓 4 UG Programmes (10 Weeks to 3 Years)
              </span>
              <span className={styles.heroPill}>
                🚀 5 PG Programmes (6 Months to 2 Years)
              </span>
            </div>

            <div className={styles.heroActions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={openEnquiry}
              >
                Enquire Now →
              </button>
              <a href="#ug-pg-programmes" className={styles.secondaryBtn}>
                Explore All 9 Programmes
              </a>
            </div>
          </div>

          <div className={styles.heroSummaryCard}>
            <div className={styles.summaryHeader}>UG &amp; PG Snapshot</div>
            <div className={styles.summaryGrid}>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>4 UG Tracks</div>
                <div className={styles.summaryLabel}>
                  Bachelor&apos;s &amp; foundational certifications
                </div>
              </div>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>5 PG Tracks</div>
                <div className={styles.summaryLabel}>
                  Master&apos;s, Diplomas &amp; advanced tracks
                </div>
              </div>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>Live Capstones</div>
                <div className={styles.summaryLabel}>
                  Real datasets &amp; portfolio projects
                </div>
              </div>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>Career Support</div>
                <div className={styles.summaryLabel}>
                  Resume, mock interviews &amp; guidance
                </div>
              </div>
            </div>
            <div className={styles.summaryFooter}>
              <span>✓</span>
              <span>
                Hybrid online &amp; classroom training with 1:1 mentor support.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* UG & PG PROGRAMMES CARDS SECTION */}
      <section id="ug-pg-programmes" className={styles.programmesSection}>
        <header className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>9 Career Tracks</span>
          <h2 className={styles.sectionTitle}>
            Choose Your UG or PG Programme
          </h2>
          <p className={styles.sectionSubtitle}>
            Explore industry-aligned tools, flexible durations, and project-based
            tracks across Undergraduate and Postgraduate pathways.
          </p>
        </header>

        <div className={styles.filterTabs} role="tablist" aria-label="Filter courses">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            className={`${styles.filterTab} ${
              activeFilter === "all" ? styles.filterTabActive : ""
            }`}
            onClick={() => setActiveFilter("all")}
          >
            All Programmes (9)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "ug"}
            className={`${styles.filterTab} ${
              activeFilter === "ug" ? styles.filterTabActive : ""
            }`}
            onClick={() => setActiveFilter("ug")}
          >
            UG Programmes (4)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "pg"}
            className={`${styles.filterTab} ${
              activeFilter === "pg" ? styles.filterTabActive : ""
            }`}
            onClick={() => setActiveFilter("pg")}
          >
            PG Programmes (5)
          </button>
        </div>

        {showUg && (
          <div className={styles.groupBlock}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>Undergraduate (UG) Programmes</h3>
              <span className={styles.groupCount}>4 Programmes</span>
            </div>
            <div className={styles.cardsGrid}>
              {UG_PROGRAMMES.map(renderCard)}
            </div>
          </div>
        )}

        {showPg && (
          <div className={styles.groupBlock}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>Postgraduate (PG) Programmes</h3>
              <span className={styles.groupCount}>5 Programmes</span>
            </div>
            <div className={styles.cardsGrid}>
              {PG_PROGRAMMES.map(renderCard)}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
