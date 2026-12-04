# Entity Relationship Diagram — Model Data Utama (`erd-01-utama`)

> **Jenis Diagram:** Entity Relationship Diagram (Mermaid `erDiagram`) · **Basis Data:** MySQL **[TERKONFIRMASI]** (PDF §2) · **Skema:** Konseptual **[ASUMSI]** · **Sumber PDF:** §2, §3, §4, §6, §8, §10, §11.2

## 1. Tujuan Diagram

Diagram ini menyajikan rancangan **Entity Relationship Diagram (ERD) konseptual** untuk basis data MySQL **ACEH POWER MAP**, mencakup seluruh **16 entitas** yang ditetapkan pada kontrak [03-arsitektur-prd.md](../../00-analisis/03-arsitektur-prd.md) §3: manajemen akses (`PERAN`, `PENGGUNA`, `PENUGASAN_PETUGAS`), tiga entitas inti infrastruktur kelistrikan (`GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI`), referensi spasial & kategori (`KABUPATEN_KOTA`, `BATAS_WILAYAH`, `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`), tata kelola data (`SUMBER_DATA`, `DOKUMEN_PENDUKUNG`, `AUDIT_LOG`, `PERMINTAAN_PERUBAHAN`), serta konfigurasi aplikasi (`PENGATURAN`).

## 2. Visualisasi Diagram

![Entity Relationship Diagram — ACEH POWER MAP](erd-01-utama.png)

