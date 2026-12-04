# 04 — Matriks Keterlacakan (*End-to-End Traceability Matrix*)

Dokumen ini memetakan keterlacakan menyeluruh (*forward* dan *backward traceability*) untuk memastikan **tidak ada kebutuhan dari dokumen konsep yang tertinggal**, dan **tidak ada fitur yang dibuat tanpa dasar tujuan bisnis atau sumber rujukan**.

**Rantai Keterlacakan:**
`Sumber PDF (§)` → `Tujuan (G-01..G-17)` → `Persyaratan Fungsional (FR-*)` → `Use Case (UC-001..UC-020)` → `Diagram` → `Skenario Uji (TC-*)` → `Pertanyaan Terbuka (OQ-*)`

---

## 1. Ringkasan Cakupan Keterlacakan

| Artefak | Jumlah Terverifikasi | Lokasi Sumber |
|---|---|---|
| Bagian Dokumen Konsep | 13 bagian (§1–§13) | [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) |
| Tujuan Bisnis/Produk/Pengguna/Operasional | 17 (`G-01` s.d. `G-17`) | [05-goals-metrics.md](../01-overview/05-goals-metrics.md) |
| Modul & Persyaratan Fungsional | 11 modul / **70 FR** | [04-functional-requirements/README.md](../04-functional-requirements/README.md) |
| Aturan Bisnis Terdaftar | **175 BR** (`BR-1xx`–`BR-11xx`) | Seluruh berkas `FR-*.md` |
| Kriteria Penerimaan (*Given/When/Then*) | **346 kriteria** | Seluruh berkas `FR-*.md` |
| Use Case UML | **20 UC** (`UC-001` s.d. `UC-020`) | [uc-spesifikasi.md](../11-diagrams/use-case/uc-spesifikasi.md) |
| Diagram (`.md` + sumber + `.png` + `.svg`) | **24 diagram** | [11-diagrams/README.md](../11-diagrams/README.md) |
| Persyaratan Non-Fungsional | **62+ NFR** (12 kategori) | [03-nfr.md](../08-api-integrasi-nfr/03-nfr.md) |
| Skenario Uji Representatif | **46 TC** (11 modul) | [05-qa-testing.md](../09-quality-risk-release/05-qa-testing.md) |
| Pertanyaan Terbuka | **35 OQ** (`OQ-001` s.d. `OQ-035`) | [01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md) |

---

## 2. Matriks Keterlacakan per Modul & FR (70 FR-ID)

### 2.1 Modul Autentikasi & Otorisasi (`FR-AUTH`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-AUTH-001` | Halaman Landing | P1 | §5 | `G-01`, `G-10` | `UC-001` | `uc-01`, `fc-01`, `ia-01` | `TC-AUTH-001` | `OQ-009` |
| `FR-AUTH-002` | Login pengguna internal | P0 | §5, §6, §11.1 | `G-07`, `G-11`, `G-12` | `UC-001` | `uc-01`, `fc-01`, `sequence-01` | `TC-AUTH-001`, `TC-AUTH-002`, `TC-AUTH-003` | `OQ-013`, `OQ-020` |
| `FR-AUTH-003` | Logout & manajemen sesi | P0 | §5, §6 | `G-07` | `UC-002` | `uc-01`, `fc-01`, `sequence-01` | `TC-AUTH-004` | `OQ-013` |
| `FR-AUTH-004` | Otorisasi berbasis role (RBAC) | P0 | §1, §3, §9, §11.1 | `G-07`, `G-13` | `UC-001` | `uc-00`, `uc-01`, `fc-01` | `TC-AUTH-005` | `OQ-005`, `OQ-010`, `OQ-011` |
| `FR-AUTH-005` | Kebijakan akses Viewer | P0 (TBD) | §5, §6.3 | `G-07`, `G-13` | `UC-001` | `uc-01`, `fc-01` | `TC-AUTH-005` | `OQ-009`, `OQ-005` |

