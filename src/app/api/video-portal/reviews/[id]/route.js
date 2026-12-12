import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ensureVideoPortalApi } from "@/lib/video-portal-auth";
import prisma from "@/lib/prisma";
import { ensureVideoReviewTable } from "@/lib/video-reviews";

export async function PATCH(request, { params }) {
  if (!await ensureVideoPortalApi(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    const body = await request.json().catch(() => null);
    if (typeof body?.isPublished !== "boolean") return NextResponse.json({ error: "A publish status is required." }, { status: 400 });
    await ensureVideoReviewTable();
    const rows = await prisma.$queryRawUnsafe(`UPDATE "VideoReview" SET "isPublished" = $1, "updatedAt" = CURRENT_TIMESTAMP WHERE "id" = $2 RETURNING *`, body.isPublished, id);
    if (!rows[0]) return NextResponse.json({ error: "Review not found." }, { status: 404 });
    revalidatePath("/"); revalidatePath("/reviews");
    return NextResponse.json({ review: rows[0] });
  } catch (error) {
    console.error("PATCH /api/video-portal/reviews failed:", error);
    return NextResponse.json({ error: "Unable to update review." }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  if (!await ensureVideoPortalApi(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    await ensureVideoReviewTable();
    const rows = await prisma.$queryRawUnsafe(`DELETE FROM "VideoReview" WHERE "id" = $1 RETURNING "id"`, id);
    if (!rows[0]) return NextResponse.json({ error: "Review not found." }, { status: 404 });
    revalidatePath("/"); revalidatePath("/reviews");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/video-portal/reviews failed:", error);
    return NextResponse.json({ error: "Unable to delete review." }, { status: 500 });
  }
}
