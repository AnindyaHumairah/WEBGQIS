# 09 — Kualitas, Risiko, dan Rilis (*Quality, Risk & Release*)

Folder ini memuat spesifikasi penanganan kesalahan & kasus tepi, analitik produk, ketergantungan & manajemen risiko, peta jalan rilis bertahap, strategi pengujian QA beserta skenario uji, serta *Definition of Done* (DoD) untuk **ACEH POWER MAP**.

Seluruh dokumen disusun berdasarkan satu-satunya sumber kebenaran [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) ([sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt)) dan tunduk pada kontrak penamaan, prioritas, serta katalog ID pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

Label status informasi yang digunakan konsisten di seluruh folder:
- **[TERKONFIRMASI]** — Tertulis di PDF konsep sebagai keputusan/ketetapan.
- **[USULAN]** — Tertulis di PDF konsep sebagai rancangan awal/usulan.
- **[ASUMSI]** — Inferensi teknis/operasional penulis PRD yang perlu divalidasi.
- **[TBD]** — Belum ditetapkan; disertai alasan dan rekomendasi penetapan (tanpa mengarang tanggal kalender, target angka, atau kapasitas tim).

---

## Daftar Berkas

| Berkas | Bagian Master | Ringkasan Isi |
|---|---|---|
| [01-error-edge-cases.md](01-error-edge-cases.md) | Bagian 17 | Prinsip penanganan error, pemetaan kode error logis, serta 42 skenario kesalahan & kasus tepi (`ERR-001`–`ERR-042`) mencakup input, keamanan/RBAC, jaringan, konkurensi, spasial/WebGIS, unggahan berkas, referensi data, laporan, dan audit log. |
| [02-analytics-events.md](02-analytics-events.md) | Bagian 18 | Katalog peristiwa produk (`EVT-001`–`EVT-030`), properti wajib, metrik perilaku, adopsi/konversi tugas, metrik operasional, larangan pengumpulan data sensitif, dan metode pengumpulan **[TBD]**. |
| [03-dependensi-risiko.md](03-dependensi-risiko.md) | Bagian 19 | Daftar dependensi (teknis, pihak ketiga, tim/PLN, antar-modul) serta register risiko (`RSK-001`–`RSK-020`) lengkap dengan kategori, dampak, kemungkinan, mitigasi konkret, dan kontingensi. |
| [04-release-roadmap.md](04-release-roadmap.md) | Bagian 20 | Peta jalan rilis bertahap: MVP / Versi Pertama (PDF §11.1), Fase 2 (PDF §11.2), Fase 3 (PDF §11.2 lanjutan), dan Peningkatan Masa Depan — lengkap dengan FR-ID persis, dependensi, *exit criteria*, dan DoD fase (jadwal & kapasitas **[TBD]**). |
| [05-qa-testing.md](05-qa-testing.md) | Bagian 21 | Strategi pengujian menyeluruh (fungsional, integrasi, E2E, regresi, keamanan, performa, aksesibilitas, data spasial), manajemen cacat, serta 44 skenario uji representatif (`TC-<MODUL>-<NNN>`) mencakup seluruh 11 modul FR. |
| [06-definition-of-done.md](06-definition-of-done.md) | Bagian 22 | Daftar periksa *Definition of Done* (DoD) terukur untuk 9 area: Persyaratan Produk, UI/UX, Frontend, Backend, Integrasi API, Database & Data Spasial, Testing & QA, Dokumentasi, serta Deployment & Operasional. |

---

## Urutan Baca yang Disarankan

1. [04-release-roadmap.md](04-release-roadmap.md) — memahami tahapan rilis dan cakupan FR tiap fase.
2. [03-dependensi-risiko.md](03-dependensi-risiko.md) — memahami ketergantungan PLN/eksternal dan mitigasi risiko utama.
3. [01-error-edge-cases.md](01-error-edge-cases.md) — memahami perilaku sistem pada kondisi gagal dan kasus tepi.
4. [05-qa-testing.md](05-qa-testing.md) — memahami pendekatan verifikasi dan skenario uji per modul.
5. [06-definition-of-done.md](06-definition-of-done.md) — memahami ambang selesai sebelum serah terima/rilis.
6. [02-analytics-events.md](02-analytics-events.md) — memahami instrumentasi peristiwa produk dan pemantauan adopsi/operasional.

---

## Tautan ke Bagian PRD Terkait

- [00-analisis/03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) — Kontrak arsitektur PRD dan katalog FR-ID.
- [00-analisis/02-gap-analysis.md](../00-analisis/02-gap-analysis.md) — Analisis kesenjangan dan pemetaan celah ke OQ.
- [01-overview/05-goals-metrics.md](../01-overview/05-goals-metrics.md) — Tujuan (`G-01`–`G-17`), KPI (`KPI-01`–`KPI-11`), dan kriteria sukses.
- [01-overview/07-scope.md](../01-overview/07-scope.md) — Ruang lingkup dalam, luar, dan masa depan.
- [02-roles-permissions/02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) — Matriks hak akses dan aturan RBAC.
- [08-api-integrasi-nfr/01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) — Kontrak kapabilitas API dan katalog kode error.
- [10-open-questions-glosarium/01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md) — Daftar pertanyaan terbuka (`OQ-001`–`OQ-035`).
