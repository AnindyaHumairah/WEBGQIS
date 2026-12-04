# 02 — Executive Summary

## 1. Ringkasan

**ACEH POWER MAP** adalah aplikasi pemetaan dan monitoring infrastruktur kelistrikan berbasis **WebGIS** untuk wilayah Aceh, yang dibangun untuk **PT PLN (Persero) UID Aceh** dan diakses melalui browser (PDF §1, §2). Sistem menyajikan lokasi dan informasi aset kelistrikan melalui peta interaktif, dashboard ringkas sesuai role, serta modul pengelolaan data yang terstruktur dan dapat diaudit.

Platform berfokus pada tiga kelompok infrastruktur (PDF §1):

| Kelompok | Representasi pada peta | Informasi utama |
|---|---|---|
| Gardu Induk (GI) | Titik | Nama, kode aset (jika tersedia), lokasi, koordinat, tegangan operasi, kapasitas, jumlah transformator, status |
| Pembangkit | Titik | Nama, kode aset (jika tersedia), jenis, lokasi, koordinat, kapasitas terpasang, jumlah unit, tahun operasi, status |
| Jaringan Transmisi | Garis (jalur) | Identitas jalur, GI asal dan tujuan, tegangan, panjang, jumlah sirkit, status, geometri jalur |

**Tujuan pengalaman** (PDF §1): memudahkan pengguna memahami persebaran infrastruktur kelistrikan Aceh, menemukan informasi aset, serta membantu pengelolaan dan pemantauan data dalam satu sistem.

## 2. Masalah yang Diselesaikan

PDF tidak memuat analisis masalah yang rinci; PRD menurunkan masalah dari tujuan pengalaman dan prinsip utama (rincian di [04-problem-statement.md](04-problem-statement.md)):

1. Informasi persebaran GI, Pembangkit, dan Transmisi belum tersaji dalam satu peta interaktif yang mudah dipahami **[ASUMSI]**.
2. Pengelolaan data aset belum terstruktur dan bersumber jelas dalam satu sistem **[ASUMSI]**.
3. Hak akses terhadap informasi perlu dibatasi sesuai peran (PDF §1, prinsip utama).

## 3. Solusi

| Pilar | Deskripsi | Rujukan |
|---|---|---|
| Peta interaktif | Peta Aceh dengan batas administrasi, layer GI/Pembangkit (titik) dan Transmisi (garis), serta detail objek | PDF §5, §11.1 |
| Dashboard berbasis role | Ringkasan statistik berbeda untuk Admin, Petugas, Viewer | PDF §7 |
| Pengelolaan data terstruktur | Daftar, pencarian, detail, tambah/ubah data aset dengan validasi | PDF §5, §10 |
| Kontrol akses | Tiga role (Admin, Petugas, Viewer) dengan batasan fitur | PDF §3, §9 |
| Konfigurasi dasar | Pengaturan aplikasi yang aman dikelola via web oleh Admin | PDF §8 |
| Laporan | Rekap dan unduh data sesuai hak akses | PDF §5 |
| Jejak aktivitas | Pencatatan aktivitas pengguna dan perubahan data | PDF §6.1, §7 |

## 4. Prinsip Utama (PDF §1)

| Prinsip | Implikasi produk |
|---|---|
| Peta mudah dipahami | Simbol, legenda, dan popup konsisten; panel detail jelas |
| Data terstruktur | Skema atribut tetap per jenis aset, validasi saat simpan |
| Informasi bersumber jelas | Sumber dan waktu pembaruan data dicatat (PDF §10) |
| Hak akses dibatasi sesuai peran | RBAC pada seluruh halaman, aksi, dan data |

## 5. Pengguna

| Role | Ringkasan kewenangan | Rujukan |
|---|---|---|
| Admin | Kelola seluruh data GI/Pembangkit/Transmisi, akun dan role, konfigurasi, pantau aktivitas, laporan | PDF §3.1 |
| Petugas | Lihat data dan peta; tambah/ubah data sesuai penugasan; lihat aktivitas dan laporan sesuai hak akses | PDF §3.2 |
| Viewer | Lihat dashboard, peta, detail yang diizinkan, laporan yang tersedia; tidak dapat menambah/ubah/hapus | PDF §3.3 |

## 6. Cakupan Versi Pertama (PDF §11.1)

