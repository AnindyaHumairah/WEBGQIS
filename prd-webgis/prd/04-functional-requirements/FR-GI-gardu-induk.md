# FR-GI — Modul Gardu Induk (Daftar, Detail, Tambah, Ubah, Hapus, Dokumentasi, Koordinat)

> Bagian dari PRD ACEH POWER MAP (PT PLN (Persero) UID Aceh). Sumber kebenaran: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (disingkat **PDF §x**). Konvensi label dan katalog FR: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).
> Label status informasi: **[TERKONFIRMASI]** (keputusan tertulis di PDF) · **[USULAN]** (rancangan awal/usulan di PDF) · **[ASUMSI]** (inferensi penulis PRD, perlu divalidasi) · **[TBD]** (belum ditentukan; alasan + rekomendasi dijelaskan).

---

## 1. Ringkasan Modul

Modul **Gardu Induk (GI)** mengelola data titik lokasi dan informasi Gardu Induk di wilayah Aceh. Modul ini menyediakan halaman **Gardu Induk** (PDF §5: "Daftar, pencarian, detail, dan pengelolaan data gardu induk") yang terdiri dari:

- daftar GI dengan pencarian, filter, pengurutan, dan paginasi (FR-GI-001);
- detail satu GI (FR-GI-002);
- formulir tambah (FR-GI-003), ubah (FR-GI-004), dan hapus (FR-GI-005);
- pengelolaan dokumentasi pendukung (FR-GI-006);
- penentuan koordinat melalui peta Leaflet (FR-GI-007).

Data GI yang tersimpan di modul ini menjadi sumber bagi layer titik GI pada Peta WebGIS (FR-MAP-003), kartu/grafik Dashboard (FR-DASH-001..003), rekap Laporan (FR-RPT-001), dan relasi asal/tujuan jalur Transmisi (FR-TRM-008). Setiap penyimpanan, perubahan, dan penghapusan melewati validasi (FR-VAL-001/002/004), mencatat sumber dan waktu pembaruan (FR-VAL-005), serta menulis audit log (FR-AUD-001).

## 2. Tujuan

| # | Tujuan | Sumber |
|---|---|---|
| T1 | Menyediakan data GI yang terstruktur dan dapat dipercaya sebagai dasar peta dan laporan ("data terstruktur, informasi bersumber jelas") | PDF §1, §10 |
| T2 | Memungkinkan Admin dan Petugas menambah dan memperbarui atribut, lokasi, dan dokumentasi GI sesuai kewenangan | PDF §3.1, §3.2, §9 |
| T3 | Memungkinkan semua role melihat daftar dan detail GI sesuai izin (Viewer: baca-saja) | PDF §3.3, §9 |
| T4 | Menjamin koordinat GI berasal dari data yang dapat diverifikasi dan berada di lokasi aset yang benar | PDF §4 (catatan), §10 |
| T5 | Menjaga integritas relasi GI dengan jalur Transmisi saat data dihapus | [ASUMSI] |

## 3. Daftar FR dalam Modul

| ID | Nama | Prioritas | Ringkasan |
|---|---|---|---|
| FR-GI-001 | Daftar, pencarian, filter, urut Gardu Induk | P0 | Tabel GI + paginasi, pencarian nama/kode/kabupaten, filter kab/kota–status–tegangan, urut kolom |
| FR-GI-002 | Detail Gardu Induk | P0 | Halaman/panel detail seluruh atribut yang diizinkan per role |
| FR-GI-003 | Tambah Gardu Induk | P0 | Formulir tambah dengan validasi, deteksi duplikasi, audit log |
| FR-GI-004 | Ubah Gardu Induk | P0 | Formulir ubah atribut, lokasi, status; audit log nilai lama → baru |
| FR-GI-005 | Hapus Gardu Induk | P1 | Penghapusan (soft-delete [ASUMSI]) oleh Admin dengan pemeriksaan relasi Transmisi |
| FR-GI-006 | Dokumentasi pendukung Gardu Induk | P1 | Unggah, lihat, unduh, hapus dokumen pendukung "jika diizinkan" |
| FR-GI-007 | Penentuan koordinat melalui peta | P1 | Pemilih koordinat Leaflet yang tersinkron dengan field latitude/longitude |

