# 03 — Aturan Penegakan RBAC (Role-Based Access Control)

> Bagian dari PRD ACEH POWER MAP (PT PLN (Persero) UID Aceh).
>
> Sumber kebenaran: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §1, §3, §5, §6, §7, §8, §9, §10, §12) · Kontrak & katalog FR: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) · Definisi peran: [01-roles.md](01-roles.md) · Matriks hak akses: [02-permission-matrix.md](02-permission-matrix.md) · Persyaratan API: [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md)
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan PDF · **[ASUMSI]** inferensi penulis PRD (wajib divalidasi) · **[TBD]** belum ditentukan (disertai alasan & rekomendasi).

---

## 1. Prinsip Penegakan RBAC Sisi Server (*Server-Side Enforcement*)

Prinsip dasar PDF §1 menegaskan bahwa *"hak akses setiap pengguna dibatasi sesuai perannya"*. Karena ACEH POWER MAP dibangun menggunakan **PHP Native** dan **MySQL** (PDF §2 **[TERKONFIRMASI]**) tanpa kerangka kerja *full-stack* yang menyediakan *middleware* bawaan, penegakan RBAC wajib mengikuti aturan ketat berikut:

| ID | Aturan | Label | Penjelasan Teknis & Operasional |
|---|---|---|---|
| **RBAC-01** | **Server adalah satu-satunya penegak otorisasi (*server-side enforcement*)** | [ASUMSI] berdasar PDF §1, §9 | Penyembunyian menu, tab, atau tombol pada antarmuka Bootstrap/JavaScript (mis. Dashboard Viewer tanpa tombol pengelolaan, PDF §7.3) **hanya merupakan pelengkap kenyamanan pengguna (*UI convenience*)**. Setiap permintaan halaman HTML, endpoint JSON/AJAX, endpoint GeoJSON peta, unggah/unduh dokumen, dan unduh/ekspor laporan wajib diperiksa di sisi server PHP sebelum mengakses data atau menjalankan aksi (`BR-108`, `API-P-01`). |
| **RBAC-02** | **Default-Deny & Fail-Closed** | [ASUMSI] | Seluruh aksi, rute, atau sumber daya yang tidak memiliki aturan izin eksplisit `"Ya"` untuk peran pemanggil **otomatis ditolak**. Apabila terjadi kegagalan pembacaan sesi, role, matriks izin, atau daftar putih visibilitas dari basis data, sistem wajib gagal-aman (*fail-closed* — menolak akses), tidak pernah meloloskan permintaan secara longgar (`API-P-02`). |
| **RBAC-03** | **Satu Penjaga Otorisasi Terpusat (PHP Native)** | [ASUMSI] | Seluruh titik masuk (*entry point* / *front controller* / pemanggil endpoint PHP) wajib melewati fungsi penjaga otorisasi tunggal (`EP-AUTH-05`) yang memeriksa secara berurutan: (1) mode pemeliharaan, (2) validitas sesi, (3) status aktif akun & role terbaru dari basis data, (4) izin `(role, sumber_daya, aksi)` pada matriks hak akses, dan (5) cakupan objek/penugasan (*object-level authorization*). |
| **RBAC-04** | **Pencegahan Akses Objek Langsung Tidak Sah (Anti-IDOR)** | [ASUMSI] | Setiap endpoint yang menerima pengenal objek (`id` GI, Pembangkit, Transmisi, dokumen, notifikasi, atau laporan) wajib memeriksa ulang hak akses & cakupan peran terhadap objek target di server — tidak boleh hanya memeriksa role di tingkat menu (`API-AZ-02`). |
| **RBAC-05** | **Perlindungan Operasi Tulis (Metode HTTP + CSRF)** | [ASUMSI] | Seluruh aksi pengubah status (tambah/ubah/arsip data, kelola pengguna, ubah konfigurasi, logout) wajib menggunakan metode tulis (`POST`/`PUT`/`PATCH`/`DELETE`) disertai verifikasi token CSRF sisi server, bukan tautan `GET` (`API-RQ-03`, `API-SC-03`). |
| **RBAC-06** | **Konsistensi Antarmuka (*Defense-in-Depth*)** | [TERKONFIRMASI] untuk Viewer (PDF §7.3); lintas peran [ASUMSI] | Antarmuka hanya merender menu navigasi, tombol aksi, dan kolom atribut yang diizinkan bagi peran pengguna saat itu, sesuai matriks [02-permission-matrix.md](02-permission-matrix.md) dan arsitektur navigasi [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md). |

---

## 2. Pemetaan Peran, Sesi, dan Kebijakan Akses

### 2.1 Model Peran dan Sesi

