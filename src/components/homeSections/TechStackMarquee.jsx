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
  return (
    <div className={styles.techMarqueeWrapper} role="group" aria-label="AI and data science tools">
      <div className={styles.techMarquee}>
        {[...aiTools, ...aiTools].map((tool, i) => (
          <span
            className={styles.techItem}
            key={`${tool}-${i}`}
            role={i < aiTools.length ? "img" : undefined}
            aria-label={i < aiTools.length ? tool : undefined}
            aria-hidden={i >= aiTools.length ? "true" : undefined}
          >
            <ToolLogo name={tool} />
            <span className={styles.techLabel}>{tool}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
