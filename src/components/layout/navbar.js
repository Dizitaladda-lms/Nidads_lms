"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Style from "./navbar.module.css";
import { WHO_CAN_JOIN, UNIVERSITIES } from "@/data/universities";

const COURSE_GROUPS = [
  {
    category: "Data Science & AI",
    badge: "Most Popular",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
    ),
    items: [
      {
        title: "Diploma in Data Science & AI",
        slug: "diploma-in-data-science-and-ai",
        duration: "12 Months",
        tag: "Placement Support",
        popular: true,
      },
      {
        title: "Advanced Certification in Data Science & AI",
        slug: "advanced-certification-in-data-science-and-ai",
        duration: "6 Months",
        tag: "Industry Projects",
      },
      {
        title: "Data Science for Product Managers",
        slug: "data-science-for-product-managers",
        duration: "3 Months",
        tag: "Executive Track",
      },
    ],
  },
  {
    category: "Data Analytics & BI",
    badge: "High Demand",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
    items: [
      {
        title: "Diploma in Data Analytics & AI",
        slug: "diploma-in-data-analytics-and-ai",
        duration: "12 Months",
        tag: "Job-Ready Diploma",
        popular: true,
      },
      {
        title: "Advanced Certification in Data Analytics & AI",
        slug: "advanced-certification-in-data-analytics-and-ai",
        duration: "6 Months",
        tag: "BI & Advanced SQL",
      },
      {
        title: "Applied Data Analytics with Python & SQL",
        slug: "applied-data-analytics-with-python-and-sql",
        duration: "3 Months",
        tag: "Hands-on Practical",
      },
      {
        title: "Business Intelligence with Power BI",
        slug: "business-intelligence-with-power-bi",
        duration: "3 Months",
        tag: "Power BI & DAX",
      },
      {
        title: "Certification in Data Analytics & AI",
        slug: "certification-in-data-analytics-and-ai",
        duration: "3 Months",
        tag: "Fast Track",
      },
      {
        title: "Advanced Data Visualization",
        slug: "advanced-data-visualization",
        duration: "3 Months",
        tag: "Tableau & Storytelling",
      },
    ],
  },
  {
    category: "Degree & Masters",
    badge: "University Track",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
    items: [
      {
        title: "Degree Program in Artificial Intelligence",
        slug: "degree-program-in-ai",
        duration: "3 Years",
        tag: "Bachelors Degree",
        popular: true,
      },
      {
        title: "Post Graduation Program in AI",
        slug: "pg-program-in-ai",
        duration: "2 Years",
        tag: "Masters Degree",
      },
    ],
  },
];

const TOP_10_UNIVERSITIES = UNIVERSITIES.slice(0, 10);

