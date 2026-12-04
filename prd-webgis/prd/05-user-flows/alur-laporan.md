# Alur Pengguna 04 — Laporan, Filter & Unduh Data

**Sumber acuan:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §3, §5, §7, §8, §9, §11, §12) | [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§5, §11.10) | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) (§3.10, §4.7).

---

## 1. Ringkasan & Peran Terlibat

Alur ini menjelaskan proses pengguna membuka halaman **Laporan**, pemeriksaan hak akses laporan per peran di sisi server, penampilan rekapitulasi dan tabel data infrastruktur kelistrikan Aceh sesuai cakupan peran, penerapan dan validasi filter (kabupaten/kota, kelompok infrastruktur, kategori, status, serta pilihan periode pada Fase 2), hingga pengunduhan berkas laporan beserta pencatatan aktivitas unduh ke `AUDIT_LOG`.

| Peran | Keterlibatan dalam Alur | Status |
|---|---|---|
| **Admin** | Melihat seluruh rekap laporan, menerapkan seluruh filter, mengunduh data laporan, dan mengatur konfigurasi laporan (kolom, judul, filter, periode pada Fase 2 — `FR-CFG-005`). | [USULAN] (PDF §3.1, §8, §9) |
| **Petugas** | Melihat dan/atau mengunduh laporan **sesuai hak akses / izin** yang ditetapkan PLN (**[TBD]** `OQ-027`; rekomendasi MVP: lihat & unduh laporan infrastruktur dalam cakupan tugasnya). | [TERKONFIRMASI] peran (PDF §3.2); rincian izin **[TBD]** (`OQ-027`) |
| **Viewer** | Melihat laporan yang tersedia **sesuai izin** (**[TBD]** `OQ-027`) dengan atribut disaring sesuai `FR-VAL-006` (`OQ-005`). Izin mengunduh berkas bagi Viewer **[TBD]** (rekomendasi default MVP: lihat rekap saja, tanpa tombol unduh). | [TERKONFIRMASI] lihat laporan tersedia (PDF §3.3); izin unduh & rincian **[TBD]** (`OQ-027`) |

---

## 2. Titik Masuk (Entry Point)

1. Pengguna memilih menu **Laporan** pada bilah navigasi utama (**[TERKONFIRMASI]**, PDF §5).
2. Pengguna mengklik tautan **Akses Cepat Laporan** dari Dashboard Admin, Dashboard Petugas, atau Dashboard Viewer (**[TERKONFIRMASI]**, PDF §7.1–§7.3).

---

## 3. Prasyarat

- Pengguna memiliki sesi valid (atau memenuhi kebijakan akses Viewer bila diaktifkan — **[TBD]** `OQ-009`).
- Peran pengguna memiliki izin melihat minimal satu jenis laporan pada konfigurasi hak akses laporan (`FR-RPT-004`, `OQ-027`).
- Konfigurasi dasar laporan (kolom, judul, filter baku) tersedia di `PENGATURAN` (`FR-CFG-005` untuk kustomisasi lanjutan pada Fase 2) **[ASUMSI]**.
- Format berkas unduhan (mis. CSV/XLSX/PDF) dan template resmi PLN telah disepakati (**[TBD]** `OQ-008`, `OQ-012`).

---

## 4. Aksi Pengguna & Respons Sistem (Langkah demi Langkah)

