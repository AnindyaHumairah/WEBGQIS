# 01 — Spesifikasi Entitas dan Atribut (Model Data Konseptual)

Dokumen ini merinci seluruh **16 entitas konseptual** **ACEH POWER MAP** sebagaimana ditetapkan dalam kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §3 dan diagram [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md).

> **Peringatan Skema Konseptual (PDF §4, §12, §13):**
> 1. PDF §4 menyatakan bahwa daftar atribut merupakan *"rancangan awal dan perlu disesuaikan dengan format data resmi dari pihak PLN"*.
> 2. PDF §12 menegaskan bahwa format dan atribut resmi GI, Pembangkit, Transmisi, kode aset yang boleh digunakan, serta atribut yang boleh ditampilkan kepada Viewer **wajib dikonfirmasi kepada PT PLN (Persero) UID Aceh** sebelum pengembangan modul data diselesaikan.
> 3. Seluruh nama tabel/kolom dan perkiraan tipe data **MySQL** di bawah berstatus **[ASUMSI]** untuk mendukung desain teknis awal dan diselaraskan 100% dengan `../11-diagrams/erd/erd-01-utama.mmd`.

---

## 1. Ringkasan 16 Entitas & Kepemilikan Data

| No | Nama Entitas Konseptual | Kelompok | Kepemilikan Data (*Data Owner / Pengelola*) | Sumber PDF | Status |
|---|---|---|---|---|---|
| 1 | `PENGGUNA` | Autentikasi & Akses | **Admin** (kelola akun & role) | §3.1, §5, §8 | **[TERKONFIRMASI]** (skema: **[ASUMSI]**) |
| 2 | `PERAN` | Autentikasi & Akses | **Sistem / Developer** (3 peran tetap: Admin, Petugas, Viewer) | §3 | **[TERKONFIRMASI]** |
| 3 | `GARDU_INDUK` | Aset Infrastruktur | **Admin** & **Petugas** (sesuai penugasan **[TBD]**) | §4.1, §5 | **[USULAN]** (atribut final: **[TBD]**) |
| 4 | `PEMBANGKIT` | Aset Infrastruktur | **Admin** & **Petugas** (sesuai penugasan **[TBD]**) | §4.2, §5 | **[USULAN]** (atribut final: **[TBD]**) |
| 5 | `TRANSMISI` | Aset Infrastruktur | **Admin** & **Petugas** (sesuai penugasan **[TBD]**) | §4.3, §5 | **[USULAN]** (atribut final: **[TBD]**) |
| 6 | `KABUPATEN_KOTA` | Referensi Wilayah | **Admin / Data Referensi Resmi** (23 kab/kota Aceh) | §4.1, §4.2, §7.1 | **[TERKONFIRMASI]** (skema: **[ASUMSI]**) |
| 7 | `BATAS_WILAYAH` | Referensi Spasial | **Admin / Data Spasial Resmi** (batas administrasi Aceh) | §5, §8, §11.1 | **[TERKONFIRMASI]** (sumber batas: **[TBD]**) |
| 8 | `JENIS_PEMBANGKIT` | Master Kategori | **Admin** (melalui Konfigurasi Sistem `FR-CFG-004`) | §4.2, §8 | **[TERKONFIRMASI]** (daftar nilai: **[TBD]**) |
| 9 | `KATEGORI_TEGANGAN` | Master Kategori | **Admin** (melalui Konfigurasi Sistem `FR-CFG-004`) | §4.1, §4.3, §8 | **[TERKONFIRMASI]** (daftar nilai: **[TBD]**) |
| 10 | `STATUS_ASET` | Master Kategori | **Admin** (melalui Konfigurasi Sistem `FR-CFG-004`) | §4.1–§4.3, §8 | **[TERKONFIRMASI]** (daftar nilai: **[TBD]**) |
| 11 | `DOKUMEN_PENDUKUNG` | Lampiran Aset | **Admin** & **Petugas** (jika diizinkan **[TBD]**) | §4.1–§4.3, §10 | **[USULAN]** (format & visibilitas: **[TBD]**) |
| 12 | `SUMBER_DATA` | Tata Kelola Data | **Admin** & **Petugas** (saat input/verifikasi sumber data) | §1, §10 | **[TERKONFIRMASI]** (skema: **[ASUMSI]**) |
| 13 | `AUDIT_LOG` | Audit & Aktivitas | **Sistem** (tulis otomatis, *append-only*); dibaca **Admin** | §6.1, §7.1, §11.2 | **[TERKONFIRMASI]** (nilai lama/baru P2: **[USULAN]**) |
| 14 | `PENGATURAN` | Konfigurasi Sistem | **Admin** (hanya parameter aman via web; wewenang final **[TBD]**) | §8, §12 | **[TERKONFIRMASI]** (skema: **[ASUMSI]**) |
| 15 | `PENUGASAN_PETUGAS` | Tata Kelola Akses | **Admin** (menetapkan cakupan tugas Petugas) | §3.2, §6.2, §9 | **[TBD]** |
| 16 | `PERMINTAAN_PERUBAHAN` | Alur Persetujuan (P2) | Diajukan **Petugas**, diputuskan **Admin** | §6.2, §11.2, §12 | **[TBD]** (Fase 2 / P2) |

