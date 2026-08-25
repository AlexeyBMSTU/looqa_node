/*
  Warnings:

  - You are about to drop the column `is_signed` on the `projects` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "projects" DROP COLUMN "is_signed",
ADD COLUMN     "status_signed" TEXT NOT NULL DEFAULT 'none';
