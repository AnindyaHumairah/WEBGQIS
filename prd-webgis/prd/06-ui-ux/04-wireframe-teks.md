# 04 — Wireframe Teks (ASCII) Halaman Utama

Dokumen ini menyajikan *wireframe* teks (ASCII) berstruktur rendah (*low-fidelity*) untuk **10 halaman utama** **ACEH POWER MAP** guna menyelaraskan tata letak, hierarki informasi, dan perbedaan hak akses antar peran (`Admin`, `Petugas`, `Viewer`). Seluruh komponen mengacu pada [PDF §4–§9](../00-analisis/sumber-konsep-pdf.txt), [01-modul-navigasi.md](../03-information-architecture/01-modul-navigasi.md), dan [01-halaman-dan-komponen.md](01-halaman-dan-komponen.md).

> **Catatan:** Data angka, nama wilayah, atau contoh atribut di dalam kotak *wireframe* adalah **placeholder ilustratif** **[ASUMSI]**, bukan data resmi PT PLN (Persero) UID Aceh.

---

## 1. Halaman Landing / Login (`FR-AUTH-001`, `FR-AUTH-002`, `FR-AUTH-005`)

```text
+------------------------------------------------------------------------------+
| [Logo PLN/App] ACEH POWER MAP                      PT PLN (Persero) UID Aceh |
+------------------------------------------------------------------------------+
| [Banner Opsional - FR-CFG-006: Pesan pemberitahuan / info pemeliharaan]      |
+------------------------------------+-----------------------------------------+
|                                    |  +-----------------------------------+  |
|  ACEH POWER MAP                    |  |          MASUK KE SISTEM          |  |
|  WebGIS Pemetaan & Monitoring      |  |     Autentikasi Pengguna Internal |  |
|  Infrastruktur Kelistrikan Aceh    |  +-----------------------------------+  |
|                                    |  | Identitas Login *                 |  |
|  Cakupan Infrastruktur:            |  | [_______________________________] |  |
|  * Gardu Induk (titik & atribut)   |  |                                   |  |
|  * Pembangkit (titik & kapasitas)  |  | Kata Sandi *                      |  |
|  * Jaringan Transmisi (jalur)      |  | [___________________________][O]  |  |
|                                    |  |                                   |  |
|  [Pratinjau Ilustrasi Peta Aceh]   |  | [         Masuk (Biru PLN)      ] |  |
|                                    |  |                                   |  |
|  Catatan: Hubungi Admin bila lupa  |  | [Opsional - TBD FR-AUTH-005:]     |  |
|  sandi atau membutuhkan akun.      |  | [ Buka Peta Mode Viewer ->      ] |  |
|                                    |  +-----------------------------------+  |
+------------------------------------+-----------------------------------------+
| Footer: ACEH POWER MAP - PT PLN (Persero) UID Aceh (FR-CFG-002)              |
+------------------------------------------------------------------------------+
```

**Catatan perilaku:**
- Tombol *"Buka Peta Mode Viewer"* hanya tampil apabila PLN menetapkan Viewer dapat masuk tanpa login (`FR-AUTH-005`, **[TBD]**).
- Tidak ada formulir registrasi mandiri; pembuatan akun dan reset sandi dilakukan oleh Admin (PDF §3.1, §8 **[TERKONFIRMASI]**).

---

## 2. Dashboard Admin (`FR-DASH-001`, PDF §7.1)

