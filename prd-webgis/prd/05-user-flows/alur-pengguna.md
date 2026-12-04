# Alur Pengguna 05 — Pengelolaan Pengguna & Penetapan Role

**Sumber acuan:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §3.1, §5, §6.1, §8, §9) | [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§4, §11.8) | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) (§3.8, §4.2).

---

## 1. Ringkasan & Peran Terlibat

Alur ini menjelaskan bagaimana **Admin** mengelola seluruh siklus hidup akun internal **ACEH POWER MAP**: melihat dan mencari daftar pengguna, menambah akun baru beserta penetapan peran (`Admin`, `Petugas`, `Viewer`), mengubah informasi akun dan peran, mengaktifkan atau menonaktifkan akun, melakukan reset kata sandi, serta menetapkan cakupan penugasan bagi Petugas (**[TBD]**). Seluruh perubahan tunduk pada aturan pengamanan agar sistem tidak pernah kehilangan **Admin aktif terakhir** dan selalu tercatat di `AUDIT_LOG`.

| Peran | Keterlibatan dalam Alur | Status |
|---|---|---|
| **Admin** | Satu-satunya peran yang berwenang mengakses modul Pengguna dan menjalankan seluruh operasi manajemen akun. | [TERKONFIRMASI] (PDF §3.1, §5, §8, §9) |
| **Petugas** | **Tidak berwenang.** Menu Pengguna tidak ditampilkan; akses langsung ditolak server (`403`). | [TERKONFIRMASI] (PDF §9) |
| **Viewer** | **Tidak berwenang.** Menu Pengguna tidak ditampilkan; akses langsung ditolak server (`403`). | [TERKONFIRMASI] (PDF §9) |

---

## 2. Titik Masuk (Entry Point)

1. Admin memilih menu **Pengguna** pada bilah navigasi utama (**[TERKONFIRMASI]**, PDF §5).
2. Admin mengklik kartu jumlah pengguna atau tombol **Akses Cepat Pengguna** pada **Dashboard Admin** (`FR-DASH-001`) (**[TERKONFIRMASI]**, PDF §7.1).

---

## 3. Prasyarat

- Pengguna telah login dengan sesi valid dan memiliki peran `Admin` berstatus aktif.
- Daftar 3 peran baku (`Admin`, `Petugas`, `Viewer`) tersedia di tabel `PERAN` (**[TERKONFIRMASI]**, PDF §3).
- Untuk penetapan penugasan Petugas (`FR-USR-006`): daftar `KABUPATEN_KOTA` dan kelompok infrastruktur telah tersedia apabila pembatasan penugasan diaktifkan (**[TBD]** `OQ-011`).
- Kebijakan sandi awal dan mekanisme penyampaian hasil reset sandi telah disepakati bersama PLN (**[TBD]** `OQ-013`).

---

## 4. Aksi Pengguna & Respons Sistem (Langkah demi Langkah)

