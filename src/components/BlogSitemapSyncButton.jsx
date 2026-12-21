"use client";

import { useState } from "react";
import { withAdminCsrf } from "@/lib/client-csrf";

export default function BlogSitemapSyncButton({ blogId = null, compact = false }) {
  const [state, setState] = useState({ busy: false, message: "", error: false });

  const syncSitemap = async () => {
    setState({ busy: true, message: "Syncing all blog posts…", error: false });
    try {
      const response = await fetch(
        "/api/blog/sitemap-sync",
        withAdminCsrf({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: blogId ? JSON.stringify({ blogId }) : undefined,
        })
      );
      const result = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error("Session expired. Please sign in again.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Unable to update sitemap.");
      }

      setState({
        busy: false,
        message: result.blog
          ? `Added /blog/${result.blog.slug} to the sitemap refresh.`
          : `${result.blogCount} existing blog posts refreshed. Open /sitemap.xml to verify.`,
        error: false,
      });
    } catch (error) {
      setState({ busy: false, message: error.message, error: true });
    }
  };

  return (
    <div>
      <button type="button" className="btn" onClick={syncSitemap} disabled={state.busy}>
        {state.busy
          ? "Syncing…"
          : compact
            ? "Sync to sitemap"
            : "↻ Sync blogs to sitemap"}
      </button>
      {state.message ? (
        <p role={state.error ? "alert" : "status"} style={{ margin: "0.5rem 0 0", maxWidth: 320 }}>
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
