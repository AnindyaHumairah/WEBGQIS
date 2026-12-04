# 02 — Analitik Produk & Katalog Peristiwa (*Analytics & Events*)

> **Status dokumen:** Dokumen konsep [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) menetapkan pencatatan aktivitas pengguna & perubahan data (PDF §6.1, §7.1, §11.2), namun **tidak menetapkan** skema pelacakan peristiwa analitik produk, perangkat pengumpul analitik, maupun target angka adopsi. Oleh karena itu, katalog peristiwa (`EVT-xxx`) dan metrik pada dokumen ini berstatus **[ASUMSI]** sebagai rancangan pengukuran, sedangkan metode pengumpulan, penyimpanan, dan target kuantitatif berstatus **[TBD]**.

Dokumen ini melengkapi definisi KPI pada [01-overview/05-goals-metrics.md](../01-overview/05-goals-metrics.md) dan dipisahkan secara tegas dari **Audit Log keamanan/kepatuhan** (`FR-AUD-001`, `FR-AUD-003`):
- **Audit Log** bersifat wajib, *append-only*, dan melayani jejak pertanggungjawaban tata kelola data (siapa mengubah apa dan kapan).
- **Analitik Peristiwa Produk (`EVT-xxx`)** melayani pemantauan penggunaan fitur, efektivitas alur kerja (UX), adopsi per role, dan kesehatan operasional aplikasi.

---

## 1. Kebijakan Privasi & Larangan Pengumpulan Data Sensitif **[TERKONFIRMASI / ASUMSI]**

Mengacu pada prinsip pembatasan akses dokumen/atribut yang tidak boleh dipublikasikan (PDF §10) dan klasifikasi keamanan infrastruktur vital kelistrikan (`OQ-034`), seluruh instrumentasi peristiwa analitik wajib mematuhi larangan keras berikut:

| No | Kategori Data Terlarang | Aturan Larangan | Penanganan yang Diperbolehkan |
|---|---|---|---|
| 1 | **Kredensial & Rahasia Sesi** | **DILARANG** merekam kata sandi (asli maupun potongan), token sesi, token CSRF, *cookie* autentikasi, atau *hash* sandi dalam properti peristiwa. | Hanya catat hasil aksi (`berhasil`/`gagal`) dan kode alasan generik. |
| 2 | **Isi Dokumen Pendukung & Atribut Rahasia** | **DILARANG** merekam isi/nama file rahasia dokumen pendukung atau nilai atribut infrastruktur yang diklasifikasikan terbatas bagi Viewer (`OQ-005`, `OQ-034`). | Hanya catat tipe operasi, jenis objek (`GI`/`PBK`/`TRM`), ID internal objek, dan ukuran/tipe berkas secara agregat. |
| 3 | **Data Pribadi Pengguna Berlebih (*PII*)** | **DILARANG** merekam alamat email pribadi, nomor telepon, nama lengkap, atau alamat IP mentah di lapisan analitik perilaku bila tidak dibutuhkan secara operasional **[ASUMSI]**. | Gunakan `aktor_id` (ID internal numerik/UUID anonim) dan `role` (`Admin`/`Petugas`/`Viewer`). |
| 4 | **Pengaturan Teknis Server** | **DILARANG** merekam parameter koneksi basis data, variabel lingkungan, atau jalur berkas absolut server (selaras PDF §8). | Gunakan nama modul/halaman logis saja. |
| 5 | **Pengiriman ke Pihak Ketiga Tanpa Izin** | **DILARANG** mengirim data peristiwa ke layanan analitik eksternal (SaaS publik) tanpa persetujuan keamanan informasi tertulis dari PT PLN (Persero) UID Aceh (`OQ-034`). | Default: pencatatan internal (*first-party*) pada infrastruktur aplikasi sendiri **[ASUMSI]**. |

---

## 2. Properti Standar (Wajib pada Setiap Peristiwa) **[ASUMSI]**

Setiap peristiwa `EVT-xxx` wajib membawa amplop (*envelope*) metadata standar berikut:

