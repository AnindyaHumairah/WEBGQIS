-- Sync gardu_induk foreign key with Prisma schema
ALTER TABLE "gardu_induk"
DROP CONSTRAINT "gardu_induk_sumber_id_fkey";

ALTER TABLE "gardu_induk"
ADD CONSTRAINT "gardu_induk_sumber_id_fkey"
FOREIGN KEY ("sumber_id")
REFERENCES "sumber_data"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;

-- Remove index that is no longer defined in Prisma schema
DROP INDEX "pengguna_dihapus_pada_idx";