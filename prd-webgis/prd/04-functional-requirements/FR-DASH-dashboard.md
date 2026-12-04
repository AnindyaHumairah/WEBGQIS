# FR-DASH — Dashboard

> Modul: **FR-DASH** · Sumber utama: PDF §7 (Rancangan Dashboard), §6 (Alur Pengalaman Pengguna), §5 · Prefiks aturan bisnis: **BR-2xx**
>
> Label: **[TERKONFIRMASI]** keputusan PDF · **[USULAN]** rancangan awal PDF · **[ASUMSI]** inferensi penulis PRD · **[TBD]** belum ditentukan.

## 1. Ringkasan Modul

Dashboard adalah halaman ringkasan setelah pengguna berhasil masuk; isinya disesuaikan dengan kewenangan role (PDF §7). Terdapat tiga varian — Admin (§7.1), Petugas (§7.2), Viewer (§7.3) — serta mekanisme pengarahan (*routing*) dan akses cepat ke fitur lain. Dashboard mengonsumsi data dari modul GI/PBK/TRM, USR, AUD, dan VAL; dashboard **tidak** menjadi sumber data baru.

## 2. Tujuan Modul

| Kode | Tujuan | Label |
|---|---|---|
| T-DASH-1 | Memberi gambaran cepat jumlah dan persebaran infrastruktur kelistrikan Aceh. | [TERKONFIRMASI] PDF §1, §7 |
| T-DASH-2 | Menyajikan informasi sesuai kewenangan role tanpa membocorkan fitur pengelolaan kepada Viewer. | [TERKONFIRMASI] PDF §7.3 |
| T-DASH-3 | Membantu Admin/Petugas menemukan data yang belum lengkap dan aktivitas terbaru. | [TERKONFIRMASI] PDF §7.1, §7.2 |
| T-DASH-4 | Menyediakan akses cepat ke peta, formulir pengelolaan, laporan. | [TERKONFIRMASI] PDF §7 |

## 3. Daftar FR

| ID | Nama | Prioritas | Sumber PDF |
|---|---|---|---|
| FR-DASH-001 | Dashboard Admin | P0 | §7.1, §6.1 |
| FR-DASH-002 | Dashboard Petugas | P0 | §7.2, §6.2 |
| FR-DASH-003 | Dashboard Viewer (baca-saja) | P0 | §7.3, §6.3 |
| FR-DASH-004 | Akses cepat & routing dashboard per role | P1 | §7, §6 |

## 4. Tabel Hak Akses Modul

| Komponen | Admin | Petugas | Viewer | Sumber/label |
|---|---|---|---|---|
| Dashboard Admin | Ya | Tidak | Tidak | §7.1 |
| Dashboard Petugas | Tidak (memakai Dashboard Admin) | Ya | Tidak | §7.2 [ASUMSI untuk kolom Admin] |
| Dashboard Viewer | Tidak | Tidak | Ya | §7.3 |
| Kartu jumlah GI/Pembangkit/Transmisi | Ya (semua) | Ya (yang dapat dikelola) | Ya (yang boleh ditampilkan) | §7 |
| Kartu jumlah pengguna | Ya | Tidak | Tidak | §7.1 |
| Aktivitas terbaru pengguna & perubahan data | Ya (semua) | Aktivitas Petugas | Tidak | §7.1, §7.2 |
| Daftar data belum lengkap | Ya | Ya | Tidak | §7.1, §7.2 |
| Tombol/akses pengelolaan data | Ya | Ya (sesuai tugas) | **Tidak** | §7.3 |
| Akses laporan | Ya | Sesuai kewenangan | Yang diizinkan | §7 |

