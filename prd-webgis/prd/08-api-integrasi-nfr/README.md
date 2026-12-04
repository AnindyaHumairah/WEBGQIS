# 08 — API, Integrasi Eksternal, NFR & Notifikasi

Folder ini menetapkan persyaratan teknis non-UI dan lintas-sistem bagi **ACEH POWER MAP** berbasis tumpukan teknologi yang telah dikonfirmasi pada [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §2): backend **PHP Native**, basis data **MySQL**, antarmuka **Bootstrap 5.3 + JavaScript**, peta interaktif **Leaflet.js**, format spasial **GeoJSON**, dan peta dasar **OpenStreetMap**.

Seluruh isi mematuhi kontrak pelabelan dan katalog ID pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md). Angka target atau keputusan operasional yang tidak tercantum di PDF selalu diberi label **[TBD]** atau **[ASUMSI]** beserta alasan dan rekomendasi terukur.

---

## 1. Indeks Berkas

| No | Berkas | Ringkasan Cakupan | Status & Acuan Utama |
|---|---|---|---|
| 01 | [01-api-requirements.md](01-api-requirements.md) | Persyaratan API tingkat kapabilitas untuk PHP Native: prinsip umum, autentikasi sesi, otorisasi RBAC, konvensi request/response, validasi, transaksi/idempotensi/konkurensi, katalog error, kapabilitas endpoint GeoJSON, keamanan API, dan pemetaan endpoint per modul (`EP-…`). | [TERKONFIRMASI] stack & format GeoJSON (PDF §2); desain endpoint **[ASUMSI]**/`[TBD]` |
| 02 | [02-integrasi-eksternal.md](02-integrasi-eksternal.md) | Integrasi eksternal & ketergantungan pihak ketiga: OpenStreetMap tile server (risiko intranet PLN & fallback **[TBD]**), pustaka pihak ketiga (Bootstrap 5.3, Leaflet.js — lokal vs CDN **[TBD]**), alur masuk sumber data GeoJSON batas wilayah & aset resmi PLN (PDF §12), kebijakan webhook, *background jobs*, dan matriks risiko ketergantungan. | [TERKONFIRMASI] OSM, Bootstrap 5.3, Leaflet.js, sumber PLN (PDF §2, §12); fallback, CDN, webhook & *jobs* **[ASUMSI]**/`[TBD]` |
| 03 | [03-nfr.md](03-nfr.md) | Persyaratan Non-Fungsional (*Non-Functional Requirements*) dengan ID `NFR-<KAT>-<NNN>` lengkap pada **12 kategori**: Performa (`PERF`), Skalabilitas (`SCAL`), Ketersediaan (`AVAIL`), Keandalan (`REL`), Keamanan (`SEC`), Privasi (`PRIV`), Aksesibilitas (`A11Y`), Maintainability (`MAINT`), Observability (`OBS`), Kompatibilitas (`COMP`), Integritas Data (`DATA`), dan Backup & Recovery (`BKP`). | Arah kualitas dari PDF §1, §2, §8, §10; target angka spesifik **[TBD]** + rekomendasi terukur |
| 04 | [04-notifikasi.md](04-notifikasi.md) | Spesifikasi notifikasi yang relevan dengan konteks aplikasi saja (tanpa push mobile/SMS/WhatsApp): pesan pemberitahuan & mode pemeliharaan in-app (`FR-CFG-006`), penanda data belum lengkap/perlu diperiksa di dashboard (`FR-VAL-007`), notifikasi data perlu diperbarui Fase 3 (`FR-AUD-004`), notifikasi status persetujuan Fase 2 (`FR-VAL-008`), dan opsi kanal email/reset sandi (`FR-USR-005`). | [TERKONFIRMASI] fitur pemeliharaan, penanda dashboard, notifikasi Fase 3 (PDF §7, §8, §11.2); kanal email & detail **[TBD]** |

---

## 2. Legenda Label Status

| Label | Arti |
|---|---|
| **[TERKONFIRMASI]** | Tertulis di PDF sebagai keputusan/rancangan tetap. |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal yang perlu konfirmasi PT PLN (Persero) UID Aceh. |
| **[ASUMSI]** | Inferensi teknis penulis PRD agar arsitektur dapat diimplementasikan dan diuji; wajib divalidasi. |
| **[TBD]** | Belum ditetapkan dalam PDF; selalu disertai alasan dan rekomendasi sementara. |

---

## 3. Keterkaitan Lintas Folder

- **Alur Pengguna:** [05-user-flows/README.md](../05-user-flows/README.md)
- **Persyaratan Fungsional:** `../04-functional-requirements/`
- **Arsitektur & Deployment:** [component-01-arsitektur.md](../11-diagrams/uml-lain/component-01-arsitektur.md), [deployment-01-deployment.md](../11-diagrams/uml-lain/deployment-01-deployment.md)
- **Error, Risiko & Pengujian:** `../09-quality-risk-release/`
- **Pertanyaan Terbuka:** [01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md)
