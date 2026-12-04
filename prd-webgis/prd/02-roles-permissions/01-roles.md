# 01 — Definisi Peran

Sumber: [PDF §3 (Target Pengguna), §5, §6, §7, §9](../00-analisis/sumber-konsep-pdf.txt). Sistem memiliki **tiga peran** dengan kebutuhan dan kewenangan berbeda. Setiap pengguna terautentikasi memiliki **tepat satu** peran **[ASUMSI]** (PDF tidak menyebut multi-role; model satu-peran menyederhanakan RBAC — lihat FR-USR-003, BR-802).

Label: **[TERKONFIRMASI]**, **[USULAN]**, **[ASUMSI]**, **[TBD]** — lihat [README.md](README.md) §3.

---

## 1. Perbandingan Singkat

| Aspek | Admin | Petugas | Viewer |
|---|---|---|---|
| Tujuan peran | Pengelola penuh sistem dan kualitas data | Pelaksana input/pemutakhiran data lapangan | Pemantau/pembaca informasi |
| Sifat akses | Baca + tulis + administrasi | Baca + tulis terbatas | Baca-saja |
| Dashboard | Dashboard Admin (FR-DASH-001) | Dashboard Petugas (FR-DASH-002) | Dashboard Viewer baca-saja (FR-DASH-003) |
| Data infrastruktur | Kelola seluruh GI, Pembangkit, Transmisi | Tambah/perbarui sesuai penugasan | Lihat detail yang diizinkan |
| Pengguna & role | Kelola | Tidak | Tidak |
| Konfigurasi | Kelola (parameter aman) | Tidak | Tidak |
| Laporan | Akses | Sesuai izin | Sesuai izin ("yang tersedia") |
| Aktivitas/audit | Pantau aktivitas pengguna & perubahan data | Lihat aktivitas pekerjaan sesuai hak akses | Tidak ada |
| Kebijakan login | Wajib login | Wajib login | Wajib login atau tidak — **[TBD]** (FR-AUTH-005) |

---

## 2. Admin

**Sumber:** PDF §3.1, §6.1, §7.1, §8, §9.

### 2.1 Tujuan
Memastikan data infrastruktur kelistrikan Aceh lengkap, terverifikasi, dan terpelihara; mengatur siapa yang boleh mengakses sistem; serta menjaga perilaku aplikasi melalui konfigurasi yang aman.

### 2.2 Kewenangan [TERKONFIRMASI sebagai definisi peran]
1. Mengelola seluruh data Gardu Induk, Pembangkit, dan Transmisi (FR-GI, FR-PBK, FR-TRM).
2. Mengelola akun pengguna serta menetapkan role (FR-USR-001…005).
3. Mengatur konfigurasi aplikasi yang disediakan (FR-CFG-001…006).
4. Memantau aktivitas, memeriksa data, dan mengakses laporan (FR-AUD, FR-VAL-007, FR-RPT).

### 2.3 Alur pengalaman [TERKONFIRMASI] (PDF §6.1)
Login dengan akun terdaftar → sistem memeriksa identitas dan role → Dashboard Admin → memilih pengelolaan infrastruktur / pengguna / konfigurasi / laporan → sistem memvalidasi perubahan, menyimpan data, dan **mencatat aktivitas**.

### 2.4 Batasan
| Batasan | Status | Penjelasan |
|---|---|---|
| Hapus permanen data hanya **"Terbatas"** | **[TBD]** (PDF §9) | Makna keterbatasan belum ditetapkan; rekomendasi di [02-permission-matrix.md](02-permission-matrix.md) §4.4. |
| Tidak mengubah konfigurasi teknis (koneksi DB, password server, secret key, keamanan server) lewat web | [TERKONFIRMASI] (PDF §8) | Dikelola developer/administrator server (FR-CFG-007). |
| Tidak dapat menonaktifkan/menurunkan role dirinya sendiri; harus selalu ada ≥ 1 Admin aktif | [ASUMSI] | Mencegah terkuncinya sistem (BR-810). |
| Perubahan Admin sendiri tidak memerlukan persetujuan orang lain | [ASUMSI] | Berlaku bila fitur persetujuan (FR-VAL-008) diaktifkan. |
| Siapa Admin yang berwenang mengubah konfigurasi | **[TBD]** (PDF §12) | Rekomendasi MVP: semua Admin aktif. |

### 2.5 Dashboard & akses cepat (PDF §7.1)
Kartu jumlah GI/Pembangkit/Transmisi/pengguna; grafik sebaran per kabupaten/kota; grafik jenis pembangkit/kategori tegangan; aktivitas terbaru; data belum lengkap/menunggu pemeriksaan; akses cepat ke data, pengguna, konfigurasi, laporan.

---

## 3. Petugas

**Sumber:** PDF §3.2, §6.2, §7.2, §9.

### 3.1 Tujuan
Menjaga data lapangan tetap mutakhir dengan menambah dan memperbarui informasi infrastruktur sesuai penugasan, tanpa kewenangan administrasi sistem.

### 3.2 Kewenangan [TERKONFIRMASI sebagai definisi peran; cakupan **[TBD]**]
1. Melihat data infrastruktur dan peta.
2. Menambahkan data infrastruktur **sesuai penugasan**.
3. Memperbarui atribut, lokasi, geometri, serta dokumentasi **jika diizinkan**.
4. Melihat aktivitas pekerjaan dan laporan **sesuai hak akses**.

