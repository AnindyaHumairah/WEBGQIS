# 11 — Katalog Diagram Sistem ACEH POWER MAP

Folder ini menghimpun seluruh **24 diagram arsitektur, alur kerja, pemodelan UML, basis data (ERD), dan arsitektur informasi** untuk sistem **ACEH POWER MAP** (PT PLN (Persero) UID Aceh), disertai satu dokumen spesifikasi rinci 20 Use Case ([uc-spesifikasi.md](use-case/uc-spesifikasi.md)).

Seluruh diagram disusun berdasarkan dokumen sumber [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) dan kontrak persyaratan pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md). Setiap diagram tersedia dalam empat bentuk yang saling sinkron:
- **Dokumentasi Markdown (`.md`)** — penjelasan narasi, tabel aktor/entitas/keputusan, catatan `[TBD]`/`[ASUMSI]`, kode sumber tertanam, dan keterlacakan ke PRD.
- **Sumber teks (`.puml` / `.mmd`)** — berkas sumber *diagram-as-code* PlantUML atau Mermaid.
- **Gambar raster (`.png`)** — hasil render siap semat pada Markdown dan presentasi.
- **Gambar vektor (`.svg`)** — hasil render skalabel tanpa kehilangan ketajaman untuk cetak dan dokumen teknis.

---

## 1. Konvensi Label Status

| Label | Makna |
|---|---|
| **[TERKONFIRMASI]** | Tertulis secara eksplisit di PDF konsep sebagai keputusan rancangan. |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal atau usulan yang memerlukan validasi PT PLN (Persero) UID Aceh. |
| **[ASUMSI]** | Inferensi teknis penulis PRD agar spesifikasi dapat diimplementasikan dan diuji secara utuh; wajib divalidasi. |
| **[TBD]** | Belum ditetapkan pada dokumen sumber; selalu disertai alasan dan rekomendasi sementara, serta terhubung ke `OQ-xxx` di [01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md). |

---

## 2. Indeks Lengkap 24 Diagram

### 2.1 Use Case Diagrams (`use-case/` — 6 Diagram + 1 Spesifikasi)

Digambar dengan **PlantUML** (`.puml`). Spesifikasi lengkap seluruh `UC-001` s.d. `UC-020` tersedia di **[uc-spesifikasi.md](use-case/uc-spesifikasi.md)**.