| Langkah | Aktor / Komponen | Aksi Pengguna | Respons Sistem | Label / Referensi |
|---|---|---|---|---|
| 1 | Admin → Server | Membuka menu **Pengguna** (`EP-USR-01`). | Server memverifikasi sesi dan memastikan peran adalah `Admin` (`403` bagi non-Admin). Menampilkan daftar akun (nama, identitas login, role, status aktif/nonaktif, waktu login/pembaruan terakhir — **tanpa menampilkan hash sandi**) beserta pencarian dan filter role/status. | [TERKONFIRMASI] kelola pengguna oleh Admin (PDF §3.1, §5); filter & larangan tampil hash **[ASUMSI]** |
| 2 | Admin | Memilih salah satu dari 5 aksi manajemen: **Tambah Akun**, **Ubah Akun/Role**, **Aktif/Nonaktifkan**, **Reset Sandi**, atau **Tetapkan Penugasan Petugas**. | Membuka formulir atau dialog konfirmasi sesuai aksi yang dipilih lengkap dengan token CSRF (`API-RQ-03`). Tidak tersedia aksi **hapus permanen akun** agar integritas riwayat `AUDIT_LOG` tetap terjaga (**[USULAN]**, `02-permission-matrix` §3.8). | [TERKONFIRMASI] tambah, role, aktif/nonaktif, reset sandi (PDF §3.1, §8); tanpa hapus permanen **[USULAN]** |
| 3A | Admin → Server *(Tambah Akun)* | Mengisi nama lengkap, identitas login unik, pilihan role (`Admin`/`Petugas`/`Viewer`), dan sandi awal (atau minta sistem membuat sandi sementara — kebijakan **[TBD]** `OQ-013`), lalu menekan **Simpan** (`EP-USR-02`). | Server memvalidasi kelengkapan, format, kebijakan kompleksitas sandi (**[TBD]**), dan keunikan identitas login. Jika valid, sandi di-*hash* satu arah (`password_hash()`, `API-AUTH-03`) lalu akun disimpan ke MySQL. | [TERKONFIRMASI] penetapan role (PDF §3.1); hashing & kebijakan sandi **[ASUMSI]**/`[TBD]` |
| 3B | Admin → Server *(Ubah Akun / Role)* | Mengubah nama/identitas atau menetapkan role baru pada akun sasaran, lalu menekan **Simpan** (`EP-USR-03`). | Server memvalidasi input, keunikan identitas, serta memeriksa aturan pelindung: **Admin tidak boleh menurunkan role akun sendiri atau role Admin aktif terakhir** (`DP-U02`, `BR-810`). Jika lolos, simpan perubahan; perubahan role langsung berlaku pada permintaan berikutnya dari pengguna sasaran (`API-AZ-05`). | [TERKONFIRMASI] penetapan role (PDF §3.1, §8); aturan anti-lockout **[ASUMSI]** |
| 3C | Admin → Server *(Aktif / Nonaktifkan)* | Memilih aksi **Nonaktifkan** atau **Aktifkan** pada baris pengguna dan mengonfirmasi (`EP-USR-04`). | Server memeriksa aturan pelindung: **Admin tidak boleh menonaktifkan akun sendiri atau Admin aktif terakhir** (`DP-U03`). Jika lolos, ubah status akun di MySQL; apabila dinonaktifkan, **akhiri/tolak sesi aktif pengguna tersebut** segera (`API-AUTH-07`). | [TERKONFIRMASI] aktif/nonaktif (PDF §8); terminasi sesi **[ASUMSI]** |
| 3D | Admin → Server *(Reset Sandi)* | Memilih aksi **Reset Sandi** dan mengonfirmasi (`EP-USR-05`). | Server menghasilkan sandi sementara yang diacak kuat (atau tautan reset bila kanal email disetujui — mekanisme **[TBD]** `OQ-013`, [04-notifikasi.md](../08-api-integrasi-nfr/04-notifikasi.md)), menyimpan *hash* baru ke MySQL, menandai opsi **wajib ganti sandi saat login berikutnya** (**[USULAN]**), dan menampilkan hasil satu kali kepada Admin (tanpa disimpan dalam bentuk teks asli di log). | [TERKONFIRMASI] reset sandi (PDF §8); mekanisme penyampaian **[TBD]**; wajib ganti **[USULAN]** |
| 3E | Admin → Server *(Penugasan Petugas)* | Memilih akun ber-role `Petugas`, menentukan cakupan penugasan (kelompok infrastruktur dan/atau kabupaten/kota — **[TBD]** `OQ-011`), lalu menekan **Simpan** (`EP-USR-06`). | Server memvalidasi cakupan dan menyimpannya ke `PENUGASAN_PETUGAS` (`FR-USR-006`). | **[TBD]** (`OQ-011`, `FR-USR-006`) |
| 4 | Server ↔ MySQL | — | Untuk setiap aksi berhasil (`3A`–`3E`), dalam satu transaksi server mencatat entri ke `AUDIT_LOG` (pelaku Admin, akun sasaran, jenis aksi, waktu — **tanpa pernah mencatat sandi asli**) (`FR-AUD-001`). | [TERKONFIRMASI] catat aktivitas (PDF §6.1); atomik & tanpa sandi **[ASUMSI]** |
| 5 | Server → Browser | — | Mengembalikan konfirmasi sukses dan memperbarui tabel daftar pengguna. | [ASUMSI] (`fc-06-kelola-pengguna`) |

