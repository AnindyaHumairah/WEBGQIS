# Alur Pengguna 02 — Pengelolaan & Validasi Data Infrastruktur

**Sumber acuan:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §3, §4, §5, §6.1–§6.2, §9, §10, §11, §12) | [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§7, §9, §11.4–§11.7) | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) (§3.4–§3.7, §4.2, §4.4, §4.6).

---

## 1. Ringkasan & Peran Terlibat

Alur ini mencakup seluruh siklus pengelolaan (**daftar, pencarian/filter, detail, tambah, ubah, dan hapus**) untuk ketiga kelompok infrastruktur kelistrikan Aceh: **Gardu Induk (titik)**, **Pembangkit (titik)**, dan **Jaringan Transmisi (garis/geometri jalur sebenarnya)**. Alur ini terintegrasi erat dengan proses **validasi data sisi server** (kelengkapan, format, koordinat dalam batas Aceh, geometri jalur aktual, konsistensi GI asal–tujuan, deteksi duplikasi, pencatatan sumber & waktu pembaruan), penentuan status kelengkapan/verifikasi, pencatatan `AUDIT_LOG`, serta mekanisme persetujuan perubahan Petugas oleh Admin pada Fase 2 (**[TBD]**).

| Peran | Keterlibatan dalam Alur | Status |
|---|---|---|
| **Admin** | Melihat daftar/detail, menambah, mengubah seluruh data GI, Pembangkit, dan Transmisi; penghapusan bersifat **Terbatas** (**[TBD]** `OQ-010`, rekomendasi *soft delete*/arsip); meninjau/menyetujui permintaan perubahan Petugas pada Fase 2 (**[TBD]** `OQ-006`). | [TERKONFIRMASI] pengelolaan penuh (PDF §3.1); hapus terbatas & persetujuan **[TBD]** |
| **Petugas** | Melihat data, menambah dan memperbarui atribut, lokasi, geometri, dan dokumentasi **sesuai penugasan / jika diizinkan** (**[TBD]** `OQ-011`); penghapusan **tidak disarankan** (rekomendasi PRD: dilarang/tidak tersedia di UI, **[TBD]** `OQ-010`). | [TERKONFIRMASI] peran (PDF §3.2); cakupan tugas & persetujuan **[TBD]** |
| **Viewer** | **Tidak terlibat dalam aksi pengelolaan.** Hanya boleh melihat daftar/detail yang diizinkan (baca-saja); tombol tambah/ubah/hapus disembunyikan dan permintaan tulis ditolak `403`. | [TERKONFIRMASI] (PDF §3.3, §9) |

---

## 2. Titik Masuk (Entry Point)

1. Admin atau Petugas memilih menu **Gardu Induk**, **Pembangkit**, atau **Transmisi** pada navigasi utama (**[TERKONFIRMASI]**, PDF §5).
2. Admin atau Petugas mengklik pintasan **Akses Cepat** atau item pada widget **"Data Belum Lengkap / Perlu Diperiksa"** di Dashboard (`FR-DASH-001`/`002`, `FR-VAL-007`) (**[TERKONFIRMASI]**, PDF §7.1–§7.2).
3. Admin atau Petugas mengklik tombol **Ubah** dari panel detail objek pada halaman **Peta WebGIS** (`alur-peta.md`) (**[ASUMSI]**).

---

## 3. Prasyarat

- Pengguna telah login dengan sesi valid dan memiliki peran `Admin` atau `Petugas` yang berstatus aktif.
- Untuk `Petugas`, apabila pembatasan penugasan (`FR-USR-006`, `OQ-011`) aktif, akun telah memiliki cakupan penugasan yang sesuai atas kelompok aset dan/atau wilayah yang dikelola (**[TBD]**).
- Master kategori data (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) serta daftar `KABUPATEN_KOTA` dan batas administrasi Aceh telah tersedia di basis data (**[ASUMSI]**, `FR-CFG-004`, `OQ-017`, `OQ-029`).
- Data yang diinput merujuk sumber resmi PT PLN yang dapat diverifikasi, termasuk koordinat titik akurat dan geometri jalur transmisi sebenarnya — **bukan garis perkiraan antarkota** (**[TERKONFIRMASI]**, PDF §4 catatan, §10).