```text
+------------------+-----------------------------------------------------------+
| [Logo] ACEH      | Dashboard > Ringkasan Admin        [Admin] [Nama v] [Out] |
| POWER MAP        +-----------------------------------------------------------+
|------------------| DASHBOARD ADMIN                       [+ Tambah Data v]   |
| > Dashboard   [*] |                                                           |
| > Peta WebGIS    | +------------+ +------------+ +------------+ +----------+ |
| > Infrastruktur  | | Gardu Induk| | Pembangkit | | Transmisi  | | Pengguna | |
|   - Gardu Induk  | |    [N]     | |    [N]     | |    [N]     | |   [N]    | |
|   - Pembangkit   | | Kelola ->  | | Kelola ->  | | Kelola ->  | | Kelola ->| |
|   - Transmisi    | +------------+ +------------+ +------------+ +----------+ |
| > Laporan        |                                                           |
|------------------| +-----------------------------+ +-----------------------+ |
| ADMINISTRASI     | | Persebaran per Kab/Kota     | | Kategori Tegangan /   | |
| > Pengguna       | | Banda Aceh  |######## [n]   | | Jenis Pembangkit      | |
| > Konfigurasi    | | Aceh Besar  |######   [n]   | | (Grafik Batang/Donut) | |
| > Audit Log      | | Lhokseumawe |#####    [n]   | | [Jika data tersedia]  | |
| > Persetujuan*   | | Kab lain... |###      [n]   | |                       | |
|                  | +-----------------------------+ +-----------------------+ |
|                  | +-----------------------------+ +-----------------------+ |
|                  | | Aktivitas Terbaru (FR-AUD)  | | Data Belum Lengkap /  | |
|                  | | * [User] ubah GI [Nama]     | | Menunggu Periksa*     | |
|                  | | * [User] tambah Transmisi   | | * GI [X] - kode kosong| |
|                  | | * [Admin] reset sandi [U]   | | * TR [Y] - cek jalur  | |
|                  | |            [Lihat Semua ->] | | [Buka Daftar ->]      | |
|                  | +-----------------------------+ +-----------------------+ |
|                  | Akses Cepat: [Peta WebGIS] [Pengguna] [Konfigurasi] [RPT] |
+------------------+-----------------------------------------------------------+
```

**Catatan:** `(*)` Menu *Persetujuan* dan bagian *Menunggu Pemeriksaan* aktif hanya jika fitur verifikasi/persetujuan Petugas diterapkan pada Fase 2 (`FR-VAL-008`, **[TBD]**).

---

## 3. Dashboard Petugas (`FR-DASH-002`, PDF §7.2)

```text
+------------------+-----------------------------------------------------------+
| [Logo] ACEH      | Dashboard > Ringkasan Petugas    [Petugas] [Nama v] [Out] |
| POWER MAP        +-----------------------------------------------------------+
|------------------| DASHBOARD PETUGAS             [+ Tambah Data Sesuai Tugas]|
| > Dashboard   [*] |                                                           |
| > Peta WebGIS    | +------------------+ +------------------+ +-------------+ |
| > Infrastruktur  | | GI Dikelola      | | Pembangkit Kelola| | Transmisi   | |
|   - Gardu Induk  | |       [N]        | |       [N]        | |     [N]     | |
|   - Pembangkit   | | Cakupan tugas*   | | Cakupan tugas*   | | Cakupan*    | |
|   - Transmisi    | +------------------+ +------------------+ +-------------+ |
| > Laporan*       |                                                           |
|                  | +-----------------------------+ +-----------------------+ |
| (Menu Admin      | | Peta Ringkas Wilayah Aceh   | | Data Belum Lengkap /  | |
|  TIDAK tampil)   | | +-------------------------+ | | Perlu Diperbarui      | |
|                  | | |  [Leaflet Mini-Map]     | | | * GI [A] - dokumen    | |
|                  | | |   o GI  ^ PBK  --- TRM  | | | * PB [B] - kapasitas  | |
|                  | | +-------------------------+ | | * TR [C] - GI tujuan  | |
|                  | |       [Buka Peta Penuh ->]  | |     [Perbarui ->]     | |
|                  | +-----------------------------+ +-----------------------+ |
|                  | +-------------------------------------------------------+ |
|                  | | Aktivitas Penambahan & Pembaruan Saya                 | |
|                  | | [Waktu] | Aksi | Jenis Aset | Nama Aset | Status*     | |
|                  | +-------------------------------------------------------+ |
|                  | Akses Cepat: [+ GI] [+ Pembangkit] [+ Transmisi] [Laporan]|
+------------------+-----------------------------------------------------------+
```

**Catatan:** Cakupan penugasan Petugas (`*`), izin laporan, dan kolom status persetujuan (P2) ditandai **[TBD]** menunggu konfirmasi PLN (PDF §3.2, §9, §12).

---

## 4. Dashboard Viewer (`FR-DASH-003`, PDF §7.3)

