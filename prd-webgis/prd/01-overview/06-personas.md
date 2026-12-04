# 06 — Persona Pengguna

> Sumber: PDF §3 (Target Pengguna), §6 (Alur Pengalaman), §7 (Dashboard), §9 (Hak Akses). PDF tidak memuat profil demografis. Karakteristik non-PDF (kemahiran teknis, perangkat, konteks kerja) ditandai **[ASUMSI]** dan harus divalidasi lewat wawancara pengguna PLN. Nama persona fiktif dipakai hanya sebagai pengenal dokumen, bukan data orang sebenarnya **[ASUMSI]**.

## 1. Ikhtisar Persona

| Persona | Role | Ringkasan | Dashboard | Hak ubah data |
|---|---|---|---|---|
| P-A "Admin Sistem" | Admin | Pengelola penuh data, akun, konfigurasi, laporan | Dashboard Admin (PDF §7.1) | Ya (hapus permanen terbatas) |
| P-B "Petugas Data" | Petugas | Pengisi dan pemelihara data sesuai penugasan | Dashboard Petugas (PDF §7.2) | Ya, sesuai tugas |
| P-C "Pemirsa Informasi" | Viewer | Pembaca baca-saja peta, detail, laporan | Dashboard Viewer (PDF §7.3) | Tidak |

Tidak ada peran lain selain ketiganya (kontrak PRD).

---

## 2. Persona A — Admin ("Admin Sistem")

### 2.1 Profil

| Aspek | Uraian | Status |
|---|---|---|
| Role | Admin | [TERKONFIRMASI] PDF §3.1 |
| Konteks | Staf/pengelola di PT PLN (Persero) UID Aceh yang bertanggung jawab atas sistem dan kualitas data | [ASUMSI] |
| Kemahiran teknis | Menengah–tinggi; terbiasa dengan aplikasi web internal dan tabel data | [ASUMSI] |
| Perangkat utama | Komputer desktop/laptop dengan browser modern | [ASUMSI] |
| Frekuensi penggunaan | Rutin (harian/mingguan) | [ASUMSI] |
| Tempat kerja | Kantor | [ASUMSI] |

### 2.2 Tujuan

| # | Tujuan | Sumber |
|---|---|---|
| 1 | Mengelola seluruh data Gardu Induk, Pembangkit, Transmisi | PDF §3.1 |
| 2 | Mengelola akun pengguna dan menetapkan role | PDF §3.1 |
| 3 | Mengatur konfigurasi aplikasi yang disediakan | PDF §3.1, §8 |
| 4 | Memantau aktivitas, memeriksa data, mengakses laporan | PDF §3.1 |
| 5 | Memastikan data valid dan bersumber jelas sebelum digunakan | PDF §10 |

### 2.3 Pain Point [ASUMSI]

| # | Pain point | Dampak |
|---|---|---|
| 1 | Sulit mengetahui data mana yang belum lengkap atau perlu diperiksa | Kualitas data tidak terkendali |
| 2 | Sulit menelusuri siapa mengubah apa dan kapan | Akuntabilitas lemah |
| 3 | Mengelola banyak akun dan role secara manual | Risiko salah hak akses |
| 4 | Menyiapkan rekap data untuk atasan/pihak lain | Waktu terbuang |
| 5 | Risiko data duplikat dari beberapa penginput | Statistik tidak akurat |

### 2.4 Kebutuhan

| # | Kebutuhan | FR terkait |
|---|---|---|
| 1 | Dashboard ringkas: kartu jumlah GI/Pembangkit/Transmisi/pengguna, grafik persebaran per kabupaten/kota, aktivitas terbaru, data belum lengkap | FR-DASH-001 |
| 2 | Akses cepat ke data infrastruktur, pengguna, konfigurasi, laporan | FR-DASH-004 |
| 3 | CRUD data aset dengan validasi | FR-GI/PBK/TRM-003…006, FR-VAL |
| 4 | Pengelolaan akun: tambah, ubah, aktif/nonaktif, reset sandi, role | FR-USR-001…005 |
| 5 | Pengaturan aplikasi aman via web | FR-CFG-001…007 |
| 6 | Laporan rekap dan unduh | FR-RPT-001…004 |

### 2.5 Interaksi dengan Sistem (alur PDF §6.1)

1. Login dengan akun terdaftar → sistem memeriksa identitas dan role.
2. Masuk Dashboard Admin.
3. Memilih pengelolaan infrastruktur, pengguna, konfigurasi, atau laporan.
4. Sistem memvalidasi perubahan, menyimpan data, mencatat aktivitas.

### 2.6 Batasan dan Catatan

- Hapus permanen: **Terbatas** (PDF §9) — makna "terbatas" = **[TBD]**.
- Pengaturan teknis (DB, password server, kunci rahasia, keamanan server) tidak tersedia bagi Admin melalui web (PDF §8).
- Siapa yang berwenang mengubah konfigurasi: **[TBD]** (PDF §12); default rancangan = Admin.

