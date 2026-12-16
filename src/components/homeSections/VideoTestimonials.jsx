"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import Image from "next/image";
import styles from "./VideoTestimonials.module.css";
import Link from "next/link";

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
    cover: "/video-covers/learning-growth-cover.jpg",
    coverAlt: "A NIDADS learner sharing a journey of learning and growth",
    startTime: 0,
  },
  {
    id: "fKCxptOFfic",
    name: "Palak",
    title: "Learning Experience & Mentorship",
    course: "Data Science Master Program",
    cover: "/video-covers/voices-of-learners-cover.jpg",
    coverAlt: "A NIDADS learner sharing what learning feels like",
    startTime: 0,
  },
  {
    id: "DgtzfFgCIb3",
    type: "video",
    name: "Piyush",
    title: "Student Journey & Classroom Experience",
    course: "Data Science & AI",
    cover: "/video-covers/piyush.jpeg",
    videoUrl: "/videos/reviews/piyush-review.mp4",
  },
  {
    id: "DguYdHAh8dN",
    type: "video",
    name: "Jai",
    title: "Practical Training & Mentorship Review",
    course: "Data Analytics & AI",
    cover: "/video-covers/jai.jpeg",
    videoUrl: "/videos/reviews/jai-review.mp4",
  },
];

export default function VideoTestimonials({ reviews = VIDEOS, showAll = false }) {
  const [playingId, setPlayingId] = useState(null);
  const trackRef = useRef(null);

  const scroll = (direction) => {
    if (!trackRef.current) return;
    const step = trackRef.current.clientWidth * 0.85;
    trackRef.current.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={styles.section}
      id="student-reviews-videos"
      aria-labelledby="video-reviews-heading"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headingCopy}>
            <p className={styles.eyebrow}>Student Video Reviews</p>
            <h2 id="video-reviews-heading" className={styles.title}>
              What Our <span className={styles.highlight}>Students Say</span>
            </h2>
            <p className={styles.description}>
              Hear learners share their experiences with practical training,
              mentorship, and projects at NIDADS.
            </p>
          </div>

          {!showAll ? <div className={styles.controls}>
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
          </div> : null}
        </div>

        <div className={`${styles.sliderTrack} ${showAll ? styles.reviewsGrid : ""}`} ref={trackRef}>
          {(showAll ? reviews : reviews.slice(0, 6)).map((item) => {
            const isPlaying = playingId === item.id;
            const reviewLabel = "Student video review";
            const rawEmbedUrl = item.embedUrl || (item.type === "instagram"
              ? `https://www.instagram.com/reel/${item.id}/embed/`
              : `https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`);
            const embedUrl = item.type === "instagram"
              ? `${rawEmbedUrl}${rawEmbedUrl.includes("?") ? "&" : "?"}hidecaption=true&autoplay=1`
              : rawEmbedUrl;

            return (
              <article key={item.id} className={styles.videoCard}>
                <div className={`${styles.thumbnail} ${item.type === "instagram" ? styles.instagramThumbnail : ""}`}>
                  {isPlaying ? (
                    <>
                      {item.type === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(item.videoUrl || "") ? (
                        <video
                          className={styles.inlineIframe}
                          src={item.videoUrl}
                          poster={item.coverImage || item.cover}
                          controls
                          autoPlay
                          playsInline
                          style={{ objectFit: "cover", background: "#000" }}
                        />
                      ) : (
                        <iframe
                          className={`${styles.inlineIframe} ${item.type === "instagram" ? styles.instagramIframe : ""}`}
                          src={embedUrl}
                          title={reviewLabel}
                          allow="autoplay; accelerometer; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      )}
                      <button
                        type="button"
                        className={styles.inlineCloseBtn}
                        onClick={() => setPlayingId(null)}
                        aria-label="Stop student review video"
                      >
                        <X size={15} aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className={styles.thumbTrigger}
                      onClick={() => setPlayingId(item.id)}
                      aria-label={`Watch ${reviewLabel}`}
                    >
                      {item.type === "instagram" && !item.cover && !item.coverImage ? (
                        <div className={styles.reelCoverFallback}>
                          <span className={styles.reelTag}>Instagram Reel</span>
                          <span className={styles.reelHeading}>nidads</span>
                        </div>
                      ) : (
                        <Image
                          className={styles.thumbImg}
                          src={
                            item.coverImage || item.cover ||
                            `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`
                          }
                          alt={item.coverAlt || "Student video review cover"}
                          loading="lazy"
                          fill
                          sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 25vw"
                          unoptimized
                        />
                      )}
                      <span className={styles.playPill}>
                        <Play size={13} fill="currentColor" aria-hidden="true" />
                        Watch Video
                      </span>
                    </button>
                  )}
                </div>

              </article>
            );
          })}
        </div>
        {!showAll ? (
          <div className={styles.allReviewsWrap}>
            <Link className={styles.allReviewsLink} href="/reviews">View all student reviews <span aria-hidden="true">→</span></Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