### 2.2 Modul Dashboard (`FR-DASH`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-DASH-001` | Dashboard Admin | P0 | §5, §7.1, §11.1 | `G-05`, `G-12`, `G-14` | `UC-003`, `UC-019` | `uc-00`, `ia-01` | `TC-DASH-001` | `OQ-006`, `OQ-028` |
| `FR-DASH-002` | Dashboard Petugas | P0 | §5, §7.2, §11.1 | `G-05`, `G-11` | `UC-003`, `UC-019` | `uc-00`, `ia-01` | `TC-DASH-002` | `OQ-011`, `OQ-028`, `OQ-030` |
| `FR-DASH-003` | Dashboard Viewer (baca-saja) | P0 | §5, §7.3, §11.1 | `G-05`, `G-13` | `UC-003` | `uc-00`, `ia-01` | `TC-DASH-003` | `OQ-005`, `OQ-009` |
| `FR-DASH-004` | Akses cepat & routing dashboard per role | P1 | §6, §7 | `G-05`, `G-10` | `UC-003` | `fc-01`, `ia-01` | `TC-AUTH-001`, `TC-DASH-004` | `OQ-009` |

### 2.3 Modul Peta WebGIS (`FR-MAP`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-MAP-001` | Peta dasar OpenStreetMap & kontrol navigasi | P0 | §1, §2, §5, §11.1 | `G-02`, `G-04`, `G-10` | `UC-004` | `uc-03`, `fc-04`, `sequence-03` | `TC-MAP-001`, `TC-MAP-005` | `OQ-014`, `OQ-026` |
| `FR-MAP-002` | Layer batas administrasi Aceh | P0 | §5, §8, §11.1 | `G-02`, `G-04` | `UC-004` | `uc-03`, `fc-04`, `sequence-03` | `TC-MAP-001`, `TC-MAP-005` | `OQ-017`, `OQ-022`, `OQ-025` |
| `FR-MAP-003` | Layer titik Gardu Induk | P0 | §1, §4.1, §11.1 | `G-02`, `G-04` | `UC-004` | `uc-03`, `fc-04`, `sequence-03` | `TC-MAP-001` | `OQ-003`, `OQ-008` |
| `FR-MAP-004` | Layer titik Pembangkit | P0 | §1, §4.2, §11.1 | `G-02`, `G-04` | `UC-004` | `uc-03`, `fc-04`, `sequence-03` | `TC-MAP-001` | `OQ-003`, `OQ-008` |
| `FR-MAP-005` | Layer garis Jaringan Transmisi | P0 | §1, §4.3, §11.1 | `G-02`, `G-03`, `G-04` | `UC-004` | `uc-03`, `fc-04`, `sequence-03` | `TC-MAP-001` | `OQ-004`, `OQ-008`, `OQ-025` |
| `FR-MAP-006` | Popup & panel detail objek | P0 | §2, §3.3, §5, §11.1 | `G-04`, `G-10`, `G-13` | `UC-005` | `uc-03`, `fc-04`, `sequence-03` | `TC-MAP-002` | `OQ-001`, `OQ-005` |
| `FR-MAP-007` | Legenda & kontrol layer | P1 | §5, §8, §11.1 | `G-04`, `G-10` | `UC-004` | `uc-03`, `fc-04` | `TC-MAP-003` | `OQ-008` |
| `FR-MAP-008` | Pencarian objek pada peta | P1 | §1, §5 | `G-04`, `G-10` | `UC-006` | `uc-03`, `fc-04` | `TC-MAP-004` | `OQ-002` |
| `FR-MAP-009` | Filter spasial & pencarian lanjutan | P2 | §11.2 | `G-10`, `G-17` | `UC-006` | `uc-03` | `TC-MAP-006` | `OQ-025` |

### 2.4 Modul Gardu Induk (`FR-GI`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-GI-001` | Daftar, pencarian, filter, urut Gardu Induk | P0 | §5, §11.1 | `G-01`, `G-06`, `G-10` | `UC-006`, `UC-007` | `uc-02`, `fc-02` | `TC-GI-002` | `OQ-001`, `OQ-005` |
| `FR-GI-002` | Detail Gardu Induk | P0 | §4.1, §5, §11.1 | `G-01`, `G-06`, `G-13` | `UC-005`, `UC-007` | `uc-02`, `fc-02` | `TC-GI-002` | `OQ-001`, `OQ-005`, `OQ-023` |
| `FR-GI-003` | Tambah Gardu Induk | P0 | §3, §4.1, §5, §9 | `G-03`, `G-06`, `G-11`, `G-12` | `UC-007`, `UC-011` | `uc-02`, `fc-02`, `fc-03`, `sequence-02` | `TC-GI-001` | `OQ-001`–`003`, `OQ-006`, `OQ-011` |
| `FR-GI-004` | Ubah Gardu Induk | P0 | §3, §4.1, §5, §9 | `G-03`, `G-06`, `G-11`, `G-12` | `UC-007`, `UC-011` | `uc-02`, `fc-02`, `fc-03`, `sequence-02` | `TC-GI-003` | `OQ-006`, `OQ-011`, `OQ-032` |
| `FR-GI-005` | Hapus Gardu Induk | P1 | §9 | `G-06`, `G-07` | `UC-007` | `uc-02`, `fc-02`, `state-01` | `TC-GI-005` | `OQ-010` |
| `FR-GI-006` | Dokumentasi pendukung Gardu Induk | P1 | §4.1, §10 | `G-03`, `G-06` | `UC-012` | `uc-02`, `fc-02` | `TC-GI-004` | `OQ-005`, `OQ-018` |
| `FR-GI-007` | Penentuan koordinat GI melalui peta | P1 | §4.1, §10 | `G-03`, `G-11` | `UC-007` | `uc-03`, `fc-02`, `fc-03` | `TC-GI-001` | `OQ-003`, `OQ-022` |

