# 04 — Penilaian Kesiapan Engineering (*Final Engineering Readiness Review* — Stage 6)

Dokumen ini merupakan evaluasi akhir **Stage 6 — Final Engineering Readiness Review** untuk menentukan apakah PRD **ACEH POWER MAP** sudah cukup rinci, konsisten, dan dapat dieksekusi oleh setiap disiplin tim pengembangan (*Product Design*, *Frontend*, *Backend*, *Database*, *QA*, dan *Release Planning*), sekaligus memetakan secara jujur daftar **pemblokir (*blockers*)** yang masih harus diselesaikan bersama PT PLN (Persero) UID Aceh.

---

## 1. Ringkasan Skor Kesiapan per Disiplin

> [!IMPORTANT]
> **Status Keseluruhan PRD: SIAP UNTUK PERANCANGAN & PROTOTIPING (*READY WITH BLOCKERS FOR FINAL DATA/POLICY*).**
> Arsitektur produk, alur kerja, struktur antarmuka, batas keamanan, dan fondasi aplikasi sudah **sangat siap** dikerjakan. Namun **implementasi final modul data, penyaringan atribut Viewer, dan alur input geometri Transmisi** diblokir oleh **9 keputusan wajib dari PT PLN (Persero) UID Aceh** (`OQ-001`–`OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`).

| Disiplin | Tingkat Kesiapan | Artefak PRD Utama | Apa yang Sudah Bisa Dikerjakan Sekarang | Pemblokir untuk Penyelesaian Final |
|---|---|---|---|---|
| **Product Design (UI/UX)** | **85% — Siap Mulai** | `03-information-architecture/*`, `06-ui-ux/*`, `05-user-flows/*`, `11-diagrams/` | Arsitektur informasi, *wireframe* 10 halaman, *app shell* Bootstrap 5.3, interaksi peta Leaflet, *empty/loading/error states*, desain responsif. | `OQ-005` (kolom detail Viewer), `OQ-008` (standar simbol/warna resmi PLN), `OQ-021` (UI unggah vs gambar geometri Transmisi). |
| **Frontend (Bootstrap 5.3 + JS + Leaflet)** | **80% — Siap Mulai Fondasi** | `06-ui-ux/*`, `04-functional-requirements/FR-MAP,DASH,AUTH`, `08-api-integrasi-nfr/01,02` | Kerangka layout responsif, halaman Login & Dashboard 3 role, inisialisasi peta Leaflet + OSM + degradasi anggun, tabel daftar/pencarian, komponen modal/toast. | `OQ-001` (kolom formulir resmi), `OQ-009` (alur halaman publik/login Viewer), `OQ-021` (alat input/edit geometri Leaflet vs upload GeoJSON), `OQ-017` (GeoJSON batas Aceh). |
| **Backend (PHP Native)** | **75% — Siap Mulai Fondasi** | `02-roles-permissions/*`, `04-functional-requirements/*`, `08-api-integrasi-nfr/01..04`, `09-quality-risk-release/01` | Rangka autentikasi sesi, middleware RBAC *server-side*, manajemen pengguna (`FR-USR`), konfigurasi sistem (`FR-CFG`), pencatatan audit log (`FR-AUD`), kerangka respons error terstandar. | `OQ-001`, `OQ-002`, `OQ-005`, `OQ-006` (langsung simpan vs antrean approval), `OQ-009`, `OQ-010` (*soft* vs *hard delete*), `OQ-012` (format unduhan laporan), `OQ-013` (kebijakan sandi). |
| **Database & Data Spasial (MySQL + GeoJSON)** | **65% — Siap Skema Inti Non-Aset** | `07-data/*`, `11-diagrams/erd/erd-01-utama.md`, `11-diagrams/uml-lain/class-01-domain.md` | Tabel `PERAN`, `PENGGUNA`, `AUDIT_LOG`, `PENGATURAN`, `SUMBER_DATA`, `KABUPATEN_KOTA`, `BATAS_WILAYAH`, master kategori, serta kerangka migrasi. | `OQ-001` (skema atribut final 3 aset), `OQ-002` (kunci unik kode aset), `OQ-003` & `OQ-004` (pasokan koordinat & geometri riil PLN), `OQ-010` (`dihapus_pada`), `OQ-022` (CRS). |
| **Mobile** | **Tidak Berlaku (N/A)** | `01-overview/07-scope.md`, `06-ui-ux/03-responsif-aksesibilitas.md` | Tidak ada aplikasi mobile native dalam cakupan (PDF §1: WebGIS berbasis browser); dukungan akses perangkat seluler ditangani lewat desain web responsif. | — |
| **QA & Testing** | **90% — Siap Menyusun Test Suite** | `04-functional-requirements/*` (346 GWT), `09-quality-risk-release/01,05,06` (42 error + 46 TC) | Pembuatan rencana uji, skrip uji RBAC/keamanan, matriks uji validasi spasial negatif, pengujian *edge case*, dan daftar periksa DoD. | Penetapan angka target NFR (`OQ-016`) dan contoh data uji riil dari PLN (`OQ-003`, `OQ-004`, `OQ-017`). |
| **Release Planning & Operasional** | **70% — Siap Urutan Fase** | `09-quality-risk-release/03,04,06`, `11-diagrams/uml-lain/deployment-01-deployment.md` | Pembagian tegas MVP (§11.1) vs Fase 2/3 (§11.2), identifikasi 20 risiko & mitigasi, kriteria keluar (*exit criteria*), dan DoD 9 area. | `OQ-014` (hosting & firewall OSM PLN), `OQ-015` (retensi & backup RPO/RTO), `OQ-019` (*Product Owner* & jadwal resmi), `OQ-034` (kepatuhan keamanan PLN). |

