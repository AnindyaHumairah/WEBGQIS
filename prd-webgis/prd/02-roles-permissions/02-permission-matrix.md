# 02 — Matriks Hak Akses (Permission Matrix)

Sumber: [PDF §9](../00-analisis/sumber-konsep-pdf.txt) (matriks hak akses; "rancangan awal"), diperkaya dari §3, §5, §6, §7, §8, §10. PRD ini **tidak menciptakan kebijakan baru**: sel yang tidak diputuskan PDF ditandai **[TBD]** atau **[ASUMSI]** beserta rekomendasi.

## 1. Legenda

| Simbol | Arti |
|---|---|
| **Ya** | Diizinkan penuh dalam lingkup modul |
| **Tidak** | Dilarang; server menolak (HTTP 403) dan UI tidak menampilkan kontrol |
| **—** | Tidak berlaku (aksi tidak ada pada modul itu) |
| **Ya\*** | Diizinkan dengan kualifikator (lihat catatan sel) |
| **[K] / [U] / [A] / [T]** | TERKONFIRMASI / USULAN / ASUMSI / TBD |

Definisi aksi:

| Aksi | Definisi |
|---|---|
| **View** | Melihat daftar, detail, peta, atau laporan |
| **Create** | Menambah data/akun/entri baru |
| **Update** | Mengubah data yang ada (atribut, lokasi, geometri, dokumentasi, pengaturan) |
| **Delete** | Menghapus (lihat §4.4 untuk makna "hapus"/arsip vs hapus permanen) |
| **Manage** | Tindakan administratif atas modul: penetapan role, reset sandi, aktif/nonaktif akun, pengelolaan kategori/visibilitas, persetujuan, pengaturan keberadaan fitur |

> **Aturan dasar sistem: *default-deny*.** Aksi yang tidak tercantum "Ya" untuk suatu peran **ditolak** **[ASUMSI]**. Seluruh sel "Ya" harus ditegakkan di server (lihat [03-rbac-rules.md](03-rbac-rules.md)).

---

## 2. Matriks Ringkas (replika PDF §9 dengan penanda status)

| Fitur (PDF §9) | Admin | Petugas | Viewer | Status & catatan |
|---|---|---|---|---|
| Lihat dashboard/peta | Ya [K] | Ya [K] | Ya [K]* | *Viewer: kebijakan login **[T]** (§4.1) |
| Lihat detail infrastruktur | Ya [U] | Ya [U] | Ya, sesuai izin [T] | Atribut Viewer dibatasi — §4.3 |
| Tambah data | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | §4.2 |
| Edit data | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | §4.2 |
| Hapus permanen | Terbatas [T] | Tidak disarankan [T] | Tidak [K] | §4.4 |
| Kelola pengguna | Ya [K] | Tidak [K] | Tidak [K] | PDF §3.1, §5 |
| Konfigurasi sistem | Ya [K] | Tidak [K] | Tidak [K] | PDF §8; wewenang final **[T]** (§4.5) |
| Laporan | Ya [U] | Sesuai izin [T] | Sesuai izin [T] | §4.7 |

---

## 3. Matriks Rinci per Modul

### 3.1 Autentikasi & Akun Sendiri (FR-AUTH)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| Lihat Landing/Login | Ya [K] | Ya [K] | Ya [K] | Halaman awal (PDF §5), tersedia untuk semua pengunjung |
| Login | Ya [K] | Ya [K] | Ya* [T] | *Wajib login atau tidak: FR-AUTH-005 |
| Logout | Ya [A] | Ya [A] | Ya [A] | Tidak disebut PDF; pelengkap sesi (FR-AUTH-003) |
| Ubah sandi akun sendiri | Ya [T] | Ya [T] | Ya [T] | PDF hanya menyebut *reset sandi oleh Admin*; **[T]** apakah ada ubah sandi mandiri. Rekomendasi: sediakan sebagai bagian wajib-ganti-sandi setelah reset (FR-USR-005) |

