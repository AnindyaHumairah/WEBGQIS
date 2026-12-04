# 01 — Dokumen Overview PRD ACEH POWER MAP

> Dokumen ini adalah pintu masuk PRD. Seluruh isi bersumber dari [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) (selanjutnya **PDF §x**) dan mengikuti kontrak penulisan pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

## 1. Identitas Dokumen

| Item | Isi | Status |
|---|---|---|
| Nama produk | **ACEH POWER MAP** | [TERKONFIRMASI] (PDF §2) |
| Jenis sistem | Web Geographic Information System (WebGIS) | [TERKONFIRMASI] (PDF §2) |
| Judul dokumen | Product Requirements Document (PRD) — ACEH POWER MAP: Aplikasi Pemetaan dan Monitoring Infrastruktur Kelistrikan Aceh | — |
| Versi dokumen | 0.1 (Draft) | — |
| Tanggal dokumen | 2026-12-04 | — |
| Pemilik dokumen (owner) | **TBD** — belum ada penanggung jawab produk yang ditetapkan. Rekomendasi: ditetapkan pada pertemuan awal dengan pembimbing/petugas PLN sebelum PRD naik ke versi 0.2 | [TBD] |
| Instansi | PT PLN (Persero) UID Aceh | [TERKONFIRMASI] (PDF §2) |
| Bahasa | Indonesia | — |
| Status dokumen | Draft — belum disetujui pemangku kepentingan | — |
| Sumber kebenaran | PDF "Konsep ACEH POWER MAP" (8 halaman) | — |

### 1.1 Status Dokumen Sumber

PDF menyatakan dirinya sebagai **konsep awal pengembangan** (PDF §13): "Atribut, alur persetujuan, dan kewenangan role yang belum dikonfirmasi tetap berstatus usulan dan perlu disesuaikan dengan kebutuhan PT PLN (Persero) UID Aceh." Konsekuensinya, PRD ini:

1. Tidak menciptakan keputusan bisnis baru di luar PDF.
2. Memberi label setiap pernyataan agar pembaca tahu tingkat kepastiannya.
3. Mengumpulkan semua hal yang belum pasti (PDF §12) sebagai butir yang harus dikonfirmasi ke PLN.

### 1.2 Legenda Label Status Informasi

| Label | Arti | Contoh dalam PRD |
|---|---|---|
| **[TERKONFIRMASI]** | Tertulis di PDF sebagai keputusan/ketetapan | Backend PHP Native, basis data MySQL, peta Leaflet.js |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal atau usulan | Matriks hak akses (PDF §9), daftar atribut aset (PDF §4) |
| **[ASUMSI]** | Inferensi penulis PRD, harus divalidasi | Tipe data kolom, kemahiran teknis persona, EPSG:4326 |
| **[TBD]** | Belum ditentukan; wajib disertai alasan dan rekomendasi | Kebijakan login Viewer, hapus permanen, retensi data |

### 1.3 Skala Prioritas

| Prioritas | Arti |
|---|---|
| **P0** | Wajib MVP dan penghalang rilis |
| **P1** | MVP penting |
| **P2** | Fase 2 (setara "Pengembangan Bertahap", PDF §11.2) |
| **P3** | Fase 3 / peningkatan |

## 2. Tujuan Dokumen

PRD ini dibuat agar:

| # | Tujuan | Penerima manfaat |
|---|---|---|
| 1 | Menyatukan pemahaman tentang apa yang dibangun, untuk siapa, dan batasannya | Seluruh pemangku kepentingan |
| 2 | Menjadi dasar penyusunan desain teknis, basis data, dan antarmuka | Pengembang |
| 3 | Menjadi dasar penyusunan skenario uji dan kriteria penerimaan | Penguji dan pembimbing PLN |
| 4 | Memisahkan yang sudah pasti dari yang masih perlu dikonfirmasi PLN | Pembimbing/petugas PLN |
| 5 | Menjaga keterlacakan dari kebutuhan (PDF) ke persyaratan, use case, dan test case | Penjamin mutu |

## 3. Pemangku Kepentingan (Stakeholder)

Seluruh stakeholder berikut diturunkan dari PDF; **tidak ada nama individu** yang disebut di sumber, sehingga kolom nama = TBD.

| Stakeholder | Peran terhadap produk | Kepentingan utama | Sumber | Nama/PIC |
|---|---|---|---|---|
| PT PLN (Persero) UID Aceh | Instansi pemilik kebutuhan dan pengguna akhir sistem | Informasi aset kelistrikan Aceh terpetakan, terstruktur, dan dapat dipantau | PDF §2 | TBD |
| Pembimbing PLN | Narasumber konfirmasi format atribut, kode aset, koordinat, geometri, kebijakan akses | Sistem sesuai kebutuhan dan standar PLN | PDF §12 | TBD |
| Petugas PLN terkait | Narasumber data resmi (atribut, koordinat, geometri) dan pengguna operasional | Data tepat, mudah diperbarui sesuai penugasan | PDF §12 | TBD |
| Admin (role) | Pengelola penuh data, pengguna, konfigurasi, laporan | Kendali dan kemudahan pengelolaan | PDF §3.1 | TBD |
| Petugas (role) | Pengisi dan pemelihara data infrastruktur | Input data efisien sesuai tugas | PDF §3.2 | TBD |
| Viewer (role) | Pemirsa baca-saja dashboard, peta, laporan | Mudah memahami persebaran infrastruktur | PDF §3.3 | TBD |
| Developer / administrator server | Mengelola pengaturan teknis (koneksi DB, password server, kunci rahasia, keamanan server) | Pengaturan teknis aman dan di luar formulir web | PDF §8 | TBD |
| Tim pengembang PRD/implementasi | Membangun sistem | Persyaratan jelas dan dapat diuji | — | TBD |