- Login dan pembagian hak akses Admin, Petugas, Viewer.
- Dashboard ringkas sesuai role.
- Peta WebGIS Aceh dengan batas administrasi.
- Visualisasi titik GI dan Pembangkit.
- Visualisasi garis jaringan Transmisi.
- Pengelolaan data infrastruktur dan detail objek.
- Konfigurasi dasar aplikasi serta laporan.

Pengembangan bertahap (PDF §11.2) — persetujuan data Petugas, riwayat perubahan dan audit log lengkap, filter spasial dan pencarian lanjutan, ekspor laporan berperiode dan berkategori, pengelolaan layer lebih lengkap, notifikasi data perlu diperbarui — dikerjakan setelah fitur inti stabil dan kebutuhan pengguna dikonfirmasi. Rincian ada di [07-scope.md](07-scope.md).

## 7. Teknologi (PDF §2)

PHP Native (backend), MySQL (basis data), Bootstrap 5.3 dan JavaScript (antarmuka), Leaflet.js (peta), GeoJSON (data spasial), OpenStreetMap (peta dasar), gaya korporat biru PLN–putih–abu-abu. Semua **[TERKONFIRMASI]**.

## 8. Hal yang Belum Pasti (Ringkasan)

Butir berikut berasal dari PDF §12 dan bagian "usulan" lainnya. Selama belum dikonfirmasi PLN, keputusan terkait berstatus **[TBD]**/**[USULAN]**.

| # | Butir | Dampak jika belum jelas | Status |
|---|---|---|---|
| 1 | Format dan atribut resmi GI, Pembangkit, Transmisi | Skema basis data dan formulir dapat berubah | [TBD] |
| 2 | Kode resmi/identitas aset yang boleh dipakai | Kunci identitas aset dan deteksi duplikasi | [TBD] |
| 3 | Koordinat resmi GI dan Pembangkit | Akurasi titik pada peta | [TBD] |
| 4 | Data geometri jalur Transmisi yang boleh dipakai | Layer Transmisi tidak dapat diisi dengan benar | [TBD] |
| 5 | Atribut yang boleh ditampilkan ke Viewer | Visibilitas data dan desain detail objek | [TBD] |
| 6 | Perubahan data Petugas perlu persetujuan Admin atau tidak | Alur simpan Petugas dan modul persetujuan (P2) | [TBD] |
| 7 | Pihak yang berwenang mengubah konfigurasi sistem | Pembatasan akses Konfigurasi Sistem | [TBD] |
| 8 | Standar simbol, warna, format laporan | Desain legenda dan template laporan | [TBD] |
| 9 | Kebijakan login Viewer (wajib/tidak) | Alur landing, otorisasi, publikasi peta | [TBD] (PDF §5, §6.3) |
| 10 | Hapus permanen: "Terbatas" untuk Admin, "Tidak disarankan" Petugas | Aturan penghapusan dan retensi | [TBD] |

## 9. Nilai yang Diharapkan

| Dimensi | Nilai |
|---|---|
| Bisnis | Satu sumber informasi infrastruktur kelistrikan Aceh yang dapat dirujuk |
| Operasional | Data terstruktur, pembaruan tercatat, pengelolaan oleh Admin dan Petugas dalam satu sistem |
| Pengguna | Pemahaman persebaran infrastruktur lebih cepat melalui peta dan dashboard |
| Tata kelola | Hak akses sesuai peran, sumber data tercatat, dokumen/atribut sensitif dapat dibatasi |

Target kuantitatif (waktu, jumlah, persentase) **tidak ditetapkan** di PDF dan dicantumkan **[TBD]** pada [05-goals-metrics.md](05-goals-metrics.md).

## 10. Rekomendasi Langkah Berikutnya

1. Tetapkan owner produk dan PIC dari PLN (saat ini TBD).
2. Jadwalkan sesi konfirmasi dengan pembimbing/petugas PLN untuk 10 butir di atas, prioritas butir 1–5 dan 9 yang memblokir modul data dan akses.
3. Peroleh sampel data resmi (atribut GI, Pembangkit, Transmisi; koordinat; geometri jalur) untuk memvalidasi model data pada [../07-data/](../07-data/README.md).
4. Setelah konfirmasi, naikkan PRD ke versi 0.2 dan hilangkan label **[TBD]** yang telah terjawab.
