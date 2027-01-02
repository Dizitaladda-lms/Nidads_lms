"use client";

import styles from "./skillingWithSchooling.module.css";

const SKILLING_PROGRAMMES = [
  {
    id: 1,
    stage: "Programme 1",
    title: "Machine Learning for Beginners",
    timeFrame: "3 Months (12 Weeks | 100–120 Hours)",
    content: [
      "Intro to AI, ML and Python basics",
      "Python for data handling (NumPy, Pandas)",
      "Data analysis and visualization (EDA, Matplotlib, Seaborn)",
      "ML fundamentals and supervised learning (regression, KNN, decision trees)",
      "Unsupervised learning and model optimization (K-Means)",
      "Mini project and deployment (Pickle / Joblib)",
    ],
    outcomes: [
      "Builds prediction and classification models",
      "Works with real datasets using Python",
      "Career roles: ML Trainee, Data Science Intern",
      "Career roles: AI Support Executive, Junior Data Analyst",
      "Machine Learning Course Completion Certificate",
      "Mini Project Certificate; path to Deep Learning and Power BI / Tableau",
    ],
  },
  {
    id: 2,
    stage: "Programme 2",
    title: "Python and Data Analysis for Beginners",
    timeFrame: "3 Months (12 Weeks | 100–120 Hours)",
    content: [
      "Python fundamentals",
      "Core Python for data handling",
      "Data analysis using Pandas",
      "Exploratory Data Analysis (EDA)",
      "Data visualization",
      "Real-world business use cases and mini project",
    ],
    outcomes: [
      "Analyzes CSV and Excel datasets using Python",
      "Cleans and explores business data",
      "Builds visual reports with Matplotlib and Seaborn",
      "Career role: Data Analyst Intern",
      "Python and Data Analysis Course Completion Certificate",
      "Mini Project Certificate; job-ready project portfolio",
    ],
  },
  {
    id: 3,
    stage: "Programme 3",
    title: "SQL for Beginners",
    timeFrame: "2 Months (8 Weeks | 60–70 Hours)",
    content: [
      "Introduction to databases and SQL",
      "Database structure and data types",
      "Basic SQL queries",
      "Functions and operators",
      "Working with multiple tables",
      "Data modification, subqueries and views",
    ],
    outcomes: [
      "Navigates an SQL environment confidently",
      "Retrieves and manages data from databases",
      "Career roles: SQL Trainee, Database Support Assistant",
      "Career roles: MIS Executive, Junior Data Analyst (with BI tools)",
      "Course Completion Certificate",
      "Mini Project Certificate and interview preparation",
    ],
  },
  {
    id: 4,
    stage: "Programme 4",
    title: "Excel and Data Analysis for Beginners",
    timeFrame: "2 Months (6–8 Weeks | 45–60 Hours)",
    content: [
      "Excel fundamentals and basic formulas",
      "Essential functions (math, logic, text, date, lookup)",
      "Advanced formulas (XLOOKUP, INDEX and MATCH, IFERROR)",
      "Data cleaning and preparation",
      "Pivot tables, pivot charts and Power Query",
      "Excel dashboards and a real business case study",
    ],
    outcomes: [
      "Automates calculations and logic in Excel",
      "Handles complex datasets efficiently",
      "Creates automated reports and dashboards",
      "Career roles: MIS Executive, Reporting Executive",
      "Excel and Data Analysis Course Completion Certificate",
      "Real-World Project Certificate",
    ],
  },
  {
    id: 5,
    stage: "Programme 5",
    title: "Statistics for Data Analytics",
    timeFrame: "2 Months (8 Weeks | 60–70 Hours)",
    content: [
      "Introduction to statistics and data types",
      "Descriptive statistics",
      "Data visualization and distributions",
      "Probability fundamentals and distributions",
      "Inferential statistics",
      "Correlation, regression and a statistics project",
    ],
    outcomes: [
      "Summarizes datasets with central tendency and dispersion measures",
      "Interprets statistical results in business terms",
      "Applies probability to business decisions",
      "Builds correlation and regression analyses",
      "Career role: Data Science Intern",
      "Statistics for Data Analytics Certificate and Mini Project Certificate",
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
        <div className={styles.heroInner}>
          <div>
            <span className={styles.campaignBadge}>
              Skilling With Schooling
            </span>
            <h1 className={styles.heroTitle}>
              NIDADS{" "}
              <span className={styles.heroAccent}>Skilling Programme</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Build practical, job-ready foundations in Machine Learning,
              Python, SQL, Excel, and Statistics alongside your school or
              early college journey — through real datasets, mini projects, and
              industry-recognized certificates.
            </p>

            <div className={styles.heroPills}>
              <span className={styles.heroPill}>
                🎓 10th Pass &amp; Above (School Pass-outs &amp; College Freshers)
              </span>
              <span className={styles.heroPill}>
                📚 5 Courses of 2–3 Months Each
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

          <div className={styles.heroSummaryCard}>
            <div className={styles.summaryHeader}>Programme Snapshot</div>
            <div className={styles.summaryGrid}>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>10th Pass+</div>
                <div className={styles.summaryLabel}>
                  School pass-outs &amp; college freshers
                </div>
              </div>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>5 Courses</div>
                <div className={styles.summaryLabel}>
                  Structured beginner-friendly stages
                </div>
              </div>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>2–3 Months</div>
                <div className={styles.summaryLabel}>
                  Flexible duration per programme
                </div>
              </div>
              <div className={styles.summaryItem}>
                <div className={styles.summaryValue}>2 Certificates</div>
                <div className={styles.summaryLabel}>
                  Course completion + mini project
                </div>
              </div>
            </div>
            <div className={styles.summaryFooter}>
              <span>✓</span>
              <span>
                Nominal fee structure with mentor guidance &amp; hands-on
                projects.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5 PROGRAMMES CARDS SECTION */}
      <section id="programmes" className={styles.programmesSection}>
        <header className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>5 Skill Tracks</span>
          <h2 className={styles.sectionTitle}>
            Choose Your Skilling Programme
          </h2>
          <p className={styles.sectionSubtitle}>
            Each track is designed for beginners with step-by-step modules,
            real-world business datasets, and career-oriented outcomes.
          </p>
        </header>

        <div className={styles.cardsGrid}>
          {SKILLING_PROGRAMMES.map((prog) => (
            <article key={prog.id} className={styles.card}>
              <div>
                <div className={styles.cardTopRow}>
                  <span className={styles.stageBadge}>{prog.stage}</span>
                  <span className={styles.durationBadge}>
                    ⏱ {prog.timeFrame}
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{prog.title}</h3>

                <div className={styles.cardColumns}>
                  <div>
                    <h4 className={styles.blockHeading}>Course Content</h4>
                    <ul className={styles.itemList}>
                      {prog.content.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className={styles.blockHeading}>Outcome</h4>
                    <ul className={`${styles.itemList} ${styles.outcomeList}`}>
                      {prog.outcomes.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <span className={styles.feeNote}>
                  Nominal Fees • Enquire for batch &amp; fee details
                </span>
                <button
                  type="button"
                  className={styles.cardBtn}
                  onClick={openEnquiry}
                >
                  Apply / Enquire
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
