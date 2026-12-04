# 02 — Integrasi Eksternal, Ketergantungan Pihak Ketiga & Pekerjaan Latar Belakang

**Sumber kebenaran:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §2, §4, §8, §10, §11.2, §12) | Kontrak PRD: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) | Arsitektur terkait: [component-01-arsitektur.md](../11-diagrams/uml-lain/component-01-arsitektur.md) & [deployment-01-deployment.md](../11-diagrams/uml-lain/deployment-01-deployment.md).

---

## 1. Ringkasan Lanskap Integrasi

Pada rancangan konsep **ACEH POWER MAP**, aplikasi dirancang sebagai WebGIS internal yang ringkas dan mandiri berbasis **PHP Native + MySQL + Leaflet.js + Bootstrap 5.3**. Tidak terdapat integrasi API *real-time* ke sistem eksternal PT PLN (seperti SCADA, ERP/SAP, atau Active Directory/SSO) pada ruang lingkup MVP (**[ASUMSI]**, tidak disebut di PDF). Titik sentuh eksternal utama mencakup:
1. Layanan *tile* peta dasar **OpenStreetMap** (**[TERKONFIRMASI]**, PDF §2).
2. Pustaka perangkat lunak pihak ketiga pada sisi klien dan server (**[TERKONFIRMASI]** Bootstrap 5.3 & Leaflet.js; pustaka bantu lainnya **[ASUMSI]**/`[TBD]`).
3. Masukan berkas/data spasial resmi dari PT PLN (Persero) UID Aceh dan instansi terkait (batas wilayah & aset GeoJSON — PDF §4, §12).

---

## 2. Integrasi Peta Dasar OpenStreetMap (OSM Tile Server)

