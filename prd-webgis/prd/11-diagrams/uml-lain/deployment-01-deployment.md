# Deployment Diagram — Topologi Infrastruktur (`deployment-01-deployment`)

> **Jenis UML:** UML Deployment Diagram (PlantUML) · **Status Topologi Hosting:** **[TBD]** (`OQ-014`) · **Sumber PDF:** §1, §2, §8

## 1. Jenis UML & Tujuan Diagram

Diagram penempatan (*Deployment Diagram*) ini menggambarkan topologi logis dan fisik tempat artefak perangkat lunak **ACEH POWER MAP** dijalankan serta jalur komunikasi jaringan antar node: **Perangkat Pengguna**, **Server Aplikasi Web**, **Server Basis Data (MySQL)**, dan **Layanan Eksternal OpenStreetMap**. Diagram ini membantu tim infrastruktur PT PLN (Persero) UID Aceh memverifikasi persyaratan jaringan, keamanan HTTPS, pemisahan berkas konfigurasi teknis, serta kebutuhan konektivitas *tile* peta.

## 2. Visualisasi Diagram

![Deployment Diagram — ACEH POWER MAP](deployment-01-deployment.png)

- **Versi Vektor (SVG):** [deployment-01-deployment.svg](deployment-01-deployment.svg)
- **Berkas Sumber (PlantUML):** [deployment-01-deployment.puml](deployment-01-deployment.puml)

## 3. Penjelasan Node, Artefak & Aturan Infrastruktur Kunci

### 3.1 Node & Artefak