### 3.3 Alur pengalaman [TERKONFIRMASI] (PDF §6.2)
Login dengan akun Petugas → membuka dashboard dan memilih kelompok infrastruktur → menambah/memperbarui informasi sesuai penugasan → sistem memeriksa kelengkapan dan format data → data disimpan; **persetujuan Admin dapat diterapkan jika ditetapkan PLN** (FR-VAL-008, **[TBD]**, P2).

### 3.4 Batasan
| Batasan | Status | Penjelasan |
|---|---|---|
| Tidak mengelola pengguna dan konfigurasi sistem | [TERKONFIRMASI] (PDF §9) | |
| Hapus permanen **"Tidak disarankan"** | **[TBD]** (PDF §9) | Rekomendasi: tidak diizinkan di MVP (§4.4 matriks). |
| "Sesuai tugas" (tambah/edit) | **[TBD]** | Batas penugasan belum didefinisikan (§4.2 matriks; FR-USR-006). |
| "Jika diizinkan" (lokasi, geometri, dokumentasi) | **[TBD]** | Mekanisme izin per jenis perubahan belum ditetapkan. |
| Laporan "sesuai izin" | **[TBD]** | §4.7 matriks. |
| Perubahan memerlukan persetujuan Admin | **[TBD]** (PDF §12) | Default MVP: tanpa persetujuan **[ASUMSI]**. |

### 3.5 Dashboard & akses cepat (PDF §7.2)
Ringkasan jumlah data yang dapat dikelola; aktivitas penambahan/pembaruan oleh Petugas; daftar data belum lengkap/perlu diperbarui; peta ringkas; akses cepat ke formulir pengelolaan data; akses laporan sesuai kewenangan.

---

## 4. Viewer

**Sumber:** PDF §3.3, §6.3, §7.3, §9.

### 4.1 Tujuan
Memahami persebaran infrastruktur kelistrikan Aceh dan menemukan informasi aset melalui peta dan daftar, tanpa dapat mengubah data.

### 4.2 Kewenangan [TERKONFIRMASI]
1. Melihat dashboard dan peta infrastruktur.
2. Memilih objek pada peta untuk melihat **detail yang diizinkan**.
3. Melihat laporan yang tersedia.

### 4.3 Larangan [TERKONFIRMASI] (PDF §3.3, §7.3)
- Tidak dapat menambah, mengubah, atau menghapus data.
- Dashboard **tidak menampilkan tombol pengelolaan data** (UI) **dan** server menolak setiap permintaan tulis (lihat [03-rbac-rules.md](03-rbac-rules.md)).

### 4.4 Alur pengalaman (PDF §6.3)
Membuka sistem dan login **jika diwajibkan** → dashboard baca-saja → membuka peta atau daftar infrastruktur → memilih objek untuk melihat detail dan laporan yang diizinkan.

### 4.5 Hal yang belum diputuskan
| Hal | Status | Alasan | Rekomendasi |
|---|---|---|---|
| Wajib login atau tidak | **[TBD]** (PDF §5, §6.3, §12) | PDF menyatakan "login jika diwajibkan"/"kebijakan login Viewer ditetapkan kemudian". | Bangun Viewer sebagai akun terautentikasi (wajib login) di MVP — lebih aman dan konsisten dengan "pengguna internal"; sediakan *feature flag* bila PLN memutuskan akses publik. |
| Atribut/dokumen yang boleh dilihat | **[TBD]** (PDF §4, §10, §12) | Daftar atribut Viewer belum ada. | Whitelist minimal (default-deny); lihat FR-VAL-006 dan §4.3 matriks. |
| Boleh mengunduh laporan atau hanya melihat | **[TBD]** | PDF §3.3 hanya "melihat laporan"; §5 "rekap dan unduh … sesuai hak akses". | Default: lihat saja; unduh diaktifkan per laporan setelah PLN memutuskan. |

### 4.6 Dashboard (PDF §7.3)
Ringkasan jumlah infrastruktur yang **boleh ditampilkan**; peta persebaran; akses ke detail objek dan laporan yang diizinkan; **tanpa tombol pengelolaan**.

---

## 5. Pengunjung Tak Terautentikasi (bukan peran)

Bukan peran terdaftar. Hanya dapat melihat Landing dan halaman Login (PDF §5). Kemungkinan akses peta publik hanya muncul jika kebijakan login Viewer menetapkan demikian (**[TBD]**).

## 6. Pemetaan Peran → Modul FR

| Modul | Admin | Petugas | Viewer |
|---|---|---|---|
| FR-AUTH | Login/logout | Login/logout | Login/logout (kebijakan **[TBD]**) |
| FR-DASH | 001 | 002 | 003 |
| FR-MAP | Penuh (baca) | Penuh (baca) | Baca (atribut sesuai izin) |
| FR-GI / FR-PBK / FR-TRM | Baca + tulis | Baca + tulis sesuai tugas | Baca |
| FR-VAL | Penginput, pemeriksa, pengelola visibilitas & persetujuan | Penginput; melihat penanda | Terdampak (dibatasi visibilitas) |
| FR-USR | Penuh | — | — |
| FR-CFG | Penuh | — | — |
| FR-RPT | Penuh | Sesuai izin | Sesuai izin |
| FR-AUD | Penuh | Aktivitas pekerjaan sesuai izin | — |