---

## 4. Aksi Pengguna & Respons Sistem (Langkah demi Langkah)

### 4.1 Alur Umum Pengelolaan Aset (Daftar, Tambah, Ubah, Hapus)

| Langkah | Aktor / Komponen | Aksi Pengguna | Respons Sistem | Label / Referensi |
|---|---|---|---|---|
| 1 | Admin / Petugas → Server | Membuka menu GI, Pembangkit, atau Transmisi (`EP-GI/PBK/TRM-01`). | Server memverifikasi sesi & RBAC, lalu menampilkan daftar aset sesuai cakupan peran dengan fitur pencarian, filter (kabupaten/kota, jenis, tegangan, status), pengurutan, dan paginasi. | [TERKONFIRMASI] daftar & pencarian (PDF §5); paginasi **[ASUMSI]** |
| 2 | Admin / Petugas | Memilih aksi: **Lihat Detail**, **Tambah**, **Ubah**, atau **Hapus**. | • **Lihat Detail:** tampilkan atribut lengkap, peta lokasi/jalur, sumber & waktu pembaruan, serta dokumentasi pendukung.<br>• **Tambah:** buka formulir kosong beserta opsi master kategori & token CSRF/idempotensi.<br>• **Ubah:** buka formulir terisi data terkini beserta penanda versi objek (*optimistic locking*, `API-RQ-06`).<br>• **Hapus:** hanya muncul untuk Admin yang berwenang (`DP-D01`). | [USULAN] matriks aksi (PDF §9); penanda versi **[ASUMSI]** |
| 3 | Admin / Petugas | Mengisi atau mengubah atribut aset (PDF §4.1–§4.3) serta mencantumkan **sumber data** resmi (`FR-VAL-005`). | Klien menyediakan daftar pilihan referensi (kabupaten/kota, jenis pembangkit, tegangan, status, GI asal & tujuan untuk Transmisi) dan validasi format cepat di sisi klien. | [USULAN] daftar atribut (PDF §4, `OQ-001`); [TERKONFIRMASI] sumber data (PDF §10) |
| 4 | Admin / Petugas | **Untuk GI / Pembangkit:** memasukkan koordinat latitude/longitude atau memilih titik pada peta mini (`FR-GI-007`, `FR-PBK-007`).<br>**Untuk Transmisi:** memasukkan/mengubah geometri jalur sebenarnya (unggah berkas GeoJSON atau digitasi/edit di peta Leaflet — metode final **[TBD]** `OQ-021`, lihat Tabel 4.2). | Peta Leaflet menampilkan pratinjau lokasi titik atau lintasan jalur di atas batas administrasi Aceh agar pengguna dapat memeriksa kesesuaian lokasi secara visual. | [TERKONFIRMASI] titik vs geometri jalur sebenarnya (PDF §4); metode input **[TBD]** |
| 5 | Admin / Petugas | *(Opsional)* Mengunggah berkas **dokumentasi pendukung** jika diizinkan (`FR-GI-006`, `FR-PBK-006`, `FR-TRM-007`). | Klien memeriksa tipe/ukuran dasar berkas sebelum dikirim bersama formulir (validasi ketat MIME & ukuran dilakukan di server, `OQ-018`). | [USULAN] dokumentasi (PDF §4); batas berkas **[TBD]** |
| 6 | Admin / Petugas → Server | Menekan tombol **Simpan** (`POST`/`PUT` ke `EP-GI/PBK/TRM-03..05`). | Klien menonaktifkan tombol sementara (anti klik ganda, `API-ID-01`) dan mengirim data ke server PHP Native. | [ASUMSI] (`sequence-02-simpan-data`) |
| 7 | Server + Modul Validasi | — | Server memverifikasi sesi, token CSRF, hak akses RBAC & cakupan penugasan, serta penanda versi objek (jika ubah). Kemudian menjalankan **Validasi 3 Lapis (`fc-03`)**:<br>1. Kelengkapan & format atribut wajib (`FR-VAL-001`).<br>2. Koordinat titik numerik WGS 84 dalam batas Aceh (`FR-VAL-002`) **atau** geometri `LineString`/`MultiLineString` valid ≥ 2 titik dan konsistensi GI asal–tujuan (`FR-VAL-003`).<br>3. Cek duplikasi nama/kode aset/lokasi terhadap MySQL (`FR-VAL-004`).<br>4. Kelengkapan sumber data resmi (`FR-VAL-005`). | [TERKONFIRMASI] validasi & pemeriksaan (PDF §6.2, §10); detail teknis **[ASUMSI]** |
| 8 | Server + Modul Validasi | — | Jika lolos validasi blokir: hitung status kelengkapan (`Lengkap` / `Belum Lengkap`) dan tandai status verifikasi `Perlu Diperiksa` bila ada keraguan verifikasi lokasi/jalur/konsistensi ujung jalur (`FR-VAL-007`). | [TERKONFIRMASI] status belum lengkap/periksa (PDF §7.1–§7.2); kriteria baku **[TBD]** (`OQ-028`) |
| 9 | Server ↔ MySQL | — | Dalam satu **transaksi MySQL atomik** (`API` §7.2–§7.3):<br>• **MVP / Tanpa Persetujuan:** simpan data aset + geometri + dokumentasi + sumber & waktu pembaruan langsung ke tabel utama.<br>• **Fase 2 bila Persetujuan Admin aktif (`FR-VAL-008`, [TBD]) & pelaku Petugas:** simpan ke `PERMINTAAN_PERUBAHAN` berstatus `Menunggu Persetujuan` tanpa mengubah data publik terlebih dahulu.<br>• Catat entri aktivitas di `AUDIT_LOG` (`FR-AUD-001`). | [TERKONFIRMASI] simpan + audit (PDF §6.1–§6.2, §10); alur persetujuan **[TBD]** (`OQ-006`) |
| 10 | Server → Browser | — | Kembalikan status sukses (`201`/`200`) beserta data tersimpan; browser menampilkan notifikasi konfirmasi dan kembali ke daftar atau halaman detail aset. | [ASUMSI] (`fc-02`, `sequence-02`) |

