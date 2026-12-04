# Component Diagram — Arsitektur Sistem (`component-01-arsitektur`)

> **Jenis UML:** UML Component Diagram (PlantUML) · **Tumpukan Teknologi:** PHP Native, MySQL, Bootstrap 5.3 + JS, Leaflet.js, GeoJSON, OpenStreetMap **[TERKONFIRMASI]** (PDF §2)

## 1. Jenis UML & Tujuan Diagram

Diagram komponen (*Component Diagram*) ini memetakan arsitektur perangkat lunak **ACEH POWER MAP** ke dalam empat lapisan utama — **Browser Pengguna (Klien)**, **Server Aplikasi (PHP Native)**, **Penyimpanan Data**, dan **Layanan Eksternal** — beserta ketergantungan antar tujuh modul backend agar prinsip pemisahan tanggung jawab, validasi terpusat, penyaringan visibilitas server-side, pencatatan audit log, dan isolasi konfigurasi teknis (PDF §8) dapat terlihat secara jelas.

## 2. Visualisasi Diagram

![Component Diagram — Arsitektur Sistem ACEH POWER MAP](component-01-arsitektur.png)

- **Versi Vektor (SVG):** [component-01-arsitektur.svg](component-01-arsitektur.svg)
- **Berkas Sumber (PlantUML):** [component-01-arsitektur.puml](component-01-arsitektur.puml)

## 3. Penjelasan Komponen & Aturan Arsitektur Kunci

### 3.1 Daftar Komponen per Lapisan

| Lapisan / Paket | Komponen | Tanggung Jawab Utama |
|---|---|---|
| **Browser Pengguna (Klien)** | `Antarmuka Web (Bootstrap 5.3 + JavaScript)` | Merender halaman responsif (Landing/Login, Dashboard, tabel CRUD infrastruktur, Laporan, Pengguna, Konfigurasi) dan validasi masukan dasar di klien. |
| Browser Pengguna (Klien) | `Komponen Peta Interaktif (Leaflet.js)` | Menampilkan peta interaktif Aceh, merender GeoJSON batas wilayah dan layer aset, mengelola legenda/popup/pencarian peta, serta pemilih koordinat & pratinjau geometri. |
| **Server Aplikasi (PHP Native)** | `Modul Autentikasi & Otorisasi RBAC` | Mengelola login, sesi server, logout, kebijakan akses Viewer, dan verifikasi RBAC pada setiap permintaan (`FR-AUTH`). |
| Server Aplikasi | `Modul Dashboard & Laporan` | Menyediakan agregasi kartu statistik, grafik persebaran kabupaten/kota, rekap laporan, filter, dan ekspor berkas (`FR-DASH`, `FR-RPT`). |
| Server Aplikasi | `Modul Pengelolaan Infrastruktur (GI, Pembangkit, Transmisi)` | Menangani CRUD aset GI, Pembangkit, dan Transmisi serta unggah/unduh berkas dokumentasi (`FR-GI`, `FR-PBK`, `FR-TRM`). |
| Server Aplikasi | `Modul Validasi Data & Penyaringan Visibilitas` | Komponen terpusat untuk validasi atribut/koordinat/geometri/duplikasi dan penyaringan kolom sesuai izin role sebelum respons dikirim (`FR-VAL`). |
| Server Aplikasi | `Modul Manajemen Pengguna & Konfigurasi Sistem` | Eksklusif untuk Admin: pengelolaan akun, penetapan role, reset sandi, dan 6 kelompok konfigurasi non-teknis (`FR-USR`, `FR-CFG`). |
| Server Aplikasi | `Modul Layanan GeoJSON (Batas Wilayah & Aset)` | Mengonversi baris data & geometri dari MySQL menjadi payload `FeatureCollection` GeoJSON yang sudah disaring per role (`FR-MAP`). |
| Server Aplikasi | `Modul Audit Log` | Merekam seluruh aktivitas login/logout, penolakan akses, perubahan data infrastruktur, dan perubahan pengguna/konfigurasi (`FR-AUD`). |
| **Penyimpanan Data** | `Basis Data MySQL` | Repositori terstruktur utama seluruh entitas domain, data spasial GeoJSON, pengguna, pengaturan, dan audit log. |
| Penyimpanan Data | `Penyimpanan Berkas (Dokumentasi & Logo) [ASUMSI]` | Sistem berkas server untuk menyimpan berkas unggahan dokumentasi pendukung aset serta logo/favicon identitas aplikasi. |
| **Layanan Eksternal** | `OpenStreetMap Tile Server` | Menyediakan *tile* peta dasar langsung ke `Leaflet.js` di browser melalui HTTPS. |

### 3.2 Aturan Arsitektur Kunci

