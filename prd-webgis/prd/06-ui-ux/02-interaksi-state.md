# 02 — Pola Interaksi, Umpan Balik, dan Spesifikasi State

Dokumen ini menetapkan pola interaksi standar, mekanisme umpan balik pengguna, perilaku formulir, modal dan *drawer*, pencarian/filter/pengurutan, serta spesifikasi **Empty State**, **Loading State**, **Error State**, dan **Success State** untuk empat area inti **ACEH POWER MAP**: Peta WebGIS, Tabel, Dashboard, dan Formulir.

---

## 1. Pola Interaksi Utama `[ASUMSI]`

| Area | Interaksi Pengguna | Respons Sistem yang Diharapkan |
|---|---|---|
| **Peta WebGIS** | *Pan*, *zoom* (scroll/tombol `+/-`/cubit sentuh), tombol *Reset Wilayah Aceh* | Peta bergerak halus; skala diperbarui; *Reset* mengembalikan pusat peta dan zoom awal sesuai konfigurasi (`FR-CFG-003`). |
| **Peta WebGIS — Seleksi Objek** | *Hover* pada marker GI/Pembangkit atau garis Transmisi | Menampilkan *tooltip* singkat berisi nama objek dan menyorot garis/ikon (menebalkan stroke transmisi atau memperbesar marker). |
| **Peta WebGIS — Klik Objek** | Klik marker titik atau segmen garis jalur | (1) Membuka **Popup Ringkas** di dekat objek (nama, jenis aset, kabupaten/kota atau relasi GI, status, tombol *"Lihat Detail"*); (2) tombol *"Lihat Detail"* membuka **Side Detail Drawer** dengan atribut lengkap sesuai hak akses + daftar dokumentasi yang diizinkan. |
| **Peta WebGIS — Kontrol Layer** | Centang/hapus centang layer (*Batas Wilayah*, *Gardu Induk*, *Pembangkit*, *Transmisi*) | Layer tampil/sembunyi secara instan tanpa *reload* halaman; legenda ikut menyesuaikan agar hanya menampilkan simbol layer yang aktif **[ASUMSI]**. |
| **Tabel Daftar** | Klik judul kolom, ketik pencarian, ubah dropdown filter, pindah halaman | Memperbarui daftar secara konsisten (server-side atau AJAX **[ASUMSI]**), menampilkan jumlah hasil (*"Menampilkan 1–20 dari 48 data"*), dan mempertahankan filter saat berpindah halaman. |
| **Formulir Aset** | Input atribut + klik titik di mini-map / unggah GeoJSON + simpan | Validasi sisi klien langsung memberi umpan balik format; saat klik *Simpan*, tombol dikunci sementara, server memvalidasi ulang (`FR-VAL-001`…`005`), menyimpan ke MySQL, mencatat `AUDIT_LOG`, lalu menampilkan pesan sukses. |
| **Laporan** | Pilih filter → klik *Terapkan* → klik *Unduh/Ekspor* | Memperbarui pratinjau tabel rekap sesuai filter & hak akses, lalu memicu unduhan berkas sesuai format yang dikonfirmasi (`FR-RPT-003`, **[TBD]**). |

---

## 2. Mekanisme Umpan Balik (*Feedback Mechanisms*) `[ASUMSI]`

Sistem membedakan empat tingkat umpan balik agar pesan tidak tumpang-tindih dan mudah dipahami:

| Mekanisme | Lokasi | Kapan Digunakan | Perilaku |
|---|---|---|---|
| **Toast Notification** | Pojok kanan atas (mengambang, tidak menghalangi tombol utama) | Konfirmasi aksi berhasil/gagal yang tidak membutuhkan tindakan lanjut (mis. *"Data Gardu Induk berhasil disimpan"*, *"Konfigurasi peta diperbarui"*, *"Sandi pengguna telah direset"*). | Tipe sukses otomatis tertutup dalam ~4–5 detik dengan tombol tutup manual; tipe error tetap terbuka hingga ditutup pengguna. |
| **Inline Field Validation** | Tepat di bawah field input yang bermasalah (teks merah + ikon peringatan + batas input merah) | Kesalahan format, kolom wajib kosong, koordinat di luar batas geografis Aceh, atau format GeoJSON tidak valid. | Muncul saat field kehilangan fokus (*blur*) atau saat submit; hilang otomatis segera setelah nilai diperbaiki. |
| **Banner / Alert Kontekstual** | Bagian atas halaman atau bagian atas formulir/kartu | (1) Ringkasan error validasi formulir atau deteksi duplikasi (`FR-VAL-004`); (2) Pesan pemberitahuan sistem & mode pemeliharaan (`FR-CFG-006`); (3) Peringatan aturan data (mis. *"Jalur transmisi wajib menggunakan geometri jalur sebenarnya"* — PDF §4 catatan); (4) Status *"Menunggu persetujuan Admin"* (P2, **[TBD]**). | Tetap terlihat hingga kondisi selesai atau ditutup secara eksplisit (banner pemeliharaan tidak dapat ditutup oleh pengguna non-Admin). |
| **Indikator Proses (*Loading Indicator*)** | Di dalam tombol aksi (*spinner* kecil + teks *"Menyimpan..."*), *skeleton* kartu/tabel, atau *overlay* ringan pada kanvas peta | Setiap operasi jaringan/basis data yang memerlukan waktu >200 ms. | Tombol submit otomatis dinonaktifkan (`disabled`) selama permintaan berjalan untuk mencegah pengiriman ganda (*double submit*). |

