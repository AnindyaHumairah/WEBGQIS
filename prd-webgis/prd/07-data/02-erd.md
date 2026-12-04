# 02 — Entity Relationship Diagram (ERD) dan Spesifikasi Relasi

Dokumen ini menyajikan Diagram Hubungan Entitas (*Entity Relationship Diagram / ERD*) konseptual **ACEH POWER MAP** beserta penjelasan lengkap seluruh relasi kardinalitas, sifat partisipasi (wajib vs opsional), dan perilaku integritas referensial. Diagram di bawah diselaraskan 100% dengan sumber diagram [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) dan spesifikasi atribut pada [01-entitas-atribut.md](01-entitas-atribut.md).

> **Status:** Model ERD bersifat **konseptual** **[ASUMSI]** / **[USULAN]**; penyesuaian akhir mengikuti konfirmasi format data resmi PT PLN (Persero) UID Aceh (PDF §4, §12).

---

## 1. Diagram ERD Utama

Diagram lengkap dengan deskripsi teknis tambahan tersedia pada [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md).

![Entity Relationship Diagram Utama ACEH POWER MAP](../11-diagrams/erd/erd-01-utama.png)

Representasi Mermaid (`erDiagram`, 100% sinkron dengan `../11-diagrams/erd/erd-01-utama.mmd`):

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

---

## 2. Penjelasan Rinci Setiap Relasi & Kardinalitas

Seluruh **21 relasi** pada diagram ERD di atas dikelompokkan dalam 5 domain hubungan.

### 2.1 Domain Akses, Pengguna, dan Tata Kelola

| No | Relasi (Induk → Anak) | Kardinalitas | Sifat Partisipasi (Anak → Induk) | Kunci Asing (FK) & Aksi Hapus `[ASUMSI]` | Penjelasan Bisnis | Status |
|---|---|---|---|---|---|---|
| 1 | `PERAN` → `PENGGUNA` ("memiliki") | **1 : 0..N** | **Wajib** (setiap akun wajib memiliki tepat 1 peran) | `PENGGUNA.peran_id` → `PERAN.id` (`ON DELETE RESTRICT`) | Satu peran (`Admin`, `Petugas`, atau `Viewer`) dapat dimiliki nol atau banyak akun pengguna; satu pengguna hanya memegang satu peran aktif (PDF §3). | **[TERKONFIRMASI]** |
| 2 | `PENGGUNA` → `AUDIT_LOG` ("melakukan") | **1 : 0..N** | **Wajib** (setiap log memiliki pelaku tercatat) | `AUDIT_LOG.pengguna_id` → `PENGGUNA.id` (`ON DELETE RESTRICT`) | Satu pengguna dapat menghasilkan banyak catatan aktivitas; akun yang sudah memiliki jejak audit **tidak boleh dihapus permanen**, melainkan dinonaktifkan (`aktif = FALSE`). | **[TERKONFIRMASI]** (PDF §6.1, §8) |
| 3 | `PENGGUNA` → `PENUGASAN_PETUGAS` ("ditugaskan") | **1 : 0..N** | **Wajib** (baris penugasan merujuk 1 akun Petugas) | `PENUGASAN_PETUGAS.pengguna_id` → `PENGGUNA.id` (`ON DELETE RESTRICT`) | Satu akun `Petugas` dapat memiliki nol, satu, atau beberapa aturan cakupan penugasan; akun `Admin` dan `Viewer` memiliki 0 baris penugasan. | **[TBD]** |
| 4 | `PENGGUNA` → `PERMINTAAN_PERUBAHAN` ("mengajukan") | **1 : 0..N** | **Wajib** (setiap pengajuan memiliki pengaju) | `PERMINTAAN_PERUBAHAN.pengaju_id` → `PENGGUNA.id` (`ON DELETE RESTRICT`) | Digunakan pada Fase 2 jika persetujuan perubahan Petugas oleh Admin diterapkan PLN (PDF §6.2, §11.2). | **[TBD]** (P2) |

### 2.2 Domain Geografis & Wilayah Administrasi Aceh

