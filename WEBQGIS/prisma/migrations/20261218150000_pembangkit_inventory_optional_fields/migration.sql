-- Keep existing values and relations, while allowing new inventory entries
-- to omit legacy classification, status, and source-data fields.
ALTER TABLE "pembangkit"
  ALTER COLUMN "jenis_id" DROP NOT NULL,
  ALTER COLUMN "kabupaten_kota_id" DROP NOT NULL,
  ALTER COLUMN "status_id" DROP NOT NULL,
  ALTER COLUMN "sumber_id" DROP NOT NULL;
