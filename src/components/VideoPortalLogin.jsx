"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VideoPortalLogin() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/video-portal/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: form.get("username"), password: form.get("password") }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to sign in.");
      router.replace("/video-portal"); router.refresh();
    } catch (err) { setError(err.message); setBusy(false); }
  };
  return <main className="video-portal-login"><form onSubmit={submit}><span>NIDADS • PRIVATE ACCESS</span><h1>Video review portal</h1><p>Sign in to add and publish student video reviews.</p><label>Username<input name="username" autoComplete="username" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label>{error ? <p role="alert">{error}</p> : null}<button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form></main>;
}
