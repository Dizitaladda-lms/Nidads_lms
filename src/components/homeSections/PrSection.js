import styles from "./PrSection.module.css";

// Update publication names, headlines, dates, and article URLs below with your real PR coverage links
const pressFeatures = [
  {
    id: 1,
    outlet: "Education Times",
    category: "Industry Spotlight",
    date: "2026",
    headline:
      "How NIDADS Is Bridging the Data Science & AI Skill Gap in Delhi NCR",
    summary:
      "Coverage on NIDADS’s practical, project-driven Data Science and AI curriculum designed for freshers and working professionals.",
    url: "#enquiry",
  },
  {
    id: 2,
    outlet: "Analytics India",
    category: "Curriculum Feature",
    date: "2026",
    headline:
      "Inside NIDADS’s Job-Ready Data Analytics Training in Python, SQL & Power BI",
    summary:
      "A closer look at live business case studies, mentor-led labs, and portfolio projects that prepare learners for analyst roles.",
    url: "#enquiry",
  },
  {
    id: 3,
    outlet: "Business Standard",
    category: "Career & Placement",
    date: "2026",
    headline:
      "NIDADS Expands Career Support & Mock Interview Program for Data Aspirants",
    summary:
      "Highlighting dedicated placement assistance, resume workshops, and hiring partner connections across tech and finance.",
    url: "#enquiry",
  },
  {
    id: 4,
    outlet: "YourStory",
    category: "EdTech Recognition",
    date: "2026",
    headline:
      "Why Aspiring Data Analysts in Delhi Are Choosing Mentor-First Institutes",
    summary:
      "Featuring NIDADS’s small-batch mentorship model led by experienced industry trainers and real-world analytics practitioners.",
    url: "#enquiry",
  },
];

export default function PrSection() {
  return (
    <section
      className={styles.section}
      id="press-and-media"
      aria-labelledby="pr-section-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Press &amp; Media Recognition</span>
          <h2 id="pr-section-heading" className={styles.title}>
            NIDADS in the News:{" "}
            <span className={styles.highlight}>
              Recognized Among Delhi’s Leading Data Science &amp; Analytics
              Institutes
            </span>
          </h2>
          <p className={styles.subtitle}>
            Explore how leading media and education platforms feature NIDADS for
            practical Data Science, AI, and Data Analytics courses with
            placement support.
          </p>
        </header>

        <div className={styles.grid}>
          {pressFeatures.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.outletBadge}>{item.outlet}</span>
                <span className={styles.categoryTag}>{item.category}</span>
              </div>

              <h3 className={styles.cardTitle}>{item.headline}</h3>
              <p className={styles.cardSummary}>{item.summary}</p>

              <div className={styles.cardFooter}>
                <span className={styles.dateText}>Featured • {item.date}</span>
                <a
                  href={item.url}
                  className={styles.readLink}
                  aria-label={`Read press feature: ${item.headline}`}
                >
                  Read Feature
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12H19M19 12L13 6M19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
