"use client";

import { useEffect, useState } from "react";

const EMPTY = { name: "", title: "", course: "", videoUrl: "", coverImage: "", isPublished: false };
const portalHeaders = (headers = {}) => {
  const token = typeof document === "undefined" ? "" : decodeURIComponent(document.cookie.match(/(?:^|; )video_portal_csrf=([^;]*)/)?.[1] || "");
  return { ...headers, ...(token ? { "X-CSRF-Token": token } : {}) };
};

export default function AdminVideoReviews({ initialReviews = [] }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/video-portal/reviews", { cache: "no-store" })
      .then((res) => res.ok ? res.json() : null)
      .then((data) => { if (data?.reviews) setReviews(data.reviews); })
      .catch(() => {});
  }, []);

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const uploadCover = async (file) => {
    if (!file) return;
    setUploading(true); setMessage("");
    try {
      const data = new FormData(); data.append("file", file);
      const response = await fetch("/api/video-portal/upload", { method: "POST", headers: portalHeaders(), body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Cover upload failed.");
      setField("coverImage", result.url);
      setMessage("Cover image uploaded.");
    } catch (error) { setMessage(error.message); }
    finally { setUploading(false); }
  };

  const save = async (event) => {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/video-portal/reviews", { method: "POST", headers: portalHeaders({ "Content-Type": "application/json" }), body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save review.");
      setReviews((items) => [...items, data.review]); setForm(EMPTY); setMessage("Review saved.");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  };

  const togglePublish = async (review) => {
    const response = await fetch(`/api/video-portal/reviews/${review.id}`, { method: "PATCH", headers: portalHeaders({ "Content-Type": "application/json" }), body: JSON.stringify({ isPublished: !review.isPublished }) });
    const data = await response.json();
    if (response.ok) setReviews((items) => items.map((item) => item.id === review.id ? data.review : item));
    else setMessage(data.error || "Could not update review.");
  };

  const remove = async (review) => {
    if (!window.confirm(`Delete the review from ${review.name}?`)) return;
    const response = await fetch(`/api/video-portal/reviews/${review.id}`, { method: "DELETE", headers: portalHeaders() });
    if (response.ok) setReviews((items) => items.filter((item) => item.id !== review.id));
    else setMessage("Could not delete review.");
  };

  return <div className="admin-panel review-admin">
    <header className="admin-panel__header"><div><p className="review-admin__eyebrow">HOME PAGE + REVIEWS PAGE</p><h1>Student video reviews</h1><p>Add a YouTube or Instagram link, upload its cover, and publish it when it is ready.</p></div></header>
    <form className="admin-form" onSubmit={save}>
      <div className="form-grid">
        <label>Student name<input required maxLength={100} value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="e.g. Pranjal" /></label>
        <label>Course<input required maxLength={120} value={form.course} onChange={(e) => setField("course", e.target.value)} placeholder="e.g. Data Analytics & AI" /></label>
      </div>
      <label>Review title<input required maxLength={160} value={form.title} onChange={(e) => setField("title", e.target.value)} placeholder="e.g. My learning journey at NIDADS" /></label>
      <label>Video link<input required type="url" value={form.videoUrl} onChange={(e) => setField("videoUrl", e.target.value)} placeholder="https://youtube.com/... or https://instagram.com/reel/..." /><small>Supported links: YouTube videos/Shorts and Instagram Reels.</small></label>
      <div className="review-admin__upload"><label>Cover image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => uploadCover(e.target.files?.[0])} /></label>{form.coverImage ? <img src={form.coverImage} alt="Selected cover preview" /> : <small>Upload a JPEG, PNG, or WebP image.</small>}</div>
      <label className="review-admin__check"><input type="checkbox" checked={form.isPublished} onChange={(e) => setField("isPublished", e.target.checked)} /> Publish immediately</label>
      {message ? <p role="status" className="review-admin__message">{message}</p> : null}
      <button className="review-admin__submit" type="submit" disabled={busy || uploading}>{uploading ? "Uploading cover…" : busy ? "Saving…" : "Add video review"}</button>
    </form>
    <hr />
    <h2>All reviews <span>({reviews.length})</span></h2>
    {reviews.length ? <div className="review-admin__list">{reviews.map((review) => <article key={review.id} className="review-admin__item">
      {review.coverImage ? <img src={review.coverImage} alt="" /> : <div className="review-admin__thumb-fallback"><span>▶</span>REEL</div>}
      <div className="review-admin__details"><strong>{review.name}</strong><span>{review.title}</span><small>{review.course}</small><a href={review.videoUrl} target="_blank" rel="noreferrer">Open video ↗</a></div>
      <span className={`review-admin__status ${review.isPublished ? "is-live" : ""}`}>{review.isPublished ? "Published" : "Draft"}</span>
      <button type="button" className="review-admin__action" onClick={() => togglePublish(review)}>{review.isPublished ? "Unpublish" : "Publish"}</button>
      <button type="button" className="review-admin__delete" onClick={() => remove(review)}>Delete</button>
    </article>)}</div> : <p>No video reviews yet. Add the first one above.</p>}
  </div>;
}
