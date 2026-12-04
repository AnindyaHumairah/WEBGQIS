# 01 — Halaman, Komponen Antarmuka, dan Arahan Visual

Dokumen ini menjabarkan tanggung jawab setiap halaman (PDF §5), katalog komponen antarmuka utama, ekspektasi tata letak, arahan gaya korporat PLN menggunakan **Bootstrap 5.3** dan **Leaflet.js** (PDF §2), serta perilaku navigasi **ACEH POWER MAP**.

---

## 1. Tanggung Jawab Setiap Halaman (PDF §5)

| No | Halaman | FR Terkait | Tanggung Jawab Utama | Variasi / Batasan Peran | Status |
|---|---|---|---|---|---|
| 1 | **Landing / Login** | `FR-AUTH-001`, `FR-AUTH-002`, `FR-AUTH-005` | Memperkenalkan identitas aplikasi **ACEH POWER MAP** (PT PLN (Persero) UID Aceh) dan menyediakan formulir autentikasi pengguna internal; menampilkan banner pemeliharaan jika mode pemeliharaan aktif (`FR-CFG-006`). | Semua pengunjung pra-login. Tautan masuk langsung Viewer tanpa login bergantung pada kebijakan akses Viewer (**[TBD]**). | **[TERKONFIRMASI]** |
| 2 | **Dashboard** | `FR-DASH-001`…`004` | Menyajikan ringkasan statistik, grafik persebaran, peta ringkas, aktivitas terbaru, dan akses cepat setelah login. | **Admin:** 4 kartu (GI, Pembangkit, Transmisi, Pengguna), grafik kab/kota & kategori, aktivitas terbaru, data belum lengkap/menunggu pemeriksaan, akses cepat penuh.<br/>**Petugas:** ringkasan data kelolaan, aktivitas sendiri, daftar data belum lengkap, peta ringkas, akses cepat formulir & laporan.<br/>**Viewer:** ringkasan jumlah aset izin tampil, peta persebaran, tautan detail & laporan; **tanpa** tombol pengelolaan data (PDF §7.3). | **[TERKONFIRMASI]** |
| 3 | **Peta WebGIS** | `FR-MAP-001`…`009` | Menyajikan peta interaktif wilayah Aceh berbasis OpenStreetMap + Leaflet.js dengan layer batas administrasi, titik GI, titik Pembangkit, dan garis Transmisi; mendukung pencarian objek, kontrol layer/legenda, popup ringkas, dan panel detail. | Semua peran dapat melihat peta & memilih objek; atribut dan dokumentasi pada popup/panel detail Viewer disaring sesuai izin (**[TBD]**). Tombol *"Ubah Data"* di panel detail hanya muncul bagi Admin & Petugas sesuai tugas (**[ASUMSI]**). | **[TERKONFIRMASI]** |
| 4 | **Gardu Induk** | `FR-GI-001`…`007`, `FR-VAL` | Menyediakan daftar terstruktur, pencarian, filter, pengurutan, halaman detail, serta formulir pengelolaan data Gardu Induk (atribut, koordinat titik melalui peta, dokumentasi pendukung). | **Admin:** penuh (hapus permanen terbatas **[TBD]**).<br/>**Petugas:** tambah/ubah sesuai penugasan (**[TBD]**).<br/>**Viewer:** daftar & detail baca-saja sesuai izin (**[TBD]**). | **[TERKONFIRMASI]** |
| 5 | **Pembangkit** | `FR-PBK-001`…`007`, `FR-VAL` | Menyediakan daftar terstruktur, pencarian, filter (termasuk jenis pembangkit), pengurutan, detail, serta formulir pengelolaan data Pembangkit (atribut, koordinat titik melalui peta, dokumentasi pendukung). | Sama dengan pola peran pada Gardu Induk. | **[TERKONFIRMASI]** |
| 6 | **Transmisi** | `FR-TRM-001`…`008`, `FR-VAL` | Menyediakan daftar terstruktur, pencarian, filter (tegangan, status, GI asal/tujuan), detail (+ pratinjau jalur pada peta), serta formulir pengelolaan atribut, relasi GI asal/tujuan, dan geometri jalur sebenarnya (GeoJSON). | Sama dengan pola peran pada Gardu Induk; izin ubah geometri oleh Petugas tunduk pada konfirmasi *"jika diizinkan"* (PDF §3.2, **[TBD]**). | **[TERKONFIRMASI]** |
| 7 | **Laporan** | `FR-RPT-001`…`005` | Menyajikan rekapitulasi data infrastruktur lintas kelompok aset, kontrol filter (kelompok aset, kab/kota, kategori, status; periode pada P2), pratinjau tabel rekap, dan fitur unduh/ekspor data. | **Admin:** penuh.<br/>**Petugas & Viewer:** sesuai izin (**[TBD]**); kolom sensitif otomatis tidak disertakan pada pratinjau maupun berkas unduhan. | **[TERKONFIRMASI]** |
| 8 | **Pengguna** | `FR-USR-001`…`006` | Menyediakan daftar akun, pencarian/filter berdasarkan role dan status aktif, tambah akun, ubah akun & penetapan role, toggle aktif/nonaktif akun, reset sandi, dan pengaturan penugasan Petugas (**[TBD]**). | **Admin saja** (PDF §3.1, §5, §9). Petugas dan Viewer tidak memiliki akses. | **[TERKONFIRMASI]** |
| 9 | **Konfigurasi Sistem** | `FR-CFG-001`…`007` | Menyediakan formulir pengaturan aplikasi yang aman dikelola via web dalam kelompok: Identitas Aplikasi, Tampilan, Peta, Kategori Data, Laporan, dan Pemeliharaan (PDF §8). **Tidak** menampilkan pengaturan teknis server/database/kunci rahasia. | **Admin saja** (PDF §8, §9; wewenang final **[TBD]** per PDF §12). | **[TERKONFIRMASI]** |
| 10 *(Pendukung)* | **Aktivitas / Audit Log** *(di bawah Administrasi)* | `FR-AUD-001`…`004` | Menampilkan catatan kronologis aktivitas pengguna dan perubahan data aset/pengguna/konfigurasi; mendukung filter entitas/pengguna/tanggal dan rincian nilai lama vs baru pada P2. | **Admin saja** (Petugas melihat ringkasan aktivitas miliknya di Dashboard Petugas). | **[USULAN]** |

