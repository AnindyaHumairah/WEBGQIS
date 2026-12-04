# 04 — Spesifikasi Data Spasial & GeoJSON

Dokumen ini menetapkan standar teknis data spasial **ACEH POWER MAP** yang menggunakan format **GeoJSON**, mesin peta **Leaflet.js**, peta dasar **OpenStreetMap**, dan basis data **MySQL** (PDF §2 **[TERKONFIRMASI]**). Fokus utama dokumen ini adalah menjamin keseragaman sistem koordinat, jenis geometri per kelompok infrastruktur, aturan verifikasi lokasi, serta aturan wajib geometri jalur transmisi sebenarnya (PDF §4 catatan & §10).

---

## 1. Standar Format GeoJSON & Sistem Referensi Koordinat (CRS)

### 1.1 Format GeoJSON

- **Format baku:** **GeoJSON** (PDF §2 **[TERKONFIRMASI]**), mengacu pada standar **RFC 7946** **[ASUMSI]** untuk pertukaran data antara backend PHP Native/MySQL dan frontend Leaflet.js maupun untuk fitur impor/ekspor geometri.
- **Struktur respons layer peta `[ASUMSI]`:** setiap layer disajikan sebagai objek `FeatureCollection` berisi larik `Feature`, masing-masing membawa `geometry` dan `properties` (yang telah disaring visibilitasnya sesuai peran pengguna `FR-VAL-006`).
- **Urutan Koordinat Kritis (RFC 7946 vs Leaflet.js):**
  - Dalam **GeoJSON (RFC 7946)**, urutan koordinat **wajib `[longitude, latitude]`** (Bujur lebih dulu, baru Lintang — contoh wilayah Aceh: `[95.323753, 5.548290]`).
  - Dalam **formulir input & API Leaflet.js (`L.latLng`)**, urutan umumnya `[latitude, longitude]` (`[5.548290, 95.323753]`).
  - **Aturan implementasi `[ASUMSI]`:** komponen konversi PHP/JS wajib melakukan pemetaan eksplisit antara kolom `(latitude, longitude)` dengan posisi GeoJSON `[longitude, latitude]` dan memvalidasi rentang Aceh agar **tidak pernah terjadi koordinat terbalik** (yang akan meletakkan titik di luar wilayah Indonesia).

### 1.2 Sistem Referensi Koordinat (CRS): WGS 84 vs Sumber Data PLN

| Aspek CRS | Spesifikasi | Status & Penjelasan |
|---|---|---|
| **CRS Penyimpanan & Penyajian WebGIS** | **WGS 84 (`EPSG:4326`)** — derajat desimal (*decimal degrees*) | **[ASUMSI]** — Standar wajib RFC 7946 dan kompatibel langsung dengan Leaflet.js serta proyeksi tampilan Web Mercator (`EPSG:3857`) milik OpenStreetMap. |
| **CRS Sumber Data Internal PLN** | Kemungkinan menggunakan WGS 84, **UTM Zona 46N (`EPSG:32646`) / 47N (`EPSG:32647`)**, **DGN95**, atau **SRGI2013** dari perangkat GPS/GIS/CAD internal | **[TBD]** — Perlu dikonfirmasi kepada pihak PLN UID Aceh (PDF §12: *"Koordinat lokasi GI dan Pembangkit"* & *"Data geometri jalur Transmisi yang dapat digunakan"*). |
| **Prosedur Penyelarasan CRS `[USULAN]`** | Bila data resmi PLN diserahkan dalam format non-WGS 84 (mis. Shapefile `.shp`, KML/KMZ, DXF, atau CSV UTM), data wajib dikonversi/direproyeksi ke **GeoJSON WGS 84 (`EPSG:4326`)** dan diverifikasi visual di atas peta Aceh sebelum diimpor ke sistem. | **[USULAN]** — Mencegah pergeseran lokasi (*datum shift*) puluhan hingga ratusan meter. |

---

## 2. Representasi Geometri per Kelompok Data