Prioritas FR-GI-001..004 = P0 dan FR-GI-005..007 = P1 sesuai katalog [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §2.

## 4. Catatan Status Atribut Resmi (TBD)

Daftar atribut GI pada PDF §4.1 adalah **rancangan awal** dan "perlu disesuaikan dengan format data resmi dari pihak PLN" (PDF §4, paragraf pembuka). PDF §12 mewajibkan konfirmasi "Format dan atribut resmi GI", "Kode resmi atau identitas aset yang boleh digunakan", "Koordinat lokasi GI", dan "Atribut yang boleh ditampilkan kepada Viewer".

**Status: atribut resmi final = [TBD], menunggu PLN.**

- **Alasan:** PDF menyatakan sendiri bahwa daftar atribut belum final dan harus mengikuti format data resmi PLN; kode aset resmi, satuan, dan atribut yang boleh tampil ke Viewer belum ditetapkan.
- **Rekomendasi:** (1) Bangun skema `GARDU_INDUK` dengan atribut §4.1 sebagai baseline; (2) pisahkan atribut yang sifatnya "jika tersedia" sebagai kolom opsional sehingga penambahan/penghapusan atribut dari PLN tidak mengubah alur inti; (3) simpan daftar kolom yang tampil di daftar/detail/laporan sebagai konfigurasi, bukan hard-code; (4) jadwalkan sesi konfirmasi dengan pembimbing/petugas PLN sebelum modul data dinyatakan selesai (sesuai PDF §12: "Sebelum pengembangan modul data diselesaikan"); (5) catat hasil konfirmasi pada register OQ dan perbarui tabel atribut ini.

## 5. Hak Akses Modul (PDF §9)

Matriks PDF §9 adalah **rancangan awal**; PDF §9 menyatakan kewenangan final, terutama persetujuan perubahan data Petugas dan akses Viewer terhadap informasi tertentu, perlu dikonfirmasi PLN.

| Fitur (FR) | Admin | Petugas | Viewer | Label & Catatan |
|---|---|---|---|---|
| Lihat daftar GI (FR-GI-001) | Ya | Ya | Ya, sesuai izin | [USULAN] PDF §9 "Lihat dashboard/peta: Ya/Ya/Ya" dan "Lihat detail infrastruktur: Ya/Ya/Ya sesuai izin". Atribut yang boleh dilihat Viewer = [TBD] (FR-VAL-006) |
| Lihat detail GI (FR-GI-002) | Ya | Ya | Ya, sesuai izin | [USULAN] PDF §9 |
| Tambah GI (FR-GI-003) | Ya | Ya, sesuai tugas | Tidak | [USULAN] PDF §9. Definisi "sesuai tugas" = [TBD], terkait FR-USR-006 (Penetapan penugasan Petugas) |
| Ubah GI (FR-GI-004) | Ya | Ya, sesuai tugas | Tidak | [USULAN] PDF §9; definisi "sesuai tugas" = [TBD] (FR-USR-006) |
| Hapus GI (FR-GI-005) | Terbatas | Tidak disarankan | Tidak | [TERKONFIRMASI] sebagai ketentuan dasar PDF §9 ("Hapus permanen: Terbatas / Tidak disarankan / Tidak"); makna "terbatas" dioperasionalkan di BR-413. Catatan: PDF §9 sendiri menandai matriks sebagai rancangan awal |
| Dokumentasi pendukung (FR-GI-006) — unggah/hapus | Ya | Ya, "jika diizinkan" | Tidak | [USULAN] PDF §3.2, §4.1 ("jika diizinkan") |
| Dokumentasi pendukung (FR-GI-006) — lihat/unduh | Ya | Ya | Hanya dokumen yang diizinkan | [TBD] visibilitas per dokumen (FR-VAL-006) |
| Penentuan koordinat via peta (FR-GI-007) | Ya | Ya, sesuai tugas | Tidak | Mengikuti hak Tambah/Ubah |
| Persetujuan Admin atas perubahan Petugas | — | — | — | [TBD] (FR-VAL-008, P2) — PDF §6.2, §11.2, §12 |

**Prinsip antarmuka:** Viewer tidak melihat tombol Tambah, Ubah, Hapus, Unggah, maupun pemilih koordinat — hanya tampilan baca-saja ([TERKONFIRMASI] PDF §3.3 "Tidak dapat menambah, mengubah, atau menghapus data"; PDF §7.3 "Tidak menampilkan tombol pengelolaan data"). Pembatasan juga **wajib ditegakkan di sisi server** (FR-AUTH-004), tidak cukup hanya menyembunyikan tombol [ASUMSI].

## 6. Tabel Atribut Gardu Induk (PDF §4.1)

Tipe data adalah **perkiraan [ASUMSI]** dan bersifat konseptual hingga skema database final (MySQL, PDF §2) ditetapkan. Entitas utama: `GARDU_INDUK` (lihat [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md)).

| # | Atribut | Kolom konseptual | Tipe data perkiraan [ASUMSI] | Wajib/Opsional | Validasi | Label & sumber |
|---|---|---|---|---|---|---|
| A1 | Nama Gardu Induk | `nama_gi` | VARCHAR (panjang maks = TBD) | **Wajib** | Tidak kosong setelah *trim*; batas panjang = TBD; diperiksa duplikasi (FR-VAL-004) | [USULAN] PDF §4.1 |
| A2 | Kode aset | `kode_aset` | VARCHAR | Opsional ("jika tersedia") | Bila diisi: tidak boleh hanya spasi; **unik** di antara GI aktif; format kode resmi = [TBD] | [USULAN] PDF §4.1; kode resmi [TBD] PDF §12 |
| A3 | Kabupaten/kota | `kabupaten_kota_id` | INT (FK → `KABUPATEN_KOTA`) | **Wajib** | Harus ada pada referensi `KABUPATEN_KOTA` (pilihan dropdown, bukan teks bebas) | [USULAN] PDF §4.1; wajib = [ASUMSI] |
| A4 | Keterangan lokasi | `keterangan_lokasi` | TEXT / VARCHAR panjang | **Wajib** [USULAN]; boleh ditegaskan [TBD] | Tidak kosong; batas panjang = TBD | [USULAN] PDF §4.1 — status wajib belum final, dapat dinyatakan [TBD] saat konfirmasi PLN |
| A5 | Latitude | `latitude` | DECIMAL (presisi = TBD), derajat desimal WGS84 | **Wajib** | Numerik; rentang dasar −90 s.d. 90; batas bounding box Aceh = [TBD] (FR-VAL-002); wajib berasal dari data yang dapat diverifikasi | [TERKONFIRMASI] PDF §4 catatan, §10 |
| A6 | Longitude | `longitude` | DECIMAL (presisi = TBD), derajat desimal WGS84 | **Wajib** | Numerik; rentang dasar −180 s.d. 180; batas bounding box Aceh = [TBD] (FR-VAL-002) | [TERKONFIRMASI] PDF §4 catatan, §10 |
| A7 | Tegangan operasi | `kategori_tegangan_id` | INT (FK → `KATEGORI_TEGANGAN`) | Opsional ("jika tersedia") | Bila diisi harus salah satu nilai `KATEGORI_TEGANGAN` aktif (dikonfigurasi pada FR-CFG-004) | [USULAN] PDF §4.1, §8 "Kategori data" |
| A8 | Kapasitas | `kapasitas` | DECIMAL | Opsional ("jika tersedia") | Numerik ≥ 0 [ASUMSI]; satuan = [TBD] (rekomendasi **MVA**) | [USULAN] PDF §4.1; satuan [TBD] |
| A9 | Jumlah transformator | `jumlah_transformator` | INT | Opsional ("jika tersedia") | Bilangan bulat ≥ 0 [ASUMSI]; batas atas = TBD | [USULAN] PDF §4.1 |
| A10 | Status operasional | `status_aset_id` | INT (FK → `STATUS_ASET`) | **Wajib** | Salah satu nilai `STATUS_ASET` aktif (dikonfigurasi FR-CFG-004); transisi status mengikuti [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) | [USULAN] PDF §4.1, §8; wajib = [ASUMSI] |
| A11 | Dokumentasi pendukung | relasi ke `DOKUMEN_PENDUKUNG` (0..n) | berkas + metadata | Opsional ("jika diizinkan") | Tipe & ukuran berkas = [TBD]; visibilitas per dokumen (FR-VAL-006) | [USULAN] PDF §4.1 |
| A12 | Sumber data | `sumber_data_id` / teks | INT (FK → `SUMBER_DATA`) atau VARCHAR | Wajib [ASUMSI] (kebijakan wajib/opsional = TBD di FR-VAL-005) | Tidak kosong bila wajib | [TERKONFIRMASI] PDF §10 "Mencatat sumber dan waktu pembaruan data" |
| A13 | Waktu pembaruan data | `diperbarui_pada` | DATETIME / TIMESTAMP | Otomatis oleh sistem | Diisi sistem saat simpan/ubah; tidak dapat diedit manual [ASUMSI] | [TERKONFIRMASI] PDF §10 |
| A14 | Metadata sistem | `dibuat_oleh`, `dibuat_pada`, `diubah_oleh`, `dihapus_pada` (soft-delete), `penanda_kelengkapan` | INT/DATETIME/ENUM | Otomatis | Diisi sistem | [ASUMSI]; penanda kelengkapan = FR-VAL-007 |

## 7. Daftar Aturan Bisnis Modul (BR-4xx)

| ID | Aturan Bisnis | Label | Sumber PDF |
|---|---|---|---|
| BR-401 | Atribut resmi final GI = TBD hingga PLN mengonfirmasi format data resmi; atribut §4.1 dipakai sebagai baseline rancangan awal dan skema harus mudah disesuaikan | [TBD] | §4 (pembuka), §12 |
| BR-402 | Nama GI wajib diisi dan tidak boleh kosong | [USULAN] | §4.1, §10 |
| BR-403 | Kode aset opsional ("jika tersedia"); bila diisi harus unik di antara GI aktif; format/kode resmi = TBD | [USULAN] + [TBD] | §4.1, §12 |
| BR-404 | Kabupaten/kota wajib dan dipilih dari referensi `KABUPATEN_KOTA` | [USULAN] (atribut) / [ASUMSI] (wajib) | §4.1, §9 dashboard (persebaran per kab/kota §7.1) |
| BR-405 | Keterangan lokasi wajib diisi; status wajib dapat ditegaskan TBD saat konfirmasi PLN | [USULAN] | §4.1 |
| BR-406 | Latitude dan longitude wajib, dalam derajat desimal WGS84, rentang dasar −90..90 dan −180..180; batas bounding box Aceh ditetapkan di FR-VAL-002 (TBD) | [TERKONFIRMASI] (koordinat wajib berasal dari data terverifikasi) / [TBD] (bbox) | §4 catatan, §10 |
| BR-407 | Koordinat GI harus berasal dari data yang dapat diverifikasi dan berada pada lokasi aset yang benar; sumber koordinat dicatat | [TERKONFIRMASI] | §4 catatan, §10 |
| BR-408 | Tegangan operasi, kapasitas, dan jumlah transformator bersifat opsional ("jika tersedia"); tegangan dipilih dari `KATEGORI_TEGANGAN`; satuan kapasitas = TBD (rekomendasi MVA) | [USULAN] + [TBD] | §4.1, §8 |
| BR-409 | Status operasional wajib dan dipilih dari `STATUS_ASET` yang dikonfigurasi Admin (FR-CFG-004) | [USULAN] | §4.1, §8 |
| BR-410 | Dokumentasi pendukung opsional dan hanya "jika diizinkan"; visibilitas dokumen bagi Viewer diatur FR-VAL-006; tipe & ukuran file = TBD | [USULAN] + [TBD] | §4.1, §10, §12 |
| BR-411 | Sumber data dan waktu pembaruan dicatat pada setiap simpan/ubah (FR-VAL-005) | [TERKONFIRMASI] | §10 |
| BR-412 | Lihat daftar/detail: semua role (Viewer sesuai izin). Tambah/ubah: Admin dan Petugas (sesuai tugas; definisi = TBD, FR-USR-006). Viewer tidak dapat tambah/ubah/hapus | [USULAN] (matriks) / [TERKONFIRMASI] (Viewer baca-saja) | §3, §9 |
| BR-413 | Hapus permanen: Admin "terbatas" (dioperasionalkan sebagai: hanya Admin; wajib konfirmasi; ditolak bila GI dirujuk Transmisi tanpa penanganan relasi); Petugas tidak disarankan (tombol Hapus tidak ditampilkan untuk Petugas); Viewer tidak | [TERKONFIRMASI] (ketentuan dasar) / [ASUMSI] (operasionalisasi) | §9 |
| BR-414 | Penghapusan dilakukan sebagai soft-delete (data ditandai terhapus, disembunyikan dari daftar/peta/laporan, tetap ada untuk jejak audit); penghapusan fisik berada di luar aplikasi | [ASUMSI] | §9, §11.2 (riwayat perubahan) |
| BR-415 | GI yang dirujuk sebagai asal/tujuan jalur Transmisi (FR-TRM-008) tidak boleh dihapus tanpa penanganan relasi (mis. ganti rujukan atau lepas relasi pada jalur terkait) | [ASUMSI] | §4.3 (GI asal/tujuan) |
| BR-416 | Setiap simpan/ubah/hapus menulis audit log (pengguna, waktu, aksi, objek; nilai lama→baru untuk ubah) | [TERKONFIRMASI] (pencatatan aktivitas) / [ASUMSI] (rincian kolom) | §6.1, §7.1, §11.2 |
| BR-417 | Data divalidasi sebelum disimpan: kelengkapan atribut wajib dan format (FR-VAL-001), koordinat (FR-VAL-002), duplikasi (FR-VAL-004) | [TERKONFIRMASI] | §6.2, §10 |
| BR-418 | Deteksi duplikasi: kandidat duplikat dinilai dari kesamaan nama (+ kab/kota), kode aset yang sama, dan/atau koordinat berdekatan; ambang jarak/kemiripan = TBD (FR-VAL-004) | [TERKONFIRMASI] (memeriksa duplikasi) / [TBD] (ambang) | §10 |
| BR-419 | Data GI dengan atribut wajib/disarankan belum lengkap diberi penanda "belum lengkap/perlu diperiksa" dan muncul pada daftar kerja (dashboard) | [USULAN] | §7.1, §7.2, §10 |
| BR-420 | Persetujuan Admin atas perubahan data Petugas = TBD; pada MVP perubahan Petugas langsung tersimpan; bila diterapkan (FR-VAL-008, P2) FR-GI-003/004 berubah menjadi mengirim permintaan perubahan | [TBD] | §6.2, §9, §11.2, §12 |
| BR-421 | Daftar GI mendukung paginasi (ukuran halaman = TBD), pencarian nama/kode aset/kabupaten-kota, filter kab/kota–status–tegangan, dan pengurutan | [ASUMSI] (merinci "daftar, pencarian, detail" §5) | §5, §11.2 |
| BR-422 | Penentuan koordinat via peta sinkron dua arah dengan field latitude/longitude; peringatan ditampilkan bila titik di luar batas Aceh | [ASUMSI] | §4 catatan, §5, §11.1 |
| BR-423 | Perubahan status operasional mengikuti diagram status aset; nilai status dan transisi yang diizinkan dikonfigurasi (FR-CFG-004) | [ASUMSI] | §8 |
| BR-424 | Simpan bersifat atomik: bila validasi/penulisan gagal, tidak ada data parsial yang tersimpan dan input pengguna dipertahankan pada formulir | [ASUMSI] | §10 |
| BR-425 | Edit bersamaan (dua pengguna mengubah GI yang sama) dideteksi melalui pembanding waktu pembaruan; penyimpanan kedua ditolak dengan pesan konflik | [ASUMSI] | §10 |

---

## 8. Spesifikasi Fungsional

Tautan diagram umum modul: [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md).

---

### FR-GI-001 — Daftar, pencarian, filter, urut Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-001 |
| **Nama** | Daftar, pencarian, filter, urut Gardu Induk |
| **Deskripsi** | Halaman "Gardu Induk" menampilkan daftar GI dalam tabel berpaginasi. Pengguna dapat mencari berdasarkan nama, kode aset, atau kabupaten/kota; memfilter berdasarkan kabupaten/kota, status operasional, dan tegangan; serta mengurutkan berdasarkan kolom. |
| **Tujuan bisnis** | Memudahkan pengguna menemukan informasi aset GI dan menjadi pintu masuk pengelolaan data (PDF §1 "menemukan informasi aset"; §5 "Daftar, pencarian, detail, dan pengelolaan"). |
| **Peran pengguna** | Admin, Petugas, Viewer (sesuai izin) |
| **Prasyarat** | Pengguna sudah login dan sesi valid (FR-AUTH-002/003); role terotorisasi melihat modul GI (FR-AUTH-004); kebijakan akses Viewer (FR-AUTH-005, TBD). Referensi `KABUPATEN_KOTA`, `STATUS_ASET`, `KATEGORI_TEGANGAN` tersedia. |
| **Pemicu** | Pengguna memilih menu "Gardu Induk" (atau tautan akses cepat dari dashboard, FR-DASH-004); atau mengubah kata kunci/filter/urutan/halaman. |

**Alur utama**
1. Pengguna membuka menu Gardu Induk.
2. Sistem memeriksa sesi dan role (FR-AUTH-004); bila tidak berwenang → penanganan error.
3. Sistem menampilkan *loading state* lalu memuat halaman pertama daftar GI aktif (tidak termasuk soft-delete) dengan urutan default (kolom & arah default = [TBD], rekomendasi: nama GI A–Z).
4. Sistem menampilkan kolom ringkas: nama GI, kode aset, kabupaten/kota, tegangan operasi, status operasional, indikator kelengkapan (FR-VAL-007), waktu pembaruan terakhir. Kolom yang ditampilkan untuk Viewer dibatasi sesuai izin (FR-VAL-006).
5. Pengguna mengetik kata kunci pada kotak pencarian; sistem mencocokkan nama GI, kode aset, dan nama kabupaten/kota (tidak peka huruf besar/kecil [ASUMSI]) lalu menyegarkan daftar dan jumlah hasil.
6. Pengguna memilih filter (kabupaten/kota, status operasional, tegangan); sistem menerapkan filter dengan logika AND bersama kata kunci [ASUMSI].
7. Pengguna mengklik judul kolom untuk mengurutkan menaik/menurun; sistem menyegarkan daftar dan mempertahankan filter.
8. Pengguna berpindah halaman; sistem memuat halaman terkait dengan mempertahankan kata kunci, filter, dan urutan.
9. Pengguna mengklik baris/nama GI → menuju FR-GI-002. Admin/Petugas melihat tombol "Tambah" (FR-GI-003) dan aksi baris "Ubah" (FR-GI-004); Admin melihat "Hapus" (FR-GI-005).

**Alur alternatif**
- A1. Kata kunci/filter tidak menghasilkan data → *empty state* dengan opsi "Reset filter".
- A2. Pengguna mengosongkan kata kunci atau menekan "Reset filter" → daftar kembali ke kondisi default.
- A3. Pengguna mengakses halaman paginasi di luar rentang (mis. dari tautan lama) → sistem menampilkan halaman terakhir yang valid.
- A4. Pengguna Viewer → tombol Tambah/Ubah/Hapus tidak dirender; hanya aksi "Lihat detail".
- A5. Pengguna menekan "Lihat di peta" pada baris (bila tersedia) → buka Peta WebGIS terfokus ke GI tersebut (FR-MAP-006/008) [ASUMSI].

**Perilaku sistem yang diharapkan**
- Parameter pencarian, filter, urutan, dan halaman dikirim ke server dan diproses di sisi server (pagination server-side [ASUMSI]) sehingga skala data tidak membebani peramban.
- Input kata kunci dibersihkan (sanitasi) dan query memakai parameter terikat untuk mencegah injeksi [ASUMSI].
- Hanya GI yang tidak ditandai terhapus yang tampil.
- Jumlah total hasil ditampilkan; indikator filter aktif ditampilkan.
- Opsi pada dropdown filter berasal dari referensi aktif (FR-CFG-004) dan `KABUPATEN_KOTA`.

| Field | Isi |
|---|---|
| **Input** | Kata kunci (teks), filter kabupaten/kota (pilihan), filter status operasional (pilihan), filter tegangan (pilihan `KATEGORI_TEGANGAN`), kolom & arah urut, nomor halaman, ukuran halaman (nilai default = [TBD]). |
| **Output** | Tabel GI (halaman terpilih), jumlah total hasil, penomoran halaman, indikator filter aktif, tombol aksi sesuai role. |
| **Aturan validasi** | Kata kunci: panjang maksimum = TBD, dibersihkan dari karakter berbahaya; nilai filter harus ada pada referensi (nilai tak dikenal diabaikan/ditolak); kolom urut hanya dari daftar putih (*whitelist*); nomor halaman bilangan bulat ≥ 1; ukuran halaman hanya dari opsi yang diizinkan. |
| **Aturan bisnis** | BR-412, BR-419, BR-421, BR-414 (soft-delete tidak tampil), BR-404, BR-408, BR-409 |
| **Penanganan error** | Sesi kedaluwarsa → arahkan ke login (FR-AUTH-003) dan kembali ke halaman semula setelah login [ASUMSI]. Role tak berwenang → halaman "Akses ditolak" (HTTP 403). Kegagalan query/server → pesan "Data Gardu Induk gagal dimuat" + tombol "Coba lagi", tanpa menampilkan detail teknis. Parameter tidak valid → parameter diabaikan dan pesan informatif ditampilkan. |
| **Empty state** | Belum ada data GI sama sekali: teks "Belum ada data Gardu Induk"; untuk Admin/Petugas sertakan tombol "Tambah Gardu Induk", untuk Viewer hanya teks informatif tanpa tombol kelola. Hasil pencarian kosong: "Tidak ada Gardu Induk yang sesuai" + "Reset filter". |
| **Loading state** | Indikator pemuatan (skeleton/spinner) pada area tabel saat memuat awal, mencari, memfilter, mengurutkan, atau berpindah halaman; kontrol pencarian tetap dapat dipakai dan permintaan sebelumnya dibatalkan bila ada permintaan baru [ASUMSI]. |
| **Success state** | Tabel terisi sesuai kriteria, jumlah hasil dan penomoran halaman benar, urutan sesuai pilihan. |
| **Failure state** | Tabel diganti blok pesan galat dengan tombol "Coba lagi"; kontrol filter/pencarian tetap tampil; data lama tidak ditampilkan sebagai data baru. |
| **Edge case** | (1) Kode aset kosong (opsional) → sel ditampilkan "—". (2) Nilai opsional (tegangan/kapasitas) belum ada → "—". (3) Dua GI bernama sama di kab/kota berbeda → keduanya tampil, dibedakan oleh kolom kab/kota. (4) Data terhapus saat pengguna lain sedang melihat halaman → klik baris memunculkan pesan "Data tidak ditemukan" (lihat FR-GI-002). (5) Jumlah data besar → paginasi server-side; ukuran halaman TBD. (6) Referensi status/tegangan dinonaktifkan di konfigurasi tetapi masih dipakai GI lama → nilai tetap tampil, tidak tersedia sebagai pilihan baru [ASUMSI]. (7) Pencarian karakter khusus (%, _) diperlakukan literal. |
| **Dependensi** | FR-AUTH-002, FR-AUTH-004, FR-AUTH-005, FR-CFG-004, FR-VAL-006, FR-VAL-007, FR-GI-002, FR-GI-003, FR-GI-004, FR-GI-005, FR-DASH-004 |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §3, §4.1, §5, §9, §11.2 (pencarian lanjutan = fase berikutnya) |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna ber-role Admin/Petugas/Viewer yang sudah login dan terdapat data GI aktif, **When** pengguna membuka menu Gardu Induk, **Then** sistem menampilkan halaman pertama daftar GI aktif dengan kolom nama, kode aset, kabupaten/kota, tegangan, status, dan waktu pembaruan, serta jumlah total hasil; ukuran halaman default mengikuti keputusan [TBD].
2. **Given** daftar GI memuat GI dengan nama "A" dan "B", **When** pengguna mengetik sebagian nama/kode aset/nama kabupaten-kota pada pencarian, **Then** hanya GI yang namanya, kode asetnya, atau kabupaten/kotanya memuat kata kunci tersebut yang tampil, dan jumlah hasil terbarui.
3. **Given** kata kunci pencarian dan filter status aktif bersamaan, **When** hasil ditampilkan, **Then** setiap baris memenuhi **kedua** kondisi (logika AND) dan filter yang aktif ditandai pada antarmuka.
4. **Given** pengguna memilih filter kab/kota, status operasional, atau tegangan, **When** filter diterapkan, **Then** hanya GI dengan nilai atribut yang sama yang tampil, dan "Reset filter" mengembalikan daftar ke kondisi default.
5. **Given** daftar tampil, **When** pengguna mengklik judul kolom nama GI dua kali, **Then** urutan berganti dari menaik ke menurun dan filter/kata kunci tetap dipertahankan.
6. **Given** tidak ada GI yang cocok dengan kata kunci, **When** hasil kosong, **Then** *empty state* "Tidak ada Gardu Induk yang sesuai" dan tombol "Reset filter" tampil, tanpa pesan galat.
7. **Given** pengguna ber-role Viewer, **When** halaman daftar dirender, **Then** tidak ada tombol/aksi Tambah, Ubah, maupun Hapus pada halaman dan akses langsung ke URL aksi tersebut ditolak server (403).
8. **Given** GI yang sudah di-soft-delete, **When** daftar dimuat, **Then** GI tersebut tidak tampil pada daftar.
9. **Given** server mengalami kegagalan saat memuat, **When** permintaan gagal, **Then** pesan "Data Gardu Induk gagal dimuat" dan tombol "Coba lagi" tampil dan tidak ada data parsial yang tampak benar.

---

### FR-GI-002 — Detail Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-002 |
| **Nama** | Detail Gardu Induk |
| **Deskripsi** | Menampilkan seluruh atribut satu GI yang boleh dilihat role pengguna: identitas, lokasi (termasuk mini-peta titik), data teknis, status, dokumentasi pendukung, sumber & waktu pembaruan, serta (untuk Admin/Petugas) penanda kelengkapan dan aksi kelola. |
| **Tujuan bisnis** | Memberi informasi aset yang jelas bersumber (PDF §1 "informasi bersumber jelas"; PDF §6.3 "memilih objek untuk melihat detail"). |
| **Peran pengguna** | Admin, Petugas, Viewer (sesuai izin) |
| **Prasyarat** | Login valid; GI dengan ID yang diminta ada dan belum soft-delete; role berwenang. |
| **Pemicu** | Klik baris/nama GI pada daftar (FR-GI-001); klik objek GI pada peta (FR-MAP-006) → "Lihat detail"; membuka URL detail langsung; setelah simpan berhasil (FR-GI-003/004). |

**Alur utama**
1. Pengguna memilih GI dari daftar atau peta.
2. Sistem memeriksa sesi, role, dan kebijakan akses Viewer.
3. Sistem menampilkan *loading state* lalu memuat data GI beserta relasi (kab/kota, tegangan, status, dokumen, sumber data).
4. Sistem menampilkan bagian: **Identitas** (nama, kode aset), **Lokasi** (kab/kota, keterangan lokasi, latitude, longitude, mini-peta Leaflet dengan satu penanda), **Data teknis** (tegangan operasi, kapasitas + satuan, jumlah transformator), **Status operasional**, **Dokumentasi pendukung**, **Sumber data & waktu pembaruan**.
5. Atribut dan dokumen yang tidak diizinkan bagi role pengguna tidak dirender (bukan sekadar disamarkan) sesuai FR-VAL-006.
6. Untuk Admin/Petugas: tampil penanda kelengkapan (FR-VAL-007), tombol "Ubah" (FR-GI-004), dan hanya untuk Admin tombol "Hapus" (FR-GI-005).
7. Pengguna dapat menekan "Lihat di peta" (membuka Peta WebGIS terfokus ke GI) atau "Kembali ke daftar" dengan mempertahankan filter/halaman sebelumnya [ASUMSI].

**Alur alternatif**
- A1. Atribut opsional kosong → ditampilkan "Tidak tersedia/—" (bukan dikosongkan sehingga tampak rusak).
- A2. GI tidak ditemukan/sudah dihapus → halaman "Data tidak ditemukan" dengan tautan kembali ke daftar.
- A3. Viewer tidak diizinkan melihat atribut tertentu → bagian tersebut tidak ditampilkan; bila seluruh detail tidak diizinkan → "Akses ditolak".
- A4. Mini-peta gagal memuat (tile OpenStreetMap tidak tersedia) → koordinat tetap tampil sebagai teks; pesan "Peta tidak dapat dimuat".
- A5. Jalur Transmisi terkait: bila ada, tampil daftar jalur yang menjadikan GI ini asal/tujuan (relasi FR-TRM-008) [ASUMSI].

**Perilaku sistem yang diharapkan**
- Pemeriksaan hak akses dilakukan pada server per atribut/dokumen; respons tidak memuat atribut yang tidak diizinkan.
- Waktu pembaruan dan sumber data ditampilkan dengan zona waktu yang konsisten (zona waktu = [TBD], rekomendasi WIB [ASUMSI]).
- Nilai satuan kapasitas tampil sesuai keputusan satuan (TBD).
- Tidak ada perubahan data pada tampilan detail (baca-saja).

| Field | Isi |
|---|---|
| **Input** | ID GI (dari parameter navigasi). |
| **Output** | Halaman/panel detail sesuai uraian di atas; tombol aksi sesuai role. |
| **Aturan validasi** | ID harus bilangan bulat valid dan ada; GI tidak soft-delete; role/hak atribut diperiksa; ID tidak valid tidak membocorkan informasi apakah data ada di luar kewenangan [ASUMSI]. |
| **Aturan bisnis** | BR-401, BR-407, BR-408, BR-410, BR-411, BR-412, BR-419 |
| **Penanganan error** | ID tidak ditemukan → HTTP 404 dengan halaman ramah; tidak berwenang → 403; kegagalan server → pesan galat umum + "Coba lagi"; sesi habis → login ulang. |
| **Empty state** | Atribut opsional kosong ditampilkan "—/Tidak tersedia"; bagian Dokumentasi tanpa dokumen: "Belum ada dokumen pendukung" (Admin/Petugas melihat tombol unggah menuju FR-GI-006; Viewer hanya teks). |
| **Loading state** | Skeleton pada setiap bagian; mini-peta menampilkan placeholder sampai tile termuat. |
| **Success state** | Seluruh atribut yang diizinkan tampil lengkap, penanda pada mini-peta berada pada koordinat GI. |
| **Failure state** | Blok galat dengan opsi "Coba lagi" dan "Kembali ke daftar"; bagian yang gagal dimuat (mis. dokumen) tidak menggagalkan bagian lain [ASUMSI]. |
| **Edge case** | (1) Latitude/longitude di luar bounding box Aceh pada data lama → badge "Perlu diperiksa" untuk Admin/Petugas. (2) GI dihapus pengguna lain saat detail terbuka → aksi berikutnya menampilkan "Data tidak ditemukan". (3) Dokumen terhapus dari penyimpanan tetapi metadata masih ada → tampil "Berkas tidak tersedia". (4) Nilai status yang sudah dinonaktifkan di konfigurasi tetap tampil. (5) Koordinat presisi tinggi ditampilkan dengan pembulatan tampilan yang konsisten (presisi = TBD). |
| **Dependensi** | FR-GI-001, FR-AUTH-004, FR-AUTH-005, FR-VAL-005, FR-VAL-006, FR-VAL-007, FR-MAP-006, FR-GI-006, FR-TRM-008 |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1, §3.3, §4.1, §6.3, §9, §10 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** GI aktif dengan seluruh atribut terisi, **When** Admin membuka detailnya, **Then** halaman menampilkan nama, kode aset, kab/kota, keterangan lokasi, latitude, longitude, tegangan, kapasitas, jumlah transformator, status, dokumen, sumber data, dan waktu pembaruan dengan nilai yang sama dengan data tersimpan.
2. **Given** GI dengan atribut opsional kosong, **When** detail dibuka, **Then** atribut tersebut tampil "—/Tidak tersedia" dan tidak menimbulkan galat.
3. **Given** Viewer membuka detail GI yang atributnya dibatasi FR-VAL-006, **When** halaman dirender, **Then** atribut/dokumen yang tidak diizinkan tidak ada pada respons maupun tampilan, dan tidak ada tombol Ubah/Hapus/Unggah.
4. **Given** ID GI yang tidak ada atau sudah soft-delete, **When** URL detail dibuka, **Then** sistem menampilkan halaman "Data tidak ditemukan" (404) dengan tautan kembali ke daftar.
5. **Given** detail GI terbuka, **When** tile peta OpenStreetMap gagal dimuat, **Then** koordinat tetap tampil sebagai teks dan bagian lain halaman tidak terganggu.
6. **Given** Admin membuka detail GI, **When** halaman dirender, **Then** tombol "Ubah" dan "Hapus" tampil; untuk Petugas hanya "Ubah" (sesuai tugas) dan "Hapus" tidak tampil.

---

### FR-GI-003 — Tambah Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-003 |
| **Nama** | Tambah Gardu Induk |
| **Deskripsi** | Formulir untuk menambahkan data GI baru, memuat atribut §4.1, pemilih koordinat via peta (FR-GI-007), dan opsi dokumentasi pendukung (FR-GI-006). Sistem memvalidasi, memeriksa duplikasi, menyimpan, mencatat sumber & waktu, dan menulis audit log. |
| **Tujuan bisnis** | Memungkinkan data GI baru tersedia pada peta, dashboard, dan laporan dengan kualitas data terjaga (PDF §6.1, §6.2, §10). |
| **Peran pengguna** | Admin; Petugas (sesuai tugas — definisi TBD, FR-USR-006) |
| **Prasyarat** | Login valid; role Admin, atau Petugas yang memiliki penugasan untuk membuat GI (aturan penugasan [TBD]); referensi `KABUPATEN_KOTA`, `STATUS_ASET`, `KATEGORI_TEGANGAN` terisi; sumber data tersedia. |
| **Pemicu** | Pengguna menekan tombol "Tambah Gardu Induk" pada daftar (FR-GI-001) atau akses cepat dashboard (FR-DASH-004). |

**Alur utama**
1. Pengguna menekan "Tambah Gardu Induk".
2. Sistem memeriksa role dan penugasan; bila berwenang, tampilkan formulir kosong dengan penanda wajib/opsional.
3. Pengguna mengisi nama GI, kode aset (opsional), kabupaten/kota, keterangan lokasi, latitude & longitude (mengetik atau memakai peta — FR-GI-007), tegangan operasi, kapasitas, jumlah transformator (opsional), status operasional, dan sumber data.
4. (Opsional) Pengguna melampirkan dokumentasi pendukung sesuai FR-GI-006.
5. Pengguna menekan "Simpan".
6. Sistem melakukan validasi sisi klien (umpan balik cepat) lalu validasi sisi server: kelengkapan & format (FR-VAL-001), koordinat (FR-VAL-002), keunikan kode aset, dan deteksi duplikasi (FR-VAL-004).
7. Bila lolos, sistem menyimpan data dalam satu transaksi, mengisi `dibuat_oleh`, `dibuat_pada`, sumber data, dan waktu pembaruan (FR-VAL-005), menghitung penanda kelengkapan (FR-VAL-007), dan menulis audit log aksi "tambah" (FR-AUD-001).
8. Sistem menampilkan *success state* ("Gardu Induk berhasil disimpan") dan mengarahkan ke detail GI baru (FR-GI-002) atau menawarkan "Tambah lagi" [ASUMSI].

**Alur alternatif**
- A1. Validasi gagal → formulir tidak ditutup, pesan galat per field ditampilkan, input dipertahankan, fokus ke field galat pertama.
- A2. Terdeteksi kandidat duplikat (FR-VAL-004) → sistem menampilkan GI mirip; pengguna memilih "Batal", "Lihat data yang ada", atau — bila kebijakan mengizinkan [TBD] — "Tetap simpan" dengan alasan; keputusan dicatat pada audit log.
- A3. Koordinat di luar batas Aceh → peringatan tampil (FR-GI-007/FR-VAL-002); kebijakan blokir atau konfirmasi = [TBD].
- A4. Pengguna menekan "Batal" dengan perubahan belum disimpan → dialog konfirmasi kehilangan input.
- A5. Atribut wajib "disarankan" belum terisi tetapi atribut wajib lengkap → data disimpan dan ditandai "belum lengkap" (FR-VAL-007).
- A6. (Fase P2, bila diterapkan) Petugas menyimpan → data masuk status "menunggu persetujuan" (FR-VAL-008) [TBD].

**Perilaku sistem yang diharapkan**
- Validasi server bersifat otoritatif; validasi klien hanya kemudahan.
- Penyimpanan atomik; kegagalan audit log menggagalkan seluruh simpan [ASUMSI] (konsistensi jejak).
- Tombol "Simpan" dinonaktifkan sementara permintaan berjalan untuk mencegah pengiriman ganda; token anti-CSRF diperiksa [ASUMSI].
- Nilai kategori (status, tegangan) hanya dari referensi aktif.
- Teks dibersihkan (trim spasi, normalisasi spasi ganda) sebelum validasi dan disimpan; keluaran di-escape untuk mencegah XSS [ASUMSI].
- Status awal default (mis. "Operasi") = [TBD]; rekomendasi: tidak ada default, pengguna wajib memilih.

| Field | Isi |
|---|---|
| **Input** | Nama GI (teks, wajib); kode aset (teks, opsional); kab/kota (pilihan, wajib); keterangan lokasi (teks, wajib [USULAN]); latitude (desimal, wajib); longitude (desimal, wajib); tegangan operasi (pilihan, opsional); kapasitas (angka, opsional; satuan TBD); jumlah transformator (bilangan bulat, opsional); status operasional (pilihan, wajib); sumber data (wajib [ASUMSI]); dokumen pendukung (berkas, opsional, FR-GI-006). |
| **Output** | Rekaman `GARDU_INDUK` baru; entri `AUDIT_LOG`; detail GI baru; pesan sukses; penanda kelengkapan. |
| **Aturan validasi** | Nama tidak kosong (batas panjang TBD). Kode aset bila diisi unik. Kab/kota ∈ referensi. Keterangan lokasi tidak kosong. Latitude −90..90 dan longitude −180..180, numerik, titik desimal; bbox Aceh TBD (FR-VAL-002). Kapasitas numerik ≥ 0. Jumlah transformator bilangan bulat ≥ 0. Status ∈ `STATUS_ASET` aktif. Tegangan ∈ `KATEGORI_TEGANGAN` aktif. Tipe/ukuran dokumen TBD. Duplikasi diperiksa (BR-418). |
| **Aturan bisnis** | BR-402..BR-412, BR-416, BR-417, BR-418, BR-419, BR-420, BR-422, BR-424 |
| **Penanganan error** | Pesan per field dalam bahasa Indonesia yang spesifik (mis. "Latitude harus berupa angka antara −90 dan 90"); kode aset ganda → "Kode aset sudah digunakan oleh GI '…'"; galat server → "Data belum tersimpan, silakan coba lagi" dengan input dipertahankan; sesi habis → login ulang dan input dipulihkan bila memungkinkan [ASUMSI]; pengguna tak berwenang → 403 dan percobaan dicatat. |
| **Empty state** | Formulir awal kosong; dropdown tanpa opsi (referensi belum diisi) menampilkan "Belum ada pilihan — hubungi Admin untuk menyiapkan kategori (Konfigurasi Sistem)". |
| **Loading state** | Tombol Simpan menampilkan spinner dan dinonaktifkan; dropdown referensi menampilkan "Memuat…" bila dimuat asinkron. |
| **Success state** | Notifikasi "Gardu Induk berhasil disimpan", GI baru tampak pada daftar (FR-GI-001) dan layer peta (FR-MAP-003), audit log tercatat. |
| **Failure state** | Tidak ada data tersimpan; formulir tetap terbuka dengan input utuh; pesan galat jelas; tidak ada entri audit "tambah" yang berhasil (kegagalan dapat dicatat sebagai percobaan gagal [ASUMSI]). |
| **Edge case** | (1) Klik ganda "Simpan" → hanya satu rekaman dibuat. (2) Dua pengguna menambah GI sama bersamaan → kendala keunikan kode aset/deteksi duplikasi pada server mencegah dua rekaman. (3) Koordinat ditulis dengan koma desimal (mis. "5,55") → ditolak/dinormalisasi dengan pesan jelas (kebijakan = [TBD]). (4) Koordinat tepat 0,0 → ditandai mencurigakan karena di luar Aceh. (5) Latitude/longitude tertukar → terdeteksi oleh pemeriksaan bounding box (FR-VAL-002). (6) Nama dengan spasi di awal/akhir → dipangkas. (7) Kode aset berbeda hanya huruf besar/kecil → dianggap sama untuk keunikan [ASUMSI]. (8) Karakter HTML/skrip pada teks → disimpan sebagai teks dan di-escape saat ditampilkan. (9) Kapasitas sangat besar/negatif → ditolak. (10) Petugas tanpa penugasan → tombol tidak tampil dan akses langsung ditolak. |
| **Dependensi** | FR-AUTH-004, FR-USR-006, FR-CFG-004, FR-VAL-001, FR-VAL-002, FR-VAL-004, FR-VAL-005, FR-VAL-006, FR-VAL-007, FR-VAL-008, FR-AUD-001, FR-GI-006, FR-GI-007, FR-GI-001, FR-GI-002 |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §3.1, §3.2, §4.1, §6.1, §6.2, §9, §10, §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) · [state-02-status-verifikasi-data.md](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** Admin membuka formulir Tambah GI, **When** Admin mengisi semua atribut wajib (nama, kab/kota, keterangan lokasi, latitude, longitude, status, sumber data) dengan nilai valid dan menekan Simpan, **Then** sistem menyimpan satu rekaman GI baru, menampilkan notifikasi sukses, mengisi waktu pembaruan dan pembuat otomatis, serta menulis satu entri audit log aksi "tambah".
2. **Given** formulir dengan nama GI kosong, **When** pengguna menekan Simpan, **Then** data tidak disimpan, pesan galat tampil di samping field nama, dan seluruh input lain tetap terisi.
3. **Given** latitude diisi "95" atau longitude diisi "200" atau teks non-angka, **When** Simpan ditekan, **Then** sistem menolak penyimpanan dengan pesan rentang/format yang menyebutkan batas yang berlaku (−90..90 / −180..180).
4. **Given** sudah ada GI aktif dengan kode aset "X", **When** pengguna menyimpan GI baru dengan kode aset "X", **Then** sistem menolak dengan pesan kode aset sudah dipakai dan menyebutkan nama GI yang menggunakan kode tersebut.
5. **Given** formulir dengan atribut opsional (kode aset, tegangan, kapasitas, jumlah transformator) dikosongkan, **When** atribut wajib lengkap dan valid, **Then** data tersimpan tanpa galat dan data tersebut diberi penanda kelengkapan sesuai FR-VAL-007.
6. **Given** sudah ada GI dengan nama dan kab/kota yang sama dan/atau koordinat sangat dekat (ambang = TBD), **When** pengguna menyimpan, **Then** sistem menampilkan peringatan kandidat duplikat berisi data GI mirip sebelum penyimpanan akhir.
7. **Given** pengguna Viewer, **When** mencoba membuka URL formulir tambah atau mengirim permintaan tambah, **Then** server menolak dengan 403 dan tidak ada data tersimpan.
8. **Given** terjadi kegagalan server saat penyimpanan, **When** simpan gagal, **Then** tidak ada rekaman parsial dan tidak ada audit log "tambah" berhasil, serta formulir mempertahankan input pengguna.
9. **Given** pengguna menekan Simpan dua kali dengan cepat, **When** kedua permintaan diterima, **Then** hanya satu rekaman GI yang dibuat.

---

### FR-GI-004 — Ubah Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-004 |
| **Nama** | Ubah Gardu Induk |
| **Deskripsi** | Formulir untuk memperbarui atribut, lokasi (koordinat), status operasional, dan dokumentasi pendukung GI yang sudah ada. Setiap perubahan divalidasi, dicatat sumber & waktunya, dan ditulis ke audit log dengan nilai lama dan baru. |
| **Tujuan bisnis** | Menjaga data tetap mutakhir dan akurat (PDF §3.2 "Memperbarui atribut, lokasi, geometri, serta dokumentasi jika diizinkan"; §10). |
| **Peran pengguna** | Admin; Petugas (sesuai tugas — definisi TBD, FR-USR-006) |
| **Prasyarat** | Login valid; GI ada dan belum soft-delete; role/penugasan berwenang; tidak ada konflik edit (BR-425). |
| **Pemicu** | Tombol "Ubah" pada daftar (FR-GI-001) atau detail (FR-GI-002); tautan dari daftar "data belum lengkap" pada dashboard (FR-DASH-002) [ASUMSI]. |

**Alur utama**
1. Pengguna menekan "Ubah" pada GI terpilih.
2. Sistem memeriksa role/penugasan dan keberadaan GI, lalu menampilkan formulir terisi data saat ini (termasuk marker pada peta) beserta waktu pembaruan terakhir sebagai penanda versi.
3. Pengguna mengubah satu atau lebih atribut, koordinat (FR-GI-007), status, dan/atau dokumentasi (FR-GI-006), serta memperbarui sumber data.
4. Pengguna menekan "Simpan".
5. Sistem memvalidasi (FR-VAL-001/002/004; keunikan kode aset dengan mengecualikan GI itu sendiri) dan memeriksa konflik versi (BR-425).
6. Sistem membandingkan nilai lama dan baru; bila ada perubahan, menyimpan secara atomik, memperbarui `diubah_oleh` dan waktu pembaruan (FR-VAL-005), menghitung ulang penanda kelengkapan (FR-VAL-007).
7. Sistem menulis audit log aksi "ubah" memuat pengguna, waktu, objek, atribut yang berubah, nilai lama → baru (FR-AUD-001; riwayat lengkap FR-AUD-003 di P2).
8. Sistem menampilkan notifikasi sukses dan kembali ke detail GI.

**Alur alternatif**
- A1. Tidak ada perubahan nilai → sistem menampilkan "Tidak ada perubahan" dan tidak menulis audit log/tidak memperbarui waktu pembaruan [ASUMSI].
- A2. Validasi gagal → input dipertahankan, galat per field, tidak ada penyimpanan.
- A3. Konflik edit (GI diubah pengguna lain sejak formulir dibuka) → simpan ditolak; sistem menawarkan "Muat ulang data terbaru" dan menyorot perbedaan [ASUMSI].
- A4. Ubah status operasional → sistem memeriksa transisi yang diizinkan (state-01); transisi tak diizinkan ditolak dengan pesan.
- A5. Perubahan koordinat > ambang jarak tertentu dari lokasi lama (ambang = TBD) → sistem meminta konfirmasi dan alasan perubahan yang dicatat [USULAN penulis; ASUMSI].
- A6. Petugas mengubah GI di luar penugasan → tombol/aksi tidak tersedia, akses langsung ditolak.
- A7. (P2, bila diterapkan) perubahan Petugas masuk antrean persetujuan Admin (FR-VAL-008) [TBD].
- A8. Pengguna menekan "Batal" → konfirmasi bila ada perubahan belum disimpan.

**Perilaku sistem yang diharapkan**
- Hanya atribut yang berubah dicatat pada audit log; waktu pembaruan hanya berubah jika ada perubahan nyata.
- Kode aset yang telah dipakai Transmisi/GI lain divalidasi keunikannya; mengubah nama GI tidak memutus relasi Transmisi karena relasi memakai ID, bukan nama [ASUMSI].
- Perubahan status ke "tidak operasi/nonaktif" tidak otomatis menghapus GI dari peta; tampilan simbol mengikuti konfigurasi (FR-CFG-003) [ASUMSI].
- Jika perubahan koordinat melewati bounding box Aceh, peringatan/validasi FR-VAL-002 diterapkan sama seperti saat tambah.
- Validasi sisi server otoritatif; token anti-CSRF diperiksa.

| Field | Isi |
|---|---|
| **Input** | ID GI; seluruh atribut seperti FR-GI-003; penanda versi (waktu pembaruan saat formulir dibuka); alasan perubahan (opsional [ASUMSI]). |
| **Output** | Rekaman GI terbarui; entri audit log (nilai lama→baru); pesan sukses; penanda kelengkapan terbarui. |
| **Aturan validasi** | Sama dengan FR-GI-003; tambahan: kode aset unik di antara GI aktif lain; transisi status sesuai diagram status; versi data harus cocok (BR-425). |
| **Aturan bisnis** | BR-402..BR-412, BR-416, BR-417, BR-418, BR-419, BR-420, BR-422, BR-423, BR-424, BR-425 |
| **Penanganan error** | Validasi → pesan per field; konflik edit → pesan "Data telah diubah oleh pengguna lain pada [waktu]"; GI terhapus saat edit → "Data tidak ditemukan"; kegagalan server → "Perubahan belum tersimpan" dengan input dipertahankan; tak berwenang → 403. |
| **Empty state** | Atribut opsional yang kosong tampil sebagai field kosong siap diisi; dokumen tanpa lampiran menampilkan "Belum ada dokumen". |
| **Loading state** | Skeleton formulir saat memuat; tombol Simpan spinner & dinonaktifkan saat proses. |
| **Success state** | Notifikasi "Perubahan Gardu Induk berhasil disimpan"; detail menampilkan nilai baru dan waktu pembaruan baru; audit log tercatat. |
| **Failure state** | Data lama tetap utuh; formulir tetap terbuka dengan input pengguna; pesan jelas dengan langkah lanjut (coba lagi/muat ulang). |
| **Edge case** | (1) Dua pengguna mengubah GI sama bersamaan → yang kedua ditolak (BR-425). (2) Mengosongkan atribut opsional yang sebelumnya terisi → diizinkan, tercatat sebagai perubahan ke kosong. (3) Mengosongkan atribut wajib → ditolak. (4) Mengubah kode aset menjadi kode yang dipakai GI yang sudah soft-delete → perilaku keunikan terhadap data terhapus = [TBD] (rekomendasi: boleh dipakai ulang). (5) Perubahan koordinat jauh (> ambang TBD) → konfirmasi. (6) Status dinonaktifkan di konfigurasi tetapi dipakai GI ini → nilai tetap valid selama tidak diubah. (7) Sesi habis saat editing → input dipertahankan sementara pada sisi klien jika memungkinkan [ASUMSI]. (8) Kapasitas diubah dengan satuan berbeda setelah keputusan satuan TBD → perlu migrasi data (dicatat di keputusan). |
| **Dependensi** | FR-GI-002, FR-GI-003, FR-GI-006, FR-GI-007, FR-AUTH-004, FR-USR-006, FR-CFG-004, FR-VAL-001, FR-VAL-002, FR-VAL-004, FR-VAL-005, FR-VAL-007, FR-VAL-008, FR-AUD-001, FR-AUD-003 |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §3.1, §3.2, §4.1, §6.1, §6.2, §9, §10, §11.2 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** GI aktif dengan status "A", **When** Admin mengubah status menjadi "B" yang valid lalu menyimpan, **Then** data tersimpan dengan status "B", waktu pembaruan dan `diubah_oleh` terbarui, dan satu entri audit log memuat atribut "status", nilai lama "A", nilai baru "B".
2. **Given** formulir ubah terbuka, **When** pengguna menyimpan tanpa mengubah nilai apa pun, **Then** sistem menampilkan "Tidak ada perubahan" dan tidak menambah entri audit log serta tidak mengubah waktu pembaruan.
3. **Given** pengguna mengosongkan nama GI, **When** Simpan ditekan, **Then** perubahan ditolak, GI tetap memakai nilai lama, dan pesan galat tampil pada field nama.
4. **Given** pengguna A dan B membuka formulir ubah GI yang sama, **When** A menyimpan lebih dulu lalu B menyimpan, **Then** simpan B ditolak dengan pesan konflik dan opsi memuat ulang data terbaru, dan data hasil simpan A tidak tertimpa.
5. **Given** Petugas tanpa penugasan untuk GI tersebut (definisi penugasan = TBD), **When** Petugas membuka URL ubah GI, **Then** server menolak dengan 403 dan tidak ada perubahan data.
6. **Given** Viewer, **When** halaman detail GI dirender, **Then** tombol Ubah tidak tampil dan permintaan ubah langsung ke server ditolak 403.
7. **Given** pengguna mengubah koordinat menjadi nilai di luar rentang −90..90/−180..180, **When** menyimpan, **Then** simpan ditolak dengan pesan rentang; bila di luar bounding box Aceh (nilai TBD), peringatan sesuai FR-VAL-002 tampil.
8. **Given** pengguna mengubah kode aset menjadi kode milik GI aktif lain, **When** menyimpan, **Then** simpan ditolak dengan pesan keunikan kode aset.

---

### FR-GI-005 — Hapus Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-005 |
| **Nama** | Hapus Gardu Induk |
| **Deskripsi** | Penghapusan GI oleh Admin dengan dialog konfirmasi. Diimplementasikan sebagai soft-delete [ASUMSI]: GI ditandai terhapus, disembunyikan dari daftar/peta/laporan/dashboard, tetapi jejaknya tetap tersimpan. GI yang dirujuk jalur Transmisi tidak dapat dihapus tanpa penanganan relasi [ASUMSI]. |
| **Tujuan bisnis** | Menyingkirkan data keliru/usang dari peta tanpa mengorbankan jejak audit (PDF §9 "Hapus permanen: Terbatas"; §10). |
| **Peran pengguna** | Admin (terbatas). Petugas: tidak disarankan [TERKONFIRMASI] — aksi tidak tersedia. Viewer: tidak. |
| **Prasyarat** | Login sebagai Admin; GI ada dan aktif; tidak ada relasi Transmisi aktif yang belum ditangani (BR-415). |
| **Pemicu** | Admin menekan "Hapus" pada daftar (FR-GI-001) atau detail (FR-GI-002). |

**Alur utama**
1. Admin menekan "Hapus" pada GI terpilih.
2. Sistem memeriksa role = Admin dan keberadaan GI.
3. Sistem memeriksa relasi: mencari jalur Transmisi aktif yang merujuk GI ini sebagai asal/tujuan (FR-TRM-008).
4. Bila tidak ada relasi, sistem menampilkan dialog konfirmasi yang menyebut nama GI, kode aset, dan konsekuensi (data disembunyikan dari peta/daftar/laporan; dapat ditelusuri di audit log), serta kolom alasan (opsional; wajib/tidak = [TBD]).
5. Admin mengonfirmasi.
6. Sistem menandai GI sebagai terhapus (`dihapus_pada`, `dihapus_oleh`), menulis audit log aksi "hapus" (FR-AUD-001) beserta alasan, dan menyegarkan layer peta serta agregat dashboard.
7. Sistem menampilkan notifikasi sukses dan kembali ke daftar GI.

**Alur alternatif**
- A1. GI masih dirujuk Transmisi → sistem **memblokir** penghapusan dan menampilkan daftar jalur terkait dengan tautan; Admin dapat menggantikan rujukan GI pada jalur tersebut (FR-TRM-004/008) atau melepas relasi terlebih dahulu, lalu mengulangi penghapusan. Opsi "lepas relasi otomatis" = [TBD].
- A2. Admin membatalkan dialog → tidak ada perubahan.
- A3. Petugas/Viewer mencoba mengakses aksi hapus → ditolak 403 dan dicatat.
- A4. GI sudah dihapus pengguna lain → pesan "Data tidak ditemukan/sudah dihapus".
- A5. (Fase mendatang, TBD) Pemulihan GI yang di-soft-delete — tidak tercakup FR ini; rekomendasi: tersedia sebagai fungsi Admin setelah PLN menetapkan kebijakan retensi.

**Perilaku sistem yang diharapkan**
- Penghapusan hanya lewat permintaan `POST/DELETE` dengan token anti-CSRF, bukan tautan GET [ASUMSI].
- Operasi atomik: penandaan terhapus dan audit log berhasil bersama atau gagal bersama.
- Dokumen pendukung GI tidak dapat diakses publik setelah GI terhapus; fisik berkas dipertahankan sesuai kebijakan retensi (TBD) [ASUMSI].
- Kode aset GI terhapus tidak lagi dihitung pada keunikan GI aktif [TBD, rekomendasi].
- "Hapus permanen" secara fisik (purge) bukan fungsi antarmuka; dilakukan administrator server melalui prosedur terpisah bila diperlukan [ASUMSI].

| Field | Isi |
|---|---|
| **Input** | ID GI; konfirmasi eksplisit; alasan penghapusan (opsional [ASUMSI]). |
| **Output** | GI ditandai terhapus; entri audit log; notifikasi; daftar/peta/dashboard terbarui. |
| **Aturan validasi** | Role harus Admin; GI harus ada dan aktif; tidak ada relasi Transmisi aktif yang belum ditangani; konfirmasi harus diterima; token anti-CSRF valid. |
| **Aturan bisnis** | BR-412, BR-413, BR-414, BR-415, BR-416, BR-424 |
| **Penanganan error** | Relasi Transmisi → pesan "Gardu Induk masih menjadi asal/tujuan jalur: [daftar]. Tangani relasi terlebih dahulu."; tak berwenang → 403; kegagalan server → "Data belum dihapus, silakan coba lagi" tanpa perubahan; GI tidak ditemukan → 404. |
| **Empty state** | Tidak berlaku sebagai layar; setelah hapus, bila daftar menjadi kosong, tampil empty state FR-GI-001. |
| **Loading state** | Tombol konfirmasi menampilkan spinner dan dinonaktifkan; dialog tidak dapat ditutup selama proses. |
| **Success state** | Notifikasi "Gardu Induk berhasil dihapus"; GI hilang dari daftar, peta, dan hitungan dashboard; audit log "hapus" tercatat. |
| **Failure state** | GI tetap aktif dan utuh; pesan jelas; tidak ada entri audit "hapus" berhasil. |
| **Edge case** | (1) Admin menghapus GI yang sedang dibuka pengguna lain → aksi pengguna lain menampilkan "Data tidak ditemukan". (2) Jalur Transmisi yang menjadi relasi baru ditambahkan tepat saat proses hapus → pemeriksaan relasi ulang dalam transaksi yang sama [ASUMSI]. (3) GI hanya dirujuk jalur Transmisi yang sudah soft-delete → tidak dianggap relasi aktif [ASUMSI]. (4) Dialog konfirmasi diklik dua kali → satu entri audit saja. (5) Sesi habis saat dialog terbuka → penghapusan ditolak dan login ulang. (6) Petugas dengan hak "sesuai tugas" tetap tidak memperoleh aksi hapus. |
| **Dependensi** | FR-AUTH-004, FR-TRM-008, FR-TRM-004, FR-AUD-001, FR-GI-001, FR-GI-002, FR-MAP-003, FR-DASH-001, FR-RPT-001 |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §9, §10, §11.2 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** GI aktif yang tidak dirujuk jalur Transmisi manapun, **When** Admin menekan Hapus lalu mengonfirmasi, **Then** GI ditandai terhapus, hilang dari daftar, layer peta, dan hitungan dashboard, dan satu entri audit log "hapus" tercatat berisi pengguna, waktu, dan identitas GI.
2. **Given** GI yang menjadi asal atau tujuan sedikitnya satu jalur Transmisi aktif, **When** Admin mencoba menghapus, **Then** sistem menolak penghapusan, menampilkan daftar jalur terkait, dan GI tetap aktif.
3. **Given** dialog konfirmasi hapus terbuka, **When** Admin menekan "Batal", **Then** tidak ada perubahan data dan tidak ada entri audit log.
4. **Given** pengguna ber-role Petugas atau Viewer, **When** halaman daftar/detail dirender, **Then** tombol Hapus tidak tampil, dan permintaan hapus langsung ke server ditolak dengan 403 tanpa mengubah data.
5. **Given** penghapusan berhasil, **When** Admin menelusuri audit log, **Then** data GI yang terhapus masih dapat ditelusuri melalui entri audit (nama/kode/ID) dan tidak hilang secara fisik dari penyimpanan.
6. **Given** kegagalan server saat proses hapus, **When** operasi gagal, **Then** GI tetap aktif, pesan galat tampil, dan tidak ada entri audit "hapus" yang berhasil.

---

### FR-GI-006 — Dokumentasi pendukung Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-006 |
| **Nama** | Dokumentasi pendukung Gardu Induk |
| **Deskripsi** | Mengelola dokumen/foto pendukung GI: unggah, melihat daftar, melihat/mengunduh, mengganti keterangan, dan menghapus dokumen, dengan pengaturan visibilitas per dokumen agar tidak mempublikasikan dokumen yang tidak boleh tampil ke Viewer. |
| **Tujuan bisnis** | Mendukung kejelasan sumber dan bukti data aset sambil membatasi akses dokumen sensitif (PDF §4.1 "dokumentasi pendukung jika diizinkan"; §10 "Membatasi akses terhadap dokumen atau atribut yang tidak boleh dipublikasikan"). |
| **Peran pengguna** | Admin (kelola penuh); Petugas ("jika diizinkan" — unggah/ubah/hapus dokumen sesuai tugas); Viewer (lihat/unduh hanya dokumen yang diizinkan). |
| **Prasyarat** | Login valid; GI ada (pada mode tambah, dokumen dilampirkan bersama simpan; atau setelah GI tersimpan); role berwenang; aturan "diizinkan" dan visibilitas ditetapkan (FR-VAL-006, TBD). |
| **Pemicu** | Bagian "Dokumentasi pendukung" pada formulir tambah/ubah (FR-GI-003/004) atau detail (FR-GI-002). |

**Alur utama (unggah)**
1. Admin/Petugas berwenang membuka bagian Dokumentasi pendukung GI.
2. Pengguna memilih berkas dan mengisi metadata: judul/keterangan (opsional), jenis dokumen (bila ada klasifikasi = TBD), dan visibilitas (mis. "Internal" atau "Boleh dilihat Viewer"; nilai & default = [TBD], rekomendasi default "Internal").
3. Sistem memvalidasi tipe & ukuran berkas (nilai TBD) serta keamanan dasar (pemeriksaan tipe MIME sebenarnya, bukan hanya ekstensi [ASUMSI]).
4. Sistem menyimpan berkas dengan nama aman yang dihasilkan sistem (bukan nama asli) di lokasi yang tidak dapat diakses langsung lewat URL publik [ASUMSI], menyimpan metadata (`DOKUMEN_PENDUKUNG`: pengunggah, waktu, ukuran, tipe, visibilitas).
5. Sistem memperbarui waktu pembaruan GI (FR-VAL-005) dan menulis audit log aksi "unggah dokumen" (FR-AUD-001).
6. Daftar dokumen diperbarui dan notifikasi sukses tampil.

**Alur utama (lihat/unduh)**
1. Pengguna membuka detail GI; sistem menampilkan daftar dokumen yang **diizinkan** bagi rolenya (judul, jenis, ukuran, waktu unggah).
2. Pengguna menekan "Lihat/Unduh"; sistem memeriksa hak akses pada server, lalu menyajikan berkas melalui skrip penyaji berotorisasi.

**Alur alternatif**
- A1. Tipe/ukuran tidak diizinkan → unggah ditolak dengan pesan menyebutkan batas yang berlaku (nilai TBD).
- A2. Unggah gagal di tengah jalan → tidak ada rekaman metadata tanpa berkas (atau sebaliknya); dibersihkan [ASUMSI].
- A3. Hapus dokumen (Admin; Petugas bila diizinkan) → konfirmasi; dokumen disembunyikan (soft-delete) dan tercatat di audit log [ASUMSI].
- A4. Ubah visibilitas dokumen (Admin; Petugas bila diizinkan [TBD]) → dicatat di audit log.
- A5. Viewer mengakses URL dokumen non-publik → ditolak 403.
- A6. Petugas tidak "diizinkan" → bagian unggah/hapus tidak tampil (hanya lihat).

**Perilaku sistem yang diharapkan**
- Berkas tidak pernah dieksekusi di server; tidak disajikan dari direktori publik tanpa otorisasi [ASUMSI].
- Jumlah dokumen maksimum per GI = [TBD].
- Penghapusan GI menyembunyikan dokumennya dari akses (BR-414).
- Dokumen tidak ikut tampil pada popup peta bagi Viewer kecuali diizinkan (FR-MAP-006, FR-VAL-006).

| Field | Isi |
|---|---|
| **Input** | Berkas (tipe & ukuran TBD); judul/keterangan (opsional); jenis dokumen (TBD); visibilitas (TBD). |
| **Output** | Rekaman `DOKUMEN_PENDUKUNG` terkait GI; daftar dokumen; berkas yang dapat diunduh; audit log. |
| **Aturan validasi** | Tipe berkas ∈ daftar yang diizinkan (TBD); ukuran ≤ batas (TBD); nama berkas dibersihkan; berkas bukan kosong; role/penugasan berwenang; visibilitas ∈ nilai yang valid. |
| **Aturan bisnis** | BR-410, BR-411, BR-412, BR-414, BR-416 |
| **Penanganan error** | "Tipe berkas tidak diizinkan"; "Ukuran berkas melebihi batas"; "Unggah gagal, silakan coba lagi"; berkas tidak ditemukan di penyimpanan → "Berkas tidak tersedia"; akses tak berwenang → 403. |
| **Empty state** | "Belum ada dokumen pendukung" — Admin/Petugas berwenang melihat tombol "Unggah dokumen"; Viewer: teks saja, atau bagian disembunyikan bila tidak ada dokumen diizinkan. |
| **Loading state** | Indikator progres unggah (persentase/spinner); daftar dokumen skeleton saat memuat. |
| **Success state** | Dokumen muncul pada daftar dengan metadata; notifikasi sukses; audit log tercatat. |
| **Failure state** | Tidak ada dokumen baru tersimpan; pesan galat spesifik; unggah dapat diulang tanpa mengisi ulang formulir GI. |
| **Edge case** | (1) Berkas dengan ekstensi ganda/menyamar (mis. skrip bernama .jpg) → ditolak oleh pemeriksaan MIME. (2) Nama berkas dengan karakter khusus/Unicode → dinormalisasi. (3) Unggah berkas yang sama dua kali → diizinkan dengan peringatan duplikat berkas (opsional [ASUMSI]). (4) Koneksi putus saat unggah → tidak ada rekaman parsial. (5) Dokumen yang visibilitasnya diubah dari "boleh Viewer" ke "Internal" saat Viewer sedang membuka → unduhan berikutnya ditolak. (6) Kuota penyimpanan penuh → pesan galat jelas, kapasitas = TBD. |
| **Dependensi** | FR-GI-002, FR-GI-003, FR-GI-004, FR-AUTH-004, FR-VAL-005, FR-VAL-006, FR-AUD-001, FR-MAP-006 |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §3.2, §4.1, §10, §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** Admin pada detail/ubah GI, **When** Admin mengunggah berkas dengan tipe dan ukuran yang diizinkan (nilai TBD) dan menyimpan, **Then** dokumen tampil pada daftar dokumen GI dengan metadata pengunggah dan waktu, dan audit log "unggah dokumen" tercatat.
2. **Given** berkas dengan tipe di luar daftar diizinkan atau ukuran melebihi batas (nilai TBD), **When** pengguna mengunggah, **Then** unggah ditolak dengan pesan menyebutkan batas, dan tidak ada berkas/metadata tersimpan.
3. **Given** dokumen berstatus "Internal" (tidak diizinkan untuk Viewer), **When** Viewer membuka detail GI atau memanggil URL dokumen secara langsung, **Then** dokumen tidak tampil pada daftar dan akses langsung ditolak 403.
4. **Given** Petugas yang tidak diizinkan mengelola dokumen, **When** halaman detail dirender, **Then** tombol unggah/hapus dokumen tidak tampil dan permintaan langsung ditolak 403.
5. **Given** unggah terputus di tengah jalan, **When** proses gagal, **Then** tidak ada rekaman dokumen setengah jadi dan pengguna dapat mengulang unggah tanpa kehilangan data formulir GI.
6. **Given** Admin menghapus dokumen, **When** konfirmasi diberikan, **Then** dokumen tidak tampil lagi pada daftar dan audit log mencatat penghapusan dokumen beserta identitas GI.

---

### FR-GI-007 — Penentuan koordinat melalui peta

| Field | Isi |
|---|---|
| **Feature ID** | FR-GI-007 |
| **Nama** | Penentuan koordinat melalui peta |
| **Deskripsi** | Komponen pemilih koordinat pada formulir tambah/ubah GI menggunakan peta Leaflet dengan peta dasar OpenStreetMap: pengguna dapat mengklik peta atau menyeret penanda untuk menetapkan lokasi; nilai latitude/longitude tersinkron dua arah dengan field input; peringatan tampil bila titik berada di luar batas Aceh. |
| **Tujuan bisnis** | Mempermudah dan mempercepat input koordinat serta mengurangi kesalahan lokasi (PDF §4 catatan, §10 "Memastikan koordinat titik berada pada lokasi aset yang benar"). |
| **Peran pengguna** | Admin; Petugas (sesuai tugas). Viewer tidak. |
| **Prasyarat** | Pengguna berwenang membuka formulir tambah/ubah GI; pustaka Leaflet dan tile peta dasar tersedia; konfigurasi peta (pusat, zoom awal) tersedia (FR-CFG-003) atau memakai nilai default [TBD]. |
| **Pemicu** | Formulir tambah/ubah GI dibuka dan bagian "Lokasi pada peta" ditampilkan. |

**Alur utama**
1. Sistem menampilkan peta terpusat pada pusat peta Aceh (FR-CFG-003); pada mode ubah, penanda ditempatkan pada koordinat tersimpan dan peta difokuskan ke sana.
2. Pengguna mengklik titik pada peta.
3. Sistem menempatkan (atau memindahkan) satu penanda di titik tersebut dan mengisi field latitude dan longitude (derajat desimal WGS84, presisi tampilan = TBD).
4. Pengguna menyeret penanda untuk penyesuaian; sistem memperbarui field secara langsung.
5. Pengguna dapat mengetik/menempel koordinat pada field; sistem memvalidasi format dan memindahkan penanda ke koordinat tersebut lalu memusatkan peta.
6. Sistem memeriksa posisi terhadap batas Aceh (bounding box/poligon = TBD, FR-VAL-002); bila di luar batas, sistem menampilkan peringatan "Titik berada di luar wilayah Aceh — periksa kembali koordinat".
7. Pengguna menekan Simpan pada formulir induk (FR-GI-003/004); koordinat divalidasi ulang di server.

**Alur alternatif**
- A1. Koordinat yang diketik tidak valid (bukan angka/di luar −90..90 atau −180..180) → pesan galat pada field; penanda tidak dipindahkan.
- A2. Titik di luar batas Aceh → peringatan; kebijakan apakah boleh disimpan setelah konfirmasi atau diblokir = [TBD] (FR-VAL-002). Rekomendasi: rentang dasar memblokir, di luar batas Aceh memerlukan konfirmasi eksplisit dan tercatat di audit log [ASUMSI].
- A3. Tile peta dasar gagal dimuat → peta menampilkan latar kosong/pesan; field koordinat manual tetap berfungsi.
- A4. Peramban tidak mendukung JavaScript/Leaflet gagal dimuat → formulir tetap dapat diisi lewat field angka.
- A5. Pengguna menekan "Hapus penanda/Atur ulang" → field koordinat dikosongkan (mode tambah) atau dikembalikan ke nilai tersimpan (mode ubah).
- A6. Pengguna mengganti kabupaten/kota setelah titik ditentukan → sistem tidak memindahkan titik otomatis; bila titik berada di luar kab/kota terpilih (jika poligon batas kab/kota tersedia) tampil peringatan lunak [ASUMSI].
- A7. Fitur lokasi perangkat ("gunakan lokasi saya") = [TBD], tidak termasuk cakupan awal.

**Perilaku sistem yang diharapkan**
- Hanya satu penanda aktif; klik berikutnya memindahkan penanda.
- Sinkronisasi dua arah real-time antara peta dan field; tidak ada nilai ganda yang berbeda.
- Koordinat disimpan sebagai desimal WGS84 (sistem referensi yang sama dengan Leaflet/GeoJSON, PDF §2).
- Layer batas administrasi (FR-MAP-002) dapat ditampilkan sebagai referensi visual pada pemilih bila tersedia [ASUMSI].
- Peringatan batas bukan pengganti validasi server.
- Peta dapat dizoom; sistem menyarankan memperbesar peta sebelum menempatkan titik untuk akurasi lokasi (teks bantuan).

| Field | Isi |
|---|---|
| **Input** | Klik pada peta; penyeretan penanda; nilai latitude/longitude yang diketik; konfigurasi pusat/zoom peta. |
| **Output** | Nilai latitude/longitude pada formulir; penanda pada peta; peringatan di luar batas Aceh. |
| **Aturan validasi** | Numerik desimal; latitude −90..90; longitude −180..180; titik desimal; bounding box Aceh = [TBD] (FR-VAL-002); presisi simpan = TBD; sumber koordinat dapat diverifikasi (BR-407). |
| **Aturan bisnis** | BR-406, BR-407, BR-422 |
| **Penanganan error** | Input tidak valid → pesan galat inline; tile gagal → pesan "Peta dasar tidak dapat dimuat; masukkan koordinat secara manual"; di luar batas → peringatan; galat server pada simpan ditangani FR-GI-003/004. |
| **Empty state** | Mode tambah: peta tanpa penanda dan teks bantuan "Klik pada peta untuk menentukan lokasi atau isi koordinat". |
| **Loading state** | Placeholder/spinner pada area peta hingga tile awal termuat; field tetap aktif. |
| **Success state** | Penanda tampil pada titik terpilih, field latitude/longitude terisi cocok dengan penanda, tanpa peringatan bila di dalam batas Aceh. |
| **Failure state** | Peta tidak termuat → fallback input manual; koordinat tidak valid → penanda tidak berubah dan galat ditampilkan. |
| **Edge case** | (1) Klik berulang cepat → penanda mengikuti klik terakhir. (2) Zoom sangat jauh sebelum klik → akurasi rendah; hanya teks bantuan, tanpa pembatasan zoom (nilai TBD). (3) Koordinat di perairan/laut atau luar pulau → peringatan sama bila di luar batas Aceh; validasi "di daratan" = [TBD]. (4) Koordinat di dekat batas Aceh → batas pemeriksaan mengikuti definisi FR-VAL-002. (5) Lintang/bujur tertukar saat mengetik → terdeteksi lewat bounding box. (6) Layar sentuh/perangkat mobile → klik/seret berfungsi dengan sentuhan [ASUMSI]. (7) Peta dibuka pada tab tersembunyi/modal → ukuran peta dihitung ulang saat tampil (isu umum Leaflet) [ASUMSI]. |
| **Dependensi** | FR-GI-003, FR-GI-004, FR-MAP-001, FR-MAP-002, FR-CFG-003, FR-VAL-002 |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §2 (Leaflet.js, OpenStreetMap, GeoJSON), §4 (catatan koordinat), §5, §10, §11.1 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** formulir tambah GI dengan peta termuat dan belum ada titik, **When** pengguna mengklik satu titik di peta, **Then** satu penanda muncul di titik tersebut dan field latitude serta longitude terisi dengan nilai desimal WGS84 titik itu.
2. **Given** penanda sudah ada, **When** pengguna menyeret penanda ke lokasi lain, **Then** field latitude dan longitude langsung diperbarui sesuai posisi baru tanpa perlu menekan tombol lain.
3. **Given** field latitude/longitude diisi nilai valid secara manual, **When** pengguna selesai mengetik (blur/Enter), **Then** penanda berpindah ke koordinat tersebut dan peta berpusat ke sana.
4. **Given** titik terpilih berada di luar batas Aceh (batas definitif = TBD), **When** koordinat ditetapkan, **Then** peringatan "di luar wilayah Aceh" tampil jelas dan keputusan blokir/konfirmasi mengikuti kebijakan FR-VAL-002.
5. **Given** pengguna mengetik latitude "100", **When** field kehilangan fokus, **Then** pesan galat rentang tampil dan penanda tidak berpindah.
6. **Given** formulir mode ubah GI dengan koordinat tersimpan, **When** formulir dibuka, **Then** penanda berada pada koordinat tersimpan dan peta berfokus padanya.
7. **Given** tile OpenStreetMap gagal dimuat, **When** pengguna menggunakan formulir, **Then** pesan fallback tampil dan pengisian koordinat manual serta penyimpanan tetap berfungsi.
8. **Given** pengguna Viewer, **When** halaman GI dirender, **Then** pemilih koordinat tidak tersedia dan permintaan perubahan koordinat ke server ditolak.

---

## 9. Ringkasan Keterlacakan Modul

| FR | Prioritas | Sumber PDF | BR terkait | Diagram utama |
|---|---|---|---|---|
| FR-GI-001 | P0 | §4.1, §5, §9 | BR-412, BR-414, BR-419, BR-421 | uc-02, fc-02, erd-01 |
| FR-GI-002 | P0 | §1, §4.1, §6.3 | BR-407, BR-410, BR-411, BR-412 | uc-02, uc-03, fc-04 |
| FR-GI-003 | P0 | §4.1, §6, §10 | BR-402..BR-412, BR-416..BR-420, BR-424 | fc-02, fc-03, sequence-02, state-01 |
| FR-GI-004 | P0 | §3.2, §4.1, §10 | BR-402..BR-412, BR-416..BR-420, BR-423..BR-425 | fc-02, fc-03, sequence-02 |
| FR-GI-005 | P1 | §9, §10 | BR-412..BR-416 | fc-02, sequence-02 |
| FR-GI-006 | P1 | §4.1, §10 | BR-410, BR-411, BR-412, BR-416 | uc-02, fc-02 |
| FR-GI-007 | P1 | §2, §4, §10 | BR-406, BR-407, BR-422 | uc-03, fc-03 |

## 10. Pertanyaan Terbuka yang Mempengaruhi Modul (menunggu PLN — PDF §12)

| # | Pertanyaan | Dampak | Rekomendasi sementara |
|---|---|---|---|
| Q1 | Format & atribut resmi GI | Skema `GARDU_INDUK`, formulir, laporan | Gunakan atribut §4.1 sebagai baseline fleksibel |
| Q2 | Kode aset resmi (format, keunikan) | Validasi A2 | Unik bila diisi; format bebas hingga ada standar |
| Q3 | Koordinat resmi GI & sumber yang dapat diverifikasi | Validasi FR-GI-007/FR-VAL-002; isi data awal | Wajibkan pencatatan sumber koordinat |
| Q4 | Atribut yang boleh ditampilkan ke Viewer | FR-GI-001/002/006 | Default tertutup (tampilkan minimum) hingga diputuskan |
| Q5 | Definisi "sesuai tugas" Petugas | FR-GI-003/004/006/007 | Admin menetapkan penugasan (FR-USR-006); sementara semua Petugas aktif dapat mengelola |
| Q6 | Persetujuan Admin atas perubahan Petugas | FR-GI-003/004 | MVP: langsung tersimpan + audit log; P2: antrean persetujuan |
| Q7 | Satuan kapasitas, batas bounding box Aceh, tipe/ukuran dokumen, ukuran halaman | Validasi & UI | Satuan MVA; batas dari data batas wilayah; nilai lain ditetapkan pada FR-VAL |
