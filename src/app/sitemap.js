import { courses } from "@/data/courses";
import { STATIC_ROUTES } from "@/lib/site-routes";

/**
 * Next.js App Router sitemap.
 * Auto-generates /sitemap.xml from:
 *   - STATIC_ROUTES  (src/lib/site-routes.js) — add new pages there
 *   - courses        (src/data/courses.js)     — add new courses there
 *   - blog posts     — fetched live from the DB
 */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://www.nidads.com";
  const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");

  // ── 1. Static pages ────────────────────────────────────────────────────────
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${normalizedBaseUrl}${route.path}`,
    changeFrequency: route.changeFreq || "weekly",
    priority: route.priority ?? 0.8,
  }));

  // ── 2. Course detail pages (from courses data) ─────────────────────────────
  const courseEntries = courses.map((course) => ({
    url: `${normalizedBaseUrl}/course/${course.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // ── 3. Blog posts (live from DB) ───────────────────────────────────────────
  let blogEntries = [];
  try {
    const { default: prisma } = await import("@/lib/prisma");
    const blogs = await prisma.blog.findMany({
      select: { slug: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
    });
    blogEntries = blogs.map((blog) => ({
      url: `${normalizedBaseUrl}/blog/${blog.slug}`,
      lastModified: blog.updatedAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    }));
  } catch (error) {
    // Keep static and course URLs available, but make missing blog URLs visible
    // in server logs so a database/configuration failure is not mistaken for a
    // successfully generated complete sitemap.
    console.error("[sitemap] Unable to load blog URLs from the database:", error);
  }

  return [...staticEntries, ...courseEntries, ...blogEntries];
}
