# FR-PBK — Modul Pembangkit (Daftar, Detail, Tambah, Ubah, Hapus, Dokumentasi, Koordinat)

> Bagian dari PRD **ACEH POWER MAP** (PT PLN (Persero) UID Aceh).
> Sumber kebenaran: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (disingkat **PDF §x**).
> Konvensi label, katalog FR, dan katalog diagram: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).
> Prefiks aturan bisnis modul ini: **BR-5xx**.
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan di PDF · **[ASUMSI]** inferensi penulis PRD (perlu divalidasi) · **[TBD]** belum ditentukan (alasan + rekomendasi dijelaskan).

---

## 1. Ringkasan Modul

Modul **Pembangkit (FR-PBK)** mengelola data lokasi dan informasi **pembangkit listrik** di wilayah Aceh — salah satu dari tiga kelompok infrastruktur inti ACEH POWER MAP (PDF §1: *"Pembangkit: menampilkan lokasi serta informasi pembangkit listrik"*). Modul ini adalah padanan langsung dari modul Gardu Induk ([FR-GI-gardu-induk.md](FR-GI-gardu-induk.md)) yang menyediakan halaman **Pembangkit** (PDF §5: *"Daftar, pencarian, detail, dan pengelolaan data pembangkit"*), meliputi:

- daftar Pembangkit dengan pencarian, filter, pengurutan, dan paginasi (FR-PBK-001);
- detail satu Pembangkit (FR-PBK-002);
- formulir tambah (FR-PBK-003), ubah (FR-PBK-004), dan hapus (FR-PBK-005);
- pengelolaan dokumentasi pendukung Pembangkit (FR-PBK-006);
- penentuan koordinat titik lokasi Pembangkit melalui peta Leaflet.js (FR-PBK-007).

Data Pembangkit yang tersimpan pada entitas `PEMBANGKIT` menjadi sumber data bagi layer titik Pembangkit pada Peta WebGIS (FR-MAP-004), kartu statistik & grafik jenis pembangkit serta persebaran per kabupaten/kota pada Dashboard (FR-DASH-001..003, PDF §7.1), serta rekap dan ekspor Laporan (FR-RPT-001..005). Setiap penyimpanan, pembaruan, dan penghapusan melewati mekanisme validasi (FR-VAL-001/002/004), mencatat sumber dan waktu pembaruan (FR-VAL-005), menetapkan penanda kelengkapan (FR-VAL-007), serta mencatat aktivitas pada audit log (FR-AUD-001).

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-PBK-1 | Menyediakan data Pembangkit listrik di Aceh yang terstruktur, mutakhir, dan bersumber jelas sebagai landasan visualisasi peta, dashboard, dan laporan. | [TERKONFIRMASI] PDF §1, §10 |
| T-PBK-2 | Memungkinkan Admin dan Petugas menambah serta memperbarui atribut teknis, lokasi koordinat, dan dokumentasi Pembangkit sesuai kewenangan peran. | [TERKONFIRMASI] PDF §3.1, §3.2, §9 |
| T-PBK-3 | Memungkinkan seluruh role (termasuk Viewer baca-saja) mencari dan membaca detail Pembangkit sesuai batas visibilitas yang ditetapkan PLN. | [TERKONFIRMASI] PDF §3.3, §5, §9, §10 |
| T-PBK-4 | Memastikan koordinat lokasi Pembangkit berasal dari data yang dapat diverifikasi dan berada di posisi aset yang sebenarnya. | [TERKONFIRMASI] PDF §4 catatan, §10 |
| T-PBK-5 | Menyediakan klasifikasi jenis pembangkit dan status operasional yang konsisten melalui konfigurasi kategori data (FR-CFG-004) untuk mendukung grafik dan laporan. | [USULAN] PDF §4.2, §7.1, §8 |

---

## 3. Daftar FR dalam Modul

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-PBK-001 | Daftar, pencarian, filter, urut Pembangkit | P0 | §3, §4.2, §5, §9 | Tabel Pembangkit berpaginasi dengan pencarian nama/kode/kabupaten, filter kab/kota–jenis pembangkit–status, dan urut kolom |
| FR-PBK-002 | Detail Pembangkit | P0 | §3.3, §4.2, §5, §9, §10 | Halaman detail lengkap satu Pembangkit beserta mini-peta, sumber data, waktu pembaruan, dan dokumen sesuai izin role |
| FR-PBK-003 | Tambah Pembangkit | P0 | §3.1, §3.2, §4.2, §6, §9, §10 | Formulir tambah Pembangkit dengan validasi atribut, validasi koordinat, deteksi duplikasi, dan audit log |
| FR-PBK-004 | Ubah Pembangkit | P0 | §3.1, §3.2, §4.2, §6, §9, §10 | Formulir ubah atribut, lokasi, dan status Pembangkit dengan pencegahan konflik edit dan pencatatan perubahan |
| FR-PBK-005 | Hapus Pembangkit | P1 | §3.1, §9, §11.2 | Penghapusan terbatas oleh Admin (soft-delete [ASUMSI]) dengan konfirmasi eksplisit dan jejak audit |
| FR-PBK-006 | Dokumentasi pendukung Pembangkit | P1 | §3.2, §4.2, §10, §12 | Unggah, lihat, unduh, dan hapus berkas dokumentasi pendukung dengan kontrol visibilitas per dokumen |
| FR-PBK-007 | Penentuan koordinat melalui peta | P1 | §2, §4 catatan, §4.2, §10 | Pemilih titik koordinat berbasis Leaflet.js yang tersinkron dua arah dengan input latitude/longitude |

Prioritas mengikuti kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §2 (padanan FR-GI-001..007): FR-PBK-001..004 = **P0**, FR-PBK-005..007 = **P1**.

---

## 4. Catatan Status Atribut Resmi (TBD)

Daftar atribut Pembangkit pada PDF §4.2 merupakan **rancangan awal** yang *"perlu disesuaikan dengan format data resmi dari pihak PLN"* (PDF §4 pengantar). PDF §12 secara eksplisit mewajibkan konfirmasi mengenai: *"Format dan atribut resmi GI, Pembangkit, serta Transmisi"*, *"Kode resmi atau identitas aset yang boleh digunakan"*, *"Koordinat lokasi GI dan Pembangkit"*, dan *"Atribut yang boleh ditampilkan kepada Viewer"*.

**Status: format dan atribut resmi final Pembangkit = `[TBD]`, menunggu konfirmasi PLN.**

- **Alasan:** PDF §4 dan §12 menegaskan bahwa daftar atribut awal masih bersifat usulan; kode aset resmi, daftar resmi jenis pembangkit, satuan kapasitas terpasang, batas rentang tahun operasi, dan pembatasan visibilitas Viewer belum diputuskan PLN.
- **Rekomendasi:** (1) Bangun skema `PEMBANGKIT` dengan atribut PDF §4.2 sebagai baseline MVP; (2) jadikan seluruh atribut bertanda *"jika tersedia"* sebagai kolom opsional (`NULL`-able) agar fleksibel saat penyesuaian format resmi PLN; (3) kelola daftar nilai `JENIS_PEMBANGKIT` dan `STATUS_ASET` secara dinamis di FR-CFG-004 (bukan *hard-coded*); (4) pastikan konfirmasi format resmi PLN tuntas sebelum modul data difinalkan (PDF §12).

---

## 5. Tabel Hak Akses Modul (PDF §9)

Matriks hak akses PDF §9 merupakan rancangan awal **[USULAN]**; kewenangan final—khususnya persetujuan perubahan data Petugas dan akses Viewer terhadap informasi tertentu—menunggu konfirmasi PLN **[TBD]** (PDF §9, §12).

| Fitur (FR) | Admin | Petugas | Viewer | Label & Catatan |
|---|---|---|---|---|
| Lihat daftar Pembangkit (FR-PBK-001) | Ya | Ya | Ya, sesuai izin | [USULAN] PDF §9; kolom yang boleh dilihat Viewer = [TBD] (FR-VAL-006) |
| Lihat detail Pembangkit (FR-PBK-002) | Ya | Ya | Ya, sesuai izin | [USULAN] PDF §9; atribut & dokumen diizinkan Viewer = [TBD] (FR-VAL-006) |
| Tambah Pembangkit (FR-PBK-003) | Ya | Ya, sesuai tugas | Tidak | [USULAN] PDF §9; definisi *"sesuai tugas"* Petugas = [TBD] (FR-USR-006) |
| Ubah Pembangkit (FR-PBK-004) | Ya | Ya, sesuai tugas | Tidak | [USULAN] PDF §9; definisi *"sesuai tugas"* Petugas = [TBD] (FR-USR-006) |
| Hapus Pembangkit (FR-PBK-005) | Terbatas | Tidak disarankan | Tidak | [TERKONFIRMASI] ketentuan dasar PDF §9 (*"Hapus permanen: Terbatas / Tidak disarankan / Tidak"*); operasionalisasi = BR-514 |
| Dokumentasi pendukung (FR-PBK-006) — unggah/hapus | Ya | Ya, *"jika diizinkan"* | Tidak | [USULAN] PDF §3.2 (*"memperbarui... dokumentasi jika diizinkan"*), §4.2 |
| Dokumentasi pendukung (FR-PBK-006) — lihat/unduh | Ya | Ya | Hanya dokumen yang diizinkan | [TERKONFIRMASI] prinsip §10; visibilitas per dokumen = [TBD] (FR-VAL-006) |
| Penentuan koordinat via peta (FR-PBK-007) | Ya | Ya, sesuai tugas | Tidak | Mengikuti hak Tambah/Ubah |
| Persetujuan Admin atas perubahan Petugas | — | — | — | [TBD] (FR-VAL-008, P2) — PDF §6.2, §9, §11.2, §12 |

**Prinsip antarmuka & keamanan:** Viewer tidak melihat tombol Tambah, Ubah, Hapus, Unggah dokumen, atau pemilih koordinat ([TERKONFIRMASI] PDF §3.3, §7.3). Seluruh pembatasan hak akses **wajib ditegakkan di sisi server** pada setiap endpoint (FR-AUTH-004) [ASUMSI].

---

## 6. Tabel Atribut Pembangkit (PDF §4.2)

Tipe data bersifat konseptual (**perkiraan [ASUMSI]**) untuk basis data MySQL (PDF §2) hingga skema final dan format data resmi PLN ditetapkan. Entitas utama: `PEMBANGKIT` (lihat [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md)).

