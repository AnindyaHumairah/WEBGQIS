# 02 — Dependensi Antar Modul

Dokumen ini memetakan relasi fitur, ketergantungan (*dependencies*) antar **11 modul fungsional** **ACEH POWER MAP**, pemetaan langsung ke katalog `FR-ID` pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md), serta dampaknya terhadap urutan pengembangan bertahap (PDF §11).

---

## 1. Diagram Dependensi Antar Modul

Diagram berikut memperlihatkan arah ketergantungan (`A --> B` berarti **modul A bergantung pada layanan/data dari modul B**) **[ASUMSI]**:

```mermaid
flowchart TD
    AUTH[FR-AUTH<br/>Autentikasi & RBAC]
    USR[FR-USR<br/>Manajemen Pengguna]
    CFG[FR-CFG<br/>Konfigurasi Sistem & Kategori]
    VAL[FR-VAL<br/>Validasi & Tata Kelola Data]
    AUD[FR-AUD<br/>Audit Log & Aktivitas]

    GI[FR-GI<br/>Gardu Induk]
    PBK[FR-PBK<br/>Pembangkit]
    TRM[FR-TRM<br/>Jaringan Transmisi]

    MAP[FR-MAP<br/>Peta WebGIS]
    DASH[FR-DASH<br/>Dashboard]
    RPT[FR-RPT<br/>Laporan]

    AUTH --> USR
    AUTH --> CFG

    GI --> AUTH
    GI --> CFG
    GI --> VAL
    GI --> AUD

    PBK --> AUTH
    PBK --> CFG
    PBK --> VAL
    PBK --> AUD

    TRM --> AUTH
    TRM --> CFG
    TRM --> GI
    TRM --> VAL
    TRM --> AUD

    MAP --> AUTH
    MAP --> CFG
    MAP --> GI
    MAP --> PBK
    MAP --> TRM
    MAP --> VAL

    DASH --> AUTH
    DASH --> GI
    DASH --> PBK
    DASH --> TRM
    DASH --> USR
    DASH --> AUD
    DASH --> VAL
    DASH --> MAP

    RPT --> AUTH
    RPT --> CFG
    RPT --> GI
    RPT --> PBK
    RPT --> TRM
    RPT --> VAL
    RPT --> AUD

    USR --> AUTH
    USR --> AUD

    CFG --> AUTH
    CFG --> AUD

    VAL --> CFG
    VAL --> AUD

    classDef fondasi fill:#FFF3CD,stroke:#B8860B
    classDef aset fill:#E8F1FA,stroke:#0B5EA8
    classDef penyajian fill:#E8F8F0,stroke:#1E8449
    class AUTH,USR,CFG,VAL,AUD fondasi
    class GI,PBK,TRM aset
    class MAP,DASH,RPT penyajian
```

**Lapisan arsitektur konseptual `[ASUMSI]`:**
1. **Lapisan Fondasi (kuning):** `FR-AUTH`, `FR-USR`, `FR-CFG`, `FR-VAL`, `FR-AUD` — menyediakan identitas/hak akses, data master kategori & parameter aplikasi, aturan validasi & visibilitas, serta pencatatan aktivitas.
2. **Lapisan Domain Aset (biru):** `FR-GI`, `FR-PBK`, `FR-TRM` — mengelola data inti tiga kelompok infrastruktur kelistrikan Aceh (dengan ketergantungan domain khusus `FR-TRM → FR-GI` untuk relasi Gardu Induk asal & tujuan).
3. **Lapisan Penyajian & Analisis (hijau):** `FR-MAP`, `FR-DASH`, `FR-RPT` — mengagregasi dan memvisualisasikan data aset sesuai hak akses dan aturan visibilitas.

---

## 2. Matriks Dependensi Antar Modul

Baris = **Modul Konsumen (yang bergantung)**; Kolom = **Modul Penyedia (yang dibutuhkan)**.

