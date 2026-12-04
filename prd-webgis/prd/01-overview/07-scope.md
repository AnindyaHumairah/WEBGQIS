# 07 — Ruang Lingkup (Scope)

> Sumber: PDF §11 (Ruang Lingkup Pengembangan), §2 (Teknologi), §8 (Konfigurasi), §12 (konfirmasi). Penambahan di luar PDF diberi label **[ASUMSI]**.

## 1. Ruang Lingkup Dalam (In Scope) — Versi Pertama

Sumber: PDF §11.1 "Fokus Versi Pertama" **[TERKONFIRMASI]**.

| # | Butir ruang lingkup (PDF §11.1) | Modul FR | FR prioritas inti | Halaman |
|---|---|---|---|---|
| IS-01 | Login dan pembagian hak akses Admin, Petugas, dan Viewer | FR-AUTH | FR-AUTH-002, 003, 004, 005 | Landing/Login |
| IS-02 | Dashboard ringkas sesuai role | FR-DASH | FR-DASH-001…004 | Dashboard |
| IS-03 | Peta WebGIS Aceh dengan batas administrasi | FR-MAP | FR-MAP-001, 002 | Peta WebGIS |
| IS-04 | Visualisasi titik GI dan Pembangkit | FR-MAP | FR-MAP-003, 004 | Peta WebGIS |
| IS-05 | Visualisasi garis jaringan Transmisi | FR-MAP | FR-MAP-005 | Peta WebGIS |
| IS-06 | Pengelolaan data infrastruktur dan detail objek | FR-GI, FR-PBK, FR-TRM, FR-VAL | FR-*-001…005 | Gardu Induk, Pembangkit, Transmisi |
| IS-07 | Konfigurasi dasar aplikasi serta laporan | FR-CFG, FR-RPT | FR-CFG-001…007, FR-RPT-001…004 | Konfigurasi Sistem, Laporan |

### 1.1 Cakupan Tambahan yang Tersirat pada Versi Pertama

Butir berikut tidak disebut sebagai bullet di §11.1 tetapi dinyatakan di bagian lain PDF sebagai perilaku sistem inti:

| Butir | Dasar PDF | FR | Status |
|---|---|---|---|
| Pengelolaan akun dan role oleh Admin (halaman Pengguna) | §3.1, §5, §8 | FR-USR-001…005 | [TERKONFIRMASI] sebagai halaman; rincian [ASUMSI] |
| Pencatatan aktivitas pengguna dan perubahan data | §6.1 "mencatat aktivitas", §7.1 "aktivitas terbaru" | FR-AUD-001, FR-AUD-002 | [TERKONFIRMASI] pencatatan dasar; audit lengkap = Fase 2 |
| Validasi data (kelengkapan, koordinat, geometri, duplikasi, sumber & waktu) | §10 | FR-VAL-001…007 | [TERKONFIRMASI] |
| Dokumentasi pendukung aset | §4.1–4.3 | FR-GI-006, FR-PBK-006, FR-TRM-007 | [USULAN] (atribut "jika diizinkan") |
| Pencarian objek | §1 "menemukan informasi aset", §5 | FR-MAP-008, FR-*-001 | [TERKONFIRMASI] untuk daftar/pencarian (§5) |
| Landing page | §5 | FR-AUTH-001 | [TERKONFIRMASI] |

### 1.2 Batas Fungsional In Scope per Kelompok Infrastruktur

| Kelompok | Representasi peta | Operasi | Atribut | Catatan |
|---|---|---|---|---|
| Gardu Induk | Titik | Daftar, pencarian, detail, tambah, ubah, (hapus) | PDF §4.1 | Koordinat harus terverifikasi |
| Pembangkit | Titik | Daftar, pencarian, detail, tambah, ubah, (hapus) | PDF §4.2 | Jenis pembangkit dikelola via kategori data (PDF §8) |
| Transmisi | Garis | Daftar, pencarian, detail, tambah, ubah atribut dan geometri, (hapus) | PDF §4.3 | Geometri sebenarnya wajib, bukan garis perkiraan |

