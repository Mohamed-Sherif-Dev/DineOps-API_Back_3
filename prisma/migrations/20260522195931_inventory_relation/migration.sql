-- AlterTable
ALTER TABLE "MenuItem" ADD COLUMN     "inventoryItemId" TEXT;

-- AddForeignKey
ALTER TABLE "MenuItem" ADD CONSTRAINT "MenuItem_inventoryItemId_fkey" FOREIGN KEY ("inventoryItemId") REFERENCES "Inventory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