### 4.2 Sub-Alur Khusus: Input & Validasi Geometri Jalur Transmisi (`activity-01`)

| Langkah | Pelaku | Ringkasan Interaksi | Status |
|---|---|---|---|
| T1 | Admin / Petugas | Pada formulir Transmisi, pilih metode input geometri: unggah berkas `.geojson`/`.json` atau digitasi/edit pada peta Leaflet. | **[TBD]** (`OQ-021`) |
| T2 | Sistem Web (Leaflet + JS) | Membaca GeoJSON di klien dan menampilkan pratinjau jalur di atas peta Aceh + batas administrasi. Jika format GeoJSON rusak, tampilkan galat di klien dan minta perbaikan. | [ASUMSI] |
| T3 | Admin / Petugas | Memverifikasi secara visual bahwa lintasan mengikuti **jalur transmisi sebenarnya** (bukan garis lurus perkiraan antarkota) lalu menekan **Simpan**. | [TERKONFIRMASI] (PDF §4 catatan) |
| T4 | Server + Modul Validasi | Memvalidasi tipe `LineString`/`MultiLineString`, minimal 2 titik, urutan `[bujur, lintang]` WGS 84 dalam batas Aceh, cek duplikasi jalur, serta memeriksa konsistensi ujung jalur dengan koordinat GI asal & tujuan (bila diisi) — jika ragu, tandai `Perlu Diperiksa`. | [ASUMSI] / **[TBD]** (`OQ-022`, `OQ-028`) |

---

## 5. Titik Keputusan (Decision Points)