---

## 3. Perilaku Formulir `[ASUMSI]`

1. **Penanda Wajib & Opsional:** seluruh atribut wajib ditandai simbol `*` dan keterangan *"Wajib"* di awal formulir; atribut opsional (yang berstatus *"jika tersedia"* pada PDF §4) tidak memblokir penyimpanan, namun ketidaklengkapan tertentu dapat memicu penanda *Data Belum Lengkap* (`FR-VAL-007`) **[USULAN]**.
2. **Pemilih Koordinat Titik (GI & Pembangkit — `FR-GI-007`, `FR-PBK-007`):**
   - Menyediakan input numerik `Latitude` dan `Longitude` (derajat desimal WGS 84 **[ASUMSI]**) yang tersinkronisasi dua arah dengan *mini-map* Leaflet.js.
   - Klik pada *mini-map* atau geser (*drag*) pin otomatis mengisi input angka; sebaliknya mengetik angka koordinat otomatis memindahkan pin dan memusatkan *mini-map*.
   - Jika koordinat berada di luar batas kotak pembatas (*bounding box*) wilayah Provinsi Aceh **[ASUMSI]**, sistem menampilkan validasi peringatan/penolakan (`FR-VAL-002`) untuk mencegah salah ketik atau koordinat terbalik (`lat` vs `lng`).
3. **Input & Pratinjau Geometri Jalur (Transmisi — `FR-TRM-005`, `FR-VAL-003`):**
   - Mendukung unggah berkas `.geojson` / `.json` atau penempelan teks GeoJSON (dan opsi gambar/edit vertex terbatas di peta jika diperlukan **[TBD]**).
   - Begitu berkas diunggah, sistem langsung memvalidasi struktur GeoJSON (`LineString`/`MultiLineString`) dan menampilkan pratinjau jalur di atas peta Aceh + lokasi GI asal/tujuan (jika dipilih) **sebelum** pengguna menekan *Simpan*.
   - Jika jalur terdeteksi hanya memiliki 2 titik lurus jarak jauh (indikasi garis perkiraan antarkota), sistem menampilkan peringatan eksplisit merujuk aturan PDF §4 catatan (`FR-VAL-003`).
4. **Deteksi Duplikasi (`FR-VAL-004`):** saat menyimpan nama/kode aset yang identik atau titik koordinat terlalu dekat dengan aset sejenis yang sudah ada **[ASUMSI]**, sistem menampilkan peringatan duplikasi dengan tautan ke aset eksisting agar pengguna memeriksa ulang sebelum melanjutkan atau membatalkan.
5. **Dokumentasi Pendukung (`FR-GI-006`, `FR-PBK-006`, `FR-TRM-007`):** menampilkan batas format & ukuran berkas (format & batas MB final: **[TBD]**), daftar berkas terunggah dengan tombol pratinjau & hapus, serta opsi penanda *Boleh ditampilkan ke Viewer* (jika diizinkan kebijakan PLN **[TBD]**).
6. **Pencatatan Sumber Data (`FR-VAL-005`):** setiap formulir aset mewajibkan pemilihan/pencatatan `SUMBER_DATA` (sumber resmi & tanggal data) agar seluruh data di peta dapat dipertanggungjawabkan (PDF §10 **[TERKONFIRMASI]**).
7. **Persetujuan Petugas (Fase 2 — `FR-VAL-008`, **[TBD]**):** jika fitur persetujuan diaktifkan PLN, tombol simpan Petugas berlabel *"Ajukan Perubahan"* dan formulir menampilkan keterangan bahwa perubahan akan tayang setelah diperiksa Admin.

---

## 4. Perilaku Modal dan Drawer `[ASUMSI]`

