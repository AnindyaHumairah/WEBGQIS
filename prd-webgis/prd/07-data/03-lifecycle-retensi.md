# 03 — Siklus Hidup Data, Kebijakan Penghapusan, Retensi, dan Konsistensi

Dokumen ini mendefinisikan siklus hidup (*lifecycle*) data utama **ACEH POWER MAP**, kebijakan *soft delete* vs *hard delete* (merujuk PDF §9), kebijakan retensi & pengarsipan (**[TBD]**), serta aturan konsistensi dan konkurensi data untuk menjaga keandalan informasi kelistrikan PT PLN (Persero) UID Aceh.

---

## 1. Siklus Hidup Data (*Data Lifecycle*)

### 1.1 Data Aset Infrastruktur (`GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI`)

```text
[1. Pengumpulan & Impor/Input]
        │  (Admin atau Petugas sesuai tugas; sumber resmi dicatat - FR-VAL-005)
        ▼
[2. Validasi Sistem] ──── Gagal (format/koordinat/geometri/duplikasi) ──► Ditolak & diperbaiki
        │  Lolos (FR-VAL-001..004)
        ▼
  ┌── [Opsional P2 / TBD - FR-VAL-008: Persetujuan Admin untuk perubahan Petugas] ──┐
  │   Menunggu Pemeriksaan ──► Ditolak (kembali ke Petugas) / Disetujui Admin       │
  └──────────────────────────────────────┬──────────────────────────────────────────┘
                                         ▼
[3. Aktif & Ditampilkan]  ◄──►  [4. Pembaruan Berkala]
  - Tampil di Peta WebGIS, Daftar,       - Ubah atribut/lokasi/geometri/dokumen
    Dashboard, Laporan (sesuai izin)     - Update diperbarui_pada + AUDIT_LOG
  - Penanda "Belum Lengkap" (FR-VAL-007) - Status operasional bisa berubah
    bila atribut opsional inti kosong      (mis. Konstruksi -> Beroperasi -> Non-operasi)
        │
        │  (Aset dinonaktifkan/salah entri — Admin terbatas)
        ▼
[5. Diarsipkan / Soft Deleted (dihapus_pada IS NOT NULL)]  [REKOMENDASI / TBD]
  - Disembunyikan dari peta, daftar aktif, dashboard, & laporan operasional
  - Tetap dapat dipulihkan (restore) oleh Admin dan terlacak di AUDIT_LOG
        │
        │  (Sangat terbatas: duplikat uji/salah input tanpa relasi aktif — Admin)
        ▼
[6. Penghapusan Permanen / Purge]  [TBD — PDF §9: "Terbatas / Tidak disarankan"]
```

### 1.2 Siklus Hidup Entitas Lainnya

