# 03 — Information Architecture

Folder ini memuat arsitektur informasi **ACEH POWER MAP**: pemetaan modul aplikasi, hierarki navigasi per peran (`Admin`, `Petugas`, `Viewer`), daftar halaman dan submodul, serta analisis dependensi antar modul beserta pemetaannya ke katalog persyaratan fungsional (`FR-ID`). Seluruh isi bersumber dari [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) (teks ekstraksi: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt)) dan mengikuti kontrak pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

Label status: **[TERKONFIRMASI]**, **[USULAN]**, **[ASUMSI]**, **[TBD]**.

## Daftar Berkas

| Berkas | Isi |
|---|---|
| [01-modul-navigasi.md](01-modul-navigasi.md) | Modul utama aplikasi, hierarki navigasi per role (Admin, Petugas, Viewer), daftar halaman (PDF §5), submodul, hierarki halaman, diagram navigasi Mermaid (`flowchart LR`), serta tautan ke diagram IA resmi |
| [02-dependensi-modul.md](02-dependensi-modul.md) | Relasi fitur, matriks dan penjelasan dependensi antar 11 modul fungsional, diagram Mermaid dependensi modul, pemetaan ke FR-ID, serta implikasi urutan implementasi |

## Diagram Terkait

- [Diagram Arsitektur Informasi & Navigasi (ia-01-navigasi.md)](../11-diagrams/ia/ia-01-navigasi.md) — versi gambar: [ia-01-navigasi.png](../11-diagrams/ia/ia-01-navigasi.png)

## Urutan Baca yang Disarankan

1. [01-modul-navigasi.md](01-modul-navigasi.md) — memahami struktur halaman, menu, dan akses navigasi per peran.
2. [02-dependensi-modul.md](02-dependensi-modul.md) — memahami ketergantungan antar modul dan keterlacakan terhadap FR-ID sebelum membaca spesifikasi teknis/fungsional.

## Tautan ke Bagian Lain

- [Overview](../01-overview/README.md)
- [Roles & Permissions](../02-roles-permissions/README.md)
- [UI/UX](../06-ui-ux/README.md)
- [Data](../07-data/README.md)
- [Kontrak Arsitektur PRD](../00-analisis/03-arsitektur-prd.md)
