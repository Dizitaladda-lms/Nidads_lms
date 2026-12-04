"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./TrustedCompanies.module.css";

const COMPANY_CATEGORIES = [
  {
    id: "mnc",
    label: "MNC Companies",
    companies: [
      { name: "Amazon", logo: "/logo/amazon.jpg" },
      { name: "Apple", logo: "/logo/apple.png", invertOnLight: true },
      { name: "Meta", logo: "/logo/meta.png", invertOnLight: true },
      { name: "Adobe", logo: "/logo/adobe.png" },
      { name: "YouTube / Google", logo: "/logo/8.png" },
      { name: "Deloitte", brandText: "Deloitte", brandColor: "#0B1B3A", accentDot: "#86bc25" },
      { name: "PwC", brandText: "pwc", brandColor: "#0B1B3A", accentBar: "#e85d04" },
      { name: "KPMG", brandText: "KPMG", brandColor: "#1D4ED8", boxed: true },
      { name: "Cisco", brandText: "CISCO", brandColor: "#2563EB" },
      { name: "Accenture", brandText: "accenture", brandColor: "#0B1B3A", accentArrow: "#a100ff" },
      { name: "Microsoft", brandText: "Microsoft", brandColor: "#0B1B3A" },
      { name: "Capgemini", brandText: "Capgemini", brandColor: "#2563EB" },
    ],
  },
  {
    id: "indian",
    label: "Indian Companies",
    companies: [
      { name: "Infosys", logo: "/logo/4.png" },
      { name: "Fractal", logo: "/logo/3.png" },
      { name: "Club Mahindra", logo: "/logo/2.png" },
      { name: "JioStar", logo: "/logo/5.png", invertOnLight: true },
      { name: "Reliance", logo: "/logo/7.png" },
      { name: "L&T Financial Services", logo: "/logo/6.png" },
      { name: "TCS", brandText: "TCS", brandColor: "#1D4ED8", subText: "TATA CONSULTANCY" },
      { name: "Wipro", brandText: "wipro", brandColor: "#2563EB" },
      { name: "HCLTech", brandText: "HCLTech", brandColor: "#0B1B3A", accentDot: "#2563EB" },
      { name: "Flipkart", brandText: "Flipkart", brandColor: "#1D4ED8" },
      { name: "Zomato", brandText: "zomato", brandColor: "#dc2626" },
      { name: "Paytm", brandText: "Paytm", brandColor: "#002970" },
    ],
  },
  {
    id: "banking",
    label: "Banking Industries",
    companies: [
      { name: "American Express", logo: "/logo/1.png" },
      { name: "L&T Financial Services", logo: "/logo/6.png" },
      { name: "J.P. Morgan", brandText: "J.P.Morgan", brandColor: "#0B1B3A", serif: true },
      { name: "Goldman Sachs", brandText: "Goldman Sachs", brandColor: "#0B1B3A", serif: true },
      { name: "Morgan Stanley", brandText: "Morgan Stanley", brandColor: "#0B1B3A" },
      { name: "Barclays", brandText: "BARCLAYS", brandColor: "#0284c7" },
      { name: "Standard Chartered", brandText: "standard chartered", brandColor: "#047857" },
      { name: "HDFC Bank", brandText: "HDFC BANK", brandColor: "#1D4ED8" },
      { name: "ICICI Bank", brandText: "ICICI Bank", brandColor: "#b45309" },
      { name: "Axis Bank", brandText: "AXIS BANK", brandColor: "#97144d" },
      { name: "Kotak Mahindra Bank", brandText: "kotak", brandColor: "#dc2626" },
      { name: "HSBC", brandText: "HSBC", brandColor: "#dc2626" },
    ],
  },
  {
    id: "government",
    label: "Government Companies",
    companies: [
      { name: "National Informatics Centre (NIC)", brandText: "NIC", brandColor: "#1D4ED8", subText: "GOVT OF INDIA • DATA & IT" },
      { name: "ISRO", brandText: "ISRO", brandColor: "#c2410c", subText: "SPACE & SATELLITE DATA" },
      { name: "DRDO", brandText: "DRDO", brandColor: "#0B1B3A", subText: "AI & DEFENCE ANALYTICS" },
      { name: "C-DAC", brandText: "C-DAC", brandColor: "#2563EB", subText: "SUPERCOMPUTING & AI" },
      { name: "NITI Aayog", brandText: "NITI Aayog", brandColor: "#047857", subText: "NATIONAL DATA PLATFORM" },
      { name: "Reserve Bank of India (RBI)", brandText: "RBI", brandColor: "#0B1B3A", subText: "FINANCIAL DATA & ANALYTICS" },
      { name: "SEBI", brandText: "SEBI", brandColor: "#1D4ED8", subText: "MARKET DATA SURVEILLANCE" },
      { name: "NPCI", brandText: "NPCI", brandColor: "#2563EB", subText: "UPI & PAYMENTS ANALYTICS" },
      { name: "UIDAI (Aadhaar)", brandText: "UIDAI", brandColor: "#b91c1c", subText: "BIG DATA & BIOMETRICS" },
      { name: "ONGC", brandText: "ONGC", brandColor: "#c2410c", subText: "ENERGY DATA & ANALYTICS" },
      { name: "NTPC", brandText: "NTPC", brandColor: "#1D4ED8", subText: "SMART GRID ANALYTICS" },
      { name: "BHEL", brandText: "BHEL", brandColor: "#0B1B3A", subText: "INDUSTRIAL ANALYTICS" },
    ],
  },
];