---

## 2. Spesifikasi Rinci per Entitas

> **Catatan Konvensi Kolom Tabel:**
> - **Wajib / Opsional:** `Wajib` berarti `NOT NULL` pada saat simpan; `Opsional` berarti boleh `NULL` (selaras frasa *"jika tersedia"* / *"jika diizinkan"* pada PDF §4).
> - **Tipe Data MySQL `[ASUMSI]`:** perkiraan tipe data untuk MySQL 8.0+ (`utf8mb4`).
> - **Perluasan Implementasi `[ASUMSI]`:** beberapa kolom tambahan teknis di luar diagram `erd-01-utama.mmd` (mis. `dibuat_pada`, `diperbarui_oleh`, atau penyeragaman `dihapus_pada` untuk *soft delete*) dicantumkan terpisah di catatan bawah masing-masing entitas agar diagram dan spesifikasi tetap 100% sinkron.

---

### 2.1 `PENGGUNA`

Menyimpan identitas akun pengguna internal yang berwenang masuk ke aplikasi (PDF §3, §5, §8).

- **Kepemilikan:** dikelola penuh oleh **Admin** (`FR-USR-001`…`005`); tidak ada registrasi mandiri.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `nama` | Wajib | `VARCHAR(150)` | Tidak kosong; 2–150 karakter | **[ASUMSI]** |
| `identitas_login` | Wajib (UK) | `VARCHAR(100)` | Unik (`UNIQUE`), *case-insensitive* (format username atau email korporat PLN: **[TBD]**) | **[ASUMSI]** / **[TBD]** |
| `sandi_hash` | Wajib | `VARCHAR(255)` | Hasil *password hashing* kuat PHP (`password_hash` Bcrypt/Argon2id); tidak pernah disimpan/dikembalikan dalam teks biasa | **[ASUMSI]** |
| `peran_id` | Wajib (FK) | `TINYINT UNSIGNED` | Merujuk ke `PERAN.id`; wajib salah satu dari 3 peran valid | **[TERKONFIRMASI]** |
| `aktif` | Wajib | `BOOLEAN` (`TINYINT(1)`) | Default `TRUE` (`1`); akun dengan `FALSE` (`0`) ditolak login (PDF §8) | **[TERKONFIRMASI]** |
| `dibuat_pada` | Wajib | `DATETIME` | Diisi otomatis server (`CURRENT_TIMESTAMP`) | **[ASUMSI]** |

> *Catatan perluasan implementasi `[ASUMSI]` / `[TBD]`:* kolom `wajib_ganti_sandi` (`BOOLEAN`), `diperbarui_pada` (`DATETIME`), dan `login_terakhir_pada` (`DATETIME`) direkomendasikan saat implementasi untuk mendukung kebijakan reset sandi (`FR-USR-005`) dan keamanan sesi.

---

### 2.2 `PERAN`

Tabel referensi statis tiga peran sistem (PDF §3 **[TERKONFIRMASI]** — tidak ada peran lain).

- **Kepemilikan:** ditetapkan sistem (`Admin`, `Petugas`, `Viewer`).

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `TINYINT UNSIGNED` | Primary key tetap (mis. `1=Admin`, `2=Petugas`, `3=Viewer`) | **[ASUMSI]** |
| `nama` | Wajib (UK) | `VARCHAR(30)` | Unik; nilai terbatas pada `Admin`, `Petugas`, `Viewer` (PDF §3) | **[TERKONFIRMASI]** |

---

### 2.3 `GARDU_INDUK`

Menyimpan data lokasi dan atribut teknis Gardu Induk di Aceh (PDF §4.1).

