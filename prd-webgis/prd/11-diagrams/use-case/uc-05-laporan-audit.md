# Use Case Diagram — Laporan & Audit Aktivitas (`uc-05-laporan-audit`)

> **Jenis Diagram:** UML Use Case Diagram (PlantUML) · **Modul:** `FR-RPT`, `FR-AUD` · **Sumber PDF:** §3, §5, §6, §7, §9, §11.1, §11.2

## 1. Ringkasan Tujuan Diagram

Diagram ini mendokumentasikan interaksi pengguna pada modul **Laporan (`FR-RPT`)** dan **Audit Aktivitas (`FR-AUD`)**, mencakup tampilan rekap laporan infrastruktur yang dilindungi pemeriksaan hak akses, penyaringan dan pengunduhan berkas laporan, pemantauan aktivitas terbaru, hingga fitur pengembangan bertahap berupa riwayat perubahan data rinci (Fase 2) dan notifikasi data perlu diperbarui (Fase 3).

## 2. Visualisasi Diagram

![Use Case — Laporan & Audit Aktivitas](uc-05-laporan-audit.png)

- **Versi Vektor (SVG):** [uc-05-laporan-audit.svg](uc-05-laporan-audit.svg)
- **Berkas Sumber (PlantUML):** [uc-05-laporan-audit.puml](uc-05-laporan-audit.puml)

## 3. Aktor & Peran

| Aktor | Kewenangan pada Modul Laporan & Audit | Status |
|---|---|---|
| **Admin** | Akses penuh melihat, menyaring, dan mengunduh laporan; melihat aktivitas terbaru seluruh pengguna; melihat riwayat perubahan rinci (Fase 2); dan menerima notifikasi data perlu diperbarui (Fase 3). | **[TERKONFIRMASI]** (PDF §3.1, §7.1, §9, §11.2) |
| **Petugas** | Melihat dan menyaring/mengunduh laporan *sesuai izin* (**[TBD]**); melihat aktivitas pekerjaan miliknya (`UC-019`); serta menerima notifikasi data perlu diperbarui pada cakupan tugasnya (Fase 3). | **[TERKONFIRMASI]** (PDF §3.2, §7.2); izin laporan **[TBD]** (PDF §9) |
| **Viewer** | Hanya dapat melihat (dan mengunduh jika diizinkan) laporan yang tersedia sesuai izin (**[TBD]**); tidak memiliki akses terhadap log aktivitas maupun audit perubahan. | **[TERKONFIRMASI]** tanpa audit (PDF §3.3); izin laporan **[TBD]** (PDF §9) |

## 4. Penjelasan Use Case & Relasi

### 4.1 Daftar Use Case pada Diagram

| ID / Elemen | Nama Use Case | Aktor | Ringkasan |
|---|---|---|---|
| `UC-017` | Lihat Rekap Laporan | Admin, Petugas, Viewer | Menampilkan ringkasan agregat dan tabel rekapitulasi data GI, Pembangkit, dan Transmisi sesuai cakupan izin role (`FR-RPT-001`). |
| `UCH` | Periksa Hak Akses Laporan | Sistem (`include`) | Memverifikasi hak akses role terhadap jenis laporan, kolom yang boleh tampil, serta hak unduh di sisi server (`FR-RPT-004`, `FR-VAL-006`). |
| `UCF` | Filter Laporan (kategori, wilayah, periode) | Pengguna (`extend`) | Menyaring isi laporan menurut jenis infrastruktur, kabupaten/kota, status aset, kategori tegangan/pembangkit, serta rentang periode (`FR-RPT-002`, `FR-RPT-005`). |
| `UC-018` | Unduh / Ekspor Laporan (format TBD) | Pengguna berizin (`extend`) | Mengekspor hasil rekap laporan sesuai filter aktif ke berkas unduhan (format CSV/XLSX/PDF **[TBD]**) dan mencatat aktivitas unduh (`FR-RPT-003`, `FR-RPT-005`). |
| `UC-019` | Lihat Aktivitas Terbaru | Admin, Petugas | Menampilkan daftar aktivitas penambahan, pembaruan, penghapusan, dan operasional terbaru di dashboard atau halaman aktivitas (`FR-AUD-002`). |
| `UCR` | Lihat Riwayat Perubahan (Fase 2) | Admin (`extend UC-019`) | Menelusuri log audit lengkap beserta perbandingan nilai lama vs nilai baru pada perubahan aset dan konfigurasi (`FR-AUD-003`, PDF §11.2). |
| `UCN` | Terima Notifikasi Data Perlu Diperbarui (Fase 3) | Admin, Petugas | Menerima pengingat otomatis ketika data aset melewati ambang usia pembaruan atau masih berstatus perlu diperiksa (`FR-AUD-004`, PDF §11.2). |

