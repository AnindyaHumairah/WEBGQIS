# 01 — Modul Aplikasi dan Hierarki Navigasi

Dokumen ini mendefinisikan struktur modul utama, daftar halaman, submodul, serta hierarki navigasi **ACEH POWER MAP** untuk setiap peran (`Admin`, `Petugas`, dan `Viewer`). Seluruh rancangan bersumber dari [PDF §3, §5, §6, §7, §8, §9](../00-analisis/sumber-konsep-pdf.txt) dan diselaraskan 100% dengan kontrak pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) serta diagram [ia-01-navigasi.md](../11-diagrams/ia/ia-01-navigasi.md).

---

## 1. Diagram Arsitektur Informasi & Navigasi

Diagram lengkap beserta penjelasannya tersedia pada [ia-01-navigasi.md](../11-diagrams/ia/ia-01-navigasi.md).

![Diagram Arsitektur Informasi & Navigasi ACEH POWER MAP](../11-diagrams/ia/ia-01-navigasi.png)

Representasi Mermaid (`flowchart LR`, sinkron dengan `../11-diagrams/ia/ia-01-navigasi.mmd`):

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

> **Catatan warna pada diagram:** simpul berlatar kuning (`ADM`, `A1`, `A2`, `A3`) khusus untuk **Admin** **[TERKONFIRMASI]**; simpul berlatar biru muda (`GI3`, `PB3`, `TR3`) hanya tersedia bagi **Admin** dan **Petugas** (sesuai penugasan) **[TERKONFIRMASI]** / **[USULAN]**, sedangkan **Viewer** tidak melihat maupun mengakses jalur pengelolaan data (PDF §3.3, §7.3, §9).

---

## 2. Modul Utama Aplikasi

Berdasarkan kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §2 dan PDF §5, sistem terdiri atas **11 modul fungsional** yang terbagi menjadi modul antarmuka langsung (berhalaman) dan modul lintas-halaman (*cross-cutting*):

| Kode Modul | Nama Modul | Jenis Modul | Cakupan Fungsional | Sumber PDF | Status |
|---|---|---|---|---|---|
| `FR-AUTH` | Autentikasi & Otorisasi | Berhalaman + Lintas-modul | Halaman Landing/Login, logout & sesi, kontrol akses berbasis role (RBAC), kebijakan akses Viewer | §5, §6, §9 | **[TERKONFIRMASI]** (kebijakan login Viewer: **[TBD]**) |
| `FR-DASH` | Dashboard | Berhalaman | Ringkasan statistik, grafik persebaran, aktivitas terbaru, daftar data belum lengkap, dan akses cepat per role | §5, §7 | **[TERKONFIRMASI]** |
| `FR-MAP` | Peta WebGIS | Berhalaman | Peta dasar OpenStreetMap, layer batas wilayah Aceh, layer titik GI & Pembangkit, layer garis Transmisi, popup, panel detail, legenda, pencarian, filter spasial (P2) | §1, §2, §5, §11 | **[TERKONFIRMASI]** (filter spasial lanjutan: **[USULAN]** P2) |
| `FR-GI` | Gardu Induk | Berhalaman | Daftar, pencarian/filter, detail, tambah/ubah/hapus terbatas, dokumentasi pendukung, pemilihan koordinat | §4.1, §5 | **[TERKONFIRMASI]** (skema atribut final: **[USULAN]**) |
| `FR-PBK` | Pembangkit | Berhalaman | Daftar, pencarian/filter, detail, tambah/ubah/hapus terbatas, dokumentasi pendukung, pemilihan koordinat | §4.2, §5 | **[TERKONFIRMASI]** (skema atribut final: **[USULAN]**) |
| `FR-TRM` | Jaringan Transmisi | Berhalaman | Daftar, pencarian/filter, detail, tambah/ubah/hapus terbatas, input/ubah geometri jalur GeoJSON, relasi GI asal/tujuan, dokumentasi pendukung | §4.3, §5 | **[TERKONFIRMASI]** (skema atribut final: **[USULAN]**) |
| `FR-VAL` | Validasi & Tata Kelola Data | Lintas-modul (+ antrean P2) | Validasi atribut, koordinat titik, geometri jalur, deteksi duplikasi, sumber & waktu data, pembatasan visibilitas Viewer, penanda data belum lengkap, persetujuan Petugas (P2) | §10, §11.2, §12 | **[TERKONFIRMASI]** (visibilitas & persetujuan: **[TBD]**) |
| `FR-RPT` | Laporan | Berhalaman | Rekap infrastruktur, filter laporan, unduh data sesuai izin, ekspor periode & kategori (P2) | §5, §9, §11 | **[TERKONFIRMASI]** (format & izin laporan: **[TBD]**) |
| `FR-USR` | Manajemen Pengguna | Berhalaman (Admin) | Daftar/pencarian akun, tambah akun, ubah akun & penetapan role, aktif/nonaktif akun, reset sandi, penugasan Petugas (TBD) | §3.1, §5, §8 | **[TERKONFIRMASI]** (mekanisme penugasan: **[TBD]**) |
| `FR-CFG` | Konfigurasi Sistem | Berhalaman (Admin) | Identitas aplikasi, tampilan, parameter peta, kategori data master, pengaturan laporan, pesan pemberitahuan & mode pemeliharaan; pengecualian pengaturan teknis server | §5, §8, §12 | **[TERKONFIRMASI]** (wewenang final: **[TBD]**) |
| `FR-AUD` | Audit Log & Aktivitas | Lintas-modul + Halaman Admin | Pencatatan aktivitas pengguna & perubahan data, widget aktivitas terbaru, halaman log aktivitas lengkap (P2), notifikasi data perlu diperbarui (P3) | §6.1, §7, §11.2 | **[TERKONFIRMASI]** (riwayat rinci P2 & notifikasi P3: **[USULAN]**) |