| No | Relasi (Induk → Anak) | Kardinalitas | Sifat Partisipasi (Anak → Induk) | Kunci Asing (FK) & Aksi Hapus `[ASUMSI]` | Penjelasan Bisnis | Status |
|---|---|---|---|---|---|---|
| 5 | `KABUPATEN_KOTA` → `GARDU_INDUK` ("lokasi") | **1 : 0..N** | **Wajib** (setiap GI berada di 1 kabupaten/kota) | `GARDU_INDUK.kabupaten_kota_id` → `KABUPATEN_KOTA.id` (`ON DELETE RESTRICT`) | Satu kabupaten/kota dapat memiliki nol atau banyak Gardu Induk; mendukung grafik persebaran per kabupaten/kota pada Dashboard Admin (PDF §7.1). | **[USULAN]** (PDF §4.1) |
| 6 | `KABUPATEN_KOTA` → `PEMBANGKIT` ("lokasi") | **1 : 0..N** | **Wajib** (setiap Pembangkit berada di 1 kabupaten/kota) | `PEMBANGKIT.kabupaten_kota_id` → `KABUPATEN_KOTA.id` (`ON DELETE RESTRICT`) | Satu kabupaten/kota dapat memiliki nol atau banyak Pembangkit; mendukung filter dan grafik persebaran. | **[USULAN]** (PDF §4.2) |
| 7 | `KABUPATEN_KOTA` → `BATAS_WILAYAH` ("memiliki") | **1 : 0..1** | **Wajib** (1 poligon batas merujuk tepat 1 kabupaten/kota) | `BATAS_WILAYAH.kabupaten_kota_id` → `KABUPATEN_KOTA.id` (`UNIQUE`, `ON DELETE RESTRICT`) | Relasi satu-ke-satu opsional: setiap kabupaten/kota idealnya memiliki **tepat satu** geometri poligon/multipoligon batas wilayah (bernilai 0 sementara sebelum file batas wilayah diunggah). Dipisahkan dari `KABUPATEN_KOTA` agar query daftar nama wilayah tetap ringan tanpa memuat payload JSON geometri besar **[ASUMSI]**. | **[ASUMSI]** |

> **Catatan `TRANSMISI` terhadap `KABUPATEN_KOTA`:** Jalur transmisi dapat melintasi lebih dari satu kabupaten/kota sekaligus, sehingga pada rancangan awal `erd-01-utama.mmd` entitas `TRANSMISI` **tidak** terikat FK tunggal ke `KABUPATEN_KOTA`, melainkan direpresentasikan melalui geometri jalur sebenarnya (`TRANSMISI.geometri`) dan relasi `gi_asal_id`/`gi_tujuan_id` (PDF §4.3). Pemetaan lintas kabupaten/kota untuk analitik spasial dapat diturunkan secara spasial pada P2 (`FR-MAP-009`) **[ASUMSI]**.

### 2.3 Domain Master Kategori Aset (`FR-CFG-004`)

