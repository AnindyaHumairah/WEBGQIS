# Use Case Diagram — Manajemen Pengguna & Konfigurasi Sistem (`uc-04-pengguna-konfigurasi`)

> **Jenis Diagram:** UML Use Case Diagram (PlantUML) · **Modul:** `FR-USR`, `FR-CFG` · **Sumber PDF:** §3.1, §5, §8, §9, §12

## 1. Ringkasan Tujuan Diagram

Diagram ini merinci dua modul administrasi yang secara eksklusif dimiliki oleh peran **Admin** — yaitu **Manajemen Akun Pengguna (`UC-014`)** dan **Konfigurasi Sistem (`UC-016`)** — sekaligus menegaskan batas keamanan sistem dari PDF §8: konfigurasi teknis sensitif (koneksi database, password server, *secret key*, dan keamanan server) **tidak** disediakan melalui formulir web Admin, melainkan dikelola di luar aplikasi oleh **Developer / Administrator Server**.

## 2. Visualisasi Diagram

![Use Case — Manajemen Pengguna & Konfigurasi Sistem (khusus Admin)](uc-04-pengguna-konfigurasi.png)

- **Versi Vektor (SVG):** [uc-04-pengguna-konfigurasi.svg](uc-04-pengguna-konfigurasi.svg)
- **Berkas Sumber (PlantUML):** [uc-04-pengguna-konfigurasi.puml](uc-04-pengguna-konfigurasi.puml)

## 3. Aktor & Peran

| Aktor | Tipe | Peran & Batasan | Status |
|---|---|---|---|
| **Admin** | Aktor Pengguna Internal | Mengelola seluruh siklus hidup akun pengguna (`Admin`, `Petugas`, `Viewer`) serta mengubah parameter konfigurasi aplikasi yang aman dikelola via web. | **[TERKONFIRMASI]** (PDF §3.1, §8, §9); kewenangan final konfigurasi **[TBD]** (PDF §12) |
| **Developer / Administrator Server** | `<<di luar aplikasi>>` | Mengelola konfigurasi teknis sensitif (koneksi MySQL, kredensial server, *secret key*, TLS/keamanan server) melalui lingkungan server/berkas konfigurasi. | **[TERKONFIRMASI]** (PDF §8) |

## 4. Penjelasan Use Case & Relasi

### 4.1 Daftar Use Case pada Diagram