| ID | Aturan | Label | Rincian |
|---|---|---|---|
| **RBAC-07** | **Tiga Peran Tetap, Tepat Satu Peran per Akun** | 3 peran [TERKONFIRMASI] (PDF §3); 1 peran/akun [ASUMSI] | Hanya terdapat tiga peran resmi di seluruh sistem: **`Admin`**, **`Petugas`**, dan **`Viewer`** (`PERAN`). Setiap akun pada `PENGGUNA` memiliki tepat satu `peran_id` aktif (`BR-103`, `BR-802`). Pengunjung belum login (*anonim*) **bukan** peran terdaftar dan secara bawaan hanya dapat mengakses halaman Landing/Login (`FR-AUTH-001`, `FR-AUTH-002`). |
| **RBAC-08** | **Siklus Hidup Sesi Aman** | [ASUMSI] | Autentikasi menggunakan sesi sisi-server PHP dengan *cookie* ber-flag `HttpOnly`, `Secure` (di HTTPS), dan `SameSite` (`API-AUTH-02`). ID sesi **wajib diregenerasi** segera setelah login berhasil (`session_regenerate_id(true)`) untuk mencegah *session fixation*, dan dihancurkan penuh di server + dihapus cookienya saat logout (`FR-AUTH-003`). Header `Cache-Control: no-store` mencegah halaman terproteksi tampil lewat tombol Kembali browser pasca-logout. |
| **RBAC-09** | **Verifikasi Ulang Status Akun & Role per Permintaan** | [ASUMSI] | Sesi menyimpan `pengguna_id`, tetapi pada setiap permintaan terproteksi server memverifikasi ulang `aktif` dan `peran_id` aktual dari basis data `PENGGUNA` (atau *cache* terinvalidasi saat perubahan akun). Dengan demikian, nilai role pada sesi tidak pernah menjadi sumber kebenaran usang (`API-AZ-05`). |
| **RBAC-10** | **Routing Dashboard Sesuai Role** | [TERKONFIRMASI] (PDF §6, §7) | Setelah login sah, sistem mengarahkan otomatis: `Admin` → Dashboard Admin (`FR-DASH-001`), `Petugas` → Dashboard Petugas (`FR-DASH-002`), `Viewer` → Dashboard Viewer baca-saja (`FR-DASH-003`) via `FR-DASH-004`. Akses langsung ke rute dashboard milik role lain ditolak atau dialihkan sesuai kebijakan server. |
| **RBAC-11** | **Timeout Sesi, Percobaan Login Gagal, dan Sesi Paralel** | [TBD] | Durasi sesi tidak aktif (*idle timeout*), batas durasi absolut, ambang batas percobaan login gagal, serta izin login paralel dari dua perangkat dengan akun sama belum ditetapkan PDF (`BR-110`, `API-AUTH-05/10`). *Rekomendasi:* tetapkan nilai standar aman bersama PLN sebelum UAT dan simpan sebagai parameter terpusat (di luar formulir Admin bila terkait keamanan inti). |

### 2.2 Kebijakan Akses Viewer (`FR-AUTH-005`) **[TBD]**

- **Fakta PDF:** PDF §5 (*"Kebijakan login Viewer ditetapkan kemudian"*), PDF §6.3 (*"Viewer membuka sistem dan login jika diwajibkan"*).
- **Aturan RBAC-12 (Kebijakan Login Viewer):** Sistem menyediakan titik kendali kebijakan akses Viewer dengan tiga mode rancangan:
  - **Mode A — Wajib Login (rekomendasi bawaan MVP [ASUMSI]):** Seluruh endpoint dashboard, peta, GeoJSON, daftar/detail aset, dan laporan mewajibkan sesi terautentikasi. Pengunjung anonim hanya mengakses Landing/Login; akses ke halaman/API data menerima `401` / pengalihan ke login.
  - **Mode B — Publik Baca-Saja Tanpa Login [TBD]:** Pengunjung anonim diperlakukan sebagai konteks baca terbatas setara Viewer dengan *whitelist* atribut paling minimum (`FR-VAL-006`), tanpa tombol pengelolaan, dan tanpa hak unduh laporan.
  - **Mode C — Hibrida [TBD]:** Peta publik terbatas tanpa login; dashboard dan laporan mewajibkan login.
- **Aturan Fail-Closed:** Jika konfigurasi mode hilang atau tidak valid, server otomatis memperlakukannya sebagai **Mode A** (wajib login) (`FR-AUTH-005`).

### 2.3 Interaksi dengan Mode Pemeliharaan (`FR-CFG-006`) **[TBD]**

- **Aturan RBAC-13 (Mode Pemeliharaan):** Ketika mode pemeliharaan aktif (`BR-912`), penjaga permintaan terpusat menahan seluruh permintaan dari pengunjung anonim, `Viewer`, dan `Petugas` (termasuk sesi aktif mereka **[ASUMSI]**) dengan respons HTTP `503` (`LAYANAN_PEMELIHARAAN`) dan pesan pemberitahuan pemeliharaan. Hanya pengguna ber-role `Admin` yang tetap dapat login dan mengakses sistem agar mode pemeliharaan dapat dinonaktifkan kembali tanpa mengunci sistem (`fc-01-login-rbac`).

---

## 3. Penanganan Akses Tak Sah (`401` vs `403` + Pencatatan Audit)

Setiap kegagalan autentikasi atau otorisasi wajib dibedakan secara tepat antara **belum terautentikasi (`401`)** dan **tidak berwenang (`403`)**, serta wajib tercatat tanpa membocorkan informasi sensitif (`API-AZ-03`, `API-AZ-04`, `01-api-requirements.md` §8.2):

