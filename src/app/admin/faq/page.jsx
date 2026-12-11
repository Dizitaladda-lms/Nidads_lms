import AdminFaqManager from "@/components/AdminFaqManager";
import { DEFAULT_HOME_FAQS, getHomeFaqsFresh } from "@/lib/home-faqs";

export default async function AdminFaqPage() {
  const initialFaqs = await getHomeFaqsFresh();

  return (
    <AdminFaqManager
      initialFaqs={initialFaqs}
      defaultFaqs={DEFAULT_HOME_FAQS}
    />
  );
}
