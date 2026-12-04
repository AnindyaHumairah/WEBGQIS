# Sequence Diagram — Pemuatan Peta WebGIS & Detail Objek (`sequence-03-muat-peta`)

> **Jenis UML:** UML Sequence Diagram (Mermaid `sequenceDiagram`) · **Modul:** `FR-MAP`, `FR-VAL`, `FR-CFG` · **Sumber PDF:** §1, §2, §5, §9, §10

## 1. Jenis UML & Tujuan Diagram

Diagram urutan (*Sequence Diagram*) ini menggambarkan bagaimana **Browser (Leaflet.js)** berkoordinasi secara paralel dengan **OpenStreetMap** dan **Server PHP Native + MySQL** untuk merender halaman Peta WebGIS secara cepat, aman terhadap pembatasan atribut role, serta tahan terhadap gangguan *tile server* eksternal, diikuti pola *lazy-loading* saat pengguna membuka panel detail objek.

## 2. Visualisasi Diagram

![Sequence Diagram — Pemuatan Peta WebGIS & Detail Objek](sequence-03-muat-peta.png)

- **Versi Vektor (SVG):** [sequence-03-muat-peta.svg](sequence-03-muat-peta.svg)
- **Berkas Sumber (Mermaid):** [sequence-03-muat-peta.mmd](sequence-03-muat-peta.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
sequenceDiagram
    autonumber
    actor U as Pengguna
    participant B as Browser (Leaflet.js)
    participant S as Server PHP Native
    participant D as MySQL
    participant O as OpenStreetMap (tile)
    U->>B: Buka halaman Peta
    B->>S: GET halaman peta
    S->>S: Periksa sesi & izin
    S-->>B: Halaman + konfigurasi peta (pusat, zoom, peta dasar)
    par Peta dasar
        B->>O: Minta tile peta
        O-->>B: Tile (atau gagal -> pesan peta dasar gagal)
    and Batas administrasi
        B->>S: GET GeoJSON batas wilayah
        S-->>B: GeoJSON
    and Data infrastruktur
        B->>S: GET GeoJSON GI, Pembangkit, Transmisi
        S->>D: Ambil data sesuai role & atribut yang diizinkan
        D-->>S: Baris data + geometri
        S-->>B: GeoJSON (atribut difilter menurut role)
    end
    B-->>U: Peta interaktif + legenda
    U->>B: Klik objek
    B-->>U: Popup ringkas
    U->>B: Lihat detail
    B->>S: GET detail objek
    S-->>B: Detail (atribut yang diizinkan)
    B-->>U: Panel detail
```

## 3. Penjelasan Partisipan & Aturan Bisnis Kunci

### 3.1 Partisipan

| Partisipan | Peran dalam Interaksi |
|---|---|
| **Pengguna (`U`)** | `Admin`, `Petugas`, atau `Viewer` yang membuka peta dan mengeksplorasi objek infrastruktur. |
| **Browser (`B`)** | Menjalankan Leaflet.js, mengirim tiga permintaan paralel (`par`) untuk tile peta dasar, GeoJSON batas administrasi, dan GeoJSON layer infrastruktur, menampilkan popup lokal dari properti Feature, lalu memuat detail penuh secara *on-demand*. |
| **Server PHP Native (`S`)** | Memeriksa sesi & izin akses, mengirim konfigurasi peta (`FR-CFG-003`), menyajikan GeoJSON batas wilayah & aset, serta menyaring atribut sesuai role sebelum mengirim respons ke klien. |
| **MySQL (`D`)** | Menyimpan data atribut aset, koordinat titik GI/Pembangkit, geometri jalur Transmisi, serta batas administrasi Aceh. |
| **OpenStreetMap (`O`)** | Layanan eksternal penyedia *tile* peta dasar yang diakses langsung oleh browser melalui HTTPS. |

### 3.2 Aturan Bisnis & Performa Kunci

1. **Pemuatan Paralel (`par`, `Langkah 5–11`):** Tile OpenStreetMap, GeoJSON batas administrasi Aceh, dan GeoJSON infrastruktur dimuat bersamaan sehingga kegagalan *tile* OSM tidak memblokir pemuatan data aset PLN.
2. **Penyaringan Atribut di Server (`Langkah 9–11`, `16–17`):** Atribut dan dokumen yang tidak diizinkan bagi `Viewer` **tidak pernah dikirim** pada payload GeoJSON maupun respons detail objek (`API-P-05`, `FR-VAL-006`).
3. **Popup Ringan + Detail *Lazy* (`Langkah 13–18`):** Klik objek langsung menampilkan popup ringkas dari properti GeoJSON yang sudah berada di memori browser tanpa panggilan jaringan tambahan; panggilan `GET detail objek` baru dilakukan saat pengguna memilih *"Lihat detail"*.

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Daftar atribut minimum GeoJSON & atribut Viewer (`OQ-001`, `OQ-005`):** Properti yang disisipkan pada Feature GeoJSON dan panel detail Viewer menunggu persetujuan PT PLN (Persero) UID Aceh.
- **[TBD] Akses langsung browser ke OpenStreetMap (`OQ-014`, `OQ-026`):** Jika jaringan internal PLN memblokir akses keluar ke OSM, URL *tile server* dapat dialihkan melalui konfigurasi peta (`FR-CFG-003`).
- **[ASUMSI] *Caching* GeoJSON batas wilayah:** Karena data batas kabupaten/kota Aceh sangat jarang berubah, respons `GET GeoJSON batas wilayah` dapat diberi header *cache* agresif agar mempercepat muat ulang peta.

## 5. Tautan Dokumen PRD Terkait

- **Persyaratan Fungsional:** [FR-MAP-peta-webgis.md](../../04-functional-requirements/FR-MAP-peta-webgis.md) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-006`)
- **Alur Pengguna, Data Spasial & API:** [alur-peta.md](../../05-user-flows/alur-peta.md) · [04-data-spasial-geojson.md](../../07-data/04-data-spasial-geojson.md) · [01-api-requirements.md](../../08-api-integrasi-nfr/01-api-requirements.md) (§9 GeoJSON)
- **Diagram Terkait:** [fc-04-tampil-peta-detail.md](../flowchart/fc-04-tampil-peta-detail.md) · [uc-03-peta-webgis.md](../use-case/uc-03-peta-webgis.md)