```text
+------------------+-----------------------------------------------------------+
| [Logo] ACEH      | Dashboard > Ringkasan             [Viewer] [Akun/Keluar]|
| POWER MAP        +-----------------------------------------------------------+
|------------------| RINGKASAN INFRASTRUKTUR KELISTRIKAN ACEH                  |
| > Dashboard   [*] |                                                           |
| > Peta WebGIS    | +--------------------+ +--------------------+ +---------+ |
| > Infrastruktur  | | Gardu Induk        | | Pembangkit         | |Transmisi| |
|   - Gardu Induk  | |        [N]         | |        [N]         | |   [N]   | |
|   - Pembangkit   | | (Izin tampil)      | | (Izin tampil)      | |(Tampil) | |
|   - Transmisi    | +--------------------+ +--------------------+ +---------+ |
| > Laporan*       |                                                           |
|                  | +-------------------------------------------------------+ |
| (TIDAK ada menu  | | Peta Persebaran Infrastruktur Aceh                    | |
|  Admin & TIDAK   | | +---------------------------------------------------+ | |
|  ada tombol      | | |   [Peta Interaktif Ringkas - OpenStreetMap]       | | |
|  Tambah/Ubah/    | | |   Layer: Batas Aceh | o GI | ^ PBK | --- Transmisi| | |
|  Hapus)          | | +---------------------------------------------------+ | |
|                  | | [Buka Peta WebGIS Penuh ->]     [Lihat Laporan* ->]   | |
|                  | +-------------------------------------------------------+ |
|                  | Info: Klik objek pada peta atau daftar untuk melihat      |
|                  | detail infrastruktur sesuai izin akses Viewer.            |
+------------------+-----------------------------------------------------------+
```

**Catatan:** Selaras PDF §7.3 **[TERKONFIRMASI]**, Dashboard Viewer **tidak menampilkan tombol pengelolaan data** apa pun.

---

## 5. Peta WebGIS — Peta, Popup, dan Panel Detail (`FR-MAP-001`…`009`)

```text
+----+-------------------------------------------------+-----------------------+
|Nav | Peta WebGIS                                     | [Role] [Nama v] [Out] |
|Menu+-------------------------------------------------+-----------------------+
|    | [Cari GI / Pembangkit / Transmisi.......] [Q]   | DETAIL OBJEK      [X] |
|    |                                                 |-----------------------|
|    | [+] [-] [Reset Aceh]      +-------------------+ | [Badge: Gardu Induk]  |
|    |                           | LAYER & LEGENDA v | | Nama GI Contoh        |
|    |   +-------------------+   | [x] Batas Aceh    | | Kode: GI-XXX*         |
|    |   | POPUP RINGKAS  [x]|   | [x] o Gardu Induk | | Status: [Beroperasi]  |
|    |   | GI Contoh         |   | [x] ^ Pembangkit  | |-----------------------|
|    |   | Kab. Aceh Besar   |   | [x] - Transmisi   | | Kab/Kota : Aceh Besar |
|    |   | Status: Operasi   |   |   - 275 kV (tebal)| | Lokasi   : Kec. ...   |
|    |   | [Lihat Detail ->] |   |   - 150 kV (sedng)| | Koordinat: 5.xx, 95.xx|
|    |   +-------------------+   +-------------------+ | Tegangan : 150 kV     |
|    |              v                                  | Kapasitas: [nilai]*   |
|    |       =====[ o ]=========== (jalur transmisi)   | Jml Trafo: [nilai]*   |
|    |              \                                  | Sumber   : Data PLN   |
|    |               \________ [^] Pembangkit          | Update   : YYYY-MM-DD |
|    |                                                 |-----------------------|
|    |                                                 | Dokumentasi (sesuai   |
|    |                                                 | izin): [Foto 1] [PDF] |
|    |                                                 |-----------------------|
|    |                                                 | [Pusatkan di Peta]    |
|    | [Skala: 20 km]             (c) OpenStreetMap    | [Buka Detail Lengkap] |
|    |                                                 | [Ubah Data]**         |
+----+-------------------------------------------------+-----------------------+
```

**Catatan:**
- `(*)` Atribut dan dokumentasi pada Panel Detail Viewer disaring otomatis sesuai aturan visibilitas (`FR-VAL-006`, **[TBD]**).
- `(**)` Tombol *"Ubah Data"* hanya dirender bagi Admin dan Petugas yang berwenang atas aset terkait (**[ASUMSI]**).
- Pada layar ponsel (`< 768px`), panel *Detail Objek* berubah menjadi *bottom sheet* dan *Layer & Legenda* menjadi tombol toggle.

---

## 6. Daftar Infrastruktur — Gardu Induk / Pembangkit / Transmisi (`FR-GI-001`, `FR-PBK-001`, `FR-TRM-001`)

