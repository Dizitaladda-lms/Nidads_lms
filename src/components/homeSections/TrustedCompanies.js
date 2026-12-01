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
      { name: "Apple", logo: "/logo/apple.png" },
      { name: "Meta", logo: "/logo/meta.png" },
      { name: "Adobe", logo: "/logo/adobe.png" },
      { name: "YouTube / Google", logo: "/logo/8.png" },
      { name: "Deloitte", brandText: "Deloitte", brandColor: "#ffffff", accentDot: "#86bc25" },
      { name: "PwC", brandText: "pwc", brandColor: "#ffffff", accentBar: "#f97316" },
      { name: "KPMG", brandText: "KPMG", brandColor: "#60a5fa", boxed: true },
      { name: "Cisco", brandText: "CISCO", brandColor: "#38bdf8" },
      { name: "Accenture", brandText: "accenture", brandColor: "#ffffff", accentArrow: "#c084fc" },
      { name: "Microsoft", brandText: "Microsoft", brandColor: "#e2e8f0" },
      { name: "Capgemini", brandText: "Capgemini", brandColor: "#38bdf8" },
    ],
  },
  {
    id: "indian",
    label: "Indian Companies",
    companies: [
      { name: "Infosys", logo: "/logo/4.png" },
      { name: "Fractal", logo: "/logo/3.png" },
      { name: "Club Mahindra", logo: "/logo/2.png" },
      { name: "JioStar", logo: "/logo/5.png" },
      { name: "Reliance", logo: "/logo/7.png" },
      { name: "L&T Financial Services", logo: "/logo/6.png" },
      { name: "TCS", brandText: "TCS", brandColor: "#60a5fa", subText: "TATA CONSULTANCY" },
      { name: "Wipro", brandText: "wipro", brandColor: "#38bdf8" },
      { name: "HCLTech", brandText: "HCLTech", brandColor: "#ffffff", accentDot: "#38bdf8" },
      { name: "Flipkart", brandText: "Flipkart", brandColor: "#facc15" },
      { name: "Zomato", brandText: "zomato", brandColor: "#f87171" },
      { name: "Paytm", brandText: "Paytm", brandColor: "#38bdf8" },
    ],
  },
  {
    id: "banking",
    label: "Banking Industries",
    companies: [
      { name: "American Express", logo: "/logo/1.png" },
      { name: "L&T Financial Services", logo: "/logo/6.png" },
      { name: "J.P. Morgan", brandText: "J.P.Morgan", brandColor: "#f8fafc", serif: true },
      { name: "Goldman Sachs", brandText: "Goldman Sachs", brandColor: "#e2e8f0", serif: true },
      { name: "Morgan Stanley", brandText: "Morgan Stanley", brandColor: "#cbd5e1" },
      { name: "Barclays", brandText: "BARCLAYS", brandColor: "#38bdf8" },
      { name: "Standard Chartered", brandText: "standard chartered", brandColor: "#34d399" },
      { name: "HDFC Bank", brandText: "HDFC BANK", brandColor: "#60a5fa" },
      { name: "ICICI Bank", brandText: "ICICI Bank", brandColor: "#fb923c" },
      { name: "Axis Bank", brandText: "AXIS BANK", brandColor: "#f472b6" },
      { name: "Kotak Mahindra Bank", brandText: "kotak", brandColor: "#f87171" },
      { name: "HSBC", brandText: "HSBC", brandColor: "#f87171" },
    ],
  },
  {
    id: "government",
    label: "Government Companies",
    companies: [
      { name: "National Informatics Centre (NIC)", brandText: "NIC", brandColor: "#38bdf8", subText: "GOVT OF INDIA • DATA & IT" },
      { name: "ISRO", brandText: "ISRO", brandColor: "#fb923c", subText: "SPACE & SATELLITE DATA" },
      { name: "DRDO", brandText: "DRDO", brandColor: "#60a5fa", subText: "AI & DEFENCE ANALYTICS" },
      { name: "C-DAC", brandText: "C-DAC", brandColor: "#38bdf8", subText: "SUPERCOMPUTING & AI" },
      { name: "NITI Aayog", brandText: "NITI Aayog", brandColor: "#34d399", subText: "NATIONAL DATA PLATFORM" },
      { name: "Reserve Bank of India (RBI)", brandText: "RBI", brandColor: "#facc15", subText: "FINANCIAL DATA & ANALYTICS" },
      { name: "SEBI", brandText: "SEBI", brandColor: "#60a5fa", subText: "MARKET DATA SURVEILLANCE" },
      { name: "NPCI", brandText: "NPCI", brandColor: "#38bdf8", subText: "UPI & PAYMENTS ANALYTICS" },
      { name: "UIDAI (Aadhaar)", brandText: "UIDAI", brandColor: "#f87171", subText: "BIG DATA & BIOMETRICS" },
      { name: "ONGC", brandText: "ONGC", brandColor: "#fb923c", subText: "ENERGY DATA & ANALYTICS" },
      { name: "NTPC", brandText: "NTPC", brandColor: "#38bdf8", subText: "SMART GRID ANALYTICS" },
      { name: "BHEL", brandText: "BHEL", brandColor: "#60a5fa", subText: "INDUSTRIAL ANALYTICS" },
    ],
  },
];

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
                  {company.accentBar && (
                    <span
                      className={styles.accentBar}
                      style={{ backgroundColor: company.accentBar }}
                    />
                  )}
                  <span className={styles.brandTextMain}>
                    {company.brandText}
                    {company.accentDot && (
                      <span style={{ color: company.accentDot }}>.</span>
                    )}
                    {company.accentArrow && (
                      <span style={{ color: company.accentArrow }}> ›</span>
                    )}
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