| Kondisi | Kode HTTP | Kode Logis | Perilaku Halaman HTML (SSR) | Perilaku Endpoint JSON / GeoJSON / AJAX | Pencatatan Audit (`FR-AUD-001`) |
|---|---|---|---|---|---|
| Belum login / cookie sesi tidak ada / sesi kedaluwarsa (`idle timeout`) | **`401 Unauthorized`** (atau redirect `302` ke Login pada HTML) | `TIDAK_TERAUTENTIKASI` | Alihkan ke halaman Login dengan pesan *"Sesi Anda telah berakhir, silakan masuk kembali"* dan simpan tujuan awal (jalur internal saja, cegah *open redirect*). | Kembalikan JSON HTTP `401` dengan kode `TIDAK_TERAUTENTIKASI`; klien mengarahkan ke halaman Login dengan peringatan sebelum kehilangan draf. | Tidak wajib untuk kunjungan anonim biasa; catat untuk sesi terinvalidasi paksa (nonaktif/reset sandi) [ASUMSI]. |
| Login gagal (identitas tidak ada atau sandi salah) | **`401 Unauthorized`** | `KREDENSIAL_SALAH` | Tetap di form login dengan **pesan generik identik** (`BR-106`, anti-enumerasi). | JSON HTTP `401` dengan pesan generik. | **Wajib catat** (`LOGIN_GAGAL`, identitas dicoba, waktu, IP — **dilarang mencatat sandi**, `BR-1104`). |
| Akun dinonaktifkan Admin (`aktif = false`) saat login atau pada sesi aktif | **`403 Forbidden`** (saat login/aksi); sesi aktif dihancurkan | `AKUN_NONAKTIF` | Hancurkan sesi & arahkan ke halaman Login dengan pesan *"Akun tidak dapat digunakan, hubungi Admin"*. | Hancurkan sesi & kembalikan JSON HTTP `403` `AKUN_NONAKTIF`. | **Wajib catat** percobaan akses akun nonaktif (`FR-AUD-001`). |
| Pengguna terautentikasi namun role tidak berhak atas fitur/menu/aksi (mis. Petugas ke `/pengguna` atau `/konfigurasi`; Viewer kirim `POST`/`PUT`/`DELETE` atau unduh laporan tanpa izin) | **`403 Forbidden`** | `TIDAK_BERHAK` | Tampilkan halaman ramah pengguna *"Akses ditolak"* dengan tautan kembali ke dashboard role masing-masing. | Kembalikan JSON HTTP `403` `TIDAK_BERHAK`; UI tampilkan notifikasi/toast peringatan. | **Wajib catat** (`AKSES_DITOLAK`: `pengguna_id`, role, sumber daya/endpoint logis, aksi, waktu) [ASUMSI]. |
| Petugas mencoba menulis objek di luar penugasannya (saat saklar `FR-USR-006` aktif) atau mencoba aksi hapus | **`403 Forbidden`** | `TIDAK_BERHAK` | Tampilkan pesan penolakan akses pada aksi terkait tanpa mengubah data. | Kembalikan JSON HTTP `403` `TIDAK_BERHAK`. | **Wajib catat** (`AKSES_DITOLAK` + `entitas` & `entitas_id`). |
| Permintaan tulis dengan token CSRF hilang/tidak valid | **`403 Forbidden`** | `TOKEN_TIDAK_VALID` | Tolak aksi dan minta muat ulang halaman/formulir. | JSON HTTP `403` `TOKEN_TIDAK_VALID`. | Catat sebagai anomali keamanan bila berulang [ASUMSI]. |
| Permintaan terhadap ID objek/dokumen yang tidak ada atau tidak boleh diketahui keberadaannya oleh pemanggil (mis. dokumen terlarang bagi Viewer, aset arsip diakses non-Admin) | **`404 Not Found`** (atau **`403`** konsisten tanpa detail keberadaan) | `TIDAK_DITEMUKAN` / `TIDAK_BERHAK` | Halaman *"Data tidak ditemukan"* / *"Akses ditolak"* tanpa mengungkap apakah ID tersebut ada di basis data. | JSON HTTP `404`/`403` tanpa membocorkan nama/atribut objek. | **Wajib catat** bila merupakan upaya akses dokumen/objek terlarang oleh akun terautentikasi (`FR-AUD-001`). |

> **Aturan RBAC-14 (Anti-Kebocoran Pesan Error):** Respons `401`, `403`, dan `404` tidak boleh menyebutkan nama tabel, kueri SQL, daftar peran yang seharusnya memiliki akses secara rinci bila tidak perlu, maupun nilai atribut dari objek yang ditolak (`API-AZ-03`, `API-RS-05`).

---

## 4. Aturan Perubahan Role, Penonaktifan Akun, dan Reset Sandi

Mengacu pada `FR-USR-003`, `FR-USR-004`, `FR-USR-005`, dan [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md):