---

## 2. Arahan Gaya Visual & Identitas Korporat

### 2.1 Fondasi Teknologi Antarmuka (PDF §2)

- **Framework CSS & komponen UI:** Bootstrap 5.3 + JavaScript **[TERKONFIRMASI]** (PDF §2).
- **Mesin peta interaktif:** Leaflet.js dengan peta dasar OpenStreetMap dan sumber data spasial GeoJSON **[TERKONFIRMASI]** (PDF §2).
- **Gaya tampilan:** korporat yang **bersih, rapi, terstruktur, dan profesional**, dengan dominasi **biru PLN, putih, dan abu-abu**; peta, kartu statistik, tabel, dan panel detail disajikan konsisten **[TERKONFIRMASI]** (PDF §2).

### 2.2 Sistem Warna (Token Konseptual — Menunggu Konfirmasi PLN)

> **Catatan Penting:** PDF §2 menetapkan arah warna korporat (*biru PLN, putih, abu-abu*), sedangkan PDF §12 mencantumkan *"Standar simbol, warna, dan format laporan jika tersedia"* sebagai hal yang perlu dikonfirmasi ke PT PLN (Persero) UID Aceh. Oleh karena itu, **tidak ada kode hex final yang ditetapkan sebagai keputusan dalam PRD ini**. Seluruh pemetaan peran warna berikut berstatus **[USULAN]** / **[TBD]** dan diimplementasikan lewat *CSS custom properties* (Bootstrap 5.3 theme variables) agar mudah disesuaikan dengan *brand guideline* resmi PLN tanpa mengubah struktur antarmuka.

