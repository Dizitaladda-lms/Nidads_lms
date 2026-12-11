import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const counter = await prisma.batchSeatCounter.upsert({
      where: { id: "project-journey" },
      create: { id: "project-journey", remainingSeats: 12 },
      update: {},
      select: { remainingSeats: true },
    });

    return NextResponse.json(counter, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    console.error("GET /api/batch-capacity failed", error);
    return NextResponse.json(
      { error: "Unable to load batch availability" },
      { status: 500 }
    );
  }
}
