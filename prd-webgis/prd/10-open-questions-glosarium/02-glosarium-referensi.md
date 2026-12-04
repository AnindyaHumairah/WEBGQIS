# 02 — Glosarium & Dokumen Referensi

Dokumen ini menyamakan pemahaman istilah domain kelistrikan, produk & WebGIS, istilah teknis implementasi, akronim, serta daftar rujukan yang digunakan di seluruh dokumentasi PRD **ACEH POWER MAP**.

---

## 1. Istilah Domain Kelistrikan

| Istilah | Definisi dalam Konteks ACEH POWER MAP | Sumber / Status |
|---|---|---|
| **Gardu Induk (GI)** | Instalasi sistem tenaga listrik bertegangan tinggi yang berfungsi menaikkan/menurunkan tegangan dan menyalurkan/mengatur aliran daya antar jaringan transmisi serta distribusi. Direpresentasikan sebagai **titik (`Point`)** pada peta WebGIS Aceh. | **[TERKONFIRMASI]** PDF §1, §4.1 |
| **Pembangkit** | Fasilitas atau unit penghasil tenaga listrik (berdasarkan jenis pembangkit yang dikelola dalam kategori data, mis. termal, air, surya, dll. sesuai daftar resmi PLN). Direpresentasikan sebagai **titik (`Point`)** pada peta WebGIS Aceh. | **[TERKONFIRMASI]** PDF §1, §4.2 |
| **Jaringan Transmisi** | Saluran penghantar tenaga listrik tegangan tinggi yang menghubungkan pembangkit/gardu induk satu ke gardu induk lain. Direpresentasikan sebagai **garis (`LineString`/`MultiLineString`)** mengikuti **geometri jalur sebenarnya**, bukan garis perkiraan antarkota. | **[TERKONFIRMASI]** PDF §1, §4.3 |
| **Sirkit** | Satu rangkaian konduktor fasa lengkap pada jalur jaringan transmisi yang menyalurkan tenaga listrik (mis. jalur sirkit tunggal atau sirkit ganda). Merupakan atribut Jaringan Transmisi *"jika tersedia"*. | **[USULAN]** PDF §4.3 |
| **Transformator (Trafo)** | Peralatan listrik statis pada Gardu Induk yang mengubah level tegangan listrik; kapasitas dan jumlah transformator dicatat sebagai atribut Gardu Induk *"jika tersedia"*. | **[USULAN]** PDF §4.1 |
| **Kapasitas Terpasang** | Daya maksimum rancangan yang dapat dibangkitkan oleh suatu pembangkit (umumnya dalam MW; satuan baku final **[TBD]** `OQ-023`) atau kapasitas daya transformator pada Gardu Induk (umumnya dalam MVA). | **[USULAN]** PDF §4.1, §4.2 |
| **Tegangan Operasi** | Tingkat tegangan listrik kerja pada Gardu Induk atau Jaringan Transmisi (umumnya dalam kV; dikelompokkan dalam master **Kategori Tegangan** pada Konfigurasi Sistem). | **[USULAN]** PDF §4.1, §4.3, §8 |
| **UID (Unit Induk Distribusi)** | Satuan organisasi operasional PT PLN (Persero) pada tingkat wilayah provinsi/daerah; instansi pemilik sistem ini adalah **PT PLN (Persero) UID Aceh**. | **[TERKONFIRMASI]** PDF §2 |
| **Status Operasional / Status Aset** | Kondisi keberlangsungan operasi suatu aset infrastruktur (mis. beroperasi, konstruksi, pemeliharaan, nonaktif — nilai baku resmi ditetapkan PLN pada master `STATUS_ASET`, `OQ-029`). | **[USULAN]** PDF §4, §8 |
| **Kode Aset** | Pengenal resmi unik suatu objek infrastruktur menurut standar penomoran PT PLN (Persero) yang boleh digunakan di dalam aplikasi (`OQ-002`). | **[USULAN]** PDF §4, §12 |

---

## 2. Istilah Produk & WebGIS