| ID | Aturan | Label | Dampak pada Sesi & Sistem |
|---|---|---|---|
| **RBAC-15** | **Pemberlakuan Segera Perubahan Role** | [ASUMSI] (`BR-808`, `API-AZ-05`) | Ketika Admin mengubah role pengguna (`FR-USR-003`), perubahan **langsung berlaku pada permintaan HTTP berikutnya** tanpa menunggu pengguna logout (karena `RBAC-09` memverifikasi ulang role dari DB). Apabila role diturunkan kewenangannya (mis. `Admin` → `Petugas` atau `Petugas` → `Viewer`), seluruh halaman/aksi yang tidak lagi diizinkan langsung mengembalikan `403` (opsi alternatif: invalidasi paksa sesi agar pengguna login ulang — keputusan final **[TBD]**; rekomendasi: evaluasi ulang langsung per permintaan + regenerasi/invalidasi sesi pada penurunan hak). |
| **RBAC-16** | **Terminasi Segera Sesi Akun Nonaktif** | Aktif/nonaktif [TERKONFIRMASI] (PDF §8); dampak sesi [ASUMSI] (`BR-104`, `BR-807`) | Saat Admin menonaktifkan akun (`FR-USR-004`), pengguna langsung tidak dapat login lagi dan sesi aktifnya pada semua tab/perangkat **wajib dihentikan** pada permintaan server berikutnya (sesi dihancurkan + respons `403` `AKUN_NONAKTIF` / redirect ke login). Data infrastruktur dan riwayat audit yang pernah dibuat pengguna tersebut **tetap utuh**. |
| **RBAC-17** | **Proteksi Akun Sendiri & Admin Aktif Terakhir** | [ASUMSI] (`BR-810`) | Sistem **menolak** di sisi server setiap permintaan Admin untuk: (1) menonaktifkan akun dirinya sendiri, (2) menurunkan role akun dirinya sendiri dari `Admin`, atau (3) menonaktifkan/menurunkan role satu-satunya akun `Admin` aktif tersisa. Pengecekan jumlah Admin aktif dijalankan dalam transaksi MySQL terkunci (*row lock*) agar kebal terhadap *race condition* dua Admin yang bertindak bersamaan (`FR-USR-003`, `FR-USR-004`). |
| **RBAC-18** | **Larangan Hapus Permanen Akun** | [USULAN] (`BR-806`) | Tidak ada fitur hapus permanen pada modul Pengguna (`02-permission-matrix.md` §3.8). Penghentian akses hanya melalui penonaktifan akun guna menjaga keutuhan integritas referensial `AUDIT_LOG` dan keterlacakan riwayat aset. |
| **RBAC-19** | **Invalidasi Sesi Pasca-Reset Sandi** | [ASUMSI] (`FR-USR-005`) | Ketika Admin melakukan reset sandi (`FR-USR-005`), seluruh sesi aktif lama milik pengguna target diinvalidasi sehingga sesi dari kredensial lama tidak dapat diteruskan. Mekanisme distribusi sandi sementara & kewajiban ganti sandi saat login pertama berstatus **[TBD]** (`BR-809`). |

---

## 5. Aturan Penyaringan Atribut & Dokumen untuk Viewer (`FR-VAL-006`)

- **Fakta PDF:** PDF §3.3 (*"Memilih objek pada peta untuk melihat detail yang diizinkan"*), PDF §4.1 & §4.3 (*"dokumentasi pendukung jika diizinkan"*), PDF §9 (*"Lihat detail infrastruktur: Ya, sesuai izin"*), PDF §10 (*"Membatasi akses terhadap dokumen atau atribut yang tidak boleh dipublikasikan"*), PDF §12 (*"Atribut yang boleh ditampilkan kepada Viewer"*).
- **Status daftar atribut & dokumen final:** **[TBD]** menunggu konfirmasi PT PLN (Persero) UID Aceh.

### 5.1 Aturan Penegakan Penyaringan (`RBAC-20` s.d. `RBAC-23`)

| ID | Aturan | Label | Penegakan Teknis |
|---|---|---|---|
| **RBAC-20** | **Model Daftar Putih (*Whitelist Default-Deny*) di Server** | Arah kebijakan [TERKONFIRMASI]; model whitelist [ASUMSI] | Hanya atribut yang secara eksplisit ditandai `boleh_ditampilkan_viewer = true` yang boleh dikirimkan kepada Viewer. Atribut baru atau atribut yang belum ditetapkan otomatis **disembunyikan** (*secure by default*). |
| **RBAC-21** | **Berlaku Seragam di Semua Saluran Keluaran** | [ASUMSI] (`API-P-05`, `API-GJ-06`, `BR-1004`) | Penyaringan atribut Viewer **wajib dijalankan di lapisan server** sebelum membentuk respons pada **seluruh saluran**: (1) halaman detail objek (`FR-GI-002`, `FR-PBK-002`, `FR-TRM-002`), (2) tabel daftar & pencarian (`FR-GI-001`, `FR-PBK-001`, `FR-TRM-001`), (3) endpoint GeoJSON `Feature.properties` untuk peta & popup Leaflet (`FR-MAP-003`..`006`), (4) rekap & unduhan laporan (`FR-RPT-001`..`005`), dan (5) parameter filter/urut (Viewer tidak boleh memfilter/mengurutkan berdasarkan kolom tersembunyi untuk mencegah *inference attack*). Data terlarang **tidak boleh** ada di sumber HTML maupun payload JSON yang dikirim ke browser Viewer. |
| **RBAC-22** | **Proteksi Akses Berkas Dokumentasi Pendukung** | [ASUMSI] (`01-api-requirements.md` §12.2) | Berkas `DOKUMEN_PENDUKUNG` disimpan di luar *webroot* publik (atau diblokir akses langsungnya) dan **hanya** dilayani melalui endpoint server berotorisasi yang memeriksa role dan penanda `boleh_ditampilkan_viewer`. Viewer yang menebak URL/ID dokumen internal menerima `403`/`404` dan percobaan dicatat di `AUDIT_LOG`. |
| **RBAC-23** | **Aset Non-Publik / Menunggu Persetujuan / Arsip** | [ASUMSI] / [TBD] (`API-AZ-06`) | Objek berstatus arsip (*soft-delete*) dan objek berstatus *"Menunggu Persetujuan"* (jika `FR-VAL-008` aktif di Fase 2) **tidak pernah** dikembalikan dalam peta, daftar, pencarian, maupun laporan Viewer. |

