# 03 — Perilaku Responsif dan Standar Aksesibilitas

Dokumen ini mendefinisikan strategi tampilan responsif lintas perangkat (*desktop*, *laptop*, *tablet*, dan *ponsel*) — dengan perhatian khusus pada **Peta WebGIS** dan **Tabel Data** di layar kecil — serta standar aksesibilitas **ACEH POWER MAP**. Karena PDF sumber menetapkan **Bootstrap 5.3** dan **Leaflet.js** (PDF §2 **[TERKONFIRMASI]**) tanpa merinci *breakpoint* atau tingkat kepatuhan WCAG, seluruh rincian teknis berikut ditandai **[ASUMSI]** / **[TBD]** dan perlu diselaraskan dengan standar teknologi internal PT PLN (Persero) UID Aceh.

---

## 1. Perilaku Responsif Lintas Perangkat `[ASUMSI]`

Mengacu pada sistem grid responsif **Bootstrap 5.3** (PDF §2), aplikasi menargetkan empat kategori lebar layar (*viewport*):

| Kategori Perangkat | Rentang Lebar (`Bootstrap 5.3`) | Prioritas Penggunaan `[ASUMSI]` | Tata Letak *App Shell* |
|---|---|---|---|
| **Desktop** | `≥ 1200px` (`xl` / `xxl`) | **Utama** — kerja operasional Admin, Petugas input/geometri, dan pemantauan ruang kendali | *Sidebar* tetap terbuka di kiri (~250px) + *topbar* + konten utama 12 kolom penuh |
| **Laptop** | `992px – 1199px` (`lg`) | **Utama** — kerja harian di kantor/lapangan dengan laptop | *Sidebar* tetap terbuka (dapat diciutkan ke mode ikon opsional) + konten 12 kolom |
| **Tablet** | `768px – 991px` (`md`) | **Sekunder** — peninjauan peta, dashboard, dan pemeriksaan data di lapangan | *Sidebar* otomatis disembunyikan menjadi *Bootstrap Offcanvas Drawer* yang dibuka dari tombol menu di *topbar* |
| **Ponsel** | `< 768px` (`xs` / `sm`) | **Pendukung** — akses cepat peta, cek detail aset, dan ringkasan dashboard oleh Viewer/Petugas | *Sidebar* berupa *Offcanvas Drawer*; seluruh elemen bertumpuk 1 kolom penuh dengan target sentuh ≥ 44×44 px |

### 1.1 Adaptasi Komponen per Ukuran Layar `[ASUMSI]`

| Komponen / Halaman | Desktop (`≥ 1200px`) | Laptop (`992–1199px`) | Tablet (`768–991px`) | Ponsel (`< 768px`) |
|---|---|---|---|---|
| **Landing / Login** | Tata letak 2 kolom (panel identitas/ringkasan kiri + kartu login kanan) | 2 kolom proporsional | 1 kolom terpusat (ringkasan ringkas di atas kartu login) | 1 kolom terpusat, lebar kartu penuh dengan margin aman |
| **Dashboard — Kartu KPI** | 4 kartu sejajar (`col-xl-3`) | 4 kartu sejajar (`col-lg-3`) | 2×2 grid (`col-md-6`) | 1 atau 2 kolom ringkas (`col-12` / `col-6`) |
| **Dashboard — Grafik & Aktivitas** | 2 kolom (grafik kiri 7–8 kol, aktivitas/kelengkapan kanan 4–5 kol) | 2 kolom proporsional | Bertumpuk 1 kolom (`col-12`); grafik tinggi tetap terukur | Bertumpuk 1 kolom penuh; label sumbu grafik diringkas agar tidak tumpang-tindih |
| **Peta WebGIS** | Kanvas penuh + kontrol layer/legenda mengambang + *side detail drawer* kanan (380–420px) | Kanvas penuh + kontrol layer dapat diciutkan + *drawer* kanan (340–360px) | Kanvas penuh + tombol mengambang *"Layer & Legenda"* (*popover/offcanvas*) + panel detail berupa *side/bottom drawer* | Kanvas tinggi penuh sisa layar (`100dvh - topbar`) + kotak pencarian ringkas di atas + tombol *"Layer"* & *"Legenda"* berupa *bottom sheet* + detail objek berupa **bottom sheet dapat ditarik / layar penuh** (lihat §1.2) |
| **Tabel Daftar Infrastruktur / Pengguna / Laporan** | Seluruh kolom utama & kolom aksi tampil dalam satu baris tanpa gulir horizontal | Kolom utama tampil; kolom sekunder opsional dipadatkan | Gulir horizontal terkendali (`table-responsive`) dengan kolom **Nama Aset** & **Aksi** tetap terbaca | **Mode Kartu Responsif** (*card list* **[USULAN]**) atau tabel gulir horizontal dengan kolom prioritas tetap (lihat §1.3) |
| **Formulir Tambah / Ubah** | 2 kolom (atribut kiri + *mini-map* koordinat/geometri kanan *sticky*) | 2 kolom proporsional | 1 kolom bertumpuk (atribut → *mini-map* → dokumen) | 1 kolom penuh; tombol *Simpan/Batal* menempel di bawah (*sticky footer bar*) |
| **Konfigurasi Sistem** | Tab vertikal di kiri atau tab horizontal di atas + formulir 2 kolom | Tab horizontal + formulir terstruktur | Tab horizontal dapat digulir (*scrollable tabs*) | Dropdown pemilih kelompok pengaturan / *accordion* Bootstrap |

