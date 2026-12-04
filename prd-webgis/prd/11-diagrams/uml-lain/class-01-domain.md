# Class Diagram — Model Domain Konseptual (`class-01-domain`)

> **Jenis UML:** UML Class Diagram (PlantUML) · **Status:** Konseptual **[ASUMSI]** · **Sumber PDF:** §3, §4, §8, §10, §11.2, §12

## 1. Jenis UML & Tujuan Diagram

Diagram kelas (*Class Diagram*) ini memodelkan entitas domain objek **ACEH POWER MAP** secara konseptual beserta pewarisan, atribut, dan multiplisitas antar kelas. Berbeda dari [erd-01-utama.md](../erd/erd-01-utama.md) yang berfokus pada struktur tabel relasional dan kunci primer/asing MySQL, diagram kelas ini memperkenalkan kelas abstrak **`AsetInfrastruktur`** untuk mengekspresikan atribut dan relasi bersama (status aset, sumber data, dokumentasi pendukung, kelengkapan, dan *soft delete*) yang diwarisi oleh **`GarduInduk`**, **`Pembangkit`**, dan **`Transmisi`**.

## 2. Visualisasi Diagram

![Class Diagram (Model Domain Konseptual) — ACEH POWER MAP](class-01-domain.png)

- **Versi Vektor (SVG):** [class-01-domain.svg](class-01-domain.svg)
- **Berkas Sumber (PlantUML):** [class-01-domain.puml](class-01-domain.puml)

## 3. Penjelasan Kelas, Relasi & Aturan Bisnis Kunci

### 3.1 Kelompok Kelas Domain (17 Kelas)

| Kelompok | Kelas | Peran Domain & Atribut Khas |
|---|---|---|
| **Abstraksi & Aset Inti** | `AsetInfrastruktur` *(abstract)* | Superkelas konseptual pemegang atribut bersama: `id`, `nama`, `kode_aset` (opsional), `diperbarui_pada`, `dihapus_pada` (*soft delete* **[TBD]**), dan `status_kelengkapan`. |
| Aset Inti | `GarduInduk` (`--\|> AsetInfrastruktur`) | Aset titik gardu induk: `keterangan_lokasi`, `latitude`, `longitude`, `kapasitas` (opsional), `jumlah_transformator` (opsional). |
| Aset Inti | `Pembangkit` (`--\|> AsetInfrastruktur`) | Aset titik pembangkit listrik: `keterangan_lokasi`, `latitude`, `longitude`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi` (opsional). |
| Aset Inti | `Transmisi` (`--\|> AsetInfrastruktur`) | Aset garis jaringan transmisi: `panjang_jalur` (opsional), `jumlah_sirkit` (opsional), dan `geometri` bertipe GeoJSON `LineString`/`MultiLineString`. |
| **Akses & Pengguna** | `Peran`, `Pengguna`, `PenugasanPetugas` (`<<TBD>>`) | Model RBAC 3 peran (`Admin \| Petugas \| Viewer`), akun internal ter-hash (`sandi_hash`, `aktif`), dan lingkup penugasan Petugas. |
| **Wilayah & Kategori Master** | `KabupatenKota`, `BatasWilayah`, `JenisPembangkit`, `KategoriTegangan`, `StatusAset` | Referensi spasial batas wilayah (`Polygon`/`MultiPolygon`) serta 3 master kategori yang dikonfigurasi Admin (`FR-CFG-004`). |
| **Tata Kelola, Audit & Konfigurasi** | `SumberData`, `DokumenPendukung`, `AuditLog`, `Pengaturan`, `PermintaanPerubahan` (`<<Fase 2, TBD>>`) | Keterlacakan sumber data resmi, lampiran berkas dengan bendera visibilitas Viewer, pencatatan aktivitas (+ `nilai_lama`/`nilai_baru` Fase 2), pengaturan web *key-value*, serta antrean persetujuan perubahan Petugas. |

### 3.2 Multiplisitas & Aturan Bisnis Kunci

1. **Pewarisan Tunggal Aset (`AsetInfrastruktur`):** Menjamin `GarduInduk`, `Pembangkit`, dan `Transmisi` secara seragam terikat ke satu `StatusAset` (`1`), satu `SumberData` (`1`), dan nol atau lebih `DokumenPendukung` (`0..*`).
2. **Relasi Ganda `GarduInduk` ↔ `Transmisi`:** Setiap `Transmisi` dapat terhubung opsional (`0..1`) ke satu `GarduInduk` sebagai **GI asal** dan satu `GarduInduk` sebagai **GI tujuan** (`FR-TRM-008`).
3. **Kardinalitas Wilayah:** `KabupatenKota` memiliki tepat `0..1` `BatasWilayah` serta menaungi `0..*` `GarduInduk` dan `0..*` `Pembangkit` (sedangkan `Transmisi` dapat melintasi lebih dari satu kabupaten/kota sehingga tidak diikat ke satu `KabupatenKota`).
4. **Kardinalitas Akses:** Setiap `Pengguna` memiliki tepat satu `Peran` (`1`), dapat memiliki `0..*` `AuditLog`, `0..*` `PenugasanPetugas`, dan `0..*` `PermintaanPerubahan`.

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[ASUMSI] Seluruh model domain bersifat konseptual:** PDF §12 menyatakan format dan atribut resmi GI, Pembangkit, dan Transmisi masih menunggu konfirmasi PT PLN (Persero) UID Aceh (`OQ-001`, `OQ-002`).
- **[ASUMSI] Pemetaan ke PHP Native & MySQL:** Karena backend memakai PHP Native (bukan ORM penuh), superkelas abstrak `AsetInfrastruktur` adalah abstraksi konseptual/antarmuka — pada skema tabel fisik MySQL setiap aset direalisasikan sebagai tabel terpisah (`GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI`) sebagaimana terlihat pada [erd-01-utama.md](../erd/erd-01-utama.md).
- **[TBD] Kelas & atribut berlabel TBD/Fase 2:** `PenugasanPetugas` (`OQ-011`), `PermintaanPerubahan` (`OQ-006`), `DokumenPendukung.boleh_ditampilkan_viewer` (`OQ-005`), `dihapus_pada` (`OQ-010`), dan `AuditLog.nilai_lama`/`nilai_baru` (`FR-AUD-003`).

## 5. Tautan Dokumen PRD Terkait

- **Pemodelan Data:** [01-entitas-atribut.md](../../07-data/01-entitas-atribut.md) · [02-erd.md](../../07-data/02-erd.md) · [03-lifecycle-retensi.md](../../07-data/03-lifecycle-retensi.md)
- **Diagram Terkait:** [erd-01-utama.md](../erd/erd-01-utama.md) · [state-01-status-aset.md](state-01-status-aset.md) · [state-02-status-verifikasi-data.md](state-02-status-verifikasi-data.md)

## 6. Kode Sumber PlantUML

```plantuml
@startuml
skinparam shadowing false
skinparam dpi 120
skinparam backgroundColor white
skinparam defaultFontName Arial
skinparam classBorderColor #0B5EA8
skinparam classBackgroundColor #F4F9FD
skinparam componentBorderColor #0B5EA8
skinparam componentBackgroundColor #F4F9FD
skinparam nodeBorderColor #0B5EA8
skinparam nodeBackgroundColor #F4F9FD
skinparam activityBorderColor #0B5EA8
skinparam activityBackgroundColor #F4F9FD
skinparam ArrowColor #333333

