# Use Case Diagram — Autentikasi & Otorisasi (`uc-01-autentikasi`)

> **Jenis Diagram:** UML Use Case Diagram (PlantUML) · **Modul:** `FR-AUTH` · **Sumber PDF:** §3, §5, §6, §9, §12

## 1. Ringkasan Tujuan Diagram

Diagram ini merinci proses masuk (*login*), keluar (*logout*), pemeriksaan identitas dan status aktif akun, penentuan role untuk pengarahan otomatis ke dashboard masing-masing peran, pengakhiran sesi karena *timeout*, penolakan akses tidak sah, serta titik ekstensi akses tanpa login bagi **Viewer** apabila kebijakan PT PLN (Persero) UID Aceh mengizinkannya di kemudian hari.

## 2. Visualisasi Diagram

![Use Case — Autentikasi & Otorisasi](uc-01-autentikasi.png)

- **Versi Vektor (SVG):** [uc-01-autentikasi.svg](uc-01-autentikasi.svg)
- **Berkas Sumber (PlantUML):** [uc-01-autentikasi.puml](uc-01-autentikasi.puml)

## 3. Aktor & Peran

| Aktor | Peran dalam Modul Autentikasi | Status |
|---|---|---|
| **Admin** | Melakukan login menggunakan akun terdaftar untuk mengakses Dashboard Admin serta seluruh menu operasional dan administrasi; dapat melakukan logout. | **[TERKONFIRMASI]** (PDF §6.1) |
| **Petugas** | Melakukan login menggunakan akun Petugas untuk mengakses Dashboard Petugas dan pengelolaan data sesuai penugasan; dapat melakukan logout. | **[TERKONFIRMASI]** (PDF §6.2) |
| **Viewer** | Melakukan login jika diwajibkan kebijakan PLN (atau mengakses mode baca-saja tanpa login bila diizinkan); dapat melakukan logout saat menggunakan sesi terdaftar. | **[TERKONFIRMASI]** arah peran; kebijakan login **[TBD]** (PDF §5, §6.3) |

## 4. Penjelasan Use Case & Relasi

### 4.1 Daftar Use Case pada Diagram

| ID / Elemen | Nama Use Case | Jenis | Ringkasan |
|---|---|---|---|
| `UC-001` | Login | Utama | Pengguna memasukkan identitas dan sandi melalui halaman Landing/Login untuk memperoleh sesi terautentikasi. |
| `UC-002` | Logout | Utama | Pengguna mengakhiri sesi aktif di server dan kembali ke halaman Landing/Login. |
| `UCV` | Periksa Identitas & Status Akun | Pendukung (`include`) | Server memvalidasi kecocokan identitas & hash sandi serta memastikan status akun aktif (`aktif = true`). |
| `UCR` | Tentukan Role & Arahkan ke Dashboard | Pendukung (`include`) | Server memuat role akun (`Admin`, `Petugas`, atau `Viewer`) dan mengarahkan langsung ke dashboard sesuai role (`FR-DASH-004`). |
| `UCT` | Akhiri Sesi (timeout - TBD) | Ekstensi (`extend`) | Sistem mengakhiri sesi secara otomatis ketika batas waktu tidak aktif (*idle timeout*) terlampaui. |
| `UCG` | Akses Tanpa Login (jika kebijakan mengizinkan) | Ekstensi (`extend`) | Jalur alternatif khusus Viewer untuk membuka tampilan baca-saja terbatas tanpa autentikasi bila disetujui PLN (`FR-AUTH-005`). |
| `UCD` | Tolak Akses (403 / redirect login) | Ekstensi (`extend`) | Sistem menolak kredensial salah/akun nonaktif atau mengembalikan HTTP 403 / mengarahkan ke login saat sesi tidak sah atau role tidak berhak. |

### 4.2 Relasi Antar Use Case

