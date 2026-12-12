import { NextResponse } from "next/server";
import { checkVideoPortalCredentials, setVideoPortalSession, ensureVideoPortalApi } from "@/lib/video-portal-auth";
import { checkIpRateLimit, recordFormSubmission } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-info";

export async function POST(request) {
  const ip = await getClientIp(request);
  const rate = await checkIpRateLimit(ip, { type: "video_portal_login", limit: 3 });
  if (!rate.allowed) return NextResponse.json({ error: rate.error || "Too many login attempts. Try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfter || 86400) } });
  const body = await request.json().catch(() => ({}));
  const result = checkVideoPortalCredentials(body.username, body.password);
  if (result.missing) return NextResponse.json({ error: "Set VIDEO_PORTAL_USERNAME, VIDEO_PORTAL_PASSWORD, and VIDEO_PORTAL_SESSION_SECRET in the environment." }, { status: 503 });
  if (!result.ok) {
    await recordFormSubmission(ip, { type: "video_portal_login_failed", actor: body.username });
    return NextResponse.json({ error: "Username or password is incorrect." }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  setVideoPortalSession(response);
  return response;
}

export async function DELETE(request) {
  if (!await ensureVideoPortalApi(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set({ name: "video_portal_session", value: "", maxAge: 0, path: "/" });
  response.cookies.set({ name: "video_portal_csrf", value: "", maxAge: 0, path: "/" });
  return response;
}
