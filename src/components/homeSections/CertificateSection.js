"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./CertificateSection.module.css";

const certificates = [
  {
    id: 1,
    student: "Abhishek Rawat",
    program: "Advanced Data Science",
    image: encodeURI("/certificates/Abhishek Rawat - Advanced Data Science.webp"),
    alt: "Abhishek Rawat - Advanced Data Science Certificate",
  },
  {
    id: 2,
    student: "Mohit Kumar",
    program: "Data Science & AI",
    image: encodeURI("/certificates/Mohit Kumar - NIDADS New.webp"),
    alt: "Mohit Kumar - NIDADS Certificate",
  },
  {
    id: 3,
    student: "Pallavi Yadav",
    program: "Advanced Data Science",
    image: encodeURI("/certificates/Pallavi Yadav - Advanced Data Science.webp"),
    alt: "Pallavi Yadav - Advanced Data Science Certificate",
  },
  {
    id: 4,
    student: "Priya",
    program: "Advanced Data Science",
    image: encodeURI("/certificates/Priya - Advanced Data Science.webp"),
    alt: "Priya - Advanced Data Science Certificate",
  },
  {
    id: 5,
    student: "Shubham Negi",
    program: "Advanced Data Science",
    image: encodeURI("/certificates/Shubham Negi - Advanced Data Science.webp"),
    alt: "Shubham Negi - Advanced Data Science Certificate",
  },
  {
    id: 6,
    student: "Divyanshu Mishra",
    program: "Advanced Data Science",
    image: encodeURI("/certificates/_Divyanshu Mishra - Advanced Data Science.webp"),
    alt: "Divyanshu Mishra - Advanced Data Science Certificate",
  },
];

