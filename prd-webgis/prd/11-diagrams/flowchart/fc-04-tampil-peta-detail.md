# Flowchart — Tampilan Peta WebGIS & Detail Objek (`fc-04-tampil-peta-detail`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-MAP`, `FR-VAL`, `FR-CFG` · **Sumber PDF:** §1, §2, §3, §5, §9, §11.1

## 1. Tujuan Diagram

Diagram ini menggambarkan alur kerja halaman **Peta WebGIS** sejak verifikasi sesi dan izin akses, pemuatan konfigurasi peta, pengambilan *tile* peta dasar OpenStreetMap (termasuk penanganan gagal muat), pemuatan GeoJSON batas administrasi Aceh serta tiga layer infrastruktur yang telah disaring per role, hingga siklus interaksi pengguna (*pan/zoom*, kontrol layer & legenda, pencarian objek, popup ringkas, dan panel detail dengan tombol pengelolaan kondisional berdasarkan role).

## 2. Visualisasi Diagram

![Flowchart — Tampilan Peta WebGIS & Detail Objek](fc-04-tampil-peta-detail.png)

- **Versi Vektor (SVG):** [fc-04-tampil-peta-detail.svg](fc-04-tampil-peta-detail.svg)
- **Berkas Sumber (Mermaid):** [fc-04-tampil-peta-detail.mmd](fc-04-tampil-peta-detail.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Pengguna membuka halaman Peta WebGIS]) --> B{Sesi & izin akses peta valid?}
    B -- Tidak --> B1[Arahkan ke login / tolak] --> Z([Selesai])
    B -- Ya --> C[Muat konfigurasi peta:<br/>pusat, zoom awal, peta dasar]
    C --> D[Tampilkan peta dasar OpenStreetMap]
    D --> E{Tile OSM berhasil dimuat?}
    E -- Tidak --> E1[Tampilkan pesan peta dasar gagal<br/>layer data tetap ditampilkan jika bisa]
    E -- Ya --> F
    E1 --> F[Muat batas administrasi Aceh - GeoJSON]
    F --> G[Muat layer GI, Pembangkit - titik, Transmisi - garis<br/>hanya data & atribut yang diizinkan untuk role]
    G --> H{Data berhasil dimuat?}
    H -- Gagal --> H1[Pesan galat + tombol coba lagi]
    H -- Kosong --> H2[Tampilkan peta dengan keterangan data belum tersedia]
    H -- Berhasil --> I[Peta interaktif siap]
    H2 --> I
    I --> J{Interaksi pengguna}
    J -- Geser / zoom --> I
    J -- Aktif/nonaktif layer --> J1[Perbarui tampilan + legenda] --> I
    J -- Cari objek --> J2[Masukkan kata kunci] --> J3{Ditemukan?}
    J3 -- Ya --> J4[Fokus ke objek & buka detail] --> K
    J3 -- Tidak --> J5[Pesan: hasil tidak ditemukan] --> I
    J -- Klik objek --> K[Tampilkan popup ringkas]
    K --> L[Pilih lihat detail]
    L --> M[Panel detail: atribut yang diizinkan<br/>sumber & waktu pembaruan]
    M --> N{Role Admin/Petugas<br/>dan berwenang mengelola?}
    N -- Ya --> N1[Tampilkan tombol ubah ke formulir pengelolaan]
    N -- Tidak, Viewer --> N2[Tanpa tombol pengelolaan]
    N1 --> I
    N2 --> I
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    class A,Z start
    class B1,H1,E1 err
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Verifikasi Akses (`A` → `B`):** Sistem memeriksa validitas sesi dan izin akses peta (mematuhi kebijakan Viewer `FR-AUTH-005`). Jika tidak sah, pengguna diarahkan ke login atau ditolak (`B1` → `Z`).
2. **Inisialisasi Peta Dasar (`C` → `D` → `E`):** Aplikasi membaca parameter pusat peta, zoom awal, simbol, dan peta dasar dari `FR-CFG-003`, lalu memuat *tile* OpenStreetMap via Leaflet.js. Bila *tile* OSM gagal dimuat (jaringan terputus/terblokir), pesan peringatan ditampilkan (`E1`) tetapi pemuatan layer data tetap dilanjutkan (*graceful degradation*).
3. **Pemuatan Layer Spasial (`F` → `G` → `H`):** Browser meminta GeoJSON batas wilayah Aceh (`F`) dan GeoJSON GI (titik), Pembangkit (titik), serta Transmisi (garis) yang atributnya telah disaring di server sesuai role (`G`).
   - Jika gagal muat (`H1`): tampilkan pesan galat dan tombol *Coba lagi*.
   - Jika kosong (`H2`): tampilkan peta Aceh disertai keterangan data belum tersedia, lalu peta tetap interaktif (`I`).