---

## 3. Daftar Halaman Utama (PDF §5) dan Submodul

Tabel berikut memetakan seluruh **9 halaman utama** pada PDF §5 beserta submodul/subhalaman turunannya dan pemetaan ke modul FR.

| No | Halaman Utama (PDF §5) | Submodul / Subhalaman | Modul FR | Peran yang Mengakses | Status |
|---|---|---|---|---|---|
| 1 | **Landing / Login** | 1.1 Beranda informasi singkat aplikasi (`Landing`) **[USULAN]**<br/>1.2 Formulir autentikasi pengguna internal (`Login`)<br/>1.3 Akses langsung baca-saja untuk Viewer (jika ditetapkan tanpa login) **[TBD]** | `FR-AUTH` | Semua pengunjung (pra-autentikasi) | **[TERKONFIRMASI]** (akses Viewer tanpa/dengan login: **[TBD]**) |
| 2 | **Dashboard** | 2.1 Dashboard Admin (kartu statistik 4 entitas, grafik kabupaten/kota & kategori, aktivitas terbaru, daftar data belum lengkap/menunggu pemeriksaan, akses cepat)<br/>2.2 Dashboard Petugas (ringkasan data kelolaan, aktivitas Petugas, daftar data belum lengkap/perlu diperbarui, peta ringkas, akses cepat formulir & laporan)<br/>2.3 Dashboard Viewer (ringkasan statistik izin tampil, peta persebaran, tautan detail & laporan; tanpa kontrol pengelolaan) | `FR-DASH` | Admin, Petugas, Viewer (tampilan menyesuaikan role) | **[TERKONFIRMASI]** |
| 3 | **Peta WebGIS** | 3.1 Kanvas peta Aceh (OpenStreetMap + batas wilayah administrasi)<br/>3.2 Panel kontrol layer & legenda (GI, Pembangkit, Transmisi, Batas Wilayah)<br/>3.3 Pencarian objek pada peta & filter spasial lanjutan (P2)<br/>3.4 Popup ringkas & panel/drawer detail objek | `FR-MAP` | Admin, Petugas, Viewer (atribut detail Viewer dibatasi **[TBD]**) | **[TERKONFIRMASI]** |
| 4 | **Gardu Induk** | 4.1 Daftar, pencarian, filter & urut GI<br/>4.2 Halaman/panel detail GI & dokumentasi<br/>4.3 Formulir tambah GI (+ pemilih koordinat peta)<br/>4.4 Formulir ubah GI (+ pemilih koordinat & dokumen)<br/>4.5 Aksi hapus/arsip GI (terbatas) | `FR-GI`, `FR-VAL` | Lihat: Admin, Petugas, Viewer (sesuai izin)<br/>Tambah/Ubah: Admin, Petugas (sesuai tugas)<br/>Hapus: Admin (terbatas **[TBD]**) | **[TERKONFIRMASI]** (batasan tugas & hapus: **[TBD]**) |
| 5 | **Pembangkit** | 5.1 Daftar, pencarian, filter & urut Pembangkit<br/>5.2 Halaman/panel detail Pembangkit & dokumentasi<br/>5.3 Formulir tambah Pembangkit (+ pemilih koordinat peta)<br/>5.4 Formulir ubah Pembangkit (+ pemilih koordinat & dokumen)<br/>5.5 Aksi hapus/arsip Pembangkit (terbatas) | `FR-PBK`, `FR-VAL` | Lihat: Admin, Petugas, Viewer (sesuai izin)<br/>Tambah/Ubah: Admin, Petugas (sesuai tugas)<br/>Hapus: Admin (terbatas **[TBD]**) | **[TERKONFIRMASI]** (batasan tugas & hapus: **[TBD]**) |
| 6 | **Transmisi** | 6.1 Daftar, pencarian, filter & urut Transmisi<br/>6.2 Halaman/panel detail Transmisi (+ pratinjau jalur pada peta & relasi GI)<br/>6.3 Formulir tambah Transmisi (+ input/unggah geometri GeoJSON & relasi GI asal/tujuan)<br/>6.4 Formulir ubah Transmisi (+ pembaruan geometri & dokumen)<br/>6.5 Aksi hapus/arsip Transmisi (terbatas) | `FR-TRM`, `FR-VAL` | Lihat: Admin, Petugas, Viewer (sesuai izin)<br/>Tambah/Ubah: Admin, Petugas (sesuai tugas)<br/>Hapus: Admin (terbatas **[TBD]**) | **[TERKONFIRMASI]** (batasan tugas & hapus: **[TBD]**) |
| 7 | **Laporan** | 7.1 Rekapitulasi data infrastruktur (tabel/ringkasan)<br/>7.2 Panel filter laporan (kelompok aset, kabupaten/kota, status, tegangan/jenis; periode pada P2)<br/>7.3 Unduh / ekspor data laporan sesuai hak akses | `FR-RPT` | Admin (penuh), Petugas (sesuai izin **[TBD]**), Viewer (sesuai izin **[TBD]**) | **[TERKONFIRMASI]** (format & lingkup izin: **[TBD]**) |
| 8 | **Pengguna** | 8.1 Daftar & pencarian akun pengguna<br/>8.2 Formulir tambah akun & penetapan role<br/>8.3 Formulir ubah akun, ubah role & penugasan Petugas **[TBD]**<br/>8.4 Aksi aktif/nonaktif akun & reset sandi | `FR-USR` | Admin saja | **[TERKONFIRMASI]** (penugasan Petugas: **[TBD]**) |
| 9 | **Konfigurasi Sistem** | 9.1 Tab Identitas Aplikasi<br/>9.2 Tab Tampilan<br/>9.3 Tab Peta (peta dasar, pusat, zoom, batas wilayah, simbol, legenda)<br/>9.4 Tab Kategori Data (jenis pembangkit, kategori tegangan, status aset)<br/>9.5 Tab Laporan (kolom, judul, filter, periode)<br/>9.6 Tab Pemeliharaan (pesan pemberitahuan & mode pemeliharaan)<br/>*(Pengaturan Pengguna pada PDF §8 diarahkan ke halaman Pengguna)* | `FR-CFG` | Admin saja (kewenangan final: **[TBD]** per PDF §12) | **[TERKONFIRMASI]** (tab UI: **[ASUMSI]**) |
| 10 *(Pendukung)* | **Aktivitas / Audit Log** *(bagian Administrasi pada `ia-01-navigasi.mmd`)* | 10.1 Ringkasan aktivitas terbaru (tampil di Dashboard Admin & halaman khusus)<br/>10.2 Riwayat perubahan data & audit log rinci (P2)<br/>10.3 Antrean persetujuan perubahan Petugas (P2, **[TBD]**) | `FR-AUD`, `FR-VAL` | Admin (penuh); Petugas melihat aktivitas miliknya di Dashboard Petugas | **[USULAN]** (P1 ringkas / P2 lengkap; persetujuan **[TBD]**) |