| Langkah | Aktor / Komponen | Aksi Pengguna | Respons Sistem | Label / Referensi |
|---|---|---|---|---|
| 1 | Pengguna → Browser → Server | Membuka menu **Laporan** (`EP-RPT-01`). | Server memverifikasi sesi dan memeriksa apakah role berhak melihat laporan (`FR-RPT-004`). Jika tidak berhak, tolak dengan HTTP `403` dan catat ke `AUDIT_LOG`. | [USULAN] akses per role (PDF §9); penegakan server **[ASUMSI]** |
| 2 | Server ↔ MySQL | — | Server mengambil rekap agregat (jumlah GI, Pembangkit, Transmisi per kategori/wilayah) dan daftar tabel data aktif sesuai cakupan peran serta **menyaring atribut terlarang** untuk Viewer (`FR-VAL-006`). Data arsip (*soft-deleted*) dan draft belum disetujui (Fase 2) dikecualikan. | [TERKONFIRMASI] rekap & batasan atribut (PDF §5, §10); filter status **[ASUMSI]** |
| 3 | Server → Browser | — | Menampilkan halaman Laporan berisi ringkasan angka, tabel rekap, panel filter, serta tombol **Unduh** (hanya dirender bila peran memiliki izin unduh). Bila data kosong, tampilkan *empty state* *"Belum ada data pada filter ini"*. | [ASUMSI] (`fc-05-laporan`) |
| 4 | Pengguna | *(Opsional)* Memilih parameter **Filter** (`FR-RPT-002`): kelompok infrastruktur (GI/Pembangkit/Transmisi), kabupaten/kota, kategori (jenis pembangkit / tegangan / status operasional), serta rentang periode pembaruan pada Fase 2 (`FR-RPT-005`), lalu menekan **Terapkan Filter** (`EP-RPT-02`). | Server memvalidasi parameter filter (nilai kategori sah, format tanggal valid, tanggal mulai ≤ tanggal akhir). Jika valid, muat ulang ringkasan dan tabel sesuai filter; jika tidak valid, tampilkan pesan validasi spesifik tanpa menghapus pilihan lain. | [TERKONFIRMASI] filter & periode (PDF §8, §11.2); validasi **[ASUMSI]** |
| 5 | Pengguna | *(Opsional)* Menekan tombol **Unduh** dan memilih format berkas yang tersedia (format final **[TBD]** `OQ-012`, mis. CSV/XLSX/PDF) (`EP-RPT-03`/`04`). | Server kembali memverifikasi sesi, izin unduh untuk role (`FR-RPT-004`), dan validitas filter aktif — **tidak hanya bergantung pada keberadaan tombol di UI**. | [TERKONFIRMASI] unduh sesuai hak akses (PDF §5); verifikasi server **[ASUMSI]** |
| 6 | Server ↔ MySQL | — | Server menyusun berkas laporan dengan data dan kolom yang telah disaring sesuai peran pemanggil (serta judul/kop sesuai konfigurasi `FR-CFG-005` / standar PLN `OQ-008`). | [USULAN] konfigurasi judul/kolom (PDF §8); format **[TBD]** (`OQ-012`) |
| 7 | Server → Browser | — | Mengirimkan berkas hasil ekspor ke browser untuk diunduh pengguna, serta mencatat aktivitas unduh (pelaku, waktu, filter yang dipakai, format) ke `AUDIT_LOG` (`FR-AUD-001`). | [ASUMSI] (`fc-05-laporan`, `API` §11.10) |

---

## 5. Titik Keputusan (Decision Points)

| ID | Kondisi Keputusan | Cabang **Ya** | Cabang **Tidak** | Status |
|---|---|---|---|---|
| DP-R01 | Apakah role pengguna berhak melihat halaman Laporan (`FR-RPT-004`)? | Muat rekap data infrastruktur sesuai cakupan role dan penyaringan atribut. | Tolak akses (`403` `TIDAK_BERHAK`) dan catat percobaan ke `AUDIT_LOG`. | **[TBD]** rincian izin Petugas/Viewer (`OQ-027`) |
| DP-R02 | Apakah tersedia data pada cakupan/filter yang diminta? | Tampilkan ringkasan angka dan tabel data. | Tampilkan *empty state* (*"Belum ada data pada filter ini"*) dan nonaktifkan aksi unduh kosong (atau unduh berkas bertabel kosong sesuai konvensi desain **[ASUMSI]**). | [ASUMSI] (`fc-05`) |
| DP-R03 | Saat pengguna menerapkan filter: apakah parameter filter valid (mis. periode logis)? | Jalankan query ulang dan perbarui tabel & ringkasan. | Tampilkan pesan validasi spesifik (mis. *"Tanggal mulai tidak boleh lebih besar dari tanggal akhir"*) dan kembalikan pengguna ke kontrol filter. | [ASUMSI] (`fc-05`) |
| DP-R04 | Apakah role pengguna diizinkan mengunduh berkas laporan? | Tampilkan tombol **Unduh**; izinkan penyusunan berkas di server. | Sembunyikan tombol **Unduh**; permintaan langsung ke endpoint unduh ditolak server (`403`). | **[TBD]** (`OQ-027`) |
| DP-R05 | Apakah penyusunan berkas laporan di server berhasil? | Kirimkan berkas ke browser dan catat aktivitas unduh ke `AUDIT_LOG`. | Tampilkan pesan galat ramah pengguna (*"Gagal menyusun laporan, silakan coba lagi"*) + ID korelasi di log server. | [ASUMSI] (`fc-05`) |

---

## 6. Jalur Sukses (Happy Path)

1. Pengguna berwenang (mis. Admin atau Petugas yang memiliki izin laporan) membuka menu **Laporan**.
2. Sistem memverifikasi izin dan menampilkan rekapitulasi jumlah infrastruktur Aceh beserta tabel rinciannya.
3. Pengguna memilih filter kabupaten/kota tertentu dan status operasional `Beroperasi` (atau rentang periode pada Fase 2), lalu menekan **Terapkan Filter**.
4. Sistem memvalidasi filter dan memperbarui ringkasan serta tabel laporan secara akurat.
5. Pengguna menekan tombol **Unduh** dan memilih format berkas yang tersedia.
6. Server menyusun berkas hanya dengan kolom/data yang berhak diakses peran pengguna, mengirimkannya ke browser hingga terunduh utuh, dan mencatat aktivitas unduh ke `AUDIT_LOG`.

