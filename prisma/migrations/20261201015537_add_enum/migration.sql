-- CreateEnum
CREATE TYPE "ProductSource" AS ENUM ('MANUAL', 'MEMO_DASHBOARD', 'MEMO_WHATSAPP');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "source" "ProductSource" NOT NULL DEFAULT 'MANUAL';
