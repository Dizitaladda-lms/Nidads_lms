import styles from "./CareerPrograms.module.css";

const benefits = [
  {
    icon: "{ }",
    title: "Job-Ready Skills",
    description: "SQL, Python, Machine Learning, AI & BI tools used by top companies.",
  },
  {
    icon: "↗",
    title: "Industry Confidence",
    description: "Solve real business problems like a working analyst.",
  },
  {
    icon: "▤",
    title: "Live Portfolio Projects",
    description: "Dashboards and analytics projects with real datasets.",
  },
  {
    icon: "◎",
    title: "Career Clarity",
    description: "Personalized guidance for your analytics journey.",
  },
  {
    icon: "✓",
    title: "Interview Preparedness",
    description: "Mock interviews & resume reviews to ace hiring.",
  },
];

const revenueRows = [
  { date: "12-08-24", region: "APAC", revenue: "₹1.2M", width: "68%" },
  { date: "13-08-24", region: "EU", revenue: "₹980K", width: "52%" },
  { date: "14-08-24", region: "US", revenue: "₹1.6M", width: "88%" },
];

export default function CareerPrograms() {
  return (
    <section className={styles.section} aria-labelledby="career-programs-title">
      <div className={styles.container}>
        <div className={styles.visualBlock} aria-label="Sample data analyst workspace">
          <div className={styles.visualGlow} aria-hidden="true" />
          <div className={styles.revenueBadge}>
            <span className={styles.badgeArrow} aria-hidden="true">↑</span>
            <span><strong>Revenue +24%</strong><small>vs. last quarter</small></span>
          </div>

          <div className={styles.spreadsheet}>
            <div className={styles.sheetTopbar}>
              <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
              <span className={styles.fileName}>Dataset.xlsx</span>
              <span className={styles.liveData}><i /> Live data</span>
            </div>
            <div className={styles.table} role="table" aria-label="Revenue dataset by region">
              <div className={`${styles.row} ${styles.tableHead}`} role="row">
                <span role="columnheader">Date</span><span role="columnheader">Region</span><span role="columnheader">Revenue</span>
              </div>
              {revenueRows.map((row, index) => (
                <div className={styles.row} role="row" key={row.date}>
                  <span className={styles.dateCell} role="cell">{row.date}</span>
                  <span className={styles.regionCell} role="cell"><i className={styles.regionTag}>{row.region}</i></span>
                  <span className={styles.revenueCell} role="cell">
                    <b>{row.revenue}</b><i className={styles.revenueTrack}><i style={{ "--fill": row.width, "--delay": `${index * 140}ms` }} /></i>
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.sheetFooter}><span>3 records</span><span>Last updated just now</span></div>
          </div>

          <div className={styles.chartCards}>
            <div className={styles.marketCard}>
              <div className={styles.chartTitle}><span>Market Share</span><span className={styles.chartMenu}>•••</span></div>
              <div className={styles.donutWrap} aria-label="Market share: 68 percent">
                <svg viewBox="0 0 120 120" role="img" aria-hidden="true">
                  <defs><linearGradient id="marketGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2BB3FF" /><stop offset="100%" stopColor="#2563EB" /></linearGradient></defs>
                  <circle className={styles.donutTrack} cx="60" cy="60" r="44" />
                  <circle className={styles.donutValue} cx="60" cy="60" r="44" />
                </svg>
                <span className={styles.donutLabel}><strong>68%</strong><small>share</small></span>
              </div>
              <div className={styles.marketLegend}><i /> North region <b>+8.6%</b></div>
            </div>

            <div className={styles.growthCard}>
              <div className={styles.chartTitle}><span>Growth Trend</span><span className={styles.chartPeriod}>6 months⌄</span></div>
              <div className={styles.growthValue}>₹2.84M <small>+18.6%</small></div>
              <div className={styles.barChart} role="img" aria-label="Growth trend over six months">
                {[42, 66, 52, 82, 62, 100].map((height, index) => <i key={index} style={{ "--bar-height": `${height}%`, "--delay": `${index * 100}ms` }} />)}
              </div>
              <div className={styles.monthLabels}><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}><i /> LEARN BY DOING</span>
          <h2 id="career-programs-title">Career-Focused<br className={styles.desktopBreak} /> Programs <span>&amp; Pathways</span></h2>
          <p className={styles.subtext}>
            Transform your career with cutting-edge data science skills. Learn from industry experts and work on real-world projects to become a sought-after data professional.
          </p>

          <h3>What You’ll Get</h3>
          <ul className={styles.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit.title}>
                <span className={styles.iconChip} aria-hidden="true">{benefit.icon}</span>
                <span className={styles.benefitCopy}><strong>{benefit.title}</strong><span>{benefit.description}</span></span>
                <span className={styles.listArrow} aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <a className={styles.primaryButton} href="#demosection">Book a free demo <span aria-hidden="true">↗</span></a>
            <a className={styles.secondaryButton} href="/course">View curriculum <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