---

## 4. Hierarki Navigasi per Role

Menu navigasi utama ditempatkan pada bilah sisi (*sidebar*) kiri dengan bilah atas (*topbar*) berisi judul halaman, *breadcrumb*, pencarian cepat **[ASUMSI]**, dan menu profil/logout (rincian tata letak lihat [01-halaman-dan-komponen.md](../06-ui-ux/01-halaman-dan-komponen.md)).

### 4.1 Navigasi Admin

Admin memiliki akses ke seluruh modul operasional dan modul administrasi **[TERKONFIRMASI]** (PDF §3.1, §6.1, §7.1, §8, §9).

```text
ACEH POWER MAP (Admin)
├── Dashboard Admin
├── Peta WebGIS
│   ├── Layer & Legenda
│   ├── Popup & Panel Detail Objek
│   └── Pencarian Objek (+ Filter Spasial [P2])
├── Data Infrastruktur
│   ├── Gardu Induk (Daftar/Cari → Detail | Tambah | Ubah | Arsip/Hapus Terbatas)
│   ├── Pembangkit (Daftar/Cari → Detail | Tambah | Ubah | Arsip/Hapus Terbatas)
│   └── Transmisi (Daftar/Cari → Detail | Tambah + Geometri | Ubah + Geometri | Arsip/Hapus Terbatas)
├── Laporan
│   ├── Rekap & Filter
│   └── Unduh / Ekspor
└── Administrasi [Khusus Admin]
    ├── Pengguna & Role (Daftar | Tambah | Ubah | Aktif/Nonaktif | Reset Sandi | Penugasan [TBD])
    ├── Konfigurasi Sistem (Identitas | Tampilan | Peta | Kategori Data | Laporan | Pemeliharaan)
    ├── Aktivitas / Audit Log (Aktivitas Terbaru | Riwayat Perubahan Lengkap [P2])
    └── Persetujuan Perubahan Data [P2, TBD — aktif jika ditetapkan PLN]
```

