# 04 — Problem Statement

> PDF konsep tidak memuat bagian "masalah" secara eksplisit. Pernyataan masalah di bawah diturunkan dari tujuan pengalaman, prinsip utama, daftar validasi data (PDF §1, §10), dan butir konfirmasi (PDF §12). Setiap butir yang merupakan inferensi diberi label **[ASUMSI]** dan harus divalidasi pada wawancara dengan pembimbing/petugas PLN.

## 1. Pernyataan Masalah Ringkas

> Pengguna di lingkungan PT PLN (Persero) UID Aceh membutuhkan satu tempat untuk melihat persebaran Gardu Induk, Pembangkit, dan jaringan Transmisi di Aceh, menemukan informasi tiap aset, dan mengelola data tersebut dengan sumber yang jelas serta hak akses sesuai peran. Tanpa sistem terpusat berbasis peta, pemahaman persebaran infrastruktur dan pengelolaan datanya sulit dilakukan secara konsisten. **[ASUMSI]** (kondisi saat ini tidak dijelaskan di PDF)

## 2. Konteks

| Aspek | Uraian | Status |
|---|---|---|
| Wilayah | Aceh | [TERKONFIRMASI] PDF §1 |
| Instansi | PT PLN (Persero) UID Aceh | [TERKONFIRMASI] PDF §2 |
| Objek | Gardu Induk, Pembangkit, Jaringan Transmisi | [TERKONFIRMASI] PDF §1 |
| Kondisi saat ini (as-is) | Tidak dijelaskan dalam PDF; perlu digali (sumber data eksisting, format, penyimpanan) | [TBD] |
| Format data resmi | Perlu diperoleh dari pihak PLN | [TBD] PDF §4, §12 |

## 3. Masalah Inti dan Turunannya

| ID | Masalah | Dampak | Bukti/Dasar | Fitur yang menjawab | Status |
|---|---|---|---|---|---|
| P-01 | Persebaran infrastruktur kelistrikan Aceh sulit dipahami secara visual dalam satu tampilan | Pengguna sulit menangkap gambaran wilayah | Tujuan pengalaman PDF §1 | Peta WebGIS (FR-MAP), dashboard | [ASUMSI] |
| P-02 | Informasi aset (atribut) tersebar dan sulit ditemukan | Waktu pencarian lama, rujukan tidak seragam | Tujuan "menemukan informasi aset" PDF §1 | Daftar, pencarian, detail (FR-GI/PBK/TRM), pencarian peta | [ASUMSI] |
| P-03 | Pengelolaan dan pemantauan data tidak terpusat | Pemeliharaan data tidak konsisten | Tujuan "pengelolaan dan pemantauan data dalam satu sistem" PDF §1 | Modul pengelolaan data, dashboard, laporan | [ASUMSI] |
| P-04 | Keandalan data peta bergantung pada validasi: koordinat dan jalur harus berasal dari data yang dapat diverifikasi | Titik/garis salah menurunkan kepercayaan | PDF §4 catatan, §10 | FR-VAL | [TERKONFIRMASI] sebagai persyaratan; kondisi eksisting [ASUMSI] |
| P-05 | Risiko garis transmisi hanya perkiraan antarkota | Visualisasi menyesatkan | PDF §4 catatan: wajib geometri sebenarnya | FR-TRM-005, FR-VAL-003 | [TERKONFIRMASI] |
| P-06 | Informasi tertentu tidak boleh dipublikasikan ke semua pengguna | Kebocoran dokumen/atribut sensitif | PDF §10 butir terakhir; §9 "Viewer sesuai izin" | RBAC, visibilitas atribut (FR-AUTH-004, FR-VAL-006) | [TERKONFIRMASI] |
| P-07 | Perubahan data oleh banyak pengguna perlu jejak | Sulit menelusuri siapa mengubah apa | PDF §6.1 "mencatat aktivitas", §7 "aktivitas terbaru" | FR-AUD | [TERKONFIRMASI] sebagai kebutuhan pencatatan |
| P-08 | Data duplikat atau tidak lengkap mengurangi mutu | Statistik dan laporan tidak akurat | PDF §10 | FR-VAL-001, FR-VAL-004, FR-VAL-007 | [TERKONFIRMASI] |