### 5.2 Rekomendasi Himpunan Awal Atribut Viewer (**[TBD]** — selaras `02-permission-matrix.md` §4.3)

| Kategori | Rekomendasi Awal (Wajib Divalidasi PLN) | Status |
|---|---|---|
| **Usulan Diizinkan bagi Viewer** | Nama objek (GI / Pembangkit / Jalur Transmisi), jenis pembangkit, kabupaten/kota, koordinat/geometri sebagai visualisasi posisi pada peta, kategori tegangan, status operasional. | **[TBD]** (usulan PRD) |
| **Usulan Disembunyikan sampai Keputusan PLN** | Kode aset resmi, kapasitas/kapasitas terpasang, jumlah transformator/jumlah unit/jumlah sirkit, tahun operasi, panjang jalur (bila dianggap internal), seluruh `DOKUMEN_PENDUKUNG` (kecuali ditandai eksplisit boleh untuk Viewer), metadata `SUMBER_DATA` & catatan internal, serta penanda *"data belum lengkap/perlu diperiksa"* (`FR-VAL-007`). | **[TBD]** (default aman) |

---

## 6. Batasan *"Sesuai Tugas"* & *"Jika Diizinkan"* bagi Petugas **[TBD]**

- **Fakta PDF:** PDF §3.2 (*"Menambahkan data infrastruktur sesuai penugasan"*, *"Memperbarui atribut, lokasi, geometri, serta dokumentasi jika diizinkan"*, *"Melihat aktivitas pekerjaan dan laporan sesuai hak akses"*), PDF §9 (*Tambah data: "Ya, sesuai tugas"*; *Edit data: "Ya, sesuai tugas"*).
- **Alasan TBD:** PDF belum mendefinisikan dimensi penugasan (kelompok infrastruktur, kabupaten/kota, gabungan, atau per objek), siapa penetapnya, dan batasan sub-izin lokasi/geometri/dokumentasi.

| ID | Aturan | Label | Rincian & Rekomendasi |
|---|---|---|---|
| **RBAC-24** | **Model Penugasan `PENUGASAN_PETUGAS` + Saklar Pembatasan** | [TBD] (`FR-USR-006`, `BR-811`) | Sediakan entitas `PENUGASAN_PETUGAS` yang dikelola Admin (`FR-USR-006`) berbasis dimensi rekomendasi **gabungan (Kelompok Infrastruktur × Kabupaten/Kota)** disertai **saklar pembatasan penugasan**: <br>• **Default MVP (saklar nonaktif) [ASUMSI]:** Petugas aktif dapat menambah dan mengubah data pada ketiga kelompok infrastruktur di seluruh Aceh agar sistem langsung operasional sambil menunggu penetapan penugasan PLN.<br>• **Saat saklar aktif:** Petugas **hanya** dapat menambah/mengubah objek yang cocok dengan entri penugasannya. Petugas tanpa penugasan berlaku ***default-deny*** (hanya baca, seluruh tulis ditolak `403`). |
| **RBAC-25** | **Evaluasi Sub-Izin *"Jika Diizinkan"* (Lokasi, Geometri, Dokumentasi)** | [TBD] (`02-permission-matrix.md` §3.4–§3.6) | Pembaruan koordinat titik (`FR-GI-007`, `FR-PBK-007`), geometri jalur GeoJSON (`FR-TRM-005`), dan unggah/hapus dokumentasi (`FR-GI-006`, `FR-PBK-006`, `FR-TRM-007`) mengikuti cakupan penugasan Petugas (`RBAC-24`), dan dapat dilengkapi penanda sub-izin opsional pada `FR-USR-006` jika PLN menginginkan pemisahan antara edit atribut teks vs edit geometri/dokumen. |
| **RBAC-26** | **Pemisahan Akses Baca vs Akses Tulis Petugas** | [USULAN] / [ASUMSI] | PDF §3.2 menyatakan *"Melihat data infrastruktur dan peta"* tanpa kualifikator tugas; oleh karena itu secara bawaan Petugas tetap dapat **melihat** peta dan daftar infrastruktur seluruh Aceh, sementara pembatasan *"sesuai tugas"* diterapkan ketat pada **operasi tulis** (`Create`/`Update`) dan ringkasan aset kelolaan di `FR-DASH-002` (kecuali PLN kelak memutuskan membatasi baca juga). |
| **RBAC-27** | **Interaksi dengan Persetujuan Perubahan Admin (`FR-VAL-008`, P2)** | [TBD] (PDF §6.2, §11.2, §12) | Default MVP: fitur persetujuan nonaktif (perubahan Petugas langsung tersimpan dan tercatat di `AUDIT_LOG`) **[ASUMSI]**. Bila PLN mengaktifkan `FR-VAL-008` pada Fase 2: operasi `Create`/`Update` Petugas disimpan ke `PERMINTAAN_PERUBAHAN` berstatus *"Menunggu Persetujuan"* dan tidak langsung tampil ke Viewer; hanya Admin yang berwenang menyetujui/menolak (perubahan Admin sendiri otomatis disetujui tanpa persetujuan orang lain **[ASUMSI]**). |