| Asal | Jenis Relasi | Tujuan | Kondisi & Makna |
|---|---|---|---|
| `UC-001` (Login) | `<<include>>` | Periksa Identitas & Status Akun | Setiap upaya login **wajib** melalui verifikasi kredensial dan status aktif akun di sisi server. |
| `UC-001` (Login) | `<<include>>` | Tentukan Role & Arahkan ke Dashboard | Setiap login yang berhasil **wajib** memuat role dan melakukan routing otomatis ke dashboard sesuai role (PDF §6.1). |
| Akhiri Sesi (timeout) | `<<extend>>` | `UC-002` (Logout) | Memperluas mekanisme pengakhiran sesi secara otomatis ketika pengguna tidak aktif melewati ambang batas (`[TBD]`). |
| Tolak Akses (403 / redirect login) | `<<extend>>` | `UC-001` (Login) | Dipicu bila kredensial salah, akun nonaktif, batas gagal login tercapai, atau pengguna mengakses rute terlarang tanpa otorisasi. |
| Akses Tanpa Login | `<<extend>>` | `UC-001` (Login) | Hanya aktif untuk aktor `Viewer` jika konfigurasi kebijakan `FR-AUTH-005` diubah dari mode wajib login ke mode baca publik terbatas. |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kebijakan login Viewer (`FR-AUTH-005`, `OQ-009`):** Belum ditetapkan oleh PLN. Rekomendasi bawaan PRD adalah **Mode A (wajib login)** karena PDF §5 menyebut *"autentikasi pengguna internal"*, sembari menyiapkan mekanisme konfigurasi untuk Mode B/C bila diperlukan.
- **[TBD] Durasi *timeout* sesi & kebijakan keamanan login (`OQ-013`):** Batas waktu *idle timeout*, batas percobaan gagal login (*rate limiting*/penguncian sementara), kompleksitas sandi, dan kemungkinan integrasi SSO/MFA PLN belum ditentukan.
- **[ASUMSI] Tanpa registrasi mandiri (`OQ-020`):** Tidak terdapat use case daftar akun mandiri; seluruh akun dibuat oleh Admin melalui [uc-04-pengguna-konfigurasi.md](uc-04-pengguna-konfigurasi.md).
- **[ASUMSI] Pesan galat generik:** Saat login gagal, sistem tidak membedakan apakah identitas tidak ditemukan atau sandi keliru guna mencegah enumerasi akun.

## 6. Keterlacakan ke Dokumen PRD

- **Spesifikasi Use Case:** [uc-spesifikasi.md](uc-spesifikasi.md) (`UC-001`, `UC-002`)
- **Persyaratan Fungsional:** [FR-AUTH-autentikasi.md](../../04-functional-requirements/FR-AUTH-autentikasi.md) (`FR-AUTH-001` s.d. `FR-AUTH-005`) · [FR-DASH-dashboard.md](../../04-functional-requirements/FR-DASH-dashboard.md) (`FR-DASH-004`)
- **Alur Pengguna & Diagram Terkait:** [alur-login.md](../../05-user-flows/alur-login.md) · [fc-01-login-rbac.md](../flowchart/fc-01-login-rbac.md) · [sequence-01-login.md](../uml-lain/sequence-01-login.md)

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

title Use Case — Autentikasi & Otorisasi

actor "Admin" as Admin
actor "Petugas" as Petugas
actor "Viewer" as Viewer

rectangle "Modul Autentikasi (FR-AUTH)" {
  usecase "UC-001\nLogin" as UC001
  usecase "UC-002\nLogout" as UC002
  usecase "Periksa Identitas\n& Status Akun" as UCV
  usecase "Tentukan Role\n& Arahkan ke Dashboard" as UCR
  usecase "Akhiri Sesi\n(timeout - TBD)" as UCT
  usecase "Akses Tanpa Login\n(jika kebijakan mengizinkan)" as UCG
  usecase "Tolak Akses\n(403 / redirect login)" as UCD
}

Admin --> UC001
Petugas --> UC001
Viewer --> UC001
Admin --> UC002
Petugas --> UC002
Viewer --> UC002
Viewer --> UCG

UC001 ..> UCV : <<include>>
UC001 ..> UCR : <<include>>
UC002 <.. UCT : <<extend>>
UC001 <.. UCD : <<extend>>
UC001 <.. UCG : <<extend>>

note bottom of UCG
  FR-AUTH-005 [TBD]:
  kebijakan login Viewer
  belum ditetapkan PLN.
end note
@enduml
```