> **Catatan:** PDF §12 menyebut pembimbing dan petugas terkait sebagai pihak yang menjawab daftar konfirmasi. Siapa yang berwenang mengubah konfigurasi sistem masih **[TBD]** (PDF §12).

### 3.1 Matriks Kepentingan–Pengaruh [ASUMSI]

| Stakeholder | Pengaruh | Kepentingan | Strategi keterlibatan |
|---|---|---|---|
| Pembimbing PLN | Tinggi | Tinggi | Konfirmasi rutin, persetujuan PRD dan hasil pengujian |
| Petugas PLN | Sedang | Tinggi | Penyedia data dan validasi alur kerja input |
| Admin | Tinggi | Tinggi | Validasi alur pengelolaan, konfigurasi, laporan |
| Viewer | Rendah | Sedang | Validasi kemudahan baca peta/dashboard |
| Developer/admin server | Sedang | Sedang | Pengelolaan lingkungan dan pengaturan teknis |

## 4. Ringkasan Produk Satu Paragraf

ACEH POWER MAP adalah WebGIS untuk memetakan dan memantau informasi **Gardu Induk**, **Pembangkit**, serta **jaringan Transmisi** di Aceh melalui peta interaktif, dashboard berbasis role, dan pengelolaan data terstruktur (PDF §13). Sistem diakses melalui browser, memakai PHP Native, MySQL, Bootstrap 5.3 dan JavaScript, Leaflet.js, GeoJSON, dengan peta dasar OpenStreetMap (PDF §2).

## 5. Ringkasan Teknologi

| Bagian | Rancangan | Status |
|---|---|---|
| Backend | PHP Native | [TERKONFIRMASI] |
| Basis data | MySQL | [TERKONFIRMASI] |
| Antarmuka | Bootstrap 5.3 dan JavaScript | [TERKONFIRMASI] |
| Peta interaktif | Leaflet.js | [TERKONFIRMASI] |
| Data spasial | GeoJSON | [TERKONFIRMASI] |
| Peta dasar | OpenStreetMap | [TERKONFIRMASI] |
| Gaya tampilan | Korporat bersih dan profesional, dominan biru PLN, putih, abu-abu; informasi peta, kartu statistik, tabel, dan panel detail konsisten | [TERKONFIRMASI] sebagai arah; detail visual belum ditetapkan |

## 6. Peta Isi PRD

| Bagian PRD | Folder | Isi |
|---|---|---|
| Overview | [01-overview](README.md) | Dokumen ini, ringkasan eksekutif, visi, masalah, tujuan, persona, ruang lingkup |
| Information Architecture | [../03-information-architecture/](../03-information-architecture/README.md) | Modul, navigasi, dependensi modul |
| Functional Requirements | `../04-functional-requirements/` | Katalog FR-ID per modul dan matriks keterlacakan |
| UI/UX | [../06-ui-ux/](../06-ui-ux/README.md) | Halaman, interaksi, responsif, wireframe teks |
| Data | [../07-data/](../07-data/README.md) | Entitas, ERD, siklus hidup, data spasial |
| Diagram | `../11-diagrams/` | Use case, flowchart, UML, ERD, IA |

## 7. Riwayat Revisi

| Versi | Tanggal | Penulis | Perubahan | Status |
|---|---|---|---|---|
| 0.1 | 2026-12-04 | Tim penyusun PRD (owner TBD) | Draf awal PRD berdasarkan PDF konsep ACEH POWER MAP | Draft |

> Revisi berikutnya wajib mencatat: versi, tanggal, penulis, ringkasan perubahan, dan pihak yang menyetujui. Perubahan yang menyangkut hasil konfirmasi PLN (PDF §12) harus menyebut pihak PLN yang mengonfirmasi dan tanggalnya.

## 8. Persetujuan Dokumen

| Peran | Nama | Tanda tangan/persetujuan | Tanggal |
|---|---|---|---|
| Owner produk | TBD | — | — |
| Pembimbing PLN | TBD | — | — |
| Petugas PLN terkait | TBD | — | — |
| Penyusun PRD | TBD | — | — |

## 9. Dokumen Terkait

- [Sumber konsep (teks hasil ekstraksi PDF)](../00-analisis/sumber-konsep-pdf.txt)
- [Arsitektur PRD & katalog persyaratan](../00-analisis/03-arsitektur-prd.md)
- [Executive summary](02-executive-summary.md)
- [Ruang lingkup](07-scope.md)
