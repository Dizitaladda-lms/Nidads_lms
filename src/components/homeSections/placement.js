"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./newsection.module.css";

// Replace with verified placement details and photos before publishing.
// Keep images in /public and use paths such as "/studentImages/student-name.webp".
const STUDENTS = [
  { name: "Abhishek Rawat", role: "Data Engineer", company: "TechNova Analytics", img: encodeURI("/studentImages/Abhishek Rawat .png") },
  { name: "Mohit Kumar", role: "Data Analyst", company: "DeepVision Labs", img: encodeURI("/studentImages/Mohit Kumar- .webp") },
  { name: "Pallavi Yadav", role: "ML Engineer", company: "FinAI Solutions", img: encodeURI("/studentImages/Pallavi Yadav .webp") },
  { name: "Priya", role: "Business Analyst", company: "Insight Grid", img: encodeURI("/studentImages/Priya Data .webp") },
  { name: "Shubham Negi", role: "MIS Executive", company: "Salarynow", companyLogo: "https://salarynow.in/img/Logo-white.png", img: encodeURI("/studentImages/Shubham Negi .webp") },
  { name: "Divyanshu Mishra", role: "Junior Software Engineer", company: "DizitalAdda", companyLogo: "https://dizitaladda.com/assets/img/logo.png", img: encodeURI("/studentImages/Divyanshu Mishra  .png") },
];

const STATS = [
  { value: "100%", label: "Placement Assistance" },
];

function getOffset(index, activeIndex, length) {
  // Shortest circular distance keeps the carousel moving continuously in either direction.
  return ((index - activeIndex + length + Math.floor(length / 2)) % length) - Math.floor(length / 2);
}

export default function NewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const studentCount = STUDENTS.length;

  useEffect(() => {
    if (isPaused || studentCount < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % studentCount);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPaused, studentCount]);

  const showPrevious = () => setActiveIndex((current) => (current - 1 + studentCount) % studentCount);
  const showNext = () => setActiveIndex((current) => (current + 1) % studentCount);
  const resumeAfterFocus = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
  };
  const handleTouchEnd = (event) => {
    if (touchStart === null) return;
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 45) (delta > 0 ? showPrevious : showNext)();
    setTouchStart(null);
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="placement-success-title"
      data-no-scroll-animations
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.badge}>PLACEMENT SUCCESS</span>
          <h2 className={styles.heading} id="placement-success-title">
            Delhi&apos;s Best <span>Data Science &amp; Data Analytics Course with Placement</span>
          </h2>
          <p className={styles.subtext}>
            Build practical skills, work on industry projects, and get dedicated career support as you prepare for your next role.
          </p>
        </header>

        <div className={styles.stats} aria-label="Placement highlights">
          {STATS.map((stat) => (
            <div className={styles.statCard} key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div
          className={styles.carousel}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={resumeAfterFocus}
          onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
          aria-label="Student placement stories"
        >
          <div className={styles.stage}>
            {STUDENTS.map((student, index) => {
              const offset = getOffset(index, activeIndex, studentCount);
              const distance = Math.abs(offset);
              const positionClass = offset === 0
                ? styles.center
                : distance === 1
                  ? (offset < 0 ? styles.nearLeft : styles.nearRight)
                  : distance === 2
                    ? (offset < 0 ? styles.farLeft : styles.farRight)
                    : (offset < 0 ? styles.hiddenLeft : styles.hiddenRight);

              return (
                <button
                  className={`${styles.studentCard} ${positionClass}`}
                  key={`${student.name}-${student.company}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  tabIndex={distance <= 1 ? 0 : -1}
                  aria-label={`${student.name}, ${student.role} at ${student.company}`}
                  aria-current={offset === 0 ? "true" : undefined}
                >
                  {student.img ? (
                    <Image
                      src={student.img}
                      alt={`${student.name} placement portrait`}
                      fill
                      sizes="(max-width: 600px) 240px, 300px"
                      className={styles.studentImage}
                      priority={offset === 0}
                    />
                  ) : (
                    <span className={styles.photoPlaceholder} aria-hidden="true">
                      {student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("")}
                    </span>
                  )}
                  <span className={styles.imageShade} aria-hidden="true" />
                  <span className={styles.placedPill}>✓ Placed</span>
                  <span className={styles.studentDetails}>
                    <span className={styles.studentMain}>
                      <span className={styles.studentName}>{student.name}</span>
                      <span className={styles.studentRole}>{student.role}</span>
                      <span className={styles.companyRow}>
                        {student.companyLogo ? (
                          <span className={styles.companyLogoFrame}>
                            <img className={styles.companyLogo} src={student.companyLogo} alt={`${student.company} logo`} />
                          </span>
                        ) : (
                          <span className={styles.companyIcon} aria-hidden="true">{student.company?.[0] || "C"}</span>
                        )}
                        <span className={styles.companyName}>{student.company}</span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={styles.controls} aria-label="Carousel controls">
            <button type="button" className={styles.arrow} onClick={showPrevious} aria-label="Previous student">←</button>
            <div className={styles.dots} role="group" aria-label="Choose a student">
              {STUDENTS.map((student, index) => (
                <button
                  type="button"
                  key={`${student.name}-dot`}
                  className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ""}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${student.name}`}
                  aria-pressed={index === activeIndex}
                />
              ))}
            </div>
            <button type="button" className={styles.arrow} onClick={showNext} aria-label="Next student">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