### 2.5 Modul Pembangkit (`FR-PBK`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-PBK-001` | Daftar, pencarian, filter, urut Pembangkit | P0 | §5, §11.1 | `G-01`, `G-06`, `G-10` | `UC-006`, `UC-008` | `uc-02`, `fc-02` | `TC-PBK-002` | `OQ-001`, `OQ-005` |
| `FR-PBK-002` | Detail Pembangkit | P0 | §4.2, §5, §11.1 | `G-01`, `G-06`, `G-13` | `UC-005`, `UC-008` | `uc-02`, `fc-02` | `TC-PBK-002` | `OQ-001`, `OQ-005`, `OQ-023` |
| `FR-PBK-003` | Tambah Pembangkit | P0 | §3, §4.2, §5, §9 | `G-03`, `G-06`, `G-11`, `G-12` | `UC-008`, `UC-011` | `uc-02`, `fc-02`, `fc-03`, `sequence-02` | `TC-PBK-001`, `TC-PBK-003` | `OQ-001`–`003`, `OQ-006`, `OQ-011`, `OQ-029` |
| `FR-PBK-004` | Ubah Pembangkit | P0 | §3, §4.2, §5, §9 | `G-03`, `G-06`, `G-11`, `G-12` | `UC-008`, `UC-011` | `uc-02`, `fc-02`, `fc-03`, `sequence-02` | `TC-PBK-002`, `TC-PBK-003` | `OQ-006`, `OQ-011`, `OQ-032` |
| `FR-PBK-005` | Hapus Pembangkit | P1 | §9 | `G-06`, `G-07` | `UC-008` | `uc-02`, `fc-02`, `state-01` | `TC-PBK-004` | `OQ-010` |
| `FR-PBK-006` | Dokumentasi pendukung Pembangkit | P1 | §4.2, §10 | `G-03`, `G-06` | `UC-012` | `uc-02`, `fc-02` | `TC-PBK-002` | `OQ-005`, `OQ-018` |
| `FR-PBK-007` | Penentuan koordinat Pembangkit melalui peta | P1 | §4.2, §10 | `G-03`, `G-11` | `UC-008` | `uc-03`, `fc-02`, `fc-03` | `TC-PBK-001` | `OQ-003`, `OQ-022` |

