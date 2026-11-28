"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { UNIVERSITIES } from "@/data/universities";
import PopupButton from "@/components/PopupButton";
import styles from "./universities.module.css";

const REGIONS = ["All", "Delhi NCR", "North India", "Pan-India"];

export default function UniversitiesClient() {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUniversities = useMemo(() => {
    return UNIVERSITIES.filter((uni) => {
      const matchesRegion =
        selectedRegion === "All" || uni.region === selectedRegion;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        uni.name.toLowerCase().includes(q) ||
        uni.location.toLowerCase().includes(q) ||
        uni.coursesOffered.some((c) => c.title.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [selectedRegion, searchQuery]);

  return (
    <main className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>100+ UNIVERSITY &amp; COLLEGE TIE-UPS</span>
          <h1 className={styles.heading}>
            Empowering Students Across{" "}
            <span className={styles.accent}>100+ Indian Universities</span>
          </h1>
          <p className={styles.subtitle}>
            NIDADS partners with leading Central, State, Private, and Deemed
            universities across India to deliver industry-integrated Data
            Science, Data Analytics, and AI programs directly for campus learners.
          </p>

          <div className={styles.statsRow}>
            <div className={styles.statBox}>
              <span className={styles.statNum}>100+</span>
              <span className={styles.statLabel}>Partner Universities &amp; Colleges</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statNum}>25,000+</span>
              <span className={styles.statLabel}>Students Trained</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statNum}>11+</span>
              <span className={styles.statLabel}>Industry-Aligned Programs</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.directorySection}>
        <div className={styles.controlsBar}>
          <div className={styles.regionTabs}>
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`${styles.regionBtn} ${
                  selectedRegion === region ? styles.regionBtnActive : ""
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search university, city, or course..."
            className={styles.searchInput}
          />
        </div>

        <div className={styles.uniGrid}>
          {filteredUniversities.map((uni) => (
            <article key={uni.id} className={styles.uniCard}>
              <div className={styles.cardTop}>
                <span className={styles.uniType}>{uni.type}</span>
                <span className={styles.uniLocation}>📍 {uni.location}</span>
              </div>

              <h2 className={styles.uniName}>{uni.name}</h2>

              <div className={styles.coursesSection}>
                <div className={styles.coursesLabel}>
                  Programs Conducted at Campus:
                </div>
                <div className={styles.courseLinks}>
                  {uni.coursesOffered.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/course/${course.slug}`}
                      className={styles.courseLink}
                    >
                      <span>{course.title}</span>
                      <span className={styles.courseMode}>{course.mode} →</span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredUniversities.length === 0 && (
          <div className={styles.emptyState}>
            No matching universities found for &ldquo;{searchQuery}&rdquo;.
          </div>
        )}

        <div className={styles.ctaBanner}>
          <div>
            <h3>Want NIDADS Campus Training or Academic Tie-Up?</h3>
            <p>
              Connect with our academic partnerships team for workshops,
              credit-linked diplomas, or student placement bootcamps.
            </p>
          </div>
          <PopupButton className={styles.ctaBtn}>
            Partner / Enquire Now →
          </PopupButton>
        </div>
      </section>
    </main>
  );
}
