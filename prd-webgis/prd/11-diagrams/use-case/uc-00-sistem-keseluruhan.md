# Use Case Diagram — Sistem Keseluruhan (`uc-00-sistem-keseluruhan`)

> **Jenis Diagram:** UML Use Case Diagram (PlantUML) · **Cakupan:** Seluruh sistem **ACEH POWER MAP (WebGIS)** · **Sumber PDF:** §1, §3, §5, §6, §8, §9

## 1. Ringkasan Tujuan Diagram

Diagram ini menyajikan peta menyeluruh interaksi antara ketiga peran pengguna sistem (**Admin**, **Petugas**, dan **Viewer**) terhadap kapabilitas fungsional utama **ACEH POWER MAP**. Use case dikelompokkan ke dalam tiga paket hak akses — *Umum (semua role)*, *Pengelolaan Data (Admin & Petugas)*, dan *Administrasi (khusus Admin)* — guna memperlihatkan batas kewenangan secara tegas sejak tingkat sistem sebelum dirinci ke lima diagram submodul (`uc-01` s.d. `uc-05`).

## 2. Visualisasi Diagram

![Use Case Diagram — ACEH POWER MAP (Sistem Keseluruhan)](uc-00-sistem-keseluruhan.png)

- **Versi Vektor (SVG):** [uc-00-sistem-keseluruhan.svg](uc-00-sistem-keseluruhan.svg)
- **Berkas Sumber (PlantUML):** [uc-00-sistem-keseluruhan.puml](uc-00-sistem-keseluruhan.puml)

## 3. Aktor & Peran

| Aktor | Tipe | Deskripsi & Kewenangan Utama | Sumber / Status |
|---|---|---|---|
| **Pengguna (abstrak)** | Aktor Abstrak (Induk) | Generalisasi dari seluruh peran yang mengakses fungsionalitas umum sistem (Login, Logout, Dashboard, Peta WebGIS, dan Laporan sesuai hak akses). | **[ASUMSI]** pemodelan UML untuk meringkas asosiasi bersama |
| **Viewer** | Aktor Konkret (`-|> Pengguna`) | Pengguna baca-saja yang melihat dashboard, peta infrastruktur, detail objek yang diizinkan, serta laporan tersedia; tidak dapat menambah, mengubah, atau menghapus data. | **[TERKONFIRMASI]** (PDF §3.3, §9); kebijakan login **[TBD]** |
| **Petugas** | Aktor Konkret (`-|> Pengguna`) | Pengelola operasional data infrastruktur (Gardu Induk, Pembangkit, Transmisi) sesuai penugasan, serta pemantau aktivitas pekerjaan dan laporan sesuai izin. | **[TERKONFIRMASI]** (PDF §3.2); lingkup tugas & persetujuan **[TBD]** |
| **Admin** | Aktor Konkret (`-|> Pengguna`) | Pengelola penuh seluruh data infrastruktur, akun pengguna & role, konfigurasi sistem non-teknis, pemantauan aktivitas/audit, dan laporan penuh. | **[TERKONFIRMASI]** (PDF §3.1, §8, §9) |

## 4. Penjelasan Use Case & Relasi

### 4.1 Daftar Use Case pada Diagram