- **Kepemilikan:** dibuat/diubah oleh **Admin** dan **Petugas** sesuai penugasan (**[TBD]**); dibaca oleh **Viewer** sesuai izin atribut (**[TBD]**).

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Visibilitas Viewer | Status |
|---|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | Internal/ID | **[ASUMSI]** |
| `nama` | Wajib | `VARCHAR(150)` | Tidak kosong; dicek duplikasi bersama `kode_aset` & `kabupaten_kota_id` (`FR-VAL-004`) | Ya **[USULAN]** | **[USULAN]** (PDF §4.1) |
| `kode_aset` | Opsional | `VARCHAR(60)` | *"jika tersedia"* (PDF §4.1); unik jika diisi (untuk data aktif); format kode resmi PLN **[TBD]** | **[TBD]** | **[USULAN]** / **[TBD]** |
| `kabupaten_kota_id` | Wajib (FK) | `SMALLINT UNSIGNED` | Merujuk ke `KABUPATEN_KOTA.id` | Ya **[USULAN]** | **[USULAN]** (PDF §4.1) |
| `keterangan_lokasi` | Opsional | `TEXT` / `VARCHAR(255)` | Deskripsi alamat/kecamatan/patokan lokasi | **[TBD]** | **[USULAN]** (PDF §4.1) |
| `latitude` | Wajib | `DECIMAL(10,7)` | Rentang numerik valid (`-90` s.d. `90`), validasi batas geografis Aceh `[ASUMSI]` (sekitar `1.9°` s.d. `6.2° LU`); sumber harus terverifikasi (PDF §4 catatan) | Ya **[USULAN]** | **[TERKONFIRMASI]** (PDF §4.1) |
| `longitude` | Wajib | `DECIMAL(10,7)` | Rentang numerik valid (`-180` s.d. `180`), validasi batas geografis Aceh `[ASUMSI]` (sekitar `94.8°` s.d. `98.5° BT`); sumber harus terverifikasi | Ya **[USULAN]** | **[TERKONFIRMASI]** (PDF §4.1) |
| `tegangan_id` | Opsional (FK) | `SMALLINT UNSIGNED` | Merujuk ke `KATEGORI_TEGANGAN.id`; *"jika tersedia"* | **[TBD]** | **[USULAN]** (PDF §4.1) |
| `kapasitas` | Opsional | `DECIMAL(10,2)` | Nilai `> 0` jika diisi (satuan resmi mis. MVA: **[TBD]**); *"jika tersedia"* | **[TBD]** | **[USULAN]** / **[TBD]** |
| `jumlah_transformator` | Opsional | `SMALLINT UNSIGNED` | Bilangan bulat `>= 0` jika diisi; *"jika tersedia"* | **[TBD]** | **[USULAN]** (PDF §4.1) |
| `status_id` | Wajib (FK) | `SMALLINT UNSIGNED` | Merujuk ke `STATUS_ASET.id` | Ya **[USULAN]** | **[USULAN]** (PDF §4.1) |
| `sumber_id` | Wajib (FK) | `INT UNSIGNED` | Merujuk ke `SUMBER_DATA.id` (PDF §10: wajib mencatat sumber data) | **[TBD]** | **[TERKONFIRMASI]** (PDF §10) |
| `diperbarui_pada` | Wajib | `DATETIME` | Diisi/diperbarui otomatis server saat simpan (PDF §10); juga dipakai untuk pemeriksaan konkurensi `[ASUMSI]` | **[TBD]** | **[TERKONFIRMASI]** (PDF §10) |
| `dihapus_pada` | Opsional | `DATETIME` | `NULL` = aktif; terisi timestamp = diarsipkan (*soft delete*, kebijakan final **[TBD]**) | Tidak tampil | **[TBD]** |

> *Catatan perluasan implementasi `[ASUMSI]`:* `dibuat_pada`, `diperbarui_oleh` (`FK → PENGGUNA.id`), dan `status_kelengkapan` (untuk mendukung `FR-VAL-007` pada Dashboard) direkomendasikan saat implementasi fisik.

---

### 2.4 `PEMBANGKIT`

Menyimpan data lokasi dan atribut teknis Pembangkit Listrik di Aceh (PDF §4.2).

