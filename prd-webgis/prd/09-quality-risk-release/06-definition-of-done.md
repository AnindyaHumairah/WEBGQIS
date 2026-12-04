# 06 — *Definition of Done* (DoD)

> **Status dokumen:** Daftar periksa *Definition of Done* (DoD) ini merupakan standar kualitas penyelesaian kerja (**[ASUMSI]**) yang diturunkan dari ketetapan teknologi dan prinsip sistem pada [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) (PDF §1–§12). Setiap fitur, modul, maupun rilis fase baru dinyatakan **Selesai (*Done*)** apabila seluruh butir yang berlaku pada 9 area berikut telah terpenuhi dan memiliki bukti verifikasi nyata.

---

## 1. Persyaratan Produk (*Product Requirements*)

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 1.1 | Seluruh persyaratan fungsional (`FR-ID`) pada cakupan fase berjalan (MVP / Fase 2 / Fase 3) telah diimplementasikan sesuai spesifikasi dan kriteria penerimaan. | Pemeriksaan silang terhadap [04-release-roadmap.md](04-release-roadmap.md) dan dokumen FR per modul. | Checklist keterlacakan FR → implementasi tercentang 100%. | **[TERKONFIRMASI]** cakupan |
| 1.2 | Seluruh pertanyaan terbuka pemblokir (*Blocker* `OQ-001`–`OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`) untuk fitur yang dirilis telah memiliki keputusan tertulis dari PT PLN (Persero) UID Aceh. | Tinjauan [01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md). | Catatan keputusan/notula konfirmasi PLN terdokumentasi. | **[TERKONFIRMASI]** PDF §12 |
| 1.3 | Aturan hak akses tiga peran (`Admin`, `Petugas`, `Viewer`) dipatuhi sepenuhnya — tidak ada peran tambahan di luar spesifikasi dan tidak ada fitur luar cakupan (*out of scope*) yang masuk tanpa persetujuan perubahan ruang lingkup. | Inspeksi matriks hak akses ([02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md)). | Hasil verifikasi matriks peran lulus 100%. | **[TERKONFIRMASI]** PDF §3, §9 |
| 1.4 | Fitur yang bergantung pada kondisi/saklar (mis. akses publik Viewer `FR-AUTH-005`, penugasan Petugas `FR-USR-006`, persetujuan Fase 2 `FR-VAL-008`) memiliki perilaku bawaan aman (*default-deny*) yang jelas. | Uji konfigurasi default sebelum aktivasi saklar. | Laporan uji kondisi default. | **[ASUMSI]** |

---

## 2. UI/UX

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 2.1 | Gaya visual konsisten bergaya korporat, bersih, dan profesional dengan dominasi biru PLN, putih, dan abu-abu pada seluruh halaman (peta, kartu statistik, tabel, formulir, panel detail). | Tinjauan visual lintas halaman terhadap panduan UI/UX (`06-ui-ux/`). | Tangkapan layar seluruh 9 halaman inti disetujui. | **[TERKONFIRMASI]** PDF §2 |
| 2.2 | Tiga varian Dashboard (Admin, Petugas, Viewer) menampilkan komponen tepat sesuai role; Dashboard dan halaman Viewer **tidak menampilkan** tombol tambah, ubah, hapus, pengguna, atau konfigurasi. | Inspeksi antarmuka menggunakan akun masing-masing role. | Daftar periksa visual 3 role lulus. | **[TERKONFIRMASI]** PDF §7 |
| 2.3 | Seluruh kondisi antarmuka tertangani rapi: *loading state* (termasuk nonaktifkan tombol saat submit), *empty state* (tabel/peta/laporan kosong), *error state* ramah pengguna berbahasa Indonesia, dan dialog konfirmasi untuk aksi berisiko (arsip/hapus/reset sandi/mode pemeliharaan). | Uji interaksi langsung pada tiap halaman. | Tidak ada halaman blanko/pesan mentah PHP/JS. | **[ASUMSI]** |
| 2.4 | Antarmuka responsif dan dapat digunakan tanpa tumpang-tindih elemen pada desktop, laptop, tablet, serta ponsel, dengan kontras warna mudah dibaca dan navigasi papan ketik berfungsi. | Uji *viewport* responsif + pengecekan kontras & navigasi `Tab`. | Laporan uji responsif & aksesibilitas dasar lulus. | **[ASUMSI]** |

