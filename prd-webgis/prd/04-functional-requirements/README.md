# 04 — Spesifikasi Persyaratan Fungsional (Functional Requirements)

> Bagian dari PRD **ACEH POWER MAP** (WebGIS Infrastruktur Kelistrikan Aceh — PT PLN (Persero) UID Aceh).
> Sumber kebenaran tunggal: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (disingkat **PDF §x**).
> Kontrak arsitektur, konvensi label, katalog FR, dan katalog diagram: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

---

## 1. Pengantar & Konvensi

Direktori ini memuat spesifikasi fungsional lengkap **ACEH POWER MAP** yang diorganisasikan ke dalam **11 modul** dengan total **70 persyaratan fungsional (`FR-<MODUL>-<NNN>`)**. Setiap berkas modul mengikuti struktur seragam: Ringkasan Modul, Tujuan, Daftar FR, Tabel Hak Akses Modul, Daftar Aturan Bisnis (`BR-xxx`), (khusus modul aset) Tabel Atribut, dan spesifikasi per FR lengkap dengan kriteria penerimaan format *Given/When/Then*.

### Legenda Label Status Informasi

| Label | Makna |
|---|---|
| **[TERKONFIRMASI]** | Tertulis di PDF sebagai keputusan rancangan sistem. |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal/usulan yang perlu disesuaikan dengan PLN. |
| **[ASUMSI]** | Inferensi teknis/operasional penulis PRD yang perlu divalidasi pemangku kepentingan. |
| **[TBD]** | Belum ditetapkan dan menunggu keputusan PT PLN (Persero) UID Aceh; disertai alasan dan rekomendasi di masing-masing modul. |

### Legenda Prioritas & Fase

| Prioritas | Makna | Jumlah FR |
|---|---|---:|
| **P0** | Wajib MVP (Versi Pertama, PDF §11.1) dan *blocker* rilis | 42 |
| **P1** | Penting untuk kelengkapan MVP (Versi Pertama) | 21 |
| **P2** | Pengembangan Bertahap — Fase 2 (PDF §11.2) | 6 |
| **P3** | Pengembangan Bertahap — Fase 3 / Peningkatan lanjutan (PDF §11.2) | 1 |
| **Total** | Seluruh katalog FR pada 11 modul | **70** |

---

## 2. Indeks 11 Modul Functional Requirements