### 2.6 Modul Jaringan Transmisi (`FR-TRM`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-TRM-001` | Daftar, pencarian, filter, urut Transmisi | P0 | §5, §11.1 | `G-01`, `G-06`, `G-10` | `UC-006`, `UC-009` | `uc-02`, `fc-02` | `TC-TRM-004` | `OQ-001`, `OQ-005` |
| `FR-TRM-002` | Detail Transmisi | P0 | §4.3, §5, §11.1 | `G-01`, `G-06`, `G-13` | `UC-005`, `UC-009` | `uc-02`, `fc-02` | `TC-TRM-004` | `OQ-001`, `OQ-005`, `OQ-023` |
| `FR-TRM-003` | Tambah Transmisi (atribut) | P0 | §3, §4.3, §5, §9 | `G-03`, `G-06`, `G-11`, `G-12` | `UC-009`, `UC-011` | `uc-02`, `fc-02`, `sequence-02` | `TC-TRM-001` | `OQ-001`, `OQ-006`, `OQ-011`, `OQ-024` |
| `FR-TRM-004` | Ubah atribut Transmisi | P0 | §3, §4.3, §5, §9 | `G-03`, `G-06`, `G-11`, `G-12` | `UC-009`, `UC-011` | `uc-02`, `fc-02`, `sequence-02` | `TC-TRM-003` | `OQ-006`, `OQ-011`, `OQ-032` |
| `FR-TRM-005` | Input & ubah geometri jalur (GeoJSON) | P0 | §2, §4.3, §10, §11.1 | `G-02`, `G-03`, `G-06` | `UC-010`, `UC-011` | `uc-02`, `fc-02`, `fc-03`, `activity-01` | `TC-TRM-001`, `TC-TRM-003` | `OQ-004`, `OQ-021`, `OQ-022`, `OQ-025` |
| `FR-TRM-006` | Hapus Transmisi | P1 | §9 | `G-06`, `G-07` | `UC-009` | `uc-02`, `fc-02`, `state-01` | `TC-TRM-005` | `OQ-010` |
| `FR-TRM-007` | Dokumentasi pendukung Transmisi | P1 | §4.3, §10 | `G-03`, `G-06` | `UC-012` | `uc-02`, `fc-02` | `TC-TRM-004` | `OQ-005`, `OQ-018` |
| `FR-TRM-008` | Relasi Gardu Induk asal & tujuan | P1 | §4.3 | `G-01`, `G-06`, `G-15` | `UC-009` | `erd-01`, `class-01`, `activity-01` | `TC-GI-005`, `TC-TRM-001`, `TC-TRM-002` | `OQ-001` |

### 2.7 Modul Validasi & Kredibilitas Data (`FR-VAL`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-VAL-001` | Validasi kelengkapan & format atribut | P0 | §6.2, §10 | `G-03`, `G-15` | `UC-011` | `uc-02`, `fc-03`, `sequence-02` | `TC-TRM-002`, `TC-VAL-004` | `OQ-001`, `OQ-023` |
| `FR-VAL-002` | Validasi koordinat titik | P0 | §4 catatan, §10 | `G-03`, `G-15` | `UC-011` | `uc-02`, `fc-03` | `TC-VAL-001` | `OQ-003`, `OQ-017`, `OQ-022` |
| `FR-VAL-003` | Validasi geometri jalur | P0 | §4 catatan, §10 | `G-03`, `G-15` | `UC-010`, `UC-011` | `uc-02`, `fc-03`, `activity-01` | `TC-VAL-002` | `OQ-004`, `OQ-021`, `OQ-022` |
| `FR-VAL-004` | Deteksi duplikasi data | P0 | §10 | `G-03`, `G-15` | `UC-011` | `uc-02`, `fc-03`, `sequence-02` | `TC-VAL-003` | `OQ-002` |
| `FR-VAL-005` | Pencatatan sumber & waktu pembaruan data | P0 | §1, §10 | `G-03`, `G-15` | `UC-011` | `uc-02`, `fc-02`, `fc-03`, `erd-01` | `TC-GI-001` | `OQ-003`, `OQ-004` |
| `FR-VAL-006` | Pembatasan atribut/dokumen (visibilitas Viewer) | P0 (TBD) | §3.3, §4, §9, §10, §12 | `G-07`, `G-13`, `G-15` | `UC-005`, `UC-017` | `uc-02`, `fc-04`, `sequence-03` | `TC-MAP-002`, `TC-VAL-004`, `TC-RPT-002` | `OQ-005`, `OQ-034` |
| `FR-VAL-007` | Penanda data belum lengkap / perlu diperiksa | P1 | §7.1, §7.2, §10 | `G-05`, `G-15` | `UC-011` | `fc-03`, `state-02` | `TC-DASH-002`, `TC-VAL-004` | `OQ-028` |
| `FR-VAL-008` | Persetujuan perubahan data Petugas oleh Admin | P2 (TBD) | §6.2, §7.1, §9, §11.2, §12 | `G-15`, `G-17` | `UC-013` | `uc-02`, `fc-02`, `state-01` | `TC-VAL-005` | `OQ-006` |

