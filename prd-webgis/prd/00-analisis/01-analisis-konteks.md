# 01 — Analisis Konteks (Stage 1)

Dokumen ini merupakan hasil **Stage 1 — Context Analysis** terhadap satu-satunya dokumen sumber yang tersedia, yaitu [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) (8 halaman, 13 bagian; teks lengkap tersedia di [sumber-konsep-pdf.txt](sumber-konsep-pdf.txt)).

Tujuan analisis ini adalah memilah secara tegas apa yang **sudah terkonfirmasi** di sumber, apa yang masih berstatus **usulan**, apa saja **aturan bisnis** dan **batasan teknis**, serta di mana letak **informasi yang hilang, ambiguitas, dan dependensi** sebelum menerjemahkannya ke persyaratan rinci.

---

## 1. Informasi Terkonfirmasi `[TERKONFIRMASI]`

Butir berikut dinyatakan secara eksplisit sebagai rancangan inti dalam dokumen konsep:

| Aspek | Rincian Terkonfirmasi | Rujukan PDF |
|---|---|---|
| **Nama Aplikasi** | ACEH POWER MAP | §1, §2, §13 |
| **Jenis Sistem** | Aplikasi pemetaan dan monitoring infrastruktur kelistrikan berbasis WebGIS (*Web Geographic Information System*) yang diakses melalui browser. | §1, §2 |
| **Instansi** | PT PLN (Persero) UID Aceh | §2, §13 |
| **Cakupan Geografis** | Wilayah Provinsi Aceh (dilengkapi batas administrasi kabupaten/kota). | §1, §4, §5, §11.1 |
| **Tiga Kelompok Infrastruktur** | (1) **Gardu Induk** (titik lokasi + informasi), (2) **Pembangkit** (titik lokasi + informasi), (3) **Jaringan Transmisi** (jalur berupa garis pada peta + informasi). | §1, §4 |
| **Prinsip Utama** | Peta mudah dipahami, data terstruktur, informasi bersumber jelas, dan hak akses setiap pengguna dibatasi sesuai perannya. | §1 |
| **Tumpukan Teknologi** | Backend: **PHP Native**; Basis data: **MySQL**; Antarmuka: **Bootstrap 5.3 dan JavaScript**; Peta interaktif: **Leaflet.js**; Data spasial: **GeoJSON**; Peta dasar: **OpenStreetMap**. | §2 |
| **Arah Gaya Visual** | Gaya korporat yang bersih dan profesional, dominasi **biru PLN, putih, dan abu-abu**; konsistensi antara peta, kartu statistik, tabel, dan panel detail. | §2 |
| **Tiga Peran Pengguna** | **Admin**, **Petugas**, dan **Viewer** dengan kebutuhan dan kewenangan berbeda. | §3, §6, §9 |
| **Sembilan Halaman Utama** | Landing/Login, Dashboard, Peta WebGIS, Gardu Induk, Pembangkit, Transmisi, Laporan, Pengguna, Konfigurasi Sistem. | §5 |
| **Integritas Data Spasial** | Koordinat GI dan Pembangkit harus berasal dari data yang dapat diverifikasi; jalur Transmisi harus menggunakan **geometri jalur sebenarnya**, bukan garis perkiraan antarkota. | §4 (catatan), §10 |
| **Batas Konfigurasi Admin** | Pengaturan teknis (koneksi database, password server, kunci rahasia, keamanan server) **tidak disediakan** sebagai formulir Admin dan dikelola developer atau administrator server. | §8 |
| **Fokus Versi Pertama (MVP)** | Login & RBAC 3 role, dashboard ringkas sesuai role, peta WebGIS Aceh dengan batas administrasi, visualisasi titik GI & Pembangkit, visualisasi garis Transmisi, pengelolaan data infrastruktur & detail objek, konfigurasi dasar aplikasi, serta laporan. | §11.1 |
| **Pengembangan Bertahap** | Persetujuan data Petugas oleh Admin (jika dibutuhkan), riwayat perubahan data & audit log lebih lengkap, filter spasial & pencarian lanjutan, ekspor laporan dengan pilihan periode & kategori, pengelolaan layer peta lebih lengkap, dan notifikasi untuk data yang perlu diperbarui. | §11.2 |