```text
+------------------+-----------------------------------------------------------+
| [Sidebar Menu]   | Infrastruktur > [Gardu Induk | Pembangkit | Transmisi]    |
|                  +-----------------------------------------------------------+
|                  | DATA [GARDU INDUK / PEMBANGKIT / TRANSMISI]               |
|                  |                                  [Lihat Peta] [+ Tambah*] |
|                  | +-------------------------------------------------------+ |
|                  | | [Cari nama / kode / lokasi....] [Filter: Kab/Kota v]  | |
|                  | | [Filter: Kategori/Tegangan v] [Status v] [Lengkap v*] | |
|                  | | Filter aktif: [Aceh Besar x]          [Reset Filter]  | |
|                  | +-------------------------------------------------------+ |
|                  | +-------------------------------------------------------+ |
|                  | | Nama Aset ^ | Kode* | Lokasi/Relasi | Spec | Status|Aksi|
|                  | |-------------|-------|---------------|------|-------|----|
|                  | | [Nama 1]    | [K-1] | [Kab / GI-GI] | [Sp] | [Akt] |D|P|E|
|                  | | [Nama 2]    | [K-2] | [Kab / GI-GI] | [Sp] | [Akt] |D|P|E|
|                  | | [Nama 3] [!] |  -   | [Kab / GI-GI] |  -   | [Per] |D|P|E|
|                  | +-------------------------------------------------------+ |
|                  | Menampilkan 1-20 dari 45 data          [< 1 2 3 >]        |
+------------------+-----------------------------------------------------------+
```

**Perbedaan kolom spesifik antar 3 modul (PDF §4):**
- **Gardu Induk:** `Nama GI`, `Kode Aset`, `Kabupaten/Kota`, `Tegangan Operasi`, `Kapasitas / Jml Trafo`, `Status`, `Update Terakhir`, `Aksi`.
- **Pembangkit:** `Nama Pembangkit`, `Kode Aset`, `Jenis Pembangkit`, `Kabupaten/Kota`, `Kapasitas Terpasang / Unit / Tahun`, `Status`, `Update Terakhir`, `Aksi`.
- **Transmisi:** `Nama / Identitas Jalur`, `GI Asal -> GI Tujuan`, `Tegangan`, `Panjang Jalur / Sirkit`, `Geometri` (indikator tersedia), `Status`, `Aksi`.
- **Keterangan Aksi:** `D` = Detail, `P` = Lihat di Peta, `E` = Ubah (Admin & Petugas sesuai tugas), `H` = Arsip/Hapus terbatas (Admin saja **[TBD]**). Tanda `[!]` menandai data belum lengkap (`FR-VAL-007`, hanya tampil ke Admin & Petugas). Viewer **tidak** melihat tombol `+ Tambah`, `E`, atau `H`.

---

## 7. Formulir Tambah / Ubah Infrastruktur (+ Pemilih Koordinat / Geometri)

(`FR-GI-003/004/007`, `FR-PBK-003/004/007`, `FR-TRM-003/004/005`, `FR-VAL`)

```text
+------------------+-----------------------------------------------------------+
| [Sidebar Menu]   | Infrastruktur > [Modul] > Tambah / Ubah Data              |
|                  +-----------------------------------------------------------+
|                  | TAMBAH / UBAH DATA [GARDU INDUK | PEMBANGKIT | TRANSMISI] |
|                  | [Alert Peringatan jika ada error validasi / duplikasi]    |
|                  | +---------------------------+ +-------------------------+ |
|                  | | 1. INFORMASI UTAMA        | | 2. LOKASI / GEOMETRI    | |
|                  | | Nama Aset *               | |                         | |
|                  | | [_______________________] | | -- Mode GI/Pembangkit --| |
|                  | | Kode Aset (opsional)      | | Lat * [5.548290 ]       | |
|                  | | [_______________________] | | Lng * [95.323753]       | |
|                  | | Kab/Kota * (atau GI Asal  | | (Klik peta / geser pin) | |
|                  | | & Tujuan utk Transmisi)   | |                         | |
|                  | | [Pilih...              v] | | -- Mode Transmisi ------| |
|                  | | Kategori/Tegangan/Jenis   | | [Unggah File .geojson]  | |
|                  | | [Pilih...              v] | | [i] Wajib jalur actual, | |
|                  | | Atribut Teknis Opsional   | |     bukan garis lurus!  | |
|                  | | (Kapasitas/Trafo/Unit/    | |                         | |
|                  | |  Tahun/Panjang/Sirkit)    | | +---------------------+ | |
|                  | | [_________] [___________] | | |  [Mini-Map Leaflet] | | |
|                  | | Status Operasional *      | | |  Pratinjau Titik /  | | |
|                  | | [Pilih...              v] | | |  Jalur Transmisi    | | |
|                  | | Keterangan Lokasi         | | +---------------------+ | |
|                  | | [_______________________] | | Validasi: [OK / Error]  | |
|                  | +---------------------------+ +-------------------------+ |
|                  | +-------------------------------------------------------+ |
|                  | | 3. SUMBER DATA & DOKUMENTASI PENDUKUNG                | |
|                  | | Sumber Data * [Pilih / Tambah Sumber v] Tgl [YYYYMMDD]| |
|                  | | Lampiran: [Pilih Berkas]  [x] Boleh tampil ke Viewer* | |
|                  | | Daftar file: foto_gi.jpg (Pratinjau | Hapus)          | |
|                  | +-------------------------------------------------------+ |
|                  |                                  [Batal] [Simpan Data*]   |
+------------------+-----------------------------------------------------------+
```

