import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { ensureVideoPortalApi } from "@/lib/video-portal-auth";
import prisma from "@/lib/prisma";
import { ensureVideoReviewTable } from "@/lib/video-reviews";

function cleanReview(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const course = typeof body?.course === "string" ? body.course.trim() : "";
  const videoUrl = typeof body?.videoUrl === "string" ? body.videoUrl.trim() : "";
  const coverImage = typeof body?.coverImage === "string" ? body.coverImage.trim() : "";
  let parsed;
  try { parsed = new URL(videoUrl); } catch {}
  const supportedVideo = parsed && (
    (parsed.hostname === "youtu.be" || parsed.hostname === "youtube.com" || parsed.hostname.endsWith(".youtube.com")) &&
      (parsed.hostname === "youtu.be" ? parsed.pathname.length > 1 : /\/watch|\/shorts\/|\/embed\//.test(parsed.pathname)) ||
    parsed.hostname === "instagram.com" || parsed.hostname === "www.instagram.com"
  );
  if (!name || !title || !course || !videoUrl || !coverImage) return { error: "Name, review title, course, video link, and cover image are required." };
  if (!supportedVideo) return { error: "Please use a YouTube or Instagram video link." };
  if (name.length > 100 || title.length > 160 || course.length > 120 || videoUrl.length > 1000 || coverImage.length > 2000) return { error: "One or more fields are too long." };
  return { value: { name, title, course, videoUrl, coverImage, isPublished: body.isPublished === true } };
}

export async function GET(request) {
  if (!await ensureVideoPortalApi(request, { requireCsrf: false })) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    await ensureVideoReviewTable();
    const reviews = await prisma.$queryRawUnsafe(`SELECT * FROM "VideoReview" ORDER BY "sortOrder" ASC, "createdAt" DESC`);
    return NextResponse.json({ reviews });
  } catch (error) {
    console.error("GET /api/video-portal/reviews failed:", error);
    return NextResponse.json({ error: "Unable to load reviews." }, { status: 500 });
  }
}

export async function POST(request) {
  const session = await ensureVideoPortalApi(request);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json().catch(() => null);
    const cleaned = cleanReview(body);
    if (cleaned.error) return NextResponse.json({ error: cleaned.error }, { status: 400 });
    await ensureVideoReviewTable();
    const { name, title, course, videoUrl, coverImage, isPublished } = cleaned.value;
    const id = randomUUID();
    const rows = await prisma.$queryRawUnsafe(
      `INSERT INTO "VideoReview" ("id", "name", "title", "course", "videoUrl", "coverImage", "isPublished", "sortOrder") VALUES ($1,$2,$3,$4,$5,$6,$7,(SELECT COALESCE(MAX("sortOrder"),0)+1 FROM "VideoReview")) RETURNING *`,
      id, name, title, course, videoUrl, coverImage, isPublished
    );
    revalidatePath("/"); revalidatePath("/reviews");
    return NextResponse.json({ review: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("POST /api/video-portal/reviews failed:", error);
    return NextResponse.json({ error: "Unable to save review." }, { status: 500 });
  }
}
