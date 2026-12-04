# FR-AUD — Audit Log, Aktivitas, dan Notifikasi Pembaruan Data

> Modul: **FR-AUD** · Sumber utama: [PDF §3.1 (Admin memantau aktivitas), §3.2 (Petugas melihat aktivitas pekerjaan), §6.1 (mencatat aktivitas), §7.1–§7.2 (Aktivitas terbaru di Dashboard), §11.2 (Riwayat perubahan data, audit log lebih lengkap, notifikasi data perlu diperbarui)](../00-analisis/sumber-konsep-pdf.txt) · Prefiks aturan bisnis: **BR-11xx**
>
> Konvensi kontrak, katalog FR, dan entitas: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) · Matriks hak akses: [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) · Aturan RBAC: [03-rbac-rules.md](../02-roles-permissions/03-rbac-rules.md)
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan PDF · **[ASUMSI]** inferensi penulis PRD (wajib divalidasi) · **[TBD]** belum ditentukan (disertai alasan & rekomendasi).

---

## 1. Ringkasan Modul

Modul **Audit Log & Notifikasi (FR-AUD)** memastikan akuntabilitas, keterlacakan (*traceability*), dan kualitas berkelanjutan atas seluruh aktivitas pengguna serta perubahan data pada ACEH POWER MAP. Pada PDF §6.1 ditegaskan alur resmi bahwa sistem *"memvalidasi perubahan, menyimpan data, dan mencatat aktivitas"*. Pada PDF §7.1 dan §7.2, Dashboard Admin menampilkan *"Aktivitas terbaru pengguna dan perubahan data"* sedangkan Dashboard Petugas menampilkan *"Aktivitas penambahan dan pembaruan data oleh Petugas"* (selaras PDF §3.2: *"Melihat aktivitas pekerjaan … sesuai hak akses"*).

Pada Versi Pertama (MVP), modul ini menyediakan fondasi **pencatatan aktivitas pengguna & perubahan data** (`FR-AUD-001`, P0) serta **tampilan aktivitas terbaru** pada dashboard (`FR-AUD-002`, P1). Pada Pengembangan Bertahap (PDF §11.2), modul diperluas menjadi **riwayat perubahan data & audit log lengkap** (`FR-AUD-003`, P2) dan **notifikasi data perlu diperbarui** (`FR-AUD-004`, P3). Seluruh rekaman audit disimpan pada entitas konseptual `AUDIT_LOG` secara **append-only** (tidak dapat diubah maupun dihapus oleh peran mana pun, `BR-1103`).

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-AUD-1 | Mencatat setiap perubahan data infrastruktur, pengelolaan pengguna, konfigurasi sistem, serta kejadian keamanan penting secara otomatis dan tak terhapuskan. | Pencatatan aktivitas [TERKONFIRMASI] (PDF §6.1); atomik & *append-only* [ASUMSI] |
| T-AUD-2 | Memungkinkan Admin memantau aktivitas terbaru pengguna dan perubahan data, serta Petugas memantau aktivitas pekerjaannya sendiri sesuai hak akses. | [TERKONFIRMASI] (PDF §3.1, §3.2, §7.1, §7.2); cakupan Petugas [TBD] |
| T-AUD-3 | Menyediakan penelusuran audit log mendalam beserta perbandingan nilai lama–baru per perubahan pada Fase 2 untuk kebutuhan pemeriksaan dan audit internal PLN. | [USULAN] (PDF §11.2) |
| T-AUD-4 | Membantu menjaga kemutakhiran data infrastruktur pada Fase 3 melalui notifikasi proaktif untuk data yang perlu diperbarui. | [USULAN] (PDF §11.2); kriteria & kanal [TBD] |

---

## 3. Daftar FR

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-AUD-001 | Pencatatan aktivitas pengguna & perubahan data | P0 | §6.1, §10 | Pencatatan otomatis, atomik, dan *append-only* untuk seluruh operasi tulis & kejadian keamanan ke `AUDIT_LOG` |
| FR-AUD-002 | Tampilan aktivitas terbaru | P1 | §3.1, §3.2, §7.1, §7.2 | Daftar ringkas aktivitas terbaru pada Dashboard Admin (seluruh sistem) dan Dashboard Petugas (cakupan pekerjaan) |
| FR-AUD-003 | Riwayat perubahan data & audit log lengkap | P2 | §11.2 | Halaman penelusuran audit log lengkap dengan filter/pencarian serta riwayat perubahan (`nilai_lama` → `nilai_baru`) per objek |
| FR-AUD-004 | Notifikasi data perlu diperbarui | P3 | §11.2 | Pemberitahuan proaktif bagi Admin dan Petugas atas data infrastruktur yang perlu dimutakhirkan |

---

## 4. Tabel Hak Akses Modul

Mengacu 100% pada [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) §3.11:

| Fitur / Aksi | Admin | Petugas | Viewer | Label & Catatan |
|---|---|---|---|---|
| Pencatatan otomatis (`FR-AUD-001`) | Internal sistem | Internal sistem | Internal sistem (login/403) | [TERKONFIRMASI] PDF §6.1; otomatis di sisi server |
| Lihat aktivitas terbaru di dashboard (`FR-AUD-002`) | Ya (seluruh pengguna) | Aktivitas pekerjaan, terbatas | Tidak | Admin [TERKONFIRMASI] PDF §7.1; Petugas [TBD] PDF §3.2/§7.2 (rekomendasi: aktivitas sendiri); Viewer [ASUMSI] PDF §7.3 |
| Lihat halaman audit log lengkap (`FR-AUD-003`, P2) | Ya | Tidak | Tidak | Admin [USULAN] PDF §11.2; non-Admin [ASUMSI] |
| Lihat riwayat perubahan pada detail objek (`FR-AUD-003`, P2) | Ya | Ya* (terbatas) | Tidak | *Petugas: rekomendasi terbatas pada objek yang ditugaskan/dikelola [TBD]; Viewer [ASUMSI] |
| Ubah atau hapus entri `AUDIT_LOG` | **Tidak** | **Tidak** | **Tidak** | [ASUMSI] Log bersifat *append-only* (BR-1103) |
| Terima notifikasi data perlu diperbarui (`FR-AUD-004`, P3) | Ya | Ya (sesuai cakupan) | Tidak | [ASUMSI] PDF §11.2; definisi kriteria & kanal [TBD] |