4. **Siklus Interaksi Peta (`I` → `J`):** Pengguna dapat:
   - Menggeser/memperbesar peta (*pan/zoom*).
   - Mengaktifkan/menonaktifkan layer serta melihat pembaruan legenda (`J1`).
   - Mencari objek berdasarkan kata kunci (`J2` → `J3`); bila ditemukan, peta otomatis memfokuskan tampilan ke objek dan membuka popup (`J4` → `K`), bila tidak ditemukan menampilkan pesan informatif (`J5`).
   - Mengklik titik/garis objek untuk menampilkan popup ringkas (`K`).
5. **Panel Detail & Kontrol Role (`L` → `M` → `N`):** Saat pengguna memilih *"Lihat Detail"* (`L`), panel detail menampilkan atribut yang diizinkan beserta sumber data dan waktu pembaruan (`M`). Khusus Admin atau Petugas yang berwenang (`N = Ya`), tombol pintasan **Ubah** ditampilkan (`N1`); bagi **Viewer** (`N = Tidak`), tidak ada tombol pengelolaan sama sekali (`N2`).

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Cabang Sukses / Ya | Cabang Alternatif / Gagal |
|---|---|---|---|
| `B` | Sesi & izin akses peta valid? | Muat konfigurasi peta (`C`). | Redirect ke login / tolak (`B1` → `Z`). |
| `E` | Tile OSM berhasil dimuat? | Langsung muat batas Aceh (`F`). | Tampilkan pesan peringatan OSM gagal, tetap muat GeoJSON (`E1` → `F`). |
| `H` | Data GeoJSON berhasil dimuat? | **Berhasil:** Peta siap (`I`). | **Kosong:** Keterangan belum ada data (`H2` → `I`). **Gagal:** Galat + coba lagi (`H1`). |
| `J` | Interaksi pengguna | Geser/zoom (`I`) / Toggle layer (`J1`) / Cari objek (`J2`) / Klik objek (`K`). | — |
| `J3` | Objek pencarian ditemukan? | Fokus peta ke objek & buka popup (`J4` → `K`). | Tampilkan *"Hasil tidak ditemukan"* (`J5` → `I`). |
| `N` | Role Admin/Petugas & berwenang mengelola? | Tampilkan tombol ubah menuju formulir (`N1`). | Viewer: tanpa tombol pengelolaan (`N2`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Akses jaringan ke OpenStreetMap & peta dasar cadangan (`OQ-014`, `OQ-026`):** Cabang `E1` mengantisipasi lingkungan intranet PLN yang mungkin memblokir `tile.openstreetmap.org`; konfigurasi URL *tile server* cadangan direkomendasikan di `FR-CFG-003`.
- **[TBD] Atribut yang boleh dilihat Viewer (`OQ-005`):** Penyaringan pada `G` dan `M` dilaksanakan sepenuhnya di sisi server PHP Native.
- **[TBD] Optimasi ukuran GeoJSON (`OQ-025`):** Jika geometri jalur Transmisi atau poligon batas wilayah sangat padat simpul, simplifikasi berbasis zoom dapat ditambahkan agar pemuatan `F`–`G` tetap responsif.
- **[ASUMSI] Pemuatan detail secara *lazy*:** Popup ringkas (`K`) menggunakan properti minimum dari payload GeoJSON awal, sementara panel detail (`M`) mengambil atribut penuh via permintaan terpisah ke server (selaras dengan [sequence-03-muat-peta.md](../uml-lain/sequence-03-muat-peta.md)).

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-peta.md](../../05-user-flows/alur-peta.md)
- **Persyaratan Fungsional:** [FR-MAP-peta-webgis.md](../../04-functional-requirements/FR-MAP-peta-webgis.md) (`FR-MAP-001` s.d. `FR-MAP-008`) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-005`, `FR-VAL-006`) · [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) (`FR-CFG-003`)
- **Diagram Terkait:** [uc-03-peta-webgis.md](../use-case/uc-03-peta-webgis.md) · [sequence-03-muat-peta.md](../uml-lain/sequence-03-muat-peta.md)