## 5. Aturan Bisnis Modul (BR-2xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-201 | Isi dashboard disesuaikan dengan role; setiap role memiliki satu varian dashboard. | [TERKONFIRMASI] | §7 |
| BR-202 | Dashboard Admin memuat kartu jumlah GI, Pembangkit, Transmisi, dan pengguna. | [TERKONFIRMASI] (isi) / [USULAN] (rancangan) | §7.1 |
| BR-203 | Grafik persebaran infrastruktur per kabupaten/kota; grafik jenis pembangkit atau kategori tegangan **hanya jika datanya tersedia**. | [TERKONFIRMASI] | §7.1 |
| BR-204 | Aktivitas terbaru pengguna dan perubahan data ditampilkan pada Dashboard Admin; sumber = audit log (FR-AUD-002). Jumlah entri yang ditampilkan = [TBD]. | [TERKONFIRMASI] isi; angka [TBD] | §7.1 |
| BR-205 | Data belum lengkap/menunggu pemeriksaan ditampilkan **jika fitur verifikasi digunakan**; "menunggu pemeriksaan" bergantung FR-VAL-008 (P2, TBD). | [TERKONFIRMASI] bersyarat | §7.1 |
| BR-206 | Dashboard Petugas menampilkan jumlah data yang **dapat dikelola** Petugas; definisi cakupan (semua data vs penugasan) = [TBD]. | [TERKONFIRMASI] isi; cakupan [TBD] | §7.2, §9 |
| BR-207 | Dashboard Viewer menampilkan jumlah infrastruktur yang **boleh ditampilkan**, peta persebaran, dan akses ke detail serta laporan yang diizinkan; **tidak menampilkan tombol pengelolaan data**. | [TERKONFIRMASI] | §7.3 |
| BR-208 | Seluruh angka dashboard dihitung dari data yang sama dengan daftar modul GI/PBK/TRM (konsisten); data yang sudah dihapus (soft delete) tidak dihitung. | [ASUMSI] | — |
| BR-209 | Data/atribut yang tidak boleh dipublikasikan tidak boleh tercermin dalam angka, grafik, maupun peta ringkas Viewer (visibilitas FR-VAL-006). | [ASUMSI] berdasar §10, §12 | §10, §12 |
| BR-210 | Setelah login, pengguna diarahkan ke dashboard sesuai role-nya. | [TERKONFIRMASI] | §6 |
| BR-211 | Peta ringkas pada dashboard memakai konfigurasi peta yang sama dengan Peta WebGIS (pusat, zoom awal, simbol). | [ASUMSI] | §7.2, §8 |
| BR-212 | Data dashboard bukan *real-time* telemetri; hanya merefleksikan data yang tercatat di sistem. Interval penyegaran = [TBD]. | [ASUMSI] (tidak ada integrasi SCADA di PDF) | §1 |

> **TBD ringkas.** BR-204 *(alasan: jumlah entri tak disebut; rekomendasi: 10 entri terbaru sebagai nilai awal [USULAN] dengan tautan ke daftar lengkap)*; BR-206 *(alasan: "sesuai penugasan" §3.2 belum didefinisi; rekomendasi: bawaan Petugas melihat semua data yang dapat ia kelola sampai FR-USR-006 diputuskan)*; BR-212 *(rekomendasi: hitung saat halaman dimuat, tanpa penyegaran otomatis pada MVP)*.

---

## FR-DASH-001 — Dashboard Admin

- **Feature ID:** FR-DASH-001
- **Nama:** Dashboard Admin
- **Deskripsi:** Halaman ringkasan untuk Admin: kartu statistik, grafik persebaran, aktivitas terbaru, data belum lengkap/menunggu pemeriksaan, dan akses cepat ke pengelolaan infrastruktur, pengguna, konfigurasi, serta laporan.
- **Tujuan bisnis:** Admin dapat memantau kondisi data dan aktivitas sistem dari satu layar (PDF §3.1: *"memantau aktivitas, memeriksa data, dan mengakses laporan"*).
- **Peran pengguna:** Admin.
- **Prasyarat:** Admin login (FR-AUTH-002); data infrastruktur boleh kosong.
- **Pemicu:** Login berhasil; pilih menu Dashboard; buka URL utama dengan sesi aktif.
- **Alur utama:**
  1. Admin login dan diarahkan ke Dashboard Admin (BR-210).
  2. Sistem memuat empat kartu: jumlah GI, Pembangkit, Transmisi, dan pengguna.
  3. Sistem memuat grafik persebaran infrastruktur per kabupaten/kota.
  4. Sistem memuat grafik jenis pembangkit atau kategori tegangan jika data tersedia.
  5. Sistem memuat daftar aktivitas terbaru pengguna dan perubahan data (FR-AUD-002).
  6. Sistem memuat panel "data belum lengkap / menunggu pemeriksaan" (FR-VAL-007; "menunggu" bila FR-VAL-008 aktif).
  7. Admin memakai akses cepat ke Data Infrastruktur, Pengguna, Konfigurasi, atau Laporan (FR-DASH-004).
