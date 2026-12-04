# Flowchart — Laporan & Unduh Data (`fc-05-laporan`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-RPT`, `FR-VAL`, `FR-CFG`, `FR-AUD` · **Sumber PDF:** §5, §8, §9, §11.1, §11.2

## 1. Tujuan Diagram

Diagram alir ini mendokumentasikan proses mengakses halaman **Laporan**, memeriksa hak akses laporan per role, menampilkan ringkasan dan tabel rekap infrastruktur (termasuk *empty state*), memvalidasi serta menerapkan filter (kategori, wilayah, periode), hingga memverifikasi izin unduh, menyusun berkas laporan, dan mencatat aktivitas pengunduhan ke audit log.

## 2. Visualisasi Diagram

![Flowchart — Laporan & Unduh Data](fc-05-laporan.png)

- **Versi Vektor (SVG):** [fc-05-laporan.svg](fc-05-laporan.svg)
- **Berkas Sumber (Mermaid):** [fc-05-laporan.mmd](fc-05-laporan.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Pengguna membuka menu Laporan]) --> B{Role berhak melihat laporan?<br/>Admin: Ya; Petugas/Viewer: sesuai izin - TBD}
    B -- Tidak --> B1[Tolak akses 403 + catat] --> Z([Selesai])
    B -- Ya --> C[Tampilkan rekap data infrastruktur<br/>sesuai cakupan role]
    C --> D{Ada data?}
    D -- Tidak --> D1[Empty state: belum ada data pada filter ini]
    D -- Ya --> E
    D1 --> F
    E[Tampilkan tabel & ringkasan] --> F{Aksi pengguna}
    F -- Terapkan filter --> G[Pilih kategori / wilayah / periode - sesuai konfigurasi] --> H[Validasi filter] --> I{Valid?}
    I -- Tidak --> I1[Pesan validasi, mis. periode tidak logis] --> G
    I -- Ya --> C
    F -- Unduh --> J{Boleh mengunduh?}
    J -- Tidak --> J1[Tombol unduh tidak tersedia] --> F
    J -- Ya --> K[Susun berkas - format TBD]
    K --> L{Berhasil?}
    L -- Ya --> M[Berkas terunduh + catat aktivitas unduh]
    L -- Tidak --> L1[Pesan galat + coba lagi]
    M --> F
    L1 --> F
    F -- Selesai --> Z
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    class A,Z start
    class B1,I1,L1 err
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Verifikasi Hak Akses (`A` → `B`):** Pengguna membuka menu Laporan. Server memeriksa apakah role berhak melihat laporan (`FR-RPT-004`). Bila tidak, server menolak HTTP 403 dan mencatat percobaan akses (`B1` → `Z`).
2. **Pemuatan Rekapitulasi (`C` → `D` → `D1`/`E`):** Server mengambil data rekapitulasi GI, Pembangkit, dan Transmisi yang sudah disaring sesuai cakupan izin dan kolom yang diperbolehkan untuk role. Jika hasil kosong, sistem menampilkan *empty state* (`D1`); jika ada data, sistem merender ringkasan angka dan tabel (`E`).
3. **Interaksi Filter (`F` → `G` → `H` → `I`):** Pengguna memilih filter kategori infrastruktur, kabupaten/kota, status, atau rentang periode (sesuai konfigurasi `FR-CFG-005`). Server memvalidasi parameter filter (`H`–`I`); jika tidak logis (mis. tanggal akhir sebelum tanggal mulai), pesan validasi muncul (`I1`), jika valid rekap dimuat ulang (`C`).
4. **Pengunduhan Laporan (`F` → `J` → `K` → `L` → `M`):** Jika pengguna memilih **Unduh**, sistem memeriksa izin unduh (`J`). Bila tidak diizinkan, tombol tidak tersedia dan permintaan langsung ke server ditolak (`J1`). Bila diizinkan, server menyusun berkas ekspor sesuai filter aktif (`K`), mengirimkan berkas ke browser, dan mencatat aktivitas unduh ke `AUDIT_LOG` (`M`), atau menampilkan pesan galat + tombol coba lagi jika penyusunan berkas gagal (`L1`).
5. **Keluar (`F` → `Z`):** Pengguna meninggalkan halaman laporan saat selesai.

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Cabang Ya / Valid | Cabang Tidak / Gagal |
|---|---|---|---|
| `B` | Role berhak melihat laporan? (`[TBD]` untuk Petugas/Viewer) | Muat rekap data sesuai cakupan role (`C`). | Tolak HTTP 403 + catat audit (`B1` → `Z`). |
| `D` | Ada data pada filter aktif? | Tampilkan tabel & ringkasan (`E`). | Tampilkan *empty state* (`D1`) lalu tetap di pilihan aksi (`F`). |
| `F` | Aksi pengguna | Terapkan filter (`G`) / Unduh (`J`) / Selesai (`Z`). | — |
| `I` | Parameter filter valid? | Muat ulang rekap dengan filter baru (`C`). | Tampilkan pesan validasi filter (`I1` → `G`). |
| `J` | Role boleh mengunduh? | Susun berkas laporan (`K`). | Tombol unduh tidak tampil / tolak (`J1` → `F`). |
| `L` | Penyusunan berkas berhasil? | Unduh berkas + catat aktivitas unduh (`M`). | Tampilkan pesan galat + coba lagi (`L1`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Izin laporan untuk Petugas & Viewer (`OQ-027`):** PDF §9 menulis *"Sesuai izin"* untuk kedua peran tersebut; perlu konfirmasi PLN mengenai jenis laporan dan apakah Viewer/Petugas diizinkan mengunduh berkas.
- **[TBD] Format berkas & template resmi (`OQ-012`, `OQ-008`):** Pilihan format (CSV, XLSX, PDF) serta kop/tata letak laporan resmi PT PLN (Persero) UID Aceh belum ditetapkan.
- **[ASUMSI] Audit aktivitas unduh (`M`):** Setiap pengunduhan laporan dicatat pada `AUDIT_LOG` (pelaku, waktu, jenis/filter laporan) untuk akuntabilitas data infrastruktur kelistrikan.
- **[ASUMSI] Filter periode penuh pada Fase 2:** Filter dasar hadir pada MVP (`FR-RPT-002`), sementara ekspor fleksibel dengan pilihan periode & kategori lengkap diperluas pada Fase 2 (`FR-RPT-005`).

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-laporan.md](../../05-user-flows/alur-laporan.md)
- **Persyaratan Fungsional:** [FR-RPT-laporan.md](../../04-functional-requirements/FR-RPT-laporan.md) (`FR-RPT-001` s.d. `FR-RPT-005`) · [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) (`FR-CFG-005`) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-006`) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Diagram Terkait:** [uc-05-laporan-audit.md](../use-case/uc-05-laporan-audit.md)