- **Kepemilikan:** dibuat/diubah oleh **Admin** dan **Petugas** sesuai penugasan (**[TBD]**); dibaca oleh **Viewer** sesuai izin (**[TBD]**).

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Visibilitas Viewer | Status |
|---|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | Internal/ID | **[ASUMSI]** |
| `nama` | Wajib | `VARCHAR(150)` | Tidak kosong; dicek duplikasi (`FR-VAL-004`) | Ya **[USULAN]** | **[USULAN]** (PDF §4.2) |
| `kode_aset` | Opsional | `VARCHAR(60)` | *"jika tersedia"* (PDF §4.2); unik jika diisi; format kode PLN **[TBD]** | **[TBD]** | **[USULAN]** / **[TBD]** |
| `jenis_id` | Wajib (FK) | `SMALLINT UNSIGNED` | Merujuk ke `JENIS_PEMBANGKIT.id` (PDF §4.2) | Ya **[USULAN]** | **[USULAN]** (PDF §4.2) |
| `kabupaten_kota_id` | Wajib (FK) | `SMALLINT UNSIGNED` | Merujuk ke `KABUPATEN_KOTA.id` | Ya **[USULAN]** | **[USULAN]** (PDF §4.2) |
| `keterangan_lokasi` | Opsional | `TEXT` / `VARCHAR(255)` | Deskripsi lokasi/kecamatan | **[TBD]** | **[USULAN]** (PDF §4.2) |
| `latitude` | Wajib | `DECIMAL(10,7)` | Validasi numerik & batas geografis Aceh `[ASUMSI]`; sumber terverifikasi (PDF §4 catatan) | Ya **[USULAN]** | **[TERKONFIRMASI]** (PDF §4.2) |
| `longitude` | Wajib | `DECIMAL(10,7)` | Validasi numerik & batas geografis Aceh `[ASUMSI]`; sumber terverifikasi | Ya **[USULAN]** | **[TERKONFIRMASI]** (PDF §4.2) |
| `kapasitas_terpasang` | Opsional | `DECIMAL(10,2)` | Nilai `> 0` jika diisi (satuan resmi mis. MW: **[TBD]**); *"jika tersedia"* | **[TBD]** | **[USULAN]** / **[TBD]** |
| `jumlah_unit` | Opsional | `SMALLINT UNSIGNED` | Bilangan bulat `>= 1` jika diisi; *"jika tersedia"* | **[TBD]** | **[USULAN]** (PDF §4.2) |
| `tahun_operasi` | Opsional | `YEAR` atau `SMALLINT UNSIGNED` | 4 digit tahun wajar (mis. `1950` s.d. tahun berjalan + 10 untuk proyek konstruksi `[ASUMSI]`); *"jika tersedia"* | **[TBD]** | **[USULAN]** (PDF §4.2) |
| `status_id` | Wajib (FK) | `SMALLINT UNSIGNED` | Merujuk ke `STATUS_ASET.id` | Ya **[USULAN]** | **[USULAN]** (PDF §4.2) |
| `sumber_id` | Wajib (FK) | `INT UNSIGNED` | Merujuk ke `SUMBER_DATA.id` (PDF §10) | **[TBD]** | **[TERKONFIRMASI]** (PDF §10) |
| `diperbarui_pada` | Wajib | `DATETIME` | Diperbarui otomatis server (PDF §10) | **[TBD]** | **[TERKONFIRMASI]** (PDF §10) |

> *Catatan perluasan implementasi `[ASUMSI]` / `[TBD]`:* kolom `dihapus_pada` (`DATETIME NULL`) direkomendasikan ditambahkan agar kebijakan *soft delete* konsisten dengan `GARDU_INDUK` (lihat [03-lifecycle-retensi.md](03-lifecycle-retensi.md)), bersama `dibuat_pada` dan `diperbarui_oleh`.

---

### 2.5 `TRANSMISI`

Menyimpan data atribut, relasi gardu induk ujung, dan geometri jalur sebenarnya jaringan transmisi di Aceh (PDF §4.3).

