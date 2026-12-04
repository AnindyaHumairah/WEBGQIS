# Alur Pengguna 03 — Tampil Peta WebGIS, Interaksi Layer & Detail Objek

**Sumber acuan:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §1, §2, §3, §4, §5, §6.3, §7, §8, §10, §11) | [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§9, §11.3, §12.4) | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) (§3.3, §4.1, §4.3).

---

## 1. Ringkasan & Peran Terlibat

Alur ini menjelaskan bagaimana pengguna membuka halaman **Peta WebGIS** Aceh, sistem memuat konfigurasi peta dan menyusun secara paralel peta dasar OpenStreetMap, batas administrasi Aceh, serta tiga layer infrastruktur GeoJSON (**titik Gardu Induk**, **titik Pembangkit**, dan **garis Jaringan Transmisi**) yang telah disaring atributnya sesuai peran di sisi server. Alur mencakup interaksi navigasi peta, pengaturan layer/legenda, pencarian objek, popup ringkas, hingga pembukaan panel detail objek dengan batasan hak akses per peran.

| Peran | Keterlibatan dalam Alur | Status |
|---|---|---|
| **Admin** | Melihat peta, seluruh layer, seluruh atribut detail, sumber & waktu pembaruan, dokumentasi pendukung, serta tombol pintasan **Ubah** menuju formulir pengelolaan. | [TERKONFIRMASI] (PDF §3.1, §9) |
| **Petugas** | Melihat peta, layer, detail atribut sesuai izin, serta tombol **Ubah** pada objek yang masuk dalam cakupan penugasannya (**[TBD]** `OQ-011`). | [TERKONFIRMASI] peran (PDF §3.2); cakupan tombol ubah **[TBD]** |
| **Viewer** | Melihat peta, layer, popup, dan panel detail **hanya untuk atribut & dokumentasi yang diizinkan** (**[TBD]** `OQ-005`). Tidak menampilkan tombol pengelolaan data sama sekali. | [TERKONFIRMASI] baca-saja (PDF §3.3, §7.3, §9); daftar atribut & kebijakan login **[TBD]** |

---

## 2. Titik Masuk (Entry Point)

1. Pengguna memilih menu **Peta WebGIS** pada bilah navigasi utama (**[TERKONFIRMASI]**, PDF §5).
2. Pengguna mengklik peta ringkas (*mini-map*) atau tautan **"Buka Peta Penuh"** dari Dashboard (`FR-DASH-001`–`003`) (**[TERKONFIRMASI]**, PDF §7.2–§7.3).
3. Pengguna mengklik tombol **"Lihat di Peta"** pada halaman daftar atau detail Gardu Induk, Pembangkit, atau Transmisi sehingga peta langsung terpusat pada objek tersebut (**[ASUMSI]**).

---

## 3. Prasyarat

- Pengguna memiliki sesi valid yang berhak mengakses Peta WebGIS (atau memenuhi kebijakan akses publik Viewer bila diaktifkan — **[TBD]** `OQ-009`).
- Konfigurasi dasar peta (peta dasar, titik pusat Aceh, tingkat zoom awal, simbol, dan legenda) tersedia di `PENGATURAN` (`FR-CFG-003`).
- Data GeoJSON batas administrasi Aceh tersedia di server (`FR-MAP-002`, `OQ-017`).
- Klien menjalankan browser modern yang mengaktifkan JavaScript untuk pustaka **Leaflet.js** (**[TERKONFIRMASI]**, PDF §1–§2).

---

## 4. Aksi Pengguna & Respons Sistem (Langkah demi Langkah)