| Komponen | Kasus Penggunaan | Perilaku Interaksi |
|---|---|---|
| **Side Detail Drawer (Peta WebGIS)** | Menampilkan detail lengkap GI / Pembangkit / Transmisi setelah memilih objek pada peta | Meluncur dari sisi kanan layar tanpa menutup peta; pengguna dapat tetap menggeser peta atau mengklik objek lain untuk mengganti isi *drawer* secara langsung. Menyediakan tombol tutup (`×`), `Esc`, tombol *"Pusatkan ke Objek"*, *"Buka Halaman Detail"*, dan *"Ubah Data"* (Admin/Petugas berwenang). |
| **Modal Konfirmasi Aksi Kritis** | Arsip/hapus aset, hapus permanen terbatas (Admin), nonaktifkan akun, reset sandi, aktifkan mode pemeliharaan | Memusatkan fokus pengguna (*focus trap*), menjelaskan dampak aksi secara jelas (mis. jumlah jalur transmisi yang masih merujuk ke GI terkait), tombol aksi destruktif berwarna merah dengan label spesifik (mis. *"Arsipkan GI"*, bukan sekadar *"OK"*). Untuk *hapus permanen terbatas* (jika diizinkan kebijakan final **[TBD]**), diwajibkan konfirmasi ganda (mis. mengetik ulang nama/kode aset) **[ASUMSI]**. |
| **Modal Pratinjau Dokumen** | Melihat foto aset atau dokumen PDF pendukung | Menampilkan gambar/PDF dalam ukuran baca nyaman + tombol *Unduh* (sesuai izin role) + keterangan sumber/tanggal unggah. |
| **Modal Reset Sandi (Admin)** | Setelah Admin mereset sandi akun (`FR-USR-005`) | Menampilkan sandi sementara sekali lihat (dengan tombol *Salin*) dan pesan agar pengguna segera mengganti sandi saat login berikutnya (**[ASUMSI]**, selaras catatan `FR-USR-005`). |

---

## 5. Perilaku Pencarian, Filter, dan Pengurutan `[ASUMSI]`

1. **Pencarian Teks:**
   - Pada **Tabel Daftar**: mencocokkan nama aset, kode aset (jika ada), keterangan lokasi, atau nama/identitas login (pada halaman Pengguna); memakai *debounce* ~300 ms atau tombol *Cari* agar beban query MySQL efisien.
   - Pada **Peta WebGIS (`FR-MAP-008`)**: kotak pencarian *autocomplete* mencari lintas layer aktif (GI, Pembangkit, Transmisi); memilih hasil saran otomatis mengarahkan peta ke objek tersebut dan membuka popup/panel detail.
2. **Filter Multi-Kriteria:**
   - **Gardu Induk:** Kabupaten/Kota, Kategori Tegangan, Status Operasional, Kelengkapan Data (Admin/Petugas).
   - **Pembangkit:** Kabupaten/Kota, Jenis Pembangkit, Status Operasional, Kelengkapan Data (Admin/Petugas).
   - **Transmisi:** Kategori Tegangan, Status Operasional, Gardu Induk Asal/Tujuan, Kelengkapan Data (Admin/Petugas).
   - **Laporan:** Kelompok Infrastruktur (GI/Pembangkit/Transmisi/Semua), Kabupaten/Kota, Kategori Tegangan/Jenis Pembangkit, Status Operasional, serta Rentang Periode (P2 — `FR-RPT-005`).
   - Filter aktif ditampilkan sebagai *chip/pill* yang dapat dihapus satu per satu, disertai tombol *"Reset Semua Filter"*.
3. **Pengurutan (*Sorting*):** kolom utama (Nama, Kode, Kabupaten/Kota, Tegangan/Kapasitas/Panjang, Status, Terakhir Diperbarui) mendukung urutan naik/turun (`ASC`/`DESC`) dengan indikator panah jelas; nilai kosong (`NULL` pada atribut opsional) selalu ditempatkan di bagian akhir daftar agar tidak mengganggu pembacaan **[ASUMSI]**.
4. **Sinkronisasi URL Query `[ASUMSI]`:** parameter pencarian, filter, urutan, dan nomor halaman direfleksikan pada *query string* URL sehingga hasil filter tetap terjaga saat halaman di-*refresh* atau saat pengguna kembali dari halaman detail.

---

## 6. Spesifikasi Detail State Antarmuka (`Empty`, `Loading`, `Error`, `Success`)

### 6.1 Peta WebGIS (`FR-MAP`)