---

## 2. Daftar Pemblokir (*Blockers*) yang Wajib Diselesaikan Sebelum Implementasi Final

Merujuk pada [01-open-questions.md](01-open-questions.md) Bagian A, berikut **9 pemblokir keras** yang tidak boleh ditebak oleh tim engineering:

| Prioritas | ID | Pemblokir | Dampak Jika Dilanjutkan Tanpa Keputusan | Pemilik Keputusan |
|---|---|---|---|---|
| **B-1** | `OQ-001` | Format & atribut resmi GI, Pembangkit, Transmisi | Risiko bongkar ulang (*rework*) skema MySQL, formulir, validasi, dan endpoint API. | PT PLN (Persero) UID Aceh |
| **B-2** | `OQ-002` | Kode resmi / identitas aset & kunci deteksi duplikasi | Risiko data ganda masuk ke produksi atau pemblokiran semu saat input aset valid. | PT PLN (Persero) UID Aceh |
| **B-3** | `OQ-003` | Sumber & koordinat resmi GI dan Pembangkit | Peta tidak memiliki data terverifikasi; melanggar prinsip utama PDF §4 & §10. | PT PLN (Persero) UID Aceh |
| **B-4** | `OQ-004` | Ketersediaan & sumber data geometri jalur Transmisi sebenarnya | Modul Transmisi tidak dapat diisi data nyata karena garis lurus perkiraan dilarang (PDF §4). | PT PLN (Persero) UID Aceh |
| **B-5** | `OQ-005` | Daftar atribut & dokumentasi yang boleh dilihat Viewer | Risiko tinggi kebocoran data teknis/dokumen sensitif infrastruktur kelistrikan. | PT PLN (Persero) UID Aceh |
| **B-6** | `OQ-006` | Kewajiban persetujuan Admin atas perubahan data Petugas | Mengubah alur transaksi penyimpanan (`FR-GI/PBK/TRM`) dan kebutuhan tabel `PERMINTAAN_PERUBAHAN` di MVP vs Fase 2. | PT PLN (Persero) UID Aceh |
| **B-7** | `OQ-009` | Kebijakan login Viewer (wajib login vs sebagian publik) | Menentukan arsitektur keamanan endpoint baca & *session gate* di seluruh halaman peta/dashboard. | PT PLN (Persero) UID Aceh |
| **B-8** | `OQ-010` | Definisi "Hapus permanen: Terbatas" & "Tidak disarankan" | Risiko penghapusan permanen data aset penting atau ketidakjelasan hak Petugas. | PT PLN (Persero) UID Aceh |
| **B-9** | `OQ-021` | Metode input geometri jalur Transmisi (unggah GeoJSON vs digitasi peta) | Menentukan cakupan fitur frontend Leaflet (plugin *draw/edit* vs parser unggah) dan validasi backend. | PT PLN UID Aceh + Technical Lead |

