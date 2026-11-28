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
      { name: "Intel", logo: "/logo/5.png" },
      { name: "WNS", logo: "/logo/8.png" },
      { name: "AB InBev", logo: "/logo/7.png" },
      { name: "Deloitte", brandText: "Deloitte.", brandColor: "#0f172a", accentDot: "#86bc25" },
      { name: "PwC", brandText: "pwc", brandColor: "#111827", accentBar: "#e85d04" },
      { name: "KPMG", brandText: "KPMG", brandColor: "#00338d", boxed: true },
      { name: "Cisco", brandText: "CISCO", brandColor: "#049fd9" },
      { name: "Accenture", brandText: "accenture", brandColor: "#111827", accentArrow: "#a100ff" },
    ],
  },
  {
    id: "indian",
    label: "Indian Companies",
    companies: [
      { name: "Infosys", logo: "/logo/4.png" },
      { name: "Fractal", logo: "/logo/3.png" },
      { name: "Club Mahindra", logo: "/logo/2.png" },
      { name: "L&T Financial Services", logo: "/logo/6.png" },
      { name: "TCS", brandText: "TCS", brandColor: "#1e3a8a", subText: "TATA CONSULTANCY" },
      { name: "Wipro", brandText: "wipro", brandColor: "#1d4ed8" },
      { name: "HCLTech", brandText: "HCLTech", brandColor: "#0f172a", accentDot: "#2563eb" },
      { name: "Tech Mahindra", brandText: "Tech Mahindra", brandColor: "#b91c1c" },
      { name: "Reliance Jio", brandText: "Jio", brandColor: "#0f3cc9" },
      { name: "Flipkart", brandText: "Flipkart", brandColor: "#2874f0" },
      { name: "Zomato", brandText: "zomato", brandColor: "#e23744" },
      { name: "Paytm", brandText: "Paytm", brandColor: "#002970", accentText: "#00baf2" },
    ],
  },
  {
    id: "banking",
    label: "Banking Industries",
    companies: [
      { name: "American Express", logo: "/logo/1.png" },
      { name: "L&T Financial Services", logo: "/logo/6.png" },
      { name: "J.P. Morgan", brandText: "J.P.Morgan", brandColor: "#1f2937", serif: true },
      { name: "Goldman Sachs", brandText: "Goldman Sachs", brandColor: "#0f172a", serif: true },
      { name: "Morgan Stanley", brandText: "Morgan Stanley", brandColor: "#1e293b" },
      { name: "Barclays", brandText: "BARCLAYS", brandColor: "#00aeef" },
      { name: "Standard Chartered", brandText: "standard chartered", brandColor: "#047857" },
      { name: "HDFC Bank", brandText: "HDFC BANK", brandColor: "#004c8f" },
      { name: "ICICI Bank", brandText: "ICICI Bank", brandColor: "#b45309" },
      { name: "Axis Bank", brandText: "AXIS BANK", brandColor: "#97144d" },
      { name: "Kotak Mahindra Bank", brandText: "kotak", brandColor: "#ed1c24" },
      { name: "HSBC", brandText: "HSBC", brandColor: "#db0011" },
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

        {/* 3-CATEGORY FILTER TABS */}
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
                  width={130}
                  height={48}
                  loading="lazy"
                  sizes="130px"
                  quality={80}
                />
              ) : (
                <div
                  className={`${styles.brandWordmark} ${
                    company.serif ? styles.brandSerif : ""
                  } ${company.boxed ? styles.brandBoxed : ""}`}
                  style={{ color: company.brandColor || "#0f172a" }}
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