| ID / Elemen | Nama Use Case | Aktor | Ringkasan |
|---|---|---|---|
| `UC-014` | Kelola Akun Pengguna | `Admin` | Halaman utama daftar, pencarian, dan kontrol pengelolaan seluruh akun pengguna internal (`FR-USR-001`). |
| `UCA` | Tambah Akun | `Admin` (`extend UC-014`) | Mendaftarkan akun internal baru dengan nama, identitas login unik, role, dan sandi awal (`FR-USR-002`). |
| `UCE` | Ubah Akun & Tetapkan Role | `Admin` (`extend UC-014`) | Memperbarui profil akun atau mengganti peran pengguna dengan proteksi Admin aktif terakhir (`FR-USR-003`). |
| `UCN` | Aktif / Nonaktifkan Akun | `Admin` (`extend UC-014`) | Mengubah status aktif akun; menonaktifkan akun langsung menghentikan sesi aktif dan mencegah login berikutnya (`FR-USR-004`). |
| `UC-015` | Reset Sandi | `Admin` (`extend UC-014`) | Mengatur ulang sandi akun pengguna secara terkontrol (`FR-USR-005`). |
| `UCP` | Tetapkan Penugasan Petugas (TBD) | `Admin` (`extend UC-014`) | Menetapkan lingkup penugasan (wilayah/kelompok aset) yang dapat dikelola oleh seorang Petugas (`FR-USR-006`). |
| `UC-016` | Konfigurasi Sistem | `Admin` | Pusat pengelolaan parameter non-teknis yang memengaruhi identitas, tampilan, peta, data master, laporan, dan pemeliharaan. |
| `UCI` | Atur Identitas & Tampilan Aplikasi | `Admin` (`extend UC-016`) | Mengubah nama aplikasi, logo, favicon, deskripsi (`FR-CFG-001`), warna tema, dan footer (`FR-CFG-002`). |
| `UCM` | Atur Peta (peta dasar, pusat, zoom, simbol, legenda) | `Admin` (`extend UC-016`) | Mengatur parameter peta dasar, titik tengah default, tingkat zoom awal, layer batas wilayah, simbol, dan legenda (`FR-CFG-003`). |
| `UCC` | Atur Kategori Data (jenis pembangkit, tegangan, status) | `Admin` (`extend UC-016`) | Mengelola tabel referensi kategori infrastruktur yang digunakan pada formulir, peta, dan laporan (`FR-CFG-004`). |
| `UCR` | Atur Format Laporan | `Admin` (`extend UC-016`) | Mengatur kolom, judul, filter bawaan, dan periode laporan (`FR-CFG-005`, P2). |
| `UC-020` | Mode Pemeliharaan & Pesan Pemberitahuan | `Admin` (`extend UC-016`) | Mengaktifkan/menonaktifkan mode pemeliharaan sistem serta menampilkan banner/pesan pemberitahuan (`FR-CFG-006`). |
| `UCT` | Konfigurasi Teknis (DB, secret, server) | `Developer / Administrator Server` | Pengaturan infrastruktur dan rahasia server yang secara tegas dikecualikan dari antarmuka web Admin (`FR-CFG-007`). |

### 4.2 Relasi Antar Use Case

| Asal | Jenis Relasi | Tujuan | Makna |
|---|---|---|---|
| `Tambah Akun`, `Ubah Akun & Tetapkan Role`, `Aktif / Nonaktifkan Akun`, `UC-015` (Reset Sandi), `Tetapkan Penugasan Petugas` | `<<extend>>` | `UC-014` (Kelola Akun Pengguna) | Seluruh aksi spesifik manajemen pengguna dipicu secara opsional dari halaman daftar pengguna. |
| `Atur Identitas & Tampilan`, `Atur Peta`, `Atur Kategori Data`, `Atur Format Laporan`, `UC-020` (Mode Pemeliharaan & Pesan Pemberitahuan) | `<<extend>>` | `UC-016` (Konfigurasi Sistem) | Seluruh kelompok parameter web merupakan perluasan pilihan tab/bagian pada modul Konfigurasi Sistem. |
| `Developer / Administrator Server` | Asosiasi (`-->`) | `Konfigurasi Teknis (DB, secret, server)` | Terpisah sepenuhnya dari aktor `Admin` untuk menegakkan batas keamanan PDF §8. |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kewenangan final konfigurasi sistem (`OQ-007`):** PDF §12 mencantumkan *"Siapa yang berwenang mengubah konfigurasi sistem"* sebagai butir konfirmasi PLN. Sementara waktu seluruh akun `Admin` aktif diberi akses dengan audit log nilai lama–baru.
- **[TBD] Mekanisme penugasan Petugas (`OQ-011`):** Bentuk cakupan penugasan (per kabupaten/kota, per jenis infrastruktur, atau per unit kerja PLN) belum ditetapkan.
- **[TBD] Kebijakan sandi & mekanisme reset (`OQ-013`):** Aturan kompleksitas sandi, apakah reset menggunakan sandi sementara atau tautan email, serta kewajiban ganti sandi mandiri masih menunggu keputusan PLN.
- **[TBD] Perilaku mode pemeliharaan terhadap Admin (`OQ-033`):** Disarankan akun Admin tetap dapat masuk saat mode pemeliharaan aktif agar dapat menonaktifkannya kembali, sementara non-Admin melihat halaman pemeliharaan.
- **[ASUMSI] Pemisahan halaman Pengguna vs Konfigurasi (`AMB-03`):** PDF §8 sempat mencantumkan kelompok "Pengguna" di tabel Konfigurasi, namun sesuai PDF §5 seluruh pengelolaan akun ditempatkan di modul Pengguna (`FR-USR`) agar tidak duplikatif.