---

## 3. Frontend (Bootstrap 5.3, JavaScript, Leaflet.js)

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 3.1 | Menggunakan Bootstrap 5.3, JavaScript standar, dan Leaflet.js sesuai ketetapan stack teknologi tanpa ketergantungan framework SPA berat yang tidak disepakati. | Inspeksi struktur berkas aset frontend. | Daftar pustaka aset terverifikasi. | **[TERKONFIRMASI]** PDF §2 |
| 3.2 | Tidak terdapat error atau *uncaught exception* pada *Browser Console* saat memuat dan mengoperasikan seluruh 9 halaman utama, termasuk saat interaksi peta (zoom, pan, klik popup, toggle layer, pencarian). | Pengujian manual dengan *DevTools Console* terbuka. | 0 error konsol pada alur normal & edge case. | **[ASUMSI]** |
| 3.3 | Seluruh teks dinamis dari server yang dirender ke DOM dan popup/tooltip Leaflet di-*escape* aman terhadap XSS (menggunakan *text node* atau fungsi sanitasi terpusat). | Uji payload `<script>` / atribut event HTML pada nama aset & catatan. | Payload tampil sebagai teks biasa, tidak dieksekusi. | **[ASUMSI]** |
| 3.4 | Penanganan kegagalan *tile* OpenStreetMap (`tileerror`) dan kegagalan layer GeoJSON berjalan mulus tanpa mematahkan tampilan peta (`ERR-033`, `ERR-034`). | Simulasi pemblokiran domain OSM pada *DevTools Network*. | Layer batas Aceh & aset tetap interaktif + banner ramah muncul. | **[ASUMSI]** |
| 3.5 | Tombol simpan dinonaktifkan saat permintaan berlangsung dan membawa token pengiriman (*nonce*/CSRF) untuk mencegah duplikasi klik ganda (`ERR-021`). | Uji klik ganda cepat pada formulir tambah aset & tambah pengguna. | Hanya 1 rekaman tercipta. | **[ASUMSI]** |

---

## 4. Backend (PHP Native)

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 4.1 | Seluruh permintaan melewati lapisan terpusat PHP Native untuk *routing*, verifikasi sesi, otorisasi RBAC (*default-deny*), verifikasi status akun aktif, validasi token CSRF, dan penanganan pengecualian (*mitigasi `RSK-001`*). | Tinjauan kode (*code review*) terhadap seluruh titik masuk PHP. | Daftar audit endpoint menunjukkan 100% terbungkus middleware terpusat. | **[TERKONFIRMASI]** PHP Native + **[ASUMSI]** arsitektur |
| 4.2 | Seluruh kueri MySQL menggunakan *prepared statements* terparameterisasi (PDO/MySQLi) tanpa konkatenasi variabel input ke string SQL. | Tinjauan kode + pencarian pola kueri mentah. | 0 kueri SQL rentan injeksi. | **[ASUMSI]** |
| 4.3 | Kata sandi hanya disimpan dengan `password_hash()` modern (Argon2id/bcrypt), sesi diregenerasi saat login, cookie sesi memakai `HttpOnly`, `SameSite`, dan `Secure` (pada HTTPS), serta sandi/token tidak pernah ditulis ke log. | Inspeksi kode autentikasi, tabel pengguna, dan berkas log. | Bukti *hash* di DB dan konfigurasi cookie terverifikasi. | **[ASUMSI]** |
| 4.4 | Validasi unggahan berkas memeriksa ukuran, *allowlist* ekstensi, dan *magic bytes* MIME (`finfo`); berkas disimpan dengan nama acak di luar *webroot* publik dengan akses unduh terproteksi RBAC (`RSK-008`). | Uji unggah berkas terlarang + inspeksi direktori penyimpanan. | Berkas tidak bisa diakses langsung via URL statis dan tidak bisa dieksekusi PHP. | **[ASUMSI]** |
| 4.5 | Pengaturan teknis server (koneksi DB, sandi server, kunci rahasia, keamanan server) **sepenuhnya dikecualikan** dari formulir maupun endpoint Konfigurasi Sistem (`FR-CFG-007`) dan hanya dibaca dari berkas/variabel lingkungan server yang tidak masuk repositori kode. | Inspeksi halaman Konfigurasi Sistem, endpoint konfigurasi, dan repositori Git. | 0 kredensial *hardcoded*; `TC-CFG-004` lulus. | **[TERKONFIRMASI]** PDF §8 |
| 4.6 | `display_errors` PHP dimatikan pada lingkungan staging/produksi; seluruh kesalahan internal dicatat ke log server dengan `id_korelasi`. | Uji pemicu kesalahan server + inspeksi `php.ini`/konfigurasi. | Respons error tidak menampilkan *stack trace* PHP. | **[ASUMSI]** |