### 2.7 Kutipan Perilaku Harapan [ASUMSI]

> "Saya ingin sekali buka halaman langsung tahu apa yang perlu saya periksa hari ini."

---

## 3. Persona B — Petugas ("Petugas Data")

### 3.1 Profil

| Aspek | Uraian | Status |
|---|---|---|
| Role | Petugas | [TERKONFIRMASI] PDF §3.2 |
| Konteks | Petugas PLN yang ditugaskan memelihara data infrastruktur tertentu | [ASUMSI] |
| Kemahiran teknis | Dasar–menengah; mahir mengisi formulir, belum tentu familiar dengan GIS/GeoJSON | [ASUMSI] |
| Perangkat utama | Laptop kantor; kemungkinan tablet/ponsel di lapangan | [ASUMSI] |
| Frekuensi penggunaan | Periodik sesuai penugasan | [ASUMSI] |
| Tempat kerja | Kantor dan/atau lapangan | [ASUMSI] |

### 3.2 Tujuan

| # | Tujuan | Sumber |
|---|---|---|
| 1 | Melihat data infrastruktur dan peta | PDF §3.2 |
| 2 | Menambahkan data infrastruktur sesuai penugasan | PDF §3.2 |
| 3 | Memperbarui atribut, lokasi, geometri, dan dokumentasi jika diizinkan | PDF §3.2 |
| 4 | Melihat aktivitas pekerjaan dan laporan sesuai hak akses | PDF §3.2 |

### 3.3 Pain Point [ASUMSI]

| # | Pain point | Dampak |
|---|---|---|
| 1 | Tidak yakin data lengkap/benar sebelum disimpan | Perlu validasi jelas di formulir |
| 2 | Menentukan koordinat dan menggambar/mengunggah jalur transmisi terasa teknis | Salah geometri; perlu bantuan peta dan petunjuk |
| 3 | Tidak tahu data mana yang menjadi tanggung jawabnya atau perlu diperbarui | Pekerjaan tertunda |
| 4 | Ketidakjelasan apakah perubahan butuh persetujuan Admin | Kebingungan status data (**[TBD]**) |
| 5 | Mengunggah dokumentasi pendukung | Perlu aturan format dan ukuran (**[TBD]**) |

### 3.4 Kebutuhan

| # | Kebutuhan | FR terkait |
|---|---|---|
| 1 | Dashboard: jumlah data yang dapat dikelola, aktivitas tambah/ubah, daftar data belum lengkap/perlu diperbarui, peta ringkas, akses cepat ke formulir | FR-DASH-002 |
| 2 | Formulir tambah/ubah aset dengan validasi | FR-GI-003/004, FR-PBK-003/004, FR-TRM-003/004 |
| 3 | Penentuan koordinat melalui peta | FR-GI-007, FR-PBK-007 |
| 4 | Input/ubah geometri jalur | FR-TRM-005 |
| 5 | Unggah dokumentasi | FR-GI-006, FR-PBK-006, FR-TRM-007 |
| 6 | Laporan sesuai kewenangan | FR-RPT-004 |
| 7 | Pembatasan sesuai penugasan | FR-USR-006 (TBD) |

### 3.5 Interaksi dengan Sistem (alur PDF §6.2)

1. Login dengan akun Petugas.
2. Membuka dashboard dan memilih kelompok infrastruktur.
3. Menambah atau memperbarui informasi sesuai penugasan.
4. Sistem memeriksa kelengkapan dan format data.
5. Data disimpan; persetujuan Admin diterapkan jika ditetapkan PLN (**[TBD]**).

### 3.6 Batasan dan Catatan

- Tambah/Edit data: "Ya, sesuai tugas" (PDF §9) — bentuk penugasan = **[TBD]**.
- Hapus permanen: "Tidak disarankan" (PDF §9) — apakah dilarang atau diperbolehkan dengan peringatan = **[TBD]**.
- Tidak mengelola pengguna dan konfigurasi sistem.

### 3.7 Kutipan Perilaku Harapan [ASUMSI]

> "Saya ingin tahu persis kolom mana yang masih kurang dan di mana letak aset ini di peta."

---

## 4. Persona C — Viewer ("Pemirsa Informasi")

### 4.1 Profil

| Aspek | Uraian | Status |
|---|---|---|
| Role | Viewer | [TERKONFIRMASI] PDF §3.3 |
| Konteks | Pihak yang membutuhkan informasi persebaran dan detail aset tanpa wewenang mengubah data | [ASUMSI] |
| Kemahiran teknis | Dasar; menguasai penggunaan peta web umum | [ASUMSI] |
| Perangkat utama | Laptop/desktop; kemungkinan ponsel | [ASUMSI] |
| Frekuensi penggunaan | Kadang-kadang (sesuai kebutuhan informasi) | [ASUMSI] |
| Tempat kerja | Kantor atau di luar kantor | [ASUMSI] |
| Kebijakan login | Viewer login jika diwajibkan; kebijakan ditetapkan kemudian | [TBD] PDF §5, §6.3 |

