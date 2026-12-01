"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./lightHome.module.css";

const STATS = [
  { value: "2,400+", label: "Learners Trained (Placeholder)" },
  { value: "12 Months", label: "Diploma Duration" },
  { value: "15+ Tools", label: "Python, SQL, Power BI & AI" },
  { value: "GK-II, Delhi", label: "Offline + Live Online Campus" },
];

const PROGRAMS = [
  {
    level: "Diploma",
    title: "Diploma in Data Science & AI",
    description: "End-to-end Python, ML, Deep Learning, SQL and cloud deployment.",
    duration: "12 Months",
    mode: "Offline & Live Online",
    fee: "₹99,999 (Placeholder)",
    emi: "No-cost EMI from ₹8,499/mo (Placeholder)",
    slug: "diploma-in-data-science-and-ai",
  },
  {
    level: "Diploma",
    title: "Diploma in Data Analytics & AI",
    description: "Master Excel, SQL, Power BI, Tableau and applied business analytics.",
    duration: "12 Months",
    mode: "Offline & Live Online",
    fee: "₹79,999 (Placeholder)",
    emi: "No-cost EMI from ₹6,999/mo (Placeholder)",
    slug: "diploma-in-data-analytics-and-ai",
  },
  {
    level: "Advanced",
    title: "Advanced Certification in Data Science & AI",
    description: "Fast-track ML, NLP and GenAI workflows with real business datasets.",
    duration: "6 Months",
    mode: "Live Online & Hybrid",
    fee: "₹59,999 (Placeholder)",
    emi: "No-cost EMI from ₹5,499/mo (Placeholder)",
    slug: "advanced-certification-in-data-science-and-ai",
  },
  {
    level: "Certificate",
    title: "Business Intelligence with Power BI",
    description: "Build executive dashboards, DAX models and automated BI reports.",
    duration: "3 Months",
    mode: "Weekend & Weekday",
    fee: "₹29,999 (Placeholder)",
    emi: "EMI from ₹3,499/mo (Placeholder)",
    slug: "business-intelligence-with-power-bi",
  },
];

const PATHWAY_STEPS = [
  {
    step: "01",
    title: "Enrol",
    description:
      "Speak with a counsellor, pick your batch (weekday or weekend), and start with zero coding prerequisites.",
  },
  {
    step: "02",
    title: "Learn by doing",
    description:
      "Attend instructor-led classes in Greater Kailash or live online, writing Python, SQL and BI queries every week.",
  },
  {
    step: "03",
    title: "Build a portfolio",
    description:
      "Complete capstone projects on real datasets and publish clean GitHub repositories employers actually review.",
  },
  {
    step: "04",
    title: "Get placed",
    description:
      "Prepare with 1:1 mock interviews, ATS resume reviews and direct referrals to hiring analytics teams.",
  },
];

const TRUST_CARDS = [
  {
    title: "Small Batch Mentorship",
    description:
      "Personal doubt resolution from practitioners so beginners and non-IT switchers never fall behind.",
  },
  {
    title: "Interview-Focused Curriculum",
    description:
      "Every module maps directly to Data Analyst, BI Developer and Data Scientist interview rounds.",
  },
  {
    title: "Greater Kailash Campus",
    description:
      "Acoustic-treated classrooms, breakout bays and dedicated lab hours in South Delhi.",
  },
  {
    title: "Transparent Fee Structure",
    description:
      "Clear upfront fees, flexible EMI options and zero hidden charges across all programs.",
  },
];

const ALUMNI_WALL = [
  {
    name: "Aarav Mehta (Placeholder)",
    role: "Data Analyst",
    company: "Deloitte India",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Priya Sharma (Placeholder)",
    role: "BI Engineer",
    company: "Fractal Analytics",
    linkedin: "https://www.linkedin.com",
  },
  {
    name: "Rohan Verma (Placeholder)",
    role: "ML Associate",
    company: "WNS Global",
    linkedin: "https://www.linkedin.com",
  },
];

const MENTORS = [
  {
    initials: "SS",
    name: "Miss Shagun Shrivastav",
    title: "Lead Data Science Trainer",
    bio: "15+ years in Machine Learning, Python & industry analytics training.",
  },
  {
    initials: "GK",
    name: "Gulshan Kumar",
    title: "Principal Analytics Mentor",
    bio: "Specializes in SQL architecture, Power BI, Tableau & enterprise BI.",
  },
];