### 4.2 Relasi Antar Use Case

| Asal | Jenis Relasi | Tujuan | Makna & Aturan Bisnis |
|---|---|---|---|
| `UC-017` (Lihat Rekap Laporan) | `<<include>>` | Periksa Hak Akses Laporan | Setiap permintaan membuka laporan **wajib** melalui verifikasi RBAC dan penyaringan atribut di server (PDF §9). |
| Filter Laporan | `<<extend>>` | `UC-017` | Pengguna secara opsional menerapkan satu atau lebih filter untuk mempersempit hasil laporan. |
| `UC-018` (Unduh / Ekspor Laporan) | `<<extend>>` | `UC-017` | Aksi opsional setelah laporan tampil, hanya tersedia bila role memiliki izin mengunduh. |
| Lihat Riwayat Perubahan (Fase 2) | `<<extend>>` | `UC-019` (Lihat Aktivitas Terbaru) | Perluasan penelusuran log audit secara mendetail bagi Admin pada pengembangan bertahap Fase 2. |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Izin laporan untuk Petugas & Viewer (`OQ-027`):** PDF §9 menulis *"Sesuai izin"* untuk Petugas dan Viewer tanpa merinci batasan tabel/kolom atau izin unduh. Rekomendasi: Petugas mengakses laporan sesuai cakupan penugasan; Viewer mengakses rekap non-sensitif (izin unduh dikonfirmasi PLN).
- **[TBD] Format berkas & template resmi laporan (`OQ-012`, `OQ-008`):** Pilihan format unduh (CSV, XLSX, PDF) dan standar kop surat/tata letak PT PLN (Persero) UID Aceh belum ditetapkan.
- **[TBD] Ambang usia data untuk notifikasi pembaruan (`OQ-035`):** Fitur Fase 3 (`FR-AUD-004`) memerlukan ambang usia data (mis. 6 atau 12 bulan) sebagai parameter konfigurasi.
- **[ASUMSI] Cakupan aktivitas Petugas (`OQ-030`):** Pada `UC-019`, Petugas melihat riwayat aktivitas miliknya sendiri (sesuai redaksi PDF §7.2 *"Aktivitas penambahan dan pembaruan data oleh Petugas"*), sedangkan Admin melihat aktivitas seluruh pengguna.

## 6. Keterlacakan ke Dokumen PRD

- **Spesifikasi Use Case:** [uc-spesifikasi.md](uc-spesifikasi.md) (`UC-017`, `UC-018`, `UC-019`)
- **Persyaratan Fungsional:** [FR-RPT-laporan.md](../../04-functional-requirements/FR-RPT-laporan.md) (`FR-RPT-001` s.d. `FR-RPT-005`) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md) (`FR-AUD-001` s.d. `FR-AUD-004`)
- **Alur Pengguna & Diagram Terkait:** [alur-laporan.md](../../05-user-flows/alur-laporan.md) · [fc-05-laporan.md](../flowchart/fc-05-laporan.md)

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

title Use Case — Laporan & Audit Aktivitas

actor "Admin" as Admin
actor "Petugas" as Petugas
actor "Viewer" as Viewer

rectangle "Modul Laporan & Audit (FR-RPT / FR-AUD)" {
  usecase "UC-017\nLihat Rekap Laporan" as UC017
  usecase "Filter Laporan\n(kategori, wilayah, periode)" as UCF
  usecase "UC-018\nUnduh / Ekspor Laporan\n(format TBD)" as UC018
  usecase "Periksa Hak Akses\nLaporan" as UCH
  usecase "UC-019\nLihat Aktivitas Terbaru" as UC019
  usecase "Lihat Riwayat Perubahan\n(Fase 2)" as UCR
  usecase "Terima Notifikasi Data\nPerlu Diperbarui (Fase 3)" as UCN
}

Admin --> UC017
Petugas --> UC017
Viewer --> UC017
Admin --> UC019
Petugas --> UC019
Admin --> UCR
Admin --> UCN
Petugas --> UCN

UC017 ..> UCH : <<include>>
UC017 <.. UCF : <<extend>>
UC017 <.. UC018 : <<extend>>
UC019 <.. UCR : <<extend>>

note bottom of UCH
  Laporan: Admin = Ya;
  Petugas/Viewer = "sesuai izin" (TBD).
end note
@enduml
```
