"use client";

import React, { useState, useMemo } from "react";
import styles from "./CourseSection2.module.css";
import { courses } from "@/data/courses";
import CourseCard from "./CourseCard";

export default function CourseSection2() {
  const [activeTab, setActiveTab] = useState("popular");
  const [showAll, setShowAll] = useState(false);

  const filteredCourses = useMemo(() => {
    if (activeTab === "popular") {
      return courses;
    }
    return courses.filter((c) => c.level === activeTab);
  }, [activeTab]);

  return (
    <section id="course-programs" className={styles.section}>

      {/* ===== SECTION HEADER ===== */}
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>COURSE CATALOG</span>
        <h2 className={styles.title}>
          Industry-Focused <span>AI & Data Science Programs</span>
        </h2>
        <p className={styles.subtitle}>
          Choose from carefully designed programs focused on real tools,
          real projects, and real hiring outcomes.
        </p>
      </div>

      <div className={styles.layout}>
        {/* ===== MAIN ===== */}
        <main className={styles.main}>

          {/* Tabs */}
          <div className={styles.tabs}>
            {["popular", "diploma", "advanced", "certificate"].map(tab => (
              <button
                key={tab}
                className={activeTab === tab ? styles.activeTab : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className={styles.grid}>
            {(showAll ? filteredCourses : filteredCourses.slice(0, 6)).map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {filteredCourses.length > 4 && (
            <div className={styles.showMoreWrapper}>
              <button onClick={() => setShowAll(p => !p)}>
                {showAll ? "Show Less" : "Show All Courses"}
              </button>
            </div>
          )}

        </main>
      </div>
    </section>
  );
}