| Peran Warna (Token Konseptual `[ASUMSI]`) | Arahan Visual | Penggunaan pada Antarmuka | Status |
|---|---|---|---|
| **Primer (Biru PLN)** `--apm-primary` | Biru korporat PLN (dominan, berwibawa, mudah dibaca) | *Navbar/sidebar header*, tombol aksi utama (*Simpan*, *Tambah*, *Masuk*), penanda menu aktif, tautan utama, aksen grafik primer | **[USULAN]** (kode hex final: **[TBD]**) |
| **Primer Sekunder / Aksen** `--apm-accent` | Variasi biru lebih terang atau aksen korporat PLN (mis. kuning/cyan korporat jika disetujui panduan PLN) | *Hover state*, penanda fokus (*focus ring*), sorotan objek terpilih pada peta | **[TBD]** |
| **Permukaan Utama** `--apm-surface` | Putih bersih | Kartu statistik, latar tabel, formulir, modal, panel detail objek | **[TERKONFIRMASI]** (PDF §2: putih) |
| **Latar Kanvas Aplikasi** `--apm-bg` | Abu-abu sangat muda | Latar area konten di belakang kartu agar hierarki visual jelas | **[TERKONFIRMASI]** (PDF §2: abu-abu) |
| **Garis & Teks Netral** `--apm-border`, `--apm-text` | Abu-abu garis batas & abu-abu gelap untuk keterbacaan tinggi | Garis tabel, pembatas panel, label formulir, teks sekunder | **[USULAN]** |
| **Semantik Status** (`success`, `warning`, `danger`, `info`) | Standar semantik Bootstrap 5.3 (hijau, kuning/amber, merah, biru info) dengan kontras memadai | *Badge* status operasional aset, *toast* sukses/gagal, peringatan data belum lengkap, konfirmasi aksi hapus/nonaktif | **[ASUMSI]** (pemetaan warna status aset & kategori tegangan final: **[TBD]**) |

### 2.3 Tipografi, Ikon, dan Simbologi Peta `[USULAN]` / `[TBD]`

- **Tipografi `[ASUMSI]`:** menggunakan keluarga *sans-serif* modern yang mudah dibaca pada layar kerja korporat (mis. tumpukan *system font* Bootstrap 5.3 atau *Inter / Plus Jakarta Sans* **[USULAN]**), dengan skala hierarki konsisten (`h1` judul halaman, `h2/h3` judul seksi/kartu, teks isi `14–16px`, angka metrik menggunakan *tabular numerals* agar sejajar pada kartu dan tabel).
- **Ikon UI `[ASUMSI]`:** satu keluarga ikon konsisten (mis. *Bootstrap Icons* selaras dengan Bootstrap 5.3 **[USULAN]**) untuk menu navigasi, aksi tabel, dan status validasi.
- **Simbologi Peta `[TBD]`:**
  - Titik **Gardu Induk**, titik **Pembangkit**, dan garis **Jaringan Transmisi** harus dibedakan secara jelas tidak hanya lewat warna, tetapi juga **bentuk ikon / ketebalan & pola garis** (PDF §12 *"Standar simbol, warna … jika tersedia"* → **[TBD]**).
  - Rancangan awal **[USULAN]**: ikon/marker khusus untuk GI (mis. bentuk persegi/simbol gardu), ikon berbeda untuk Pembangkit (mis. bentuk lingkaran/simbol generator, dapat dibedakan per jenis pembangkit di P2), garis transmisi dibedakan warna/ketebalan berdasarkan kategori tegangan, dan batas administrasi Aceh menggunakan garis tipis transparan dengan label wilayah.
  - Simbol dan legenda dapat disesuaikan Admin melalui `FR-CFG-003` (PDF §8 **[TERKONFIRMASI]**).

---

## 3. Ekspektasi Tata Letak (*Layout*) `[ASUMSI]`

Aplikasi menerapkan pola **App Shell Korporat Bootstrap 5.3** yang seragam di seluruh halaman pasca-login (kecuali halaman *Landing/Login* yang menggunakan tata letak terpusat):

