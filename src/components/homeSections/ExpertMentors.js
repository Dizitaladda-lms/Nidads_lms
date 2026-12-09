"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ExpertMentors.module.css";

// Data-driven trainers list — add or edit trainers here
const trainers = [
  {
    name: "Shagun Shrivastav",
    role: "Lead Data Science Trainer",
    experience: "4+ yrs experience",
    tags: ["Machine Learning", "AI"],
    image: "/shagun.png",
    bio: "4+ years of industry experience in Machine Learning, Deep Learning, and AI. Specializes in building end-to-end ML pipelines and deploying models at scale.",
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

export default function ExpertMentors() {
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef(null);
  const suppressClickUntil = useRef(0);

  const maxIndex = Math.max(0, trainers.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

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

  const handlePointerDown = (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) {
      return;
    }

    if (event.target.closest("button, a")) return;

    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      currentX: event.clientX,
    };
    setIsDragging(true);
    setIsPaused(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (dragState.current?.pointerId !== event.pointerId) return;

    dragState.current.currentX = event.clientX;
    setDragOffset(event.clientX - dragState.current.startX);
  };

  const finishPointerDrag = (event) => {
    if (dragState.current?.pointerId !== event.pointerId) return;

    const diff = dragState.current.startX - dragState.current.currentX;
    const cardWidth =
      event.currentTarget.clientWidth / Math.max(1, cardsPerView);
    const steps = Math.max(1, Math.round(Math.abs(diff) / cardWidth));

    if (Math.abs(diff) > 45 && maxIndex > 0) {
      const direction = diff > 0 ? 1 : -1;
      const nextIndex = safeIndex + direction * steps;
      setCurrentIndex(((nextIndex % (maxIndex + 1)) + maxIndex + 1) % (maxIndex + 1));
      suppressClickUntil.current = Date.now() + 250;
    }

    dragState.current = null;
    setDragOffset(0);
    setIsDragging(false);
    setIsPaused(false);
  };

  const cancelPointerDrag = (event) => {
    if (dragState.current?.pointerId !== event.pointerId) return;
    dragState.current = null;
    setDragOffset(0);
    setIsDragging(false);
    setIsPaused(false);
  };

  const handleClickCapture = (event) => {
    if (Date.now() > suppressClickUntil.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickUntil.current = 0;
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
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={cancelPointerDrag}
          onClickCapture={handleClickCapture}
        >
          <div className={styles.carouselViewport}>
            <div
              className={styles.carouselTrack}
              style={{
                transform: `translate3d(calc(-${(safeIndex * 100) / cardsPerView}% + ${dragOffset}px), 0, 0)`,
                transition: isDragging ? "none" : undefined,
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
      </div>
    </section>
  );
}
