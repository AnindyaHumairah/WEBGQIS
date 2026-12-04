# Use Case Diagram — Peta WebGIS (`uc-03-peta-webgis`)

> **Jenis Diagram:** UML Use Case Diagram (PlantUML) · **Modul:** `FR-MAP` · **Sumber PDF:** §1, §2, §5, §9, §11.1, §11.2

## 1. Ringkasan Tujuan Diagram

Diagram ini menggambarkan seluruh interaksi pengguna dan ketergantungan eksternal pada modul **Peta WebGIS** berbasis **Leaflet.js**, **GeoJSON**, dan **OpenStreetMap**. Fokus utamanya adalah penyajian peta Aceh beserta batas administrasi dan tiga layer infrastruktur (titik Gardu Induk, titik Pembangkit, garis Jaringan Transmisi), kontrol layer & legenda, inspeksi popup/panel detail, pencarian objek, filter spasial Fase 2, serta kapabilitas khusus Admin/Petugas untuk memilih koordinat langsung di peta saat menginput data.

## 2. Visualisasi Diagram

![Use Case — Peta WebGIS](uc-03-peta-webgis.png)

- **Versi Vektor (SVG):** [uc-03-peta-webgis.svg](uc-03-peta-webgis.svg)
- **Berkas Sumber (PlantUML):** [uc-03-peta-webgis.puml](uc-03-peta-webgis.puml)

## 3. Aktor & Peran

| Aktor | Tipe | Peran pada Modul Peta WebGIS | Status |
|---|---|---|---|
| **Admin** | Aktor Pengguna | Melihat peta, mengontrol layer/legenda, mencari objek, melihat detail penuh (dengan pintasan ubah), dan memilih koordinat pada peta saat input data aset. | **[TERKONFIRMASI]** (PDF §3.1, §5, §9) |
| **Petugas** | Aktor Pengguna | Melihat peta, mengontrol layer/legenda, mencari objek, melihat detail, dan memilih koordinat pada peta saat input/pembaruan data sesuai penugasan. | **[TERKONFIRMASI]** (PDF §3.2, §5, §9) |
| **Viewer** | Aktor Pengguna | Melihat peta, mengontrol layer/legenda, mencari objek, dan melihat detail terbatas sesuai izin (tanpa kontrol pengelolaan atau pemilihan koordinat). | **[TERKONFIRMASI]** (PDF §3.3, §5, §9) |
| **OpenStreetMap (layanan tile)** | `<<sistem eksternal>>` | Penyedia *tile* peta dasar raster/vektor yang dimuat langsung oleh browser melalui Leaflet.js. | **[TERKONFIRMASI]** (PDF §2) |

## 4. Penjelasan Use Case & Relasi

### 4.1 Daftar Use Case pada Diagram

| ID / Elemen | Nama Use Case | Aktor Terkait | Ringkasan |
|---|---|---|---|
| `UC-004` | Lihat Peta Aceh | Admin, Petugas, Viewer | Membuka kanvas peta interaktif wilayah Aceh dengan kontrol zoom/pan dan konfigurasi pusat peta. |
| `UCB` | Tampilkan Peta Dasar & Batas Administrasi | Sistem + `OpenStreetMap` | Memuat tile peta dasar OpenStreetMap dan layer poligon GeoJSON batas kabupaten/kota Aceh. |
| `UCLY` | Tampilkan Layer GI / Pembangkit / Transmisi | Sistem | Memuat dan merender titik Gardu Induk, titik Pembangkit, serta garis Jaringan Transmisi dalam format GeoJSON tersaring per role. |
| `UCT` | Aktif/Nonaktifkan Layer & Lihat Legenda | Pengguna (`extend`) | Menyalakan atau mematikan tampilan masing-masing layer infrastruktur/batas wilayah serta membaca keterangan simbol & warna pada legenda. |
| `UC-005` | Lihat Detail Objek (popup / panel) | Pengguna (`extend`) | Mengklik objek pada peta untuk membuka popup ringkas, lalu membuka panel detail lengkap sesuai atribut yang diizinkan bagi role. |
| `UC-006` | Cari Objek di Peta | Pengguna (`extend`) | Mencari aset berdasarkan nama/kode/wilayah untuk menyorot dan memfokuskan peta ke lokasi objek target. |
| `UCF` | Filter Spasial & Pencarian Lanjutan (Fase 2) | Pengguna (`extend`) | Penyaringan multi-kriteria (wilayah, kategori tegangan, jenis pembangkit, status) dan pencarian spasial lanjutan pada Fase 2 (`FR-MAP-009`). |
| `UCK` | Pilih Koordinat di Peta (saat input data) | Admin, Petugas | Mengklik titik pada peta interaktif di formulir GI/Pembangkit untuk mengisi otomatis koordinat *latitude* dan *longitude* (`FR-GI-007`, `FR-PBK-007`). |

### 4.2 Relasi Antar Use Case