---

## 7. Jalur Gagal & Alternatif (Failure / Exception Paths)

| Kode | Skenario | Respons Sistem & Penanganan | Referensi API / OQ |
|---|---|---|---|
| FE-R01 | **Role tidak berhak mengakses laporan atau mencoba memanggil endpoint unduh tanpa izin** | Server menolak dengan `403` `TIDAK_BERHAK` dan mencatat percobaan ke `AUDIT_LOG`. | `TIDAK_BERHAK` (403), `OQ-027` |
| FE-R02 | **Filter menghasilkan 0 baris data** | Tampilkan *empty state* yang jelas (*"Belum ada data pada filter ini"*) disertai tombol **Reset Filter** agar pengguna mudah kembali ke tampilan penuh. | `fc-05-laporan` |
| FE-R03 | **Filter periode tidak logis (tanggal mulai > tanggal selesai) atau nilai kategori tidak dikenal** | Tolak permintaan filter (`422` `VALIDASI_GAGAL`) dan tampilkan pesan kesalahan tepat pada kolom filter bermasalah. | `VALIDASI_GAGAL` (422) |
| FE-R04 | **Kegagalan penyusunan berkas / *timeout* ekspor ukuran besar** | Tampilkan pesan galat dengan tombol **Coba Lagi** dan catat detail teknis ke log server. Apabila volume laporan di masa depan melampaui batas sinkron HTTP, pertimbangkan mekanisme pemrosesan latar belakang (**[ASUMSI]**/`[TBD]`, lihat [02-integrasi-eksternal.md](../08-api-integrasi-nfr/02-integrasi-eksternal.md)). | `KESALAHAN_SERVER` (500), `NFR-PERF-005` |
| FE-R05 | **Viewer mengakses laporan (jalur baca-saja)** | Viewer hanya melihat rekap dan kolom atribut yang diizinkan (`FR-VAL-006`); tombol unduh disembunyikan kecuali PLN secara resmi mengizinkan unduh bagi Viewer (`OQ-027`). | `OQ-005`, `OQ-027` **[TBD]** |

---

## 8. Kondisi Keluar (Exit Conditions)

- **Sukses Lihat Rekap:** Pengguna memperoleh ringkasan dan tabel infrastruktur terfilter sesuai hak aksesnya.
- **Sukses Unduh:** Berkas laporan terunduh lengkap ke perangkat pengguna dengan data yang telah disaring per role, dan kejadian unduh tercatat di `AUDIT_LOG`.
- **Gagal / Ditolak:** Tidak ada berkas yang dihasilkan atau data terlarang yang bocor; pengguna menerima pesan galat/penolakan yang sesuai.

---

## 9. Diagram Terkait

### 9.1 Flowchart Laporan & Unduh Data
Lihat dokumentasi sumber diagram: [fc-05-laporan.md](../11-diagrams/flowchart/fc-05-laporan.md)

![Flowchart Laporan](../11-diagrams/flowchart/fc-05-laporan.png)

---

## 10. Referensi FR & Open Questions

### Persyaratan Fungsional Terkait
- `FR-RPT-001` (Rekap laporan infrastruktur), `FR-RPT-002` (Filter laporan), `FR-RPT-003` (Unduh data laporan — format **[TBD]**), `FR-RPT-004` (Kontrol akses laporan per role), `FR-RPT-005` (Ekspor dengan pilihan periode & kategori — P2) → [FR-RPT-laporan.md](../04-functional-requirements/FR-RPT-laporan.md)
- `FR-CFG-005` (Konfigurasi laporan — P2), `FR-VAL-006` (Pembatasan atribut), `FR-AUD-001` (Pencatatan aktivitas)

### Pertanyaan Terbuka (*Open Questions*)
| ID OQ | Topik Terkait Alur Ini | Dampak |
|---|---|---|
| [OQ-005](../10-open-questions-glosarium/01-open-questions.md) | Atribut yang boleh ditampilkan kepada Viewer | Menentukan kolom yang boleh masuk ke tabel rekap dan berkas ekspor Viewer. |
| [OQ-008](../10-open-questions-glosarium/01-open-questions.md) | Standar format & template laporan resmi PT PLN | Menentukan tata letak judul, kop, dan pengelompokan laporan cetak/unduh. |
| [OQ-012](../10-open-questions-glosarium/01-open-questions.md) | Format unduh laporan (CSV, XLSX, PDF) | Menentukan pustaka ekspor PHP dan opsi format di `DP-R04`/`DP-R05`. |
| [OQ-027](../10-open-questions-glosarium/01-open-questions.md) | Rincian hak akses laporan "sesuai izin" untuk Petugas & Viewer | Menentukan aturan `DP-R01` (akses lihat) dan `DP-R04` (akses unduh). |
