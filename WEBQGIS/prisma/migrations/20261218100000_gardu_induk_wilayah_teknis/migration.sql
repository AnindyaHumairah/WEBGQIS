ALTER TABLE "kabupaten_kota"
ADD COLUMN "provinsi" VARCHAR(80) NOT NULL DEFAULT 'Aceh';

ALTER TABLE "gardu_induk"
ADD COLUMN "up3" VARCHAR(120),
ADD COLUMN "beban_mw" DECIMAL(10, 2),
ALTER COLUMN "sumber_id" DROP NOT NULL;

INSERT INTO "kabupaten_kota" ("nama", "provinsi")
VALUES
    ('Kabupaten Aceh Barat', 'Aceh'),
    ('Kabupaten Aceh Barat Daya', 'Aceh'),
    ('Kabupaten Aceh Besar', 'Aceh'),
    ('Kabupaten Aceh Jaya', 'Aceh'),
    ('Kabupaten Aceh Selatan', 'Aceh'),
    ('Kabupaten Aceh Singkil', 'Aceh'),
    ('Kabupaten Aceh Tamiang', 'Aceh'),
    ('Kabupaten Aceh Tengah', 'Aceh'),
    ('Kabupaten Aceh Tenggara', 'Aceh'),
    ('Kabupaten Aceh Timur', 'Aceh'),
    ('Kabupaten Aceh Utara', 'Aceh'),
    ('Kabupaten Bener Meriah', 'Aceh'),
    ('Kabupaten Bireuen', 'Aceh'),
    ('Kabupaten Gayo Lues', 'Aceh'),
    ('Kabupaten Nagan Raya', 'Aceh'),
    ('Kabupaten Pidie', 'Aceh'),
    ('Kabupaten Pidie Jaya', 'Aceh'),
    ('Kabupaten Simeulue', 'Aceh'),
    ('Kota Banda Aceh', 'Aceh'),
    ('Kota Langsa', 'Aceh'),
    ('Kota Lhokseumawe', 'Aceh'),
    ('Kota Sabang', 'Aceh'),
    ('Kota Subulussalam', 'Aceh'),
    ('Kabupaten Asahan', 'Sumatera Utara'),
    ('Kabupaten Batu Bara', 'Sumatera Utara'),
    ('Kabupaten Dairi', 'Sumatera Utara'),
    ('Kabupaten Deli Serdang', 'Sumatera Utara'),
    ('Kabupaten Humbang Hasundutan', 'Sumatera Utara'),
    ('Kabupaten Karo', 'Sumatera Utara'),
    ('Kabupaten Labuhanbatu', 'Sumatera Utara'),
    ('Kabupaten Labuhanbatu Selatan', 'Sumatera Utara'),
    ('Kabupaten Labuhanbatu Utara', 'Sumatera Utara'),
    ('Kabupaten Langkat', 'Sumatera Utara'),
    ('Kabupaten Mandailing Natal', 'Sumatera Utara'),
    ('Kabupaten Nias', 'Sumatera Utara'),
    ('Kabupaten Nias Barat', 'Sumatera Utara'),
    ('Kabupaten Nias Selatan', 'Sumatera Utara'),
    ('Kabupaten Nias Utara', 'Sumatera Utara'),
    ('Kabupaten Padang Lawas', 'Sumatera Utara'),
    ('Kabupaten Padang Lawas Utara', 'Sumatera Utara'),
    ('Kabupaten Pakpak Bharat', 'Sumatera Utara'),
    ('Kabupaten Samosir', 'Sumatera Utara'),
    ('Kabupaten Serdang Bedagai', 'Sumatera Utara'),
    ('Kabupaten Simalungun', 'Sumatera Utara'),
    ('Kabupaten Tapanuli Selatan', 'Sumatera Utara'),
    ('Kabupaten Tapanuli Tengah', 'Sumatera Utara'),
    ('Kabupaten Tapanuli Utara', 'Sumatera Utara'),
    ('Kabupaten Toba', 'Sumatera Utara'),
    ('Kota Binjai', 'Sumatera Utara'),
    ('Kota Gunungsitoli', 'Sumatera Utara'),
    ('Kota Medan', 'Sumatera Utara'),
    ('Kota Padangsidimpuan', 'Sumatera Utara'),
    ('Kota Pematangsiantar', 'Sumatera Utara'),
    ('Kota Sibolga', 'Sumatera Utara'),
    ('Kota Tanjungbalai', 'Sumatera Utara'),
    ('Kota Tebing Tinggi', 'Sumatera Utara')
ON CONFLICT ("nama") DO UPDATE
SET "provinsi" = EXCLUDED."provinsi";

CREATE INDEX "kabupaten_kota_provinsi_nama_idx"
ON "kabupaten_kota"("provinsi", "nama");
