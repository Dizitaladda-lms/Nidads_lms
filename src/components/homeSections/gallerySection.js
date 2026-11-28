"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./GallerySection.module.css";
import PopupButton from "@/components/PopupButton";

const CARDS = [
  { id: 6, label: "Breakout", img: "/center/6.webp" },
  { id: 7, label: "Mentor pod", img: "/center/7.webp" },
  { id: 12, label: "Design studio", img: "/center/IMG_4066.webp" },
  { id: 13, label: "Learning bays", img: "/center/IMG_4067.webp" },
  { id: 14, label: "Workshop zone", img: "/center/IMG_4068.webp" },
  { id: 15, label: "Breakout", img: "/center/IMG_4071.webp" },
  { id: 16, label: "Mentor pod", img: "/center/IMG_4072.webp" },
  { id: 17, label: "Library nook", img: "/center/IMG_4076.webp" },
  { id: 18, label: "Studio hall", img: "/center/IMG_4077.webp" },
];

const ROW_ONE = CARDS.slice(0, 5);
const ROW_TWO = CARDS.slice(5);

export default function GallerySection() {
  return (
    <section className={styles.section}>
      {/* CENTERED HEADER (Like Reference Structure, NIDADS Content) */}
      <div className={styles.headerWrapper}>
        <span className={styles.eyebrow}>OUR CAMPUS</span>

        <h2 className={styles.heading}>
          Built for <span className={styles.accent}>making</span> and{" "}
          <span className={styles.accent}>mentoring</span>
        </h2>

        <p className={styles.desc}>
          Acoustic-treated studios, breakout zones for quick huddles, and
          dedicated bays for sprints and critiques. Visit to see how we learn,
          build projects, and solve real problems.
        </p>

        <p className={styles.highlight}>
          See how we take you from beginner to job-ready
        </p>

        <div className={styles.tags}>
          <span>Greater Kailash center</span>
          <span>Book a tour any day</span>
          <span>Labs, lounge, library</span>
        </div>
      </div>

      {/* 2-ROW HORIZONTAL PHOTO GALLERY (Like Reference Image) */}
      <div className={styles.marqueeContainer}>
        {/* Row 1 */}
        <div className={styles.marqueeTrack}>
          {[...ROW_ONE, ...ROW_ONE].map((card, idx) => (
            <div key={`r1-${card.id}-${idx}`} className={styles.card}>
              <Image
                src={card.img}
                alt={card.label}
                width={380}
                height={230}
                loading="lazy"
                sizes="(max-width: 768px) 260px, 360px"
              />
              <span className={styles.label}>{card.label}</span>
            </div>
          ))}
        </div>

        {/* Row 2 (Reverse / Staggered Direction) */}
        <div className={`${styles.marqueeTrack} ${styles.marqueeReverse}`}>
          {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO.slice(0, 2)].map((card, idx) => (
            <div key={`r2-${card.id}-${idx}`} className={styles.card}>
              <Image
                src={card.img}
                alt={card.label}
                width={380}
                height={230}
                loading="lazy"
                sizes="(max-width: 768px) 260px, 360px"
              />
              <span className={styles.label}>{card.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CENTERED CTA ACTIONS */}
      <div className={styles.actions}>
        <PopupButton className={styles.primary}>Book a Campus Tour</PopupButton>
        <Link href="/about" className={styles.secondaryLink}>
          <button type="button" className={styles.secondary}>
            See Our Spaces
          </button>
        </Link>
      </div>
    </section>
  );
}