| Kelompok Data | Entitas MySQL | Tipe Geometri GeoJSON | Cara Penyimpanan di MySQL `[ASUMSI]` | Alasan & Ketentuan Teknis |
|---|---|---|---|---|
| **Gardu Induk** | `GARDU_INDUK` | `Point` | Kolom `latitude` & `longitude` (`DECIMAL(10,7)`) → diserialisasi menjadi GeoJSON `Point` saat disajikan ke Leaflet.js | Presisi `DECIMAL(10,7)` (~1,1 cm di ekuator) memadai untuk titik aset, cepat divalidasi & diindeks di MySQL (PDF §4.1 **[TERKONFIRMASI]**). |
| **Pembangkit** | `PEMBANGKIT` | `Point` | Kolom `latitude` & `longitude` (`DECIMAL(10,7)`) → diserialisasi menjadi GeoJSON `Point` | Seragam dengan Gardu Induk; mendukung filter spasial & pemilih titik peta (PDF §4.2 **[TERKONFIRMASI]**). |
| **Jaringan Transmisi** | `TRANSMISI` | **`LineString`** atau **`MultiLineString`** | Kolom `geometri` (`JSON` berisi objek geometri GeoJSON valid) | `LineString` untuk satu lintasan menerus; **`MultiLineString`** didukung untuk jalur yang memiliki percabangan (*T-off*) atau segmen terpisah dalam satu identitas jalur **[ASUMSI]** (PDF §4.3 **[TERKONFIRMASI]**). |
| **Batas Wilayah Aceh** | `BATAS_WILAYAH` | **`Polygon`** atau **`MultiPolygon`** | Kolom `geometri` (`JSON` berisi objek geometri GeoJSON valid) | Provinsi Aceh memiliki banyak wilayah kepulauan (mis. Kota Sabang, Kabupaten Simeulue, Aceh Singkil/Pulau Banyak, Aceh Besar/Pulo Aceh), sehingga **`MultiPolygon` wajib didukung** **[ASUMSI]** (PDF §5, §11.1 **[TERKONFIRMASI]**). |

---

## 3. Aturan Wajib Akurasi & Validasi Geometri (PDF §4 Catatan & §10)

> **Kutipan Prinsip Kritis (PDF §4 Catatan **[TERKONFIRMASI]**):**
> *"Koordinat GI dan Pembangkit harus berasal dari data yang dapat diverifikasi. Jalur transmisi harus menggunakan geometri jalur sebenarnya, bukan garis perkiraan antarkota."*

Untuk menegakkan aturan tersebut secara teknis, sistem menerapkan validasi berlapis (`FR-VAL-002`, `FR-VAL-003`, `FR-VAL-005`):

### 3.1 Validasi Titik (`Point` — GI & Pembangkit)

1. **Validitas Numerik & Rentang Global:** `latitude` ∈ `[-90, 90]`, `longitude` ∈ `[-180, 180]`, bukan `NaN`/`NULL`/`0,0`.
2. **Validasi Batas Wilayah Provinsi Aceh (`Bounding Box`) `[ASUMSI]`:**
   - Rentang indikatif Provinsi Aceh (termasuk Sabang di utara dan Pulau Simeulue/Banyak di selatan-barat): `latitude` antara **`1.90` s.d. `6.20`** LU dan `longitude` antara **`94.80` s.d. `98.50`** BT (batas presisi dapat disesuaikan dengan *bounding box* resmi poligon `BATAS_WILAYAH` setelah diterima **[ASUMSI]**).
   - Titik di luar rentang ini ditolak/diperingatkan keras agar mencegah kesalahan ketik tanda minus atau tertukarnya lintang/bujur.
3. **Konsistensi Wilayah Administrasi (Peningkatan/Opsional P2) `[USULAN]`:** memeriksa apakah titik koordinat berada di dalam poligon `kabupaten_kota_id` yang dipilih (`point-in-polygon`); jika berbeda, menampilkan peringatan untuk verifikasi ulang.

### 3.2 Validasi Jalur Sebenarnya (`LineString` / `MultiLineString` — Jaringan Transmisi)

1. **Struktur GeoJSON Valid:** JSON valid, memiliki `type` bernilai `"LineString"` atau `"MultiLineString"`, dan larik `coordinates` tidak kosong.
2. **Jumlah Vertex & Kepatuhan Jalur Sebenarnya:**
   - Setiap `LineString` minimal memiliki `≥ 2` pasangan koordinat valid dalam batas geografis Aceh (dan titik berurutan tidak identik seluruhnya).
   - **Deteksi Heuristik "Garis Perkiraan Antarkota" `[ASUMSI]`:** apabila suatu jalur transmisi hanya terdiri dari **2 titik lurus** (`coordinates.length == 2`) dengan jarak garis lurus antar-titik melebihi ambang tertentu (mis. `> 2 km` **[ASUMSI]**, ambang final **[TBD]**), sistem memicu **peringatan/penolakan validasi** (`FR-VAL-003`) bahwa jalur terindikasi garis lurus perkiraan dan meminta pengguna mengunggah geometri jalur sebenarnya (multi-vertex mengikuti lintasan tower/koridor transmisi) sesuai PDF §4 catatan.
