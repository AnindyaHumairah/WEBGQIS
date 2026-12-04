# FR-CFG — Konfigurasi Sistem

> Modul: **FR-CFG** · Sumber utama: [PDF §8 (Konfigurasi Sistem), §2 (Identitas & Teknologi), §5 (Halaman Konfigurasi Sistem), §9 (Hak Akses), §11.1 (Konfigurasi dasar), §12 (Konfirmasi PLN)](../00-analisis/sumber-konsep-pdf.txt) · Prefiks aturan bisnis: **BR-9xx**
>
> Konvensi kontrak, katalog FR, dan entitas: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) · Matriks hak akses: [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) · Aturan RBAC: [03-rbac-rules.md](../02-roles-permissions/03-rbac-rules.md)
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan PDF · **[ASUMSI]** inferensi penulis PRD (wajib divalidasi) · **[TBD]** belum ditentukan (disertai alasan & rekomendasi).

---

## 1. Ringkasan Modul

Modul **Konfigurasi Sistem (FR-CFG)** menyediakan halaman **Konfigurasi Sistem** (PDF §5 & §8) bagi Admin untuk mengatur parameter yang berdampak pada identitas, tampilan, perilaku peta WebGIS, data referensi/kategori infrastruktur, format laporan, dan mode pemeliharaan. PDF §8 menyatakan secara tegas bahwa pengaturan *"hanya tersedia untuk Admin dan dibatasi pada parameter yang aman dikelola melalui website"*.

Tabel kelompok konfigurasi pada PDF §8 memuat tujuh kelompok: *Identitas aplikasi* (`FR-CFG-001`), *Tampilan* (`FR-CFG-002`), *Peta* (`FR-CFG-003`), *Kategori data* (`FR-CFG-004`), *Pengguna* (dikelola pada modul terpisah [FR-USR-pengguna.md](FR-USR-pengguna.md)), *Laporan* (`FR-CFG-005`), dan *Pemeliharaan* (`FR-CFG-006`). Sebagai batasan keamanan fundamental, **`FR-CFG-007`** menegaskan larangan eksplisit PDF §8: **pengaturan teknis seperti koneksi database, password server, kunci rahasia, dan keamanan server TIDAK boleh disediakan sebagai formulir Admin** dan wajib dikelola developer atau administrator server di luar aplikasi web.

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-CFG-1 | Memberikan kendali terstruktur kepada Admin untuk menyesuaikan identitas, peta, kategori data, dan status operasional aplikasi tanpa mengubah kode sumber. | [TERKONFIRMASI] (PDF §3.1, §8) |
| T-CFG-2 | Menyediakan data referensi terkendali (jenis pembangkit, kategori tegangan, status aset) agar atribut infrastruktur terstandardisasi di seluruh formulir, peta, dan laporan. | [TERKONFIRMASI] kelompok kategori data (PDF §8); daftar final [TBD] (PDF §12) |
| T-CFG-3 | Menjamin keamanan infrastruktur dengan mengecualikan seluruh parameter teknis sensitif (koneksi DB, password server, kunci rahasia, keamanan server) dari antarmuka Admin. | [TERKONFIRMASI] (PDF §8) |
| T-CFG-4 | Menjaga keberlangsungan layanan melalui pesan pemberitahuan terpusat, mode pemeliharaan terkendali, nilai bawaan aman, dan jejak audit penuh atas setiap perubahan konfigurasi. | Pesan/mode [USULAN] (PDF §8); fallback & audit nilai lama/baru [ASUMSI] |

---

## 3. Daftar FR

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-CFG-001 | Konfigurasi identitas aplikasi | P1 | §2, §8, §11.1 | Pengaturan nama aplikasi, logo, favicon, dan deskripsi |
| FR-CFG-002 | Konfigurasi tampilan | P2 | §2, §8 | Pengaturan warna tema, informasi footer, dan elemen tampilan umum |
| FR-CFG-003 | Konfigurasi peta (peta dasar, pusat, zoom, simbol, legenda) | P1 | §2, §8, §11.1, §12 | Pengaturan peta dasar, koordinat pusat, zoom awal, layer batas wilayah, simbol, dan legenda |
| FR-CFG-004 | Konfigurasi kategori data (jenis pembangkit, kategori tegangan, status aset) | P0 | §4, §8, §11.1 | Pengelolaan daftar master jenis pembangkit, kategori tegangan, dan status aset |
| FR-CFG-005 | Konfigurasi laporan | P2 | §8, §12 | Pengaturan kolom, judul, filter bawaan, dan opsi periode laporan |
| FR-CFG-006 | Pesan pemberitahuan & mode pemeliharaan | P1 | §8 | Pengaturan banner pengumuman sistem dan saklar mode pemeliharaan |
| FR-CFG-007 | Batas pengaturan teknis (dikecualikan dari formulir Admin) | P0 | §8 | Larangan tegas menyediakan formulir/endpoint Admin untuk kredensial DB, password server, secret key, dan keamanan server |

> **Catatan cakupan PDF §8:** Kelompok *"Pengguna"* pada tabel PDF §8 (*aktif/nonaktif akun, reset sandi, dan penetapan role*) diuraikan lengkap pada modul [FR-USR-pengguna.md](FR-USR-pengguna.md) (`FR-USR-003`, `FR-USR-004`, `FR-USR-005`).

---

## 4. Tabel Hak Akses Modul

Mengacu 100% pada [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) §3.9 dan PDF §8–§9 (*Konfigurasi sistem: Admin = Ya, Petugas = Tidak, Viewer = Tidak*):

