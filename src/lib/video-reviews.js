import { unstable_noStore as noStore } from "next/cache";
import prisma from "@/lib/prisma";

export async function ensureVideoReviewTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "VideoReview" (
      "id" TEXT PRIMARY KEY,
      "name" TEXT NOT NULL,
      "title" TEXT NOT NULL,
      "course" TEXT NOT NULL,
      "videoUrl" TEXT NOT NULL,
      "coverImage" TEXT NOT NULL,
      "isPublished" BOOLEAN NOT NULL DEFAULT FALSE,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "VideoReview_isPublished_sortOrder_idx" ON "VideoReview" ("isPublished", "sortOrder")`);
}

export function reviewForDisplay(row) {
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