### 1.2 Perilaku Khusus Peta WebGIS di Layar Kecil (Tablet & Ponsel) `[ASUMSI]`

1. **Prioritas ruang peta:** kontrol layer, legenda, dan filter **diciutkan (*collapsed*) secara default** pada layar `< 992px` menjadi tombol ikon berlabel jelas (`Layer`, `Legenda`, `Cari`) agar kanvas peta tidak tertutup panel kontrol.
2. **Gestur sentuh (*touch*):** Leaflet.js mengaktifkan *pinch-to-zoom* dan *single-finger pan*; pada halaman Dashboard yang memuat **peta ringkas** (*embedded mini-map*), aktifkan perlindungan *scroll* (mis. *two-finger pan* atau tombol *"Aktifkan interaksi peta"*) agar pengguna ponsel tidak terjebak saat menggulir halaman Dashboard.
3. **Popup & Panel Detail di ponsel:** mengetuk objek di ponsel langsung membuka **Bottom Sheet** ringkas (~35–40% tinggi layar) berisi nama, jenis, status, dan tombol *"Lihat Detail Lengkap"* yang meluas ke ~85–100% layar — menghindari *popup* Leaflet meluap keluar layar kecil.
4. **Penyuntingan geometri Transmisi di ponsel:** unggah file GeoJSON tetap dapat dilakukan jika berkas tersedia, namun untuk *editing* visual geometri/koordinat kompleks di layar `< 768px`, sistem menampilkan **banner informasi** bahwa penyuntingan geometri direkomendasikan menggunakan layar desktop/laptop demi akurasi (PDF §4 catatan) **[ASUMSI]**.

### 1.3 Perilaku Khusus Tabel di Layar Kecil `[USULAN]`

- **Prioritas kolom tampil di ponsel (jika memakai *card list* **[USULAN]**):** setiap kartu menampilkan (1) Nama Aset & Kode Aset, (2) *Badge* Status Operasional & Kelengkapan, (3) Kabupaten/Kota (atau GI Asal–Tujuan untuk Transmisi) + Tegangan/Kapasitas/Jenis, serta (4) Tombol *Detail*, *Lihat di Peta*, dan *Ubah* (sesuai role).
- **Alternatif tabel gulir horizontal (`table-responsive` Bootstrap 5.3):** apabila PLN menghendaki tampilan tabel murni di semua perangkat (**[TBD]**), tabel menyediakan indikator visual bahwa konten dapat digeser ke kanan serta menjaga kolom **Nama** tetap lengket (*sticky*) di sisi kiri.

---

## 2. Standar Aksesibilitas

### 2.1 Target Kepatuhan `[ASUMSI]` / `[TBD]`

- **Target usulan:** **WCAG 2.1 Level AA** **[ASUMSI]**.
- **Status konfirmasi:** **[TBD]** — PDF sumber belum menetapkan standar aksesibilitas resmi. **Alasan:** aksesibilitas memengaruhi standar kontras palet biru PLN (PDF §12), pembuatan komponen kustom Leaflet.js, dan cakupan pengujian QA. **Rekomendasi:** tetapkan **WCAG 2.1 Level AA** sebagai acuan minimum (terutama untuk kontras warna, struktur semantik, formulir, dan dukungan keyboard) agar aplikasi nyaman digunakan seluruh pegawai dan dapat diakses melalui teknologi bantu.

### 2.2 Navigasi Keyboard `[ASUMSI]`

Seluruh fungsi inti harus dapat dioperasikan tanpa tetikus (*mouse*):

| Elemen | Perilaku Keyboard yang Diharapkan |
|---|---|
| **Skip to Content** | Tautan tersembunyi (*visually hidden*) muncul saat `Tab` pertama ditekan, melompat langsung ke `<main>` melewati *sidebar* dan *topbar*. |
| **Urutan Fokus (*Focus Order*)** | Mengikuti alur baca logis kiri-ke-kanan, atas-ke-bawah; setiap elemen interaktif menampilkan cincin fokus (*focus outline*) yang kontras dan **tidak pernah** dihapus dengan `outline: none` tanpa pengganti. |
| **Menu, Tab, dan Dropdown** | Mendukung `Tab`, `Shift+Tab`, `Enter`, `Space`, tombol panah pada tab/dropdown Bootstrap 5.3, dan `Esc` untuk menutup dropdown/offcanvas. |
| **Modal & Side Drawer** | Saat modal terbuka, fokus dipindahkan ke dalam modal dan dikunci (*focus trap*); menekan `Esc` menutup modal/drawer dan mengembalikan fokus ke tombol pemicu semula. |
| **Alternatif Aksesibilitas Peta WebGIS** | Karena interaksi langsung titik/garis pada kanvas peta sulit dilakukan lewat keyboard saja, **setiap objek pada peta dapat dicari melalui kotak pencarian peta (`FR-MAP-008`) yang 100% ramah keyboard**, serta seluruh data yang sama selalu tersedia dalam bentuk **Daftar Tabel** (`FR-GI-001`, `FR-PBK-001`, `FR-TRM-001`) dengan tautan detail identik. Kontrol zoom (`+`/`-`) dan *checkbox* layer harus dapat difokuskan via `Tab`. |

