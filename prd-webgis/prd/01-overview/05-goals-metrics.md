# 05 — Goals & Metrics

> **Aturan:** PDF tidak menetapkan target angka (waktu respons, jumlah aset, persentase kelengkapan, dsb.). Semua target di dokumen ini ditandai **[TBD]** disertai alasan dan rekomendasi proses penetapannya. Penulis PRD tidak mengarang nilai target.

## 1. Tujuan (Goals)

Tujuan diturunkan dari PDF §1 (tujuan pengalaman), §3, §10, §11.1. ID `G-xx` dipakai pada rantai keterlacakan: PDF § → G-xx → FR → UC → TC ([04-traceability-matrix.md](../00-analisis/04-traceability-matrix.md)).

### 1.1 Tujuan Bisnis

| ID | Tujuan | Penjelasan | Sumber PDF | Status |
|---|---|---|---|---|
| G-01 | Menyediakan satu sistem terpusat informasi infrastruktur kelistrikan Aceh (GI, Pembangkit, Transmisi) | Pengelolaan dan pemantauan data dalam satu sistem | §1 | [TERKONFIRMASI] |
| G-02 | Menyajikan persebaran infrastruktur secara visual di peta interaktif | Memudahkan pemahaman persebaran | §1, §11.1 | [TERKONFIRMASI] |
| G-03 | Menjaga informasi aset bersumber jelas dan dapat diverifikasi | Koordinat terverifikasi, geometri sebenarnya, sumber dan waktu tercatat | §4, §10 | [TERKONFIRMASI] |

### 1.2 Tujuan Produk

| ID | Tujuan | Penjelasan | Sumber PDF | Status |
|---|---|---|---|---|
| G-04 | Menyediakan peta WebGIS Aceh dengan batas administrasi, layer GI, Pembangkit, Transmisi, dan detail objek | Inti produk versi pertama | §5, §11.1 | [TERKONFIRMASI] |
| G-05 | Menyediakan dashboard ringkas sesuai role | Admin, Petugas, Viewer memperoleh ringkasan berbeda | §7 | [TERKONFIRMASI] |
| G-06 | Menyediakan pengelolaan data infrastruktur (daftar, pencarian, detail, tambah, ubah) | Modul GI, Pembangkit, Transmisi | §5, §11.1 | [TERKONFIRMASI] |
| G-07 | Menegakkan hak akses berbasis role | Admin, Petugas, Viewer dengan batasan pada matriks | §3, §9 | [TERKONFIRMASI] sebagai kebutuhan; matriks [USULAN] |
| G-08 | Menyediakan konfigurasi dasar aplikasi yang aman dikelola via web | Tanpa membuka pengaturan teknis server | §8, §11.1 | [TERKONFIRMASI] |
| G-09 | Menyediakan laporan rekap dan unduh data sesuai hak akses | Format laporan TBD | §5, §11.1 | [TERKONFIRMASI] sebagai fitur; format [TBD] |

### 1.3 Tujuan Pengguna

| ID | Tujuan | Role | Sumber PDF | Status |
|---|---|---|---|---|
| G-10 | Pengguna dapat menemukan lokasi dan informasi aset tanpa kerumitan | Semua | §1, §6 | [TERKONFIRMASI] |
| G-11 | Petugas dapat menambah/memperbarui data sesuai penugasan secara efisien dan terbimbing validasi | Petugas | §3.2, §6.2 | [TERKONFIRMASI] |
| G-12 | Admin dapat mengelola data, akun, konfigurasi, dan memantau aktivitas dari satu tempat | Admin | §3.1, §6.1 | [TERKONFIRMASI] |
| G-13 | Viewer dapat melihat dashboard, peta, detail, dan laporan yang diizinkan secara baca-saja | Viewer | §3.3, §6.3 | [TERKONFIRMASI] |

### 1.4 Tujuan Operasional

| ID | Tujuan | Penjelasan | Sumber PDF | Status |
|---|---|---|---|---|
| G-14 | Mencatat aktivitas pengguna dan perubahan data | Dasar pemantauan dan audit | §6.1, §7.1 | [TERKONFIRMASI] sebagai pencatatan; audit lengkap = Fase 2 |
| G-15 | Memastikan kualitas data melalui validasi (nama, koordinat, geometri, duplikasi, kelengkapan) | Sebelum data digunakan | §10 | [TERKONFIRMASI] |
| G-16 | Memisahkan pengaturan teknis dari formulir web | Dikelola developer/administrator server | §8 | [TERKONFIRMASI] |
| G-17 | Memungkinkan pengembangan bertahap setelah inti stabil | Fase 2/3 | §11.2 | [TERKONFIRMASI] |

## 2. Non-Goals (Bukan Tujuan Saat Ini)