---

## 5. Integrasi API & GeoJSON

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 5.1 | Seluruh respons error API/AJAX konsisten mengikuti struktur error terstandar (`status`, `kode`, `pesan`, `rincian`, `id_korelasi`) dan kode HTTP tepat (`401`, `403`, `404`, `409`, `413/415`, `422`, `429`, `500`, `503`) sesuai [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md). | Uji otomatis/manual seluruh endpoint error utama. | Seluruh payload error sesuai skema kontrak. | **[ASUMSI]** |
| 5.2 | Endpoint layer peta mengembalikan `FeatureCollection` GeoJSON valid (RFC 7946) dengan urutan koordinat `[longitude, latitude]` dalam WGS 84 (`EPSG:4326`), dan tipe geometri tepat (`Point` untuk GI/Pembangkit, `LineString`/`MultiLineString` untuk Transmisi, `Polygon`/`MultiPolygon` untuk batas wilayah). | Validasi respons endpoint GeoJSON menggunakan validator skema GeoJSON. | 100% respons layer valid RFC 7946. | **[TERKONFIRMASI]** GeoJSON + **[ASUMSI]** RFC 7946 |
| 5.3 | Penyaringan atribut per role (*whitelist* Viewer) diterapkan **di server** sehingga properti terlarang tidak pernah hadir dalam respons JSON/GeoJSON/HTML untuk Viewer (`FR-VAL-006`). | Inspeksi respons mentah endpoint peta, detail, dan laporan memakai akun Viewer. | 0 field terbatas muncul di payload respons Viewer. | **[TERKONFIRMASI]** PDF §10 |
| 5.4 | Pengendalian konkurensi optimistik (`KONFLIK_VERSI` 409) dan pencegahan *double submit* terpasang pada seluruh endpoint ubah/tambah data utama (`OQ-032`). | Eksekusi `TC-GI-003` dan uji kirim ganda. | Konflik tertangkap bersih tanpa kehilangan data diam-diam. | **[ASUMSI]** |

---