## 6. Keterlacakan ke Dokumen PRD

- **Spesifikasi Use Case:** [uc-spesifikasi.md](uc-spesifikasi.md) (`UC-014`, `UC-015`, `UC-016`, `UC-020`)
- **Persyaratan Fungsional:** [FR-USR-pengguna.md](../../04-functional-requirements/FR-USR-pengguna.md) (`FR-USR-001` s.d. `FR-USR-006`) · [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) (`FR-CFG-001` s.d. `FR-CFG-007`)
- **Alur Pengguna & Diagram Terkait:** [alur-pengguna.md](../../05-user-flows/alur-pengguna.md) · [alur-konfigurasi.md](../../05-user-flows/alur-konfigurasi.md) · [fc-06-kelola-pengguna.md](../flowchart/fc-06-kelola-pengguna.md) · [fc-07-konfigurasi-sistem.md](../flowchart/fc-07-konfigurasi-sistem.md)

## 7. Kode Sumber PlantUML

```plantuml
@startuml
left to right direction
skinparam shadowing false
skinparam dpi 120
skinparam backgroundColor white
skinparam defaultFontName Arial
skinparam actorBorderColor #0B5EA8
skinparam actorBackgroundColor #E8F1FA
skinparam usecaseBorderColor #0B5EA8
skinparam usecaseBackgroundColor #F4F9FD
skinparam rectangleBorderColor #0B5EA8
skinparam rectangleBackgroundColor #FFFFFF
skinparam ArrowColor #333333
skinparam packageBorderColor #8A8A8A

title Use Case — Manajemen Pengguna & Konfigurasi Sistem (khusus Admin)

actor "Admin" as Admin
actor "Developer /\nAdministrator Server" as Dev <<di luar aplikasi>>

rectangle "Modul Pengguna & Konfigurasi (FR-USR / FR-CFG)" {
  usecase "UC-014\nKelola Akun Pengguna" as UC014
  usecase "Tambah Akun" as UCA
  usecase "Ubah Akun &\nTetapkan Role" as UCE
  usecase "Aktif / Nonaktifkan Akun" as UCN
  usecase "UC-015\nReset Sandi" as UC015
  usecase "Tetapkan Penugasan Petugas\n(TBD)" as UCP
  usecase "UC-016\nKonfigurasi Sistem" as UC016
  usecase "Atur Identitas &\nTampilan Aplikasi" as UCI
  usecase "Atur Peta\n(peta dasar, pusat, zoom,\nsimbol, legenda)" as UCM
  usecase "Atur Kategori Data\n(jenis pembangkit, tegangan, status)" as UCC
  usecase "Atur Format Laporan" as UCR
  usecase "UC-020\nMode Pemeliharaan &\nPesan Pemberitahuan" as UC020
  usecase "Konfigurasi Teknis\n(DB, secret, server)" as UCT
}

Admin --> UC014
Admin --> UC016
Dev --> UCT

UC014 <.. UCA : <<extend>>
UC014 <.. UCE : <<extend>>
UC014 <.. UCN : <<extend>>
UC014 <.. UC015 : <<extend>>
UC014 <.. UCP : <<extend>>
UC016 <.. UCI : <<extend>>
UC016 <.. UCM : <<extend>>
UC016 <.. UCC : <<extend>>
UC016 <.. UCR : <<extend>>
UC016 <.. UC020 : <<extend>>

note bottom of UCT
  Tidak tersedia sebagai formulir Admin
  (PDF §8). Dikelola developer /
  administrator server.
end note
@enduml
```
