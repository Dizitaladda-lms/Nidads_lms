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

  const visibleReviews = studentReviews.slice(0, 5);
  const totalItems = visibleReviews.length;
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
              {visibleReviews.map((item) => {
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
                      <div className={styles.cardTopBar}>
                        <div className={styles.studentIdentity}>
                          <span className={styles.avatarBox} aria-hidden="true">
                            {item.initials ||
                              item.name
                                .split(" ")
                                .map((p) => p[0])
                                .join("")
                                .slice(0, 2)}
                          </span>
                          <div className={styles.identityText}>
                            <h3 className={styles.studentName}>{item.name}</h3>
                            <span className={styles.outcomeLabel}>
                              {item.outcome || "Verified Graduate"}
                            </span>
                          </div>
                        </div>
                        <span className={styles.verifiedTag}>Verified</span>
                      </div>

                      <div className={styles.cardBody}>
                        <span className={styles.courseTag}>{item.course}</span>
                        <p className={styles.reviewText}>
                          <span className={styles.quoteMark} aria-hidden="true">
                            &ldquo;
                          </span>
                          {item.review}&rdquo;
                        </p>
                      </div>

                      {(hasLinkedIn || hasGitHub) && (
                        <div className={styles.cardFooter}>
                          {hasLinkedIn && (
                            <a
                              href={item.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.socialBtn}
                              aria-label={`${item.name} on LinkedIn`}
                            >
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                              </svg>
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
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                              </svg>
                              GitHub
                            </a>
                          )}
                        </div>
                      )}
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
