/**
 * Next.js App Router robots.txt generator.
 * Accessible at: https://www.nidads.com/robots.txt
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/video-portal"],
      },
      { userAgent: "GPTBot", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "ChatGPT-User", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "ClaudeBot", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "Claude-Web", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "anthropic-ai", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "Google-Extended", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "PerplexityBot", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "Perplexity-User", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "CCBot", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "Bingbot", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
      { userAgent: "BingPreview", allow: "/", disallow: ["/admin/", "/api/", "/video-portal"] },
    ],
    sitemap: "https://www.nidads.com/sitemap.xml",
  };
}
