/*
  Warnings:

  - You are about to drop the column `adaos` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `productionCost` on the `Product` table. All the data in the column will be lost.
  - Added the required column `costPrice` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `markup` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "adaos",
DROP COLUMN "productionCost",
ADD COLUMN     "costPrice" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "markup" DOUBLE PRECISION NOT NULL;
