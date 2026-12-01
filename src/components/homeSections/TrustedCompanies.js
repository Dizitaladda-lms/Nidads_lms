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