**Catatan:** `(*)` Bila mekanisme persetujuan Petugas diaktifkan (P2 — `FR-VAL-008`, **[TBD]**), label tombol bagi Petugas menjadi *"Ajukan Perubahan"*. Field bertanda `*` diverifikasi ulang di sisi server sebelum penyimpanan.

---

## 8. Halaman Laporan (`FR-RPT-001`…`005`, PDF §5 & §11)

```text
+------------------+-----------------------------------------------------------+
| [Sidebar Menu]   | Dashboard > Laporan Infrastruktur                         |
|                  +-----------------------------------------------------------+
|                  | LAPORAN INFRASTRUKTUR KELISTRIKAN                         |
|                  | [Info Peran: Menampilkan kolom & data sesuai izin akses]  |
|                  | +-------------------------------------------------------+ |
|                  | | FILTER LAPORAN                                        | |
|                  | | Kelompok: [Semua | GI | Pembangkit | Transmisi     v] | |
|                  | | Kab/Kota: [Semua Kab/Kota   v]  Status: [Semua     v] | |
|                  | | Kategori: [Tegangan / Jenis v]  Periode (P2): [..–..] | |
|                  | |                           [Reset] [Terapkan Filter]   | |
|                  | +-------------------------------------------------------+ |
|                  | +-------------------+ +-------------------+ +-----------+ |
|                  | | Total GI Terfilter| | Total Pembangkit  | | Transmisi | |
|                  | |        [n]        | |        [n]        | | [n] / km  | |
|                  | +-------------------+ +-------------------+ +-----------+ |
|                  | +-------------------------------------------------------+ |
|                  | | PRATINJAU REKAP DATA      [Unduh Data (Format TBD) v] | |
|                  | |-------------------------------------------------------| |
|                  | | No | Kelompok | Nama Aset | Kab/Kota | Spec | Status  | |
|                  | | 1  | GI       | [Nama]    | [Kab]    | [Sp] | [Aktif] | |
|                  | | 2  | PBK      | [Nama]    | [Kab]    | [Sp] | [Aktif] | |
|                  | +-------------------------------------------------------+ |
|                  | Menampilkan 1-20 dari [Total] baris        [< 1 2 3 >]    |
+------------------+-----------------------------------------------------------+
```

**Catatan:** Format berkas unduhan (CSV / Excel / PDF) dan izin unduh bagi Petugas/Viewer berstatus **[TBD]** menunggu konfirmasi PLN (PDF §9, §12).

---

## 9. Halaman Pengguna (`FR-USR-001`…`006`, Khusus Admin — PDF §3.1, §5, §8)

