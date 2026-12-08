"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ExpertMentors.module.css";
import PopupButton from "@/components/PopupButton";

// Data-driven trainers list — add or edit trainers here
const trainers = [
  {
    name: "Shagun Shrivastav",
    role: "Lead Data Science Trainer",
    experience: "4+ yrs experience",
    tags: ["Machine Learning", "AI"],
    image: "/shagun.png",
    bio: "4+ years of industry experience in Machine Learning, Deep Learning, and AI. Specializes in building end-to-end ML pipelines and deploying models at scale.",
    hasVideoDemo: true,
  },
  {
    name: "Deepanshu Soni",
    role: "Senior Data Analyst",
    experience: "3+ yrs experience",
    tags: ["Power BI", "SQL"],
    image: "/deepanshu.jpeg",
    bio: "3+ years of experience in Data Analytics, Power BI, Tableau, and SQL. Expert in turning raw datasets into actionable business insights.",
  },
  {
    name: "Dr. Gulshan Kumar",
    role: "Founder & Trainer",
    experience: "Founder",
    tags: ["Career Guidance", "Python"],
    image: "/about/gulshan-kumar.webp",
    bio: "Founder and Head Trainer with over 10 years of hands-on experience in the Education Industry, combining AI-driven analytics, strategy, and career mentorship.",
  },
  {
    name: "Arjun Mehta",
    role: "Junior Trainer",
    experience: "2+ yrs experience",
    tags: ["Python", "SQL"],
    image: "/mentors/arjun-mehta.jpg",
    bio: "Specializes in foundational Python programming, SQL querying, and hands-on coding exercises for beginners entering data analytics.",
  },
  {
    name: "Priya Sharma",
    role: "Data Science Trainer",
    experience: "3+ yrs experience",
    tags: ["Machine Learning", "Statistics"],
    image: "/mentors/priya-sharma.jpg",
    bio: "Focuses on statistical modeling, exploratory data analysis, and supervised machine learning workflows with real-world datasets.",
  },
  {
    name: "Neelam Sharma",
    role: "Associate Trainer",
    experience: "2+ yrs experience",
    tags: ["Data Visualization", "Excel"],
    image: "/mentors/neelam-sharma.jpg",
    bio: "Guides students in spreadsheet analytics, interactive reporting, and clear data storytelling for business decision-making.",
  },
  {
    name: "Rohan Malhotra",
    role: "Associate Trainer",
    experience: "2+ yrs experience",
    tags: ["Power BI", "Data Analytics"],
    image: "/mentors/rohan-malhotra.jpg",
    bio: "Mentors learners on end-to-end BI dashboard creation, DAX calculations, and interview preparation for data analyst roles.",
  },
];

const TRAINER_VIDEO_ID = "GX9GQUE0xjo";