| Istilah | Definisi dalam Konteks ACEH POWER MAP | Sumber / Status |
|---|---|---|
| **WebGIS** | *Web Geographic Information System* — sistem informasi geografis berbasis web yang dapat diakses melalui browser untuk memetakan, menelusuri, dan mengelola data spasial beserta atributnya tanpa instalasi perangkat lunak desktop. | **[TERKONFIRMASI]** PDF §1, §2 |
| **GeoJSON** | Format pertukaran data geospasial terbuka berbasis JSON (standar rujukan RFC 7946 **[ASUMSI]**) yang digunakan untuk menyimpan dan mengirimkan objek geografis (`Point`, `LineString`, `Polygon`) beserta atribut non-spasialnya. | **[TERKONFIRMASI]** PDF §2 |
| **Feature & FeatureCollection** | Struktur dasar GeoJSON: `Feature` merepresentasikan satu objek peta (gabungan `geometry` + `properties` atribut), sedangkan `FeatureCollection` adalah kumpulan banyak `Feature` dalam satu layer respons API. | **[ASUMSI]** |
| **Layer** | Lapisan tematik pada peta WebGIS yang dapat ditampilkan atau disembunyikan secara terpisah: Layer Batas Administrasi Aceh, Layer Gardu Induk, Layer Pembangkit, dan Layer Jaringan Transmisi. | **[TERKONFIRMASI]** PDF §5, §8, §11.1 |
| **Basemap (Peta Dasar)** | Lapisan peta latar belakang geografis (jalan, sungai, wilayah, label tempat) yang menjadi acuan orientasi visual bagi layer infrastruktur; ditetapkan menggunakan **OpenStreetMap** (dengan opsi alternatif **[TBD]** `OQ-026`). | **[TERKONFIRMASI]** PDF §2, §8 |
| **Tile / Tile Server** | Potongan gambar peta persegi (umumnya 256×256 piksel) yang diunduh secara dinamis oleh Leaflet.js dari server penyedia peta (*tile server*, seperti OpenStreetMap) sesuai koordinat tampilan dan tingkat *zoom*. | **[ASUMSI]** |
| **Popup** | Jendela ringkas mengambang yang muncul di atas peta saat pengguna mengeklik suatu titik (GI/Pembangkit) atau garis (Transmisi) untuk menampilkan ringkasan cepat dan tautan ke detail objek. | **[ASUMSI]** berdasar PDF §3.3, §5 |
| **Panel Detail** | Area tampilan terstruktur (panel samping atau halaman detail) yang menampilkan seluruh atribut objek infrastruktur yang diizinkan sesuai peran pengguna serta dokumentasi pendukungnya. | **[TERKONFIRMASI]** PDF §2, §5 |
| **Legenda** | Keterangan visual pada peta yang menjelaskan arti simbol titik, warna, dan gaya garis untuk setiap jenis infrastruktur, kategori tegangan, atau status aset. | **[TERKONFIRMASI]** PDF §8 |
| **Batas Administrasi** | Poligon batas wilayah Provinsi Aceh beserta 23 kabupaten/kotanya yang ditampilkan pada peta untuk orientasi geografis dan validasi lokasi aset (`OQ-017`). | **[TERKONFIRMASI]** PDF §5, §11.1 |
| **WGS 84 (`EPSG:4326`)** | *World Geodetic System 1984* — sistem referensi koordinat geografis global baku yang dipakai GeoJSON (RFC 7946) dan Leaflet.js, dinyatakan dalam derajat desimal lintang (*latitude*) dan bujur (*longitude*). | **[ASUMSI]** (`OQ-022`) |
| **CRS (*Coordinate Reference System*)** | Sistem referensi koordinat yang mendefinisikan bagaimana angka koordinat pada data spasial dipetakan ke permukaan bumi (mis. geografis WGS 84 vs proyeksi UTM). | **[ASUMSI]** (`OQ-022`) |
| **Latitude & Longitude** | Koordinat geografis suatu titik: **Latitude** (lintang, utara–selatan; di Aceh sekitar `2°` s.d. `6° LU`) dan **Longitude** (bujur, timur–barat; di Aceh sekitar `95°` s.d. `98° BT`). Catatan: urutan GeoJSON adalah `[longitude, latitude]`, sedangkan Leaflet memakai `[latitude, longitude]`. | **[TERKONFIRMASI]** PDF §4.1–§4.2 + **[ASUMSI]** konvensi |
| **Point** | Tipe geometri GeoJSON berupa satu pasangan koordinat tunggal `[longitude, latitude]`, digunakan untuk memetakan lokasi **Gardu Induk** dan **Pembangkit**. | **[TERKONFIRMASI]** titik PDF §1, §4 |
| **LineString / MultiLineString** | Tipe geometri GeoJSON berupa rangkaian ≥ 2 pasangan koordinat berurutan (atau beberapa segmen garis) yang membentuk lintasan sebenarnya **Jaringan Transmisi**. | **[TERKONFIRMASI]** garis PDF §1, §4.3 |
| **Polygon / MultiPolygon** | Tipe geometri GeoJSON berupa area tertutup yang digunakan untuk merepresentasikan **Batas Administrasi** provinsi dan kabupaten/kota Aceh. | **[ASUMSI]** |
| **Simplifikasi Geometri** | Teknik pengurangan jumlah simpul (*vertex*) pada garis atau poligon (mis. algoritma Douglas-Peucker) untuk memperkecil ukuran berkas GeoJSON dan mempercepat rendering peta pada tingkat *zoom* jauh (`OQ-025`). | **[ASUMSI]** |

