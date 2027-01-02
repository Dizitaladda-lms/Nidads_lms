"use client";

import { useEffect, useRef, useState } from "react";
import studentReviews from "@/data/studentReviews";
import styles from "./StudentReviews.module.css";

function isAllowedUrl(rawUrl, allowedHost) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host === allowedHost || host === `www.${allowedHost}`;
  } catch {
    return false;
  }
}

export default function StudentReviews() {
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [pendingLink, setPendingLink] = useState(null);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadError, setLeadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [thankYouMsg, setThankYouMsg] = useState("");

  const viewportRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  // Gentle auto-scroll that pauses on hover, drag, or open modal
  useEffect(() => {
    if (isPaused || isDragging || pendingLink) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const el = viewportRef.current;
      if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const cardWidth = el.firstElementChild?.firstElementChild?.clientWidth || 360;
        el.scrollBy({ left: cardWidth + 16, behavior: "smooth" });
      }
    }, 4200);

    return () => clearInterval(timer);
  }, [isPaused, isDragging, pendingLink]);

  // Escape closes lead gate modal
  useEffect(() => {
    if (!pendingLink) return;
    const onEsc = (event) => {
      if (event.key === "Escape") setPendingLink(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [pendingLink]);

  // Desktop cursor drag-to-scroll
  const handleMouseDown = (event) => {
    if (event.button !== 0) return;
    const el = viewportRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: event.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (event) => {
    if (!dragState.current.active) return;
    const el = viewportRef.current;
    if (!el) return;
    const x = event.pageX - el.offsetLeft;
    const delta = x - dragState.current.startX;
    if (Math.abs(delta) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - delta;
  };

  const stopDragging = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const handleKeyDown = (event) => {
    const el = viewportRef.current;
    if (!el) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      el.scrollBy({ left: -380, behavior: "smooth" });
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      el.scrollBy({ left: 380, behavior: "smooth" });
    }
  };

  const handleProfileClick = (event, url, studentName, platform) => {
    if (dragState.current.moved) {
      event.preventDefault();
      return;
    }
    if (hasUnlocked) return;
    event.preventDefault();
    setLeadError("");
    setPendingLink({ url, studentName, platform });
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
          course: `Student ${pendingLink?.platform || "Profile"} Verification (${pendingLink?.studentName || "NIDADS"})`,
          source: "Student Reviews Profile Gate",
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success === false) {
        setLeadError(
          data?.error || "Unable to submit details. Please try again."
        );
        return;
      }

      const targetUrl = pendingLink?.url;
      setHasUnlocked(true);
      setThankYouMsg(
        `Thank you, ${cleanName}! Verification complete — opening ${pendingLink?.studentName ? `${pendingLink.studentName}'s ` : ""}${pendingLink?.platform || "profile"}.`
      );
      setPendingLink(null);
      if (targetUrl) {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setLeadError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className={styles.section}
      id="student-reviews"
      aria-labelledby="student-reviews-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Student Reviews</span>
          <h2 id="student-reviews-heading" className={styles.title}>
            What Our <span className={styles.highlight}>Students Say</span>
          </h2>
          <p className={styles.subtitle}>
            Read verified learning experiences from NIDADS graduates across our
            Data Science, AI, and Data Analytics programs.
          </p>
        </header>

        {thankYouMsg && (
          <div
            role="status"
            style={{
              maxWidth: "680px",
              margin: "0 auto 20px",
              padding: "12px 16px",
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

        <div
          ref={viewportRef}
          className={`${styles.viewport} ${isDragging ? styles.grabbing : ""}`}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Student reviews carousel — drag or swipe to scroll"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            stopDragging();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className={styles.track}>
            {studentReviews.map((item) => {
              const hasLinkedIn = isAllowedUrl(
                item.linkedinUrl,
                "linkedin.com"
              );
              const hasGitHub = isAllowedUrl(item.githubUrl, "github.com");

              return (
                <article key={item.id} className={styles.card}>
                  <div className={styles.cardTopBar}>
                    <div className={styles.studentIdentity}>
                      <span className={styles.avatarBox} aria-hidden="true">
                        {item.initials ||
                          item.name
                            .split(" ")
                            .map((p) => p[0])
                            .join("")
                            .slice(0, 2)}
                      </span>
                      <div className={styles.identityText}>
                        <h3 className={styles.studentName}>{item.name}</h3>
                        <span className={styles.outcomeLabel}>
                          {item.outcome || "Verified Graduate"}
                        </span>
                      </div>
                    </div>
                    <span className={styles.verifiedTag}>Verified</span>
                  </div>

                  <div className={styles.cardBody}>
                    <span className={styles.courseTag}>{item.course}</span>
                    <p className={styles.reviewText}>
                      <span className={styles.quoteMark} aria-hidden="true">
                        &ldquo;
                      </span>
                      {item.review}&rdquo;
                    </p>
                  </div>

                  {(hasLinkedIn || hasGitHub) && (
                    <div className={styles.cardFooter}>
                      {hasLinkedIn && (
                        <a
                          href={item.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.socialBtn}
                          aria-label={`${item.name} on LinkedIn`}
                          onClick={(e) =>
                            handleProfileClick(
                              e,
                              item.linkedinUrl,
                              item.name,
                              "LinkedIn"
                            )
                          }
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                          LinkedIn
                        </a>
                      )}
                      {hasGitHub && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.socialBtn}
                          aria-label={`${item.name} on GitHub`}
                          onClick={(e) =>
                            handleProfileClick(
                              e,
                              item.githubUrl,
                              item.name,
                              "GitHub"
                            )
                          }
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* LEAD GATE MODAL BEFORE OPENING STUDENT LINKEDIN / GITHUB */}
        {pendingLink && (
          <div
            className={styles.gateBackdrop}
            role="presentation"
            onClick={() => setPendingLink(null)}
          >
            <div
              className={styles.gateDialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-gate-title"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.gateClose}
                onClick={() => setPendingLink(null)}
                aria-label="Close form"
              >
                ×
              </button>

              <span className={styles.gateEyebrow}>Verified Student Profile</span>
              <h3 id="review-gate-title" className={styles.gateTitle}>
                View {pendingLink.studentName}&apos;s {pendingLink.platform}
              </h3>
              <p className={styles.gateDesc}>
                Enter your name and mobile number to verify and open this
                student&apos;s {pendingLink.platform} profile.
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
                  {submitting
                    ? "Verifying..."
                    : `Continue to ${pendingLink.platform}`}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