| Properti | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `event_id` | String (`EVT-NNN`) | Ya | Kode peristiwa baku sesuai katalog §3. |
| `timestamp_utc` | ISO 8601 | Ya | Waktu kejadian di server (sumber waktu terpusat, bukan jam browser klien). |
| `aktor_id` | String/Int atau `anonim` | Ya | ID internal akun (bukan nama/email); `anonim` hanya jika Viewer tanpa login disetujui (`OQ-009`). |
| `role` | Enum | Ya | `Admin`, `Petugas`, `Viewer`, atau `anonim` (bila belum login). |
| `session_hash` | String | Ya | Hash satu arah dari ID sesi untuk mengelompokkan alur dalam satu kunjungan tanpa menyimpan ID sesi asli. |
| `halaman` | String | Ya | Pengenal halaman logis (mis. `login`, `dashboard`, `peta_webgis`, `gardu_induk`, `laporan`). |
| `status` | Enum | Ya | `sukses`, `peringatan`, atau `gagal`. |
| `kode_error` | String (opsional) | Jika `gagal` | Kode error logis (`VALIDASI_GAGAL`, `TIDAK_BERHAK`, dll.), bukan pesan teknis mentah. |

---

## 3. Katalog Peristiwa Produk (`EVT-001`–`EVT-030`) **[ASUMSI]**

