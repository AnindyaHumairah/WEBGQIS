# Alur Pengguna 06 — Konfigurasi Sistem

**Sumber acuan:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §3.1, §5, §8, §9, §11.1, §12) | [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§3, §7.6, §11.9) | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) (§3.9, §4.5).

---

## 1. Ringkasan & Peran Terlibat

Alur ini menjelaskan proses **Admin** mengelola pengaturan aplikasi yang aman diubah melalui antarmuka web pada enam kelompok konfigurasi (**Identitas aplikasi**, **Tampilan**, **Peta**, **Kategori data**, **Laporan**, dan **Pemeliharaan**), sekaligus menegaskan batasan bahwa **pengaturan teknis tingkat server** (koneksi basis data, password server, *secret key*, dan keamanan server) **dikecualikan sepenuhnya dari formulir web** (`FR-CFG-007`). Setiap perubahan divalidasi (termasuk perlindungan kategori data yang masih digunakan), disimpan, diaudit lengkap dengan nilai lama–baru, dan diterapkan ke aplikasi.

| Peran | Keterlibatan dalam Alur | Status |
|---|---|---|
| **Admin** | Mengakses dan mengubah parameter konfigurasi yang aman melalui web. Apakah seluruh Admin setara atau dibatasi Admin tertentu berstatus **[TBD]** (`OQ-007`). | [TERKONFIRMASI] hanya Admin (PDF §8); wewenang final **[TBD]** (`OQ-007`) |
| **Petugas** | **Tidak berwenang.** Menu Konfigurasi Sistem tidak ditampilkan; akses langsung ditolak (`403`). | [TERKONFIRMASI] (PDF §8, §9) |
| **Viewer** | **Tidak berwenang.** Menu Konfigurasi Sistem tidak ditampilkan; akses langsung ditolak (`403`). | [TERKONFIRMASI] (PDF §8, §9) |
| **Developer / Administrator Server** | Mengelola pengaturan teknis (koneksi MySQL, password server, kunci rahasia, konfigurasi keamanan server) langsung di lingkungan server — **di luar formulir web aplikasi**. | [TERKONFIRMASI] (PDF §8) |

---

## 2. Titik Masuk (Entry Point)

1. Admin memilih menu **Konfigurasi Sistem** pada bilah navigasi utama (**[TERKONFIRMASI]**, PDF §5, §8).
2. Admin mengklik tautan **Akses Cepat Konfigurasi** pada **Dashboard Admin** (`FR-DASH-001`) (**[TERKONFIRMASI]**, PDF §7.1).

---

## 3. Prasyarat

- Pengguna telah login dengan sesi valid dan memiliki peran `Admin` berstatus aktif.
- Tabel `PENGATURAN` dan tabel master kategori (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) telah diinisialisasi dengan nilai bawaan (*default*) aplikasi (**[ASUMSI]**, `OQ-029`).
- Direktori penyimpanan aset identitas (logo, favicon) dapat ditulis oleh aplikasi web dengan batasan keamanan berkas (`NFR-SEC-012`) **[ASUMSI]**.

---

## 4. Aksi Pengguna & Respons Sistem (Langkah demi Langkah)

