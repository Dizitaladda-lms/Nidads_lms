"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styles from "./WhatYouWillLearn.module.css";

// Single constant to limit tools displayed per card
const MAX_TOOLS = 3;

// Official brand-colored SVG logos for light tool tiles
export function ToolLogo({ name }) {
  switch (name) {
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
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

    case "Pandas":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <rect x="6" y="3" width="2.8" height="6" rx="0.6" fill="#150458" />
          <rect x="6" y="10.5" width="2.8" height="2.8" rx="0.6" fill="#FFCA00" />
          <rect x="6" y="14.8" width="2.8" height="6.2" rx="0.6" fill="#150458" />
          <rect x="11" y="5" width="2.8" height="14" rx="0.6" fill="#150458" />
          <rect x="16" y="3" width="2.8" height="6.2" rx="0.6" fill="#150458" />
          <rect x="16" y="10.7" width="2.8" height="2.8" rx="0.6" fill="#E70488" />
          <rect x="16" y="15" width="2.8" height="6" rx="0.6" fill="#150458" />
        </svg>
      );

    case "NumPy":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <polygon points="12,2 21,6.8 12,11.5 3,6.8" fill="#4DABCF" />
          <polygon points="3,8.2 11.2,12.5 11.2,21.8 3,17.2" fill="#4D77CF" />
          <polygon points="21,8.2 12.8,12.5 12.8,21.8 21,17.2" fill="#3B5BA9" />
        </svg>
      );

    case "Scikit-learn":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <circle cx="9.5" cy="13.5" r="6.5" fill="#F7931E" />
          <circle cx="16.5" cy="8.5" r="4.5" fill="#3499CD" fillOpacity="0.9" />
        </svg>
      );

    case "Jupyter":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="4.2" stroke="#F37626" strokeWidth="2.2" transform="rotate(-18 12 12)" />
          <circle cx="6.5" cy="6" r="1.7" fill="#767677" />
          <circle cx="18" cy="5.5" r="1.4" fill="#9E9E9E" />
          <circle cx="16.5" cy="18.5" r="1.8" fill="#767677" />
        </svg>
      );

    case "TensorFlow":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <path
            d="M12 2L3.5 7v3.8l5-2.9V21l3.5 1.8V13l3 1.7V11l-3-1.7V5.9l5.5 3.2V5.3L12 2z"
            fill="#FF6F00"
          />
          <path d="M15.5 11v3.7l5-2.9V8l-5 3z" fill="#FFA000" />
        </svg>
      );

    case "PyTorch":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} fill="none" aria-hidden="true">
          <path
            d="M16.9 7.1a7 7 0 1 1-9.8 0L12 2.2l1.6 1.6-4.9 4.9a4.7 4.7 0 1 0 6.6 0l1.6-1.6z"
            fill="#EE4C2C"
          />
          <circle cx="15.2" cy="5.8" r="1.5" fill="#EE4C2C" />
        </svg>
      );

    case "Hugging Face":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FFD21E" />
          <circle cx="8.8" cy="10" r="1.3" fill="#1E293B" />
          <circle cx="15.2" cy="10" r="1.3" fill="#1E293B" />
          <path d="M8.5 14c1 1.6 6 1.6 7 0" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="6.2" cy="13.5" r="1.8" fill="#FF9D00" />
          <circle cx="17.8" cy="13.5" r="1.8" fill="#FF9D00" />
        </svg>
      );

    case "Keras":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <path d="M5 3h4v7l6-7h5l-7 8 7 10h-5l-5-7-1 1v6H5z" fill="#D00000" />
          <path d="M9 10h4v5H9z" fill="#F04B45" />
        </svg>
      );

    case "OpenAI":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} fill="none" aria-hidden="true">
          <path d="M12 3.2 17.1 6v5.8L12 14.7 6.9 11.8V6L12 3.2Z" stroke="#10A37F" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m6.9 6 5.1 2.9L17.1 6M12 8.9v5.8m-5.1-2.9V18l5.1 2.8 5.1-2.8v-6.2" stroke="#10A37F" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="m6.9 18 5.1-2.9 5.1 2.9" stroke="#10A37F" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.8" fill="#00758F" />
          <path d="M5 6.2v5.4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.2" stroke="#00758F" strokeWidth="1.8" fill="#00758F" fillOpacity="0.2" />
          <path d="M5 11.8v5.4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5.4" stroke="#F29111" strokeWidth="1.8" fill="#F29111" fillOpacity="0.2" />
        </svg>
      );

    case "BigQuery":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="#4285F4" strokeWidth="2.4" />
          <rect x="7.5" y="10" width="1.8" height="3.5" rx="0.5" fill="#4285F4" />
          <rect x="10" y="8" width="1.8" height="5.5" rx="0.5" fill="#4285F4" />
          <rect x="12.5" y="9.2" width="1.8" height="4.3" rx="0.5" fill="#4285F4" />
          <line x1="15.4" y1="15.4" x2="20.5" y2="20.5" stroke="#4285F4" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case "Spark":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <path
            d="M13.5 2L9.2 10.5l4.3 1.2L10.2 22l8.5-11.2-4.7-1.3L13.5 2z"
            fill="#E25A1C"
          />
          <circle cx="18.5" cy="5.5" r="1.7" fill="#F59E0B" />
        </svg>
      );

    case "Power BI":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <rect x="4" y="13" width="3.8" height="8" rx="1" fill="#E6A100" />
          <rect x="10.1" y="8.5" width="3.8" height="12.5" rx="1" fill="#F2C811" />
          <rect x="16.2" y="4" width="3.8" height="17" rx="1" fill="#FBBF24" />
        </svg>
      );

    case "Tableau":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <path stroke="#E97627" strokeWidth="2.2" strokeLinecap="round" d="M12 3v6M9 6h6" />
          <path stroke="#4E79A7" strokeWidth="2" strokeLinecap="round" d="M6 10v4M4 12h4" />
          <path stroke="#59A14F" strokeWidth="2" strokeLinecap="round" d="M18 10v4M16 12h4" />
          <path stroke="#E97627" strokeWidth="2.2" strokeLinecap="round" d="M12 15v6M9 18h6" />
        </svg>
      );

    case "Excel":
      return (
        <svg viewBox="0 0 24 24" className={styles.toolSvg} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#1D6F42" />
          <path
            d="M8.5 8l3 4-3 4h2.1l1.9-2.7L14.4 16h2.1l-3-4 3-4h-2.1l-1.9 2.7L10.6 8H8.5z"
            fill="#ffffff"
          />
        </svg>
      );

    default:
      return (
        <span className={styles.toolFallback}>{name.charAt(0).toUpperCase()}</span>
      );
  }
}

