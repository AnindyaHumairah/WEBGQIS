# Flowchart — Validasi Data Infrastruktur (`fc-03-validasi-data`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-VAL` · **Sumber PDF:** §4, §10, §12

## 1. Tujuan Diagram

Diagram ini merinci logika pemeriksaan kualitas dan keabsahan data sisi server (dipanggil dari simpul `J` pada [fc-02-kelola-data-infrastruktur.md](fc-02-kelola-data-infrastruktur.md)) yang menegakkan seluruh prinsip PDF §10: kelengkapan & format atribut, validitas koordinat titik di wilayah Aceh, keabsahan geometri jalur Transmisi sebenarnya, konsistensi relasi GI asal/tujuan, deteksi duplikasi, kewajiban pencatatan sumber data & waktu pembaruan, serta penentuan status kelengkapan/pemeriksaan.

## 2. Visualisasi Diagram

![Flowchart — Validasi Data Infrastruktur](fc-03-validasi-data.png)

- **Versi Vektor (SVG):** [fc-03-validasi-data.svg](fc-03-validasi-data.svg)
- **Berkas Sumber (Mermaid):** [fc-03-validasi-data.mmd](fc-03-validasi-data.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Data dikirim dari formulir]) --> B{Atribut wajib terisi<br/>dan format benar?}
    B -- Tidak --> B1[Galat: kolom wajib / format tidak valid]
    B -- Ya --> C{Aset bertitik<br/>GI / Pembangkit?}
    C -- Ya --> D{Latitude/longitude numerik<br/>dan di dalam batas Aceh?}
    D -- Tidak --> D1[Galat: koordinat di luar wilayah / tidak valid]
    D -- Ya --> D2{Titik berada pada lokasi aset yang benar?<br/>diverifikasi terhadap sumber resmi}
    D2 -- Tidak/ragu --> D3[Tandai: perlu diperiksa]
    D2 -- Ya --> F
    C -- Tidak, Transmisi --> E{Geometri LineString/MultiLineString valid<br/>min. 2 titik, tidak kosong?}
    E -- Tidak --> E1[Galat: geometri tidak valid]
    E -- Ya --> E2{Mengikuti jalur sebenarnya,<br/>bukan garis perkiraan antarkota?}
    E2 -- Tidak/ragu --> D3
    E2 -- Ya --> E3{GI asal & tujuan<br/>konsisten dengan ujung jalur?}
    E3 -- Tidak --> D3
    E3 -- Ya --> F
    D3 --> F{Cek duplikasi:<br/>nama/kode aset/lokasi sama?}
    F -- Duplikat --> F1[Galat/peringatan: data duplikat<br/>tampilkan aset yang bentrok]
    F -- Unik --> G{Sumber data & waktu pembaruan tercatat?}
    G -- Tidak --> G1[Galat: sumber wajib diisi]
    G -- Ya --> H[Hitung status kelengkapan<br/>lengkap / belum lengkap]
    H --> I([Lolos validasi: simpan])
    B1 --> Z([Kembali ke formulir])
    D1 --> Z
    E1 --> Z
    F1 --> Z
    G1 --> Z
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    classDef warn fill:#FFF8E1,stroke:#F9A825
    class A,I,Z start
    class B1,D1,E1,F1,G1 err
    class D3 warn
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Pemeriksaan Atribut Wajib & Format (`A` → `B`):** Server memastikan seluruh kolom wajib terisi dan sesuai tipe/rentang (angka non-negatif, tahun valid, foreign key referensi eksis). Kegagalan mengembalikan `B1` → `Z`.
2. **Validasi Spasial Aset Bertitik — GI & Pembangkit (`C = Ya` → `D` → `D2`):**
   - Memeriksa *latitude/longitude* numerik valid dan berada di dalam poligon/bounding batas wilayah Aceh (`D`). Di luar batas → galat keras `D1` → `Z`.
   - Memeriksa kesesuaian titik terhadap lokasi aset berdasarkan sumber resmi (`D2`). Bila belum terverifikasi atau diragukan, rekaman ditandai **`Perlu Diperiksa`** (`D3`) namun proses pengecekan tetap berlanjut ke deteksi duplikasi.
3. **Validasi Spasial Aset Bergaris — Transmisi (`C = Tidak` → `E` → `E2` → `E3`):**
   - Memeriksa geometri berjenis `LineString` atau `MultiLineString`, tidak kosong, dan memiliki minimal 2 koordinat valid (`E`). Gagal → galat keras `E1` → `Z`.
   - Memeriksa apakah geometri mengikuti lintasan jalur sebenarnya, bukan garis perkiraan antarkota (`E2`), serta memeriksa konsistensi ujung jalur dengan GI asal & tujuan (`E3`). Jika meragukan/tidak cocok, tandai **`Perlu Diperiksa`** (`D3`).
