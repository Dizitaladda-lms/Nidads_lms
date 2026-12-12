import AdminLayout from "@/components/AdminLayout";
import { requireAdminUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: {
    default: "Blog Admin",
    template: "%s | Blog Admin",
  },
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false, noimageindex: true } },
  other: { googlebot: "noindex, nofollow, noarchive", bingbot: "noindex, nofollow, noarchive" },
};

export default async function BlogAdminLayout({ children }) {
  await requireAdminUser();
  return <AdminLayout>{children}</AdminLayout>;
}