---

## 2. Fitur Eksisting vs Fitur Diusulkan

### 2.1 Kondisi Sistem Saat Ini (Fitur Eksisting)
Berdasarkan dokumen sumber, **belum ada kode sumber, basis data berjalan, maupun aplikasi versi sebelumnya** yang dilampirkan. ACEH POWER MAP berada pada tahap **pengembangan baru (*greenfield*)** berdasarkan dokumen konsep awal (PDF §13: *"Dokumen ini merupakan konsep awal pengembangan"*).

### 2.2 Fitur Diusulkan untuk Versi Pertama (MVP) — PDF §5, §7, §8, §11.1
1. **Autentikasi & Otorisasi Berbasis Peran:** Landing/Login pengguna internal, pemeriksaan identitas dan role, penegakan hak akses Admin/Petugas/Viewer (`FR-AUTH`).
2. **Dashboard Berbasis Role:** Tiga varian tampilan ringkasan (Dashboard Admin, Dashboard Petugas, Dashboard Viewer baca-saja) (`FR-DASH`).
3. **Peta WebGIS Interaktif Aceh:** Peta dasar OpenStreetMap, layer batas administrasi, layer titik GI, layer titik Pembangkit, layer garis Transmisi, popup dan panel detail objek, legenda/kontrol layer, dan pencarian dasar (`FR-MAP`).
4. **Pengelolaan Data Infrastruktur (3 Modul):** Daftar, pencarian, detail, tambah, dan ubah untuk Gardu Induk (`FR-GI`), Pembangkit (`FR-PBK`), dan Jaringan Transmisi termasuk geometri jalur (`FR-TRM`).
5. **Validasi & Kredibilitas Data:** Pemeriksaan kelengkapan/format, validasi koordinat & geometri, cek duplikasi, pencatatan sumber & waktu pembaruan, pembatasan akses atribut/dokumen (`FR-VAL`).
6. **Manajemen Pengguna (Admin):** Pengelolaan akun, aktif/nonaktif akun, reset sandi, penetapan role (`FR-USR`).
7. **Konfigurasi Dasar Aplikasi (Admin):** Kelompok identitas aplikasi, tampilan, peta, kategori data, laporan, pemeliharaan (`FR-CFG`).
8. **Laporan:** Rekap dan unduh data sesuai hak akses (`FR-RPT`).
9. **Pencatatan Aktivitas Dasar:** Pencatatan aktivitas pengguna dan perubahan data untuk ditampilkan di Dashboard Admin/Petugas (`FR-AUD`).

### 2.3 Fitur Diusulkan untuk Pengembangan Bertahap — PDF §11.2
1. Persetujuan (*approval*) perubahan data Petugas oleh Admin jika ditetapkan PLN (`FR-VAL-008`).
2. Riwayat perubahan data dan audit log yang lebih lengkap (`FR-AUD-003`).
3. Filter spasial dan pencarian lanjutan (`FR-MAP-009`).
4. Ekspor laporan dengan pilihan periode dan kategori (`FR-RPT-005`).
5. Pengelolaan layer peta lebih lengkap (perluasan `FR-CFG-003` / `FR-MAP`).
6. Notifikasi untuk data yang perlu diperbarui (`FR-AUD-004`).

---

## 3. Informasi Berstatus Usulan (Belum Final) `[USULAN]`

Dokumen sumber secara eksplisit menyatakan bahwa sejumlah rancangan masih berupa **usulan awal** yang harus dikonfirmasi kepada PT PLN (Persero) UID Aceh (PDF §4, §8, §9, §12, §13):