4. **Deteksi Duplikasi (`F`):** Server memeriksa kesamaan nama, `kode_aset`, atau kedekatan/kesamaan lokasi terhadap data eksisting. Jika bentrok, sistem menampilkan galat/peringatan beserta tautan aset yang bentrok (`F1` → `Z`).
5. **Validasi Sumber Data & Perhitungan Kelengkapan (`G` → `H` → `I`):** Memastikan `SUMBER_DATA` dan waktu pembaruan tercatat (`G1` bila kosong), menghitung status kelengkapan (`Lengkap` / `Belum Lengkap`) pada `H`, dan meloloskan data untuk disimpan (`I`).

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Dampak Lolos (`Ya` / `Unik`) | Dampak Gagal / Ragu |
|---|---|---|---|
| `B` | Atribut wajib terisi & format benar? | Lanjut validasi spasial (`C`). | **Galat keras** (`B1` → `Z`), data ditolak. |
| `C` | Aset bertitik (GI / Pembangkit)? | Cabang koordinat titik (`D`). | Cabang geometri garis Transmisi (`E`). |
| `D` | *Lat/long* numerik & dalam batas Aceh? | Cek kesesuaian sumber resmi (`D2`). | **Galat keras** (`D1` → `Z`). |
| `D2` | Titik pada lokasi aset benar? | Lanjut cek duplikasi (`F`). | **Peringatan lunak** (`D3`: tandai *Perlu Diperiksa*, lanjut ke `F`). |
| `E` | Geometri `LineString`/`MultiLineString` valid (≥ 2 titik)? | Cek kesesuaian jalur sebenarnya (`E2`). | **Galat keras** (`E1` → `Z`). |
| `E2` | Mengikuti jalur sebenarnya (bukan garis lurus perkiraan)? | Cek konsistensi GI asal/tujuan (`E3`). | **Peringatan lunak** (`D3`: tandai *Perlu Diperiksa*). |
| `E3` | GI asal & tujuan konsisten dengan ujung jalur? | Lanjut cek duplikasi (`F`). | **Peringatan lunak** (`D3`: tandai *Perlu Diperiksa*). |
| `F` | Cek duplikasi (nama / kode aset / lokasi) | Lanjut cek sumber data (`G`). | **Galat/peringatan bentrok** (`F1` → `Z`). |
| `G` | Sumber data & waktu pembaruan tercatat? | Hitung status kelengkapan (`H` → `I`). | **Galat keras** (`G1` → `Z`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Daftar atribut wajib vs opsional & kunci duplikasi (`OQ-001`, `OQ-002`):** Format atribut resmi dan kode aset PLN belum final; kriteria deteksi duplikasi (apakah duplikasi nama menghasilkan blokir keras atau peringatan dengan konfirmasi) perlu ditetapkan bersama PLN.
- **[TBD] Kriteria "Belum Lengkap" & "Perlu Diperiksa" (`OQ-028`):** Ambang jarak toleransi kedekatan ujung jalur transmisi ke koordinat GI asal/tujuan (`E3`) dan heuristik deteksi "garis lurus perkiraan" (`E2`) berstatus **[TBD]**.
- **[TBD] Batas wilayah Aceh resmi (`OQ-017`):** Validasi `D` bergantung pada poligon resmi batas Provinsi Aceh (`BATAS_WILAYAH`).
- **[ASUMSI] Pembedaan galat keras vs penanda kuning (`D3`):** Kesalahan struktural/format/koordinat di luar Aceh memblokir penyimpanan (merah), sedangkan keraguan verifikasi lapangan menandai status `Perlu Diperiksa` (kuning) agar dapat ditindaklanjuti pada Dashboard Admin/Petugas.

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-kelola-data.md](../../05-user-flows/alur-kelola-data.md)
- **Persyaratan Fungsional:** [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-001` s.d. `FR-VAL-007`) · [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) · [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md)
- **Diagram Terkait:** [fc-02-kelola-data-infrastruktur.md](fc-02-kelola-data-infrastruktur.md) · [state-02-status-verifikasi-data.md](../uml-lain/state-02-status-verifikasi-data.md) · [activity-01-input-geometri-transmisi.md](../uml-lain/activity-01-input-geometri-transmisi.md)
