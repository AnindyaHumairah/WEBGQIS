-- CreateEnum
CREATE TYPE "RoleName" AS ENUM ('ADMIN', 'PETUGAS', 'VIEWER');

-- CreateEnum
CREATE TYPE "JenisAset" AS ENUM ('GARDU_INDUK', 'PEMBANGKIT', 'TRANSMISI');

-- CreateEnum
CREATE TYPE "StatusPermintaan" AS ENUM ('MENUNGGU', 'DISETUJUI', 'DITOLAK', 'DIBATALKAN');

-- CreateTable
CREATE TABLE "peran" (
    "id" SERIAL NOT NULL,
    "nama" "RoleName" NOT NULL,

    CONSTRAINT "peran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pengguna" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(150) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "identitas_login" VARCHAR(100),
    "sandi_hash" VARCHAR(255) NOT NULL,
    "peran_id" INTEGER NOT NULL,
    "aktif" BOOLEAN NOT NULL DEFAULT true,
    "wajib_ganti_sandi" BOOLEAN NOT NULL DEFAULT false,
    "login_terakhir_pada" TIMESTAMP(3),
    "dibuat_pada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pengguna_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "password_reset_tokens" (
    "id" SERIAL NOT NULL,
    "pengguna_id" INTEGER NOT NULL,
    "token_hash" VARCHAR(255) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "used_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "password_reset_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kabupaten_kota" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(100) NOT NULL,

    CONSTRAINT "kabupaten_kota_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "batas_wilayah" (
    "id" SERIAL NOT NULL,
    "kabupaten_kota_id" INTEGER NOT NULL,
    "geometri" JSONB NOT NULL,

    CONSTRAINT "batas_wilayah_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "jenis_pembangkit" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(80) NOT NULL,
    "aktif" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "jenis_pembangkit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kategori_tegangan" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(60) NOT NULL,
    "aktif" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "kategori_tegangan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "status_aset" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(60) NOT NULL,
    "aktif" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "status_aset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sumber_data" (
    "id" SERIAL NOT NULL,
    "nama_sumber" VARCHAR(200) NOT NULL,
    "tanggal_data" DATE NOT NULL,

    CONSTRAINT "sumber_data_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gardu_induk" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(150) NOT NULL,
    "kode_aset" VARCHAR(60),
    "kabupaten_kota_id" INTEGER NOT NULL,
    "keterangan_lokasi" TEXT,
    "latitude" DECIMAL(10,7) NOT NULL,
    "longitude" DECIMAL(10,7) NOT NULL,
    "tegangan_id" INTEGER,
    "kapasitas" DECIMAL(10,2),
    "jumlah_transformator" INTEGER,
    "status_id" INTEGER NOT NULL,
    "sumber_id" INTEGER NOT NULL,
    "diperbarui_oleh_id" INTEGER,
    "dibuat_pada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMP(3) NOT NULL,
    "dihapus_pada" TIMESTAMP(3),

    CONSTRAINT "gardu_induk_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pembangkit" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(150) NOT NULL,
    "kode_aset" VARCHAR(60),
    "jenis_id" INTEGER NOT NULL,
    "kabupaten_kota_id" INTEGER NOT NULL,
    "keterangan_lokasi" TEXT,
    "latitude" DECIMAL(10,7) NOT NULL,
    "longitude" DECIMAL(10,7) NOT NULL,
    "kapasitas_terpasang" DECIMAL(10,2),
    "jumlah_unit" INTEGER,
    "tahun_operasi" INTEGER,
    "status_id" INTEGER NOT NULL,
    "sumber_id" INTEGER NOT NULL,
    "diperbarui_oleh_id" INTEGER,
    "dibuat_pada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMP(3) NOT NULL,
    "dihapus_pada" TIMESTAMP(3),

    CONSTRAINT "pembangkit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transmisi" (
    "id" SERIAL NOT NULL,
    "nama_atau_identitas" VARCHAR(180) NOT NULL,
    "kode_aset" VARCHAR(60),
    "gi_asal_id" INTEGER,
    "gi_tujuan_id" INTEGER,
    "tegangan_id" INTEGER,
    "panjang_jalur" DECIMAL(10,2),
    "jumlah_sirkit" INTEGER,
    "status_id" INTEGER,
    "geometri" JSONB NOT NULL,
    "sumber_id" INTEGER NOT NULL,
    "diperbarui_oleh_id" INTEGER,
    "dibuat_pada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMP(3) NOT NULL,
    "dihapus_pada" TIMESTAMP(3),

    CONSTRAINT "transmisi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dokumen_pendukung" (
    "id" SERIAL NOT NULL,
    "jenis_aset" "JenisAset" NOT NULL,
    "aset_id" INTEGER NOT NULL,
    "nama_berkas" VARCHAR(255) NOT NULL,
    "path" VARCHAR(500) NOT NULL,
    "boleh_ditampilkan_viewer" BOOLEAN NOT NULL DEFAULT false,
    "dibuat_pada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dokumen_pendukung_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_log" (
    "id" SERIAL NOT NULL,
    "pengguna_id" INTEGER,
    "aksi" VARCHAR(50) NOT NULL,
    "entitas" VARCHAR(60) NOT NULL,
    "entitas_id" INTEGER,
    "nilai_lama" JSONB,
    "nilai_baru" JSONB,
    "ip_address" VARCHAR(45),
    "waktu" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_log_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pengaturan" (
    "kunci" VARCHAR(100) NOT NULL,
    "nilai" TEXT,
    "kelompok" VARCHAR(50) NOT NULL,

    CONSTRAINT "pengaturan_pkey" PRIMARY KEY ("kunci")
);

-- CreateTable
CREATE TABLE "penugasan_petugas" (
    "id" SERIAL NOT NULL,
    "pengguna_id" INTEGER NOT NULL,
    "cakupan" JSONB NOT NULL,

    CONSTRAINT "penugasan_petugas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "permintaan_perubahan" (
    "id" SERIAL NOT NULL,
    "pengaju_id" INTEGER NOT NULL,
    "status" "StatusPermintaan" NOT NULL DEFAULT 'MENUNGGU',
    "payload" JSONB NOT NULL,
    "dibuat_pada" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "diperbarui_pada" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "permintaan_perubahan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "peran_nama_key" ON "peran"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "pengguna_email_key" ON "pengguna"("email");

-- CreateIndex
CREATE UNIQUE INDEX "pengguna_identitas_login_key" ON "pengguna"("identitas_login");

-- CreateIndex
CREATE INDEX "pengguna_peran_id_idx" ON "pengguna"("peran_id");

-- CreateIndex
CREATE UNIQUE INDEX "password_reset_tokens_token_hash_key" ON "password_reset_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "password_reset_tokens_pengguna_id_idx" ON "password_reset_tokens"("pengguna_id");

-- CreateIndex
CREATE INDEX "password_reset_tokens_expires_at_idx" ON "password_reset_tokens"("expires_at");

-- CreateIndex
CREATE UNIQUE INDEX "kabupaten_kota_nama_key" ON "kabupaten_kota"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "batas_wilayah_kabupaten_kota_id_key" ON "batas_wilayah"("kabupaten_kota_id");

-- CreateIndex
CREATE UNIQUE INDEX "jenis_pembangkit_nama_key" ON "jenis_pembangkit"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "kategori_tegangan_nama_key" ON "kategori_tegangan"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "status_aset_nama_key" ON "status_aset"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "gardu_induk_kode_aset_key" ON "gardu_induk"("kode_aset");

-- CreateIndex
CREATE INDEX "gardu_induk_kabupaten_kota_id_idx" ON "gardu_induk"("kabupaten_kota_id");

-- CreateIndex
CREATE INDEX "gardu_induk_status_id_idx" ON "gardu_induk"("status_id");

-- CreateIndex
CREATE UNIQUE INDEX "pembangkit_kode_aset_key" ON "pembangkit"("kode_aset");

-- CreateIndex
CREATE INDEX "pembangkit_jenis_id_idx" ON "pembangkit"("jenis_id");

-- CreateIndex
CREATE INDEX "pembangkit_kabupaten_kota_id_idx" ON "pembangkit"("kabupaten_kota_id");

-- CreateIndex
CREATE INDEX "pembangkit_status_id_idx" ON "pembangkit"("status_id");

-- CreateIndex
CREATE UNIQUE INDEX "transmisi_kode_aset_key" ON "transmisi"("kode_aset");

-- CreateIndex
CREATE INDEX "transmisi_gi_asal_id_idx" ON "transmisi"("gi_asal_id");

-- CreateIndex
CREATE INDEX "transmisi_gi_tujuan_id_idx" ON "transmisi"("gi_tujuan_id");

-- CreateIndex
CREATE INDEX "transmisi_tegangan_id_idx" ON "transmisi"("tegangan_id");

-- CreateIndex
CREATE INDEX "dokumen_pendukung_jenis_aset_aset_id_idx" ON "dokumen_pendukung"("jenis_aset", "aset_id");

-- CreateIndex
CREATE INDEX "audit_log_pengguna_id_idx" ON "audit_log"("pengguna_id");

-- CreateIndex
CREATE INDEX "audit_log_waktu_idx" ON "audit_log"("waktu");

-- CreateIndex
CREATE INDEX "audit_log_entitas_entitas_id_idx" ON "audit_log"("entitas", "entitas_id");

-- CreateIndex
CREATE INDEX "penugasan_petugas_pengguna_id_idx" ON "penugasan_petugas"("pengguna_id");

-- CreateIndex
CREATE INDEX "permintaan_perubahan_pengaju_id_idx" ON "permintaan_perubahan"("pengaju_id");

-- CreateIndex
CREATE INDEX "permintaan_perubahan_status_idx" ON "permintaan_perubahan"("status");

-- AddForeignKey
ALTER TABLE "pengguna" ADD CONSTRAINT "pengguna_peran_id_fkey" FOREIGN KEY ("peran_id") REFERENCES "peran"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_pengguna_id_fkey" FOREIGN KEY ("pengguna_id") REFERENCES "pengguna"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "batas_wilayah" ADD CONSTRAINT "batas_wilayah_kabupaten_kota_id_fkey" FOREIGN KEY ("kabupaten_kota_id") REFERENCES "kabupaten_kota"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gardu_induk" ADD CONSTRAINT "gardu_induk_kabupaten_kota_id_fkey" FOREIGN KEY ("kabupaten_kota_id") REFERENCES "kabupaten_kota"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gardu_induk" ADD CONSTRAINT "gardu_induk_tegangan_id_fkey" FOREIGN KEY ("tegangan_id") REFERENCES "kategori_tegangan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gardu_induk" ADD CONSTRAINT "gardu_induk_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "status_aset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gardu_induk" ADD CONSTRAINT "gardu_induk_sumber_id_fkey" FOREIGN KEY ("sumber_id") REFERENCES "sumber_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gardu_induk" ADD CONSTRAINT "gardu_induk_diperbarui_oleh_id_fkey" FOREIGN KEY ("diperbarui_oleh_id") REFERENCES "pengguna"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembangkit" ADD CONSTRAINT "pembangkit_jenis_id_fkey" FOREIGN KEY ("jenis_id") REFERENCES "jenis_pembangkit"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembangkit" ADD CONSTRAINT "pembangkit_kabupaten_kota_id_fkey" FOREIGN KEY ("kabupaten_kota_id") REFERENCES "kabupaten_kota"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembangkit" ADD CONSTRAINT "pembangkit_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "status_aset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembangkit" ADD CONSTRAINT "pembangkit_sumber_id_fkey" FOREIGN KEY ("sumber_id") REFERENCES "sumber_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembangkit" ADD CONSTRAINT "pembangkit_diperbarui_oleh_id_fkey" FOREIGN KEY ("diperbarui_oleh_id") REFERENCES "pengguna"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transmisi" ADD CONSTRAINT "transmisi_gi_asal_id_fkey" FOREIGN KEY ("gi_asal_id") REFERENCES "gardu_induk"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transmisi" ADD CONSTRAINT "transmisi_gi_tujuan_id_fkey" FOREIGN KEY ("gi_tujuan_id") REFERENCES "gardu_induk"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transmisi" ADD CONSTRAINT "transmisi_tegangan_id_fkey" FOREIGN KEY ("tegangan_id") REFERENCES "kategori_tegangan"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transmisi" ADD CONSTRAINT "transmisi_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "status_aset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transmisi" ADD CONSTRAINT "transmisi_sumber_id_fkey" FOREIGN KEY ("sumber_id") REFERENCES "sumber_data"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transmisi" ADD CONSTRAINT "transmisi_diperbarui_oleh_id_fkey" FOREIGN KEY ("diperbarui_oleh_id") REFERENCES "pengguna"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_log" ADD CONSTRAINT "audit_log_pengguna_id_fkey" FOREIGN KEY ("pengguna_id") REFERENCES "pengguna"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "penugasan_petugas" ADD CONSTRAINT "penugasan_petugas_pengguna_id_fkey" FOREIGN KEY ("pengguna_id") REFERENCES "pengguna"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "permintaan_perubahan" ADD CONSTRAINT "permintaan_perubahan_pengaju_id_fkey" FOREIGN KEY ("pengaju_id") REFERENCES "pengguna"("id") ON DELETE CASCADE ON UPDATE CASCADE;
