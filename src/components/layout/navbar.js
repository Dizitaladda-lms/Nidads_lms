"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Style from "./navbar.module.css";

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

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [mobileCoursesExpanded, setMobileCoursesExpanded] = useState(false);
  const dropdownTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  // Always enforce dark site theme and clear legacy theme preference
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("site-theme-preference");
      } catch (e) {
        /* ignore */
      }
      document.body.setAttribute("data-site-theme", "dark");
    }
  }, []);

  // Close menus on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCoursesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setCoursesDropdownOpen(false);
    setMobileOpen(false);
    setMobileCoursesExpanded(false);
  }

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setCoursesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setCoursesDropdownOpen(false);
    }, 180);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
    setCoursesDropdownOpen(false);
  };

  const handleOpenEnquiry = (e) => {
    e.preventDefault();
    handleNavClick();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("openEnquiryPopup"));
    }
  };

  return (
    <nav className={Style.navbar}>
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
        className={
          Style.linksContainer + (mobileOpen ? " " + Style.open : "")
        }
      >
        {/* Close button inside mobile menu */}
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

          {/* Desktop Courses Dropdown Container */}
          <li
            ref={dropdownRef}
            className={Style.coursesNavItem}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Desktop link/button */}
            <div className={Style.desktopOnly}>
              <Link
                href="/course"
                className={`${Style.coursesLink} ${
                  coursesDropdownOpen ? Style.coursesLinkActive : ""
                }`}
                onClick={handleNavClick}
              >
                <span>Courses</span>
                <svg
                  className={`${Style.chevronIcon} ${
                    coursesDropdownOpen ? Style.chevronIconRotate : ""
                  }`}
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
              </Link>
            </div>

            {/* Mobile Courses Accordion Item */}
            <div className={Style.mobileOnly}>
              <button
                type="button"
                className={Style.mobileCoursesToggle}
                onClick={() => setMobileCoursesExpanded((prev) => !prev)}
                aria-expanded={mobileCoursesExpanded}
              >
                <span>Courses</span>
                <svg
                  className={`${Style.mobileChevron} ${
                    mobileCoursesExpanded ? Style.chevronIconRotate : ""
                  }`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Mobile Submenu Accordion */}
              {mobileCoursesExpanded && (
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

            {/* Desktop Mega Dropdown Menu */}
            {coursesDropdownOpen && (
              <div
                className={Style.megaMenu}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className={Style.megaMenuInner}>
                  <div className={Style.menuGrid}>
                    {COURSE_GROUPS.map((group, idx) => (
                      <div key={idx} className={Style.categoryColumn}>
                        {/* Category Heading */}
                        <div className={Style.categoryHeader}>
                          <span className={Style.categoryIcon}>
                            {group.icon}
                          </span>
                          <span className={Style.categoryTitle}>
                            {group.category}
                          </span>
                          {group.badge && (
                            <span className={Style.categoryBadge}>
                              {group.badge}
                            </span>
                          )}
                        </div>

                        {/* List of Courses */}
                        <div className={Style.courseList}>
                          {group.items.map((course, cIdx) => (
                            <Link
                              key={cIdx}
                              href={`/course/${course.slug}`}
                              className={Style.courseCard}
                              onClick={handleNavClick}
                            >
                              <div className={Style.courseHeaderRow}>
                                <span className={Style.courseTitle}>
                                  {course.title}
                                </span>
                                {course.popular && (
                                  <span className={Style.badgePopular}>
                                    Popular
                                  </span>
                                )}
                              </div>
                              <div className={Style.courseMeta}>
                                <span className={Style.metaDuration}>
                                  ⏱ {course.duration}
                                </span>
                                <span className={Style.metaDot}>•</span>
                                <span className={Style.metaTag}>
                                  {course.tag}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>

                        {/* Special Promo Card in the last column */}
                        {idx === 2 && (
                          <div className={Style.promoCard}>
                            <div className={Style.promoTitle}>
                              Need Guidance?
                            </div>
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

                  {/* Mega Menu Bottom Bar */}
                  <div className={Style.menuFooter}>
                    <div className={Style.footerInfo}>
                      <span className={Style.footerDot} />
                      <span>
                        All programs include live sessions, real-world portfolio projects & certification.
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

      {/* Right side CTA button (Light/Dark toggle removed as requested) */}
      <button
        onClick={handleOpenEnquiry}
        className={Style.desktopOnly}
        style={{
          backgroundColor: "#fff",
          padding: "8px 18px",
          borderRadius: "6px",
          fontWeight: "700",
          color: "#000",
          marginLeft: "1rem",
          border: "none",
          cursor: "pointer",
          font: "inherit",
          fontSize: "0.95rem",
          transition: "transform 0.15s ease, background 0.15s ease",
        }}
      >
        Join Free Demo
      </button>
    </nav>
  );
}