---

## 3. Istilah Teknis & Rekayasa Sistem

| Istilah | Definisi dalam Konteks ACEH POWER MAP | Sumber / Status |
|---|---|---|
| **PHP Native** | Pengembangan sisi server menggunakan bahasa PHP murni tanpa kerangka kerja (*framework*) *full-stack* eksternal; membutuhkan disiplin arsitektur terpusat untuk *routing*, keamanan, validasi, dan akses basis data (`RSK-001`). | **[TERKONFIRMASI]** PDF §2 |
| **MySQL** | Sistem manajemen basis data relasional (*RDBMS*) yang ditetapkan untuk menyimpan data pengguna, aset kelistrikan, master kategori, dokumen, konfigurasi, dan audit log. | **[TERKONFIRMASI]** PDF §2 |
| **Bootstrap 5.3** | Kerangka kerja CSS dan komponen antarmuka responsif versi 5.3 yang ditetapkan bersama JavaScript untuk membangun tampilan korporat konsisten di browser. | **[TERKONFIRMASI]** PDF §2 |
| **Leaflet.js** | Pustaka JavaScript sumber terbuka yang ringan untuk menampilkan peta interaktif 2D berbasis *tile* dan merender layer GeoJSON di browser. | **[TERKONFIRMASI]** PDF §2 |
| **OpenStreetMap (OSM)** | Proyek pemetaan kolaboratif terbuka yang layanan *tile*-nya ditetapkan sebagai peta dasar (*basemap*) awal ACEH POWER MAP. | **[TERKONFIRMASI]** PDF §2 |
| **RBAC (*Role-Based Access Control*)** | Mekanisme pengendalian hak akses yang membatasi fitur, data, dan aksi berdasarkan peran tetap pengguna — pada sistem ini hanya tiga peran: **Admin**, **Petugas**, dan **Viewer**. | **[TERKONFIRMASI]** PDF §1, §3, §9 |
| **CRUD** | Akronim dari empat operasi dasar pengelolaan data: *Create* (Tambah), *Read* (Lihat/Cari), *Update* (Ubah), dan *Delete* (Hapus/Arsip). | **[ASUMSI]** |
| **Soft Delete (Arsip)** | Mekanisme penghapusan aman dengan menandai rekaman sebagai nonaktif/terarsip (mis. kolom `dihapus_pada`) sehingga tidak tampil di peta/laporan aktif, namun tetap terjaga di basis data untuk keutuhan audit dan pemulihan (`OQ-010`). | **[ASUMSI]** (`OQ-010`) |
| **Hard Delete (Hapus Permanen)** | Penghapusan fisik baris data dari tabel basis data secara permanen; pada PRD direkomendasikan tidak dibuka di UI MVP untuk mencegah kehilangan data tak sengaja (`OQ-010`). | **[USULAN]** PDF §9 (`OQ-010`) |
| **Optimistic Locking** | Strategi pengendalian pembaruan bersamaan (*concurrent edit*) menggunakan nomor versi atau stempel waktu pembaruan terakhir; penyimpanan ditolak (`409 KONFLIK_VERSI`) bila data di server ternyata sudah lebih baru daripada versi yang disunting pengguna (`OQ-032`). | **[ASUMSI]** (`OQ-032`) |
| **CSRF (*Cross-Site Request Forgery*)** | Jenis serangan web yang memaksa browser pengguna terautentikasi mengirimkan permintaan ubah/hapus tanpa disadari; dicegah dengan token unik per sesi/formulir yang divalidasi server PHP Native. | **[ASUMSI]** |
| **XSS (*Cross-Site Scripting*)** | Kerentanan penyisipan skrip berbahaya ke halaman web atau popup peta; dicegah dengan *output escaping* ketat pada sisi server (HTML) maupun klien (JavaScript/Leaflet). | **[ASUMSI]** |
| **SQL Injection & Prepared Statement** | Serangan manipulasi kueri basis data lewat input pengguna; dicegah mutlak dengan menggunakan *prepared statements* terparameterisasi pada PDO/MySQLi. | **[ASUMSI]** |
| **IDOR (*Insecure Direct Object Reference*)** | Celah otorisasi saat pengguna memanipulasi ID objek pada URL/API untuk melihat atau mengubah aset di luar hak/penugasannya; dicegah dengan verifikasi kepemilikan/cakupan di server. | **[ASUMSI]** |
| **Audit Log (*Append-Only*)** | Catatan kronologis tak dapat diubah/dihapus atas setiap aktivitas pengguna (login, tambah/ubah/arsip aset, pengelolaan akun, perubahan konfigurasi) guna menjamin akuntabilitas dan penelusuran riwayat. | **[TERKONFIRMASI]** pencatatan PDF §6.1, §7.1, §11.2; sifat *append-only* **[ASUMSI]** |
| **Default-Deny** | Prinsip keamanan yang menolak secara otomatis setiap akses, aksi, atau pemaparan atribut kecuali diizinkan secara eksplisit oleh aturan peran atau *whitelist*. | **[ASUMSI]** |
| **Idempotensi** | Sifat permintaan API/formulir di mana pengiriman ulang permintaan identik (mis. akibat klik ganda atau putus sambung jaringan) tidak menghasilkan rekaman ganda atau efek samping tambahan. | **[ASUMSI]** |
| **Mode Pemeliharaan** | Pengaturan pada Konfigurasi Sistem (`FR-CFG-006`) yang menampilkan pesan pemberitahuan dan menahan akses operasional pengguna non-Admin sementara sistem sedang dirawat atau diperbarui. | **[TERKONFIRMASI]** PDF §8 |
| **Feature Flag / Saklar Konfigurasi** | Pengaturan aktif/nonaktif untuk mengendalikan perilaku fitur yang masih menunggu keputusan final PLN (seperti akses publik Viewer `OQ-009`, pembatasan penugasan Petugas `OQ-011`, atau alur persetujuan Fase 2 `OQ-006`) tanpa merombak arsitektur inti. | **[ASUMSI]** |

