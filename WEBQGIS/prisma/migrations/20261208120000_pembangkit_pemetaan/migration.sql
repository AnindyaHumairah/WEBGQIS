CREATE TYPE "KelompokSimbolPembangkit" AS ENUM ('KIT_INTERKONEKSI_TRANSMISI', 'PLTD', 'EBT');

CREATE TYPE "StatusRencanaPembangkit" AS ENUM ('DIUSULKAN', 'STUDI_KELAYAKAN', 'PERSIAPAN', 'KONSTRUKSI', 'DITUNDA');

ALTER TABLE "pembangkit"
ADD COLUMN "operator" VARCHAR(150),
ADD COLUMN "kelompok_simbol" "KelompokSimbolPembangkit",
ADD COLUMN "tegangan_id" INTEGER,
ADD COLUMN "kapasitas_rencana" DECIMAL(10,2),
ADD COLUMN "target_cod" INTEGER,
ADD COLUMN "progress_pembangunan" INTEGER,
ADD COLUMN "status_rencana" "StatusRencanaPembangkit";

CREATE INDEX "pembangkit_tegangan_id_idx" ON "pembangkit"("tegangan_id");

ALTER TABLE "pembangkit"
ADD CONSTRAINT "pembangkit_tegangan_id_fkey"
FOREIGN KEY ("tegangan_id") REFERENCES "kategori_tegangan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

INSERT INTO "jenis_pembangkit" ("nama", "aktif")
VALUES ('PLTMG', TRUE), ('PLTM', TRUE), ('Lainnya', TRUE)
ON CONFLICT ("nama") DO UPDATE SET "aktif" = EXCLUDED."aktif";

INSERT INTO "status_aset" ("nama", "aktif")
VALUES ('Standby', TRUE), ('Isolated', TRUE), ('Rencana', TRUE)
ON CONFLICT ("nama") DO UPDATE SET "aktif" = EXCLUDED."aktif";