| ID | Nama Peristiwa | Pemicu (*Trigger*) | Properti Wajib Tambahan | FR Terkait |
|---|---|---|---|---|
| `EVT-001` | `auth_login_submitted` | Pengguna mengirimkan formulir login. | `hasil` (`sukses`/`gagal`), `kode_error` (jika gagal). | `FR-AUTH-002` |
| `EVT-002` | `auth_logout` | Pengguna menekan Logout atau sesi berakhir otomatis. | `pemicu` (`manual`/`timeout`/`dinonaktifkan`), `durasi_sesi_detik`. | `FR-AUTH-003` |
| `EVT-003` | `auth_access_denied` | Server menolak permintaan karena role/cakupan tidak berhak (`403`). | `modul_tujuan`, `aksi_diminta`. | `FR-AUTH-004` |
| `EVT-004` | `dashboard_viewed` | Pengguna memuat halaman Dashboard sesuai role. | `varian_dashboard` (`admin`/`petugas`/`viewer`), `waktu_muat_ms`. | `FR-DASH-001..003` |
| `EVT-005` | `dashboard_quick_action_clicked` | Pengguna mengeklik tautan akses cepat atau kartu ringkasan di Dashboard. | `target_aksi` (mis. `tambah_gi`, `lihat_peta`, `data_belum_lengkap`). | `FR-DASH-004` |
| `EVT-006` | `map_loaded` | Halaman Peta WebGIS selesai inisialisasi dan memuat layer awal. | `jumlah_gi`, `jumlah_pembangkit`, `jumlah_transmisi`, `waktu_muat_layer_ms`, `batas_wilayah_ok` (bool). | `FR-MAP-001..005` |
| `EVT-007` | `map_basemap_tile_error` | Leaflet menerima kegagalan muat tile OpenStreetMap secara berulang pada sesi peta. | `penyedia_basemap`, `jumlah_tile_gagal`, `zoom_level`. | `FR-MAP-001` |
| `EVT-008` | `map_layer_toggled` | Pengguna menyalakan atau mematikan layer pada kontrol layer/legenda. | `nama_layer` (`batas_aceh`/`gi`/`pembangkit`/`transmisi`), `aktif` (bool). | `FR-MAP-007` |
| `EVT-009` | `map_feature_selected` | Pengguna mengeklik titik GI, titik Pembangkit, atau garis Transmisi di peta. | `tipe_aset` (`gi`/`pembangkit`/`transmisi`), `aset_id`, `tampilan` (`popup`/`panel_detail`). | `FR-MAP-006` |
| `EVT-010` | `map_search_executed` | Pengguna menjalankan pencarian objek pada peta WebGIS. | `panjang_kueri`, `jumlah_hasil`, `filter_aktif` (daftar nama filter tanpa isi sensitif). | `FR-MAP-008`, `FR-MAP-009` |
| `EVT-011` | `asset_list_filtered` | Pengguna mencari, memfilter, atau mengurutkan daftar GI, Pembangkit, atau Transmisi. | `tipe_aset`, `filter_digunakan` (array kunci filter), `kolom_urut`, `jumlah_hasil`. | `FR-GI-001`, `FR-PBK-001`, `FR-TRM-001` |
| `EVT-012` | `asset_detail_viewed` | Pengguna membuka halaman detail penuh suatu objek infrastruktur. | `tipe_aset`, `aset_id`, `sumber_navigasi` (`peta`/`daftar`/`dashboard`). | `FR-GI-002`, `FR-PBK-002`, `FR-TRM-002` |
| `EVT-013` | `asset_form_opened` | Admin/Petugas membuka formulir Tambah atau Ubah aset. | `tipe_aset`, `mode` (`tambah`/`ubah`), `aset_id` (jika ubah). | `FR-GI-003/004`, `FR-PBK-003/004`, `FR-TRM-003/004` |
| `EVT-014` | `asset_saved` | Data GI, Pembangkit, atau Transmisi berhasil disimpan ke basis data. | `tipe_aset`, `mode` (`tambah`/`ubah`), `aset_id`, `status_kelengkapan` (`lengkap`/`belum_lengkap`), `durasi_pengisian_detik`. | `FR-GI-003/004`, `FR-PBK-003/004`, `FR-TRM-003/004` |
| `EVT-015` | `asset_validation_failed` | Pengiriman formulir aset ditolak oleh validasi server (atribut, koordinat, geometri, atau duplikasi). | `tipe_aset`, `mode`, `daftar_kode_validasi` (mis. `KOORDINAT_DI_LUAR_WILAYAH`, `GEOMETRI_TIDAK_VALID`), `jumlah_field_error`. | `FR-VAL-001..004` |
| `EVT-016` | `asset_coordinate_picked` | Pengguna menentukan/mengubah koordinat GI atau Pembangkit melalui klik peta interaktif. | `tipe_aset`, `metode` (`klik_peta`/`input_manual`). | `FR-GI-007`, `FR-PBK-007` |
| `EVT-017` | `transmission_geometry_submitted` | Pengguna mengunggah atau menyunting geometri jalur Transmisi (GeoJSON). | `metode_input` (`unggah_geojson`/`editor_peta` — `OQ-021`), `tipe_geometri`, `jumlah_simpul`, `ukuran_byte`, `hasil_validasi`. | `FR-TRM-005`, `FR-VAL-003` |
| `EVT-018` | `asset_duplicate_warning_handled` | Pengguna menerima peringatan potensi duplikasi lunak dan memilih tindakan. | `tipe_aset`, `keputusan` (`batal`/`tetap_simpan`). | `FR-VAL-004` |
| `EVT-019` | `asset_archived_or_deleted` | Admin mengarsipkan/menghapus data aset (`OQ-010`). | `tipe_aset`, `aset_id`, `jenis_hapus` (`arsip`/`permanen`), `hasil` (`sukses`/`ditolak_referensi`). | `FR-GI-005`, `FR-PBK-005`, `FR-TRM-006` |
| `EVT-020` | `document_uploaded` | Admin/Petugas mengunggah dokumentasi pendukung aset. | `tipe_aset`, `ekstensi`, `ukuran_kb`, `hasil` (`sukses`/`gagal`). | `FR-GI-006`, `FR-PBK-006`, `FR-TRM-007` |
| `EVT-021` | `document_viewed_or_downloaded` | Pengguna membuka pratinjau atau mengunduh dokumentasi pendukung yang diizinkan. | `tipe_aset`, `ekstensi`, `hasil` (`sukses`/`ditolak`). | `FR-GI-006`, `FR-PBK-006`, `FR-TRM-007`, `FR-VAL-006` |
| `EVT-022` | `approval_request_submitted` | *(Fase 2)* Petugas mengajukan penambahan/perubahan data ke antrean persetujuan Admin. | `tipe_aset`, `mode`, `permintaan_id`. | `FR-VAL-008` |
| `EVT-023` | `approval_request_decided` | *(Fase 2)* Admin menyetujui atau menolak pengajuan perubahan Petugas. | `tipe_aset`, `keputusan` (`disetujui`/`ditolak`), `waktu_tunggu_jam`. | `FR-VAL-008` |
| `EVT-024` | `user_account_managed` | Admin membuat akun, mengubah role, mengaktifkan/menonaktifkan akun, atau mereset sandi. | `aksi` (`tambah`/`ubah_role`/`aktif`/`nonaktif`/`reset_sandi`/`atur_penugasan`), `role_target`. | `FR-USR-002..006` |
| `EVT-025` | `system_config_updated` | Admin menyimpan perubahan pada salah satu kelompok Konfigurasi Sistem. | `kelompok_konfigurasi` (`identitas`/`tampilan`/`peta`/`kategori`/`laporan`/`pemeliharaan`). | `FR-CFG-001..006` |
| `EVT-026` | `maintenance_mode_toggled` | Admin mengaktifkan atau menonaktifkan mode pemeliharaan. | `aktif` (bool). | `FR-CFG-006` |
| `EVT-027` | `report_viewed` | Pengguna membuka atau memfilter halaman Laporan. | `jenis_laporan`, `filter_digunakan`, `jumlah_baris`, `waktu_generasi_ms`. | `FR-RPT-001`, `FR-RPT-002` |
| `EVT-028` | `report_exported` | Pengguna mengunduh/mengekspor laporan (`OQ-012`). | `jenis_laporan`, `format` (`csv`/`xlsx`/`pdf` — `OQ-012`), `jumlah_baris`, `waktu_generasi_ms`, `hasil`. | `FR-RPT-003`, `FR-RPT-005` |
| `EVT-029` | `concurrent_edit_conflict` | Server menolak simpan karena konflik versi pembaruan bersamaan (`409 KONFLIK_VERSI`). | `tipe_aset` atau `modul`, `aset_id`. | `FR-GI-004`, `FR-PBK-004`, `FR-TRM-004/005` |
| `EVT-030` | `stale_data_notification_acted` | *(Fase 3)* Admin/Petugas membuka tautan dari notifikasi data yang perlu diperbarui. | `tipe_aset`, `usia_data_hari`. | `FR-AUD-004` |