"(hapus)" = aturan penghapusan masih **[TBD]**: hapus permanen "Terbatas" bagi Admin, "Tidak disarankan" bagi Petugas (PDF §9).

## 2. Di Luar Ruang Lingkup (Out of Scope)

Butir berikut **tidak dicakup** versi pertama. Sebagian adalah future scope (bagian 3), sebagian tidak disebut PDF sama sekali (**[ASUMSI]** sengaja dikecualikan).

| # | Out of scope | Alasan | Status |
|---|---|---|---|
| OS-01 | Pengelolaan pengaturan teknis server (koneksi database, password server, kunci rahasia, keamanan server) lewat formulir web | Dikecualikan eksplisit; dikelola developer/administrator server | [TERKONFIRMASI] PDF §8 |
| OS-02 | Peran selain Admin, Petugas, Viewer | PDF hanya menetapkan tiga role | [TERKONFIRMASI] PDF §3 |
| OS-03 | Infrastruktur selain Gardu Induk, Pembangkit, Transmisi (mis. jaringan distribusi, tiang/tower individual, gardu distribusi) | Platform berfokus pada tiga kelompok | [TERKONFIRMASI] PDF §1 (fokus); contoh pengecualian [ASUMSI] |
| OS-04 | Wilayah di luar Aceh | Sistem untuk wilayah Aceh | [TERKONFIRMASI] PDF §1 |
| OS-05 | Pemantauan real-time kondisi operasi jaringan (beban, gangguan, telemetri) | Tidak disebut di PDF; "monitoring" dimaknai sebagai pemantauan informasi aset dan aktivitas data | [ASUMSI] |
| OS-06 | Integrasi API/data dengan sistem lain PLN | Tidak disebut di PDF | [ASUMSI] |
| OS-07 | Aplikasi mobile native | Sistem berbasis browser (PDF §1) | [ASUMSI] |
| OS-08 | Peta dasar selain OpenStreetMap pada rilis pertama | Peta dasar ditetapkan OSM (PDF §2); konfigurasi pilihan peta dasar pada §8 perlu klarifikasi cakupan | [TERKONFIRMASI] dasar; pilihan alternatif [TBD] |
| OS-09 | Analisis jaringan (routing, simulasi aliran daya, perencanaan) | Tidak disebut di PDF | [ASUMSI] |
| OS-10 | Fitur Fase 2/3 (bagian 3) | Menunggu inti stabil dan kebutuhan dikonfirmasi | [TERKONFIRMASI] PDF §11.2 |

## 3. Cakupan Masa Depan (Future Scope)

Sumber: PDF §11.2 "Pengembangan Bertahap" — *"Fitur lanjutan dikembangkan setelah fitur inti berjalan stabil dan kebutuhan pengguna dikonfirmasi."*

| # | Butir (PDF §11.2) | FR | Prioritas | Prasyarat | Status |
|---|---|---|---|---|---|
| FS-01 | Persetujuan data Petugas oleh Admin jika dibutuhkan | FR-VAL-008 | P2 (TBD) | Keputusan PLN apakah perubahan Petugas perlu persetujuan | [TBD] |
| FS-02 | Riwayat perubahan data dan audit log lebih lengkap | FR-AUD-003 | P2 | Pencatatan dasar (FR-AUD-001) stabil | [USULAN] |
| FS-03 | Filter spasial dan pencarian lanjutan | FR-MAP-009 | P2 | Peta dan data terstabil | [USULAN] |
| FS-04 | Ekspor laporan dengan pilihan periode dan kategori | FR-RPT-005 | P2 | Format laporan dan unduh dasar (FR-RPT-003) | [USULAN] |
| FS-05 | Pengelolaan layer peta lebih lengkap | FR-CFG-003 (pengembangan), FR-MAP | P2 [ASUMSI] | Layer inti stabil | [USULAN] |
| FS-06 | Notifikasi untuk data yang perlu diperbarui | FR-AUD-004 | P3 | Penanda data perlu diperbarui (FR-VAL-007) | [USULAN] |

