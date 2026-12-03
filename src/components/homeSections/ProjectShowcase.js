"use client";

import { useState, useEffect, useCallback } from "react";
import styles from "./ProjectShowcase.module.css";

/**
 * Single source of truth for Portfolio Projects.
 * Replace `image` paths with your real screenshots in /public/projects/
 */
const PROJECTS = [
  {
    tag: "Data Science",
    title: "Dark Store Demand Twin",
    description:
      "Forecast hyperlocal grocery demand and simulate stock movement across delivery hubs before the rush hits.",
    stack: ["Python", "XGBoost", "Prophet", "FastAPI"],
    stat: "Stockouts reduced by 30% across 18 dark stores",
    image: "/projects/project-01.jpg",
    demoUrl: "#demo-dark-store",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Analyst",
    title: "Midnight Basket Drop Analysis",
    description:
      "Uncover why late-night ecommerce users abandon carts and which nudges actually recover revenue.",
    stack: ["SQL", "Python", "Power BI", "Cohort Analysis"],
    stat: "Recovered 14.5% of abandoned checkout revenue",
    image: "/projects/project-02.jpg",
    demoUrl: "#demo-midnight-basket",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Science",
    title: "Hospital Readmission Radar",
    description:
      "Build a risk scoring engine that flags high-risk patients early and explains the drivers behind each prediction.",
    stack: ["Scikit-learn", "SHAP", "Pandas", "Streamlit"],
    stat: "89% AUC score on 30-day readmission risk",
    image: "/projects/project-03.jpg",
    demoUrl: "#demo-hospital-radar",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Analyst",
    title: "Airport Delay Storyboard",
    description:
      "Break down route, carrier, and seasonal delay patterns into a dashboard built for operations teams.",
    stack: ["Tableau", "BigQuery", "SQL", "Excel"],
    stat: "Cut operations reporting time from 4 hrs to 5 mins",
    image: "/projects/project-04.jpg",
    demoUrl: "#demo-airport-delay",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Science",
    title: "Fraud Constellation Mapper",
    description:
      "Detect suspicious payment behavior by combining anomaly detection with relationship graphs between merchants and users.",
    stack: ["Python", "Isolation Forest", "NetworkX", "PostgreSQL"],
    stat: "False positives dropped by 24% in simulated tests",
    image: "/projects/project-05.jpg",
    demoUrl: "#demo-fraud-mapper",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Analyst",
    title: "Subscription Rescue Room",
    description:
      "Track churn signals, payment failures, and feature adoption to surface the strongest renewal levers.",
    stack: ["SQL", "dbt", "Power BI", "DAX"],
    stat: "Identified top 3 churn triggers saving 11% MRR",
    image: "/projects/project-06.jpg",
    demoUrl: "#demo-subscription-rescue",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Science",
    title: "Crop Stress Vision Engine",
    description:
      "Use image-based classification to identify disease and water stress signals in farm imagery.",
    stack: ["TensorFlow", "Keras", "OpenCV", "Python"],
    stat: "93.4% classification accuracy across 6 crop classes",
    image: "/projects/project-07.jpg",
    demoUrl: "#demo-crop-vision",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Analyst",
    title: "Retail Shelf Heatmap",
    description:
      "Analyze SKU performance, dead inventory, and category cannibalization across store clusters.",
    stack: ["Python", "Pandas", "Tableau", "SQL"],
    stat: "Freed up 19% dead inventory working capital",
    image: "/projects/project-08.jpg",
    demoUrl: "#demo-retail-heatmap",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Science",
    title: "Creator Churn Oracle",
    description:
      "Predict which creators are about to go inactive and recommend retention interventions based on engagement patterns.",
    stack: ["PyTorch", "LightGBM", "Feature Store", "SQL"],
    stat: "Improved 60-day creator retention by 17%",
    image: "/projects/project-09.jpg",
    demoUrl: "#demo-creator-oracle",
    githubUrl: "https://github.com",
  },
  {
    tag: "Data Analyst",
    title: "EdTech Cohort Pulseboard",
    description:
      "Measure learner retention, assignment completion, and mentor impact across student cohorts.",
    stack: ["Power BI", "SQL", "Python", "Statistics"],
    stat: "Tracked 15,000+ learner milestones in real time",
    image: "/projects/project-10.jpg",
    demoUrl: "#demo-edtech-pulse",
    githubUrl: "https://github.com",
  },
];