| State | Kondisi Pemicu | Tampilan & Perilaku Antarmuka | Aksi Pemulihan / Lanjut |
|---|---|---|---|
| **Loading State** | Peta pertama kali dibuka, layer GeoJSON sedang diambil dari server, atau filter diterapkan | Kanvas peta menampilkan *overlay* indikator muat ringan (*"Memuat data peta infrastruktur Aceh..."*) di atas peta dasar; kontrol layer menampilkan indikator muat per layer agar peta tetap responsif. | Otomatis hilang saat seluruh layer aktif selesai dirender. |
| **Empty State** | (a) Belum ada data aset sama sekali di basis data; atau (b) seluruh layer dinonaktifkan pengguna; atau (c) pencarian/filter peta tidak menemukan objek | Peta dasar Aceh tetap tampil; *floating banner* informatif muncul di bagian atas peta (mis. *"Belum ada objek yang cocok dengan filter saat ini"* atau *"Semua layer infrastruktur sedang disembunyikan"*). | Tombol *"Reset Filter"*, *"Tampilkan Semua Layer"*, atau *"Tambah Data Pertama"* (khusus Admin/Petugas jika basis data kosong). |
| **Error State** | (a) Gagal memuat tile OpenStreetMap (koneksi terputus/diblokir); (b) endpoint GeoJSON gagal/timeout; (c) geometri salah satu objek rusak | (a) Peta menampilkan latar netral + banner *"Peta dasar OpenStreetMap tidak dapat dimuat; batas wilayah dan objek aset tetap ditampilkan"*; (b) banner merah dengan tombol *"Coba Muat Ulang Layer"*; (c) objek bergeometri rusak dilewati dari render peta agar tidak merusak seluruh kanvas, dicatat di log error, dan diberi peringatan bagi Admin. | Tombol *"Muat Ulang"*, ganti peta dasar cadangan (jika dikonfigurasi pada `FR-CFG-003`), atau buka tampilan tabel daftar aset. |
| **Success State** | Layer batas wilayah dan aset berhasil dimuat; atau objek hasil pencarian ditemukan | Seluruh titik GI, Pembangkit, dan garis Transmisi tampil sesuai simbol & legenda; *badge* jumlah objek per layer terisi akurat; saat pencarian sukses, peta *zoom* ke objek dan menyorotnya dengan popup/drawer. | Interaksi eksplorasi objek, buka detail, atau lompat ke tabel/edit (sesuai role). |

### 6.2 Tabel Daftar (Infrastruktur, Pengguna, Audit Log, Laporan)

| State | Kondisi Pemicu | Tampilan & Perilaku Antarmuka | Aksi Pemulihan / Lanjut |
|---|---|---|---|
| **Loading State** | Memuat daftar pertama kali, mencari, memfilter, mengurutkan, atau berpindah halaman | Baris tabel diganti *skeleton rows* (5–8 baris abu-abu beranimasi lembut) atau *overlay* semi-transparan di atas baris sebelumnya dengan *spinner* di tengah; kontrol filter tetap terlihat. | Otomatis diganti data aktual setelah respons tiba. |
| **Empty State** | (a) Belum ada data tercatat pada modul; atau (b) tidak ada baris yang cocok dengan kata kunci/filter | Area tubuh tabel menampilkan blok *Empty State* terpusat dengan ikon sederhana, judul jelas (*"Belum ada data Gardu Induk"* atau *"Tidak ada hasil untuk kata kunci '...'"*), dan teks bantu singkat. | Kasus (a): tombol primer *"Tambah [Nama Modul]"* (Admin/Petugas saja; Viewer hanya melihat keterangan baca-saja). Kasus (b): tombol *"Reset Pencarian & Filter"*. |
| **Error State** | Gagal mengambil data dari server (HTTP 5xx, koneksi terputus, atau sesi kedaluwarsa / HTTP 403) | Blok peringatan berwarna merah/netral di dalam kontainer tabel dengan pesan ramah tanpa membocorkan detail teknis internal (mis. *"Gagal memuat daftar data. Periksa koneksi Anda lalu coba lagi."*). Untuk HTTP 403: pesan *"Anda tidak memiliki izin mengakses halaman ini"*. | Tombol *"Coba Lagi"* atau *"Kembali ke Dashboard"* / *"Masuk Ulang"*. |
| **Success State** | Daftar berhasil dimuat; atau aksi tabel (hapus/arsip, aktif/nonaktif akun, ekspor laporan) berhasil | Tabel menampilkan baris terurut rapi + ringkasan jumlah total + paginasi aktif; aksi yang baru selesai menampilkan *toast* hijau dan langsung menyegarkan baris terkait tanpa kehilangan posisi filter. | Lanjut lihat detail, ubah, filter, atau ekspor. |

### 6.3 Dashboard (`FR-DASH-001`…`003`)

