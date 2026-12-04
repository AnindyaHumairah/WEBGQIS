# Product Requirements Document (PRD) — ACEH POWER MAP

**Aplikasi Pemetaan dan Monitoring Infrastruktur Kelistrikan Berbasis WebGIS untuk Wilayah Aceh**  
**Instansi:** PT PLN (Persero) UID Aceh  
**Versi Dokumen:** `0.1 (Draft — Menunggu Konfirmasi PLN)` | **Tanggal:** 2026-12-04  
**Sumber Kebenaran Tunggal:** [Konsep_ACEH_POWER_MAP.pdf](../Konsep_ACEH_POWER_MAP.pdf) ([ekstraksi teks](00-analisis/sumber-konsep-pdf.txt))

---

## Ringkasan Eksekutif & Statistik PRD

PRD ini merupakan spesifikasi teknis dan produk komprehensif yang disusun dalam **12 folder terstruktur** mengikuti 24 bagian standar PRD profesional (Stage 1 sampai Stage 6), dilengkapi **24 diagram arsitektur, alur kerja, dan UML** dalam format teks (`.md` + `.puml`/`.mmd`) sekaligus gambar beresolusi tinggi (`.png` & `.svg`).

| Metrik Spesifikasi | Jumlah | Rujukan Cepat |
|---|---|---|
| **Folder Terstruktur** | **12 folder** (`00` s.d. `11`) | Lihat peta direktori di bawah |
| **Tujuan Terukur** | **17 Tujuan** (`G-01`–`G-17`) | [05-goals-metrics.md](01-overview/05-goals-metrics.md) |
| **Modul & Persyaratan Fungsional** | **11 Modul / 70 FR-ID** (42 P0, 21 P1, 6 P2, 1 P3) | [04-functional-requirements/README.md](04-functional-requirements/README.md) |
| **Aturan Bisnis Terdaftar** | **175 BR** (`BR-1xx`–`BR-11xx`, 0 duplikasi) | Seluruh berkas `FR-*.md` |
| **Kriteria Penerimaan (*Given/When/Then*)** | **346 Kriteria** | Seluruh berkas `FR-*.md` |
| **Use Case UML** | **20 Use Case** (`UC-001`–`UC-020`) | [uc-spesifikasi.md](11-diagrams/use-case/uc-spesifikasi.md) |
| **Diagram (Use Case, Flowchart, UML Lain, ERD, IA)** | **24 Diagram** (`.md`, sumber, `.png`, `.svg`) | [11-diagrams/README.md](11-diagrams/README.md) |
| **Persyaratan Non-Fungsional (12 Kategori)** | **62+ NFR** | [03-nfr.md](08-api-integrasi-nfr/03-nfr.md) |
| **Error & Edge Cases / Risiko / Test Cases** | **42 Error** · **20 Risiko** · **46 Test Cases** | [09-quality-risk-release/README.md](09-quality-risk-release/README.md) |
| **Pertanyaan Terbuka (Konfirmasi PLN)** | **35 OQ** (**9 Blocker**, 18 Penting, 8 Opsional) | [01-open-questions.md](10-open-questions-glosarium/01-open-questions.md) |

> [!IMPORTANT]
> **Prinsip Kepatuhan Sumber:** Dokumen ini **tidak mengarang** keputusan bisnis, atribut resmi, kebijakan akses final, target angka, atau jadwal yang tidak didukung oleh PDF sumber. Setiap item dibedakan tegas dengan label:
> - **`[TERKONFIRMASI]`** — Keputusan eksplisit pada dokumen konsep PDF.
> - **`[USULAN]`** — Rancangan awal pada PDF yang masih perlu konfirmasi PT PLN (Persero) UID Aceh.
> - **`[ASUMSI]`** — Inferensi teknis/produk yang wajar untuk divalidasi tim dan PLN.
> - **`[TBD]`** — Belum ditentukan; selalu disertai alasan dan rekomendasi konkret.

---

## Peta Direktori & Daftar Isi (12 Folder)