### 2.3 Kontras Warna dan Aksesibilitas Buta Warna `[ASUMSI]`

1. **Rasio kontras minimum (WCAG 2.1 AA):**
   - Teks normal (`< 18pt` / `< 14pt bold`): rasio kontras minimum **4.5 : 1** terhadap latar belakang.
   - Teks besar (`≥ 18pt` atau `≥ 14pt bold`), komponen UI (*border* input, tombol), serta simbol grafis/ikon peta: rasio kontras minimum **3 : 1**.
   - Catatan pemilihan warna PLN (**[TBD]**): ketika kode warna resmi biru PLN diterima dari PT PLN (Persero) UID Aceh (PDF §12), variasi gelap/terang harus diuji kontrasnya terhadap teks putih maupun latar abu-abu sebelum dikunci.
2. **Tidak mengandalkan warna semata (*Color-Independent Design*):**
   - **Simbol Peta & Legenda:** bedakan GI, Pembangkit, dan Transmisi dengan kombinasi **bentuk ikon** (persegi/lingkaran/segitiga atau ikon khusus), **pola/ketebalan garis** (solid, putus-putus, ketebalan berbeda antar kategori tegangan), dan **label teks pada legenda**.
   - **Badge Status & Validasi:** selalu sertakan **teks eksplisit** (mis. *"Beroperasi"*, *"Pemeliharaan"*, *"Data Belum Lengkap"*) dan ikon pendukung, bukan titik warna saja.
   - **Grafik Dashboard:** gunakan label data / pola / *tooltip* teks yang jelas agar kategori tetap dapat dibedakan oleh pengguna dengan gangguan penglihatan warna.

### 2.4 Teks Alternatif dan Media `[ASUMSI]`

- **Logo & Citra Bermakna:** logo PLN / aplikasi memiliki `alt="Logo ACEH POWER MAP - PT PLN (Persero) UID Aceh"`. Foto dokumentasi aset memiliki deskripsi atau nama berkas bermakna pada atribut `alt` (dengan input keterangan/judul foto opsional saat unggah **[USULAN]**).
- **Ikon Dekoratif vs Ikon Tombol:** ikon dekoratif di samping teks diberi `aria-hidden="true"` agar tidak dibaca ganda; tombol yang hanya berisi ikon (mis. tombol edit pensil, tutup `×`, zoom `+`/`-`) **wajib** memiliki `aria-label` berbahasa Indonesia yang jelas (mis. `aria-label="Ubah data Gardu Induk Banda Aceh"`).
- **Grafik:** setiap elemen `<canvas>` grafik disertai ringkasan teks tersembunyi secara visual atau tabel ringkas (*accessible fallback*) / deskripsi `aria-label` agar data tetap dapat dipahami pembaca layar.

### 2.5 Dukungan Pembaca Layar (*Screen Reader*) `[ASUMSI]`

- **Bahasa Dokumen & Landmark Semantik:** atribut `<html lang="id">` wajib terpasang; gunakan elemen HTML5 semantik (`<header>`, `<nav aria-label="Navigasi utama">`, `<main>`, `<aside>`, `<footer>`, `<h1>`–`<h3>` berurutan tanpa loncatan level).
- **Formulir & Validasi:** setiap `<input>`, `<select>`, dan `<textarea>` terhubung eksplisit dengan `<label for="...">`; pesan bantuan dan error *inline* terhubung melalui `aria-describedby` serta menandai `aria-invalid="true"` saat tidak valid.
- **Pengumuman Dinamis (`aria-live`):**
  - *Toast* sukses/informasi dan perubahan jumlah hasil filter/pencarian memakai `aria-live="polite"`.
  - Pesan error validasi kritis dan peringatan kegagalan sistem memakai `role="alert"` (`aria-live="assertive"`).
  - Status pemilihan objek di Peta WebGIS mengumumkan nama objek yang sedang dibuka pada *Side Detail Drawer*.
- **Tabel Data:** gunakan `<thead>`, `<th scope="col">`, `<caption>` (dapat *visually hidden*), dan atribut `aria-sort="ascending|descending|none"` pada kolom yang sedang diurutkan.
