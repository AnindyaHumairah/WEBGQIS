# FR-RPT — Laporan dan Ekspor Data Infrastruktur

> Modul: **FR-RPT** · Sumber utama: [PDF §3 (Target Pengguna), §5 (Halaman Laporan), §7 (Dashboard), §8 (Kelompok Laporan), §9 (Hak Akses), §11.1–§11.2 (Ruang Lingkup), §12 (Standar Format Laporan)](../00-analisis/sumber-konsep-pdf.txt) · Prefiks aturan bisnis: **BR-10xx**
>
> Konvensi kontrak, katalog FR, dan entitas: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) · Matriks hak akses: [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) · Aturan RBAC: [03-rbac-rules.md](../02-roles-permissions/03-rbac-rules.md)
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan PDF · **[ASUMSI]** inferensi penulis PRD (wajib divalidasi) · **[TBD]** belum ditentukan (disertai alasan & rekomendasi).

---

## 1. Ringkasan Modul

Modul **Laporan (FR-RPT)** menyediakan halaman **Laporan** (PDF §5: *"Rekap dan unduh data sesuai hak akses"*) untuk menyajikan ringkasan, tabel rekap, penyaringan, serta pengunduhan/ekspor data tiga kelompok infrastruktur kelistrikan Aceh: **Gardu Induk**, **Pembangkit**, dan **Jaringan Transmisi**. Pada Fokus Versi Pertama (PDF §11.1), modul ini mencakup rekap laporan dasar, filter, unduh data, serta penegakan kontrol akses per role (`FR-RPT-001` s.d. `FR-RPT-004`). Pada Pengembangan Bertahap (PDF §11.2), kemampuan diperluas dengan **ekspor laporan berdasar pilihan periode dan kategori** (`FR-RPT-005`, P2).

Seluruh tampilan dan berkas unduhan laporan terikat ketat pada prinsip otorisasi peran (PDF §9: Admin = *Ya*, Petugas = *Sesuai izin*, Viewer = *Sesuai izin*) serta pembatasan atribut yang tidak boleh dipublikasikan kepada Viewer (`FR-VAL-006`, PDF §10 & §12). Daftar jenis laporan resmi, format berkas unduhan, dan standar tata letak laporan PT PLN (Persero) UID Aceh masih berstatus **[TBD]** menunggu konfirmasi pihak PLN (PDF §12).

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-RPT-1 | Menyajikan rekap data infrastruktur kelistrikan Aceh (GI, Pembangkit, Transmisi) yang terstruktur, konsisten, dan bersumber jelas dari data terkini. | [TERKONFIRMASI] prinsip & fungsi laporan (PDF §1, §5) |
| T-RPT-2 | Memudahkan pengguna menyaring rekap berdasarkan kelompok infrastruktur, kabupaten/kota, jenis, kategori tegangan, dan status operasional. | [USULAN] / [ASUMSI] (PDF §5, §8, §11.1) |
| T-RPT-3 | Menegakkan hak akses laporan per peran (*Admin / Petugas / Viewer*) dan penyaringan atribut Viewer di sisi server baik pada layar maupun berkas unduhan. | Arah kebijakan [TERKONFIRMASI] (PDF §9, §10); skema izin & atribut [TBD] |
| T-RPT-4 | Menyediakan kemampuan unduh dan ekspor laporan (termasuk pilihan periode dan kategori pada Fase 2) dengan jejak audit yang dapat dipertanggungjawabkan. | Unduh [TERKONFIRMASI] (PDF §5); ekspor periode [USULAN] (PDF §11.2); format [TBD] (PDF §12) |

---

## 3. Daftar FR

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-RPT-001 | Rekap laporan infrastruktur | P0 | §5, §7, §11.1 | Tampilan ringkasan agregat dan tabel rekap data GI, Pembangkit, dan Transmisi |
| FR-RPT-002 | Filter laporan | P1 | §5, §8, §11.1 | Penyaringan rekap berdasarkan kelompok aset, wilayah, kategori, dan status |
| FR-RPT-003 | Unduh data laporan (format TBD) | P1 | §5, §11.1, §12 | Pengunduhan hasil rekap sesuai filter dan hak akses peran |
| FR-RPT-004 | Kontrol akses laporan per role | P0 | §3.2, §3.3, §5, §9, §10 | Penegakan server-side atas laporan apa yang boleh dilihat/diunduh dan atribut apa yang disaring per role |
| FR-RPT-005 | Ekspor dengan pilihan periode & kategori | P2 | §8, §11.2, §12 | Ekspor terkurasi berdasarkan rentang periode dan multi-kategori pada Fase 2 |

---

## 4. Tabel Hak Akses Modul

Mengacu 100% pada [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) §3.10 & §4.7 serta PDF §9 (*Laporan: Admin = Ya, Petugas = Sesuai izin, Viewer = Sesuai izin*):

| Fitur / Aksi | Admin | Petugas | Viewer | Label & Catatan |
|---|---|---|---|---|
| Lihat rekap laporan (`FR-RPT-001`) | Ya | Sesuai izin | Sesuai izin | Admin [USULAN]; Petugas & Viewer [TBD] — default MVP [ASUMSI]: Viewer lihat rekap ringkas dengan atribut yang diizinkan (`FR-VAL-006`) |
| Terapkan filter laporan (`FR-RPT-002`) | Ya | Sesuai izin | Sesuai izin | Filter hanya menampilkan pilihan/kolom yang diizinkan bagi peran pemanggil |
| Unduh data laporan (`FR-RPT-003`) | Ya | Sesuai izin | Tidak (default) | [TBD] PDF §3.3 Viewer hanya *"melihat laporan yang tersedia"*; unduh Viewer nonaktif secara bawaan sampai PLN memutuskan |
| Ekspor periode & kategori (`FR-RPT-005`, P2) | Ya | Sesuai izin | Tidak (default) | [TBD] mengikuti izin unduh pada `FR-RPT-004` |
| Kelola izin & konfigurasi laporan | Ya (via `FR-CFG-005`) | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9 |

---