| Konsumen \ Penyedia | AUTH | USR | CFG | VAL | AUD | GI | PBK | TRM | MAP | DASH | RPT |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **FR-AUTH** | — | **K** | **O** | — | **O** | — | — | — | — | — | — |
| **FR-USR** | **K** | — | — | — | **K** | — | — | — | — | — | — |
| **FR-CFG** | **K** | — | — | — | **K** | **R** | **R** | **R** | — | — | — |
| **FR-VAL** | **K** | **O** | **K** | — | **O** | **R** | **R** | **R** | — | — | — |
| **FR-AUD** | **K** | **K** | — | **O** | — | — | — | — | — | — | — |
| **FR-GI** | **K** | **O** | **K** | **K** | **K** | — | — | **R** | **O** | — | — |
| **FR-PBK** | **K** | **O** | **K** | **K** | **K** | — | — | — | **O** | — | — |
| **FR-TRM** | **K** | **O** | **K** | **K** | **K** | **K** | — | — | **O** | — | — |
| **FR-MAP** | **K** | — | **K** | **K** | — | **K** | **K** | **K** | — | — | — |
| **FR-DASH** | **K** | **K** | **O** | **K** | **K** | **K** | **K** | **K** | **O** | — | **O** |
| **FR-RPT** | **K** | — | **O** | **K** | **O** | **K** | **K** | **K** | — | — | — |

**Legenda jenis ketergantungan `[ASUMSI]`:**
- **K (Kritis / Wajib):** modul konsumen tidak dapat beroperasi dengan benar tanpa modul penyedia pada MVP.
- **O (Opsional / Kontekstual):** dibutuhkan untuk fitur pelengkap, fase lanjutan (P1/P2/P3), atau mode tertentu (mis. mode pemeliharaan, penugasan Petugas, widget peta ringkas).
- **R (Referensial / Proteksi Integritas):** modul penyedia memeriksa keterpakaian referensi sebelum hapus/ubah (mis. `FR-CFG` tidak boleh menghapus kategori tegangan yang sedang dipakai `FR-GI`/`FR-TRM`; `FR-GI` memeriksa keterkaitan dengan `FR-TRM` sebelum arsip/hapus).
- **—**: tidak ada ketergantungan langsung.

---

## 3. Penjelasan Rinci Relasi Fitur dan Pemetaan FR-ID

### 3.1 Fondasi Keamanan & Identitas (`FR-AUTH`, `FR-USR`)

| Dependensi | Pemetaan FR-ID (Konsumen → Penyedia) | Penjelasan Teknis & Bisnis | Status |
|---|---|---|---|
| Autentikasi memeriksa data akun & status aktif | `FR-AUTH-002`, `FR-AUTH-004` → `FR-USR-001`…`004` | Proses login memverifikasi kredensial, status aktif/nonaktif akun, serta peran (`Admin`, `Petugas`, `Viewer`) dari entitas `PENGGUNA` dan `PERAN`. | **[TERKONFIRMASI]** |
| Mode pemeliharaan membatasi akses non-Admin | `FR-AUTH-001`, `FR-AUTH-002`, `FR-AUTH-004` → `FR-CFG-006` | Saat `mode_pemeliharaan` aktif, autentikasi/middleware tetap mengizinkan Admin dan menampilkan pesan pemeliharaan bagi peran lain. | **[ASUMSI]** (berbasis PDF §8) |
| Penegakan RBAC pada seluruh modul | Seluruh modul (`FR-DASH`, `FR-MAP`, `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-RPT`, `FR-USR`, `FR-CFG`, `FR-AUD`) → `FR-AUTH-004`, `FR-AUTH-005` | Setiap endpoint dan tampilan UI memeriksa peran sesi (dan kebijakan akses Viewer) sebelum merender data atau memproses aksi tulis. | **[TERKONFIRMASI]** |
| Batasan penugasan Petugas | `FR-GI-003/004`, `FR-PBK-003/004`, `FR-TRM-003/004/005` → `FR-USR-006` | Penambahan dan pembaruan aset oleh Petugas tunduk pada cakupan penugasan yang ditetapkan Admin. | **[TBD]** (PDF §3.2, §9) |

### 3.2 Data Master & Konfigurasi (`FR-CFG`)