| Paket | ID | Nama Use Case | Aktor Terkait | Ringkasan |
|---|---|---|---|---|
| **Umum (semua role)** | `UC-001` | Login | `Pengguna` (Admin, Petugas, Viewer) | Autentikasi pengguna internal menggunakan akun terdaftar; kebijakan login Viewer **[TBD]**. |
| Umum | `UC-002` | Logout | `Pengguna` (Admin, Petugas, Viewer) | Mengakhiri sesi aktif pengguna secara aman dan mencatat aktivitas keluar. |
| Umum | `UC-003` | Lihat Dashboard | `Pengguna` (Admin, Petugas, Viewer) | Menampilkan ringkasan statistik, grafik, dan akses cepat yang disesuaikan dengan role pengguna. |
| Umum | `UC-004` | Lihat Peta WebGIS | `Pengguna` (Admin, Petugas, Viewer) | Menampilkan peta interaktif Aceh (OSM, batas wilayah, layer GI, Pembangkit, dan Transmisi). |
| Umum | `UC-005` | Lihat Detail Objek | `Pengguna` (melalui `UC-004`) | Menampilkan informasi atribut, lokasi, sumber/waktu data, dan dokumentasi objek sesuai izin role. |
| Umum | `UC-006` | Cari & Filter Data | `Pengguna` (memperluas `UC-004`) | Mencari dan menyaring objek infrastruktur pada peta/daftar berdasarkan kata kunci atau kriteria. |
| Umum | `UC-017` | Lihat Laporan | `Pengguna` (Admin; Petugas/Viewer sesuai izin) | Menampilkan rekapitulasi data infrastruktur sesuai hak akses role. |
| Umum | `UC-018` | Unduh Laporan | `Pengguna` (memperluas `UC-017`) | Mengunduh/mengekspor data laporan sesuai izin (format berkas **[TBD]**). |
| **Pengelolaan Data (Admin & Petugas)** | `UC-007` | Kelola Gardu Induk | `Admin`, `Petugas` | Pengelolaan daftar, tambah, ubah, dokumentasi, dan hapus terbatas data Gardu Induk. |
| Pengelolaan Data | `UC-008` | Kelola Pembangkit | `Admin`, `Petugas` | Pengelolaan daftar, tambah, ubah, dokumentasi, dan hapus terbatas data Pembangkit. |
| Pengelolaan Data | `UC-009` | Kelola Transmisi | `Admin`, `Petugas` | Pengelolaan daftar, tambah, ubah atribut, geometri jalur aktual, dan hapus terbatas data Transmisi. |
| Pengelolaan Data | `UC-019` | Lihat Aktivitas / Audit | `Admin`, `Petugas` | Memantau aktivitas perubahan data terbaru (Admin: seluruh sistem; Petugas: aktivitas pekerjaan sendiri **[ASUMSI]**). |
| **Administrasi (khusus Admin)** | `UC-014` | Kelola Pengguna | `Admin` | Menambah, mengubah, mengaktifkan/menonaktifkan akun, menetapkan role, reset sandi, dan penugasan Petugas. |
| Administrasi | `UC-016` | Konfigurasi Sistem | `Admin` | Mengatur parameter non-teknis aplikasi (identitas, tampilan, peta, kategori data, laporan, pemeliharaan). |

### 4.2 Relasi Antar Aktor & Use Case

| Asal | Jenis Relasi | Tujuan | Makna Bisnis & Teknis |
|---|---|---|---|
| `Viewer`, `Petugas`, `Admin` | Generalisasi (`-\|>`) | `Pengguna (abstrak)` | Ketiga peran mewarisi seluruh asosiasi dasar pada paket *Umum (semua role)* tanpa pengulangan garis di diagram. |
| `UC-004` (Lihat Peta WebGIS) | `<<include>>` | `UC-005` (Lihat Detail Objek) | Pada level gambaran keseluruhan sistem, penyediaan informasi detail objek dimodelkan sebagai kapabilitas inti yang menyertai tampilan peta WebGIS (pada diagram rinci [uc-03-peta-webgis.md](uc-03-peta-webgis.md), aksi klik detail oleh pengguna dirinci sebagai `<<extend>>` opsional). |
| `UC-006` (Cari & Filter Data) | `<<extend>>` | `UC-004` (Lihat Peta WebGIS) | Pengguna dapat secara opsional mencari dan menyaring objek saat mengeksplorasi peta WebGIS. |
| `UC-018` (Unduh Laporan) | `<<extend>>` | `UC-017` (Lihat Laporan) | Pengunduhan berkas laporan merupakan ekstensi opsional setelah pengguna membuka rekap laporan (dan hanya bila role berizin). |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kebijakan login Viewer (`OQ-009`):** PDF §5 menyatakan *"Kebijakan login Viewer ditetapkan kemudian"*. Diagram menempatkan `Viewer` mewarisi `UC-001` dengan catatan bahwa kewajiban login masih menunggu keputusan PT PLN (Persero) UID Aceh (rekomendasi bawaan: wajib login).
- **[TBD] Cakupan penugasan Petugas & persetujuan Admin (`OQ-011`, `OQ-006`):** PDF §9 menulis Petugas dapat menambah/mengubah data *"sesuai tugas"*, serta persetujuan Admin atas perubahan Petugas berstatus opsional/Fase 2 (`FR-VAL-008`).
- **[TBD] Izin akses laporan Petugas & Viewer (`OQ-027`):** `UC-017`/`UC-018` berada di paket *Umum*, namun eksekusinya dibatasi sesuai izin per role (PDF §9: *"Sesuai izin"*).
- **[ASUMSI] Abstraksi aktor `Pengguna`:** Tidak disebut secara eksplisit di PDF, digunakan murni sebagai konvensi UML untuk keterbacaan diagram.