| Asal | Jenis Relasi | Tujuan | Makna & Aturan Bisnis |
|---|---|---|---|
| `UC-004` (Lihat Peta Aceh) | `<<include>>` | Tampilkan Peta Dasar & Batas Administrasi | Setiap kali peta dibuka, peta dasar OSM dan batas administrasi Aceh selalu dimuat (`FR-MAP-001`, `FR-MAP-002`). |
| `UC-004` (Lihat Peta Aceh) | `<<include>>` | Tampilkan Layer GI / Pembangkit / Transmisi | Setiap kali peta dibuka, ketiga layer infrastruktur utama selalu disiapkan sesuai konfigurasi dan izin role (`FR-MAP-003`–`005`). |
| Tampilkan Peta Dasar & Batas Administrasi | Asosiasi (`--`) | `OpenStreetMap (layanan tile)` | Peta dasar bergantung pada ketersediaan *tile server* eksternal OpenStreetMap. |
| Aktif/Nonaktifkan Layer & Lihat Legenda | `<<extend>>` | `UC-004` | Interaksi opsional pengguna untuk menyesuaikan visibilitas layer (`FR-MAP-007`). |
| `UC-005` (Lihat Detail Objek) | `<<extend>>` | `UC-004` | Interaksi opsional saat pengguna mengklik titik atau garis aset di atas peta (`FR-MAP-006`). |
| `UC-006` (Cari Objek di Peta) | `<<extend>>` | `UC-004` | Interaksi opsional untuk menemukan objek tertentu secara cepat di peta (`FR-MAP-008`). |
| Filter Spasial & Pencarian Lanjutan (Fase 2) | `<<extend>>` | `UC-006` | Peningkatan kemampuan pencarian pada pengembangan bertahap Fase 2 (`FR-MAP-009`, PDF §11.2). |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Sumber GeoJSON batas administrasi Aceh (`OQ-017`):** Sumber resmi poligon 23 kabupaten/kota Aceh (BIG/BPS/Pemda) perlu disepakati sebelum pengisian data awal.
- **[TBD] Akses jaringan ke OpenStreetMap & peta dasar alternatif (`OQ-014`, `OQ-026`):** Jika jaringan intranet PLN membatasi akses ke `tile.openstreetmap.org`, diperlukan URL *tile server* alternatif yang dapat diatur melalui `FR-CFG-003`.
- **[TBD] Standar simbol & warna layer (`OQ-008`):** Simbol titik GI, Pembangkit, dan warna/ketebalan garis Transmisi berdasarkan tegangan menunggu konfirmasi standar visual PLN.
- **[ASUMSI] Sistem referensi koordinat (`OQ-022`):** Seluruh pertukaran GeoJSON menggunakan WGS 84 (`EPSG:4326`) sesuai standar RFC 7946 dan Leaflet.js.

## 6. Keterlacakan ke Dokumen PRD

- **Spesifikasi Use Case:** [uc-spesifikasi.md](uc-spesifikasi.md) (`UC-004`, `UC-005`, `UC-006`)
- **Persyaratan Fungsional:** [FR-MAP-peta-webgis.md](../../04-functional-requirements/FR-MAP-peta-webgis.md) (`FR-MAP-001` s.d. `FR-MAP-009`) · [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) (`FR-GI-007`) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) (`FR-PBK-007`)
- **Alur Pengguna & Diagram Terkait:** [alur-peta.md](../../05-user-flows/alur-peta.md) · [fc-04-tampil-peta-detail.md](../flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../uml-lain/sequence-03-muat-peta.md)

## 7. Kode Sumber PlantUML

```plantuml
@startuml
left to right direction
skinparam shadowing false
skinparam dpi 120
skinparam backgroundColor white
skinparam defaultFontName Arial
skinparam actorBorderColor #0B5EA8
skinparam actorBackgroundColor #E8F1FA
skinparam usecaseBorderColor #0B5EA8
skinparam usecaseBackgroundColor #F4F9FD
skinparam rectangleBorderColor #0B5EA8
skinparam rectangleBackgroundColor #FFFFFF
skinparam ArrowColor #333333
skinparam packageBorderColor #8A8A8A

title Use Case — Peta WebGIS

actor "Admin" as Admin
actor "Petugas" as Petugas
actor "Viewer" as Viewer
actor "OpenStreetMap\n(layanan tile)" as OSM <<sistem eksternal>>

rectangle "Modul Peta (FR-MAP)" {
  usecase "UC-004\nLihat Peta Aceh" as UC004
  usecase "Tampilkan Peta Dasar\n& Batas Administrasi" as UCB
  usecase "Tampilkan Layer\nGI / Pembangkit / Transmisi" as UCLY
  usecase "Aktif/Nonaktifkan Layer\n& Lihat Legenda" as UCT
  usecase "UC-005\nLihat Detail Objek\n(popup / panel)" as UC005
  usecase "UC-006\nCari Objek di Peta" as UC006
  usecase "Filter Spasial &\nPencarian Lanjutan\n(Fase 2)" as UCF
  usecase "Pilih Koordinat\ndi Peta (saat input data)" as UCK
}

Admin --> UC004
Petugas --> UC004
Viewer --> UC004
Petugas --> UCK
Admin --> UCK
UCB -- OSM

UC004 ..> UCB : <<include>>
UC004 ..> UCLY : <<include>>
UC004 <.. UCT : <<extend>>
UC004 <.. UC005 : <<extend>>
UC004 <.. UC006 : <<extend>>
UC006 <.. UCF : <<extend>>
@enduml
```
