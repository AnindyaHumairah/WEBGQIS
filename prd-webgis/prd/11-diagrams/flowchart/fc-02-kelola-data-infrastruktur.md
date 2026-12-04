# Flowchart — Pengelolaan Data Infrastruktur (`fc-02-kelola-data-infrastruktur`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL`, `FR-AUD` · **Sumber PDF:** §3, §4, §5, §6, §9, §10, §11.2

## 1. Tujuan Diagram

Diagram ini mendokumentasikan alur pengelolaan operasional bersama untuk ketiga kelompok infrastruktur **ACEH POWER MAP** (**Gardu Induk**, **Pembangkit**, dan **Jaringan Transmisi**) oleh **Admin** dan **Petugas**, mencakup pencarian/daftar, lihat detail, tambah, ubah, hapus terbatas, pencabangan input geometri jalur Transmisi vs koordinat titik GI/Pembangkit, unggah dokumentasi pendukung, validasi sisi server, jalur opsional persetujuan Admin (Fase 2), penyimpanan, dan pencatatan audit log.

## 2. Visualisasi Diagram

![Flowchart — Pengelolaan Data Infrastruktur](fc-02-kelola-data-infrastruktur.png)

- **Versi Vektor (SVG):** [fc-02-kelola-data-infrastruktur.svg](fc-02-kelola-data-infrastruktur.svg)
- **Berkas Sumber (Mermaid):** [fc-02-kelola-data-infrastruktur.mmd](fc-02-kelola-data-infrastruktur.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Admin / Petugas membuka menu GI / Pembangkit / Transmisi]) --> B[Daftar aset: cari, filter, urut]
    B --> C{Pilih aksi}
    C -- Lihat detail --> D[Tampilkan detail aset] --> B
    C -- Tambah --> E[Buka formulir tambah]
    C -- Ubah --> F[Buka formulir ubah<br/>terisi data saat ini]
    C -- Hapus --> X{Peran berwenang menghapus?<br/>Terbatas - TBD}
    X -- Tidak --> X1[Tolak: tombol hapus tidak tersedia / 403] --> B
    X -- Ya --> X2[Konfirmasi hapus]
    X2 --> X3{Dikonfirmasi?}
    X3 -- Tidak --> B
    X3 -- Ya --> X4[Hapus - soft delete disarankan, TBD] --> L
    E --> G[Isi atribut + koordinat/geometri + sumber data]
    F --> G
    G --> G1{Aset Transmisi?}
    G1 -- Ya --> G2[Input / ubah geometri jalur<br/>lihat alur geometri] --> H
    G1 -- Tidak --> G3[Pilih koordinat di peta atau isi lat/long] --> H
    H[Opsional: unggah dokumentasi pendukung] --> I[Kirim formulir]
    I --> J[Validasi sisi server<br/>kelengkapan, format, koordinat, geometri, duplikasi<br/>lihat fc-03]
    J --> K{Valid?}
    K -- Tidak --> K1[Tampilkan galat per kolom<br/>data tidak disimpan] --> G
    K -- Ya --> N{Perubahan Petugas perlu<br/>persetujuan Admin? - TBD, Fase 2}
    N -- Ya --> N1[Simpan sebagai permintaan perubahan<br/>status: menunggu persetujuan] --> N2[Admin meninjau] --> N3{Disetujui?}
    N3 -- Tidak --> N4[Tolak + alasan, beri tahu Petugas] --> L
    N3 -- Ya --> O
    N -- Tidak --> O[Simpan data + sumber + waktu pembaruan]
    O --> L[Catat aktivitas ke audit log]
    L --> P[Tampilkan konfirmasi sukses] --> B
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    class A start
    class K1,X1,N4 err
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Akses Daftar Aset (`A` → `B`):** Admin atau Petugas membuka salah satu menu infrastruktur (Gardu Induk, Pembangkit, atau Transmisi) dan melihat daftar aset dilengkapi pencarian, filter, dan pengurutan.
2. **Pemilihan Aksi (`C`):** Pengguna memilih **Lihat detail** (`D`), **Tambah** (`E`), **Ubah** (`F` — formulir terisi nilai eksisting), atau **Hapus** (`X`).
3. **Alur Hapus Terbatas (`X` → `X2` → `X3` → `X4`):** Jika peran tidak berwenang (mis. Petugas), tombol tidak tersedia dan server menolak HTTP 403 (`X1`). Jika berwenang (Admin) dan dikonfirmasi, sistem menjalankan penghapusan (*soft delete* disarankan) lalu mencatat ke audit log (`L`).
4. **Pengisian Formulir & Data Spasial (`G` → `G1` → `G2`/`G3` → `H` → `I`):**
   - Untuk **Transmisi** (`G1 = Ya`): pengguna menginput atau mengubah geometri jalur sebenarnya (`G2`, dirinci di [activity-01-input-geometri-transmisi.md](../uml-lain/activity-01-input-geometri-transmisi.md)).
   - Untuk **Gardu Induk & Pembangkit** (`G1 = Tidak`): pengguna menentukan koordinat titik lewat klik peta Leaflet atau ketik manual *latitude/longitude* (`G3`).
   - Opsional melampirkan dokumentasi pendukung (`H`), lalu mengirim formulir (`I`).