export default function ExpertMentors() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const maxIndex = Math.max(0, trainers.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const pageCount = maxIndex + 1;

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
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
    if (isPaused || selectedTrainer || maxIndex === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(handleNext, 4500);
    return () => clearInterval(timer);
  }, [isPaused, selectedTrainer, maxIndex, handleNext]);

  const handleCarouselKeyDown = (event) => {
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

  useEffect(() => {
    if (!selectedTrainer) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedTrainer(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedTrainer]);

  const handleStartPlay = () => {
    setSelectedTrainer(null);
    setIsPlaying(true);
    const elem = document.getElementById("trainer-spotlight-video");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      className={styles.section}
      id="expert-mentors"
      aria-labelledby="expert-mentors-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.overline}>Our Mentors &amp; Faculty</p>
          <h2 id="expert-mentors-heading" className={styles.title}>
            Learn From <span>Expert Market</span> Mentors
          </h2>
          <p className={styles.subtitle}>
            At NIDADS, you learn directly from active industry professionals who
            build, deploy, and scale real-world Data Science and AI solutions.
          </p>
        </header>

        {/* Single-row responsive trainer carousel */}
        <div
          className={styles.carouselShell}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our mentors carousel"
          onKeyDown={handleCarouselKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.carouselViewport}>
            <div
              className={styles.carouselTrack}
              style={{
                transform: `translateX(-${(safeIndex * 100) / cardsPerView}%)`,
              }}
            >
              {trainers.map((trainer) => (
                <div
                  key={trainer.name}
                  className={styles.slide}
                  style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                >
                  <article className={styles.card}>
                    {/* 4:5 portrait photo with top-left badge & bottom overlay */}
                    <div className={styles.photoWrap}>
                      <Image
                        src={trainer.image}
                        alt={`${trainer.name} - ${trainer.role}`}
                        className={styles.photo}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        loading="lazy"
                      />
                      <span className={styles.expBadge}>
                        {trainer.experience}
                      </span>
                      <div className={styles.photoOverlay}>
                        <h3 className={styles.cardName}>{trainer.name}</h3>
                        <p className={styles.cardRole}>{trainer.role}</p>
                      </div>
                    </div>

                    {/* Card footer: 2 subject tags + View profile button pinned to bottom */}
                    <div className={styles.cardBody}>
                      <div className={styles.chipRow}>
                        {trainer.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className={styles.chip}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        className={styles.profileBtn}
                        onClick={() => setSelectedTrainer(trainer)}
                        aria-label={`View profile of ${trainer.name}`}
                      >
                        View profile
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {maxIndex > 0 && (
            <div className={styles.carouselControls}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={handlePrev}
                aria-label="Previous mentor"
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

              <div className={styles.dots} role="tablist" aria-label="Mentor slides">
                {Array.from({ length: pageCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={safeIndex === idx}
                    aria-label={`Go to mentor slide ${idx + 1}`}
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
                aria-label="Next mentor"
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

        {/* Profile Modal */}
        {selectedTrainer && (
          <div
            className={styles.modalBackdrop}
            role="presentation"
            onClick={() => setSelectedTrainer(null)}
          >
            <div
              className={styles.modalDialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="trainer-modal-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setSelectedTrainer(null)}
                aria-label="Close trainer profile"
              >
                ×
              </button>

              <div className={styles.modalTop}>
                <div className={styles.modalPhotoWrap}>
                  <Image
                    src={selectedTrainer.image}
                    alt={`${selectedTrainer.name} - ${selectedTrainer.role}`}
                    className={styles.photo}
                    fill
                    sizes="140px"
                  />
                </div>
                <div className={styles.modalHeaderInfo}>
                  <span className={styles.modalBadge}>
                    {selectedTrainer.experience}
                  </span>
                  <h3 id="trainer-modal-title" className={styles.modalName}>
                    {selectedTrainer.name}
                  </h3>
                  <p className={styles.modalRole}>{selectedTrainer.role}</p>
                  <div className={styles.chipRow}>
                    {selectedTrainer.tags.map((tag) => (
                      <span key={tag} className={styles.chip}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className={styles.modalBio}>{selectedTrainer.bio}</p>

              <div className={styles.modalActions}>
                {selectedTrainer.hasVideoDemo && (
                  <button
                    type="button"
                    className={styles.modalPrimaryBtn}
                    onClick={handleStartPlay}
                  >
                    Watch Teaching Demo
                  </button>
                )}
                <button
                  type="button"
                  className={styles.modalSecondaryBtn}
                  onClick={() => setSelectedTrainer(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Featured Large Trainer Spotlight Video Banner */}
        <div className={styles.spotlightBanner} id="trainer-spotlight-video">
          <div className={styles.spotlightContent}>
            <span className={styles.spotlightBadge}>
              LIVE TRAINER CHALLENGE
            </span>
            <h3 className={styles.spotlightTitle}>
              &ldquo;Is Your Data Knowledge Enough for a Job? Take This 60-Sec Test!&rdquo;
            </h3>
            <p className={styles.spotlightText}>
              Watch <strong>Miss Shagun Shrivastav</strong> (Lead Data Science Trainer) walk through real-world data analyst interview questions. Experience our practical, student-first teaching methodology right now.
            </p>
            <div className={styles.spotlightActions}>
              <button
                type="button"
                className={styles.playActionBtn}
                onClick={() => setIsPlaying(true)}
              >
                {isPlaying ? "Video Playing" : "Watch Assessment Video"}
              </button>
              <PopupButton
                className="btn btn--secondary"
                style={{
                  padding: "14px 28px",
                  fontSize: "15px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.08)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.25)",
                  fontWeight: "600",
                }}
              >
                Join Next Batch
              </PopupButton>
            </div>
          </div>

          {/* Large Interactive Playable Video Card */}
          <div
            className={styles.spotlightCard}
            onClick={() => !isPlaying && setIsPlaying(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setIsPlaying(true);
            }}
            aria-label="Play trainer skill test video"
          >
            {isPlaying ? (
              <>
                <button
                  type="button"
                  className={styles.spotlightCloseBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying(false);
                  }}
                  aria-label="Close video"
                >
                  Close
                </button>
                <iframe
                  className={styles.spotlightIframe}
                  src={`https://www.youtube-nocookie.com/embed/${TRAINER_VIDEO_ID}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                  title="Is your data knowledge enough for a job? - Miss Shagun NIDADS"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </>
            ) : (
              <>
                <img
                  className={styles.spotlightThumb}
                  src={`https://i.ytimg.com/vi/${TRAINER_VIDEO_ID}/hqdefault.jpg`}
                  alt="Miss Shagun - Data Knowledge Test"
                  loading="lazy"
                />
                <div className={styles.spotlightOverlay} />
                <div className={styles.spotlightPlayPill}>
                  <span>PLAY VIDEO</span>
                </div>
                <div className={styles.spotlightCardLabel}>
                  <span>Click to Play Demo</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
