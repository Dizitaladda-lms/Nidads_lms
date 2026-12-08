import studentProfiles from "@/data/studentReviews";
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
  return (
    <section
      className={styles.section}
      id="student-reviews"
      aria-labelledby="student-reviews-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Student Projects &amp; Profiles</span>
          <h2 id="student-reviews-heading" className={styles.title}>
            Meet Our <span className={styles.highlight}>Data Science &amp; AI Learners</span>
          </h2>
          <p className={styles.subtitle}>
            Explore learner profiles from NIDADS Data Analytics, Data Science,
            and Generative AI programs. Visit public GitHub repositories and
            LinkedIn profiles where provided.
          </p>
        </header>

        <div className={styles.profilesGrid}>
          {studentProfiles.map((student) => {
            const hasLinkedIn = isAllowedUrl(student.linkedinUrl, "linkedin.com");
            const hasGitHub = isAllowedUrl(student.githubUrl, "github.com");

            return (
              <article key={student.id} className={styles.card}>
                <div className={styles.cardBody}>
                  <span className={styles.courseTag}>{student.course}</span>
                  <h3 className={styles.studentName}>{student.name}</h3>
                </div>

                {(hasLinkedIn || hasGitHub) && (
                  <div className={styles.socialLinks}>
                    {hasGitHub && (
                      <a
                        href={student.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialBtn}
                        aria-label={`${student.name} on GitHub`}
                      >
                        GitHub
                      </a>
                    )}
                    {hasLinkedIn && (
                      <a
                        href={student.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialBtn}
                        aria-label={`${student.name} on LinkedIn`}
                      >
                        LinkedIn
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
