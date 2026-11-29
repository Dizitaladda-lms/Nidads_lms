"use client";

import Link from "next/link";
import styles from "./WhyLearnWithNidads.module.css";

function IllustrationDoing() {
  return (
    <svg viewBox="0 0 130 110" className={styles.svgIllus} fill="none">
      {/* Floating Bar Chart */}
      <rect x="74" y="6" width="44" height="32" rx="6" fill="#0f2547" stroke="#38b6ff" strokeOpacity="0.45" />
      <rect x="82" y="22" width="6" height="10" rx="1.5" fill="#38b6ff" />
      <rect x="91" y="16" width="6" height="16" rx="1.5" fill="#60a5fa" />
      <rect x="100" y="12" width="6" height="20" rx="1.5" fill="#93c5fd" />
      <rect x="109" y="19" width="5" height="13" rx="1.5" fill="#38b6ff" opacity="0.7" />
      {/* Laptop Screen */}
      <path d="M26 28 L92 40 L92 80 L26 68 Z" fill="#0d1e3a" stroke="#38b6ff" strokeWidth="1.6" />
      <path d="M31 33 L87 43 L87 74 L31 64 Z" fill="#132b52" />
      {/* Python-style emblem on screen */}
      <circle cx="59" cy="53" r="11" fill="#1e3a8a" stroke="#38b6ff" strokeWidth="1.2" />
      <path d="M55 48 h8 v4 h-5 v2 h5 v4 h-8 v-4 h5 v-2 h-5 z" fill="#facc15" />
      {/* Laptop Base */}
      <path d="M26 68 L92 80 L68 100 L6 86 Z" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1.3" />
      <path d="M24 75 L74 85 L64 93 L16 82 Z" fill="#0f2547" />
    </svg>
  );
}

function IllustrationCurriculum() {
  return (
    <svg viewBox="0 0 130 110" className={styles.svgIllus} fill="none">
      {/* Tile 1: Python */}
      <rect x="12" y="8" width="48" height="44" rx="10" fill="#0f2342" stroke="#38b6ff" strokeOpacity="0.4" />
      <path d="M28 24 c0-4 3-6 8-6 s8 2 8 6 v4 h-8 v2 h10 c3 0 5 2 5 6 s-2 6-5 6 h-3 v-4 c0-3-2-5-5-5 h-6 c-2 0-4-2-4-4 z" fill="#38b6ff" />
      <path d="M44 38 c0 4-3 6-8 6 s-8-2-8-6 v-4 h8 v-2 h-10 c-3 0-5-2-5-6 s2-6 5-6 h3 v4 c0 3 2 5 5 5 h6 c2 0 4 2 4 4 z" fill="#facc15" opacity="0.9" />
      {/* Tile 2: SQL Database */}
      <rect x="68" y="8" width="48" height="44" rx="10" fill="#0f2342" stroke="#38b6ff" strokeOpacity="0.4" />
      <ellipse cx="92" cy="21" rx="13" ry="5" fill="#38b6ff" />
      <path d="M79 21 v8 c0 3 6 5 13 5 s13-2 13-5 v-8" stroke="#60a5fa" strokeWidth="1.8" fill="#1d4ed8" fillOpacity="0.45" />
      <path d="M79 29 v9 c0 3 6 5 13 5 s13-2 13-5 v-9" stroke="#60a5fa" strokeWidth="1.8" fill="#1e40af" fillOpacity="0.45" />
      {/* Tile 3: Power BI */}
      <rect x="12" y="58" width="48" height="44" rx="10" fill="#0f2342" stroke="#38b6ff" strokeOpacity="0.4" />
      <rect x="23" y="79" width="6" height="14" rx="2" fill="#f59e0b" />
      <rect x="33" y="72" width="6" height="21" rx="2" fill="#fbbf24" />
      <rect x="43" y="66" width="6" height="27" rx="2" fill="#fde047" />
      {/* Tile 4: AI / ML Chip */}
      <rect x="68" y="58" width="48" height="44" rx="10" fill="#0f2342" stroke="#38b6ff" strokeOpacity="0.4" />
      <rect x="81" y="70" width="22" height="20" rx="4" fill="#1e3a8a" stroke="#38b6ff" strokeWidth="1.6" />
      <line x1="87" y1="65" x2="87" y2="70" stroke="#38b6ff" strokeWidth="1.6" />
      <line x1="97" y1="65" x2="97" y2="70" stroke="#38b6ff" strokeWidth="1.6" />
      <line x1="87" y1="90" x2="87" y2="95" stroke="#38b6ff" strokeWidth="1.6" />
      <line x1="97" y1="90" x2="97" y2="95" stroke="#38b6ff" strokeWidth="1.6" />
      <circle cx="92" cy="80" r="4" fill="#38b6ff" />
    </svg>
  );
}

