"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { withAdminCsrf } from "@/lib/client-csrf";

export default function AdminFaqManager({ initialFaqs = [], defaultFaqs = [] }) {
  const router = useRouter();
  const [faqs, setFaqs] = useState(() =>
    initialFaqs.map((item, idx) => ({
      key: `faq-${idx}-${Date.now()}`,
      question: item.question || "",
      answer: item.answer || "",
    }))
  );
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [search, setSearch] = useState("");

  const updateItem = (index, field, value) => {
    setFaqs((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
    if (status.message) setStatus({ type: "", message: "" });
  };

  const addFaq = () => {
    setFaqs((prev) => [
      {
        key: `faq-new-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        question: "",
        answer: "",
      },
      ...prev,
    ]);
    setSearch("");
    setStatus({ type: "", message: "" });
  };

  const moveFaq = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= faqs.length) return;
    setFaqs((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
    setStatus({ type: "", message: "" });
  };

  const deleteFaq = (index) => {
    const label = faqs[index]?.question?.trim() || `FAQ #${index + 1}`;
    if (!window.confirm(`Remove "${label}"?`)) return;
    setFaqs((prev) => prev.filter((_, i) => i !== index));
    setStatus({ type: "", message: "" });
  };

  const resetToDefaults = () => {
    if (
      !window.confirm(
        "Replace current list in editor with the default 20 FAQs? (Click 'Save FAQs' afterwards to apply to live site.)"
      )
    ) {
      return;
    }
    setFaqs(
      defaultFaqs.map((item, idx) => ({
        key: `faq-def-${idx}-${Date.now()}`,
        question: item.question,
        answer: item.answer,
      }))
    );
    setStatus({
      type: "info",
      message: "Default FAQs loaded into editor. Click 'Save FAQs' to publish.",
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    for (let i = 0; i < faqs.length; i++) {
      if (!faqs[i].question.trim() || !faqs[i].answer.trim()) {
        setStatus({
          type: "error",
          message: `FAQ #${i + 1} needs both a question and an answer.`,
        });
        return;
      }
    }

    if (faqs.length === 0) {
      setStatus({
        type: "error",
        message: "At least one FAQ is required.",
      });
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(
        "/api/admin/faq",
        withAdminCsrf({
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            faqs: faqs.map((f) => ({
              question: f.question.trim(),
              answer: f.answer.trim(),
            })),
          }),
        })
      );

      const result = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error("Session expired. Please sign in again.");
      }
      if (!response.ok) {
        throw new Error(result.error || "Unable to save FAQs.");
      }

      setStatus({
        type: "success",
        message: `Saved ${result.faqs?.length || faqs.length} FAQs! Home page & FAQ schema updated.`,
      });
      router.refresh();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save FAQs.",
      });
    } finally {
      setSaving(false);
    }
  };

  const normalizedQuery = search.trim().toLowerCase();
  const visibleEntries = faqs
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      if (!normalizedQuery) return true;
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery)
      );
    });

  return (
    <section className="admin-panel">
      <header className="admin-panel__header">
        <div>
          <p className="eyebrow">Homepage Content</p>
          <h1>Home Page FAQs</h1>
          <p>
            Manage the Frequently Asked Questions shown on the home page (first 10 shown by
            default, rest under &ldquo;View More&rdquo;). Total: <strong>{faqs.length}</strong>
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
          <button type="button" className="btn btn--ghost" onClick={resetToDefaults}>
            Reset Defaults
          </button>
          <button type="button" className="btn" onClick={addFaq}>
            + Add FAQ
          </button>
          <button
            type="submit"
            form="admin-faq-form"
            className="btn btn--primary"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save FAQs"}
          </button>
        </div>
      </header>

      {status.message ? (
        <div
          role="status"
          style={{
            marginBottom: "1.25rem",
            padding: "0.85rem 1rem",
            borderRadius: "0.75rem",
            fontWeight: 600,
            background:
              status.type === "error"
                ? "#fef2f2"
                : status.type === "success"
                ? "#ecfdf5"
                : "#eff6ff",
            color:
              status.type === "error"
                ? "#b91c1c"
                : status.type === "success"
                ? "#047857"
                : "#1d4ed8",
            border:
              status.type === "error"
                ? "1px solid #fecaca"
                : status.type === "success"
                ? "1px solid #a7f3d0"
                : "1px solid #bfdbfe",
          }}
        >
          {status.message}
        </div>
      ) : null}

      <div style={{ marginBottom: "1.5rem" }}>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search FAQs by question or answer..."
          style={{ width: "100%", maxWidth: "420px" }}
        />
      </div>

      <form id="admin-faq-form" onSubmit={handleSave} className="admin-form">
        {visibleEntries.length === 0 ? (
          <p className="empty">No matching FAQs found.</p>
        ) : (
          visibleEntries.map(({ item, index }) => (
            <div
              key={item.key}
              style={{
                padding: "1.25rem",
                borderRadius: "0.85rem",
                border: "1px solid var(--color-border, #e2e8f0)",
                background: "#f8fafc",
                display: "flex",
                flexDirection: "column",
                gap: "0.85rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "#1e3a8a",
                  }}
                >
                  FAQ #{String(index + 1).padStart(2, "0")}
                  {index < 10 ? " (Visible initially)" : " (Under View More)"}
                </span>

                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    disabled={index === 0 || Boolean(normalizedQuery)}
                    onClick={() => moveFaq(index, -1)}
                    title="Move up"
                  >
                    ↑ Up
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    disabled={index === faqs.length - 1 || Boolean(normalizedQuery)}
                    onClick={() => moveFaq(index, 1)}
                    title="Move down"
                  >
                    ↓ Down
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    style={{ color: "#dc2626" }}
                    onClick={() => deleteFaq(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <label>
                Question
                <input
                  type="text"
                  value={item.question}
                  onChange={(e) => updateItem(index, "question", e.target.value)}
                  placeholder="Enter FAQ question..."
                  required
                />
              </label>

              <label>
                Answer
                <textarea
                  rows={3}
                  value={item.answer}
                  onChange={(e) => updateItem(index, "answer", e.target.value)}
                  placeholder="Enter FAQ answer..."
                  required
                />
              </label>
            </div>
          ))
        )}

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
          <button type="button" className="btn" onClick={addFaq}>
            + Add FAQ
          </button>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? "Saving..." : "Save FAQs"}
          </button>
        </div>
      </form>
    </section>
  );
}
