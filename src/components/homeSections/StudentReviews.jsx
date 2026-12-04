"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import studentReviews from "@/data/studentReviews";
import styles from "./StudentReviews.module.css";

function isAllowedUrl(rawUrl, allowedHost) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host === allowedHost || host === `www.${allowedHost}`;
  } catch {
    return false;
  }
}

export default function StudentReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const totalItems = studentReviews.length;
  const maxIndex = Math.max(0, totalItems - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    const rafId = window.requestAnimationFrame(updateCardsPerView);
    window.addEventListener("resize", updateCardsPerView);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateCardsPerView);
    };
  }, []);

  const handleNext = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped >= maxIndex ? 0 : clamped + 1;
    });
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => {
      const clamped = Math.min(prev, maxIndex);
      return clamped <= 0 ? maxIndex : clamped - 1;
    });
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(handleNext, 4500);
    return () => clearInterval(timer);
  }, [isPaused, maxIndex, handleNext]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const pageCount = maxIndex + 1;

  return (
    <section
      className={styles.section}
      id="student-reviews"
      aria-labelledby="student-reviews-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Student Reviews</span>
          <h2 id="student-reviews-heading" className={styles.title}>
            What Our <span className={styles.highlight}>Students Say</span>
          </h2>
          <p className={styles.subtitle}>
            Read verified learning experiences from NIDADS graduates across our
            Data Science, AI, and Data Analytics programs.
          </p>
        </header>

        <div
          className={styles.carouselShell}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Student reviews carousel"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.viewport}>
            <div
              className={styles.track}
              style={{
                transform: `translateX(-${(safeIndex * 100) / cardsPerView}%)`,
              }}
            >
              {studentReviews.map((item) => {
                const hasLinkedIn = isAllowedUrl(
                  item.linkedinUrl,
                  "linkedin.com"
                );
                const hasGitHub = isAllowedUrl(item.githubUrl, "github.com");

                return (
                  <div
                    key={item.id}
                    className={styles.slide}
                    style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                  >
                    <article className={styles.card}>
                      <div className={styles.cardBody}>
                        <span className={styles.courseTag}>{item.course}</span>
                        <p className={styles.reviewText}>&ldquo;{item.review}&rdquo;</p>
                      </div>

                      <div className={styles.cardFooter}>
                        <div className={styles.studentInfo}>
                          <h3 className={styles.studentName}>{item.name}</h3>
                        </div>

                        {(hasLinkedIn || hasGitHub) && (
                          <div className={styles.socialLinks}>
                            {hasLinkedIn && (
                              <a
                                href={item.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialBtn}
                                aria-label={`${item.name} on LinkedIn`}
                              >
                                LinkedIn
                              </a>
                            )}
                            {hasGitHub && (
                              <a
                                href={item.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialBtn}
                                aria-label={`${item.name} on GitHub`}
                              >
                                GitHub
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {maxIndex > 0 && (
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={handlePrev}
                aria-label="Previous review"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div className={styles.dots} role="tablist" aria-label="Review slides">
                {Array.from({ length: pageCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={safeIndex === idx}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`${styles.dot} ${
                      safeIndex === idx ? styles.dotActive : ""
                    }`}
                    onClick={() => setCurrentIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className={styles.navBtn}
                onClick={handleNext}
                aria-label="Next review"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
