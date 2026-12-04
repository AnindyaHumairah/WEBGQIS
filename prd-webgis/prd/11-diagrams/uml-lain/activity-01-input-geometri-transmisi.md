# Activity Diagram — Input & Validasi Geometri Jalur Transmisi (`activity-01-input-geometri-transmisi`)

> **Jenis UML:** UML Activity Diagram dengan Swimlane (PlantUML) · **Modul:** `FR-TRM`, `FR-VAL`, `FR-AUD` · **Sumber PDF:** §4.3, §10, §11.2, §12

## 1. Jenis UML & Tujuan Diagram

Diagram aktivitas (*Activity Diagram*) dengan tiga *swimlane* ini memodelkan pembagian tanggung jawab yang presisi antara **Admin / Petugas**, **Sistem Web (Leaflet + JS)**, dan **Server PHP Native + Modul Validasi** dalam proses memasukkan, mempratinjau, memvalidasi, dan menyimpan geometri jalur Jaringan Transmisi. Fokus utamanya adalah menegakkan ketetapan PDF §4.3 dan §10 bahwa jalur transmisi **wajib menggunakan geometri jalur sebenarnya**, bukan garis perkiraan antarkota.

## 2. Visualisasi Diagram

![Activity Diagram — Input & Validasi Geometri Jalur Transmisi](activity-01-input-geometri-transmisi.png)

- **Versi Vektor (SVG):** [activity-01-input-geometri-transmisi.svg](activity-01-input-geometri-transmisi.svg)
- **Berkas Sumber (PlantUML):** [activity-01-input-geometri-transmisi.puml](activity-01-input-geometri-transmisi.puml)

## 3. Penjelasan Swimlane, Aktivitas & Aturan Bisnis Kunci

### 3.1 Pembagian Tanggung Jawab (*Swimlane*)

| Swimlane | Tanggung Jawab Utama |
|---|---|
| **Admin / Petugas** | Mengisi atribut jalur transmisi (nama/identitas, GI asal & tujuan, tegangan, panjang, jumlah sirkit, status), memilih sumber data resmi PLN, menginput geometri (unggah berkas GeoJSON atau digitasi di peta), memverifikasi pratinjau visual jalur sebenarnya, memperbaiki galat bila ditolak, dan menerima konfirmasi akhir. |
| **Sistem Web (Leaflet + JS)** | Memparsing GeoJSON secara cepat di sisi klien, menampilkan pratinjau jalur di atas peta Aceh dan layer batas administrasi, memblokir pengiriman bila sintaks GeoJSON rusak, serta menyediakan tombol Simpan saat pratinjau terbaca. |
| **Server PHP Native + Modul Validasi** | Menegakkan verifikasi sesi & RBAC (HTTP 403), memvalidasi tipe dan struktur geometri (`LineString`/`MultiLineString`, ≥ 2 simpul, koordinat valid Aceh → HTTP 422), mendeteksi duplikasi nama/jalur, memeriksa konsistensi ujung jalur dengan GI asal/tujuan, menandai *"Perlu Diperiksa"* bila perlu verifikasi lanjut, menyalurkan ke antrean persetujuan Admin (Fase 2) atau langsung menyimpan ke MySQL, dan mencatat `AUDIT_LOG`. |

### 3.2 Aturan Bisnis Kunci

1. **Larangan Garis Perkiraan (`PDF §4.3`, `BR`):** Pengguna wajib mengonfirmasi pada pratinjau peta bahwa lintasan mengikuti jalur transmisi sebenarnya sebelum menyimpan, dan server memvalidasi kesesuaian geometri serta konsistensi dengan GI asal/tujuan.
2. **Validasi Dua Tahap (Klien + Server):** Validasi di Leaflet hanya umpan balik cepat agar berkas GeoJSON rusak segera diketahui; penegakan resmi tetap dilakukan di Server PHP Native (`HTTP 422` untuk cacat geometri, `HTTP 403` untuk pelanggaran RBAC).
3. **Penandaan Kualitas Non-Pemblokir (*Soft Flag*):** Jika geometri sah secara teknis tetapi ujung jalur belum konsisten dengan GI asal/tujuan atau memerlukan verifikasi lapangan, rekaman ditandai status verifikasi **`Perlu Diperiksa`** (`FR-VAL-007`).
4. **Keterlacakan Sumber & Audit:** Setiap penyimpanan menyertakan rujukan sumber data resmi PLN, stempel waktu pembaruan, serta catatan `AUDIT_LOG`.

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Metode input geometri (`OQ-021`):** Diagram mengakomodasi dua cabang alternatif — unggah berkas `.geojson`/`.json` atau gambar/edit di peta Leaflet. Metode utama pada MVP menunggu konfirmasi PT PLN (Persero) UID Aceh (rekomendasi PRD: prioritaskan unggah berkas GeoJSON resmi + pratinjau Leaflet).
- **[TBD] Sumber data geometri jalur transmisi resmi (`OQ-004`):** Ketersediaan data jalur aktual PLN merupakan blocker kritis sebelum pengisian data produksi.
- **[TBD] Persetujuan Admin untuk Petugas (`OQ-006`, Fase 2):** Cabang penyimpanan ke `PERMINTAAN_PERUBAHAN` hanya aktif jika PLN menetapkan alur persetujuan wajib (`FR-VAL-008`).
- **[ASUMSI] CRS WGS 84 (`OQ-022`):** Berkas GeoJSON yang diunggah diasumsikan menggunakan koordinat `[longitude, latitude]` dalam WGS 84 (`EPSG:4326`).