| Fitur / Aksi | Admin | Petugas | Viewer | Label & Catatan |
|---|---|---|---|---|
| Lihat & ubah Identitas aplikasi (`FR-CFG-001`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9; wewenang final sub-Admin [TBD] (PDF §12) |
| Lihat & ubah Tampilan (`FR-CFG-002`, P2) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9 |
| Lihat & ubah Peta (`FR-CFG-003`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9; semua peran hanya *membaca* hasilnya saat memuat peta |
| Kelola Kategori data (`FR-CFG-004`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9; hapus kategori terpakai ditolak (BR-910) |
| Lihat & ubah Konfigurasi laporan (`FR-CFG-005`, P2) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9 |
| Lihat & ubah Pemeliharaan & pesan (`FR-CFG-006`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9; pesan/halaman pemeliharaan dibaca publik |
| Pengaturan teknis: DB, password server, secret key, keamanan server (`FR-CFG-007`) | **Tidak ada formulir untuk siapa pun** | **Tidak** | **Tidak** | [TERKONFIRMASI] PDF §8; hanya developer/administrator server di luar web |

---

## 5. Aturan Bisnis Modul (BR-9xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-901 | Halaman dan endpoint perubahan Konfigurasi Sistem hanya dapat diakses oleh peran **Admin** dan dibatasi pada parameter aplikasi yang aman dikelola melalui web; permintaan dari Petugas/Viewer ditolak server (`403`). | [TERKONFIRMASI] | PDF §8, §9 |
| BR-902 | Penetapan final *"Siapa yang berwenang mengubah konfigurasi sistem"* (apakah seluruh Admin atau hanya Admin tertentu) berstatus **[TBD]** (PDF §12). Rekomendasi MVP: seluruh Admin aktif berwenang dengan audit penuh nilai lama/baru, dirancang agar sub-hak konfigurasi dapat ditambahkan kemudian tanpa menambah peran baru. | [TBD] | PDF §12; `02-permission-matrix.md` §4.5 |
| BR-903 | Pengaturan teknis — **koneksi database, password server, kunci rahasia (*secret key*), dan keamanan server** — **tidak boleh** disediakan sebagai formulir Admin, endpoint API baca/tulis, maupun diekspos dalam respons web; dikelola sepenuhnya oleh developer atau administrator server di luar webroot/kode sumber. | [TERKONFIRMASI] | PDF §8 |
| BR-904 | Seluruh parameter konfigurasi pada entitas `PENGATURAN` wajib memiliki nilai bawaan aman (*fallback default*) sesuai identitas awal PDF §2 (nama "ACEH POWER MAP", gaya korporat biru PLN/putih/abu-abu, peta dasar OpenStreetMap) apabila belum diisi atau terjadi galat pembacaan. | Identitas dasar [TERKONFIRMASI]; fallback [ASUMSI] | PDF §2 |
| BR-905 | Unggahan berkas konfigurasi (logo, favicon, ikon simbol, atau berkas batas wilayah) wajib divalidasi di sisi server terhadap ekstensi, tipe MIME isi berkas sebenarnya, dan ukuran maksimum (**[TBD]**), serta disimpan secara aman agar tidak dapat dieksekusi sebagai skrip PHP/JS. | [ASUMSI] & [TBD] | `01-api-requirements.md` API-SC-06 |
| BR-906 | Pengaturan warna tema dan elemen tampilan (`FR-CFG-002`) tetap memprioritaskan keterbacaan/kontras yang memadai dan konsistensi gaya korporat PT PLN (Persero) UID Aceh; standar resmi warna, simbol, dan format laporan PLN = **[TBD]**. | Gaya korporat [TERKONFIRMASI]; standar resmi [TBD] | PDF §2, §12 |
| BR-907 | Konfigurasi peta (`FR-CFG-003`) wajib menggunakan koordinat WGS 84 yang valid (lintang `-90..90`, bujur `-180..180`; rekomendasi validasi wilayah Aceh untuk pusat peta **[ASUMSI]**) dan tingkat zoom dalam rentang valid peta dasar (peta dasar bawaan: OpenStreetMap **[TERKONFIRMASI]** PDF §2). | Peta dasar [TERKONFIRMASI]; rentang & default [ASUMSI] | PDF §2, §8 |
| BR-908 | Perubahan konfigurasi yang berhasil disimpan langsung berlaku pada permintaan halaman/peta/laporan berikutnya (disertai invalidasi cache konfigurasi bila digunakan). | [ASUMSI] | — |
| BR-909 | Nama item pada masing-masing kategori data (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) wajib unik (*case-insensitive*) dalam kelompoknya agar pilihan formulir dan rekap laporan tidak duplikat. Daftar awal nilai resmi PLN = **[TBD]**. | [ASUMSI] & [TBD] | PDF §8, §12 |
| BR-910 | Penghapusan item kategori data (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) yang sedang direferensikan oleh data infrastruktur (Gardu Induk, Pembangkit, atau Transmisi) **wajib ditolak** oleh server (`409` `MASIH_DIGUNAKAN`). Admin harus memindahkan data terkait atau menonaktifkan item kategori daripada menghapusnya. | [ASUMSI] | `02-permission-matrix.md` §3.9; `fc-07-konfigurasi-sistem` |
| BR-911 | Konfigurasi laporan (`FR-CFG-005`) tidak boleh melonggarkan pembatasan visibilitas atribut Viewer (`FR-VAL-006`) maupun izin laporan per peran (`FR-RPT-004`); kolom yang terlarang bagi Viewer tetap disaring di sisi server meskipun diaktifkan pada konfigurasi laporan umum. | [ASUMSI] | PDF §10 |
| BR-912 | Saat mode pemeliharaan aktif (`FR-CFG-006`), pengunjung dan pengguna non-Admin melihat halaman pemberitahuan pemeliharaan (`503` `LAYANAN_PEMELIHARAAN`); jalur login dan akses Admin untuk menonaktifkan mode pemeliharaan harus tetap dapat digunakan (rincian perlakuan sesi non-Admin yang sudah login saat mode dinyalakan = **[TBD]**, rekomendasi: ditahan segera pada permintaan berikutnya **[ASUMSI]**). | Mode pemeliharaan [USULAN]; perilaku Admin/sesi [TBD] | PDF §8; `01-api-requirements.md` §7.6 |
| BR-913 | Setiap perubahan konfigurasi sistem wajib dicatat secara atomik pada `AUDIT_LOG` (`FR-AUD-001`) mencakup pelaku Admin, waktu, kelompok pengaturan, kunci, nilai lama, dan nilai baru. | Aktivitas dicatat [TERKONFIRMASI]; nilai lama/baru [ASUMSI] | PDF §6.1; `fc-07-konfigurasi-sistem` |

---

## FR-CFG-001 — Konfigurasi Identitas Aplikasi

- **Feature ID:** FR-CFG-001
- **Nama:** Konfigurasi identitas aplikasi
- **Deskripsi:** Memungkinkan Admin mengubah identitas visual dan tekstual aplikasi yang tampil di Landing/Login, bilah navigasi, tab browser, dan kepala laporan: **nama aplikasi**, **logo**, **favicon**, dan **deskripsi** (PDF §8).
- **Tujuan bisnis:** Memastikan identitas resmi PT PLN (Persero) UID Aceh dan nama sistem tetap konsisten serta mudah diperbarui tanpa campur tangan pengembang (PDF §2, §8).
- **Peran pengguna:** Admin (pengelola); seluruh pengguna & pengunjung (melihat hasil konfigurasi).
- **Prasyarat:** Admin telah login dengan sesi valid; penyimpanan berkas unggahan tersedia dan dapat ditulis oleh aplikasi di luar eksekusi skrip.
- **Pemicu:** Admin membuka menu **Konfigurasi Sistem → Identitas Aplikasi**, mengubah nilai/berkas, lalu menekan **Simpan**.
- **Alur utama:**
  1. Admin membuka tab/bagian **Identitas Aplikasi** pada halaman Konfigurasi Sistem.
  2. Sistem memverifikasi sesi Admin dan memuat nilai terkini dari `PENGATURAN` (nama aplikasi, pratinjau logo, pratinjau favicon, deskripsi).
  3. Admin mengubah nama aplikasi, deskripsi, dan/atau mengunggah berkas logo dan favicon baru.
  4. Admin menekan **Simpan**.
  5. Sistem memvalidasi token CSRF, panjang dan karakter teks, serta format/MIME/ukuran berkas logo & favicon di server (BR-905).
  6. Dalam transaksi MySQL, sistem menyimpan berkas yang lolos validasi dengan nama aman, memperbarui entri `PENGATURAN`, dan mencatat perubahan (nilai lama → baru) ke `AUDIT_LOG` (BR-913).
  7. Sistem memperbarui tampilan pratinjau dan menerapkan identitas baru pada permintaan halaman berikutnya (BR-908).
- **Alur alternatif:**
  - A1: Admin hanya mengubah nama/deskripsi tanpa mengunggah ulang logo/favicon → berkas logo dan favicon eksisting tetap dipertahankan.
  - A2: Admin memilih **Kembalikan ke Bawaan** → sistem mengembalikan nilai bawaan "ACEH POWER MAP" serta logo/favicon bawaan setelah konfirmasi (BR-904).
  - A3: Berkas logo/favicon gagal validasi (mis. berformat `.php`/`.exe` atau melebihi ukuran) → server menolak dengan pesan spesifik; konfigurasi lama tetap berlaku.
- **Perilaku sistem:** Seluruh teks nama dan deskripsi di-*escape* saat ditampilkan di HTML untuk mencegah XSS; berkas unggahan logo/favicon (rekomendasi format: PNG/SVG ter-sanitasi atau PNG/JPG/WebP untuk logo, ICO/PNG untuk favicon; batas ukuran **[TBD]**) disimpan dengan nama teracak/terkontrol dan header aman; jika berkas unggahan gagal dimuat di browser, *alt text* nama aplikasi tetap tampil.
- **Input:** `nama_aplikasi` (teks wajib), `deskripsi` (teks opsional), berkas `logo` (opsional), berkas `favicon` (opsional), `csrf_token`.
- **Output:** Entri terbaru pada `PENGATURAN`, berkas aset visual tersimpan, entri `AUDIT_LOG`, konfirmasi sukses.
- **Aturan validasi:** `nama_aplikasi` wajib diisi (tidak kosong/hanya spasi; batas panjang **[TBD]**, rekomendasi maks. 100 karakter **[ASUMSI]**); `deskripsi` dibatasi panjangnya (**[TBD]**); unggahan logo/favicon lolos pemeriksaan ekstensi + MIME aktual + batas ukuran (BR-905); token CSRF valid.
- **Aturan bisnis:** BR-901, BR-902, BR-904, BR-905, BR-908, BR-913.
- **Penanganan error:** Format/ukuran berkas ditolak → HTTP `415`/`413`/`422` (`BERKAS_DITOLAK`) dengan pesan batas yang berlaku; gagal menulis berkas ke disk → rollback pembaruan DB dan tampilkan pesan galat umum; gagal memuat konfigurasi saat render publik → gunakan nilai bawaan (BR-904).
- **Empty state:** Jika deskripsi/logo kustom belum pernah diatur → tampil label *"Menggunakan identitas bawaan (ACEH POWER MAP)"* beserta pratinjau aset bawaan.
- **Loading state:** Tombol Simpan dinonaktifkan dengan indikator proses selama unggahan dan penyimpanan berjalan.
- **Success state:** Pesan *"Identitas aplikasi berhasil diperbarui"* tampil; logo, favicon, dan nama baru terlihat setelah halaman diperbarui.
- **Failure state:** Nilai lama tetap utuh di basis data dan berkas lama tidak dihapus; pesan kesalahan tampil per kolom.
- **Edge case:** (a) Berkas gambar dinamai ulang menjadi `.png` padahal berisi skrip PHP → ditolak pemeriksaan MIME/isi berkas (BR-905); (b) nama aplikasi mengandung karakter khusus (`&`, `<`, `>`) → di-*escape* aman saat dirender pada `<title>` dan header; (c) gambar logo berdimensi sangat ekstrem (mis. 8000×50 px) → tetap dibatasi tampilan CSS (`max-height`/`object-fit`) atau ditolak validasi dimensi [ASUMSI].
- **Dependensi:** FR-AUTH-001, FR-AUTH-004, FR-AUD-001.
- **Prioritas:** P1
- **Sumber PDF:** §2, §8 (*Identitas aplikasi: Nama aplikasi, logo, favicon, dan deskripsi*), §11.1
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka Konfigurasi Identitas Aplikasi, **When** Admin mengubah nama aplikasi dan mengunggah berkas logo PNG valid lalu menekan Simpan, **Then** nilai tersimpan di `PENGATURAN`, perubahan tercatat di `AUDIT_LOG` (nilai lama & baru), dan halaman Landing serta bilah navigasi menampilkan nama dan logo baru.
  2. **Given** Admin mengunggah berkas non-gambar (mis. `.php` atau `.exe`) pada kolom logo, **When** formulir dikirim, **Then** server menolak unggahan dengan pesan `BERKAS_DITOLAK` dan logo sebelumnya tetap aktif.
  3. **Given** Admin menghapus/mengosongkan nama aplikasi dan mengirim formulir, **When** divalidasi server, **Then** sistem menolak dengan pesan wajib diisi tanpa mengubah konfigurasi aktif.
  4. **Given** Petugas atau Viewer mengirim permintaan langsung ke endpoint ubah identitas aplikasi, **When** server menerima permintaan, **Then** server menolak dengan HTTP `403` dan mencatatnya di audit log.

---

## FR-CFG-002 — Konfigurasi Tampilan

- **Feature ID:** FR-CFG-002
- **Nama:** Konfigurasi tampilan
- **Deskripsi:** Memungkinkan Admin menyesuaikan elemen tampilan umum aplikasi pada fase pengembangan lanjutan (P2), meliputi **warna tema**, **informasi footer**, dan **elemen tampilan umum** (PDF §8) tanpa merusak gaya korporat bersih PT PLN (Persero) UID Aceh (PDF §2).
- **Tujuan bisnis:** Memberikan fleksibilitas penyesuaian branding dan teks footer resmi instansi secara mandiri oleh Admin tanpa perlu perubahan kode (PDF §2, §8).
- **Peran pengguna:** Admin (pengelola); seluruh pengguna & pengunjung (melihat hasil tampilan).
- **Prasyarat:** Admin telah login; modul konfigurasi dasar telah aktif (pengembangan P2).
- **Pemicu:** Admin membuka menu **Konfigurasi Sistem → Tampilan**, mengubah warna tema/footer/elemen umum, dan menekan **Simpan**.
- **Alur utama:**
  1. Admin membuka bagian **Tampilan** pada halaman Konfigurasi Sistem.
  2. Sistem memuat nilai tampilan aktif dari `PENGATURAN` (warna utama/aksen, teks footer, opsi elemen umum seperti tampilan nama instansi atau posisi legenda ringkas **[ASUMSI]**).
  3. Admin memilih warna tema (dari palet korporat yang direkomendasikan atau kode warna heksadesimal valid) serta menyunting teks footer.
  4. Sistem menampilkan pratinjau langsung tampilan (tidak memengaruhi pengguna lain sebelum disimpan) [ASUMSI].
  5. Admin menekan **Simpan**.
  6. Sistem memvalidasi format kode warna, batas panjang teks footer, dan sanitasi teks di server.
  7. Dalam transaksi MySQL, sistem memperbarui `PENGATURAN` dan mencatat perubahan nilai lama → baru ke `AUDIT_LOG` (BR-913).
  8. Tampilan baru diterapkan pada permintaan halaman berikutnya (BR-908).
- **Alur alternatif:**
  - A1: Admin memilih **Reset ke Tema Bawaan PLN** → sistem memulihkan palet bawaan biru PLN, putih, dan abu-abu serta teks footer bawaan (PDF §2, BR-904).
  - A2: Warna yang dipilih memiliki rasio kontras teks yang rendah → sistem menampilkan peringatan keterbacaan [ASUMSI].
- **Perilaku sistem:** Nilai warna hanya diterima sebagai format hex sah (`#RRGGBB`) dan disuntikkan melalui variabel CSS aman (tidak pernah mengizinkan input CSS/HTML mentah guna mencegah *CSS/XSS injection*) [ASUMSI]; teks footer diperlakukan sebagai teks biasa ter-*escape* (bukan HTML bebas); nilai bawaan menjaga gaya korporat biru PLN, putih, dan abu-abu (PDF §2).
- **Input:** `warna_utama` (hex `#RRGGBB`), `warna_aksen` (opsional, hex `#RRGGBB`), `teks_footer` (teks), opsi elemen tampilan umum (daftar final **[TBD]**), `csrf_token`.
- **Output:** Nilai tampilan terbaru di `PENGATURAN`, entri `AUDIT_LOG`, konfirmasi sukses.
- **Aturan validasi:** Kode warna harus cocok pola `^#[0-9A-Fa-f]{6}$`; panjang teks footer dibatasi (**[TBD]**, rekomendasi maks. 250 karakter **[ASUMSI]**); tidak boleh mengandung tag HTML/skrip aktif; token CSRF valid.
- **Aturan bisnis:** BR-901, BR-902, BR-904, BR-906, BR-908, BR-913.
- **Penanganan error:** Format warna tidak valid → HTTP `422` pesan per kolom; gagal simpan DB → rollback dan pesan galat umum; nilai korup saat render → fallback ke tema bawaan PLN (BR-904).
- **Empty state:** Jika belum pernah dikustomisasi → menampilkan tema bawaan (biru PLN, putih, abu-abu) dengan keterangan *"Menggunakan tema bawaan"*.
- **Loading state:** Tombol Simpan dinonaktifkan dengan indikator proses selama penyimpanan.
- **Success state:** Pesan *"Pengaturan tampilan berhasil disimpan"* tampil dan variabel CSS/footer baru aktif pada seluruh halaman.
- **Failure state:** Tampilan eksisting tetap aktif dan pesan validasi/galat ditampilkan jelas.
- **Edge case:** (a) Admin memasukkan payload CSS berbahaya pada kolom warna (mis. `#000; } body{display:none}`) → ditolak oleh validasi regex ketat di server; (b) teks footer dikosongkan → area footer menampilkan informasi bawaan atau tetap rapi tanpa ruang kosong janggal; (c) browser pengguna masih menyimpan stylesheet lama → penanda versi/cache-busting memastikan tema baru termuat [ASUMSI].
- **Dependensi:** FR-AUTH-001, FR-AUTH-004, FR-CFG-001, FR-AUD-001.
- **Prioritas:** P2
- **Sumber PDF:** §2 (*dominasi biru PLN, putih, dan abu-abu*), §8 (*Tampilan: Warna tema, informasi footer, dan elemen tampilan umum*), §12 (*Standar simbol, warna*)
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka Konfigurasi Tampilan, **When** Admin memasukkan kode warna hex valid dan teks footer baru lalu menekan Simpan, **Then** pengaturan tersimpan, tercatat di `AUDIT_LOG` (nilai lama & baru), dan halaman aplikasi berikutnya menggunakan warna serta footer baru.
  2. **Given** Admin mengirim nilai warna dengan format tidak valid atau menyisipkan karakter HTML/CSS, **When** server memvalidasi permintaan, **Then** server menolak dengan HTTP `422` dan tampilan aktif tidak berubah.
  3. **Given** Admin menekan Reset ke Tema Bawaan PLN dan mengonfirmasi, **When** permintaan berhasil, **Then** seluruh halaman kembali ke palet bawaan biru PLN, putih, dan abu-abu.

---

## FR-CFG-003 — Konfigurasi Peta (Peta Dasar, Pusat, Zoom, Simbol, Legenda)

- **Feature ID:** FR-CFG-003
- **Nama:** Konfigurasi peta (peta dasar, pusat, zoom, simbol, legenda)
- **Deskripsi:** Memungkinkan Admin mengatur parameter perilaku dan tampilan peta WebGIS Leaflet: **peta dasar** (bawaan: OpenStreetMap, PDF §2), **koordinat pusat peta** wilayah Aceh, **tingkat zoom awal** (serta batas zoom bila diatur), **layer batas wilayah**, **simbol** (penanda titik GI/Pembangkit dan gaya garis Transmisi), dan **legenda** (PDF §8).
- **Tujuan bisnis:** Memastikan peta interaktif selalu terbuka pada cakupan Aceh yang tepat dengan simbol dan legenda yang jelas serta mudah disesuaikan dengan standar visual PLN (PDF §1, §8, §12).
- **Peran pengguna:** Admin (pengelola); Admin, Petugas, Viewer (mengonsumsi parameter ini saat memuat peta di `FR-MAP-001`, `FR-MAP-002`, `FR-MAP-007`).
- **Prasyarat:** Admin telah login; Leaflet.js dan peta dasar OpenStreetMap terpasang; data batas administrasi Aceh tersedia (`BATAS_WILAYAH`).
- **Pemicu:** Admin membuka menu **Konfigurasi Sistem → Peta**, mengubah parameter peta, dan menekan **Simpan**.
- **Alur utama:**
  1. Admin membuka bagian **Peta** pada halaman Konfigurasi Sistem.
  2. Sistem memuat parameter peta aktif dari `PENGATURAN` (peta dasar terpilih, latitude & longitude pusat awal, zoom awal, status tampil bawaan layer batas wilayah, pengaturan simbol warna/ikon per kelompok infrastruktur, dan label legenda) beserta peta pratinjau Leaflet [ASUMSI].
  3. Admin mengubah pilihan peta dasar (dari daftar penyedia peta dasar aman yang disetujui — default OpenStreetMap **[TERKONFIRMASI]** PDF §2), mengatur koordinat pusat & zoom awal (baik lewat angka maupun menggeser/memperbesar peta pratinjau [ASUMSI]), mengatur visibilitas bawaan/gaya layer batas wilayah, serta menyesuaikan simbol/warna dan teks legenda.
  4. Admin menekan **Simpan**.
  5. Sistem memverifikasi sesi Admin, token CSRF, keabsahan penyedia peta dasar (daftar putih), rentang latitude/longitude dan zoom, format kode warna/ketebalan garis, serta validasi berkas ikon simbol (jika unggahan ikon kustom didukung **[TBD]**, BR-905).
  6. Dalam transaksi MySQL, sistem menyimpan seluruh parameter ke `PENGATURAN`, menginvalidasi cache parameter peta (`EP-MAP-07`), dan mencatat nilai lama → baru ke `AUDIT_LOG` (BR-913).
  7. Sistem menampilkan konfirmasi sukses; pembukaan Peta WebGIS berikutnya langsung menggunakan pengaturan baru (BR-908).
- **Alur alternatif:**
  - A1: Admin ingin mengganti/memperbarui data GeoJSON batas wilayah administrasi Aceh (`BATAS_WILAYAH`) → jika disediakan sebagai sub-bagian layer batas, berkas GeoJSON wajib divalidasi sebagai `Polygon`/`MultiPolygon` WGS 84 yang sah sebelum menimpa data lama (sumber batas resmi Aceh **[TBD]**) [ASUMSI].
  - A2: Admin memilih **Kembalikan ke Bawaan Peta Aceh** → memulihkan peta dasar OpenStreetMap, pusat/zoom awal Aceh, dan simbol bawaan (BR-904).
- **Perilaku sistem:** Pilihan peta dasar dibatasi pada daftar putih penyedia tepercaya (default OpenStreetMap) agar tidak memicu *SSRF* atau melanggar CSP (`API-SC-04`) [ASUMSI]; parameter peta dibaca klien peta melalui endpoint konfigurasi peta (`EP-MAP-07`) yang hanya berisi parameter tampilan aman tanpa kunci rahasia/API key privat (BR-903); standar simbol & warna resmi PLN berstatus **[TBD]** (PDF §12), sehingga disediakan set simbol pembeda bawaan yang jelas antara GI, Pembangkit, dan Transmisi.
- **Input:** `peta_dasar` (kode penyedia dari daftar putih, default `osm`), `pusat_latitude` (desimal), `pusat_longitude` (desimal), `zoom_awal` (bilangan bulat), `tampil_batas_wilayah_awal` (boolean) & gaya garis batas, `simbol_gi`, `simbol_pembangkit`, `simbol_transmisi` (warna hex/ketebalan/ikon), `konfigurasi_legenda` (label/visibilitas bawaan), `csrf_token`.
- **Output:** Pengaturan peta terbaru pada `PENGATURAN`, entri `AUDIT_LOG`, konfirmasi sukses.
- **Aturan validasi:** `peta_dasar` harus berada dalam daftar putih yang didukung; `pusat_latitude` dalam rentang `-90..90` dan `pusat_longitude` dalam `-180..180` (dengan peringatan jika di luar cakupan geografis Aceh **[ASUMSI]**); `zoom_awal` dalam rentang valid peta dasar (mis. `1..18` untuk OSM **[ASUMSI]**); warna simbol/garis berformat hex `#RRGGBB`; ketebalan garis bilangan positif dalam rentang wajar; token CSRF valid.
- **Aturan bisnis:** BR-901, BR-902, BR-903, BR-904, BR-905, BR-906, BR-907, BR-908, BR-913.
- **Penanganan error:** Koordinat atau zoom di luar rentang → HTTP `422` pesan validasi per kolom; penyedia peta dasar tidak dikenali → HTTP `422`; gagal memuat peta pratinjau (mis. tile OSM tidak terjangkau) → formulir angka tetap berfungsi dengan peringatan jaringan; gagal simpan DB → rollback dan pesan galat umum.
- **Empty state:** Jika parameter peta belum pernah disimpan → sistem mengisi nilai bawaan wilayah Aceh dan peta dasar OpenStreetMap (BR-904).
- **Loading state:** Pratinjau peta menampilkan indikator muat; tombol Simpan dinonaktifkan saat pengiriman.
- **Success state:** Pesan *"Konfigurasi peta berhasil disimpan"* tampil; saat halaman Peta WebGIS (`FR-MAP-001`) dibuka, pusat peta, zoom, simbol, dan legenda sesuai pengaturan terbaru.
- **Failure state:** Konfigurasi peta lama tetap aktif sehingga Peta WebGIS tidak rusak; pesan kesalahan tampil per kolom.
- **Edge case:** (a) Admin memasukkan zoom awal terlalu tinggi atau pusat peta di luar Aceh → peringatan ditampilkan agar peta tidak terbuka pada area kosong; (b) simbol warna GI, Pembangkit, dan Transmisi diatur sangat mirip → sistem boleh memberi peringatan kontras pembeda [ASUMSI]; (c) jika kelak dipakai penyedia tile komersial yang butuh API key → kunci API tersebut **tidak** boleh disimpan atau diinput lewat formulir Admin ini (tunduk pada `FR-CFG-007` / BR-903).
- **Dependensi:** FR-AUTH-004, FR-MAP-001, FR-MAP-002, FR-MAP-003, FR-MAP-004, FR-MAP-005, FR-MAP-007, FR-CFG-007, FR-AUD-001.
- **Prioritas:** P1
- **Sumber PDF:** §2 (*Leaflet.js, OpenStreetMap*), §8 (*Peta: Peta dasar, pusat peta, zoom awal, layer batas wilayah, simbol, dan legenda*), §11.1, §12 (*Standar simbol, warna*)
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [fc-04-tampil-peta-detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka Konfigurasi Peta, **When** Admin mengubah koordinat pusat peta, zoom awal, dan warna garis Transmisi dengan nilai valid lalu menekan Simpan, **Then** nilai tersimpan di `PENGATURAN`, tercatat di `AUDIT_LOG`, dan saat pengguna membuka Peta WebGIS (`FR-MAP-001`), peta langsung memakai pusat, zoom, dan simbol baru.
  2. **Given** Admin memasukkan nilai `pusat_latitude = 120` atau `zoom_awal = 99`, **When** formulir dikirim, **Then** server menolak dengan HTTP `422` disertai pesan validasi per kolom tanpa mengubah konfigurasi peta aktif.
  3. **Given** konfigurasi peta belum pernah diubah oleh Admin, **When** Peta WebGIS dibuka, **Then** sistem menggunakan nilai bawaan aman (peta dasar OpenStreetMap, cakupan Aceh, dan legenda bawaan).
  4. **Given** Petugas atau Viewer mengirim permintaan langsung ke endpoint ubah konfigurasi peta, **When** server memprosesnya, **Then** server menolak dengan HTTP `403` dan mencatat percobaan tersebut di audit log.

---

## FR-CFG-004 — Konfigurasi Kategori Data (Jenis Pembangkit, Kategori Tegangan, Status Aset)

- **Feature ID:** FR-CFG-004
- **Nama:** Konfigurasi kategori data (jenis pembangkit, kategori tegangan, status aset)
- **Deskripsi:** Memungkinkan Admin mengelola tiga daftar data referensi inti yang digunakan seluruh modul infrastruktur, peta, dashboard, dan laporan: **Jenis Pembangkit** (`JENIS_PEMBANGKIT`), **Kategori Tegangan** (`KATEGORI_TEGANGAN`), dan **Status Aset** (`STATUS_ASET`) (PDF §8).
- **Tujuan bisnis:** Menjamin konsistensi penamaan kategori infrastruktur di seluruh aplikasi sehingga grafik dashboard, pencarian, filter peta, dan rekap laporan akurat dan bebas variasi ketikan manual (PDF §1, §4, §7.1, §8).
- **Peran pengguna:** Admin (pengelola); Admin & Petugas (menggunakan daftar sebagai pilihan *dropdown* di formulir CRUD infrastruktur); semua peran (menggunakan daftar pada filter daftar/peta/laporan).
- **Prasyarat:** Admin telah login dengan sesi valid; tabel referensi `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, dan `STATUS_ASET` tersedia.
- **Pemicu:** Admin membuka menu **Konfigurasi Sistem → Kategori Data**, lalu menambah, mengubah, menonaktifkan, atau mencoba menghapus item kategori.
- **Alur utama:**
  1. Admin membuka bagian **Kategori Data** dan memilih salah satu kelompok: **Jenis Pembangkit**, **Kategori Tegangan**, atau **Status Aset**.
  2. Sistem menampilkan daftar item yang ada beserta jumlah data infrastruktur yang sedang mereferensikan setiap item [ASUMSI] dan status aktif/nonaktif item.
  3. **Tambah item:** Admin mengisi nama item baru (dan kode/urutan opsional [ASUMSI]) lalu menekan **Simpan** → server memvalidasi keunikan nama (BR-909), menyimpan item, dan mencatat ke `AUDIT_LOG`.
  4. **Ubah item:** Admin menyunting nama item → jika item sedang dipakai oleh aset aktif, sistem menampilkan peringatan dampak bahwa perubahan nama akan tercermin pada seluruh aset & laporan terkait sebelum konfirmasi simpan (`fc-07-konfigurasi-sistem`) → server menyimpan dan mencatat nilai lama → baru ke `AUDIT_LOG`.
  5. **Hapus item:** Admin memilih **Hapus** pada sebuah item → server memeriksa keterkaitan referensial pada `GARDU_INDUK`, `PEMBANGKIT`, dan `TRANSMISI`. Jika tidak dipakai oleh data mana pun (termasuk arsip), sistem menghapus item setelah konfirmasi dan mencatat ke `AUDIT_LOG`.
- **Alur alternatif:**
  - A1: Admin mencoba menghapus item kategori yang sedang digunakan oleh ≥ 1 data infrastruktur → server **menolak** dengan HTTP `409` (`MASIH_DIGUNAKAN`) dan menampilkan jumlah/kelompok data yang masih memakainya (BR-910).
  - A2: Admin ingin menghentikan penggunaan suatu kategori yang sudah terpakai untuk input baru tanpa merusak data lama → Admin memilih aksi **Nonaktifkan** kategori (item tidak muncul lagi pada pilihan tambah data baru, tetapi tetap tampil benar pada data historis/filter laporan) [ASUMSI].
  - A3: Admin memasukkan nama kategori yang sudah ada (meski beda kapitalisasi) → server menolak sebagai duplikat (BR-909).
- **Perilaku sistem:** Seluruh modul (`FR-GI`, `FR-PBK`, `FR-TRM`, `FR-DASH`, `FR-RPT`) membaca pilihan kategori secara dinamis dari tabel referensi (tidak di-*hard-code* di antarmuka) [ASUMSI]; pemeriksaan keterkaitan referensial dan penghapusan dijalankan dalam transaksi MySQL yang diperkuat *foreign key constraint*; daftar awal nilai kategori (mis. jenis pembangkit, tingkat tegangan, dan status operasional resmi PLN) berstatus **[TBD]** menunggu konfirmasi PLN (PDF §12).
- **Input:** `kelompok_kategori` (`jenis_pembangkit`/`kategori_tegangan`/`status_aset`), `nama` item, `aktif` (boolean opsional), `id` item (untuk ubah/hapus), `csrf_token`.
- **Output:** Daftar referensi terbaru pada entitas terkait, jumlah pemakaian per item, entri `AUDIT_LOG`, konfirmasi sukses.
- **Aturan validasi:** `kelompok_kategori` harus salah satu dari 3 entitas sah; `nama` wajib diisi, di-*trim*, unik (*case-insensitive*) dalam kelompoknya (BR-909), panjang dibatasi (**[TBD]**); penghapusan wajib lolos pengecekan `jumlah_referensi == 0` (BR-910); token CSRF valid.
- **Aturan bisnis:** BR-901, BR-902, BR-908, BR-909, BR-910, BR-913.
- **Penanganan error:** Hapus kategori terpakai → HTTP `409` (`MASIH_DIGUNAKAN`) dengan pesan jelas *"Kategori tidak dapat dihapus karena masih digunakan oleh N data infrastruktur"*; nama duplikat → HTTP `422`; gagal DB → rollback dan pesan galat umum.
- **Empty state:** Jika suatu kelompok kategori belum memiliki item → tampilkan pesan *"Belum ada item kategori pada kelompok ini"* disertai tombol **Tambah Item Pertama** (dan peringatan bahwa formulir infrastruktur terkait membutuhkan minimal satu kategori aktif).
- **Loading state:** Indikator pemuatan pada tabel kategori dan penonaktifan tombol aksi selama proses simpan/hapus.
- **Success state:** Pesan konfirmasi tampil; perubahan langsung terlihat pada pilihan formulir GI/Pembangkit/Transmisi dan filter laporan.
- **Failure state:** Data kategori tidak berubah; pesan kesalahan tampil spesifik pada modal/formulir.
- **Edge case:** (a) Saat Admin membuka dialog hapus kategori yang tampak tidak terpakai (0 data), di detik yang sama seorang Petugas menyimpan aset baru memakai kategori tersebut → *foreign key* / transaksi DB menggagalkan penghapusan secara aman dengan `MASIH_DIGUNAKAN`; (b) Admin menonaktifkan seluruh item pada `STATUS_ASET` → sistem memberi peringatan bahwa formulir input tidak akan memiliki pilihan status aktif (atau mencegah menonaktifkan item aktif terakhir **[ASUMSI]**); (c) perubahan ejaan nama kategori (mis. *"150 kV"* → *"150 KV"*) pada item yang sama diizinkan tanpa dianggap duplikat dirinya sendiri.
- **Dependensi:** FR-AUTH-004, FR-GI-003/004, FR-PBK-003/004, FR-TRM-003/004, FR-DASH-001, FR-RPT-001/002, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §4.1–§4.3, §7.1, §8 (*Kategori data: Jenis pembangkit, kategori tegangan, dan status aset*), §11.1, §12
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [erd-01-utama](../11-diagrams/erd/erd-01-utama.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka Konfigurasi Kategori Data kelompok `Jenis Pembangkit`, **When** Admin menambah item baru dengan nama unik dan menekan Simpan, **Then** item tersimpan di `JENIS_PEMBANGKIT`, tercatat di `AUDIT_LOG`, dan langsung tersedia pada pilihan formulir tambah/ubah Pembangkit (`FR-PBK-003`).
  2. **Given** kategori `Status Aset` X masih direferensikan oleh 3 data Gardu Induk, **When** Admin mencoba menghapus kategori X (baik lewat UI maupun permintaan langsung ke server), **Then** server menolak dengan HTTP `409` (`MASIH_DIGUNAKAN`) dan kategori X beserta 3 data GI tetap utuh.
  3. **Given** kategori `Kategori Tegangan` Y belum digunakan oleh data infrastruktur mana pun, **When** Admin menghapus kategori Y dan mengonfirmasi, **Then** kategori Y terhapus dari basis data dan kejadian penghapusan tercatat di `AUDIT_LOG`.
  4. **Given** item `PLTD` sudah terdaftar pada `Jenis Pembangkit`, **When** Admin mencoba menambah item baru bernama `pltd`, **Then** server menolak dengan pesan validasi nama kategori sudah ada.

---

## FR-CFG-005 — Konfigurasi Laporan

- **Feature ID:** FR-CFG-005
- **Nama:** Konfigurasi laporan
- **Deskripsi:** Memungkinkan Admin mengatur parameter penyajian modul Laporan pada pengembangan bertahap (P2), mencakup **kolom yang ditampilkan**, **judul laporan**, **filter yang tersedia/bawaan**, dan **opsi periode laporan** (PDF §8), tanpa melanggar batas visibilitas peran (`FR-VAL-006`, `FR-RPT-004`).
- **Tujuan bisnis:** Memudahkan penyesuaian struktur dan judul laporan terhadap kebutuhan pelaporan berkala PT PLN (Persero) UID Aceh tanpa mengubah kode program (PDF §8, §12).
- **Peran pengguna:** Admin (pengelola); seluruh pengguna yang berhak atas laporan (melihat hasil konfigurasi di `FR-RPT`).
- **Prasyarat:** Admin telah login; modul Laporan (`FR-RPT-001`..`005`) dan aturan visibilitas atribut (`FR-VAL-006`) telah berjalan.
- **Pemicu:** Admin membuka menu **Konfigurasi Sistem → Laporan**, mengubah pengaturan kolom/judul/filter/periode, dan menekan **Simpan**.
- **Alur utama:**
  1. Admin membuka bagian **Laporan** pada halaman Konfigurasi Sistem.
  2. Sistem memuat pengaturan laporan saat ini dari `PENGATURAN` untuk setiap jenis rekap (Gardu Induk, Pembangkit, Transmisi, Rekap Gabungan).
  3. Admin menyunting judul laporan, memilih daftar dan urutan kolom yang ditampilkan (dari daftar atribut sah entitas terkait), memilih filter yang diaktifkan, dan mengatur rentang/preset periode laporan bawaan (mis. bulanan/triwulan/tahunan **[TBD]**).
  4. Admin menekan **Simpan**.
  5. Sistem memverifikasi sesi Admin, token CSRF, keabsahan setiap nama kolom/filter terhadap skema resmi, minimal 1 kolom aktif terpilih per laporan, dan konsistensi periode.
  6. Dalam transaksi MySQL, sistem menyimpan konfigurasi ke `PENGATURAN` dan mencatat nilai lama → baru ke `AUDIT_LOG` (BR-913).
  7. Perubahan diterapkan saat pengguna membuka atau mengunduh/mengekspor laporan berikutnya (BR-908), dengan tetap menerapkan penyaringan atribut Viewer (BR-911).
- **Alur alternatif:**
  - A1: Admin memilih semua kolom untuk ditampilkan pada laporan GI, lalu Viewer membuka laporan tersebut → server tetap menyaring dan hanya menyertakan irisan antara kolom aktif laporan dengan *whitelist* atribut Viewer (`FR-VAL-006`) (BR-911).
  - A2: Admin memilih **Kembalikan ke Bawaan Laporan** → memulihkan judul, kolom, dan filter standar.
- **Perilaku sistem:** Nama kolom hanya dapat dipilih dari daftar putih atribut entitas (mencegah penyuntikan nama kolom SQL); standar kop/judul dan format laporan resmi PLN berstatus **[TBD]** (PDF §12); konfigurasi ini juga dapat menampung tabel matriks izin per jenis laporan × peran (terintegrasi dengan `FR-RPT-004`) bila diputuskan PLN **[ASUMSI]**.
- **Input:** `jenis_laporan`, `judul_laporan` (teks wajib), `daftar_kolom` (array kode kolom sah, minimal 1), `filter_aktif` (array kode filter sah), `periode_bawaan` (nilai preset/rentang **[TBD]**), `csrf_token`.
- **Output:** Konfigurasi laporan terbaru di `PENGATURAN`, entri `AUDIT_LOG`, konfirmasi sukses.
- **Aturan validasi:** `judul_laporan` wajib diisi dan di-*escape*; setiap kode kolom dan filter harus termasuk daftar putih yang valid untuk jenis laporan tersebut; `daftar_kolom` minimal berisi 1 kolom; nilai periode valid; token CSRF valid.
- **Aturan bisnis:** BR-901, BR-902, BR-904, BR-908, BR-911, BR-913.
- **Penanganan error:** Kolom kosong atau kode kolom tidak valid → HTTP `422` pesan validasi spesifik; gagal simpan DB → rollback dan pesan galat umum.
- **Empty state:** Jika belum pernah dikustomisasi → menampilkan konfigurasi bawaan dengan seluruh kolom standar aktif.
- **Loading state:** Tombol Simpan dinonaktifkan dengan indikator proses selama permintaan berlangsung.
- **Success state:** Pesan *"Konfigurasi laporan berhasil disimpan"* tampil; modul `FR-RPT` mencerminkan judul, kolom, filter, dan periode baru.
- **Failure state:** Konfigurasi laporan lama tetap berlaku dan pesan kesalahan tampil jelas.
- **Edge case:** (a) Admin menonaktifkan kolom yang sedang dipakai sebagai parameter urutan/filter di bookmark pengguna → modul laporan melakukan fallback aman ke urutan bawaan tanpa galat; (b) kolom atribut sensitif diaktifkan Admin pada konfigurasi laporan → sistem menampilkan catatan pengingat bahwa kolom bertanda internal tetap disembunyikan dari Viewer (BR-911); (c) judul laporan memuat karakter khusus → di-*escape* aman pada tampilan web dan judul berkas ekspor.
- **Dependensi:** FR-AUTH-004, FR-VAL-006, FR-RPT-001, FR-RPT-002, FR-RPT-003, FR-RPT-004, FR-RPT-005, FR-AUD-001.
- **Prioritas:** P2
- **Sumber PDF:** §8 (*Laporan: Kolom, judul, filter, dan periode laporan*), §12 (*format laporan jika tersedia*)
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin membuka Konfigurasi Laporan untuk rekap Gardu Induk, **When** Admin mengubah judul laporan dan memilih subset kolom sah lalu menekan Simpan, **Then** pengaturan tersimpan, tercatat di `AUDIT_LOG`, dan halaman `FR-RPT-001` menampilkan judul serta kolom baru tersebut.
  2. **Given** Admin mengaktifkan kolom berkategori internal pada konfigurasi laporan, **When** Viewer membuka laporan tersebut, **Then** server tetap menyaring keluar kolom internal tersebut sesuai `FR-VAL-006` (BR-911).
  3. **Given** Admin mencoba menyimpan konfigurasi laporan tanpa memilih satu pun kolom (0 kolom) atau menyisipkan nama kolom tak dikenal, **When** server memvalidasi permintaan, **Then** server menolak dengan HTTP `422` tanpa mengubah pengaturan aktif.

---

## FR-CFG-006 — Pesan Pemberitahuan & Mode Pemeliharaan

- **Feature ID:** FR-CFG-006
- **Nama:** Pesan pemberitahuan & mode pemeliharaan
- **Deskripsi:** Memungkinkan Admin mengelola **pesan pemberitahuan** (*banner* pengumuman sistem pada halaman Landing/dashboard) serta menyalakan atau mematikan **mode pemeliharaan** (*maintenance mode*) saat sistem sedang dalam pemutakhiran data besar atau pemeliharaan terjadwal (PDF §8).
- **Tujuan bisnis:** Memberikan komunikasi transparan kepada pengguna mengenai jadwal pemeliharaan atau informasi penting, serta mencegah penulisan data parsial/konflik saat pemeliharaan berlangsung (PDF §8).
- **Peran pengguna:** Admin (pengelola); seluruh pengunjung & pengguna (melihat pesan pemberitahuan / halaman pemeliharaan).
- **Prasyarat:** Admin telah login dengan sesi valid.
- **Pemicu:** Admin membuka menu **Konfigurasi Sistem → Pemeliharaan**, mengubah teks/status pesan pemberitahuan atau saklar mode pemeliharaan, dan menekan **Simpan**.
- **Alur utama:**
  1. Admin membuka bagian **Pemeliharaan** pada halaman Konfigurasi Sistem.
  2. Sistem memuat status terkini dari `PENGATURAN`: status pesan pemberitahuan (aktif/nonaktif), isi pesan pemberitahuan, status mode pemeliharaan (aktif/nonaktif), dan teks pesan halaman pemeliharaan.
  3. Admin menyunting isi pesan pemberitahuan dan/atau mengubah status mode pemeliharaan.
  4. Jika Admin mengaktifkan **Mode Pemeliharaan**, sistem menampilkan dialog konfirmasi yang menjelaskan dampaknya terhadap pengguna non-Admin dan memastikan Admin tetap dapat mengakses sistem untuk menonaktifkannya kembali (BR-912).
  5. Admin menekan **Simpan** dan mengonfirmasi.
  6. Sistem memverifikasi sesi Admin, token CSRF, dan validasi panjang/sanitasi teks pesan di server.
  7. Dalam transaksi MySQL, sistem memperbarui `PENGATURAN` dan mencatat nilai lama → baru ke `AUDIT_LOG` (BR-913).
  8. Saat pesan pemberitahuan aktif, banner tampil pada Landing dan/atau dashboard; saat mode pemeliharaan aktif, permintaan non-Admin menerima halaman pemeliharaan (`503` `LAYANAN_PEMELIHARAAN`) dengan teks pesan tersebut (BR-912).
- **Alur alternatif:**
  - A1: Mode pemeliharaan aktif dan Admin (yang sudah login atau baru akan login lewat halaman Login) mengakses sistem → Admin tetap diizinkan masuk dan melihat banner pengingat mencolok *"Mode Pemeliharaan Sedang Aktif"* beserta pintasan untuk menonaktifkannya [ASUMSI; rincian perilaku final **[TBD]**].
  - A2: Mode pemeliharaan aktif dan Petugas/Viewer mencoba login atau mengirim permintaan API/AJAX → server menolak dengan HTTP `503` (`LAYANAN_PEMELIHARAAN`) dan menampilkan pesan pemeliharaan (`fc-01-login-rbac`).
  - A3: Admin menonaktifkan mode pemeliharaan → sistem segera kembali normal bagi seluruh peran pada permintaan berikutnya.
- **Perilaku sistem:** Pemeriksaan mode pemeliharaan dilakukan di lapisan penjaga permintaan terpusat (*middleware*/front controller PHP Native) sebelum pemrosesan modul lain; teks pesan di-*escape* terhadap XSS (teks biasa tanpa HTML/JS mentah); pesan pemberitahuan kosong saat saklar pesan aktif ditolak validasi; bila mode pemeliharaan aktif tanpa pesan khusus, sistem menampilkan pesan bawaan aman (*"Sistem sedang dalam pemeliharaan terjadwal. Silakan coba kembali beberapa saat lagi."*).
- **Input:** `pesan_pemberitahuan_aktif` (boolean), `isi_pesan_pemberitahuan` (teks), `mode_pemeliharaan_aktif` (boolean), `isi_pesan_pemeliharaan` (teks), `csrf_token`.
- **Output:** Pengaturan pemeliharaan terbaru di `PENGATURAN`, entri `AUDIT_LOG`, pembaruan banner/status layanan.
- **Aturan validasi:** Jika `pesan_pemberitahuan_aktif = true`, `isi_pesan_pemberitahuan` wajib tidak kosong; batas panjang pesan ditetapkan (**[TBD]**, rekomendasi maks. 500 karakter **[ASUMSI]**); semua flag bertipe boolean sah; token CSRF valid.
- **Aturan bisnis:** BR-901, BR-902, BR-904, BR-908, BR-912, BR-913.
- **Penanganan error:** Pesan wajib kosong saat banner diaktifkan → HTTP `422`; gagal simpan DB → rollback dan pesan galat umum; kegagalan membaca status pemeliharaan pada permintaan publik → anggap tidak dalam mode pemeliharaan atau tampilkan error 500 aman tanpa mengekspos detail teknis.
- **Empty state:** Saat pesan pemberitahuan dan mode pemeliharaan nonaktif → tidak ada banner pada halaman pengguna; di halaman Konfigurasi tampil status *"Normal (Operasional)"*.
- **Loading state:** Tombol Simpan/Konfirmasi dinonaktifkan dengan indikator proses selama transaksi berlangsung.
- **Success state:** Pesan *"Pengaturan pemeliharaan berhasil disimpan"* tampil; jika mode pemeliharaan aktif, indikator visual permanen tampil di bilah atas Admin.
- **Failure state:** Status layanan tidak berubah dan pesan kesalahan ditampilkan.
- **Edge case:** (a) Admin tidak sengaja logout saat mode pemeliharaan aktif → halaman login tetap dapat memverifikasi kredensial dan meloloskan akun ber-role `Admin` agar sistem tidak pernah terkunci permanen (BR-912) [ASUMSI]; (b) Petugas sedang mengisi formulir panjang ketika mode pemeliharaan dinyalakan → permintaan simpan mengembalikan `503` dengan pesan pemeliharaan sehingga data tidak tersimpan setengah-setengah; (c) Admin mematikan banner pemberitahuan → teks pesan terakhir dapat tetap tersimpan di kolom input sebagai draf untuk pemakaian ulang [ASUMSI].
- **Dependensi:** FR-AUTH-001, FR-AUTH-002, FR-AUTH-004, FR-AUD-001.
- **Prioritas:** P1
- **Sumber PDF:** §8 (*Pemeliharaan: Pesan pemberitahuan dan mode pemeliharaan*)
- **TBD & rekomendasi:** *Alasan:* PDF §8 tidak merinci apakah Admin tetap bisa login saat mode pemeliharaan aktif dan bagaimana nasib sesi Petugas/Viewer yang sedang berjalan. *Rekomendasi:* Admin tetap dapat login dan mengakses penuh sistem untuk memulihkan mode normal, sedangkan seluruh permintaan Petugas/Viewer/anonim (termasuk sesi aktif) ditahan dengan HTTP `503` hingga mode dimatikan.
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin mengaktifkan pesan pemberitahuan dengan isi tertentu dan menyimpan, **When** pengunjung membuka Landing (`FR-AUTH-001`), **Then** banner pemberitahuan tampil dengan isi teks yang telah di-*escape* aman.
  2. **Given** Admin mengaktifkan Mode Pemeliharaan, **When** pengguna ber-role Petugas atau Viewer (atau pengunjung anonim) mengakses halaman utama atau mengirim permintaan API, **Then** server mengembalikan status `503` (`LAYANAN_PEMELIHARAAN`) dengan pesan pemeliharaan dan tidak memproses operasi data.
  3. **Given** Mode Pemeliharaan sedang aktif, **When** Admin login atau mengakses halaman Konfigurasi Sistem untuk menonaktifkan mode tersebut, **Then** Admin tetap dapat masuk, melihat indikator mode aktif, dan mengembalikan sistem ke status normal; perubahan tercatat di `AUDIT_LOG`.
  4. **Given** Admin menonaktifkan pesan pemberitahuan, **When** halaman Landing/dashboard dimuat ulang, **Then** banner pemberitahuan tidak lagi ditampilkan.

---

## FR-CFG-007 — Batas Pengaturan Teknis (Dikecualikan dari Formulir Admin)

- **Feature ID:** FR-CFG-007
- **Nama:** Batas pengaturan teknis (dikecualikan dari formulir Admin)
- **Deskripsi:** Menetapkan batasan keamanan arsitektural yang **secara mutlak melarang** penyediaan formulir antarmuka Admin, menu konfigurasi web, maupun endpoint API aplikasi untuk melihat atau mengubah pengaturan teknis sensitif: **koneksi database** (host, port, nama DB, username/password DB), **password server**, **kunci rahasia (*secret key*/kunci enkripsi/token rahasia)**, dan **konfigurasi keamanan server** (PDF §8). Seluruh pengaturan teknis tersebut hanya dikelola oleh **developer atau administrator server** di luar aplikasi web (mis. berkas konfigurasi/variabel lingkungan di luar *webroot* dengan hak akses sistem operasi terbatas). **[TERKONFIRMASI]**
- **Tujuan bisnis:** Mencegah pengambilalihan server/basis data, kebocoran kredensial infrastruktur, maupun kesalahan konfigurasi fatal akibat kompromi akun Admin web atau kesalahan operasional melalui antarmuka browser (PDF §8).
- **Peran pengguna:** Berlaku sebagai batasan mutlak bagi **semua peran aplikasi** (`Admin`, `Petugas`, `Viewer`, dan anonim); pengelolaan parameter teknis hanya oleh **Developer / Administrator Server** di luar aplikasi web (`uc-04-pengguna-konfigurasi`).
- **Prasyarat:** Pemisahan berkas konfigurasi teknis (variabel lingkungan atau berkas konfigurasi di luar *webroot* PHP) telah diterapkan sejak tahap instalasi/deployment; daftar putih kunci `PENGATURAN` yang boleh dikelola lewat web telah didefinisikan secara eksplisit.
- **Pemicu:** Setiap permintaan ke halaman Konfigurasi Sistem, setiap upaya baca/tulis pada entitas `PENGATURAN`, serta proses tinjauan desain/keamanan (*security review*) dan UAT.
- **Alur utama:**
  1. Admin membuka halaman **Konfigurasi Sistem**.
  2. Sistem hanya merender kelompok konfigurasi aman yang masuk daftar putih (`FR-CFG-001` s.d. `FR-CFG-006`) dan **tidak** menyediakan tab, formulir, maupun tautan apa pun untuk koneksi database, password server, kunci rahasia, atau pengaturan keamanan server.
  3. Secara opsional, halaman Konfigurasi dapat menampilkan catatan informasi statis (tanpa nilai rahasia apa pun) bahwa pengaturan teknis server/basis data dikelola oleh administrator server di luar aplikasi [ASUMSI].
  4. Pada lapisan server PHP Native, setiap endpoint baca/ubah konfigurasi memvalidasi kunci pengaturan terhadap **daftar putih eksplisit** (*strict allowlist*) kunci aman.
  5. Apabila terdapat permintaan langsung (mis. manipulasi HTTP request) yang mencoba membaca atau menulis kunci di luar daftar putih (seperti `db_host`, `db_password`, `secret_key`, dll.), server langsung menolak permintaan (`403`/`422`), tidak mengakses berkas konfigurasi server, dan mencatat percobaan anomali ke `AUDIT_LOG` (`FR-AUD-001`).
  6. Pengaturan teknis dibaca secara internal oleh backend PHP dari variabel lingkungan / berkas konfigurasi di luar *webroot* (`API-SC-07`) dan tidak pernah diserialisasi ke HTML, JavaScript klien, GeoJSON, pesan galat, maupun `AUDIT_LOG`.
- **Alur alternatif:**
  - A1: Developer/Administrator Server perlu mengubah kredensial database atau merotasi kunci rahasia → dilakukan langsung melalui akses server/deployment terotorisasi di luar aplikasi web (tanpa melewati UI ACEH POWER MAP).
  - A2: Terjadi kegagalan koneksi basis data akibat kesalahan konfigurasi teknis server → aplikasi menampilkan halaman error `500` generik ramah pengguna tanpa menampilkan host, user, password DB, maupun *stack trace* PHP (`API-ER-04`).
- **Perilaku sistem:**
  - **Ketiadaan mutlak di UI:** Tidak ada formulir, kolom, atau tombol bagi Admin maupun peran lain untuk melihat/mengubah koneksi DB, password server, *secret key*, atau konfigurasi keamanan server (**[TERKONFIRMASI]** PDF §8).
  - **Ketiadaan mutlak di API & tabel `PENGATURAN`:** Tidak ada endpoint untuk membaca/mengubah parameter teknis (`EP-CFG-07`), dan tabel `PENGATURAN` di MySQL tidak boleh menyimpan kredensial DB, password server, maupun kunci rahasia [ASUMSI].
  - **Proteksi kebocoran:** Mode tampilan galat PHP (`display_errors`) dimatikan di lingkungan produksi (`API-ER-04`); berkas konfigurasi teknis berada di luar *webroot* atau dilindungi aturan web server agar tidak dapat diunduh lewat browser (`API-SC-07`) [ASUMSI].
- **Input:** Setiap permintaan HTTP/API yang menyasar halaman atau endpoint konfigurasi (beserta daftar kunci konfigurasi yang dikirim).
- **Output:** Hanya konfigurasi aman dalam daftar putih yang dilayani; permintaan terhadap kunci teknis/tak dikenal ditolak dan dicatat ke audit log; tidak ada data rahasia dalam respons mana pun.
- **Aturan validasi:** Daftar putih (*allowlist*) ketat untuk seluruh kunci `PENGATURAN` yang dapat dibaca/ditulis melalui aplikasi; segala kunci di luar daftar putih otomatis ditolak (*fail-closed*).
- **Aturan bisnis:** BR-901, BR-903, BR-913 (serta BR-111 pada `FR-AUTH` dan `API-P-06`/`API-SC-07`).
- **Penanganan error:** Percobaan pengiriman kunci teknis/di luar allowlist ke endpoint konfigurasi → HTTP `403` (`TIDAK_BERHAK`) atau `422` (`VALIDASI_GAGAL`) dengan pesan generik tanpa mengungkap keberadaan parameter server, plus pencatatan di `AUDIT_LOG`; kegagalan membaca berkas env/konfigurasi server → HTTP `500` generik ke klien, detail hanya di log server internal.
- **Empty state:** Tidak berlaku (batasan keamanan selalu aktif sejak sistem berjalan).
- **Loading state:** Tidak berlaku.
- **Success state:** Seluruh fungsi konfigurasi aman (`FR-CFG-001`..`006`) beroperasi normal sementara seluruh parameter teknis terisolasi penuh dari antarmuka web dan bebas dari kebocoran pada HTML/API/pesan error.
- **Failure state:** Munculnya input, tampilan, endpoint, atau kebocoran nilai kredensial DB/password server/kunci rahasia pada antarmuka web atau respons HTTP dianggap **cacat keamanan kritis (blocker rilis P0)**.
- **Edge case:** (a) Admin yang sah mencoba menyuntikkan parameter `kunci=db_password` via manipulasi payload POST ke endpoint `PENGATURAN` → ditolak oleh allowlist server dan tercatat di `AUDIT_LOG`; (b) seseorang mengakses URL berkas seperti `/.env` atau `/config.php` lewat browser → web server menolak (403/404) dan berkas konfigurasi ditempatkan di luar *webroot*; (c) fungsi ekspor/dump halaman error atau *debug* tak sengaja aktif → harus dipastikan nonaktif sebelum rilis produksi; (d) jika kelak integrasi peta berbayar atau SMTP ditambahkan di masa depan, kunci API/kredensialnya tetap tunduk pada FR-CFG-007 (dikelola di server, bukan di formulir Admin).
- **Dependensi:** FR-AUTH-004, FR-CFG-001..006, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §8 (*"Pengaturan teknis seperti koneksi database, password server, kunci rahasia, dan keamanan server tidak disediakan sebagai formulir Admin. Pengaturan tersebut dikelola developer atau administrator server."*) **[TERKONFIRMASI]**
- **Diagram terkait:** [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [deployment-01-deployment](../11-diagrams/uml-lain/deployment-01-deployment.md) · [component-01-arsitektur](../11-diagrams/uml-lain/component-01-arsitektur.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin yang sah masuk ke seluruh sub-halaman Konfigurasi Sistem, **When** seluruh antarmuka dan kode sumber HTML/JS klien diperiksa, **Then** tidak ditemukan formulir, input, maupun tampilan nilai untuk koneksi database, password server, kunci rahasia, atau pengaturan keamanan server.
  2. **Given** Admin mengirim permintaan HTTP langsung ke endpoint penyimpanan konfigurasi dengan menyertakan kunci di luar daftar putih (mis. `db_host`, `db_pass`, `secret_key`, `server_security`), **When** server memproses permintaan, **Then** server menolak dengan HTTP `403`/`422`, tidak menulis ke berkas konfigurasi maupun basis data, dan mencatat percobaan tersebut di `AUDIT_LOG`.
  3. **Given** terjadi kesalahan koneksi MySQL atau kesalahan internal server pada lingkungan produksi, **When** pengguna mengakses aplikasi, **Then** sistem hanya menampilkan pesan galat generik `500` tanpa membocorkan nama host, nama basis data, kredensial, jalur berkas server, maupun *stack trace*.
  4. **Given** pengunjung mencoba mengakses langsung URL konfigurasi (mis. `/.env` atau berkas konfigurasi PHP) melalui browser, **When** server merespons, **Then** berkas tidak dapat diunduh atau dibaca (berkas konfigurasi berada di luar *webroot* / diblokir web server).
