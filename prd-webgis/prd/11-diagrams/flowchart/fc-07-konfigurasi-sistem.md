# Flowchart — Konfigurasi Sistem (`fc-07-konfigurasi-sistem`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-CFG`, `FR-AUD` · **Sumber PDF:** §3.1, §5, §8, §9, §12

## 1. Tujuan Diagram

Diagram alir ini menggambarkan pengelolaan **Konfigurasi Sistem** oleh **Admin** untuk enam kelompok parameter yang aman dikelola melalui antarmuka web (identitas aplikasi, tampilan, peta, kategori data, laporan, pemeliharaan), menegaskan pengecualian kelompok ketujuh (**konfigurasi teknis server** yang tidak tersedia di aplikasi sesuai PDF §8), serta memodelkan validasi input, proteksi kategori data yang sedang dipakai, pencatatan audit nilai lama–baru, dan aktivasi mode pemeliharaan.

## 2. Visualisasi Diagram

![Flowchart — Konfigurasi Sistem](fc-07-konfigurasi-sistem.png)

- **Versi Vektor (SVG):** [fc-07-konfigurasi-sistem.svg](fc-07-konfigurasi-sistem.svg)
- **Berkas Sumber (Mermaid):** [fc-07-konfigurasi-sistem.mmd](fc-07-konfigurasi-sistem.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Admin membuka Konfigurasi Sistem]) --> B[Pilih kelompok pengaturan]
    B --> C{Kelompok}
    C --> C1[Identitas aplikasi: nama, logo, favicon, deskripsi]
    C --> C2[Tampilan: warna tema, footer]
    C --> C3[Peta: peta dasar, pusat, zoom, layer batas, simbol, legenda]
    C --> C4[Kategori data: jenis pembangkit, kategori tegangan, status aset]
    C --> C5[Laporan: kolom, judul, filter, periode]
    C --> C6[Pemeliharaan: pesan pemberitahuan & mode pemeliharaan]
    C --> C7[Teknis: DB, password server, secret key, keamanan server]
    C7 --> C7a[Tidak tersedia di aplikasi<br/>dikelola developer / administrator server]
    C1 --> D[Ubah nilai pada formulir]
    C2 --> D
    C3 --> D
    C4 --> D
    C5 --> D
    C6 --> D
    D --> E{Validasi nilai: tipe, rentang, ukuran/format berkas}
    E -- Tidak --> E1[Galat per kolom] --> D
    E -- Ya --> F{Perubahan kategori yang sedang dipakai data?}
    F -- Ya --> F1[Peringatan dampak + konfirmasi / tolak hapus kategori terpakai] --> G
    F -- Tidak --> G[Simpan pengaturan]
    G --> H[Catat perubahan ke audit log<br/>nilai lama - baru]
    H --> I[Terapkan ke aplikasi]
    I --> J{Mode pemeliharaan diaktifkan?}
    J -- Ya --> J1[Pengguna non-Admin melihat halaman pemeliharaan - TBD]
    J -- Tidak --> K[Tampilkan konfirmasi sukses]
    J1 --> K
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    class A start
    class E1,C7a err
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Pemilihan Kelompok Pengaturan (`A` → `B` → `C`):** Admin membuka menu Konfigurasi Sistem dan memilih salah satu dari enam kelompok web yang tersedia (`C1`–`C6`):
   - `C1` **Identitas aplikasi** (`FR-CFG-001`): nama aplikasi, logo, favicon, deskripsi.
   - `C2` **Tampilan** (`FR-CFG-002`): warna tema, informasi footer.
   - `C3` **Peta** (`FR-CFG-003`): peta dasar, koordinat pusat, zoom awal, layer batas wilayah, simbol, legenda.
   - `C4` **Kategori data** (`FR-CFG-004`): master `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`.
   - `C5` **Laporan** (`FR-CFG-005`): kolom, judul, filter bawaan, periode.
   - `C6` **Pemeliharaan** (`FR-CFG-006`): pesan pemberitahuan & sakelar mode pemeliharaan.
   - Sementara itu, `C7` (**Teknis**: DB, password server, secret key, keamanan server) ditegaskan pada `C7a` tidak tersedia di aplikasi dan hanya dikelola developer / administrator server (`FR-CFG-007`).