```text
+------------------+-----------------------------------------------------------+
| [Sidebar Menu]   | Administrasi > Pengguna & Role     [Admin] [Nama v] [Out] |
|                  +-----------------------------------------------------------+
|                  | MANAJEMEN PENGGUNA                       [+ Tambah Akun]  |
|                  | +-------------------------------------------------------+ |
|                  | | [Cari nama / identitas login...] [Role: Semua v]      | |
|                  | | [Status: Semua / Aktif / Nonaktif v]        [Reset]   | |
|                  | +-------------------------------------------------------+ |
|                  | +-------------------------------------------------------+ |
|                  | | Nama | Identitas Login | Role | Cakupan* | Status|Aksi| |
|                  | |------|-----------------|------|----------|-------|----| |
|                  | | Andi | andi.admin      |Admin | Semua    |[Aktif]|U|R|N| |
|                  | | Budi | budi.petugas    |Petugs| Kab. X*  |[Aktif]|U|R|N| |
|                  | | Citra| citra.viewer    |Viewer| Baca     |[Nonak]|U|R|A| |
|                  | +-------------------------------------------------------+ |
|                  | Legenda Aksi: U=Ubah & Role | R=Reset Sandi |             |
|                  |               N/A=Nonaktifkan/Aktifkan Akun               |
+------------------+-----------------------------------------------------------+

  [Modal / Halaman Tambah & Ubah Akun]
  +------------------------------------------------------+
  | TAMBAH / UBAH PENGGUNA                           [X] |
  | Nama Lengkap *       [_____________________________] |
  | Identitas Login *    [_____________________________] |
  | Role *               [Admin | Petugas | Viewer    v] |
  | Penugasan Petugas*   [Cakupan wilayah/aset (TBD)  v] |
  | Status Akun          (o) Aktif   ( ) Nonaktif        |
  | Sandi Awal (Tambah)  [_____________________________] |
  |                                   [Batal] [Simpan]   |
  +------------------------------------------------------+
```

**Catatan:** `(*)` Kolom dan input *Penugasan Petugas* (`FR-USR-006`) berstatus **[TBD]** — mekanisme penugasan per wilayah/kelompok aset menunggu konfirmasi PLN. Admin tidak dapat menonaktifkan atau mencabut role Admin dari akunnya sendiri yang sedang aktif untuk mencegah *lockout* **[ASUMSI]**.

---

## 10. Halaman Konfigurasi Sistem (`FR-CFG-001`…`007`, Khusus Admin — PDF §8)

```text
+------------------+-----------------------------------------------------------+
| [Sidebar Menu]   | Administrasi > Konfigurasi Sistem  [Admin] [Nama v] [Out] |
|                  +-----------------------------------------------------------+
|                  | KONFIGURASI SISTEM                                        |
|                  | [i] Hanya parameter aplikasi yang aman dikelola via web.  |
|                  |     Pengaturan teknis (DB, password server, kunci rahasia)|
|                  |     dikelola developer / administrator server (PDF §8).   |
|                  |                                                           |
|                  | [Identitas] [Tampilan] [Peta] [*Kategori Data*] [Laporan] |
|                  | [Pemeliharaan]                                            |
|                  | +-------------------------------------------------------+ |
|                  | | TAB AKTIF (contoh: Kategori Data - FR-CFG-004)        | |
|                  | |                                                       | |
|                  | | 1) Jenis Pembangkit                     [+ Tambah]    | |
|                  | |    * PLTU | PLTG | PLTD | PLTA | ...    [Ubah][Nonakt]| |
|                  | | 2) Kategori Tegangan                    [+ Tambah]    | |
|                  | |    * 275 kV | 150 kV | ...              [Ubah][Nonakt]| |
|                  | | 3) Status Aset                          [+ Tambah]    | |
|                  | |    * Beroperasi | Konstruksi | ...      [Ubah][Nonakt]| |
|                  | +-------------------------------------------------------+ |
|                  |                                                           |
|                  | Ringkasan Isi Tab Lainnya (PDF §8):                       |
|                  | - Identitas    : Nama aplikasi, logo, favicon, deskripsi  |
|                  | - Tampilan     : Warna tema*, info footer, elemen umum    |
|                  | - Peta         : Peta dasar, pusat, zoom, batas, simbol   |
|                  | - Laporan      : Kolom, judul, filter, periode laporan    |
|                  | - Pemeliharaan : Pesan pemberitahuan, toggle maintenance  |
|                  |                                                           |
|                  | Terakhir diperbarui: YYYY-MM-DD oleh Admin [Simpan Tab]   |
+------------------+-----------------------------------------------------------+
```

**Catatan:**
- Kelompok *Pengguna* pada tabel PDF §8 diarahkan ke halaman khusus **Pengguna** (§9 di atas) agar pengelolaan akun terpisah rapi dari pengaturan konfigurasi global **[ASUMSI]**.
- `(*)` Daftar nilai awal *Jenis Pembangkit*, *Kategori Tegangan*, *Status Aset*, serta *warna tema/simbol* adalah contoh ilustratif — daftar resmi menunggu konfirmasi PLN (PDF §12 **[TBD]**).
- Sesuai PDF §8 (`FR-CFG-007` **[TERKONFIRMASI]**), tidak ada tab atau input untuk konfigurasi koneksi database, password server, kunci rahasia, maupun keamanan server.
