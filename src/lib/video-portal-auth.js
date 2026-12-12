import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "node:crypto";

const SESSION_COOKIE = "video_portal_session";
const CSRF_COOKIE = "video_portal_csrf";
const TTL_MS = 1000 * 60 * 60 * 12;
const clean = (value) => typeof value === "string" ? value.trim() : "";
const secret = () => clean(process.env.VIDEO_PORTAL_SESSION_SECRET || "");
const csrfCookie = async () => (await cookies()).get(CSRF_COOKIE)?.value;

function sign(encoded) { return crypto.createHmac("sha256", secret()).update(encoded).digest("hex"); }
function safeEqual(a, b) {
  const left = Buffer.from(String(a)); const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

export function checkVideoPortalCredentials(username, password) {
  const expectedUser = clean(process.env.VIDEO_PORTAL_USERNAME);
  const expectedPass = typeof process.env.VIDEO_PORTAL_PASSWORD === "string" ? process.env.VIDEO_PORTAL_PASSWORD : "";
  if (!expectedUser || !expectedPass || !secret()) return { ok: false, missing: true };
  return { ok: safeEqual(clean(username).toLowerCase(), expectedUser.toLowerCase()) && safeEqual(password, expectedPass) };
}

export function setVideoPortalSession(response) {
  const csrf = crypto.randomBytes(32).toString("hex");
  const encoded = Buffer.from(JSON.stringify({ sub: process.env.VIDEO_PORTAL_USERNAME, exp: Date.now() + TTL_MS, csrf })).toString("base64url");
  response.cookies.set({ name: SESSION_COOKIE, value: `${encoded}.${sign(encoded)}`, httpOnly: true, sameSite: "lax", maxAge: TTL_MS / 1000, secure: process.env.NODE_ENV === "production", path: "/" });
  response.cookies.set({ name: CSRF_COOKIE, value: csrf, httpOnly: false, sameSite: "lax", maxAge: TTL_MS / 1000, secure: process.env.NODE_ENV === "production", path: "/" });
}

export async function getVideoPortalSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const [encoded, signature] = token.split(".");
    if (!encoded || !signature || !secret() || !safeEqual(signature, sign(encoded))) return null;
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    return payload.exp > Date.now() ? payload : null;
  } catch { return null; }
}

export async function requireVideoPortalUser() {
  if (!await getVideoPortalSession()) redirect("/video-portal/login");
}

export async function ensureVideoPortalApi(request, { requireCsrf = true } = {}) {
  const session = await getVideoPortalSession();
  if (!session) return null;
  if (!requireCsrf) return session;
  const header = request?.headers?.get?.("x-csrf-token");
  const cookie = await csrfCookie();
  return header && cookie && header === cookie && cookie === session.csrf ? session : null;
}
