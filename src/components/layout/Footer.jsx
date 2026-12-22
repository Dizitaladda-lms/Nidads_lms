"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/light-home") || pathname?.startsWith("/video-portal")) {
    return null;
  }
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* TOP */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <img
              src="/Nidads-2.webp"
              alt="NIDADS"
              width={120}
              height={40}
              className={styles.logo}
            />
            <p className={styles.tagline}>
              National Institute of Data Analytics & Data Science
            </p>
            <p className={styles.desc}>
              Career-focused education in Data Analytics, Data Science, and AI.
              Learn with real projects, real mentors, and real outcomes.
            </p>
          </div>

          <div className={styles.links}>
            <div>
              <h4>Programs</h4>
              <Link href="/course/diploma-in-data-science-and-ai">Diploma in Data Science & AI</Link>
              <Link href="/course/diploma-in-data-analytics-and-ai">Diploma in Data Analytics & AI</Link>
              <Link href="/course/advanced-certification-in-data-science-and-ai">Advanced Certification in Data Science & AI</Link>
              <Link href="/course/business-intelligence-with-power-bi">Business Intelligence with Power BI</Link>
            </div>

            <div>
              <h4>Institute</h4>
              <Link href="/about">About Us</Link>
              <Link href="/course">Courses</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact-us">Contact</Link>
            </div>

            <div>
              <h4>Support</h4>
              <Link href="/contact-us">Get Help</Link>
              <button 
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(new Event('openEnquiryPopup'));
                  }
                }}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'inherit', 
                  cursor: 'pointer', 
                  font: 'inherit', 
                  padding: 0,
                  textAlign: 'left',
                  display: 'block',
                  marginBottom: '12px'
                }}
              >
                Enquire Now
              </button>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/sitemap.xml">Sitemap XML</Link>
              <Link href="/sitemap-page">Sitemap</Link>
            </div>

            <div>
              <h4>Find Us</h4>
              <iframe
                src="https://www.google.com/maps?q=National+Institute+of+Data+Analytics+%26+Data+Science&output=embed"
                width="600"
                height="450"
                className={styles.map}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="National Institute of Data Analytics and Data Science location"
              />
              <p className={styles.address}>
                2nd Floor, Spacetime Management Pvt Ltd Design House, behind Savitri Cinema Complex, Greater Kailash II, Chittaranjan Park, New Delhi, Delhi 110048
              </p>
              <a href="mailto:info@nidads.com" style={{ display: "inline-block", marginTop: "8px", color: "#93c5fd", fontSize: "0.88rem", fontWeight: 600, textDecoration: "none" }}>
                info@nidads.com
              </a>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className={styles.divider} />

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} NIDADS. All rights reserved.</span>

          <div className={styles.socials}>
            <a
              href="https://youtube.com/@nidads_official?si=UtgeuIZol1iMp2g9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="NIDADS on YouTube"
              className={`${styles.socialIconBtn} ${styles.youtubeBtn}`}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/nidads_official?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="NIDADS on Instagram"
              className={`${styles.socialIconBtn} ${styles.instagramBtn}`}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/nidads/home/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="NIDADS on LinkedIn"
              className={`${styles.socialIconBtn} ${styles.linkedinBtn}`}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