---

## 5. Aturan Bisnis Modul (BR-11xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-1101 | Seluruh operasi perubahan data (CRUD Gardu Induk, Pembangkit, Transmisi, unggah/hapus dokumentasi, kelola akun/role/status/reset sandi/penugasan, ubah konfigurasi sistem, serta persetujuan data P2) dan peristiwa keamanan utama (login berhasil/gagal, logout, penolakan akses `403`, unduh/ekspor laporan) wajib dicatat di `AUDIT_LOG`. | Perubahan oleh Admin [TERKONFIRMASI]; cakupan lintas peran & keamanan [ASUMSI] | PDF §6.1; `01-api-requirements.md` API-P-04 |
| BR-1102 | Penulisan entri `AUDIT_LOG` untuk operasi perubahan data dijalankan secara **atomik** dalam satu transaksi MySQL bersama perubahan data tersebut; apabila penulisan audit gagal, seluruh operasi perubahan data dibatalkan (*rollback*) sehingga tidak ada perubahan tanpa jejak. | [ASUMSI] | `01-api-requirements.md` §7.2 |
| BR-1103 | Entri `AUDIT_LOG` bersifat **append-only** (hanya tambah); tidak ada peran — termasuk Admin — yang boleh menyunting atau menghapus entri audit melalui antarmuka web maupun endpoint aplikasi. | [ASUMSI] | `02-permission-matrix.md` §3.11 |
| BR-1104 | `AUDIT_LOG` **dilarang** menyimpan informasi rahasia/kredensial: sandi teks asli, *hash* sandi, token sesi, token CSRF, maupun rahasia konfigurasi server. Pada aksi reset/ubah sandi atau gagal login, hanya jenis peristiwa dan identitas akun (tanpa sandi) yang dicatat. | [ASUMSI] | Praktik keamanan |
| BR-1105 | Stempel waktu `waktu` pada setiap entri audit dihasilkan secara eksklusif dari jam server dalam zona waktu tunggal konsisten (disimpan konsisten/UTC dan ditampilkan sebagai WIB `Asia/Jakarta` [ASUMSI]) dan tidak dapat diisi atau diubah oleh klien. | [ASUMSI] | `01-api-requirements.md` API-RS-06 |
| BR-1106 | Pemisahan visibilitas audit antar-peran ditegakkan di sisi server: Admin melihat seluruh aktivitas sistem (`FR-AUD-002`, `FR-AUD-003`); Petugas hanya melihat aktivitas pekerjaan sesuai hak akses (cakupan final **[TBD]**, rekomendasi: aktivitas miliknya sendiri pada `FR-AUD-002` dan riwayat objek sesuai penugasan pada `FR-AUD-003`); Viewer tidak memiliki akses ke data audit/aktivitas mana pun. | Admin [TERKONFIRMASI]; Petugas [TBD]; Viewer [ASUMSI] | PDF §3.2, §7.1–§7.3 |
| BR-1107 | Pada Fase 2 (`FR-AUD-003`), entri perubahan data menyimpan `nilai_lama` dan `nilai_baru` berformat JSON terstruktur untuk atribut yang berubah saja; khusus perubahan geometri jalur Transmisi (`LineString`/`MultiLineString`), dapat disimpan ringkasan metadata/jumlah simpul & panjang (atau GeoJSON terkompresi) sesuai batas ukuran log yang ditetapkan (**[TBD]**) agar basis data tidak membengkak. | [USULAN] & [TBD] | PDF §11.2; `erd-01-utama` |
| BR-1108 | Kebijakan retensi, pengarsipan, dan penghapusan berkala log lama oleh administrator server (di luar aplikasi web) berstatus **[TBD]**. Rekomendasi: simpan aktif minimal 12 bulan di MySQL sebelum diarsipkan administrator server sesuai ketentuan audit PT PLN (Persero) UID Aceh. | [TBD] | — |
| BR-1109 | Definisi pemicu *"data perlu diperbarui"* pada Fase 3 (`FR-AUD-004`, P3) — mis. umur pembaruan terakhir melewati ambang hari tertentu, data bertanda belum lengkap (`FR-VAL-007`), atau permintaan pemeriksaan Admin — beserta ambang waktunya dan kanal penyampaian (*in-app* vs email) berstatus **[TBD]**. Rekomendasi awal: notifikasi *in-app* (ikon lonceng & daftar di dashboard) berbasis penanda `FR-VAL-007` dan ambang umur data yang dapat dikonfigurasi. | [TBD] | PDF §11.2 |

---

## FR-AUD-001 — Pencatatan Aktivitas Pengguna & Perubahan Data