title Class Diagram (Model Domain Konseptual) — ACEH POWER MAP [ASUMSI]

class Peran {
  +id: int
  +nama: string <<Admin | Petugas | Viewer>>
}

class Pengguna {
  +id: int
  +nama: string
  +identitas_login: string
  +sandi_hash: string
  +aktif: boolean
  +dibuat_pada: datetime
}

class PenugasanPetugas <<TBD>> {
  +id: int
  +cakupan: string
}

abstract class AsetInfrastruktur <<konseptual>> {
  +id: int
  +nama: string
  +kode_aset: string [opsional]
  +diperbarui_pada: datetime
  +dihapus_pada: datetime [soft delete - TBD]
  +status_kelengkapan: string
}

class GarduInduk {
  +keterangan_lokasi: string
  +latitude: decimal
  +longitude: decimal
  +kapasitas: decimal [opsional]
  +jumlah_transformator: int [opsional]
}

class Pembangkit {
  +keterangan_lokasi: string
  +latitude: decimal
  +longitude: decimal
  +kapasitas_terpasang: decimal [opsional]
  +jumlah_unit: int [opsional]
  +tahun_operasi: int [opsional]
}

class Transmisi {
  +panjang_jalur: decimal [opsional]
  +jumlah_sirkit: int [opsional]
  +geometri: GeoJSON <<LineString/MultiLineString>>
}

class KabupatenKota {
  +id: int
  +nama: string
}

class BatasWilayah {
  +id: int
  +geometri: GeoJSON <<Polygon/MultiPolygon>>
}

class JenisPembangkit {
  +id: int
  +nama: string
}

class KategoriTegangan {
  +id: int
  +nama: string
}

class StatusAset {
  +id: int
  +nama: string
}

class SumberData {
  +id: int
  +nama_sumber: string
  +tanggal_data: date
}

class DokumenPendukung {
  +id: int
  +jenis_aset: string
  +aset_id: int
  +nama_berkas: string
  +path: string
  +boleh_ditampilkan_viewer: boolean <<TBD>>
}

class AuditLog {
  +id: int
  +aksi: string
  +entitas: string
  +entitas_id: int
  +nilai_lama: json <<Fase 2>>
  +nilai_baru: json <<Fase 2>>
  +waktu: datetime
}

class Pengaturan {
  +kunci: string
  +nilai: string
  +kelompok: string
}

class PermintaanPerubahan <<Fase 2, TBD>> {
  +id: int
  +status: string
  +payload: json
}

AsetInfrastruktur <|-- GarduInduk
AsetInfrastruktur <|-- Pembangkit
AsetInfrastruktur <|-- Transmisi

Peran "1" -- "0..*" Pengguna : memiliki
Pengguna "1" -- "0..*" AuditLog : mencatat
Pengguna "1" -- "0..*" PenugasanPetugas : ditugaskan
Pengguna "1" -- "0..*" PermintaanPerubahan : mengajukan

KabupatenKota "1" -- "0..1" BatasWilayah : memiliki
KabupatenKota "1" -- "0..*" GarduInduk : berlokasi di
KabupatenKota "1" -- "0..*" Pembangkit : berlokasi di

JenisPembangkit "1" -- "0..*" Pembangkit : mengategorikan
KategoriTegangan "0..1" -- "0..*" GarduInduk : tegangan operasi
KategoriTegangan "0..1" -- "0..*" Transmisi : tegangan
StatusAset "1" -- "0..*" AsetInfrastruktur : berstatus
SumberData "1" -- "0..*" AsetInfrastruktur : bersumber dari
AsetInfrastruktur "1" -- "0..*" DokumenPendukung : dilampiri

GarduInduk "0..1" -- "0..*" Transmisi : GI asal
GarduInduk "0..1" -- "0..*" Transmisi : GI tujuan

note bottom of AsetInfrastruktur
  Seluruh nama kelas & tipe data bersifat
  model domain konseptual [ASUMSI].
  Atribut resmi menunggu konfirmasi PLN (PDF §12).
end note
@enduml
```