| ID | Kondisi Keputusan | Cabang **Ya** | Cabang **Tidak** | Status |
|---|---|---|---|---|
| DP-D01 | Pada aksi Hapus: apakah peran berwenang menghapus? | Tampilkan dialog konfirmasi hapus (disarankan meminta alasan tertulis + *soft delete*/arsip, tolak jika masih direferensikan mis. GI dipakai Transmisi). | Tombol hapus tidak ditampilkan; permintaan langsung ditolak server `403`. | **[TBD]** (`OQ-010`) |
| DP-D02 | Apakah aset yang dikelola adalah Jaringan Transmisi? | Jalankan sub-alur input geometri jalur (`LineString`/`MultiLineString`) dan relasi GI asal–tujuan. | Jalankan input koordinat titik (`latitude`, `longitude`) melalui formulir atau klik peta. | [TERKONFIRMASI] (PDF §1, §4) |
| DP-D03 | Apakah seluruh validasi blokir server (`fc-03`) lolos? | Lanjut hitung status kelengkapan/verifikasi (`DP-D04`) dan penyimpanan. | Batalkan penyimpanan, kembalikan HTTP `422`/`409` dengan daftar galat per kolom, kembalikan pengguna ke formulir. | [TERKONFIRMASI] validasi (PDF §6.2, §10) |
| DP-D04 | Apakah ada indikasi keraguan verifikasi (lokasi titik/jalur belum terverifikasi sumber resmi atau ujung jalur tak konsisten dengan GI asal–tujuan)? | Simpan tetap berjalan namun beri penanda `Perlu Diperiksa` (`FR-VAL-007`) agar tampil pada daftar pemeriksaan Dashboard Admin/Petugas. | Hitung status kelengkapan atribut normal (`Lengkap` / `Belum Lengkap`). | [ASUMSI] / **[TBD]** (`OQ-028`) |
| DP-D05 | Apakah fitur persetujuan perubahan Petugas oleh Admin (`FR-VAL-008`) aktif dan pelaku adalah Petugas? *(Fase 2)* | Simpan sebagai `PERMINTAAN_PERUBAHAN` berstatus `Menunggu Persetujuan`; Admin meninjau → jika **Disetujui** data diterapkan & dicatat di audit; jika **Ditolak** simpan alasan penolakan & beri tahu Petugas. | Langsung simpan data aset + sumber + waktu pembaruan ke tabel utama dan catat di `AUDIT_LOG`. | **[TBD]** (`OQ-006`, PDF §6.2, §11.2) |

---

## 6. Jalur Sukses (Happy Path)

1. Admin atau Petugas membuka menu Gardu Induk (atau Pembangkit/Transmisi) dan mengklik **Tambah Data** (atau **Ubah** pada salah satu baris).
2. Pengguna melengkapi atribut resmi aset, menentukan koordinat titik yang terverifikasi (atau mengunggah/memverifikasi geometri jalur Transmisi aktual), memilih sumber data resmi PLN, dan melampirkan dokumentasi pendukung bila diperlukan.
3. Pengguna menekan **Simpan**.
4. Server mengonfirmasi otorisasi, seluruh pemeriksaan validasi (`fc-03`) lulus tanpa galat duplikasi maupun kesalahan geometri, status kelengkapan dihitung, data tersimpan secara atomik di MySQL bersama sumber & stempel waktu pembaruan, dan entri tercatat di `AUDIT_LOG`.
5. Sistem menampilkan notifikasi sukses dan data langsung dapat dilihat pada daftar infrastruktur serta terpetakan di Peta WebGIS (atau masuk antrean persetujuan Admin jika mekanisme Fase 2 aktif).

---

## 7. Jalur Gagal & Alternatif (Failure / Exception Paths)