## 5. Tautan Dokumen PRD Terkait

- **Persyaratan Fungsional:** [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md) (`FR-TRM-005`, `FR-TRM-008`) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-003`, `FR-VAL-004`, `FR-VAL-007`, `FR-VAL-008`)
- **Alur Pengguna & Data Spasial:** [alur-kelola-data.md](../../05-user-flows/alur-kelola-data.md) · [04-data-spasial-geojson.md](../../07-data/04-data-spasial-geojson.md)
- **Diagram Terkait:** [fc-02-kelola-data-infrastruktur.md](../flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../flowchart/fc-03-validasi-data.md) · [uc-02-infrastruktur.md](../use-case/uc-02-infrastruktur.md)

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

title Activity Diagram — Input & Validasi Geometri Jalur Transmisi

|Admin / Petugas|
start
:Buka Formulir Tambah / Ubah Transmisi;
:Isi atribut jalur transmisi\n(nama/identitas, GI asal & tujuan,\ntegangan, panjang, jumlah sirkit, status);
:Pilih sumber data resmi PLN;

if (Metode input geometri? [TBD]) then (Unggah berkas GeoJSON)
  :Pilih berkas .geojson / .json\nberisi geometri jalur sebenarnya;
else (Gambar / edit di peta Leaflet)
  :Digitasi / sesuaikan titik-titik jalur\nmengikuti lintasan sebenarnya pada peta;
endif

|Sistem Web (Leaflet + JS)|
:Pratinjau geometri di atas peta Aceh\ndan batas administrasi;
if (Format GeoJSON terbaca di klien?) then (Tidak)
  |Admin / Petugas|
  :Lihat pesan galat format GeoJSON;\nPerbaiki berkas atau gambar ulang;
  detach
else (Ya)
  |Sistem Web (Leaflet + JS)|
  :Tampilkan pratinjau jalur & tombol Simpan;
endif

|Admin / Petugas|
:Konfirmasi pratinjau mengikuti jalur sebenarnya\n(bukan garis perkiraan antarkota);
:Klik Simpan;

|Server PHP Native + Modul Validasi|
:Verifikasi sesi & hak akses (RBAC);
if (Berwenang?) then (Tidak)
  :Tolak permintaan (403);
  stop
endif
:Validasi tipe geometri\n(LineString / MultiLineString, min. 2 titik,\nkoordinat valid dalam wilayah Aceh);
if (Geometri valid?) then (Tidak)
  :Kembalikan galat validasi (422);
  |Admin / Petugas|
  :Perbaiki geometri;
  detach
else (Ya)
  |Server PHP Native + Modul Validasi|
endif
:Cek duplikasi nama/identitas & jalur;
if (Terdeteksi duplikat?) then (Ya)
  :Kembalikan peringatan/galat duplikasi;
  |Admin / Petugas|
  :Tinjau aset bentrok;
  detach
else (Tidak)
  |Server PHP Native + Modul Validasi|
endif
:Periksa konsistensi ujung jalur\ndengan GI asal & tujuan (jika diisi);
if (Perlu pemeriksaan lanjut?) then (Ya)
  :Tandai status verifikasi "Perlu Diperiksa";
else (Tidak)
  :Hitung status kelengkapan atribut;
endif
if (Persetujuan Admin aktif? [Fase 2 - TBD]) then (Ya, role Petugas)
  :Simpan sebagai Permintaan Perubahan\n(menunggu persetujuan Admin);
else (Tidak)
  :Simpan ke MySQL beserta\nsumber data & waktu pembaruan;
endif
:Catat aktivitas ke Audit Log;

|Admin / Petugas|
:Terima notifikasi sukses &\nlihat jalur pada Peta WebGIS;
stop
@enduml
```
