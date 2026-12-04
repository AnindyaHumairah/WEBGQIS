# 01 — Persyaratan API (Tingkat Kapabilitas)

> Dokumen ini mendefinisikan **kapabilitas dan tanggung jawab** lapisan API/endpoint ACEH POWER MAP pada tingkat persyaratan. Dokumen ini **bukan** spesifikasi OpenAPI dan **tidak menetapkan URL final**; URL, nama parameter, dan skema JSON final ditetapkan pada fase desain teknis (lihat [04-engineering-readiness](../10-open-questions-glosarium/04-engineering-readiness.md)).

**Sumber kebenaran:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §2: backend **PHP Native**, basis data **MySQL**, antarmuka Bootstrap 5.3 + JavaScript, peta Leaflet.js, data spasial **GeoJSON**). Kontrak label & ID: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).

## 1. Legenda Label

| Label | Arti |
|---|---|
| **[TERKONFIRMASI]** | Tertulis di PDF sebagai keputusan. |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal/usulan. |
| **[ASUMSI]** | Inferensi penulis PRD; harus divalidasi. |
| **[TBD]** | Belum ditentukan; disertai alasan dan rekomendasi. |

## 2. Tujuan & Ruang Lingkup

| # | Pernyataan | Label |
|---|---|---|
| 2.1 | Backend dibangun dengan **PHP Native** (tanpa kerangka kerja *full-stack*) dan basis data **MySQL**. | [TERKONFIRMASI] (PDF §2) |
| 2.2 | Aplikasi diakses melalui **browser**; antarmuka memakai Bootstrap 5.3 dan JavaScript; peta memakai Leaflet.js. | [TERKONFIRMASI] (PDF §1, §2) |
| 2.3 | Data spasial dipertukarkan dalam format **GeoJSON**. | [TERKONFIRMASI] (PDF §2) |
| 2.4 | Lapisan API melayani dua kelas konsumen: (a) halaman web aplikasi sendiri (JavaScript/AJAX dan form), (b) tidak ada konsumen eksternal yang disebut di sumber. **Tidak ada API publik untuk pihak ketiga** pada lingkup ini. | [ASUMSI] |
| 2.5 | Gaya antarmuka: halaman dirender server (PHP) ditambah endpoint data berformat JSON/GeoJSON untuk peta, tabel, dan formulir asinkron. Pemilihan akhir (SSR murni vs. SPA ringan) ditetapkan saat desain. | [ASUMSI] |
| 2.6 | Di luar lingkup: API untuk aplikasi seluler, integrasi *webhook*, dan integrasi sistem PLN lain (tidak ada di PDF). Lihat [02-integrasi-eksternal.md](02-integrasi-eksternal.md). | [ASUMSI] |

> **Implikasi PHP Native.** Karena tidak ada kerangka kerja yang menyediakan *routing*, *middleware*, proteksi CSRF, validasi, dan *ORM* secara bawaan, seluruh kapabilitas lintas-modul pada §3–§9 harus diimplementasikan **secara terpusat dan seragam** (mis. satu titik masuk/pengendali permintaan, satu lapisan akses data, satu pustaka validasi) agar tidak ada endpoint yang terlewat. Ini dicatat sebagai risiko [RSK-001](../09-quality-risk-release/03-dependensi-risiko.md).

## 3. Prinsip Umum API

| ID | Prinsip | Label | Keterkaitan |
|---|---|---|---|
| API-P-01 | **Server adalah satu-satunya penegak otorisasi.** Pembatasan tombol/menu di antarmuka hanya kenyamanan; setiap endpoint wajib memeriksa sesi dan role di sisi server. | [ASUMSI] berdasar PDF §1 ("hak akses ... dibatasi sesuai perannya") | FR-AUTH-004 |
| API-P-02 | **Tolak secara default (*deny by default*).** Endpoint tanpa aturan izin eksplisit tidak boleh dapat diakses. | [ASUMSI] | FR-AUTH-004 |
| API-P-03 | Seluruh validasi data dilakukan **di server** (validasi klien hanya umpan balik cepat). | [ASUMSI] berdasar PDF §10 | FR-VAL-001…004 |
| API-P-04 | Setiap operasi yang **mengubah** data (tambah/ubah/hapus/konfigurasi/pengguna) **harus tercatat** di audit log (pelaku, waktu, objek, aksi). | [TERKONFIRMASI] (PDF §6.1 "mencatat aktivitas"; PDF §10 "mencatat sumber dan waktu pembaruan") | FR-AUD-001, FR-VAL-005 |
| API-P-05 | Respons tidak boleh membocorkan atribut yang tidak diizinkan untuk role pemanggil (mis. Viewer). Penyaringan atribut dilakukan **di server**, bukan di klien. | [TERKONFIRMASI] arah kebijakan (PDF §3.3, §9, §10 "Membatasi akses terhadap dokumen atau atribut"); daftar atribut [TBD] ([OQ-005](../10-open-questions-glosarium/01-open-questions.md)) | FR-VAL-006 |
| API-P-06 | Pengaturan teknis (kredensial DB, kunci rahasia, keamanan server) **tidak** dilayani/diubah melalui API aplikasi. | [TERKONFIRMASI] (PDF §8) | FR-CFG-007 |
| API-P-07 | Format data uang/angka/tanggal konsisten (mis. tanggal ISO 8601; koordinat desimal derajat). | [ASUMSI] | — |
| API-P-08 | Idempotensi dan perlindungan duplikasi untuk operasi tulis (lihat §7.4, §7.5). | [ASUMSI] | FR-VAL-004 |

## 4. Autentikasi