// Single source of truth for all courses in this carousel
const COURSES = [
  {
    title: "Python for Data Science",
    description:
      "Write clean Python code for data wrangling, automation, and exploratory analysis.",
    image: "/whatYouLearn/python-data-science.jpg",
    tools: ["Python", "Pandas", "NumPy"],
  },
  {
    title: "Machine Learning & AI in Data Science",
    description:
      "Build, train, and evaluate predictive models using supervised and unsupervised algorithms.",
    image: "/whatYouLearn/ml-ai-data-science.jpg",
    tools: ["Scikit-learn", "Python", "Jupyter"],
  },
  {
    title: "Artificial Intelligence & Data Science",
    description:
      "Develop deep neural networks, NLP pipelines, and modern generative AI applications.",
    image: "/whatYouLearn/ai-data-science.jpg",
    tools: ["TensorFlow", "PyTorch", "Hugging Face"],
  },
  {
    title: "SQL & Big Data Analytics",
    description:
      "Query large relational databases and process distributed big data pipelines efficiently.",
    image: "/whatYouLearn/sql-big-data.jpg",
    tools: ["MySQL", "BigQuery", "Spark"],
  },
  {
    title: "Business Analytics Projects",
    description:
      "Transform business datasets into interactive executive dashboards and actionable insights.",
    image: "/whatYouLearn/business-analytics.jpg",
    tools: ["Power BI", "Tableau", "Excel"],
  },
];

export default function WhatYouWillLearn() {
  const swiperRef = useRef(null);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Centered Header */}
        <header className={styles.header}>
          <h2 className={styles.title}>
            What You <span className={styles.cyanText}>Learn</span> in Our Data
            Science &amp; Analytics Courses
          </h2>
          <p className={styles.subtitle}>
            Master industry-standard tools and hands-on skills to launch your data career.
          </p>
        </header>

        {/* Carousel Controls */}
        <div className={styles.carouselControls}>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            className={styles.navBtn}
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            className={styles.navBtn}
            aria-label="Next slide"
          >
            →
          </button>
        </div>

        {/* Responsive Carousel (3 slides desktop, 2 tablet, 1 mobile) */}
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop
          spaceBetween={24}
          slidesPerView={1.1}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className={styles.swiperContainer}
        >
          {COURSES.map((course, idx) => {
            const visibleTools = course.tools.slice(0, MAX_TOOLS);
            const badgeNumber = String(idx + 1).padStart(2, "0");

            return (
              <SwiperSlide key={course.title} className={styles.slideItem}>
                <article className={styles.card} tabIndex={0}>
                  {/* Top 16:9 Image Area */}
                  <div className={styles.imageWrapper}>
                    <img
                      src={course.image}
                      alt={course.title}
                      className={styles.image}
                      loading="lazy"
                    />
                    <span className={styles.numberBadge}>{badgeNumber}</span>
                  </div>

                  {/* Card Content */}
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{course.title}</h3>
                    <p className={styles.cardDescription}>{course.description}</p>

                    {/* Bottom 3 Light Tool Tiles */}
                    <div className={styles.toolsGrid}>
                      {visibleTools.map((tool) => (
                        <div key={tool} className={styles.toolTile}>
                          <div className={styles.toolIconBox}>
                            <ToolLogo name={tool} />
                          </div>
                          <span className={styles.toolName}>{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