| Folder | Cakupan Bagian PRD | Deskripsi Isi | Indeks Folder |
|---|---|---|---|
| **`00-analisis/`** | Stage 1–3 & Keterlacakan | Analisis konteks (`[TERKONFIRMASI]` vs `[USULAN]` vs ambigu), *gap analysis*, kontrak arsitektur PRD, dan matriks keterlacakan *end-to-end* (`PDF § → G → FR → UC → TC → OQ`). | [00-analisis/README.md](00-analisis/README.md) |
| **`01-overview/`** | Bagian 01–07 | Overview dokumen, ringkasan eksekutif, visi & strategi, pernyataan masalah, 17 tujuan & KPI, 3 persona (Admin, Petugas, Viewer), dan ruang lingkup (MVP, Out of Scope, Future, Constraints). | [01-overview/README.md](01-overview/README.md) |
| **`02-roles-permissions/`** | Bagian 08 | Definisi 3 peran, matriks hak akses CRUD per modul/aksi, dan 34 aturan penegakan RBAC sisi server (*fail-closed/default-deny*). | [02-roles-permissions/README.md](02-roles-permissions/README.md) |
| **`03-information-architecture/`** | Bagian 09 | Modul utama, hierarki navigasi per role, 9 halaman utama, dan matriks + diagram dependensi antar-modul. | [03-information-architecture/README.md](03-information-architecture/README.md) |
| **`04-functional-requirements/`** | Bagian 10 | Spesifikasi mendalam **70 FR** pada 11 berkas modul (`AUTH`, `DASH`, `MAP`, `GI`, `PBK`, `TRM`, `VAL`, `USR`, `CFG`, `RPT`, `AUD`), lengkap 25 field + 346 kriteria *Given/When/Then*. | [04-functional-requirements/README.md](04-functional-requirements/README.md) |
| **`05-user-flows/`** | Bagian 11 | 6 narasi alur perjalanan pengguna langkah demi langkah (Login, Kelola Data, Peta, Laporan, Pengguna, Konfigurasi) lengkap jalur sukses/gagal & sematan flowchart. | [05-user-flows/README.md](05-user-flows/README.md) |
| **`06-ui-ux/`** | Bagian 12 | Tanggung jawab halaman, komponen Bootstrap 5.3 + Leaflet, pola interaksi & 4 state (*empty/loading/error/success*), responsivitas & aksesibilitas, serta **10 wireframe ASCII**. | [06-ui-ux/README.md](06-ui-ux/README.md) |
| **`07-data/`** | Bagian 13 | 16 entitas konseptual & atribut, narasi + diagram ERD, siklus hidup data & *soft/hard delete*, serta spesifikasi data spasial GeoJSON (WGS 84, Point vs LineString sebenarnya). | [07-data/README.md](07-data/README.md) |
| **`08-api-integrasi-nfr/`** | Bagian 14–16 | Persyaratan kapabilitas API PHP Native & GeoJSON, integrasi eksternal (OpenStreetMap, GeoJSON PLN), 62+ NFR pada 12 kategori, dan spesifikasi notifikasi kontekstual. | [08-api-integrasi-nfr/README.md](08-api-integrasi-nfr/README.md) |
| **`09-quality-risk-release/`** | Bagian 17–22 | 42 skenario error & *edge cases*, 30 peristiwa analitik, 20 risiko & mitigasi, roadmap rilis (MVP/Fase 2/Fase 3), strategi QA + 46 *test case*, dan *Definition of Done* 9 area. | [09-quality-risk-release/README.md](09-quality-risk-release/README.md) |
| **`10-open-questions-glosarium/`** | Bagian 23–24 + Stage 5–6 | 35 pertanyaan terbuka (9 Blocker vs Non-Blocker), glosarium kelistrikan/WebGIS/teknis, **Audit Konsistensi (Stage 5)**, dan **Engineering Readiness Review (Stage 6)**. | [10-open-questions-glosarium/README.md](10-open-questions-glosarium/README.md) |
| **`11-diagrams/`** | UML, Flowchart, ERD, IA | **24 diagram** lengkap dalam `.md` + sumber (`.puml`/`.mmd`) + gambar `.png` & `.svg`: 6 Use Case (+ tabel spesifikasi 20 UC), 7 Flowchart, 9 UML lain (Activity, Sequence, Class, Component, Deployment, State), 1 ERD, 1 IA. | [11-diagrams/README.md](11-diagrams/README.md) |