| Kode | Skenario | Respons Sistem & Penanganan | Referensi API / OQ |
|---|---|---|---|
| FE-D01 | **Atribut wajib kosong atau format salah** | Server mengembalikan seluruh daftar kesalahan per kolom (`422` `VALIDASI_GAGAL`); data tidak disimpan dan input pengguna pada formulir tetap dipertahankan untuk diperbaiki. | `VALIDASI_GAGAL` (422), `FR-VAL-001` |
| FE-D02 | **Koordinat tidak numerik atau di luar wilayah Aceh** | Server menolak atau memberi peringatan sesuai kebijakan (`422` `KOORDINAT_DI_LUAR_WILAYAH`); pengguna memperbaiki titik pada peta/formulir. | `KOORDINAT_DI_LUAR_WILAYAH` (422), `FR-VAL-002`, `OQ-003` |
| FE-D03 | **Geometri Transmisi rusak / < 2 titik / garis perkiraan antarkota** | Klien menolak GeoJSON rusak saat pratinjau; server menolak geometri tidak valid (`422` `GEOMETRI_TIDAK_VALID`) dan menolak garis lurus perkiraan yang tidak memenuhi aturan verifikasi. | `GEOMETRI_TIDAK_VALID` (422), `FR-VAL-003`, `OQ-004`, `OQ-021` |
| FE-D04 | **Terdeteksi duplikasi aset (nama/kode aset/lokasi sama)** | Server mengembalikan galat/peringatan `409` `DUPLIKAT_TERDETEKSI` disertai daftar kandidat aset yang bentrok agar pengguna memeriksa apakah seharusnya mengubah aset yang ada. | `DUPLIKAT_TERDETEKSI` (409), `FR-VAL-004`, `OQ-002` |
| FE-D05 | **Sumber data kosong** | Server menolak (`422` `VALIDASI_GAGAL`) karena sumber data wajib tercatat untuk menjaga kredibilitas informasi peta (PDF §10). | `FR-VAL-005` |
| FE-D06 | **Berkas dokumentasi ditolak (tipe/ukuran tak sesuai)** | Server menolak unggahan (`413`/`415`/`422` `BERKAS_DITOLAK`) dengan pesan batas format & ukuran yang berlaku (`OQ-018`). | `BERKAS_DITOLAK`, `NFR-SEC-012` |
| FE-D07 | **Pembaruan bersamaan (*concurrent edit*)** | Penanda versi tidak cocok → server menolak dengan `409` `KONFLIK_VERSI` dan menawarkan muat ulang data terbaru agar perubahan pengguna lain tidak tertimpa tanpa sadar. | `KONFLIK_VERSI` (409), `OQ-032` |
| FE-D08 | **Hapus aset yang masih direferensikan** | Mis. menghapus Gardu Induk yang masih menjadi GI asal/tujuan pada Transmisi aktif → server menolak `409` `MASIH_DIGUNAKAN` dan menampilkan daftar relasi penghalang. | `MASIH_DIGUNAKAN` (409), `OQ-010` |
| FE-D09 | **Permintaan perubahan Petugas ditolak Admin (Fase 2)** | Admin memasukkan alasan penolakan; status permintaan berubah `Ditolak`, data utama tidak berubah, aktivitas dicatat di audit log, dan Petugas menerima pemberitahuan penolakan beserta alasannya ([04-notifikasi.md](../08-api-integrasi-nfr/04-notifikasi.md)). | `FR-VAL-008`, `OQ-006` **[TBD]** |
| FE-D10 | **Petugas mencoba mengelola aset di luar penugasan / akses Viewer** | Server menolak dengan `403` `TIDAK_BERHAK` dan mencatat percobaan ke audit log. | `TIDAK_BERHAK` (403), `OQ-011` |

---

## 8. Kondisi Keluar (Exit Conditions)

- **Sukses Simpan / Ubah (Langsung):** Rekaman aset, geometri/koordinat, dokumentasi (jika ada), sumber data, waktu pembaruan, status kelengkapan/verifikasi, dan entri `AUDIT_LOG` tersimpan konsisten di MySQL; peta & daftar langsung merefleksikan data baru.
- **Sukses Ajukan Perubahan (Fase 2 **[TBD]**):** Permintaan perubahan tersimpan berstatus `Menunggu Persetujuan` dan tampil pada antrean tinjauan Admin; data publik belum berubah sebelum disetujui.
- **Sukses Hapus (Admin Terbatas):** Aset diarsipkan (*soft delete*, rekomendasi `OQ-010`), hilang dari tampilan peta/daftar aktif, dan tercatat di `AUDIT_LOG`.
- **Gagal / Batal:** Tidak ada perubahan parsial di basis data (*rollback* transaksi); pengguna tetap di formulir dengan pesan galat per kolom atau kembali ke daftar aset.

---

## 9. Diagram Terkait