| # | Kode | Berkas Modul | Prefiks BR | Cakupan Utama | Jumlah FR | Sebaran Prioritas | Sumber PDF |
|---|---|---|---|---|---:|---|---|
| 1 | **FR-AUTH** | [FR-AUTH-autentikasi.md](FR-AUTH-autentikasi.md) | `BR-1xx` | Halaman Landing, login internal, logout/sesi, otorisasi RBAC, kebijakan akses Viewer | 5 | 4 P0 · 1 P1 | §3, §5, §6, §9, §12 |
| 2 | **FR-DASH** | [FR-DASH-dashboard.md](FR-DASH-dashboard.md) | `BR-2xx` | Dashboard Admin, Dashboard Petugas, Dashboard Viewer (baca-saja), akses cepat & routing | 4 | 3 P0 · 1 P1 | §5, §6, §7 |
| 3 | **FR-MAP** | [FR-MAP-peta-webgis.md](FR-MAP-peta-webgis.md) | `BR-3xx` | Peta dasar OSM, batas administrasi Aceh, layer GI/Pembangkit/Transmisi, popup/detail, legenda, pencarian, filter spasial | 9 | 6 P0 · 2 P1 · 1 P2 | §1, §2, §5, §8, §11.1, §11.2 |
| 4 | **FR-GI** | [FR-GI-gardu-induk.md](FR-GI-gardu-induk.md) | `BR-4xx` | Daftar, detail, tambah, ubah, hapus, dokumentasi pendukung, dan pilih koordinat Gardu Induk | 7 | 4 P0 · 3 P1 | §4.1, §5, §9, §10 |
| 5 | **FR-PBK** | [FR-PBK-pembangkit.md](FR-PBK-pembangkit.md) | `BR-5xx` | Daftar, detail, tambah, ubah, hapus, dokumentasi pendukung, dan pilih koordinat Pembangkit | 7 | 4 P0 · 3 P1 | §4.2, §5, §9, §10 |
| 6 | **FR-TRM** | [FR-TRM-transmisi.md](FR-TRM-transmisi.md) | `BR-6xx` | Daftar, detail, tambah/ubah atribut, input/ubah geometri jalur (GeoJSON), hapus, dokumentasi, relasi GI asal–tujuan | 8 | 5 P0 · 3 P1 | §4.3, §5, §9, §10 |
| 7 | **FR-VAL** | [FR-VAL-validasi-data.md](FR-VAL-validasi-data.md) | `BR-7xx` | Validasi atribut, koordinat titik, geometri jalur, duplikasi, sumber & waktu pembaruan, visibilitas, penanda kelengkapan, persetujuan (P2) | 8 | 6 P0 · 1 P1 · 1 P2 | §4 catatan, §6, §7, §10, §11.2, §12 |
| 8 | **FR-USR** | [FR-USR-pengguna.md](FR-USR-pengguna.md) | `BR-8xx` | Daftar/pencarian pengguna, tambah akun, ubah akun & role, aktif/nonaktif akun, reset sandi, penugasan Petugas | 6 | 5 P0 · 1 P1 | §3.1, §5, §8, §9 |
| 9 | **FR-CFG** | [FR-CFG-konfigurasi.md](FR-CFG-konfigurasi.md) | `BR-9xx` | Konfigurasi identitas, tampilan, peta, kategori data, laporan, pemberitahuan/pemeliharaan, batas pengaturan teknis | 7 | 2 P0 · 3 P1 · 2 P2 | §2, §5, §8, §9, §11.1, §12 |
| 10 | **FR-RPT** | [FR-RPT-laporan.md](FR-RPT-laporan.md) | `BR-10xx` | Rekap laporan infrastruktur, filter laporan, unduh laporan, kontrol akses laporan per role, ekspor periode & kategori (P2) | 5 | 2 P0 · 2 P1 · 1 P2 | §3, §5, §8, §9, §11.1, §11.2, §12 |
| 11 | **FR-AUD** | [FR-AUD-audit-log.md](FR-AUD-audit-log.md) | `BR-11xx` | Pencatatan aktivitas & perubahan data, tampilan aktivitas terbaru, audit log & riwayat lengkap (P2), notifikasi pembaruan (P3) | 4 | 1 P0 · 1 P1 · 1 P2 · 1 P3 | §3.1, §3.2, §6.1, §7.1, §7.2, §11.2 |

---

## 3. Tabel Ringkasan Seluruh FR-ID (70 Persyaratan)

Keterangan kolom **Status TBD**:
- **TBD (Keputusan Utama)** = FR secara eksplisit bertanda `(TBD)` pada kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) karena keputusan bisnis/fitur intinya menunggu konfirmasi PLN (5 FR: `FR-AUTH-005`, `FR-VAL-006`, `FR-VAL-008`, `FR-USR-006`, `FR-RPT-003`).
- **Parsial TBD** = Alur fungsional sudah jelas, namun sebagian parameter, format atribut resmi, simbol, ambang batas, atau ukuran file menunggu konfirmasi PLN/tim (dirinci di masing-masing berkas modul).
- **Terkonfirmasi / Asumsi** = Tidak ada *blocker* keputusan bisnis TBD utama; rincian teknis standar mengikuti label `[TERKONFIRMASI]`/`[USULAN]`/`[ASUMSI]` di berkas modul.

