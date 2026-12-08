"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./TrustedCompanies.module.css";

const companies = {
  mnc: [
    { name: "Amazon", logo: "/logos/amazon.jpg" },
    { name: "Apple", logo: "/logos/apple.png" },
    { name: "Meta", logo: "/logos/meta.svg" },
    { name: "Adobe", logo: "/logos/adobe.png" },
    { name: "YouTube / Google", logo: "/logos/youtube.png" },
    { name: "Deloitte", logo: "/logos/deloitte.png" },
    { name: "PwC", logo: "/logos/pwc.png" },
    { name: "KPMG", logo: "/logos/kpmg.png" },
    { name: "Cisco", logo: "/logos/cisco.svg" },
    { name: "Accenture", logo: "/logos/accenture.svg" },
    { name: "Microsoft", logo: "/logos/microsoft.png" },
    { name: "Capgemini", logo: "/logos/capgemini.png" },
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
    { name: "Tech Mahindra", logo: "/logos/tech-mahindra.png" },
    { name: "Swiggy", logo: "/logos/swiggy.svg" },
    { name: "Reliance Jio", logo: "/logos/reliance-jio.svg" },
    { name: "LTIMindtree", logo: null },
    { name: "Mphasis", logo: "/logos/mphasis.png" },
    { name: "Persistent Systems", logo: "/logos/persistent-systems.svg" },
    { name: "Coforge", logo: "/logos/coforge.png" },
    { name: "PhonePe", logo: "/logos/phonepe.svg" },
    { name: "Razorpay", logo: "/logos/razorpay.svg" },
    { name: "CRED", logo: "/logos/cred.png" },
    { name: "Meesho", logo: "/logos/meesho.png" },
    { name: "Nykaa", logo: "/logos/nykaa.png" },
    { name: "Myntra", logo: "/logos/myntra.jpg" },
    { name: "Zoho", logo: "/logos/zoho.svg" },
    { name: "Airtel", logo: "/logos/airtel.svg" },
  ],
  banking: [
    { name: "HDFC Bank", logo: "/logos/hdfc-bank.svg" },
    { name: "ICICI Bank", logo: "/logos/icici-bank.svg" },
    { name: "SBI", logo: "/logos/sbi.png" },
    { name: "Axis Bank", logo: "/logos/axis-bank.svg" },
    { name: "Kotak Mahindra Bank", logo: "/logos/kotak-mahindra-bank.png" },
    { name: "Bajaj Finserv", logo: "/logos/bajaj-finserv.png" },
  ],
  government: [
    { name: "National Informatics Centre (NIC)", logo: "/logos/national-informatics-centre.png" },
    { name: "ISRO", logo: "/logos/isro.svg" },
    { name: "DRDO", logo: "/logos/drdo.png" },
    { name: "C-DAC", logo: "/logos/c-dac.png" },
    { name: "NITI Aayog", logo: "/logos/niti-aayog.png" },
    { name: "Reserve Bank of India (RBI)", logo: "/logos/reserve-bank-of-india.png" },
    { name: "SEBI", logo: "/logos/sebi.png" },
    { name: "NPCI", logo: "/logos/npci.png" },
    { name: "UIDAI (Aadhaar)", logo: "/logos/uidai.png" },
    { name: "ONGC", logo: "/logos/ongc.png" },
    { name: "NTPC", logo: "/logos/ntpc.png" },
    { name: "BHEL", logo: "/logos/bhel.png" },
  ],
};

const categories = [
  { id: "mnc", label: "MNC Companies" },
  { id: "indian", label: "Indian Companies" },
  { id: "banking", label: "Banking Industries" },
  { id: "government", label: "Government Companies" },
];

function CompanyCard({ company, duplicate = false }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <article
      className={styles.card}
      title={company.name}
      aria-hidden={duplicate || undefined}
    >
      {!imageUnavailable && company.logo ? (
        <Image
          src={company.logo}
          alt={duplicate ? "" : `${company.name} logo`}
          className={styles.logo}
          width={185}
          height={64}
          loading="lazy"
          sizes="(max-width: 640px) 145px, 185px"
          style={company.imageFilter ? { filter: company.imageFilter } : undefined}
          onError={() => setImageUnavailable(true)}
        />
      ) : (
        <span className={styles.logoFallback}>{company.name}</span>
      )}
    </article>
  );
}

export default function TrustedCompanies() {
  const [activeTab, setActiveTab] = useState("mnc");

  const currentCompanies = companies[activeTab];
  const companyRows = [
    currentCompanies.filter((_, index) => index % 2 === 0),
    currentCompanies.filter((_, index) => index % 2 === 1),
  ];

  return (
    <section className={styles.section} data-no-scroll-animations>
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

        <div className={styles.logoGrid} key={activeTab} aria-label="Company logos">
          {companyRows.map((rowCompanies, rowIndex) => (
            <div className={styles.logoRow} key={rowIndex}>
              <div
                className={`${styles.logoTrack} ${
                  rowIndex === 0 ? styles.moveLeft : styles.moveRight
                }`}
                style={{ "--marquee-duration": `${Math.max(20, rowCompanies.length * 5)}s` }}
              >
                {Array.from({ length: 5 }, (_, copyIndex) => (
                  <div
                    className={styles.logoSet}
                    key={copyIndex}
                    aria-hidden={copyIndex > 0 || undefined}
                  >
                    {rowCompanies.map((company) => (
                      <CompanyCard
                        key={`${copyIndex}-${company.name}`}
                        company={company}
                        duplicate={copyIndex > 0}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
