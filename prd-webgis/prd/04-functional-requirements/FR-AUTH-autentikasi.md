# FR-AUTH — Autentikasi, Sesi, dan Otorisasi (RBAC)

> Modul: **FR-AUTH** · Sumber utama: PDF §5 (Halaman & Fitur), §6 (Alur Pengalaman Pengguna), §9 (Hak Akses & Batasan Role) · Prefiks aturan bisnis: **BR-1xx**
>
> Label: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal PDF · **[ASUMSI]** inferensi penulis PRD · **[TBD]** belum ditentukan.

## 1. Ringkasan Modul

Modul FR-AUTH mencakup pintu masuk ke ACEH POWER MAP: halaman *Landing/Login*, proses autentikasi pengguna internal, pengakhiran sesi, penegakan hak akses berbasis tiga role (Admin, Petugas, Viewer), dan kebijakan akses Viewer. Prinsip dasar PDF §1: *"hak akses setiap pengguna dibatasi sesuai perannya"*. Modul ini menjadi fondasi seluruh modul lain karena setiap halaman dan setiap permintaan data harus melewati pemeriksaan identitas dan role.

Alur resmi PDF §6.1: *"Admin login menggunakan akun terdaftar → Sistem memeriksa identitas dan role → Admin masuk ke Dashboard Admin"*; alur serupa untuk Petugas (§6.2) dan Viewer (§6.3, *"login jika diwajibkan"*).

## 2. Tujuan Modul

| Kode | Tujuan | Label |
|---|---|---|
| T-AUTH-1 | Memastikan hanya pengguna internal terdaftar yang dapat masuk dan mengelola data. | [TERKONFIRMASI] PDF §5 ("autentikasi pengguna internal") |
| T-AUTH-2 | Membatasi fitur dan data sesuai role Admin/Petugas/Viewer. | [TERKONFIRMASI] PDF §1, §9 |
| T-AUTH-3 | Menyediakan pengakhiran sesi yang aman dan manajemen sesi yang jelas. | [ASUMSI] praktik standar aplikasi web |
| T-AUTH-4 | Menyiapkan titik keputusan untuk kebijakan login Viewer yang belum ditetapkan PLN. | [TERKONFIRMASI] PDF §5 ("ditetapkan kemudian"), §12 |

## 3. Daftar FR

| ID | Nama | Prioritas | Sumber PDF |
|---|---|---|---|
| FR-AUTH-001 | Halaman Landing | P1 | §5 |
| FR-AUTH-002 | Login pengguna internal | P0 | §5, §6 |
| FR-AUTH-003 | Logout & manajemen sesi | P0 | §6 [ASUMSI] |
| FR-AUTH-004 | Otorisasi berbasis role (RBAC) | P0 | §3, §9 |
| FR-AUTH-005 | Kebijakan akses Viewer | P0 (TBD) | §5, §6.3, §9, §12 |

## 4. Tabel Hak Akses Modul

| Kapabilitas | Anonim (belum login) | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|---|
| Melihat Landing/Login | Ya | Ya (redirect bila sudah login) | Ya (redirect) | Ya (redirect) | [USULAN] |
| Login | Ya | Ya | Ya | Bergantung kebijakan FR-AUTH-005 | [TBD] untuk Viewer |
| Logout | — | Ya | Ya | Ya | [ASUMSI] |
| Mengakses dashboard/peta | Bergantung FR-AUTH-005 | Ya | Ya | Ya | PDF §9 |
| Mengakses menu pengelolaan data | Tidak | Ya | Ya, sesuai tugas | Tidak | PDF §9 |
| Mengakses Pengguna & Konfigurasi | Tidak | Ya | Tidak | Tidak | PDF §9 |
| Mengubah kebijakan akses Viewer | Tidak | Ya [ASUMSI, via FR-CFG; TBD] | Tidak | Tidak | Siapa berwenang = TBD (PDF §12) |

