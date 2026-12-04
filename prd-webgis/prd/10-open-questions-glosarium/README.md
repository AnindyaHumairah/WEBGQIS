# 10 — Pertanyaan Terbuka, Glosarium, Audit, & Kesiapan Teknis

Folder ini merupakan pusat konsolidasi keputusan terbuka yang harus dikonfirmasi kepada PT PLN (Persero) UID Aceh, kamus istilah bersama (kelistrikan, WebGIS, dan teknis), laporan audit konsistensi lintas dokumen PRD, serta penilaian kesiapan rekayasa (*Engineering Readiness*).

Seluruh dokumen merujuk pada sumber kebenaran tunggal [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) ([sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt)) dan kontrak arsitektur pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

---

## Daftar Berkas

| Berkas | Ringkasan Isi |
|---|---|
| [01-open-questions.md](01-open-questions.md) | Daftar lengkap 35 pertanyaan terbuka (`OQ-001`–`OQ-035`) yang dipisahkan tegas ke dalam **A. Keputusan Pemblokir (Blocker — 9 item)**, **B. Keputusan Penting (Non-Blocker — 18 item)**, dan **C. Keputusan Opsional (8 item)**, lengkap dengan alasan, rekomendasi PRD, status, dan keterkaitan FR. |
| [02-glosarium-referensi.md](02-glosarium-referensi.md) | Kamus istilah domain kelistrikan, produk & WebGIS, istilah teknis implementasi, daftar akronim alfabetis, serta daftar dokumen rujukan primer dan standar teknis. |
| [03-audit-konsistensi.md](03-audit-konsistensi.md) | Audit konsistensi menyeluruh lintas dokumen PRD (kesesuaian FR-ID, OQ-ID, peran, matriks hak akses, entitas data, tautan berkas, serta kepatuhan terhadap sumber konsep PDF). |
| [04-engineering-readiness.md](04-engineering-readiness.md) | Penilaian kesiapan rekayasa (*Engineering Readiness Checklist*) sebelum masuk fase desain teknis rinci dan implementasi (PHP Native, MySQL, Bootstrap 5.3, Leaflet.js, GeoJSON). |

---

## Urutan Baca yang Disarankan

1. **Pemangku kepentingan & Pembimbing PLN:** Mulai dari [01-open-questions.md](01-open-questions.md) Bagian A (*Blocker*) untuk agenda rapat konfirmasi Gelombang 1, lalu gunakan [02-glosarium-referensi.md](02-glosarium-referensi.md) bila diperlukan penyamaan istilah.
2. **Tim Pengembang & QA:** Tinjau [01-open-questions.md](01-open-questions.md) untuk memahami batas asumsi sementara, lalu periksa [03-audit-konsistensi.md](03-audit-konsistensi.md) dan [04-engineering-readiness.md](04-engineering-readiness.md) sebelum memulai rancangan skema final dan pengkodean.

---

## Tautan ke Bagian PRD Terkait

- [00-analisis/02-gap-analysis.md](../00-analisis/02-gap-analysis.md) — Pemetaan awal celah informasi (*Stage 2*) ke `OQ-001`–`OQ-035`.
- [00-analisis/03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) — Kontrak label, peran, katalog FR, dan entitas.
- [09-quality-risk-release/03-dependensi-risiko.md](../09-quality-risk-release/03-dependensi-risiko.md) — Dependensi PLN dan risiko yang terkait langsung dengan pertanyaan terbuka.
- [09-quality-risk-release/04-release-roadmap.md](../09-quality-risk-release/04-release-roadmap.md) — Peta jalan rilis bertahap dan gerbang keputusan per fase.