| # | Atribut (PDF §4.2) | Kolom konseptual | Tipe data perkiraan [ASUMSI] | Wajib / Opsional | Aturan Validasi | Label & Sumber |
|---|---|---|---|---|---|---|
| A1 | Nama pembangkit | `nama_pembangkit` | VARCHAR (maks = `[TBD]`) | **Wajib** | Tidak kosong setelah *trim*; panjang maks = `[TBD]`; diperiksa duplikasi (FR-VAL-004) | [USULAN] PDF §4.2 |
| A2 | Kode aset | `kode_aset` | VARCHAR (maks = `[TBD]`) | **Opsional** (*"jika tersedia"*) | Bila diisi: bukan spasi saja, **unik** di antara Pembangkit aktif; format kode resmi = `[TBD]` | [USULAN] PDF §4.2 · kode resmi [TBD] §12 |
| A3 | Jenis pembangkit | `jenis_pembangkit_id` | INT (FK → `JENIS_PEMBANGKIT`) | **Wajib** [ASUMSI] | Harus salah satu nilai aktif pada `JENIS_PEMBANGKIT` (dikonfigurasi di FR-CFG-004); daftar nilai resmi PLN = `[TBD]` | [USULAN] PDF §4.2, §7.1, §8 · daftar nilai [TBD] |
| A4 | Kabupaten/kota | `kabupaten_kota_id` | INT (FK → `KABUPATEN_KOTA`) | **Wajib** [ASUMSI] | Harus ada pada referensi `KABUPATEN_KOTA` (dropdown, bukan teks bebas) | [USULAN] PDF §4.2 · wajib [ASUMSI] (grafik §7.1) |
| A5 | Keterangan lokasi | `keterangan_lokasi` | TEXT / VARCHAR panjang | **Wajib** [USULAN] (status final = `[TBD]`) | Tidak kosong bila wajib; panjang maks = `[TBD]` | [USULAN] PDF §4.2 |
| A6 | Latitude | `latitude` | DECIMAL (presisi = `[TBD]`), WGS84 | **Wajib** | Numerik; rentang global `-90..90`; bukan `(0,0)` bersama longitude; batas wilayah Aceh = `[TBD]` (FR-VAL-002); berasal dari data dapat diverifikasi | [TERKONFIRMASI] PDF §4 catatan, §4.2, §10 |
| A7 | Longitude | `longitude` | DECIMAL (presisi = `[TBD]`), WGS84 | **Wajib** | Numerik; rentang global `-180..180`; batas wilayah Aceh = `[TBD]` (FR-VAL-002); berasal dari data dapat diverifikasi | [TERKONFIRMASI] PDF §4 catatan, §4.2, §10 |
| A8 | Kapasitas terpasang | `kapasitas_terpasang` | DECIMAL | **Opsional** (*"jika tersedia"*) | Numerik ≥ 0 [ASUMSI]; batas atas wajar & satuan = `[TBD]` (rekomendasi satuan: **MW**) | [USULAN] PDF §4.2 · satuan [TBD] |
| A9 | Jumlah unit | `jumlah_unit` | INT | **Opsional** (*"jika tersedia"*) | Bilangan bulat ≥ 1 (atau ≥ 0 jika tahap konstruksi — batas minimum & maksimum = `[TBD]`) | [USULAN] PDF §4.2 |
| A10 | Tahun operasi | `tahun_operasi` | SMALLINT / YEAR | **Opsional** (*"jika tersedia"*) | Bilangan bulat 4 digit (YYYY); rentang tahun valid (mis. tahun minimum s.d. tahun berjalan/rencana) = `[TBD]` | [USULAN] PDF §4.2 |
| A11 | Status operasional | `status_aset_id` | INT (FK → `STATUS_ASET`) | **Wajib** [ASUMSI] | Salah satu nilai aktif pada `STATUS_ASET` (FR-CFG-004); mengikuti siklus hidup [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) | [USULAN] PDF §4.2, §8 |
| A12 | Dokumentasi pendukung | relasi 0..n ke `DOKUMEN_PENDUKUNG` | berkas + metadata | **Opsional** | Tipe berkas, ukuran maks, jumlah maks = `[TBD]`; visibilitas Viewer diatur per dokumen (FR-VAL-006) | [USULAN] PDF §4.2, §3.2 (*"jika diizinkan"*), §10 |
| A13 | Sumber data | `sumber_data_id` / teks | INT (FK → `SUMBER_DATA`) atau VARCHAR | Wajib [ASUMSI] (kebijakan = `[TBD]` FR-VAL-005) | Tidak kosong bila wajib; menjelaskan sumber resmi data & koordinat | [TERKONFIRMASI] PDF §10 (*"Mencatat sumber dan waktu pembaruan data"*) |
| A14 | Waktu pembaruan data | `diperbarui_pada` | DATETIME / TIMESTAMP | Otomatis sistem | Diisi otomatis oleh server pada setiap simpan/ubah; tidak dapat diedit manual [ASUMSI] | [TERKONFIRMASI] PDF §10 |
| A15 | Metadata sistem | `dibuat_oleh`, `dibuat_pada`, `diubah_oleh`, `dihapus_pada`, `penanda_kelengkapan` | INT / DATETIME / ENUM | Otomatis sistem | Dikelola penuh oleh server (soft-delete, audit, penanda FR-VAL-007) | [ASUMSI] |

---

## 7. Daftar Aturan Bisnis Modul (BR-5xx)

| ID | Aturan Bisnis | Label | Sumber PDF |
|---|---|---|---|
| BR-501 | Format dan atribut resmi final Pembangkit = `[TBD]` hingga dikonfirmasi PLN; atribut PDF §4.2 menjadi baseline rancangan awal dan skema harus mudah disesuaikan. | [TBD] | §4 pengantar, §12 |
| BR-502 | Nama pembangkit wajib diisi dan tidak boleh kosong setelah *trim*. | [USULAN] | §4.2, §10 |
| BR-503 | Kode aset bersifat opsional (*"jika tersedia"*); bila diisi harus unik di antara Pembangkit aktif; format kode resmi = `[TBD]`. | [USULAN] + [TBD] | §4.2, §12 |
| BR-504 | Jenis pembangkit wajib dipilih dari referensi aktif `JENIS_PEMBANGKIT` (dikelola Admin pada FR-CFG-004); daftar jenis resmi PLN = `[TBD]`. | [USULAN] + [TBD] | §4.2, §7.1, §8 |
| BR-505 | Kabupaten/kota wajib dipilih dari referensi `KABUPATEN_KOTA` untuk mendukung konsistensi peta dan grafik persebaran dashboard. | [USULAN] + [ASUMSI] | §4.2, §7.1 |
| BR-506 | Keterangan lokasi diisi sesuai PDF §4.2; status wajib/opsional final dan batas panjang karakter = `[TBD]`. | [USULAN] + [TBD] | §4.2 |
| BR-507 | Latitude dan longitude wajib diisi dalam format derajat desimal WGS84 (`-90..90`, `-180..180`), bukan `(0,0)`, serta diperiksa terhadap cakupan wilayah Aceh (FR-VAL-002, batas = `[TBD]`). | [TERKONFIRMASI] + [TBD] | §4 catatan, §4.2, §10 |
| BR-508 | Koordinat lokasi Pembangkit harus berasal dari data yang dapat diverifikasi dan berada pada lokasi aset yang benar; sumber data koordinat dicatat. | [TERKONFIRMASI] | §4 catatan, §10 |
| BR-509 | Kapasitas terpasang, jumlah unit, dan tahun operasi bersifat opsional (*"jika tersedia"*); bila diisi harus memenuhi validasi numerik/rentang (satuan kapasitas = `[TBD]`, rekomendasi **MW**; rentang tahun operasi = `[TBD]`). | [USULAN] + [TBD] | §4.2 |
| BR-510 | Status operasional wajib dipilih dari referensi aktif `STATUS_ASET` (FR-CFG-004); perubahan status mengikuti transisi yang diizinkan. | [USULAN] + [ASUMSI] | §4.2, §8 |
| BR-511 | Dokumentasi pendukung bersifat opsional; unggah/hapus oleh Petugas hanya *"jika diizinkan"*; visibilitas dokumen bagi Viewer mengikuti FR-VAL-006 (`[TBD]`); format & ukuran maks berkas = `[TBD]`. | [USULAN] + [TBD] | §3.2, §4.2, §10, §12 |
| BR-512 | Sumber data dan waktu pembaruan dicatat pada setiap aksi simpan dan ubah (FR-VAL-005). | [TERKONFIRMASI] | §10 |
| BR-513 | Lihat daftar/detail: semua role (Viewer sesuai izin). Tambah/ubah: Admin dan Petugas (sesuai tugas; definisi = `[TBD]` FR-USR-006). Viewer tidak dapat menambah, mengubah, atau menghapus data. | [TERKONFIRMASI] (Viewer) + [USULAN] (matriks) | §3, §9 |
| BR-514 | Penghapusan data: Admin *"Terbatas"* (dioperasionalkan sebagai: khusus Admin, wajib konfirmasi eksplisit dengan menyebut nama aset/alasan [ASUMSI]); Petugas *"Tidak disarankan"* (tombol Hapus tidak tampil dan ditolak server); Viewer *"Tidak"*. | [TERKONFIRMASI] (dasar) + [ASUMSI] (operasionalisasi) | §9 |
| BR-515 | Penghapusan dijalankan sebagai **soft-delete** (`dihapus_pada` diisi) sehingga data hilang dari daftar, peta, dashboard, dan laporan namun tetap tersimpan untuk jejak audit. Bila format resmi PLN kelak menambahkan relasi FK ke entitas lain (`[TBD]`), pemeriksaan integritas relasi wajib dijalankan sebelum soft-delete. | [ASUMSI] + [TBD] | §9, §11.2 |
| BR-516 | Setiap aksi tambah, ubah, hapus, serta unggah/hapus dokumentasi dicatat dalam audit log (pengguna, waktu, aksi, objek; nilai lama → nilai baru untuk ubah) melalui FR-AUD-001. | [TERKONFIRMASI] (pencatatan) + [ASUMSI] (detail) | §6.1, §7.1, §11.2 |
| BR-517 | Seluruh penyimpanan melewati pemeriksaan kelengkapan & format atribut (FR-VAL-001), koordinat (FR-VAL-002), dan duplikasi (FR-VAL-004) di sisi server. | [TERKONFIRMASI] | §6.2, §10 |
| BR-518 | Deteksi duplikasi Pembangkit memeriksa kesamaan `kode_aset` aktif (blokir), serta kemiripan `nama_pembangkit` pada `kabupaten_kota` yang sama dan/atau kedekatan koordinat dalam ambang jarak tertentu (`[TBD]`, FR-VAL-004). | [TERKONFIRMASI] (periksa duplikasi) + [TBD] (ambang) | §10 |
| BR-519 | Data Pembangkit yang atribut wajib/disarankannya belum lengkap atau memiliki catatan pemeriksaan diberi penanda *"belum lengkap / perlu diperiksa"* (FR-VAL-007) agar muncul pada daftar kerja Dashboard Admin dan Petugas. | [USULAN] | §7.1, §7.2, §10 |
| BR-520 | Persetujuan Admin atas perubahan data Pembangkit oleh Petugas = `[TBD]` (PDF §12). Pada MVP perubahan Petugas langsung tersimpan; bila fitur persetujuan (FR-VAL-008, P2) diaktifkan, FR-PBK-003/004 mengirim permintaan perubahan ke antrean persetujuan Admin. | [TBD] | §6.2, §9, §11.2, §12 |
| BR-521 | Daftar Pembangkit mendukung paginasi *server-side* (ukuran halaman = `[TBD]`), pencarian berdasarkan nama/kode aset/kabupaten-kota, filter berdasarkan kabupaten/kota–jenis pembangkit–status operasional, dan pengurutan kolom. | [ASUMSI] | §5 |
| BR-522 | Penentuan koordinat via peta Leaflet (FR-PBK-007) tersinkron dua arah dengan input latitude/longitude dan menampilkan peringatan bila titik berada di luar batas wilayah Aceh. | [ASUMSI] | §4 catatan, §5, §11.1 |
| BR-523 | Penyimpanan bersifat atomik: bila validasi atau penulisan ke basis data gagal, tidak ada perubahan parsial yang tersimpan dan input formulir pengguna dipertahankan. | [ASUMSI] | §10 |
| BR-524 | Konflik sunting bersamaan (*concurrent edit*) dideteksi melalui pembanding waktu pembaruan terakhir (`diperbarui_pada` / versi); penyimpanan kedua ditolak dengan pemberitahuan konflik agar tidak menimpa perubahan pengguna lain secara diam-diam. | [ASUMSI] | §10 |
| BR-525 | Penyaringan atribut dan dokumen untuk Viewer wajib diterapkan di sisi server (FR-VAL-006) pada daftar, detail, unduhan berkas, maupun pencarian; data terlarang tidak dikirim ke browser. | [ASUMSI] | §1, §9, §10 |

---

## 8. Ringkasan Item TBD Modul FR-PBK