| Dependensi | Pemetaan FR-ID (Konsumen → Penyedia) | Penjelasan Teknis & Bisnis | Status |
|---|---|---|---|
| Dropdown & validasi kategori aset | `FR-GI-001/003/004`, `FR-PBK-001/003/004`, `FR-TRM-001/003/004`, `FR-VAL-001` → `FR-CFG-004` | Modul aset menggunakan daftar resmi *Jenis Pembangkit*, *Kategori Tegangan*, dan *Status Aset* yang dikelola pada Konfigurasi Sistem (PDF §8). | **[TERKONFIRMASI]** |
| Proteksi hapus kategori terpakai | `FR-CFG-004` → `FR-GI`, `FR-PBK`, `FR-TRM` (referensial) | Kategori yang masih dirujuk oleh aset aktif/arsip tidak boleh dihapus permanen agar tidak merusak integritas laporan dan peta. | **[ASUMSI]** |
| Parameter peta & simbol | `FR-MAP-001`, `FR-MAP-002`, `FR-MAP-007` → `FR-CFG-003` | Peta WebGIS memuat peta dasar, titik pusat default Aceh, zoom awal, layer batas wilayah, simbol, dan legenda dari Konfigurasi Peta. | **[TERKONFIRMASI]** |
| Identitas, tema, dan format laporan | `FR-DASH`, `FR-AUTH-001`, `FR-RPT-001/003` → `FR-CFG-001`, `FR-CFG-002`, `FR-CFG-005` | Nama aplikasi, logo, warna tema, footer, serta judul/kolom/filter laporan mengikuti parameter yang dikonfigurasi Admin. | **[USULAN]** (P1/P2, PDF §8) |

### 3.3 Domain Infrastruktur & Validasi Data (`FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL`)

| Dependensi | Pemetaan FR-ID (Konsumen → Penyedia) | Penjelasan Teknis & Bisnis | Status |
|---|---|---|---|
| Relasi Transmisi ke Gardu Induk asal & tujuan | `FR-TRM-002`, `FR-TRM-003`, `FR-TRM-004`, `FR-TRM-008` → `FR-GI-001`, `FR-GI-002` | Jalur transmisi dapat merujuk ke `gi_asal_id` dan `gi_tujuan_id` dari daftar Gardu Induk (opsional *"jika tersedia"*, PDF §4.3). | **[USULAN]** |
| Proteksi hapus GI yang terhubung ke Transmisi | `FR-GI-005` → `FR-TRM-008` (referensial) | Sebelum Gardu Induk diarsipkan/dihapus, sistem memeriksa apakah GI masih menjadi asal/tujuan suatu jalur transmisi (rincian di [03-lifecycle-retensi.md](../07-data/03-lifecycle-retensi.md)). | **[ASUMSI]** |
| Validasi sebelum simpan aset | `FR-GI-003/004`, `FR-PBK-003/004`, `FR-TRM-003/004/005` → `FR-VAL-001`, `FR-VAL-002`, `FR-VAL-003`, `FR-VAL-004`, `FR-VAL-005` | Setiap penyimpanan aset wajib melewati pemeriksaan kelengkapan & format atribut, validitas koordinat titik / geometri jalur sebenarnya, deteksi duplikasi, serta pencatatan sumber dan waktu pembaruan (PDF §10). | **[TERKONFIRMASI]** |
| Pemilih koordinat & pratinjau geometri berbasis peta | `FR-GI-007`, `FR-PBK-007`, `FR-TRM-005` → komponen inti `FR-MAP-001`, `FR-MAP-002` | Formulir tambah/ubah aset memakai komponen peta interaktif Leaflet.js + OSM untuk memilih titik koordinat atau mempratinjau jalur GeoJSON. | **[ASUMSI]** (mendukung PDF §4 & §10) |
| Persetujuan perubahan Petugas (Fase 2) | `FR-GI-003/004`, `FR-PBK-003/004`, `FR-TRM-003/004/005` → `FR-VAL-008` | Jika PLN mewajibkan persetujuan Admin, perubahan dari Petugas masuk ke entitas `PERMINTAAN_PERUBAHAN` sebelum dipublikasikan ke peta/laporan. | **[TBD]** (P2, PDF §6.2, §11.2, §12) |

### 3.4 Penyajian Spasial, Dashboard, Laporan, dan Audit (`FR-MAP`, `FR-DASH`, `FR-RPT`, `FR-AUD`)