| No | Relasi (Induk → Anak) | Kardinalitas | Sifat Partisipasi (Anak → Induk) | Kunci Asing (FK) & Aksi Hapus `[ASUMSI]` | Penjelasan Bisnis | Status |
|---|---|---|---|---|---|---|
| 8 | `JENIS_PEMBANGKIT` → `PEMBANGKIT` ("mengategorikan") | **1 : 0..N** | **Wajib** (setiap Pembangkit memiliki 1 jenis) | `PEMBANGKIT.jenis_id` → `JENIS_PEMBANGKIT.id` (`ON DELETE RESTRICT`) | Mengelompokkan pembangkit berdasarkan jenisnya (PDF §4.2, §7.1, §8). | **[USULAN]** |
| 9 | `KATEGORI_TEGANGAN` → `GARDU_INDUK` ("tegangan operasi") | **1 : 0..N** | **Opsional** (`tegangan_id` boleh `NULL` *"jika tersedia"*) | `GARDU_INDUK.tegangan_id` → `KATEGORI_TEGANGAN.id` (`ON DELETE RESTRICT`) | Pada diagram `erd-01-utama.mmd`, simbol `||--o{` menandakan satu kategori tegangan dipakai banyak GI, sedangkan kolom `tegangan_id` bersifat opsional (*nullable*) sesuai PDF §4.1 (*"jika tersedia"*). | **[USULAN]** |
| 10 | `KATEGORI_TEGANGAN` → `TRANSMISI` ("tegangan") | **1 : 0..N** | **Opsional** (`tegangan_id` boleh `NULL` *"jika tersedia"*) | `TRANSMISI.tegangan_id` → `KATEGORI_TEGANGAN.id` (`ON DELETE RESTRICT`) | Menentukan tingkat tegangan jalur transmisi serta simbologi warna/ketebalan garis di peta; bersifat opsional saat data awal belum lengkap (PDF §4.3). | **[USULAN]** |
| 11 | `STATUS_ASET` → `GARDU_INDUK` ("status") | **1 : 0..N** | **Wajib** | `GARDU_INDUK.status_id` → `STATUS_ASET.id` (`ON DELETE RESTRICT`) | Menandai status operasional Gardu Induk (PDF §4.1). | **[USULAN]** |
| 12 | `STATUS_ASET` → `PEMBANGKIT` ("status") | **1 : 0..N** | **Wajib** | `PEMBANGKIT.status_id` → `STATUS_ASET.id` (`ON DELETE RESTRICT`) | Menandai status operasional Pembangkit (PDF §4.2). | **[USULAN]** |
| 13 | `STATUS_ASET` → `TRANSMISI` ("status") | **1 : 0..N** | **Opsional** (`status_id` boleh `NULL` *"jika tersedia"*) | `TRANSMISI.status_id` → `STATUS_ASET.id` (`ON DELETE RESTRICT`) | Menandai status jalur transmisi; bersifat opsional sesuai PDF §4.3 (*"status jika tersedia"*). | **[USULAN]** |

### 2.4 Domain Relasi Antar-Aset (Topologi Transmisi ↔ Gardu Induk)

| No | Relasi (Induk → Anak) | Kardinalitas | Sifat Partisipasi (Anak → Induk) | Kunci Asing (FK) & Aksi Hapus `[ASUMSI]` | Penjelasan Bisnis | Status |
|---|---|---|---|---|---|---|
| 14 | `GARDU_INDUK` → `TRANSMISI` ("asal") | **1 : 0..N** | **Opsional** (`gi_asal_id` boleh `NULL` *"jika tersedia"*) | `TRANSMISI.gi_asal_id` → `GARDU_INDUK.id` (`ON DELETE RESTRICT`) | Satu Gardu Induk dapat menjadi titik asal dari nol atau banyak jalur transmisi; opsional jika titik asal berada di luar daftar GI Aceh atau belum tersedia (PDF §4.3, `FR-TRM-008`). | **[USULAN]** |
| 15 | `GARDU_INDUK` → `TRANSMISI` ("tujuan") | **1 : 0..N** | **Opsional** (`gi_tujuan_id` boleh `NULL` *"jika tersedia"*) | `TRANSMISI.gi_tujuan_id` → `GARDU_INDUK.id` (`ON DELETE RESTRICT`) | Satu Gardu Induk dapat menjadi titik tujuan dari nol atau banyak jalur transmisi; relasi ganda (`asal` dan `tujuan`) antara `GARDU_INDUK` dan `TRANSMISI` menggunakan dua kolom FK terpisah. | **[USULAN]** |

### 2.5 Domain Provenance (`SUMBER_DATA`) & Lampiran (`DOKUMEN_PENDUKUNG`)