3. **Kesesuaian Ujung Jalur terhadap GI Asal & Tujuan `[USULAN]`:** bila `gi_asal_id` dan/atau `gi_tujuan_id` diisi, pratinjau peta pada formulir menampilkan pin GI asal & tujuan bersama jalur yang diunggah agar Admin/Petugas dapat memverifikasi secara visual bahwa kedua ujung jalur memang terhubung ke lokasi GI yang benar.
4. **Batas Ukuran & Kompleksitas Vertex `[ASUMSI]`:** batas ukuran berkas unggahan GeoJSON (mis. maks. 5–10 MB **[TBD]**) dan optimasi *simplifikasi geometri* (opsional untuk layer batas wilayah berukuran besar) agar perenderan Leaflet.js di browser tetap responsif.

### 3.3 Validasi Poligon (`Polygon` / `MultiPolygon` — Batas Wilayah Aceh)

- Setiap cincin poligon (*linear ring*) harus tertutup (koordinat titik pertama = koordinat titik terakhir, minimal 4 posisi per cincin sesuai RFC 7946 **[ASUMSI]**) dan tidak rusak (*self-intersection* berat dihindari saat persiapan data GIS).

---

## 4. Alur Verifikasi Sumber Data Spasial (PDF §10 & §12)

Agar setiap titik dan garis di **ACEH POWER MAP** dapat dipertanggungjawabkan:

1. **Sumber Resmi Wajib Tercatat (`SUMBER_DATA`):** setiap data GI, Pembangkit, dan Transmisi tidak dapat disimpan tanpa merujuk pada entri `SUMBER_DATA` (`nama_sumber` + `tanggal_data` — PDF §10 **[TERKONFIRMASI]**).
2. **Konfirmasi Data Awal dari PLN (PDF §12 **[TBD]**):** sebelum rilis produksi, data awal koordinat GI & Pembangkit, geometri jalur Transmisi sebenarnya, serta batas wilayah acuan harus diperoleh dan diverifikasi bersama pembimbing/petugas terkait PT PLN (Persero) UID Aceh.
3. **Pemeriksaan Visual Pra-Tayang:** baik Admin maupun Petugas wajib melihat pratinjau titik/jalur pada *mini-map* sebelum menyimpan; jika persetujuan Fase 2 (`FR-VAL-008`, **[TBD]**) aktif, perubahan lokasi/geometri oleh Petugas diverifikasi ulang oleh Admin sebelum tayang ke Viewer.
4. **Pembatasan Publikasi (`FR-VAL-006`):** jika PLN menetapkan pembatasan akurasi atau penyembunyian atribut/aset tertentu bagi Viewer (PDF §10 & §12 **[TBD]**), penyaringan dilakukan di sisi server PHP sebelum GeoJSON dikirim ke browser Viewer (tidak hanya disembunyikan lewat CSS/JS di sisi klien).

---

## 5. Contoh Struktur GeoJSON Ilustratif `[ASUMSI]` / `[ILUSTRATIF]`

> **Disclaimer Penting:** Seluruh nama aset, kode, koordinat, nilai tegangan/kapasitas, dan titik lintasan pada contoh berikut adalah **data fiktif ilustratif** (**[ASUMSI]** / **[ILUSTRATIF]**) semata-mata untuk memperlihatkan format struktur GeoJSON yang sah menurut RFC 7946. **Bukan** koordinat atau data infrastruktur resmi PT PLN (Persero) UID Aceh.

### 5.1 Contoh `Feature` `Point` — Gardu Induk `[ILUSTRATIF]`

```json
{
  "type": "Feature",
  "id": "gi-101",
  "geometry": {
    "type": "Point",
    "coordinates": [95.323753, 5.548290]
  },
  "properties": {
    "jenis_aset": "gardu_induk",
    "aset_id": 101,
    "nama": "GI Contoh Banda Aceh [ILUSTRATIF]",
    "kode_aset": "GI-ACEH-001",
    "kabupaten_kota": "Kota Banda Aceh",
    "keterangan_lokasi": "Contoh keterangan lokasi kecamatan",
    "tegangan": "150 kV",
    "kapasitas": 60.0,
    "jumlah_transformator": 2,
    "status": "Beroperasi",
    "sumber_data": "Data Inventaris Resmi PLN UID Aceh (Contoh)",
    "tanggal_data": "2026-01-15",
    "diperbarui_pada": "2026-12-04T09:30:00+07:00"
  }
}
```