| Langkah | Aktor / Komponen | Aksi Pengguna | Respons Sistem | Label / Referensi |
|---|---|---|---|---|
| 1 | Pengguna → Browser → Server | Membuka halaman Peta WebGIS (`GET` halaman peta). | Server memeriksa sesi dan izin akses (`FR-AUTH-004`/`005`). Jika valid, server merender kerangka halaman peta beserta parameter konfigurasi peta dari `PENGATURAN` (URL peta dasar, pusat koordinat Aceh, zoom awal, konfigurasi simbol & legenda — `EP-MAP-07`). | [TERKONFIRMASI] konfigurasi peta (PDF §8); endpoint **[ASUMSI]** |
| 2 | Browser (Leaflet.js) ↔ Eksternal & Server | — | Leaflet.js menginisialisasi kanvas peta dan meluncurkan **tiga pemuatan paralel** (`sequence-03-muat-peta`) disertai indikator muat:<br>a) Permintaan tile peta dasar ke **OpenStreetMap** (`HTTPS`).<br>b) `GET` GeoJSON **batas administrasi Aceh** (`EP-MAP-04`, mendukung *cache* `ETag`).<br>c) `GET` GeoJSON layer **Gardu Induk** (`Point`), **Pembangkit** (`Point`), dan **Jaringan Transmisi** (`LineString`/`MultiLineString`) (`EP-MAP-01`–`03`). | [TERKONFIRMASI] OSM, Leaflet, GeoJSON, 3 layer (PDF §1, §2, §5); muat paralel **[ASUMSI]** |
| 3 | Server ↔ MySQL | — | Untuk permintaan GeoJSON infrastruktur, server mengambil data aktif (bukan arsip dan bukan draft belum disetujui pada Fase 2), **menyaring properti atribut di sisi server sesuai role pemanggil** (`FR-VAL-006`, `API-GJ-06`), dan mengembalikan `FeatureCollection` WGS 84 (`EPSG:4326`). | [TERKONFIRMASI] pembatasan atribut (PDF §10); penyaringan server **[ASUMSI]** |
| 4 | Browser (Leaflet.js) | — | Merender peta dasar, batas wilayah, simbol titik GI & Pembangkit, garis jalur Transmisi, kontrol layer, serta legenda sesuai konfigurasi. Jika ada layer yang gagal atau kosong, tampilkan pemberitahuan terlokalisasi tanpa mematikan layer lain (`API` §12.4). | [TERKONFIRMASI] peta & layer (PDF §5, §11.1); penanganan parsial **[ASUMSI]** |
| 5 | Pengguna | Menggeser (*pan*) dan memperbesar/memperkecil (*zoom*) peta. | Leaflet memperbarui area tampilan peta dan meminta tile yang dibutuhkan secara halus. | [TERKONFIRMASI] peta interaktif (PDF §1, §2) |
| 6 | Pengguna | Mengaktifkan atau menonaktifkan layer (Batas Wilayah, Gardu Induk, Pembangkit, Transmisi) melalui kontrol layer (`FR-MAP-007`). | Leaflet menampilkan/menyembunyikan layer terkait secara langsung dan menyinkronkan tampilan **legenda**. | [TERKONFIRMASI] layer & legenda (PDF §5, §8) |
| 7 | Pengguna | Mengetik kata kunci pada kotak **Pencarian Objek** (`FR-MAP-008`, mis. nama aset, kode aset, atau kabupaten/kota) atau menerapkan filter spasial/atribut lanjutan pada Fase 2 (`FR-MAP-009`). | Browser memanggil `EP-MAP-06` (atau `EP-MAP-08` pada Fase 2); server mengembalikan daftar objek yang sesuai dan berhak dilihat role. Jika pengguna memilih salah satu hasil, peta melakukan *zoom/pan* ke objek tersebut dan membuka popup/detailnya. | [ASUMSI] pencarian peta (`FR-MAP-008`); [TERKONFIRMASI] filter lanjutan Fase 2 (PDF §11.2) |
| 8 | Pengguna | Mengklik salah satu objek (titik GI, titik Pembangkit, atau garis Transmisi) di peta. | Leaflet menampilkan **popup ringkas** berisi informasi inti (nama objek, jenis aset, status operasional, tegangan/jenis pembangkit sesuai role) serta tautan/tombol **"Lihat Detail"** (`FR-MAP-006`). Seluruh teks di-*escape* aman dari XSS (`API-SC-02`). | [TERKONFIRMASI] pilih objek lihat detail (PDF §3.3, §5, §6.3); popup ringkas **[ASUMSI]** |
| 9 | Pengguna → Server | Mengklik **"Lihat Detail"** pada popup. | Browser memanggil `EP-MAP-05` untuk memuat detail lengkap objek. Server menyaring atribut dan dokumentasi sesuai peran (`FR-VAL-006`), lalu browser menampilkan **Panel Detail** (atribut yang diizinkan, sumber & waktu pembaruan bila diizinkan, serta dokumentasi jika ada). | [TERKONFIRMASI] detail sesuai izin & sumber/waktu (PDF §3.3, §10) |
| 10 | Sistem (UI) | *(Penyesuaian aksi pada Panel Detail)* | Jika role adalah **Admin** atau **Petugas yang berwenang atas objek tersebut**, tampilkan tombol **Ubah** yang mengarah ke formulir pengelolaan (`alur-kelola-data.md`). Jika **Viewer**, panel tampil murni baca-saja tanpa tombol pengelolaan. | [TERKONFIRMASI] Viewer tanpa tombol kelola (PDF §7.3) |

---

## 5. Titik Keputusan (Decision Points)

