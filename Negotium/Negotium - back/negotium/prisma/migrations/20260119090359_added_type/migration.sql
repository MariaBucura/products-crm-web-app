/*
  Warnings:

  - Added the required column `type` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Type" AS ENUM ('STRUCTURAL', 'FINISHING', 'PLUMBING', 'ELECTRICAL', 'DOORS_AND_WINDOWS', 'INSULATION', 'TOOLS', 'HVAC', 'KITCHEN_AND_BATHROOM', 'EXTERIOR', 'CHEMICALS', 'SMART_PRODUCTS');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "type" "Type" NOT NULL;
