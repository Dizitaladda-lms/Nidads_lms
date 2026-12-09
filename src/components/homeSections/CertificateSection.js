"use client";

import { useEffect, useState } from "react";
import styles from "./CertificateSection.module.css";

const certificates = [
  {
    id: 1,
    image: encodeURI("/certificates/Abhishek Rawat - Advanced Data Science.webp"),
    alt: "Abhishek Rawat - Advanced Data Science Certificate",
  },
  {
    id: 2,
    image: encodeURI("/certificates/Mohit Kumar - NIDADS New.webp"),
    alt: "Mohit Kumar - NIDADS Certificate",
  },
  {
    id: 3,
    image: encodeURI("/certificates/Pallavi Yadav - Advanced Data Science.webp"),
    alt: "Pallavi Yadav - Advanced Data Science Certificate",
  },
  {
    id: 4,
    image: encodeURI("/certificates/Priya - Advanced Data Science.webp"),
    alt: "Priya - Advanced Data Science Certificate",
  },
  {
    id: 5,
    image: encodeURI("/certificates/Shubham Negi - Advanced Data Science.webp"),
    alt: "Shubham Negi - Advanced Data Science Certificate",
  },
  {
    id: 6,
    image: encodeURI("/certificates/_Divyanshu Mishra - Advanced Data Science.webp"),
    alt: "Divyanshu Mishra - Advanced Data Science Certificate",
  },
];

export default function CertificateSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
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
  }, [isOpen]);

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
            <span className={styles.titleAccent}>Industry-Recognized</span>{" "}
            Certificates
          </h2>
          <p>
            {isOpen
              ? "Use the arrows to browse real NIDADS student certificates inside the portfolio folder."
              : "Click the NIDADS certificate folder below to open and view real industry-recognized certificates."}
          </p>
        </header>

        {!isOpen ? (
          /* CLOSED BLACK LEATHERETTE CERTIFICATE FOLDER */
          <div className={styles.folderStage}>
            <button
              type="button"
              className={styles.closedFolder}
              onClick={() => setIsOpen(true)}
              aria-label="Open NIDADS certificate folder to view certificates"
            >
              {/* Gold corner brackets */}
              <span className={styles.cornerTopRight} aria-hidden="true" />
              <span className={styles.cornerBottomRight} aria-hidden="true" />
              {/* Left spine crease */}
              <span className={styles.folderSpine} aria-hidden="true" />

              <div className={styles.stitchedInner}>
                <div className={styles.folderTopBlock}>
                  <p className={styles.goldArcTitle}>
                    Data Science &amp; Data Analytics Institute
                  </p>
                  <p className={styles.goldItalicSub}>
                    India&apos;s only ecosystem provides
                  </p>
                  <p className={styles.goldProgramLine}>
                    Certification | Diploma | Degree - UG-PG Program
                  </p>
                </div>

                <div className={styles.folderBrandBlock}>
                  <div className={styles.goldLogoMark}>
                    <svg
                      width="32"
                      height="32"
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

                <div className={styles.folderBottomBlock}>
                  <p className={styles.goldCollab}>In Collaboration With</p>
                  <p className={styles.goldStatsLine}>
                    4000 Schools | 400 College | 80 Universities
                  </p>
                  <p className={styles.goldStatsLine}>
                    200+ Trainers | 600+ Placement Partners | 25000 Students
                  </p>
                  <p className={styles.goldContactLine}>
                    www.nigape.com &nbsp;|&nbsp; +91 9205436796 &nbsp;|&nbsp;
                    +91 8810606010
                  </p>
                </div>

                <span className={styles.openFolderCta}>
                  Click Folder to Open Certificates
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          </div>
        ) : (
          /* OPENED CERTIFICATE FOLDER VIEWER */
          <div className={styles.openedFolderWrapper}>
            <div className={styles.openedTopBar}>
              <span className={styles.openedCounter}>
                Certificate {currentIndex + 1} of {certificates.length}
              </span>
              <button
                type="button"
                className={styles.closeFolderBtn}
                onClick={() => setIsOpen(false)}
              >
                Close Folder ✕
              </button>
            </div>

            <div className={styles.carousel}>
              <button
                type="button"
                className={`${styles.navButton} ${styles.prevButton}`}
                onClick={prevSlide}
                aria-label="Previous certificate"
              >
                ‹
              </button>

              <div className={styles.openedFolderFrame}>
                <div className={styles.carouselContainer}>
                  <div
                    className={styles.carouselTrack}
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                  >
                    {certificates.map((cert) => (
                      <div key={cert.id} className={styles.certificateCard}>
                        <div className={styles.certificateImage}>
                          <img
                            src={cert.image}
                            alt={cert.alt}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = "/placeholder.svg";
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={`${styles.navButton} ${styles.nextButton}`}
                onClick={nextSlide}
                aria-label="Next certificate"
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
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