- **Feature ID:** FR-AUD-001
- **Nama:** Pencatatan aktivitas pengguna & perubahan data
- **Deskripsi:** Layanan internal terpusat di sisi server (PHP Native) yang secara otomatis mencatat setiap operasi perubahan data lintas modul dan kejadian keamanan penting ke tabel `AUDIT_LOG` dengan struktur baku (`pengguna_id`, `aksi`, `entitas`, `entitas_id`, ringkasan/`nilai_lama`/`nilai_baru`, `waktu`).
- **Tujuan bisnis:** Membangun jejak akuntabilitas yang andal atas siapa melakukan apa, pada objek mana, dan kapan di seluruh ACEH POWER MAP (PDF §6.1, §10).
- **Peran pengguna:** Internal sistem (dipicu oleh aksi `Admin`, `Petugas`, `Viewer`, maupun percobaan anonim pada login/akses tak sah).
- **Prasyarat:** Tabel `AUDIT_LOG` (dengan mesin transaksi InnoDB) tersedia dan layanan pencatatan audit terintegrasi pada lapisan transaksi pusat backend PHP Native.
- **Pemicu:** Setiap eksekusi aksi yang masuk daftar wajib catat (BR-1101): login berhasil/gagal, logout, penolakan akses `403`, tambah/ubah/hapus(arsip) GI/Pembangkit/Transmisi, unggah/hapus dokumentasi, seluruh aksi `FR-USR-002`..`006`, seluruh perubahan `FR-CFG-001`..`006`, percobaan kunci teknis `FR-CFG-007`, unduh/ekspor `FR-RPT-003`/`005`, serta ajukan/setujui/tolak perubahan `FR-VAL-008` (P2).
- **Alur utama:**
  1. Sebuah modul bisnis mengeksekusi operasi perubahan data (dalam transaksi MySQL) atau penjaga keamanan mendeteksi peristiwa autentikasi/otorisasi.
  2. Modul memanggil komponen internal pencatat audit dengan parameter pelaku (`pengguna_id` dari sesi server, atau `NULL` untuk gagal login anonim), kode `aksi` terstandar, nama `entitas`, `entitas_id`, dan metadata perubahan yang telah disaring dari field sensitif (BR-1104).
  3. Komponen audit menambahkan stempel waktu dari server (`waktu`, BR-1105) dan informasi konteks aman (mis. alamat IP/endpoint logis bila disepakati **[ASUMSI]**).
  4. Untuk operasi tulis data, komponen menyisipkan entri baru ke `AUDIT_LOG` dalam **transaksi MySQL yang sama** dengan perubahan data (BR-1102).
  5. Transaksi di-*commit* bersamaan; entri yang telah tersimpan tidak dapat diubah atau dihapus lewat aplikasi (BR-1103).
- **Alur alternatif:**
  - A1: Penyisipan ke `AUDIT_LOG` gagal pada operasi tulis data (mis. gangguan disk/DB) → seluruh transaksi operasi tulis di-*rollback* sehingga tidak terjadi perubahan data tanpa jejak audit (BR-1102); galat dicatat ke log kesalahan server.
  - A2: Peristiwa non-transaksi data (mis. gagal login atau akses ditolak `403`) → penyisipan ke `AUDIT_LOG` dijalankan dalam transaksi terpisah (tidak menggagalkan respons `401`/`403` ke klien, namun kegagalan tulis log dicatat ke log error server).
