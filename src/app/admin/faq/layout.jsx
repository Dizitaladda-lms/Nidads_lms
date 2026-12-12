import AdminLayout from "@/components/AdminLayout";
import { requireAdminUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Home FAQs | Admin",
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noimageindex: true } },
  other: { googlebot: "noindex, nofollow, noarchive", bingbot: "noindex, nofollow, noarchive" },
};

export default async function FaqAdminLayout({ children }) {
  await requireAdminUser();
  return <AdminLayout>{children}</AdminLayout>;
}
