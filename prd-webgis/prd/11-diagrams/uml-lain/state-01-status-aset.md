# State Machine Diagram — Siklus Hidup Rekaman Aset (`state-01-status-aset`)

> **Jenis UML:** UML State Machine Diagram (Mermaid `stateDiagram-v2`) · **Modul:** `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL` · **Sumber PDF:** §4, §6.2, §9, §10, §11.2

## 1. Jenis UML & Tujuan Diagram

Diagram mesin status (*State Machine Diagram*) ini memodelkan **siklus hidup rekaman data aset** (`GARDU_INDUK`, `PEMBANGKIT`, dan `TRANSMISI`) di dalam basis data aplikasi — mulai dari pengisian awal (`Draf`), penyimpanan aktif (`Tersimpan`), jalur opsional tinjauan perubahan Petugas (`MenungguPersetujuan` dan `Ditolak` pada Fase 2), hingga penghapusan sementara (`Terhapus` / *soft delete*), pemulihan, dan penghapusan permanen terbatas.

> **Penting:** Status siklus hidup rekaman ini **berbeda** dari *status operasional aset kelistrikan* (entitas master `STATUS_ASET` seperti beroperasi/pemeliharaan/rencana yang dikonfigurasi Admin pada `FR-CFG-004`).

## 2. Visualisasi Diagram

![State Machine Diagram — Siklus Hidup Rekaman Aset](state-01-status-aset.png)

- **Versi Vektor (SVG):** [state-01-status-aset.svg](state-01-status-aset.svg)
- **Berkas Sumber (Mermaid):** [state-01-status-aset.mmd](state-01-status-aset.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
stateDiagram-v2
    [*] --> Draf: Petugas/Admin mulai input
    Draf --> Tersimpan: Validasi lolos
    Draf --> Draf: Validasi gagal (perbaiki)
    Tersimpan --> MenungguPersetujuan: Perubahan Petugas<br/>(jika persetujuan diterapkan - TBD, Fase 2)
    MenungguPersetujuan --> Tersimpan: Admin menyetujui
    MenungguPersetujuan --> Ditolak: Admin menolak
    Ditolak --> Draf: Petugas merevisi
    Tersimpan --> Tersimpan: Ubah data
    Tersimpan --> Terhapus: Hapus (soft delete - TBD)
    Terhapus --> Tersimpan: Pulihkan (Admin - usulan)
    Terhapus --> [*]: Hapus permanen terbatas - TBD
    note right of Tersimpan
        Status operasional aset (kategori STATUS_ASET)
        bersifat atribut terpisah dan dikonfigurasi
        oleh Admin - nilai final TBD
    end note
```

## 3. Penjelasan State, Transisi & Aturan Bisnis Kunci

### 3.1 Daftar State

| State | Deskripsi | Visibilitas pada Peta & Laporan |
|---|---|---|
| `Draf` | Aset sedang diisi atau diperbaiki pada formulir sebelum lolos validasi server (`fc-03`). | Tidak tampil di peta maupun laporan. |
| `Tersimpan` | Rekaman aset sah, telah lolos validasi dan memiliki sumber data + waktu pembaruan; status aktif standar pada MVP. | Tampil di peta, daftar, dashboard, dan laporan (disaring sesuai izin role). |
| `MenungguPersetujuan` *(Fase 2, TBD)* | Usulan perubahan yang diajukan Petugas sedang berada di antrean tinjauan Admin (`PERMINTAAN_PERUBAHAN`). | Versi lama (jika ada) tetap tampil hingga disetujui; perubahan baru tidak langsung tampil ke Viewer. |
| `Ditolak` *(Fase 2, TBD)* | Usulan perubahan Petugas ditolak Admin disertai catatan alasan penolakan. | Tidak diterapkan ke data publik; Petugas dapat merevisi kembali ke `Draf`. |
| `Terhapus` *(soft delete, TBD)* | Rekaman ditandai dihapus (`dihapus_pada != NULL`) oleh Admin tanpa langsung memusnahkan data historis. | Disembunyikan dari peta, daftar aktif, dan laporan operasional; dapat dipulihkan Admin (**[USULAN]**). |

### 3.2 Aturan Bisnis Kunci

1. **Gerbang Validasi Wajib (`Draf` → `Tersimpan`):** Tidak ada rekaman yang dapat bertransisi ke `Tersimpan` jika gagal validasi kelengkapan, koordinat/geometri, duplikasi, atau sumber data (`Draf` → `Draf`).
2. **Pemisahan Status Siklus Hidup vs `STATUS_ASET`:** Atribut operasional aset kelistrikan (dikonfigurasi melalui `FR-CFG-004`) disimpan terpisah dan independen dari status rekaman basis data.
3. **Perlindungan Penghapusan (`Tersimpan` → `Terhapus` → `[*]`):** Penghapusan standar disarankan berupa *soft delete* oleh Admin (dengan opsi pemulihan `Terhapus` → `Tersimpan`), sedangkan hapus permanen (`Terhapus` → `[*]`) dibatasi sangat ketat atau dinonaktifkan dari antarmuka biasa sesuai PDF §9 (*"Terbatas"*).

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Aktivasi state `MenungguPersetujuan` & `Ditolak` (`OQ-006`):** Menunggu keputusan PLN apakah perubahan data Petugas wajib disetujui Admin (`FR-VAL-008`, Fase 2). Pada MVP, pembaruan yang lolos validasi langsung bertransisi `Tersimpan` → `Tersimpan`.
- **[TBD] Kebijakan *soft delete*, pemulihan, & hapus permanen (`OQ-010`):** Definisi operasional *"Hapus permanen: Terbatas"* (Admin) dan *"Tidak disarankan"* (Petugas) serta periode retensi sebelum hapus permanen (`OQ-015`) menunggu keputusan PLN.
- **[TBD] Nilai master `STATUS_ASET` (`OQ-029`):** Daftar status operasional aset kelistrikan menunggu ketetapan resmi PT PLN (Persero) UID Aceh.

## 5. Tautan Dokumen PRD Terkait

- **Siklus Hidup & Retensi Data:** [03-lifecycle-retensi.md](../../07-data/03-lifecycle-retensi.md)
- **Persyaratan Fungsional:** [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) · [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-008`)
- **Diagram Terkait:** [state-02-status-verifikasi-data.md](state-02-status-verifikasi-data.md) · [fc-02-kelola-data-infrastruktur.md](../flowchart/fc-02-kelola-data-infrastruktur.md)