## 5. Aturan Bisnis Modul (BR-10xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-1001 | Data yang masuk dalam rekap dan unduhan laporan standar hanya mencakup data infrastruktur berstatus aktif (tidak termasuk data berstatus arsip/*soft-delete*, maupun data berstatus *"Menunggu Persetujuan"* jika `FR-VAL-008` aktif di Fase 2). | [ASUMSI] | PDF §10, §11.2 |
| BR-1002 | Matriks hak akses laporan mengikuti rancangan awal PDF §9: Admin memiliki akses penuh **[USULAN]**; akses Petugas dan Viewer bersifat **"Sesuai izin"** **[TBD]** menunggu konfirmasi PLN (PDF §3.2, §3.3, §5, §9). | [USULAN] & [TBD] | PDF §9; `02-permission-matrix.md` §4.7 |
| BR-1003 | Rekomendasi model izin laporan: matriks **`jenis laporan × peran`** dengan tiga tingkat — *Tidak Tampil*, *Lihat*, atau *Lihat + Unduh* (**[TBD]**). Nilai bawaan MVP **[ASUMSI]**: Admin = *Lihat + Unduh* semua laporan; Petugas = *Lihat + Unduh* laporan data infrastruktur (sesuai cakupan bila penugasan aktif); Viewer = *Lihat* rekap ringkas saja (*tanpa unduh*). | [TBD] / [ASUMSI] | `02-permission-matrix.md` §4.7 |
| BR-1004 | Penyaringan atribut dan dokumen untuk Viewer (`FR-VAL-006`) berlaku seragam pada tampilan tabel laporan, agregat, dan berkas unduhan/ekspor; kolom yang tidak masuk daftar putih Viewer tidak pernah dikirim oleh server. | Arah kebijakan [TERKONFIRMASI]; daftar atribut [TBD] | PDF §10, §12 |
| BR-1005 | Seluruh parameter filter dan periode divalidasi di sisi server: nilai wilayah/kategori/status harus merujuk data referensi sah dan rentang tanggal harus logis (`tanggal_mulai <= tanggal_selesai`). | [ASUMSI] | `fc-05-laporan` |
| BR-1006 | Format berkas unduhan (`FR-RPT-003`) dan ekspor (`FR-RPT-005`) — seperti CSV, Excel (`.xlsx`), atau PDF — serta standar kop/judul resmi PT PLN (Persero) UID Aceh berstatus **[TBD]** (PDF §12). Rekomendasi MVP: dukung CSV (UTF-8) dan/atau XLSX terlebih dahulu dengan arsitektur generator format yang mudah ditambah PDF setelah format PLN diterima. | [TBD] | PDF §5, §11.2, §12 |
| BR-1007 | Setiap tampilan rekap dan berkas hasil unduh/ekspor wajib menyertakan metadata konteks: judul laporan, instansi (*PT PLN (Persero) UID Aceh*), waktu pembuatan (WIB [ASUMSI]), serta ringkasan filter/periode yang aktif agar informasi bersumber jelas. | [ASUMSI] | PDF §1 (*informasi bersumber jelas*) |
| BR-1008 | Setiap operasi pengunduhan (`FR-RPT-003`) dan ekspor (`FR-RPT-005`) laporan wajib dicatat di `AUDIT_LOG` (`FR-AUD-001`) mencakup pelaku, waktu, jenis laporan, parameter filter/periode, format berkas, dan jumlah baris. | [ASUMSI] | PDF §6.1; `fc-05-laporan` |
| BR-1009 | Berkas unduhan/ekspor berbentuk lembar kerja (CSV/Excel) wajib menerapkan pencegahan injeksi formula (*CSV/Formula Injection*) dengan menetralkan sel teks yang diawali `=`, `+`, `-`, `@`, atau tab. | [ASUMSI] | Praktik keamanan web |
| BR-1010 | Definisi acuan tanggal pada filter/ekspor periode (`FR-RPT-005`, P2) — apakah merujuk `diperbarui_pada`, tanggal sumber data (`SUMBER_DATA.tanggal_data`), atau `tahun_operasi` (Pembangkit) — berstatus **[TBD]**. Rekomendasi default: `diperbarui_pada` dengan keterangan eksplisit pada antarmuka dan berkas ekspor. | [TBD] | PDF §8, §11.2 |

---

## FR-RPT-001 — Rekap Laporan Infrastruktur

- **Feature ID:** FR-RPT-001
- **Nama:** Rekap laporan infrastruktur
- **Deskripsi:** Menyediakan halaman rekap data infrastruktur kelistrikan Aceh yang menampilkan ringkasan agregat (jumlah Gardu Induk, Pembangkit, Jaringan Transmisi, serta distribusi menurut kabupaten/kota, jenis pembangkit, kategori tegangan, dan status aset) dan tabel daftar terstruktur per kelompok infrastruktur sesuai hak akses peran pengguna.
- **Tujuan bisnis:** Memberikan pandangan terpadu dan akurat bagi pimpinan, Admin, Petugas, serta Viewer yang berwenang untuk memantau profil aset kelistrikan Aceh secara cepat tanpa harus memeriksa objek satu per satu di peta (PDF §1, §5).
- **Peran pengguna:** Admin (penuh); Petugas & Viewer (sesuai izin laporan `FR-RPT-004`).
- **Prasyarat:** Pengguna terautentikasi (atau mengikuti kebijakan Viewer `FR-AUTH-005` **[TBD]**) dan lolos pemeriksaan izin laporan (`FR-RPT-004`).
- **Pemicu:** Pengguna memilih menu **Laporan** pada bilah navigasi atau pintasan laporan dari Dashboard (`FR-DASH-001`..`003`).
- **Alur utama:**
  1. Pengguna membuka menu **Laporan**.
  2. Sistem memverifikasi sesi, role, dan izin jenis laporan di sisi server (`FR-RPT-004`).
  3. Sistem menampilkan daftar jenis laporan yang diizinkan bagi peran pengguna (rekomendasi awal: Rekap Ringkasan Gabungan, Rekap Gardu Induk, Rekap Pembangkit, Rekap Jaringan Transmisi **[ASUMSI]**; daftar final **[TBD]**).
  4. Pengguna memilih salah satu jenis laporan (atau langsung melihat rekap bawaan).
  5. Sistem menjalankan kueri agregat dan daftar data aktif dari basis data MySQL (`GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI` beserta relasi referensi), menerapkan penyaringan atribut per role (BR-1004), dan menerapkan konfigurasi judul/kolom dari `FR-CFG-005` (jika sudah dikonfigurasi pada P2).
  6. Sistem menampilkan kartu ringkasan agregat, metadata waktu pembaruan/pembuatan laporan (BR-1007), serta tabel rekap terpaginasi.