- **Kepemilikan:** dibuat/diubah oleh **Admin** dan **Petugas** sesuai penugasan & izin ubah geometri (**[TBD]**); dibaca oleh **Viewer** sesuai izin (**[TBD]**).

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Visibilitas Viewer | Status |
|---|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | Internal/ID | **[ASUMSI]** |
| `nama_atau_identitas` | Wajib | `VARCHAR(180)` | Tidak kosong; dicek duplikasi (`FR-VAL-004`) | Ya **[USULAN]** | **[USULAN]** (PDF §4.3) |
| `gi_asal_id` | Opsional (FK) | `BIGINT UNSIGNED` | Merujuk ke `GARDU_INDUK.id`; *"jika tersedia"* (PDF §4.3) | **[TBD]** | **[USULAN]** (PDF §4.3) |
| `gi_tujuan_id` | Opsional (FK) | `BIGINT UNSIGNED` | Merujuk ke `GARDU_INDUK.id`; *"jika tersedia"*; jika keduanya diisi, tidak boleh sama dengan `gi_asal_id` kecuali jalur loop eksplisit **[ASUMSI]** | **[TBD]** | **[USULAN]** (PDF §4.3) |
| `tegangan_id` | Opsional (FK) | `SMALLINT UNSIGNED` | Merujuk ke `KATEGORI_TEGANGAN.id`; *"jika tersedia"* | Ya **[USULAN]** | **[USULAN]** (PDF §4.3) |
| `panjang_jalur` | Opsional | `DECIMAL(10,2)` | Nilai `> 0` jika diisi (satuan resmi mis. kms / kmr: **[TBD]**); *"jika tersedia"* | **[TBD]** | **[USULAN]** / **[TBD]** |
| `jumlah_sirkit` | Opsional | `TINYINT UNSIGNED` | Bilangan bulat `>= 1` jika diisi; *"jika tersedia"* | **[TBD]** | **[USULAN]** (PDF §4.3) |
| `status_id` | Opsional (FK) | `SMALLINT UNSIGNED` | Merujuk ke `STATUS_ASET.id`; *"jika tersedia"* (PDF §4.3) | Ya **[USULAN]** | **[USULAN]** (PDF §4.3) |
| `geometri` | Wajib | `JSON` *(atau `LONGTEXT` valid JSON)* | GeoJSON `LineString` atau `MultiLineString` valid RFC 7946 `[ASUMSI]`; **wajib geometri jalur sebenarnya, bukan garis perkiraan antarkota** (PDF §4 catatan); detail di [04-data-spasial-geojson.md](04-data-spasial-geojson.md) | Ya **[USULAN]** | **[TERKONFIRMASI]** (PDF §4.3) |
| `sumber_id` | Wajib (FK) | `INT UNSIGNED` | Merujuk ke `SUMBER_DATA.id` (PDF §10) | **[TBD]** | **[TERKONFIRMASI]** (PDF §10) |
| `diperbarui_pada` | Wajib | `DATETIME` | Diperbarui otomatis server (PDF §10) | **[TBD]** | **[TERKONFIRMASI]** (PDF §10) |

> *Catatan perluasan implementasi `[ASUMSI]` / `[TBD]`:* kolom `dihapus_pada` (`DATETIME NULL`) direkomendasikan seragam untuk *soft delete*, serta kolom opsional `kode_aset` jika PLN memiliki kode jalur resmi (PDF §12).

---

### 2.6 `KABUPATEN_KOTA`

Daftar referensi wilayah administrasi tingkat II (23 kabupaten/kota di Provinsi Aceh) untuk pengelompokan aset, filter, dan grafik Dashboard Admin (PDF §4.1, §4.2, §7.1).

- **Kepemilikan:** data referensi baku dikelola **Admin**.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `SMALLINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `nama` | Wajib (UK) | `VARCHAR(100)` | Unik, tidak kosong (mengacu nama resmi Kemendagri/BPS **[ASUMSI]**) | **[TERKONFIRMASI]** |

---

### 2.7 `BATAS_WILAYAH`

Menyimpan geometri poligon batas administrasi kabupaten/kota Provinsi Aceh untuk ditampilkan sebagai layer batas wilayah di Peta WebGIS (PDF §5, §8, §11.1).

- **Kepemilikan:** data spasial referensi dikelola **Admin** (`FR-CFG-003` / impor awal); sumber resmi batas wilayah (mis. BIG / BPS / shapefile PLN): **[TBD]**.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `SMALLINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `kabupaten_kota_id` | Wajib (FK, UK) | `SMALLINT UNSIGNED` | Merujuk ke `KABUPATEN_KOTA.id`; unik (`UNIQUE`) untuk relasi 1:0..1 per kabupaten/kota | **[ASUMSI]** |
| `geometri` | Wajib | `JSON` *(atau `LONGTEXT` valid JSON)* | GeoJSON `Polygon` atau `MultiPolygon` (RFC 7946, WGS 84 `[ASUMSI]`; `MultiPolygon` wajib untuk wilayah kepulauan Aceh seperti Sabang & Simeulue) | **[TERKONFIRMASI]** (format GeoJSON PDF §2) |

