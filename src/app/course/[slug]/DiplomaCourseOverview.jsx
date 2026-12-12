"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Play, Star } from "lucide-react";
import styles from "./diplomaCourseOverview.module.css";

const FALLBACK_LEARNING_STEPS = [
  ["Set up your toolchain", "Anaconda, Jupyter, VS Code, Colab and GitHub."],
  ["Handle data in Python", "NumPy and Pandas for data manipulation and analysis."],
  ["Show what the data says", "Visualizations with Matplotlib, Seaborn and Plotly."],
  ["Back it with statistics", "Descriptive and inferential statistics, hypothesis testing and A/B testing."],
  ["Query any database", "Advanced SQL, plus NoSQL with MongoDB."],
  ["Build machine learning models", "Train and evaluate supervised and unsupervised models."],
  ["Go deep with neural networks", "CNNs and RNNs with TensorFlow and Keras."],
  ["Process big data", "Large-scale data with Apache Spark and PySpark."],
  ["Deploy models to the cloud", "Docker, Kubernetes and MLOps best practices."],
  ["Serve models through APIs", "Production-ready REST APIs with Flask and FastAPI."],
  ["Monitor and retrain", "Keep models healthy with monitoring and CI/CD pipelines."],
  ["Get placement ready", "A GitHub portfolio and technical interview preparation."],
];

const FALLBACK_MODULES = [
  ["Foundations & Setup", 5], ["Python for Data Science", 3], ["Data Visualization & Exploratory Data Analysis", 4],
  ["Statistics & Probability", 3], ["SQL & NoSQL", 3], ["Machine Learning Fundamentals", 3],
  ["Advanced Machine Learning", 3], ["Deep Learning & Neural Networks", 3], ["Big Data & Cloud Computing", 3],
  ["Model Deployment & Production Systems", 4], ["Advanced Specializations & Capstone Project", 4], ["Career Preparation & Placement", 4],
];

const TAB_IDS = ["what-youll-learn", "modules-by-month"];

export default function DiplomaCourseOverview({ course, onEnroll, onDemo }) {
  const [activeTab, setActiveTab] = useState(TAB_IDS[0]);
  const [expandedModule, setExpandedModule] = useState(null);

  const modules = useMemo(() => {
    const curriculum = course.curriculum?.length
      ? course.curriculum
      : FALLBACK_MODULES.map(([title, count]) => ({ section: title, lectures: Array.from({ length: count }, (_, i) => ({ title: `Month ${i + 1} milestone ${i + 1}` })) }));
    return curriculum.map((item, index) => ({
      title: item.section?.replace(/^Month\s+\d+\s*:\s*/i, "") || FALLBACK_MODULES[index]?.[0] || `Module ${index + 1}`,
      milestones: item.lectures || [],
    }));
  }, [course.curriculum]);

  const learningOutcomes = course.whatYouWillLearn?.length
    ? course.whatYouWillLearn.map((description, index) => ({ title: course.topics?.[index] || `Learning outcome ${index + 1}`, description }))
    : FALLBACK_LEARNING_STEPS.map(([title, description]) => ({ title, description }));

  useEffect(() => {
    const targets = TAB_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveTab(visible.target.id);
    }, { rootMargin: "-130px 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.65] });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setActiveTab(id);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className={styles.diplomaPage}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroEyebrow}><span /> {course.duration} CAREER PROGRAM</span>
            <h1>{course.title}</h1>
            <p>{course.description}</p>
            <div className={styles.heroActions}>
              <button type="button" className={styles.enrollButton} onClick={onEnroll}>Enroll now <ArrowRight size={17} /></button>
              <button type="button" className={styles.demoButton} onClick={onDemo}><Play size={15} fill="currentColor" /> Book a free demo</button>
            </div>
            <div className={styles.heroProof}><Check size={15} /> Hands-on projects <span /> Placement support <span /> Expert mentors</div>
          </div>
          <div className={styles.posterFrame}>
            <img src={course.image} alt={`${course.title} course poster`} />
            <div className={styles.posterTag}><span /> Admissions open</div>
          </div>
        </div>
      </section>

      <div className={styles.contentWrap}>
        <section className={styles.statsStrip} aria-label="Course overview">
          <div className={styles.stat}><strong>{course.duration}</strong><span>Duration</span></div>
          <div className={styles.stat}><strong><Star size={16} fill="currentColor" /> {course.rating}</strong><span>{Number(course.students || 0).toLocaleString()} learners</span></div>
          <div className={styles.stat}><strong>Miss Shagun</strong><span>Lead instructor</span></div>
          <div className={styles.stat}><strong>{course.targetAudience?.[0]?.includes("Beginners") ? "Beginner friendly" : course.level === "diploma" ? "Beginner friendly" : course.level}</strong><span>{course.requirements?.[0] || "Learn with mentor support"}</span></div>
        </section>

        <nav className={styles.tabs} aria-label="Course sections">
          {TAB_IDS.map((id, index) => <button key={id} type="button" className={`${styles.tab} ${activeTab === id ? styles.tabActive : ""}`} aria-current={activeTab === id ? "location" : undefined} onClick={() => scrollToSection(id)}>{index === 0 ? "What you'll learn" : "Modules"}</button>)}
        </nav>

        <section className={styles.learnSection} id="what-youll-learn">
          <div className={styles.learnIntro}>
            <span className={styles.sectionEyebrow}>YOUR LEARNING PATH</span>
            <h2>What you&apos;ll learn</h2>
            <p>Build practical skills step by step, from your first notebook to production-ready AI systems.</p>
            <span className={styles.stepCount}>12 focused learning outcomes <ArrowDown size={16} /></span>
          </div>
          <div className={styles.timeline}>
            {learningOutcomes.map(({ title, description }, index) => <article className={styles.timelineItem} key={`${title}-${index}`}>
              <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>)}
          </div>
        </section>

        <section className={styles.modulesSection} id="modules-by-month">
          <header className={styles.modulesHeading}>
            <div><span className={styles.sectionEyebrow}>YOUR COURSE ROADMAP</span><h2>Modules by month</h2><p>One focused module at a time. Complete its milestones before moving to the next.</p></div>
            <span className={styles.moduleCount}>{modules.length} modules</span>
          </header>
          <div className={styles.moduleGrid}>
            {modules.map((module, index) => {
              const open = expandedModule === index;
              return <article className={`${styles.moduleTile} ${open ? styles.moduleTileOpen : ""}`} key={`${index}-${module.title}`}>
                <button className={styles.moduleButton} type="button" aria-expanded={open} onClick={() => setExpandedModule(open ? null : index)}>
                  <span className={styles.monthNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.moduleTitle}>{module.title}</span>
                  <span className={styles.moduleMeta}>Month {index + 1} · {module.milestones.length} milestones</span>
                  <ChevronDown className={`${styles.moduleChevron} ${open ? styles.moduleChevronOpen : ""}`} size={17} />
                  <span className={styles.progressTrack}><span style={{ width: `${((index + 1) / modules.length) * 100}%` }} /></span>
                </button>
                {open ? <ul className={styles.milestoneList}>{module.milestones.map((milestone, milestoneIndex) => <li key={`${milestone.title}-${milestoneIndex}`}><Check size={14} /><span>{milestone.title}{milestone.duration ? <small> · {milestone.duration}</small> : null}</span></li>)}</ul> : null}
              </article>;
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