- **Versi Vektor (SVG):** [erd-01-utama.svg](erd-01-utama.svg)
- **Berkas Sumber (Mermaid):** [erd-01-utama.mmd](erd-01-utama.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
erDiagram
    PERAN ||--o{ PENGGUNA : "memiliki"
    PENGGUNA ||--o{ AUDIT_LOG : "melakukan"
    PENGGUNA ||--o{ PENUGASAN_PETUGAS : "ditugaskan (TBD)"
    PENGGUNA ||--o{ PERMINTAAN_PERUBAHAN : "mengajukan (P2, TBD)"
    KABUPATEN_KOTA ||--o{ GARDU_INDUK : "lokasi"
    KABUPATEN_KOTA ||--o{ PEMBANGKIT : "lokasi"
    KABUPATEN_KOTA ||--o| BATAS_WILAYAH : "memiliki"
    JENIS_PEMBANGKIT ||--o{ PEMBANGKIT : "mengategorikan"
    KATEGORI_TEGANGAN ||--o{ GARDU_INDUK : "tegangan operasi"
    KATEGORI_TEGANGAN ||--o{ TRANSMISI : "tegangan"
    STATUS_ASET ||--o{ GARDU_INDUK : "status"
    STATUS_ASET ||--o{ PEMBANGKIT : "status"
    STATUS_ASET ||--o{ TRANSMISI : "status"
    GARDU_INDUK ||--o{ TRANSMISI : "asal"
    GARDU_INDUK ||--o{ TRANSMISI : "tujuan"
    SUMBER_DATA ||--o{ GARDU_INDUK : "bersumber"
    SUMBER_DATA ||--o{ PEMBANGKIT : "bersumber"
    SUMBER_DATA ||--o{ TRANSMISI : "bersumber"
    GARDU_INDUK ||--o{ DOKUMEN_PENDUKUNG : "dilampiri"
    PEMBANGKIT ||--o{ DOKUMEN_PENDUKUNG : "dilampiri"
    TRANSMISI ||--o{ DOKUMEN_PENDUKUNG : "dilampiri"
    PENGGUNA {
        int id PK
        string nama
        string identitas_login UK
        string sandi_hash
        int peran_id FK
        boolean aktif
        datetime dibuat_pada
    }
    PERAN {
        int id PK
        string nama "Admin, Petugas, Viewer"
    }
    GARDU_INDUK {
        int id PK
        string nama
        string kode_aset "opsional"
        int kabupaten_kota_id FK
        string keterangan_lokasi
        decimal latitude
        decimal longitude
        int tegangan_id FK "opsional"
        decimal kapasitas "opsional"
        int jumlah_transformator "opsional"
        int status_id FK
        int sumber_id FK
        datetime diperbarui_pada
        datetime dihapus_pada "soft delete - TBD"
    }
    PEMBANGKIT {
        int id PK
        string nama
        string kode_aset "opsional"
        int jenis_id FK
        int kabupaten_kota_id FK
        string keterangan_lokasi
        decimal latitude
        decimal longitude
        decimal kapasitas_terpasang "opsional"
        int jumlah_unit "opsional"
        int tahun_operasi "opsional"
        int status_id FK
        int sumber_id FK
        datetime diperbarui_pada
    }
    TRANSMISI {
        int id PK
        string nama_atau_identitas
        int gi_asal_id FK "opsional"
        int gi_tujuan_id FK "opsional"
        int tegangan_id FK "opsional"
        decimal panjang_jalur "opsional"
        int jumlah_sirkit "opsional"
        int status_id FK "opsional"
        json geometri "GeoJSON LineString"
        int sumber_id FK
        datetime diperbarui_pada
    }
    KABUPATEN_KOTA {
        int id PK
        string nama
    }
    BATAS_WILAYAH {
        int id PK
        int kabupaten_kota_id FK
        json geometri "GeoJSON Polygon"
    }
    JENIS_PEMBANGKIT {
        int id PK
        string nama
    }
    KATEGORI_TEGANGAN {
        int id PK
        string nama
    }
    STATUS_ASET {
        int id PK
        string nama
    }
    DOKUMEN_PENDUKUNG {
        int id PK
        string jenis_aset
        int aset_id
        string nama_berkas
        string path
        boolean boleh_ditampilkan_viewer "TBD"
    }
    SUMBER_DATA {
        int id PK
        string nama_sumber
        date tanggal_data
    }
    AUDIT_LOG {
        int id PK
        int pengguna_id FK
        string aksi
        string entitas
        int entitas_id
        json nilai_lama "P2"
        json nilai_baru "P2"
        datetime waktu
    }
    PENGATURAN {
        string kunci PK
        string nilai
        string kelompok
    }
    PENUGASAN_PETUGAS {
        int id PK
        int pengguna_id FK
        string cakupan "TBD"
    }
    PERMINTAAN_PERUBAHAN {
        int id PK
        int pengaju_id FK
        string status "P2, TBD"
        json payload
    }
```

## 3. Ringkasan 16 Entitas

| Kelompok | Entitas | Kunci Primer (`PK`) | Ringkasan Peran & Atribut Kunci | Status |
|---|---|---|---|---|
| **Akses & Pengguna** | `PERAN` | `id` | Menyimpan 3 peran tetap: `Admin`, `Petugas`, `Viewer` (PDF §3). | **[TERKONFIRMASI]** |
| Akses & Pengguna | `PENGGUNA` | `id` (`identitas_login` `UK`) | Akun internal beserta `sandi_hash`, `peran_id`, `aktif`, dan `dibuat_pada`. | **[TERKONFIRMASI]** / **[ASUMSI]** kolom |
| Akses & Pengguna | `PENUGASAN_PETUGAS` | `id` | Cakupan penugasan (*"sesuai tugas"*) untuk akun ber-role `Petugas`. | **[TBD]** (`OQ-011`) |
| **Infrastruktur Inti** | `GARDU_INDUK` | `id` | Aset titik GI: nama, `kode_aset` opsional, `kabupaten_kota_id`, `latitude`/`longitude`, `tegangan_id`, `kapasitas`, `jumlah_transformator`, `status_id`, `sumber_id`, `diperbarui_pada`, `dihapus_pada` (*soft delete* **[TBD]**). | **[USULAN]** (PDF §4.1) |
| Infrastruktur Inti | `PEMBANGKIT` | `id` | Aset titik Pembangkit: nama, `kode_aset`, `jenis_id`, `kabupaten_kota_id`, `latitude`/`longitude`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi`, `status_id`, `sumber_id`, `diperbarui_pada`. | **[USULAN]** (PDF §4.2) |
| Infrastruktur Inti | `TRANSMISI` | `id` | Aset garis Jaringan Transmisi: `nama_atau_identitas`, `gi_asal_id`, `gi_tujuan_id`, `tegangan_id`, `panjang_jalur`, `jumlah_sirkit`, `status_id`, `geometri` (GeoJSON `LineString`/`MultiLineString`), `sumber_id`, `diperbarui_pada`. | **[USULAN]** (PDF §4.3) |
| **Wilayah & Master** | `KABUPATEN_KOTA` | `id` | Referensi kabupaten/kota di Provinsi Aceh untuk lokasi aset, grafik dashboard, dan filter laporan. | **[TERKONFIRMASI]** (PDF §4, §7.1) |
| Wilayah & Master | `BATAS_WILAYAH` | `id` | Poligon batas administrasi Aceh dalam `json geometri` (GeoJSON `Polygon`/`MultiPolygon`). | **[TERKONFIRMASI]** (PDF §11.1); sumber **[TBD]** (`OQ-017`) |
| Wilayah & Master | `JENIS_PEMBANGKIT` | `id` | Master jenis pembangkit yang dikonfigurasi Admin (`FR-CFG-004`). | **[TERKONFIRMASI]** (PDF §8); daftar awal **[TBD]** (`OQ-029`) |
| Wilayah & Master | `KATEGORI_TEGANGAN` | `id` | Master kategori tegangan untuk Gardu Induk dan Transmisi (`FR-CFG-004`). | **[TERKONFIRMASI]** (PDF §8); daftar awal **[TBD]** (`OQ-029`) |
| Wilayah & Master | `STATUS_ASET` | `id` | Master status operasional aset untuk GI, Pembangkit, dan Transmisi (`FR-CFG-004`). | **[TERKONFIRMASI]** (PDF §8); daftar awal **[TBD]** (`OQ-029`) |
| **Tata Kelola & Sistem** | `SUMBER_DATA` | `id` | Pencatatan rujukan sumber data resmi (`nama_sumber`, `tanggal_data`) per PDF §10. | **[TERKONFIRMASI]** (PDF §10) |
| Tata Kelola & Sistem | `DOKUMEN_PENDUKUNG` | `id` | Lampiran polimorfik (`jenis_aset`, `aset_id`) beserta `nama_berkas`, `path`, dan bendera `boleh_ditampilkan_viewer` (**[TBD]**). | **[USULAN]** (PDF §4, §10) |
| Tata Kelola & Sistem | `AUDIT_LOG` | `id` | Jejak aktivitas pengguna (`aksi`, `entitas`, `entitas_id`, `waktu`), ditambah `nilai_lama` & `nilai_baru` (Fase 2, `FR-AUD-003`). | **[TERKONFIRMASI]** P0; diff P2 **[USULAN]** |
| Tata Kelola & Sistem | `PENGATURAN` | `kunci` | Pasangan *key-value* per `kelompok` untuk 6 kelompok konfigurasi non-teknis web (PDF §8). | **[TERKONFIRMASI]** (PDF §8) |
| Tata Kelola & Sistem | `PERMINTAAN_PERUBAHAN` | `id` | Antrean usulan perubahan Petugas (`pengaju_id`, `status`, `payload`) untuk persetujuan Admin. | **[TBD]** (Fase 2, `OQ-006`) |

## 4. Ringkasan Relasi Kunci

| Entitas Induk | Kardinalitas | Entitas Anak | Peran Relasi |
|---|---|---|---|
| `PERAN` | `1` — `0..*` | `PENGGUNA` | Setiap akun memiliki satu role aktif (`peran_id`). |
| `PENGGUNA` | `1` — `0..*` | `AUDIT_LOG`, `PENUGASAN_PETUGAS`, `PERMINTAAN_PERUBAHAN` | Mencatat pelaku aktivitas, penugasan Petugas (**[TBD]**), dan pengaju perubahan (P2 **[TBD]**). |
| `KABUPATEN_KOTA` | `1` — `0..1` | `BATAS_WILAYAH` | Satu kabupaten/kota memiliki satu geometri batas administrasi. |
| `KABUPATEN_KOTA` | `1` — `0..*` | `GARDU_INDUK`, `PEMBANGKIT` | Lokasi administratif aset titik. |
| `GARDU_INDUK` | `1` — `0..*` | `TRANSMISI` *(relasi ganda)* | Dua relasi opsional: sebagai **GI asal** (`gi_asal_id`) dan **GI tujuan** (`gi_tujuan_id`). |
| `JENIS_PEMBANGKIT` | `1` — `0..*` | `PEMBANGKIT` | Mengategorikan jenis pembangkit listrik. |
| `KATEGORI_TEGANGAN` | `1` — `0..*` | `GARDU_INDUK`, `TRANSMISI` | Mengategorikan tegangan operasi GI dan tegangan jalur Transmisi (opsional). |
| `STATUS_ASET` | `1` — `0..*` | `GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI` | Status operasional ketiga kelompok aset. |
| `SUMBER_DATA` | `1` — `0..*` | `GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI` | Menjamin setiap aset merujuk pada sumber data yang jelas (PDF §10). |
| `GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI` | `1` — `0..*` | `DOKUMEN_PENDUKUNG` | Relasi lampiran polimorfik melalui pasangan `(jenis_aset, aset_id)`. |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[ASUMSI] Model konseptual & *soft delete*:** Seluruh nama tabel, tipe kolom, dan relasi bersifat model konseptual awal sampai skema atribut resmi dikonfirmasi PLN (`OQ-001`, `OQ-002`). Kolom `dihapus_pada` ditampilkan pada `GARDU_INDUK` sebagai representasi pola *soft delete* (**[TBD]** `OQ-010`) yang pada implementasi fisik disarankan diterapkan seragam pada `PEMBANGKIT` dan `TRANSMISI`.
- **[ASUMSI] Penyimpanan GeoJSON di MySQL:** `TRANSMISI.geometri` dan `BATAS_WILAYAH.geometri` dimodelkan bertipe `json`; pada desain fisik dapat menggunakan tipe `JSON` atau tipe spasial MySQL (`GEOMETRY` dengan SRID 4326) sesuai versi MySQL di server hosting (`OQ-014`, `OQ-022`).
- **[TBD] Visibilitas dokumen (`DOKUMEN_PENDUKUNG.boleh_ditampilkan_viewer`):** Menunggu daftar atribut & dokumen yang boleh dilihat Viewer (`OQ-005`).

## 6. Tautan Dokumen PRD Terkait

- **Dokumentasi ERD Lengkap:** [02-erd.md](../../07-data/02-erd.md)
- **Kamus Entitas & Atribut:** [01-entitas-atribut.md](../../07-data/01-entitas-atribut.md)
- **Siklus Hidup & Retensi Data:** [03-lifecycle-retensi.md](../../07-data/03-lifecycle-retensi.md)
- **Data Spasial GeoJSON:** [04-data-spasial-geojson.md](../../07-data/04-data-spasial-geojson.md)
- **Diagram Terkait:** [class-01-domain.md](../uml-lain/class-01-domain.md)
