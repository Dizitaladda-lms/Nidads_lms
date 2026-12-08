"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./TrustedCompanies.module.css";

const companies = {
  mnc: [
    { name: "Amazon", logo: "/logos/amazon.jpg" },
    { name: "Apple", logo: "/logos/apple.png" },
    { name: "Meta", logo: "/logos/meta.png" },
    { name: "Adobe", logo: "/logos/adobe.png" },
    { name: "YouTube / Google", logo: "/logos/youtube.png" },
    { name: "Deloitte", logo: null },
    { name: "PwC", logo: null },
    { name: "KPMG", logo: null },
    { name: "Cisco", logo: "/logos/cisco.svg" },
    { name: "Accenture", logo: "/logos/accenture.svg" },
    { name: "Microsoft", logo: "/logos/microsoft.png" },
    { name: "Capgemini", logo: null },
    { name: "BBC", logo: "/logos/bbc.png" },
    { name: "Netflix", logo: "/logos/netflix.png" },
  ],
  indian: [
    { name: "JioStar", logo: "/logos/jiostar.png" },
    { name: "Reliance Entertainment", logo: "/logos/reliance-entertainment.png" },
    { name: "TCS", logo: "/logos/tcs.svg" },
    { name: "Wipro", logo: "/logos/wipro.svg" },
    { name: "HCLTech", logo: "/logos/hcltech.svg" },
    { name: "Flipkart", logo: "/logos/flipkart.svg" },
    { name: "Zomato", logo: "/logos/zomato.svg" },
    { name: "Paytm", logo: "/logos/paytm.svg" },
    { name: "Infosys", logo: "/logos/infosys.svg" },
    { name: "Tech Mahindra", logo: null },
    { name: "Swiggy", logo: "/logos/swiggy.svg" },
    { name: "Reliance Jio", logo: "/logos/reliance-jio.svg" },
    { name: "LTIMindtree", logo: null },
    { name: "Mphasis", logo: null },
    { name: "Persistent Systems", logo: "/logos/persistent-systems.svg" },
    { name: "Coforge", logo: null },
    { name: "PhonePe", logo: "/logos/phonepe.svg" },
    { name: "Razorpay", logo: "/logos/razorpay.svg" },
    { name: "CRED", logo: null },
    { name: "Meesho", logo: null },
    { name: "Nykaa", logo: null },
    { name: "Myntra", logo: null },
    { name: "Zoho", logo: "/logos/zoho.svg" },
    { name: "Airtel", logo: "/logos/airtel.svg" },
  ],
  banking: [
    { name: "HDFC Bank", logo: "/logos/hdfc-bank.svg" },
    { name: "ICICI Bank", logo: "/logos/icici-bank.svg" },
    { name: "SBI", logo: null },
    { name: "Axis Bank", logo: "/logos/axis-bank.svg" },
    { name: "Kotak Mahindra Bank", logo: null },
    { name: "Bajaj Finserv", logo: null },
  ],
  government: [
    { name: "National Informatics Centre (NIC)", logo: null },
    { name: "ISRO", logo: "/logos/isro.svg" },
    { name: "DRDO", logo: null },
    { name: "C-DAC", logo: null },
    { name: "NITI Aayog", logo: null },
    { name: "Reserve Bank of India (RBI)", logo: null },
    { name: "SEBI", logo: null },
    { name: "NPCI", logo: null },
    { name: "UIDAI (Aadhaar)", logo: null },
    { name: "ONGC", logo: null },
    { name: "NTPC", logo: null },
    { name: "BHEL", logo: null },
  ],
};

const categories = [
  { id: "mnc", label: "MNC Companies" },
  { id: "indian", label: "Indian Companies" },
  { id: "banking", label: "Banking Industries" },
  { id: "government", label: "Government Companies" },
];

function CompanyCard({ company }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <div className={styles.card} title={company.name}>
      {!imageUnavailable && company.logo ? (
        <Image
          src={company.logo}
          alt={`${company.name} logo`}
          className={styles.logo}
          width={185}
          height={64}
          loading="lazy"
          sizes="(max-width: 640px) 145px, 185px"
          onError={() => setImageUnavailable(true)}
        />
      ) : (
        <span className={styles.logoFallback}>{company.name}</span>
      )}
    </div>
  );
}

export default function TrustedCompanies() {
  const [activeTab, setActiveTab] = useState("mnc");
  const [showAll, setShowAll] = useState(false);

  const activeCategory = categories.find((category) => category.id === activeTab);
  const currentCompanies = companies[activeTab];
  const visibleCompanies = showAll ? currentCompanies : currentCompanies.slice(0, 12);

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

        <div className={styles.tabsWrapper} role="tablist" aria-label="Company categories">
          {categories.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(category.id);
                  setShowAll(false);
                }}
                className={`${styles.tabButton} ${
                  isActive ? styles.tabButtonActive : ""
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className={styles.logoGrid} key={activeTab}>
          {visibleCompanies.map((company) => (
            <CompanyCard key={company.name} company={company} />
          ))}
        </div>

        {currentCompanies.length > 12 && (
          <button
            type="button"
            className={styles.viewAllButton}
            aria-expanded={showAll}
            aria-label={`${showAll ? "Show fewer" : "View all"} ${activeCategory.label}`}
            onClick={() => setShowAll((previous) => !previous)}
          >
            {showAll ? "Show less" : "View all"}
          </button>
        )}
      </div>
    </section>
  );
}