## 6. Keterlacakan ke Dokumen PRD

- **Spesifikasi 20 Use Case:** [uc-spesifikasi.md](uc-spesifikasi.md)
- **Diagram Use Case Rinci:** [uc-01-autentikasi.md](uc-01-autentikasi.md) · [uc-02-infrastruktur.md](uc-02-infrastruktur.md) · [uc-03-peta-webgis.md](uc-03-peta-webgis.md) · [uc-04-pengguna-konfigurasi.md](uc-04-pengguna-konfigurasi.md) · [uc-05-laporan-audit.md](uc-05-laporan-audit.md)
- **Persyaratan Fungsional:** [FR-AUTH-autentikasi.md](../../04-functional-requirements/FR-AUTH-autentikasi.md) · [FR-DASH-dashboard.md](../../04-functional-requirements/FR-DASH-dashboard.md) · [FR-MAP-peta-webgis.md](../../04-functional-requirements/FR-MAP-peta-webgis.md) · [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) · [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md) · [FR-USR-pengguna.md](../../04-functional-requirements/FR-USR-pengguna.md) · [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) · [FR-RPT-laporan.md](../../04-functional-requirements/FR-RPT-laporan.md) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Peran & Matriks Izin:** [01-roles.md](../../02-roles-permissions/01-roles.md) · [02-permission-matrix.md](../../02-roles-permissions/02-permission-matrix.md)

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

title Use Case Diagram — ACEH POWER MAP (Sistem Keseluruhan)

actor "Pengguna\n(abstrak)" as Pengguna
actor "Viewer" as Viewer
actor "Petugas" as Petugas
actor "Admin" as Admin
Viewer -up-|> Pengguna
Petugas -up-|> Pengguna
Admin -up-|> Pengguna

rectangle "ACEH POWER MAP (WebGIS)" {
  package "Umum (semua role)" {
    usecase "UC-001\nLogin" as UC001
    usecase "UC-002\nLogout" as UC002
    usecase "UC-003\nLihat Dashboard" as UC003
    usecase "UC-004\nLihat Peta WebGIS" as UC004
    usecase "UC-005\nLihat Detail Objek" as UC005
    usecase "UC-006\nCari & Filter Data" as UC006
    usecase "UC-017\nLihat Laporan" as UC017
    usecase "UC-018\nUnduh Laporan" as UC018
  }
  package "Pengelolaan Data (Admin & Petugas)" {
    usecase "UC-007\nKelola Gardu Induk" as UC007
    usecase "UC-008\nKelola Pembangkit" as UC008
    usecase "UC-009\nKelola Transmisi" as UC009
    usecase "UC-019\nLihat Aktivitas / Audit" as UC019
  }
  package "Administrasi (khusus Admin)" {
    usecase "UC-014\nKelola Pengguna" as UC014
    usecase "UC-016\nKonfigurasi Sistem" as UC016
  }
}

Pengguna --> UC001
Pengguna --> UC002
Pengguna --> UC003
Pengguna --> UC004
Pengguna --> UC017
Petugas --> UC007
Petugas --> UC008
Petugas --> UC009
Petugas --> UC019
Admin --> UC007
Admin --> UC008
Admin --> UC009
Admin --> UC019
Admin --> UC014
Admin --> UC016

UC004 .> UC005 : <<include>>
UC006 .> UC004 : <<extend>>
UC018 .> UC017 : <<extend>>

note right of Viewer
  Login Viewer: kebijakan ditetapkan
  kemudian (TBD). Viewer hanya membaca.
end note
note left of Petugas
  Tambah/ubah "sesuai tugas";
  persetujuan Admin = TBD.
end note
@enduml
```