| FR-ID | Nama | Modul | Prioritas | Peran Pengguna | Sumber PDF (§) | Status TBD |
|---|---|---|---|---|---|---|
| `FR-AUTH-001` | Halaman Landing | [FR-AUTH](FR-AUTH-autentikasi.md) | P1 | Anonim (semua calon pengguna) | §2, §5 | Parsial TBD (tautan publik bergantung FR-AUTH-005; target kinerja muat) |
| `FR-AUTH-002` | Login pengguna internal | [FR-AUTH](FR-AUTH-autentikasi.md) | P0 | Admin, Petugas, Viewer (bila wajib login) | §5, §6 | Parsial TBD (kebijakan kompleksitas sandi & batas percobaan login gagal) |
| `FR-AUTH-003` | Logout & manajemen sesi | [FR-AUTH](FR-AUTH-autentikasi.md) | P0 | Admin, Petugas, Viewer | §6 [ASUMSI] | Parsial TBD (durasi timeout sesi tidak aktif) |
| `FR-AUTH-004` | Otorisasi berbasis role (RBAC) | [FR-AUTH](FR-AUTH-autentikasi.md) | P0 | Admin, Petugas, Viewer, Sistem | §1, §3, §9 | Parsial TBD (matriks final kewenangan PDF §9 menunggu konfirmasi PLN) |
| `FR-AUTH-005` | Kebijakan akses Viewer | [FR-AUTH](FR-AUTH-autentikasi.md) | **P0 (TBD)** | Viewer, Anonim, Admin | §5, §6.3, §9, §12 | **TBD (Keputusan Utama):** Viewer wajib login atau boleh akses terbatas tanpa login |
| `FR-DASH-001` | Dashboard Admin | [FR-DASH](FR-DASH-dashboard.md) | P0 | Admin | §6.1, §7.1 | Parsial TBD (konten verifikasi bergantung FR-VAL-008; rentang aktivitas terbaru) |
| `FR-DASH-002` | Dashboard Petugas | [FR-DASH](FR-DASH-dashboard.md) | P0 | Petugas | §6.2, §7.2 | Parsial TBD (cakupan data *"yang dapat dikelola"* bergantung FR-USR-006) |
| `FR-DASH-003` | Dashboard Viewer (baca-saja) | [FR-DASH](FR-DASH-dashboard.md) | P0 | Viewer | §6.3, §7.3 | Parsial TBD (data *"yang boleh ditampilkan"* bergantung FR-VAL-006 & FR-AUTH-005) |
| `FR-DASH-004` | Akses cepat & routing dashboard per role | [FR-DASH](FR-DASH-dashboard.md) | P1 | Admin, Petugas, Viewer | §6, §7 | Terkonfirmasi / Asumsi |
| `FR-MAP-001` | Peta dasar OpenStreetMap & kontrol navigasi | [FR-MAP](FR-MAP-peta-webgis.md) | P0 | Admin, Petugas, Viewer | §1, §2, §5, §8, §11.1 | Parsial TBD (pusat/zoom bawaan Aceh; kebijakan jaringan/proxy tile OSM) |
| `FR-MAP-002` | Layer batas administrasi Aceh | [FR-MAP](FR-MAP-peta-webgis.md) | P0 | Admin, Petugas, Viewer | §5, §8, §11.1 | Parsial TBD (sumber GeoJSON resmi batas wilayah Aceh & tingkat generalisasi) |
| `FR-MAP-003` | Layer titik Gardu Induk | [FR-MAP](FR-MAP-peta-webgis.md) | P0 | Admin, Petugas, Viewer | §1, §2, §4.1, §5, §11.1 | Parsial TBD (standar simbol/warna PLN §12; opsi *clustering*) |
| `FR-MAP-004` | Layer titik Pembangkit | [FR-MAP](FR-MAP-peta-webgis.md) | P0 | Admin, Petugas, Viewer | §1, §2, §4.2, §5, §11.1 | Parsial TBD (standar simbol/warna per jenis pembangkit §12; opsi *clustering*) |
| `FR-MAP-005` | Layer garis Jaringan Transmisi | [FR-MAP](FR-MAP-peta-webgis.md) | P0 | Admin, Petugas, Viewer | §1, §2, §4.3, §4 catatan, §11.1 | Parsial TBD (standar warna/ketebalan garis tegangan §12; data geometri resmi §12) |
| `FR-MAP-006` | Popup & panel detail objek | [FR-MAP](FR-MAP-peta-webgis.md) | P0 | Admin, Petugas, Viewer | §2, §3.3, §5, §6.3, §9, §10 | Parsial TBD (atribut & dokumen tampil ke Viewer bergantung FR-VAL-006) |
| `FR-MAP-007` | Legenda & kontrol layer | [FR-MAP](FR-MAP-peta-webgis.md) | P1 | Admin, Petugas, Viewer | §1, §5, §8, §11.1, §11.2, §12 | Parsial TBD (standar simbol/legenda PLN §12) |
| `FR-MAP-008` | Pencarian objek pada peta | [FR-MAP](FR-MAP-peta-webgis.md) | P1 | Admin, Petugas, Viewer | §1, §5, §10 | Parsial TBD (batas jumlah saran hasil & tingkat zoom fokus) |
| `FR-MAP-009` | Filter spasial & pencarian lanjutan | [FR-MAP](FR-MAP-peta-webgis.md) | P2 | Admin, Petugas, Viewer | §11.2 | Parsial TBD (cakupan operator spasial Fase 2: wilayah/viewport/radius) |
| `FR-GI-001` | Daftar, pencarian, filter, urut Gardu Induk | [FR-GI](FR-GI-gardu-induk.md) | P0 | Admin, Petugas, Viewer | §3, §4.1, §5, §9 | Parsial TBD (ukuran halaman & urutan default; kolom Viewer) |
| `FR-GI-002` | Detail Gardu Induk | [FR-GI](FR-GI-gardu-induk.md) | P0 | Admin, Petugas, Viewer | §3.3, §4.1, §5, §9, §10 | Parsial TBD (format atribut resmi GI & visibilitas Viewer §12) |
| `FR-GI-003` | Tambah Gardu Induk | [FR-GI](FR-GI-gardu-induk.md) | P0 | Admin, Petugas (sesuai tugas) | §3.1, §3.2, §4.1, §6, §9, §10 | Parsial TBD (format atribut/kode aset resmi GI; satuan kapasitas; definisi tugas Petugas) |
| `FR-GI-004` | Ubah Gardu Induk | [FR-GI](FR-GI-gardu-induk.md) | P0 | Admin, Petugas (sesuai tugas) | §3.1, §3.2, §4.1, §6, §9, §10 | Parsial TBD (idem FR-GI-003; alur persetujuan Petugas P2) |
| `FR-GI-005` | Hapus Gardu Induk | [FR-GI](FR-GI-gardu-induk.md) | P1 | Admin (terbatas) | §3.1, §9, §11.2 | Parsial TBD (kebijakan wajib/opsional alasan hapus & pakai ulang kode aset) |
| `FR-GI-006` | Dokumentasi pendukung Gardu Induk | [FR-GI](FR-GI-gardu-induk.md) | P1 | Admin, Petugas (jika diizinkan), Viewer (sesuai izin) | §3.2, §4.1, §10, §12 | Parsial TBD (tipe/ukuran/jumlah maks berkas; visibilitas Viewer) |
| `FR-GI-007` | Penentuan koordinat melalui peta | [FR-GI](FR-GI-gardu-induk.md) | P1 | Admin, Petugas (sesuai tugas) | §2, §4 catatan, §4.1, §10 | Parsial TBD (presisi desimal koordinat & batas wilayah Aceh) |
| `FR-PBK-001` | Daftar, pencarian, filter, urut Pembangkit | [FR-PBK](FR-PBK-pembangkit.md) | P0 | Admin, Petugas, Viewer | §3, §4.2, §5, §9 | Parsial TBD (ukuran halaman & urutan default; kolom Viewer) |
| `FR-PBK-002` | Detail Pembangkit | [FR-PBK](FR-PBK-pembangkit.md) | P0 | Admin, Petugas, Viewer | §3.3, §4.2, §5, §9, §10 | Parsial TBD (format atribut resmi Pembangkit & visibilitas Viewer §12) |
| `FR-PBK-003` | Tambah Pembangkit | [FR-PBK](FR-PBK-pembangkit.md) | P0 | Admin, Petugas (sesuai tugas) | §3.1, §3.2, §4.2, §6, §9, §10 | Parsial TBD (atribut & kode aset resmi; daftar jenis pembangkit; satuan MW; rentang tahun operasi) |
| `FR-PBK-004` | Ubah Pembangkit | [FR-PBK](FR-PBK-pembangkit.md) | P0 | Admin, Petugas (sesuai tugas) | §3.1, §3.2, §4.2, §6, §9, §10 | Parsial TBD (idem FR-PBK-003; alur persetujuan Petugas P2) |
| `FR-PBK-005` | Hapus Pembangkit | [FR-PBK](FR-PBK-pembangkit.md) | P1 | Admin (terbatas) | §3.1, §9, §11.2 | Parsial TBD (wajib/opsional alasan hapus; kemungkinan relasi FK resmi PLN) |
| `FR-PBK-006` | Dokumentasi pendukung Pembangkit | [FR-PBK](FR-PBK-pembangkit.md) | P1 | Admin, Petugas (jika diizinkan), Viewer (sesuai izin) | §3.2, §4.2, §10, §12 | Parsial TBD (tipe/ukuran/jumlah maks berkas; visibilitas Viewer) |
| `FR-PBK-007` | Penentuan koordinat melalui peta | [FR-PBK](FR-PBK-pembangkit.md) | P1 | Admin, Petugas (sesuai tugas) | §2, §4 catatan, §4.2, §10 | Parsial TBD (presisi desimal koordinat & batas wilayah Aceh) |
| `FR-TRM-001` | Daftar, pencarian, filter, urut Transmisi | [FR-TRM](FR-TRM-transmisi.md) | P0 | Admin, Petugas, Viewer | §3, §4.3, §5, §9 | Parsial TBD (ukuran halaman & urutan default; kolom Viewer) |
| `FR-TRM-002` | Detail Transmisi | [FR-TRM](FR-TRM-transmisi.md) | P0 | Admin, Petugas, Viewer | §3.3, §4.3, §5, §9, §10 | Parsial TBD (format atribut resmi Transmisi & visibilitas Viewer §12) |
| `FR-TRM-003` | Tambah Transmisi (atribut) | [FR-TRM](FR-TRM-transmisi.md) | P0 | Admin, Petugas (sesuai tugas) | §3.1, §3.2, §4.3, §6, §9, §10 | Parsial TBD (format atribut/kode jalur resmi; satuan panjang jalur) |
| `FR-TRM-004` | Ubah atribut Transmisi | [FR-TRM](FR-TRM-transmisi.md) | P0 | Admin, Petugas (sesuai tugas) | §3.1, §3.2, §4.3, §6, §9, §10 | Parsial TBD (idem FR-TRM-003; alur persetujuan Petugas P2) |
| `FR-TRM-005` | Input & ubah geometri jalur (GeoJSON) | [FR-TRM](FR-TRM-transmisi.md) | P0 | Admin, Petugas (sesuai tugas) | §2, §4 catatan, §4.3, §10, §12 | Parsial TBD (sumber geometri jalur resmi PLN §12; batas ukuran & vertex GeoJSON) |
| `FR-TRM-006` | Hapus Transmisi | [FR-TRM](FR-TRM-transmisi.md) | P1 | Admin (terbatas) | §3.1, §9, §11.2 | Parsial TBD (wajib/opsional alasan penghapusan) |
| `FR-TRM-007` | Dokumentasi pendukung Transmisi | [FR-TRM](FR-TRM-transmisi.md) | P1 | Admin, Petugas (jika diizinkan), Viewer (sesuai izin) | §3.2, §4.3, §10, §12 | Parsial TBD (tipe/ukuran/jumlah maks berkas; visibilitas Viewer) |
| `FR-TRM-008` | Relasi Gardu Induk asal & tujuan | [FR-TRM](FR-TRM-transmisi.md) | P1 | Admin, Petugas (tulis); Viewer (baca sesuai izin) | §4.3 | Parsial TBD (kebijakan bila ujung jalur berada di luar Aceh / non-GI) |
| `FR-VAL-001` | Validasi kelengkapan & format atribut | [FR-VAL](FR-VAL-validasi-data.md) | P0 | Admin, Petugas, Sistem | §4, §6.1, §6.2, §10, §12 | Parsial TBD (format atribut & pola `kode_aset` resmi PLN §12) |
| `FR-VAL-002` | Validasi koordinat titik | [FR-VAL](FR-VAL-validasi-data.md) | P0 | Admin, Petugas, Sistem | §4 catatan, §4.1–4.2, §10, §12 | Parsial TBD (batas pasti wilayah Aceh & kebijakan blokir vs peringatan) |
| `FR-VAL-003` | Validasi geometri jalur | [FR-VAL](FR-VAL-validasi-data.md) | P0 | Admin, Petugas, Sistem | §2, §4 catatan, §4.3, §10, §12 | Parsial TBD (ambang garis perkiraan, batas vertex/ukuran, kebijakan lintas provinsi) |
| `FR-VAL-004` | Deteksi duplikasi data | [FR-VAL](FR-VAL-validasi-data.md) | P0 | Admin, Petugas, Sistem | §10 | Parsial TBD (ambang jarak koordinat & kemiripan nama; kebijakan duplikat lunak) |
| `FR-VAL-005` | Pencatatan sumber & waktu pembaruan data | [FR-VAL](FR-VAL-validasi-data.md) | P0 | Admin, Petugas, Viewer (baca), Sistem | §1, §10 | Parsial TBD (wajib/opsional sumber data, daftar sumber resmi, zona waktu baku) |
| `FR-VAL-006` | Pembatasan atribut/dokumen yang tidak dipublikasikan (visibilitas) | [FR-VAL](FR-VAL-validasi-data.md) | **P0 (TBD)** | Sistem, Admin, Petugas, Viewer | §1, §9, §10, §12 | **TBD (Keputusan Utama):** matriks final atribut & dokumen yang boleh ditampilkan ke Viewer |
| `FR-VAL-007` | Penanda data belum lengkap / perlu diperiksa | [FR-VAL](FR-VAL-validasi-data.md) | P1 | Admin, Petugas, Sistem | §7.1, §7.2, §10 | Parsial TBD (daftar pasti kolom penentu kelengkapan mengikuti format resmi PLN) |
| `FR-VAL-008` | Persetujuan perubahan data Petugas oleh Admin | [FR-VAL](FR-VAL-validasi-data.md) | **P2 (TBD)** | Admin (penyetuju), Petugas (pengaju) | §6.2, §7.1, §9, §11.2, §12 | **TBD (Keputusan Utama):** apakah perubahan data Petugas wajib disetujui Admin |
| `FR-USR-001` | Daftar & pencarian pengguna | [FR-USR](FR-USR-pengguna.md) | P0 | Admin | §3.1, §5, §9 | Parsial TBD (ukuran halaman daftar pengguna) |
| `FR-USR-002` | Tambah akun pengguna | [FR-USR](FR-USR-pengguna.md) | P0 | Admin | §3.1, §5, §8, §9 | Parsial TBD (format username/email internal & aturan sandi awal) |
| `FR-USR-003` | Ubah akun & penetapan role | [FR-USR](FR-USR-pengguna.md) | P0 | Admin | §3.1, §5, §8, §9 | Terkonfirmasi / Asumsi |
| `FR-USR-004` | Aktif/nonaktif akun | [FR-USR](FR-USR-pengguna.md) | P0 | Admin | §3.1, §8, §9 | Terkonfirmasi / Asumsi |
| `FR-USR-005` | Reset sandi oleh Admin | [FR-USR](FR-USR-pengguna.md) | P0 | Admin | §3.1, §8, §9 | Parsial TBD (mekanisme penyampaian sandi sementara & wajib ganti sandi) |
| `FR-USR-006` | Penetapan penugasan Petugas | [FR-USR](FR-USR-pengguna.md) | **P1 (TBD)** | Admin (pengatur), Petugas (subjek) | §3.2, §6.2, §9, §12 | **TBD (Keputusan Utama):** model penugasan Petugas (per kab/kota, per jenis aset, atau daftar aset) |
| `FR-CFG-001` | Konfigurasi identitas aplikasi | [FR-CFG](FR-CFG-konfigurasi.md) | P1 | Admin | §2, §5, §8, §11.1, §12 | Parsial TBD (kewenangan final pengubah konfigurasi §12; batas ukuran logo/favicon) |
| `FR-CFG-002` | Konfigurasi tampilan | [FR-CFG](FR-CFG-konfigurasi.md) | P2 | Admin | §2, §8, §12 | Parsial TBD (batas kustomisasi tema agar tetap sesuai korporat PLN) |
| `FR-CFG-003` | Konfigurasi peta (peta dasar, pusat, zoom, simbol, legenda) | [FR-CFG](FR-CFG-konfigurasi.md) | P1 | Admin | §2, §8, §11.1, §12 | Parsial TBD (standar simbol, warna, & daftar peta dasar tambahan PLN §12) |
| `FR-CFG-004` | Konfigurasi kategori data (jenis pembangkit, kategori tegangan, status aset) | [FR-CFG](FR-CFG-konfigurasi.md) | P0 | Admin | §4.1–4.3, §8, §11.1, §12 | Parsial TBD (daftar awal resmi jenis pembangkit, tegangan, & status dari PLN) |
| `FR-CFG-005` | Konfigurasi laporan | [FR-CFG](FR-CFG-konfigurasi.md) | P2 | Admin | §8, §12 | Parsial TBD (standar kolom, kop, & format laporan PLN §12) |
| `FR-CFG-006` | Pesan pemberitahuan & mode pemeliharaan | [FR-CFG](FR-CFG-konfigurasi.md) | P1 | Admin (pengatur); semua pengguna (penerima) | §8 | Parsial TBD (akses Admin saat mode pemeliharaan & panjang maks pesan) |
| `FR-CFG-007` | Batas pengaturan teknis (dikecualikan dari formulir Admin) | [FR-CFG](FR-CFG-konfigurasi.md) | P0 | Admin, Sistem (Developer/Sysadmin) | §8 | Terkonfirmasi (keputusan eksplisit PDF §8) |
| `FR-RPT-001` | Rekap laporan infrastruktur | [FR-RPT](FR-RPT-laporan.md) | P0 | Admin, Petugas (sesuai izin), Viewer (sesuai izin) | §3, §5, §9, §11.1, §12 | Parsial TBD (standar struktur & kolom rekap resmi PLN §12) |
| `FR-RPT-002` | Filter laporan | [FR-RPT](FR-RPT-laporan.md) | P1 | Admin, Petugas (sesuai izin), Viewer (sesuai izin) | §5, §8, §11.1 | Parsial TBD (kriteria filter yang tersedia bagi Viewer) |
| `FR-RPT-003` | Unduh data laporan (format TBD) | [FR-RPT](FR-RPT-laporan.md) | **P1 (TBD)** | Admin, Petugas (sesuai izin), Viewer (sesuai izin) | §5, §9, §11.1, §12 | **TBD (Keputusan Utama):** format berkas unduhan resmi (CSV / Excel / PDF) & tata letak PLN |
| `FR-RPT-004` | Kontrol akses laporan per role | [FR-RPT](FR-RPT-laporan.md) | P0 | Sistem, Admin, Petugas, Viewer | §3, §7, §9, §10, §12 | Parsial TBD (cakupan laporan *"sesuai izin"* untuk Petugas & Viewer) |
| `FR-RPT-005` | Ekspor dengan pilihan periode & kategori | [FR-RPT](FR-RPT-laporan.md) | P2 | Admin, Petugas (sesuai izin), Viewer (sesuai izin) | §8, §11.2, §12 | Parsial TBD (format ekspor & batas jumlah baris ekspor sinkron/asinkron) |
| `FR-AUD-001` | Pencatatan aktivitas pengguna & perubahan data | [FR-AUD](FR-AUD-audit-log.md) | P0 | Sistem (pencatat otomatis) | §3.1, §6.1, §7.1, §11.2 | Parsial TBD (kebijakan retensi log & daftar aksi lengkap yang dicatat) |
| `FR-AUD-002` | Tampilan aktivitas terbaru | [FR-AUD](FR-AUD-audit-log.md) | P1 | Admin (semua), Petugas (aktivitas pekerjaan sendiri) | §3.1, §3.2, §7.1, §7.2 | Parsial TBD (jumlah item & rentang waktu default di Dashboard) |
| `FR-AUD-003` | Riwayat perubahan data & audit log lengkap | [FR-AUD](FR-AUD-audit-log.md) | P2 | Admin; Petugas (terbatas bila diizinkan) | §11.2 | Parsial TBD (kebutuhan ekspor audit log & retensi jangka panjang) |
| `FR-AUD-004` | Notifikasi data perlu diperbarui | [FR-AUD](FR-AUD-audit-log.md) | P3 | Admin, Petugas, Sistem | §11.2 | Parsial TBD (ambang umur data kedaluwarsa & kanal notifikasi in-app/email) |

