CREATE TYPE "status_akun" AS ENUM ('PENDING', 'AKTIF', 'NONAKTIF');

ALTER TABLE "pengguna"
  ADD COLUMN "status_akun" "status_akun" NOT NULL DEFAULT 'AKTIF',
  ADD COLUMN "dihapus_pada" TIMESTAMP(3);

UPDATE "pengguna"
SET "status_akun" = CASE WHEN "aktif" THEN 'AKTIF'::"status_akun" ELSE 'NONAKTIF'::"status_akun" END;

DO $$
DECLARE
  account RECORD;
  base_username TEXT;
  candidate TEXT;
  suffix INTEGER;
BEGIN
  FOR account IN
    SELECT "id", "nama"
    FROM "pengguna"
    WHERE "identitas_login" IS NULL OR btrim("identitas_login") = ''
    ORDER BY "id"
  LOOP
    base_username := regexp_replace(lower(account."nama"), '[^a-z0-9]', '', 'g');
    IF base_username = '' THEN
      base_username := 'petugas';
    END IF;
    base_username := left(base_username, 90);
    candidate := base_username;
    suffix := 2;

    WHILE EXISTS (SELECT 1 FROM "pengguna" WHERE "identitas_login" = candidate) LOOP
      candidate := left(base_username, 100 - length(suffix::TEXT)) || suffix::TEXT;
      suffix := suffix + 1;
    END LOOP;

    UPDATE "pengguna"
    SET "identitas_login" = candidate
    WHERE "id" = account."id";
  END LOOP;
END $$;

ALTER TABLE "pengguna"
  ALTER COLUMN "identitas_login" SET NOT NULL;

CREATE INDEX "pengguna_dihapus_pada_idx" ON "pengguna"("dihapus_pada");