### 4.2 Tujuan

| # | Tujuan | Sumber |
|---|---|---|
| 1 | Melihat dashboard dan peta infrastruktur | PDF §3.3 |
| 2 | Memilih objek pada peta untuk melihat detail yang diizinkan | PDF §3.3 |
| 3 | Melihat laporan yang tersedia | PDF §3.3 |

### 4.3 Pain Point [ASUMSI]

| # | Pain point | Dampak |
|---|---|---|
| 1 | Peta terlalu padat atau simbol tidak jelas | Informasi sulit dipahami |
| 2 | Tidak tahu arti simbol/warna | Perlu legenda |
| 3 | Tidak menemukan aset tertentu cepat | Perlu pencarian |
| 4 | Bingung mengapa sebagian informasi tidak tampil | Perlu pesan jelas bahwa data dibatasi |
| 5 | Tombol pengelolaan tampil padahal tidak berwenang | Dihindari: tidak ditampilkan (PDF §7.3) |

### 4.4 Kebutuhan

| # | Kebutuhan | FR terkait |
|---|---|---|
| 1 | Dashboard baca-saja: ringkasan jumlah infrastruktur yang boleh ditampilkan, peta persebaran, akses detail dan laporan | FR-DASH-003 |
| 2 | Peta dengan layer, popup, panel detail, legenda | FR-MAP-001…007 |
| 3 | Pencarian objek | FR-MAP-008 |
| 4 | Laporan sesuai izin | FR-RPT-004 |
| 5 | Kebijakan akses yang jelas | FR-AUTH-005 |

### 4.5 Interaksi dengan Sistem (alur PDF §6.3)

1. Membuka sistem dan login jika diwajibkan.
2. Masuk dashboard baca-saja.
3. Membuka peta atau daftar infrastruktur.
4. Memilih objek untuk melihat detail dan laporan yang diizinkan.

### 4.6 Batasan dan Catatan

- Tidak dapat menambah, mengubah, atau menghapus data (PDF §3.3, §9).
- Detail infrastruktur: "Ya, sesuai izin"; laporan: "sesuai izin" (PDF §9). Atribut yang boleh ditampilkan **[TBD]** (PDF §12).
- Dashboard Viewer tidak menampilkan tombol pengelolaan data (PDF §7.3).

### 4.7 Kutipan Perilaku Harapan [ASUMSI]

> "Saya ingin klik titik di peta dan langsung paham itu gardu apa, di mana, dan statusnya."

---

## 5. Perbandingan Persona

| Dimensi | Admin | Petugas | Viewer |
|---|---|---|---|
| Fokus | Pengelolaan menyeluruh | Pemeliharaan data | Konsumsi informasi |
| Lihat dashboard/peta | Ya | Ya | Ya |
| Lihat detail infrastruktur | Ya | Ya | Ya, sesuai izin |
| Tambah data | Ya | Ya, sesuai tugas | Tidak |
| Edit data | Ya | Ya, sesuai tugas | Tidak |
| Hapus permanen | Terbatas | Tidak disarankan | Tidak |
| Kelola pengguna | Ya | Tidak | Tidak |
| Konfigurasi sistem | Ya | Tidak | Tidak |
| Laporan | Ya | Sesuai izin | Sesuai izin |
| Kemahiran teknis | Menengah–tinggi [ASUMSI] | Dasar–menengah [ASUMSI] | Dasar [ASUMSI] |
| Kepadatan UI yang cocok | Padat informasi | Terpandu dan formulir | Sederhana, baca-saja |

> Matriks hak akses PDF §9 berstatus **[USULAN]**; kewenangan final perlu dikonfirmasi PLN.

## 6. Implikasi Desain

| Persona | Implikasi desain |
|---|---|
| Admin | Dashboard kaya data dan akses cepat; tampilan tabel padat; konfirmasi aksi berisiko |
| Petugas | Formulir bertahap, validasi inline, bantuan peta untuk koordinat/geometri, tampilan "data perlu dilengkapi" |
| Viewer | Antarmuka minimalis, legenda jelas, tidak ada kontrol pengelolaan, pesan jelas pada data terbatas |
| Semua | Gaya korporat konsisten (biru PLN, putih, abu-abu); lihat [../06-ui-ux/01-halaman-dan-komponen.md](../06-ui-ux/01-halaman-dan-komponen.md) |

## 7. Validasi Persona

| Langkah | Tujuan | Status |
|---|---|---|
| Wawancara pembimbing PLN | Mengonfirmasi peran, konteks kerja, perangkat | [TBD] |
| Wawancara 1–2 petugas | Mengonfirmasi kemahiran dan pain point input data | [TBD] |
| Uji prototipe wireframe | Menguji alur utama per persona | [TBD] |