| No | ID / Nama Diagram | Cakupan Utama | Dokumentasi | PNG | SVG | Sumber |
|---|---|---|---|---|---|---|
| 1 | `uc-00-sistem-keseluruhan` | Gambaran menyeluruh seluruh peran (`Admin`, `Petugas`, `Viewer`, generalisasi `Pengguna`) dan 3 paket modul utama | [uc-00-sistem-keseluruhan.md](use-case/uc-00-sistem-keseluruhan.md) | [PNG](use-case/uc-00-sistem-keseluruhan.png) | [SVG](use-case/uc-00-sistem-keseluruhan.svg) | [PUML](use-case/uc-00-sistem-keseluruhan.puml) |
| 2 | `uc-01-autentikasi` | Login, logout, pemeriksaan identitas/status akun, routing role, timeout sesi, penolakan akses, dan kebijakan akses Viewer (`FR-AUTH`) | [uc-01-autentikasi.md](use-case/uc-01-autentikasi.md) | [PNG](use-case/uc-01-autentikasi.png) | [SVG](use-case/uc-01-autentikasi.svg) | [PUML](use-case/uc-01-autentikasi.puml) |
| 3 | `uc-02-infrastruktur` | CRUD aset GI, Pembangkit, Transmisi, input geometri jalur, unggah dokumentasi, validasi data, audit log, dan persetujuan Fase 2 (`FR-GI`/`FR-PBK`/`FR-TRM`/`FR-VAL`) | [uc-02-infrastruktur.md](use-case/uc-02-infrastruktur.md) | [PNG](use-case/uc-02-infrastruktur.png) | [SVG](use-case/uc-02-infrastruktur.svg) | [PUML](use-case/uc-02-infrastruktur.puml) |
| 4 | `uc-03-peta-webgis` | Peta dasar OpenStreetMap, batas administrasi, layer infrastruktur, legenda, popup/detail, pencarian, filter spasial P2, dan pemilih koordinat (`FR-MAP`) | [uc-03-peta-webgis.md](use-case/uc-03-peta-webgis.md) | [PNG](use-case/uc-03-peta-webgis.png) | [SVG](use-case/uc-03-peta-webgis.svg) | [PUML](use-case/uc-03-peta-webgis.puml) |
| 5 | `uc-04-pengguna-konfigurasi` | Pengelolaan akun, penetapan role, reset sandi, penugasan Petugas, konfigurasi non-teknis, mode pemeliharaan, serta pemisahan konfigurasi teknis (`FR-USR`/`FR-CFG`) | [uc-04-pengguna-konfigurasi.md](use-case/uc-04-pengguna-konfigurasi.md) | [PNG](use-case/uc-04-pengguna-konfigurasi.png) | [SVG](use-case/uc-04-pengguna-konfigurasi.svg) | [PUML](use-case/uc-04-pengguna-konfigurasi.puml) |
| 6 | `uc-05-laporan-audit` | Rekap laporan, filter, unduh/ekspor, pemeriksaan hak akses laporan, aktivitas terbaru, riwayat perubahan P2, dan notifikasi pembaruan P3 (`FR-RPT`/`FR-AUD`) | [uc-05-laporan-audit.md](use-case/uc-05-laporan-audit.md) | [PNG](use-case/uc-05-laporan-audit.png) | [SVG](use-case/uc-05-laporan-audit.svg) | [PUML](use-case/uc-05-laporan-audit.puml) |
| — | **Spesifikasi Use Case** | Tabel spesifikasi rinci seluruh 20 Use Case (`UC-001` s.d. `UC-020`) | [uc-spesifikasi.md](use-case/uc-spesifikasi.md) | — | — | — |

---

### 2.2 Flowcharts (`flowchart/` — 7 Diagram)

Digambar dengan **Mermaid** (`flowchart TD`, `.mmd`) dan terhubung langsung ke dokumen alur pengguna pada [05-user-flows/](../05-user-flows/README.md).

