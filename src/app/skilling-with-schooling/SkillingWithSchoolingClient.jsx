"use client";

import styles from "./skillingWithSchooling.module.css";

const SKILLING_PROGRAMMES = [
  {
    id: 1,
    stage: "Programme 1",
    title: "Machine Learning for Beginners",
    timeFrame: "3 Months (12 Weeks | 100–120 Hours)",
    accent: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)",
    tag: "AI & ML",
    points: [
      "Python basics, NumPy, Pandas & EDA visualization",
      "Supervised & unsupervised ML (Regression, KNN, K-Means)",
      "Mini project deployment + Completion & Project Certificates",
    ],
  },
  {
    id: 2,
    stage: "Programme 2",
    title: "Python and Data Analysis for Beginners",
    timeFrame: "3 Months (12 Weeks | 100–120 Hours)",
    accent: "linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)",
    tag: "Python & EDA",
    points: [
      "Core Python & Pandas for CSV/Excel data handling",
      "Exploratory Data Analysis & Matplotlib/Seaborn visuals",
      "Real-world business mini project + Portfolio Certificates",
    ],
  },
  {
    id: 3,
    stage: "Programme 3",
    title: "SQL for Beginners",
    timeFrame: "2 Months (8 Weeks | 60–70 Hours)",
    accent: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
    tag: "Databases & SQL",
    points: [
      "Database structure, data types & core SQL queries",
      "Joins, functions, subqueries, views & data updates",
      "Mini project + MIS/SQL Trainee interview preparation",
    ],
  },
  {
    id: 4,
    stage: "Programme 4",
    title: "Excel and Data Analysis for Beginners",
    timeFrame: "2 Months (6–8 Weeks | 45–60 Hours)",
    accent: "linear-gradient(135deg, #15803d 0%, #22c55e 100%)",
    tag: "Excel & Dashboards",
    points: [
      "Essential & advanced formulas (XLOOKUP, INDEX-MATCH)",
      "Data cleaning, Pivot Tables, Pivot Charts & Power Query",
      "Automated Excel dashboards + Real-world case study",
    ],
  },
  {
    id: 5,
    stage: "Programme 5",
    title: "Statistics for Data Analytics",
    timeFrame: "2 Months (8 Weeks | 60–70 Hours)",
    accent: "linear-gradient(135deg, #7e22ce 0%, #a855f7 100%)",
    tag: "Stats & Probability",
    points: [
      "Descriptive statistics, distributions & data visuals",
      "Probability fundamentals & inferential statistics",
      "Correlation, regression & hands-on statistics project",
    ],
  },
];

export default function SkillingWithSchoolingClient() {
  const openEnquiry = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("openEnquiryPopup"));
    }
  };

  return (
    <div className={styles.page}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <span className={styles.campaignBadge}>
              Skilling With Schooling • Up to Class 12 &amp; Freshers
            </span>
            <h1 className={styles.heroTitle}>
              Learn Future-Ready{" "}
              <span className={styles.heroAccent}>
                AI, Python &amp; Data Skills
              </span>{" "}
              Alongside Schooling
            </h1>
            <p className={styles.heroSubtitle}>
              Empowering school students up to Class 12 and college freshers to
              build practical skills in Machine Learning, Python, SQL, Excel,
              and Statistics alongside their regular schooling — with guided
              mini projects and industry-recognized certificates.
            </p>

            <div className={styles.heroPills}>
              <span className={styles.heroPill}>
                🎓 School Students (Up to Class 12) &amp; Freshers
              </span>
              <span className={styles.heroPill}>
                📚 5 Skill Tracks • 2–3 Months Each
              </span>
              <span className={styles.heroPill}>
                🏅 Course + Mini Project Certificates
              </span>
            </div>

            <div className={styles.heroActions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={openEnquiry}
              >
                Enquire Now →
              </button>
              <a href="#programmes" className={styles.secondaryBtn}>
                Explore 5 Programmes
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5 COMPACT PROGRAMMES CARDS SECTION */}
      <section id="programmes" className={styles.programmesSection}>
        <header className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>5 Skill Tracks</span>
          <h2 className={styles.sectionTitle}>
            Choose Your Skilling Programme
          </h2>
          <p className={styles.sectionSubtitle}>
            Beginner-friendly tracks with practical projects and certification.
          </p>
        </header>

        <div className={styles.cardsGrid}>
          {SKILLING_PROGRAMMES.map((prog) => (
            <article key={prog.id} className={styles.card}>
              {/* Course Cover Image Slot */}
              <div
                className={styles.cardCover}
                style={{ background: prog.accent }}
              >
                <span className={styles.coverStage}>{prog.stage}</span>
                <span className={styles.coverTag}>{prog.tag}</span>
              </div>

              <div className={styles.cardBody}>
                <span className={styles.durationBadge}>
                  ⏱ {prog.timeFrame}
                </span>

                <h3 className={styles.cardTitle}>{prog.title}</h3>

                <ul className={styles.itemList}>
                  {prog.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.cardFooter}>
                <button
                  type="button"
                  className={styles.cardBtn}
                  onClick={openEnquiry}
                >
                  Apply / Enquire →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