## 6. Database & Data Spasial (MySQL & GeoJSON)

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 6.1 | Skema tabel MySQL selaras dengan model data final hasil konfirmasi PLN (`OQ-001`, `OQ-002`), lengkap dengan *primary key*, *foreign key* integritas referensial (termasuk relasi GI–Transmisi dan master kategori), constraint keunikan kode aset (jika diisi), dan indeks pada kolom pencarian/filter/audit. | Tinjauan DDL/skrip migrasi + uji `EXPLAIN` kueri utama. | Skrip migrasi bersih & teruji di basis data kosong. | **[TERKONFIRMASI]** MySQL + **[ASUMSI]** desain |
| 6.2 | Pencatatan `SUMBER_DATA`, cap waktu pembaruan, pelaku perubahan, dan entri `AUDIT_LOG` berjalan dalam transaksi atomik pada setiap operasi tambah/ubah/arsip/konfigurasi (`ERR-041`). | Uji transaksi normal dan simulasi gagal tulis audit. | 0 perubahan data lolos tanpa jejak `AUDIT_LOG`. | **[TERKONFIRMASI]** PDF §6.1, §10 |
| 6.3 | Data awal produksi (batas administrasi Aceh, master kategori, titik GI & Pembangkit terverifikasi, serta jalur Transmisi sebenarnya) bersih dari data contoh (*dummy*), lolos seluruh validasi koordinat/geometri, dan **tidak mengandung** garis lurus perkiraan antarkota. | Audit basis data pra-rilis + pengecekan visual bersama Petugas PLN. | Berita acara verifikasi data awal ditandatangani. | **[TERKONFIRMASI]** PDF §4, §10 |
| 6.4 | Mekanisme penghapusan aman (*soft delete*/arsip dengan alasan & blokir objek yang direferensikan sesuai keputusan `OQ-010`) terverifikasi tidak merusak riwayat laporan historis maupun integritas relasi. | Uji arsip GI/Pembangkit/Transmisi + cek konsistensi peta/laporan/audit. | `TC-GI-005`, `TC-PBK-004`, `TC-TRM-005` lulus. | **[TBD]** final `OQ-010` |

---

## 7. Testing & QA

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 7.1 | 100% kasus uji prioritas P0 dan seluruh kasus uji pada cakupan fase di [05-qa-testing.md](05-qa-testing.md) telah dieksekusi dan berstatus **Lulus**. | Laporan eksekusi QA. | Dokumen hasil uji lengkap dengan bukti tangkapan layar/log. | **[ASUMSI]** |
| 7.2 | Jumlah cacat terbuka: **0 S1 (Kritis)** dan **0 S2 (Tinggi)**; cacat S3/S4 yang ditunda terdokumentasi dan disetujui pemilik produk. | Tinjauan daftar cacat (*issue tracker*). | Laporan status cacat pra-rilis bersih dari S1/S2. | **[ASUMSI]** |
| 7.3 | Uji keamanan RBAC, IDOR, XSS, SQLi, CSRF, dan unggah berkas lulus 100% tanpa temuan kritikal/tinggi. | Eksekusi paket uji keamanan (`TC-AUTH-002..005`, `TC-GI-004`, `TC-PBK-003`, `TC-VAL-004`, `TC-CFG-004`). | Laporan hasil uji keamanan lulus. | **[ASUMSI]** |
| 7.4 | Uji penerimaan pengguna (UAT) dilaksanakan bersama pembimbing/petugas terkait PT PLN (Persero) UID Aceh dan memperoleh persetujuan formal. | Sesi demonstrasi & verifikasi UAT. | Berita acara UAT ditandatangani (`OQ-019`). | **[ASUMSI]** |

---

## 8. Dokumentasi

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 8.1 | PRD, matriks hak akses, dan daftar keputusan terbuka (`01-open-questions.md`) telah diperbarui mencerminkan keputusan final PLN yang berlaku pada rilis tersebut. | Tinjauan versi dokumen PRD dan riwayat revisi. | PRD naik dari versi *Draft* ke versi *Baseline Rilis*. | **[ASUMSI]** |
| 8.2 | Panduan penggunaan (*User Manual*) berbahasa Indonesia tersedia untuk ketiga role: **Admin**, **Petugas**, dan **Viewer** (termasuk tata cara validasi koordinat dan unggah geometri Transmisi). | Tinjauan isi panduan terhadap alur UI aktual. | Berkas panduan pengguna per role tersimpan & dibagikan. | **[ASUMSI]** |
| 8.3 | Dokumentasi teknis & operasional (*Deployment & Runbook*) tersedia bagi administrator server: persyaratan versi PHP/MySQL, daftar variabel lingkungan/konfigurasi server (tanpa nilai rahasia), prosedur instalasi/migrasi DB, prosedur backup/restore, dan pemulihan darurat mode pemeliharaan. | Uji ikuti panduan pada instalasi baru (*clean install test*). | Dokumen *runbook* terverifikasi oleh administrator server. | **[TERKONFIRMASI]** pemisahan tugas server (PDF §8) + **[ASUMSI]** |
| 8.4 | Catatan rilis (*Release Notes*) merangkum daftar fitur yang dirilis, perbaikan utama, dan keterbatasan/item yang masuk fase berikutnya. | Tinjauan *Release Notes* oleh pemilik produk. | Berkas *Release Notes* rilis tersedia. | **[ASUMSI]** |

