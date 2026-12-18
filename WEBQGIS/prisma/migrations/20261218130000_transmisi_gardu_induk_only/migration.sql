-- Routes now use the existing GI endpoint columns and foreign keys.
-- Retain historical plant endpoint values, but remove their relational constraints.
ALTER TABLE "transmisi"
DROP CONSTRAINT IF EXISTS "transmisi_pembangkit_asal_id_fkey",
DROP CONSTRAINT IF EXISTS "transmisi_pembangkit_tujuan_id_fkey";
