import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { ensureAdminApi } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const session = await ensureAdminApi(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { blogId } = await request.json().catch(() => ({}));
    const blog = blogId
      ? await prisma.blog.findUnique({
          where: { id: blogId },
          select: { id: true, title: true, slug: true },
        })
      : null;

    if (blogId && !blog) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    const blogCount = blog ? 1 : await prisma.blog.count();
    revalidatePath("/sitemap.xml");
    revalidatePath("/sitemap-page");

    return NextResponse.json({
      success: true,
      blogCount,
      blog: blog ? { title: blog.title, slug: blog.slug } : null,
      sitemapUrl: "/sitemap.xml",
    });
  } catch (error) {
    console.error("POST /api/blog/sitemap-sync failed", error);
    return NextResponse.json(
      { error: "Unable to sync blogs to the sitemap. Check the database connection." },
      { status: 500 }
    );
  }
}