### 2.8 Modul Manajemen Pengguna (`FR-USR`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-USR-001` | Daftar & pencarian pengguna | P0 | §3.1, §5 | `G-07`, `G-12` | `UC-014` | `uc-04`, `fc-06` | `TC-USR-001` | `OQ-020` |
| `FR-USR-002` | Tambah akun pengguna | P0 | §3.1, §5 | `G-07`, `G-12` | `UC-014` | `uc-04`, `fc-06` | `TC-USR-001` | `OQ-013`, `OQ-020` |
| `FR-USR-003` | Ubah akun & penetapan role | P0 | §3.1, §5, §8 | `G-07`, `G-12` | `UC-014` | `uc-04`, `fc-06` | `TC-USR-002`, `TC-USR-003` | `OQ-007` |
| `FR-USR-004` | Aktif/nonaktif akun | P0 | §8 | `G-07`, `G-12` | `UC-014` | `uc-04`, `fc-06` | `TC-AUTH-003`, `TC-USR-002`, `TC-USR-003` | `OQ-013` |
| `FR-USR-005` | Reset sandi oleh Admin | P0 | §8 | `G-07`, `G-12` | `UC-015` | `uc-04`, `fc-06` | `TC-USR-004` | `OQ-013` |
| `FR-USR-006` | Penetapan penugasan Petugas | P1 (TBD) | §3.2, §6.2, §9 | `G-07`, `G-11` | `UC-014` | `uc-04`, `fc-06`, `erd-01` | `TC-PBK-003`, `TC-USR-004` | `OQ-011` |

### 2.9 Modul Konfigurasi Sistem (`FR-CFG`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-CFG-001` | Konfigurasi identitas aplikasi | P1 | §8, §11.1 | `G-08`, `G-12` | `UC-016` | `uc-04`, `fc-07` | `TC-CFG-001` | `OQ-007`, `OQ-008` |
| `FR-CFG-002` | Konfigurasi tampilan | P2 | §2, §8 | `G-08`, `G-17` | `UC-016` | `uc-04`, `fc-07` | `TC-CFG-001` | `OQ-008` |
| `FR-CFG-003` | Konfigurasi peta (peta dasar, pusat, zoom, simbol, legenda) | P1 | §8, §11.1, §11.2 | `G-04`, `G-08` | `UC-016` | `uc-04`, `fc-07` | `TC-CFG-001` | `OQ-008`, `OQ-017`, `OQ-026` |
| `FR-CFG-004` | Konfigurasi kategori data (jenis pembangkit, tegangan, status) | P0 | §8, §11.1 | `G-06`, `G-08` | `UC-016` | `uc-04`, `fc-07`, `erd-01` | `TC-PBK-001`, `TC-CFG-002` | `OQ-029` |
| `FR-CFG-005` | Konfigurasi laporan | P2 | §8 | `G-08`, `G-09`, `G-17` | `UC-016` | `uc-04`, `fc-07` | `TC-RPT-001` | `OQ-008`, `OQ-012` |
| `FR-CFG-006` | Pesan pemberitahuan & mode pemeliharaan | P1 | §8 | `G-08`, `G-12` | `UC-020` | `uc-04`, `fc-01`, `fc-07` | `TC-CFG-003` | `OQ-033` |
| `FR-CFG-007` | Batas pengaturan teknis (dikecualikan dari formulir Admin) | P0 | §8 | `G-08`, `G-16` | `UC-016` | `uc-04`, `fc-07`, `component-01`, `deployment-01` | `TC-CFG-004` | `OQ-007`, `OQ-014` |

### 2.10 Modul Laporan (`FR-RPT`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-RPT-001` | Rekap laporan infrastruktur | P0 | §5, §11.1 | `G-09`, `G-12`, `G-13` | `UC-017` | `uc-05`, `fc-05` | `TC-RPT-001` | `OQ-008`, `OQ-027` |
| `FR-RPT-002` | Filter laporan | P1 | §5, §8 | `G-09`, `G-10` | `UC-017` | `uc-05`, `fc-05` | `TC-RPT-001` | `OQ-027` |
| `FR-RPT-003` | Unduh data laporan (format TBD) | P1 | §5, §11.1 | `G-09` | `UC-018` | `uc-05`, `fc-05` | `TC-RPT-002` | `OQ-012`, `OQ-027` |
| `FR-RPT-004` | Kontrol akses laporan per role | P0 | §3, §5, §9 | `G-07`, `G-09`, `G-13` | `UC-017`, `UC-018` | `uc-05`, `fc-05` | `TC-RPT-002` | `OQ-005`, `OQ-027` |
| `FR-RPT-005` | Ekspor dengan pilihan periode & kategori | P2 | §11.2 | `G-09`, `G-17` | `UC-018` | `uc-05`, `fc-05` | `TC-RPT-001` | `OQ-012` |