| ID | Kondisi Keputusan | Cabang **Ya** | Cabang **Tidak** | Status |
|---|---|---|---|---|
| DP-M01 | Apakah sesi & izin akses peta valid (termasuk kebijakan Viewer)? | Muat halaman peta dan konfigurasi peta. | Alihkan ke halaman Login (`401`) atau tolak akses (`403`). | [TERKONFIRMASI] RBAC (PDF §1); kebijakan Viewer **[TBD]** (`OQ-009`) |
| DP-M02 | Apakah tile peta dasar OpenStreetMap berhasil dimuat? | Tampilkan peta dasar OSM normal di bawah layer GeoJSON. | Tampilkan pesan pemberitahuan *"Peta dasar tidak dapat dimuat"*, namun tetap muat & tampilkan batas administrasi Aceh dan layer infrastruktur agar peta tetap berguna. | [ASUMSI] degradasi anggun; fallback **[TBD]** (`OQ-026`) |
| DP-M03 | Bagaimana hasil pemuatan GeoJSON layer infrastruktur? | **Berhasil ada data:** render seluruh objek pada peta.<br>**Berhasil namun kosong:** tampilkan peta Aceh + keterangan *"Data infrastruktur belum tersedia"*. | **Gagal (jaringan/server):** tampilkan pesan galat pada layer terkait beserta tombol **Coba Lagi** tanpa merusak layer lain. | [ASUMSI] (`fc-04`, `API` §12.4) |
| DP-M04 | Pada pencarian objek: apakah hasil ditemukan? | Tampilkan daftar hasil; saat dipilih, pusatkan peta ke objek dan buka popup/detail. | Tampilkan pesan *"Hasil tidak ditemukan"* dan pertahankan tampilan peta saat ini. | [ASUMSI] (`fc-04`) |
| DP-M05 | Pada panel detail: apakah pengguna adalah Admin atau Petugas berwenang? | Tampilkan atribut operasional lengkap & tombol **Ubah** menuju formulir pengelolaan. | Tampilkan hanya atribut yang diizinkan untuk Viewer (`FR-VAL-006`) tanpa tombol tambah/ubah/hapus. | [TERKONFIRMASI] batasan Viewer (PDF §3.3, §7.3); daftar atribut **[TBD]** (`OQ-005`) |

---

## 6. Jalur Sukses (Happy Path)

1. Pengguna (Admin, Petugas, atau Viewer) membuka menu **Peta WebGIS**.
2. Server memverifikasi izin, merender halaman peta dengan konfigurasi wilayah Aceh, dan klien Leaflet memuat secara paralel tile OpenStreetMap, GeoJSON batas administrasi Aceh, serta layer titik GI, titik Pembangkit, dan garis Jaringan Transmisi.
3. Peta interaktif tampil rapi dengan simbol korporat yang jelas, kontrol layer, dan legenda.
4. Pengguna memfilter tampilan dengan mematikan/menyalakan layer atau mencari nama Gardu Induk tertentu pada kotak pencarian.
5. Peta memusatkan tampilan ke objek yang dicari; pengguna mengklik objek untuk melihat popup ringkas lalu membuka **Panel Detail**.
6. Panel Detail menampilkan atribut yang diizinkan beserta sumber dan waktu pembaruan data; jika pengguna adalah Admin/Petugas berwenang, tersedia pintasan langsung ke formulir pembaruan.

---

## 7. Jalur Gagal & Alternatif (Failure / Exception Paths)

| Kode | Skenario | Respons Sistem & Penanganan | Referensi API / OQ |
|---|---|---|---|
| FE-M01 | **Tile OpenStreetMap terblokir firewall internal PLN atau lambat** | Tampilkan banner peringatan ringan bahwa peta dasar gagal dimuat (dengan opsi muat ulang tile), sementara layer batas wilayah Aceh dan aset GeoJSON tetap tampil di kanvas. Opsi *tile server* alternatif diatur di `FR-CFG-003`. | `OQ-014`, `OQ-026` **[TBD]**, [02-integrasi-eksternal.md](../08-api-integrasi-nfr/02-integrasi-eksternal.md) |
| FE-M02 | **Salah satu endpoint GeoJSON layer gagal dimuat (500 / timeout / jaringan putus)** | Layer lain yang berhasil tetap ditampilkan; sistem memunculkan pesan galat spesifik untuk layer yang gagal beserta tombol **Coba Lagi**. | `API` §12.4, `KESALAHAN_SERVER` (500) |
| FE-M03 | **Belum ada data infrastruktur di basis data (saat awal implementasi)** | Peta tetap memuat basemap & batas administrasi Aceh disertai keterangan informatif *"Data infrastruktur belum tersedia"*. | `fc-04` (cabang Kosong) |
| FE-M04 | **Objek yang dicari tidak ditemukan atau tidak berhak diakses** | Tampilkan pesan *"Hasil tidak ditemukan"* pada kotak pencarian tanpa mengungkap keberadaan objek yang tidak diizinkan (mis. draft/arsip). | `FR-MAP-008`, `API-AZ-03` |
| FE-M05 | **Sesi berakhir saat pengguna sedang berinteraksi di peta** | Saat permintaan `EP-MAP-05` (detail) atau `EP-MAP-06` (cari) mengembalikan `401`, sistem menampilkan pemberitahuan sesi berakhir dan mengarahkan ke Login. | `TIDAK_TERAUTENTIKASI` (401) |
| FE-M06 | **Data geometri jalur Transmisi sangat padat sehingga lambat di browser** | Pada tahap lanjut, sistem dapat menerapkan penyederhanaan geometri berdasarkan zoom atau pemuatan berdasarkan *bounding box* (`FR-MAP-009`, `API-GJ-07`/`08`). | `OQ-025` **[TBD]** |