### 5.2 Contoh `Feature` `Point` — Pembangkit `[ILUSTRATIF]`

```json
{
  "type": "Feature",
  "id": "pbk-201",
  "geometry": {
    "type": "Point",
    "coordinates": [96.125410, 4.142850]
  },
  "properties": {
    "jenis_aset": "pembangkit",
    "aset_id": 201,
    "nama": "Pembangkit Contoh Meulaboh [ILUSTRATIF]",
    "kode_aset": "PBK-ACEH-001",
    "jenis_pembangkit": "PLTU",
    "kabupaten_kota": "Kabupaten Aceh Barat",
    "keterangan_lokasi": "Contoh lokasi pesisir",
    "kapasitas_terpasang": 220.0,
    "jumlah_unit": 2,
    "tahun_operasi": 2015,
    "status": "Beroperasi",
    "sumber_data": "Data Pembangkit Resmi PLN UID Aceh (Contoh)",
    "tanggal_data": "2026-01-15",
    "diperbarui_pada": "2026-12-04T09:45:00+07:00"
  }
}
```

### 5.3 Contoh `Feature` `LineString` — Jaringan Transmisi (Jalur Sebenarnya Multi-Vertex) `[ILUSTRATIF]`

```json
{
  "type": "Feature",
  "id": "trm-301",
  "geometry": {
    "type": "LineString",
    "coordinates": [
      [95.323753, 5.548290],
      [95.361200, 5.532140],
      [95.415800, 5.498760],
      [95.489320, 5.462110],
      [95.574100, 5.418950],
      [95.662480, 5.389200]
    ]
  },
  "properties": {
    "jenis_aset": "transmisi",
    "aset_id": 301,
    "nama_atau_identitas": "SUTT 150 kV Contoh GI A - GI B [ILUSTRATIF]",
    "gi_asal_id": 101,
    "gi_asal_nama": "GI Contoh A [ILUSTRATIF]",
    "gi_tujuan_id": 102,
    "gi_tujuan_nama": "GI Contoh B [ILUSTRATIF]",
    "tegangan": "150 kV",
    "panjang_jalur": 48.5,
    "jumlah_sirkit": 2,
    "status": "Beroperasi",
    "sumber_data": "Peta Jalur Transmisi Resmi PLN (Contoh)",
    "tanggal_data": "2026-01-15",
    "diperbarui_pada": "2026-12-04T10:00:00+07:00"
  }
}
```

> **Catatan `MultiLineString` `[ASUMSI]`:** Apabila satu identitas jalur transmisi memiliki segmen bercabang atau terpisah, objek `geometry` menggunakan `"type": "MultiLineString"` dengan `"coordinates"` berupa larik dari beberapa larik `LineString` (`[ [ [lng, lat], ... ], [ [lng, lat], ... ] ]`).

### 5.4 Contoh `Feature` `MultiPolygon` — Batas Wilayah Kabupaten/Kota Aceh `[ILUSTRATIF]`

```json
{
  "type": "Feature",
  "id": "wil-01",
  "geometry": {
    "type": "MultiPolygon",
    "coordinates": [
      [
        [
          [95.280000, 5.510000],
          [95.380000, 5.510000],
          [95.380000, 5.600000],
          [95.280000, 5.600000],
          [95.280000, 5.510000]
        ]
      ]
    ]
  },
  "properties": {
    "kabupaten_kota_id": 1,
    "nama": "Contoh Wilayah Administrasi Aceh [ILUSTRATIF]"
  }
}
```

> **Catatan Penyaringan Viewer (`FR-VAL-006`, **[TBD]**):** Saat endpoint GeoJSON dipanggil oleh peran `Viewer`, properti sensitif di dalam objek `properties` (misalnya `kode_aset`, rincian kapasitas/jumlah transformator, atau atribut lain yang ditetapkan tidak publik oleh PLN pada PDF §12) **dihapus dari payload JSON oleh server PHP** sebelum dikirim ke browser.