| ID | Persyaratan | Label | FR terkait |
|---|---|---|---|
| API-AUTH-01 | Pengguna internal diautentikasi dengan **akun terdaftar** (identitas + sandi). Tidak ada pendaftaran mandiri yang disebut di PDF; pembuatan akun dilakukan Admin. | [TERKONFIRMASI] akun oleh Admin (PDF §3.1, §8); tidak ada swadaftar [ASUMSI] → [OQ-020](../10-open-questions-glosarium/01-open-questions.md) | FR-AUTH-002, FR-USR-002 |
| API-AUTH-02 | Mekanisme sesi: **sesi sisi-server** (PHP *session*) dengan *cookie* ber-atribut aman (`HttpOnly`, `Secure` bila HTTPS, `SameSite`). Alternatif berbasis token tidak diperlukan karena konsumen hanya halaman web sendiri. | [ASUMSI] | FR-AUTH-003 |
| API-AUTH-03 | Sandi disimpan **hanya dalam bentuk *hash* satu arah** dengan algoritma modern berbasis *salt* (rekomendasi: `password_hash()` dengan algoritma bawaan PHP/Argon2id/bcrypt). Tidak boleh disimpan/dicatat/dikirim balik dalam bentuk asli. | [ASUMSI] (rekomendasi keamanan) | FR-AUTH-002, FR-USR-005 |
| API-AUTH-04 | Setelah login berhasil, ID sesi **diregenerasi**; saat logout sesi **dihancurkan di server** dan *cookie* dihapus. | [ASUMSI] | FR-AUTH-003 |
| API-AUTH-05 | Kebijakan sesi (durasi tidak aktif, batas durasi absolut, sesi paralel): **[TBD]** — rekomendasi nilai awal didokumentasikan di [NFR-SEC-006](03-nfr.md). | [TBD] | FR-AUTH-003 |
| API-AUTH-06 | Kebijakan sandi (panjang minimum, kompleksitas, kedaluwarsa, penguncian akun setelah gagal berulang, MFA/SSO PLN): **[TBD]**. | [TBD] → [OQ-013](../10-open-questions-glosarium/01-open-questions.md) | FR-AUTH-002 |
| API-AUTH-07 | Akun **nonaktif** tidak dapat login dan sesi aktifnya tidak boleh dilanjutkan (diperiksa pada setiap permintaan atau saat verifikasi sesi). | [TERKONFIRMASI] aktif/nonaktif akun (PDF §8); perilaku sesi aktif [ASUMSI] | FR-USR-004 |
| API-AUTH-08 | **Akses Viewer:** apakah Viewer wajib login atau dapat mengakses sebagian halaman/peta tanpa login **belum ditetapkan** ("Kebijakan login Viewer ditetapkan kemudian"). Kapabilitas API harus dirancang agar dapat mendukung **kedua** kebijakan: (i) semua endpoint butuh sesi; (ii) sebagian endpoint baca-saja boleh anonim dengan **set atribut minimum**. | [TBD] → [OQ-009](../10-open-questions-glosarium/01-open-questions.md) | FR-AUTH-005 |
| API-AUTH-09 | Pesan kegagalan login **tidak membedakan** "akun tidak ada" vs "sandi salah" (hindari enumerasi akun). | [ASUMSI] | FR-AUTH-002 |
| API-AUTH-10 | Percobaan login gagal dibatasi lajunya (*rate limiting*/jeda) dan dicatat. Ambang batas **[TBD]**. | [TBD] | FR-AUTH-002, FR-AUD-001 |

## 5. Otorisasi (RBAC)

Role: `Admin`, `Petugas`, `Viewer` (PDF §3). Matriks hak akses PDF §9 berstatus **[USULAN]** ("rancangan awal"). Rincian lengkap ada di [02-roles-permissions](../02-roles-permissions/README.md).

### 5.1 Matriks otorisasi tingkat kapabilitas (turunan PDF §9)

| Kapabilitas API | Admin | Petugas | Viewer | Label / catatan |
|---|---|---|---|---|
| Baca ringkasan dashboard | Ya | Ya | Ya | [USULAN] — isi dashboard disaring per role (PDF §7) |
| Baca peta & GeoJSON layer | Ya | Ya | Ya | [USULAN]; Viewer hanya atribut yang diizinkan |
| Baca daftar/detail aset | Ya | Ya | Ya, sesuai izin | [USULAN]; "sesuai izin" = [TBD] ([OQ-005](../10-open-questions-glosarium/01-open-questions.md)) |
| Tambah aset | Ya | Ya, sesuai tugas | Tidak | [USULAN]; "sesuai tugas" = [TBD] ([OQ-011](../10-open-questions-glosarium/01-open-questions.md)) |
| Ubah aset (atribut, lokasi, geometri, dokumen) | Ya | Ya, sesuai tugas | Tidak | [USULAN]; PDF §3.2 "jika diizinkan" |
| Hapus permanen aset | Terbatas | Tidak disarankan | Tidak | [USULAN]; definisi "Terbatas"/"Tidak disarankan" = [TBD] ([OQ-010](../10-open-questions-glosarium/01-open-questions.md)) |
| Kelola pengguna & role | Ya | Tidak | Tidak | [USULAN] |
| Ubah konfigurasi sistem | Ya | Tidak | Tidak | [USULAN]; siapa persisnya yang berwenang = [TBD] ([OQ-007](../10-open-questions-glosarium/01-open-questions.md)) |
| Laporan (lihat/unduh) | Ya | Sesuai izin | Sesuai izin | [USULAN]; mekanisme izin = [TBD] ([OQ-027](../10-open-questions-glosarium/01-open-questions.md)) |
| Baca audit log / aktivitas | Ya | Terbatas pada pekerjaan sendiri [ASUMSI] (PDF §3.2 "aktivitas pekerjaan") | Tidak | [ASUMSI] |

### 5.2 Persyaratan otorisasi

| ID | Persyaratan | Label |
|---|---|---|
| API-AZ-01 | Setiap permintaan ke endpoint terlindungi diperiksa: (1) sesi valid, (2) akun aktif, (3) role berhak atas kapabilitas, (4) **cakupan objek** (mis. penugasan Petugas) bila berlaku. | [ASUMSI] |
| API-AZ-02 | Pemeriksaan kepemilikan/cakupan objek wajib dilakukan pada endpoint yang menerima ID objek (cegah akses langsung ke ID objek lain / IDOR). | [ASUMSI] |
| API-AZ-03 | Jika role tidak berhak: kembalikan error otorisasi (§8) tanpa mengungkap detail keberadaan objek yang tak boleh diketahui. | [ASUMSI] |
| API-AZ-04 | Penolakan akses dicatat (pelaku, endpoint logis, waktu). | [ASUMSI] |
| API-AZ-05 | Perubahan role pengguna berlaku pada permintaan berikutnya (atau saat sesi diverifikasi ulang), tidak menunggu logout. | [ASUMSI] |
| API-AZ-06 | Bila persetujuan Admin diterapkan (Fase 2), perubahan Petugas masuk ke status "menunggu persetujuan" dan **tidak** langsung tampil di peta publik/Viewer. Status & alur = [TBD]. | [TBD] ([OQ-006](../10-open-questions-glosarium/01-open-questions.md)), FR-VAL-008 |