---

## 7. Batasan *"Hapus Permanen: Terbatas"* (Admin) & *"Tidak Disarankan"* (Petugas) **[TBD]**

- **Fakta PDF:** PDF §9 (*Hapus permanen: Admin = "Terbatas", Petugas = "Tidak disarankan", Viewer = "Tidak"*).
- **Alasan TBD:** PDF tidak merinci syarat pembatasan hapus Admin maupun apakah *"Tidak disarankan"* bagi Petugas berarti dilarang atau diperbolehkan dengan peringatan. Mengingat aset saling berelasi (mis. Transmisi merujuk GI asal/tujuan) dan menjadi dasar Peta WebGIS, penghapusan fisik langsung berisiko tinggi.

| ID | Aturan | Label | Rincian & Rekomendasi (selaras `02-permission-matrix.md` §4.4) |
|---|---|---|---|
| **RBAC-28** | **Definisi Operasional "Terbatas" untuk Admin** | [TBD] (rekomendasi PRD) | Lima syarat pembatasan penegakan hapus bagi Admin pada `FR-GI-005`, `FR-PBK-005`, `FR-TRM-006`:<br>1. **Eksklusif Admin:** hanya akun `Admin` aktif yang dapat memicu aksi hapus.<br>2. **Default = Arsip (*Soft-Delete*):** data diberi stempel `dihapus_pada`, tidak tampil di peta/daftar/laporan standar, namun tetap tersimpan di basis data dan jejak audit.<br>3. **Proteksi Integritas Relasi:** ditolak di server (`409` `MASIH_DIGUNAKAN`) bila objek masih direferensikan data aktif lain (mis. Gardu Induk yang masih menjadi GI asal/tujuan jalur Transmisi aktif) sampai relasi diperbarui.<br>4. **Konfirmasi + Alasan + Audit:** wajib dialog konfirmasi eksplisit disertai **alasan penghapusan tertulis**, dicatat atomik ke `AUDIT_LOG` (`FR-AUD-001`).<br>5. **Tanpa *Purge* di UI MVP:** hapus permanen fisik (*hard delete / purge*) **tidak disediakan di antarmuka MVP**; jika PLN memerlukannya kemudian, hanya diizinkan atas data berstatus arsip dengan konfirmasi ganda dan hak khusus. |
| **RBAC-29** | **Definisi Operasional "Tidak Disarankan" untuk Petugas** | [TBD] (rekomendasi PRD) | Pada MVP, **"Tidak disarankan" ditegakkan sebagai `Tidak` (ditolak)**: tombol hapus tidak ditampilkan kepada Petugas dan endpoint hapus menolak permintaan Petugas dengan HTTP `403` + pencatatan `AUDIT_LOG`. Jalur alternatif sah bagi Petugas: menandai data sebagai *"perlu diperiksa"* (`FR-VAL-007`) atau, bila persetujuan aktif di Fase 2 (`FR-VAL-008`), mengajukan usulan penghapusan untuk ditinjau Admin. |
| **RBAC-30** | **Larangan Mutlak Hapus bagi Viewer** | [TERKONFIRMASI] (PDF §3.3, §9) | Viewer tidak pernah melihat tombol hapus dan setiap permintaan hapus ditolak server dengan HTTP `403` + audit log. |

---

## 8. Aturan RBAC Khusus Modul Administratif, Laporan, dan Audit