| Node | Artefak / Direktori | Deskripsi & Status |
|---|---|---|
| **Perangkat Pengguna** (Desktop / Laptop / Tablet) | `Web Browser Modern` | Menjalankan antarmuka Bootstrap 5.3 + JS dan Leaflet.js tanpa instalasi klien khusus **[TERKONFIRMASI]** (PDF §1). |
| **Server Aplikasi Web** `[Hosting: TBD — On-Premise PLN / Cloud]` | `Web Server (Apache / Nginx) [ASUMSI]` berisi `Aplikasi PHP Native ACEH POWER MAP` | Melayani halaman HTML/JS dan endpoint JSON/GeoJSON. Pilihan web server (Apache/Nginx) dan lokasi hosting berstatus **[ASUMSI]**/**[TBD]**. |
| Server Aplikasi Web *(penyimpanan lokal)* | `Berkas Konfigurasi Teknis (Koneksi DB, Secret Key)` | Dikelola khusus oleh Developer / Administrator Server di luar antarmuka Admin aplikasi **[TERKONFIRMASI]** (PDF §8). |
| Server Aplikasi Web *(penyimpanan lokal)* | `Direktori Unggahan (Dokumentasi Aset, Logo)` | Menyimpan berkas dokumentasi infrastruktur dan aset identitas (logo/favicon), disarankan di luar webroot publik dengan kontrol akses server **[ASUMSI]**. |
| **Server Basis Data** `[Terpisah / Gabung: TBD]` | `MySQL` | Menyimpan tabel data aset, data spasial GeoJSON, pengguna, konfigurasi, dan audit log **[TERKONFIRMASI]** (PDF §2). Dapat berada pada host terpisah atau satu host dengan server web tergantung kapasitas hosting. |
| **Internet / Jaringan Eksternal** | `OpenStreetMap Tile Server` (`Peta Dasar OSM Tiles`) | Layanan peta dasar eksternal yang diminta langsung oleh browser klien melalui HTTPS **[TERKONFIRMASI]** (PDF §2). |

### 3.2 Jalur Komunikasi & Aturan Keamanan Kunci

1. **Klien ↔ Aplikasi (`HTTPS [ASUMSI]`):** Seluruh lalu lintas autentikasi, formulir data, dan GeoJSON wajib dienkripsi menggunakan HTTPS/TLS di lingkungan produksi.
2. **Klien ↔ OpenStreetMap (`HTTPS`):** Permintaan *tile* peta dasar berasal langsung dari browser pengguna (bukan diproksi server PHP Native), sehingga konektivitas browser pengguna ke `tile.openstreetmap.org` perlu diuji di jaringan PLN.
3. **Aplikasi ↔ MySQL (`Koneksi DB Internal`):** Port basis data MySQL tidak diekspos ke internet publik dan hanya menerima koneksi terautentikasi dari Server Aplikasi Web.
4. **Isolasi Konfigurasi Teknis (`App ..> EnvCfg`):** Kredensial MySQL dan *secret key* hanya dibaca secara *read-only* oleh aplikasi dari berkas konfigurasi lingkungan server dan tidak pernah dapat diubah lewat formulir web (`FR-CFG-007`).

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Topologi hosting & spesifikasi server (`OQ-014`):** Belum ditentukan apakah aplikasi di-host pada server *on-premise* PT PLN (Persero) UID Aceh atau *cloud*, termasuk versi PHP/MySQL, sertifikat SSL/TLS, dan apakah Server Aplikasi dan Server Basis Data dipisah atau digabung.
- **[TBD] Aksesabilitas OpenStreetMap dari intranet PLN (`OQ-014`, `OQ-026`):** Jika jaringan internal PLN memblokir akses keluar ke OpenStreetMap, diperlukan konfigurasi *proxy* atau *tile server* peta dasar lokal/alternatif.
- **[TBD] Strategi *backup*, pemulihan (RPO/RTO), & retensi (`OQ-015`):** Jadwal pencadangan MySQL dan direktori unggahan `Uploads` perlu ditetapkan bersama administrator server PLN.
- **[ASUMSI] Web server Apache / Nginx & HTTPS:** Merupakan standar produksi untuk aplikasi PHP Native.

## 5. Tautan Dokumen PRD Terkait

- **Persyaratan Non-Fungsional & Integrasi:** [02-integrasi-eksternal.md](../../08-api-integrasi-nfr/02-integrasi-eksternal.md) · [03-nfr.md](../../08-api-integrasi-nfr/03-nfr.md)
- **Konfigurasi Teknis (Dikecualikan):** [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) (`FR-CFG-007`)
- **Diagram Terkait:** [component-01-arsitektur.md](component-01-arsitektur.md)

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

title Deployment Diagram — ACEH POWER MAP [Topologi Hosting: TBD]

node "Perangkat Pengguna\n(Desktop / Laptop / Tablet)" {
  artifact "Web Browser Modern" as Browser
}

node "Server Aplikasi Web\n[Lingkungan Hosting: TBD\nOn-Premise PLN / Cloud]" {
  node "Web Server\n(Apache / Nginx) [ASUMSI]" {
    artifact "Aplikasi PHP Native\nACEH POWER MAP" as App
  }
  folder "Berkas Konfigurasi Teknis\n(Koneksi DB, Secret Key)\nDikelola Admin Server" as EnvCfg
  folder "Direktori Unggahan\n(Dokumentasi Aset, Logo)" as Uploads
}

node "Server Basis Data\n[Terpisah / Gabung: TBD]" {
  database "MySQL\n(Data Aset, Spasial GeoJSON,\nPengguna, Konfigurasi, Audit)" as MySQL
}

cloud "Internet / Jaringan Eksternal" {
  node "OpenStreetMap Tile Server" {
    artifact "Peta Dasar (OSM Tiles)" as OSM
  }
}

Browser --> App : HTTPS [ASUMSI]\n(HTML, JS, JSON/GeoJSON)
Browser --> OSM : HTTPS\n(Permintaan Tile Peta)
App --> MySQL : Koneksi DB Internal\n(SQL)
App ..> EnvCfg : Membaca konfigurasi teknis
App --> Uploads : Baca/Tulis berkas

note bottom of App
  Spesifikasi hosting, SSL/TLS, strategi backup,
  dan apakah jaringan internal PLN dapat mengakses
  OpenStreetMap secara langsung berstatus [TBD].
end note
@enduml
```