## 6. Konvensi Request & Response

> Seluruh butir pada bagian ini adalah **[ASUMSI]**/rekomendasi desain; PDF tidak menetapkan format API.

### 6.1 Request

| ID | Persyaratan |
|---|---|
| API-RQ-01 | Metode HTTP mengikuti semantik: `GET` (baca, aman & idempoten), `POST` (buat/aksi), `PUT`/`PATCH` (ubah), `DELETE` (hapus). Bila infrastruktur hosting membatasi metode, dapat diganti `POST` + parameter metode — keputusan saat desain. |
| API-RQ-02 | Badan permintaan tulis berformat JSON (`application/json`) atau `multipart/form-data` untuk unggah dokumen. |
| API-RQ-03 | Setiap permintaan yang mengubah status membawa **token CSRF** yang divalidasi server (lihat §10). |
| API-RQ-04 | Semua parameter (path, query, body, header) dianggap tak tepercaya: divalidasi tipe, panjang, rentang, dan daftar nilai yang diizinkan. |
| API-RQ-05 | Koleksi mendukung **paginasi** (halaman & ukuran halaman dengan batas maksimum), **pengurutan** (kolom yang diizinkan saja), **pencarian** teks, dan **filter** (kabupaten/kota, status, jenis, kategori tegangan sesuai modul). Batas ukuran halaman default/maks: [TBD]. |
| API-RQ-06 | Permintaan tulis atas objek yang sudah ada menyertakan **penanda versi** objek (mis. nomor versi atau stempel waktu pembaruan) untuk deteksi pembaruan bersamaan (§7.5). |
| API-RQ-07 | Batas ukuran badan permintaan dan unggahan ditetapkan (nilai [TBD]; lihat [NFR-SEC-012](03-nfr.md)). |

### 6.2 Response sukses

| ID | Persyaratan |
|---|---|
| API-RS-01 | Respons data berformat JSON UTF-8; respons spasial berformat GeoJSON (§9). |
| API-RS-02 | Bentuk konseptual sukses (ilustratif, bukan skema final): |

```json
{
  "status": "ok",
  "data": { "...": "objek atau larik objek" },
  "meta": { "halaman": 1, "ukuran_halaman": 25, "total": 0, "versi_objek": "..." }
}
```

| ID | Persyaratan (lanjutan) |
|---|---|
| API-RS-03 | Kode status HTTP bermakna: `200` baca/ubah sukses, `201` buat sukses, `204` hapus sukses tanpa isi, `304` untuk *cache* kondisional (peta). |
| API-RS-04 | Respons objek aset memuat **metadata sumber & waktu pembaruan** (FR-VAL-005) bila role pemanggil berhak melihatnya. |
| API-RS-05 | Respons tidak memuat *hash* sandi, ID sesi, rahasia konfigurasi, atau jejak internal (*stack trace*, kueri SQL). |
| API-RS-06 | Zona waktu: waktu disimpan UTC atau zona tunggal yang konsisten dan ditampilkan sebagai WIB (Asia/Jakarta) — keputusan saat desain. [ASUMSI] |

## 7. Perilaku Lintas-Modul

### 7.1 Validasi
Validasi tiga lapis: format (tipe/panjang), aturan domain (mis. koordinat dalam batas Aceh, geometri valid), dan integritas relasional (mis. GI asal/tujuan ada). Hasil validasi gagal dikembalikan sebagai **error validasi per-field** (§8). Aturan rinci: [FR-VAL-validasi-data.md](../04-functional-requirements/FR-VAL-validasi-data.md).

### 7.2 Pencatatan audit
Operasi tulis menghasilkan entri `AUDIT_LOG` secara **atomik** dengan perubahan data (satu transaksi). Jika pencatatan audit gagal, operasi tulis **dibatalkan** (tidak ada perubahan tanpa jejak). [ASUMSI] selaras PDF §6.1.

### 7.3 Transaksi
Operasi yang menyentuh lebih dari satu tabel (aset + sumber data + dokumen + audit) dijalankan dalam **transaksi MySQL** (mesin penyimpanan yang mendukung transaksi, mis. InnoDB). [ASUMSI]

### 7.4 Idempotensi & duplikasi request
| ID | Persyaratan |
|---|---|
| API-ID-01 | Klik ganda/pengiriman ulang formulir tidak boleh menghasilkan dua rekaman. Mekanisme: nonaktifkan tombol saat proses + **token pengiriman satu kali** (*idempotency/nonce*) diverifikasi server. |
| API-ID-02 | Selain duplikasi teknis, **duplikasi data** (aset yang sama) dideteksi berdasarkan aturan domain (kode aset/nama + kedekatan koordinat) — lihat FR-VAL-004. Kunci deteksi final [TBD] ([OQ-002](../10-open-questions-glosarium/01-open-questions.md)). |
| API-ID-03 | `DELETE` pada objek yang sudah dihapus mengembalikan hasil konsisten (mis. `404`/`204`) dan tidak membuat entri audit ganda. |

### 7.5 Pembaruan bersamaan (konkurensi)
Dua pengguna menyunting objek yang sama: gunakan **kontrol konkurensi optimistik** (penanda versi). Jika versi pada permintaan ≠ versi di server → tolak dengan error konflik (§8) disertai data terbaru; pengguna memilih menimpa/menggabung. Kebijakan *last-write-wins* tidak direkomendasikan. [ASUMSI] → [OQ-032](../10-open-questions-glosarium/01-open-questions.md).

### 7.6 Mode pemeliharaan
Saat mode pemeliharaan aktif (FR-CFG-006): endpoint non-Admin mengembalikan status "layanan tidak tersedia" dengan pesan pemberitahuan; perilaku untuk Admin (tetap dapat masuk untuk menonaktifkan mode) **[TBD]** ([OQ-033](../10-open-questions-glosarium/01-open-questions.md)).

## 8. Format Error

### 8.1 Struktur error (konseptual)

