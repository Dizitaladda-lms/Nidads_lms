import VideoPortalLogin from "@/components/VideoPortalLogin";
import { getVideoPortalSession } from "@/lib/video-portal-auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata = { title: "Video Portal Login", robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noimageindex: true } }, other: { googlebot: "noindex, nofollow, noarchive", bingbot: "noindex, nofollow, noarchive" } };

export default async function VideoPortalLoginPage() {
  if (await getVideoPortalSession()) redirect("/video-portal");
  return <VideoPortalLogin />;
}