1. **Topbar (Bilah Atas, tinggi tetap ~56–64px):**
   - Kiri: tombol toggle *sidebar* (terutama di layar kecil) + *breadcrumb* posisi halaman saat ini.
   - Kanan: indikator mode pemeliharaan (jika aktif, khusus Admin), penanda peran (*badge* `Admin` / `Petugas` / `Viewer`), dan menu akun (*Nama Pengguna*, opsi *Keluar*).
2. **Sidebar Navigasi (Kiri, lebar tetap ~240–260px pada desktop):**
   - Header: Logo instansi / aplikasi + teks **ACEH POWER MAP** (mengambil dari `FR-CFG-001`).
   - Daftar menu dikelompokkan sesuai hierarki IA (`Dashboard`, `Peta WebGIS`, `Data Infrastruktur` [Gardu Induk, Pembangkit, Transmisi], `Laporan`, dan kelompok `Administrasi` khusus Admin).
   - Footer sidebar (opsional): versi aplikasi & informasi singkat instansi (`PT PLN (Persero) UID Aceh`).
3. **Banner Pemberitahuan Sistem (Opsional, di bawah Topbar):**
   - Muncul bila Admin mengaktifkan *Pesan Pemberitahuan* melalui `FR-CFG-006` (PDF §8).
4. **Area Konten Utama (*Main Workspace*):**
   - **Halaman Standar (Dashboard, Daftar, Formulir, Laporan, Pengguna, Konfigurasi):** *fluid container* dengan *padding* konsisten, *header* halaman (judul + tombol aksi primer di kanan), diikuti kartu/tabel/formulir menggunakan sistem grid 12-kolom Bootstrap 5.3.
   - **Halaman Peta WebGIS:** tata letak *full-bleed* memaksimalkan ruang kanvas peta (mengisi tinggi viewport sisa di bawah *topbar*) dengan kontrol mengambang (*floating controls*) untuk pencarian, filter layer, dan legenda, serta *side drawer* kanan (~360–420px pada desktop) untuk panel detail objek agar pengguna tetap melihat konteks lokasi di peta saat membaca atribut.
5. **Footer Konten:** informasi hak cipta / instansi yang dapat diatur melalui `FR-CFG-002` (PDF §8 **[USULAN]**) pada halaman standar (disembunyikan pada mode peta penuh agar tidak mengurangi area peta **[ASUMSI]**).

---

## 4. Katalog Komponen Antarmuka Utama

