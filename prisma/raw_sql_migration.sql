-- Drop table and enum if they exist (for a clean slate)
DROP TABLE IF EXISTS "CashTransaction" CASCADE;
DROP TYPE IF EXISTS "CashTransactionStatus";

-- CreateEnum
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'cashtransactionstatus') THEN
    CREATE TYPE "CashTransactionStatus" AS ENUM ('held_by_driver', 'transferred_to_admin', 'cancelled', 'refunded');
  END IF;
END $$;

-- CreateTable
CREATE TABLE "CashTransaction" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "orderId" TEXT NOT NULL,
    "driverId" UUID NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,
    "status" "CashTransactionStatus" NOT NULL,
    "paymentTime" TIMESTAMPTZ(6),
    "transferTime" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CashTransaction_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CashTransaction" ADD CONSTRAINT "CashTransaction_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CashTransaction" ADD CONSTRAINT "CashTransaction_driverId_fkey" FOREIGN KEY ("driverId") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- CreateIndex
CREATE INDEX "CashTransaction_orderId_idx" ON "CashTransaction"("orderId");
CREATE INDEX "CashTransaction_driverId_idx" ON "CashTransaction"("driverId");
CREATE INDEX "CashTransaction_status_idx" ON "CashTransaction"("status");
CREATE INDEX "CashTransaction_created_at_idx" ON "CashTransaction"("created_at");
