import { unstable_noStore as noStore } from "next/cache";
import prisma from "@/lib/prisma";

const EXISTING_HOME_REVIEWS = [
  { id: "legacy-pgg6p_TfrN8", name: "NIDADS Student", title: "Real Learning Experience at NIDADS", course: "Data Analytics & AI", videoUrl: "https://www.youtube.com/watch?v=pgg6p_TfrN8", coverImage: "/video-covers/student-journey-cover.jpg" },
  { id: "legacy-miVSa95wPdg", name: "Pranjal", title: "Happy Learning Journey in Data Science", course: "Data Science & Analytics", videoUrl: "https://www.youtube.com/watch?v=miVSa95wPdg", coverImage: "/video-covers/pranjal-cover.jpg" },
  { id: "legacy-GAphkSNI1Ao", name: "NIDADS Learner", title: "Practical Learning & Real Projects", course: "Data Science & ML", videoUrl: "https://www.youtube.com/watch?v=GAphkSNI1Ao", coverImage: "/video-covers/learning-growth-cover.jpg" },
  { id: "legacy-fKCxptOFfic", name: "Palak", title: "Learning Experience & Mentorship", course: "Data Science Master Program", videoUrl: "https://www.youtube.com/watch?v=fKCxptOFfic", coverImage: "/video-covers/voices-of-learners-cover.jpg" },
  { id: "legacy-DgtzfFgCIb3", name: "Piyush", title: "Student Journey & Classroom Experience", course: "Data Science & AI", videoUrl: "/videos/reviews/piyush-review.mp4", coverImage: "/video-covers/piyush.jpeg" },
  { id: "legacy-DguYdHAh8dN", name: "Jai", title: "Practical Training & Mentorship Review", course: "Data Analytics & AI", videoUrl: "/videos/reviews/jai-review.mp4", coverImage: "/video-covers/jai.jpeg" },
];

export async function ensureVideoReviewTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "VideoReview" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL DEFAULT '',
      "title" TEXT NOT NULL DEFAULT '',
      "course" TEXT NOT NULL DEFAULT '',
      "videoUrl" TEXT NOT NULL,
      "coverImage" TEXT NOT NULL,
      "isPublished" BOOLEAN NOT NULL DEFAULT FALSE,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "VideoReview_isPublished_sortOrder_idx" ON "VideoReview" ("isPublished", "sortOrder")`);

  // Keep the existing seeded Piyush and Jai reviews synced to their MP4 videos and covers.
  await prisma.$executeRawUnsafe(`UPDATE "VideoReview" SET "name" = 'Piyush', "videoUrl" = '/videos/reviews/piyush-review.mp4', "coverImage" = '/video-covers/piyush.jpeg', "updatedAt" = CURRENT_TIMESTAMP WHERE "id" = 'legacy-DgtzfFgCIb3' OR "videoUrl" LIKE '%DgtzfFgCIb3%'`);
  await prisma.$executeRawUnsafe(`UPDATE "VideoReview" SET "name" = 'Jai', "videoUrl" = '/videos/reviews/jai-review.mp4', "coverImage" = '/video-covers/jai.jpeg', "updatedAt" = CURRENT_TIMESTAMP WHERE "id" = 'legacy-DguYdHAh8dN' OR "videoUrl" LIKE '%DguYdHAh8dN%'`);

  await prisma.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "VideoReviewSeed" ("id" TEXT PRIMARY KEY, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
  const seeded = await prisma.$queryRawUnsafe(`SELECT "id" FROM "VideoReviewSeed" WHERE "id" = 'homepage-video-reviews-v1' LIMIT 1`);
  if (seeded.length === 0) {
    await prisma.$transaction(async (tx) => {
      for (const [index, review] of EXISTING_HOME_REVIEWS.entries()) {
        await tx.$executeRawUnsafe(
          `INSERT INTO "VideoReview" ("id", "name", "title", "course", "videoUrl", "coverImage", "isPublished", "sortOrder") VALUES ($1,$2,$3,$4,$5,$6,TRUE,$7) ON CONFLICT ("id") DO NOTHING`,
          review.id, review.name, review.title, review.course, review.videoUrl, review.coverImage, index + 1
        );
      }
      await tx.$executeRawUnsafe(`INSERT INTO "VideoReviewSeed" ("id") VALUES ('homepage-video-reviews-v1') ON CONFLICT ("id") DO NOTHING`);
    });
  }
}

export function reviewForDisplay(row) {
  const isDirectVideo = /\.(mp4|webm|mov)(\?|$)/i.test(row.videoUrl || "") || (row.videoUrl || "").startsWith("/videos/");
  if (isDirectVideo) {
    return {
      ...row,
      type: "video",
      id: row.id,
      videoUrl: row.videoUrl,
      cover: row.coverImage,
    };
  }
  const instagram = row.videoUrl.match(/instagram\.com\/(?:reel|p|tv)\/([\w-]+)/i);
  const youtube = row.videoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{6,})/i);
  return {
    ...row,
    type: instagram ? "instagram" : "youtube",
    id: instagram?.[1] || youtube?.[1] || row.id,
    embedUrl: instagram
      ? `https://www.instagram.com/reel/${instagram[1]}/embed/`
      : `https://www.youtube-nocookie.com/embed/${youtube?.[1] || ""}?autoplay=1&playsinline=1&rel=0&modestbranding=1`,
    cover: row.coverImage,
  };
}

export async function getVideoReviews({ publishedOnly = true } = {}) {
  noStore();
  try {
    await ensureVideoReviewTable();
    const filter = publishedOnly ? `WHERE "isPublished" = TRUE` : "";
    const rows = await prisma.$queryRawUnsafe(
      `SELECT * FROM "VideoReview" ${filter} ORDER BY "sortOrder" ASC, "createdAt" DESC`
    );
    return rows.map(reviewForDisplay);
  } catch (error) {
    console.warn("Unable to load video reviews:", error?.message || error);
    return [];
  }
}
