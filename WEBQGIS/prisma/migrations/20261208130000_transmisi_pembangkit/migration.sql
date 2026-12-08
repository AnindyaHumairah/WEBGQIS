ALTER TABLE "transmisi"
ADD COLUMN "pembangkit_asal_id" INTEGER,
ADD COLUMN "pembangkit_tujuan_id" INTEGER;

CREATE INDEX "transmisi_pembangkit_asal_id_idx" ON "transmisi"("pembangkit_asal_id");
CREATE INDEX "transmisi_pembangkit_tujuan_id_idx" ON "transmisi"("pembangkit_tujuan_id");

ALTER TABLE "transmisi"
ADD CONSTRAINT "transmisi_pembangkit_asal_id_fkey"
FOREIGN KEY ("pembangkit_asal_id") REFERENCES "pembangkit"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "transmisi"
ADD CONSTRAINT "transmisi_pembangkit_tujuan_id_fkey"
FOREIGN KEY ("pembangkit_tujuan_id") REFERENCES "pembangkit"("id") ON DELETE SET NULL ON UPDATE CASCADE;
