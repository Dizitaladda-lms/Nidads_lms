import { unstable_cache } from "next/cache";
import { DEFAULT_HOME_FAQS } from "@/data/homeFaqs";
import prisma from "@/lib/prisma";

export { DEFAULT_HOME_FAQS } from "@/data/homeFaqs";

export async function ensureHomeFaqTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "HomeFaq" (
      "id" SERIAL PRIMARY KEY,
      "question" TEXT NOT NULL,
      "answer" TEXT NOT NULL,
      "sortOrder" INTEGER NOT NULL DEFAULT 0,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

const fetchHomeFaqsFromDb = unstable_cache(
  async () => {
    try {
      const rows = await prisma.homeFaq.findMany({
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      });
      if (!rows || rows.length === 0) {
        return DEFAULT_HOME_FAQS;
      }
      return rows.map((row, idx) => ({
        id: idx + 1,
        question: row.question,
        answer: row.answer,
      }));
    } catch (error) {
      console.warn("getHomeFaqs fallback to defaults:", error?.message || error);
      return DEFAULT_HOME_FAQS;
    }
  },
  ["home-faqs"],
  { tags: ["home-faqs"], revalidate: 3600 }
);

export async function getHomeFaqs() {
  return fetchHomeFaqsFromDb();
}

export async function getHomeFaqsFresh() {
  try {
    const rows = await prisma.homeFaq.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    if (!rows || rows.length === 0) {
      return DEFAULT_HOME_FAQS;
    }
    return rows.map((row, idx) => ({
      id: idx + 1,
      question: row.question,
      answer: row.answer,
    }));
  } catch (error) {
    console.warn("getHomeFaqsFresh fallback to defaults:", error?.message || error);
    return DEFAULT_HOME_FAQS;
  }
}

export async function saveHomeFaqs(items) {
  await ensureHomeFaqTable();

  const cleaned = items.map((item, index) => ({
    question: String(item.question || "").trim(),
    answer: String(item.answer || "").trim(),
    sortOrder: index + 1,
  }));

  await prisma.$transaction(async (tx) => {
    await tx.homeFaq.deleteMany();
    if (cleaned.length > 0) {
      await tx.homeFaq.createMany({
        data: cleaned,
      });
    }
  });

  return cleaned.map((item, idx) => ({
    id: idx + 1,
    question: item.question,
    answer: item.answer,
  }));
}