---

## Panduan Membaca Berdasarkan Peran Tim

| Peran Pembaca | Urutan Baca yang Direkomendasikan |
|---|---|
| **Pembimbing / Pihak PT PLN (Persero) UID Aceh** | 1. [Executive Summary](01-overview/02-executive-summary.md) → 2. [Scope](01-overview/07-scope.md) → 3. [Permission Matrix](02-roles-permissions/02-permission-matrix.md) → 4. **[Daftar 9 Blocker & 35 Open Questions](10-open-questions-glosarium/01-open-questions.md)** → 5. [Diagram Use Case Utama](11-diagrams/use-case/uc-00-sistem-keseluruhan.md) |
| **Product Manager / Business Analyst** | 1. [Analisis Konteks](00-analisis/01-analisis-konteks.md) & [Gap Analysis](00-analisis/02-gap-analysis.md) → 2. [01-overview](01-overview/README.md) → 3. [Release Roadmap](09-quality-risk-release/04-release-roadmap.md) → 4. [Traceability Matrix](00-analisis/04-traceability-matrix.md) |
| **UI/UX Designer** | 1. [Personas](01-overview/06-personas.md) → 2. [Information Architecture](03-information-architecture/01-modul-navigasi.md) → 3. [06-ui-ux](06-ui-ux/README.md) (termasuk 10 Wireframe) → 4. [05-user-flows](05-user-flows/README.md) |
| **Frontend Developer (Bootstrap 5.3 + Leaflet.js)** | 1. [FR-MAP](04-functional-requirements/FR-MAP-peta-webgis.md) & [FR-TRM](04-functional-requirements/FR-TRM-transmisi.md) → 2. [Interaksi & State](06-ui-ux/02-interaksi-state.md) → 3. [API Requirements](08-api-integrasi-nfr/01-api-requirements.md) & [Data Spasial GeoJSON](07-data/04-data-spasial-geojson.md) → 4. [Sequence Muat Peta](11-diagrams/uml-lain/sequence-03-muat-peta.md) |
| **Backend Developer (PHP Native + MySQL)** | 1. [RBAC Rules](02-roles-permissions/03-rbac-rules.md) → 2. [04-functional-requirements](04-functional-requirements/README.md) → 3. [07-data](07-data/README.md) & [ERD](11-diagrams/erd/erd-01-utama.md) → 4. [API & Integrasi](08-api-integrasi-nfr/README.md) → 5. [Component Diagram](11-diagrams/uml-lain/component-01-arsitektur.md) |
| **QA Engineer** | 1. [QA & Testing Strategy + 46 TC](09-quality-risk-release/05-qa-testing.md) → 2. [42 Error & Edge Cases](09-quality-risk-release/01-error-edge-cases.md) → 3. Kriteria *Given/When/Then* di [04-functional-requirements](04-functional-requirements/README.md) → 4. [Definition of Done](09-quality-risk-release/06-definition-of-done.md) |

---

## Ringkasan Kesiapan Engineering & Langkah Selanjutnya

- **Audit Konsistensi (Stage 5):** Lulus — 0 tautan rusak, 0 duplikasi BR, 0 OQ yatim, 70/70 FR dan 24/24 diagram lengkap. Detail lengkap: [03-audit-konsistensi.md](10-open-questions-glosarium/03-audit-konsistensi.md).
- **Engineering Readiness (Stage 6):** Siap memulai perancangan UI/UX dan fondasi aplikasi (autentikasi, RBAC, manajemen pengguna, konfigurasi dasar, kerangka peta Leaflet); **9 Blocker** (`OQ-001`–`OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`) wajib dikonfirmasi bersama PT PLN (Persero) UID Aceh sebelum finalisasi skema aset dan rilis baseline `v1.0`. Detail lengkap: [04-engineering-readiness.md](10-open-questions-glosarium/04-engineering-readiness.md).