| ID | Cakupan | Aturan | Label |
|---|---|---|---|
| **RBAC-31** | **Konfigurasi Sistem (`FR-CFG-001`..`006`)** | Hanya peran `Admin` yang dapat melihat dan mengubah konfigurasi aplikasi (PDF §8, §9 **[TERKONFIRMASI]**). Wewenang final siapa di antara Admin yang berhak mengubah konfigurasi = **[TBD]** (PDF §12); rekomendasi MVP: semua Admin aktif dengan audit penuh nilai lama/baru, dirancang agar sub-hak konfigurasi dapat ditambahkan tanpa menambah peran baru (`BR-902`). | Akses Admin [TERKONFIRMASI]; sub-hak [TBD] |
| **RBAC-32** | **Larangan Mutlak Pengaturan Teknis (`FR-CFG-007`)** | Tidak ada satu pun peran — termasuk `Admin` — yang memiliki formulir, menu, atau endpoint aplikasi untuk melihat/mengubah koneksi database, password server, kunci rahasia (*secret key*), maupun keamanan server (`BR-903`). Permintaan terhadap kunci di luar daftar putih `PENGATURAN` ditolak server dan dicatat di `AUDIT_LOG`. | [TERKONFIRMASI] (PDF §8) |
| **RBAC-33** | **Kontrol Akses Laporan (`FR-RPT-004`)** | Akses laporan ditegakkan di server memakai matriks `jenis laporan × peran` (*Tidak Tampil* / *Lihat* / *Lihat + Unduh*) **[TBD]**. Default MVP **[ASUMSI]**: Admin = *Lihat + Unduh* semua; Petugas = *Lihat + Unduh* laporan data infrastruktur; Viewer = *Lihat* rekap ringkas tanpa unduh dan tetap disaring `FR-VAL-006` (`BR-1003`, `BR-1004`). | [TBD] / [ASUMSI] (PDF §9) |
| **RBAC-34** | **Kontrol Akses & Imutabilitas Audit Log (`FR-AUD`)** | Aktivitas terbaru (`FR-AUD-002`) hanya untuk Admin (seluruh sistem) dan Petugas (aktivitas pekerjaan sendiri **[TBD]**); Audit Log Lengkap (`FR-AUD-003`, P2) hanya untuk Admin; Viewer ditolak (`403`) pada seluruh endpoint audit & notifikasi (`FR-AUD-004`, P3). Seluruh peran — termasuk Admin — **dilarang mengubah atau menghapus** entri `AUDIT_LOG` (*append-only*, `BR-1103`). | Admin [TERKONFIRMASI]; Petugas [TBD]; *append-only* & Viewer [ASUMSI] |

---

## 9. Matriks Keterkaitan Aturan RBAC dengan FR, BR, API, dan Diagram

