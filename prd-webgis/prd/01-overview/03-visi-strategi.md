# 03 — Visi & Strategi Produk

> PDF tidak memuat pernyataan visi formal. Rumusan visi dan strategi di bawah ini diturunkan dari "Tujuan pengalaman" dan "Prinsip utama" (PDF §1) dan ringkasan satu kalimat (PDF §13). Bagian yang merupakan inferensi diberi label **[ASUMSI]**.

## 1. Pernyataan Visi

| Item | Isi | Status |
|---|---|---|
| Visi produk | Menjadi satu sistem rujukan untuk memahami, menemukan, dan memantau informasi infrastruktur kelistrikan Aceh (Gardu Induk, Pembangkit, Transmisi) melalui peta interaktif. | [ASUMSI] diturunkan dari PDF §1, §13 |
| Misi | Menyajikan peta yang mudah dipahami dan data aset yang terstruktur, bersumber jelas, dan dibatasi aksesnya sesuai peran. | Diturunkan dari prinsip utama PDF §1 |
| Ringkasan satu kalimat | "ACEH POWER MAP adalah WebGIS untuk memetakan dan memantau informasi Gardu Induk, Pembangkit, serta jaringan Transmisi di Aceh melalui peta interaktif, dashboard berbasis role, dan pengelolaan data yang terstruktur." | [TERKONFIRMASI] PDF §13 |

## 2. Prinsip Strategi Produk

| ID | Prinsip | Penjabaran produk | Dasar |
|---|---|---|---|
| S-01 | **Peta mudah dipahami** | Peta Aceh dengan batas administrasi, simbol dan legenda konsisten, popup/panel detail ringkas | PDF §1, §8 |
| S-02 | **Data terstruktur** | Atribut baku per jenis aset, kategori melalui konfigurasi (jenis pembangkit, kategori tegangan, status) | PDF §4, §8 |
| S-03 | **Informasi bersumber jelas** | Sumber dan waktu pembaruan dicatat; koordinat GI/Pembangkit dari data yang dapat diverifikasi; Transmisi memakai geometri sebenarnya | PDF §4 catatan, §10 |
| S-04 | **Hak akses sesuai peran** | RBAC Admin/Petugas/Viewer; atribut/dokumen tertentu dapat dibatasi | PDF §1, §9, §10 |
| S-05 | **Konsistensi tampilan korporat** | Biru PLN, putih, abu-abu; kartu statistik, tabel, panel detail konsisten | PDF §2 |
| S-06 | **Inti dulu, lanjutan kemudian** | Fitur lanjutan dikembangkan setelah fitur inti stabil dan kebutuhan pengguna dikonfirmasi | PDF §11.2 |
| S-07 | **Keputusan belum pasti dinyatakan eksplisit** | Atribut, alur persetujuan, kewenangan role tetap "usulan" sampai dikonfirmasi PLN | PDF §13, §12 |
| S-08 | **Pengaturan teknis di luar web** | Koneksi DB, password server, kunci rahasia, keamanan server dikelola developer/administrator server | PDF §8 |

## 3. Strategi Penyampaian Nilai

### 3.1 Tiga Lapisan Nilai

| Lapisan | Pertanyaan pengguna | Fitur utama | Role utama |
|---|---|---|---|
| Lihat (visibility) | "Di mana infrastruktur kelistrikan Aceh berada?" | Peta WebGIS, dashboard, layer, batas administrasi | Admin, Petugas, Viewer |
| Temukan (discoverability) | "Informasi tentang aset ini apa?" | Daftar, pencarian, detail, popup/panel | Admin, Petugas, Viewer |
| Kelola (stewardship) | "Bagaimana data ini dijaga tetap benar?" | Tambah/ubah data, validasi, sumber/waktu data, aktivitas, laporan | Admin, Petugas |

### 3.2 Peta sebagai Pusat Pengalaman

Peta (Leaflet.js + OpenStreetMap + GeoJSON) adalah jalur utama bagi Viewer dan sarana ringkas bagi Petugas (peta ringkas pada dashboard, PDF §7.2). Daftar dan detail per kelompok infrastruktur melengkapi untuk pencarian dan pengelolaan.

### 3.3 Kepercayaan Data sebagai Pembeda

Sistem pemetaan hanya berguna jika data dapat dipercaya. PDF §10 menetapkan pemeriksaan sebelum data digunakan:

1. Nama dan identitas aset sesuai sumber resmi.
2. Koordinat titik pada lokasi aset yang benar.
3. Jalur transmisi mengikuti geometri yang sesuai.
4. Pemeriksaan duplikasi dan kelengkapan atribut.
5. Pencatatan sumber dan waktu pembaruan data.
6. Pembatasan akses terhadap dokumen/atribut yang tidak boleh dipublikasikan.

Strategi: jadikan validasi dan jejak sumber bagian bawaan alur input (FR-VAL), bukan proses terpisah.

## 4. Strategi Rilis Bertahap

Mengikuti PDF §11, dengan penyelarasan prioritas pada katalog FR ([03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md)):

| Fase | Fokus | Isi utama | Prioritas | Sumber |
|---|---|---|---|---|
| Fase 1 (Versi pertama / MVP) | Inti pemetaan dan pengelolaan | Login & RBAC, dashboard per role, peta + batas administrasi, titik GI/Pembangkit, garis Transmisi, pengelolaan data & detail, konfigurasi dasar, laporan | P0–P1 | PDF §11.1 |
| Fase 2 | Tata kelola & analitik lanjutan | Persetujuan data Petugas (jika ditetapkan), riwayat perubahan & audit log lengkap, filter spasial & pencarian lanjutan, ekspor laporan berperiode/berkategori, pengelolaan layer lebih lengkap | P2 | PDF §11.2 |
| Fase 3 | Peningkatan | Notifikasi data perlu diperbarui | P3 | PDF §11.2 |

> Pemetaan butir PDF §11.2 ke Fase 2 vs Fase 3 mengikuti katalog FR (FR-AUD-004 = P3) — [ASUMSI] urutan, sebab PDF hanya menyebut "bertahap".

## 5. Ketergantungan Strategis

| Ketergantungan | Mengapa penting | Risiko jika tidak terpenuhi | Mitigasi [ASUMSI] |
|---|---|---|---|
| Data resmi PLN (atribut, kode aset) | Menentukan skema data | Skema berubah di tengah pengembangan | Skema fleksibel; sesi konfirmasi awal |
| Koordinat terverifikasi GI & Pembangkit | Titik peta dapat dipercaya | Titik salah lokasi merusak kepercayaan | Wajibkan sumber koordinat dan verifikasi (FR-VAL-002/005) |
| Geometri jalur Transmisi sebenarnya | Layer garis bermakna | Hanya tersedia garis perkiraan antarkota (dilarang PDF §4) | Tahan publikasi Transmisi sampai geometri tersedia |
| Kebijakan akses Viewer | Menentukan publik vs internal | Pengembalian pekerjaan pada autentikasi | Rancang kedua mode di FR-AUTH-005 |
| Alur persetujuan Petugas | Menentukan status data baru | Pengerjaan ulang alur simpan | Rancang status data dengan jalur ke persetujuan (P2) |

## 6. Strategi Pengelolaan Ketidakpastian

| Ketidakpastian | Strategi | Dokumen yang terdampak |
|---|---|---|
| Atribut resmi belum final | Daftar atribut PDF §4 diperlakukan sebagai [USULAN]; kolom opsional dominan ("jika tersedia") | [../07-data/01-entitas-atribut.md](../07-data/01-entitas-atribut.md) |
| Kewenangan role belum final | Matriks hak akses PDF §9 = [USULAN]; otorisasi berbasis tabel izin yang dapat disesuaikan | [../03-information-architecture/01-modul-navigasi.md](../03-information-architecture/01-modul-navigasi.md) |
| Login Viewer | Dua skenario didokumentasikan; keputusan = TBD | FR-AUTH-005 |
| Hapus permanen | Rancang soft delete sebagai jalur utama; hard delete = TBD | [../07-data/03-lifecycle-retensi.md](../07-data/03-lifecycle-retensi.md) |

## 7. Batas Strategi (Bukan Tujuan Produk)

Tidak tercantum di PDF sehingga **bukan** bagian strategi saat ini: integrasi dengan sistem PLN lain, pemantauan real-time kondisi jaringan, aplikasi mobile native, analitik prediktif. Bila diinginkan kemudian, harus melalui perubahan PRD resmi. Lihat [07-scope.md](07-scope.md).
