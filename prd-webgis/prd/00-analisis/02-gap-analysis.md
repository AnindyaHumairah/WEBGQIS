# 02 — Analisis Kesenjangan / Gap Analysis (Stage 2)

Dokumen ini merupakan hasil **Stage 2 — Gap Analysis** yang memprioritaskan seluruh informasi yang belum tersedia, masih berupa usulan, atau ambigu berdasarkan [01-analisis-konteks.md](01-analisis-konteks.md) dan [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf).

Setiap celah dipetakan 1-ke-1 ke nomor pertanyaan terbuka (`OQ-001` s.d. `OQ-035`) yang tercatat lengkap pada [10-open-questions-glosarium/01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md).

---

## 1. Klasifikasi Tingkat Prioritas Celah

| Klasifikasi | Definisi | Dampak terhadap PRD & Implementasi |
|---|---|---|
| **Kritis (*Critical / Blocker*)** | PRD tidak dapat difinalisasi menjadi kontrak implementasi yang akurat tanpa keputusan tegas dari PT PLN (Persero) UID Aceh. | Memblokir penyelesaian skema basis data, desain autentikasi, matriks izin final, atau modul input spasial. |
| **Penting (*Important*)** | Sangat disarankan untuk diklarifikasi sebelum masuk tahap pengembangan penuh atau UAT; sementara waktu PRD menyediakan rekomendasi rasional berlabel `[TBD]`/`[ASUMSI]`. | Mempengaruhi pengalaman pengguna, integrasi operasional, keamanan standar, atau cakupan pengujian. |
| **Opsional (*Optional*)** | Dapat tetap berstatus `[TBD]` pada tahap awal MVP atau disepakati menjelang rilis / Fase 2–3 tanpa menghambat arsitektur inti. | Penyesuaian parameter konfigurasi, target optimasi, atau fitur pengembangan bertahap. |

---

## 2. Daftar Celah Kritis (*Critical / Blocker*)

Terdapat **9 celah kritis** yang wajib memperoleh jawaban tertulis dari pembimbing/petugas PT PLN (Persero) UID Aceh:

| No | ID OQ | Celah Informasi | Sumber / Konteks | Dampak Teknis & Bisnis | Rekomendasi Sementara dalam PRD |
|---|---|---|---|---|---|
| 1 | `OQ-001` | **Format & atribut resmi GI, Pembangkit, Transmisi** | PDF §4, §12 | Menentukan struktur tabel MySQL, kolom wajib vs opsional, validasi formulir, dan properti GeoJSON. | Gunakan daftar atribut PDF §4 sebagai skema awal; atribut bertanda *"jika tersedia"* bersifat opsional. |
| 2 | `OQ-002` | **Kode resmi / identitas aset & kunci deteksi duplikasi** | PDF §4, §10, §12 | Menentukan *unique constraint* basis data dan aturan pencegahan duplikasi (`FR-VAL-004`). | Sediakan kolom `kode_aset` opsional yang unik bila diisi; deteksi duplikasi nama + kedekatan koordinat memberi peringatan. |
| 3 | `OQ-003` | **Sumber resmi & verifikasi koordinat GI dan Pembangkit** | PDF §4, §10, §12 | Tanpa sumber terverifikasi, titik aset tidak akurat dan melanggar prinsip kredibilitas data. | Wajibkan pencatatan entitas `SUMBER_DATA` dan validasi koordinat berada dalam batas wilayah Aceh. |
| 4 | `OQ-004` | **Ketersediaan & sumber data geometri jalur Transmisi sebenarnya** | PDF §4, §10, §12 | PDF melarang garis perkiraan antarkota; jika geometri resmi belum ada, modul visualisasi Transmisi tidak dapat diisi data nyata. | Siapkan dukungan `LineString`/`MultiLineString` GeoJSON; minta sampel data jalur resmi dari PLN sejak awal. |
| 5 | `OQ-005` | **Atribut & dokumentasi yang boleh ditampilkan kepada Viewer** | PDF §3.3, §4, §9, §10, §12 | Risiko kebocoran informasi sensitif infrastruktur vital jika tidak ada daftar tegas atribut publik/Viewer. | Terapkan prinsip *default-deny*: hanya atribut dasar non-sensitif (nama, kabupaten/kota, jenis, lokasi peta) yang tampil untuk Viewer sampai daftar resmi disetujui; penyaringan wajib di sisi server. |
| 6 | `OQ-006` | **Apakah perubahan data Petugas memerlukan persetujuan Admin** | PDF §6.2, §7.1, §9, §11.2, §12 | Mengubah alur penyimpanan (`FR-GI/PBK/TRM`), status data, dan beban kerja verifikasi Admin. | MVP: perubahan Petugas langsung tersimpan setelah lolos validasi + dicatat audit log. Fase 2: aktifkan antrean persetujuan (`FR-VAL-008`) bila PLN memutuskan wajib. |
| 7 | `OQ-009` | **Kebijakan login Viewer (wajib login vs akses baca publik)** | PDF §5, §6.3, §11.1 | Menentukan apakah halaman Peta/Dashboard/API GeoJSON boleh diakses anonim atau seluruhnya dilindungi sesi login. | MVP: wajibkan login untuk semua role (termasuk Viewer) demi keamanan aset kelistrikan; rancang gerbang RBAC agar dapat dibuka selektif bila PLN mengizinkan akses publik. |
| 8 | `OQ-010` | **Definisi "Hapus permanen: Terbatas" (Admin) & "Tidak disarankan" (Petugas)** | PDF §9 | Ketidaktegasan dapat menyebabkan hilangnya data aset secara tak sengaja atau pelanggaran tata kelola data. | Terapkan *soft delete* sebagai penghapusan standar oleh Admin, blokir total penghapusan untuk Petugas & Viewer, dan batasi hapus permanen (fisik) hanya untuk Admin dengan konfirmasi ganda + audit log (atau nonaktifkan di UI). |
| 9 | `OQ-021` | **Metode input & penyuntingan geometri jalur Transmisi** | PDF §4.3, §10 | Menentukan apakah tim frontend perlu membangun alat gambar/edit geometri interaktif di Leaflet, pengunggah berkas GeoJSON, atau keduanya. | Prioritaskan unggah berkas GeoJSON + pratinjau di Leaflet pada MVP (lebih akurat dari data GIS resmi PLN), dengan opsi editor geometri interaktif di peta jika dibutuhkan. |

---

## 3. Daftar Celah Penting (*Important*)

Terdapat **18 celah penting** yang disarankan untuk dikonfirmasi paralel selama tahap desain & awal pengembangan:

| ID OQ | Topik Celah | Mengapa Penting | Rekomendasi Awal |
|---|---|---|---|
| `OQ-007` | Pihak yang berwenang mengubah Konfigurasi Sistem (PDF §12) | Memastikan apakah semua akun Admin setara atau perlu pembatasan lebih lanjut. | Seluruh Admin aktif berwenang mengelola konfigurasi non-teknis dengan pencatatan audit log nilai lama–baru. |
| `OQ-008` | Standar simbol peta, warna korporat, & format laporan resmi PLN (PDF §12) | Menjaga kesesuaian identitas korporat PT PLN dan keterbacaan legenda peta. | Gunakan biru PLN, putih, abu-abu sebagai tema awal; sediakan konfigurasi simbol/legenda pada `FR-CFG-003`. |
| `OQ-011` | Mekanisme penugasan Petugas ("sesuai tugas") | Menentukan filter data apa yang boleh ditambah/diubah oleh seorang Petugas. | Penugasan berbasis kabupaten/kota dan/atau kelompok aset (GI/Pembangkit/Transmisi) melalui `FR-USR-006`; bila belum dikonfigurasi, seluruh Petugas aktif mengelola aset yang ditugaskan unitnya. |
| `OQ-012` | Format unduh laporan (CSV, XLSX, PDF) & kop/template resmi | Menentukan pustaka PHP untuk ekspor berkas dan tata letak dokumen unduhan. | Dukung minimal CSV/XLSX untuk olah data dan PDF untuk laporan cetak resmi. |
| `OQ-013` | Kebijakan autentikasi & sandi (kompleksitas, ubah sandi mandiri, timeout sesi, batas gagal login, MFA/SSO) | Menentukan standar keamanan login internal dan mencegah celah akses tak sah. | Minimal 8–12 karakter kombinasi, hashing `password_hash()` PHP (bcrypt/Argon2), batas gagal login + *cooldown*, *idle timeout*, serta fitur ubah sandi mandiri. |
| `OQ-014` | Lingkungan hosting, spesifikasi server, & kebijakan akses jaringan internal PLN | Menentukan topologi deployment dan apakah browser pengguna bisa mengakses internet/OSM. | Pastikan versi PHP/MySQL yang didukung server PLN dan uji aksesabilitas `tile.openstreetmap.org` dari jaringan pengguna. |
| `OQ-015` | Kebijakan retensi data, pengarsipan, & backup/recovery (RPO/RTO) | Menjamin keberlangsungan operasional dan pemulihan saat insiden. | Backup harian otomatis MySQL dan direktori unggahan; retensi audit log minimal 1 tahun (nilai final ditetapkan PLN). |
| `OQ-017` | Sumber resmi GeoJSON batas administrasi Aceh (23 kabupaten/kota) | Dibutuhkan sejak MVP untuk layer batas wilayah dan validasi lokasi aset. | Gunakan batas administrasi resmi BIG/BPS/pemerintah daerah yang disetujui PLN dalam format GeoJSON WGS 84. |
| `OQ-018` | Kebijakan dokumentasi pendukung (jenis berkas, ukuran maks, lokasi simpan) | Mencegah penyalahgunaan unggahan berkas dan menjaga kapasitas penyimpanan server. | Batasi ke PDF/JPG/PNG dengan validasi MIME sisi server, batas ukuran per berkas (mis. 5–10 MB [rekomendasi]), disimpan di luar webroot langsung. |
| `OQ-019` | Pemilik dokumen (*Product Owner*) & daftar pemangku kepentingan PLN | Diperlukan untuk persetujuan perubahan ruang lingkup dan tanda tangan UAT. | Tetapkan perwakilan resmi PT PLN (Persero) UID Aceh sebagai pemilik produk dan peninjau PRD. |
| `OQ-020` | Kebijakan pendaftaran pengguna (khusus Admin vs integrasi direktori PLN) | Memastikan tidak ada pendaftaran mandiri publik yang tidak diinginkan. | Akun hanya dibuat oleh Admin (`FR-USR-002`); tidak ada formulir registrasi mandiri. |
| `OQ-022` | Sistem referensi koordinat (CRS) data sumber PLN | Menghindari pergeseran posisi aset di Leaflet bila data PLN berformat UTM/proyeksi lokal. | Standarisasi penyimpanan & pertukaran pada WGS 84 (`EPSG:4326`); konversi dilakukan sebelum/saat impor bila sumber berbeda. |
| `OQ-023` | Satuan baku atribut numerik (MVA/MW, kV, km) | Mencegah ketidakkonsistenan angka pada tabel, grafik dashboard, dan laporan. | Tetapkan satuan baku di label input dan laporan (mis. MVA untuk GI, MW untuk Pembangkit, kV untuk tegangan, km untuk panjang jalur). |
| `OQ-026` | Peta dasar alternatif bila akses OpenStreetMap terblokir/lambat | Mengantisipasi jaringan intranet PLN yang membatasi akses internet luar. | Sediakan konfigurasi URL *tile server* peta dasar di `FR-CFG-003` agar bisa dialihkan ke *tile server* lokal/alternatif bila perlu. |
| `OQ-027` | Rincian hak akses laporan "sesuai izin" untuk Petugas & Viewer | Mengatur jenis laporan mana yang dapat dilihat dan/atau diunduh tiap peran. | Petugas melihat/mengunduh laporan cakupan tugasnya; Viewer melihat rekap non-sensitif (izin unduh dikonfirmasi PLN). |
| `OQ-028` | Kriteria baku status "data belum lengkap" & "perlu diperiksa" | Diperlukan oleh widget Dashboard Admin/Petugas (PDF §7.1–7.2) dan `FR-VAL-007`. | "Belum lengkap" = ada atribut non-opsional atau atribut target kelengkapan yang kosong; "Perlu diperiksa" = koordinat/geometri/duplikasi ditandai verifikasi. |
| `OQ-029` | Daftar nilai awal master kategori data | Diperlukan untuk *seeding* basis data MVP (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`). | Minta daftar resmi dari PLN sebelum pengisian data awal; dapat ditambah/ubah melalui `FR-CFG-004`. |
| `OQ-034` | Klasifikasi kerahasiaan data infrastruktur kelistrikan & kepatuhan regulasi | Menjamin kepatuhan terhadap tata kelola keamanan informasi PT PLN (Persero). | Lakukan peninjauan keamanan & klasifikasi data bersama unit terkait PLN sebelum rilis produksi. |

---

## 4. Daftar Celah Opsional (*Optional*)

Terdapat **8 celah opsional** yang dapat ditetapkan bertahap tanpa menghalangi perancangan arsitektur MVP:

| ID OQ | Topik Celah | Alasan Dapat Menunggu | Rekomendasi Awal |
|---|---|---|---|
| `OQ-016` | Target angka performa, pengguna konkuren, & SLA ketersediaan | Dapat diukur setelah perkiraan volume aset & pengguna diketahui. | Tetapkan tolok ukur awal saat uji beban pra-rilis (lihat rekomendasi di `08-api-integrasi-nfr/03-nfr.md`). |
| `OQ-024` | Panjang jalur Transmisi: input manual vs kalkulasi otomatis dari geometri | Tidak menghalangi skema dasar; atribut bersifat opsional. | Hitung otomatis dalam km sebagai nilai bantu, dengan opsi penyesuaian manual + peringatan jika selisih signifikan. |
| `OQ-025` | Ambang ukuran GeoJSON & penyederhanaan (*simplification*) berbasis zoom | Relevan jika geometri jalur Transmisi dan batas wilayah sangat detail/padat simpul. | Pantau ukuran payload saat data riil PLN masuk; aktifkan simplifikasi jika ukuran melebihi ambang nyaman browser. |
| `OQ-030` | Cakupan aktivitas di Dashboard Petugas (pribadi vs unit kerja) | Mudah disesuaikan pada filter query dashboard. | Tampilkan aktivitas penambahan/pembaruan oleh Petugas yang login (sesuai teks harfiah PDF §7.2). |
| `OQ-031` | Cakupan bahasa antarmuka (Indonesia saja vs dwibahasa) | Seluruh dokumen konsep berbahasa Indonesia. | Bahasa Indonesia sebagai satu-satunya bahasa pada MVP. |
| `OQ-032` | Mekanisme pengendalian pembaruan bersamaan (*concurrent edit*) | Volume editor serentak diperkirakan kecil pada awal penggunaan, namun baik dicegah sejak dini. | Terapkan *optimistic locking* menggunakan penanda waktu/versi `diperbarui_pada`. |
| `OQ-033` | Perilaku mode pemeliharaan terhadap akun Admin | Diperlukan agar Admin tidak terkunci di luar sistem saat mode pemeliharaan aktif. | Izinkan Admin tetap login dan mengakses aplikasi untuk menonaktifkan mode pemeliharaan; tahan akses non-Admin. |
| `OQ-035` | Batas usia data pemicu notifikasi "data perlu diperbarui" (Fase 3) | Fitur termasuk pengembangan bertahap (§11.2, `FR-AUD-004`). | Jadikan ambang usia data (mis. 6/12 bulan) parameter yang dapat diatur Admin pada Fase 3. |

---

## 5. Rencana Klarifikasi Terprioritas

Untuk menghindari penundaan proyek, klarifikasi dengan pihak PT PLN (Persero) UID Aceh direkomendasikan dilakukan dalam **dua gelombang**:

1. **Gelombang 1 (Wajib Sebelum Desain Database & Sprint 1):** Selesaikan seluruh **9 celah kritis** (`OQ-001`–`OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`) plus sumber batas wilayah (`OQ-017`) dan master kategori awal (`OQ-029`).
2. **Gelombang 2 (Sebelum UAT & Deployment):** Selesaikan celah penting operasional (`OQ-007`, `OQ-008`, `OQ-011`–`OQ-015`, `OQ-018`–`OQ-020`, `OQ-022`, `OQ-023`, `OQ-026`–`OQ-028`, `OQ-034`) serta tetapkan mana celah opsional yang ingin dikunci sebelum rilis produksi.