### Prasyarat Operasional Kunci (Sangat Disarankan Sebelum Sprint 2)
- **`OQ-014` & `OQ-026`:** Pastikan dari jaringan internal PT PLN UID Aceh apakah browser pengguna dapat mengakses `tile.openstreetmap.org`, atau apakah perlu konfigurasi *tile server* peta dasar alternatif.
- **`OQ-017` & `OQ-029`:** Pasokan berkas GeoJSON batas administrasi Aceh (23 kabupaten/kota) dan daftar nilai awal master kategori (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`).
- **`OQ-013` + `AUD-OPEN-01`:** Putuskan kebijakan sandi & apakah `FR-AUTH-006` (*ubah sandi mandiri*) ditambahkan ke MVP.

---

## 3. Jalur Eksekusi Paralel yang Direkomendasikan (Tanpa Menunggu Semua OQ Selesai)

Tim dapat bekerja secara cerdas dalam **dua jalur paralel**:

### Jalur 1 — Sesi Klarifikasi & Pengumpulan Data dengan PLN (Minggu 1)
1. Bawa tabel 9 Blocker (`OQ-001`–`OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`) + daftar prasyarat (`OQ-014`, `OQ-017`, `OQ-029`) ke rapat konfirmasi bersama pembimbing/petugas PT PLN (Persero) UID Aceh.
2. Minta sampel nyata (minimal 3–5 baris per kelas aset) untuk GI, Pembangkit, dan 1–2 jalur Transmisi GeoJSON guna menguji asumsi CRS (`OQ-022`) dan struktur atribut.
3. Catat seluruh keputusan resmi pada log keputusan di [01-open-questions.md](01-open-questions.md), lalu naikkan versi PRD dari `0.1 (Draft)` ke `1.0 (Baseline)`.

### Jalur 2 — Pekerjaan Fondasi yang Aman Dimulai Hari Ini (*Zero-Rework Risk*)
1. **Desain UI/UX:** Susun *design system* korporat biru PLN/putih/abu-abu di Bootstrap 5.3 dan prototipe navigasi 3 peran berdasarkan `06-ui-ux/04-wireframe-teks.md`.
2. **Backend & Database Fondasi:** Bangun struktur proyek PHP Native, koneksi MySQL (berbasis berkas konfigurasi server terpisah sesuai `FR-CFG-007`), modul autentikasi & sesi, middleware RBAC, modul `FR-USR`, modul `FR-CFG` dasar, dan pencatatan `FR-AUD`.
3. **Frontend Peta Dasar:** Integrasikan Leaflet.js + peta dasar OpenStreetMap + mekanisme degradasi anggun saat tile gagal (`FR-MAP-001`) menggunakan data sampel tiruan (*mock GeoJSON*).
4. **QA:** Siapkan matriks skrip uji keamanan RBAC (`TC-AUTH-*`, `TC-USR-*`, `TC-CFG-004`) dan kasus uji validasi geometri negatif (`TC-VAL-001`, `TC-VAL-002`).

---

## 4. Kriteria Kenaikan Status PRD ke `v1.0 (Approved)`

PRD ini siap dikunci menjadi spesifikasi resmi **v1.0** apabila seluruh kondisi berikut terpenuhi:
- [ ] Seluruh 9 *Blocker* (`OQ-001`–`OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`) berstatus **Diputuskan** dan ditandatangani perwakilan PT PLN (Persero) UID Aceh (`OQ-019`).
- [ ] Temuan konsistensi `AUD-OPEN-01` (ubah sandi mandiri) dan `AUD-OPEN-02` (penyeragaman *soft delete* ERD) telah diperbarui ke berkas FR dan ERD.
- [ ] Sampel data resmi GI, Pembangkit, Transmisi (GeoJSON), dan batas administrasi Aceh telah diterima dan diverifikasi format serta CRS-nya.
- [ ] Lingkungan hosting & uji konektivitas OpenStreetMap dari jaringan target (`OQ-014`, `OQ-026`) telah terkonfirmasi.