---

## 5. Titik Keputusan (Decision Points)

| ID | Kondisi Keputusan | Cabang **Ya** | Cabang **Tidak** | Status |
|---|---|---|---|---|
| DP-U01 | Pada Tambah/Ubah akun: apakah input valid dan identitas login unik? | Lanjutkan ke penyimpanan akun (sandi di-*hash*) dan pencatatan audit. | Kembalikan galat per kolom (`422`/`409`) *"Kolom tidak valid atau identitas sudah dipakai"*; kembali ke formulir. | [ASUMSI] (`fc-06`) |
| DP-U02 | Pada Ubah Role: apakah perubahan menargetkan akun sendiri atau menurunkan role **Admin aktif terakhir**? | Tolak permintaan dengan pesan *"Minimal satu Admin aktif harus tetap ada dan Anda tidak dapat menurunkan role sendiri"*; kembali ke daftar. | Simpan perubahan role dan terapkan pada permintaan sesi berikutnya; catat ke audit log. | [ASUMSI] (`fc-06`, `BR-810`) |
| DP-U03 | Pada Nonaktifkan Akun: apakah akun sasaran adalah akun sendiri atau **Admin aktif terakhir**? | Tolak permintaan dengan pesan pelindung yang sama seperti `DP-U02`. | Ubah status akun menjadi nonaktif, hentikan/invalidasi sesi aktif akun tersebut, dan catat ke audit log. | [ASUMSI] (`fc-06`, `API-AUTH-07`) |
| DP-U04 | Pada Reset Sandi: mekanisme penyampaian apa yang aktif? | **Tanpa SMTP (rekomendasi MVP):** tampilkan sandi sementara satu kali di layar Admin untuk disampaikan melalui kanal internal PLN.<br>**Dengan SMTP PLN ([TBD]):** kirim tautan/informasi reset lewat email resmi. | *(Menunggu keputusan `OQ-013`.)* | **[TBD]** (`OQ-013`) |
| DP-U05 | Pada Penetapan Penugasan: apakah akun sasaran ber-role `Petugas`? | Buka pengaturan cakupan penugasan (`PENUGASAN_PETUGAS`) dan simpan. | Aksi penugasan tidak relevan/tidak tersedia untuk Admin maupun Viewer. | **[TBD]** (`OQ-011`) |

---

## 6. Jalur Sukses (Happy Path)

1. Admin membuka menu **Pengguna** dan melihat daftar akun yang sudah terdaftar.
2. Admin mengklik **Tambah Akun**, mengisi nama, identitas login unik, memilih role `Petugas`, dan menetapkan sandi awal sesuai kebijakan, lalu menekan **Simpan**.
3. Server memvalidasi input, memastikan identitas belum terpakai, menyimpan akun dengan *hash* sandi aman, serta mencatat pembuatan akun ke `AUDIT_LOG`.
4. *(Opsional jika penugasan aktif)* Admin memilih akun Petugas baru tersebut untuk menetapkan cakupan kabupaten/kota dan kelompok aset yang ditugaskan.
5. Sistem menampilkan notifikasi sukses dan akun baru langsung dapat digunakan untuk login sesuai alur `alur-login.md`.

---

## 7. Jalur Gagal & Alternatif (Failure / Exception Paths)