## 5. Aturan Bisnis Modul (BR-1xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-101 | Autentikasi ditujukan untuk **pengguna internal** yang akunnya terdaftar; tidak ada registrasi mandiri publik. | [TERKONFIRMASI] (pengguna internal); "tanpa registrasi mandiri" [ASUMSI] | §5, §6 |
| BR-102 | Saat login, sistem memeriksa **identitas dan role** pengguna sebelum mengarahkan ke dashboard sesuai role. | [TERKONFIRMASI] | §6.1 |
| BR-103 | Hanya ada tiga role: Admin, Petugas, Viewer. Setiap akun memiliki tepat satu role aktif. | Tiga role [TERKONFIRMASI]; "tepat satu" [ASUMSI] | §3 |
| BR-104 | Akun yang dinonaktifkan tidak dapat login dan sesi aktifnya tidak berlaku lagi pada permintaan berikutnya. | [USULAN] (aktif/nonaktif akun) + perilaku sesi [ASUMSI] | §8 |
| BR-105 | Kebijakan login Viewer (wajib login atau akses terbatas tanpa login) belum ditetapkan dan dikonfirmasi kemudian. | [TERKONFIRMASI] bahwa belum ditetapkan → [TBD] isinya | §5, §6.3, §12 |
| BR-106 | Pesan kegagalan login bersifat generik (tidak menyebut apakah username atau sandi yang salah). | [ASUMSI] praktik keamanan | — |
| BR-107 | Sandi tidak pernah disimpan atau ditampilkan sebagai teks asli; disimpan dalam bentuk hash satu arah. Kebijakan kompleksitas sandi = [TBD]. | [ASUMSI] | — |
| BR-108 | Otorisasi diperiksa di **sisi server** pada setiap permintaan halaman/endpoint; menyembunyikan tombol di antarmuka saja tidak cukup. | [ASUMSI] (konsekuensi prinsip §1) | §1, §9 |
| BR-109 | Matriks hak akses PDF §9 adalah rancangan awal; kewenangan final dikonfirmasi PLN. Sistem menyimpan matriks sebagai data/konfigurasi kode yang mudah disesuaikan. | [USULAN] | §9 |
| BR-110 | Durasi sesi tidak aktif (timeout), batas percobaan login gagal, dan kebijakan penguncian akun belum ditentukan. | [TBD] | — |
| BR-111 | Pengaturan teknis keamanan (kunci rahasia, koneksi DB) tidak dikelola lewat formulir Admin. | [TERKONFIRMASI] | §8 |

> **TBD ringkas.** BR-105 *(alasan: PLN belum memutuskan; rekomendasi: usulkan default "Viewer wajib login" karena PDF §5 menyebut "autentikasi pengguna internal")*; BR-107/BR-110 *(alasan: PDF tidak memuat kebijakan keamanan; rekomendasi: tetapkan bersama PLN sebelum UAT, sementara gunakan nilai aman standar yang dicatat sebagai [ASUMSI])*.

---

## FR-AUTH-001 — Halaman Landing

- **Feature ID:** FR-AUTH-001
- **Nama:** Halaman Landing
- **Deskripsi:** Halaman awal publik yang memperkenalkan ACEH POWER MAP (nama, instansi PT PLN (Persero) UID Aceh, deskripsi singkat) dan menyediakan akses ke form login. Halaman *Landing/Login* disebut sebagai satu halaman di PDF §5; PRD memisahkan Landing (informasi) dan Login (autentikasi) sebagai FR berbeda, namun dapat dirender pada satu halaman. [ASUMSI]
- **Tujuan bisnis:** Memberi identitas aplikasi dan pintu masuk jelas bagi pengguna internal; menyiapkan titik masuk untuk kebijakan Viewer.
- **Peran pengguna:** Anonim (semua calon pengguna); pengguna yang sudah login diarahkan ke dashboard.
- **Prasyarat:** Aplikasi dapat diakses lewat browser; tidak dalam mode pemeliharaan (jika mode pemeliharaan aktif, tampilkan halaman pemeliharaan, lihat FR-CFG-006).
- **Pemicu:** Pengguna membuka URL utama aplikasi.
- **Alur utama:**
  1. Pengguna membuka URL aplikasi.
  2. Sistem memeriksa apakah sesi valid ada.
  3. Jika tidak ada sesi, sistem menampilkan Landing berisi nama aplikasi, logo, deskripsi, dan tombol/form **Masuk**.
  4. Sistem menampilkan pesan pemberitahuan aktif (jika ada, dari FR-CFG-006) dan informasi footer (FR-CFG-002).
  5. Pengguna memilih **Masuk** dan diarahkan ke form login (FR-AUTH-002).
- **Alur alternatif:**
  - A1: Sesi valid ada → redirect langsung ke dashboard sesuai role (FR-DASH-004).
  - A2: Kebijakan Viewer mengizinkan akses tanpa login [TBD] → tampil tombol tambahan "Lihat peta" menuju mode baca terbatas (FR-AUTH-005).
  - A3: Mode pemeliharaan aktif → tampil halaman pemeliharaan dengan pesan; login Admin tetap tersedia [ASUMSI; TBD di FR-CFG-006].
