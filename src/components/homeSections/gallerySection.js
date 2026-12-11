"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./GallerySection.module.css";
import PopupButton from "@/components/PopupButton";

const CARDS = [
  { id: 6, label: "Collaborative classroom", img: "/center/6.webp" },
  { id: 7, label: "Student learning space", img: "/center/7.webp" },
  { id: 12, label: "Design studio", img: "/center/IMG_4066.webp" },
  { id: 13, label: "Campus workspace", img: "/center/IMG_4067.webp" },
  { id: 14, label: "Workshop zone", img: "/center/IMG_4068.webp" },
  { id: 15, label: "Campus lounge", img: "/center/IMG_4071.webp" },
  { id: 16, label: "Mentor session", img: "/center/IMG_4072.webp" },
  { id: 17, label: "Library nook", img: "/center/IMG_4076.webp" },
];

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

      {/* Asymmetric campus-photo grid inspired by the supplied reference. */}
      <div className={styles.photoGrid}>
        {CARDS.map((card, index) => (
          <figure key={card.id} className={`${styles.photoCard} ${styles[`photoCard${index + 1}`]}`}>
            <Image
              src={card.img}
              alt={card.label}
              fill
              loading="lazy"
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
            />
          </figure>
        ))}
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