```json
{
  "status": "error",
  "error": {
    "kode": "VALIDASI_GAGAL",
    "pesan": "Pesan ramah pengguna dalam Bahasa Indonesia.",
    "rincian": [
      { "field": "latitude", "kode": "DI_LUAR_RENTANG", "pesan": "Latitude harus antara -90 dan 90." }
    ],
    "id_korelasi": "ID untuk pelacakan di log server"
  }
}
```

### 8.2 Katalog kode error (kapabilitas)

| Kode logis | HTTP | Kapan | Perilaku antarmuka |
|---|---|---|---|
| `TIDAK_TERAUTENTIKASI` | 401 | Sesi tidak ada/kedaluwarsa | Arahkan ke login; pertahankan tujuan; tampilkan pesan sesi berakhir |
| `KREDENSIAL_SALAH` | 401 | Login gagal | Pesan generik; hitung percobaan |
| `AKUN_NONAKTIF` | 403 | Akun dinonaktifkan | Pesan hubungi Admin (tanpa detail sensitif) |
| `TIDAK_BERHAK` | 403 | Role/cakupan tak sesuai | Halaman/pesan "akses ditolak" |
| `TIDAK_DITEMUKAN` | 404 | Objek tidak ada / tak boleh diketahui | Pesan "data tidak ditemukan" |
| `VALIDASI_GAGAL` | 422 | Input tidak valid | Soroti field + pesan per-field |
| `GEOMETRI_TIDAK_VALID` | 422 | GeoJSON salah (tipe, urutan koordinat, simpul kurang, dll.) | Pesan spesifik + posisi masalah bila memungkinkan |
| `KOORDINAT_DI_LUAR_WILAYAH` | 422 | Titik di luar batas Aceh [ASUMSI] | Peringatan/penolakan sesuai kebijakan [TBD] |
| `DUPLIKAT_TERDETEKSI` | 409 | Aset kemungkinan duplikat | Tampilkan kandidat duplikat; pengguna konfirmasi/batal |
| `KONFLIK_VERSI` | 409 | Pembaruan bersamaan | Tawarkan muat ulang/bandingkan |
| `MASIH_DIGUNAKAN` | 409 | Hapus aset yang direferensikan (mis. GI dipakai transmisi) | Pesan relasi yang menghalangi |
| `TOKEN_TIDAK_VALID` | 403 | CSRF/token pengiriman salah | Minta muat ulang halaman |
| `BERKAS_DITOLAK` | 415/413/422 | Tipe/ukuran/isi berkas tak diizinkan | Pesan batas yang berlaku |
| `TERLALU_BANYAK_PERMINTAAN` | 429 | Melewati batas laju | Pesan tunggu |
| `LAYANAN_PEMELIHARAAN` | 503 | Mode pemeliharaan | Tampilkan pesan pemberitahuan |
| `KESALAHAN_SERVER` | 500 | Kegagalan tak terduga | Pesan generik + ID korelasi; detail hanya di log |

### 8.3 Persyaratan format error

| ID | Persyaratan |
|---|---|
| API-ER-01 | Semua error memakai struktur konsisten (§8.1) lintas modul, termasuk error dari halaman server-rendered (halaman error ramah pengguna). |
| API-ER-02 | Pesan ke pengguna berbahasa Indonesia, tidak teknis, dan tidak memuat detail internal. [ASUMSI] |
| API-ER-03 | Error validasi mengumpulkan **semua** field bermasalah dalam satu respons. |
| API-ER-04 | Mode *error display* PHP dimatikan di produksi; error dicatat ke log server dengan `id_korelasi`. |
| API-ER-05 | Rincian skenario & umpan balik: [01-error-edge-cases.md](../09-quality-risk-release/01-error-edge-cases.md). |

## 9. Kapabilitas Endpoint GeoJSON

GeoJSON adalah format spasial resmi ([TERKONFIRMASI], PDF §2). Peta memuat tiga layer data (GI, Pembangkit, Transmisi) ditambah batas administrasi.

| ID | Persyaratan | Label |
|---|---|---|
| API-GJ-01 | Respons layer berbentuk `FeatureCollection` GeoJSON standar; setiap `Feature` memiliki `id` aset, `geometry`, dan `properties` (subset atribut sesuai role). Standar rujukan: RFC 7946. | [ASUMSI] |
| API-GJ-02 | Tipe geometri: GI & Pembangkit = `Point`; Transmisi = `LineString` atau `MultiLineString`; batas administrasi = `Polygon`/`MultiPolygon`. | [TERKONFIRMASI] titik/garis (PDF §1, §4); batas wilayah poligon [ASUMSI] |
| API-GJ-03 | Sistem koordinat respons: **WGS 84 (EPSG:4326)** dengan urutan **[bujur, lintang]** sesuai RFC 7946. Konversi dari CRS sumber PLN (bila berbeda) dilakukan saat impor/validasi, bukan di klien. | [ASUMSI]; CRS sumber [TBD] ([OQ-022](../10-open-questions-glosarium/01-open-questions.md)) |
| API-GJ-04 | Transmisi **wajib** memuat geometri jalur sebenarnya; garis perkiraan antarkota **tidak boleh** diterima sebagai geometri sah. Kelengkapan geometri divalidasi (FR-VAL-003). | [TERKONFIRMASI] (PDF §4 catatan) |
| API-GJ-05 | Properti Feature minimum untuk visualisasi & popup: id, jenis aset, nama, kode aset (bila ada), status operasional, atribut kategori (jenis pembangkit / tegangan). Atribut lain dimuat saat detail dibuka (*lazy*). Daftar final = [TBD]. | [ASUMSI]; [OQ-001](../10-open-questions-glosarium/01-open-questions.md) |
| API-GJ-06 | **Penyaringan atribut per role** diterapkan server pada properti Feature (API-P-05). Objek yang statusnya "menunggu persetujuan"/draft tidak dikembalikan ke role yang tidak berhak (Fase 2). | [ASUMSI]; [OQ-005](../10-open-questions-glosarium/01-open-questions.md) |
| API-GJ-07 | Endpoint layer mendukung **filter**: batas peta (*bbox*), kabupaten/kota, status, jenis/kategori. Filter *bbox* dan filter spasial lanjutan sebagai prioritas P2 (FR-MAP-009); MVP dapat memuat layer penuh bila ukuran data memadai. | [ASUMSI]; FR-MAP-009 (P2) |
| API-GJ-08 | Dukungan **penyederhanaan geometri** bergantung tingkat zoom (opsional) bila ukuran GeoJSON transmisi/batas besar menurunkan kinerja. Ambang ukuran = [TBD] ([OQ-025](../10-open-questions-glosarium/01-open-questions.md)). | [ASUMSI] |
| API-GJ-09 | Header *cache* (`ETag`/`Last-Modified`, `Cache-Control`) untuk layer yang jarang berubah (mis. batas administrasi); invalidasi saat data aset berubah. | [ASUMSI] |
| API-GJ-10 | Kompresi respons (gzip/brotli) pada hosting bila tersedia. | [ASUMSI] |
| API-GJ-11 | **Penerimaan GeoJSON (tulis):** endpoint tambah/ubah transmisi menerima geometri dalam GeoJSON; server memvalidasi: tipe geometri sesuai, ≥ 2 simpul per garis, koordinat finite dan dalam rentang, urutan [bujur, lintang], tidak ada simpul berurutan identik, panjang wajar, tidak berupa garis lurus antarkota tanpa simpul perantara (heuristik; aturan final [TBD]). Metode input geometri (gambar di peta/tempel/unggah berkas) = [TBD]. | [ASUMSI]; [OQ-021](../10-open-questions-glosarium/01-open-questions.md) |
| API-GJ-12 | Respons GeoJSON memuat `properties` waktu pembaruan/sumber data bila role berhak, mendukung kepercayaan data (PDF §10). | [ASUMSI] |
| API-GJ-13 | Ukuran maksimum payload GeoJSON tulis dan jumlah simpul maksimum: [TBD] (rekomendasi: tetapkan setelah uji dengan data nyata PLN). | [TBD] |