## 4. Analisis Pengguna Terdampak

| Role | Masalah yang paling dirasakan | Masalah terkait |
|---|---|---|
| Admin | Kesulitan menjaga kualitas data seluruh aset, mengelola akun dan konfigurasi, serta memantau perubahan | P-03, P-04, P-07, P-08 |
| Petugas | Kebutuhan memasukkan/memperbarui atribut, lokasi, geometri, dan dokumentasi sesuai penugasan dengan formulir yang jelas | P-02, P-04, P-05 |
| Viewer | Kebutuhan memahami persebaran dan membaca detail tanpa kerumitan, dengan informasi yang diizinkan saja | P-01, P-02, P-06 |

## 5. Akar Masalah (Hipotesis) [ASUMSI]

| Akar masalah | Penjelasan | Cara memverifikasi |
|---|---|---|
| Data tidak terpusat | Atribut, koordinat, dokumen berada di banyak berkas/sistem | Wawancara pembimbing PLN; inventarisasi sumber data |
| Tidak ada standar atribut yang diterapkan lintas aset | Format bervariasi (PDF §4 menyebut format resmi perlu dipastikan) | Minta format data resmi (PDF §12) |
| Koordinat/geometri tidak selalu terverifikasi | PDF mensyaratkan verifikasi | Minta sumber koordinat dan geometri |
| Tidak ada pembatasan akses terstruktur | PDF menekankan hak akses sesuai peran | Tinjau praktik berbagi data saat ini |

## 6. Kebutuhan Pengguna yang Diturunkan (User Needs)

| ID | Kebutuhan | Role | Sumber |
|---|---|---|---|
| UN-01 | Melihat peta Aceh dengan titik GI/Pembangkit dan garis Transmisi | Semua | PDF §3, §5 |
| UN-02 | Memilih objek di peta dan melihat detail yang diizinkan | Semua | PDF §3.3, §6.3 |
| UN-03 | Melihat ringkasan jumlah dan persebaran infrastruktur | Semua | PDF §7 |
| UN-04 | Menambah dan memperbarui data aset beserta lokasi, geometri, dokumentasi | Admin, Petugas | PDF §3.1, §3.2 |
| UN-05 | Memastikan data valid, tidak duplikat, lengkap | Admin, Petugas | PDF §10 |
| UN-06 | Mengelola akun dan role | Admin | PDF §3.1, §8 |
| UN-07 | Mengatur identitas, tampilan, peta, kategori, laporan, pemeliharaan | Admin | PDF §8 |
| UN-08 | Melihat rekap dan mengunduh laporan sesuai izin | Semua (sesuai izin) | PDF §5, §9 |
| UN-09 | Melihat aktivitas terbaru dan data yang perlu dilengkapi | Admin, Petugas | PDF §7.1, §7.2 |

## 7. Kriteria "Masalah Teratasi" (Ringkas)

Masalah dianggap tertangani bila: (a) tiga kelompok infrastruktur tampil pada peta dengan geometri dan koordinat terverifikasi; (b) setiap role hanya dapat melakukan aksi sesuai batasannya; (c) setiap perubahan data tercatat beserta sumber dan waktunya; (d) laporan dapat diakses sesuai hak. Ukuran terukur dan targetnya dirinci di [05-goals-metrics.md](05-goals-metrics.md) (target angka **[TBD]**).

## 8. Di Luar Pernyataan Masalah

Hal berikut tidak dinyatakan sebagai masalah oleh PDF dan tidak dicakup: pemantauan real-time beban/kondisi jaringan, integrasi dengan SCADA atau sistem PLN lain, perencanaan jaringan. Lihat [07-scope.md](07-scope.md).