| Non-goal | Alasan |
|---|---|
| Pemantauan real-time kondisi jaringan | Tidak ada di PDF [ASUMSI: sengaja di luar cakupan] |
| Integrasi dengan sistem eksternal PLN | Tidak ada di PDF |
| Aplikasi mobile native | Tidak ada di PDF; sistem berbasis browser |
| Pengelolaan pengaturan teknis server dari web | Dikecualikan eksplisit (PDF §8) |

## 3. Indikator Kinerja Utama (KPI)

Kolom **Target** = **[TBD]** karena tidak ada di PDF. Kolom "Rekomendasi penetapan" menjelaskan bagaimana target ditentukan.

| ID | KPI | Terkait goal | Definisi | Target | Rekomendasi penetapan |
|---|---|---|---|---|---|
| KPI-01 | Cakupan aset terpetakan | G-01, G-02 | Aset (GI/Pembangkit/Transmisi) yang tampil di peta ÷ total aset resmi PLN | [TBD] | Total aset resmi diketahui setelah data PLN diterima; tetapkan target bersama pembimbing |
| KPI-02 | Tingkat koordinat terverifikasi | G-03 | GI/Pembangkit dengan sumber koordinat tercatat dan terverifikasi ÷ total | [TBD] | Tetapkan setelah mekanisme verifikasi disepakati |
| KPI-03 | Tingkat geometri Transmisi sebenarnya | G-03 | Jalur Transmisi dengan geometri terverifikasi ÷ total jalur | [TBD] | Tergantung ketersediaan data geometri (PDF §12) |
| KPI-04 | Kelengkapan atribut | G-06, G-15 | Rata-rata persentase atribut wajib terisi per aset | [TBD] | Setelah daftar atribut wajib final |
| KPI-05 | Duplikasi data | G-15 | Jumlah data terdeteksi duplikat yang lolos tersimpan | [TBD] (harapan: tidak ada, tetapi angka tidak ditetapkan PDF) | Ditetapkan pada kriteria penerimaan |
| KPI-06 | Waktu muat peta | G-04 | Waktu hingga peta dan layer utama tampil | [TBD] | Ukur pada lingkungan target; tetapkan di NFR performa |
| KPI-07 | Tingkat penyelesaian tugas pengguna | G-10, G-11, G-12, G-13 | Persentase peserta uji yang menyelesaikan skenario utama tanpa bantuan | [TBD] | Ditetapkan pada rencana uji penerimaan (UAT) |
| KPI-08 | Pelanggaran hak akses | G-07 | Jumlah aksi di luar kewenangan role yang berhasil | [TBD] (harapan: nol; angka belum ditetapkan PDF) | Dituangkan pada kasus uji keamanan |
| KPI-09 | Keaktualan data | G-14, G-15 | Waktu sejak pembaruan terakhir aset (dari catatan waktu pembaruan) | [TBD] | Menunggu kebijakan pembaruan PLN (notifikasi = P3) |
| KPI-10 | Adopsi pengguna | G-12, G-13 | Jumlah pengguna aktif per role per periode | [TBD] | Ditetapkan oleh owner produk |
| KPI-11 | Cakupan pencatatan aktivitas | G-14 | Aksi tambah/ubah/hapus/login yang tercatat ÷ total aksi | [TBD] (harapan: seluruh aksi; belum ditetapkan di PDF) | Verifikasi pada pengujian |

## 4. Kriteria Sukses

### 4.1 Kriteria Sukses Fase 1 (Versi Pertama)

Diturunkan langsung dari butir PDF §11.1. Kriteria bersifat kualitatif (terpenuhi/tidak); ambang kuantitatif = TBD.

| ID | Kriteria sukses | Butir PDF | Cara verifikasi |
|---|---|---|---|
| KS-01 | Pengguna dapat login dan sistem membatasi aksi sesuai role Admin/Petugas/Viewer | §11.1 (1) | Uji skenario login + matriks hak akses |
| KS-02 | Tiap role melihat dashboard sesuai rancangannya; Viewer tanpa tombol pengelolaan | §11.1 (2), §7.3 | Uji tampilan per role |
| KS-03 | Peta Aceh tampil dengan batas administrasi | §11.1 (3) | Uji visual dan fungsional |
| KS-04 | Titik GI dan Pembangkit tampil di lokasi sesuai data terverifikasi | §11.1 (4), §4 | Bandingkan dengan sumber koordinat |
| KS-05 | Garis Transmisi tampil mengikuti geometri sebenarnya | §11.1 (5), §4 | Verifikasi sumber geometri |
| KS-06 | Data infrastruktur dapat dikelola (tambah/ubah) dan detail objek dapat dilihat | §11.1 (6) | Uji CRUD per modul |
| KS-07 | Konfigurasi dasar dan laporan tersedia | §11.1 (7) | Uji modul konfigurasi dan laporan |
| KS-08 | Aktivitas pengguna dan perubahan data tercatat | §6.1 | Periksa audit log |
| KS-09 | Pengaturan teknis tidak tersedia pada formulir Admin | §8 | Inspeksi menu Konfigurasi |

