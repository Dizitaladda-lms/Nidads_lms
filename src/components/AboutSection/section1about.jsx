import Image from "next/image";
import Link from "next/link";
import PopupButton from "@/components/PopupButton";
import styles from "./aboutSection1.module.css";

const heroImage = "/about/aboutsec.jpeg";

export default function Section1About() {
  return (
    <section className={styles.wrapper} aria-labelledby="about-hero-title">
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.eyebrow}>
            National Institute of Data Analytics &amp; Data Science
          </span>

          <h1 id="about-hero-title" className={styles.heading}>
            Shape Your Future With{" "}
            <span className={styles.highlight}>Data &amp; AI</span>
          </h1>

          <p className={styles.description}>
            Learn Data Analytics, Data Science, Artificial Intelligence, and
            Machine Learning through live industry projects, mentor-led classes,
            and career-focused training in New Delhi.
          </p>

          <div className={styles.trustRow}>
            <span className={styles.trustPill}>10,000+ Learners</span>
            <span className={styles.trustPill}>97% Placement Rate</span>
            <span className={styles.trustPill}>4.9/5 Google Rating</span>
          </div>

          <div className={styles.actions}>
            <Link className={styles.primaryBtn} href="/course">
              Explore Our Courses <span aria-hidden="true">&rarr;</span>
            </Link>
            <PopupButton className={styles.secondaryBtn}>
              Book Free Counselling
            </PopupButton>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.imageCard}>
            <Image
              src={heroImage}
              alt="Students learning data science and artificial intelligence at NIDADS New Delhi"
              className={styles.heroImage}
              fill
              sizes="(max-width: 960px) 100vw, 540px"
              priority
            />
            <div className={styles.imageBadge}>
              <strong>Greater Kailash II, New Delhi</strong>
              <span>Offline &amp; Live Online Batches</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