export default function LightHomeClient() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    course: PROGRAMS[0].title,
  });
  const [status, setStatus] = useState({ loading: false, error: "", success: false });

  const handleHeroSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus({ loading: false, error: "Please enter your full name.", success: false });
      return;
    }
    if (!/^\d{10}$/.test(form.mobile.trim())) {
      setStatus({
        loading: false,
        error: "Please enter a valid 10-digit WhatsApp number.",
        success: false,
      });
      return;
    }

    setStatus({ loading: true, error: "", success: false });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: "counselling@nidads.com",
          mobile: form.mobile.trim(),
          course: form.course,
          source: "Light Homepage Hero Form",
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Unable to submit request. Please try again.");
      }
      setStatus({ loading: false, error: "", success: true });
      setForm({ name: "", mobile: "", course: PROGRAMS[0].title });
    } catch (err) {
      setStatus({
        loading: false,
        error: err.message || "Something went wrong.",
        success: false,
      });
    }
  };

  return (
    <div className={styles.page}>
      {/* 1. STICKY NAVBAR */}
      <header className={styles.navbar}>
        <div className={styles.navInner}>
          <Link href="/light-home" className={styles.logo}>
            NIDADS<span className={styles.logoDot}>.</span>
          </Link>

          <nav className={styles.navLinks} aria-label="Main navigation">
            <a href="#programs">Courses</a>
            <a href="#pathway">Degree Path</a>
            <a href="#why-nidads">Why NIDADS</a>
            <Link href="/blog">Blog</Link>
          </nav>

          <a href="#hero-form" className={styles.navCta}>
            Free Demo
          </a>
        </div>
      </header>

      <main>
        {/* 2. HERO SECTION WITH MOVING GRID */}
        <section className={styles.hero}>
          <div className={styles.heroContainer}>
            {/* Left Column */}
            <div className={styles.heroLeft}>
              <span className={styles.tagPill}>
                Data Science · Analytics · AI | Greater Kailash, Delhi
              </span>

              <h1 className={styles.heroH1}>
                Build a career in <em>data</em>, with projects employers actually
                ask about.
              </h1>

              <p className={styles.heroDesc}>
                Hands-on offline &amp; live online training in Python, SQL, Power
                BI, Machine Learning and AI for freshers and working
                professionals.
              </p>

              <div className={styles.heroActions}>
                <a href="#hero-form" className={styles.btnPrimary}>
                  Book Free Counselling
                </a>
                <a href="#programs" className={styles.btnGhost}>
                  Explore Courses
                </a>
              </div>

              <div className={styles.trustRow}>
                <span>★ 4.9/5 Google rating (Placeholder)</span>
                <span>• Live industry projects</span>
                <span>• 1:1 mock interviews</span>
              </div>
            </div>

            {/* Right Column: 3-Field Lead Form */}
            <div id="hero-form" className={styles.formCard}>
              <h2 className={styles.formTitle}>Talk to a Career Expert</h2>

              {status.success ? (
                <div className={styles.formSuccess}>
                  <p>Thank you! Our Greater Kailash counsellor will reach out shortly.</p>
                  <button
                    type="button"
                    className={styles.btnGhost}
                    onClick={() => setStatus({ loading: false, error: "", success: false })}
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleHeroSubmit} className={styles.form} noValidate>
                  {status.error && (
                    <div className={styles.formError} role="alert">
                      {status.error}
                    </div>
                  )}

                  <div className={styles.field}>
                    <label htmlFor="lh-name">Full Name</label>
                    <input
                      id="lh-name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="lh-phone">WhatsApp Number</label>
                    <input
                      id="lh-phone"
                      type="tel"
                      inputMode="numeric"
                      placeholder="10-digit WhatsApp number"
                      value={form.mobile}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          mobile: e.target.value.replace(/\D/g, "").slice(0, 10),
                        })
                      }
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="lh-course">Course</label>
                    <select
                      id="lh-course"
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.slug} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={status.loading}
                    className={`${styles.btnPrimary} ${styles.btnFull}`}
                  >
                    {status.loading ? "Submitting..." : "Request Free Counselling"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 3. STATS STRIP ON WHITE */}
        <section className={styles.statsStrip}>
          <div className={styles.container}>
            <div className={styles.statsGrid}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.statItem}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PROGRAMS (4 CARDS) */}
        <section id="programs" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Career-Focused Programs</h2>
              <p>
                Structured diploma and certification tracks with transparent
                fees and EMI support.
              </p>
            </div>

            <div className={styles.programsGrid}>
              {PROGRAMS.map((prog) => (
                <article key={prog.slug} className={styles.programCard}>
                  <span className={styles.levelPill}>{prog.level}</span>
                  <h3 className={styles.programTitle}>{prog.title}</h3>
                  <p className={styles.programDesc}>{prog.description}</p>

                  <div className={styles.programMeta}>
                    <span>{prog.duration}</span>
                    <span>•</span>
                    <span>{prog.mode}</span>
                  </div>

                  <div className={styles.programFeeBox}>
                    <div className={styles.programFee}>{prog.fee}</div>
                    <div className={styles.programEmi}>{prog.emi}</div>
                  </div>

                  <Link href={`/course/${prog.slug}`} className={styles.feesLink}>
                    Fees →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DEGREE + SKILLS PATHWAY (#EAF3FF) */}
        <section id="pathway" className={styles.pathwaySection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Your 4-Step Learning &amp; Placement Pathway</h2>
              <p>
                A clear progression from classroom foundations to portfolio
                reviews and interviews.
              </p>
            </div>

            <div className={styles.pathwayGrid}>
              {PATHWAY_STEPS.map((item) => (
                <article key={item.step} className={styles.pathwayCard}>
                  <span className={styles.stepNum}>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. WHY NIDADS + ALUMNI WALL + MENTORS */}
        <section id="why-nidads" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Why NIDADS, Greater Kailash</h2>
              <p>
                Practical training built around real hiring bars, not recorded
                slides.
              </p>
            </div>

            <div className={styles.trustGrid}>
              {TRUST_CARDS.map((card) => (
                <div key={card.title} className={styles.trustCard}>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>

            {/* Alumni Wall */}
            <div className={styles.subBlock}>
              <h3 className={styles.subHeading}>Alumni Outcomes</h3>
              <div className={styles.alumniGrid}>
                {ALUMNI_WALL.map((alum) => (
                  <div key={alum.name} className={styles.alumniCard}>
                    <div>
                      <div className={styles.alumniName}>{alum.name}</div>
                      <div className={styles.alumniRole}>
                        {alum.role} · {alum.company}
                      </div>
                    </div>
                    <a
                      href={alum.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkedinLink}
                    >
                      LinkedIn →
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Mentors */}
            <div className={styles.subBlock}>
              <h3 className={styles.subHeading}>Learn from Industry Mentors</h3>
              <div className={styles.mentorsGrid}>
                {MENTORS.map((mentor) => (
                  <div key={mentor.name} className={styles.mentorCard}>
                    <div className={styles.mentorAvatar} aria-hidden="true">
                      {mentor.initials}
                    </div>
                    <div>
                      <div className={styles.mentorName}>{mentor.name}</div>
                      <div className={styles.mentorTitle}>{mentor.title}</div>
                      <p className={styles.mentorBio}>{mentor.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. FINAL CTA BANNER */}
        <section className={styles.ctaBannerSection}>
          <div className={styles.container}>
            <div className={styles.ctaBanner}>
              <div>
                <h2>Ready to start your Data Science &amp; Analytics journey?</h2>
                <p>
                  Visit our Greater Kailash campus or book a free 1-on-1 career
                  counselling session today.
                </p>
              </div>
              <a href="#hero-form" className={styles.ctaWhiteBtn}>
                Book Free Demo
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER (NAVY) */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <div className={styles.footerLogo}>
              NIDADS<span className={styles.logoDot}>.</span>
            </div>
            <p className={styles.footerAddress}>
              National Institute of Data Analytics &amp; Data Science
              <br />
              Savitri Cinema, Space Time Building, Greater Kailash II, New Delhi
              110048
            </p>
          </div>
          <div className={styles.footerLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/contact-us">Contact Us</Link>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP & CALL BUTTONS */}
      <div className={styles.floatingBtns} aria-label="Quick contact">
        <a
          href="https://wa.me/919205436796"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.floatingBtn}
          aria-label="Chat on WhatsApp"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919205436796"
          className={styles.floatingBtn}
          aria-label="Call NIDADS"
        >
          Call
        </a>
      </div>
    </div>
  );
}
