BEGIN;

INSERT INTO "peran" ("nama")
VALUES ('PETUGAS')
ON CONFLICT ("nama") DO NOTHING;

UPDATE "pengguna" AS pengguna
SET "peran_id" = petugas."id"
FROM "peran" AS viewer, "peran" AS petugas
WHERE pengguna."peran_id" = viewer."id"
  AND viewer."nama" = 'VIEWER'
  AND petugas."nama" = 'PETUGAS';

DELETE FROM "peran" WHERE "nama" = 'VIEWER';

CREATE TYPE "RoleName_new" AS ENUM ('ADMIN', 'PETUGAS');

ALTER TABLE "peran"
ALTER COLUMN "nama" TYPE "RoleName_new"
USING ("nama"::text::"RoleName_new");

DROP TYPE "RoleName";
ALTER TYPE "RoleName_new" RENAME TO "RoleName";

COMMIT;