### 3.2 Dashboard (FR-DASH)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View Dashboard sesuai role | Ya [K] | Ya [K] | Ya [K]* | PDF §7; masing-masing isi berbeda |
| View kartu jumlah pengguna | Ya [K] | Tidak [A] | Tidak [A] | Kartu pengguna hanya pada Dashboard Admin (§7.1) |
| View aktivitas terbaru | Ya [K] | Ya* [T] | Tidak [A] | Petugas: aktivitas pekerjaan "sesuai hak akses" (§3.2, §7.2); Viewer tidak memiliki widget aktivitas (§7.3) |
| View daftar data belum lengkap | Ya [K] | Ya [K] | Tidak [A] | §7.1, §7.2 |
| Akses cepat ke formulir pengelolaan | Ya [K] | Ya [K] | Tidak [K] | Viewer tanpa tombol pengelolaan (§7.3) |

### 3.3 Peta WebGIS (FR-MAP)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View peta, layer batas, layer GI/Pembangkit/Transmisi | Ya [K] | Ya [K] | Ya [K]* | §5, §7.3 |
| Memilih objek → popup/detail | Ya [K] | Ya [K] | Ya, sesuai izin [T] | Atribut Viewer §4.3 |
| Pencarian objek pada peta | Ya [A] | Ya [A] | Ya [A] | Hasil mengikuti hak lihat |
| Mengubah simbol/legenda/layer | Ya (via CFG-003) [K] | Tidak [K] | Tidak [K] | Konfigurasi Peta (PDF §8) |

### 3.4 Gardu Induk (FR-GI)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View daftar, pencarian, filter | Ya [U] | Ya [U] | Ya* [T] | Viewer: hanya objek/atribut yang diizinkan |
| View detail | Ya [U] | Ya [U] | Ya, sesuai izin [T] | |
| Create | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | §4.2 |
| Update atribut | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | |
| Update lokasi (koordinat) | Ya [U] | Ya, jika diizinkan [T] | Tidak [K] | PDF §3.2 "lokasi … jika diizinkan" |
| Kelola dokumentasi (unggah/hapus) | Ya [U] | Ya, jika diizinkan [T] | Tidak [K] | Lihat dokumen: sesuai izin (§4.3) |
| Delete (hapus/arsip) | Terbatas [T] | Tidak disarankan [T] | Tidak [K] | §4.4 |
| Manage | — | — | — | Kategori/status dikelola di FR-CFG-004 |

### 3.5 Pembangkit (FR-PBK)
Identik dengan §3.4 (padanan FR-GI-001…007 → FR-PBK-001…007). Perbedaan hanya pada atribut (jenis pembangkit, kapasitas terpasang, jumlah unit, tahun operasi; PDF §4.2).

### 3.6 Jaringan Transmisi (FR-TRM)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View daftar, pencarian, filter | Ya [U] | Ya [U] | Ya* [T] | |
| View detail & jalur di peta | Ya [U] | Ya [U] | Ya, sesuai izin [T] | Geometri jalur tampil di peta (PDF §4.3) |
| Create (atribut) | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | |
| Update atribut | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | |
| Update geometri jalur (GeoJSON) | Ya [U] | Ya, jika diizinkan [T] | Tidak [K] | PDF §3.2 "geometri … jika diizinkan" |
| Kelola relasi GI asal/tujuan | Ya [U] | Ya, sesuai tugas [T] | Tidak [K] | |
| Kelola dokumentasi | Ya [U] | Ya, jika diizinkan [T] | Tidak [K] | |
| Delete | Terbatas [T] | Tidak disarankan [T] | Tidak [K] | §4.4 |

### 3.7 Validasi & Kualitas Data (FR-VAL)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| Menjalankan validasi saat simpan (otomatis) | Ya [K] | Ya [K] | — | PDF §6.2 "sistem memeriksa kelengkapan dan format" |
| Melanjutkan simpan meski ada *peringatan* (non-blokir) | Ya [A] | Ya [A] | — | Alasan dicatat (FR-VAL-001…004) |
| Menimpa *error blokir* | Tidak [A] | Tidak [A] | — | Tidak ada pengecualian |
| View penanda "belum lengkap/perlu diperiksa" | Ya [K] | Ya [K] | Tidak [A] | PDF §7.1/§7.2 |
| View sumber & waktu pembaruan data | Ya [A] | Ya [A] | Ya* [T] | Visibilitas diatur FR-VAL-006 |
| Manage visibilitas atribut/dokumen | Ya [T] | Tidak [A] | Tidak [K] | Siapa pengatur final **[T]** |
| Ajukan perubahan untuk disetujui (P2) | — | Ya [T] | — | Hanya jika FR-VAL-008 diaktifkan |
| Menyetujui/menolak perubahan (P2) | Ya [T] | Tidak [A] | Tidak [K] | Admin tidak menyetujui perubahannya sendiri (otomatis disetujui) [A] |
| Mengaktifkan/menonaktifkan fitur persetujuan | Ya [T] | Tidak [A] | Tidak [K] | Keputusan PLN |