function ChevronIcon({ rotated }) {
  return (
    <svg
      className={`${Style.chevronIcon} ${rotated ? Style.chevronIconRotate : ""}`}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null); // "courses" | "whoCanJoin" | "universities" | null
  const [selectedUniId, setSelectedUniId] = useState(TOP_10_UNIVERSITIES[0]?.id);
  const [mobileAccordion, setMobileAccordion] = useState(null); // "courses" | "whoCanJoin" | "universities" | null
  const menuTimeoutRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("site-theme-preference");
      } catch {
        /* ignore */
      }
      document.body.setAttribute("data-site-theme", "light");
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/light-home")) {
    return null;
  }

  const openMenu = (key) => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current);
    setActiveMenu(key);
  };

  const scheduleCloseMenu = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
    setActiveMenu(null);
    setMobileAccordion(null);
  };

  const handleOpenEnquiry = (e) => {
    e.preventDefault();
    handleNavClick();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("openEnquiryPopup"));
    }
  };

  const selectedUniversity =
    TOP_10_UNIVERSITIES.find((u) => u.id === selectedUniId) ||
    TOP_10_UNIVERSITIES[0];

  if (pathname?.startsWith("/video-portal")) return null;

  return (
    <nav className={Style.navbar} ref={navRef}>
      <Link href="/" className={Style.logo} onClick={handleNavClick}>
        <img
          src="/Nidads-2.webp"
          alt="Nidads Logo"
          style={{ height: "40px", width: "auto" }}
        />
      </Link>

      {/* Hamburger button (mobile only) */}
      <button
        className={Style.mobileToggle}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        aria-controls="navbar-menu"
        onClick={() => setMobileOpen((v) => !v)}
        style={{ display: mobileOpen ? "none" : undefined }}
      >
        <span>☰</span>
      </button>

      {/* Navigation Menu */}
      <div
        id="navbar-menu"
        className={Style.linksContainer + (mobileOpen ? " " + Style.open : "")}
      >
        <button
          className={Style.mobileClose}
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        >
          ✕
        </button>

        <ul>
          <li>
            <Link href="/" onClick={handleNavClick}>
              Home
            </Link>
          </li>

          {/* 1. COURSES DROPDOWN */}
          <li
            className={Style.coursesNavItem}
            onMouseEnter={() => openMenu("courses")}
            onMouseLeave={scheduleCloseMenu}
          >
            <div className={Style.desktopOnly}>
              <Link
                href="/course"
                className={`${Style.coursesLink} ${
                  activeMenu === "courses" ? Style.coursesLinkActive : ""
                }`}
                onClick={handleNavClick}
              >
                <span>Courses</span>
                <ChevronIcon rotated={activeMenu === "courses"} />
              </Link>
            </div>

            <div className={Style.mobileOnly}>
              <button
                type="button"
                className={Style.mobileCoursesToggle}
                onClick={() =>
                  setMobileAccordion((p) => (p === "courses" ? null : "courses"))
                }
              >
                <span>Courses</span>
                <ChevronIcon rotated={mobileAccordion === "courses"} />
              </button>
              {mobileAccordion === "courses" && (
                <div className={Style.mobileCoursesDrawer}>
                  <Link
                    href="/course"
                    className={Style.mobileAllCoursesBtn}
                    onClick={handleNavClick}
                  >
                    <span>⚡ View All 11+ Programs</span>
                    <span>→</span>
                  </Link>
                  {COURSE_GROUPS.map((group, gIdx) => (
                    <div key={gIdx} className={Style.mobileCategoryBlock}>
                      <div className={Style.mobileCategoryTitle}>
                        {group.category}
                      </div>
                      <div className={Style.mobileCourseList}>
                        {group.items.map((course, cIdx) => (
                          <Link
                            key={cIdx}
                            href={`/course/${course.slug}`}
                            className={Style.mobileCourseLink}
                            onClick={handleNavClick}
                          >
                            <span className={Style.mobileCourseText}>
                              {course.title}
                            </span>
                            <span className={Style.mobileCourseDuration}>
                              {course.duration}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {activeMenu === "courses" && (
              <div
                className={Style.megaMenu}
                onMouseEnter={() => openMenu("courses")}
                onMouseLeave={scheduleCloseMenu}
              >
                <div className={Style.megaMenuInner}>
                  <div className={Style.menuGrid}>
                    {COURSE_GROUPS.map((group, idx) => (
                      <div key={idx} className={Style.categoryColumn}>
                        <div className={Style.categoryHeader}>
                          <span className={Style.categoryIcon}>{group.icon}</span>
                          <span className={Style.categoryTitle}>{group.category}</span>
                          {group.badge && (
                            <span className={Style.categoryBadge}>{group.badge}</span>
                          )}
                        </div>
                        <div className={Style.courseList}>
                          {group.items.map((course, cIdx) => (
                            <Link
                              key={cIdx}
                              href={`/course/${course.slug}`}
                              className={Style.courseCard}
                              onClick={handleNavClick}
                            >
                              <div className={Style.courseHeaderRow}>
                                <span className={Style.courseTitle}>{course.title}</span>
                                {course.popular && (
                                  <span className={Style.badgePopular}>Popular</span>
                                )}
                              </div>
                              <div className={Style.courseMeta}>
                                <span className={Style.metaDuration}>⏱ {course.duration}</span>
                                <span className={Style.metaDot}>•</span>
                                <span className={Style.metaTag}>{course.tag}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                        {idx === 2 && (
                          <div className={Style.promoCard}>
                            <div className={Style.promoTitle}>Need Guidance?</div>
                            <p className={Style.promoText}>
                              Get personalized career guidance from our industry mentors.
                            </p>
                            <button
                              type="button"
                              onClick={handleOpenEnquiry}
                              className={Style.promoBtn}
                            >
                              Talk to Career Expert →
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className={Style.menuFooter}>
                    <div className={Style.footerInfo}>
                      <span className={Style.footerDot} />
                      <span>
                        All programs include live sessions, real-world portfolio projects &amp; certification.
                      </span>
                    </div>
                    <Link
                      href="/course"
                      className={Style.viewAllLink}
                      onClick={handleNavClick}
                    >
                      <span>Explore All 11+ Courses</span>
                      <span className={Style.viewAllArrow}>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </li>

          {/* 2. WHO CAN JOIN DROPDOWN */}
          <li
            className={Style.coursesNavItem}
            onMouseEnter={() => openMenu("whoCanJoin")}
            onMouseLeave={scheduleCloseMenu}
          >
            <div className={Style.desktopOnly}>
              <button
                type="button"
                className={`${Style.coursesLink} ${Style.navBtnTrigger} ${
                  activeMenu === "whoCanJoin" ? Style.coursesLinkActive : ""
                }`}
                onClick={() =>
                  setActiveMenu((p) => (p === "whoCanJoin" ? null : "whoCanJoin"))
                }
              >
                <span>Who Can Join</span>
                <ChevronIcon rotated={activeMenu === "whoCanJoin"} />
              </button>
            </div>

            <div className={Style.mobileOnly}>
              <button
                type="button"
                className={Style.mobileCoursesToggle}
                onClick={() =>
                  setMobileAccordion((p) => (p === "whoCanJoin" ? null : "whoCanJoin"))
                }
              >
                <span>Who Can Join</span>
                <ChevronIcon rotated={mobileAccordion === "whoCanJoin"} />
              </button>
              {mobileAccordion === "whoCanJoin" && (
                <div className={Style.mobileCoursesDrawer}>
                  {WHO_CAN_JOIN.map((item) => (
                    <div key={item.id} className={Style.mobileCategoryBlock}>
                      <div className={Style.mobileCategoryTitle}>{item.title}</div>
                      <div className={Style.mobileSubNote}>{item.subtitle}</div>
                      <div className={Style.mobileCourseList}>
                        {item.recommended.map((rec) => (
                          <Link
                            key={rec.slug}
                            href={`/course/${rec.slug}`}
                            className={Style.mobileCourseLink}
                            onClick={handleNavClick}
                          >
                            <span className={Style.mobileCourseText}>{rec.title}</span>
                            <span className={Style.mobileCourseDuration}>{rec.duration}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {activeMenu === "whoCanJoin" && (
              <div
                className={Style.megaMenu}
                onMouseEnter={() => openMenu("whoCanJoin")}
                onMouseLeave={scheduleCloseMenu}
              >
                <div className={Style.whoHeader}>
                  <div>
                    <h3 className={Style.whoTitle}>Who Can Do These Courses?</h3>
                    <p className={Style.whoSubtitle}>
                      No prior coding required — structured tracks for students, freshers, working professionals &amp; managers.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenEnquiry}
                    className={Style.whoCtaBtn}
                  >
                    Check Your Eligibility →
                  </button>
                </div>

                <div className={Style.whoGrid}>
                  {WHO_CAN_JOIN.map((profile) => (
                    <div key={profile.id} className={Style.whoCard}>
                      <div className={Style.whoCardTitle}>{profile.title}</div>
                      <div className={Style.whoCardBadge}>{profile.subtitle}</div>
                      <p className={Style.whoCardDesc}>{profile.description}</p>
                      <div className={Style.whoRecLabel}>Recommended Tracks:</div>
                      <div className={Style.whoRecList}>
                        {profile.recommended.map((rec) => (
                          <Link
                            key={rec.slug}
                            href={`/course/${rec.slug}`}
                            className={Style.whoRecLink}
                            onClick={handleNavClick}
                          >
                            <span>{rec.title}</span>
                            <span className={Style.whoRecDuration}>{rec.duration}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>

          {/* 3. UNIVERSITIES (100+ TIE-UP) DROPDOWN */}
          <li
            className={Style.coursesNavItem}
            onMouseEnter={() => openMenu("universities")}
            onMouseLeave={scheduleCloseMenu}
          >
            <div className={Style.desktopOnly}>
              <Link
                href="/universities"
                className={`${Style.coursesLink} ${
                  activeMenu === "universities" ? Style.coursesLinkActive : ""
                }`}
                onClick={handleNavClick}
              >
                <span>Universities</span>
                <ChevronIcon rotated={activeMenu === "universities"} />
              </Link>
            </div>

            <div className={Style.mobileOnly}>
              <button
                type="button"
                className={Style.mobileCoursesToggle}
                onClick={() =>
                  setMobileAccordion((p) =>
                    p === "universities" ? null : "universities"
                  )
                }
              >
                <span>Universities (100+)</span>
                <ChevronIcon rotated={mobileAccordion === "universities"} />
              </button>
              {mobileAccordion === "universities" && (
                <div className={Style.mobileCoursesDrawer}>
                  <Link
                    href="/universities"
                    className={Style.mobileAllCoursesBtn}
                    onClick={handleNavClick}
                  >
                    <span>🎓 View All 100+ Universities</span>
                    <span>→</span>
                  </Link>
                  <div className={Style.mobileCourseList}>
                    {TOP_10_UNIVERSITIES.map((uni) => (
                      <Link
                        key={uni.id}
                        href="/universities"
                        className={Style.mobileCourseLink}
                        onClick={handleNavClick}
                      >
                        <span className={Style.mobileCourseText}>{uni.shortName}</span>
                        <span className={Style.mobileCourseDuration}>{uni.location}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {activeMenu === "universities" && (
              <div
                className={Style.megaMenu}
                onMouseEnter={() => openMenu("universities")}
                onMouseLeave={scheduleCloseMenu}
              >
                <div className={Style.uniSplitLayout}>
                  {/* LEFT SIDE: TOP 10 COLLEGES / UNIVERSITIES */}
                  <div className={Style.uniListCol}>
                    <div className={Style.uniPanelHeader}>
                      <span className={Style.categoryTitle}>
                        100+ Indian University Tie-Ups
                      </span>
                      <span className={Style.categoryBadge}>Top 10</span>
                    </div>
                    <div className={Style.uniItemsGrid}>
                      {TOP_10_UNIVERSITIES.map((uni) => {
                        const isSelected = uni.id === selectedUniversity?.id;
                        return (
                          <button
                            key={uni.id}
                            type="button"
                            onMouseEnter={() => setSelectedUniId(uni.id)}
                            onClick={() => setSelectedUniId(uni.id)}
                            className={`${Style.uniItemBtn} ${
                              isSelected ? Style.uniItemBtnActive : ""
                            }`}
                          >
                            <span className={Style.uniItemName}>{uni.shortName}</span>
                            <span className={Style.uniItemLoc}>{uni.location}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* RIGHT SIDE: COURSES CONDUCTED AT SELECTED UNIVERSITY */}
                  <div className={Style.uniCoursesCol}>
                    {selectedUniversity && (
                      <>
                        <div className={Style.uniDetailHead}>
                          <span className={Style.uniTypeTag}>
                            {selectedUniversity.type} • {selectedUniversity.location}
                          </span>
                          <h4 className={Style.uniDetailTitle}>
                            {selectedUniversity.name}
                          </h4>
                          <p className={Style.uniDetailSub}>
                            Courses offered with NIDADS industry mentorship &amp; placement track:
                          </p>
                        </div>

                        <div className={Style.uniCourseCards}>
                          {selectedUniversity.coursesOffered.map((course) => (
                            <Link
                              key={course.slug}
                              href={`/course/${course.slug}`}
                              className={Style.uniCourseCard}
                              onClick={handleNavClick}
                            >
                              <div>
                                <div className={Style.uniCourseTitle}>
                                  {course.title}
                                </div>
                                <div className={Style.uniCourseMode}>
                                  {course.mode}
                                </div>
                              </div>
                              <span className={Style.uniCourseArrow}>→</span>
                            </Link>
                          ))}
                        </div>
                      </>
                    )}

                    <div className={Style.uniFooterCta}>
                      <Link
                        href="/universities"
                        className={Style.viewAllUnisBtn}
                        onClick={handleNavClick}
                      >
                        <span>View All 100+ Partner Universities &amp; Colleges</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </li>

          <li>
            <Link href="/about" onClick={handleNavClick}>
              About
            </Link>
          </li>
          <li>
            <Link href="/contact-us" onClick={handleNavClick}>
              Contact
            </Link>
          </li>
          <li>
            <Link href="/blog" onClick={handleNavClick}>
              Blog
            </Link>
          </li>
          <li className={Style.mobileOnly}>
            <button
              onClick={handleOpenEnquiry}
              style={{
                background: "none",
                border: "none",
                color: "inherit",
                cursor: "pointer",
                font: "inherit",
                padding: 0,
              }}
            >
              Counselling
            </button>
          </li>
        </ul>
      </div>

      {/* Right side CTA button */}
      <button
        onClick={handleOpenEnquiry}
        className={Style.desktopOnly}
        style={{
          backgroundColor: "#2563EB",
          padding: "9px 18px",
          borderRadius: "10px",
          fontWeight: "600",
          color: "#ffffff",
          marginLeft: "1rem",
          border: "none",
          cursor: "pointer",
          font: "inherit",
          fontSize: "0.92rem",
          boxShadow: "0 6px 18px rgba(37, 99, 235, 0.25)",
          transition: "transform 0.15s ease, background 0.15s ease",
        }}
      >
        Join Free Demo
      </button>
    </nav>
  );
}