| No | Relasi (Induk → Anak) | Kardinalitas | Sifat Partisipasi (Anak → Induk) | Kunci Asing (FK) / Mekanisme `[ASUMSI]` | Penjelasan Bisnis | Status |
|---|---|---|---|---|---|---|
| 16 | `SUMBER_DATA` → `GARDU_INDUK` ("bersumber") | **1 : 0..N** | **Wajib** | `GARDU_INDUK.sumber_id` → `SUMBER_DATA.id` (`ON DELETE RESTRICT`) | Setiap Gardu Induk wajib mencantumkan sumber resmi datanya (PDF §10). Satu sumber dapat merujuk ke banyak aset sekaligus. | **[TERKONFIRMASI]** |
| 17 | `SUMBER_DATA` → `PEMBANGKIT` ("bersumber") | **1 : 0..N** | **Wajib** | `PEMBANGKIT.sumber_id` → `SUMBER_DATA.id` (`ON DELETE RESTRICT`) | Setiap Pembangkit wajib mencatat sumber datanya (PDF §10). | **[TERKONFIRMASI]** |
| 18 | `SUMBER_DATA` → `TRANSMISI` ("bersumber") | **1 : 0..N** | **Wajib** | `TRANSMISI.sumber_id` → `SUMBER_DATA.id` (`ON DELETE RESTRICT`) | Setiap jalur Transmisi wajib mencatat sumber data atribut dan geometrinya (PDF §4 catatan, §10). | **[TERKONFIRMASI]** |
| 19 | `GARDU_INDUK` → `DOKUMEN_PENDUKUNG` ("dilampiri") | **1 : 0..N** | **Wajib (polimorfik)** | `jenis_aset = 'gardu_induk'` + `aset_id = GARDU_INDUK.id` | Satu GI dapat memiliki nol atau banyak berkas dokumentasi pendukung (PDF §4.1). | **[USULAN]** |
| 20 | `PEMBANGKIT` → `DOKUMEN_PENDUKUNG` ("dilampiri") | **1 : 0..N** | **Wajib (polimorfik)** | `jenis_aset = 'pembangkit'` + `aset_id = PEMBANGKIT.id` | Satu Pembangkit dapat memiliki nol atau banyak dokumentasi pendukung (PDF §4.2). | **[USULAN]** |
| 21 | `TRANSMISI` → `DOKUMEN_PENDUKUNG` ("dilampiri") | **1 : 0..N** | **Wajib (polimorfik)** | `jenis_aset = 'transmisi'` + `aset_id = TRANSMISI.id` | Satu jalur Transmisi dapat memiliki nol atau banyak dokumentasi pendukung (PDF §4.3). | **[USULAN]** |

---

## 3. Catatan Arsitektur Relasi Khusus `[ASUMSI]`

1. **Entitas Berdiri Sendiri (`PENGATURAN`):** Tabel `PENGATURAN` menyimpan pasangan *key-value* konfigurasi sistem secara global (PDF §8) sehingga tidak memiliki FK langsung ke tabel aset; perubahan pada `PENGATURAN` dicatat pada `AUDIT_LOG` dengan `entitas = 'PENGATURAN'`.
2. **Asosiasi Polimorfik `DOKUMEN_PENDUKUNG`:** Karena MySQL tidak mendukung *foreign key constraint* bawaan ke tiga tabel sekaligus melalui satu kolom `aset_id`, konsistensi relasi 19–21 ditegakkan di lapisan aplikasi PHP (validasi eksistensi `aset_id` pada tabel target sebelum `INSERT` dan pembersihan/pengarsipan dokumen saat aset diarsipkan). Indeks komposit `(jenis_aset, aset_id)` wajib dibuat untuk performa query detail aset **[ASUMSI]**.
3. **Catatan Notasi Opsionalitas FK pada Mermaid:** Pada `erd-01-utama.mmd`, notasi `||--o{` digunakan seragam untuk relasi 1-ke-banyak agar diagram ringkas dibaca; rincian apakah kolom FK di sisi anak boleh `NULL` (opsional, mis. `GARDU_INDUK.tegangan_id`, `TRANSMISI.gi_asal_id`, `TRANSMISI.gi_tujuan_id`, `TRANSMISI.tegangan_id`, `TRANSMISI.status_id`) ditandai eksplisit dengan label `"opsional"` di dalam blok atribut ERD dan dirinci pada tabel §2 di atas.