---

## 4. Kerangka Metrik Produk & Operasional **[ASUMSI / TBD]**

Seluruh nilai target metrik adalah **[TBD]** (selaras [01-overview/05-goals-metrics.md](../01-overview/05-goals-metrics.md)).

### 4.1 Metrik Perilaku Pengguna (*User Behavior Metrics*)

| Metrik | Definisi & Rumus | Peristiwa Sumber | Tujuan Analisis | Target |
|---|---|---|---|---|
| **Pemanfaatan Layer Peta** | Frekuensi dan proporsi sesi peta yang menyalakan/mematikan tiap layer (`GI`, `Pembangkit`, `Transmisi`, `Batas Wilayah`). | `EVT-006`, `EVT-008` | Mengetahui layer mana yang paling dibutuhkan dan apakah pengaturan layer default sudah tepat. | [TBD] |
| **Interaksi Objek Peta** | Rata-rata jumlah objek (`GI`/`PBK`/`TRM`) yang dipilih (popup/panel detail) per sesi Peta WebGIS. | `EVT-006`, `EVT-009` | Mengukur keterbacaan peta dan efektivitas navigasi dari peta ke informasi detail (`G-02`, `G-10`). | [TBD] |
| **Efektivitas Pencarian Peta & Daftar** | Persentase pencarian yang menghasilkan ≥ 1 hasil (`jumlah_hasil > 0`) dibanding total pencarian. | `EVT-010`, `EVT-011` | Mendeteksi celah kata kunci/filter atau ketidakkonsistenan penamaan aset. | [TBD] |
| **Preferensi Metode Input Koordinat** | Perbandingan input koordinat via klik peta vs ketik manual. | `EVT-016` | Mengevaluasi kegunaan fitur pemilih koordinat peta (`FR-GI-007`/`FR-PBK-007`). | [TBD] |

### 4.2 Metrik Adopsi & Konversi Tugas (*Adoption & Task Conversion Metrics*)

| Metrik | Definisi & Rumus | Peristiwa Sumber | Kaitan KPI | Target |
|---|---|---|---|---|
| **Pengguna Aktif per Role** | Jumlah `aktor_id` unik yang berhasil login dan melakukan aktivitas per minggu/bulan, dipecah menurut `Admin`, `Petugas`, `Viewer`. | `EVT-001`, `EVT-004`, `EVT-006` | `KPI-10` | [TBD] |
| **Rasio Keberhasilan Simpan Aset (*Form Conversion Rate*)** | `Jumlah EVT-014 (sukses) ÷ Jumlah EVT-013 (buka formulir)` per jenis infrastruktur. | `EVT-013`, `EVT-014` | `KPI-07` | [TBD] |
| **Rasio Kegagalan Validasi per Jenis Error** | `Jumlah EVT-015 ÷ (EVT-014 + EVT-015)` dikelompokkan berdasarkan jenis error (atribut, koordinat, geometri, duplikasi). | `EVT-014`, `EVT-015`, `EVT-017` | `KPI-04`, `KPI-05` | [TBD] |
| **Rasio Kelengkapan Aset Tersimpan** | Proporsi `EVT-014` dengan `status_kelengkapan = lengkap` terhadap total aset tersimpan. | `EVT-014` | `KPI-04` | [TBD] |
| **Tingkat Pemanfaatan Laporan & Ekspor** | Jumlah `EVT-027` dan `EVT-028` per periode, serta rasio unduh per jenis/format laporan. | `EVT-027`, `EVT-028` | `G-09` | [TBD] |
| **Waktu Siklus Persetujuan *(Fase 2)*** | Median dan P90 `waktu_tunggu_jam` dari pengajuan Petugas (`EVT-022`) hingga keputusan Admin (`EVT-023`). | `EVT-022`, `EVT-023` | `FR-VAL-008` | [TBD] |

