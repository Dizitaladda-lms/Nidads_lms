CREATE TABLE "BatchSeatCounter" (
    "id" TEXT NOT NULL,
    "remainingSeats" INTEGER NOT NULL DEFAULT 12,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "BatchSeatCounter_pkey" PRIMARY KEY ("id")
);
