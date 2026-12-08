"use client";

import Image from "next/image";
import styles from "./PlatformRatings.module.css";

function PlatformIcon({ platform }) {
  return (
    <div className={styles.iconBox}>
      <Image
        src={platform.logo}
        alt={`${platform.name} logo`}
        className={styles.iconImage}
        width={36}
        height={36}
        loading="lazy"
      />
    </div>
  );
}

const PLATFORMS = [
  { id: "google", name: "Google", rating: "4.8", logo: "/logos/google-review.svg" },
  { id: "mouthshut", name: "Mouthshut", rating: "4.6", logo: "/logos/mouthshut.jpg" },
  { id: "shiksha", name: "Shiksha", rating: "4.7", logo: "/logos/shiksha.png" },
  { id: "trustpilot", name: "Trustpilot", rating: "4.6", logo: "/logos/trustpilot.svg" },
  { id: "collegedunia", name: "Collegedunia", rating: "4.8", logo: "/logos/collegedunia.png" },
];

export default function PlatformRatings() {
  return (
    <section className={styles.section} data-no-scroll-animations>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.topPill}>
            <span className={styles.pillDot} />
            RATED BY STUDENTS ACROSS INDIA
          </span>

          <h2 className={styles.heading}>
            Verified Student Trust &amp;{" "}
            <span className={styles.accent}>Top Platform Ratings</span>
          </h2>

          <p className={styles.subtitle}>
            Average rating <strong className={styles.avgNum}>4.7/5</strong> across 5
            leading education platforms
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {PLATFORMS.map((platform) => (
            <article key={platform.id} className={styles.card}>
              <PlatformIcon platform={platform} />
              <div className={styles.platformName}>{platform.name}</div>
              <div className={styles.ratingValue}>
                {platform.rating} <span className={styles.outOf}>/5</span>
              </div>
              <div className={styles.stars} aria-label={`${platform.rating} out of 5 stars`}>
                ★★★★★
              </div>
              <div className={styles.reviewsText}>Reviews</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