### 4.3 Metrik Operasional & Keandalan (*Operational Metrics*)

| Metrik | Definisi & Rumus | Sumber Data | Kaitan KPI / NFR | Target |
|---|---|---|---|---|
| **Waktu Muat Layer Peta (P50 / P95)** | Persentil ke-50 dan ke-95 dari `waktu_muat_layer_ms` pada `EVT-006`. | `EVT-006` | `KPI-06`, `OQ-016` | [TBD] |
| **Rasio Kegagalan Tile OpenStreetMap** | Proporsi sesi peta yang memicu `EVT-007` terhadap total `EVT-006`. | `EVT-006`, `EVT-007` | `OQ-014`, `OQ-026` | [TBD] |
| **Waktu Generasi Laporan & Ekspor** | Persentil ke-95 `waktu_generasi_ms` pada `EVT-027` dan `EVT-028` serta tingkat kegagalannya. | `EVT-027`, `EVT-028` | `OQ-016` | [TBD] |
| **Tingkat Error HTTP 5xx & 4xx** | Jumlah respons `500`/`503` dan penolakan `401`/`403`/`409`/`422` per 1.000 permintaan. | Log server + `EVT-003`, `EVT-029` | `KPI-08` | [TBD] |
| **Anomali Gagal Login & Penolakan RBAC** | Lonjakan `EVT-001` (`gagal`) dan `EVT-003` (`access_denied`) per periode waktu. | `EVT-001`, `EVT-003`, Audit Log | `KPI-08` | [TBD] |
| **Cakupan Pencatatan Audit Log** | Perbandingan jumlah operasi tulis aset/pengguna/konfigurasi terhadap jumlah baris `AUDIT_LOG` yang terbentuk. | `AUDIT_LOG` vs transaksi | `KPI-11` | [TBD] (harapan: 100%) |

---

## 5. Metode Pengumpulan, Penyimpanan, & Retensi **[TBD]**

PDF konsep tidak menetapkan arsitektur pengumpulan analitik. Keputusan final menunggu konfirmasi infrastruktur hosting dan keamanan informasi PT PLN (Persero) UID Aceh (`OQ-014`, `OQ-015`, `OQ-034`).

| Aspek | Status | Pilihan & Rekomendasi Awal PRD |
|---|---|---|
| **Mekanisme Pengumpulan** | **[TBD]** | **Rekomendasi:** Pencatatan *first-party* sisi server PHP untuk seluruh peristiwa transaksi/API (`EVT-001`–`005`, `011`–`030`) dan endpoint internal ringan (*beacon*/AJAX non-blokir) untuk interaksi klien peta (`EVT-006`–`010`, `016`). Hindari skrip pelacak eksternal pihak ketiga yang berpotensi diblokir intranet PLN atau melanggar kebijakan privasi. |
| **Penyimpanan Data Analitik** | **[TBD]** | **Rekomendasi:** Tabel terpisah ringan di MySQL (mis. `log_analitik_peristiwa` dengan indeks `event_id` & `timestamp_utc`) atau berkas log terstruktur JSON Lines yang dirotasi harian — **terpisah** dari tabel `AUDIT_LOG` agar kueri analitik tidak membebani tabel audit atau operasional aset. |
| **Pelaporan & Visualisasi Metrik** | **[TBD]** | **Rekomendasi:** Pada MVP, agregasi cukup berupa kueri ringkasan berkala oleh administrator/penguji untuk evaluasi UAT dan pasca-rilis; dasbor analitik penggunaan khusus dapat dipertimbangkan pada fase lanjutan bila diminta pemilik produk. |
| **Periode Retensi & Pembersihan** | **[TBD]** | Diselaraskan dengan kebijakan retensi data PLN (`OQ-015`). Rekomendasi: agregat bulanan disimpan jangka panjang, sedangkan rincian peristiwa mentah dirotasi/diringkas berkala (mis. 6–12 bulan) untuk menjaga kapasitas penyimpanan. |
| **Penonaktifan (*Feature Flag*)** | **[ASUMSI]** | Sediakan saklar di konfigurasi teknis server agar pengumpulan analitik klien dapat dimatikan seketika jika menimbulkan beban berlebih, tanpa memengaruhi `AUDIT_LOG` yang selalu wajib aktif. |