| No | ID / Nama Diagram | Cakupan Utama | Dokumentasi | PNG | SVG | Sumber |
|---|---|---|---|---|---|---|
| 7 | `fc-01-login-rbac` | Alur login, mode pemeliharaan, validasi kredensial, penguncian akun, routing dashboard per role, pemeriksaan RBAC tiap permintaan, dan logout | [fc-01-login-rbac.md](flowchart/fc-01-login-rbac.md) | [PNG](flowchart/fc-01-login-rbac.png) | [SVG](flowchart/fc-01-login-rbac.svg) | [MMD](flowchart/fc-01-login-rbac.mmd) |
| 8 | `fc-02-kelola-data-infrastruktur` | Alur daftar, detail, tambah, ubah, dan hapus aset GI/Pembangkit/Transmisi, input koordinat/geometri, unggah dokumen, validasi server, persetujuan P2, dan audit log | [fc-02-kelola-data-infrastruktur.md](flowchart/fc-02-kelola-data-infrastruktur.md) | [PNG](flowchart/fc-02-kelola-data-infrastruktur.png) | [SVG](flowchart/fc-02-kelola-data-infrastruktur.svg) | [MMD](flowchart/fc-02-kelola-data-infrastruktur.mmd) |
| 9 | `fc-03-validasi-data` | Alur validasi data sisi server: atribut wajib & format, koordinat titik dalam wilayah Aceh, geometri jalur sebenarnya, konsistensi GI asal/tujuan, deteksi duplikasi, sumber data, dan status kelengkapan | [fc-03-validasi-data.md](flowchart/fc-03-validasi-data.md) | [PNG](flowchart/fc-03-validasi-data.png) | [SVG](flowchart/fc-03-validasi-data.svg) | [MMD](flowchart/fc-03-validasi-data.mmd) |
| 10 | `fc-04-tampil-peta-detail` | Alur pembukaan Peta WebGIS, pemuatan tile OpenStreetMap (dengan fallback galat), batas administrasi Aceh, layer GeoJSON tersaring per role, interaksi layer/cari/popup/panel detail | [fc-04-tampil-peta-detail.md](flowchart/fc-04-tampil-peta-detail.md) | [PNG](flowchart/fc-04-tampil-peta-detail.png) | [SVG](flowchart/fc-04-tampil-peta-detail.svg) | [MMD](flowchart/fc-04-tampil-peta-detail.mmd) |
| 11 | `fc-05-laporan` | Alur verifikasi hak akses laporan, tampilan rekap & *empty state*, validasi/penerapan filter, serta pengunduhan berkas laporan + audit log | [fc-05-laporan.md](flowchart/fc-05-laporan.md) | [PNG](flowchart/fc-05-laporan.png) | [SVG](flowchart/fc-05-laporan.svg) | [MMD](flowchart/fc-05-laporan.mmd) |
| 12 | `fc-06-kelola-pengguna` | Alur manajemen pengguna khusus Admin: tambah akun, ubah akun/role, aktif/nonaktif dengan proteksi Admin terakhir, reset sandi, penugasan Petugas, dan audit log | [fc-06-kelola-pengguna.md](flowchart/fc-06-kelola-pengguna.md) | [PNG](flowchart/fc-06-kelola-pengguna.png) | [SVG](flowchart/fc-06-kelola-pengguna.svg) | [MMD](flowchart/fc-06-kelola-pengguna.mmd) |
| 13 | `fc-07-konfigurasi-sistem` | Alur pengelolaan 6 kelompok konfigurasi web, pengecualian konfigurasi teknis server, validasi dampak kategori terpakai, penerapan mode pemeliharaan, dan audit log | [fc-07-konfigurasi-sistem.md](flowchart/fc-07-konfigurasi-sistem.md) | [PNG](flowchart/fc-07-konfigurasi-sistem.png) | [SVG](flowchart/fc-07-konfigurasi-sistem.svg) | [MMD](flowchart/fc-07-konfigurasi-sistem.mmd) |

---

### 2.3 Diagram UML Lain (`uml-lain/` — 9 Diagram)

Gabungan **PlantUML** (`.puml`: Activity, Class, Component, Deployment) dan **Mermaid** (`.mmd`: Sequence, State).