---

## 4. Daftar Akronim

| Akronim | Kepanjangan | Keterangan Singkat |
|---|---|---|
| **API** | *Application Programming Interface* | Antarmuka komunikasi data (JSON/GeoJSON) antara browser dan backend PHP Native. |
| **BIG** | Badan Informasi Geospasial | Instansi rujukan resmi data geospasial dan batas administrasi Indonesia. |
| **BPS** | Badan Pusat Statistik | Instansi rujukan kode dan daftar resmi wilayah administrasi kabupaten/kota. |
| **BR** | *Business Rule* | Pengenal aturan bisnis pada PRD (`BR-xxx`). |
| **CRS** | *Coordinate Reference System* | Sistem referensi koordinat data spasial (baku: `EPSG:4326`). |
| **CRUD** | *Create, Read, Update, Delete* | Empat operasi dasar manajemen data. |
| **CSRF** | *Cross-Site Request Forgery* | Serangan pemalsuan permintaan lintas situs. |
| **CSV** | *Comma-Separated Values* | Format berkas tabel teks datar untuk ekspor data. |
| **DD / DMS** | *Decimal Degrees* / *Degrees-Minutes-Seconds* | Format penulisan angka koordinat geografis. |
| **DoD** | *Definition of Done* | Daftar kriteria terukur yang menandakan pekerjaan/rilis selesai. |
| **E2E** | *End-to-End* | Pengujian alur penuh dari awal hingga akhir lintas komponen. |
| **EPSG** | *European Petroleum Survey Group* | Kode katalog standar sistem koordinat (mis. `EPSG:4326` = WGS 84). |
| **ERD** | *Entity-Relationship Diagram* | Diagram relasi antarentitas basis data. |
| **EVT** | *Event* | Pengenal peristiwa analitik produk (`EVT-xxx`). |
| **FR** | *Functional Requirement* | Pengenal persyaratan fungsional (`FR-<MODUL>-<NNN>`). |
| **GI** | Gardu Induk | Salah satu dari tiga kelompok infrastruktur kelistrikan utama. |
| **HTTPS / TLS** | *Hypertext Transfer Protocol Secure* / *Transport Layer Security* | Protokol enkripsi komunikasi web. |
| **IDOR** | *Insecure Direct Object Reference* | Celah akses langsung ke objek di luar kewenangan. |
| **KPI** | *Key Performance Indicator* | Indikator kinerja utama pengukuran keberhasilan produk. |
| **kV** | Kilovolt | Satuan tegangan operasi listrik (1 kV = 1.000 Volt). |
| **MIME** | *Multipurpose Internet Mail Extensions* | Pengenal tipe isi berkas pada unggahan web. |
| **MVA / MW** | Megavolt-Ampere / Megawatt | Satuan daya nyata/semu kapasitas gardu induk dan pembangkit (`OQ-023`). |
| **MVP** | *Minimum Viable Product* | Rilis Versi Pertama sesuai cakupan PDF §11.1. |
| **NFR** | *Non-Functional Requirement* | Pengenal persyaratan non-fungsional (`NFR-<KATEGORI>-<NNN>`). |
| **OQ** | *Open Question* | Pengenal pertanyaan terbuka yang memerlukan konfirmasi PLN (`OQ-xxx`). |
| **OSM** | *OpenStreetMap* | Penyedia layanan peta dasar (*basemap*) utama. |
| **PDO** | *PHP Data Objects* | Lapisan abstraksi akses basis data MySQL di PHP dengan dukungan *prepared statements*. |
| **PIC** | *Person in Charge* | Penanggung jawab individu/peran atas suatu tugas atau keputusan. |
| **PLN** | PT PLN (Persero) | Perusahaan Listrik Negara — instansi pemilik sistem. |
| **PRD** | *Product Requirements Document* | Dokumen spesifikasi persyaratan produk. |
| **QA** | *Quality Assurance* | Penjaminan mutu dan pengujian perangkat lunak. |
| **RBAC** | *Role-Based Access Control* | Pengendalian hak akses berbasis peran. |
| **RPO / RTO** | *Recovery Point Objective* / *Recovery Time Objective* | Target toleransi kehilangan data & waktu pemulihan saat insiden (`OQ-015`). |
| **RSK** | *Risk* | Pengenal butir pada register risiko (`RSK-xxx`). |
| **SLA** | *Service Level Agreement* | Kesepakatan tingkat layanan/ketersediaan (`OQ-016`). |
| **SQLi** | *SQL Injection* | Serangan injeksi perintah SQL. |
| **SSO / MFA** | *Single Sign-On* / *Multi-Factor Authentication* | Mekanisme autentikasi terpusat / multi-faktor (`OQ-013`). |
| **TBD** | *To Be Determined* | Belum ditentukan dan memerlukan konfirmasi/penetapan resmi. |
| **TC** | *Test Case* | Pengenal skenario uji pada strategi QA (`TC-<MODUL>-<NNN>`). |
| **UAT** | *User Acceptance Testing* | Uji penerimaan pengguna bersama perwakilan PT PLN UID Aceh. |
| **UC** | *Use Case* | Pengenal kasus penggunaan sistem (`UC-xxx`). |
| **UID** | Unit Induk Distribusi | Unit organisasi wilayah PT PLN (Persero) UID Aceh. |
| **UTM** | *Universal Transverse Mercator* | Sistem proyeksi koordinat metrik berbasis zona (`OQ-022`). |
| **WCAG** | *Web Content Accessibility Guidelines* | Standar pedoman aksesibilitas antarmuka web. |
| **WebGIS** | *Web Geographic Information System* | Sistem informasi geografis berbasis browser. |
| **WGS 84** | *World Geodetic System 1984* | Datum dan sistem koordinat geografis standar global. |
| **XLSX** | *Office Open XML Spreadsheet* | Format berkas lembar kerja Excel untuk ekspor laporan. |
| **XSS** | *Cross-Site Scripting* | Serangan penyisipan skrip berbahaya pada antarmuka web. |

