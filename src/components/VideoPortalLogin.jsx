"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Play, ShieldCheck } from "lucide-react";

export default function VideoPortalLogin() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
  return (
    <main className="video-portal-login">
      <div className="video-portal-login__shell">
        <section className="video-portal-login__story" aria-label="About the reviews portal">
          <div className="video-portal-login__brand">
            <span className="video-portal-login__brand-icon"><Play size={18} fill="currentColor" /></span>
            <span>NIDADS <small>STUDENT STORIES</small></span>
          </div>
          <div className="video-portal-login__story-copy">
            <span className="video-portal-login__overline"><span /> PRIVATE CONTENT PORTAL</span>
            <h1>Real stories.<br /><em>Real progress.</em></h1>
            <p>Bring student journeys to the people choosing their next step.</p>
          </div>
          <div className="video-portal-login__preview" aria-hidden="true">
            <div className="video-portal-login__preview-image"><span><Play size={22} fill="currentColor" /></span></div>
            <div><strong>Student video reviews</strong><small>Curated stories from the NIDADS community</small></div>
            <span className="video-portal-login__preview-check"><Check size={16} /></span>
          </div>
          <div className="video-portal-login__story-footer"><ShieldCheck size={16} /> Only your team can access this workspace</div>
          <span className="video-portal-login__orb video-portal-login__orb--one" />
          <span className="video-portal-login__orb video-portal-login__orb--two" />
        </section>

        <section className="video-portal-login__form-side">
          <div className="video-portal-login__form-card">
            <div className="video-portal-login__mobile-brand">NIDADS <span>VIDEO PORTAL</span></div>
            <div className="video-portal-login__lock"><LockKeyhole size={20} /></div>
            <span className="video-portal-login__form-eyebrow">WELCOME BACK</span>
            <h2>Sign in to continue</h2>
            <p className="video-portal-login__form-intro">Enter your portal credentials to manage student reviews.</p>
            <form onSubmit={submit}>
              <label htmlFor="video-portal-username">Username</label>
              <input id="video-portal-username" name="username" autoComplete="username" placeholder="Enter your username" required />
              <div className="video-portal-login__password-label"><label htmlFor="video-portal-password">Password</label></div>
              <div className="video-portal-login__password-wrap">
                <input id="video-portal-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" required />
                <button className="video-portal-login__show-password" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
              {error ? <p className="video-portal-login__error" role="alert">{error}</p> : null}
              <button className="video-portal-login__submit" disabled={busy}>{busy ? <><span className="video-portal-login__spinner" /> Signing in…</> : <>Sign in securely <ArrowRight size={17} /></>}</button>
            </form>
            <div className="video-portal-login__secure-note"><ShieldCheck size={15} /> Secure sign-in · Private team workspace</div>
          </div>
          <p className="video-portal-login__copyright">© {new Date().getFullYear()} NIDADS. Internal use only.</p>
        </section>
      </div>
    </main>
  );
}