| No | ID / Nama Diagram | Jenis UML | Cakupan Utama | Dokumentasi | PNG | SVG | Sumber |
|---|---|---|---|---|---|---|---|
| 14 | `activity-01-input-geometri-transmisi` | Activity Diagram (Swimlane) | Alur multi-aktor input, pratinjau Leaflet, dan validasi server geometri jalur Transmisi aktual | [activity-01-input-geometri-transmisi.md](uml-lain/activity-01-input-geometri-transmisi.md) | [PNG](uml-lain/activity-01-input-geometri-transmisi.png) | [SVG](uml-lain/activity-01-input-geometri-transmisi.svg) | [PUML](uml-lain/activity-01-input-geometri-transmisi.puml) |
| 15 | `sequence-01-login` | Sequence Diagram | Interaksi kronologis Pengguna ↔ Browser ↔ PHP Native ↔ MySQL pada proses autentikasi | [sequence-01-login.md](uml-lain/sequence-01-login.md) | [PNG](uml-lain/sequence-01-login.png) | [SVG](uml-lain/sequence-01-login.svg) | [MMD](uml-lain/sequence-01-login.mmd) |
| 16 | `sequence-02-simpan-data` | Sequence Diagram | Interaksi penyimpanan aset: validasi klien, RBAC, Modul Validasi, cek duplikasi, opsi persetujuan P2, simpan MySQL, dan audit log | [sequence-02-simpan-data.md](uml-lain/sequence-02-simpan-data.md) | [PNG](uml-lain/sequence-02-simpan-data.png) | [SVG](uml-lain/sequence-02-simpan-data.svg) | [MMD](uml-lain/sequence-02-simpan-data.mmd) |
| 17 | `sequence-03-muat-peta` | Sequence Diagram | Pemuatan paralel tile OpenStreetMap, GeoJSON batas wilayah, dan GeoJSON infrastruktur tersaring role + klik popup & detail | [sequence-03-muat-peta.md](uml-lain/sequence-03-muat-peta.md) | [PNG](uml-lain/sequence-03-muat-peta.png) | [SVG](uml-lain/sequence-03-muat-peta.svg) | [MMD](uml-lain/sequence-03-muat-peta.mmd) |
| 18 | `class-01-domain` | Class Diagram | Model domain konseptual 17 kelas (termasuk abstrak `AsetInfrastruktur`), atribut, dan multiplisitas relasi (`[ASUMSI]`) | [class-01-domain.md](uml-lain/class-01-domain.md) | [PNG](uml-lain/class-01-domain.png) | [SVG](uml-lain/class-01-domain.svg) | [PUML](uml-lain/class-01-domain.puml) |
| 19 | `component-01-arsitektur` | Component Diagram | Arsitektur komponen klien (Bootstrap 5.3 + Leaflet.js), 7 modul PHP Native, MySQL, penyimpanan berkas, dan OpenStreetMap | [component-01-arsitektur.md](uml-lain/component-01-arsitektur.md) | [PNG](uml-lain/component-01-arsitektur.png) | [SVG](uml-lain/component-01-arsitektur.svg) | [PUML](uml-lain/component-01-arsitektur.puml) |
| 20 | `deployment-01-deployment` | Deployment Diagram | Topologi node fisik/logis: perangkat pengguna, server web PHP Native, berkas konfigurasi & unggahan, server MySQL, dan layanan OSM (`[TBD]`) | [deployment-01-deployment.md](uml-lain/deployment-01-deployment.md) | [PNG](uml-lain/deployment-01-deployment.png) | [SVG](uml-lain/deployment-01-deployment.svg) | [PUML](uml-lain/deployment-01-deployment.puml) |
| 21 | `state-01-status-aset` | State Machine Diagram | Siklus hidup rekaman aset infrastruktur (`Draf` → `Tersimpan` ↔ `MenungguPersetujuan`/`Ditolak` → `Terhapus`) | [state-01-status-aset.md](uml-lain/state-01-status-aset.md) | [PNG](uml-lain/state-01-status-aset.png) | [SVG](uml-lain/state-01-status-aset.svg) | [MMD](uml-lain/state-01-status-aset.mmd) |
| 22 | `state-02-status-verifikasi-data` | State Machine Diagram | Siklus kualitas & verifikasi data (`BelumLengkap` ↔ `Lengkap` → `PerluDiperiksa` → `TerverifikasiSumber` ↔ `PerluDiperbarui`) | [state-02-status-verifikasi-data.md](uml-lain/state-02-status-verifikasi-data.md) | [PNG](uml-lain/state-02-status-verifikasi-data.png) | [SVG](uml-lain/state-02-status-verifikasi-data.svg) | [MMD](uml-lain/state-02-status-verifikasi-data.mmd) |

---

### 2.4 Entity Relationship Diagram (`erd/` — 1 Diagram)

| No | ID / Nama Diagram | Cakupan Utama | Dokumentasi | PNG | SVG | Sumber |
|---|---|---|---|---|---|---|
| 23 | `erd-01-utama` | ERD konseptual seluruh 16 entitas basis data MySQL beserta kunci primer/asing dan kardinalitas relasi | [erd-01-utama.md](erd/erd-01-utama.md) | [PNG](erd/erd-01-utama.png) | [SVG](erd/erd-01-utama.svg) | [MMD](erd/erd-01-utama.mmd) |

---

### 2.5 Information Architecture (`ia/` — 1 Diagram)

| No | ID / Nama Diagram | Cakupan Utama | Dokumentasi | PNG | SVG | Sumber |
|---|---|---|---|---|---|---|
| 24 | `ia-01-navigasi` | Peta arsitektur informasi dan hierarki menu navigasi dengan penandaan visual hak akses Admin dan Admin/Petugas | [ia-01-navigasi.md](ia/ia-01-navigasi.md) | [PNG](ia/ia-01-navigasi.png) | [SVG](ia/ia-01-navigasi.svg) | [MMD](ia/ia-01-navigasi.mmd) |

