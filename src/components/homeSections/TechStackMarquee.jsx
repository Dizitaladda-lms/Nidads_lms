import React from "react";
import styles from "./TechStackMarquee.module.css";
import { ToolLogo } from "./WhatYouWillLearn";

const aiTools = [
  "Python",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "PyTorch",
  "Keras",
  "OpenAI",
  "Jupyter",
  "Hugging Face",
  "Spark",
  "Power BI",
  "Tableau",
  "Excel",
  "BigQuery",
  "MySQL",
];

export default function TechStackMarquee() {
  const renderTools = (rowId, isDecorative = false) =>
    [...aiTools, ...aiTools].map((tool, i) => (
      <span
        className={styles.iconCard}
        key={`${rowId}-${tool}-${i}`}
        title={tool}
        role={!isDecorative && i < aiTools.length ? "img" : undefined}
        aria-label={!isDecorative && i < aiTools.length ? tool : undefined}
        aria-hidden={isDecorative || i >= aiTools.length ? "true" : undefined}
      >
        <ToolLogo name={tool} />
      </span>
    ));

  return (
    <section
      className={styles.section}
      aria-labelledby="tech-stack-heading"
    >
      <header className={styles.header}>
        <span className={styles.eyebrow}>Industry-Standard Tech Stack</span>
        <h2 id="tech-stack-heading" className={styles.title}>
          Master <span className={styles.highlight}>16+ Data Science &amp; AI Tools</span>
        </h2>
        <p className={styles.subtitle}>
          Hands-on mastery of Python, Machine Learning, Generative AI, and Business Intelligence tools used by top hiring teams.
        </p>
      </header>

      <div className={styles.marqueeWrapper} role="group" aria-label="AI and data science tools">
        <div className={`${styles.marqueeTrack} ${styles.marqueeLeft}`}>
          {renderTools("left")}
        </div>
        <div className={`${styles.marqueeTrack} ${styles.marqueeRight}`} aria-hidden="true">
          {renderTools("right", true)}
        </div>
      </div>
    </section>
  );
}