### 3.8 Pengguna (FR-USR)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View daftar & detail pengguna | Ya [K] | Tidak [K] | Tidak [K] | PDF §3.1, §5, §9 |
| Create akun | Ya [K] | Tidak [K] | Tidak [K] | |
| Update akun | Ya [K] | Tidak [K] | Tidak [K] | |
| Manage: tetapkan role | Ya [K] | Tidak [K] | Tidak [K] | PDF §3.1 |
| Manage: aktif/nonaktif | Ya [K] | Tidak [K] | Tidak [K] | PDF §8 (kelompok Pengguna) |
| Manage: reset sandi | Ya [K] | Tidak [K] | Tidak [K] | PDF §8 |
| Manage: penugasan Petugas | Ya [T] | Tidak [A] | Tidak [A] | FR-USR-006 (P1, TBD) |
| Delete permanen akun | Tidak [U] | Tidak [K] | Tidak [K] | Akun hanya dinonaktifkan; menjaga integritas audit |
| Aksi atas akun sendiri (nonaktif/turun peran) | Tidak [A] | — | — | BR-810 |

### 3.9 Konfigurasi Sistem (FR-CFG)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View & Update: Identitas aplikasi | Ya [K] | Tidak [K] | Tidak [K] | PDF §8 |
| View & Update: Tampilan | Ya [K] | Tidak [K] | Tidak [K] | |
| View & Update: Peta | Ya [K] | Tidak [K] | Tidak [K] | |
| Manage: Kategori data (jenis pembangkit, kategori tegangan, status aset) | Ya [K] | Tidak [K] | Tidak [K] | Hapus kategori yang dipakai: ditolak (BR-910) |
| View & Update: Laporan | Ya [K] | Tidak [K] | Tidak [K] | |
| View & Update: Pemeliharaan (pesan, mode) | Ya [K] | Tidak [K] | Tidak [K] | |
| Pengaturan teknis (DB, password server, secret key, keamanan server) | **Tidak ada formulir untuk siapa pun** [K] | idem | idem | PDF §8; dikelola developer/administrator server |
| Wewenang final siapa yang boleh mengubah konfigurasi | **[T]** | | | PDF §12; §4.5 |

### 3.10 Laporan (FR-RPT)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View rekap | Ya [U] | Sesuai izin [T] | Sesuai izin [T] | §4.7 |
| Filter | Ya [U] | Sesuai izin [T] | Sesuai izin [T] | |
| Unduh | Ya [U] | Sesuai izin [T] | Tidak (default) [T] | Viewer "melihat laporan yang tersedia" (§3.3) |
| Ekspor periode & kategori (P2) | Ya [U] | Sesuai izin [T] | Tidak (default) [T] | |
| Manage konfigurasi laporan | Ya (CFG-005) [K] | Tidak [K] | Tidak [K] | |

### 3.11 Audit Log & Notifikasi (FR-AUD)

| Aksi | Admin | Petugas | Viewer | Catatan |
|---|---|---|---|---|
| View aktivitas terbaru (dashboard) | Ya [K] | Aktivitas pekerjaan, terbatas [T] | Tidak [A] | PDF §7.1, §7.2 |
| View audit log lengkap & riwayat perubahan (P2) | Ya [U] | Tidak [A] | Tidak [A] | PDF §11.2 |
| View riwayat perubahan pada detail objek (P2) | Ya [U] | Ya* [T] | Tidak [A] | *Mungkin terbatas pada objek yang ditugaskan |
| Edit/Hapus entri audit | Tidak [A] | Tidak [A] | Tidak [A] | Log *append-only* (BR-1103) |
| Menerima notifikasi data perlu diperbarui (P3) | Ya [A] | Ya [A] | Tidak [A] | PDF §11.2; definisi "perlu diperbarui" **[T]** |

---

## 4. Penjelasan Istilah TBD dan Rekomendasi