| Kode | Item TBD | Alasan | Rekomendasi |
|---|---|---|---|
| TBD-PBK-1 | Format atribut resmi final Pembangkit & status wajib `keterangan_lokasi` (A1–A12, BR-501, BR-506) | PDF §4 & §12 menegaskan atribut awal perlu disesuaikan dengan format data resmi PLN. | Gunakan atribut PDF §4.2 sebagai baseline, jadikan kolom *"jika tersedia"* opsional, dan konfirmasikan daftar final bersama PLN sebelum finalisasi modul data. |
| TBD-PBK-2 | Format `kode_aset` resmi & daftar resmi `JENIS_PEMBANGKIT` (A2, A3, BR-503, BR-504) | PDF §12 meminta konfirmasi kode resmi aset; PDF §8 menempatkan jenis pembangkit sebagai kategori data yang dikonfigurasi. | Terima teks alfanumerik fleksibel untuk `kode_aset` (unik bila diisi) dan isi `JENIS_PEMBANGKIT` melalui FR-CFG-004 sesuai nomenklatur resmi PLN UID Aceh. |
| TBD-PBK-3 | Satuan `kapasitas_terpasang`, batas `jumlah_unit`, dan rentang valid `tahun_operasi` (A8–A10, BR-509) | PDF §4.2 tidak menyebutkan satuan kapasitas, batas unit, maupun batas tahun operasi. | Rekomendasikan satuan **MW** (dengan opsi penyimpanan satuan di konfigurasi bila PLN memakai kW/MVA), `jumlah_unit` bilangan bulat ≥ 1, dan `tahun_operasi` 4 digit dalam rentang `1900` s.d. `tahun_berjalan + 10` (untuk rencana/konstruksi), dikonfirmasi PLN. |
| TBD-PBK-4 | Daftar atribut & dokumen Pembangkit yang boleh dilihat Viewer (FR-PBK-001/002/006, BR-525) | PDF §9, §10, dan §12 mewajibkan konfirmasi atribut yang boleh ditampilkan kepada Viewer. | Terapkan default konservatif via FR-VAL-006 (nama, jenis pembangkit, kabupaten/kota, status operasional, kapasitas bila disetujui) hingga PLN menetapkan matriks visibilitas final. |
| TBD-PBK-5 | Tipe berkas, ukuran maks per berkas, dan jumlah maks dokumentasi pendukung (FR-PBK-006, BR-511) | PDF §4.2 tidak merinci spesifikasi teknis berkas dokumentasi. | Rekomendasikan daftar putih aman (`.jpg`, `.jpeg`, `.png`, `.pdf`), ukuran maks `5–10 MB` per berkas, maks `10` berkas per aset, dengan validasi MIME *server-side*. |
| TBD-PBK-6 | Ukuran halaman default paginasi, urutan default daftar, dan batas panjang pencarian (FR-PBK-001, BR-521) | PDF §5 tidak menetapkan rincian tata letak tabel. | Rekomendasikan ukuran halaman `10 / 25 / 50` (default `25`), urutan default `nama_pembangkit ASC`, batas kata kunci `100` karakter. |
| TBD-PBK-7 | Definisi *"sesuai tugas"* untuk Petugas (FR-PBK-003/004) & apakah perubahan Petugas perlu persetujuan Admin (BR-520) | PDF §9 & §12 secara eksplisit menandai kedua kebijakan ini menunggu keputusan PLN. | Pada MVP gunakan penugasan per kabupaten/kota atau seluruh Aceh sesuai FR-USR-006 dan simpan langsung dengan audit log; siapkan kait (*hook*) ke FR-VAL-008 untuk Fase 2. |

---

## 9. Spesifikasi Fungsional

Tautan diagram umum modul: [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md).

---

### FR-PBK-001 — Daftar, pencarian, filter, urut Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-001 |
| **Nama** | Daftar, pencarian, filter, urut Pembangkit |
| **Deskripsi** | Halaman **Pembangkit** menampilkan daftar Pembangkit aktif dalam tabel responsif berpaginasi. Pengguna dapat mencari berdasarkan nama pembangkit, kode aset (bila diizinkan), atau kabupaten/kota; memfilter berdasarkan kabupaten/kota, jenis pembangkit, dan status operasional; serta mengurutkan baris berdasarkan kolom tertentu. |
| **Tujuan bisnis** | Memudahkan pengguna menemukan informasi aset pembangkit listrik secara terstruktur dan menjadi pintu masuk pengelolaan data Pembangkit (PDF §1, §5). |
| **Peran pengguna** | Admin, Petugas, Viewer (sesuai izin visibilitas FR-VAL-006). |
| **Prasyarat** | Pengguna login dengan sesi valid (FR-AUTH-002/003) atau memenuhi kebijakan Viewer (FR-AUTH-005); role terotorisasi mengakses modul Pembangkit (FR-AUTH-004); data referensi `KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, dan `STATUS_ASET` tersedia (FR-CFG-004). |
| **Pemicu** | Pengguna membuka menu **Pembangkit** (atau tautan akses cepat dari Dashboard, FR-DASH-004), mengetik kata kunci pencarian, mengubah filter, mengklik judul kolom untuk mengurutkan, atau berpindah halaman paginasi. |

**Alur utama**
1. Pengguna membuka menu **Pembangkit**.
2. Sistem memeriksa sesi dan otorisasi role di server (FR-AUTH-004/005).
3. Sistem menampilkan *loading state* pada tabel lalu memuat halaman pertama daftar `PEMBANGKIT` aktif (`dihapus_pada IS NULL`) dengan urutan default (`[TBD-PBK-6]`, rekomendasi: `nama_pembangkit` A–Z).
4. Sistem menampilkan kolom ringkas yang diizinkan bagi role: nama pembangkit, kode aset, jenis pembangkit, kabupaten/kota, kapasitas terpasang (bila tersedia), status operasional, indikator kelengkapan (FR-VAL-007, untuk Admin/Petugas), dan waktu pembaruan terakhir. Nilai opsional kosong ditampilkan `"—"`.
5. Pengguna mengetik kata kunci pada kotak pencarian → sistem mencocokkan nama pembangkit, kabupaten/kota, dan (jika diizinkan bagi role) kode aset secara tidak peka huruf besar/kecil [ASUMSI], lalu memperbarui tabel dan jumlah total hasil.
6. Pengguna memilih satu atau lebih filter (Kabupaten/Kota, Jenis Pembangkit, Status Operasional) → sistem menerapkan kombinasi filter dengan logika AND bersama kata kunci [ASUMSI].
7. Pengguna mengklik judul kolom yang dapat diurutkan (mis. nama, jenis, kabupaten/kota, kapasitas, tahun operasi, waktu pembaruan) → urutan berganti menaik/menurun sambil mempertahankan kata kunci dan filter aktif.
8. Pengguna berpindah halaman paginasi → sistem memuat halaman terkait dengan mempertahankan pencarian, filter, dan urutan.
9. Pengguna mengklik nama/baris Pembangkit → menuju FR-PBK-002. Admin dan Petugas (sesuai tugas) melihat tombol **Tambah Pembangkit** (FR-PBK-003) dan aksi **Ubah** (FR-PBK-004); khusus Admin melihat aksi **Hapus** (FR-PBK-005).

**Alur alternatif**
- A1. Pencarian/filter tidak menghasilkan baris → tampilkan *empty state* dengan tombol **Reset filter**.
- A2. Pengguna menekan **Reset filter** atau mengosongkan kata kunci → daftar kembali ke halaman 1 tanpa filter dengan urutan default.
- A3. Nomor halaman di URL melebihi jumlah halaman yang tersedia → sistem menampilkan halaman terakhir yang valid secara otomatis.
- A4. Pengguna ber-role Viewer → tombol Tambah, Ubah, dan Hapus tidak dirender; hanya tersedia aksi **Lihat detail** (dan tautan **Lihat di peta** bila koordinat diizinkan [ASUMSI]).
- A5. Pengguna menekan aksi **Lihat di peta** pada baris → diarahkan ke Peta WebGIS yang langsung memfokuskan ke Pembangkit tersebut (FR-MAP-008) [ASUMSI].

**Perilaku sistem yang diharapkan**
- Pencarian, filter, pengurutan, dan paginasi dijalankan di sisi server (*server-side*) menggunakan *prepared statements* (MySQL) agar aman dari SQL injection dan efisien saat data bertambah [ASUMSI].
- Hanya Pembangkit aktif (bukan soft-delete) yang dihitung dan ditampilkan.
- Kolom yang dibatasi untuk Viewer (FR-VAL-006) tidak disertakan dalam respons server maupun pencocokan kata kunci pencarian (BR-525).
- Dropdown filter memuat opsi aktif dari `KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, dan `STATUS_ASET` (FR-CFG-004).