- **Alur alternatif:**
  - A1: Admin mengeklik kartu → diarahkan ke daftar terkait (mis. kartu GI → daftar GI, FR-GI-001) [USULAN].
  - A2: Admin mengeklik batang grafik kabupaten/kota → daftar terfilter kabupaten/kota tersebut [USULAN, P2].
  - A3: Salah satu widget gagal dimuat → widget menampilkan galat lokal, widget lain tetap tampil.
  - A4: Mode pemeliharaan aktif → Admin tetap dapat mengakses dashboard dengan banner peringatan [ASUMSI].
- **Perilaku sistem yang diharapkan:** Widget dimuat independen (asinkron) agar kegagalan satu widget tidak memblokir halaman; grafik memakai pustaka yang kompatibel Bootstrap/JS (pilihan pustaka grafik = [TBD], tidak disebut PDF); kartu menampilkan angka bulat dengan pemisah ribuan lokal; warna mengikuti biru PLN/putih/abu-abu [TERKONFIRMASI §2]; kategori tanpa kabupaten/kota (data tidak lengkap) dikelompokkan sebagai "Belum diisi" pada grafik [ASUMSI]; panel data belum lengkap memuat nama aset, jenis aset, atribut yang kurang, tautan ke formulir ubah.
- **Input:** Sesi Admin; (opsional) parameter filter periode untuk aktivitas [TBD].
- **Output:** Halaman dashboard dengan kartu, grafik, daftar aktivitas, panel kelengkapan, akses cepat.
- **Aturan validasi:** Parameter query (jika ada) divalidasi sisi server terhadap nilai sah; angka tidak boleh negatif; grafik hanya tampil bila ada ≥ 1 data.
- **Aturan bisnis:** BR-201, BR-202, BR-203, BR-204, BR-205, BR-208, BR-210, BR-212.
- **Penanganan error:** Kegagalan query satu widget → pesan "Data tidak dapat dimuat, coba lagi" dengan tombol muat ulang pada widget; kegagalan seluruh halaman → halaman error umum; galat dicatat di log server.
- **Empty state:** Kartu menampilkan 0; grafik menampilkan teks "Belum ada data untuk ditampilkan" dengan ajakan menambah data (tautan ke formulir tambah); aktivitas kosong → "Belum ada aktivitas"; panel kelengkapan kosong → "Semua data lengkap".
- **Loading state:** *Skeleton* atau spinner per widget; kartu tampil "…" sampai terisi; waktu muat target = [TBD].
- **Success state:** Semua widget terisi; angka kartu konsisten dengan total pada daftar masing-masing modul.
- **Failure state:** Widget gagal menunjukkan status galat lokal; bila autentikasi hilang, pengalihan ke login.
- **Edge case:** (a) Satu aset tanpa kabupaten/kota → kelompok "Belum diisi"; (b) jenis pembangkit yang telah dinonaktifkan di konfigurasi tetapi masih dipakai data → tetap muncul pada grafik sebagai label asli [ASUMSI]; (c) ribuan entri audit → hanya N terbaru dimuat; (d) akun pengguna nonaktif tetap dihitung/tidak pada kartu pengguna [TBD; rekomendasi: tampilkan "total (n aktif)"]; (e) zona waktu aktivitas ditampilkan dalam WIB [ASUMSI]; (f) fitur verifikasi tidak aktif → panel "menunggu pemeriksaan" disembunyikan dan hanya "belum lengkap" tampil.
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-GI-001, FR-PBK-001, FR-TRM-001, FR-USR-001, FR-AUD-002, FR-VAL-007, FR-VAL-008 (opsional), FR-CFG-004, FR-DASH-004.
- **Prioritas:** P0
- **Sumber PDF:** §7.1, §6.1, §3.1
- **Diagram terkait:** [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md) · [sequence-03-muat-peta](../11-diagrams/uml-lain/sequence-03-muat-peta.md)
- **Kriteria Penerimaan:**
  1. **Given** basis data berisi N GI, M Pembangkit, K Transmisi, dan U pengguna, **When** Admin membuka dashboard, **Then** empat kartu menampilkan tepat N, M, K, dan U serta sama dengan total pada daftar masing-masing.
  2. **Given** data tersebar di beberapa kabupaten/kota, **When** dashboard dimuat, **Then** grafik persebaran menampilkan jumlah per kabupaten/kota yang bila dijumlahkan sama dengan total aset (termasuk kelompok "Belum diisi" jika ada).
  3. **Given** belum ada data jenis pembangkit/kategori tegangan, **When** dashboard dimuat, **Then** grafik terkait tidak ditampilkan atau menampilkan keadaan kosong tanpa galat.
  4. **Given** terdapat perubahan data oleh Petugas, **When** Admin membuka dashboard, **Then** aktivitas terbaru memuat entri perubahan itu dengan nama pengguna, jenis aksi, dan waktu.
  5. **Given** satu widget gagal memuat, **When** halaman dirender, **Then** widget lain tetap tampil dan widget gagal menawarkan muat ulang.
  6. **Given** pengguna ber-role selain Admin, **When** mengakses URL Dashboard Admin, **Then** akses ditolak (403).