### 4.2 Kriteria Siap Rilis [ASUMSI]

| Kriteria | Penjelasan |
|---|---|
| Seluruh FR berprioritas P0 lulus uji | Termasuk yang berlabel P0 (TBD) dengan keputusan yang sudah dikonfirmasi |
| Butir PDF §12 yang memblokir P0 sudah dijawab | Atribut resmi, kode aset, koordinat, geometri, atribut Viewer, kebijakan login Viewer |
| Data awal terverifikasi dimuat | Minimal untuk demonstrasi/UAT; jumlah = TBD |
| Persetujuan pembimbing PLN | Penerimaan formal |

## 5. Metode Pengukuran

| KPI | Sumber data | Cara pengumpulan | Frekuensi [ASUMSI] | Penanggung jawab |
|---|---|---|---|---|
| KPI-01 | Tabel aset + daftar aset resmi PLN | Hitung rasio | Per rilis dan periodik | Admin (TBD) |
| KPI-02 | Catatan sumber/verifikasi koordinat (FR-VAL-005) | Kueri laporan | Per rilis | Admin |
| KPI-03 | Catatan sumber geometri | Kueri laporan | Per rilis | Admin |
| KPI-04 | Atribut aset | Kueri kelengkapan (FR-VAL-007) | Berkala | Admin/Petugas |
| KPI-05 | Hasil deteksi duplikasi (FR-VAL-004) | Audit data | Berkala | Admin |
| KPI-06 | Pengukuran waktu muat pada browser | Alat pengembang browser / uji manual | Per rilis | Penguji |
| KPI-07 | Sesi UAT | Observasi dan daftar periksa | Sekali per fase | Penguji + pembimbing |
| KPI-08 | Kasus uji keamanan RBAC | Uji negatif per role | Per rilis | Penguji |
| KPI-09 | Cap waktu pembaruan aset | Kueri | Berkala | Admin |
| KPI-10 | Log login/aktivitas | Kueri audit log | Bulanan | Admin |
| KPI-11 | Audit log vs aksi uji | Pencocokan | Per rilis | Penguji |

## 6. Pemetaan Goal → Persyaratan

| Goal | Modul FR terkait | FR kunci |
|---|---|---|
| G-01 | FR-GI, FR-PBK, FR-TRM | FR-GI-001, FR-PBK-001, FR-TRM-001 |
| G-02 | FR-MAP | FR-MAP-001…005 |
| G-03 | FR-VAL | FR-VAL-002, FR-VAL-003, FR-VAL-005 |
| G-04 | FR-MAP | FR-MAP-001…008 |
| G-05 | FR-DASH | FR-DASH-001…004 |
| G-06 | FR-GI, FR-PBK, FR-TRM | FR-*-002…005 |
| G-07 | FR-AUTH | FR-AUTH-002, FR-AUTH-004, FR-AUTH-005 |
| G-08 | FR-CFG | FR-CFG-001…007 |
| G-09 | FR-RPT | FR-RPT-001…004 |
| G-10 | FR-MAP, FR-GI/PBK/TRM | FR-MAP-006, FR-MAP-008, FR-*-001 |
| G-11 | FR-GI/PBK/TRM, FR-VAL | FR-*-003, FR-*-004, FR-VAL-001 |
| G-12 | FR-USR, FR-CFG, FR-RPT, FR-AUD | FR-USR-001…005, FR-AUD-002 |
| G-13 | FR-DASH, FR-MAP, FR-RPT | FR-DASH-003, FR-RPT-004 |
| G-14 | FR-AUD | FR-AUD-001, FR-AUD-002, FR-AUD-003 |
| G-15 | FR-VAL | FR-VAL-001…007 |
| G-16 | FR-CFG | FR-CFG-007 |
| G-17 | FR-VAL-008, FR-MAP-009, FR-AUD-003/004, FR-RPT-005 | Fase 2/3 |

## 7. Risiko terhadap Pencapaian Tujuan

| Risiko | Goal terdampak | Dampak | Mitigasi [ASUMSI] |
|---|---|---|---|
| Data resmi PLN terlambat | G-01, G-03, G-04 | Layer kosong atau data tidak terverifikasi | Gunakan data contoh berlabel jelas; jangan publikasikan data tidak terverifikasi |
| Geometri Transmisi sebenarnya tidak tersedia | G-03 | Layer Transmisi tidak dapat dirilis sesuai kaidah | Tunda tampil Transmisi atau tampilkan hanya jalur terverifikasi |
| Kebijakan Viewer berubah | G-07, G-13 | Pengerjaan ulang autentikasi | Rancang opsi login/tanpa login |
| Kewenangan konfigurasi tak jelas | G-08 | Konfigurasi diubah pihak tidak berwenang | Default hanya Admin (PDF §8, §9) |