### 4.2 Navigasi Petugas

Petugas berfokus pada pemantauan dan pemutakhiran data infrastruktur sesuai penugasan; kelompok menu **Administrasi** disembunyikan sepenuhnya dan diblokir di sisi server **[TERKONFIRMASI]** (PDF §3.2, §6.2, §7.2, §9).

```text
ACEH POWER MAP (Petugas)
├── Dashboard Petugas (Ringkasan data kelolaan, aktivitas sendiri, data belum lengkap, peta ringkas)
├── Peta WebGIS
│   ├── Layer & Legenda
│   ├── Popup & Panel Detail Objek (dengan tautan cepat "Ubah" bila dalam penugasan [ASUMSI])
│   └── Pencarian Objek (+ Filter Spasial [P2])
├── Data Infrastruktur
│   ├── Gardu Induk (Daftar/Cari → Detail | Tambah* | Ubah*)
│   ├── Pembangkit (Daftar/Cari → Detail | Tambah* | Ubah*)
│   └── Transmisi (Daftar/Cari → Detail | Tambah + Geometri* | Ubah + Geometri*)
└── Laporan (sesuai kewenangan [TBD])
    ├── Rekap & Filter
    └── Unduh / Ekspor (jika diizinkan [TBD])

Catatan: (*) Tambah/Ubah mengikuti cakupan penugasan Petugas dan izin lokasi/geometri/dokumentasi [TBD].
         Aksi hapus permanen tidak ditampilkan bagi Petugas (PDF §9: "Tidak disarankan") [TBD].
```

### 4.3 Navigasi Viewer

Viewer bersifat baca-saja (*read-only*): seluruh tombol/rute tambah, ubah, hapus, manajemen pengguna, dan konfigurasi sistem tidak ditampilkan dan ditolak oleh server **[TERKONFIRMASI]** (PDF §3.3, §6.3, §7.3, §9).

```text
ACEH POWER MAP (Viewer)
├── [Pra-masuk] Landing / Login (login wajib atau akses langsung Viewer: [TBD] — FR-AUTH-005)
├── Dashboard Viewer (Ringkasan jumlah aset izin tampil, peta persebaran, tautan detail & laporan)
├── Peta WebGIS
│   ├── Layer & Legenda
│   ├── Popup & Panel Detail Objek (hanya atribut & dokumen yang diizinkan [TBD])
│   └── Pencarian Objek
├── Data Infrastruktur (Baca-saja)
│   ├── Gardu Induk (Daftar/Cari → Detail sesuai izin)
│   ├── Pembangkit (Daftar/Cari → Detail sesuai izin)
│   └── Transmisi (Daftar/Cari → Detail sesuai izin)
└── Laporan (sesuai izin [TBD])
    ├── Rekap & Filter
    └── Unduh / Ekspor (jika diizinkan [TBD])
```

