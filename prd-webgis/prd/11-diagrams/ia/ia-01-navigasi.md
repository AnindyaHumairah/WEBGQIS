# Diagram Arsitektur Informasi & Navigasi (`ia-01-navigasi`)

> **Jenis Diagram:** Information Architecture / Site Map (Mermaid `flowchart LR`) · **Sumber PDF:** §3, §5, §6, §7, §8, §9

## 1. Tujuan Diagram

Diagram ini memetakan pohon navigasi dan pengelompokan modul antarmuka **ACEH POWER MAP** mulai dari pintu masuk (**Landing / Login**) menuju **Dashboard** sesuai role, kemudian bercabang ke empat cabang fungsional utama: **Peta WebGIS**, **Data Infrastruktur** (Gardu Induk, Pembangkit, Transmisi), **Laporan**, dan **Administrasi** (khusus Admin). Kode warna digunakan untuk membedakan menu umum, aksi pengelolaan data (`Admin` & `Petugas`), serta area khusus `Admin`.

## 2. Visualisasi Diagram

![Diagram Arsitektur Informasi & Navigasi — ACEH POWER MAP](ia-01-navigasi.png)

- **Versi Vektor (SVG):** [ia-01-navigasi.svg](ia-01-navigasi.svg)
- **Berkas Sumber (Mermaid):** [ia-01-navigasi.mmd](ia-01-navigasi.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart LR
    ROOT([ACEH POWER MAP]) --> PUB[Landing / Login]
    PUB --> DASH[Dashboard<br/>sesuai role]
    DASH --> MAPM[Peta WebGIS]
    DASH --> INF[Data Infrastruktur]
    DASH --> RPT[Laporan]
    DASH --> ADM[Administrasi - Admin]
    MAPM --> M1[Layer & legenda]
    MAPM --> M2[Popup & detail objek]
    MAPM --> M3[Pencarian objek]
    INF --> GI[Gardu Induk]
    INF --> PB[Pembangkit]
    INF --> TR[Transmisi]
    GI --> GI1[Daftar / cari]
    GI --> GI2[Detail]
    GI --> GI3[Tambah / Ubah / Hapus<br/>Admin & Petugas]
    PB --> PB1[Daftar / cari]
    PB --> PB2[Detail]
    PB --> PB3[Tambah / Ubah / Hapus<br/>Admin & Petugas]
    TR --> TR1[Daftar / cari]
    TR --> TR2[Detail]
    TR --> TR3[Tambah / Ubah / Hapus + geometri<br/>Admin & Petugas]
    RPT --> R1[Rekap & filter]
    RPT --> R2[Unduh / ekspor]
    ADM --> A1[Pengguna & role]
    ADM --> A2[Konfigurasi Sistem]
    ADM --> A3[Aktivitas / Audit log]
    classDef admin fill:#FFF3CD,stroke:#B8860B
    classDef edit fill:#E8F1FA,stroke:#0B5EA8
    class ADM,A1,A2,A3 admin
    class GI3,PB3,TR3 edit
```

## 3. Ringkasan Modul & Perbedaan Menu per Role

### 3.1 Makna Kode Warna pada Diagram

| Gaya / Warna | Simpul | Makna Hak Akses |
|---|---|---|
| **Netral (putih/default)** | `PUB`, `DASH`, `MAPM` (`M1`–`M3`), `INF` (`GI1`/`GI2`, `PB1`/`PB2`, `TR1`/`TR2`), `RPT` (`R1`–`R2`) | Tersedia lintas role (dengan penyaringan isi/atribut dan izin laporan sesuai role di sisi server). |
| **Biru muda (`#E8F1FA`)** | `GI3`, `PB3`, `TR3` (Tambah / Ubah / Hapus [+ geometri]) | Khusus **Admin** dan **Petugas** (sesuai penugasan; hapus terbatas Admin **[TBD]**). Disembunyikan total untuk Viewer. |
| **Kuning (`#FFF3CD`)** | `ADM`, `A1` (Pengguna & role), `A2` (Konfigurasi Sistem), `A3` (Aktivitas / Audit log) | Eksklusif untuk **Admin** (`Petugas` dan `Viewer` tidak melihat menu dan ditolak HTTP 403 di server). |

### 3.2 Matriks Visibilitas Menu per Role

| Cabang / Menu Utama | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| **Landing / Login** (`PUB`) | Ya *(redirect ke Dashboard jika sudah login)* | Ya *(redirect jika sudah login)* | Ya *(kebijakan login **[TBD]** `OQ-009`)* | Halaman gerbang awal (PDF §5). |
| **Dashboard** (`DASH`) | Dashboard Admin (4 kartu, grafik, aktivitas, data perlu diperiksa, akses cepat) | Dashboard Petugas (ringkasan kelolaan, aktivitas pribadi, data belum lengkap, peta ringkas, akses cepat) | Dashboard Viewer (baca-saja, tanpa tombol pengelolaan) | Tampilan otomatis mengikuti role (PDF §7). |
| **Peta WebGIS** (`MAPM`) | Penuh (`M1`–`M3` + pintasan ubah pada detail) | Penuh (`M1`–`M3` + pintasan ubah sesuai tugas) | Baca-saja (`M1`–`M3`, atribut disaring server **[TBD]**) | Layer GI, Pembangkit, Transmisi, Batas Aceh. |
| **Data Infrastruktur — Daftar & Detail** (`GI1`/`GI2`, `PB1`/`PB2`, `TR1`/`TR2`) | Penuh | Penuh (sesuai cakupan) | Baca-saja sesuai izin atribut (**[TBD]** `OQ-005`) | Mencakup pencarian, filter, dan tampilan detail. |
| **Data Infrastruktur — Tambah / Ubah / Hapus** (`GI3`, `PB3`, `TR3`) | Tambah, Ubah, Hapus terbatas (**[TBD]**) | Tambah & Ubah sesuai tugas (**[TBD]**); tanpa hapus permanen | **Tidak tampil & ditolak (403)** | Khusus `TR3` menyertakan input/ubah geometri jalur. |
| **Laporan** (`RPT`: `R1`, `R2`) | Penuh (rekap, filter, unduh) | Sesuai izin (**[TBD]** `OQ-027`) | Sesuai izin (**[TBD]** `OQ-027`) | Tombol `R2` (Unduh) hanya muncul bila role berizin unduh. |
| **Administrasi** (`ADM`: `A1`, `A2`, `A3`) | Penuh (`Pengguna & role`, `Konfigurasi Sistem`, `Aktivitas / Audit log`) | **Tidak tampil & ditolak (403)** *(aktivitas pribadi tampil di Dashboard Petugas)* | **Tidak tampil & ditolak (403)** | Pengaturan teknis server tidak masuk ke `A2` (PDF §8). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kebijakan login Viewer (`OQ-009`):** Jika PLN mengizinkan akses Viewer tanpa login, transisi `PUB` → `DASH`/`MAPM` dapat dilewati tanpa form autentikasi dalam mode baca-saja terbatas.
- **[TBD] Menu Persetujuan Perubahan Data (Fase 2, `OQ-006`):** Apabila persetujuan Admin atas perubahan Petugas diaktifkan pada Fase 2 (`FR-VAL-008`), submenu antrean persetujuan akan ditempatkan di bawah cabang `ADM`.
- **[ASUMSI] Pemisahan Pengguna (`A1`) & Konfigurasi (`A2`):** Menyelesaikan ambiguitas PDF §5 vs §8 (`AMB-03`) dengan meletakkan seluruh aksi akun pengguna di `A1` dan parameter aplikasi non-teknis di `A2`.

## 5. Tautan Dokumen PRD Terkait

- **Arsitektur Informasi Lengkap:** [01-modul-navigasi.md](../../03-information-architecture/01-modul-navigasi.md)
- **Dependensi Antar Modul:** [02-dependensi-modul.md](../../03-information-architecture/02-dependensi-modul.md)
- **Peran & Matriks Hak Akses:** [01-roles.md](../../02-roles-permissions/01-roles.md) · [02-permission-matrix.md](../../02-roles-permissions/02-permission-matrix.md)
- **Diagram Terkait:** [uc-00-sistem-keseluruhan.md](../use-case/uc-00-sistem-keseluruhan.md)