function IllustrationGuidance() {
  return (
    <svg viewBox="0 0 130 110" className={styles.svgIllus} fill="none">
      {/* Whiteboard */}
      <rect x="46" y="12" width="74" height="52" rx="6" fill="#e2e8f0" stroke="#38b6ff" strokeWidth="1.8" />
      <rect x="56" y="42" width="8" height="14" rx="1.5" fill="#3b82f6" />
      <rect x="68" y="34" width="8" height="22" rx="1.5" fill="#2563eb" />
      <rect x="80" y="28" width="8" height="28" rx="1.5" fill="#0ea5e9" />
      <path d="M56 32 L72 24 L86 27 L106 18" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="106" cy="18" r="3" fill="#0284c7" />
      {/* Mentor Figure */}
      <circle cx="28" cy="30" r="9" fill="#fed7aa" />
      <path d="M20 27 c1-7 15-7 16 0 c-4-3-12-3-16 0 z" fill="#1e293b" />
      <path d="M12 52 c0-9 7-13 16-13 s16 4 16 13 v30 h-32 z" fill="#2563eb" />
      <path d="M40 48 L58 38" stroke="#fed7aa" strokeWidth="4" strokeLinecap="round" />
      {/* Audience Silhouettes */}
      <circle cx="52" cy="88" r="7" fill="#0f2547" />
      <path d="M41 104 c0-6 5-9 11-9 s11 3 11 9" fill="#0f2547" />
      <circle cx="78" cy="88" r="7" fill="#0f2547" />
      <path d="M67 104 c0-6 5-9 11-9 s11 3 11 9" fill="#0f2547" />
      <circle cx="104" cy="88" r="7" fill="#0f2547" />
      <path d="M93 104 c0-6 5-9 11-9 s11 3 11 9" fill="#0f2547" />
    </svg>
  );
}

function IllustrationProjects() {
  return (
    <svg viewBox="0 0 130 110" className={styles.svgIllus} fill="none">
      {/* Dashboard Card */}
      <rect x="10" y="10" width="88" height="68" rx="8" fill="#e2e8f0" stroke="#38b6ff" strokeWidth="1.6" />
      <rect x="10" y="10" width="88" height="14" rx="8" fill="#1e3a8a" />
      <circle cx="20" cy="17" r="2.2" fill="#f87171" />
      <circle cx="27" cy="17" r="2.2" fill="#fbbf24" />
      <circle cx="34" cy="17" r="2.2" fill="#34d399" />
      {/* Pie Chart */}
      <circle cx="34" cy="46" r="14" fill="#38b6ff" />
      <path d="M34 46 L34 32 A14 14 0 0 1 48 46 Z" fill="#1d4ed8" />
      {/* Mini Bars */}
      <rect x="56" y="48" width="6" height="18" rx="1.5" fill="#2563eb" />
      <rect x="65" y="42" width="6" height="24" rx="1.5" fill="#38b6ff" />
      <rect x="74" y="36" width="6" height="30" rx="1.5" fill="#0284c7" />
      <rect x="83" y="44" width="6" height="22" rx="1.5" fill="#60a5fa" />
      {/* Briefcase Overlay */}
      <rect x="64" y="56" width="54" height="40" rx="7" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.6" />
      <path d="M82 56 v-6 h18 v6" stroke="#93c5fd" strokeWidth="2.4" fill="none" />
      <rect x="64" y="70" width="54" height="4" fill="#1e3a8a" />
      <rect x="87" y="68" width="8" height="8" rx="2" fill="#facc15" />
    </svg>
  );
}

function IllustrationFlexible() {
  return (
    <svg viewBox="0 0 130 110" className={styles.svgIllus} fill="none">
      {/* Laptop */}
      <rect x="10" y="16" width="84" height="54" rx="6" fill="#0f2547" stroke="#38b6ff" strokeWidth="1.8" />
      <rect x="16" y="22" width="72" height="42" rx="3" fill="#1d4ed8" fillOpacity="0.65" />
      <circle cx="52" cy="43" r="11" fill="#38b6ff" />
      <polygon points="49,38 58,43 49,48" fill="#ffffff" />
      <path d="M4 70 h96 l-8 10 h-80 z" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1.2" />
      {/* Mobile Device */}
      <rect x="82" y="38" width="38" height="62" rx="7" fill="#091529" stroke="#38b6ff" strokeWidth="2" />
      <rect x="87" y="46" width="28" height="44" rx="3" fill="#1e3a8a" />
      <circle cx="101" cy="68" r="8" fill="#38b6ff" />
      <polygon points="99,64 105,68 99,72" fill="#ffffff" />
    </svg>
  );
}

