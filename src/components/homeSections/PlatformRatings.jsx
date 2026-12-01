"use client";

import styles from "./PlatformRatings.module.css";

function PlatformIcon({ id }) {
  switch (id) {
    case "google":
      return (
        <div className={styles.iconBox}>
          <svg viewBox="0 0 24 24" className={styles.iconSvg} aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5z"
            />
          </svg>
        </div>
      );

    case "mouthshut":
      return (
        <div className={`${styles.iconBox} ${styles.iconGreen}`}>
          <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="none" aria-hidden="true">
            <circle cx="9" cy="9.5" r="1.4" fill="#ffffff" />
            <circle cx="15" cy="9.5" r="1.4" fill="#ffffff" />
            <path
              d="M7.5 13.8c1.1 2 7.9 2 9 0"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "shiksha":
      return (
        <div className={`${styles.iconBox} ${styles.iconOrange}`}>
          <svg viewBox="0 0 24 24" className={styles.iconSvg} fill="none" aria-hidden="true">
            <path d="M12 4L3 9l9 5 9-5-9-5z" fill="#ffffff" />
            <path
              d="M6.5 11.5v4.2c0 1.8 2.5 3.3 5.5 3.3s5.5-1.5 5.5-3.3v-4.2"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "trustpilot":
      return (
        <div className={`${styles.iconBox} ${styles.iconEmerald}`}>
          <svg viewBox="0 0 24 24" className={styles.iconSvg} aria-hidden="true">
            <path
              fill="#ffffff"
              d="M12 3l2.6 5.4 6 .9-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.9L12 3z"
            />
          </svg>
        </div>
      );

    case "collegedunia":
      return (
        <div className={`${styles.iconBox} ${styles.iconBlue}`}>
          <span className={styles.cdText}>CD</span>
        </div>
      );

    default:
      return null;
  }
}

const PLATFORMS = [
  { id: "google", name: "Google", rating: "4.8" },
  { id: "mouthshut", name: "Mouthshut", rating: "4.6" },
  { id: "shiksha", name: "Shiksha", rating: "4.7" },
  { id: "trustpilot", name: "Trustpilot", rating: "4.6" },
  { id: "collegedunia", name: "Collegedunia", rating: "4.8" },
];

export default function PlatformRatings() {
  return (
    <section className={styles.section}>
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
              <PlatformIcon id={platform.id} />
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