- **Perilaku sistem yang diharapkan:** Identitas aplikasi (nama, logo, favicon, deskripsi) diambil dari konfigurasi (FR-CFG-001) dengan nilai bawaan "ACEH POWER MAP" bila belum dikonfigurasi. Gaya korporat bersih: dominasi biru PLN, putih, abu-abu [TERKONFIRMASI §2]. Halaman tidak menampilkan data infrastruktur apa pun kepada anonim kecuali diputuskan lain oleh FR-AUTH-005 [ASUMSI].
- **Input:** Tidak ada (permintaan halaman); cookie sesi (jika ada).
- **Output:** Halaman HTML Landing/Login responsif (Bootstrap 5.3).
- **Aturan validasi:** Tidak ada input pengguna; parameter URL `redirect` (jika dipakai untuk kembali ke halaman tujuan setelah login) hanya boleh berupa jalur internal aplikasi [ASUMSI, mencegah *open redirect*].
- **Aturan bisnis:** BR-101, BR-105, BR-111.
- **Penanganan error:** Gagal memuat konfigurasi identitas → gunakan nilai bawaan dan tetap tampilkan halaman; kesalahan server → halaman error 500 ramah pengguna tanpa detail teknis.
- **Empty state:** Konfigurasi deskripsi/logo belum diisi → tampil nama dan logo bawaan; area pengumuman disembunyikan bila tidak ada pesan.
- **Loading state:** Halaman statis dimuat cepat; aset (logo) memiliki ruang tetap agar tidak terjadi pergeseran tata letak. Target waktu muat = [TBD] (lihat NFR kinerja).
- **Success state:** Landing tampil lengkap dan tombol **Masuk** berfungsi.
- **Failure state:** Server tidak tersedia → pesan browser/halaman error; aplikasi tidak menampilkan data sebagian.
- **Edge case:** (a) Pengguna menyimpan *bookmark* ke halaman dalam → setelah login diarahkan ke halaman tersebut jika diizinkan role; (b) logo gagal dimuat → teks nama aplikasi tetap tampil (*alt text*); (c) browser tanpa JavaScript → form login tetap berfungsi (peningkatan progresif) [ASUMSI]; (d) pesan pemberitahuan sangat panjang → dipotong dengan batas karakter [TBD].
- **Dependensi:** FR-AUTH-002, FR-AUTH-005, FR-CFG-001, FR-CFG-002, FR-CFG-006, FR-DASH-004.
- **Prioritas:** P1
- **Sumber PDF:** §5 (Landing/Login), §2 (gaya korporat)
- **Diagram terkait:** [uc-01-autentikasi](../11-diagrams/use-case/uc-01-autentikasi.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** pengguna belum login, **When** membuka URL utama, **Then** Landing menampilkan nama aplikasi, instansi "PT PLN (Persero) UID Aceh", dan akses ke form login tanpa menampilkan data infrastruktur.
  2. **Given** pengguna dengan sesi valid, **When** membuka URL utama, **Then** sistem mengalihkan ke dashboard sesuai rolenya tanpa menampilkan form login.
  3. **Given** Admin telah mengisi nama dan logo di konfigurasi identitas, **When** Landing dimuat, **Then** nama dan logo tersebut yang tampil; bila belum diisi, nilai bawaan tampil.
  4. **Given** halaman dibuka di layar lebar ≤ breakpoint ponsel Bootstrap, **When** dirender, **Then** seluruh elemen dapat dibaca tanpa gulir horizontal.

---

## FR-AUTH-002 — Login Pengguna Internal

- **Feature ID:** FR-AUTH-002
- **Nama:** Login pengguna internal
- **Deskripsi:** Pengguna memasukkan kredensial akun terdaftar; sistem memverifikasi identitas, status akun, dan role, membuat sesi, lalu mengarahkan ke dashboard sesuai role.
- **Tujuan bisnis:** Menjamin akses hanya untuk akun sah dan membedakan kewenangan sejak awal sesi (PDF §6.1–6.3).
- **Peran pengguna:** Admin, Petugas; Viewer (bila login diwajibkan, FR-AUTH-005).
- **Prasyarat:** Akun sudah dibuat Admin (FR-USR-002) dan berstatus aktif (FR-USR-004); pengguna belum login.
- **Pemicu:** Pengguna mengirim form login.
- **Alur utama:**
  1. Pengguna membuka form login (dari Landing).
  2. Pengguna mengisi pengenal akun dan sandi. Jenis pengenal (username/email) = [TBD]; rekomendasi: username unik, karena PDF tidak menyebut email.
  3. Pengguna menekan **Masuk**.
  4. Sistem memvalidasi kelengkapan input.
  5. Sistem mencari akun, memeriksa status aktif, dan memverifikasi sandi terhadap hash.
  6. Sistem membaca role akun (BR-102) dan membuat sesi baru (regenerasi ID sesi).
  7. Sistem mencatat peristiwa login berhasil ke audit log (FR-AUD-001).
  8. Sistem mengarahkan ke dashboard sesuai role (FR-DASH-004) atau halaman tujuan awal yang diizinkan.
- **Alur alternatif:**
  - A1: Kredensial salah → tetap di form, pesan generik (BR-106), catat percobaan gagal (audit, tanpa menyimpan sandi).
  - A2: Akun nonaktif → pesan generik "akun tidak dapat digunakan, hubungi Admin" [ASUMSI]; tidak membuat sesi.
  - A3: Pengguna sudah login → diarahkan ke dashboard.
  - A4: Melebihi batas percobaan gagal → penundaan/penguncian sementara [TBD, BR-110].
  - A5: Mode pemeliharaan aktif → hanya Admin boleh login [ASUMSI; TBD di FR-CFG-006].
- **Perilaku sistem yang diharapkan:** Verifikasi sandi di sisi server; sesi memakai cookie ber-flag HttpOnly (dan Secure di HTTPS) [ASUMSI]; token CSRF pada form [ASUMSI]; tidak ada informasi sensitif di URL; setelah login berhasil riwayat form tidak dapat dikirim ulang. Waktu respons yang seragam untuk akun tidak ada vs sandi salah (mitigasi enumerasi) [ASUMSI].
- **Input:** Pengenal akun (teks), sandi (teks tersamar), token CSRF.
- **Output:** Sesi terautentikasi + pengalihan ke dashboard; atau pesan kesalahan.
- **Aturan validasi:** Pengenal dan sandi wajib terisi; panjang maksimum input dibatasi [TBD angka]; input di-*trim* spasi pada pengenal [ASUMSI]; penolakan input berisi karakter kontrol.
- **Aturan bisnis:** BR-101, BR-102, BR-103, BR-104, BR-106, BR-107, BR-110.
- **Penanganan error:** Field kosong → pesan per-field "wajib diisi"; kredensial salah → pesan generik; token CSRF kedaluwarsa → muat ulang form dengan pesan "sesi form berakhir, coba lagi"; kesalahan database → pesan umum "layanan tidak tersedia, coba beberapa saat lagi" tanpa detail teknis.
- **Empty state:** Form kosong awal dengan fokus pada field pengenal.
- **Loading state:** Tombol Masuk dinonaktifkan dan menampilkan indikator proses selama permintaan berjalan, mencegah kirim ganda.
- **Success state:** Pengalihan ke dashboard sesuai role; nama pengguna dan role tampil pada bilah navigasi.
- **Failure state:** Pesan galat di atas form; field sandi dikosongkan; pengenal dipertahankan.
- **Edge case:** (a) Role akun diubah Admin saat pengguna login → perubahan berlaku pada permintaan berikutnya/atau login ulang [TBD, rekomendasi: berlaku segera lewat pemeriksaan role per permintaan]; (b) dua login bersamaan dengan akun sama → diperbolehkan atau tidak [TBD]; (c) pengguna menekan tombol kembali setelah logout → tidak boleh menampilkan halaman terproteksi (cache dinonaktifkan) [ASUMSI]; (d) sandi mengandung karakter Unicode/spasi → diterima apa adanya; (e) tempel (paste) pada field sandi diperbolehkan.
- **Dependensi:** FR-USR-002, FR-USR-004, FR-AUTH-003, FR-AUTH-004, FR-AUTH-005, FR-AUD-001, FR-DASH-004.
- **Prioritas:** P0
- **Sumber PDF:** §5, §6.1, §6.2, §6.3
- **Diagram terkait:** [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [sequence-01-login](../11-diagrams/uml-lain/sequence-01-login.md) · [uc-01-autentikasi](../11-diagrams/use-case/uc-01-autentikasi.md)
- **Kriteria Penerimaan:**
  1. **Given** akun Admin aktif dengan sandi benar, **When** Admin mengirim form login, **Then** sesi dibuat dan Admin diarahkan ke Dashboard Admin; peristiwa login tercatat di audit log.
  2. **Given** akun Petugas aktif, **When** login berhasil, **Then** diarahkan ke Dashboard Petugas dan tidak ada menu Pengguna/Konfigurasi pada navigasi.
  3. **Given** sandi salah atau akun tidak terdaftar, **When** form dikirim, **Then** sistem menampilkan pesan generik identik untuk kedua kasus dan tidak membuat sesi.
  4. **Given** akun berstatus nonaktif, **When** kredensial benar dikirim, **Then** login ditolak dan tidak ada sesi terbentuk.
  5. **Given** field pengenal atau sandi kosong, **When** form dikirim, **Then** sistem menolak dengan pesan wajib diisi tanpa melakukan verifikasi ke basis data.
  6. **Given** batas percobaan gagal belum ditetapkan, **When** UAT dijalankan, **Then** nilai batas yang berlaku didokumentasikan sebagai keputusan PLN [TBD] (kriteria angka menunggu keputusan).

---

## FR-AUTH-003 — Logout & Manajemen Sesi

- **Feature ID:** FR-AUTH-003
- **Nama:** Logout & manajemen sesi
- **Deskripsi:** Pengguna dapat keluar secara eksplisit; sistem mengakhiri sesi, menangani kedaluwarsa sesi karena tidak aktif, dan menolak sesi tidak valid. PDF tidak menyebut logout secara eksplisit; fitur ini turunan wajar dari autentikasi. [ASUMSI]
- **Tujuan bisnis:** Mencegah penyalahgunaan sesi yang ditinggalkan, terutama pada perangkat bersama di kantor.
- **Peran pengguna:** Admin, Petugas, Viewer (yang login).
- **Prasyarat:** Pengguna memiliki sesi aktif.
- **Pemicu:** Klik **Keluar**; timeout sesi; akun dinonaktifkan; role diubah.
- **Alur utama:**
  1. Pengguna menekan **Keluar** pada menu pengguna.
  2. Sistem menghancurkan data sesi di server dan menghapus cookie sesi.
  3. Sistem mencatat logout ke audit log (FR-AUD-001).
  4. Sistem mengarahkan ke Landing dengan pesan "Anda telah keluar".
- **Alur alternatif:**
  - A1: Sesi kedaluwarsa (tidak aktif melebihi batas [TBD, BR-110]) → permintaan berikutnya dialihkan ke login dengan pesan "sesi berakhir"; tujuan awal diingat untuk redirect pasca-login.
  - A2: Akun dinonaktifkan Admin → permintaan berikutnya ditolak dan sesi dihancurkan (BR-104).
  - A3: Permintaan AJAX (mis. muat layer peta) dengan sesi kedaluwarsa → respons 401 dengan tindakan pengalihan ke login dan peringatan sebelum kehilangan data formulir [ASUMSI].
- **Perilaku sistem yang diharapkan:** Logout menggunakan permintaan POST + CSRF (bukan GET) [ASUMSI]; setelah logout, tombol Kembali browser tidak menampilkan halaman terproteksi (header cache-control); ID sesi diregenerasi saat login dan dihapus saat logout; peringatan sebelum sesi berakhir pada halaman form [USULAN, TBD].
- **Input:** Permintaan logout (POST), cookie sesi.
- **Output:** Sesi berakhir; pengalihan ke Landing.
- **Aturan validasi:** Token CSRF valid; permintaan logout tanpa sesi tetap diproses idempoten (menuju Landing tanpa galat).
- **Aturan bisnis:** BR-104, BR-108, BR-110.
- **Penanganan error:** Gagal menghapus sesi di server → cookie tetap dihapus di klien dan kesalahan dicatat di log server; pengguna tetap melihat Landing.
- **Empty state:** Tidak berlaku (aksi satu langkah).
- **Loading state:** Tombol Keluar menunjukkan proses singkat; tidak ada layar tunggu panjang.
- **Success state:** Landing dengan notifikasi "Anda telah keluar".
- **Failure state:** Pesan "gagal keluar, coba lagi" dan sesi dianggap tidak aman → hapus cookie secara paksa.
- **Edge case:** (a) Logout di satu tab sementara tab lain terbuka → aksi berikutnya di tab lain diarahkan ke login; (b) formulir panjang yang belum disimpan saat sesi habis → perilaku pemulihan draf [TBD]; (c) penutupan browser tanpa logout → sesi berakhir mengikuti pengaturan cookie sesi dan timeout server [ASUMSI]; (d) waktu server dan klien berbeda → timeout dihitung di server.
- **Dependensi:** FR-AUTH-002, FR-AUD-001, FR-USR-004.
- **Prioritas:** P0
- **Sumber PDF:** §6 (alur login, turunan) — logout [ASUMSI]
- **Diagram terkait:** [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [sequence-01-login](../11-diagrams/uml-lain/sequence-01-login.md)
- **Kriteria Penerimaan:**
  1. **Given** pengguna login, **When** menekan Keluar, **Then** sesi server dihancurkan, cookie sesi dihapus, dan pengguna berada di Landing.
  2. **Given** pengguna sudah logout, **When** menekan tombol Kembali browser atau membuka URL dashboard, **Then** sistem menampilkan login dan tidak menampilkan data terproteksi.
  3. **Given** sesi melewati batas tidak aktif yang ditetapkan, **When** pengguna melakukan aksi, **Then** sistem mengalihkan ke login dengan pesan sesi berakhir (nilai batas = TBD, harus tercatat dalam konfigurasi/keputusan PLN).
  4. **Given** Admin menonaktifkan akun yang sedang login, **When** akun tersebut membuat permintaan berikutnya, **Then** permintaan ditolak dan sesi berakhir.

---

## FR-AUTH-004 — Otorisasi Berbasis Role (RBAC)

- **Feature ID:** FR-AUTH-004
- **Nama:** Otorisasi berbasis role (RBAC)
- **Deskripsi:** Mekanisme terpusat yang memeriksa role pengguna terhadap setiap halaman, tindakan (lihat/tambah/ubah/hapus/kelola), dan data, berdasarkan matriks hak akses PDF §9. Menyembunyikan menu/tombol di UI **dan** menolak di server.
- **Tujuan bisnis:** Menegakkan pemisahan kewenangan Admin/Petugas/Viewer agar data infrastruktur tidak diubah oleh pihak tidak berwenang.
- **Peran pengguna:** Semua pengguna login; dikonfigurasi/diubah oleh pengembang (matriks) dan Admin (penetapan role di FR-USR-003).
- **Prasyarat:** Sesi aktif dengan role valid (kecuali halaman publik).
- **Pemicu:** Setiap permintaan halaman/endpoint; render menu dan tombol aksi.
- **Alur utama:**
  1. Pengguna meminta sebuah halaman atau aksi.
  2. Sistem membaca role dari sesi dan memverifikasi ulang status akun/role dari basis data [ASUMSI].
  3. Sistem mencocokkan (role, sumber daya, aksi) terhadap matriks hak akses.
  4. Jika diizinkan, permintaan diproses; jika tidak, ditolak dengan respons 403.
  5. Saat render, menu dan tombol hanya ditampilkan untuk aksi yang diizinkan.
  6. Penolakan dicatat di audit log (FR-AUD-001) [ASUMSI].
- **Alur alternatif:**
  - A1: Pengguna belum login → dialihkan ke login (bukan 403).
  - A2: Petugas mengakses data di luar penugasannya → ditolak (rincian "sesuai tugas" = TBD, FR-USR-006).
  - A3: Viewer mengakses atribut/dokumen yang tidak diizinkan → atribut disembunyikan (bukan galat), mengikuti FR-VAL-006.
  - A4: Admin menghapus permanen → diperbolehkan "terbatas" (syarat pembatasan = TBD, lihat matriks).
- **Perilaku sistem yang diharapkan:** Matriks efektif (PDF §9, rancangan awal):

  | Fitur | Admin | Petugas | Viewer |
  |---|---|---|---|
  | Lihat dashboard/peta | Ya | Ya | Ya |
  | Lihat detail infrastruktur | Ya | Ya | Ya, sesuai izin |
  | Tambah data | Ya | Ya, sesuai tugas | Tidak |
  | Edit data | Ya | Ya, sesuai tugas | Tidak |
  | Hapus permanen | Terbatas | Tidak disarankan | Tidak |
  | Kelola pengguna | Ya | Tidak | Tidak |
  | Konfigurasi sistem | Ya | Tidak | Tidak |
  | Laporan | Ya | Sesuai izin | Sesuai izin |

  Interpretasi implementasi: "Tidak disarankan" untuk Petugas diimplementasikan sebagai **tidak diizinkan secara bawaan** (hapus bukan bagian fitur Petugas) [ASUMSI, perlu konfirmasi PLN]; "Terbatas" untuk Admin diimplementasikan sebagai hapus lunak (soft delete) dengan konfirmasi dan pencatatan audit; hapus permanen fisik hanya melalui prosedur terbatas [TBD]. "Sesuai izin" untuk laporan diatur FR-RPT-004. Default-deny: aksi tanpa aturan = ditolak [ASUMSI].
- **Input:** Role pengguna, identitas sumber daya, jenis aksi.
- **Output:** Keputusan izinkan/tolak; antarmuka yang disesuaikan.
- **Aturan validasi:** Role harus salah satu dari tiga nilai sah; nilai tidak dikenal diperlakukan sebagai tanpa hak akses.
- **Aturan bisnis:** BR-103, BR-108, BR-109.
- **Penanganan error:** 403 → halaman "Akses ditolak" berisi tautan kembali ke dashboard; AJAX 403 → toast peringatan; kegagalan membaca role → fail-closed (tolak) dan catat.
- **Empty state:** Tidak berlaku. Menu kosong (mis. role tanpa menu tersedia) tidak mungkin karena setiap role minimal punya dashboard.
- **Loading state:** Pemeriksaan role tidak menampilkan layar tunggu terpisah.
- **Success state:** Pengguna hanya melihat menu/tombol sesuai role; aksi sah berjalan normal.
- **Failure state:** Halaman 403 dengan pesan jelas; tidak ada kebocoran informasi (tidak menyebut keberadaan data).
- **Edge case:** (a) URL dimanipulasi (mis. langsung ke `/pengguna` oleh Petugas) → 403; (b) ID objek diubah untuk mengakses objek di luar izin (IDOR) → ditolak; (c) pengguna memiliki dua tab dengan role berubah → pemeriksaan per permintaan; (d) endpoint GeoJSON peta harus menerapkan filter atribut sesuai role, bukan hanya UI; (e) endpoint unduhan laporan menerapkan hak akses yang sama.
- **Dependensi:** FR-AUTH-002, FR-AUTH-005, FR-USR-003, FR-USR-006 (TBD), FR-VAL-006, FR-RPT-004, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §3, §9, §1 (prinsip utama)
- **Diagram terkait:** [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md) · [uc-01-autentikasi](../11-diagrams/use-case/uc-01-autentikasi.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** pengguna ber-role Viewer, **When** mengirim permintaan langsung (tanpa UI) untuk menambah/mengubah/menghapus data infrastruktur, **Then** server menolak dengan 403 dan tidak ada data berubah.
  2. **Given** pengguna ber-role Petugas, **When** membuka halaman Pengguna atau Konfigurasi Sistem lewat URL langsung, **Then** sistem menampilkan 403 dan menu tersebut tidak muncul di navigasi.
  3. **Given** pengguna ber-role Admin, **When** membuka menu Pengguna, Konfigurasi, dan pengelolaan GI/Pembangkit/Transmisi, **Then** semua dapat diakses.
  4. **Given** Viewer membuka dashboard/peta, **When** halaman dirender, **Then** tidak ada tombol tambah/ubah/hapus pada halaman manapun.
  5. **Given** role pengguna diubah Admin, **When** pengguna membuat permintaan berikutnya, **Then** hak akses yang berlaku sesuai role baru (atau login ulang diwajibkan; keputusan TBD harus terdokumentasi).

---

## FR-AUTH-005 — Kebijakan Akses Viewer

- **Feature ID:** FR-AUTH-005
- **Nama:** Kebijakan akses Viewer
- **Deskripsi:** Menetapkan apakah role Viewer **wajib login** atau dapat mengakses mode baca terbatas tanpa login, serta atribut/laporan apa yang dapat dilihat Viewer. PDF menyatakan *"Kebijakan login Viewer ditetapkan kemudian"* (§5) dan *"Viewer membuka sistem dan login jika diwajibkan"* (§6.3). Fitur ini mendefinisikan **titik konfigurasi** agar keputusan PLN dapat diterapkan tanpa perombakan.
- **Tujuan bisnis:** Mengakomodasi keputusan PLN yang belum final tanpa menghambat pengembangan; memastikan data yang tidak boleh publik tidak bocor.
- **Peran pengguna:** Viewer (terdampak); keputusan oleh PLN; pengaturan oleh pengembang/Admin [TBD siapa berwenang].
- **Prasyarat:** Keputusan PLN atau nilai bawaan yang disepakati.
- **Pemicu:** Pengguna anonim mengakses halaman data; Viewer membuka sistem.
- **Alur utama (mode A — Viewer wajib login, rekomendasi bawaan [USULAN]):**
  1. Pengguna anonim mencoba membuka dashboard/peta.
  2. Sistem mengalihkan ke login.
  3. Viewer login (FR-AUTH-002) dan diarahkan ke Dashboard Viewer (FR-DASH-003).
  4. Viewer melihat peta/detail/laporan sesuai izin (FR-AUTH-004, FR-VAL-006).
- **Alur alternatif:**
  - **Mode B — akses publik baca-saja tanpa login [TBD]:** pengguna anonim diperlakukan sebagai Viewer terbatas; hanya data bertanda publik (FR-VAL-006) ditampilkan; tidak ada dashboard personal; laporan hanya yang dinyatakan publik.
  - **Mode C — hibrida [TBD]:** peta publik terbatas tanpa login, dashboard dan laporan lengkap setelah login.
  - A1: Kebijakan diubah saat ada pengguna anonim aktif → permintaan berikutnya mengikuti kebijakan baru.
- **Perilaku sistem yang diharapkan:** Kebijakan disimpan sebagai pengaturan terpusat dengan nilai bawaan Mode A [ASUMSI]; seluruh titik masuk (halaman, endpoint GeoJSON, unduhan) membaca kebijakan yang sama; di semua mode, Viewer tidak pernah melihat tombol pengelolaan [TERKONFIRMASI §3.3, §7.3]; atribut yang belum diputuskan boleh tampil kepada Viewer disembunyikan secara bawaan (*secure by default*) [ASUMSI].
- **Input:** Nilai kebijakan (mode), daftar atribut yang diizinkan untuk Viewer (dari FR-VAL-006).
- **Output:** Perilaku akses Viewer/anonim sesuai mode.
- **Aturan validasi:** Mode harus salah satu dari nilai sah; perubahan mode hanya oleh pihak berwenang dan dicatat audit.
- **Aturan bisnis:** BR-105, BR-108, BR-109.
- **Penanganan error:** Nilai kebijakan tidak valid/hilang → fallback ke Mode A (paling ketat) dan catat peringatan.
- **Empty state:** Tidak ada atribut yang diizinkan untuk Viewer → Viewer hanya melihat nama dan lokasi dasar [ASUMSI; TBD], atau pesan "belum ada informasi yang dapat ditampilkan".
- **Loading state:** Tidak berlaku khusus.
- **Success state:** Perilaku akses sesuai kebijakan terdokumentasi dan terverifikasi lewat uji akses anonim.
- **Failure state:** Anonim mencapai data di Mode A → dianggap cacat keamanan kritis.
- **Edge case:** (a) tautan berbagi peta oleh Viewer kepada pihak luar → tunduk pada mode (Mode A: diarahkan ke login); (b) Viewer login lalu mode berubah ke B → tetap sebagai Viewer; (c) API pihak ketiga tidak ada dalam cakupan PDF → tidak disediakan; (d) mesin pencari tidak boleh mengindeks halaman data (header/robots) [ASUMSI].
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-VAL-006, FR-RPT-004, FR-DASH-003, FR-MAP-006.
- **Prioritas:** P0 (TBD)
- **Sumber PDF:** §5, §6.3, §9, §12 ("Atribut yang boleh ditampilkan kepada Viewer")
- **TBD & rekomendasi:** *Alasan:* PLN belum menetapkan apakah Viewer wajib login dan atribut mana yang boleh dilihat (PDF §5, §9, §12). *Rekomendasi:* implementasikan **Mode A** sebagai default aman karena PDF menggambarkan "pengguna internal"; sediakan pengaturan mode sehingga Mode B/C dapat diaktifkan kemudian bila PLN memutuskan; ajukan keputusan ini sebagai pertanyaan terbuka kepada pembimbing/petugas PLN sebelum UAT.
- **Diagram terkait:** [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-01-autentikasi](../11-diagrams/use-case/uc-01-autentikasi.md)
- **Kriteria Penerimaan:**
  1. **Given** kebijakan Mode A aktif, **When** pengguna anonim membuka URL dashboard, peta, atau endpoint GeoJSON, **Then** sistem menolak/mengalihkan ke login dan tidak mengembalikan data infrastruktur.
  2. **Given** Viewer sudah login, **When** membuka dashboard, peta, dan detail objek, **Then** hanya atribut berstatus diizinkan yang tampil dan tidak ada tombol pengelolaan.
  3. **Given** nilai kebijakan hilang atau tidak valid, **When** halaman diakses anonim, **Then** sistem memperlakukannya sebagai Mode A.
  4. **Given** PLN memutuskan kebijakan berbeda, **When** nilai kebijakan diubah oleh pihak berwenang, **Then** perilaku berubah tanpa perubahan kode dan perubahan tercatat di audit log.
  5. **Given** keputusan PLN belum diterima, **When** rilis MVP dipersiapkan, **Then** keputusan sementara (Mode A) dicatat sebagai [ASUMSI] di daftar pertanyaan terbuka (OQ).