## 10. Keamanan API (ringkas; rincian di NFR)

| ID | Persyaratan | NFR terkait |
|---|---|---|
| API-SC-01 | **Prepared statement/parameterized query** untuk seluruh akses MySQL; dilarang menyusun SQL dengan penggabungan string dari input. | [NFR-SEC-004](03-nfr.md) |
| API-SC-02 | Output di-*escape* sesuai konteks (HTML/atribut/JS) untuk mencegah XSS, termasuk saat menampilkan atribut aset dan popup Leaflet (jangan menyisipkan atribut mentah ke HTML popup). | [NFR-SEC-005](03-nfr.md) |
| API-SC-03 | Proteksi CSRF pada semua permintaan perubahan status. | [NFR-SEC-007](03-nfr.md) |
| API-SC-04 | Header keamanan HTTP (CSP, `X-Content-Type-Options`, `X-Frame-Options`/`frame-ancestors`, `Referrer-Policy`); CSP harus mengizinkan sumber tile OSM dan CDN yang dipakai. | [NFR-SEC-009](03-nfr.md) |
| API-SC-05 | Transport HTTPS; HSTS bila domain mendukung. | [NFR-SEC-002](03-nfr.md) |
| API-SC-06 | Validasi unggahan (tipe MIME *dan* ekstensi, ukuran, penyimpanan di luar *webroot* atau nama diacak, tidak dieksekusi). | [NFR-SEC-012](03-nfr.md) |
| API-SC-07 | Konfigurasi teknis (kredensial DB, kunci) di luar basis kode/webroot (variabel lingkungan atau berkas di luar *webroot*). | [NFR-SEC-010](03-nfr.md) |
| API-SC-08 | CORS: tidak diaktifkan secara luas; bila API hanya dikonsumsi halaman sama-asal, tidak perlu CORS. | [NFR-SEC-009](03-nfr.md) |

## 11. Tanggung Jawab Endpoint per Modul

> **Catatan:** kolom "Kapabilitas" menyatakan *tanggung jawab* sumber daya logis. URL, nama parameter, dan skema akhir **tidak ditetapkan di sini** (ditetapkan pada desain). ID `EP-…` adalah rujukan internal dokumen ([ASUMSI]). Peran = peran minimum yang berhak; kolom "Akses" mengikuti §5 dan bersifat [USULAN] hingga OQ terkait selesai.

### 11.1 Modul Autentikasi (FR-AUTH) — [FR-AUTH-autentikasi.md](../04-functional-requirements/FR-AUTH-autentikasi.md)

| ID | Kapabilitas | Metode logis | Akses | FR | Request | Response / error utama |
|---|---|---|---|---|---|---|
| EP-AUTH-01 | Menyajikan halaman Landing | Baca | Publik | FR-AUTH-001 | — | Halaman; info pemeliharaan bila aktif |
| EP-AUTH-02 | Login | Buat sesi | Publik | FR-AUTH-002 | identitas, sandi, token CSRF | Sukses: sesi + tujuan sesuai role (FR-DASH-004). Error: `KREDENSIAL_SALAH`, `AKUN_NONAKTIF`, `TERLALU_BANYAK_PERMINTAAN`, `LAYANAN_PEMELIHARAAN` |
| EP-AUTH-03 | Logout | Hapus sesi | Terautentikasi | FR-AUTH-003 | token CSRF | Sesi dihancurkan; arahkan ke Landing/login |
| EP-AUTH-04 | Status sesi/profil singkat (untuk header & deteksi kedaluwarsa) | Baca | Terautentikasi | FR-AUTH-003/004 | — | Identitas tampilan + role; `TIDAK_TERAUTENTIKASI` bila kedaluwarsa |
| EP-AUTH-05 | Penjaga akses halaman/endpoint (lintas-modul) | Pemeriksaan internal | Semua | FR-AUTH-004 | sesi | `TIDAK_TERAUTENTIKASI` / `TIDAK_BERHAK` |
| EP-AUTH-06 | Akses anonim Viewer (jika kebijakan membolehkan) | Baca | Anonim [TBD] | FR-AUTH-005 | — | Hanya layer/atribut minimum |
| EP-AUTH-07 | Ubah sandi sendiri | Ubah | Terautentikasi | **belum ada FR-ID** | sandi lama, baru | [TBD] — lihat temuan di [03-audit-konsistensi](../10-open-questions-glosarium/03-audit-konsistensi.md) dan [OQ-013](../10-open-questions-glosarium/01-open-questions.md) |

### 11.2 Modul Dashboard (FR-DASH) — [FR-DASH-dashboard.md](../04-functional-requirements/FR-DASH-dashboard.md)