---

### 2.8 `JENIS_PEMBANGKIT`

Data master kategori jenis pembangkit listrik (PDF §4.2, §7.1, §8 `FR-CFG-004`).

- **Kepemilikan:** dikelola **Admin** melalui menu *Konfigurasi Sistem → Kategori Data*.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `SMALLINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `nama` | Wajib (UK) | `VARCHAR(80)` | Unik, tidak kosong (contoh nilai: PLTU, PLTG, PLTD, PLTA, PLTS — daftar resmi menunggu PLN **[TBD]**) | **[TERKONFIRMASI]** (nilai: **[TBD]**) |

---

### 2.9 `KATEGORI_TEGANGAN`

Data master kategori tingkat tegangan operasi untuk Gardu Induk dan Jaringan Transmisi (PDF §4.1, §4.3, §7.1, §8 `FR-CFG-004`).

- **Kepemilikan:** dikelola **Admin** melalui *Konfigurasi Sistem → Kategori Data*.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `SMALLINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `nama` | Wajib (UK) | `VARCHAR(60)` | Unik, tidak kosong (contoh: 275 kV, 150 kV, 70 kV — daftar resmi menunggu PLN **[TBD]**) | **[TERKONFIRMASI]** (nilai: **[TBD]**) |

---

### 2.10 `STATUS_ASET`

Data master status operasional infrastruktur kelistrikan untuk GI, Pembangkit, dan Transmisi (PDF §4.1–§4.3, §8 `FR-CFG-004`).

- **Kepemilikan:** dikelola **Admin** melalui *Konfigurasi Sistem → Kategori Data*.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `SMALLINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `nama` | Wajib (UK) | `VARCHAR(60)` | Unik, tidak kosong (contoh: Beroperasi, Pemeliharaan, Konstruksi, Tidak Beroperasi — daftar resmi menunggu PLN **[TBD]**) | **[TERKONFIRMASI]** (nilai: **[TBD]**) |

> *Catatan perluasan implementasi untuk entitas 2.8–2.10 `[ASUMSI]`:* kolom `aktif` (`BOOLEAN DEFAULT TRUE`) direkomendasikan agar Admin dapat menonaktifkan kategori lama tanpa menghapus baris yang masih dipakai aset historis (lihat [03-lifecycle-retensi.md](03-lifecycle-retensi.md)).

---

### 2.11 `DOKUMEN_PENDUKUNG`

Menyimpan metadata berkas lampiran (foto lokasi, skema, atau dokumen resmi) untuk Gardu Induk, Pembangkit, dan Transmisi (PDF §4.1–§4.3, §10).

- **Kepemilikan:** diunggah/dikelola oleh **Admin** dan **Petugas** (*"jika diizinkan"* — PDF §3.2 **[TBD]**); akses baca **Viewer** dibatasi per dokumen/kebijakan (PDF §10 **[TBD]**).

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `jenis_aset` | Wajib | `ENUM('gardu_induk','pembangkit','transmisi')` | Menentukan tabel target relasi polimorfik | **[ASUMSI]** |
| `aset_id` | Wajib | `BIGINT UNSIGNED` | ID valid pada tabel aset sesuai `jenis_aset`; divalidasi di lapisan aplikasi sebelum simpan | **[ASUMSI]** |
| `nama_berkas` | Wajib | `VARCHAR(255)` | Nama berkas asli/tampilan yang telah disanitasi; ekstensi diizinkan (mis. JPG/PNG/PDF) & batas ukuran berkas: **[TBD]** | **[USULAN]** / **[TBD]** |
| `path` | Wajib | `VARCHAR(500)` | Lokasi penyimpanan berkas aman pada server (bukan path langsung tak terlindungi bila ada pembatasan Viewer `[ASUMSI]`) | **[ASUMSI]** |
| `boleh_ditampilkan_viewer` | Wajib | `BOOLEAN` (`TINYINT(1)`) | Default `FALSE` (`0`, prinsip *default-deny* **[ASUMSI]**) hingga kebijakan visibilitas dokumen dikonfirmasi PLN (PDF §10, §12) | **[TBD]** |

---

### 2.12 `SUMBER_DATA`

Mencatat asal-usul (*provenance*) dan tanggal versi data resmi agar setiap informasi pada peta bersumber jelas dan dapat diverifikasi (PDF §1, §4 catatan, §10 `FR-VAL-005`).

- **Kepemilikan:** dikelola oleh **Admin** dan dapat dipilih/dicatat oleh **Petugas** saat memperbarui data aset.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `INT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `nama_sumber` | Wajib | `VARCHAR(200)` | Tidak kosong; menyebutkan unit/dokumen/instansi sumber data (mis. bidang/unit PLN UID Aceh atau dokumen inventaris resmi) | **[TERKONFIRMASI]** (PDF §10) |
| `tanggal_data` | Wajib | `DATE` | Tanggal rilis/pemutakhiran sumber data; tidak boleh tanggal mustahil di masa depan `[ASUMSI]` | **[TERKONFIRMASI]** (PDF §10) |

