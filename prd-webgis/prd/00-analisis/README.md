# 00 — Analisis Konteks, Kesenjangan, Arsitektur & Keterlacakan PRD

Folder ini mendokumentasikan tahapan pra-penulisan dan tata kelola PRD ACEH POWER MAP sesuai alur kerja bertahap (Stage 1 sampai Stage 3) serta matriks keterlacakan menyeluruh dari dokumen sumber hingga skenario pengujian.

## Sumber Kebenaran Tunggal

Seluruh analisis di folder ini bertumpu pada satu dokumen sumber:
- [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) — Dokumen konsep awal (8 halaman, 13 bagian) untuk **PT PLN (Persero) UID Aceh**.
- [sumber-konsep-pdf.txt](sumber-konsep-pdf.txt) — Hasil ekstraksi teks penuh dari PDF untuk memudahkan pencarian dan rujukan baris/bagian.

## Daftar Berkas

| Berkas | Tahap | Ringkasan Isi |
|---|---|---|
| [01-analisis-konteks.md](01-analisis-konteks.md) | **Stage 1 — Analisis Konteks** | Klasifikasi ketat seluruh isi PDF: informasi terkonfirmasi, fitur eksisting vs usulan, aturan bisnis, batasan teknis, informasi yang belum tersedia, ambiguitas/kontradiksi internal, dan dependensi lintas modul. |
| [02-gap-analysis.md](02-gap-analysis.md) | **Stage 2 — Gap Analysis** | Daftar terprioritas celah informasi (*Critical / Blocker*, *Important*, *Optional*) yang memetakan setiap celah ke pertanyaan terbuka (`OQ-001` s.d. `OQ-035`) beserta dampak pengembangan dan rekomendasi awal. |
| [03-arsitektur-prd.md](03-arsitektur-prd.md) | **Stage 3 — Arsitektur PRD** | Kontrak bersama seluruh PRD: konvensi label (`[TERKONFIRMASI]`, `[USULAN]`, `[ASUMSI]`, `[TBD]`), skala prioritas, katalog `FR-ID` resmi, katalog entitas data, dan katalog 24 diagram. |
| [04-traceability-matrix.md](04-traceability-matrix.md) | **Keterlacakan End-to-End** | Pemetaan utuh: Bagian PDF (`§1–§13`) → Tujuan (`G-01` s.d. `G-17`) → Persyaratan Fungsional (`FR-*`) → Use Case (`UC-001` s.d. `UC-020`) → Diagram → Skenario Uji (`TC-*`) → Pertanyaan Terbuka (`OQ-*`). |
| [sumber-konsep-pdf.txt](sumber-konsep-pdf.txt) | **Lampiran Sumber** | Ekstraksi teks murni 8 halaman dokumen konsep PDF. |

## Cara Membaca Folder Ini

1. Mulailah dari [01-analisis-konteks.md](01-analisis-konteks.md) untuk memahami batas tegas antara **keputusan yang sudah tertulis** vs **usulan/asumsi**.
2. Lanjutkan ke [02-gap-analysis.md](02-gap-analysis.md) untuk melihat daftar blocker yang harus dikonfirmasi kepada pembimbing/petugas PT PLN (Persero) UID Aceh sebelum implementasi modul data dan hak akses diselesaikan.
3. Gunakan [03-arsitektur-prd.md](03-arsitektur-prd.md) sebagai kamus ID resmi saat membaca seluruh folder PRD (`01-overview` hingga `11-diagrams`).
4. Gunakan [04-traceability-matrix.md](04-traceability-matrix.md) saat melakukan tinjauan produk, perencanaan sprint, maupun verifikasi QA.