| ID RBAC | Ringkasan Aturan | Status | FR Terkait | BR Terkait | Kode Error API | Diagram Terkait |
|---|---|---|---|---|---|---|
| **RBAC-01..06** | *Server-side enforcement*, *default-deny/fail-closed*, penjaga tunggal PHP Native, anti-IDOR, CSRF, *defense-in-depth* UI | [ASUMSI] / [TERKONFIRMASI] | `FR-AUTH-004`, seluruh modul FR | `BR-108`, `BR-109` | `TIDAK_BERHAK` (403), `TOKEN_TIDAK_VALID` (403) | [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md) |
| **RBAC-07..11** | 3 peran (1 peran/akun), sesi aman, verifikasi ulang DB per request, routing dashboard, kebijakan sesi | [TERKONFIRMASI] / [ASUMSI] / [TBD] | `FR-AUTH-002`, `FR-AUTH-003`, `FR-DASH-004`, `FR-USR-003` | `BR-102`, `BR-103`, `BR-110`, `BR-802` | `TIDAK_TERAUTENTIKASI` (401), `KREDENSIAL_SALAH` (401) | [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [sequence-01-login](../11-diagrams/uml-lain/sequence-01-login.md), [uc-01-autentikasi](../11-diagrams/use-case/uc-01-autentikasi.md) |
| **RBAC-12** | Kebijakan login Viewer (Mode A wajib login / B / C + *fail-closed* Mode A) | [TBD] | `FR-AUTH-001`, `FR-AUTH-005` | `BR-105` | `TIDAK_TERAUTENTIKASI` (401) | [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [uc-01-autentikasi](../11-diagrams/use-case/uc-01-autentikasi.md) |
| **RBAC-13** | Pembatasan akses saat Mode Pemeliharaan aktif (Admin tetap dapat masuk) | [TBD] | `FR-CFG-006`, `FR-AUTH-001`, `FR-AUTH-002` | `BR-912` | `LAYANAN_PEMELIHARAAN` (503) | [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) |
| **RBAC-14** | Penanganan `401` vs `403` vs `404`, anti-kebocoran pesan, pencatatan audit | [ASUMSI] | `FR-AUTH-004`, `FR-AUD-001` | `BR-106`, `BR-108`, `BR-1101`, `BR-1104` | `401`, `403`, `404` | [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) |
| **RBAC-15..19** | Perubahan role segera berlaku, terminasi sesi akun nonaktif, proteksi akun sendiri & Admin terakhir, tanpa hapus akun permanen, invalidasi sesi reset sandi | [TERKONFIRMASI] / [ASUMSI] / [TBD] | `FR-USR-003`, `FR-USR-004`, `FR-USR-005`, `FR-AUTH-003`, `FR-AUD-001` | `BR-104`, `BR-806`, `BR-807`, `BR-808`, `BR-809`, `BR-810`, `BR-812` | `AKUN_NONAKTIF` (403), `TIDAK_BERHAK` (403), `VALIDASI_GAGAL` (422) | [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md), [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) |
| **RBAC-20..23** | Penyaringan atribut & dokumen Viewer (*whitelist default-deny*) pada detail, tabel, GeoJSON, laporan, dan endpoint dokumen | [TERKONFIRMASI] arah; daftar [TBD] | `FR-VAL-006`, `FR-MAP-003`..`006`, `FR-GI-001/002/006`, `FR-PBK-001/002/006`, `FR-TRM-001/002/007`, `FR-RPT-001`..`005` | `BR-1004` | `TIDAK_BERHAK` (403), `TIDAK_DITEMUKAN` (404) | [fc-04-tampil-peta-detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md), [uc-03-peta-webgis](../11-diagrams/use-case/uc-03-peta-webgis.md) |
| **RBAC-24..27** | Batasan *"sesuai tugas"* & *"jika diizinkan"* Petugas (`PENUGASAN_PETUGAS` + saklar) serta interaksi persetujuan P2 | [TBD] | `FR-USR-006`, `FR-GI-003/004/006/007`, `FR-PBK-003/004/006/007`, `FR-TRM-003/004/005/007`, `FR-VAL-008` | `BR-811` | `TIDAK_BERHAK` (403) | [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md), [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md), [state-02-status-verifikasi-data](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) |
| **RBAC-28..30** | Batasan *"Hapus permanen: Terbatas"* (Admin = arsip + relasi + alasan + tanpa *purge* MVP), *"Tidak disarankan"* Petugas (= ditolak MVP), larangan Viewer | Admin/Petugas [TBD]; Viewer [TERKONFIRMASI] | `FR-GI-005`, `FR-PBK-005`, `FR-TRM-006`, `FR-VAL-007`, `FR-AUD-001` | — | `TIDAK_BERHAK` (403), `MASIH_DIGUNAKAN` (409) | [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md), [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md) |
| **RBAC-31..32** | Konfigurasi Sistem khusus Admin & pengecualian mutlak pengaturan teknis (DB, password server, secret key, keamanan server) | [TERKONFIRMASI] (PDF §8); sub-hak [TBD] | `FR-CFG-001`..`007`, `FR-AUD-001` | `BR-111`, `BR-901`, `BR-902`, `BR-903`, `BR-913` | `TIDAK_BERHAK` (403), `VALIDASI_GAGAL` (422) | [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md), [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) |
| **RBAC-33** | Kontrol akses laporan (`jenis laporan × peran`) & penyaringan kolom unduh/ekspor | [TBD] / [ASUMSI] | `FR-RPT-001`..`005`, `FR-CFG-005`, `FR-VAL-006` | `BR-1002`, `BR-1003`, `BR-1004`, `BR-1008` | `TIDAK_BERHAK` (403) | [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md), [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md) |
| **RBAC-34** | Pemisahan visibilitas aktivitas/audit/notifikasi & imutabilitas *append-only* `AUDIT_LOG` | Admin [TERKONFIRMASI]; Petugas [TBD]; *append-only* [ASUMSI] | `FR-AUD-001`..`004`, `FR-DASH-001`..`003` | `BR-1101`, `BR-1102`, `BR-1103`, `BR-1106` | `TIDAK_BERHAK` (403) | [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md), [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md) |

---

## 10. Checklist Verifikasi Penegakan RBAC (untuk Pengujian & UAT)

Pengujian keamanan & penerimaan (lihat modul pengujian `TC-AUTH` / `TC-USR` / `TC-CFG` / `TC-RPT` / `TC-AUD`) wajib memverifikasi minimal skenario berikut:

1. **Bypass UI:** Mengirim permintaan `POST`/`PUT`/`DELETE` langsung (mis. via cURL/Postman menggunakan cookie sesi `Viewer` atau `Petugas`) ke endpoint CRUD aset, Pengguna, Konfigurasi, dan Unduh Laporan → server wajib menolak (`403`) dan mencatat di `AUDIT_LOG`.
2. **Kebocoran Atribut Viewer:** Memeriksa mentah (*raw response*) HTML halaman detail, JSON daftar, GeoJSON peta (`Feature.properties`), dan respons laporan saat diakses oleh `Viewer` → tidak ada satu pun atribut di luar daftar putih `FR-VAL-006`.
3. **Akses Berkas Dokumen Langsung:** Mencoba membuka dokumen internal milik sebuah aset sebagai `Viewer` atau anonim → server menolak (`403`/`404`), dan berkas tidak dapat diunduh lewat jalur statis webroot.
4. **Sesi Dinamis:** Mengubah role `Petugas` → `Viewer` dan menonaktifkan akun aktif oleh `Admin` sementara sesi pengguna target terbuka → permintaan berikutnya segera mengikuti role baru / ditolak & sesi hancur.
5. **Proteksi Sistem Terkunci:** `Admin` mencoba menonaktifkan/menurunkan role dirinya sendiri atau `Admin` aktif terakhir → ditolak server (`BR-810`).
6. **Batas Pengaturan Teknis:** Tidak ada formulir maupun endpoint web bagi `Admin` untuk membaca/mengubah koneksi DB, password server, kunci rahasia, atau keamanan server (`FR-CFG-007`, `BR-903`).
7. **Imutabilitas Audit Log:** Tidak ada cara bagi peran mana pun (termasuk `Admin`) untuk mengubah atau menghapus entri `AUDIT_LOG` melalui aplikasi (`BR-1103`).
