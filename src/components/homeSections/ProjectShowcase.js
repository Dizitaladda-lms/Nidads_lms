"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Github } from "lucide-react";
import styles from "./ProjectShowcase.module.css";

// Paste public student repository URLs here. Profile-only URLs are not accepted.
const GITHUB_LINKS = [
  "https://github.com/Jai3502/Medical-Insurance-Cost-Prediction-using-Machine-Learning",
  "https://github.com/clusterZX98/AI-PDF-Chatbot",
  "https://github.com/rajputdisha62-gif/datacom-kudos-system",
  "https://github.com/Tusharkumar202/Expense-tracker-",
  "https://github.com/Pranjal-withcodes/expense_tracker",
  "https://github.com/Niralishingadiya/TO_DO_LIST",
];

// Optional manual student-name override, keyed by GitHub username.
const STUDENT_NAME_OVERRIDES = {
  // "github-owner": "Student Real Name",
};

// Optional manual hero-image override, keyed by "owner/repository".
const PROJECT_IMAGE_OVERRIDES = {
  // "github-owner/repository": "https://example.com/project-image.jpg",
};

const SESSION_CACHE_KEY = "nidads:student-projects:v1";
let memoryCache = null;

function getCircularOffset(index, activeIndex, length) {
  return ((index - activeIndex + length + Math.floor(length / 2)) % length) - Math.floor(length / 2);
}

function getProjectImageList(project) {
  const override = PROJECT_IMAGE_OVERRIDES[project.fullName];
  return [...new Set([override, ...(project.imageCandidates || [])].filter(Boolean))];
}