### 4.4 Perbandingan Visibilitas Menu per Role

| Item Menu Navigasi | Admin | Petugas | Viewer | Catatan & Status |
|---|---|---|---|---|
| Landing / Login | Ya (pra-login) | Ya (pra-login) | Ya (pra-login) | **[TERKONFIRMASI]**; kebijakan login Viewer **[TBD]** (FR-AUTH-005) |
| Dashboard | Dashboard Admin | Dashboard Petugas | Dashboard Viewer | **[TERKONFIRMASI]** (PDF §7) |
| Peta WebGIS | Ya | Ya | Ya | **[TERKONFIRMASI]** (PDF §5, §9) |
| Data Infrastruktur → Gardu Induk | Lihat + Kelola | Lihat + Kelola sesuai tugas | Lihat saja (sesuai izin) | **[TERKONFIRMASI]** / cakupan tugas & izin **[TBD]** |
| Data Infrastruktur → Pembangkit | Lihat + Kelola | Lihat + Kelola sesuai tugas | Lihat saja (sesuai izin) | **[TERKONFIRMASI]** / cakupan tugas & izin **[TBD]** |
| Data Infrastruktur → Transmisi | Lihat + Kelola | Lihat + Kelola sesuai tugas | Lihat saja (sesuai izin) | **[TERKONFIRMASI]** / cakupan tugas & izin **[TBD]** |
| Laporan | Ya (penuh) | Sesuai izin **[TBD]** | Sesuai izin **[TBD]** | **[USULAN]** (PDF §9) |
| Administrasi → Pengguna & Role | Ya | Tidak | Tidak | **[TERKONFIRMASI]** (PDF §3.1, §9) |
| Administrasi → Konfigurasi Sistem | Ya | Tidak | Tidak | **[TERKONFIRMASI]** (PDF §8, §9); wewenang final **[TBD]** |
| Administrasi → Aktivitas / Audit Log | Ya | Tidak (aktivitas sendiri di Dashboard) | Tidak | **[ASUMSI]** selaras PDF §7.1–§7.3 |
| Profil / Keluar (Logout) | Ya | Ya | Ya (jika login) | **[ASUMSI]** pelengkap sesi (FR-AUTH-003) |

---

## 5. Hierarki Halaman & Konvensi Rute Konseptual `[ASUMSI]`

Karena backend menggunakan **PHP Native** (PDF §2 **[TERKONFIRMASI]**), peta rute di bawah ini bersifat **konseptual** **[ASUMSI]** (implementasi dapat berupa *front-controller* dengan *clean URL* atau berkas PHP terstruktur) untuk menjaga konsistensi navigasi, *breadcrumb*, dan *deep linking*:

| Level | Rute Konseptual `[ASUMSI]` | Judul Halaman | Breadcrumb Contoh |
|---|---|---|---|
| 0 | `/` atau `/login` | Landing / Login | `Beranda` / `Masuk` |
| 1 | `/dashboard` | Dashboard (otomatis merender varian sesuai role — FR-DASH-004) | `Dashboard` |
| 1 | `/peta` | Peta WebGIS | `Dashboard > Peta WebGIS` |
| 1 | `/infrastruktur/gardu-induk` | Daftar Gardu Induk | `Dashboard > Data Infrastruktur > Gardu Induk` |
| 2 | `/infrastruktur/gardu-induk/{id}` | Detail Gardu Induk | `Dashboard > Data Infrastruktur > Gardu Induk > [Nama GI]` |
| 2 | `/infrastruktur/gardu-induk/tambah` | Tambah Gardu Induk | `Dashboard > Data Infrastruktur > Gardu Induk > Tambah` |
| 2 | `/infrastruktur/gardu-induk/{id}/ubah` | Ubah Gardu Induk | `Dashboard > Data Infrastruktur > Gardu Induk > [Nama GI] > Ubah` |
| 1 | `/infrastruktur/pembangkit` | Daftar Pembangkit (+ `/{id}`, `/tambah`, `/{id}/ubah`) | `Dashboard > Data Infrastruktur > Pembangkit` |
| 1 | `/infrastruktur/transmisi` | Daftar Transmisi (+ `/{id}`, `/tambah`, `/{id}/ubah`) | `Dashboard > Data Infrastruktur > Transmisi` |
| 1 | `/laporan` | Laporan Infrastruktur | `Dashboard > Laporan` |
| 1 | `/admin/pengguna` | Pengguna & Role (+ `/tambah`, `/{id}/ubah`) | `Dashboard > Administrasi > Pengguna` |
| 1 | `/admin/konfigurasi` | Konfigurasi Sistem (dengan tab per kelompok) | `Dashboard > Administrasi > Konfigurasi Sistem` |
| 1 | `/admin/audit-log` | Aktivitas / Audit Log | `Dashboard > Administrasi > Aktivitas / Audit Log` |
| 1 | `/admin/persetujuan` *(P2, TBD)* | Persetujuan Perubahan Data | `Dashboard > Administrasi > Persetujuan Data` |