### 4.1 "Ya" untuk Viewer pada dashboard/peta — kebijakan login [TBD]
- **Fakta PDF:** Landing/Login "kebijakan login Viewer ditetapkan kemudian" (§5); "Viewer … login jika diwajibkan" (§6.3).
- **Alasan TBD:** Instansi belum memutuskan apakah peta dapat dilihat publik.
- **Rekomendasi:** MVP memperlakukan Viewer sebagai pengguna **terautentikasi** (akun dibuat Admin). Rancang kontrol akses melalui satu *feature flag* "akses publik Viewer" (default **nonaktif**) sehingga perubahan keputusan tidak merombak arsitektur. Bila diaktifkan, tamu hanya mendapat izin setara Viewer dengan atribut paling minimum. Keputusan diambil oleh PLN sebelum FR-AUTH-005 dirilis.

### 4.2 "Ya, sesuai tugas" (Petugas tambah/edit) [TBD]
- **Fakta PDF:** "Menambahkan data infrastruktur sesuai penugasan" (§3.2); "Ya, sesuai tugas" (§9).
- **Alasan TBD:** PDF tidak mendefinisikan *dimensi* penugasan (per kelompok infrastruktur? per kabupaten/kota? per objek?), dan tidak menyebut siapa menetapkannya.
- **Opsi:** (a) per kelompok infrastruktur (GI/Pembangkit/Transmisi); (b) per kabupaten/kota; (c) gabungan a+b; (d) per objek tertentu.
- **Rekomendasi:** Sediakan model penugasan (`PENUGASAN_PETUGAS`, FR-USR-006) dengan dimensi (c) dan **saklar pembatasan penugasan**. Nilai bawaan MVP: saklar **nonaktif** → Petugas dapat menambah/mengubah pada ketiga kelompok infrastruktur di seluruh Aceh **[ASUMSI]** agar peran dapat berfungsi sebelum PLN menetapkan penugasan. Bila saklar **aktif**, Petugas tanpa penugasan **tidak dapat menulis apa pun** (default-deny) dan penugasan ditetapkan Admin.

### 4.3 "Ya, sesuai izin" (Viewer lihat detail) [TBD]
- **Fakta PDF:** "memilih objek pada peta untuk melihat detail yang diizinkan" (§3.3); "Membatasi akses terhadap dokumen atau atribut yang tidak boleh dipublikasikan" (§10); "Atribut yang boleh ditampilkan kepada Viewer" masuk daftar konfirmasi (§12).
- **Alasan TBD:** daftar atribut dan dokumen yang boleh dilihat belum diberikan PLN.
- **Rekomendasi (usulan PRD, wajib divalidasi):** gunakan **whitelist per atribut** (default-deny). Usulan *himpunan awal* Viewer: nama objek, jenis (untuk Pembangkit), kabupaten/kota, koordinat (sebagai posisi pada peta), tegangan/kategori tegangan, status operasional. Usulan *disembunyikan* sampai PLN memutuskan: kode aset resmi, kapasitas/jumlah trafo/unit (data operasional), dokumentasi pendukung, sumber & catatan internal data. Mekanisme: FR-VAL-006. Pembatasan harus diterapkan di server (data yang tidak diizinkan tidak boleh ada di respons API/HTML).

