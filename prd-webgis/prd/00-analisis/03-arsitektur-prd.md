# 03 — Arsitektur PRD & Katalog Persyaratan (Stage 3)

Dokumen ini adalah **kontrak bersama** seluruh PRD: konvensi penulisan, katalog ID persyaratan (FR), katalog diagram, daftar entitas, dan pemetaan fitur → modul. Seluruh dokumen lain wajib konsisten dengan dokumen ini.

## 1. Konvensi

| Item | Aturan |
|---|---|
| Bahasa | Indonesia (istilah teknis baku dipertahankan: *dashboard*, *layer*, *popup*, dll.) |
| Sumber kebenaran | [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) (disingkat **PDF §x**). Teks hasil ekstraksi: [sumber-konsep-pdf.txt](sumber-konsep-pdf.txt) |
| Status informasi | **[TERKONFIRMASI]** = tertulis di PDF sebagai keputusan. **[USULAN]** = tertulis di PDF sebagai rancangan awal/usulan. **[ASUMSI]** = inferensi penulis PRD, harus divalidasi. **[TBD]** = belum ditentukan, wajib dijelaskan alasan + rekomendasi |
| Prioritas | **P0** wajib MVP & blocker rilis; **P1** MVP penting; **P2** Fase 2; **P3** Fase 3 / peningkatan |
| ID persyaratan | `FR-<MODUL>-<NNN>`; non-fungsional `NFR-<KATEGORI>-<NNN>`; use case `UC-<NNN>`; aturan bisnis `BR-<NNN>`; pertanyaan terbuka `OQ-<NNN>`; risiko `RSK-<NNN>`; test case `TC-<MODUL>-<NNN>` |
| Peran | `Admin`, `Petugas`, `Viewer` (PDF §3) — tidak ada peran lain |
| Tidak boleh | Menciptakan keputusan bisnis/integrasi yang tidak ada di PDF tanpa label [ASUMSI]/[TBD] |

## 2. Modul & Katalog FR

| Modul | Berkas | Cakupan | Sumber PDF |
|---|---|---|---|
| FR-AUTH | `FR-AUTH-autentikasi.md` | Landing, login, logout/sesi, otorisasi RBAC, kebijakan akses Viewer | §5, §6, §9 |
| FR-DASH | `FR-DASH-dashboard.md` | Dashboard Admin / Petugas / Viewer, akses cepat | §7 |
| FR-MAP | `FR-MAP-peta-webgis.md` | Peta dasar, batas administrasi, layer GI/Pembangkit/Transmisi, popup & detail, legenda, pencarian | §1, §2, §5, §11.1 |
| FR-GI | `FR-GI-gardu-induk.md` | CRUD & daftar Gardu Induk | §4.1, §5 |
| FR-PBK | `FR-PBK-pembangkit.md` | CRUD & daftar Pembangkit | §4.2, §5 |
| FR-TRM | `FR-TRM-transmisi.md` | CRUD & daftar Transmisi, geometri jalur | §4.3, §5 |
| FR-VAL | `FR-VAL-validasi-data.md` | Validasi, duplikasi, sumber & waktu data, visibilitas atribut, persetujuan (P2) | §10, §11.2 |
| FR-USR | `FR-USR-pengguna.md` | Akun, role, aktif/nonaktif, reset sandi | §3.1, §5, §8 |
| FR-CFG | `FR-CFG-konfigurasi.md` | Konfigurasi sistem yang aman dikelola via web | §8 |
| FR-RPT | `FR-RPT-laporan.md` | Rekap, filter, unduh, ekspor | §5, §11 |
| FR-AUD | `FR-AUD-audit-log.md` | Pencatatan aktivitas, riwayat perubahan, notifikasi data perlu diperbarui | §6.1, §7, §11.2 |

### Daftar FR (ringkas, **wajib dipakai persis**)