1. **Penyaringan & Validasi Terpusat (`Infra` → `Val`, `GeoSvc` → `Val`):** Karena menggunakan PHP Native tanpa framework penuh, seluruh validasi tulis dan penyaringan atribut per role dipusatkan di `Modul Validasi Data & Penyaringan Visibilitas` agar tidak ada endpoint yang membocorkan data sensitif (`API-P-01`, `API-P-05`).
2. **Audit Lintas Modul (`Auth`/`Infra`/`AdmCfg` → `Audit`):** Setiap kejadian autentikasi, CRUD infrastruktur, maupun perubahan pengguna/konfigurasi memanggil `Modul Audit Log` secara konsisten.
3. **Batas Keamanan Konfigurasi (`AdmCfg`):** Sesuai catatan PDF §8, parameter teknis (koneksi DB, password server, *secret key*) dikelola di sisi server dan tidak diakses sebagai formulir web di `Modul Manajemen Pengguna & Konfigurasi Sistem`.
4. **Pemisahan Jalur *Tile* vs Data PLN (`Leaflet` → `OSM` & `GeoSvc`):** Browser memuat *tile* peta dasar langsung dari OSM dan memuat data kelistrikan Aceh dari server PHP Native internal.

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[ASUMSI] Penyimpanan berkas lokal (`FS`):** PDF §4 dan §8 menyebut dokumentasi pendukung serta logo/favicon, namun tidak menetapkan media penyimpanannya; diasumsikan disimpan pada sistem berkas server di luar webroot langsung dan dilayani melalui pemeriksaan izin (`OQ-018`).
- **[ASUMSI] Dekomposisi 7 modul PHP Native:** PDF §2 menetapkan backend PHP Native tanpa memaksakan struktur kode tertentu; pembagian 7 modul merupakan rancangan arsitektur modular yang selaras dengan katalog FR dan risiko `RSK-001`.
- **[TBD] Peta dasar alternatif (`OQ-026`):** Apabila `OpenStreetMap Tile Server` tidak dapat dijangkau dari jaringan internal PLN, `Leaflet` diarahkan ke URL *tile server* cadangan melalui `FR-CFG-003`.

## 5. Tautan Dokumen PRD Terkait

- **Arsitektur Informasi & Dependensi:** [01-modul-navigasi.md](../../03-information-architecture/01-modul-navigasi.md) · [02-dependensi-modul.md](../../03-information-architecture/02-dependensi-modul.md)
- **API & Integrasi:** [01-api-requirements.md](../../08-api-integrasi-nfr/01-api-requirements.md) · [02-integrasi-eksternal.md](../../08-api-integrasi-nfr/02-integrasi-eksternal.md)
- **Diagram Terkait:** [deployment-01-deployment.md](deployment-01-deployment.md) · [sequence-02-simpan-data.md](sequence-02-simpan-data.md) · [sequence-03-muat-peta.md](sequence-03-muat-peta.md)

## 6. Kode Sumber PlantUML

```plantuml
@startuml
skinparam shadowing false
skinparam dpi 120
skinparam backgroundColor white
skinparam defaultFontName Arial
skinparam classBorderColor #0B5EA8
skinparam classBackgroundColor #F4F9FD
skinparam componentBorderColor #0B5EA8
skinparam componentBackgroundColor #F4F9FD
skinparam nodeBorderColor #0B5EA8
skinparam nodeBackgroundColor #F4F9FD
skinparam activityBorderColor #0B5EA8
skinparam activityBackgroundColor #F4F9FD
skinparam ArrowColor #333333

title Component Diagram — Arsitektur Sistem ACEH POWER MAP

package "Browser Pengguna (Klien)" {
  component "Antarmuka Web\n(Bootstrap 5.3 + JavaScript)" as UI
  component "Komponen Peta Interaktif\n(Leaflet.js)" as Leaflet
}

package "Server Aplikasi (PHP Native)" {
  component "Modul Autentikasi &\nOtorisasi RBAC" as Auth
  component "Modul Dashboard &\nLaporan" as DashRpt
  component "Modul Pengelolaan Infrastruktur\n(GI, Pembangkit, Transmisi)" as Infra
  component "Modul Validasi Data &\nPenyaringan Visibilitas" as Val
  component "Modul Manajemen Pengguna &\nKonfigurasi Sistem" as AdmCfg
  component "Modul Layanan GeoJSON\n(Batas Wilayah & Aset)" as GeoSvc
  component "Modul Audit Log" as Audit
}

package "Penyimpanan Data" {
  database "Basis Data\nMySQL" as DB
  folder "Penyimpanan Berkas\n(Dokumentasi & Logo)\n[ASUMSI]" as FS
}

cloud "Layanan Eksternal" {
  component "OpenStreetMap\nTile Server" as OSM
}

UI --> Auth : Login / Sesi
UI --> DashRpt : Dashboard & Laporan
UI --> Infra : CRUD Aset
UI --> AdmCfg : Pengguna & Konfigurasi (Admin)
Leaflet --> GeoSvc : Muat GeoJSON (HTTP/JSON)
Leaflet --> OSM : Muat Tile Peta Dasar (HTTPS)

Infra --> Val : Validasi atribut, koordinat,\ngeometri, duplikasi
Infra --> Audit : Catat perubahan
AdmCfg --> Audit : Catat perubahan
Auth --> Audit : Catat login/logout/tolak akses
GeoSvc --> Val : Filter atribut sesuai role

Auth --> DB
DashRpt --> DB
Infra --> DB
AdmCfg --> DB
GeoSvc --> DB
Audit --> DB
Infra --> FS : Unggah/unduh dokumentasi
AdmCfg --> FS : Simpan logo/favicon

note bottom of AdmCfg
  Konfigurasi teknis (koneksi DB, password server,
  secret key) dikelola di sisi server,
  bukan melalui formulir Admin (PDF §8).
end note
@enduml
```