| Kode | Skenario | Respons Sistem & Penanganan | Referensi API / OQ |
|---|---|---|---|
| FE-U01 | **Petugas atau Viewer mencoba mengakses URL/endpoint Pengguna** | Server langsung menolak dengan HTTP `403` `TIDAK_BERHAK` dan mencatat percobaan ke `AUDIT_LOG`. | `TIDAK_BERHAK` (403) |
| FE-U02 | **Identitas login sudah dipakai akun lain (termasuk akun nonaktif)** | Server menolak (`409` `DUPLIKAT_TERDETEKSI` / `422` `VALIDASI_GAGAL`) agar tidak terjadi tabrakan identitas atau pengambilalihan riwayat audit. | `VALIDASI_GAGAL` / `DUPLIKAT_TERDETEKSI` |
| FE-U03 | **Sandi awal tidak memenuhi kebijakan kompleksitas** | Server menolak (`422` `VALIDASI_GAGAL`) dan menjelaskan kriteria sandi yang berlaku (ambang panjang & kombinasi **[TBD]** `OQ-013`). | `VALIDASI_GAGAL` (422), `OQ-013` |
| FE-U04 | **Admin mencoba menonaktifkan dirinya sendiri atau menurunkan role Admin aktif terakhir** | Server menolak aksi dengan pesan tegas agar sistem tidak terkunci tanpa Admin aktif (`BR-810`). | `fc-06-kelola-pengguna`, `EP-USR-04` |
| FE-U05 | **Konfirmasi reset sandi dibatalkan Admin** | Tidak ada perubahan pada *hash* sandi pengguna sasaran; kembali ke daftar pengguna. | `fc-06-kelola-pengguna` |
| FE-U06 | **Admin ingin menghapus akun karyawan yang sudah pindah/berhenti** | Sistem mengarahkan Admin untuk menggunakan **Nonaktifkan Akun** (`FR-USR-004`) alih-alih hapus permanen sehingga seluruh jejak data & audit log tetap utuh. | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) §3.8 |

---

## 8. Kondisi Keluar (Exit Conditions)

- **Sukses Tambah / Ubah / Aktif-Nonaktif / Penugasan:** Perubahan akun tersimpan konsisten di MySQL, sesi akun nonaktif terinvalidasi, perubahan role langsung berlaku, dan entri tercatat di `AUDIT_LOG`.
- **Sukses Reset Sandi:** *Hash* sandi baru tersimpan, tanda wajib ganti sandi terpasang (**[USULAN]**), sandi sementara/tautan diproses sesuai kebijakan `OQ-013`, dan kejadian tercatat di `AUDIT_LOG` tanpa mencatat isi sandi.
- **Gagal / Ditolak:** Tidak ada perubahan pada tabel `PENGGUNA`; pengguna melihat pesan galat spesifik atau penolakan proteksi Admin terakhir.

---

## 9. Diagram Terkait

### 9.1 Flowchart Pengelolaan Pengguna
Lihat dokumentasi sumber diagram: [fc-06-kelola-pengguna.md](../11-diagrams/flowchart/fc-06-kelola-pengguna.md)

![Flowchart Kelola Pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.png)

---

## 10. Referensi FR & Open Questions

### Persyaratan Fungsional Terkait
- `FR-USR-001` (Daftar & pencarian pengguna), `FR-USR-002` (Tambah akun pengguna), `FR-USR-003` (Ubah akun & penetapan role), `FR-USR-004` (Aktif/nonaktif akun), `FR-USR-005` (Reset sandi oleh Admin), `FR-USR-006` (Penetapan penugasan Petugas — P1 **[TBD]**) → [FR-USR-pengguna.md](../04-functional-requirements/FR-USR-pengguna.md)
- `FR-AUTH-004` (RBAC), `FR-AUD-001` (Pencatatan aktivitas)

### Pertanyaan Terbuka (*Open Questions*)
| ID OQ | Topik Terkait Alur Ini | Dampak |
|---|---|---|
| [OQ-011](../10-open-questions-glosarium/01-open-questions.md) | Mekanisme penugasan Petugas ("sesuai tugas") | Menentukan struktur formulir dan aturan langkah `3E` (`FR-USR-006`). |
| [OQ-013](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan sandi, mekanisme reset sandi (tampil sekali vs email), ubah sandi mandiri, & SSO | Menentukan validasi langkah `3A`, mekanisme `3D`/`DP-U04`, dan wajib ganti sandi. |
| [OQ-020](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan pembuatan akun (khusus Admin vs sinkronisasi direktori PLN) | Memastikan apakah seluruh akun dibuat manual oleh Admin melalui alur ini. |
