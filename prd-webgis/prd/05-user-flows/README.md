# 05 — Alur Pengguna (User Flows)

Folder ini mendokumentasikan **6 alur pengguna utama** sistem **ACEH POWER MAP** secara terstruktur — mulai dari titik masuk, prasyarat, interaksi langkah demi langkah antara pengguna dan sistem, titik keputusan, jalur sukses, jalur gagal/alternatif, kondisi keluar, hingga diagram visual serta keterlacakan persyaratan fungsional (`FR`) dan pertanyaan terbuka (`OQ`).

Seluruh alur diturunkan dari sumber kebenaran [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (terutama **PDF §5, §6, §7, §8, §9, §10, §11**) serta kontrak PRD [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md), dan diselaraskan dengan lapisan API pada [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) serta matriks hak akses pada [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md).

---

## 1. Legenda Label Status

| Label | Arti |
|---|---|
| **[TERKONFIRMASI]** | Tertulis di PDF sebagai keputusan/rancangan tetap. |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal/usulan yang masih perlu konfirmasi PT PLN (Persero) UID Aceh. |
| **[ASUMSI]** | Inferensi teknis penulis PRD agar alur dapat diimplementasikan dan diuji secara lengkap; wajib divalidasi. |
| **[TBD]** | Belum ditetapkan dalam PDF; selalu disertai alasan dan rekomendasi sementara. |

---

## 2. Indeks Alur Pengguna & Pemetaan ke Role, FR-ID, dan Diagram

| No | Alur Pengguna | Berkas | Ringkasan Cakupan | Peran Terlibat | FR-ID Terkait | Diagram Flowchart | Diagram UML Lain |
|---|---|---|---|---|---|---|---|
| 1 | **Login, RBAC, Sesi & Logout** | [alur-login.md](alur-login.md) | Halaman landing/login, pemeriksaan mode pemeliharaan, verifikasi kredensial & status akun, pembuatan sesi, pengarahan ke dashboard sesuai role, penegakan RBAC tiap permintaan, dan logout. | `Admin`, `Petugas`, `Viewer` (kebijakan login Viewer **[TBD]**) | `FR-AUTH-001`–`005`, `FR-DASH-001`–`004`, `FR-CFG-006`, `FR-AUD-001` | [fc-01-login-rbac.md](../11-diagrams/flowchart/fc-01-login-rbac.md) | [sequence-01-login.md](../11-diagrams/uml-lain/sequence-01-login.md) |
| 2 | **Pengelolaan & Validasi Data Infrastruktur** | [alur-kelola-data.md](alur-kelola-data.md) | Daftar, detail, tambah, ubah, dan hapus data Gardu Induk, Pembangkit, dan Jaringan Transmisi; input koordinat titik & geometri jalur aktual; validasi 3 lapis server; penanda kelengkapan; persetujuan Petugas (Fase 2 **[TBD]**). | `Admin`, `Petugas` (sesuai penugasan **[TBD]**) | `FR-GI-001`–`007`, `FR-PBK-001`–`007`, `FR-TRM-001`–`008`, `FR-VAL-001`–`008`, `FR-AUD-001` | [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md), [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) | [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md), [activity-01-input-geometri-transmisi.md](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.md) |
| 3 | **Tampil Peta WebGIS & Detail Objek** | [alur-peta.md](alur-peta.md) | Pemuatan peta dasar OpenStreetMap, batas administrasi Aceh, layer GI/Pembangkit/Transmisi berformat GeoJSON (disaring per role), navigasi/kontrol layer/legenda, pencarian objek, popup ringkas, dan panel detail. | `Admin`, `Petugas`, `Viewer` | `FR-MAP-001`–`009`, `FR-VAL-005`–`006`, `FR-CFG-003` | [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) | [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) |
| 4 | **Laporan & Unduh Data** | [alur-laporan.md](alur-laporan.md) | Pemeriksaan hak akses laporan per role, tampilan rekap & tabel infrastruktur, validasi dan penerapan filter (wilayah, kategori, periode), serta pengunduhan berkas laporan dengan pencatatan audit. | `Admin`, `Petugas` (sesuai izin **[TBD]**), `Viewer` (sesuai izin **[TBD]**) | `FR-RPT-001`–`005`, `FR-VAL-006`, `FR-CFG-005`, `FR-AUD-001` | [fc-05-laporan.md](../11-diagrams/flowchart/fc-05-laporan.md) | — |
| 5 | **Pengelolaan Pengguna & Penetapan Role** | [alur-pengguna.md](alur-pengguna.md) | Daftar/pencarian akun, tambah akun, ubah data & role, aktif/nonaktifkan akun, reset sandi oleh Admin, penetapan penugasan Petugas (**[TBD]**), proteksi Admin aktif terakhir, dan pencatatan audit. | `Admin` (khusus) | `FR-USR-001`–`006`, `FR-AUTH-004`, `FR-AUD-001` | [fc-06-kelola-pengguna.md](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) | — |
| 6 | **Konfigurasi Sistem** | [alur-konfigurasi.md](alur-konfigurasi.md) | Pengelolaan 6 kelompok konfigurasi non-teknis melalui web (identitas, tampilan, peta, kategori data, laporan, pemeliharaan), pengecualian konfigurasi teknis server, validasi dampak kategori terpakai, dan audit nilai lama–baru. | `Admin` (wewenang final **[TBD]**) | `FR-CFG-001`–`007`, `FR-AUD-001` | [fc-07-konfigurasi-sistem.md](../11-diagrams/flowchart/fc-07-konfigurasi-sistem.md) | — |

---

## 3. Ringkasan Peta Perjalanan per Peran (PDF §6)

| Peran | Urutan Alur Utama | Catatan Batasan |
|---|---|---|
| **Admin** | `alur-login` → Dashboard Admin → `alur-kelola-data` / `alur-peta` / `alur-laporan` / `alur-pengguna` / `alur-konfigurasi` | Memiliki akses penuh pada parameter yang aman dikelola di web; pengaturan teknis server dikecualikan (PDF §8). |
| **Petugas** | `alur-login` → Dashboard Petugas → `alur-kelola-data` (sesuai penugasan **[TBD]**) / `alur-peta` / `alur-laporan` (sesuai izin **[TBD]**) | Tidak dapat mengakses `alur-pengguna` maupun `alur-konfigurasi` (HTTP 403). Penghapusan aset tidak disarankan/diblokir **[TBD]**. |
| **Viewer** | `alur-login` (jika login diwajibkan **[TBD]**) → Dashboard Viewer (baca-saja) → `alur-peta` / `alur-laporan` (sesuai izin **[TBD]**) | Baca-saja (**[TERKONFIRMASI]**, PDF §3.3); atribut/dokumen disaring di server (`FR-VAL-006`); tombol pengelolaan tidak ditampilkan. |

---

## 4. Struktur Standar Setiap Dokumen Alur

Setiap berkas `alur-*.md` disusun dengan **10 bagian seragam**:
1. **Ringkasan & Peran Terlibat**
2. **Titik Masuk (*Entry Point*)**
3. **Prasyarat (*Preconditions*)**
4. **Aksi Pengguna & Respons Sistem (Langkah demi Langkah)**
5. **Titik Keputusan (*Decision Points*)**
6. **Jalur Sukses (*Happy Path*)**
7. **Jalur Gagal & Alternatif (*Failure / Exception Paths*)**
8. **Kondisi Keluar (*Exit Conditions*)**
9. **Diagram Terkait** (visual `.png` tersemat + tautan ke berkas `.md`)
10. **Referensi FR & Open Questions**

---

## 5. Keterkaitan Lintas Folder

- **Peran & Hak Akses:** [02-roles-permissions/README.md](../02-roles-permissions/README.md) & [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md)
- **Persyaratan Fungsional:** `../04-functional-requirements/` (`FR-AUTH`, `FR-DASH`, `FR-MAP`, `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL`, `FR-USR`, `FR-CFG`, `FR-RPT`, `FR-AUD`)
- **API, Integrasi, NFR & Notifikasi:** [08-api-integrasi-nfr/README.md](../08-api-integrasi-nfr/README.md)
- **Peta Navigasi Sistem:** [ia-01-navigasi.md](../11-diagrams/ia/ia-01-navigasi.md)
- **Pertanyaan Terbuka:** [01-open-questions.md](../10-open-questions-glosarium/01-open-questions.md)