1. **Daftar Atribut Aset (PDF §4):** Seluruh atribut GI, Pembangkit, dan Transmisi bersifat rancangan awal; beberapa atribut ditandai *"jika tersedia"* atau *"jika diizinkan"*.
2. **Matriks Hak Akses (PDF §9):** Kewenangan final tiap peran masih usulan, khususnya persetujuan perubahan data Petugas dan akses Viewer terhadap detail/dokumen/laporan tertentu.
3. **Daftar Parameter Konfigurasi Sistem (PDF §8):** Tabel kolom kanan diberi judul *"Pengaturan yang dapat dipertimbangkan"*, artinya daftar final yang masuk MVP vs bertahap masih perlu ditetapkan.
4. **Alur Persetujuan Data Petugas (PDF §6.2, §7.1, §11.2):** Dinyatakan kondisional (*"dapat diterapkan jika ditetapkan PLN"*, *"jika fitur verifikasi digunakan"*).

---

## 4. Aturan Bisnis yang Teridentifikasi

| Kategori | Aturan Bisnis dari Dokumen Sumber | Status | Rujukan PDF |
|---|---|---|---|
| **Kredibilitas Spasial** | Koordinat GI dan Pembangkit wajib berasal dari data yang dapat diverifikasi dan berada pada lokasi aset yang benar. | `[TERKONFIRMASI]` | §4, §10 |
| **Geometri Transmisi** | Jalur Transmisi wajib mengikuti geometri jalur sebenarnya, dilarang memakai garis lurus perkiraan antarkota. | `[TERKONFIRMASI]` | §4, §10 |
| **Kualitas & Asal Data** | Setiap data infrastruktur diperiksa terhadap kesesuaian sumber resmi, duplikasi, kelengkapan atribut, serta wajib mencatat sumber dan waktu pembaruan. | `[TERKONFIRMASI]` | §10 |
| **Kerahasiaan Aset** | Dokumen atau atribut yang tidak boleh dipublikasikan harus dibatasi aksesnya (khususnya bagi Viewer). | `[TERKONFIRMASI]` (daftar `[TBD]`) | §3.3, §4, §9, §10 |
| **Batasan Viewer** | Viewer bersifat baca-saja: tidak dapat menambah, mengubah, atau menghapus data; Dashboard Viewer tidak menampilkan tombol pengelolaan data. | `[TERKONFIRMASI]` | §3.3, §7.3, §9 |
| **Pemisahan Konfigurasi** | Konfigurasi teknis server/database/kunci rahasia dilarang diekspos pada antarmuka Admin web. | `[TERKONFIRMASI]` | §8 |
| **Kewenangan Petugas** | Petugas hanya mengelola data *"sesuai penugasan"* dan memperbarui dokumentasi *"jika diizinkan"*. | `[USULAN]` / mekanisme `[TBD]` | §3.2, §6.2, §9 |
| **Penghapusan Permanen** | Admin: *"Terbatas"*; Petugas: *"Tidak disarankan"*; Viewer: *"Tidak"*. | `[USULAN]` / definisi `[TBD]` | §9 |

---

## 5. Batasan Teknis & Operasional

1. **Stack Wajib:** PHP Native (tanpa kerangka kerja eksternal yang disebut), MySQL, Bootstrap 5.3 + JavaScript, Leaflet.js, GeoJSON, OpenStreetMap (PDF §2).
2. **Akses Berbasis Browser:** Aplikasi ditujukan sebagai aplikasi web (*WebGIS*), bukan aplikasi mobile native (PDF §1).
3. **Ketergantungan Layanan Eksternal:** Peta dasar menggunakan OpenStreetMap yang secara bawaan membutuhkan koneksi internet ke *tile server* OSM dari browser pengguna (PDF §2).
4. **Ketergantungan Data Resmi PLN:** Pengembangan penuh modul data tidak dapat diselesaikan tanpa format atribut, kode aset, koordinat, dan geometri jalur resmi dari PT PLN (Persero) UID Aceh (PDF §12).
5. **Pengembangan Bertahap:** Fitur lanjutan (§11.2) hanya dikerjakan setelah fitur inti (§11.1) berjalan stabil dan kebutuhan pengguna dikonfirmasi.