---

## 5. Dokumen Rujukan & Standar Teknis

### 5.1 Sumber Kebenaran Primer (Wajib Diacu)
1. **[Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf)** — Dokumen acuan konsep sistem resmi (8 halaman, §1–§13) yang menjadi satu-satunya sumber kebenaran ruang lingkup, teknologi, peran, atribut awal, dan daftar konfirmasi PT PLN (Persero) UID Aceh.
2. **[sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt)** — Teks hasil ekstraksi terverifikasi dari `Konsep_ACEH_POWER_MAP.pdf` untuk penelusuran cepat dan keterlacakan paragraf.

### 5.2 Dokumen Kontrak & Pendukung Internal PRD
3. **[00-analisis/03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md)** — Kontrak bersama label status, katalog 70 FR-ID, daftar entitas konseptual, dan katalog diagram.
4. **[00-analisis/02-gap-analysis.md](../00-analisis/02-gap-analysis.md)** — Analisis kesenjangan informasi dan pemetaan awal 35 pertanyaan terbuka (`OQ-001`–`OQ-035`).
5. **[01-overview/05-goals-metrics.md](../01-overview/05-goals-metrics.md)** & **[01-overview/07-scope.md](../01-overview/07-scope.md)** — Tujuan, KPI, kriteria sukses, serta batas ruang lingkup sistem.
6. **[02-roles-permissions/02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md)** — Matriks hak akses terperinci per modul dan rekomendasi kebijakan TBD.
7. **[08-api-integrasi-nfr/01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md)** — Persyaratan kapabilitas API, autentikasi/RBAC, GeoJSON, dan katalog kode error logis.
8. **[09-quality-risk-release/README.md](../09-quality-risk-release/README.md)** — Indeks penanganan error, analitik, dependensi/risiko, peta jalan rilis, QA testing, dan *Definition of Done*.

### 5.3 Standar Teknis Rujukan **[ASUMSI]** *(Acuan Praktik Baik Rekayasa, Bukan Keputusan Bisnis Tambahan)*
- **IETF RFC 7946** — *The GeoJSON Format* (standar struktur GeoJSON dan penggunaan WGS 84 dengan urutan koordinat `[longitude, latitude]`).
- **EPSG:4326 (WGS 84)** — Referensi koordinat geografis baku untuk pertukaran data WebGIS.
- **Dokumentasi Resmi Teknologi Terkonfirmasi (PDF §2):** PHP Manual (PDO, `password_hash`, pengelolaan sesi, `finfo`), MySQL Reference Manual, Bootstrap 5.3 Documentation, Leaflet.js API Reference, dan *OpenStreetMap Foundation Tile Usage Policy* (atribusi & batasan penggunaan tile publik).
- **OWASP Top 10 & Cheat Sheet Series** — Rujukan praktik pengamanan aplikasi web PHP Native (autentikasi, RBAC/IDOR, pencegahan SQL Injection, XSS, CSRF, dan validasi unggahan berkas).
- **W3C WCAG 2.1 (Level AA)** — Rujukan dasar keterbacaan kontras warna, label formulir, dan navigasi papan ketik.