### 2.11 Modul Audit Log & Notifikasi (`FR-AUD`)

| FR-ID | Nama Fitur | Prioritas | PDF § | Tujuan | Use Case | Diagram Terkait | Test Case | OQ Terkait |
|---|---|---|---|---|---|---|---|---|
| `FR-AUD-001` | Pencatatan aktivitas pengguna & perubahan data | P0 | §3.1, §6.1, §7.1 | `G-12`, `G-14` | `UC-019` | `uc-02`, `fc-01`, `fc-02`, `fc-06`, `fc-07` | `TC-AUD-001` | `OQ-015` |
| `FR-AUD-002` | Tampilan aktivitas terbaru | P1 | §3.1, §3.2, §7.1, §7.2 | `G-12`, `G-14` | `UC-019` | `uc-05` | `TC-AUD-002` | `OQ-030` |
| `FR-AUD-003` | Riwayat perubahan data & audit log lengkap | P2 | §11.2 | `G-14`, `G-17` | `UC-019` | `uc-05`, `erd-01` | `TC-AUD-002` | `OQ-015` |
| `FR-AUD-004` | Notifikasi data perlu diperbarui | P3 | §11.2 | `G-15`, `G-17` | `UC-019` | `uc-05`, `state-02` | `TC-AUD-002` | `OQ-035` |

---

## 3. Verifikasi Cakupan Bagian Dokumen Sumber (PDF §1–§13)

| Bagian PDF | Isi Utama | Terlacak ke Dokumen PRD |
|---|---|---|
| §1 Ringkasan Sistem | Definisi WebGIS Aceh, 3 aset, tujuan pengalaman, prinsip utama | `01-overview/02..05`, `04-functional-requirements/` |
| §2 Identitas & Teknologi | Nama, instansi, stack (PHP Native, MySQL, Bootstrap 5.3, JS, Leaflet, GeoJSON, OSM), gaya korporat | `01-overview/01,07`, `06-ui-ux/01`, `08-api-integrasi-nfr/01..03`, `11-diagrams/uml-lain/component-01` |
| §3 Target Pengguna | Admin, Petugas, Viewer | `01-overview/06`, `02-roles-permissions/01..03` |
| §4 Informasi Infrastruktur | Atribut awal GI, Pembangkit, Transmisi + catatan koordinat & geometri sebenarnya | `04-functional-requirements/FR-GI,PBK,TRM`, `07-data/01,04` |
| §5 Halaman & Fitur Utama | 9 halaman (Landing/Login s.d. Konfigurasi) | `03-information-architecture/01`, `06-ui-ux/01,04` |
| §6 Alur Pengalaman Pengguna | Alur Admin, Petugas, Viewer | `05-user-flows/*`, `11-diagrams/flowchart/*` |
| §7 Rancangan Dashboard | Dashboard Admin, Petugas, Viewer | `04-functional-requirements/FR-DASH`, `06-ui-ux/04` |
| §8 Konfigurasi Sistem | 7 kelompok web + larangan pengaturan teknis | `04-functional-requirements/FR-CFG,FR-USR`, `11-diagrams/flowchart/fc-07` |
| §9 Hak Akses & Batasan Role | Matriks rancangan awal & catatan konfirmasi | `02-roles-permissions/02,03`, `04-functional-requirements/FR-AUTH` |
| §10 Pengelolaan & Validasi Data | 6 prinsip pemeriksaan & pembatasan publikasi | `04-functional-requirements/FR-VAL`, `11-diagrams/flowchart/fc-03` |
| §11 Ruang Lingkup Pengembangan | Fokus versi pertama (§11.1) & bertahap (§11.2) | `01-overview/07`, `09-quality-risk-release/04` |
| §12 Hal Perlu Dikonfirmasi PLN | 8 butir konfirmasi wajib | `00-analisis/02`, `10-open-questions-glosarium/01` (`OQ-001`–`OQ-008`) |
| §13 Ringkasan Satu Kalimat | Definisi ringkas & penegasan status konsep awal | `01-overview/01,02`, `10-open-questions-glosarium/04` |

**Kesimpulan Keterlacakan:** 100% bagian PDF (§1–§13), 17/17 tujuan (`G-01`–`G-17`), 70/70 persyaratan fungsional (`FR-*`), 20/20 use case (`UC-001`–`UC-020`), dan 46/46 skenario uji (`TC-*`) saling tertaut tanpa celah terputus (*zero orphan requirements*).