| Field | Isi |
|---|---|
| **Input** | Kata kunci pencarian (teks); `kabupaten_kota_id`; `jenis_pembangkit_id`; `status_aset_id`; `sort_by` & `sort_dir`; nomor halaman (`page`); ukuran halaman (`per_page`, default = `[TBD-PBK-6]`). |
| **Output** | Tabel Pembangkit berpaginasi (halaman terpilih), jumlah total data cocok, kontrol navigasi halaman, indikator filter aktif, dan tombol aksi sesuai role. |
| **Aturan validasi** | Kata kunci di-*trim*, panjang maks = `[TBD-PBK-6]` (rekomendasi 100 karakter), karakter `%` dan `_` di-escape literal; nilai filter harus ID valid pada referensi; `sort_by` hanya dari daftar putih (*whitelist* kolom yang diizinkan bagi role); `sort_dir` hanya `asc`/`desc`; `page` bilangan bulat ≥ 1; `per_page` hanya dari opsi diizinkan. |
| **Aturan bisnis** | BR-504, BR-505, BR-510, BR-513, BR-515, BR-519, BR-521, BR-525. |
| **Penanganan error** | Sesi habis (401) → arahkan ke login dan kembali ke halaman semula setelah login [ASUMSI]. Role tidak berwenang (403) → tampilkan halaman Akses Ditolak. Gagal query/server (500) → tampilkan pesan *"Data Pembangkit gagal dimuat"* + tombol **Coba lagi** tanpa detail teknis. Parameter query tidak valid → abaikan parameter tak sah dengan pemberitahuan ringan. |
| **Empty state** | Belum ada data Pembangkit sama sekali: *"Belum ada data Pembangkit"* (dengan tombol **Tambah Pembangkit** bagi Admin/Petugas; tanpa tombol kelola bagi Viewer). Pencarian/filter kosong: *"Tidak ada Pembangkit yang sesuai dengan kriteria"* + tombol **Reset filter**. |
| **Loading state** | Skeleton atau spinner pada area tabel saat pemuatan awal, pencarian, filter, pengurutan, dan perpindahan halaman; permintaan lama dibatalkan jika ada permintaan baru [ASUMSI]. |
| **Success state** | Tabel tampil akurat sesuai pencarian, filter, urutan, dan halaman, beserta total jumlah hasil yang konsisten. |
| **Failure state** | Area tabel digantikan blok galat + tombol **Coba lagi**; kontrol pencarian dan filter tetap dapat diedit; data usang tidak ditampilkan sebagai hasil terbaru. |
| **Edge case** | (1) Atribut opsional (`kode_aset`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi`) bernilai NULL → ditampilkan `"—"` dan pengurutan kolom numerik menempatkan NULL di akhir secara konsisten [ASUMSI]. (2) Nilai `JENIS_PEMBANGKIT` atau `STATUS_ASET` dinonaktifkan di FR-CFG-004 tetapi masih dipakai catatan lama → tetap tampil pada tabel. (3) Dua Pembangkit memiliki nama mirip di kabupaten berbeda → keduanya tampil dan dibedakan oleh kolom Kabupaten/Kota. (4) Data dihapus Admin lain sesaat sebelum pengguna mengklik baris → halaman detail menampilkan pesan data tidak ditemukan (FR-PBK-002). (5) Viewer mengetik nilai atribut terlarang pada kotak pencarian → tidak menghasilkan kecocokan (BR-525). |
| **Dependensi** | FR-AUTH-002..005, FR-CFG-004, FR-VAL-006, FR-VAL-007, FR-PBK-002..005, FR-MAP-008, FR-DASH-004. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §3, §4.2, §5 (Pembangkit: daftar, pencarian, detail, pengelolaan), §9, §11.1 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna ber-role Admin, Petugas, atau Viewer yang terotorisasi dan terdapat data `PEMBANGKIT` aktif di basis data, **When** pengguna membuka menu **Pembangkit**, **Then** sistem menampilkan halaman pertama daftar Pembangkit aktif beserta jumlah total data, kolom yang diizinkan untuk role, dan navigasi paginasi.
2. **Given** daftar Pembangkit memuat beberapa jenis pembangkit dan kabupaten/kota, **When** pengguna memilih filter Jenis Pembangkit dan Kabupaten/Kota secara bersamaan, **Then** hanya Pembangkit yang memenuhi **kedua** kriteria (logika AND) yang tampil, dan tombol **Reset filter** mengembalikan daftar ke kondisi awal.
3. **Given** daftar Pembangkit tampil, **When** pengguna mengklik judul kolom `Nama Pembangkit` dua kali, **Then** urutan baris berganti dari menaik (A–Z) ke menurun (Z–A) sambil mempertahankan kata kunci dan filter yang aktif.
4. **Given** pengguna ber-role Viewer membuka halaman daftar Pembangkit, **When** halaman dirender, **Then** tidak ada tombol Tambah, Ubah, atau Hapus pada halaman, dan kolom yang dibatasi oleh FR-VAL-006 tidak disertakan pada respons server.
5. **Given** sebuah Pembangkit telah di-soft-delete oleh Admin, **When** pengguna memuat daftar Pembangkit, **Then** Pembangkit tersebut tidak tampil dan tidak dihitung pada total data.
6. **Given** tidak ada Pembangkit yang cocok dengan kata kunci pencarian, **When** hasil dimuat, **Then** sistem menampilkan *empty state* informatif dan tombol **Reset filter** tanpa pesan galat.

---

### FR-PBK-002 — Detail Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-002 |
| **Nama** | Detail Pembangkit |
| **Deskripsi** | Menampilkan halaman informasi lengkap satu Pembangkit yang mencakup seluruh atribut yang diizinkan bagi role pengguna (identitas, jenis pembangkit, lokasi, mini-peta koordinat, kapasitas terpasang, jumlah unit, tahun operasi, status operasional), sumber data & waktu pembaruan terakhir, daftar dokumentasi pendukung yang diizinkan, serta (untuk Admin/Petugas) indikator kelengkapan data dan aksi pengelolaan. |
| **Tujuan bisnis** | Menyajikan informasi aset pembangkit yang terstruktur dan bersumber jelas agar mudah diperiksa oleh pengelola maupun pemantau (PDF §1, §4.2, §5, §6.3, §10). |
| **Peran pengguna** | Admin, Petugas, Viewer (sesuai izin visibilitas FR-VAL-006). |
| **Prasyarat** | Pengguna terotorisasi (FR-AUTH-004/005); catatan `PEMBANGKIT` dengan ID diminta ada dan berstatus aktif (`dihapus_pada IS NULL`); aturan visibilitas FR-VAL-006 aktif. |
| **Pemicu** | Pengguna mengklik baris/nama Pembangkit pada FR-PBK-001, mengklik tautan "Detail lengkap" dari panel peta FR-MAP-006, atau mengakses URL detail secara langsung. |

**Alur utama**
1. Pengguna memilih satu Pembangkit untuk melihat detailnya.
2. Server memverifikasi sesi, role (FR-AUTH-004/005), dan keberadaan catatan `PEMBANGKIT` aktif berdasarkan `id`.
3. Server mengambil data Pembangkit bersama label referensi (`JENIS_PEMBANGKIT`, `KABUPATEN_KOTA`, `STATUS_ASET`), metadata sumber & waktu pembaruan (FR-VAL-005), penanda kelengkapan (FR-VAL-007), serta daftar `DOKUMEN_PENDUKUNG` terkait.
4. Server menyaring atribut dan daftar dokumen sesuai aturan visibilitas role (FR-VAL-006).
5. Sistem merender halaman detail bertema korporat PLN (Bootstrap 5.3) yang terbagi rapi dalam bagian:
   - **Header aset:** nama pembangkit, kode aset (jika ada & diizinkan), badge jenis pembangkit, badge status operasional, dan tombol aksi sesuai role (**Ubah** untuk Admin/Petugas berwenang, **Hapus** khusus Admin, **Lihat di Peta WebGIS**, **Kembali ke Daftar**);
   - **Informasi lokasi & mini-peta:** kabupaten/kota, keterangan lokasi, koordinat latitude & longitude (jika diizinkan), dan mini-peta Leaflet baca-saja yang menampilkan titik Pembangkit;
   - **Informasi teknis:** kapasitas terpasang (beserta satuan `[TBD-PBK-3]`), jumlah unit, tahun operasi (nilai kosong ditampilkan `"—"`);
   - **Sumber & pembaruan data:** sumber data, waktu pembaruan terakhir, serta (untuk Admin/Petugas) pembuat/pembaru terakhir dan penanda kelengkapan data (FR-VAL-007);
   - **Dokumentasi pendukung:** daftar dokumen yang diizinkan untuk dilihat/diunduh (FR-PBK-006).
6. Pengguna dapat menavigasi ke Peta WebGIS terfokus ke Pembangkit tersebut atau kembali ke daftar Pembangkit.

**Alur alternatif**
- A1. Pengguna ber-role Viewer → seluruh tombol pengelolaan (**Ubah**, **Hapus**, **Unggah/Hapus Dokumen**) dan indikator internal kelengkapan/pengguna tidak dirender; hanya atribut & dokumen berizin yang dikirim server.
- A2. Pembangkit memiliki penanda *"belum lengkap / perlu diperiksa"* (FR-VAL-007) → untuk Admin/Petugas ditampilkan banner informasi daftar atribut yang belum terisi beserta tautan cepat ke FR-PBK-004.
- A3. Mini-peta gagal memuat tile OSM → titik lokasi tetap dirender di atas latar abu-abu lembut dengan pemberitahuan ringan tanpa mengganggu pembacaan tabel atribut.

**Perilaku sistem yang diharapkan**
- Seluruh teks atribut ditampilkan dengan HTML escaping untuk mencegah XSS [ASUMSI].
- Atribut yang dilarang bagi Viewer tidak muncul di HTML maupun payload API (BR-525).
- Konsistensi format angka (kapasitas, koordinat) dan tanggal/waktu pembaruan mengikuti standar aplikasi.

| Field | Isi |
|---|---|
| **Input** | ID Pembangkit (parameter URL); sesi pengguna. |
| **Output** | Halaman detail Pembangkit berisi atribut terfilter per role, mini-peta titik lokasi, metadata sumber/waktu pembaruan, daftar dokumen terizin, dan tombol aksi sesuai role. |
| **Aturan validasi** | `id` wajib bilangan bulat positif; catatan harus ada dan `dihapus_pada IS NULL`. |
| **Aturan bisnis** | BR-501..BR-513, BR-515, BR-519, BR-525. |
| **Penanganan error** | Sesi habis (401) → arahkan ke login. Role tidak berwenang (403) → halaman Akses Ditolak. ID tidak valid / data tidak ada / sudah di-soft-delete (404) → halaman *"Data Pembangkit tidak ditemukan"* dengan tautan kembali ke FR-PBK-001. Kegagalan server (500) → pesan galat ramah pengguna + tombol **Coba lagi**. |
| **Empty state** | Tidak ada dokumen pendukung → tampilkan teks *"Belum ada dokumentasi pendukung"* (dan tombol **Tambah Dokumen** bagi Admin/Petugas berizin). Atribut opsional kosong (`kode_aset`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi`) → tampilkan `"—"`. |
| **Loading state** | Indikator pemuatan pada konten detail (dan pada kanvas mini-peta) saat mengambil data. |
| **Success state** | Seluruh bagian detail, mini-peta, sumber data, waktu pembaruan, dan dokumen tampil utuh sesuai hak akses role. |
| **Failure state** | Halaman menampilkan pesan galat + tombol **Coba lagi** / **Kembali ke Daftar**; tidak menampilkan atribut sebagian dari cache usang. |
| **Edge case** | (1) Admin/Petugas mengakses URL detail Pembangkit yang sudah di-soft-delete → tampil 404 (kecuali melalui tampilan riwayat audit Fase 2 FR-AUD-003). (2) Keterangan lokasi sangat panjang atau multi-baris → terformat rapi tanpa merusak tata letak kartu Bootstrap. (3) Koordinat Pembangkit belum valid (dari impor lama) → mini-peta menampilkan pesan *"Koordinat tidak valid"* alih-alih crash JavaScript. (4) Pengguna mencetak halaman (*print*) → tata letak tetap terbaca rapi [ASUMSI]. |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-PBK-001, FR-PBK-004, FR-PBK-005, FR-PBK-006, FR-VAL-005, FR-VAL-006, FR-VAL-007, FR-MAP-001, FR-MAP-008. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1, §3.3, §4.2, §5, §6.3, §9, §10, §11.1, §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** catatan `PEMBANGKIT` aktif tersedia dengan seluruh atribut PDF §4.2 terisi, **When** Admin membuka halaman detail Pembangkit tersebut, **Then** sistem menampilkan seluruh atribut (nama, kode aset, jenis pembangkit, kabupaten/kota, keterangan lokasi, koordinat, kapasitas terpasang, jumlah unit, tahun operasi, status operasional), mini-peta lokasi, sumber & waktu pembaruan, daftar dokumentasi, serta tombol **Ubah** dan **Hapus**.
2. **Given** catatan `PEMBANGKIT` tidak mengisi atribut opsional (`kode_aset`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi`), **When** halaman detail dibuka, **Then** setiap field opsional kosong ditampilkan sebagai `"—"` tanpa error tampilan.
3. **Given** pengguna ber-role Viewer membuka halaman detail Pembangkit, **When** halaman dirender, **Then** tombol Ubah, Hapus, dan Unggah Dokumen tidak tampil, serta atribut dan dokumen yang dibatasi oleh FR-VAL-006 tidak dikirim dari server.
4. **Given** pengguna membuka URL detail dengan ID Pembangkit yang tidak ada atau sudah di-soft-delete, **When** server memproses permintaan, **Then** sistem mengembalikan status 404 beserta pesan *"Data Pembangkit tidak ditemukan"* dan tautan kembali ke daftar Pembangkit.

---

### FR-PBK-003 — Tambah Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-003 |
| **Nama** | Tambah Pembangkit |
| **Deskripsi** | Menyediakan formulir untuk menambahkan data Pembangkit baru beserta atribut PDF §4.2, penentuan koordinat (input angka atau melalui peta FR-PBK-007), pencatatan sumber data (FR-VAL-005), validasi lengkap, pemeriksaan duplikasi (FR-VAL-004), perhitungan penanda kelengkapan (FR-VAL-007), dan pencatatan audit log (FR-AUD-001). |
| **Tujuan bisnis** | Memungkinkan Admin dan Petugas (sesuai penugasan) menghimpun data pembangkit listrik Aceh secara terstruktur dan tervalidasi sebelum tampil di peta dan laporan (PDF §3.1, §3.2, §6, §10). |
| **Peran pengguna** | Admin; Petugas (sesuai penugasan — definisi penugasan = `[TBD-PBK-7]`, FR-USR-006). Viewer **tidak diizinkan**. |
| **Prasyarat** | Pengguna login sebagai Admin atau Petugas berwenang (FR-AUTH-004); data referensi aktif `KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, dan `STATUS_ASET` tersedia (FR-CFG-004); token anti-CSRF sesi valid [ASUMSI]. |
| **Pemicu** | Pengguna mengklik tombol **Tambah Pembangkit** dari daftar Pembangkit (FR-PBK-001) atau akses cepat Dashboard (FR-DASH-001/002/004). |

**Alur utama**
1. Pengguna membuka halaman formulir **Tambah Pembangkit**.
2. Server memeriksa sesi, role (Admin/Petugas), dan lingkup penugasan Petugas (FR-USR-006, `[TBD-PBK-7]`).
3. Sistem menampilkan formulir dengan seluruh field sesuai Tabel Atribut §6 (field wajib ditandai jelas `*`; dropdown `Jenis Pembangkit`, `Kabupaten/Kota`, dan `Status Operasional` terisi referensi aktif), bagian pemilih koordinat peta (FR-PBK-007), serta field **Sumber data** (FR-VAL-005).
4. Pengguna mengisi atribut wajib (`nama_pembangkit`, `jenis_pembangkit_id`, `kabupaten_kota_id`, `keterangan_lokasi`, `latitude`, `longitude`, `status_aset_id`, serta `sumber_data` sesuai kebijakan FR-VAL-005) dan atribut opsional yang tersedia (`kode_aset`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi`), lalu menekan **Simpan**.
5. Klien menjalankan validasi cepat (kelengkapan & format dasar), menonaktifkan tombol **Simpan** sementara (*loading state*), lalu mengirim permintaan POST ber-token CSRF ke server.
6. Server menjalankan validasi penuh secara atomik:
   - Otorisasi role & lingkup penugasan (FR-AUTH-004, FR-USR-006);
   - Kelengkapan & format atribut + keabsahan ID referensi aktif (FR-VAL-001);
   - Validasi koordinat WGS84 & batas wilayah Aceh (FR-VAL-002);
   - Pemeriksaan duplikasi `kode_aset` aktif, kemiripan nama/wilayah, dan kedekatan koordinat (FR-VAL-004).
7. Jika lolos validasi:
   - Pada MVP (tanpa alur persetujuan aktif): server menyimpan catatan ke `PEMBANGKIT`, mengisi `dibuat_oleh`, `dibuat_pada`, `diubah_oleh`, `diperbarui_pada` otomatis (FR-VAL-005), menghitung `penanda_kelengkapan` (FR-VAL-007), dan mencatat aksi `CREATE` pada `AUDIT_LOG` (FR-AUD-001) dalam satu transaksi atomik (BR-523).
   - Sistem mengarahkan pengguna ke halaman detail Pembangkit baru (FR-PBK-002) dengan notifikasi sukses *"Data Pembangkit berhasil disimpan"* (dan opsi langsung unggah dokumentasi pendukung FR-PBK-006).

**Alur alternatif**
- A1. Terdeteksi kandidat duplikat lunak (nama mirip di kabupaten sama atau koordinat sangat berdekatan, FR-VAL-004) → sistem menampilkan daftar kandidat duplikat pembanding dan meminta konfirmasi eksplisit (atau memblokir, sesuai kebijakan `[TBD]` di FR-VAL-004).
- A2. Koordinat berada di luar batas wajar Aceh (FR-VAL-002) → sistem memblokir atau menampilkan peringatan keras yang perlu ditinjau sesuai kebijakan FR-VAL-002 (`[TBD]`).
- A3. Alur persetujuan Admin (FR-VAL-008, P2) diaktifkan dan pengguna adalah Petugas → sistem menyimpan data sebagai `PERMINTAAN_PERUBAHAN` berstatus `Menunggu Persetujuan`, bukan langsung ke `PEMBANGKIT` aktif, lalu memberi tahu Petugas bahwa pengajuan menunggu persetujuan Admin.
- A4. Pengguna menekan **Batal** → jika formulir sudah diisi sebagian, tampilkan konfirmasi meninggalkan halaman agar data tidak hilang tanpa sengaja [ASUMSI]; lalu kembali ke FR-PBK-001.

**Perilaku sistem yang diharapkan**
- Jika validasi server gagal, formulir dirender ulang dengan seluruh nilai input pengguna tetap dipertahankan (*sticky form*) dan pesan kesalahan spesifik tampil di bawah setiap field terkait (BR-523).
- Pengiriman ganda akibat klik cepat tombol **Simpan** dicegah di sisi klien dan (untuk duplikasi identik) di sisi server.
- Dropdown `Kabupaten/Kota` untuk Petugas dapat dibatasi pada wilayah penugasannya bila FR-USR-006 menerapkan cakupan wilayah (`[TBD-PBK-7]`).

| Field | Isi |
|---|---|
| **Input** | `nama_pembangkit` (wajib), `kode_aset` (opsional), `jenis_pembangkit_id` (wajib), `kabupaten_kota_id` (wajib), `keterangan_lokasi` (wajib [USULAN]), `latitude` & `longitude` (wajib), `kapasitas_terpasang` (opsional), `jumlah_unit` (opsional), `tahun_operasi` (opsional), `status_aset_id` (wajib), `sumber_data` (sesuai FR-VAL-005), token CSRF, konfirmasi duplikat lunak (jika muncul). |
| **Output** | Catatan baru pada `PEMBANGKIT` (atau `PERMINTAAN_PERUBAHAN` bila P2 aktif), entri `AUDIT_LOG`, pengalihan ke FR-PBK-002 + pesan sukses; atau respon validasi galat per field. |
| **Aturan validasi** | Merujuk Tabel Atribut §6 dan FR-VAL-001/002/004: nama tidak kosong; `kode_aset` unik pada Pembangkit aktif bila diisi; `jenis_pembangkit_id`, `kabupaten_kota_id`, `status_aset_id` harus ID aktif; `latitude` ∈ `[-90, 90]`, `longitude` ∈ `[-180, 180]`, bukan `(0,0)`, sesuai FR-VAL-002; `kapasitas_terpasang` numerik ≥ 0 bila diisi; `jumlah_unit` bulat ≥ 1 bila diisi (`[TBD-PBK-3]`); `tahun_operasi` 4 digit dalam rentang valid (`[TBD-PBK-3]`) bila diisi. |
| **Aturan bisnis** | BR-501..BR-510, BR-512, BR-513, BR-516..BR-520, BR-522, BR-523. |
| **Penanganan error** | Sesi habis (401) → arahkan ke login. Viewer/Petugas di luar penugasan (403) → tolak akses. Token CSRF tidak valid (419/403) → minta muat ulang formulir tanpa menyimpan data. Validasi gagal (422) → tampilkan ringkasan & pesan per field, pertahankan seluruh input. Gagal transaksi DB (500) → rollback penuh, tampilkan pesan *"Data gagal disimpan, coba lagi"* tanpa detail teknis DB. |
| **Empty state** | Jika data master wajib (`JENIS_PEMBANGKIT`, `KABUPATEN_KOTA`, atau `STATUS_ASET`) kosong → tampilkan peringatan informatif bahwa referensi belum tersedia dan arahkan Admin ke FR-CFG-004 (tombol Simpan dinonaktifkan). |
| **Loading state** | Tombol **Simpan** berubah menjadi *"Menyimpan..."* dengan spinner dan dinonaktifkan selama permintaan berjalan. |
| **Success state** | Data tersimpan atomik beserta sumber, waktu pembaruan, penanda kelengkapan, dan audit log; pengguna dialihkan ke halaman detail Pembangkit baru dengan toast/alert sukses. |
| **Failure state** | Tidak ada baris baru di `PEMBANGKIT` maupun `AUDIT_LOG`; pesan galat jelas ditampilkan dan seluruh input pengguna pada formulir tetap utuh. |
| **Edge case** | (1) Pengguna mengetik koma desimal (`4,6951`) pada latitude atau kapasitas → ditolak dengan pesan format desimal yang jelas (atau dinormalisasi konsisten sesuai standar locale aplikasi [ASUMSI]). (2) Pengguna menekan Simpan dua kali dengan cepat → tidak terbentuk dua catatan duplikat. (3) `kode_aset` sama dengan Pembangkit yang sudah di-soft-delete → kebijakan pakai ulang kode aset dari data terhapus = `[TBD]` (rekomendasi: boleh dipakai ulang setelah soft-delete, atau blokir jika kode aset PLN permanen). (4) Petugas mencoba memanipulasi `kabupaten_kota_id` di luar wilayah tugas via POST langsung → ditolak server (403). |
| **Dependensi** | FR-AUTH-004, FR-USR-006, FR-CFG-004, FR-PBK-002, FR-PBK-006, FR-PBK-007, FR-VAL-001, FR-VAL-002, FR-VAL-004, FR-VAL-005, FR-VAL-007, FR-VAL-008 (P2), FR-AUD-001. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §3.1, §3.2, §4.2, §4 catatan, §5, §6.1, §6.2, §9, §10, §11.1, §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna login sebagai Admin atau Petugas berwenang dan membuka formulir Tambah Pembangkit, **When** pengguna mengisi seluruh field wajib yang valid (nama, jenis pembangkit, kabupaten/kota, keterangan lokasi, latitude, longitude, status operasional, sumber data) dan menekan **Simpan**, **Then** sistem menyimpan catatan ke `PEMBANGKIT`, mengisi `diperbarui_pada` otomatis, menulis `AUDIT_LOG`, dan mengarahkan ke halaman detail dengan pesan sukses.
2. **Given** pengguna mengirim formulir Tambah Pembangkit dengan `nama_pembangkit` kosong atau `kapasitas_terpasang` bernilai negatif, **When** server memvalidasi input, **Then** penyimpanan ditolak (HTTP 422), tidak ada data masuk ke basis data, pesan galat spesifik tampil di field terkait, dan nilai field lain yang sudah diisi tetap dipertahankan.
3. **Given** telah ada Pembangkit aktif dengan `kode_aset` tertentu, **When** pengguna mencoba menambah Pembangkit baru dengan `kode_aset` yang sama persis, **Then** sistem menolak penyimpanan dengan pesan duplikasi `kode_aset` (FR-VAL-004).
4. **Given** pengguna login sebagai Viewer, **When** pengguna mencoba mengakses URL formulir tambah atau mengirim POST langsung ke endpoint simpan Pembangkit, **Then** server menolak permintaan dengan HTTP 403 dan tidak ada data yang tersimpan.
5. **Given** pengguna mengisi atribut wajib lengkap tetapi mengosongkan atribut opsional penting yang masuk kriteria kelengkapan FR-VAL-007, **When** data berhasil disimpan, **Then** catatan tersimpan dan otomatis diberi penanda kelengkapan sesuai aturan FR-VAL-007.

---

### FR-PBK-004 — Ubah Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-004 |
| **Nama** | Ubah Pembangkit |
| **Deskripsi** | Menyediakan formulir untuk memperbarui atribut, koordinat lokasi, status operasional, dan sumber data Pembangkit yang sudah ada, dengan validasi server penuh, deteksi konflik sunting bersamaan (*optimistic locking*), pembaruan waktu otomatis, evaluasi ulang penanda kelengkapan, dan pencatatan perubahan (nilai lama → nilai baru) pada audit log. |
| **Tujuan bisnis** | Menjaga agar informasi dan posisi Pembangkit pada peta serta laporan selalu akurat dan mutakhir sesuai perkembangan kondisi lapangan (PDF §3.1, §3.2, §6, §10). |
| **Peran pengguna** | Admin; Petugas (sesuai penugasan, `[TBD-PBK-7]`, FR-USR-006). Viewer **tidak diizinkan**. |
| **Prasyarat** | Pengguna login sebagai Admin atau Petugas berwenang (FR-AUTH-004); catatan `PEMBANGKIT` aktif ada; token CSRF valid; referensi `KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, `STATUS_ASET` tersedia. |
| **Pemicu** | Pengguna mengklik tombol **Ubah** pada daftar Pembangkit (FR-PBK-001), halaman detail Pembangkit (FR-PBK-002), atau panel detail peta (FR-MAP-006). |

**Alur utama**
1. Pengguna membuka formulir **Ubah Pembangkit** untuk `id` tertentu.
2. Server memeriksa sesi, role, lingkup penugasan Petugas, dan keberadaan catatan aktif `PEMBANGKIT`.
3. Sistem mengisi seluruh field formulir dengan nilai saat ini (termasuk posisi marker saat ini pada pemilih peta FR-PBK-007) dan menyertakan penanda versi / `diperbarui_pada` awal pada field tersembunyi untuk deteksi konflik (BR-524).
4. Pengguna memodifikasi satu atau lebih atribut (termasuk status operasional atau koordinat) dan memperbarui keterangan **Sumber data** bila diperlukan, lalu menekan **Simpan Perubahan**.
5. Klien menjalankan validasi cepat, mengaktifkan *loading state*, dan mengirim data bersama token CSRF dan `diperbarui_pada` awal ke server.
6. Server memverifikasi otorisasi, memeriksa apakah catatan masih aktif dan belum diubah pengguna lain sejak formulir dibuka (BR-524), lalu menjalankan validasi penuh: FR-VAL-001 (atribut), FR-VAL-002 (koordinat), FR-VAL-004 (duplikasi — mengecualikan ID catatan ini sendiri), serta keabsahan transisi `status_aset` ([state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md)).
7. Jika lolos validasi (pada MVP): server memperbarui `PEMBANGKIT`, mengisi `diubah_oleh` dan `diperbarui_pada` otomatis (FR-VAL-005), menghitung ulang `penanda_kelengkapan` (FR-VAL-007), serta mencatat aksi `UPDATE` lengkap dengan ringkasan nilai lama → nilai baru ke `AUDIT_LOG` (FR-AUD-001) dalam satu transaksi atomik.
8. Sistem mengarahkan kembali ke halaman detail (FR-PBK-002) dengan notifikasi sukses *"Perubahan data Pembangkit berhasil disimpan"*.

**Alur alternatif**
- A1. Terdeteksi konflik edit bersamaan (`diperbarui_pada` di DB lebih baru daripada saat formulir dibuka, BR-524) → penyimpanan ditolak dengan HTTP 409 dan pesan *"Data telah diperbarui pengguna lain; muat ulang data terbaru sebelum menyimpan"* tanpa menimpa perubahan terbaru secara diam-diam.
- A2. Pengguna tidak mengubah nilai satu pun dan menekan Simpan → sistem mendeteksi tidak ada perubahan dan mengembalikan ke halaman detail dengan pesan *"Tidak ada perubahan yang dilakukan"* tanpa menulis entri audit palsu [ASUMSI].
- A3. Nilai `jenis_pembangkit` atau `status_aset` lama sudah dinonaktifkan di FR-CFG-004 → nilai lama tetap tampil terpilih agar tidak hilang tak sengaja, sementara pilihan lain hanya menampilkan opsi aktif [ASUMSI].
- A4. Alur persetujuan Admin (FR-VAL-008, P2) diaktifkan dan pengguna adalah Petugas → perubahan disimpan sebagai `PERMINTAAN_PERUBAHAN` menunggu persetujuan Admin tanpa langsung menimpa data aktif.

**Perilaku sistem yang diharapkan**
- Pemeriksaan duplikasi (FR-VAL-004) selalu mengecualikan ID Pembangkit yang sedang diubah agar tidak memicu duplikasi terhadap dirinya sendiri.
- Pembaruan langsung tercermin pada daftar (FR-PBK-001), detail (FR-PBK-002), Peta WebGIS (FR-MAP-004), Dashboard (FR-DASH-001..003), dan Laporan (FR-RPT-001).
- Gagal validasi atau error DB tidak mengubah catatan asli dan mempertahankan seluruh perubahan yang diketik pengguna di formulir.

| Field | Isi |
|---|---|
| **Input** | ID Pembangkit; seluruh field formulir Pembangkit (Tabel §6); `expected_updated_at` (token versi/waktu pembaruan awal); token CSRF; konfirmasi duplikat lunak (jika ada). |
| **Output** | Pembaruan atomik pada `PEMBANGKIT` (atau `PERMINTAAN_PERUBAHAN` jika P2 aktif), pembaruan `diperbarui_pada` & `penanda_kelengkapan`, entri `AUDIT_LOG` (nilai lama → baru), pengalihan ke FR-PBK-002 + notifikasi sukses. |
| **Aturan validasi** | Sama dengan FR-PBK-003, ditambah: catatan target harus ada dan aktif; pengecekan keunikan `kode_aset` mengecualikan `id` target; `expected_updated_at` cocok dengan `diperbarui_pada` saat ini; transisi status sah sesuai [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md). |
| **Aturan bisnis** | BR-501..BR-510, BR-512, BR-513, BR-516..BR-520, BR-522..BR-524. |
| **Penanganan error** | 401 → login; 403 → akses ditolak; 404 (data baru dihapus) → tampilkan pesan *"Data Pembangkit tidak lagi tersedia"*; 409 (konflik sunting bersamaan) → tampilkan pesan konflik + tautan muat ulang data terbaru; 422 → pesan galat per field dengan input dipertahankan; 500 → rollback atomik + pesan ramah pengguna. |
| **Empty state** | Tidak berlaku untuk form terisi; field opsional yang sebelumnya NULL tampil kosong siap diisi. |
| **Loading state** | Spinner saat memuat nilai awal (bila asinkron) dan tombol **Simpan Perubahan** berstatus *"Menyimpan..."* serta dinonaktifkan saat pengiriman. |
| **Success state** | Perubahan tersimpan atomik, `diperbarui_pada` diperbarui, audit log mencatat nilai lama dan baru, pengguna kembali ke FR-PBK-002 dengan notifikasi sukses. |
| **Failure state** | Catatan di basis data tidak berubah sedikit pun; formulir menampilkan alasan kegagalan dan mempertahankan input pengguna. |
| **Edge case** | (1) Admin menghapus Pembangkit sementara Petugas masih membuka formulir Ubah → saat Petugas menyimpan, server menolak (404) dan tidak menghidupkan kembali catatan terhapus. (2) Pengguna menghapus isi field opsional (mis. mengosongkan `kode_aset` atau `tahun_operasi`) → tersimpan sebagai `NULL` secara sah dan evaluasi ulang `penanda_kelengkapan` berjalan. (3) Perubahan koordinat memindahkan Pembangkit ke kabupaten berbeda dari dropdown `kabupaten_kota_id` → FR-VAL-002 memunculkan peringatan ketidaksesuaian wilayah. |
| **Dependensi** | FR-AUTH-004, FR-USR-006, FR-CFG-004, FR-PBK-002, FR-PBK-007, FR-VAL-001, FR-VAL-002, FR-VAL-004, FR-VAL-005, FR-VAL-007, FR-VAL-008 (P2), FR-AUD-001. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §3.1, §3.2, §4.2, §5, §6.1, §6.2, §9, §10, §11.1, §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../11-diagrams/uml-lain/state-01-status-aset.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna ber-role Admin atau Petugas berwenang membuka formulir Ubah Pembangkit, **When** pengguna mengubah `kapasitas_terpasang` dan `status_aset` ke nilai valid lalu menekan **Simpan Perubahan**, **Then** sistem memperbarui catatan, memperbarui `diperbarui_pada` otomatis, mencatat nilai lama dan baru di `AUDIT_LOG`, dan menampilkan notifikasi sukses di halaman detail.
2. **Given** pengguna A dan pengguna B membuka formulir Ubah untuk Pembangkit yang sama pada waktu bersamaan, **When** pengguna A menyimpan perubahan lebih dulu lalu pengguna B menekan **Simpan Perubahan**, **Then** sistem menolak penyimpanan pengguna B dengan pesan konflik sunting (HTTP 409) dan perubahan pengguna A tetap aman tidak tertimpa.
3. **Given** Pembangkit memiliki `kode_aset` tertentu dan pengguna mengubah atribut lain tanpa mengubah `kode_aset`, **When** formulir disimpan, **Then** pemeriksaan duplikasi (FR-VAL-004) mengecualikan ID Pembangkit tersebut sendiri sehingga penyimpanan berhasil.
4. **Given** pengguna ber-role Viewer mengirim permintaan ubah langsung ke endpoint server, **When** server memproses permintaan, **Then** permintaan ditolak dengan HTTP 403 dan data Pembangkit tidak berubah.

---

### FR-PBK-005 — Hapus Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-005 |
| **Nama** | Hapus Pembangkit |
| **Deskripsi** | Memungkinkan **hanya Admin** menghapus data Pembangkit secara terbatas melalui mekanisme **soft-delete** (`dihapus_pada` diisi [ASUMSI]) setelah konfirmasi eksplisit, sehingga aset tidak lagi muncul di daftar, peta, dashboard, dan laporan namun jejak riwayat dan audit tetap terjaga. |
| **Tujuan bisnis** | Menjalankan kebijakan PDF §9 (*"Hapus permanen: Admin Terbatas, Petugas Tidak disarankan, Viewer Tidak"*) sambil mencegah kehilangan data tidak disengaja dan menjaga keutuhan jejak audit (PDF §10, §11.2). |
| **Peran pengguna** | **Admin saja** (terbatas). Petugas dan Viewer **tidak diizinkan**. |
| **Prasyarat** | Pengguna login sebagai Admin (FR-AUTH-004); catatan `PEMBANGKIT` aktif ada; token CSRF valid. |
| **Pemicu** | Admin mengklik tombol **Hapus** pada baris Pembangkit di FR-PBK-001 atau pada halaman detail FR-PBK-002. |

**Alur utama**
1. Admin mengklik tombol **Hapus** pada satu Pembangkit.
2. Sistem menampilkan dialog konfirmasi eksplisit (modal Bootstrap 5.3) yang menampilkan nama Pembangkit, kode aset (jika ada), kabupaten/kota, jumlah dokumentasi pendukung terkait, peringatan bahwa aset akan dihilangkan dari peta dan laporan, serta kolom alasan penghapusan (opsional atau wajib = `[TBD]`, rekomendasi: wajib diisi minimal 5 karakter untuk jejak audit) dan tombol **Ya, Hapus Pembangkit** / **Batal**.
3. Admin mengonfirmasi penghapusan.
4. Klien mengaktifkan *loading state* dan mengirim permintaan penghapusan beserta token CSRF dan alasan ke server.
5. Server memverifikasi bahwa pengguna adalah Admin (FR-AUTH-004), catatan masih aktif, serta (bila skema resmi PLN kelak memiliki relasi FK ke entitas lain, BR-515) tidak ada relasi aktif yang menghalangi.
6. Dalam satu transaksi atomik, server mengisi `dihapus_pada` (soft-delete) dan `diubah_oleh` pada `PEMBANGKIT`, menandai `DOKUMEN_PENDUKUNG` terkait agar tidak tampil pada antarmuka aktif (tetap disimpan untuk audit [ASUMSI]), dan menulis entri `DELETE` (beserta alasan dan ringkasan aset) pada `AUDIT_LOG` (FR-AUD-001).
7. Sistem mengarahkan Admin ke daftar Pembangkit (FR-PBK-001) dengan notifikasi sukses *"Data Pembangkit berhasil dihapus"*.

**Alur alternatif**
- A1. Admin mengklik **Batal** atau menutup dialog → tidak ada permintaan dikirim; data Pembangkit tetap utuh.
- A2. Bila format resmi PLN di masa depan menetapkan relasi Pembangkit ke entitas lain (mis. GI atau jaringan, `[TBD]`) dan relasi masih aktif → server menolak penghapusan (HTTP 409) dengan daftar relasi yang masih merujuk agar integritas data terjaga.
- A3. Pembangkit sudah terhapus oleh Admin lain sesaat sebelumnya → server mengembalikan informasi bahwa data sudah tidak tersedia dan menyegarkan daftar tanpa error sistem.

**Perilaku sistem yang diharapkan**
- Tidak pernah melakukan `DELETE` fisik SQL dari antarmuka web (BR-515); pembersihan fisik (jika suatu saat dibutuhkan) hanya dilakukan di luar aplikasi oleh administrator server sesuai kebijakan retensi.
- Tombol **Hapus** sama sekali tidak dirender untuk Petugas dan Viewer, dan endpoint hapus menolak permintaan dari Petugas/Viewer dengan HTTP 403.
- Setelah soft-delete, Pembangkit langsung hilang dari FR-PBK-001, FR-PBK-002, FR-MAP-004, FR-MAP-008, FR-DASH-001..003, dan FR-RPT-001.

| Field | Isi |
|---|---|
| **Input** | ID Pembangkit; alasan penghapusan (wajib/opsional = `[TBD]`); konfirmasi eksplisit Admin; token CSRF. |
| **Output** | Status soft-delete tersimpan pada `PEMBANGKIT`, entri `AUDIT_LOG`, pengalihan ke FR-PBK-001 + notifikasi sukses. |
| **Aturan validasi** | Pengguna wajib ber-role Admin; ID valid & masih aktif (`dihapus_pada IS NULL`); token CSRF valid; alasan memenuhi panjang minimum bila diwajibkan. |
| **Aturan bisnis** | BR-513, BR-514, BR-515, BR-516, BR-523. |
| **Penanganan error** | 401 → login; 403 (Petugas/Viewer) → tolak akses tanpa mengubah data; 404 → tampilkan pesan *"Data Pembangkit sudah dihapus atau tidak ditemukan"*; 409 (jika ada relasi pemblokir di masa depan) → tampilkan daftar relasi; 500 → rollback penuh + pesan *"Data gagal dihapus, coba lagi"*. |
| **Empty state** | Tidak berlaku (aksi pada catatan spesifik). Jika Pembangkit yang dihapus adalah satu-satunya data, daftar FR-PBK-001 menampilkan *empty state* kosong. |
| **Loading state** | Tombol **Ya, Hapus Pembangkit** menampilkan spinner *"Menghapus..."* dan dinonaktifkan bersama tombol Batal selama permintaan diproses. |
| **Success state** | Pembangkit di-soft-delete, hilang dari daftar/peta/dashboard/laporan, tercatat di audit log, dan Admin menerima notifikasi sukses. |
| **Failure state** | Pembangkit tetap aktif seperti semula, modal menampilkan pesan galat, dan tidak ada entri audit palsu. |
| **Edge case** | (1) Petugas mencoba memanggil URL/endpoint hapus secara langsung → ditolak HTTP 403 dan percobaan akses ilegal dapat dicatat pada log keamanan [ASUMSI]. (2) Pembangkit memiliki 5 file dokumentasi pendukung → file tidak dihapus fisik agar riwayat audit tetap utuh, namun URL unduh dokumen untuk aset terhapus diblokir bagi pengguna biasa. (3) Admin menghapus satu Pembangkit sementara Viewer sedang membuka Peta WebGIS → saat Viewer mengklik marker lama, FR-MAP-006 menampilkan pesan data tidak lagi tersedia. |
| **Dependensi** | FR-AUTH-004, FR-PBK-001, FR-PBK-002, FR-PBK-006, FR-MAP-004, FR-DASH-001..003, FR-RPT-001, FR-AUD-001. |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §3.1, §9 (Hapus permanen: Admin Terbatas / Petugas Tidak disarankan / Viewer Tidak), §11.2 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna login sebagai Admin dan melihat sebuah Pembangkit aktif, **When** Admin menekan **Hapus** dan mengonfirmasi pada dialog konfirmasi, **Then** sistem menandai `dihapus_pada` (soft-delete) pada `PEMBANGKIT`, mencatat entri `DELETE` di `AUDIT_LOG`, menghilangkan Pembangkit dari daftar dan Peta WebGIS, serta menampilkan notifikasi sukses.
2. **Given** dialog konfirmasi Hapus sedang terbuka, **When** Admin menekan **Batal**, **Then** dialog tertutup dan catatan Pembangkit tetap aktif tanpa perubahan di basis data maupun audit log.
3. **Given** pengguna login sebagai Petugas atau Viewer, **When** pengguna membuka daftar/detail Pembangkit atau mengirim permintaan hapus langsung ke server, **Then** tombol Hapus tidak tampil dan permintaan langsung ditolak dengan HTTP 403.
4. **Given** sebuah Pembangkit telah di-soft-delete, **When** Admin memeriksa basis data/jejak audit, **Then** baris catatan masih tersimpan dengan nilai `dihapus_pada` terisi dan entri penghapusan tercatat pada `AUDIT_LOG`.

---

### FR-PBK-006 — Dokumentasi pendukung Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-006 |
| **Nama** | Dokumentasi pendukung Pembangkit |
| **Deskripsi** | Memungkinkan Admin dan Petugas (jika diizinkan) mengunggah, memberi keterangan, mengatur status visibilitas, serta menghapus berkas dokumentasi pendukung Pembangkit (foto lokasi, dokumen teknis, dll.) pada entitas `DOKUMEN_PENDUKUNG`, serta memungkinkan seluruh role melihat/mengunduh dokumen yang diizinkan secara aman melalui endpoint terotorisasi. |
| **Tujuan bisnis** | Melengkapi profil aset Pembangkit dengan bukti visual dan dokumen referensi (PDF §4.2 *"dokumentasi pendukung"*) sembari melindungi dokumen sensitif dari akses tidak sah (PDF §10 *"Membatasi akses terhadap dokumen atau atribut yang tidak boleh dipublikasikan"*). |
| **Peran pengguna** | Unggah/ubah visibilitas/hapus: Admin; Petugas (*"jika diizinkan"*, PDF §3.2; kebijakan izin unggah/hapus Petugas = `[TBD]`). Lihat/unduh: Admin, Petugas; Viewer **hanya untuk dokumen berstatus diizinkan untuk Viewer** (FR-VAL-006). |
| **Prasyarat** | Catatan `PEMBANGKIT` aktif ada; pengguna terotorisasi (FR-AUTH-004/005); direktori penyimpanan berkas non-publik di server tersedia dan dapat ditulis [ASUMSI]; kebijakan tipe & ukuran berkas (`[TBD-PBK-5]`) serta visibilitas (FR-VAL-006) ditetapkan. |
| **Pemicu** | Pengguna mengklik **Unggah Dokumentasi** atau **Hapus Dokumen** pada halaman detail/ubah Pembangkit (FR-PBK-002/004), atau mengklik **Lihat/Unduh** pada item dokumen di FR-PBK-002 atau panel peta FR-MAP-006. |

**Alur utama**
1. **Unggah dokumen (Admin / Petugas berizin):**
   1. Pengguna membuka bagian **Dokumentasi Pendukung** pada detail Pembangkit (FR-PBK-002) lalu memilih berkas dari perangkat, mengisi judul/keterangan singkat, serta memilih tingkat visibilitas (*Internal Admin & Petugas* [default aman ASUMSI] atau *Diizinkan untuk Viewer*, mengikuti FR-VAL-006).
   2. Klien memeriksa ekstensi dan batas ukuran berkas di browser (umpan balik cepat) lalu mengirim unggahan multipart ber-token CSRF dengan *loading state* / indikator progres.
   3. Server memverifikasi sesi, role, izin unggah Petugas, keberadaan Pembangkit aktif, batas jumlah dokumen per aset, ekstensi & tipe MIME asli berkas (*magic bytes*, bukan hanya nama ekstensi [ASUMSI]), serta ukuran maksimum (`[TBD-PBK-5]`).
   4. Server memberi nama berkas acak aman (mencegah *path traversal* & eksekusi skrip [ASUMSI]), menyimpan berkas di luar direktori publik web (*webroot*), menyimpan metadata pada `DOKUMEN_PENDUKUNG` (`diunggah_oleh`, `diunggah_pada`, `visibilitas`), memperbarui `diperbarui_pada` aset, dan mencatat aksi pada `AUDIT_LOG` (FR-AUD-001).
   5. Daftar dokumentasi diperbarui menampilkan item baru dengan pesan sukses.
2. **Lihat / Unduh dokumen (semua role berizin):**
   1. Pengguna mengklik **Lihat** (pratinjau gambar/PDF jika didukung browser) atau **Unduh** pada dokumen.
   2. Permintaan selalu melalui skrip PHP terotorisasi (bukan tautan file statis langsung!), yang memeriksa sesi, role, status aktif aset & dokumen, serta aturan visibilitas FR-VAL-006.
   3. Jika sah, server mengalirkan berkas dengan header `Content-Type` dan `Content-Disposition` aman (`X-Content-Type-Options: nosniff` [ASUMSI]).
3. **Hapus dokumen (Admin / Petugas berizin):**
   1. Pengguna mengklik **Hapus** pada satu dokumen dan mengonfirmasi dialog.
   2. Server menandai dokumen terhapus (soft-delete [ASUMSI]) dan mencatatnya pada `AUDIT_LOG`.

**Alur alternatif**
- A1. Pengguna ber-role Viewer mengakses halaman detail → hanya melihat daftar dokumen yang ditandai diizinkan untuk Viewer; tombol Unggah dan Hapus tidak dirender.
- A2. Viewer menyalin URL endpoint unduh dokumen internal dan membukanya langsung → server menolak dengan HTTP 403 (BR-525).
- A3. Tipe berkas tidak masuk daftar putih (mis. `.php`, `.exe`, `.html`) atau ukuran melebihi batas → ditolak sebelum disimpan dengan pesan validasi spesifik.

**Perilaku sistem yang diharapkan**
- Berkas dokumentasi tidak pernah dapat diakses langsung via URL statis tanpa melewati otorisasi PHP (BR-709, FR-VAL-006) [ASUMSI].
- Default visibilitas saat mengunggah dokumen baru adalah **Internal (tidak tampil ke Viewer)** agar dokumen sensitif tidak bocor secara tidak sengaja [ASUMSI].
- Jika penyimpanan file ke disk berhasil tetapi penulisan metadata ke MySQL gagal, server menghapus file yatim tersebut (konsistensi atomik [ASUMSI]).

| Field | Isi |
|---|---|
| **Input** | ID Pembangkit; berkas unggahan (multipart); judul/keterangan dokumen; status visibilitas (`internal` / `viewer_allowed`); ID dokumen (untuk lihat/unduh/hapus); token CSRF. |
| **Output** | Metadata tersimpan pada `DOKUMEN_PENDUKUNG`, berkas tersimpan aman di server, entri `AUDIT_LOG`, daftar dokumen terbarui; atau aliran berkas (*stream*) untuk aksi lihat/unduh. |
| **Aturan validasi** | Daftar putih ekstensi & MIME (rekomendasi `[TBD-PBK-5]`: `.jpg`, `.jpeg`, `.png`, `.pdf`); ukuran maks per berkas (`[TBD-PBK-5]`, rekomendasi 5–10 MB); batas jumlah berkas per Pembangkit (`[TBD-PBK-5]`, rekomendasi 10); judul/keterangan di-sanitasi & panjang maks `[TBD]`; visibilitas hanya dari nilai valid. |
| **Aturan bisnis** | BR-511, BR-512, BR-513, BR-516, BR-523, BR-525. |
| **Penanganan error** | 401 → login; 403 (Viewer mencoba unggah/hapus atau unduh dokumen internal; Petugas tidak diizinkan) → tolak akses; 413 (ukuran berkas terlalu besar) / 422 (tipe tidak didukung) → tampilkan pesan jelas dengan daftar format & ukuran diizinkan; 404 (berkas tidak ditemukan di storage) → pesan *"Berkas dokumentasi tidak tersedia"*; 500 → batal unggah bersih + pesan coba lagi. |
| **Empty state** | Belum ada dokumentasi yang tersedia/diizinkan → tampilkan teks *"Belum ada dokumentasi pendukung"* (disertai tombol **Unggah Dokumentasi** bagi Admin/Petugas berizin). |
| **Loading state** | Bar progres / spinner unggah saat pengiriman berkas berlangsung; tombol Unggah dan Hapus dinonaktifkan sementara. |
| **Success state** | Dokumen baru muncul pada daftar lengkap dengan nama/judul, tipe, ukuran, tanggal unggah, dan badge visibilitas (untuk Admin/Petugas); aksi unduh berhasil mengunduh berkas utuh. |
| **Failure state** | Tidak ada berkas rusak/yatim atau baris metadata parsial tersimpan; pesan alasan kegagalan tampil jelas. |
| **Edge case** | (1) Berkas berbahaya disamarkan berekstensi `.jpg` (mis. file PHP diganti nama) → ditolak oleh pemeriksaan MIME/isi berkas (*finfo* PHP) dan penyimpanan di luar webroot [ASUMSI]. (2) Nama berkas asli mengandung karakter khusus atau sangat panjang → disanitasi untuk tampilan dan nama fisik di disk selalu memakai UUID/hash acak. (3) Koneksi terputus di tengah unggahan → server tidak menyimpan berkas parsial. (4) Aset Pembangkit induk di-soft-delete → seluruh endpoint unduh dokumennya juga diblokir bagi pengguna biasa. |
| **Dependensi** | FR-AUTH-004, FR-PBK-002, FR-PBK-004, FR-PBK-005, FR-VAL-005, FR-VAL-006, FR-AUD-001, FR-MAP-006. |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §3.2 (dokumentasi jika diizinkan), §4.2 (dokumentasi pendukung), §10 (batasi akses dokumen tidak dipublikasikan), §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna login sebagai Admin atau Petugas berizin pada halaman detail Pembangkit, **When** pengguna mengunggah berkas PDF/gambar valid dalam batas ukuran (`[TBD-PBK-5]`) dengan visibilitas *Internal*, **Then** berkas disimpan aman di luar webroot, metadata tercatat pada `DOKUMEN_PENDUKUNG`, aksi dicatat di `AUDIT_LOG`, dan dokumen tampil di daftar.
2. **Given** dokumen diunggah dengan visibilitas *Internal* (tidak diizinkan untuk Viewer), **When** pengguna ber-role Viewer membuka halaman detail Pembangkit atau memanggil endpoint unduh dokumen tersebut secara langsung, **Then** dokumen tidak tampil di daftar Viewer dan permintaan unduh langsung ditolak server dengan HTTP 403.
3. **Given** dokumen ditandai *Diizinkan untuk Viewer*, **When** Viewer membuka halaman detail atau panel peta (FR-MAP-006) dan mengklik **Unduh**, **Then** berkas berhasil diunduh secara utuh melalui endpoint terotorisasi.
4. **Given** Admin/Petugas mencoba mengunggah berkas berekstensi `.php`/`.exe` atau berukuran melebihi batas maksimum, **When** server memvalidasi berkas, **Then** unggahan ditolak dengan pesan validasi spesifik dan tidak ada berkas yang tersimpan di disk maupun basis data.

---

### FR-PBK-007 — Penentuan koordinat melalui peta

| Field | Isi |
|---|---|
| **Feature ID** | FR-PBK-007 |
| **Nama** | Penentuan koordinat melalui peta |
| **Deskripsi** | Menyediakan komponen pemilih lokasi berbasis peta interaktif Leaflet.js (OpenStreetMap + batas administrasi Aceh) di dalam formulir Tambah (FR-PBK-003) dan Ubah Pembangkit (FR-PBK-004) yang tersinkron dua arah dengan field angka `latitude` dan `longitude`, guna membantu verifikasi visual posisi titik Pembangkit. |
| **Tujuan bisnis** | Memastikan koordinat lokasi Pembangkit akurat secara geografis dan berada pada lokasi aset yang benar di wilayah Aceh (PDF §4 catatan *"koordinat GI dan Pembangkit harus berasal dari data yang dapat diverifikasi"*, §10). |
| **Peran pengguna** | Admin; Petugas (sesuai penugasan, mengikuti hak FR-PBK-003/004). Viewer **tidak diizinkan**. |
| **Prasyarat** | Pengguna berada pada formulir Tambah (FR-PBK-003) atau Ubah Pembangkit (FR-PBK-004); Leaflet.js & peta dasar OpenStreetMap (FR-MAP-001) serta layer batas wilayah Aceh (FR-MAP-002) tersedia. |
| **Pemicu** | Pengguna membuka formulir Tambah/Ubah Pembangkit, mengklik titik pada peta pemilih, menggeser (*drag*) marker, atau mengetik koordinat pada input `latitude`/`longitude`. |

**Alur utama**
1. Formulir Tambah/Ubah Pembangkit merender kanvas peta pemilih Leaflet.js (peta dasar OpenStreetMap + overlay tipis batas administrasi Aceh, FR-MAP-002) di sebelah/bawah input `latitude` dan `longitude`.
2. Pada mode **Tambah**: peta berpusat pada wilayah Aceh (sesuai konfigurasi FR-CFG-003) tanpa marker awal hingga koordinat diisi atau peta diklik. Pada mode **Ubah**: marker langsung ditempatkan pada koordinat tersimpan saat ini dan peta dipusatkan ke titik tersebut.
3. **Sinkronisasi Peta → Input:** pengguna mengklik lokasi pada peta (atau menyeret marker yang sudah ada ke posisi baru) → sistem memperbarui nilai input `latitude` dan `longitude` secara instan (derajat desimal WGS84, jumlah digit desimal presisi = `[TBD]`, rekomendasi 6 angka di belakang koma ≈ 0,11 m).
4. **Sinkronisasi Input → Peta:** pengguna mengetik/menempel (*paste*) nilai numerik valid pada field `latitude` dan `longitude` (mis. dari data survei GPS/PLN resmi) → marker otomatis berpindah dan peta memusatkan tampilan ke koordinat tersebut.
5. Sistem menjalankan pratinjau pemeriksaan lokasi cepat (FR-VAL-002): jika titik berada di luar batas wilayah Provinsi Aceh atau tidak cocok dengan `kabupaten_kota_id` yang dipilih di formulir, sistem menampilkan banner peringatan visual di atas/bawah peta.
6. Saat formulir disimpan (FR-PBK-003/004), nilai `latitude` dan `longitude` tetap divalidasi ulang secara penuh di sisi server (FR-VAL-002).

**Alur alternatif**
- A1. Pengguna memilih Kabupaten/Kota pada dropdown formulir saat koordinat masih kosong → peta pemilih otomatis menggeser/zoom ke batas wilayah kabupaten/kota tersebut untuk memudahkan penentuan titik [ASUMSI].
- A2. Layanan tile OpenStreetMap sedang tidak terjangkau → pengguna tetap dapat mengetik angka `latitude` dan `longitude` resmi secara manual pada field formulir dan menyimpannya; layer batas administrasi GeoJSON tetap tampil sebagai referensi spasial.
- A3. Pengguna mengklik tombol **Reset koordinat** (mode Tambah) atau **Kembalikan ke koordinat semula** (mode Ubah) → marker dan field angka kembali ke kondisi awal.

**Perilaku sistem yang diharapkan**
- Pemilih peta menjadi alat bantu verifikasi visual dan penentuan lokasi, namun **tidak** menggantikan validasi koordinat server-side (FR-VAL-002) maupun kewajiban mencatat sumber data koordinat (FR-VAL-005).
- Tidak terjadi *infinite loop* antara event ubah input teks dan event geser marker.
- Responsif di layar kecil dengan tombol kunci/buka interaksi atau kontrol zoom yang nyaman agar tidak mengganggu gulir halaman [ASUMSI].

| Field | Isi |
|---|---|
| **Input** | Klik/seret marker pada peta Leaflet; input teks numerik `latitude` dan `longitude`; pilihan `kabupaten_kota_id` di formulir induk. |
| **Output** | Posisi marker visual pada peta pemilih, nilai terformat pada input `latitude` & `longitude`, serta indikator peringatan bila koordinat di luar batas Aceh atau tidak selaras dengan kabupaten/kota terpilih. |
| **Aturan validasi** | Nilai numerik valid WGS84 (`latitude` ∈ `[-90, 90]`, `longitude` ∈ `[-180, 180]`), bukan `(0,0)`; presisi tampilan desimal = `[TBD]` (rekomendasi 6 desimal); pemeriksaan cakupan wilayah Aceh mengikuti FR-VAL-002. |
| **Aturan bisnis** | BR-507, BR-508, BR-513, BR-522. |
| **Penanganan error** | Input teks non-numerik atau di luar rentang `-90..90` / `-180..180` → marker tidak dipindahkan ke posisi rusak dan pesan validasi muncul di bawah field input. Tile OSM gagal dimuat → peringatan ringan pada peta pemilih sementara input manual tetap berfungsi penuh. |
| **Empty state** | Pada mode Tambah sebelum titik dipilih: peta menampilkan wilayah Aceh dengan petunjuk *"Klik pada peta atau masukkan latitude & longitude dari sumber resmi"*. |
| **Loading state** | Indikator pemuatan ringan pada kanvas peta pemilih saat inisialisasi Leaflet dan overlay batas wilayah. |
| **Success state** | Marker pada peta dan angka `latitude`/`longitude` di formulir selalu tersinkron akurat dan siap disimpan. |
| **Failure state** | Jika komponen peta gagal diinisialisasi → tampilkan pesan *"Peta pemilih gagal dimuat; Anda tetap dapat memasukkan koordinat secara manual"* tanpa memblokir pengiriman formulir. |
| **Edge case** | (1) Pengguna menempel (*paste*) pasangan koordinat sekaligus (mis. `5.548290, 95.323753`) → sistem dapat menolak dengan panduan per field atau memisahkan otomatis jika fitur bantuan parsing diaktifkan [ASUMSI]. (2) Pengguna meletakkan titik di lautan/di luar poligon Aceh → peringatan visual langsung muncul. (3) Formulir berada di dalam tab/modal tersembunyi saat dimuat → pemanggilan `invalidateSize` memastikan peta tidak tampil abu-abu sebagian [ASUMSI]. (4) Pembangkit terletak di pulau kecil Aceh (Sabang/Simeulue) → poligon `MultiPolygon` Aceh mencakup seluruh pulau agar tidak menimbulkan peringatan keliru. |
| **Dependensi** | FR-AUTH-004, FR-PBK-003, FR-PBK-004, FR-MAP-001, FR-MAP-002, FR-CFG-003, FR-VAL-002, FR-VAL-005. |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §2 (Leaflet.js, OpenStreetMap), §4 catatan (koordinat terverifikasi), §4.2, §5, §10 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** Admin atau Petugas membuka formulir Tambah Pembangkit, **When** pengguna mengklik sebuah titik di wilayah Aceh pada peta pemilih, **Then** marker muncul tepat di titik klik dan field `latitude` serta `longitude` langsung terisi koordinat WGS84 yang sesuai.
2. **Given** pengguna berada pada formulir Tambah atau Ubah Pembangkit, **When** pengguna mengetik koordinat valid pada field `latitude` dan `longitude`, **Then** marker pada peta berpindah ke koordinat tersebut dan peta memusatkan tampilan ke lokasi marker.
3. **Given** pengguna meletakkan marker atau memasukkan koordinat di luar batas wilayah Provinsi Aceh, **When** koordinat diperbarui, **Then** sistem menampilkan peringatan visual bahwa koordinat berada di luar cakupan wilayah Aceh (merujuk FR-VAL-002).
4. **Given** layanan tile OpenStreetMap gagal dimuat pada browser pengguna, **When** pengguna memasukkan `latitude` dan `longitude` valid secara manual pada formulir, **Then** formulir tetap dapat diisi dan dikirim untuk divalidasi di server tanpa terblokir oleh kegagalan peta dasar.