---

## 9. Deployment & Operasional

| No | Kriteria Terukur | Cara Verifikasi | Bukti Selesai | Status |
|---|---|---|---|---|
| 9.1 | Aplikasi terpasang pada lingkungan produksi target di bawah HTTPS/TLS aktif, dengan izin direktori berkas dan isolasi direktori unggahan terkonfigurasi sesuai standar keamanan server. | Verifikasi akses HTTPS, pemeriksaan header keamanan dasar, dan uji langsung akses URL direktori unggahan. | Checklist hardening server tercentang. | **[ASUMSI]** (`OQ-014`) |
| 9.2 | Konektivitas peta dasar OpenStreetMap (atau *tile server* alternatif yang disetujui `OQ-026`) terverifikasi berjalan dari jaringan pengguna PT PLN (Persero) UID Aceh. | Uji akses langsung dari perangkat pada jaringan operasional PLN. | Peta dasar & seluruh layer tampil normal di jaringan target. | **[TBD]** (`OQ-014`, `OQ-026`) |
| 9.3 | Jadwal backup otomatis harian untuk basis data MySQL dan direktori dokumentasi pendukung aktif, serta minimal satu kali uji pemulihan (*restore drill*) telah berhasil di lingkungan non-produksi (`RSK-016`). | Inspeksi jadwal backup + bukti log uji restore. | Laporan keberhasilan *restore drill* terdokumentasi (`OQ-015`). | **[ASUMSI]** (`OQ-015`) |
| 9.4 | Akun Admin awal produksi telah dibuat dengan sandi kuat unik (tidak memakai kredensial default pengembangan), dan seluruh akun uji/data contoh telah dihapus dari lingkungan produksi. | Inspeksi tabel `PENGGUNA` dan tabel aset di produksi. | Daftar akun produksi bersih dan terverifikasi. | **[ASUMSI]** |
| 9.5 | *Smoke test* pasca-deployment di produksi lulus (login 3 role, muat peta & batas Aceh, cek detail Viewer terbatas, cek laporan, cek log server bebas error) dan rencana *rollback* siap dieksekusi bila terjadi insiden. | Eksekusi daftar periksa *post-deployment smoke test*. | Laporan *smoke test* produksi lulus 100%. | **[ASUMSI]** |

---

## 10. Gerbang Persetujuan Rilis (*Release Sign-off Gate*) **[TBD]**

Setiap rilis (MVP, Fase 2, Fase 3) hanya dapat dibuka ke produksi setelah gerbang berikut disetujui (nama PIC ditetapkan pada `OQ-019`):

| Peran Penyetuju | Fokus Verifikasi DoD | Nama / PIC | Status |
|---|---|---|---|
| **Pemilik Produk (*Product Owner*)** | Area 1 (Produk), Area 2 (UI/UX), Area 8 (Dokumentasi) | **[TBD]** | Menunggu |
| **Pembimbing / Perwakilan PT PLN UID Aceh** | UAT, verifikasi data resmi & keamanan akses Viewer | **[TBD]** | Menunggu |
| **Penanggung Jawab Teknis / Pengembang** | Area 3 (Frontend), Area 4 (Backend), Area 5 (API), Area 6 (DB & Spasial) | **[TBD]** | Menunggu |
| **Penanggung Jawab QA** | Area 7 (Testing & QA — 0 S1/S2) | **[TBD]** | Menunggu |
| **Administrator Server** | Area 9 (Deployment, HTTPS, Backup/Restore, Pengaturan Teknis) | **[TBD]** | Menunggu |