2. **Pengubahan & Validasi (`D` → `E`):** Admin mengubah nilai parameter lalu mengirim formulir. Server memvalidasi tipe data, rentang angka (mis. koordinat pusat Aceh, tingkat zoom Leaflet yang sah), serta ukuran/format berkas unggahan logo/favicon. Kegagalan mengembalikan galat per kolom (`E1` → `D`).
3. **Pemeriksaan Dampak Kategori Terpakai (`F` → `F1`):** Khusus untuk perubahan pada `C4`, server memeriksa apakah nilai kategori masih direferensikan oleh rekaman GI/Pembangkit/Transmisi. Jika ya, sistem menampilkan peringatan dampak dan meminta konfirmasi perubahan label (atau menolak penghapusan kategori yang masih terpakai).
4. **Penyimpanan, Audit & Penerapan (`G` → `H` → `I` → `J` → `K`):** Server menyimpan konfigurasi (`G`), mencatat perubahan nilai lama dan nilai baru ke `AUDIT_LOG` (`H`), dan menerapkan pengaturan baru ke aplikasi (`I`). Apabila mode pemeliharaan baru saja diaktifkan (`J = Ya`), pengguna non-Admin akan diarahkan ke halaman pemeliharaan (`J1`), lalu Admin menerima konfirmasi sukses (`K`).

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Cabang Ya | Cabang Tidak |
|---|---|---|---|
| `C` | Kelompok pengaturan | 6 kelompok dikelola di web (`C1`–`C6`) → `D`. | Kelompok `C7` (Teknis) → dikecualikan dari aplikasi (`C7a`). |
| `E` | Nilai & berkas valid? | Cek dampak kategori terpakai (`F`). | Tampilkan galat per kolom (`E1` → `D`). |
| `F` | Perubahan pada kategori yang sedang dipakai data? | Tampilkan peringatan dampak / konfirmasi atau tolak hapus (`F1` → `G`). | Langsung simpan pengaturan (`G`). |
| `J` | Mode pemeliharaan diaktifkan? | Pengguna non-Admin melihat halaman pemeliharaan (`J1` → `K`). | Langsung tampilkan konfirmasi sukses (`K`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Pihak yang berwenang mengubah konfigurasi (`OQ-007`):** PDF §12 mencantumkan konfirmasi siapa persisnya yang berwenang mengubah konfigurasi sistem. Sementara waktu seluruh akun `Admin` aktif diberi akses dengan audit log ketat.
- **[TBD] Daftar nilai awal kategori data (`OQ-029`):** Master awal `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, dan `STATUS_ASET` menunggu daftar resmi PLN.
- **[TBD] Perilaku mode pemeliharaan terhadap Admin (`OQ-033`):** Disarankan sesi/login Admin tetap diizinkan agar Admin dapat memverifikasi sistem dan menonaktifkan mode pemeliharaan kembali.
- **[TERKONFIRMASI] Pengecualian teknis (`C7a`):** PDF §8 secara eksplisit menetapkan bahwa koneksi database, password server, kunci rahasia, dan keamanan server tidak disediakan sebagai formulir Admin.

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-konfigurasi.md](../../05-user-flows/alur-konfigurasi.md)
- **Persyaratan Fungsional:** [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) (`FR-CFG-001` s.d. `FR-CFG-007`) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Diagram Terkait:** [uc-04-pengguna-konfigurasi.md](../use-case/uc-04-pengguna-konfigurasi.md) · [component-01-arsitektur.md](../uml-lain/component-01-arsitektur.md)
