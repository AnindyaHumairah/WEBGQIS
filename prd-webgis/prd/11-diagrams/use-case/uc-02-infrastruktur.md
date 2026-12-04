# Use Case Diagram — Pengelolaan Data Infrastruktur (`uc-02-infrastruktur`)

> **Jenis Diagram:** UML Use Case Diagram (PlantUML) · **Modul:** `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL` · **Sumber PDF:** §3, §4, §5, §6, §9, §10, §11.2, §12

## 1. Ringkasan Tujuan Diagram

Diagram ini mendekomposisi use case tingkat tinggi `UC-007` (Kelola Gardu Induk), `UC-008` (Kelola Pembangkit), dan `UC-009` (Kelola Transmisi) ke dalam pola operasi pengelolaan aset infrastruktur bersama: melihat daftar/detail, menambah aset, mengubah aset, menghapus terbatas, menginput geometri jalur Transmisi (`UC-010`), mengunggah dokumentasi pendukung (`UC-012`), menjalankan validasi data wajib (`UC-011`), mencatat sumber/waktu pembaruan dan audit log, serta alur persetujuan perubahan Fase 2 (`UC-013`).

## 2. Visualisasi Diagram

![Use Case — Pengelolaan Data Infrastruktur (GI, Pembangkit, Transmisi)](uc-02-infrastruktur.png)

- **Versi Vektor (SVG):** [uc-02-infrastruktur.svg](uc-02-infrastruktur.svg)
- **Berkas Sumber (PlantUML):** [uc-02-infrastruktur.puml](uc-02-infrastruktur.puml)

## 3. Aktor & Peran

| Aktor | Kewenangan pada Modul Infrastruktur | Status |
|---|---|---|
| **Admin** | Melihat daftar/detail, menambah, mengubah, menghapus secara terbatas (**[TBD]**), dan meninjau/menyetujui perubahan Petugas (Fase 2, **[TBD]**) untuk seluruh aset GI, Pembangkit, dan Transmisi. | **[TERKONFIRMASI]** pengelolaan penuh (PDF §3.1, §9); hapus terbatas & persetujuan **[TBD]** |
| **Petugas** | Melihat daftar/detail, menambah, dan mengubah aset infrastruktur sesuai penugasan (**[TBD]**), termasuk koordinat/geometri dan dokumentasi pendukung jika diizinkan. Tidak diberi akses hapus permanen. | **[TERKONFIRMASI]** (PDF §3.2, §9); lingkup penugasan **[TBD]** |
| **Viewer** | Hanya dapat melihat daftar dan detail aset dengan penyaringan atribut/dokumen yang diizinkan di sisi server. | **[TERKONFIRMASI]** baca-saja (PDF §3.3, §9); daftar atribut izin **[TBD]** |

## 4. Penjelasan Use Case & Relasi

### 4.1 Daftar Use Case pada Diagram

| ID / Elemen | Nama Use Case | Cakupan Aset | Ringkasan |
|---|---|---|---|
| `UCL` | Lihat Daftar & Detail Aset | GI, Pembangkit, Transmisi | Menampilkan tabel berpaginasi/pencarian/filter serta halaman detail aset sesuai izin role (`UC-005`–`UC-009`). |
| `UCA` | Tambah Aset | GI, Pembangkit, Transmisi | Memasukkan rekaman aset baru beserta atribut, koordinat titik atau geometri jalur, dan sumber data resmi (`UC-007`–`UC-009`). |
| `UCE` | Ubah Aset | GI, Pembangkit, Transmisi | Memperbarui atribut, koordinat/geometri, atau dokumentasi aset yang sudah ada (`UC-007`–`UC-009`). |
| `UCD` | Hapus Aset (terbatas - TBD) | GI, Pembangkit, Transmisi | Menghapus/mengarsipkan aset secara terbatas khusus Admin (disarankan *soft delete* pada MVP). |
| `UC-010` | Input / Ubah Geometri Jalur Transmisi | **Khusus Transmisi** | Memasukkan atau menyunting geometri `LineString`/`MultiLineString` GeoJSON yang mengikuti lintasan jalur transmisi sebenarnya. |
| `UC-012` | Unggah Dokumentasi Pendukung | GI, Pembangkit, Transmisi | Melampirkan berkas pendukung resmi (foto/dokumen) secara opsional pada saat tambah atau ubah aset. |
| `UC-011` | Validasi Data (kelengkapan, koordinat, geometri, duplikasi) | GI, Pembangkit, Transmisi | Pemeriksaan wajib di sisi server terhadap kelengkapan/format atribut, validitas koordinat/geometri dalam Aceh, dan duplikasi aset (PDF §10). |
| `UCS` | Catat Sumber & Waktu Pembaruan | GI, Pembangkit, Transmisi | Mencatat rujukan sumber data resmi dan stempel waktu pembaruan terakhir pada setiap penyimpanan (PDF §10). |
| `UCAUD` | Catat Aktivitas (Audit Log) | GI, Pembangkit, Transmisi | Merekam jejak pelaku, waktu, jenis aksi, dan identitas aset ke tabel `AUDIT_LOG` (PDF §6.1). |
| `UC-013` | Setujui Perubahan (Fase 2 - TBD) | GI, Pembangkit, Transmisi | Admin meninjau, menyetujui, atau menolak usulan perubahan data yang diajukan Petugas sebelum dipublikasikan (PDF §6.2, §11.2). |

### 4.2 Relasi Antar Use Case