| ID | Nama | Prioritas |
|---|---|---|
| FR-AUTH-001 | Halaman Landing | P1 |
| FR-AUTH-002 | Login pengguna internal | P0 |
| FR-AUTH-003 | Logout & manajemen sesi | P0 |
| FR-AUTH-004 | Otorisasi berbasis role (RBAC) | P0 |
| FR-AUTH-005 | Kebijakan akses Viewer | P0 (TBD) |
| FR-DASH-001 | Dashboard Admin | P0 |
| FR-DASH-002 | Dashboard Petugas | P0 |
| FR-DASH-003 | Dashboard Viewer (baca-saja) | P0 |
| FR-DASH-004 | Akses cepat & routing dashboard per role | P1 |
| FR-MAP-001 | Peta dasar OpenStreetMap & kontrol navigasi | P0 |
| FR-MAP-002 | Layer batas administrasi Aceh | P0 |
| FR-MAP-003 | Layer titik Gardu Induk | P0 |
| FR-MAP-004 | Layer titik Pembangkit | P0 |
| FR-MAP-005 | Layer garis Jaringan Transmisi | P0 |
| FR-MAP-006 | Popup & panel detail objek | P0 |
| FR-MAP-007 | Legenda & kontrol layer | P1 |
| FR-MAP-008 | Pencarian objek pada peta | P1 |
| FR-MAP-009 | Filter spasial & pencarian lanjutan | P2 |
| FR-GI-001 | Daftar, pencarian, filter, urut Gardu Induk | P0 |
| FR-GI-002 | Detail Gardu Induk | P0 |
| FR-GI-003 | Tambah Gardu Induk | P0 |
| FR-GI-004 | Ubah Gardu Induk | P0 |
| FR-GI-005 | Hapus Gardu Induk | P1 |
| FR-GI-006 | Dokumentasi pendukung Gardu Induk | P1 |
| FR-GI-007 | Penentuan koordinat melalui peta | P1 |
| FR-PBK-001 … FR-PBK-007 | Padanan FR-GI-001…007 untuk Pembangkit (daftar, detail, tambah, ubah, hapus, dokumentasi, koordinat) | P0/P1 |
| FR-TRM-001 | Daftar, pencarian, filter, urut Transmisi | P0 |
| FR-TRM-002 | Detail Transmisi | P0 |
| FR-TRM-003 | Tambah Transmisi (atribut) | P0 |
| FR-TRM-004 | Ubah atribut Transmisi | P0 |
| FR-TRM-005 | Input & ubah geometri jalur (GeoJSON) | P0 |
| FR-TRM-006 | Hapus Transmisi | P1 |
| FR-TRM-007 | Dokumentasi pendukung Transmisi | P1 |
| FR-TRM-008 | Relasi Gardu Induk asal & tujuan | P1 |
| FR-VAL-001 | Validasi kelengkapan & format atribut | P0 |
| FR-VAL-002 | Validasi koordinat titik | P0 |
| FR-VAL-003 | Validasi geometri jalur | P0 |
| FR-VAL-004 | Deteksi duplikasi data | P0 |
| FR-VAL-005 | Pencatatan sumber & waktu pembaruan data | P0 |
| FR-VAL-006 | Pembatasan atribut/dokumen yang tidak dipublikasikan (visibilitas) | P0 (TBD) |
| FR-VAL-007 | Penanda data belum lengkap / perlu diperiksa | P1 |
| FR-VAL-008 | Persetujuan perubahan data Petugas oleh Admin | P2 (TBD) |
| FR-USR-001 | Daftar & pencarian pengguna | P0 |
| FR-USR-002 | Tambah akun pengguna | P0 |
| FR-USR-003 | Ubah akun & penetapan role | P0 |
| FR-USR-004 | Aktif/nonaktif akun | P0 |
| FR-USR-005 | Reset sandi oleh Admin | P0 |
| FR-USR-006 | Penetapan penugasan Petugas | P1 (TBD) |
| FR-CFG-001 | Konfigurasi identitas aplikasi | P1 |
| FR-CFG-002 | Konfigurasi tampilan | P2 |
| FR-CFG-003 | Konfigurasi peta (peta dasar, pusat, zoom, simbol, legenda) | P1 |
| FR-CFG-004 | Konfigurasi kategori data (jenis pembangkit, kategori tegangan, status aset) | P0 |
| FR-CFG-005 | Konfigurasi laporan | P2 |
| FR-CFG-006 | Pesan pemberitahuan & mode pemeliharaan | P1 |
| FR-CFG-007 | Batas pengaturan teknis (dikecualikan dari formulir Admin) | P0 |
| FR-RPT-001 | Rekap laporan infrastruktur | P0 |
| FR-RPT-002 | Filter laporan | P1 |
| FR-RPT-003 | Unduh data laporan (format TBD) | P1 |
| FR-RPT-004 | Kontrol akses laporan per role | P0 |
| FR-RPT-005 | Ekspor dengan pilihan periode & kategori | P2 |
| FR-AUD-001 | Pencatatan aktivitas pengguna & perubahan data | P0 |
| FR-AUD-002 | Tampilan aktivitas terbaru | P1 |
| FR-AUD-003 | Riwayat perubahan data & audit log lengkap | P2 |
| FR-AUD-004 | Notifikasi data perlu diperbarui | P3 |

## 3. Katalog Entitas Data (nama konseptual — [ASUMSI] hingga skema final)

`PENGGUNA`, `PERAN`, `GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI`, `KABUPATEN_KOTA`, `BATAS_WILAYAH`, `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`, `DOKUMEN_PENDUKUNG`, `SUMBER_DATA`, `AUDIT_LOG`, `PENGATURAN`, `PENUGASAN_PETUGAS` (TBD), `PERMINTAAN_PERUBAHAN` (P2, TBD).

## 4. Katalog Diagram (lokasi: `../11-diagrams/`)

Setiap diagram = `<nama>.md` + sumber (`.puml` untuk use case & UML PlantUML, `.mmd` untuk Mermaid) + `<nama>.png` + `<nama>.svg`.

| Folder | Nama berkas (tanpa ekstensi) |
|---|---|
| `use-case/` | `uc-00-sistem-keseluruhan`, `uc-01-autentikasi`, `uc-02-infrastruktur`, `uc-03-peta-webgis`, `uc-04-pengguna-konfigurasi`, `uc-05-laporan-audit`, + `uc-spesifikasi.md` |
| `flowchart/` | `fc-01-login-rbac`, `fc-02-kelola-data-infrastruktur`, `fc-03-validasi-data`, `fc-04-tampil-peta-detail`, `fc-05-laporan`, `fc-06-kelola-pengguna`, `fc-07-konfigurasi-sistem` |
| `uml-lain/` | `activity-01-input-geometri-transmisi`, `sequence-01-login`, `sequence-02-simpan-data`, `sequence-03-muat-peta`, `class-01-domain`, `component-01-arsitektur`, `deployment-01-deployment`, `state-01-status-aset`, `state-02-status-verifikasi-data` |
| `erd/` | `erd-01-utama` |
| `ia/` | `ia-01-navigasi` |

Tautan dari dokumen lain memakai jalur relatif, mis. dari `04-functional-requirements/`: `../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md`.

## 5. Struktur Folder

Lihat [README.md](../README.md) untuk pohon folder lengkap dan petunjuk membaca.

## 6. Rantai Keterlacakan

PDF § → Tujuan (G-xx) → FR → Use Case (UC-xxx) → Test Case (TC-xxx). Rincian: [04-traceability-matrix.md](04-traceability-matrix.md).