| ID | Kapabilitas | Metode logis | Akses | FR | Catatan |
|---|---|---|---|---|---|
| EP-DASH-01 | Ringkasan Admin: jumlah GI/Pembangkit/Transmisi/pengguna | Baca | Admin | FR-DASH-001 | Agregat; tidak memuat data pribadi di luar tujuan |
| EP-DASH-02 | Grafik persebaran per kabupaten/kota; jenis pembangkit/kategori tegangan | Baca | Admin, Petugas | FR-DASH-001/002 | "jika data tersedia" (PDF §7.1) |
| EP-DASH-03 | Aktivitas terbaru pengguna & perubahan data | Baca | Admin; Petugas (cakupan pekerjaan) | FR-DASH-001/002, FR-AUD-002 | Cakupan Petugas [ASUMSI] |
| EP-DASH-04 | Daftar data belum lengkap / perlu diperbarui | Baca | Admin, Petugas | FR-DASH-001/002, FR-VAL-007 | Kriteria "belum lengkap" [TBD] ([OQ-028](../10-open-questions-glosarium/01-open-questions.md)) |
| EP-DASH-05 | Ringkasan Petugas (jumlah data yang dapat dikelola) | Baca | Petugas | FR-DASH-002 | Bergantung mekanisme penugasan ([OQ-011](../10-open-questions-glosarium/01-open-questions.md)) |
| EP-DASH-06 | Ringkasan Viewer (jumlah infrastruktur yang boleh ditampilkan) | Baca | Viewer, semua role | FR-DASH-003 | Tidak memuat aksi pengelolaan |
| EP-DASH-07 | Peta ringkas (mini-map) | Baca | Semua role | FR-DASH-002/003 | Memakai kapabilitas GeoJSON §12.4 |

### 11.3 Modul Peta WebGIS (FR-MAP) — [FR-MAP-peta-webgis.md](../04-functional-requirements/FR-MAP-peta-webgis.md)

| ID | Kapabilitas | Metode logis | Akses | FR | Catatan |
|---|---|---|---|---|---|
| EP-MAP-01 | Layer GI (GeoJSON titik) | Baca | Sesuai kebijakan Viewer | FR-MAP-003 | §9; atribut disaring per role |
| EP-MAP-02 | Layer Pembangkit (GeoJSON titik) | Baca | idem | FR-MAP-004 | idem |
| EP-MAP-03 | Layer Transmisi (GeoJSON garis) | Baca | idem | FR-MAP-005 | Geometri sebenarnya |
| EP-MAP-04 | Layer batas administrasi Aceh | Baca | idem | FR-MAP-002 | Sumber data [TBD] ([OQ-017](../10-open-questions-glosarium/01-open-questions.md)); *cache* kuat |
| EP-MAP-05 | Detail objek untuk popup/panel | Baca | idem | FR-MAP-006 | Atribut sesuai izin; dokumen jika diizinkan |
| EP-MAP-06 | Pencarian objek (nama/kode/kabupaten) | Baca | idem | FR-MAP-008 | Hasil memuat id, jenis, nama, pusat/koordinat |
| EP-MAP-07 | Parameter peta dari konfigurasi (peta dasar, pusat, zoom awal, simbol, legenda) | Baca | Semua | FR-MAP-001/007, FR-CFG-003 | Dibaca dari `PENGATURAN` |
| EP-MAP-08 | Filter spasial & pencarian lanjutan (P2) | Baca | Sesuai kebijakan | FR-MAP-009 | Mis. radius, poligon, bbox, atribut ganda |

### 11.4 Modul Gardu Induk (FR-GI) — [FR-GI-gardu-induk.md](../04-functional-requirements/FR-GI-gardu-induk.md)

| ID | Kapabilitas | Metode logis | Akses | FR | Request | Error utama |
|---|---|---|---|---|---|---|
| EP-GI-01 | Daftar (cari, filter, urut, paginasi) | Baca | Semua role (Viewer terbatas) | FR-GI-001 | q, filter, sort, halaman | `TIDAK_BERHAK` |
| EP-GI-02 | Detail | Baca | Semua role (atribut sesuai izin) | FR-GI-002 | id | `TIDAK_DITEMUKAN` |
| EP-GI-03 | Tambah | Buat | Admin, Petugas (sesuai tugas) | FR-GI-003 | atribut §4.1 PDF, sumber, token | `VALIDASI_GAGAL`, `DUPLIKAT_TERDETEKSI`, `TIDAK_BERHAK` |
| EP-GI-04 | Ubah | Ubah | Admin, Petugas (sesuai tugas) | FR-GI-004 | id, atribut, versi | `KONFLIK_VERSI`, `VALIDASI_GAGAL` |
| EP-GI-05 | Hapus | Hapus | Admin (Terbatas) [TBD] | FR-GI-005 | id, konfirmasi | `MASIH_DIGUNAKAN`, `TIDAK_BERHAK` |
| EP-GI-06 | Unggah/lihat/hapus dokumentasi | Buat/Baca/Hapus | Sesuai izin | FR-GI-006 | berkas | `BERKAS_DITOLAK` |
| EP-GI-07 | Validasi koordinat/penentuan lokasi via peta | Baca/pemeriksaan | Admin, Petugas | FR-GI-007, FR-VAL-002 | lat, lon | `KOORDINAT_DI_LUAR_WILAYAH` |
| EP-GI-08 | Opsi referensi (kabupaten/kota, status, kategori tegangan) untuk formulir | Baca | Admin, Petugas | FR-GI-003/004, FR-CFG-004 | — | — |

### 11.5 Modul Pembangkit (FR-PBK) — [FR-PBK-pembangkit.md](../04-functional-requirements/FR-PBK-pembangkit.md)