---

### 2.13 `AUDIT_LOG`

Mencatat aktivitas pengguna dan jejak perubahan data pada seluruh modul untuk pemantauan Admin dan kebutuhan audit (PDF §6.1, §7.1, §11.2 `FR-AUD-001`…`003`).

- **Kepemilikan:** ditulis otomatis oleh **Sistem** (*append-only*, tidak dapat diubah/dihapus lewat antarmuka); dibaca oleh **Admin** (dan ringkasan aktivitas sendiri oleh **Petugas** di Dashboard Petugas).

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `pengguna_id` | Wajib (FK) | `BIGINT UNSIGNED` | Merujuk ke `PENGGUNA.id` (pelaku aksi) | **[TERKONFIRMASI]** |
| `aksi` | Wajib | `VARCHAR(50)` | Kode aksi terstandar (mis. `LOGIN`, `LOGOUT`, `CREATE`, `UPDATE`, `ARCHIVE`, `DELETE`, `RESET_PASSWORD`, `UPDATE_CONFIG`, `EXPORT_REPORT` `[ASUMSI]`) | **[TERKONFIRMASI]** |
| `entitas` | Wajib | `VARCHAR(60)` | Nama entitas terdampak (mis. `GARDU_INDUK`, `TRANSMISI`, `PENGGUNA`, `PENGATURAN`) | **[ASUMSI]** |
| `entitas_id` | Opsional | `BIGINT UNSIGNED` | ID baris terdampak (`NULL` untuk aksi global seperti login atau ekspor massal) | **[ASUMSI]** |
| `nilai_lama` | Opsional | `JSON` | Snapshot atribut sebelum perubahan (**P2** — PDF §11.2; tidak boleh menyimpan `sandi_hash`) | **[USULAN]** (P2) |
| `nilai_baru` | Opsional | `JSON` | Snapshot atribut sesudah perubahan (**P2** — PDF §11.2; tidak boleh menyimpan `sandi_hash`) | **[USULAN]** (P2) |
| `waktu` | Wajib | `DATETIME` | Timestamp server otomatis (`CURRENT_TIMESTAMP`), diindeks untuk query kronologis | **[TERKONFIRMASI]** |

---

### 2.14 `PENGATURAN`

Menyimpan pasangan kunci-nilai parameter konfigurasi aplikasi yang aman dikelola melalui antarmuka web oleh Admin (PDF §8 `FR-CFG-001`…`007`).

- **Kepemilikan:** dikelola oleh **Admin** (kewenangan final dikonfirmasi PLN per PDF §12 **[TBD]**).
- **Batasan Keamanan (`FR-CFG-007` **[TERKONFIRMASI]**):** dilarang menyimpan kredensial database, password server, kunci rahasia (*secret key*), atau parameter keamanan server dalam tabel ini.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `kunci` | Wajib (PK) | `VARCHAR(100)` | Primary key unik dalam daftar *allowlist* parameter aman (mis. `app_nama`, `app_logo_path`, `peta_pusat_lat`, `peta_pusat_lng`, `peta_zoom_awal`, `mode_pemeliharaan`, `pesan_pemberitahuan` `[ASUMSI]`) | **[TERKONFIRMASI]** (PDF §8) |
| `nilai` | Opsional | `TEXT` | Nilai pengaturan (string, angka, atau JSON tervalidasi sesuai `kunci`) | **[ASUMSI]** |
| `kelompok` | Wajib | `VARCHAR(50)` | Salah satu kelompok aman PDF §8: `identitas`, `tampilan`, `peta`, `laporan`, `pemeliharaan` | **[TERKONFIRMASI]** (PDF §8) |

