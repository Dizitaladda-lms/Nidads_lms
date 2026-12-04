import styles from "./PrSection.module.css";

// Update publication names, headlines, categories, and article URLs below with your real PR coverage links
const pressFeatures = [
  {
    id: 1,
    outlet: "LOKMAT TIMES",
    outletStyle: "serifDark",
    category: "Media Coverage",
    headline:
      "NIDADS Partners with Industry Leaders to Empower Students with Cutting-Edge Data Science & AI Skills",
    url: "#enquiry",
  },
  {
    id: 2,
    outlet: "The Himalayan",
    outletStyle: "badgeBlue",
    category: "Press Release",
    headline:
      "NIDADS strives to become a prominent facilitator for the entire data analytics & AI ecosystem in Delhi NCR",
    url: "#enquiry",
  },
  {
    id: 3,
    outlet: "TechBullion",
    outletStyle: "iconCircle",
    category: "Industry Feature",
    headline:
      "Future Of Data Science & AI: Career & Skill Predictions by NIDADS Lead Mentors",
    url: "#enquiry",
  },
  {
    id: 4,
    outlet: "Business Standard",
    outletStyle: "serifRed",
    category: "Special Report",
    headline:
      "NIDADS’s Practical Training & Dedicated Placement Support Helps Career Aspirants Accelerate Their Growth",
    url: "#enquiry",
  },
  {
    id: 5,
    outlet: "Education Times",
    outletStyle: "sansBlue",
    category: "Industry Spotlight",
    headline:
      "How NIDADS Is Bridging the Data Science & Analytics Skill Gap for Freshers in India",
    url: "#enquiry",
  },
  {
    id: 6,
    outlet: "Analytics India",
    outletStyle: "sansDark",
    category: "Curriculum Feature",
    headline:
      "Inside NIDADS’s Job-Ready Data Analytics Program Covering Python, SQL, Power BI & Machine Learning",
    url: "#enquiry",
  },
  {
    id: 7,
    outlet: "YourStory",
    outletStyle: "serifRed",
    category: "EdTech Recognition",
    headline:
      "Why Aspiring Data Analysts in Delhi Are Choosing Mentor-First Institutes Like NIDADS",
    url: "#enquiry",
  },
  {
    id: 8,
    outlet: "Hindustan Times",
    outletStyle: "sansDark",
    category: "Media Coverage",
    headline:
      "NIDADS Launches Live Business Case-Study Labs to Prepare Data Science Students for Real Interviews",
    url: "#enquiry",
  },
  {
    id: 9,
    outlet: "ThePrint",
    outletStyle: "badgeBlue",
    category: "Press Release",
    headline:
      "Demand for Certified Data Analysts Surges: NIDADS Expands Hybrid & Weekend Batches in Delhi",
    url: "#enquiry",
  },
  {
    id: 10,
    outlet: "LiveMint",
    outletStyle: "sansBlue",
    category: "Special Report",
    headline:
      "Upskilling in AI & Analytics: How Project Portfolios at NIDADS Boost Hiring Readiness",
    url: "#enquiry",
  },
  {
    id: 11,
    outlet: "ANI News",
    outletStyle: "serifDark",
    category: "Press Release",
    headline:
      "NIDADS Introduces 1-on-1 Mock Interviews and Resume Clinics for Data Science Graduates",
    url: "#enquiry",
  },
  {
    id: 12,
    outlet: "Zee Business",
    outletStyle: "iconCircle",
    category: "Industry Feature",
    headline:
      "From Non-Tech Backgrounds to Data Roles: NIDADS’s Step-by-Step Foundation Track Gains Momentum",
    url: "#enquiry",
  },
  {
    id: 13,
    outlet: "Mid-Day",
    outletStyle: "serifRed",
    category: "Media Coverage",
    headline:
      "NIDADS Recognized for Hands-On Python, SQL & Tableau Training with Live Industry Datasets",
    url: "#enquiry",
  },
  {
    id: 14,
    outlet: "Deccan Herald",
    outletStyle: "serifDark",
    category: "Education Feature",
    headline:
      "Top Data Science & Analytics Institutes in Delhi NCR: NIDADS Highlights Practical Learning Outcomes",
    url: "#enquiry",
  },
  {
    id: 15,
    outlet: "Times of India",
    outletStyle: "sansDark",
    category: "Industry Spotlight",
    headline:
      "Building Future-Ready Data Professionals: NIDADS Aligns AI Syllabus with 2026 Hiring Trends",
    url: "#enquiry",
  },
];

function PrCard({ item }) {
  return (
    <article className={styles.cardFrame}>
      <div className={styles.cardInner}>
        <div>
          {/* Window dots */}
          <div className={styles.windowDots} aria-hidden="true">
            <span className={styles.dotRed} />
            <span className={styles.dotYellow} />
            <span className={styles.dotGreen} />
          </div>

          {/* Publication brand */}
          <div className={styles.outletRow}>
            {item.outletStyle === "iconCircle" && (
              <span className={styles.outletIcon} aria-hidden="true">
                {item.outlet.charAt(0)}
              </span>
            )}
            <span className={`${styles.outletName} ${styles[item.outletStyle]}`}>
              {item.outlet}
            </span>
          </div>

          {/* Headline */}
          <h3 className={styles.cardHeadline}>{item.headline}</h3>
        </div>

        {/* Footer */}
        <div className={styles.cardFooter}>
          <span className={styles.categoryLabel}>{item.category}</span>
          <a
            href={item.url}
            className={styles.readLink}
            aria-label={`Read article: ${item.headline}`}
          >
            Read article <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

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
      </div>

      {/* Single-row infinite carousel */}
      <div className={styles.carouselViewport}>
        <div className={styles.carouselTrack}>
          {pressFeatures.map((item) => (
            <PrCard key={item.id} item={item} />
          ))}
          {/* Duplicate set for seamless single-row infinite loop */}
          {pressFeatures.map((item) => (
            <div key={`dup-${item.id}`} aria-hidden="true" className={styles.dupWrap}>
              <PrCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