---

## 3. Panduan Merender Ulang Diagram

Seluruh berkas gambar `.png` dan `.svg` dihasilkan secara deterministik dari berkas sumber `.puml` (PlantUML) dan `.mmd` (Mermaid). Jika terjadi perubahan pada berkas sumber di masa mendatang, ikuti perintah berikut dari direktori `prd/11-diagrams/`.

### 3.1 Merender Diagram PlantUML (`.puml` → `.png` & `.svg`)

Prasyarat: Java Runtime Environment (JRE) dan paket `plantuml` (atau berkas `plantuml.jar` beserta Graphviz `dot`).

```bash
# Render satu berkas ke PNG dan SVG
plantuml -tpng use-case/uc-00-sistem-keseluruhan.puml
plantuml -tsvg use-case/uc-00-sistem-keseluruhan.puml

# Render seluruh berkas .puml pada use-case/ dan uml-lain/ sekaligus
plantuml -tpng use-case/*.puml uml-lain/*.puml
plantuml -tsvg use-case/*.puml uml-lain/*.puml

# Alternatif menggunakan berkas JAR langsung
java -jar /path/to/plantuml.jar -tpng -charset UTF-8 use-case/*.puml uml-lain/*.puml
java -jar /path/to/plantuml.jar -tsvg -charset UTF-8 use-case/*.puml uml-lain/*.puml
```

### 3.2 Merender Diagram Mermaid (`.mmd` → `.png` & `.svg`)

Prasyarat: Node.js & `@mermaid-js/mermaid-cli` (`mmdc`). Folder ini sudah menyertakan konfigurasi tema konsisten pada [mermaid-config.json](mermaid-config.json) (palet biru PLN `#0B5EA8` & `#E8F1FA`) serta konfigurasi Puppeteer pada [puppeteer-config.json](puppeteer-config.json).

```bash
# Render satu berkas .mmd ke PNG (skala 2x agar tajam) dan SVG
npx -p @mermaid-js/mermaid-cli mmdc \
  -i flowchart/fc-01-login-rbac.mmd \
  -o flowchart/fc-01-login-rbac.png \
  -c mermaid-config.json \
  -p puppeteer-config.json \
  -b white -s 2

npx -p @mermaid-js/mermaid-cli mmdc \
  -i flowchart/fc-01-login-rbac.mmd \
  -o flowchart/fc-01-login-rbac.svg \
  -c mermaid-config.json \
  -p puppeteer-config.json \
  -b white

# Render seluruh berkas .mmd (flowchart, uml-lain, erd, ia) secara massal
for f in flowchart/*.mmd uml-lain/*.mmd erd/*.mmd ia/*.mmd; do
  base="${f%.mmd}"
  npx -p @mermaid-js/mermaid-cli mmdc -i "$f" -o "${base}.png" -c mermaid-config.json -p puppeteer-config.json -b white -s 2
  npx -p @mermaid-js/mermaid-cli mmdc -i "$f" -o "${base}.svg" -c mermaid-config.json -p puppeteer-config.json -b white
done
```

> **Catatan sinkronisasi:** setiap kali berkas `.puml` atau `.mmd` diubah, pastikan blok kode tertanam di dalam berkas `.md` pasangannya serta gambar `.png` dan `.svg` turut diperbarui agar dokumentasi tetap 100% konsisten.

---

## 4. Tautan Dokumen PRD Terkait

- **Arsitektur & Katalog FR:** [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md)
- **Peran & Matriks Hak Akses:** [01-roles.md](../02-roles-permissions/01-roles.md) · [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md)
- **Arsitektur Informasi:** [01-modul-navigasi.md](../03-information-architecture/01-modul-navigasi.md)
- **Alur Pengguna (*User Flows*):** [05-user-flows/README.md](../05-user-flows/README.md)
- **Pemodelan Data & ERD:** [02-erd.md](../07-data/02-erd.md)
- **Persyaratan API & NFR:** [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md)
- **Daftar Pertanyaan Terbuka (OQ):** [01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md)