export default function CertificateSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [showGateModal, setShowGateModal] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadError, setLeadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [thankYouMsg, setThankYouMsg] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipDir, setFlipDir] = useState("next");

  // Preload all certificate images on mount for instant folder open & page flip
  useEffect(() => {
    certificates.forEach((cert) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = cert.image;
    });
  }, []);

  const handleFolderClick = () => {
    if (hasUnlocked) {
      setIsOpen(true);
    } else {
      setLeadError("");
      setShowGateModal(true);
    }
  };

  const handleLeadSubmit = async (event) => {
    event.preventDefault();
    const cleanName = leadName.trim();
    const digitsOnly = leadPhone.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setLeadError("Please enter your full name.");
      return;
    }
    if (digitsOnly.length < 10) {
      setLeadError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    setLeadError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          mobile: digitsOnly,
          phone: digitsOnly,
          course: "Certificate Folder Access",
          source: "Certificate Folder",
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success === false) {
        setLeadError(
          data?.error || "Unable to submit details. Please try again."
        );
        return;
      }

      setHasUnlocked(true);
      setThankYouMsg(
        `Thank you, ${cleanName}! Your details have been submitted — welcome to the NIDADS Certificate Folder.`
      );
      setShowGateModal(false);
      setIsOpen(true);
    } catch {
      setLeadError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!showGateModal) return;
    const onEsc = (event) => {
      if (event.key === "Escape") setShowGateModal(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [showGateModal]);

  const nextSlide = useCallback(() => {
    setFlipDir("next");
    setCurrentIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setFlipDir("prev");
    setCurrentIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  }, []);

  const goToSlide = (index) => {
    setFlipDir(index >= currentIndex ? "next" : "prev");
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") nextSlide();
      else if (event.key === "ArrowLeft") prevSlide();
      else if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, nextSlide, prevSlide]);

  const activeCert = certificates[currentIndex];

  return (
    <section
      className={styles.section}
      id="certificates-section"
      aria-labelledby="certificates-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.badge}>Certifications</span>
          <h2 id="certificates-heading">
            Certified Excellence,{" "}
            <span className={styles.titleAccent}>Verified Skills</span>
          </h2>
          <p className={styles.headerSub}>
            Open the NIDADS folder to explore our accredited certifications and credentials that validate our expertise.
          </p>
        </header>

        {!isOpen ? (
          /* CLOSED BLACK LEATHERETTE CERTIFICATE FOLDER */
          <div className={styles.folderStage}>
            <button
              type="button"
              className={styles.closedFolder}
              onClick={handleFolderClick}
              aria-label="Open NIDADS certificate folder to view certificates"
            >
              <span className={styles.cornerTopRight} aria-hidden="true" />
              <span className={styles.cornerBottomRight} aria-hidden="true" />
              <span className={styles.folderSpine} aria-hidden="true" />

              <div className={styles.stitchedInner}>
                {/* Curved arched title matching physical folder */}
                <div className={styles.folderTopBlock}>
                  <svg
                    className={styles.goldArchSvg}
                    viewBox="0 0 420 84"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="nidadsFolderArch"
                        d="M 28,74 A 190,130 0 0,1 392,74"
                      />
                    </defs>
                    <text className={styles.goldArchSvgText}>
                      <textPath
                        href="#nidadsFolderArch"
                        startOffset="50%"
                        textAnchor="middle"
                      >
                        Data Science &amp; Data Analytics Institute
                      </textPath>
                    </text>
                  </svg>

                  <span className={styles.goldItalicSub}>
                    India&apos;s only ecosystem provides
                  </span>
                  <span className={styles.goldProgramLine}>
                    Certification | Diploma | Degree - UG-PG Program
                  </span>
                </div>

                {/* Center NIDADS Gold Foil Logo */}
                <div className={styles.folderBrandBlock}>
                  <div className={styles.goldLogoMark}>
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 36 36"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="18" cy="7" r="2.8" fill="#dfb85b" />
                      <circle cx="10.5" cy="11.5" r="2.3" fill="#dfb85b" />
                      <circle cx="25.5" cy="11.5" r="2.3" fill="#dfb85b" />
                      <circle cx="7.5" cy="19.5" r="2" fill="#dfb85b" />
                      <circle cx="28.5" cy="19.5" r="2" fill="#dfb85b" />
                      <circle cx="13.5" cy="18.5" r="3" fill="#f3d98b" />
                      <circle cx="22.5" cy="18.5" r="3" fill="#f3d98b" />
                      <circle cx="18" cy="25.5" r="2.6" fill="#dfb85b" />
                    </svg>
                    <span className={styles.goldBrandWord}>nidads</span>
                  </div>
                  <span className={styles.goldBrandFull}>
                    NATIONAL INSTITUTE OF DATA ANALYTICS AND DATA SCIENCE
                  </span>
                </div>

                {/* Bottom Collaboration & Stats */}
                <div className={styles.folderBottomBlock}>
                  <span className={styles.goldCollab}>
                    In Collaboration With
                  </span>
                  <span className={styles.goldStatsLine}>
                    4000 Schools | 400 College | 80 Universities
                  </span>
                  <span className={styles.goldStatsLine}>
                    200+ Trainers | 600+ Placement Partners | 25000 Students
                  </span>
                  <span className={styles.goldContactLine}>
                    www.nidads.com &nbsp;|&nbsp; +91 9205436796 &nbsp;|&nbsp;
                    +91 8810606010
                  </span>
                </div>

                <span className={styles.openFolderCta}>
                  Click Folder to Open
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          </div>
        ) : (
          /* OPENED 2-PAGE LEATHER FOLDER WITH THIN PAGE FLIP */
          <div className={styles.openedFolderWrapper}>
            {thankYouMsg && (
              <div
                role="status"
                style={{
                  marginBottom: "12px",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  background: "#f0fdf4",
                  border: "1px solid #bbf7d0",
                  color: "#166534",
                  fontSize: "14px",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span>✓ {thankYouMsg}</span>
                <button
                  type="button"
                  onClick={() => setThankYouMsg("")}
                  aria-label="Dismiss message"
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#166534",
                    cursor: "pointer",
                    fontSize: "16px",
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </div>
            )}
            <div className={styles.openedTopBar}>
              <span className={styles.openedCounter}>
                Page {currentIndex + 1} of {certificates.length} &bull;{" "}
                {activeCert.student}
              </span>
              <button
                type="button"
                className={styles.closeFolderBtn}
                onClick={() => setIsOpen(false)}
              >
                Close Folder ✕
              </button>
            </div>

            <div className={styles.openBookRow}>
              <button
                type="button"
                className={styles.navButton}
                onClick={prevSlide}
                aria-label="Previous certificate page"
              >
                ‹
              </button>

              <div className={styles.openLeatherSpread}>
                {/* LEFT INNER POCKET FLAP */}
                <div className={styles.leftFlap} aria-hidden="true">
                  <div className={styles.leftFlapPocket}>
                    <span className={styles.pocketGoldTag}>
                      NIDADS PORTFOLIO
                    </span>
                    <div className={styles.pocketSeal}>
                      <span className={styles.pocketBrand}>nidads</span>
                      <span className={styles.pocketSub}>
                        Verified Student Credential
                      </span>
                    </div>
                    <div className={styles.pocketMeta}>
                      <span>Holder: {activeCert.student}</span>
                      <span>Program: {activeCert.program}</span>
                    </div>
                  </div>
                </div>

                {/* CENTER BOOK SPINE */}
                <div className={styles.centerBookSpine} aria-hidden="true" />

                {/* RIGHT CERTIFICATE PAGE WITH THIN PAPER FLIP */}
                <div className={styles.rightPageStage}>
                  <div className={styles.paperStackUnderlay} aria-hidden="true" />
                  <div
                    key={`${activeCert.id}-${flipDir}`}
                    className={`${styles.certificateSheet} ${
                      flipDir === "next"
                        ? styles.pageTurnNext
                        : styles.pageTurnPrev
                    }`}
                  >
                    <img
                      src={activeCert.image}
                      alt={activeCert.alt}
                      className={styles.certificateImg}
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg";
                      }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={styles.navButton}
                onClick={nextSlide}
                aria-label="Next certificate page"
              >
                ›
              </button>
            </div>

            <div className={styles.dots} role="tablist" aria-label="Certificates">
              {certificates.map((cert, index) => (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === index}
                  aria-label={`View certificate ${index + 1}`}
                  className={`${styles.dot} ${
                    currentIndex === index ? styles.dotActive : ""
                  }`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </div>
        )}

        {/* NAME & MOBILE NUMBER LEAD MODAL BEFORE OPENING FOLDER */}
        {showGateModal && (
          <div
            className={styles.gateBackdrop}
            role="presentation"
            onClick={() => setShowGateModal(false)}
          >
            <div
              className={styles.gateDialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-gate-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.gateClose}
                onClick={() => setShowGateModal(false)}
                aria-label="Close form"
              >
                ×
              </button>

              <span className={styles.gateEyebrow}>NIDADS Certificates</span>
              <h3 id="certificate-gate-title" className={styles.gateTitle}>
                Unlock Certificate Folder
              </h3>
              <p className={styles.gateDesc}>
                Enter your name and mobile number to open the folder and view
                real NIDADS student certificates.
              </p>

              <form className={styles.gateForm} onSubmit={handleLeadSubmit}>
                <label className={styles.gateLabel}>
                  <span>Full Name *</span>
                  <input
                    type="text"
                    className={styles.gateInput}
                    placeholder="Enter your full name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    required
                  />
                </label>

                <label className={styles.gateLabel}>
                  <span>Mobile Number *</span>
                  <input
                    type="tel"
                    className={styles.gateInput}
                    placeholder="Enter 10-digit mobile number"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    required
                  />
                </label>

                {leadError && (
                  <p className={styles.gateError} role="alert">
                    {leadError}
                  </p>
                )}

                <button
                  type="submit"
                  className={styles.gateSubmitBtn}
                  disabled={submitting}
                >
                  {submitting ? "Opening Folder..." : "Unlock & View Certificates"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
