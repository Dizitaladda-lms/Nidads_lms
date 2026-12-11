"use client";

import React, { useState, useMemo, useRef } from "react";
import styles from "./CourseSection2.module.css";
import { courses } from "@/data/courses";
import CourseCard from "./CourseCard";
import TechStackMarquee from "@/components/homeSections/TechStackMarquee";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function CourseSection2() {
  const [activeTab, setActiveTab] = useState("all");
  const swiperRef = useRef(null);

  const filteredCourses = useMemo(() => {
    if (activeTab === "all") {
      return courses;
    }
    return courses.filter((c) => c.level === activeTab);
  }, [activeTab]);

  return (
    <section id="course-programs" className={styles.section}>

      {/* ===== SECTION HEADER ===== */}
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>
          Our <span>Popular Courses</span>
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
            {["all", "diploma", "advanced", "certificate"].map(tab => (
              <button
                key={tab}
                className={activeTab === tab ? styles.activeTab : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Horizontal course carousel */}
          <div className={styles.carouselWrap}>
            <button
              type="button"
              className={`${styles.carouselArrow} ${styles.carouselArrowPrev}`}
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous courses"
            >
              &#8249;
            </button>
            <Swiper
              key={activeTab}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              slidesPerView={5}
              spaceBetween={16}
              slidesPerGroup={1}
              speed={650}
              grabCursor
              breakpoints={{
                0: { slidesPerView: 1.15, spaceBetween: 12 },
                640: { slidesPerView: 2.15, spaceBetween: 14 },
                900: { slidesPerView: 3, spaceBetween: 16 },
                1200: { slidesPerView: 4, spaceBetween: 16 },
                1500: { slidesPerView: 5, spaceBetween: 16 },
              }}
              className={styles.carousel}
            >
              {filteredCourses.map((course) => (
                <SwiperSlide key={course.id} className={styles.slide}>
                  <CourseCard course={course} />
                </SwiperSlide>
              ))}
            </Swiper>
            <button
              type="button"
              className={`${styles.carouselArrow} ${styles.carouselArrowNext}`}
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next courses"
            >
              &#8250;
            </button>
          </div>

        </main>
      </div>

      <TechStackMarquee />
    </section>
  );
}
