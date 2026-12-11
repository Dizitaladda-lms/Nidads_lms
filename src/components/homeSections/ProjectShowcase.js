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

function imageListFor(project) {
  const override = PROJECT_IMAGE_OVERRIDES[project.fullName];
  return [...new Set([override, ...(project.imageCandidates || [])].filter(Boolean))];
}

function getLoopWidth(track, itemCount) {
  if (!track || !itemCount || !track.children[itemCount]) return track?.scrollWidth / 2 || 0;
  return track.children[itemCount].offsetLeft - track.children[0].offsetLeft;
}

function ProjectCard({ project, duplicate = false }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const imageCandidates = imageListFor(project);

  return (
    <article className={styles.projectCard} aria-label={`${project.title} by ${project.studentName}`}>
      <div className={styles.imageFrame}>
        {imageCandidates.length > 0 && !imageFailed ? (
          <img
            className={styles.projectImage}
            src={imageCandidates[imageIndex]}
            alt={`${project.title} project preview`}
            loading="lazy"
            draggable="false"
            onError={() => {
              if (imageIndex + 1 < imageCandidates.length) setImageIndex((current) => current + 1);
              else setImageFailed(true);
            }}
          />
        ) : (
          <div className={styles.imageFallback}>
            <span className={styles.fallbackGlow} aria-hidden="true" />
            <span className={styles.fallbackMonogram} aria-hidden="true">{project.title.slice(0, 1)}</span>
          </div>
        )}
        <span className={styles.category}>{project.category}</span>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p className={styles.studentByline}>by {project.studentName}</p>
        {project.description && <p className={styles.projectDescription}>{project.description}</p>}
        <div className={styles.cardFooter}>
          <div className={styles.techTags} aria-label="Technologies">
            {project.techTags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <a
            className={styles.githubLink}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : 0}
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function SkeletonCard() {
  return <div className={styles.skeletonCard} aria-hidden="true" />;
}

export default function ProjectShowcase() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);
  const hoverPausedRef = useRef(false);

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
        }));
        memoryCache = hydrated;
        try {
          window.sessionStorage.setItem(cacheKey, JSON.stringify(hydrated));
        } catch {
          // Keep the in-memory copy when sessionStorage is full or blocked.
        }
        if (!cancelled) setProjects(hydrated);
      } catch {
        // Keep each card usable when GitHub is unavailable.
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

  const updateActiveIndex = useCallback(() => {
    const track = trackRef.current;
    const count = projects.length;
    if (!track || !count || track.children.length < count * 2) return;

    const loopWidth = getLoopWidth(track, count);
    const position = loopWidth
      ? track.children[0].offsetLeft + ((track.scrollLeft % loopWidth) + loopWidth) % loopWidth
      : track.scrollLeft;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    for (let index = 0; index < count; index += 1) {
      const distance = Math.abs(track.children[index].offsetLeft - position);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    }
    setActiveIndex(closestIndex);
  }, [projects.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || loading || projects.length < 2) return undefined;

    let frameId;
    let previousTime = 0;
    const pixelsPerSecond = 34;

    const animate = (time) => {
      if (previousTime && !isPaused) {
        track.scrollLeft += ((time - previousTime) / 1000) * pixelsPerSecond;
        const loopWidth = getLoopWidth(track, projects.length);
        if (loopWidth > 0 && track.scrollLeft >= loopWidth) track.scrollLeft -= loopWidth;
        updateActiveIndex();
      }
      previousTime = time;
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPaused, loading, projects.length, updateActiveIndex]);

  const moveOneCard = (direction) => {
    const track = trackRef.current;
    if (!track || projects.length < 2) return;
    const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    const loopWidth = getLoopWidth(track, projects.length);

    if (direction < 0 && track.scrollLeft < step) track.scrollLeft += loopWidth;
    if (direction > 0 && track.scrollLeft > loopWidth - step) track.scrollLeft -= loopWidth;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const goToProject = (index) => {
    const track = trackRef.current;
    if (!track || !track.children[index]) return;
    const loopWidth = getLoopWidth(track, projects.length);
    const firstCopy = track.children[index].offsetLeft;
    const secondCopy = track.children[index + projects.length]?.offsetLeft;
    const target = secondCopy !== undefined && Math.abs(secondCopy - track.scrollLeft) < Math.abs(firstCopy - track.scrollLeft)
      ? secondCopy
      : firstCopy;
    track.scrollTo({ left: target, behavior: "smooth" });
    if (loopWidth) setActiveIndex(index);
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
          onMouseEnter={() => { hoverPausedRef.current = true; setIsPaused(true); }}
          onMouseLeave={() => { hoverPausedRef.current = false; setIsPaused(false); }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          aria-label="Student project carousel"
        >
          <div className={styles.track} ref={trackRef} onScroll={updateActiveIndex}>
            {loading
              ? Array.from({ length: 4 }, (_, index) => <SkeletonCard key={`skeleton-${index}`} />)
              : (
                <>
                  {projects.map((project) => <ProjectCard key={project.fullName} project={project} />)}
                  {projects.map((project) => <ProjectCard key={`${project.fullName}-duplicate`} project={project} duplicate />)}
                </>
              )}
          </div>

          {!loading && projects.length > 1 && (
            <div className={styles.controls}>
              <button type="button" className={styles.arrow} onClick={() => moveOneCard(-1)} aria-label="Previous project"><ChevronLeft size={20} /></button>
              <div className={styles.dots} role="group" aria-label="Choose a project">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    key={project.fullName}
                    className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ""}`}
                    onClick={() => goToProject(index)}
                    aria-label={`Show project ${index + 1}: ${project.title}`}
                    aria-pressed={index === activeIndex}
                  />
                ))}
              </div>
              <button type="button" className={styles.arrow} onClick={() => moveOneCard(1)} aria-label="Next project"><ChevronRight size={20} /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