| Langkah | Aktor / Komponen | Aksi Pengguna | Respons Sistem | Label / Referensi |
|---|---|---|---|---|
| 1 | Admin → Server | Membuka menu **Konfigurasi Sistem**. | Server memverifikasi sesi & peran `Admin` (`403` bagi non-Admin), lalu menampilkan halaman navigasi kelompok konfigurasi beserta nilai saat ini dari `PENGATURAN` dan tabel master kategori. | [TERKONFIRMASI] hanya Admin (PDF §8) |
| 2 | Admin | Memilih salah satu dari **6 kelompok pengaturan web** (`FR-CFG-001`–`006`):<br>1. **Identitas aplikasi:** nama aplikasi, logo, favicon, deskripsi (`EP-CFG-01`).<br>2. **Tampilan (P2):** warna tema, informasi footer, elemen tampilan umum (`EP-CFG-02`).<br>3. **Peta:** peta dasar, pusat peta, zoom awal, layer batas wilayah, simbol, legenda (`EP-CFG-03`).<br>4. **Kategori data:** jenis pembangkit, kategori tegangan, status aset (`EP-CFG-04`).<br>5. **Laporan (P2):** kolom, judul, filter, periode laporan (`EP-CFG-05`).<br>6. **Pemeliharaan:** pesan pemberitahuan & mode pemeliharaan (`EP-CFG-06`). | Sistem menampilkan formulir sesuai kelompok yang dipilih lengkap dengan token CSRF dan nilai aktif. **Tidak ada formulir atau endpoint** untuk pengaturan teknis server (koneksi DB, password server, secret key, keamanan server — `FR-CFG-007`). | [TERKONFIRMASI] 6 kelompok & batas teknis (PDF §8); kelompok Pengguna dikelola di `alur-pengguna.md` |
| 3 | Admin | Mengubah nilai parameter, mengunggah logo/favicon, menambah/mengubah/menghapus kategori data, atau mengaktifkan/menonaktifkan pesan pemberitahuan & mode pemeliharaan, lalu menekan **Simpan**. | Klien menjalankan validasi awal (format warna, rentang zoom, format berkas) lalu mengirim permintaan simpan ke server. | [ASUMSI] (`fc-07-konfigurasi-sistem`) |
| 4 | Server | — | Server memvalidasi token CSRF, hak akses Admin, serta **validasi nilai** sesuai kelompok: tipe data, panjang teks, rentang koordinat pusat peta & zoom, skema URL tile peta dasar yang aman, serta validasi MIME/ekstensi/ukuran berkas logo/favicon (`NFR-SEC-012`). | [ASUMSI] (`fc-07`, `API-RQ-04`) |
| 5 | Server ↔ MySQL | — | Khusus pada kelompok **Kategori Data (`FR-CFG-004`)**: jika Admin mengubah nama atau mencoba menghapus item kategori (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`), server memeriksa apakah item tersebut masih direferensikan oleh aset GI/Pembangkit/Transmisi aktif (`DP-C02`, `BR-910`). | [ASUMSI] (`fc-07`, `EP-CFG-04`) |
| 6 | Server ↔ MySQL | — | Dalam transaksi atomik, server menyimpan nilai konfigurasi baru ke `PENGATURAN` atau tabel master kategori, menyimpan berkas logo/favicon (bila ada), serta mencatat **nilai lama dan nilai baru** bersama identitas Admin dan stempel waktu ke `AUDIT_LOG` (`FR-AUD-001`). | [TERKONFIRMASI] catat aktivitas (PDF §6.1); nilai lama–baru **[ASUMSI]** |
| 7 | Server → Aplikasi & Browser | — | Menerapkan konfigurasi ke aplikasi secara langsung (memperbarui *cache* konfigurasi bila ada). Jika **Mode Pemeliharaan** diaktifkan (`DP-C03`), halaman non-Admin segera menampilkan pesan pemeliharaan (`503` `LAYANAN_PEMELIHARAAN`), sementara Admin menerima notifikasi konfirmasi sukses (dan tetap dapat mengakses sistem untuk menonaktifkannya kembali — **[TBD]** `OQ-033`). | [TERKONFIRMASI] mode pemeliharaan (PDF §8); perilaku Admin **[TBD]** (`OQ-033`) |

---

## 5. Titik Keputusan (Decision Points)

| ID | Kondisi Keputusan | Cabang **Ya** | Cabang **Tidak** | Status |
|---|---|---|---|---|
| DP-C01 | Apakah seluruh nilai konfigurasi dan berkas unggahan (logo/favicon) valid? | Lanjutkan ke pemeriksaan dampak kategori (`DP-C02`) atau penyimpanan. | Tolak perubahan (`422` `VALIDASI_GAGAL` / `BERKAS_DITOLAK`), tampilkan galat per kolom, kembalikan ke formulir. | [ASUMSI] (`fc-07`) |
| DP-C02 | Pada perubahan Kategori Data: apakah kategori yang diubah/dihapus sedang dipakai oleh data infrastruktur? | **Hapus kategori terpakai:** tolak tegas (`409` `MASIH_DIGUNAKAN`, `BR-910`).<br>**Ubah label kategori terpakai:** tampilkan peringatan dampak & minta konfirmasi Admin sebelum menyimpan. | Langsung simpan penambahan/perubahan/penghapusan kategori. | [ASUMSI] (`fc-07`, `EP-CFG-04`) |
| DP-C03 | Apakah **Mode Pemeliharaan** diaktifkan pada simpanan ini? | Aktifkan gerbang pemeliharaan: tampilkan halaman/pesan pemeliharaan kepada pengguna non-Admin (`FR-CFG-006`, [04-notifikasi.md](../08-api-integrasi-nfr/04-notifikasi.md)); tampilkan indikator jelas di bilah Admin bahwa mode pemeliharaan sedang aktif. | Terapkan perubahan konfigurasi secara normal dan tampilkan konfirmasi sukses. | [TERKONFIRMASI] fitur (PDF §8); detail akses Admin **[TBD]** (`OQ-033`) |

---

## 6. Jalur Sukses (Happy Path)

1. Admin membuka menu **Konfigurasi Sistem** dan memilih tab kelompok **Peta** (atau **Identitas Aplikasi** / **Kategori Data** / **Pemeliharaan**).
2. Admin menyesuaikan titik pusat peta Aceh, tingkat zoom awal, atau menambahkan nilai kategori baru pada `JENIS_PEMBANGKIT` (mis. sesuai daftar resmi PLN).
3. Admin menekan **Simpan**.
4. Server memvalidasi rentang nilai dan tipe data, menyimpan pengaturan ke MySQL, mencatat nilai lama–baru ke `AUDIT_LOG`, dan langsung menerapkan konfigurasi tersebut ke tampilan halaman Peta/formulir.
5. Admin melihat notifikasi sukses bahwa konfigurasi telah diperbarui.

---

## 7. Jalur Gagal & Alternatif (Failure / Exception Paths)

| Kode | Skenario | Respons Sistem & Penanganan | Referensi API / OQ |
|---|---|---|---|
| FE-C01 | **Non-Admin (Petugas/Viewer) mencoba mengakses Konfigurasi Sistem** | Tolak akses dengan HTTP `403` `TIDAK_BERHAK` dan catat percobaan ke `AUDIT_LOG`. | `TIDAK_BERHAK` (403) |
| FE-C02 | **Nilai parameter di luar rentang atau format tidak valid** (mis. zoom peta negatif/melebihi batas, koordinat pusat tidak valid, warna tema tidak valid) | Server menolak (`422` `VALIDASI_GAGAL`) dan menyoroti kolom bermasalah tanpa mengubah konfigurasi aktif. | `VALIDASI_GAGAL` (422) |
| FE-C03 | **Berkas logo/favicon melebihi batas ukuran atau bukan gambar sah** | Server menolak (`413`/`415`/`422` `BERKAS_DITOLAK`) dan mempertahankan logo/favicon sebelumnya. | `BERKAS_DITOLAK`, `NFR-SEC-012` |
| FE-C04 | **Admin mencoba menghapus kategori data yang masih dipakai oleh aset aktif** | Server menolak penghapusan (`409` `MASIH_DIGUNAKAN`) disertai informasi jumlah aset yang masih memakai kategori tersebut; sarankan menonaktifkan kategori alih-alih menghapus (**[ASUMSI]**). | `MASIH_DIGUNAKAN` (409), `BR-910` |
| FE-C05 | **Permintaan untuk mengubah pengaturan teknis (DB, secret key, keamanan server)** | Tidak tersedia antarmuka maupun endpoint di aplikasi (`FR-CFG-007`); perubahan hanya dilakukan developer atau administrator server di berkas konfigurasi lingkungan luar webroot (PDF §8). | `EP-CFG-07`, `NFR-SEC-010` |
| FE-C06 | **Admin mengaktifkan Mode Pemeliharaan tanpa mengisi pesan pemberitahuan** | Sistem mewajibkan pesan pemberitahuan atau mengisi pesan baku informatif agar pengguna non-Admin memahami bahwa sistem sedang dalam pemeliharaan (**[ASUMSI]**). | `FR-CFG-006`, `OQ-033` |

---

## 8. Kondisi Keluar (Exit Conditions)

- **Sukses Simpan:** Parameter baru tersimpan di basis data, entri audit log (nilai lama → nilai baru) tercatat atomik, dan perubahan langsung berlaku pada halaman aplikasi (termasuk aktif/nonaktifnya mode pemeliharaan).
- **Gagal / Ditolak:** Konfigurasi aktif sebelumnya tetap utuh dan tidak rusak; Admin menerima pesan galat per kolom atau pesan konflik `MASIH_DIGUNAKAN`.

---

## 9. Diagram Terkait

### 9.1 Flowchart Konfigurasi Sistem
Lihat dokumentasi sumber diagram: [fc-07-konfigurasi-sistem.md](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md)

![Flowchart Konfigurasi Sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.png)

---

## 10. Referensi FR & Open Questions

### Persyaratan Fungsional Terkait
- `FR-CFG-001` (Identitas aplikasi), `FR-CFG-002` (Tampilan — P2), `FR-CFG-003` (Peta), `FR-CFG-004` (Kategori data), `FR-CFG-005` (Laporan — P2), `FR-CFG-006` (Pesan pemberitahuan & mode pemeliharaan), `FR-CFG-007` (Batas pengaturan teknis) → [FR-CFG-konfigurasi.md](../04-functional-requirements/FR-CFG-konfigurasi.md)
- `FR-AUD-001` (Pencatatan aktivitas), `FR-MAP-001`/`007` (Konsumsi konfigurasi peta)

### Pertanyaan Terbuka (*Open Questions*)
| ID OQ | Topik Terkait Alur Ini | Dampak |
|---|---|---|
| [OQ-007](../10-open-questions-glosarium/01-open-questions.md) | Pihak yang berwenang mengubah Konfigurasi Sistem (apakah semua Admin setara) | Menentukan apakah perlu sub-wewenang tambahan di dalam peran Admin. |
| [OQ-008](../10-open-questions-glosarium/01-open-questions.md) | Standar simbol, warna korporat, & format laporan resmi PLN | Menentukan nilai bawaan kelompok Identitas, Tampilan, Peta, dan Laporan. |
| [OQ-026](../10-open-questions-glosarium/01-open-questions.md) | Peta dasar alternatif bila OpenStreetMap terblokir | Menentukan parameter konfigurasi URL *tile server* cadangan pada `FR-CFG-003`. |
| [OQ-029](../10-open-questions-glosarium/01-open-questions.md) | Daftar nilai awal master kategori data (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) | Menentukan data *seeding* awal pada `FR-CFG-004`. |
| [OQ-033](../10-open-questions-glosarium/01-open-questions.md) | Perilaku mode pemeliharaan terhadap akun Admin | Menentukan mekanisme agar Admin tetap dapat masuk dan mematikan mode pemeliharaan (`DP-C03`). |