| State | Kondisi Pemicu | Tampilan & Perilaku Antarmuka | Aksi Pemulihan / Lanjut |
|---|---|---|---|
| **Loading State** | Halaman dashboard baru dimuat | Setiap kartu KPI, area grafik, daftar aktivitas, dan peta ringkas menampilkan *skeleton placeholder* sesuai proporsi masing-masing sehingga tidak terjadi lompatan tata letak (*layout shift*). | Setiap widget tampil segera setelah datanya siap. |
| **Empty State** | Instalasi awal (data aset = 0), belum ada aktivitas, atau tidak ada data yang belum lengkap | Kartu KPI menampilkan angka `0` dengan jelas (bukan kosong/`NaN`); area grafik menampilkan ilustrasi/teks *"Belum ada data untuk ditampilkan pada grafik"*; widget *Data Belum Lengkap* menampilkan kondisi positif *"Semua data aset saat ini telah lengkap"*. | Tautan cepat *"Mulai Tambah Data"* pada Dashboard Admin & Petugas; pesan informatif pasif pada Dashboard Viewer. |
| **Error State** | Salah satu widget (mis. grafik atau peta ringkas) gagal dimuat sementara widget lain berhasil | **Degradasi parsial (*isolated widget error*):** hanya kartu/widget yang gagal menampilkan pesan error ringan + tombol *"Muat Ulang Widget"*, sedangkan kartu KPI dan akses cepat lainnya tetap berfungsi normal. | Tombol *"Muat Ulang"* per widget atau muat ulang halaman. |
| **Success State** | Seluruh statistik, grafik, peta ringkas, dan daftar aktivitas/kelengkapan berhasil dimuat | Kartu menampilkan angka akurat sesuai cakupan peran (khusus Viewer hanya menghitung aset yang boleh ditampilkan); grafik interaktif menampilkan *tooltip* angka per kabupaten/kota; waktu pembaruan terakhir terlihat jelas. | Klik kartu/grafik/daftar menavigasi langsung ke halaman terkait dengan filter terpasang. |

### 6.4 Formulir (Tambah/Ubah Aset, Pengguna, Konfigurasi, Login)

| State | Kondisi Pemicu | Tampilan & Perilaku Antarmuka | Aksi Pemulihan / Lanjut |
|---|---|---|---|
| **Loading State** | (a) Memuat data eksisting saat membuka mode *Ubah* atau daftar dropdown master; (b) proses pengiriman (*submit*) data | (a) *Skeleton* formulir sebelum isian siap disunting; (b) tombol simpan berubah menjadi *"Menyimpan..."* dengan *spinner*, seluruh tombol aksi dinonaktifkan sementara untuk mencegah duplikasi pengiriman. | Menunggu respons server; timeout ditangani sebagai *Error State* dengan data isian tetap utuh. |
| **Empty State** | Membuka formulir *Tambah Baru* atau bagian *Dokumentasi Pendukung* yang belum memiliki lampiran | Field berada pada nilai awal bersih (dengan *placeholder* contoh format); area dokumen menampilkan zona unggah *"Belum ada dokumentasi terlampir — pilih berkas untuk mengunggah"* (atau pesan *"Tidak ada berkas"* di mode detail). | Pengguna mulai mengisi atau memilih berkas. |
| **Error State** | (a) Validasi atribut/koordinat/geometri gagal; (b) duplikasi terdeteksi; (c) konflik pembaruan bersamaan (*concurrency conflict*); (d) gagal simpan server/jaringan | Banner ringkasan error muncul di atas formulir + fokus/scroll otomatis ke field bermasalah pertama yang disorot merah + pesan *inline* spesifik (mis. *"Format GeoJSON harus bertipe LineString atau MultiLineString"*, *"Kredensial tidak valid"*). **Seluruh isian pengguna dipertahankan** (kecuali field sandi) agar tidak perlu mengetik ulang. | Perbaiki field yang ditandai lalu klik *Simpan* lagi; untuk konflik konkurensi, tawarkan muat ulang data terbaru. |
| **Success State** | Penyimpanan data aset, pengajuan perubahan (P2), pembuatan akun, atau pembaruan konfigurasi berhasil | *Toast* hijau muncul (*"Data Pembangkit berhasil ditambahkan"* / *"Perubahan diajukan untuk persetujuan Admin"* [P2]); pengguna diarahkan ke halaman Detail atau Daftar (atau tetap di tab Konfigurasi dengan *timestamp* tersimpan terakhir), dan aktivitas tercatat pada `AUDIT_LOG`. | Lanjut lihat di peta, tambah data lain, atau kembali ke daftar. |
