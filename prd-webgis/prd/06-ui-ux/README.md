# 06 — UI/UX & Pengalaman Pengguna

Folder ini memuat spesifikasi desain antarmuka (*UI*) dan pengalaman pengguna (*UX*) **ACEH POWER MAP**: tanggung jawab halaman, katalog komponen, arahan gaya visual korporat PLN (Bootstrap 5.3 + Leaflet.js), pola interaksi & status antarmuka (*state*), desain responsif dan aksesibilitas, serta *wireframe* teks (ASCII) untuk seluruh halaman utama. Seluruh spesifikasi bersumber dari [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) (PDF §1, §2, §5–§10, §12) dan mengikuti kontrak pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

Label status: **[TERKONFIRMASI]**, **[USULAN]**, **[ASUMSI]**, **[TBD]**.

## Daftar Berkas

| Berkas | Isi |
|---|---|
| [01-halaman-dan-komponen.md](01-halaman-dan-komponen.md) | Tanggung jawab setiap halaman (PDF §5), komponen antarmuka utama, tata letak, arahan gaya korporat PLN (Bootstrap 5.3 + Leaflet.js), serta perilaku navigasi |
| [02-interaksi-state.md](02-interaksi-state.md) | Pola interaksi, mekanisme umpan balik (*toast/alert/inline*), perilaku formulir, modal & *drawer*, pencarian/filter/pengurutan, serta spesifikasi *empty/loading/error/success state* untuk peta, tabel, dashboard, dan formulir |
| [03-responsif-aksesibilitas.md](03-responsif-aksesibilitas.md) | Perilaku responsif (*desktop/laptop/tablet/ponsel* termasuk peta & tabel di layar kecil) dan standar aksesibilitas (WCAG **[ASUMSI]/[TBD]**, keyboard, kontras, teks alternatif, pembaca layar) |
| [04-wireframe-teks.md](04-wireframe-teks.md) | *Wireframe* ASCII untuk 10 halaman utama: Landing/Login, Dashboard Admin, Dashboard Petugas, Dashboard Viewer, Peta WebGIS (+ popup & panel detail), Daftar Infrastruktur, Formulir Tambah/Ubah (+ pemilih koordinat/geometri), Laporan, Pengguna, dan Konfigurasi Sistem |

## Urutan Baca yang Disarankan

1. [01-halaman-dan-komponen.md](01-halaman-dan-komponen.md) — memahami ruang lingkup halaman, bahasa visual, dan komponen standar.
2. [04-wireframe-teks.md](04-wireframe-teks.md) — melihat gambaran tata letak struktural tiap halaman.
3. [02-interaksi-state.md](02-interaksi-state.md) — memahami perilaku dinamis dan penanganan semua kondisi sistem.
4. [03-responsif-aksesibilitas.md](03-responsif-aksesibilitas.md) — memahami adaptasi lintas ukuran layar dan standar aksesibilitas.

## Tautan ke Bagian Lain

- [Information Architecture](../03-information-architecture/README.md)
- [Roles & Permissions](../02-roles-permissions/README.md)
- [Data](../07-data/README.md)
- [Diagram Navigasi (ia-01-navigasi.md)](../11-diagrams/ia/ia-01-navigasi.md)
- [Kontrak Arsitektur PRD](../00-analisis/03-arsitektur-prd.md)