| Kelompok Entitas | Pembuatan | Pembaruan | Penghentian / Nonaktif | Penghapusan Permanen | Status |
|---|---|---|---|---|---|
| **Pengguna (`PENGGUNA`)** | Dibuat oleh **Admin** (`FR-USR-002`); status awal `aktif = TRUE` | Ubah profil, role, penugasan, atau reset sandi oleh **Admin** (`FR-USR-003/005/006`) | **Dinonaktifkan** (`aktif = FALSE`, `FR-USR-004`); sesi aktif segera dicabut | **Tidak direkomendasikan / Dilarang** jika sudah memiliki riwayat di `AUDIT_LOG` agar jejak siapa-mengubah-apa tetap utuh | **[TERKONFIRMASI]** (nonaktif: PDF §8; larangan hapus: **[ASUMSI]**) |
| **Audit Log (`AUDIT_LOG`)** | Ditulis otomatis sistem pada setiap mutasi data/aktivitas (`FR-AUD-001`) | **Tidak pernah diubah** (*immutable / append-only*) | Diarsipkan (*cold archive*) sesuai masa retensi yang ditetapkan PLN **[TBD]** | Tidak boleh dihapus dari UI aplikasi; pembersihan hanya via kebijakan arsip server resmi PLN **[TBD]** | **[ASUMSI]** / **[TBD]** |
| **Dokumen Pendukung (`DOKUMEN_PENDUKUNG`)** | Diunggah Admin / Petugas (*jika diizinkan*, PDF §3.2) saat tambah/ubah aset | Ubah visibilitas Viewer (`boleh_ditampilkan_viewer`) atau ganti berkas | Mengikuti status arsip aset induk; atau dilepas (*unlink*) oleh Admin/Petugas berwenang | Berkas fisik di *storage* dibersihkan hanya setelah melewati masa tunggu/konfirmasi arsip atau saat dokumen eksplisit dihapus oleh Admin **[ASUMSI]** | **[USULAN]** / **[TBD]** |
| **Master Kategori (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`)** | Diisi awal + ditambah Admin (`FR-CFG-004`) | Ubah label oleh Admin (tercatat di `AUDIT_LOG`) | **Dinonaktifkan** (`aktif = FALSE` **[ASUMSI]**) agar tidak muncul di formulir baru namun data historis tetap valid | Hanya boleh dihapus permanen jika **0 aset** (aktif maupun arsip) merujuk ke kategori tersebut | **[ASUMSI]** |
| **Konfigurasi (`PENGATURAN`)** | Diisi nilai default sistem saat instalasi | Diubah Admin lewat halaman Konfigurasi Sistem (`FR-CFG-001`…`006`); perubahan dicatat di `AUDIT_LOG` | Dikembalikan ke nilai default jika diperlukan | Tidak dihapus; kunci berada dalam *allowlist* sistem | **[ASUMSI]** |

---

## 2. Kebijakan *Soft Delete* vs *Hard Delete* `[TBD]`

### 2.1 Dasar dari Dokumen Sumber (PDF §9)

Matriks hak akses pada PDF §9 menetapkan:
- **Admin:** Hapus permanen = **Terbatas** **[USULAN / TBD]**
- **Petugas:** Hapus permanen = **Tidak disarankan** **[USULAN / TBD]**
- **Viewer:** Hapus permanen = **Tidak** **[TERKONFIRMASI]**

### 2.2 Status & Alasan `[TBD]`

Kebijakan final mekanisme penghapusan berstatus **[TBD]** karena PDF §9 menandai matriks hak akses sebagai *rancangan awal* dan belum merinci batas operasional *"Terbatas"* bagi Admin (apakah semua penghapusan menjadi *soft delete*, siapa yang berwenang memulihkan, dan syarat apa yang membolehkan *hard delete*).

### 2.3 Rekomendasi PRD `[USULAN]`

1. **Jadikan *Soft Delete* (Arsip) sebagai perilaku standar untuk ketiga entitas aset (`GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI`):**
   - Pada `erd-01-utama.mmd`, kolom `dihapus_pada` (`DATETIME NULL`) sudah dimodelkan pada `GARDU_INDUK` dengan keterangan `"soft delete - TBD"`. **Rekomendasi:** terapkan kolom `dihapus_pada` secara seragam pada **`PEMBANGKIT`** dan **`TRANSMISI`** juga **[ASUMSI]** agar perilaku arsip, pemulihan (*restore*), dan filter query konsisten di seluruh modul aset.
   - Data dengan `dihapus_pada IS NOT NULL` tidak muncul pada Peta WebGIS, daftar utama, Dashboard, maupun Laporan operasional, tetapi tetap tersedia di tampilan *Arsip* khusus Admin.
2. **Batasi *Hard Delete* (Hapus Permanen) secara ketat — khusus Admin:**
   - **Petugas dan Viewer** tidak pernah diberi akses *hard delete* (selaras PDF §9).
   - **Admin** hanya dapat melakukan *hard delete* terhadap data yang: (a) sudah berstatus arsip (*soft deleted*) atau teridentifikasi sebagai entri duplikat/data uji, (b) **tidak sedang direferensikan** oleh entitas lain (mis. GI tidak menjadi asal/tujuan jalur Transmisi), dan (c) melewati modal konfirmasi ganda (mengetik ulang nama/kode aset) serta dicatat lengkap pada `AUDIT_LOG`.
3. **Bedakan "Aset Tidak Beroperasi" dengan "Hapus Data":**
   - Jika suatu Gardu Induk, Pembangkit, atau jalur Transmisi di lapangan berhenti beroperasi atau dibongkar (*decommissioned*), **jangan dihapus**, melainkan ubah `status_id` pada `STATUS_ASET` (mis. *Tidak Beroperasi* — nilai final **[TBD]**) agar histori kelistrikan Aceh tetap tercatat **[ASUMSI]**.

---

## 3. Kebijakan Retensi, Pengarsipan, dan Cadangan (*Backup*) `[TBD]`

PDF sumber belum menentukan lama penyimpanan (*retention period*) maupun jadwal pencadangan data, sehingga seluruh parameter durasi berikut berstatus **[TBD]** disertai rekomendasi awal untuk disepakati bersama tim TI PT PLN (Persero) UID Aceh:

| Jenis Data | Status | Alasan Belum Ditentukan | Rekomendasi Awal PRD |
|---|---|---|---|
| **Data Aset Aktif & Historis (status non-operasi)** | **[TBD]** | Menunggu kebijakan tata kelola aset & arsip PLN UID Aceh | Disimpan **permanen** selama aplikasi beroperasi (tanpa penghapusan otomatis). |
| **Data Aset Diarsipkan (*Soft Deleted*)** | **[TBD]** | Menunggu keputusan masa tunggu sebelum pembersihan data salah entri | Disimpan minimal **1 tahun** (atau permanen) di tabel arsip; tidak ada *auto-purge* tanpa persetujuan eksplisit Admin. |
| **Catatan Audit (`AUDIT_LOG`)** | **[TBD]** | Menunggu standar audit internal TI PLN | Simpan aktif di database operasional minimal **2–5 tahun**, lalu ekspor ke arsip *cold storage* terenkripsi sebelum pemangkasan tabel. |
| **Dokumen Pendukung (`DOKUMEN_PENDUKUNG`)** | **[TBD]** | Bergantung pada kapasitas server & klasifikasi dokumen PLN | Mengikuti masa retensi aset induk; berkas yang dilepas (*unlinked*) dibersihkan secara berkala (mis. setelah 30 hari masa tenggang) lewat skrip pemeliharaan server. |
| **Cadangan (*Backup*) MySQL & Berkas Spasial/Dokumen** | **[TBD]** | Pengaturan infrastruktur server dikelola administrator server (PDF §8) | Cadangan otomatis harian (*daily incremental*) dan mingguan (*full backup*) mencakup basis data MySQL + direktori berkas `DOKUMEN_PENDUKUNG`, dengan uji pemulihan (*restore drill*) berkala. |

---

## 4. Aturan Konsistensi dan Integritas Data

Aturan berikut wajib ditegakkan di lapisan basis data MySQL (*constraints*) dan lapisan aplikasi PHP Native untuk mencegah data rusak, yatim (*orphan*), atau saling menimpa (`FR-VAL-001`…`007`).

### 4.1 Integritas Referensial Gardu Induk Asal & Tujuan (`TRANSMISI` ↔ `GARDU_INDUK`)

1. **Eksistensi & Status Aktif `[ASUMSI]`:** saat menyimpan `TRANSMISI`, jika `gi_asal_id` atau `gi_tujuan_id` diisi, keduanya wajib merujuk ke `GARDU_INDUK.id` yang ada dan berstatus aktif (`dihapus_pada IS NULL`).
2. **Pencegahan Asal = Tujuan `[ASUMSI]` / `[TBD]`:** secara default sistem menolak `gi_asal_id = gi_tujuan_id` dengan pesan validasi jelas (*"Gardu Induk asal dan tujuan tidak boleh sama"*), kecuali apabila PLN mengonfirmasi adanya skenario jalur *loop* kembali ke GI yang sama (**[TBD]**).
3. **Proteksi saat Gardu Induk Diarsipkan / Dihapus (`ON DELETE RESTRICT`) `[ASUMSI]`:**
   - Sebelum mengarsipkan (*soft delete*) atau menghapus suatu `GARDU_INDUK`, sistem memeriksa apakah ada baris `TRANSMISI` aktif yang menggunakan GI tersebut sebagai `gi_asal_id` atau `gi_tujuan_id`.
   - Jika masih ada keterkaitan: **hard delete ditolak mutlak**; untuk *soft delete*, sistem menampilkan daftar jalur transmisi terdampak dan meminta Admin memperbarui relasi jalur terkait terlebih dahulu (atau mengonfirmasi pemutusan relasi menjadi `NULL` hanya jika diizinkan kebijakan final **[TBD]**).

### 4.2 Proteksi Data Master Kategori & Wilayah Terpakai

Entitas `KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`, `PERAN`, dan `SUMBER_DATA` menggunakan **`ON DELETE RESTRICT`** **[ASUMSI]**:
- Jika Admin mencoba menghapus suatu kategori (mis. jenis pembangkit atau kategori tegangan) yang masih direferensikan oleh minimal satu baris `GARDU_INDUK`, `PEMBANGKIT`, atau `TRANSMISI` (termasuk data arsip), sistem **menolak penghapusan** dan menampilkan jumlah aset terkait serta menyarankan opsi **Nonaktifkan Kategori** atau migrasi data terlebih dahulu.
- Pengubahan nama kategori (mis. koreksi ejaan) otomatis tercermin pada seluruh aset terkait karena hubungan berbasis ID, dan dicatat di `AUDIT_LOG`.

### 4.3 Integritas Dokumen Polimorfik & Pencegahan *Orphan Files* `[ASUMSI]`

1. **Validasi Target Sebelum Simpan:** sebelum menyisipkan baris ke `DOKUMEN_PENDUKUNG`, aplikasi memverifikasi bahwa `(jenis_aset, aset_id)` benar-benar merujuk ke baris yang ada pada tabel `GARDU_INDUK`, `PEMBANGKIT`, atau `TRANSMISI`.
2. **Transaksi Atomik Berkas + DB:** pengunggahan berkas ke penyimpanan server dan penyisipan metadata ke MySQL dibungkus dalam prosedur atomik — bila `INSERT` MySQL gagal, berkas fisik yang baru terunggah segera dihapus agar tidak menyisakan *orphan file*; sebaliknya saat dokumen dihapus secara permanen, baris DB dihapus terlebih dahulu baru berkas fisiknya dihapus (atau dijadwalkan pembersihan).

### 4.4 Kontrol Konkurensi (*Optimistic Locking*) `[ASUMSI]`

Karena Admin dan beberapa Petugas dapat mengakses dan memperbarui data infrastruktur pada waktu berdekatan:
- Setiap formulir **Ubah Data** membawa nilai `diperbarui_pada` (atau nomor `versi` **[ASUMSI]**) yang dimuat saat formulir dibuka.
- Saat tombol *Simpan* ditekan, server memeriksa apakah `diperbarui_pada` di basis data masih sama dengan nilai yang dikirim formulir (dalam satu transaksi SQL `UPDATE ... WHERE id = ? AND diperbarui_pada = ?`).
- Jika baris telah diubah pengguna lain lebih dulu (`affected_rows = 0`), sistem **menolak penimpaan diam-diam**, menampilkan pesan konflik (*"Data ini telah diperbarui oleh pengguna lain pada [waktu]. Muat ulang data terbaru sebelum menyimpan perubahan Anda."*), dan menjaga perubahan pengguna agar dapat dibandingkan.

### 4.5 Konsistensi Duplikasi, Sumber Data, dan Kelengkapan (`FR-VAL-004`, `FR-VAL-005`, `FR-VAL-007`)

1. **Deteksi Duplikasi (`FR-VAL-004`):**
   - `kode_aset` (jika diisi) unik di antara aset aktif dalam kelompok yang sama.
   - Kombinasi nama serupa dalam kabupaten/kota yang sama atau koordinat titik yang berjarak sangat dekat (mis. `< 50 meter` **[ASUMSI]**, ambang batas final **[TBD]**) memicu peringatan duplikasi sebelum simpan.
2. **Kewajiban Sumber & Waktu (`FR-VAL-005` **[TERKONFIRMASI]**):** setiap mutasi aset wajib menyertakan `sumber_id` valid dan memperbarui `diperbarui_pada` secara otomatis dari waktu server (bukan input bebas klien).
3. **Konsistensi Indikator Data Belum Lengkap (`FR-VAL-007`):** kriteria penandaan *Data Belum Lengkap* pada Dashboard Admin & Petugas (PDF §7.1–§7.2) dihitung secara konsisten berdasarkan atribut opsional inti yang masih kosong (mis. `kode_aset`, `tegangan_id`, `kapasitas`, `gi_asal_id`/`gi_tujuan_id`, atau belum ada dokumentasi pendukung — daftar aturan lengkap dikonfirmasi bersama PLN **[TBD]**).