- **Alur alternatif:**
  - A1: Peran pengguna tidak memiliki izin pada satu pun jenis laporan → server menolak dengan HTTP `403` dan mencatat di `AUDIT_LOG` (`fc-05-laporan`).
  - A2: Belum ada data infrastruktur pada kelompok/filter yang dipilih → tampilkan *empty state* tanpa galat.
  - A3: Pengguna ber-role Petugas dan saklar penugasan aktif (`FR-USR-006`) → cakupan data rekap dapat dibatasi pada wilayah/kelompok penugasan atau tetap seluruh data baca (mengikuti keputusan PLN **[TBD]**; rekomendasi default: baca seluruh data Aceh karena PDF §3.2 menyatakan *"Melihat data infrastruktur dan peta"* tanpa kualifikator tugas **[ASUMSI]**).
- **Perilaku sistem:** Seluruh perhitungan agregat (jumlah aset, total panjang jalur transmisi bila tersedia, sebaran per kabupaten/kota) dilakukan di sisi server dari data sumber yang sama dengan Peta WebGIS dan Dashboard agar tidak terjadi selisih angka; kolom atribut yang bersifat *"jika tersedia"* (PDF §4) menampilkan tanda `-` atau *"Belum diisi"* bila kosong; tabel mendukung pengurutan kolom sah dan paginasi responsif (Bootstrap 5.3).
- **Input:** `jenis_laporan`, parameter paginasi (`halaman`, `ukuran_halaman`), parameter urutan (`urut_kolom`, `arah_urut`).
- **Output:** Ringkasan agregat, tabel rekap infrastruktur terpaginasi, metadata laporan (judul, instansi, tanggal/waktu tampil).
- **Aturan validasi:** `jenis_laporan` wajib termasuk daftar jenis laporan sah yang diizinkan bagi peran pemanggil; `urut_kolom` dari daftar putih kolom yang diizinkan bagi peran tersebut; parameter paginasi bilangan bulat positif dalam batas wajar.
- **Aturan bisnis:** BR-1001, BR-1002, BR-1003, BR-1004, BR-1007.
- **Penanganan error:** Jenis laporan tidak valid/tidak diizinkan → HTTP `403`/`404`; kegagalan kueri/timeout DB → pesan ramah pengguna *"Gagal menyusun laporan, silakan coba lagi"* dengan tombol muat ulang; kesalahan dicatat ke log server.
- **Empty state:** Jika total data = 0 → kartu ringkasan menampilkan `0` dan area tabel menampilkan pesan *"Belum ada data infrastruktur pada jenis laporan/filter ini"* (untuk Admin/Petugas dapat disertai tautan ke modul pengelolaan data; tidak untuk Viewer).
- **Loading state:** Menampilkan indikator pemuatan pada kartu ringkasan dan tabel selama kueri rekap berjalan.
- **Success state:** Ringkasan agregat dan tabel rekap tampil lengkap, akurat, konsisten dengan Dashboard, dan hanya menampilkan kolom yang sesuai izin peran.
- **Failure state:** Pesan galat tampil dengan tombol **Coba Lagi** tanpa menampilkan data parsial yang menyesatkan atau detail SQL.
- **Edge case:** (a) Sebagian atribut opsional (*kapasitas*, *jumlah transformator*, *panjang jalur*) bernilai NULL pada beberapa baris → nilai NULL diabaikan dari penjumlahan dan sistem memberi catatan bila sebagian data belum terisi [ASUMSI]; (b) jumlah baris sangat besar → paginasi server mencegah kelebihan memori browser; (c) Viewer mencoba mengurutkan berdasarkan kolom sensitif lewat manipulasi parameter URL `urut_kolom` → ditolak oleh daftar putih kolom khusus Viewer.
- **Dependensi:** FR-AUTH-004, FR-GI-001, FR-PBK-001, FR-TRM-001, FR-VAL-006, FR-RPT-002, FR-RPT-004, FR-CFG-004, FR-CFG-005 (P2).
- **Prioritas:** P0
- **Sumber PDF:** §5 (*Laporan: Rekap dan unduh data sesuai hak akses*), §7, §11.1 (*laporan*)
- **Diagram terkait:** [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) · [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka halaman Laporan dan memilih rekap Gardu Induk, **When** terdapat 10 GI aktif dan 2 GI berstatus arsip, **Then** ringkasan dan tabel rekap menampilkan tepat 10 GI aktif beserta metadata judul, instansi, dan waktu penyusunan laporan.
  2. **Given** Viewer membuka rekap infrastruktur yang diizinkan, **When** halaman dirender, **Then** sistem hanya menampilkan kolom atribut yang masuk daftar putih Viewer (`FR-VAL-006`) dan tidak menampilkan kolom internal maupun tombol pengelolaan data.
  3. **Given** kelompok infrastruktur tertentu belum memiliki satu pun data aktif, **When** pengguna membuka rekap kelompok tersebut, **Then** sistem menampilkan angka ringkasan `0` dan *empty state* yang jelas tanpa error.
  4. **Given** angka total GI, Pembangkit, dan Transmisi tampil pada Dashboard Admin, **When** Admin membuka Rekap Laporan Gabungan tanpa filter, **Then** jumlah total per kelompok infrastruktur pada laporan sama persis dengan angka di Dashboard.

---

## FR-RPT-002 — Filter Laporan

- **Feature ID:** FR-RPT-002
- **Nama:** Filter laporan
- **Deskripsi:** Memungkinkan pengguna menyaring tampilan rekap laporan (`FR-RPT-001`) berdasarkan satu atau kombinasi kriteria seperti kelompok infrastruktur, kabupaten/kota, jenis pembangkit, kategori tegangan, status aset, serta kata kunci pencarian nama/identitas aset.
- **Tujuan bisnis:** Membantu pengguna menghasilkan potongan informasi yang relevan untuk kebutuhan rapat, evaluasi wilayah, atau pemantauan kondisi operasional tertentu (PDF §5, §8).
- **Peran pengguna:** Admin, Petugas, Viewer (seluruh peran yang berhak mengakses rekap laporan pada `FR-RPT-004`).
- **Prasyarat:** Pengguna memiliki izin melihat laporan (`FR-RPT-001`, `FR-RPT-004`); data referensi (`KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) tersedia.
- **Pemicu:** Pengguna memilih nilai pada panel filter laporan lalu menekan **Terapkan Filter**, atau menekan **Atur Ulang**.
- **Alur utama:**
  1. Pengguna membuka panel filter pada halaman Laporan (`FR-RPT-001`).
  2. Sistem menampilkan daftar opsi filter yang relevan dengan jenis laporan terpilih (mis. filter *Jenis Pembangkit* hanya aktif untuk laporan Pembangkit; *Kategori Tegangan* untuk GI & Transmisi; *Kabupaten/Kota* dan *Status Aset* untuk semua yang sesuai) dan disaring sesuai izin peran.
  3. Pengguna memilih satu atau lebih kriteria filter (serta kata kunci opsional) lalu menekan **Terapkan Filter**.
  4. Sistem memvalidasi seluruh parameter filter di sisi server (BR-1005).
  5. Sistem menjalankan kueri terfilter, menghitung ulang ringkasan agregat dan total baris agar sesuai hasil filter, lalu memperbarui tampilan tabel dan badge/ringkasan filter aktif.
  6. Filter aktif dipertahankan di parameter URL/state agar dapat langsung diteruskan saat pengguna menekan **Unduh** (`FR-RPT-003`).
- **Alur alternatif:**
  - A1: Filter tidak valid (mis. ID kabupaten/kota tidak dikenal atau rentang tanggal mulai > tanggal selesai) → server menolak dengan pesan validasi spesifik per kolom tanpa mereset input lain (`fc-05-laporan`).
  - A2: Kombinasi filter menghasilkan 0 data → tampilkan *empty state* khusus filter (*"Belum ada data pada filter ini"*) disertai tombol **Reset Filter**.
  - A3: Pengguna menekan **Atur Ulang** → seluruh filter dikembalikan ke kondisi awal dan laporan memuat ulang data penuh.
- **Perilaku sistem:** Penggabungan beberapa kriteria filter berbeda menggunakan logika `AND` (mis. `Kabupaten = Banda Aceh` AND `Status = Beroperasi`), sedangkan pilihan ganda dalam satu kriteria (jika multi-pilih didukung) menggunakan logika `OR` [ASUMSI]; perubahan filter mengembalikan nomor halaman paginasi ke halaman `1`; seluruh kueri memakai *prepared statement*.
- **Input:** `kelompok_infrastruktur`, `kabupaten_kota_id`, `jenis_pembangkit_id`, `kategori_tegangan_id`, `status_aset_id`, `kata_kunci` (opsional), `tanggal_mulai` & `tanggal_selesai` (jika tersedia/P2).
- **Output:** Rekap agregat dan tabel terfilter, jumlah hasil cocok, ringkasan kriteria filter aktif.
- **Aturan validasi:** Setiap ID referensi harus terdaftar pada tabel referensi masing-masing; jika tanggal diisi, format ISO sah dan `tanggal_mulai <= tanggal_selesai` (BR-1005); filter terhadap atribut yang tidak diizinkan bagi Viewer ditolak/diabaikan di server (BR-1004).
- **Aturan bisnis:** BR-1001, BR-1004, BR-1005, BR-1007.
- **Penanganan error:** Filter tidak logis/tidak valid → HTTP `422` pesan spesifik di bawah kolom filter terkait; kegagalan kueri DB → pesan galat ramah pengguna dengan opsi coba lagi.
- **Empty state:** Pesan *"Belum ada data yang sesuai dengan kombinasi filter yang dipilih"* disertai tombol **Reset Filter** dan ringkasan filter aktif.
- **Loading state:** Tombol Terapkan Filter dinonaktifkan dengan indikator muat; overlay/spinner tampil pada tabel rekap.
- **Success state:** Ringkasan agregat dan tabel mencerminkan data terfilter secara akurat; jumlah hasil dan daftar filter aktif terlihat jelas.
- **Failure state:** Pesan kesalahan tampil; tampilan sebelumnya tidak rusak dan nilai filter pengguna tetap terjaga untuk diperbaiki.
- **Edge case:** (a) Pengguna memilih filter *Kabupaten/Kota* pada laporan *Jaringan Transmisi* yang melintasi beberapa wilayah → aturan pencocokan wilayah Transmisi (berdasarkan kabupaten GI asal/tujuan atau perpotongan spasial) = **[TBD]** (rekomendasi MVP: berdasarkan kabupaten GI asal/tujuan **[ASUMSI]**); (b) pengguna memodifikasi query string URL untuk memfilter kolom internal yang tidak boleh dilihat Viewer → server menolak/mengabaikan filter tersebut agar tidak dapat dipakai menyimpulkan nilai tersembunyi (*inference attack*); (c) pengguna mengganti jenis laporan dari Pembangkit ke GI → filter spesifik Pembangkit (*Jenis Pembangkit*) otomatis direset.
- **Dependensi:** FR-RPT-001, FR-RPT-003, FR-RPT-004, FR-CFG-004, FR-CFG-005 (P2), FR-VAL-006.
- **Prioritas:** P1
- **Sumber PDF:** §5, §8 (*filter*), §11.1
- **Diagram terkait:** [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) · [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md)
- **Kriteria Penerimaan:**
  1. **Given** pengguna membuka Rekap Pembangkit dengan berbagai kabupaten dan jenis pembangkit, **When** pengguna menerapkan filter Kabupaten = X dan Jenis Pembangkit = Y, **Then** baik kartu ringkasan agregat maupun seluruh baris tabel hanya mencerminkan Pembangkit aktif yang memenuhi keduanya.
  2. **Given** pengguna memasukkan rentang periode dengan `tanggal_mulai` lebih besar dari `tanggal_selesai`, **When** menekan Terapkan Filter, **Then** server menolak dengan pesan validasi *"Tanggal mulai tidak boleh lebih besar dari tanggal selesai"* tanpa mengeksekusi kueri laporan.
  3. **Given** kombinasi filter tidak menghasilkan data apa pun, **When** filter diterapkan, **Then** sistem menampilkan *empty state* dengan tombol Reset Filter, dan menekan Reset Filter memulihkan seluruh data rekap.
  4. **Given** Viewer memanipulasi URL untuk menambahkan parameter filter pada atribut internal yang disembunyikan (`FR-VAL-006`), **When** server memproses permintaan, **Then** server mengabaikan/menolak parameter tersebut sehingga tidak membocorkan keberadaan data berdasarkan atribut internal.

---

## FR-RPT-003 — Unduh Data Laporan (Format TBD)

- **Feature ID:** FR-RPT-003
- **Nama:** Unduh data laporan (format TBD)
- **Deskripsi:** Memungkinkan pengguna yang memiliki izin unduh mengunduh data rekap laporan (sesuai jenis laporan dan filter aktif pada `FR-RPT-001`/`FR-RPT-002`) ke perangkat lokal dalam berkas terstruktur; pilihan format berkas final (mis. CSV, Excel/XLSX, PDF) berstatus **[TBD]** menunggu konfirmasi standar laporan PLN (PDF §12).
- **Tujuan bisnis:** Memudahkan pelaporan luring, dokumentasi rapat internal, dan pengolahan lanjutan data aset kelistrikan oleh pihak berwenang di PT PLN (Persero) UID Aceh (PDF §5, §11.1).
- **Peran pengguna:** Admin (Ya); Petugas (sesuai izin `FR-RPT-004`); Viewer (default: **Tidak** **[TBD]**; tombol unduh hanya muncul dan endpoint hanya mengizinkan bila PLN secara eksplisit mengaktifkan izin unduh Viewer).
- **Prasyarat:** Pengguna terautentikasi dan memiliki izin **Lihat + Unduh** untuk jenis laporan tersebut (`FR-RPT-004`); terdapat minimal 1 baris data hasil filter (atau berkas kosong dengan header bila disepakati **[ASUMSI]**; rekomendasi: nonaktifkan tombol unduh jika hasil 0 baris).
- **Pemicu:** Pengguna menekan tombol **Unduh Laporan** (dan memilih format jika lebih dari satu format disediakan **[TBD]**).
- **Alur utama:**
  1. Pengguna meninjau rekap laporan (`FR-RPT-001`) dengan atau tanpa filter (`FR-RPT-002`).
  2. Pengguna menekan tombol **Unduh** (dan memilih format berkas yang tersedia **[TBD]**).
  3. Sistem memverifikasi sesi, role, izin **Unduh** pada jenis laporan tersebut (`FR-RPT-004`), serta validitas parameter filter di sisi server.
  4. Sistem mengambil seluruh data aktif yang cocok dengan filter (bukan hanya halaman paginasi pertama), menerapkan penyaringan atribut per role (BR-1004), menerapkan sanitasi injeksi formula (BR-1009), dan menyertakan metadata konteks laporan (judul, instansi, waktu unduh, filter aktif — BR-1007).
  5. Sistem menyusun berkas dengan nama berkas terstandar (mis. `laporan-<jenis>-YYYYMMDD-HHMM.<ext>` **[ASUMSI]**).
  6. Sistem mencatat aktivitas unduh ke `AUDIT_LOG` (pelaku, waktu, jenis laporan, filter, format, jumlah baris — BR-1008).
  7. Server mengirimkan berkas dengan header HTTP yang benar (`Content-Type`, `Content-Disposition: attachment`) ke browser pengguna.
- **Alur alternatif:**
  - A1: Pengguna ber-role Viewer (dengan izin default hanya *Lihat*) memanggil endpoint unduh langsung lewat URL → server menolak dengan HTTP `403`, tidak menghasilkan berkas, dan mencatat percobaan tak sah di `AUDIT_LOG` (`fc-05-laporan`).
  - A2: Hasil filter kosong (0 baris) → tombol Unduh dinonaktifkan di UI dengan keterangan *"Tidak ada data untuk diunduh"*, dan permintaan langsung mengembalikan pesan informasi tanpa berkas rusak.
  - A3: Penyusunan berkas gagal (mis. batas waktu/memori terlampaui) → sistem menampilkan pesan galat ramah pengguna dengan opsi coba lagi dan menyarankan mempersempit filter.
- **Perilaku sistem:** Berkas yang diunduh memuat **seluruh** baris sesuai filter aktif (bukan sekadar 1 halaman tabel), namun dibatasi ambang maksimum baris/waktu proses server (**[TBD]**) untuk mencegah kehabisan memori PHP; karakter UTF-8 (termasuk nama wilayah/aset berbahasa Indonesia) tersaji rapi (mis. BOM UTF-8 untuk CSV agar terbaca benar di Excel [ASUMSI]); sanitasi karakter awal formula `=`, `+`, `-`, `@` wajib diterapkan (BR-1009).
- **Input:** `jenis_laporan`, parameter filter aktif dari `FR-RPT-002`, `format` berkas (daftar format sah **[TBD]**).
- **Output:** Berkas terunduh (`Content-Disposition: attachment`), entri `AUDIT_LOG`.
- **Aturan validasi:** Izin unduh terverifikasi di server (`FR-RPT-004`); `format` termasuk daftar format yang diaktifkan; seluruh parameter filter lolos BR-1005.
- **Aturan bisnis:** BR-1001, BR-1002, BR-1003, BR-1004, BR-1005, BR-1006, BR-1007, BR-1008, BR-1009.
- **Penanganan error:** Tidak berhak mengunduh → HTTP `403`; format tidak didukung → HTTP `422`; gagal menyusun berkas → HTTP `500` dengan pesan *"Gagal menyusun berkas laporan, silakan coba lagi"*; batas baris terlampaui → pesan agar pengguna mempersempit filter.
- **Empty state:** Jika hasil filter = 0 → tombol Unduh dinonaktifkan dengan tooltip *"Tidak ada data pada filter ini"*.
- **Loading state:** Tombol Unduh dinonaktifkan dengan teks *"Menyusun berkas…"* dan indikator proses hingga unduhan dimulai.
- **Success state:** Browser menerima berkas utuh dan terbaca normal; aktivitas unduh tercatat di `AUDIT_LOG`.
- **Failure state:** Pesan galat tampil dengan tombol **Coba Lagi**; tidak ada berkas korup/setengah jadi yang dikirimkan ke pengguna.
- **Edge case:** (a) Nama aset berisi koma, tanda kutip ganda, atau baris baru → di-*escape* sesuai standar RFC 4180 (CSV) agar struktur kolom tidak bergeser; (b) nama aset diawali `=SUM(...)` atau `+62...` → dinetralkan dari eksekusi formula (BR-1009); (c) saat pengguna menekan Unduh, Admin baru saja mengubah izin unduh peran tersebut menjadi *Tidak* → verifikasi server per permintaan langsung menolak dengan `403`; (d) data diubah di antara tampilan layar dan klik Unduh → berkas selalu memuat data terkini dari DB dan mencantumkan stempel waktu pembuatan aktual.
- **Dependensi:** FR-AUTH-004, FR-RPT-001, FR-RPT-002, FR-RPT-004, FR-VAL-006, FR-AUD-001.
- **Prioritas:** P1
- **Sumber PDF:** §5 (*unduh data sesuai hak akses*), §11.1, §12 (*Standar simbol, warna, dan format laporan jika tersedia*)
- **TBD & rekomendasi:** *Alasan:* PDF §5 menyebut *"unduh data"* tetapi tidak menetapkan format berkas (CSV/XLSX/PDF) maupun format resmi PLN (§12). *Rekomendasi:* sediakan ekspor **CSV (UTF-8)** dan **XLSX** sebagai pilihan awal MVP (ringan di PHP Native, siap diolah PLN), dan tambahkan format PDF setelah kop/tata letak resmi PT PLN (Persero) UID Aceh dikonfirmasi.
- **Diagram terkait:** [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) · [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin menerapkan filter Kabupaten = X pada Rekap Gardu Induk (menghasilkan 15 baris pada 2 halaman), **When** Admin menekan Unduh, **Then** sistem mengirimkan berkas berisi seluruh 15 baris yang sesuai filter beserta metadata judul, instansi, dan waktu unduh, serta mencatat aktivitas unduh ke `AUDIT_LOG`.
  2. **Given** Viewer dengan izin default (*Lihat* saja) membuka laporan, **When** halaman dirender, **Then** tombol Unduh tidak ditampilkan; dan **When** Viewer memanggil URL endpoint unduh secara langsung, **Then** server menolak dengan HTTP `403` dan mencatatnya di `AUDIT_LOG`.
  3. **Given** sebuah aset memiliki keterangan diawali karakter `=CMD|...`, **When** laporan diunduh dalam format lembar kerja, **Then** nilai sel dinetralkan sehingga tidak dieksekusi sebagai formula saat dibuka di aplikasi spreadsheet.
  4. **Given** hasil filter laporan menghasilkan 0 data, **When** halaman laporan dirender, **Then** tombol Unduh dalam keadaan nonaktif dan tidak dapat memicu unduhan berkas kosong yang rusak.

---

## FR-RPT-004 — Kontrol Akses Laporan per Role

- **Feature ID:** FR-RPT-004
- **Nama:** Kontrol akses laporan per role
- **Deskripsi:** Mekanisme penegakan hak akses terpusat di sisi server untuk modul Laporan yang menentukan bagi setiap peran (`Admin`, `Petugas`, `Viewer`): (1) jenis laporan mana yang boleh dilihat, (2) apakah peran tersebut boleh mengunduh/mengekspor laporan, dan (3) kolom atribut apa saja yang boleh disertakan dalam tampilan maupun berkas unduhan/ekspor.
- **Tujuan bisnis:** Menjamin laporan infrastruktur kelistrikan hanya dapat dilihat dan diunduh sesuai kewenangan tiap peran serta mencegah kebocoran atribut internal kepada Viewer melalui jalur laporan/ekspor (PDF §3.2, §3.3, §5, §9, §10).
- **Peran pengguna:** Semua peran (`Admin`, `Petugas`, `Viewer`) sebagai subjek penegakan; Admin sebagai pengelola matriks izin (bila pengaturan izin dibuka melalui UI **[TBD]**).
- **Prasyarat:** Otorisasi RBAC (`FR-AUTH-004`) dan daftar putih atribut Viewer (`FR-VAL-006`) aktif.
- **Pemicu:** Setiap permintaan mengakses halaman Laporan, memanggil endpoint rekap/filter (`FR-RPT-001`, `FR-RPT-002`), atau memanggil endpoint unduh/ekspor (`FR-RPT-003`, `FR-RPT-005`).
- **Alur utama:**
  1. Pengguna meminta akses ke halaman Laporan, data rekap, atau unduhan/ekspor berkas.
  2. Penjaga otorisasi server memverifikasi sesi, status akun aktif, dan role aktual dari basis data (`FR-AUTH-004`).
  3. Sistem membaca matriks izin **`jenis laporan × peran`** (`Tidak Tampil` / `Lihat` / `Lihat + Unduh`) berdasarkan prinsip *default-deny* (jika tidak ada aturan izin eksplisit, akses ditolak).
  4. Jika aksi diminta adalah *Lihat* dan tingkat izin minimal *Lihat*, sistem meloloskan permintaan; jika aksi adalah *Unduh/Ekspor*, sistem mewajibkan tingkat izin *Lihat + Unduh*.
  5. Untuk setiap respons yang diloloskan, sistem menyaring daftar kolom dan opsi filter menggunakan kebijakan visibilitas peran (`FR-VAL-006`) sebelum menyusun HTML, JSON, maupun berkas unduhan.
  6. Jika ditolak, server mengembalikan HTTP `403` (`TIDAK_BERHAK`) dan mencatat kejadian ke `AUDIT_LOG` (`FR-AUD-001`).
- **Alur alternatif:**
  - A1: Pengguna belum login dan kebijakan Viewer (`FR-AUTH-005`) berada di Mode A (wajib login) → server mengembalikan HTTP `401` / mengalihkan ke halaman login.
  - A2: Kebijakan Viewer berada di Mode B/C (akses publik terbatas **[TBD]**) → pengunjung anonim hanya melihat laporan yang secara eksplisit bertanda publik dengan atribut paling minimum dan tanpa hak unduh.
  - A3: Keputusan final PLN memberikan hak unduh kepada Viewer untuk jenis laporan ringkas tertentu → Admin/pengembang mengubah nilai matriks untuk laporan tersebut menjadi *Lihat + Unduh* tanpa mengubah logika kode inti, sementara penyaringan atribut Viewer (`FR-VAL-006`) tetap berlaku.
- **Perilaku sistem:** Penegakan berlangsung pada dua lapisan: (1) UI hanya menampilkan tab laporan, kolom, dan tombol Unduh/Ekspor yang diizinkan; (2) server melakukan pemeriksaan ulang penuh pada setiap permintaan GET/POST unduh/rekap. Nilai matriks bawaan MVP **[ASUMSI]** (menunggu konfirmasi PLN **[TBD]**):

  | Jenis Laporan (usulan) | Admin | Petugas | Viewer |
  |---|---|---|---|
  | Rekap Ringkasan Infrastruktur (agregat) | Lihat + Unduh | Lihat + Unduh | Lihat (tanpa unduh) |
  | Rekap Gardu Induk / Pembangkit / Transmisi | Lihat + Unduh | Lihat + Unduh | Lihat (atribut whitelist `FR-VAL-006`, tanpa unduh) |
  | Laporan Data Belum Lengkap / Kualitas Data (`FR-VAL-007`) | Lihat + Unduh | Lihat | Tidak Tampil |

- **Input:** `role` pengguna, `jenis_laporan`, `jenis_aksi` (`lihat` / `unduh` / `ekspor`), daftar kolom diminta.
- **Output:** Keputusan izinkan/tolak (`200` atau `403`/`401`), daftar kolom yang telah disaring sesuai peran, entri `AUDIT_LOG` untuk penolakan.
- **Aturan validasi:** Kombinasi `(role, jenis_laporan, jenis_aksi)` harus terdefinisi eksplisit sebagai diizinkan (*default-deny*); aturan korup/hilang diperlakukan sebagai ditolak (*fail-closed*).
- **Aturan bisnis:** BR-1002, BR-1003, BR-1004 (serta BR-108 & BR-109 pada `FR-AUTH`).
- **Penanganan error:** Akses ditolak → HTTP `403` halaman/toast *"Anda tidak memiliki hak akses untuk laporan/aksi ini"* tanpa membocorkan data; gagal membaca konfigurasi izin → *fail-closed* (tolak dengan 403/500 dan catat log server).
- **Empty state:** Jika suatu peran tidak memiliki satu pun laporan bertingkat minimal *Lihat* → menu Laporan disembunyikan dan akses langsung mengembalikan `403`.
- **Loading state:** Tidak ada layar tunggu terpisah (dievaluasi bersamaan dengan permintaan laporan).
- **Success state:** Setiap peran hanya melihat laporan, tombol, dan kolom sesuai hak aksesnya tanpa ada celah *bypass* lewat URL/API.
- **Failure state:** Setiap kebocoran kolom terlarang ke Viewer atau keberhasilan unduh oleh peran tanpa izin unduh dianggap cacat keamanan kritis.
- **Edge case:** (a) Role pengguna diturunkan dari `Admin` menjadi `Viewer` ketika ia masih membuka halaman Laporan → klik tombol Unduh yang masih terlihat di layar langsung ditolak server dengan HTTP `403`; (b) pengguna meminta `jenis_laporan` acak/tidak ada → ditolak konsisten tanpa mengungkap keberadaan laporan internal; (c) Viewer mengakses laporan saat `FR-VAL-006` belum diisi daftar putih → *secure by default*, hanya atribut paling dasar yang tampil atau blokir sesuai aturan `FR-VAL-006`.
- **Dependensi:** FR-AUTH-004, FR-AUTH-005, FR-VAL-006, FR-RPT-001, FR-RPT-002, FR-RPT-003, FR-RPT-005, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §3.2 (*laporan sesuai hak akses*), §3.3 (*melihat laporan yang tersedia*), §5 (*sesuai hak akses*), §9 (*Sesuai izin*), §10 (*Membatasi akses terhadap dokumen atau atribut*)
- **TBD & rekomendasi:** *Alasan:* PDF §9 menyebut *"Sesuai izin"* untuk Petugas dan Viewer tanpa merinci daftar laporan, tingkat izin (lihat vs unduh), maupun atribut yang boleh masuk laporan. *Rekomendasi:* implementasikan matriks `jenis laporan × peran` berbasis *default-deny* dengan konfigurasi bawaan MVP pada tabel di atas, lalu konfirmasikan seluruh selnya bersama pihak PLN sebelum UAT.
- **Diagram terkait:** [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md)
- **Kriteria Penerimaan:**
  1. **Given** matriks izin MVP aktif, **When** Viewer membuka menu Laporan, **Then** Viewer hanya melihat jenis laporan yang diizinkan untuk *Lihat*, tanpa laporan kualitas data internal dan tanpa tombol Unduh/Ekspor.
  2. **Given** Petugas mencoba mengakses laporan yang tingkat izinnya `Tidak Tampil` bagi Petugas melalui URL langsung, **When** server memproses permintaan, **Then** server menolak dengan HTTP `403` dan mencatat percobaan tersebut di `AUDIT_LOG`.
  3. **Given** konfigurasi izin untuk suatu laporan hilang atau korup di basis data, **When** Petugas atau Viewer meminta laporan tersebut, **Then** sistem menerapkan *default-deny* (*fail-closed*) dengan menolak akses (`403`).
  4. **Given** Viewer memiliki izin *Lihat + Unduh* pada suatu laporan setelah keputusan PLN, **When** Viewer mengunduh berkas laporan tersebut, **Then** berkas hasil unduhan tetap hanya memuat kolom atribut yang masuk daftar putih Viewer (`FR-VAL-006`).

---

## FR-RPT-005 — Ekspor dengan Pilihan Periode & Kategori

- **Feature ID:** FR-RPT-005
- **Nama:** Ekspor dengan pilihan periode & kategori
- **Deskripsi:** Fitur pengembangan bertahap (Fase 2 / P2, PDF §11.2: *"Ekspor laporan dengan pilihan periode dan kategori"*) yang memungkinkan pengguna berwenang menyusun dan mengekspor paket laporan terkustomisasi dengan memilih rentang periode waktu (preset bulanan/triwulan/tahunan atau rentang tanggal khusus) serta multi-kategori (kelompok infrastruktur, jenis pembangkit, kategori tegangan, status aset, dan wilayah).
- **Tujuan bisnis:** Mendukung pelaporan periodik manajemen PT PLN (Persero) UID Aceh (mis. laporan bulanan/triwulan perubahan dan kondisi aset) secara fleksibel tanpa olah data manual berulang (PDF §8, §11.2).
- **Peran pengguna:** Admin (Ya); Petugas (sesuai izin `FR-RPT-004`); Viewer (default: Tidak **[TBD]**).
- **Prasyarat:** Modul laporan dasar (`FR-RPT-001`..`004`) telah berjalan stabil (PDF §11.2); stempel waktu pembaruan (`diperbarui_pada`) dan/atau tanggal sumber data (`SUMBER_DATA.tanggal_data`) tercatat konsisten (`FR-VAL-005`).
- **Pemicu:** Pengguna memilih tab/tombol **Ekspor Periode & Kategori** pada halaman Laporan, memilih parameter periode, multi-kategori, dan format, lalu menekan **Ekspor**.
- **Alur utama:**
  1. Pengguna membuka formulir **Ekspor Periode & Kategori** pada halaman Laporan.
  2. Sistem memverifikasi izin ekspor peran pengguna (`FR-RPT-004`).
  3. Pengguna memilih **periode** (preset seperti bulan ini / triwulan / tahun ini, atau rentang `tanggal_mulai` s.d. `tanggal_selesai`), memilih satu atau lebih **kelompok infrastruktur** (GI, Pembangkit, Transmisi), memilih **kategori** (kabupaten/kota, jenis pembangkit, kategori tegangan, status aset), serta memilih format ekspor yang tersedia (**[TBD]**, BR-1006).
  4. Sistem dapat menampilkan pratinjau jumlah estimasi baris yang akan diekspor sebelum pengguna menekan **Ekspor** [ASUMSI].
  5. Pengguna menekan **Ekspor**.
  6. Sistem memvalidasi izin ekspor, logika rentang periode (`tanggal_mulai <= tanggal_selesai`), keabsahan seluruh ID kategori, dan batas maksimum rentang/jumlah baris di sisi server (BR-1005).
  7. Sistem mengambil data sesuai periode dan kategori terpilih, menyaring atribut sesuai role (BR-1004), menerapkan sanitasi formula (BR-1009), menyertakan ringkasan periode & kategori pada kepala berkas (BR-1007), dan mencatat aktivitas ke `AUDIT_LOG` (BR-1008).
  8. Sistem mengirimkan berkas ekspor ke browser pengguna.
- **Alur alternatif:**
  - A1: Pengguna memilih rentang tanggal tidak logis (`tanggal_mulai > tanggal_selesai`) atau rentang kosong → server menolak dengan HTTP `422` pesan validasi spesifik.
  - A2: Pilihan periode & kategori menghasilkan 0 data → sistem memberi tahu *"Tidak ada data pada periode dan kategori terpilih"* tanpa menghasilkan berkas kosong rusak.
  - A3: Ukuran ekspor sangat besar (mendekati batas waktu PHP) → sistem menampilkan saran mempersempit rentang periode/kategori (atau antrean latar belakang bila dibutuhkan pada skala besar **[TBD]**).
- **Perilaku sistem:** Acuan tanggal untuk penyaringan periode (apakah berdasarkan `diperbarui_pada`, `SUMBER_DATA.tanggal_data`, atau `tahun_operasi`) mengikuti keputusan BR-1010 (**[TBD]**, rekomendasi default: `diperbarui_pada` dengan keterangan jelas pada UI dan kepala berkas); jika pengguna mengekspor lebih dari satu kelompok infrastruktur sekaligus pada format lembar kerja, setiap kelompok dapat ditempatkan pada *sheet* terpisah (XLSX) atau paket berkas terstruktur [ASUMSI]; seluruh aturan keamanan `FR-RPT-003` & `FR-RPT-004` tetap mengikat.
- **Input:** `mode_periode` (preset/kustom), `tanggal_mulai`, `tanggal_selesai`, `dasar_tanggal` (bila lebih dari satu opsi **[TBD]**), array `kelompok_infrastruktur`, array `kabupaten_kota_id`, array `jenis_pembangkit_id`, array `kategori_tegangan_id`, array `status_aset_id`, `format_ekspor` (**[TBD]**).
- **Output:** Berkas ekspor berperiode & berkategori dengan metadata lengkap, entri `AUDIT_LOG`.
- **Aturan validasi:** Minimal 1 kelompok infrastruktur dipilih; `tanggal_mulai` dan `tanggal_selesai` berformat tanggal valid dan `tanggal_mulai <= tanggal_selesai`; seluruh ID kategori valid; `format_ekspor` termasuk daftar format didukung; izin ekspor aktif di `FR-RPT-004`.
- **Aturan bisnis:** BR-1001, BR-1002, BR-1003, BR-1004, BR-1005, BR-1006, BR-1007, BR-1008, BR-1009, BR-1010.
- **Penanganan error:** Izin ditolak → HTTP `403`; periode/kategori tidak valid → HTTP `422` per kolom; gagal membuat berkas → HTTP `500` dengan pesan ramah pengguna dan ID korelasi.
- **Empty state:** Jika kombinasi periode & kategori tidak menemukan data → pratinjau menampilkan `0 data ditemukan` dan tombol Ekspor dinonaktifkan.
- **Loading state:** Menampilkan indikator pemuatan saat menghitung pratinjau jumlah data dan saat menyusun berkas ekspor (tombol Ekspor dinonaktifkan agar tidak terklik ganda).
- **Success state:** Berkas ekspor terunduh lengkap dengan header metadata periode & kategori; entri ekspor tercatat di `AUDIT_LOG`.
- **Failure state:** Pesan galat tampil jelas dengan tombol coba lagi; pilihan formulir pengguna tidak hilang.
- **Edge case:** (a) Rentang tanggal memilih hari yang sama (`tanggal_mulai == tanggal_selesai`) → sah, mencakup pukul `00:00:00` s.d. `23:59:59` WIB hari tersebut [ASUMSI]; (b) data lama yang `tanggal_data`-nya kosong saat opsi filter berdasarkan `tanggal_data` dipilih → dikecualikan dengan catatan jumlah data tanpa tanggal sumber [ASUMSI]; (c) perbedaan zona waktu browser vs server → batas awal/akhir hari dihitung konsisten pada zona waktu WIB (`Asia/Jakarta`) di server (`API-RS-06`).
- **Dependensi:** FR-RPT-001, FR-RPT-002, FR-RPT-003, FR-RPT-004, FR-CFG-004, FR-CFG-005, FR-VAL-005, FR-VAL-006, FR-AUD-001.
- **Prioritas:** P2
- **Sumber PDF:** §8 (*periode laporan*), §11.2 (*Ekspor laporan dengan pilihan periode dan kategori*), §12 (*format laporan*)
- **TBD & rekomendasi:** *Alasan:* PDF §11.2 tidak menetapkan acuan tanggal periode (`diperbarui_pada` vs tanggal sumber), daftar preset periode, maupun format ekspor final. *Rekomendasi:* gunakan `diperbarui_pada` sebagai acuan bawaan periode, sediakan preset bulanan/triwulan/tahunan + rentang kustom, dan selaraskan format berkas (CSV/XLSX/PDF) dengan keputusan `FR-RPT-003` bersama PLN.
- **Diagram terkait:** [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) · [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka fitur Ekspor Periode & Kategori dan memilih periode `2026-01-01` s.d. `2026-03-31` serta kategori `Gardu Induk` berstatus `Beroperasi`, **When** Admin menekan Ekspor, **Then** sistem menghasilkan berkas yang hanya memuat GI beroperasi dalam rentang waktu tersebut, mencantumkan keterangan periode & kategori pada kepala berkas, dan mencatatnya di `AUDIT_LOG`.
  2. **Given** pengguna memasukkan `tanggal_mulai = 2026-06-01` dan `tanggal_selesai = 2026-05-01`, **When** menekan Ekspor, **Then** server menolak dengan HTTP `422` dan pesan validasi periode tidak logis.
  3. **Given** pengguna tidak memilih satu pun kelompok infrastruktur, **When** menekan Ekspor, **Then** server menolak dengan pesan wajib memilih minimal satu kelompok infrastruktur.
  4. **Given** pengguna tanpa izin ekspor (mis. Viewer default) memanggil endpoint ekspor secara langsung, **When** server memproses permintaan, **Then** server menolak dengan HTTP `403` dan mencatat percobaan tak sah di `AUDIT_LOG`.