---

## FR-DASH-002 — Dashboard Petugas

- **Feature ID:** FR-DASH-002
- **Nama:** Dashboard Petugas
- **Deskripsi:** Ringkasan untuk Petugas: jumlah data yang dapat dikelola, aktivitas penambahan/pembaruan oleh Petugas, daftar data belum lengkap atau perlu diperbarui, peta ringkas, akses cepat ke formulir pengelolaan, dan akses laporan sesuai kewenangan.
- **Tujuan bisnis:** Mempercepat pekerjaan harian Petugas dalam melengkapi dan memperbarui data (PDF §3.2).
- **Peran pengguna:** Petugas.
- **Prasyarat:** Petugas login; role Petugas aktif.
- **Pemicu:** Login berhasil sebagai Petugas; membuka menu Dashboard.
- **Alur utama:**
  1. Petugas login dan diarahkan ke Dashboard Petugas.
  2. Sistem menampilkan ringkasan jumlah GI, Pembangkit, Transmisi yang dapat dikelola (BR-206).
  3. Sistem menampilkan aktivitas penambahan dan pembaruan data oleh Petugas (milik sendiri; atau seluruh Petugas = [TBD]).
  4. Sistem menampilkan daftar data belum lengkap atau perlu diperbarui.
  5. Sistem menampilkan peta ringkas (titik GI/Pembangkit dan garis Transmisi) dengan tombol buka Peta penuh.
  6. Petugas memilih akses cepat: Tambah GI, Tambah Pembangkit, Tambah Transmisi, atau Laporan (jika diizinkan).
- **Alur alternatif:**
  - A1: Petugas mengeklik item data belum lengkap → membuka formulir ubah objek (FR-xx-004).
  - A2: Petugas belum memiliki penugasan (jika FR-USR-006 diterapkan) → pesan "belum ada penugasan" dan tombol tambah dinonaktifkan [TBD].
  - A3: Laporan tidak diizinkan → tautan laporan disembunyikan.
