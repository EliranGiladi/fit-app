-- AlterTable
ALTER TABLE "profiles" ADD COLUMN "target_weight" DOUBLE PRECISION NOT NULL DEFAULT 70;
ALTER TABLE "profiles" ADD COLUMN "target_weight_unit" VARCHAR(4) NOT NULL DEFAULT 'kg';
ALTER TABLE "profiles" ADD COLUMN "weekly_change" DOUBLE PRECISION NOT NULL DEFAULT 0;
ALTER TABLE "profiles" ADD COLUMN "weekly_change_unit" VARCHAR(4) NOT NULL DEFAULT 'kg';
