# 07 — Spesifikasi Data dan Data Spasial

Folder ini memuat rancangan data konseptual dan spasial **ACEH POWER MAP** berbasis basis data **MySQL** dan format spasial **GeoJSON** (PDF §2 **[TERKONFIRMASI]**): spesifikasi 16 entitas dan atributnya, Diagram Hubungan Entitas (*ERD*) beserta kardinalitas relasi, siklus hidup data & kebijakan penghapusan/retensi/konsistensi, serta spesifikasi teknis data spasial GeoJSON.

> **Penegasan Penting (PDF §4, §12, §13):** Seluruh rancangan entitas, nama atribut, dan tipe data pada folder ini merupakan **rancangan awal konseptual** (**[USULAN]** / **[ASUMSI]**). Skema final, kode aset resmi, atribut yang ditampilkan ke Viewer, dan data spasial acuan **menunggu konfirmasi resmi dari PT PLN (Persero) UID Aceh**.

Label status: **[TERKONFIRMASI]**, **[USULAN]**, **[ASUMSI]**, **[TBD]**.

## Daftar Berkas

| Berkas | Isi |
|---|---|
| [01-entitas-atribut.md](01-entitas-atribut.md) | Spesifikasi lengkap seluruh 16 entitas konseptual: atribut wajib & opsional (selaras PDF §4), perkiraan tipe data MySQL **[ASUMSI]**, aturan validasi, visibilitas Viewer **[TBD]**, dan kepemilikan data |
| [02-erd.md](02-erd.md) | Diagram ERD Mermaid (100% sinkron dengan `erd-01-utama.mmd`), tautan ke diagram ERD resmi & gambar PNG, serta penjelasan rinci seluruh relasi kardinalitas dan integritas referensial |
| [03-lifecycle-retensi.md](03-lifecycle-retensi.md) | Siklus hidup data aset/pengguna/audit/dokumen, kebijakan *soft delete* vs *hard delete* (PDF §9 **[TBD]** + rekomendasi), retensi & pengarsipan **[TBD]**, dan aturan konsistensi/konkurensi data |
| [04-data-spasial-geojson.md](04-data-spasial-geojson.md) | Spesifikasi GeoJSON (RFC 7946 **[ASUMSI]**), CRS WGS 84 / `EPSG:4326` **[ASUMSI]** vs CRS PLN **[TBD]**, representasi *Point* / *LineString* / *MultiLineString* / *Polygon* / *MultiPolygon*, aturan wajib geometri jalur sebenarnya (PDF §4), verifikasi sumber, dan contoh GeoJSON ilustratif |

## Diagram Terkait

- [Entity Relationship Diagram Utama (erd-01-utama.md)](../11-diagrams/erd/erd-01-utama.md) — versi gambar: [erd-01-utama.png](../11-diagrams/erd/erd-01-utama.png)

## Urutan Baca yang Disarankan

1. [02-erd.md](02-erd.md) — melihat peta besar hubungan antar 16 entitas.
2. [01-entitas-atribut.md](01-entitas-atribut.md) — menelaah rincian setiap entitas, atribut, tipe data, validasi, dan kepemilikan.
3. [04-data-spasial-geojson.md](04-data-spasial-geojson.md) — memahami standar koordinat, geometri jalur transmisi, dan format GeoJSON.
4. [03-lifecycle-retensi.md](03-lifecycle-retensi.md) — memahami tata kelola penghapusan, pengarsipan, dan konsistensi data.

## Tautan ke Bagian Lain

- [Information Architecture](../03-information-architecture/README.md)
- [Roles & Permissions](../02-roles-permissions/README.md)
- [UI/UX](../06-ui-ux/README.md)
- [Kontrak Arsitektur PRD](../00-analisis/03-arsitektur-prd.md)