> Pemetaan prioritas P2/P3 untuk FS-05 adalah **[ASUMSI]** karena PDF tidak merinci urutan.

### 3.1 Fitur Opsional yang Disebut Bersyarat di PDF

| Fitur | Kondisi di PDF | Penanganan di PRD |
|---|---|---|
| Data belum lengkap/menunggu pemeriksaan di dashboard Admin | "jika fitur verifikasi digunakan" (§7.1) | FR-VAL-007 (P1) untuk penanda; "menunggu pemeriksaan" bergantung FR-VAL-008 |
| Grafik jenis pembangkit atau kategori tegangan | "jika data tersedia" (§7.1) | Ditampilkan bila data kategori terisi |
| Pembatasan Petugas oleh penugasan | "sesuai penugasan" (§6.2) | FR-USR-006 (P1, TBD) |
| Login Viewer | "jika diwajibkan" (§6.3) | FR-AUTH-005 (P0, TBD) |

## 4. Batasan (Constraints)

### 4.1 Batasan Teknologi **[TERKONFIRMASI]** (PDF §2)

| Batasan | Rincian | Implikasi |
|---|---|---|
| Backend | PHP Native | Tanpa kerangka kerja (framework) penuh; struktur kode, routing, keamanan (sesi, CSRF, injeksi SQL) dikelola manual — NFR terkait di dokumen keamanan |
| Basis data | MySQL | Skema relasional; data geometri disimpan sebagai GeoJSON (teks/JSON) atau tipe spasial MySQL — pilihan teknis = [TBD] |
| Antarmuka | Bootstrap 5.3 dan JavaScript | Komponen UI mengikuti Bootstrap 5.3; interaktivitas via JavaScript |
| Peta | Leaflet.js | Peta 2D berbasis tile; tidak ada rendering 3D |
| Data spasial | GeoJSON | Titik = Point; jalur = LineString/MultiLineString; lihat [../07-data/04-data-spasial-geojson.md](../07-data/04-data-spasial-geojson.md) |
| Peta dasar | OpenStreetMap | Ketergantungan pada layanan tile OSM; kebijakan penggunaan tile = [TBD] |
| Akses | Browser | Tidak perlu instalasi di sisi pengguna |

### 4.2 Batasan Produk dan Bisnis

| Batasan | Rincian | Status |
|---|---|---|
| Tiga role saja | Admin, Petugas, Viewer | [TERKONFIRMASI] PDF §3 |
| Matriks hak akses awal | Bersifat rancangan; final perlu konfirmasi PLN | [USULAN] PDF §9 |
| Atribut aset | Rancangan awal, perlu disesuaikan format data resmi PLN | [USULAN] PDF §4 |
| Koordinat GI/Pembangkit | Harus berasal dari data yang dapat diverifikasi | [TERKONFIRMASI] PDF §4 |
| Geometri Transmisi | Harus jalur sebenarnya, bukan garis perkiraan antarkota | [TERKONFIRMASI] PDF §4 |
| Pengaturan teknis server | Tidak disediakan sebagai formulir Admin | [TERKONFIRMASI] PDF §8 |
| Gaya tampilan | Korporat, bersih, profesional; dominan biru PLN, putih, abu-abu | [TERKONFIRMASI] PDF §2 |
| Pembatasan akses dokumen/atribut | Dokumen atau atribut yang tidak boleh dipublikasikan harus dibatasi | [TERKONFIRMASI] PDF §10 |
| Pengguna internal | Autentikasi ditujukan untuk pengguna internal | [TERKONFIRMASI] PDF §5 |
| Fitur lanjutan | Setelah inti stabil dan kebutuhan dikonfirmasi | [TERKONFIRMASI] PDF §11.2 |