function IllustrationCareer() {
  return (
    <svg viewBox="0 0 130 110" className={styles.svgIllus} fill="none">
      {/* Resume Card */}
      <rect x="20" y="8" width="74" height="92" rx="8" fill="#e2e8f0" stroke="#38b6ff" strokeWidth="1.6" />
      <circle cx="42" cy="30" r="10" fill="#2563eb" />
      <text x="60" y="33" fill="#0f172a" fontSize="11" fontWeight="800" fontFamily="Arial">JOB</text>
      <rect x="30" y="48" width="54" height="5" rx="2.5" fill="#94a3b8" />
      <rect x="30" y="58" width="44" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="30" y="68" width="50" height="5" rx="2.5" fill="#cbd5e1" />
      <rect x="30" y="78" width="34" height="5" rx="2.5" fill="#94a3b8" />
      {/* Magnifying Glass */}
      <circle cx="96" cy="68" r="18" fill="#0f2547" fillOpacity="0.88" stroke="#38b6ff" strokeWidth="3" />
      <circle cx="96" cy="68" r="10" stroke="#93c5fd" strokeWidth="1.6" />
      <line x1="109" y1="81" x2="122" y2="94" stroke="#38b6ff" strokeWidth="5" strokeLinecap="round" />
      {/* Verified Check */}
      <circle cx="72" cy="92" r="11" fill="#2563eb" stroke="#ffffff" strokeWidth="1.8" />
      <path d="M67 92 l3.5 3.5 l6.5 -7" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FEATURES = [
  {
    num: "01",
    title: "Learn by Doing",
    description: "Get hands-on experience with real datasets and practical projects.",
    Illustration: IllustrationDoing,
  },
  {
    num: "02",
    title: "Industry-Relevant Curriculum",
    description: "Learn Python, SQL, Power BI, Machine Learning and AI.",
    Illustration: IllustrationCurriculum,
  },
  {
    num: "03",
    title: "Expert Guidance",
    description: "Get mentorship from experienced trainers and industry professionals.",
    Illustration: IllustrationGuidance,
  },
  {
    num: "04",
    title: "Real-World Projects",
    description: "Work on industry-based projects to build a strong portfolio.",
    Illustration: IllustrationProjects,
  },
  {
    num: "05",
    title: "Flexible Learning",
    description: "Choose between online and offline modes as per your convenience.",
    Illustration: IllustrationFlexible,
  },
  {
    num: "06",
    title: "Career Preparation",
    description: "Get support with resume building, interview prep and career guidance.",
    Illustration: IllustrationCareer,
  },
];

export default function WhyLearnWithNidads() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badgeRow}>
            <span className={styles.badgeLine} />
            <span className={styles.topBadge}>
              Why <span className={styles.accent}>Choose</span> NIDADS?
            </span>
            <span className={styles.badgeLine} />
          </div>

          <h2 className={styles.title}>
            Why Choose <span className={styles.accent}>NIDADS?</span>
          </h2>

          <p className={styles.tagline}>
            Learn Skills That Go{" "}
            <span className={styles.beyondWrap}>
              Beyond
              <svg viewBox="0 0 120 12" className={styles.beyondUnderline} preserveAspectRatio="none">
                <path d="M2 9 Q 60 1 118 7" stroke="#38b6ff" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            the Classroom.
          </p>

          <p className={styles.description}>
            At NIDADS, we combine practical learning, industry-relevant tools and
            expert guidance to help you build a successful career in Data Science,
            Data Analytics and AI.
          </p>
        </div>

        {/* 3x2 Cards Grid */}
        <div className={styles.grid}>
          {FEATURES.map((item) => {
            const Illustration = item.Illustration;
            return (
              <div key={item.num} className={styles.card}>
                <div className={styles.cardContent}>
                  <span className={styles.numBadge}>{item.num}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDescription}>{item.description}</p>
                </div>
                <div className={styles.cardVisual}>
                  <Illustration />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div className={styles.ctaWrap}>
          <Link href="/course" className={styles.ctaButton}>
            <span>Discover the NIDADS Learning Experience</span>
            <span className={styles.ctaArrow}>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