---

### 2.15 `PENUGASAN_PETUGAS` `[TBD]`

Memodelkan cakupan kewenangan penambahan dan pembaruan data oleh Petugas (*"sesuai penugasan"* / *"sesuai tugas"* pada PDF §3.2, §6.2, §9; `FR-USR-006`).

- **Alasan `[TBD]`:** PDF belum mendefinisikan apakah penugasan Petugas didasarkan pada **kabupaten/kota**, **kelompok infrastruktur** (GI/Pembangkit/Transmisi), **daftar aset spesifik**, atau **izin granular lokasi/geometri/dokumen**.
- **Rekomendasi PRD:** gunakan struktur fleksibel berbasis *kabupaten/kota + kelompok aset + izin tulis lokasi/geometri/dokumen* yang dikelola Admin pada halaman Pengguna.
- **Kepemilikan:** dikelola oleh **Admin**.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `pengguna_id` | Wajib (FK) | `BIGINT UNSIGNED` | Merujuk ke `PENGGUNA.id` yang memiliki peran `Petugas` | **[TBD]** |
| `cakupan` | Wajib | `JSON` *(atau `VARCHAR(255)`)* | Definisi cakupan tugas (mis. daftar `kabupaten_kota_id`, kelompok aset, dan bendera izin koordinat/geometri/dokumen); struktur final menunggu keputusan PLN | **[TBD]** |

---

### 2.16 `PERMINTAAN_PERUBAHAN` `[P2, TBD]`

Menampung usulan penambahan atau pembaruan data aset dari Petugas apabila PLN memutuskan penerapan mekanisme **persetujuan Admin** pada pengembangan tahap kedua (PDF §6.2, §11.2, §12; `FR-VAL-008`).

- **Alasan `[TBD]`:** PDF §6.2 menyebut *"persetujuan Admin dapat diterapkan jika ditetapkan PLN"* dan PDF §12 mencantumkannya sebagai pertanyaan terbuka.
- **Rekomendasi PRD:** pada Versi 1 (MVP), data tervalidasi dari Petugas disimpan langsung dengan pencatatan `AUDIT_LOG`; tabel ini diaktifkan pada Fase 2 jika PLN mengonfirmasi perlunya alur persetujuan.
- **Kepemilikan:** diajukan oleh **Petugas**, diperiksa & disetujui/ditolak oleh **Admin**.

| Atribut (`erd-01-utama.mmd`) | Wajib / Opsional | Tipe Data MySQL `[ASUMSI]` | Aturan Validasi & Constraint | Status |
|---|---|---|---|---|
| `id` | Wajib (PK) | `BIGINT UNSIGNED AUTO_INCREMENT` | Primary key unik | **[ASUMSI]** |
| `pengaju_id` | Wajib (FK) | `BIGINT UNSIGNED` | Merujuk ke `PENGGUNA.id` (Petugas pengaju) | **[TBD]** (P2) |
| `status` | Wajib | `ENUM('menunggu','disetujui','ditolak','dibatalkan')` `[ASUMSI]` | Transisi status hanya oleh Admin (setujui/tolak) atau pengaju (batalkan saat masih `menunggu`) | **[TBD]** (P2) |
| `payload` | Wajib | `JSON` | Berisi jenis entitas, `aset_id` (jika ubah), jenis operasi (`CREATE`/`UPDATE`), seluruh nilai usulan, serta metadata pemeriksa/alasan penolakan | **[TBD]** (P2) |

---

## 3. Daftar Konfirmasi Skema ke Pihak PLN (PDF §12)

Sebelum skema fisik MySQL dikunci untuk implementasi produksi, keputusan berikut wajib diperoleh dari PT PLN (Persero) UID Aceh:

1. **Format & daftar atribut resmi** untuk `GARDU_INDUK`, `PEMBANGKIT`, dan `TRANSMISI` (termasuk satuan baku: MVA, MW, kms/kmr).
2. **Standar kode aset** yang boleh disimpan dan ditampilkan.
3. **Daftar resmi nilai master** untuk `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, dan `STATUS_ASET`.
4. **Daftar atribut & jenis dokumen yang boleh ditampilkan kepada `Viewer`** (`FR-VAL-006`).
5. **Model penugasan `Petugas`** (`PENUGASAN_PETUGAS`) dan keputusan apakah perubahan Petugas wajib melalui **`PERMINTAAN_PERUBAHAN`** (persetujuan Admin).
