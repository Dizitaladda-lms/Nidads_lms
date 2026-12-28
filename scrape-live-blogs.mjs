import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = "https://www.nidads.com";

const decodeEntities = (str = "") =>
  str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .trim();

const stripTags = (str = "") => decodeEntities(str.replace(/<[^>]*>/g, " ").replace(/\s+/g, " "));

function extractDivByClass(html, className) {
  const startRegex = new RegExp(`<div\\b[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, "i");
  const match = startRegex.exec(html);
  if (!match) return "";

  const contentStart = match.index + match[0].length;
  const tagRegex = /<\/?div\b[^>]*>/gi;
  tagRegex.lastIndex = contentStart;
  let depth = 1;
  let m;
  while ((m = tagRegex.exec(html)) !== null) {
    if (m[0].startsWith("</")) {
      depth--;
      if (depth === 0) {
        return html.slice(contentStart, m.index).trim();
      }
    } else if (!m[0].endsWith("/>")) {
      depth++;
    }
  }
  return "";
}

function getMetaContent(html, attrName, attrValue) {
  const r1 = new RegExp(`<meta[^>]*${attrName}=["']${attrValue}["'][^>]*content=["']([^"']*)["'][^>]*>`, "i");
  const r2 = new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${attrValue}["'][^>]*>`, "i");
  return decodeEntities((html.match(r1) || html.match(r2))?.[1] || "");
}

async function discoverAllSlugs() {
  const slugs = new Set();
  for (let p = 1; p <= 20; p++) {
    const res = await fetch(`${BASE_URL}/blog?page=${p}`);
    if (!res.ok) break;
    const html = await res.text();
    const matches = [...html.matchAll(/href="\/blog\/([a-z0-9-]+)"/gi)].map((m) => m[1]);
    if (matches.length === 0) break;
    const before = slugs.size;
    matches.forEach((s) => slugs.add(s));
    if (slugs.size === before && p > 1) break;
  }
  return [...slugs];
}

async function scrapeBlog(slug) {
  const res = await fetch(`${BASE_URL}/blog/${slug}`);
  if (!res.ok) {
    return { slug, error: `HTTP ${res.status}` };
  }
  const html = await res.text();

  const h1 = stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || "");
  if (!h1) {
    return { slug, error: "Missing <h1>" };
  }

  const rawTitleTag = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");
  const metaTitle = rawTitleTag.replace(/\s*\|\s*NIDADS\s*$/i, "").trim() || h1;
  const metaDescription = getMetaContent(html, "name", "description") || null;
  const ogImage = getMetaContent(html, "property", "og:image") || null;
  const keywordsRaw = getMetaContent(html, "name", "keywords");
  const keywords = keywordsRaw
    ? keywordsRaw.split(",").map((k) => k.trim()).filter(Boolean)
    : [];

  const content = extractDivByClass(html, "content");
  if (!content) {
    return { slug, error: "Missing .content body" };
  }

  // Cover image inside .cover or fallback to ogImage
  const coverHtml = extractDivByClass(html, "cover");
  let coverImg = coverHtml.match(/<img[^>]*src=["']([^"']+)["']/i)?.[1] || ogImage || null;
  if (coverImg && coverImg.startsWith("/_next/image")) {
    const urlParam = coverImg.match(/[?&]url=([^&]+)/)?.[1];
    if (urlParam) coverImg = decodeURIComponent(urlParam);
  }
  if (coverImg === "/placeholder.svg") coverImg = null;

  // Author section
  const authorMatch = html.match(/<section[^>]*class="[^"]*\bblog-author\b[^"]*"[^>]*>([\s\S]*?)<\/section>/i);
  const authorBlock = authorMatch?.[1] || "";
  const authorName = stripTags(authorBlock.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i)?.[1] || "") || "Team Nidads";
  const authorRole = stripTags(authorBlock.match(/<p[^>]*class="[^"]*blog-author__role[^"]*"[^>]*>([\s\S]*?)<\/p>/i)?.[1] || "") || null;
  const authorImage = authorBlock.match(/<img[^>]*src=["']([^"']+)["']/i)?.[1] || null;

  // Category & Tags from sidebar or article meta
  const catText = stripTags(html.match(/class="[^"]*blog-category[^"]*"[^>]*>([\s\S]*?)<\//i)?.[1] || "") || null;
  const tags = [...html.matchAll(/class="[^"]*tag[^"]*"[^>]*>([^<]+)<\/a>/gi)]
    .map((m) => stripTags(m[1]))
    .filter(Boolean);

  // JSON-LD schemas
  const schemas = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1].trim());
      schemas.push(parsed);
    } catch {
      // skip invalid JSON-LD
    }
  }

  const articleLd = schemas.find((s) => s?.["@type"] === "Article" || s?.["@type"] === "BlogPosting") || schemas[0] || {};
  const createdAt = articleLd.datePublished ? new Date(articleLd.datePublished).toISOString() : new Date().toISOString();
  const updatedAt = articleLd.dateModified ? new Date(articleLd.dateModified).toISOString() : createdAt;

  return {
    id: `c${crypto.randomBytes(12).toString("hex")}`,
    title: h1,
    slug,
    content,
    coverImg,
    ogImage,
    metaTitle,
    metaDescription,
    publisher: "Team Nidads",
    authorName,
    authorRole,
    authorBio: null,
    authorImage,
    category: catText,
    tags,
    keywords,
    schema: schemas[0] || null,
    faqSchema: schemas.find((s) => s?.["@type"] === "FAQPage") || null,
    schemas,
    createdAt,
    updatedAt,
  };
}

async function main() {
  const slugs = await discoverAllSlugs();
  console.log(`Discovered ${slugs.length} live blog slugs.`);

  const blogs = [];
  const failed = [];

  for (const slug of slugs) {
    try {
      const result = await scrapeBlog(slug);
      if (result.error) {
        failed.push(result);
        console.log(`SKIP ${slug}: ${result.error}`);
      } else {
        blogs.push(result);
        console.log(`OK [${blogs.length}] ${slug} (${result.content.length} chars)`);
      }
    } catch (err) {
      failed.push({ slug, error: err.message });
      console.log(`ERR ${slug}: ${err.message}`);
    }
  }

  const outPath = path.join(__dirname, "blog-export.json");
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        sourceHost: "www.nidads.com (scraped live)",
        exportedAt: new Date().toISOString(),
        blogCount: blogs.length,
        blogs,
        audits: [],
      },
      null,
      2
    )
  );

  console.log(`\nSaved ${blogs.length} blogs to ${outPath}. Failed/Skipped: ${failed.length}`);
}

main();