---

## 6. Ambiguitas, Ketidakjelasan & Potensi Kontradiksi Internal

Analisis mendalam terhadap PDF mengungkap sejumlah ambiguitas yang harus diselesaikan agar tim engineering tidak mengambil keputusan sepihak:

| No | Temuan | Kutipan / Bukti di PDF | Dampak Jika Tidak Diklarifikasi |
|---|---|---|---|
| **AMB-01** | **Frasa "Terbatas" dan "Tidak disarankan" pada Hapus Permanen** | PDF §9: Admin = *"Terbatas"*, Petugas = *"Tidak disarankan"*. | Sistem tidak dapat mengimplementasikan perilaku "tidak disarankan" secara kabur — harus tegas apakah Petugas diblokir total, apakah penghapusan default berupa *soft delete*, dan syarat apa yang membatasi hapus permanen Admin (`OQ-010`). |
| **AMB-02** | **Kebijakan Login Viewer yang Belum Tegas** | PDF §5: *"Kebijakan login Viewer ditetapkan kemudian."* PDF §6.3: *"login jika diwajibkan."* PDF §11.1: *"Login dan pembagian hak akses Admin, Petugas, dan Viewer."* | Mempengaruhi arsitektur autentikasi, apakah halaman Dashboard/Peta/API GeoJSON harus mendukung akses anonim atau 100% terautentikasi (`OQ-009`). |
| **AMB-03** | **Pengulangan Konsep "Pengguna" di Dalam "Konfigurasi Sistem"** | PDF §5 memisahkan halaman **Pengguna** dan **Konfigurasi Sistem**, namun PDF §8 memasukkan kelompok *"Pengguna (Aktif/nonaktif akun, reset sandi, penetapan role)"* ke dalam tabel Konfigurasi Sistem. | Perlu penegasan arsitektur informasi: aksi pengelolaan akun ditempatkan di modul **Pengguna** (`FR-USR`), sedangkan **Konfigurasi Sistem** (`FR-CFG`) hanya mengelola parameter aplikasi (lihat [03-information-architecture](../03-information-architecture/01-modul-navigasi.md)). |
| **AMB-04** | **Makna "Sesuai Tugas" dan "Sesuai Izin" Tanpa Mekanisme** | PDF §3.2, §6.2, §9 menyebut *"sesuai penugasan"*, *"jika diizinkan"*, *"sesuai izin"* untuk Petugas dan Viewer, namun belum merinci apakah pembatasan berdasarkan kabupaten/kota, jenis aset, daftar objek, atau bendera izin per akun. | Mempengaruhi desain tabel database (`PENUGASAN_PETUGAS`), penyaringan query API, dan tampilan UI (`OQ-005`, `OQ-011`, `OQ-027`). |
| **AMB-05** | **Dokumentasi Pendukung Pembangkit Tanpa Frasa "Jika Diizinkan"** | PDF §4.1 (GI) dan §4.3 (Transmisi) menulis *"dokumentasi pendukung jika diizinkan"*, sedangkan §4.2 (Pembangkit) menulis *"dokumentasi pendukung"* saja. | Perlu dipastikan apakah pembatasan akses dokumentasi berlaku seragam untuk ketiga jenis aset, terutama bagi Viewer (`OQ-005`, `OQ-018`). |
| **AMB-06** | **Kewenangan Mengubah Konfigurasi Sistem** | PDF §3.1, §5, §8, §9 menetapkan Admin sebagai pengelola konfigurasi, namun PDF §12 masih menanyakan *"Siapa yang berwenang mengubah konfigurasi sistem"*. | Perlu dipastikan apakah semua Admin berwenang penuh atau ada pemisahan peran Admin teknis vs operasional (`OQ-007`). |
| **AMB-07** | **Status Persetujuan Data Petugas di MVP vs Fase 2** | PDF §7.1 (Dashboard Admin) menampilkan *"menunggu pemeriksaan jika fitur verifikasi digunakan"*, sementara PDF §11.2 menempatkan persetujuan Petugas di pengembangan bertahap. | Harus jelas bahwa pada MVP perubahan Petugas langsung tersimpan (dengan validasi & audit log), sementara alur persetujuan disiapkan untuk Fase 2 kecuali PLN mewajibkannya di MVP (`OQ-006`). |
| **AMB-08** | **Metode Input Geometri Transmisi Tidak Disebutkan** | PDF §4.3 dan §10 mensyaratkan geometri jalur sebenarnya dalam GeoJSON, namun belum menyebut apakah pengguna mengunggah berkas GeoJSON, menggambar/mengedit di Leaflet, atau keduanya. | Sangat mempengaruhi kompleksitas frontend Leaflet dan validasi backend (`OQ-021`). |