function CompanyIcon({ company }) {
  const color = company.brandColor || "#2563EB";
  const name = company.name;

  if (name === "Microsoft") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="9" height="9" fill="#f25022" />
        <rect x="13" y="2" width="9" height="9" fill="#7fba00" />
        <rect x="2" y="13" width="9" height="9" fill="#00a4ef" />
        <rect x="13" y="13" width="9" height="9" fill="#ffb900" />
      </svg>
    );
  }

  if (name === "Cisco") {
    return (
      <svg width="28" height="24" viewBox="0 0 32 24" fill="none" aria-hidden="true">
        <path d="M4 11v5M8 7v11M12 3v16M16 7v11M20 11v5M24 7v11M28 11v5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "KPMG") {
    return (
      <svg width="28" height="20" viewBox="0 0 32 20" fill="none" aria-hidden="true">
        <rect x="1" y="2" width="6.5" height="16" stroke={color} strokeWidth="1.8" />
        <rect x="8.8" y="2" width="6.5" height="16" stroke={color} strokeWidth="1.8" />
        <rect x="16.6" y="2" width="6.5" height="16" stroke={color} strokeWidth="1.8" />
        <rect x="24.4" y="2" width="6.5" height="16" stroke={color} strokeWidth="1.8" />
      </svg>
    );
  }

  if (name === "Accenture") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 5l12 7-12 7" stroke="#a100ff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "PwC") {
    return (
      <svg width="26" height="24" viewBox="0 0 28 24" aria-hidden="true">
        <rect x="2" y="12" width="5" height="10" fill="#ffb600" />
        <rect x="8" y="8" width="5" height="14" fill="#eb8c00" />
        <rect x="14" y="4" width="6" height="18" fill="#d04a02" />
        <rect x="21" y="10" width="5" height="12" fill="#db536a" />
      </svg>
    );
  }

  if (name === "Deloitte") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.2" />
        <circle cx="16.5" cy="15.5" r="3" fill="#86bc25" />
      </svg>
    );
  }

  if (name === "HSBC") {
    return (
      <svg width="26" height="22" viewBox="0 0 28 20" aria-hidden="true">
        <polygon points="1,10 8,2 8,18" fill="#db0011" />
        <polygon points="27,10 20,2 20,18" fill="#db0011" />
        <polygon points="8,2 20,2 14,10" fill="#db0011" />
        <polygon points="8,18 20,18 14,10" fill="#db0011" />
      </svg>
    );
  }

  if (name === "HDFC Bank" || name === "ICICI Bank" || name === "Axis Bank" || name === "Kotak Mahindra Bank" || name === "Barclays" || name === "Standard Chartered" || name === "J.P. Morgan" || name === "Goldman Sachs" || name === "Morgan Stanley") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 10h18M5 10v8M10 10v8M14 10v8M19 10v8M2 20h20M12 3l10 5H2l10-5z" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "ISRO" || name === "DRDO" || name === "National Informatics Centre (NIC)" || name === "C-DAC" || name === "NITI Aayog" || name === "Reserve Bank of India (RBI)" || name === "SEBI" || name === "NPCI" || name === "UIDAI (Aadhaar)" || name === "ONGC" || name === "NTPC" || name === "BHEL") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2.5" fill={color} />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Indian IT & Tech (Capgemini, TCS, Wipro, HCLTech, Flipkart, Zomato, Paytm)
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke={color} strokeWidth="2" />
      <path d="M8 12l3 3 5-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TrustedCompanies() {
  const [activeTab, setActiveTab] = useState("mnc");

  const currentCategory =
    COMPANY_CATEGORIES.find((cat) => cat.id === activeTab) ||
    COMPANY_CATEGORIES[0];

  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <span className={styles.label}>Trusted by leading brands</span>
          <h2 className={styles.title}>
            Trusted by <span style={{ color: "#38b6ff" }}>500+</span> Enterprises
          </h2>
          <p className={styles.description}>
            Over 500+ enterprises trust us for building their next-generation AI
            teams. Partner with us to drive your growth and innovation.
          </p>
        </div>

        {/* 4-CATEGORY FILTER TABS */}
        <div className={styles.tabsWrapper} role="tablist" aria-label="Company categories">
          {COMPANY_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`${styles.tabButton} ${
                  isActive ? styles.tabButtonActive : ""
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* FILTERED COMPANY LOGO GRID */}
        <div className={styles.logoGrid} key={activeTab}>
          {currentCategory.companies.map((company) => (
            <div key={company.name} className={styles.card} title={company.name}>
              {company.logo ? (
                <Image
                  src={company.logo}
                  alt={company.name}
                  className={styles.logo}
                  style={
                    company.invertOnLight
                      ? { filter: "invert(1) brightness(0.15)" }
                      : undefined
                  }
                  width={185}
                  height={64}
                  loading="lazy"
                  sizes="185px"
                  quality={85}
                />
              ) : (
                <div
                  className={`${styles.brandWordmark} ${
                    company.serif ? styles.brandSerif : ""
                  } ${company.boxed ? styles.brandBoxed : ""}`}
                  style={{ color: company.brandColor || "#ffffff" }}
                >
                  <span className={styles.brandBadgeRow}>
                    <CompanyIcon company={company} />
                    <span className={styles.brandTextMain}>
                      {company.brandText}
                      {company.accentDot && (
                        <span style={{ color: company.accentDot }}>.</span>
                      )}
                      {company.accentArrow && (
                        <span style={{ color: company.accentArrow }}> ›</span>
                      )}
                    </span>
                  </span>
                  {company.subText && (
                    <span className={styles.brandSubText}>{company.subText}</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
