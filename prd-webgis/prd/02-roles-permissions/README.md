# 02 — Peran & Hak Akses (Roles & Permissions)

Folder ini mendefinisikan **tiga peran** ACEH POWER MAP, matriks hak akses per modul/aksi, dan aturan penegakan RBAC (*Role-Based Access Control*). Seluruh isi diturunkan dari [PDF §3 dan §9](../00-analisis/sumber-konsep-pdf.txt) tanpa menciptakan kebijakan baru; semua hal yang tidak diputuskan PDF diberi label dan rekomendasi.

## 1. Isi Folder

| Berkas | Isi |
|---|---|
| [01-roles.md](01-roles.md) | Definisi Admin, Petugas, Viewer: tujuan, karakteristik, kewenangan, batasan, alur pengalaman (PDF §3, §6, §7). |
| [02-permission-matrix.md](02-permission-matrix.md) | Matriks View/Create/Update/Delete/Manage per modul × peran, penanda status tiap sel, penjelasan istilah "Terbatas", "sesuai tugas", "sesuai izin", "Tidak disarankan" sebagai TBD + rekomendasi. |
| [03-rbac-rules.md](03-rbac-rules.md) | Aturan penegakan RBAC sisi server dan UI, penanganan akses tak sah, aturan penonaktifan akun/perubahan peran, dan aturan turunan yang berlabel. |

## 2. Ringkasan Satu Halaman

| Peran | Inti kewenangan | Status dasar |
|---|---|---|
| **Admin** | Mengelola seluruh data GI/Pembangkit/Transmisi, akun & role, konfigurasi yang disediakan, memantau aktivitas, memeriksa data, mengakses laporan (PDF §3.1). | [TERKONFIRMASI] sebagai definisi peran; detail kewenangan hapus **[TBD]** |
| **Petugas** | Melihat data & peta; menambah/memperbarui atribut, lokasi, geometri, dokumentasi **sesuai penugasan / jika diizinkan**; melihat aktivitas pekerjaan & laporan sesuai hak akses (PDF §3.2). | [TERKONFIRMASI] sebagai definisi peran; batas "sesuai tugas/izin" **[TBD]** |
| **Viewer** | Baca-saja: dashboard, peta, detail yang diizinkan, laporan yang tersedia. **Tidak dapat** menambah/mengubah/menghapus (PDF §3.3). | [TERKONFIRMASI] (baca-saja); atribut yang boleh dilihat & kebijakan login **[TBD]** |

> Tidak ada peran lain selain Admin, Petugas, Viewer (kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §1). Pengunjung tak terautentikasi hanya dapat mengakses halaman Landing/Login (FR-AUTH-001/002); apakah ada akses publik ke peta bergantung pada keputusan kebijakan login Viewer (FR-AUTH-005, **[TBD]**).

## 3. Prinsip Pelabelan Sel dan Aturan

PDF §9 sendiri menyatakan matriks hak akses sebagai **"rancangan awal"** dan §13 menyatakan kewenangan role yang belum dikonfirmasi berstatus **usulan**. Maka pelabelan di folder ini mengikuti prinsip berikut:

| Label | Dipakai bila … | Contoh |
|---|---|---|
| **[TERKONFIRMASI]** | Dinyatakan tegas sebagai definisi/keputusan di PDF dan tidak tercantum pada daftar konfirmasi §12 maupun kualifikator "jika/sesuai". | Viewer tidak dapat menambah/mengubah/menghapus (§3.3); Kelola pengguna & Konfigurasi hanya Admin (§3.1, §5, §8, §9). |
| **[USULAN]** | Tertulis di matriks §9 / rancangan awal tetapi pihak PLN belum mengonfirmasi. | Admin dapat tambah/edit data (§9). |
| **[ASUMSI]** | Inferensi penulis PRD agar sistem dapat dibangun/diuji; wajib divalidasi. | Admin dan Petugas boleh melihat penanda "belum lengkap". |
| **[TBD]** | PDF sengaja menyisakan keputusan (mis. "Terbatas", "sesuai izin") atau tercantum di §12. Disertai alasan + rekomendasi. | Cakupan "sesuai tugas" Petugas. |

Di tabel, label disingkat: **[K]** = TERKONFIRMASI, **[U]** = USULAN, **[A]** = ASUMSI, **[T]** = TBD.

## 4. Keputusan Terbuka yang Berdampak pada Folder Ini (Kandidat OQ)

| Kandidat OQ | Pertanyaan ke PLN (PDF §12) | Dibahas di |
|---|---|---|
| Kebijakan login Viewer | Apakah Viewer wajib login atau ada akses publik untuk peta/dashboard? (§5, §6.3) | [02-permission-matrix.md](02-permission-matrix.md) §4.1, [03-rbac-rules.md](03-rbac-rules.md) |
| Atribut yang boleh dilihat Viewer | Atribut/dokumen mana yang boleh ditampilkan ke Viewer? (§12, §10) | [02-permission-matrix.md](02-permission-matrix.md) §4.3 |
| Persetujuan perubahan Petugas | Perlukah perubahan Petugas disetujui Admin? (§6.2, §11.2, §12) | [02-permission-matrix.md](02-permission-matrix.md) §4.6 |
| Wewenang mengubah konfigurasi | Siapa berwenang mengubah konfigurasi sistem? (§12) | [02-permission-matrix.md](02-permission-matrix.md) §4.5 |
| Cakupan "sesuai tugas" Petugas | Wilayah/kelompok infrastruktur apa yang menjadi penugasan Petugas? (§3.2, §9) | [02-permission-matrix.md](02-permission-matrix.md) §4.2 |
| Makna "Terbatas" hapus Admin & "Tidak disarankan" Petugas | Kebijakan penghapusan permanen (§9) | [02-permission-matrix.md](02-permission-matrix.md) §4.4 |
| Akses laporan "sesuai izin" | Laporan mana, untuk siapa, boleh diunduh atau hanya dilihat? (§9, §3.3) | [02-permission-matrix.md](02-permission-matrix.md) §4.7 |

## 5. Keterkaitan

- Modul fungsional yang menegakkan aturan ini: FR-AUTH-004 (RBAC), FR-AUTH-005 (Viewer), FR-VAL-006 (visibilitas), FR-USR-001…006 (akun & role), FR-CFG, FR-RPT-004 (akses laporan), FR-AUD-001 (audit akses).
- Diagram: [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md), [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md), [ia-01-navigation](../11-diagrams/ia/ia-01-navigasi.md).
