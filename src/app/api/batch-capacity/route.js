import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

const DEFAULT_SEATS = 12;
const COUNTER_ID = "project-journey";

async function readOrInitCounter() {
  const existing = await prisma.batchSeatCounter.findUnique({
    where: { id: COUNTER_ID },
    select: { remainingSeats: true },
  });
  if (existing) return existing;

  return prisma.batchSeatCounter.upsert({
    where: { id: COUNTER_ID },
    create: { id: COUNTER_ID, remainingSeats: DEFAULT_SEATS },
    update: {},
    select: { remainingSeats: true },
  });
}

export async function GET() {
  try {
    let counter;
    try {
      counter = await readOrInitCounter();
    } catch (firstErr) {
      // Retry once after 600ms in case Neon Postgres was waking from auto-suspend
      const msg = String(firstErr?.message || "");
      const isConnErr =
        firstErr?.name === "PrismaClientInitializationError" ||
        firstErr?.code === "P1001" ||
        firstErr?.code === "P1002" ||
        msg.includes("Can't reach database server");

      if (!isConnErr) throw firstErr;
      await new Promise((r) => setTimeout(r, 600));
      counter = await readOrInitCounter();
    }

    return NextResponse.json(counter, {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    console.warn(
      "GET /api/batch-capacity DB unavailable, serving fallback:",
      error?.message || error
    );
    return NextResponse.json(
      { remainingSeats: DEFAULT_SEATS, fallback: true },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30",
        },
      }
    );
  }
}
