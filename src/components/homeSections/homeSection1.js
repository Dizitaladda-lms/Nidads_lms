'use client';
import Style from "./homeSection.module.css";
import Link from 'next/link';
import Image from 'next/image';
import PopupButton from "@/components/PopupButton";
import HeroEnquiryForm from "./HeroEnquiryForm";

export default function Banner() {
  return (
    <section className={Style.BannerContainer}>
      {/* 2-COLUMN CONTENT WRAPPER */}
      <div className={Style.contentWrapper}>
        {/* LEFT COLUMN: EXISTING HERO CONTENT */}
        <div className={Style.leftContent}>
          <div className={Style.spanButton}>
            <span className={Style.mode}>Online</span>
            <span className={Style.mode}>Offline</span>
          </div>

          <h1 className={Style.heading}>
            Master <span style={{ color: "#2563EB" }}>Data Science</span>{" "}
            <span>&amp;</span>{" "}
            <span style={{ color: "#2563EB" }}>Data Analytics</span>{" "}
            <span>with</span>{" "}
            <span style={{ color: "#2563EB" }}>AI</span>
          </h1>

          <p className={Style.description}>
            Delhi&apos;s best <strong>Data Science and Data Analytics course with 100% placement assistance</strong> — covering Python for Data Science, Business Analytics, Big Data, SQL, Power BI, and AI through live industry projects. Online &amp; offline batches available for beginners and working professionals.
          </p>

          <div className={Style.courseActions}>
            <Link href="/course#course-programs" className={Style.exploreBtn}>
              Explore Our Courses
            </Link>
            <PopupButton className={Style.careerBtn}>
              Talk to a Career Expert
            </PopupButton>
          </div>

          <div className={Style.authorizations} aria-label="Authorisations and partnerships">
            <span className={Style.authorizationsHeading}>Authorised by</span>
            <div className={Style.authorizationsList}>
              <div className={Style.authorizationItem}>
                <Image
                  src="/authorizations/skill-india.png"
                  alt=""
                  aria-hidden="true"
                  className={Style.skillIndiaLogo}
                  width={638}
                  height={466}
                  priority
                />
                <span>Skill India</span>
              </div>
              <div className={Style.authorizationItem}>
                <Image
                  src="/authorizations/digital-india.svg"
                  alt=""
                  aria-hidden="true"
                  className={Style.digitalIndiaLogo}
                  width={320}
                  height={123}
                />
                <span>Digital India</span>
              </div>
              <div className={Style.authorizationItem}>
                <Image
                  src="/authorizations/google-partner.png"
                  alt=""
                  aria-hidden="true"
                  className={Style.googlePartnerLogo}
                  width={600}
                  height={600}
                />
                <span>Google Partners</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: COUNSELLOR ENQUIRY FORM */}
        <div className={Style.rightFormWrapper}>
          <HeroEnquiryForm />
        </div>
      </div>
    </section>
  );
}