| ID | Kapabilitas | Metode logis | Akses | FR | Catatan |
|---|---|---|---|---|---|
| EP-PBK-01 | Daftar (cari, filter jenis/kabupaten/status, urut, paginasi) | Baca | Semua role | FR-PBK-001 | Padanan EP-GI-01 |
| EP-PBK-02 | Detail | Baca | Semua role | FR-PBK-002 | Atribut §4.2 PDF |
| EP-PBK-03 | Tambah | Buat | Admin, Petugas | FR-PBK-003 | Jenis pembangkit dari `JENIS_PEMBANGKIT` |
| EP-PBK-04 | Ubah | Ubah | Admin, Petugas | FR-PBK-004 | Kontrol versi |
| EP-PBK-05 | Hapus | Hapus | Admin (Terbatas) [TBD] | FR-PBK-005 | [OQ-010](../10-open-questions-glosarium/01-open-questions.md) |
| EP-PBK-06 | Dokumentasi pendukung | Buat/Baca/Hapus | Sesuai izin | FR-PBK-006 | PDF §4.2: "dokumentasi pendukung" |
| EP-PBK-07 | Penentuan & validasi koordinat | Pemeriksaan | Admin, Petugas | FR-PBK-007, FR-VAL-002 | — |

### 11.6 Modul Transmisi (FR-TRM) — [FR-TRM-transmisi.md](../04-functional-requirements/FR-TRM-transmisi.md)

| ID | Kapabilitas | Metode logis | Akses | FR | Catatan |
|---|---|---|---|---|---|
| EP-TRM-01 | Daftar (cari, filter tegangan/status/GI asal-tujuan, urut) | Baca | Semua role | FR-TRM-001 | — |
| EP-TRM-02 | Detail (atribut + ringkasan geometri: panjang, jumlah simpul) | Baca | Semua role | FR-TRM-002 | Geometri penuh via EP-MAP-03/EP-TRM-05 |
| EP-TRM-03 | Tambah (atribut) | Buat | Admin, Petugas | FR-TRM-003 | Dapat dua langkah: atribut → geometri [ASUMSI] |
| EP-TRM-04 | Ubah atribut | Ubah | Admin, Petugas | FR-TRM-004 | Kontrol versi |
| EP-TRM-05 | Terima/ubah/baca geometri jalur (GeoJSON) | Buat/Ubah/Baca | Admin, Petugas (baca: semua) | FR-TRM-005, FR-VAL-003 | §9 API-GJ-11; metode input [TBD] ([OQ-021](../10-open-questions-glosarium/01-open-questions.md)) |
| EP-TRM-06 | Hapus | Hapus | Admin (Terbatas) [TBD] | FR-TRM-006 | — |
| EP-TRM-07 | Dokumentasi pendukung | Buat/Baca/Hapus | Sesuai izin | FR-TRM-007 | — |
| EP-TRM-08 | Opsi GI asal & tujuan | Baca | Admin, Petugas | FR-TRM-008 | Daftar GI untuk relasi |

### 11.7 Modul Validasi (FR-VAL) — [FR-VAL-validasi-data.md](../04-functional-requirements/FR-VAL-validasi-data.md)

| ID | Kapabilitas | Akses | FR | Catatan |
|---|---|---|---|---|
| EP-VAL-01 | Validasi kelengkapan/format (lintas modul, di-*embed* pada EP tulis) | Internal | FR-VAL-001 | Tidak harus endpoint terpisah |
| EP-VAL-02 | Pra-pemeriksaan koordinat/geometri/duplikat sebelum simpan ("cek dulu") | Admin, Petugas | FR-VAL-002/003/004 | Mengurangi kegagalan saat simpan |
| EP-VAL-03 | Pencatatan sumber & waktu pembaruan (otomatis saat tulis) | Internal | FR-VAL-005 | Sumber data entitas `SUMBER_DATA` |
| EP-VAL-04 | Penyaringan visibilitas atribut/dokumen per role | Internal | FR-VAL-006 | Konfigurasi aturan [TBD] |
| EP-VAL-05 | Penandaan data belum lengkap / perlu diperiksa | Admin, Petugas | FR-VAL-007 | — |
| EP-VAL-06 | Alur persetujuan (ajukan, setujui, tolak) — Fase 2 | Petugas ajukan; Admin putuskan | FR-VAL-008 | `PERMINTAAN_PERUBAHAN` (TBD) |

### 11.8 Modul Pengguna (FR-USR) — [FR-USR-pengguna.md](../04-functional-requirements/FR-USR-pengguna.md)

| ID | Kapabilitas | Akses | FR | Catatan |
|---|---|---|---|---|
| EP-USR-01 | Daftar & cari pengguna | Admin | FR-USR-001 | Tanpa menampilkan *hash* sandi |
| EP-USR-02 | Tambah akun & tetapkan role | Admin | FR-USR-002 | Sandi awal: kebijakan [TBD] ([OQ-013](../10-open-questions-glosarium/01-open-questions.md)) |
| EP-USR-03 | Ubah akun & role | Admin | FR-USR-003 | Perubahan role dicatat |
| EP-USR-04 | Aktif/nonaktif akun | Admin | FR-USR-004 | Admin tidak boleh menonaktifkan/menurunkan role dirinya sendiri bila ia Admin terakhir [ASUMSI] |
| EP-USR-05 | Reset sandi oleh Admin | Admin | FR-USR-005 | Sandi sementara/ tautan — mekanisme [TBD]; tanpa email di sumber |
| EP-USR-06 | Penugasan Petugas | Admin | FR-USR-006 | [TBD] ([OQ-011](../10-open-questions-glosarium/01-open-questions.md)) |

### 11.9 Modul Konfigurasi (FR-CFG) — [FR-CFG-konfigurasi.md](../04-functional-requirements/FR-CFG-konfigurasi.md)

| ID | Kapabilitas | Akses | FR | Catatan |
|---|---|---|---|---|
| EP-CFG-01 | Baca/ubah identitas aplikasi (nama, logo, favicon, deskripsi) | Admin | FR-CFG-001 | Unggah logo/favicon tunduk validasi berkas |
| EP-CFG-02 | Baca/ubah tampilan (warna tema, footer) | Admin | FR-CFG-002 | P2 |
| EP-CFG-03 | Baca/ubah peta (peta dasar, pusat, zoom awal, layer batas, simbol, legenda) | Admin | FR-CFG-003 | Dibaca juga oleh klien peta (EP-MAP-07) |
| EP-CFG-04 | Kelola kategori data (jenis pembangkit, kategori tegangan, status aset) | Admin | FR-CFG-004 | Hapus kategori yang dipakai ditolak (`MASIH_DIGUNAKAN`) |
| EP-CFG-05 | Konfigurasi laporan (kolom, judul, filter, periode) | Admin | FR-CFG-005 | P2 |
| EP-CFG-06 | Pesan pemberitahuan & mode pemeliharaan | Admin | FR-CFG-006 | Dibaca publik (banner/halaman) |
| EP-CFG-07 | Penolakan pengaturan teknis | — | FR-CFG-007 | Tidak ada endpoint untuk kredensial/kunci/keamanan server |