### 4.4 "Terbatas" (Admin hapus) dan "Tidak disarankan" (Petugas hapus) [TBD]
- **Fakta PDF:** Admin = "Terbatas"; Petugas = "Tidak disarankan"; Viewer = "Tidak" (§9).
- **Alasan TBD:** PDF tidak menjelaskan batas "terbatas" maupun apakah "tidak disarankan" berarti boleh-dengan-peringatan atau dilarang. Data infrastruktur berkaitan (mis. Transmisi merujuk GI) dan menjadi dasar peta, sehingga hapus permanen berisiko.
- **Rekomendasi — definisi "Terbatas" untuk Admin (usulan PRD):**
  1. Hanya Admin yang dapat menghapus.
  2. Default "hapus" = **arsip/*soft-delete*** (data tidak tampil di peta/laporan, tetap ada di basis data dan audit).
  3. Ditolak bila objek masih direferensikan (mis. GI yang menjadi asal/tujuan Transmisi aktif) sampai relasi diubah.
  4. Wajib konfirmasi eksplisit + **alasan** tertulis; dicatat di audit log (FR-AUD-001).
  5. **Hapus permanen (*purge*) tidak tersedia pada UI MVP**; bila PLN memerlukannya, hanya untuk data berstatus arsip dengan konfirmasi ganda.
- **Rekomendasi — "Tidak disarankan" untuk Petugas:** perlakukan sebagai **Tidak** (tombol hapus tidak ditampilkan; server menolak). Jalur alternatif: Petugas menandai data "perlu diperiksa" (FR-VAL-007) atau, bila persetujuan aktif (P2), *mengajukan* penghapusan untuk disetujui Admin.
- **Dampak ke FR:** FR-GI-005 / FR-PBK-005 / FR-TRM-006 (hapus) mengikuti definisi ini bila disetujui.

### 4.5 "Ya" Konfigurasi Admin — siapa berwenang [TBD]
- **Fakta PDF:** konfigurasi "hanya tersedia untuk Admin" dan dibatasi pada parameter aman (§8); namun "Siapa yang berwenang mengubah konfigurasi sistem" tercantum di §12.
- **Alasan TBD:** PLN mungkin ingin membatasi lebih jauh dari "semua Admin".
- **Rekomendasi:** MVP — semua Admin aktif dapat mengubah, **seluruh perubahan diaudit** dengan nilai lama/baru. Rancang agar dapat ditambahkan sub-hak "Kelola konfigurasi" kemudian tanpa menambah peran baru.

### 4.6 Persetujuan perubahan data Petugas [TBD]
- **Fakta PDF:** "persetujuan Admin dapat diterapkan jika ditetapkan PLN" (§6.2); pengembangan bertahap (§11.2); konfirmasi (§12).
- **Rekomendasi:** MVP tanpa persetujuan (Petugas menyimpan langsung, tercatat audit) **[ASUMSI]**; fitur P2 dirancang sebagai saklar sehingga setelah aktif matriks berubah: Petugas *Create/Update* → status "Menunggu Persetujuan"; Admin *Manage* (setujui/tolak). Lihat FR-VAL-008.

### 4.7 "Sesuai izin" pada Laporan [TBD]
- **Fakta PDF:** Admin = Ya; Petugas & Viewer = "Sesuai izin" (§9); Petugas "melihat … laporan sesuai hak akses" (§3.2); Viewer "melihat laporan yang tersedia" (§3.3); Laporan = "rekap dan unduh data sesuai hak akses" (§5).
- **Alasan TBD:** tidak ada daftar laporan, tidak ada skema izin, dan tidak jelas apakah "unduh" diperbolehkan bagi Viewer.
- **Rekomendasi:** skema *izin per jenis laporan per peran* (tabel `jenis laporan × peran` dengan nilai: tidak tampil / lihat / lihat+unduh) dikelola Admin. Default MVP **[ASUMSI]**: Admin lihat+unduh semua; Petugas lihat+unduh laporan data infrastruktur; Viewer lihat rekap ringkas saja (tanpa unduh) dan hanya atribut yang diizinkan (§4.3). Lihat FR-RPT-004.

---

## 5. Ringkasan Sel Tidak Terkonfirmasi (untuk Rapat Konfirmasi PLN)

| # | Sel/topik | Label | Rekomendasi singkat | FR terkait |
|---|---|---|---|---|
| 1 | Login Viewer | [T] | Wajib login + saklar akses publik | FR-AUTH-005 |
| 2 | Atribut Viewer | [T] | Whitelist default-deny | FR-VAL-006 |
| 3 | "Sesuai tugas" | [T] | Model penugasan + saklar | FR-USR-006 |
| 4 | "Jika diizinkan" (lokasi/geometri/dokumen) | [T] | Mengikuti penugasan; Petugas boleh bila saklar nonaktif | FR-GI-006/007, FR-TRM-005 |
| 5 | Hapus Admin "Terbatas" | [T] | Arsip + tak direferensikan + alasan | FR-*-005/006 |
| 6 | Hapus Petugas "Tidak disarankan" | [T] | Tidak | FR-*-005/006 |
| 7 | Wewenang konfigurasi | [T] | Semua Admin + audit | FR-CFG |
| 8 | Persetujuan perubahan | [T] | Nonaktif di MVP; saklar P2 | FR-VAL-008 |
| 9 | Laporan "sesuai izin" | [T] | Izin per jenis laporan | FR-RPT-004 |
| 10 | Aktivitas Petugas | [T] | Aktivitas pekerjaan sendiri | FR-AUD-002 |
