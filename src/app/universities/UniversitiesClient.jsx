"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { UNIVERSITIES } from "@/data/universities";
import PopupButton from "@/components/PopupButton";
import styles from "./universities.module.css";

const REGIONS = ["All", "Delhi NCR", "North India", "Pan-India"];
const CAMPUS_IMAGES = [
  "/universities/campus-1.jpg",
  "/universities/campus-2.jpg",
  "/universities/campus-3.jpg",
  "/universities/campus-4.jpg",
  "/universities/campus-5.jpg",
];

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
          {filteredUniversities.map((uni, idx) => {
            const campusImg =
              uni.image || CAMPUS_IMAGES[idx % CAMPUS_IMAGES.length];
            return (
              <article key={uni.id} className={styles.uniCard}>
                {/* College Front Campus Image */}
                <div className={styles.cardImageWrap}>
                  <Image
                    src={campusImg}
                    alt={`${uni.name} campus front`}
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className={styles.cardImage}
                  />
                  <div className={styles.cardImageOverlay} />
                  <span className={styles.uniTypeBadge}>{uni.type}</span>
                  <span className={styles.uniLocBadge}>📍 {uni.location}</span>
                </div>

                <div className={styles.cardBody}>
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
                </div>
              </article>
            );
          })}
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