---

## 7. Informasi yang Belum Tersedia (Hilang dari Konteks)

Selain 8 butir yang diakui langsung pada PDF §12, informasi berikut sama sekali tidak tercakup di PDF dan dicatat sebagai `[TBD]`:
1. **Identitas tata kelola:** Pemilik produk (*Product Owner*), daftar pemangku kepentingan/penyetuju, target jadwal, dan kapasitas tim.
2. **Keamanan & autentikasi rinci:** Format identitas login (email/username/NIP), kebijakan sandi, mekanisme ubah sandi mandiri, *session timeout*, batas gagal login, kebutuhan SSO/MFA internal PLN.
3. **Target non-fungsional:** Waktu muat halaman/peta, jumlah pengguna bersamaan, jumlah maksimum objek spasial, target ketersediaan (SLA), retensi data, dan strategi backup/recovery (RPO/RTO).
4. **Infrastruktur & jaringan:** Lokasi hosting (server internal PLN vs cloud), apakah jaringan internal PLN mengizinkan akses langsung ke *tile server* OpenStreetMap, dan kebijakan peta dasar cadangan.
5. **Detail domain & validasi:** Satuan resmi (MVA/MW, kV, km), sistem koordinat (CRS) data mentah PLN, sumber GeoJSON batas kabupaten/kota Aceh, batas jenis/ukuran berkas unggahan, format unduh laporan (CSV/XLSX/PDF), serta kriteria tepat *"data belum lengkap"*.

---

## 8. Peta Dependensi Awal

```mermaid
flowchart LR
    PLN[Konfirmasi & Data Resmi PLN<br/>PDF §12] --> CFG[Master Kategori & Konfigurasi<br/>FR-CFG]
    PLN --> GEO[Data Spasial GeoJSON<br/>Batas Aceh + Aset]
    AUTH[Autentikasi & RBAC<br/>FR-AUTH & FR-USR] --> DASH[Dashboard Per Role<br/>FR-DASH]
    AUTH --> INFRA[Pengelolaan GI / Pembangkit / Transmisi<br/>FR-GI, FR-PBK, FR-TRM]
    AUTH --> MAP[Peta WebGIS<br/>FR-MAP]
    AUTH --> RPT[Laporan<br/>FR-RPT]
    CFG --> INFRA
    CFG --> MAP
    VAL[Validasi & Visibilitas<br/>FR-VAL] --> INFRA
    VAL --> MAP
    VAL --> RPT
    GEO --> MAP
    INFRA --> MAP
    INFRA --> DASH
    INFRA --> RPT
    INFRA --> AUD[Audit Log<br/>FR-AUD]
    AUTH --> AUD
    CFG --> AUD
```

Rincian penuh kesenjangan informasi dan prioritas klarifikasinya dibahas pada [02-gap-analysis.md](02-gap-analysis.md).