---

## 8. Kondisi Keluar (Exit Conditions)

- **Eksplorasi Selesai:** Pengguna memperoleh informasi persebaran geografis dan detail atribut objek yang diizinkan sesuai perannya.
- **Berpindah ke Pengelolaan (Admin/Petugas):** Pengguna mengklik tombol **Ubah** dari panel detail dan masuk ke `alur-kelola-data.md` untuk objek terkait.
- **Gagal Akses / Sesi Habis:** Pengguna dialihkan ke halaman Login atau menerima pesan penolakan akses (`403`).

---

## 9. Diagram Terkait

### 9.1 Flowchart Tampil Peta WebGIS & Detail Objek
Lihat dokumentasi sumber diagram: [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md)

![Flowchart Tampil Peta dan Detail Objek](../11-diagrams/flowchart/fc-04-tampil-peta-detail.png)

### 9.2 Sequence Diagram Memuat Peta WebGIS
Lihat dokumentasi sumber diagram: [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md)

![Sequence Diagram Muat Peta](../11-diagrams/uml-lain/sequence-03-muat-peta.png)

---

## 10. Referensi FR & Open Questions

### Persyaratan Fungsional Terkait
- `FR-MAP-001` (Peta dasar OSM & kontrol navigasi), `FR-MAP-002` (Layer batas administrasi Aceh), `FR-MAP-003` (Layer titik GI), `FR-MAP-004` (Layer titik Pembangkit), `FR-MAP-005` (Layer garis Transmisi), `FR-MAP-006` (Popup & panel detail objek), `FR-MAP-007` (Legenda & kontrol layer), `FR-MAP-008` (Pencarian objek pada peta), `FR-MAP-009` (Filter spasial & pencarian lanjutan — P2) → [FR-MAP-peta-webgis.md](../04-functional-requirements/FR-MAP-peta-webgis.md)
- `FR-VAL-005` (Sumber & waktu pembaruan), `FR-VAL-006` (Visibilitas atribut/dokumen), `FR-CFG-003` (Konfigurasi peta), `FR-AUTH-005` (Kebijakan akses Viewer)

### Pertanyaan Terbuka (*Open Questions*)
| ID OQ | Topik Terkait Alur Ini | Dampak |
|---|---|---|
| [OQ-005](../10-open-questions-glosarium/01-open-questions.md) | Daftar atribut & dokumentasi yang boleh ditampilkan kepada Viewer | Menentukan penyaringan server pada properti GeoJSON (`EP-MAP-01`–`03`) dan panel detail (`EP-MAP-05`). |
| [OQ-008](../10-open-questions-glosarium/01-open-questions.md) | Standar simbol, warna, dan legenda resmi PT PLN | Menentukan ikon titik GI/Pembangkit, warna garis tegangan Transmisi, dan tampilan legenda. |
| [OQ-009](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan login Viewer | Menentukan apakah Peta WebGIS dapat diakses anonim (`DP-M01`). |
| [OQ-014](../10-open-questions-glosarium/01-open-questions.md), [OQ-026](../10-open-questions-glosarium/01-open-questions.md) | Akses jaringan internal PLN ke OpenStreetMap & peta dasar alternatif | Menentukan risiko `FE-M01` dan kebutuhan konfigurasi *tile server* cadangan. |
| [OQ-017](../10-open-questions-glosarium/01-open-questions.md) | Sumber resmi GeoJSON batas administrasi Aceh (23 kabupaten/kota) | Dibutuhkan untuk layer dasar `FR-MAP-002`. |
| [OQ-025](../10-open-questions-glosarium/01-open-questions.md) | Ambang ukuran GeoJSON & penyederhanaan berbasis zoom | Menentukan optimasi kinerja render pada `FE-M06`. |