### 11.10 Modul Laporan (FR-RPT) — [FR-RPT-laporan.md](../04-functional-requirements/FR-RPT-laporan.md)

| ID | Kapabilitas | Akses | FR | Catatan |
|---|---|---|---|---|
| EP-RPT-01 | Rekap infrastruktur (agregat & tabel) | Admin; Petugas/Viewer sesuai izin | FR-RPT-001, FR-RPT-004 | Izin [TBD] ([OQ-027](../10-open-questions-glosarium/01-open-questions.md)) |
| EP-RPT-02 | Filter laporan | idem | FR-RPT-002 | Kabupaten/kota, jenis, status, dll. |
| EP-RPT-03 | Unduh data laporan | idem | FR-RPT-003 | Format [TBD] ([OQ-012](../10-open-questions-glosarium/01-open-questions.md)); disaring per role; tercatat di audit [ASUMSI] |
| EP-RPT-04 | Ekspor dengan periode & kategori (P2) | idem | FR-RPT-005 | Periode berdasar waktu pembaruan [ASUMSI] |

### 11.11 Modul Audit (FR-AUD) — [FR-AUD-audit-log.md](../04-functional-requirements/FR-AUD-audit-log.md)

| ID | Kapabilitas | Akses | FR | Catatan |
|---|---|---|---|---|
| EP-AUD-01 | Pencatatan aktivitas (internal, setiap operasi tulis & kejadian keamanan) | Internal | FR-AUD-001 | Atomik dengan operasi |
| EP-AUD-02 | Aktivitas terbaru (ringkas) | Admin; Petugas (cakupan) | FR-AUD-002 | — |
| EP-AUD-03 | Telusur audit log & riwayat perubahan (filter pelaku/objek/waktu) | Admin | FR-AUD-003 | P2 |
| EP-AUD-04 | Notifikasi data perlu diperbarui | Admin, Petugas | FR-AUD-004 | P3; lihat [04-notifikasi.md](04-notifikasi.md) |

## 12. Ringkasan Format Pertukaran Data

### 12.1 Pagination & filter
Parameter standar (nama final di desain): halaman, ukuran halaman, kata kunci, urutan, filter. Respons menyertakan total & penanda versi.

### 12.2 Unggah dokumen
`multipart/form-data`; respons memuat metadata dokumen (nama tampil, jenis, ukuran, waktu, pengunggah). Unduh dokumen melalui endpoint yang memeriksa izin (bukan tautan langsung ke berkas statis) agar kontrol visibilitas FR-VAL-006 berlaku. [ASUMSI]

### 12.3 Contoh Feature (ilustratif, bukan skema final)

```json
{
  "type": "Feature",
  "id": "ID-ASET",
  "geometry": { "type": "Point", "coordinates": [95.0, 5.0] },
  "properties": {
    "jenis_aset": "gardu_induk",
    "nama": "(nama)",
    "status_operasional": "(status)"
  }
}
```
*(Koordinat contoh bukan lokasi aset nyata.)*

### 12.4 Pemakaian oleh peta
Klien Leaflet memuat setiap layer sebagai GeoJSON via permintaan terpisah (paralel), menampilkan indikator muat, dan menangani kegagalan per-layer tanpa menggagalkan peta secara keseluruhan (lihat [sequence-03-muat-peta](../11-diagrams/uml-lain/sequence-03-muat-peta.md)).

## 13. Versi & Evolusi API

| ID | Persyaratan | Label |
|---|---|---|
| API-V-01 | Karena konsumen tunggal adalah aplikasi sendiri, versi API publik tidak diperlukan pada MVP; perubahan skema dikelola bersama rilis aplikasi. | [ASUMSI] |
| API-V-02 | Perubahan yang memutus kompatibilitas pada respons GeoJSON/JSON harus ditandai pada catatan rilis. | [ASUMSI] |

## 14. Keterlacakan

| Kapabilitas | FR | NFR | Diagram |
|---|---|---|---|
| Autentikasi/otorisasi | FR-AUTH-002…005 | NFR-SEC-001…008 | [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [sequence-01-login](../11-diagrams/uml-lain/sequence-01-login.md) |
| CRUD aset | FR-GI/PBK/TRM-001…008 | NFR-INTG, NFR-PERF | [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md), [sequence-02-simpan-data](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |
| Validasi | FR-VAL-001…008 | NFR-INTG-001…006 | [fc-03-validasi-data](../11-diagrams/flowchart/fc-03-validasi-data.md) |
| GeoJSON/peta | FR-MAP-001…009, FR-TRM-005 | NFR-PERF-002…004 | [fc-04-tampil-peta-detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md), [activity-01-input-geometri-transmisi](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.md) |
| Laporan | FR-RPT-001…005 | NFR-PERF-005 | [fc-05-laporan](../11-diagrams/flowchart/fc-05-laporan.md) |
| Pengguna & konfigurasi | FR-USR, FR-CFG | NFR-SEC | [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md), [fc-07-konfigurasi-sistem](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) |
| Arsitektur | — | — | [component-01-arsitektur](../11-diagrams/uml-lain/component-01-arsitektur.md) |

## 15. Pertanyaan Terbuka yang Mempengaruhi API

| OQ | Dampak pada API |
|---|---|
| [OQ-001](../10-open-questions-glosarium/01-open-questions.md) | Skema atribut & properti GeoJSON |
| [OQ-005](../10-open-questions-glosarium/01-open-questions.md) | Penyaringan atribut Viewer |
| [OQ-009](../10-open-questions-glosarium/01-open-questions.md) | Endpoint anonim atau tidak |
| [OQ-013](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan sandi, ubah sandi sendiri, MFA/SSO |
| [OQ-021](../10-open-questions-glosarium/01-open-questions.md), [OQ-022](../10-open-questions-glosarium/01-open-questions.md) | Cara menerima geometri & CRS |
| [OQ-027](../10-open-questions-glosarium/01-open-questions.md) | Izin laporan |
| [OQ-032](../10-open-questions-glosarium/01-open-questions.md) | Konkurensi |