> **Catatan pengecekan jumlah baris:** 5 (`AUTH`) + 4 (`DASH`) + 9 (`MAP`) + 7 (`GI`) + 7 (`PBK`) + 8 (`TRM`) + 8 (`VAL`) + 6 (`USR`) + 7 (`CFG`) + 5 (`RPT`) + 4 (`AUD`) = **70 FR**, selaras 100% dengan kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

---

## 4. Pemetaan 8 Butir Konfirmasi PLN (PDF §12) ke Modul FR

Sebelum pengembangan modul data diselesaikan, PDF §12 mengharuskan konfirmasi 8 hal kepada pihak **PT PLN (Persero) UID Aceh**:

| # | Hal yang Perlu Dikonfirmasi (PDF §12) | Modul & FR Terdampak |
|---|---|---|
| 1 | Format dan atribut resmi GI, Pembangkit, serta Transmisi | `FR-GI-001..004`, `FR-PBK-001..004`, `FR-TRM-001..004`, `FR-VAL-001`, `FR-VAL-007`, `FR-CFG-004` |
| 2 | Kode resmi atau identitas aset yang boleh digunakan | `FR-GI-003/004`, `FR-PBK-003/004`, `FR-TRM-003/004`, `FR-VAL-001`, `FR-VAL-004` |
| 3 | Koordinat lokasi GI dan Pembangkit | `FR-GI-003/007`, `FR-PBK-003/007`, `FR-MAP-003/004`, `FR-VAL-002` |
| 4 | Data geometri jalur Transmisi yang dapat digunakan | `FR-TRM-005`, `FR-MAP-005`, `FR-VAL-003` |
| 5 | Atribut yang boleh ditampilkan kepada Viewer *(termasuk kebijakan login Viewer §5)* | `FR-AUTH-005`, `FR-VAL-006`, `FR-MAP-006/008/009`, `FR-GI/PBK/TRM-001/002/006(007)`, `FR-DASH-003`, `FR-RPT-004` |
| 6 | Apakah perubahan data Petugas perlu persetujuan Admin *(+ definisi penugasan Petugas §9)* | `FR-VAL-008`, `FR-USR-006`, `FR-GI/PBK/TRM-003/004`, `FR-DASH-001/002` |
| 7 | Siapa yang berwenang mengubah konfigurasi sistem | `FR-CFG-001..006`, `FR-AUTH-004` |
| 8 | Standar simbol, warna, dan format laporan jika tersedia | `FR-MAP-003..005/007`, `FR-CFG-003`, `FR-CFG-005`, `FR-RPT-001/003/005` |

---

## 5. Rujukan Lintas Dokumen PRD

- **Sumber konsep:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt)
- **Kontrak arsitektur & katalog:** [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md)
- **Diagram Use Case:** [uc-00-sistem-keseluruhan.md](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md) · [uc-01-autentikasi.md](../11-diagrams/use-case/uc-01-autentikasi.md) · [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [uc-04-pengguna-konfigurasi.md](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [uc-05-laporan-audit.md](../11-diagrams/use-case/uc-05-laporan-audit.md)
- **Diagram Flowchart & ERD:** [fc-01-login-rbac.md](../11-diagrams/flowchart/fc-01-login-rbac.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [fc-05-laporan.md](../11-diagrams/flowchart/fc-05-laporan.md) · [fc-06-kelola-pengguna.md](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [fc-07-konfigurasi-sistem.md](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md)