| Dependensi | Pemetaan FR-ID (Konsumen → Penyedia) | Penjelasan Teknis & Bisnis | Status |
|---|---|---|---|
| Sumber layer spasial Peta WebGIS | `FR-MAP-003`, `FR-MAP-004`, `FR-MAP-005`, `FR-MAP-006`, `FR-MAP-008`, `FR-MAP-009` → `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL-006` | Peta merender titik GI, titik Pembangkit, dan garis Transmisi secara dinamis dari basis data, dengan penyaringan atribut/dokumen sesuai aturan visibilitas `FR-VAL-006`. | **[TERKONFIRMASI]** (visibilitas Viewer: **[TBD]**) |
| Agregasi Dashboard per role | `FR-DASH-001`…`004` → `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-USR-001`, `FR-AUD-002`, `FR-VAL-007`, `FR-VAL-008`, `FR-MAP-001` | Dashboard Admin mengagregasi 4 kartu jumlah, grafik per kabupaten/kota & kategori, aktivitas terbaru, dan data belum lengkap; Dashboard Petugas menampilkan ringkasan kelolaan, data belum lengkap, aktivitas sendiri, dan peta ringkas; Dashboard Viewer menampilkan jumlah izin tampil & peta persebaran (PDF §7). | **[TERKONFIRMASI]** |
| Rekap & ekspor Laporan | `FR-RPT-001`…`005` → `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL-006`, `FR-CFG-005`, `FR-AUD-001` | Laporan menarik data terstruktur dari tiga modul aset, memfilter atribut/dokumen sesuai izin peran (`FR-VAL-006`), dan mencatat aktivitas ekspor ke audit log **[ASUMSI]**. | **[TERKONFIRMASI]** (format & izin: **[TBD]**) |
| Jejak audit lintas modul | `FR-AUD-001`…`004` ← dipanggil oleh `FR-AUTH`, `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-USR`, `FR-CFG`, `FR-RPT`, `FR-VAL` | Setiap operasi mutasi data (tambah, ubah, hapus/arsip, ubah role, ubah konfigurasi) dan aktivitas penting dicatat secara otomatis ke `AUDIT_LOG` (PDF §6.1, §7.1, §11.2). | **[TERKONFIRMASI]** (log rinci P2, notifikasi P3: **[USULAN]**) |

---

## 4. Implikasi terhadap Urutan Pembangunan (Build Order) `[ASUMSI]`

Selaras dengan ruang lingkup bertahap pada PDF §11, graf dependensi di atas menentukan urutan pembangunan yang meminimalkan *rework*:

1. **Gelombang 1 — Fondasi Inti (P0):** `FR-USR` (skema akun & role) + `FR-AUTH` (login, sesi, RBAC) + `FR-CFG-004` (kategori data master: jenis pembangkit, tegangan, status aset + data referensi kabupaten/kota & batas wilayah) + `FR-AUD-001` (pencatat aktivitas dasar).
2. **Gelombang 2 — Domain Aset & Validasi Inti (P0):** `FR-VAL-001`…`006` (mesin validasi atribut, koordinat, geometri, duplikasi, sumber/waktu, penyaring visibilitas) → `FR-GI` & `FR-PBK` (dapat paralel) → `FR-TRM` (setelah `FR-GI` tersedia agar relasi GI asal/tujuan aktif).
3. **Gelombang 3 — Visualisasi, Ringkasan, dan Laporan MVP (P0–P1):** `FR-MAP-001`…`008` (Peta WebGIS + kontrol layer + popup/detail + pencarian) → `FR-DASH-001`…`004` (Dashboard tiga role) → `FR-RPT-001`…`004` (Rekap, filter, unduh) + `FR-CFG-001/003/006/007` (identitas, konfigurasi peta, pemeliharaan).
4. **Gelombang 4 — Pengembangan Bertahap (P2–P3, PDF §11.2):** `FR-VAL-008` (persetujuan perubahan Petugas oleh Admin jika dikonfirmasi PLN), `FR-AUD-003` (riwayat perubahan *before/after* lengkap), `FR-MAP-009` (filter spasial lanjutan), `FR-RPT-005` (ekspor periode & kategori lanjutan), `FR-CFG-002/005` (kustomisasi tampilan & laporan), serta `FR-AUD-004` (notifikasi data perlu diperbarui).