### 9.1 Flowchart Pengelolaan Data Infrastruktur
Lihat dokumentasi sumber diagram: [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md)

![Flowchart Pengelolaan Data Infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.png)

### 9.2 Flowchart Validasi Data
Lihat dokumentasi sumber diagram: [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md)

![Flowchart Validasi Data](../11-diagrams/flowchart/fc-03-validasi-data.png)

### 9.3 Sequence Diagram Simpan Data Infrastruktur
Lihat dokumentasi sumber diagram: [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md)

![Sequence Diagram Simpan Data](../11-diagrams/uml-lain/sequence-02-simpan-data.png)

### 9.4 Activity Diagram Input & Validasi Geometri Jalur Transmisi
Lihat dokumentasi sumber diagram: [activity-01-input-geometri-transmisi.md](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.md)

![Activity Diagram Input Geometri Transmisi](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.png)

---

## 10. Referensi FR & Open Questions

### Persyaratan Fungsional Terkait
- `FR-GI-001`–`007` → [FR-GI-gardu-induk.md](../04-functional-requirements/FR-GI-gardu-induk.md)
- `FR-PBK-001`–`007` → [FR-PBK-pembangkit.md](../04-functional-requirements/FR-PBK-pembangkit.md)
- `FR-TRM-001`–`008` → [FR-TRM-transmisi.md](../04-functional-requirements/FR-TRM-transmisi.md)
- `FR-VAL-001`–`008` → [FR-VAL-validasi-data.md](../04-functional-requirements/FR-VAL-validasi-data.md)
- `FR-AUD-001` (Pencatatan aktivitas), `FR-USR-006` (Penugasan Petugas), `FR-CFG-004` (Kategori data)

### Pertanyaan Terbuka (*Open Questions*)
| ID OQ | Topik Terkait Alur Ini | Dampak |
|---|---|---|
| [OQ-001](../10-open-questions-glosarium/01-open-questions.md) | Format & atribut resmi GI, Pembangkit, Transmisi | Menentukan kolom wajib/opsional pada formulir dan aturan `FR-VAL-001`. |
| [OQ-002](../10-open-questions-glosarium/01-open-questions.md) | Kode resmi aset & kunci deteksi duplikasi | Menentukan aturan cek duplikasi pada `FE-D04` (`FR-VAL-004`). |
| [OQ-003](../10-open-questions-glosarium/01-open-questions.md), [OQ-004](../10-open-questions-glosarium/01-open-questions.md) | Sumber resmi koordinat titik & data geometri jalur Transmisi aktual | Menentukan ketersediaan data terverifikasi dan aturan verifikasi jalur. |
| [OQ-006](../10-open-questions-glosarium/01-open-questions.md) | Apakah perubahan data Petugas perlu persetujuan Admin | Menentukan aktif/tidaknya cabang `DP-D05` dan `FE-D09` (Fase 2). |
| [OQ-010](../10-open-questions-glosarium/01-open-questions.md) | Definisi hapus permanen Admin ("Terbatas") & Petugas ("Tidak disarankan") | Menentukan perilaku `DP-D01` (*soft delete* vs hapus permanen). |
| [OQ-011](../10-open-questions-glosarium/01-open-questions.md) | Mekanisme penugasan Petugas ("sesuai tugas") | Menentukan cakupan aset yang boleh ditambah/diubah oleh Petugas. |
| [OQ-018](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan berkas dokumentasi pendukung (format, ukuran maks) | Menentukan aturan unggah langkah 5 & `FE-D06`. |
| [OQ-021](../10-open-questions-glosarium/01-open-questions.md), [OQ-022](../10-open-questions-glosarium/01-open-questions.md) | Metode input geometri Transmisi & CRS sumber data PLN | Menentukan langkah `T1`–`T4` dan kebutuhan konversi ke WGS 84. |
| [OQ-028](../10-open-questions-glosarium/01-open-questions.md), [OQ-032](../10-open-questions-glosarium/01-open-questions.md) | Kriteria "belum lengkap / perlu diperiksa" & kontrol pembaruan bersamaan | Menentukan logika `DP-D04` dan penanganan `FE-D07`. |
