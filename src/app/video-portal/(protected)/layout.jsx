import { requireVideoPortalUser } from "@/lib/video-portal-auth";
import AdminLogoutButton from "@/components/AdminLogoutButton";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noimageindex: true } }, other: { googlebot: "noindex, nofollow, noarchive", bingbot: "noindex, nofollow, noarchive" } };

export default async function VideoPortalLayout({ children }) {
  await requireVideoPortalUser();
  return <div className="video-portal-shell"><header><strong>NIDADS Video Portal</strong><AdminLogoutButton endpoint="/api/video-portal/session" redirectTo="/video-portal/login" csrfCookie="video_portal_csrf" /></header><main>{children}</main></div>;
}