### Aturan Navigasi Lintas-Halaman `[ASUMSI]`

1. **Pengalihan pasca-login (FR-DASH-004):** pengguna yang berhasil login langsung diarahkan ke `/dashboard` sesuai role-nya, atau kembali ke URL tujuan awal (`redirect`) selama role-nya berwenang mengakses URL tersebut **[ASUMSI]**.
2. **Tautan silang Peta ↔ Infrastruktur:**
   - Dari **Popup / Panel Detail Peta WebGIS**, pengguna dapat membuka halaman **Detail Lengkap** objek pada modul GI/Pembangkit/Transmisi, serta tombol **"Ubah Data"** (khusus Admin & Petugas berwenang) **[ASUMSI]**.
   - Dari **Daftar / Detail Infrastruktur**, tombol **"Lihat di Peta"** membuka `/peta` dengan parameter seleksi objek (`?jenis=gi&id={id}`) agar peta otomatis *pan/zoom* ke objek tersebut dan membuka panel detailnya **[ASUMSI]**.
3. **Penanganan akses tidak berwenang:** jika pengguna mengakses rute di luar kewenangannya (mis. Petugas/Viewer mengakses `/admin/pengguna`), server mengembalikan respons larangan (HTTP 403) dan antarmuka menampilkan halaman/pesan akses ditolak dengan tombol kembali ke Dashboard **[ASUMSI]** (selaras [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md)).
4. **Mode Pemeliharaan (FR-CFG-006):** saat Admin mengaktifkan mode pemeliharaan, navigasi pengguna non-Admin diarahkan ke halaman/layar pemberitahuan pemeliharaan, sementara Admin tetap dapat mengakses Dashboard dan Konfigurasi Sistem untuk menonaktifkan mode tersebut **[ASUMSI]**.

---

## 6. Keputusan Terbuka yang Memengaruhi Navigasi `[TBD]`

| Topik | Dampak pada IA & Navigasi | Rekomendasi PRD |
|---|---|---|
| **Kebijakan login Viewer** (FR-AUTH-005, PDF §5 & §6.3) | Menentukan apakah halaman Landing menampilkan tombol langsung *"Masuk sebagai Viewer / Buka Peta"* tanpa autentikasi, atau seluruh pengguna wajib melewati formulir login. | **[TBD]** Alasan: PDF §5 eksplisit menyatakan *"Kebijakan login Viewer ditetapkan kemudian"*. Rekomendasi: default **wajib login** untuk keamanan data aset kelistrikan internal PLN, dengan opsi toggle arsitektur di level autentikasi bila PLN memutuskan akses terbuka terbatas. |
| **Persetujuan perubahan Petugas oleh Admin** (FR-VAL-008, PDF §6.2, §11.2, §12) | Menentukan perlu tidaknya submodul/menu *Persetujuan Data* pada kelompok Administrasi serta tab status *Menunggu Persetujuan* di Dashboard Admin & Petugas. | **[TBD]** Alasan: dijadwalkan Fase 2 dan menunggu keputusan PLN. Rekomendasi: siapkan slot navigasi dan status verifikasi secara modular, namun aktifkan hanya setelah dikonfirmasi PLN. |
| **Akses Laporan bagi Petugas & Viewer** (FR-RPT-004, PDF §9) | Menentukan apakah menu *Laporan* selalu tampil penuh bagi Petugas & Viewer atau dibatasi pada rekap/unduh tertentu. | **[TBD]** Alasan: PDF §9 mencantumkan *"Sesuai izin"*. Rekomendasi: tampilkan menu *Laporan* dengan penyaringan kolom/aksi unduh berbasis hak akses yang dapat diatur Admin. |