- **Perilaku sistem:** Tidak menyediakan fungsi `UPDATE` maupun `DELETE` pada repositori `AUDIT_LOG` (penegakan *append-only* di kode dan rekomendasi pembatasan privilege DB untuk user aplikasi bila memungkinkan **[ASUMSI]**); katalog kode `aksi` seragam lintas modul (mis. `LOGIN_BERHASIL`, `LOGIN_GAGAL`, `LOGOUT`, `AKSES_DITOLAK`, `BUAT`, `UBAH`, `ARSIP`, `UNGGAH_DOKUMEN`, `HAPUS_DOKUMEN`, `UBAH_ROLE`, `NONAKTIF_AKUN`, `RESET_SANDI`, `UBAH_KONFIGURASI`, `UNDUH_LAPORAN`) [ASUMSI]; seluruh field sensitif (`sandi`, `sandi_hash`, `csrf_token`, `session_id`) otomatis dibuang oleh filter sanitasi audit sebelum disimpan (BR-1104).
- **Input:** `pengguna_id` (atau `NULL` untuk anonim), `aksi`, `entitas`, `entitas_id` (opsional untuk login/laporan), ringkasan/`nilai_lama`/`nilai_baru` (JSON tersanitasi).
- **Output:** Satu rekaman baru bersifat permanen pada `AUDIT_LOG`.
- **Aturan validasi:** `aksi` wajib termasuk kode aksi terstandar; `entitas` wajib valid; `waktu` wajib diisi oleh server; tidak ada field terlarang pada payload JSON (BR-1104).
- **Aturan bisnis:** BR-1101, BR-1102, BR-1103, BR-1104, BR-1105, BR-1108.
- **Penanganan error:** Gagal tulis audit pada operasi bisnis → rollback penuh transaksi + respons HTTP `500` generik ke klien + tulis detail ke log error server; gagal tulis audit pada kejadian `401`/`403` → tetap kembalikan `401`/`403` dan catat kegagalan audit ke log error server.
- **Empty state:** Tidak berlaku (layanan latar belakang).
- **Loading state:** Tidak ada indikator terpisah (menyatu dengan waktu transaksi aksi pemanggil).
- **Success state:** Setiap aksi pada BR-1101 menghasilkan tepat satu entri akurat di `AUDIT_LOG` dengan pelaku dan waktu server yang benar.
- **Failure state:** Perubahan data dibatalkan (*rollback*) apabila pencatatan audit gagal (BR-1102), menjaga zero silent mutations.
- **Edge case:** (a) Pengguna menghapus/mengarsipkan aset lalu akun pengguna tersebut kelak dinonaktifkan (`FR-USR-004`) → karena akun tidak dihapus permanen (BR-806), referensi `pengguna_id` pada `AUDIT_LOG` tetap utuh dan nama pelaku tetap terbaca; (b) permintaan idempoten duplikat (klik ganda Simpan) yang ditolak token idempotensi → tidak membuat entri audit palsu kedua; (c) upaya manipulasi nilai `waktu` atau `pengguna_id` lewat payload HTTP → diabaikan total karena keduanya selalu diambil dari server & sesi.
- **Dependensi:** Seluruh modul `FR-AUTH`, `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL`, `FR-USR`, `FR-CFG`, `FR-RPT`.
- **Prioritas:** P0
- **Sumber PDF:** §6.1 (*"Sistem memvalidasi perubahan, menyimpan data, dan mencatat aktivitas"*), §10
- **Diagram terkait:** [sequence-02-simpan-data](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [erd-01-utama](../11-diagrams/erd/erd-01-utama.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin atau Petugas berhasil menambah atau mengubah data Gardu Induk, **When** transaksi selesai, **Then** terdapat tepat satu entri baru di `AUDIT_LOG` berisi `pengguna_id` pelaku, aksi (`BUAT`/`UBAH`), entitas `GARDU_INDUK`, `entitas_id` objek tersebut, dan stempel waktu server.
  2. **Given** terjadi simulasi kegagalan penulisan ke tabel `AUDIT_LOG` saat operasi simpan perubahan data infrastruktur, **When** transaksi dieksekusi, **Then** perubahan data infrastruktur ikut di-*rollback* sehingga tidak tersimpan tanpa jejak audit.
  3. **Given** Admin mereset sandi seorang pengguna atau terjadi gagal login dengan sandi salah, **When** entri `AUDIT_LOG` diperiksa, **Then** peristiwa tercatat dengan benar dan tidak ada teks sandi maupun *hash* sandi di kolom mana pun.
  4. **Given** pengguna mana pun (termasuk Admin) mencoba mengubah atau menghapus baris di `AUDIT_LOG` melalui aplikasi/endpoint, **When** sistem diperiksa, **Then** tidak ada antarmuka maupun endpoint untuk ubah/hapus audit log (sifat *append-only*, BR-1103).

---

## FR-AUD-002 — Tampilan Aktivitas Terbaru

- **Feature ID:** FR-AUD-002
- **Nama:** Tampilan aktivitas terbaru
- **Deskripsi:** Menyediakan widget/panel **Aktivitas Terbaru** yang ringkas dan mudah dibaca pada **Dashboard Admin** (menampilkan aktivitas terbaru seluruh pengguna dan perubahan data, PDF §7.1) serta pada **Dashboard Petugas** (menampilkan aktivitas penambahan dan pembaruan data pekerjaan sesuai hak akses, PDF §3.2 & §7.2). Tidak tersedia bagi Viewer (PDF §7.3).
- **Tujuan bisnis:** Memberikan visibilitas cepat atas dinamika pemutakhiran data dan aktivitas pengguna sejak halaman awal setelah login (PDF §3.1, §3.2, §7.1, §7.2).
- **Peran pengguna:** Admin (seluruh sistem); Petugas (terbatas pada aktivitas pekerjaan sesuai hak akses **[TBD]**; rekomendasi: aktivitas miliknya sendiri); Viewer (tidak berhak).
- **Prasyarat:** Pengguna login sebagai Admin atau Petugas; layanan `FR-AUD-001` aktif mencatat entri ke `AUDIT_LOG`.
- **Pemicu:** Admin membuka Dashboard Admin (`FR-DASH-001`) atau Petugas membuka Dashboard Petugas (`FR-DASH-002`).
- **Alur utama:**
  1. Admin atau Petugas membuka dashboard sesuai rolenya.
  2. Sistem memverifikasi sesi dan role di sisi server (`FR-AUTH-004`).
  3. Sistem membaca sejumlah entri terbaru dari `AUDIT_LOG` diurutkan dari waktu paling baru (`ORDER BY waktu DESC`, jumlah default **[TBD]**, rekomendasi 10–15 entri terbaru **[ASUMSI]**):
     - Untuk **Admin**: seluruh aktivitas pengguna & perubahan data lintas modul.
     - Untuk **Petugas**: hanya aktivitas penambahan/pembaruan data infrastruktur sesuai cakupan izinnya (rekomendasi: aktivitas milik akun Petugas itu sendiri **[TBD]**; tidak menampilkan aktivitas pengelolaan pengguna, konfigurasi, maupun percobaan keamanan sistem).
  4. Sistem memformat setiap entri menjadi kalimat ringkas berbahasa Indonesia yang mudah dipahami (nama pelaku, aksi, nama/jenis objek, dan stempel waktu WIB) serta tautan ke detail objek terkait (jika objek masih aktif).
  5. Untuk Admin (ketika `FR-AUD-003` tersedia pada Fase 2), tampilkan tautan **"Lihat semua audit log"**.
- **Alur alternatif:**
  - A1: Viewer mengakses endpoint aktivitas terbaru (`EP-AUD-02`) secara langsung → server menolak dengan HTTP `403` dan mencatat percobaan tak sah di `AUDIT_LOG` (BR-1106).
  - A2: Petugas baru belum pernah melakukan penambahan/pembaruan data → widget menampilkan *empty state* ramah pengguna (*"Belum ada aktivitas pekerjaan Anda"*).
  - A3: Objek yang dirujuk pada entri aktivitas sudah berstatus arsip → nama/ID objek tetap tampil dengan label *(Diarsipkan)* tanpa tautan rusak (`404`).
- **Perilaku sistem:** Penyaringan cakupan Petugas dilakukan langsung pada kueri server (`WHERE pengguna_id = :id_petugas` + kategori aksi infrastruktur **[ASUMSI]**), bukan disembunyikan di JavaScript klien; teks nama objek/pelaku di-*escape* terhadap XSS; widget tidak memblokir pemuatan komponen dashboard lainnya jika terjadi kegagalan lokal.
- **Input:** Sesi dan role pengguna (dari server); batas jumlah entri opsional dalam rentang aman.
- **Output:** Daftar kronologis terbalik aktivitas terbaru (pelaku, ringkasan aksi, entitas/objek, waktu).
- **Aturan validasi:** Role wajib `Admin` atau `Petugas`; parameter batas jumlah (jika ada) dibatasi pada rentang aman (mis. `1..50` **[ASUMSI]**).
- **Aturan bisnis:** BR-1103, BR-1105, BR-1106.
- **Penanganan error:** Gagal memuat widget aktivitas → tampilkan pesan galat lokal pada kartu widget (*"Gagal memuat aktivitas terbaru"*) + tombol muat ulang tanpa menggagalkan tampilan kartu statistik/grafik dashboard lain; akses Viewer → HTTP `403`.
- **Empty state:** Jika belum ada aktivitas dalam cakupan pengguna → pesan *"Belum ada aktivitas tercatat"*.
- **Loading state:** Menampilkan *skeleton* daftar baris pada kartu widget selama data diambil.
- **Success state:** Daftar aktivitas terbaru tampil rapi, akurat, terurut dari terbaru ke terlama, dengan format waktu WIB yang konsisten.
- **Failure state:** Kartu widget menampilkan pesan galat lokal dan tombol **Muat Ulang**.
- **Edge case:** (a) Aktivitas gagal login anonim (`pengguna_id = NULL`) → tampil pada Dashboard Admin sebagai *"Pengunjung tak terautentikasi — Percobaan login gagal"* (tanpa menampilkan sandi); (b) banyak aksi dalam 1 detik → pengurutan sekunder menggunakan `id DESC` agar urutan tetap deterministik [ASUMSI]; (c) perubahan role pengguna dari `Admin` menjadi `Petugas` saat dashboard terbuka → penyegaran widget langsung membatasi data ke cakupan Petugas.
- **Dependensi:** FR-AUTH-004, FR-DASH-001, FR-DASH-002, FR-AUD-001, FR-AUD-003 (P2).
- **Prioritas:** P1
- **Sumber PDF:** §3.1, §3.2 (*aktivitas pekerjaan*), §7.1 (*Aktivitas terbaru pengguna dan perubahan data*), §7.2 (*Aktivitas penambahan dan pembaruan data oleh Petugas*), §7.3
- **TBD & rekomendasi:** *Alasan:* PDF §3.2 dan §7.2 menyebut *"aktivitas pekerjaan … sesuai hak akses"* dan *"Aktivitas penambahan dan pembaruan data oleh Petugas"* tanpa merinci apakah mencakup rekan satu wilayah atau hanya diri sendiri. *Rekomendasi:* pada MVP, batasi tampilan Petugas hanya pada **aktivitas pekerjaannya sendiri** pada modul infrastruktur (paling aman dan sesuai bunyi §7.2); dapat diperluas ke rekan satu penugasan bila PLN menghendaki setelah `FR-USR-006` ditetapkan.
- **Diagram terkait:** [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka Dashboard Admin setelah terjadi penambahan GI oleh Petugas dan perubahan konfigurasi oleh Admin, **When** widget Aktivitas Terbaru dimuat, **Then** kedua aktivitas tampil berurutan dari yang paling baru lengkap dengan pelaku, jenis aksi, entitas, dan stempel waktu WIB.
  2. **Given** Petugas A membuka Dashboard Petugas ketika terdapat aktivitas Petugas A, aktivitas Petugas B, dan perubahan konfigurasi Admin, **When** widget Aktivitas Terbaru dimuat, **Then** Petugas A hanya melihat aktivitas penambahan/pembaruan data miliknya sendiri dan tidak melihat aktivitas konfigurasi Admin maupun aktivitas Petugas B (sesuai rekomendasi MVP).
  3. **Given** pengguna ber-role Viewer membuka Dashboard Viewer atau memanggil endpoint aktivitas terbaru secara langsung, **When** server memproses permintaan, **Then** widget tidak ada pada Dashboard Viewer dan endpoint menolak permintaan langsung dengan HTTP `403`.
  4. **Given** Petugas baru belum pernah menginput data apa pun, **When** membuka Dashboard Petugas, **Then** widget menampilkan *empty state* yang rapi tanpa error.

---

## FR-AUD-003 — Riwayat Perubahan Data & Audit Log Lengkap

- **Feature ID:** FR-AUD-003
- **Nama:** Riwayat perubahan data & audit log lengkap
- **Deskripsi:** Fitur pengembangan bertahap (Fase 2 / P2, PDF §11.2: *"Riwayat perubahan data dan audit log lebih lengkap"*) yang menyediakan: (1) halaman **Audit Log Lengkap** khusus Admin dengan pencarian, filter multi-kriteria (pelaku, jenis aksi, entitas, rentang tanggal), paginasi, dan detail perubahan **nilai lama → nilai baru**; serta (2) tab/panel **Riwayat Perubahan** pada halaman detail masing-masing objek infrastruktur (GI, Pembangkit, Transmisi).
- **Tujuan bisnis:** Memudahkan investigasi insiden, verifikasi kepatuhan tata kelola data, serta pelacakan histori perubahan setiap aset kelistrikan dari waktu ke waktu (PDF §11.2).
- **Peran pengguna:** Admin (akses penuh halaman Audit Log Lengkap dan seluruh riwayat objek); Petugas (tidak dapat mengakses halaman Audit Log Lengkap; akses baca panel riwayat pada detail objek terbatas sesuai penugasan **[TBD]**); Viewer (tidak berhak).
- **Prasyarat:** `FR-AUD-001` aktif merekam `nilai_lama` dan `nilai_baru` (JSON) pada setiap operasi ubah data; fitur inti MVP telah berjalan stabil (PDF §11.2).
- **Pemicu:** Admin membuka menu **Audit Log** (atau tautan *"Lihat semua audit log"* dari Dashboard Admin), atau Admin/Petugas berwenang membuka tab **Riwayat Perubahan** pada halaman detail suatu aset.
- **Alur utama:**
  1. Admin membuka halaman **Audit Log Lengkap**.
  2. Sistem memverifikasi sesi dan role `Admin` di sisi server (BR-1106).
  3. Sistem menampilkan daftar entri `AUDIT_LOG` terpaginasi (terbaru terlebih dahulu) dilengkapi kolom waktu (WIB), pelaku & rolenya, aksi, entitas & ID/nama objek, serta tombol **Lihat Rincian**.
  4. Admin dapat menerapkan filter berdasarkan **pelaku**, **jenis aksi**, **entitas** (GI, Pembangkit, Transmisi, Pengguna, Konfigurasi, Laporan, Autentikasi), **rentang tanggal**, dan kata kunci.
  5. Admin menekan **Lihat Rincian** pada salah satu entri perubahan data.
  6. Sistem menampilkan perbandingan terstruktur per atribut yang berubah antara **`nilai_lama`** dan **`nilai_baru`** (tanpa pernah menampilkan field sensitif, BR-1104).
  7. Pada halaman detail sebuah objek aset (mis. detail Gardu Induk), Admin (dan Petugas pada objek yang diizinkan **[TBD]**) dapat membuka tab **Riwayat Perubahan** untuk melihat kronologi perubahan khusus objek tersebut.
- **Alur alternatif:**
  - A1: Petugas atau Viewer mencoba membuka URL halaman Audit Log Lengkap → server menolak dengan HTTP `403` dan mencatat percobaan tak sah di `AUDIT_LOG`.
  - A2: Filter rentang tanggal tidak logis (`tanggal_mulai > tanggal_selesai`) → server menolak dengan pesan validasi per kolom.
  - A3: Entri audit lama berasal dari MVP sebelum kolom `nilai_lama`/`nilai_baru` diisi → rincian tetap tampil aman dengan keterangan *"Rincian perbandingan nilai belum tersedia untuk entri sebelum Fase 2"*.
  - A4: Entri berupa perubahan geometri jalur Transmisi → rincian menampilkan ringkasan perubahan geometri (mis. perubahan jumlah simpul dan panjang jalur dalam km, atau pratinjau/diff sesuai rancangan teknis **[TBD]**) agar layar tidak hang memuat GeoJSON berukuran besar (BR-1107).
- **Perilaku sistem:** Seluruh entri bersifat murni baca-saja (*read-only*) tanpa tombol ubah atau hapus (BR-1103); tabel `AUDIT_LOG` diberi indeks pada `(waktu)`, `(pengguna_id)`, dan `(entitas, entitas_id)` agar penelusuran tetap cepat saat volume log bertambah [ASUMSI]; fitur unduh/ekspor audit log bagi Admin (jika diperlukan untuk pemeriksaan formal PLN) = **[TBD]** (rekomendasi: sediakan ekspor CSV terbatas untuk Admin yang juga tercatat di audit log).
- **Input:** Filter `pengguna_id`, `aksi`, `entitas`, `entitas_id`, `tanggal_mulai`, `tanggal_selesai`, `kata_kunci`, parameter paginasi (`halaman`, `ukuran_halaman`).
- **Output:** Tabel audit log terpaginasi, modal/panel rincian perbandingan `nilai_lama` vs `nilai_baru`, panel riwayat perubahan per objek.
- **Aturan validasi:** Role valid (`Admin` untuk halaman penuh; `Admin`/Petugas berizin untuk riwayat objek); rentang tanggal logis; `aksi` & `entitas` dari daftar putih; paginasi dalam batas aman.
- **Aturan bisnis:** BR-1101, BR-1103, BR-1104, BR-1105, BR-1106, BR-1107, BR-1108.
- **Penanganan error:** Filter tidak valid → HTTP `422` pesan per kolom; non-Admin mengakses halaman penuh → HTTP `403`; kegagalan kueri/timeout pada rentang sangat panjang → pesan ramah pengguna menyarankan mempersempit rentang tanggal.
- **Empty state:** Jika filter tidak menemukan entri audit → pesan *"Tidak ada catatan audit pada kriteria/rentang tanggal tersebut"* disertai tombol **Reset Filter**.
- **Loading state:** Indikator pemuatan pada tabel audit log dan panel rincian perbandingan nilai.
- **Success state:** Riwayat perubahan dan perbandingan `nilai_lama` → `nilai_baru` tampil jelas, terurut akurat, dan bebas dari data rahasia.
- **Failure state:** Pesan galat tampil dengan tombol muat ulang tanpa menampilkan detail SQL.
- **Edge case:** (a) Sebuah aksi mengubah 1 dari 15 atribut aset → panel rincian menyoroti/hanya menampilkan atribut yang benar-benar berubah agar mudah dibaca [ASUMSI]; (b) akun pelaku sudah berstatus `Nonaktif` → nama pelaku tetap tampil dengan penanda *(Nonaktif)*; (c) volume log sangat besar → paginasi server wajib dan filter rentang tanggal bawaan (mis. 30 hari terakhir **[ASUMSI]**) mencegah kueri penuh tanpa batas.
- **Dependensi:** FR-AUTH-004, FR-AUD-001, FR-AUD-002, FR-GI-002, FR-PBK-002, FR-TRM-002.
- **Prioritas:** P2
- **Sumber PDF:** §11.2 (*"Riwayat perubahan data dan audit log lebih lengkap"*)
- **Diagram terkait:** [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md) · [erd-01-utama](../11-diagrams/erd/erd-01-utama.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin mengubah kapasitas dan status sebuah Gardu Induk, **When** Admin membuka Audit Log Lengkap atau tab Riwayat Perubahan pada detail GI tersebut dan menekan Lihat Rincian, **Then** sistem menampilkan perbandingan `nilai_lama` dan `nilai_baru` secara akurat untuk kedua atribut yang berubah beserta pelaku dan waktu WIB.
  2. **Given** Admin memfilter Audit Log Lengkap berdasarkan pelaku = Petugas A, entitas = `PEMBANGKIT`, dan rentang tanggal tertentu, **When** filter diterapkan, **Then** hanya entri yang memenuhi seluruh kriteria tersebut yang ditampilkan dengan paginasi benar.
  3. **Given** Petugas atau Viewer mencoba mengakses halaman atau endpoint Audit Log Lengkap secara langsung, **When** server memproses permintaan, **Then** server menolak dengan HTTP `403` dan mencatat percobaan tersebut di `AUDIT_LOG`.
  4. **Given** Admin berada pada halaman Audit Log Lengkap, **When** seluruh elemen halaman dan endpoint diperiksa, **Then** tidak terdapat fungsi untuk menyunting maupun menghapus entri audit log (BR-1103).

---

## FR-AUD-004 — Notifikasi Data Perlu Diperbarui

- **Feature ID:** FR-AUD-004
- **Nama:** Notifikasi data perlu diperbarui
- **Deskripsi:** Fitur pengembangan bertahap (Fase 3 / P3, PDF §11.2: *"Notifikasi untuk data yang perlu diperbarui"*) yang secara berkala atau berbasis peristiwa menghasilkan pemberitahuan kepada Admin dan Petugas terkait data infrastruktur yang belum lengkap, sudah lama tidak dimutakhirkan, atau ditandai perlu diperiksa (`FR-VAL-007`), sehingga pemeliharaan kualitas data berlangsung proaktif.
- **Tujuan bisnis:** Menjaga keakuratan dan kebaruan informasi infrastruktur pada Peta WebGIS Aceh dalam jangka panjang agar data tidak usang tanpa disadari (PDF §10, §11.2).
- **Peran pengguna:** Admin (menerima ringkasan notifikasi lintas seluruh aset); Petugas (menerima notifikasi aset sesuai cakupan penugasannya bila `FR-USR-006` aktif, atau seluruh aset yang dikelolanya **[TBD]**); Viewer (tidak menerima notifikasi pengelolaan data).
- **Prasyarat:** Modul data infrastruktur (`FR-GI`, `FR-PBK`, `FR-TRM`), pencatatan waktu pembaruan (`FR-VAL-005`), dan penanda data belum lengkap (`FR-VAL-007`) telah beroperasi stabil; kriteria *"perlu diperbarui"* telah disepakati bersama PLN (**[TBD]**).
- **Pemicu:** (a) Pemeriksaan terjadwal sistem (*cron*/penjadwal server) terhadap usia pembaruan data (`diperbarui_pada`) melewati ambang batas **[TBD]**; (b) sebuah data ditandai *"belum lengkap / perlu diperiksa"* (`FR-VAL-007`); (c) pengguna membuka ikon/halaman Notifikasi.
- **Alur utama:**
  1. Mekanisme pemeriksaan mendeteksi objek infrastruktur (GI, Pembangkit, atau Transmisi) yang memenuhi salah satu kriteria *"perlu diperbarui"* (BR-1109 **[TBD]**).
  2. Sistem membuat entri notifikasi *in-app* (tanpa menduplikasi notifikasi aktif yang sama untuk objek dan alasan yang sama [ASUMSI]) dan menargetkannya ke Admin serta Petugas yang berwenang atas objek tersebut.
  3. Saat Admin atau Petugas login, indikator jumlah notifikasi belum dibaca tampil pada bilah navigasi (dan ringkasan pada dashboard).
  4. Pengguna membuka daftar notifikasi untuk melihat daftar aset, alasan perlunya pembaruan (mis. *"Belum diperbarui selama > N hari"* atau *"Atribut wajib/geometri belum lengkap"*), dan tanggal terdeteksi.
  5. Pengguna mengklik satu notifikasi untuk langsung menuju halaman detail/ubah objek terkait, atau menandai notifikasi sebagai **Sudah Dibaca**.
  6. Setelah objek diperbarui hingga tidak lagi memenuhi kondisi *"perlu diperbarui"*, status notifikasi terkait otomatis diselesaikan (*resolved*) [ASUMSI].
- **Alur alternatif:**
  - A1: Pengguna menekan **Tandai Semua Sudah Dibaca** → seluruh notifikasi milik pengguna tersebut ditandai terbaca tanpa menghapus daftar data belum lengkap pada `FR-VAL-007`.
  - A2: Viewer memanggil endpoint notifikasi secara langsung → server menolak dengan HTTP `403` dan mencatat percobaan tak sah.
  - A3: Kanal tambahan seperti email internal diminta PLN pada Fase 3 **[TBD]** → dapat ditambahkan sebagai adaptor pengiriman terpisah (dengan kredensial server email tetap tunduk pada `FR-CFG-007` — tidak di formulir Admin).
- **Perilaku sistem:** Mekanisme deduplikasi mencegah banjiran notifikasi harian untuk objek yang sama (mis. pengingat ulang hanya setelah interval tertentu **[TBD]**); penandaan *sudah dibaca* bersifat per pengguna (Admin menandai dibaca tidak menghilangkan notifikasi belum dibaca di akun Petugas); notifikasi tidak menampilkan data di luar cakupan penugasan Petugas jika `FR-USR-006` aktif; tidak ada notifikasi bagi Viewer.
- **Input:** Aksi pengguna (`baca_satu`, `baca_semua`, filter `belum_dibaca`/`semua`); parameter ambang kriteria (jika dapat diatur Admin pada Fase 3 **[TBD]**).
- **Output:** Indikator jumlah notifikasi belum dibaca (*badge*), daftar notifikasi dengan tautan langsung ke objek terkait, pembaruan status dibaca/selesai.
- **Aturan validasi:** Pengguna hanya dapat menandai dibaca notifikasi miliknya sendiri (pencegahan IDOR); ID notifikasi harus valid dan milik pengguna pemanggil; ambang hari (bila dikonfigurasi) harus bilangan bulat positif.
- **Aturan bisnis:** BR-1105, BR-1106, BR-1109.
- **Penanganan error:** Gagal memuat notifikasi pada bilah navigasi → tampilkan status gagal lokal di panel notifikasi tanpa mengganggu navigasi halaman utama; notifikasi milik pengguna lain diakses lewat ID → HTTP `403`/`404`.
- **Empty state:** Jika seluruh data mutakhir / tidak ada notifikasi → panel menampilkan *"Semua data dalam kondisi baik. Tidak ada notifikasi pembaruan saat ini."*
- **Loading state:** Indikator pemuatan pada dropdown/halaman daftar notifikasi saat mengambil daftar terbaru.
- **Success state:** Indikator jumlah notifikasi akurat, klik notifikasi mengarahkan ke aset yang tepat, dan status dibaca/terselesaikan diperbarui segera.
- **Failure state:** Pesan galat lokal dengan tombol muat ulang; status notifikasi tidak berubah secara korup.
- **Edge case:** (a) Objek terkait diarsipkan Admin (`FR-GI-005`/`FR-PBK-005`/`FR-TRM-006`) saat masih ada notifikasi terbuka → notifikasi otomatis ditutup/dibersihkan agar tidak menjadi tautan mati; (b) akun Petugas dinonaktifkan → tidak lagi menerima notifikasi baru; (c) penugasan Petugas dipindah dari wilayah A ke wilayah B → notifikasi baru mengikuti penugasan baru dan notifikasi wilayah lama yang di luar cakupan tidak lagi ditampilkan.
- **Dependensi:** FR-AUTH-004, FR-VAL-005, FR-VAL-007, FR-USR-006 (TBD), FR-DASH-001, FR-DASH-002, FR-CFG-007 (bila ada kanal eksternal).
- **Prioritas:** P3
- **Sumber PDF:** §11.2 (*"Notifikasi untuk data yang perlu diperbarui"*)
- **TBD & rekomendasi:** *Alasan:* PDF §11.2 hanya mencantumkan satu butir *"Notifikasi untuk data yang perlu diperbarui"* tanpa menetapkan definisi *"perlu diperbarui"*, ambang usia data, frekuensi pengingat, maupun kanal (in-app vs email/WA). *Rekomendasi:* implementasikan terlebih dahulu **notifikasi *in-app*** (lonceng navigasi + panel dashboard) yang dipicu oleh penanda `FR-VAL-007` dan ambang usia `diperbarui_pada` yang disepakati bersama PLN menjelang Fase 3, karena tidak membutuhkan integrasi server pesan eksternal.
- **Diagram terkait:** [uc-05-laporan-audit](../11-diagrams/use-case/uc-05-laporan-audit.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** sebuah data Pembangkit memenuhi kriteria *"perlu diperbarui"* yang disepakati (mis. ditandai belum lengkap pada `FR-VAL-007` atau melewati ambang usia pembaruan), **When** proses pemeriksaan notifikasi berjalan, **Then** Admin dan Petugas yang berwenang menerima tepat satu notifikasi *in-app* aktif (tanpa duplikasi) dengan tautan langsung ke Pembangkit tersebut.
  2. **Given** Petugas membuka notifikasi dan melengkapi/memperbarui data Pembangkit tersebut hingga valid, **When** penyimpanan selesai, **Then** notifikasi terkait otomatis berstatus terselesaikan dan tidak lagi muncul sebagai pengingat aktif.
  3. **Given** Admin menandai sebuah notifikasi sebagai sudah dibaca, **When** Petugas berwenang membuka daftar notifikasinya, **Then** status belum dibaca pada akun Petugas tidak ikut berubah.
  4. **Given** pengguna ber-role Viewer mengakses endpoint daftar notifikasi secara langsung, **When** server memproses permintaan, **Then** server menolak dengan HTTP `403` dan mencatat percobaan tak sah di `AUDIT_LOG`.
