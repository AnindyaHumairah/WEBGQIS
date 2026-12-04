ALTER TABLE "pengguna"
ADD COLUMN "email_terverifikasi_pada" TIMESTAMP(3);

-- Preserve access for accounts that existed before email verification was introduced.
UPDATE "pengguna"
SET "email_terverifikasi_pada" = CURRENT_TIMESTAMP
WHERE "email_terverifikasi_pada" IS NULL;