| Kategori | Komponen | Penggunaan & Persyaratan | Status |
|---|---|---|---|
| **Navigasi** | *Sidebar Menu*, *Topbar*, *Breadcrumb*, *Tab Navigasi* | Menu aktif tersorot jelas; item tak berwenang tidak dirender sama sekali; tab dipakai pada *Konfigurasi Sistem* (6 kelompok pengaturan web) dan *Detail Aset* (Ringkasan, Lokasi/Peta, Dokumentasi, Riwayat [P2]). | **[ASUMSI]** |
| **Ringkasan & Grafik** | *KPI Stat Card*, *Bar/Horizontal Chart* (persebaran per kabupaten/kota), *Donut/Bar Chart* (jenis pembangkit / kategori tegangan) | Kartu statistik menampilkan label, angka total, dan tautan cepat ke modul terkait (PDF §7.1–§7.3). Grafik menggunakan pustaka *chart* JS ringan yang responsif (mis. Chart.js **[ASUMSI]**). | **[TERKONFIRMASI]** (komponen grafik PDF §7.1; pustaka JS **[ASUMSI]**) |
| **Spasial (Leaflet.js)** | *Map Canvas*, *Zoom/Reset Extent Control*, *Layer Switcher*, *Dynamic Legend*, *Search Box Peta*, *Popup Ringkas*, *Side Detail Drawer*, *Mini-Map Coordinate/Geometry Picker* | Peta selalu menampilkan atribusi OpenStreetMap dan skala jarak **[ASUMSI]**. *Popup* menampilkan ringkasan singkat (nama, jenis, status, tautan *"Lihat Detail"*); informasi lengkap & dokumentasi dimuat di *Side Detail Drawer* agar tidak memenuhi area peta. | **[TERKONFIRMASI]** (peta/layer/popup/legenda PDF §5, §8; pola drawer **[ASUMSI]**) |
| **Data & Tabel** | *Toolbar Pencarian & Filter*, *Sortable Data Table*, *Pagination*, *Action Column*, *Status Badge*, *Completeness Indicator* | Tabel konsisten di seluruh modul aset & pengguna. Kolom aksi menyesuaikan peran (Viewer hanya melihat ikon *"Detail"* dan *"Lihat di Peta"*). | **[TERKONFIRMASI]** (PDF §2, §5, §7.3) |
| **Formulir & Input** | *Sectioned Form Card*, *Input Text/Number/Select*, *Coordinate Pair Input + Map Picker*, *GeoJSON Uploader/Viewer*, *File Upload Dokumentasi*, *Sumber Data Selector*, *Visibility Toggle* (Viewer) | Setiap field wajib bertanda `*` dengan petunjuk format; formulir Transmisi menyediakan pratinjau jalur GeoJSON di peta sebelum disimpan serta peringatan aturan jalur sebenarnya (PDF §4 catatan). | **[TERKONFIRMASI]** / **[ASUMSI]** |
| **Umpan Balik & Overlay** | *Toast Notification*, *Inline Alert Banner*, *Confirmation Modal*, *Document Preview Modal*, *Loading Skeleton/Spinner*, *Empty State Card* | Lihat spesifikasi rinci perilaku pada [02-interaksi-state.md](02-interaksi-state.md). | **[ASUMSI]** |

---

## 5. Perilaku Navigasi

1. **Penanda Lokasi Aktif (*Active State*):** menu yang sedang dibuka pada *sidebar* disorot dengan latar/aksen primer dan atribut `aria-current="page"`, serta *submenu* `Data Infrastruktur` atau `Administrasi` otomatis terbuka (*expanded*) **[ASUMSI]**.
2. **Akses Cepat (*Quick Actions*):** kartu dan tombol akses cepat di Dashboard Admin & Petugas (PDF §7.1–§7.2 **[TERKONFIRMASI]**) mengarahkan langsung ke halaman target (mis. *Tambah Gardu Induk*, *Daftar Data Belum Lengkap* dengan filter aktif otomatis, atau *Konfigurasi Sistem*).
3. **Sinkronisasi Lintas-Tampilan Peta ↔ Tabel:**
   - Klik *"Lihat di Peta"* pada baris tabel atau halaman detail aset membuka halaman **Peta WebGIS**, menyalakan layer aset terkait jika sebelumnya mati, melakukan *flyTo/fitBounds* ke lokasi/jalur aset, dan membuka *panel detail* objek tersebut **[ASUMSI]**.
   - Klik *"Buka Halaman Detail"* pada panel detail peta mengarahkan ke halaman detail penuh aset (berguna untuk membaca dokumen lampiran atau riwayat) **[ASUMSI]**.
4. **Proteksi Perubahan Belum Tersimpan (*Unsaved Changes Guard*):** pada seluruh halaman formulir (Tambah/Ubah Aset, Pengguna, Konfigurasi), jika pengguna mengklik menu navigasi atau tombol *Kembali* saat formulir sudah diubah (*dirty*), aplikasi menampilkan dialog konfirmasi agar pengguna tidak kehilangan isian tanpa sengaja **[ASUMSI]**.
5. **Pengelolaan Sesi Habis (*Session Timeout*):** bila sesi pengguna berakhir saat bernavigasi atau mengirim aksi, pengguna diarahkan ke halaman Login dengan pesan informatif *"Sesi Anda telah berakhir, silakan masuk kembali"* serta menyimpan URL tujuan untuk dikembalikan setelah login berhasil **[ASUMSI]**.
