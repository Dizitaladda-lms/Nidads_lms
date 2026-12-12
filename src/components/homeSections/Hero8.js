"use client";

import { useState } from "react";
import { DEFAULT_HOME_FAQS } from "@/data/homeFaqs";
import styles from "./Hero8.module.css";

const Hero8 = ({ faqs: propFaqs }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const faqs =
    Array.isArray(propFaqs) && propFaqs.length > 0
      ? propFaqs
      : DEFAULT_HOME_FAQS;

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 10);

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span style={{ color: "#2563EB" }}>Frequently Asked</span> Questions
          </h2>
          <p className={styles.description}>
            Find answers to common questions about NIDADS data science, AI, and
            analytics programs, including course duration, curriculum, projects,
            certificates, and placement support.
          </p>
        </div>

        <div className={styles.accordionContainer}>
          {visibleFaqs.map((faq, index) => (
            <div
              key={faq.id}
              className={`${styles.accordionItem} ${
                openIndex === index ? styles.open : ""
              }`}
            >
              <button
                type="button"
                className={styles.accordionHeader}
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
              >
                <div className={styles.questionWrapper}>
                  <span className={styles.number}>
                    {String(faq.id).padStart(2, "0")}
                  </span>
                  <h3 className={styles.question}>{faq.question}</h3>
                </div>
                <span className={styles.icon}>
                  {openIndex === index ? (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5 12H19"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 5V19M5 12H19"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
              </button>
              <div className={styles.accordionContent}>
                <div className={styles.answerWrapper}>
                  <p className={styles.answer}>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {faqs.length > 10 && (
          <div className={styles.viewMoreWrap}>
            <button
              type="button"
              className={styles.viewMoreBtn}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "View Less" : `View More (${faqs.length - 10} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero8;
