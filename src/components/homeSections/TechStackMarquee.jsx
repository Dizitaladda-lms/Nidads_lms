import React from "react";
import styles from "./homeSection.module.css";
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
        className={styles.techItem}
        key={`${rowId}-${tool}-${i}`}
        role={!isDecorative && i < aiTools.length ? "img" : undefined}
        aria-label={!isDecorative && i < aiTools.length ? tool : undefined}
        aria-hidden={isDecorative || i >= aiTools.length ? "true" : undefined}
      >
        <ToolLogo name={tool} />
        <span className={styles.techLabel}>{tool}</span>
      </span>
    ));

  return (
    <div className={styles.techMarqueeWrapper} role="group" aria-label="AI and data science tools">
      <div className={`${styles.techMarquee} ${styles.techMarqueeLeft}`}>
        {renderTools("left")}
      </div>
      <div className={`${styles.techMarquee} ${styles.techMarqueeRight}`} aria-hidden="true">
        {renderTools("right", true)}
      </div>
    </div>
  );
}