| Asal | Jenis Relasi | Tujuan | Makna & Aturan Bisnis |
|---|---|---|---|
| `Tambah Aset`, `Ubah Aset` | `<<include>>` | `UC-011` (Validasi Data) | Tidak ada data aset baru atau perubahan yang boleh tersimpan tanpa melewati validasi server. |
| `Tambah Aset`, `Ubah Aset` | `<<include>>` | Catat Sumber & Waktu Pembaruan | Setiap data tersimpan **wajib** memiliki jejak sumber data dan stempel waktu pembaruan (`FR-VAL-005`). |
| `Tambah Aset`, `Ubah Aset`, `Hapus Aset` | `<<include>>` | Catat Aktivitas (Audit Log) | Seluruh operasi tulis/hapus pada data infrastruktur **wajib** dicatat pada audit log (`FR-AUD-001`). |
| `UC-010` (Input/Ubah Geometri Transmisi) | `<<extend>>` | `Tambah Aset`, `Ubah Aset` | Hanya dieksekusi pada aset **Transmisi** untuk menyediakan geometri jalur sebenarnya (bukan garis lurus perkiraan antarkota). |
| `UC-012` (Unggah Dokumentasi Pendukung) | `<<extend>>` | `Tambah Aset`, `Ubah Aset` | Operasi opsional bila aset memiliki dokumentasi pendukung yang diizinkan untuk dilampirkan. |
| `UC-013` (Setujui Perubahan) | `<<extend>>` | `Ubah Aset` | Aktif pada Fase 2 apabila PLN mewajibkan alur persetujuan Admin atas perubahan data oleh Petugas. |

## 5. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Format & atribut resmi aset (`OQ-001`, `OQ-002`):** Daftar atribut pada PDF §4 masih berupa rancangan awal (*"jika tersedia"*). Atribut wajib vs opsional dan format kode aset menunggu konfirmasi PT PLN (Persero) UID Aceh.
- **[TBD] Definisi "Hapus terbatas" (`OQ-010`):** PDF §9 menulis Admin = *Terbatas* dan Petugas = *Tidak disarankan*. Rekomendasi PRD: terapkan *soft delete* oleh Admin, blokir penghapusan oleh Petugas, dan lindungi GI yang masih direferensikan oleh Transmisi.
- **[TBD] Atribut & dokumen yang boleh dilihat Viewer (`OQ-005`):** Diagram mencantumkan catatan pembatasan tampilan Viewer; daftar atribut final menunggu keputusan PLN (default aman: *deny-by-default*).
- **[TBD] Metode input geometri Transmisi (`OQ-021`) & persetujuan Admin (`OQ-006`):** Unggah berkas GeoJSON vs digitasi di Leaflet serta aktivasi `UC-013` perlu dikonfirmasi sebelum desain rinci.
- **[ASUMSI] Batasan berkas dokumentasi (`OQ-018`):** Format diizinkan (mis. PDF/JPG/PNG) dan batas ukuran unggahan divalidasi di sisi server.

## 6. Keterlacakan ke Dokumen PRD

- **Spesifikasi Use Case:** [uc-spesifikasi.md](uc-spesifikasi.md) (`UC-007` s.d. `UC-013`)
- **Persyaratan Fungsional:** [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) · [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Alur Pengguna & Diagram Terkait:** [alur-kelola-data.md](../../05-user-flows/alur-kelola-data.md) · [fc-02-kelola-data-infrastruktur.md](../flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../flowchart/fc-03-validasi-data.md) · [activity-01-input-geometri-transmisi.md](../uml-lain/activity-01-input-geometri-transmisi.md) · [sequence-02-simpan-data.md](../uml-lain/sequence-02-simpan-data.md)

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

title Use Case — Pengelolaan Data Infrastruktur (GI, Pembangkit, Transmisi)

actor "Admin" as Admin
actor "Petugas" as Petugas
actor "Viewer" as Viewer

rectangle "Modul Infrastruktur (FR-GI / FR-PBK / FR-TRM / FR-VAL)" {
  usecase "Lihat Daftar &\nDetail Aset" as UCL
  usecase "Tambah Aset" as UCA
  usecase "Ubah Aset" as UCE
  usecase "Hapus Aset\n(terbatas - TBD)" as UCD
  usecase "UC-010\nInput / Ubah Geometri\nJalur Transmisi" as UCG
  usecase "UC-012\nUnggah Dokumentasi\nPendukung" as UCF
  usecase "UC-011\nValidasi Data\n(kelengkapan, koordinat,\ngeometri, duplikasi)" as UCV
  usecase "Catat Sumber &\nWaktu Pembaruan" as UCS
  usecase "Catat Aktivitas\n(Audit Log)" as UCAUD
  usecase "UC-013\nSetujui Perubahan\n(Fase 2 - TBD)" as UCAP
}

Viewer --> UCL
Petugas --> UCL
Petugas --> UCA
Petugas --> UCE
Admin --> UCL
Admin --> UCA
Admin --> UCE
Admin --> UCD
Admin --> UCAP

UCA ..> UCV : <<include>>
UCE ..> UCV : <<include>>
UCA ..> UCS : <<include>>
UCE ..> UCS : <<include>>
UCA ..> UCAUD : <<include>>
UCE ..> UCAUD : <<include>>
UCD ..> UCAUD : <<include>>
UCA <.. UCG : <<extend>>
UCE <.. UCG : <<extend>>
UCA <.. UCF : <<extend>>
UCE <.. UCF : <<extend>>
UCE <.. UCAP : <<extend>>

note right of UCG
  Hanya untuk aset Transmisi.
  Geometri harus jalur sebenarnya.
end note
note bottom of UCL
  Viewer: hanya atribut
  yang diizinkan (TBD).
end note
@enduml
```