function CoverflowCard({ project, offset, onSelect }) {
  const imageCandidates = getProjectImageList(project);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const distance = Math.abs(offset);
  const active = offset === 0;
  const positionClass = active
    ? styles.center
    : distance === 1
      ? offset < 0 ? styles.nearLeft : styles.nearRight
      : distance === 2
        ? offset < 0 ? styles.farLeft : styles.farRight
        : offset < 0 ? styles.hiddenLeft : styles.hiddenRight;

  const handleKeyDown = (event) => {
    if (!active && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <article
      className={`${styles.projectCard} ${positionClass} ${active ? styles.activeCard : ""}`}
      onClick={!active ? onSelect : undefined}
      onKeyDown={handleKeyDown}
      role={!active ? "button" : undefined}
      tabIndex={!active && distance <= 2 ? 0 : active ? undefined : -1}
      aria-label={`${project.title}, by ${project.studentName}`}
      aria-current={active ? "true" : undefined}
    >
      {imageCandidates.length > 0 && !imageFailed ? (
        <img
          className={styles.projectImage}
          src={imageCandidates[candidateIndex]}
          alt={`${project.title} project preview`}
          loading={distance > 1 ? "lazy" : "eager"}
          draggable="false"
          onError={() => {
            if (candidateIndex + 1 < imageCandidates.length) setCandidateIndex((index) => index + 1);
            else setImageFailed(true);
          }}
        />
      ) : (
        <div className={styles.imageFallback} aria-label={`${project.title} image placeholder`}>
          <span className={styles.fallbackOrb} aria-hidden="true" />
          <span className={styles.fallbackTitle}>{project.title}</span>
        </div>
      )}

      {active && (
        <div className={styles.overlay}>
          <span className={styles.category}>{project.category}</span>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.studentByline}>by {project.studentName}</p>
          {project.description && <p className={styles.projectDescription}>{project.description}</p>}
          {project.techTags.length > 0 && (
            <div className={styles.techTags} aria-label="Technologies">
              {project.techTags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          )}
          <a
            className={styles.githubLink}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            <Github size={17} aria-hidden="true" />
            View on GitHub
          </a>
        </div>
      )}
    </article>
  );
}

function SkeletonCard({ className }) {
  return <div className={`${styles.skeletonCard} ${className}`} aria-hidden="true" />;
}

export default function ProjectShowcase() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const cacheKey = `${SESSION_CACHE_KEY}:${GITHUB_LINKS.join("|")}`;

    async function loadProjects() {
      if (memoryCache) {
        setProjects(memoryCache);
        setLoading(false);
        return;
      }

      try {
        const saved = window.sessionStorage.getItem(cacheKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length) {
            memoryCache = parsed;
            if (!cancelled) {
              setProjects(parsed);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // Storage may be disabled; continue with the server request.
      }

      try {
        const query = new URLSearchParams();
        GITHUB_LINKS.forEach((link) => query.append("repo", link));
        const response = await fetch(`/api/student-projects?${query.toString()}`);
        if (!response.ok) throw new Error("Could not load GitHub projects");

        const data = await response.json();
        const hydrated = (data.projects || []).map((project) => ({
          ...project,
          studentName: STUDENT_NAME_OVERRIDES[project.owner] || project.studentName || project.owner,
          techTags: Array.isArray(project.techTags) ? project.techTags.slice(0, 4) : [],
          imageCandidates: getProjectImageList(project),
        }));
        memoryCache = hydrated;
        try {
          window.sessionStorage.setItem(cacheKey, JSON.stringify(hydrated));
        } catch {
          // Keep the in-memory copy when sessionStorage is full or blocked.
        }
        if (!cancelled) setProjects(hydrated);
      } catch {
        const fallback = GITHUB_LINKS.map((link) => {
          const parts = link.replace(/\/$/, "").split("/");
          const owner = parts[parts.length - 2] || "student";
          const repo = parts[parts.length - 1] || "project";
          const title = repo.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
          return {
            owner,
            fullName: `${owner}/${repo}`,
            title,
            description: "",
            studentName: STUDENT_NAME_OVERRIDES[owner] || owner,
            category: "Project",
            techTags: [],
            imageCandidates: [PROJECT_IMAGE_OVERRIDES[`${owner}/${repo}`], `https://opengraph.githubassets.com/1/${owner}/${repo}`].filter(Boolean),
            githubUrl: `https://github.com/${owner}/${repo}`,
          };
        });
        memoryCache = fallback;
        if (!cancelled) setProjects(fallback);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProjects();
    return () => { cancelled = true; };
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % Math.max(projects.length, 1));
  }, [projects.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + Math.max(projects.length, 1)) % Math.max(projects.length, 1));
  }, [projects.length]);

  useEffect(() => {
    if (isPaused || loading || projects.length < 2) return undefined;
    const timer = window.setInterval(showNext, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused, loading, projects.length, showNext]);

  const handleTouchStart = (event) => { touchStartX.current = event.touches[0]?.clientX ?? null; };
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      event.preventDefault();
      (delta < 0 ? showNext : showPrevious)();
    }
    touchStartX.current = null;
  };

  return (
    <section className={styles.section} aria-labelledby="student-projects-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.sectionTag}>STUDENT PROJECTS</span>
          <h2 className={styles.heading} id="student-projects-title">
            Projects Built by Our <span>Students</span>
          </h2>
          <p className={styles.subtext}>
            Explore practical work our learners have built across data science, analytics, and AI.
          </p>
        </header>

        <div
          className={styles.carousel}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label="Student project carousel"
        >
          <div className={styles.stage} aria-live="off">
            {loading ? (
              <>
                <SkeletonCard className={styles.nearLeft} />
                <SkeletonCard className={styles.center} />
                <SkeletonCard className={styles.nearRight} />
              </>
            ) : projects.map((project, index) => (
              <CoverflowCard
                key={project.fullName}
                project={project}
                offset={getCircularOffset(index, activeIndex, projects.length)}
                onSelect={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <div className={styles.controls}>
            <button type="button" className={styles.arrow} onClick={showPrevious} aria-label="Previous project"><ChevronLeft size={20} aria-hidden="true" /></button>
            <div className={styles.dots} role="group" aria-label="Choose a project">
              {(loading ? GITHUB_LINKS : projects).map((project, index) => (
                <button
                  key={loading ? project : project.fullName}
                  type="button"
                  className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ""}`}
                  onClick={() => !loading && setActiveIndex(index)}
                  aria-label={`Show project ${index + 1}${loading ? "" : `: ${project.title}`}`}
                  aria-pressed={!loading && index === activeIndex}
                  disabled={loading}
                />
              ))}
            </div>
            <button type="button" className={styles.arrow} onClick={showNext} aria-label="Next project"><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