- **Perilaku sistem yang diharapkan:** "Perlu diperbarui" didefinisikan sebagai data dengan atribut wajib/opsional kunci kosong (FR-VAL-007) dan, bila ditetapkan, data yang melewati usia pembaruan maksimum (ambang usia = [TBD], terkait FR-AUD-004 P3); tombol tambah hanya muncul untuk jenis data yang boleh dikelola Petugas; peta ringkas memakai konfigurasi peta bersama (BR-211) dan interaksi dasar (zoom, geser, klik objek) tanpa panel filter lengkap; seluruh daftar dibatasi N item dengan tautan "lihat semua".
- **Input:** Sesi Petugas; (opsional) identitas penugasan [TBD].
- **Output:** Halaman dashboard dengan kartu, daftar aktivitas, daftar kelengkapan, peta ringkas, tombol akses cepat.
- **Aturan validasi:** Seluruh data yang ditampilkan difilter sisi server sesuai cakupan Petugas; parameter URL divalidasi.
- **Aturan bisnis:** BR-201, BR-206, BR-208, BR-209, BR-210, BR-211.
- **Penanganan error:** Sama dengan FR-DASH-001 (galat per widget); kegagalan peta ringkas → panel pesan "Peta tidak dapat dimuat" dengan tautan ke Peta penuh.
- **Empty state:** Kartu 0; aktivitas "Belum ada aktivitas Anda"; kelengkapan "Tidak ada data yang perlu dilengkapi"; peta tanpa titik menampilkan peta dasar dan pusat default.
- **Loading state:** Skeleton per widget; peta menampilkan placeholder abu-abu sampai ubin dimuat.
- **Success state:** Semua widget terisi; tombol akses cepat berfungsi; angka sesuai daftar yang dapat dikelola.
- **Failure state:** Widget dengan galat menampilkan opsi muat ulang; tombol akses cepat tetap dapat dipakai.
- **Edge case:** (a) Petugas tanpa hak tambah pada jenis tertentu → tombol terkait tidak muncul; (b) data yang sedang diubah Petugas lain → daftar kelengkapan mencerminkan versi terakhir; (c) aktivitas Petugas lain tampak atau tidak = [TBD; rekomendasi: hanya milik sendiri pada MVP]; (d) koneksi lambat → peta ringkas dimuat setelah kartu (prioritas konten kritis); (e) Petugas juga memiliki akses Viewer? Tidak — satu role per akun (BR-103).
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-GI-001, FR-PBK-001, FR-TRM-001, FR-GI-003, FR-PBK-003, FR-TRM-003, FR-AUD-002, FR-VAL-007, FR-USR-006 (TBD), FR-MAP-001, FR-RPT-004, FR-DASH-004.
- **Prioritas:** P0
- **Sumber PDF:** §7.2, §6.2, §3.2
- **Diagram terkait:** [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md) · [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Petugas login, **When** dashboard dimuat, **Then** kartu menampilkan jumlah GI, Pembangkit, Transmisi sesuai cakupan kelola Petugas, dan tidak ada kartu jumlah pengguna.
  2. **Given** Petugas menambah sebuah GI, **When** kembali ke dashboard, **Then** aktivitas penambahan itu tampil dan kartu GI bertambah satu.
  3. **Given** terdapat data dengan atribut kunci kosong, **When** dashboard dimuat, **Then** daftar "belum lengkap" memuat data tersebut beserta tautan menuju formulir ubah.
  4. **Given** Petugas mengeklik tombol Tambah GI di akses cepat, **When** halaman terbuka, **Then** formulir FR-GI-003 tampil.
  5. **Given** akun Petugas, **When** mengakses URL Dashboard Admin atau menu Pengguna/Konfigurasi, **Then** akses ditolak.

---

## FR-DASH-003 — Dashboard Viewer (Baca-Saja)

- **Feature ID:** FR-DASH-003
- **Nama:** Dashboard Viewer (baca-saja)
- **Deskripsi:** Dashboard baca-saja untuk Viewer: ringkasan jumlah infrastruktur yang boleh ditampilkan, peta persebaran, akses ke detail objek dan laporan yang diizinkan; tidak ada tombol pengelolaan data.
- **Tujuan bisnis:** Memudahkan pengguna umum internal memahami persebaran infrastruktur kelistrikan Aceh tanpa risiko mengubah data (PDF §1, §3.3).
- **Peran pengguna:** Viewer.
- **Prasyarat:** Viewer login (atau akses sesuai FR-AUTH-005 bila diizinkan tanpa login [TBD]).
- **Pemicu:** Viewer masuk ke sistem atau membuka menu Dashboard.
- **Alur utama:**
  1. Viewer login/masuk dan diarahkan ke Dashboard Viewer (§6.3: "dashboard baca-saja").
  2. Sistem menampilkan kartu jumlah GI, Pembangkit, dan Transmisi **yang boleh ditampilkan** (BR-207, BR-209).
  3. Sistem menampilkan peta persebaran infrastruktur.
  4. Viewer memilih objek pada peta → melihat popup/panel detail yang diizinkan (FR-MAP-006).
  5. Viewer membuka laporan yang diizinkan (FR-RPT-004) atau daftar infrastruktur baca-saja.
- **Alur alternatif:**
  - A1: Tidak ada laporan yang diizinkan → tautan laporan tidak ditampilkan.
  - A2: Jenis infrastruktur tertentu tidak boleh ditampilkan bagi Viewer → kartu dan layer terkait disembunyikan [TBD].
  - A3: Viewer mengeklik kartu → membuka daftar baca-saja jenis tersebut.
- **Perilaku sistem yang diharapkan:** Tidak ada elemen pengelolaan (tambah/ubah/hapus/unggah/konfigurasi) di HTML yang dikirim ke Viewer — bukan sekadar disembunyikan CSS [ASUMSI]; kartu dan peta memakai data yang difilter sisi server berdasar visibilitas (FR-VAL-006); tidak ada kartu pengguna dan tidak ada aktivitas audit; gaya konsisten dengan dashboard lain; kartu dapat menampilkan rincian per kabupaten/kota (grafik) bila diizinkan [USULAN].
- **Input:** Sesi Viewer; konfigurasi visibilitas.
- **Output:** Halaman baca-saja berisi kartu, peta, akses detail/laporan.
- **Aturan validasi:** Semua permintaan data oleh Viewer hanya metode baca (GET); permintaan tulis ditolak (FR-AUTH-004).
- **Aturan bisnis:** BR-201, BR-207, BR-208, BR-209, BR-210.
- **Penanganan error:** Galat widget lokal; galat peta → pesan "Peta tidak dapat dimuat"; 403 pada atribut tertentu → atribut disembunyikan tanpa pesan teknis.
- **Empty state:** Tidak ada data yang boleh ditampilkan → "Belum ada informasi infrastruktur yang dapat ditampilkan"; peta dasar tetap tampil.
- **Loading state:** Skeleton kartu; peta dengan indikator memuat layer.
- **Success state:** Kartu dan peta tampil sesuai izin; Viewer dapat membuka detail objek.
- **Failure state:** Kegagalan memuat layer → peta dasar tampil dengan banner galat; kartu tetap berfungsi.
- **Edge case:** (a) Viewer mencoba membuka URL pengelolaan → 403; (b) angka kartu berbeda dengan yang dilihat Admin karena visibilitas → perilaku disengaja, jelaskan dalam label kartu ("yang ditampilkan") [ASUMSI]; (c) perangkat seluler → tata letak satu kolom; (d) kebijakan Mode B (publik) → hanya data bertanda publik, tanpa dashboard personal [TBD].
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-AUTH-005, FR-VAL-006, FR-MAP-001, FR-MAP-003, FR-MAP-004, FR-MAP-005, FR-MAP-006, FR-RPT-004, FR-DASH-004.
- **Prioritas:** P0
- **Sumber PDF:** §7.3, §6.3, §3.3
- **Diagram terkait:** [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md) · [fc-04-tampil-peta-detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Viewer login, **When** Dashboard Viewer dibuka, **Then** tidak terdapat tombol atau tautan tambah/ubah/hapus, Pengguna, atau Konfigurasi pada halaman maupun navigasi.
  2. **Given** sebagian atribut ditandai tidak boleh dilihat Viewer, **When** dashboard dan peta dimuat, **Then** atribut tersebut tidak muncul pada respons data (verifikasi pada respons jaringan, bukan hanya tampilan).
  3. **Given** Viewer memilih sebuah objek di peta, **When** objek diklik, **Then** popup memuat hanya atribut yang diizinkan.
  4. **Given** Viewer mengirim permintaan POST/PUT/DELETE langsung ke endpoint data, **When** server memproses, **Then** respons 403 dan data tidak berubah.
  5. **Given** tidak ada data yang diizinkan, **When** dashboard dimuat, **Then** pesan keadaan kosong tampil tanpa galat skrip.

---

## FR-DASH-004 — Akses Cepat & Routing Dashboard per Role

- **Feature ID:** FR-DASH-004
- **Nama:** Akses cepat & routing dashboard per role
- **Deskripsi:** (1) Pengarahan otomatis pengguna ke dashboard yang sesuai role setelah login/saat membuka beranda; (2) komponen akses cepat (tombol/kartu pintasan) pada setiap dashboard menuju data infrastruktur, pengguna, konfigurasi, laporan, formulir pengelolaan, dan peta, sesuai role.
- **Tujuan bisnis:** Mengurangi langkah navigasi dan mencegah pengguna melihat halaman yang bukan haknya.
- **Peran pengguna:** Admin, Petugas, Viewer.
- **Prasyarat:** Sesi aktif.
- **Pemicu:** Login berhasil; membuka URL beranda/dashboard; mengeklik pintasan.
- **Alur utama:**
  1. Pengguna login sukses atau membuka beranda dengan sesi aktif.
  2. Sistem membaca role dan memetakan ke dashboard: Admin→FR-DASH-001, Petugas→FR-DASH-002, Viewer→FR-DASH-003.
  3. Sistem menampilkan dashboard terpilih dengan blok akses cepat sesuai peta role↔pintasan (tabel di bawah).
  4. Pengguna mengeklik pintasan dan diarahkan ke halaman tujuan.
- **Alur alternatif:**
  - A1: Pengguna mengakses dashboard role lain lewat URL → 403 atau redirect ke dashboard rolenya [ASUMSI: redirect lebih ramah; rekomendasi].
  - A2: Pengguna login dengan parameter tujuan awal yang diizinkan → diarahkan ke tujuan, bukan dashboard.
  - A3: Role tidak dikenal/hilang → logout paksa dan pesan galat.
- **Perilaku sistem yang diharapkan:** Peta pintasan [USULAN]:

  | Pintasan | Admin | Petugas | Viewer |
  |---|---|---|---|
  | Peta WebGIS | Ya | Ya | Ya |
  | Data Gardu Induk / Pembangkit / Transmisi (daftar) | Ya | Ya | Ya (baca-saja) |
  | Formulir tambah GI / Pembangkit / Transmisi | Ya | Ya (sesuai tugas) | Tidak |
  | Pengguna | Ya | Tidak | Tidak |
  | Konfigurasi Sistem | Ya | Tidak | Tidak |
  | Laporan | Ya | Sesuai izin | Sesuai izin |

  Pintasan hanya ditampilkan bila pengguna berhak; sisi server tetap memeriksa otorisasi (BR-108 di FR-AUTH). Navigasi utama (menu) konsisten dengan pintasan dan mengikuti arsitektur informasi.
- **Input:** Role dari sesi; konfigurasi menu.
- **Output:** Pengalihan ke dashboard role yang benar; blok pintasan.
- **Aturan validasi:** Role harus salah satu dari tiga; URL tujuan awal hanya jalur internal.
- **Aturan bisnis:** BR-201, BR-210, BR-207 (tanpa tombol pengelolaan bagi Viewer).
- **Penanganan error:** Tujuan pintasan tidak tersedia (mis. fitur belum aktif pada MVP) → pintasan disembunyikan, bukan tautan mati; role tidak valid → logout.
- **Empty state:** Role dengan pintasan minimal tetap memiliki "Peta WebGIS"; tidak ada keadaan kosong penuh.
- **Loading state:** Pengalihan instan; tidak ada layar tunggu.
- **Success state:** Pengguna mendarat di dashboard rolenya dalam satu pengalihan.
- **Failure state:** Pengalihan berulang (*redirect loop*) harus dicegah dengan pemeriksaan role sebelum pengalihan; bila terdeteksi → halaman galat.
- **Edge case:** (a) pengguna menekan "Beranda" di logo → dashboard role; (b) menu pada mode pemeliharaan → hanya Admin; (c) fitur P2/P3 (mis. pencarian lanjutan) belum rilis → tidak ada pintasan; (d) Admin yang ingin melihat "tampilan Viewer" → tidak ada fitur *impersonate* pada MVP [ASUMSI].
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-DASH-001, FR-DASH-002, FR-DASH-003.
- **Prioritas:** P1
- **Sumber PDF:** §7, §6.1–6.3, §5
- **Diagram terkait:** [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-00-sistem-keseluruhan](../11-diagrams/use-case/uc-00-sistem-keseluruhan.md)
- **Kriteria Penerimaan:**
  1. **Given** pengguna dari masing-masing role, **When** login berhasil, **Then** Admin mendarat di Dashboard Admin, Petugas di Dashboard Petugas, Viewer di Dashboard Viewer.
  2. **Given** Viewer di dashboard, **When** blok akses cepat dirender, **Then** hanya pintasan baca-saja (peta, daftar, laporan yang diizinkan) yang tampil.
  3. **Given** Petugas mengakses URL Dashboard Admin, **When** permintaan diproses, **Then** ditolak atau dialihkan ke Dashboard Petugas tanpa pengalihan berulang.
  4. **Given** Admin mengeklik pintasan Konfigurasi, **When** halaman terbuka, **Then** Konfigurasi Sistem tampil; pintasan yang sama tidak ada pada dashboard Petugas dan Viewer.