export default function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgError, setImgError] = useState({});
  const n = PROJECTS.length;

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % n);
  }, [n]);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + n) % n);
  }, [n]);

  // Keyboard navigation: Esc closes lightbox, Arrow keys switch projects
  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxOpen) {
        if (e.key === "Escape") {
          setLightboxOpen(false);
        }
        return;
      }

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  const project = PROJECTS[active];
  const numberLabel = String(active + 1).padStart(2, "0");
  const totalLabel = String(n).padStart(2, "0");
  const hasImgError = Boolean(imgError[active]);

  return (
    <section className={styles.section} aria-label="Portfolio Projects">
      <div className={styles.inner}>
        {/* ── LEFT COLUMN: Project Details & Navigation ── */}
        <div className={styles.leftPanel} key={`left-${active}`}>
          <span className={styles.sectionTag}>PORTFOLIO PROJECTS</span>

          <div className={styles.counterRow}>
            <span className={styles.counterCur}>{numberLabel}</span>
            <span className={styles.counterSep}>&nbsp;/&nbsp;</span>
            <span className={styles.counterTotal}>{totalLabel}</span>
          </div>

          <span className={styles.trackBadge}>{project.tag}</span>

          <h2 className={styles.projectTitle}>{project.title}</h2>

          <p className={styles.projectBlurb}>{project.description}</p>

          {/* Tech Stack Chips */}
          <div className={styles.stackRow} aria-label="Tech stack">
            {project.stack.map((tech) => (
              <span key={tech} className={styles.stackChip}>
                {tech}
              </span>
            ))}
          </div>

          {/* Key Result Line */}
          <div className={styles.statLine}>
            <span className={styles.statDot} aria-hidden="true" />
            <span>{project.stat}</span>
          </div>

          {/* Up / Down Arrow Buttons + Dots */}
          <div className={styles.navRow}>
            <button
              type="button"
              onClick={handlePrev}
              className={styles.navBtn}
              aria-label="Previous project"
            >
              ↑
            </button>
            <button
              type="button"
              onClick={handleNext}
              className={styles.navBtn}
              aria-label="Next project"
            >
              ↓
            </button>

            <div className={styles.dots} role="tablist" aria-label="Select project">
              {PROJECTS.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Project ${i + 1}: ${item.title}`}
                  onClick={() => setActive(i)}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ""}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: White Card with Gradient Top Border & 16:9 Image ── */}
        <div className={styles.rightPanel}>
          <article className={styles.card} key={`card-${active}`}>
            <div className={styles.cardTopBar}>
              <span className={styles.cardNumBadge}>{numberLabel}</span>
              <span className={styles.cardCategory}>{project.tag}</span>
            </div>

            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.cardDesc}>{project.description}</p>

            {/* 16:9 Clickable Image Area */}
            <button
              type="button"
              className={styles.imageTrigger}
              onClick={() => !hasImgError && setLightboxOpen(true)}
              aria-label={`Expand preview image for ${project.title}`}
            >
              {hasImgError ? (
                <div className={styles.imagePlaceholder}>
                  <span className={styles.placeholderTitle}>{project.title}</span>
                  <span className={styles.placeholderPath}>{project.image}</span>
                </div>
              ) : (
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.tag} dashboard preview`}
                  loading="lazy"
                  className={styles.projectImage}
                  onError={() =>
                    setImgError((prev) => ({ ...prev, [active]: true }))
                  }
                />
              )}
            </button>

            {/* Action Buttons */}
            <div className={styles.cardActions}>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.demoBtn}
              >
                Live demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.githubBtn}
              >
                GitHub
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* ── LIGHTBOX MODAL ── */}
      {lightboxOpen && !hasImgError && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
            >
              ✕
            </button>
            <img
              src={project.image}
              alt={`${project.title} enlarged preview`}
              className={styles.lightboxImage}
            />
          </div>
        </div>
      )}
    </section>
  );
}