5. **Validasi Server (`J` → `K`):** Server mengeksekusi rangkaian validasi pada [fc-03-validasi-data.md](fc-03-validasi-data.md). Bila gagal (`K1`), data tidak disimpan dan galat ditampilkan per kolom.
6. **Gerbang Persetujuan & Penyimpanan (`N` → `O` → `L` → `P`):**
   - Bila persetujuan Admin aktif untuk Petugas (Fase 2), perubahan disimpan dulu sebagai permintaan berstatus *menunggu persetujuan* (`N1`), ditinjau Admin (`N2`), dan baru disimpan ke data utama (`O`) jika disetujui (`N3 = Ya`) atau ditolak dengan alasan (`N4`).
   - Bila tidak (alur MVP / aksi oleh Admin), data langsung disimpan bersama rujukan sumber data dan waktu pembaruan (`O`), dicatat ke `AUDIT_LOG` (`L`), dan sistem menampilkan konfirmasi sukses (`P`).

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Cabang Ya | Cabang Tidak |
|---|---|---|---|
| `C` | Pilih aksi | Lihat detail (`D`) / Tambah (`E`) / Ubah (`F`) / Hapus (`X`). | — |
| `X` | Peran berwenang menghapus? (`[TBD]`) | Tampilkan dialog konfirmasi hapus (`X2`). | Tolak HTTP 403 / tombol tidak tampil (`X1`). |
| `X3` | Dikonfirmasi? | Jalankan penghapusan (`X4` → `L`). | Batalkan dan kembali ke daftar (`B`). |
| `G1` | Aset Transmisi? | Input/ubah geometri jalur GeoJSON (`G2`). | Input/pilih koordinat titik *lat/long* (`G3`). |
| `K` | Lolos validasi server? | Cek apakah perlu persetujuan Admin (`N`). | Tampilkan galat per kolom, kembali ke formulir (`K1` → `G`). |
| `N` | Perubahan Petugas perlu persetujuan Admin? (`[TBD]`, Fase 2) | Simpan ke antrean `PERMINTAAN_PERUBAHAN` (`N1`). | Langsung simpan data + sumber + waktu (`O`). |
| `N3` | Disetujui Admin? | Simpan ke data aset utama (`O`). | Tolak + alasan, beri tahu Petugas, catat audit (`N4` → `L`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Hapus terbatas & *soft delete* (`OQ-010`):** PDF §9 menulis Admin = *Terbatas* dan Petugas = *Tidak disarankan*. Rekomendasi MVP: *soft delete* hanya oleh Admin (beserta pengecekan relasi GI pada Transmisi).
- **[TBD] Persetujuan perubahan Petugas (`OQ-006`):** Cabang `N` → `N1`–`N4` disiapkan sebagai fitur Fase 2 (`FR-VAL-008`) apabila PLN mewajibkannya.
- **[TBD] Batasan penugasan Petugas (`OQ-011`):** Pemeriksaan apakah Petugas boleh mengubah aset tertentu (berdasarkan kabupaten/kota atau kelompok aset) ditegakkan saat membuka formulir ubah dan saat `POST`/`PUT`.
- **[ASUMSI] Atomisitas penyimpanan & audit:** Pencatatan audit log (`L`) dilakukan dalam transaksi yang konsisten dengan operasi simpan/hapus (`O`/`X4`).

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-kelola-data.md](../../05-user-flows/alur-kelola-data.md)
- **Persyaratan Fungsional:** [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) · [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Diagram Terkait:** [fc-03-validasi-data.md](fc-03-validasi-data.md) · [uc-02-infrastruktur.md](../use-case/uc-02-infrastruktur.md) · [sequence-02-simpan-data.md](../uml-lain/sequence-02-simpan-data.md) · [state-01-status-aset.md](../uml-lain/state-01-status-aset.md)