### 4.3 Batasan Data

| Batasan | Rincian |
|---|---|
| Ketersediaan data resmi | Format, atribut, kode aset, koordinat, geometri harus diperoleh dari PLN (PDF §12) |
| Kelengkapan atribut | Banyak atribut berstatus "jika tersedia" — sistem harus menerima data tidak lengkap dan menandainya |
| Sumber dan waktu data | Wajib tercatat (PDF §10) |

## 5. Asumsi Ruang Lingkup **[ASUMSI]**

| ID | Asumsi | Dampak jika salah |
|---|---|---|
| A-01 | Pengguna mengakses melalui browser modern pada desktop/laptop; ponsel/tablet didukung secara responsif | Perlu perluasan desain responsif/aksesibilitas |
| A-02 | Data awal aset diberikan PLN (bukan dikumpulkan dari lapangan oleh tim pengembang) | Perlu proses akuisisi data tambahan |
| A-03 | Layer batas administrasi memakai data batas Aceh yang sah dan tersedia sebagai GeoJSON | Perlu pengadaan atau pembuatan data batas |
| A-04 | Satu instalasi aplikasi melayani PLN UID Aceh (tanpa multi-tenant) | Perubahan arsitektur |
| A-05 | Bahasa antarmuka Indonesia | Perlu lokalisasi tambahan |
| A-06 | Jumlah aset per kelompok relatif kecil–menengah (jumlah belum diketahui) | Perlu strategi performa layer |

## 6. Ketergantungan Eksternal

| Ketergantungan | Pemilik | Dibutuhkan untuk | Status |
|---|---|---|---|
| Format dan atribut resmi GI/Pembangkit/Transmisi | PLN | Skema data | [TBD] |
| Kode resmi aset | PLN | Identitas aset, duplikasi | [TBD] |
| Koordinat GI dan Pembangkit | PLN / sumber terverifikasi | Layer titik | [TBD] |
| Geometri jalur Transmisi | PLN / sumber terverifikasi | Layer garis | [TBD] |
| Atribut yang boleh ditampilkan ke Viewer | PLN | Visibilitas data | [TBD] |
| Kebijakan persetujuan perubahan Petugas | PLN | Alur simpan | [TBD] |
| Pihak berwenang konfigurasi sistem | PLN | Akses Konfigurasi | [TBD] |
| Standar simbol, warna, format laporan | PLN (jika ada) | Legenda, template laporan | [TBD] |
| Layanan tile OpenStreetMap | Pihak ketiga | Peta dasar | Eksternal |
| Lingkungan hosting PHP + MySQL | Administrator server | Operasional | [TBD] |

## 7. Pemetaan Cakupan ke Halaman (PDF §5)

| Halaman | In scope V1 | Future |
|---|---|---|
| Landing/Login | Ya | — |
| Dashboard | Ya (tiga varian) | Notifikasi (P3) |
| Peta WebGIS | Ya | Filter spasial, layer lengkap (P2) |
| Gardu Induk | Ya | Persetujuan (P2) |
| Pembangkit | Ya | Persetujuan (P2) |
| Transmisi | Ya | Persetujuan (P2) |
| Laporan | Ya (rekap, unduh) | Ekspor periode/kategori (P2) |
| Pengguna | Ya | — |
| Konfigurasi Sistem | Ya (dasar) | Pengelolaan layer lebih lengkap (P2) |

## 8. Kriteria Perubahan Ruang Lingkup

Perubahan cakupan harus: (1) diajukan tertulis ke owner produk (TBD); (2) dinilai dampaknya terhadap persyaratan, jadwal, dan data; (3) disetujui pembimbing PLN; (4) dicatat pada riwayat revisi ([01-dokumen-overview.md](01-dokumen-overview.md)). Hal ini adalah **[ASUMSI]** tata kelola, bukan bagian PDF.