### 2.1 Mekanisme Integrasi
| Aspek | Ketentuan | Status |
|---|---|---|
| Peran layanan | Menyediakan lapisan peta dasar (*basemap*) jalan, topografi dasar, dan label geografis wilayah Aceh di bawah layer GeoJSON infrastruktur. | [TERKONFIRMASI] (PDF §2) |
| Pola komunikasi | **Browser klien (Leaflet.js) → OSM Tile Server** langsung melalui protokol `HTTPS` (`GET /{z}/{x}/{y}.png`), secara paralel dengan pemuatan GeoJSON dari server aplikasi (lihat [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md)). | [ASUMSI] |
| Parameter konfigurasi | URL *tile server*, teks atribusi, dan tingkat zoom minimum/maksimum disimpan pada modul **Konfigurasi Peta (`FR-CFG-003`)** agar dapat diubah tanpa mengubah kode program. | [TERKONFIRMASI] pengaturan peta dasar (PDF §8); pemisahan URL **[ASUMSI]** |
| Kewajiban atribusi & lisensi | Antarmuka peta **wajib** menampilkan atribusi baku `© OpenStreetMap contributors` (lisensi ODbL) dan mematuhi *OpenStreetMap Tile Usage Policy* (termasuk tidak melakukan pengunduhan massal/*scraping* tile secara otomatis). | [ASUMSI] |
| Kebijakan CSP | Header *Content-Security-Policy* (`NFR-SEC-009`, `API-SC-04`) wajib mencantumkan domain *tile server* yang diizinkan pada direktif `img-src`. | [ASUMSI] |

### 2.2 Risiko Jaringan Internal PLN & Degradasi Anggun
Jaringan korporat PT PLN (Persero) UID Aceh berpotensi menerapkan *firewall*, *proxy* ketat, atau pembatasan akses internet keluar dari workstation pengguna (`OQ-014`). Risiko yang perlu diantisipasi:
- **Pemblokiran domain `tile.openstreetmap.org`** menyebabkan latar peta tampak kosong/abu-abu.
- **Latensi tinggi atau *rate limiting* OSM** pada penggunaan bersamaan oleh banyak pengguna dari satu IP publik kantor PLN.
- **Gangguan layanan pihak ketiga** di luar kendali PLN.

**Perilaku wajib saat tile gagal dimuat (*Graceful Degradation*):**
- Kegagalan pemuatan tile OSM **tidak boleh** memblokir atau membatalkan pemuatan layer GeoJSON batas administrasi Aceh, Gardu Induk, Pembangkit, dan Jaringan Transmisi (`fc-04-tampil-peta-detail.md`, `NFR-AVAIL-003`).
- Klien menampilkan pemberitahuan ringan (banner/toast) *"Peta dasar tidak dapat dimuat; menampilkan layer batas wilayah dan infrastruktur"* disertai tombol coba ulang **[ASUMSI]**.

### 2.3 Alternatif Fallback Peta Dasar **[TBD]** (`OQ-026`)
- **Alasan TBD:** PDF hanya menyebut "OpenStreetMap" tanpa memastikan kondisi akses internet jaringan internal PLN atau ketersediaan *tile server* korporat.
- **Opsi fallback yang direkomendasikan:**
  1. **Opsi A (Utama jika intranet tertutup):** Mengarahkan konfigurasi peta dasar (`FR-CFG-003`) ke ***caching tile proxy* internal** atau ***self-hosted tile server* regional Aceh** di lingkungan server PLN.
  2. **Opsi B (Penyedia alternatif):** Mengizinkan Admin mengonfigurasi URL *tile server* alternatif yang disetujui kebijakan jaringan PLN (mis. layanan peta dasar pemerintah/BIG atau penyedia komersial berizin) melalui `FR-CFG-003`.
  3. **Opsi C (Fallback minimum luring):** Menggunakan layer vektor **batas administrasi Aceh (GeoJSON lokal)** dengan latar netral korporat sebagai kanvas cadangan bila seluruh layanan *tile* eksternal tidak tersedia.
- **Rekomendasi MVP:** Uji konektivitas `tile.openstreetmap.org` dari jaringan pengguna PLN sejak tahap analisis teknis (`OQ-014`), sediakan field URL *tile server* pada `FR-CFG-003`, dan pastikan Opsi C aktif otomatis saat tile gagal.

---

## 3. Pustaka Pihak Ketiga (Lokal vs CDN)

### 3.1 Inventaris Pustaka
| Komponen | Lapisan | Kegunaan | Status |
|---|---|---|---|
| **Bootstrap 5.3** | Frontend (CSS/JS) | Sistem grid responsif, komponen UI korporat (tabel, formulir, modal, navigasi, kartu dashboard). | [TERKONFIRMASI] (PDF §2) |
| **Leaflet.js** | Frontend (JS/CSS) | Rendering peta interaktif, kontrol layer, marker titik GI/Pembangkit, garis Transmisi, popup, zoom/pan. | [TERKONFIRMASI] (PDF §2) |
| **Plugin Leaflet tambahan** *(mis. Leaflet.draw / Geoman untuk gambar jalur, atau kontrol pencarian)* | Frontend (JS/CSS) | Hanya digunakan apabila metode input geometri interaktif dipilih pada `OQ-021`. | **[TBD]** (`OQ-021`) |
| **Pustaka Grafik Dashboard** *(mis. Chart.js)* | Frontend (JS) | Merender grafik persebaran infrastruktur per kabupaten/kota dan grafik jenis pembangkit / kategori tegangan pada Dashboard Admin (PDF §7.1). | [ASUMSI] / **[TBD]** |
| **Pustaka Ekspor Laporan PHP** *(mis. PhpSpreadsheet / TCPDF / Dompdf)* | Backend (PHP) | Menyusun berkas unduhan laporan (XLSX/PDF); untuk CSV murni dapat memakai fungsi bawaan PHP (`fputcsv`). Bergantung pada keputusan format `OQ-012`. | **[TBD]** (`OQ-012`) |
| **Pengelola Dependensi PHP** *(Composer vs paket vendor lokal)* | Build / Server | Mengelola versi pustaka backend PHP secara terkontrol dan dapat direproduksi. | **[TBD]** (`OQ-014`) |

### 3.2 Kebijakan Pemuatan Pustaka Frontend: Lokal (*Self-Hosted*) vs CDN **[TBD]**
- **Alasan TBD:** PDF §2 menetapkan Bootstrap 5.3 dan Leaflet.js, tetapi tidak menentukan apakah aset CSS/JS dimuat dari server aplikasi sendiri atau dari CDN publik.
- **Perbandingan:**

| Kriteria | Self-Hosted (Lokal di Server Aplikasi) | CDN Publik |
|---|---|---|
| Keandalan di intranet PLN | **Tinggi** — tetap berjalan walau akses internet dibatasi/lambat. | **Rendah** — antarmuka & peta rusak total jika CDN terblokir firewall. |
| Keamanan & CSP | **Tinggi** — CSP ketat (`'self'`), tanpa risiko *supply-chain* perubahan berkas eksternal. | Perlu *Subresource Integrity* (SRI) wajib dan perluasan *whitelist* CSP. |
| Kinerja jaringan lokal | Cepat di LAN/intranet PLN dengan *caching* browser (`Cache-Control`). | Bergantung latensi internet luar. |

- **Rekomendasi PRD:** **Gunakan pemuatan lokal (*self-hosted*)** untuk seluruh pustaka frontend (Bootstrap 5.3, Leaflet.js, ikon, dan pustaka grafik) dengan versi terkunci (*pinned version*) yang dibundel di direktori aset statis aplikasi. Jika PLN tetap menghendaki CDN, **wajib** menyertakan atribut `integrity` (SRI) dan `crossorigin="anonymous"` serta fallback lokal.

---

## 4. Sumber Data GeoJSON Batas Wilayah & Aset Resmi PLN (PDF §12)

Berdasarkan PDF §4, §10, dan §12, kualitas data peta bergantung penuh pada pasokan data resmi dari PT PLN (Persero) UID Aceh. Pada lingkup MVP, integrasi data ini dilakukan melalui **persiapan/impor data terstruktur dan formulir aplikasi**, bukan sinkronisasi API otomatis ke sistem lain.

| Jenis Data | Format Target | Sumber & Ketentuan | Risiko / Prasyarat | Status & OQ |
|---|---|---|---|---|
| **Batas Administrasi Aceh (23 Kab/Kota)** | GeoJSON (`Polygon` / `MultiPolygon`), CRS WGS 84 (`EPSG:4326`) | Data batas administrasi resmi (BIG/BPS/Pemda yang disetujui PLN) untuk layer `FR-MAP-002` dan validasi batas wilayah `FR-VAL-002`. | Geometri terlalu detail dapat memperbesar payload GeoJSON; perlu simplifikasi wajar bila diperlukan (`OQ-025`). | [TERKONFIRMASI] kebutuhan layer (PDF §5, §11.1); sumber resmi **[TBD]** (`OQ-017`) |
| **Data Atribut & Koordinat Gardu Induk & Pembangkit** | Atribut tabel + koordinat desimal derajat WGS 84 (`Point`) | Data resmi PLN (PDF §12): format atribut resmi, kode aset yang boleh dipakai, dan koordinat terverifikasi (PDF §4 catatan). | Koordinat tidak valid atau tidak terverifikasi menurunkan kredibilitas peta; setiap rekaman wajib mencatat `SUMBER_DATA`. | [USULAN] skema awal (PDF §4); data & format final **[TBD]** (`OQ-001`, `OQ-002`, `OQ-003`) |
| **Geometri Jalur Jaringan Transmisi** | GeoJSON (`LineString` / `MultiLineString`), urutan `[bujur, lintang]` WGS 84 | Data jalur transmisi **sebenarnya** dari unit GIS/aset PLN — **dilarang** menggunakan garis lurus perkiraan antarkota (PDF §4 catatan). | Apabila sumber PLN masih berformat Shapefile (`.shp`), KML, atau sistem proyeksi UTM/lokal, wajib dikonversi terlebih dahulu ke GeoJSON WGS 84 (`EPSG:4326`) sebelum/saat impor (`API-GJ-03`). | [TERKONFIRMASI] jalur aktual wajib (PDF §4); ketersediaan data, metode input, & CRS **[TBD]** (`OQ-004`, `OQ-021`, `OQ-022`) |
| **Integrasi Sistem PLN Lain** *(SSO/LDAP/AD, SCADA, ERP/Maximo, GIS Korporat)* | — | **Tidak disebut di PDF**; di luar ruang lingkup MVP. | Dapat dikaji pada fase pengembangan lanjutan apabila PLN memerlukan autentikasi terpusat (`OQ-013`) atau sinkronisasi otomatis aset. | [ASUMSI] di luar MVP / **[TBD]** |

---

## 5. Kebijakan Webhook

- **Status:** **Tidak ada dalam konsep awal / [TBD]** (tidak tercantum pada PDF §1–§13; selaras dengan `01-api-requirements.md` §2.6).
- **Keputusan MVP:** ACEH POWER MAP **tidak** menyediakan webhook keluar (*outbound webhook*) maupun menerima webhook masuk (*inbound webhook*).
- **Rekomendasi Masa Depan (jika kelak dibutuhkan PLN):** Apabila pada pengembangan pasca-MVP PLN ingin mengintegrasikan perubahan aset ke sistem eksternal secara *event-driven*, desain webhook harus mencakup: daftar tujuan *whitelist* (mencegah SSRF), penandatanganan *payload* (HMAC-SHA256), batas waktu kirim singkat, mekanisme *retry* asinkron dengan *exponential backoff*, dan pencatatan status pengiriman.

---

## 6. Pekerjaan Latar Belakang (*Background Jobs*)

Arsitektur MVP berbasis **PHP Native + MySQL** melayani seluruh operasi inti (CRUD aset, validasi, pemuatan GeoJSON, dan rekap laporan standar) secara sinkron dalam siklus permintaan HTTP (**[ASUMSI]**). Namun terdapat tiga kandidat pekerjaan latar belakang/terjadwal yang perlu diantisipasi:

| ID | Pekerjaan Latar Belakang | Fase | Sifat & Pemicu | Alasan & Rekomendasi | Status |
|---|---|---|---|---|---|
| JOB-01 | **Ekspor Laporan Berukuran Besar** (`FR-RPT-003`/`005`) | MVP (kondisional) / Fase 2 | Asinkron bila jumlah baris atau pembuatan PDF berlampiran besar melampaui batas waktu eksekusi HTTP PHP. | Pada volume infrastruktur tingkat provinsi Aceh (puluhan–ratusan GI/Pembangkit/ruas Transmisi), ekspor sinkron umumnya memadai. Jika kelak data tumbuh besar atau PDF memuat banyak gambar, gunakan tabel antrean di MySQL yang diproses *worker* PHP CLI/*cron* dengan tautan unduh sementara yang kedaluwarsa. | [ASUMSI] / **[TBD]** (`OQ-012`, `OQ-016`) |
| JOB-02 | **Pemeriksaan Usia Data untuk Notifikasi "Data Perlu Diperbarui"** (`FR-AUD-004`) | **Fase 3** (PDF §11.2) | Terjadwal (*cron job* harian/mingguan pada server). | Memindai `waktu_pembaruan` aset terhadap ambang usia data (`OQ-035` **[TBD]**) dan menghasilkan penanda/notifikasi in-app bagi Admin & Petugas (lihat [04-notifikasi.md](04-notifikasi.md)). | [TERKONFIRMASI] fitur Fase 3 (PDF §11.2); mekanisme & ambang **[TBD]** (`OQ-035`) |
| JOB-03 | **Pemeliharaan Rutin Server** *(backup MySQL & unggahan, pembersihan berkas sementara/sesi kedaluwarsa, rotasi log)* | MVP (Operasional Server) | Terjadwal (*cron* / penjadwal OS oleh administrator server). | Selaras PDF §8 & `FR-CFG-007`: dikelola administrator server di tingkat OS/hosting, **bukan** dari formulir Admin aplikasi. Rincian backup pada `NFR-BKP-001`–`004`. | [ASUMSI] / **[TBD]** (`OQ-014`, `OQ-015`) |

---

## 7. Ringkasan Ketergantungan Pihak Ketiga & Mitigasi Risiko

| Ketergantungan | Sifat | Lisensi / Kebijakan | Dampak Bila Terganggu | Mitigasi | Status |
|---|---|---|---|---|---|
| **OpenStreetMap Tile Server** | Layanan eksternal (HTTPS) | ODbL / *OSM Tile Usage Policy* | Latar peta dasar tidak tampil. | Degradasi anggun (layer GeoJSON tetap tampil) + konfigurasi URL fallback pada `FR-CFG-003` (`OQ-026`). | [TERKONFIRMASI] / fallback **[TBD]** |
| **Bootstrap 5.3** | Pustaka UI klien | MIT License | Tampilan halaman rusak jika CDN gagal. | Bundel lokal (*self-hosted*) versi terkunci di server aplikasi. | [TERKONFIRMASI] / lokal **[TBD]** |
| **Leaflet.js** | Pustaka peta klien | BSD 2-Clause License | Peta WebGIS tidak dapat dirender. | Bundel lokal (*self-hosted*) versi terkunci di server aplikasi. | [TERKONFIRMASI] / lokal **[TBD]** |
| **Pustaka Grafik & Ekspor Laporan** | Pustaka klien/server | Open-source permisif (MIT/LGPL — **[ASUMSI]**) | Grafik dashboard atau ekspor format tertentu (XLSX/PDF) gagal. | Pilih pustaka matang yang terpelihara aktif, dukung fallback CSV standar PHP, uji kompatibilitas versi PHP target (`OQ-014`). | [ASUMSI] / **[TBD]** |
| **Pasokan Data Spasial & Atribut PLN** | Ketergantungan organisasional (PDF §12) | Kebijakan data internal PT PLN | Modul data dan peta tidak dapat diisi data nyata yang valid (blocker MVP). | Klarifikasi Gelombang 1 sebelum Sprint 1 untuk `OQ-001`–`004` dan `OQ-017`. | [TERKONFIRMASI] daftar konfirmasi (PDF §12) |

---

## 8. Pertanyaan Terbuka Terkait

| ID OQ | Relevansi |
|---|---|
| [OQ-001](../10-open-questions-glosarium/01-open-questions.md)–[OQ-004](../10-open-questions-glosarium/01-open-questions.md) | Format resmi atribut, kode aset, koordinat, dan ketersediaan geometri jalur Transmisi aktual dari PLN. |
| [OQ-012](../10-open-questions-glosarium/01-open-questions.md) | Format unduh laporan (menentukan kebutuhan pustaka ekspor PHP & potensi *background job*). |
| [OQ-014](../10-open-questions-glosarium/01-open-questions.md) | Lingkungan hosting, versi PHP/MySQL, dan kebijakan firewall/proxy jaringan internal PLN. |
| [OQ-017](../10-open-questions-glosarium/01-open-questions.md), [OQ-022](../10-open-questions-glosarium/01-open-questions.md) | Sumber resmi GeoJSON batas wilayah Aceh dan sistem referensi koordinat (CRS) data PLN. |
| [OQ-026](../10-open-questions-glosarium/01-open-questions.md) | Pemilihan peta dasar alternatif bila akses OpenStreetMap terblokir/lambat. |
| [OQ-035](../10-open-questions-glosarium/01-open-questions.md) | Ambang batas usia data untuk pemicu pekerjaan berkala notifikasi Fase 3 (`FR-AUD-004`). |
