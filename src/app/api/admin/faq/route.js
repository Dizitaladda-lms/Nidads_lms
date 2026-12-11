import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { ensureAdminApi } from "@/lib/auth";
import { recordAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/request-info";
import { getHomeFaqsFresh, saveHomeFaqs } from "@/lib/home-faqs";

export async function GET(request) {
  const session = await ensureAdminApi(request, { requireCsrf: false });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const faqs = await getHomeFaqsFresh();
  return NextResponse.json({ faqs });
}

export async function PUT(request) {
  const session = await ensureAdminApi(request, { requireCsrf: true });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => null);
    const items = body?.faqs;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "At least one FAQ item is required." },
        { status: 400 }
      );
    }

    const cleaned = [];
    for (let i = 0; i < items.length; i++) {
      const q = typeof items[i]?.question === "string" ? items[i].question.trim() : "";
      const a = typeof items[i]?.answer === "string" ? items[i].answer.trim() : "";
      if (!q || !a) {
        return NextResponse.json(
          { error: `FAQ #${i + 1} must have both a question and an answer.` },
          { status: 400 }
        );
      }
      cleaned.push({ question: q, answer: a });
    }

    const saved = await saveHomeFaqs(cleaned);

    try {
      revalidateTag("home-faqs");
      revalidatePath("/");
    } catch (revalErr) {
      console.warn("Revalidation warning after FAQ save:", revalErr?.message || revalErr);
    }

    try {
      const ip = await getClientIp(request);
      await recordAudit("home.faq.update", {
        entity: "HomeFaq",
        actor: session.sub,
        ip,
        metadata: { count: saved.length },
      });
    } catch (auditErr) {
      console.warn("Audit log failed for home.faq.update:", auditErr?.message || auditErr);
    }

    return NextResponse.json({ ok: true, faqs: saved });
  } catch (error) {
    console.error("PUT /api/admin/faq failed:", error);
    return NextResponse.json(
      { error: error?.message || "Unable to save FAQs." },
      { status: 500 }
    );
  }
}
