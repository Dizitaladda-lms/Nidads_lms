"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import Image from "next/image";
import styles from "./VideoTestimonials.module.css";

const VIDEOS = [
  {
    id: "pgg6p_TfrN8",
    name: "NIDADS Student",
    title: "Real Learning Experience at NIDADS",
    course: "Data Analytics & AI",
    cover: "/video-covers/student-journey-cover.jpg",
    startTime: 0,
  },
  {
    id: "miVSa95wPdg",
    name: "Pranjal",
    title: "Happy Learning Journey in Data Science",
    course: "Data Science & Analytics",
    cover: "/video-covers/pranjal-cover.jpg",
    startTime: 0,
  },
  {
    id: "GAphkSNI1Ao",
    name: "NIDADS Learner",
    title: "Practical Learning & Real Projects",
    course: "Data Science & ML",
    startTime: 0,
  },
  {
    id: "fKCxptOFfic",
    name: "Palak",
    title: "Learning Experience & Mentorship",
    course: "Data Science Master Program",
    startTime: 0,
  },
];

export default function VideoTestimonials() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!selectedVideo) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedVideo(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedVideo]);

  const scroll = (direction) => {
    if (!trackRef.current) return;
    const distance = trackRef.current.clientWidth * 0.85;
    trackRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.section} id="student-video-reviews">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headingCopy}>
            <p className={styles.eyebrow}>Student Video Reviews</p>
            <h2 className={styles.title}>
              What Our <span className={styles.highlight}>Students Say</span>
            </h2>
            <p className={styles.description}>
              Hear learners share their experiences with practical training,
              mentorship, and projects at NIDADS.
            </p>
          </div>

          <div className={styles.controls} aria-label="Review carousel controls">
            <button
              className={styles.controlBtn}
              onClick={() => scroll("left")}
              aria-label="Previous student reviews"
              type="button"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              className={styles.controlBtn}
              onClick={() => scroll("right")}
              aria-label="Next student reviews"
              type="button"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className={styles.sliderTrack} ref={trackRef}>
          {VIDEOS.map((item) => (
            <button
              key={item.id}
              className={styles.videoCard}
              onClick={() => setSelectedVideo(item)}
              type="button"
              aria-label={`Watch ${item.name}: ${item.title}`}
            >
              <span className={styles.thumbnail}>
                <Image
                  className={styles.thumbImg}
                  src={item.cover || `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`}
                  alt={`${item.name} sharing a NIDADS learning experience`}
                  loading="lazy"
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 25vw"
                  unoptimized
                />
                <span className={styles.gradientOverlay} aria-hidden="true" />
                <span className={styles.playPill}>
                  <Play size={13} fill="currentColor" aria-hidden="true" />
                  Watch Video
                </span>
              </span>

              <span className={styles.cardContent}>
                <span className={styles.reviewSummary}>{item.title}</span>
                <span className={styles.cardDivider} aria-hidden="true" />
                <span className={styles.studentDetails}>
                  <span className={styles.studentName}>{item.name}</span>
                  <span className={styles.courseTag}>{item.course}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Video review from ${selectedVideo.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedVideo(null);
          }}
        >
          <div className={styles.lightboxContent}>
            <button
              className={styles.closePlayerBtn}
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
              type="button"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className={styles.playerFrame}>
              <iframe
                className={styles.iframePlayer}
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1${
                  selectedVideo.startTime ? `&start=${selectedVideo.startTime}` : ""
                }`}
                title={`${selectedVideo.name} - ${selectedVideo.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
