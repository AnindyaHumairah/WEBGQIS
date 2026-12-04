# FR-TRM — Modul Jaringan Transmisi

> **Sistem:** ACEH POWER MAP (WebGIS infrastruktur kelistrikan Aceh, PT PLN (Persero) UID Aceh)
> **Modul:** FR-TRM — Daftar, detail, pengelolaan atribut, geometri jalur, relasi Gardu Induk, dan dokumentasi pendukung Jaringan Transmisi
> **Rentang Business Rule:** BR-601 s.d. BR-6xx (modul ini)
> **Sumber kebenaran:** [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) — teks ekstraksi: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (disingkat **PDF §x**)
> **Konvensi label & katalog FR:** [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md)

**Legenda label status informasi** (sesuai konvensi PRD):

| Label | Arti |
|---|---|
| **[TERKONFIRMASI]** | Tertulis di PDF sebagai keputusan. |
| **[USULAN]** | Tertulis di PDF sebagai rancangan awal/usulan. |
| **[ASUMSI]** | Inferensi penulis PRD; harus divalidasi. |
| **[TBD]** | Belum ditentukan; disertai alasan dan rekomendasi. |

---

## 1. Ringkasan Modul

Modul **Transmisi** mengelola data **Jaringan Transmisi** — salah satu dari tiga kelompok infrastruktur utama ACEH POWER MAP (PDF §1) — yang pada peta ditampilkan sebagai **garis (jalur)**, berbeda dengan Gardu Induk dan Pembangkit yang berupa titik. Modul menyediakan halaman daftar, pencarian, filter, detail, formulir tambah/ubah atribut, input/ubah **geometri jalur** (GeoJSON), penghapusan, dokumentasi pendukung, serta relasi ke Gardu Induk asal dan tujuan (PDF §4.3, §5).

Prinsip penting yang membedakan modul ini dari modul GI/Pembangkit:

1. **Geometri jalur harus geometri jalur sebenarnya, bukan garis perkiraan antarkota** **[TERKONFIRMASI]** (PDF §4 catatan, §10).
2. **Sumber geometri harus dapat diverifikasi**, dan **data geometri yang boleh dipakai belum ditetapkan** — menunggu konfirmasi PLN **[TBD]** (PDF §12).
3. Atribut resmi Transmisi masih berstatus rancangan awal dan harus disesuaikan dengan format data resmi PLN **[USULAN]** (PDF §4 pengantar, §12).

Halaman terkait pada navigasi: **Transmisi** — "Daftar, pencarian, detail, dan pengelolaan jalur transmisi" (PDF §5). Layer peta transmisi ditangani modul FR-MAP (FR-MAP-005); modul ini adalah **sumber data**-nya.

## 2. Tujuan Modul

| ID | Tujuan | Sumber |
|---|---|---|
| T-TRM-1 | Menyimpan data jalur transmisi yang terstruktur (identitas, GI asal/tujuan, tegangan, panjang, sirkit, status, geometri, dokumentasi). | PDF §4.3 |
| T-TRM-2 | Menyediakan geometri jalur sebenarnya agar peta menampilkan persebaran jaringan transmisi Aceh secara akurat. | PDF §1, §4 catatan |
| T-TRM-3 | Memudahkan pengguna menemukan jalur dan melihat detailnya (daftar, pencarian, filter, detail). | PDF §1, §5 |
| T-TRM-4 | Memungkinkan Admin dan Petugas menambah dan memperbarui data sesuai kewenangan, dengan jejak aktivitas. | PDF §3.1, §3.2, §6, §9 |
| T-TRM-5 | Menjaga kepercayaan data: validasi, deteksi duplikasi, pencatatan sumber & waktu pembaruan, penanda data belum lengkap. | PDF §10 |
| T-TRM-6 | Membatasi hak akses sesuai role dan atribut/dokumen yang boleh dilihat Viewer. | PDF §9, §10, §12 |

## 3. Daftar FR Modul

| ID | Nama | Prioritas | Sumber PDF |
|---|---|---|---|
| [FR-TRM-001](#fr-trm-001--daftar-pencarian-filter-dan-urut-transmisi) | Daftar, pencarian, filter, urut Transmisi | P0 | §4.3, §5 |
| [FR-TRM-002](#fr-trm-002--detail-transmisi) | Detail Transmisi | P0 | §4.3, §5, §6.3 |
| [FR-TRM-003](#fr-trm-003--tambah-transmisi-atribut) | Tambah Transmisi (atribut) | P0 | §4.3, §6.1, §6.2, §9 |
| [FR-TRM-004](#fr-trm-004--ubah-atribut-transmisi) | Ubah atribut Transmisi | P0 | §3.2, §4.3, §9 |
| [FR-TRM-005](#fr-trm-005--input-dan-ubah-geometri-jalur-geojson) | Input & ubah geometri jalur (GeoJSON) | P0 | §2, §3.2, §4.3, §4 catatan, §10 |
| [FR-TRM-006](#fr-trm-006--hapus-transmisi) | Hapus Transmisi | P1 | §9 |
| [FR-TRM-007](#fr-trm-007--dokumentasi-pendukung-transmisi) | Dokumentasi pendukung Transmisi | P1 | §3.2, §4.3, §10 |
| [FR-TRM-008](#fr-trm-008--relasi-gardu-induk-asal-dan-tujuan) | Relasi Gardu Induk asal & tujuan | P1 | §4.3 |

## 4. Hak Akses Modul (berdasarkan PDF §9)

Matriks PDF §9 adalah **rancangan awal**; kewenangan final — terutama persetujuan perubahan data Petugas dan akses Viewer terhadap informasi tertentu — **perlu dikonfirmasi kepada PLN** (PDF §9 catatan, §12).

| Fungsi pada modul Transmisi | Admin | Petugas | Viewer | Label & catatan |
|---|---|---|---|---|
| Lihat dashboard/peta (layer Transmisi) | Ya | Ya | Ya | **[TERKONFIRMASI]** PDF §9 |
| Lihat daftar & detail Transmisi (FR-TRM-001, 002) | Ya | Ya | Ya, **sesuai izin** (atribut/dokumen terbatas) | **[TERKONFIRMASI]** PDF §9; atribut yang boleh dilihat Viewer = **[TBD]** (PDF §12; FR-VAL-006) |
| Tambah Transmisi (FR-TRM-003) | Ya | Ya, **sesuai tugas** | Tidak | **[TERKONFIRMASI]** PDF §9; mekanisme "sesuai tugas" = **[TBD]** (terkait FR-USR-006) |
| Ubah atribut (FR-TRM-004) | Ya | Ya, **sesuai tugas** | Tidak | **[TERKONFIRMASI]** PDF §9; PDF §3.2 menyebut Petugas memperbarui atribut, lokasi, geometri, dokumentasi "jika diizinkan" |
| Input/ubah geometri (FR-TRM-005) | Ya | Ya, **sesuai tugas** | Tidak | **[TERKONFIRMASI]** PDF §3.2, §9; **[TBD]** FR-USR-006 |
| Kelola dokumentasi pendukung (FR-TRM-007) | Ya | Ya, **jika diizinkan** | Tidak (lihat dokumen hanya bila diizinkan) | PDF §3.2, §4.3 "jika diizinkan"; **[TBD]** |
| Hapus (FR-TRM-006) | **Terbatas** | **Tidak disarankan** | Tidak | **[TERKONFIRMASI]** PDF §9; "terbatas" didefinisikan sebagai hapus permanen oleh Admin dengan konfirmasi; soft-delete **[ASUMSI]** |
| Persetujuan Admin atas perubahan Petugas | — | — | — | **[TBD]** PDF §6.2, §11.2, §12; FR-VAL-008 (P2) |
| Tombol/menu pengelolaan data | Tampil | Tampil (sesuai tugas) | **Tidak tampil** | **[TERKONFIRMASI]** PDF §7.3, §3.3 |

Diagram terkait: [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md).

## 5. Tabel Atribut Transmisi

Entitas konseptual: `TRANSMISI` (nama dan tipe data **[ASUMSI]** hingga skema final; lihat [erd-01-utama](../11-diagrams/erd/erd-01-utama.md)). Daftar atribut mengacu PDF §4.3 dan merupakan **[USULAN]** yang harus disesuaikan dengan format resmi PLN (PDF §4, §12).

| # | Atribut (konseptual) | Tipe data perkiraan **[ASUMSI]** | Wajib/Opsional | Aturan validasi | Sumber & label |
|---|---|---|---|---|---|
| 1 | `id_transmisi` | Integer/BIGINT auto-increment (PK) | Otomatis sistem | Unik; tidak dapat diubah pengguna. | **[ASUMSI]** |
| 2 | `kode_aset` / identitas resmi | VARCHAR | Opsional | Kode resmi yang boleh dipakai = **[TBD]** (PDF §12). Bila diisi: unik (lihat BR-617); panjang maksimum **[TBD]**. | PDF §4.3 ("nama atau identitas jalur"), §12 — keberadaan atribut ini **[ASUMSI]** |
| 3 | `nama_jalur` (nama/identitas jalur transmisi) | VARCHAR | **Wajib** | Tidak kosong setelah *trim*; sesuai sumber resmi (PDF §10); panjang maksimum **[TBD]**; dicek duplikasi (FR-VAL-004). | PDF §4.3 — wajib: **[ASUMSI]** (PDF tidak menyertakan "jika tersedia") |
| 4 | `gi_asal_id` (FK → `GARDU_INDUK`) | Integer/BIGINT, NULL | Opsional ("jika tersedia") | Harus merujuk GI yang ada & belum dihapus; ≠ `gi_tujuan_id` (BR-604). | PDF §4.3 **[TERKONFIRMASI]** opsional |
| 5 | `gi_tujuan_id` (FK → `GARDU_INDUK`) | Integer/BIGINT, NULL | Opsional ("jika tersedia") | Sama seperti `gi_asal_id`. | PDF §4.3 **[TERKONFIRMASI]** opsional |
| 6 | `catatan_gi_asal` / `catatan_gi_tujuan` | VARCHAR/TEXT, NULL | Opsional | Teks bebas; hanya relevan bila GI tidak tercatat di sistem; perilaku **[TBD]** (BR-624). | **[USULAN]** rekomendasi penulis |
| 7 | `tegangan_id` (FK → `KATEGORI_TEGANGAN`) | Integer, NULL | Opsional ("jika tersedia") | Nilai harus dari daftar `KATEGORI_TEGANGAN` yang dikelola Admin (FR-CFG-004). | PDF §4.3 "jika tersedia"; sumber daftar PDF §8 |
| 8 | `panjang_km` (panjang jalur) | DECIMAL(10,3), NULL | Opsional ("jika tersedia") | Angka ≥ 0 (nol dianggap tidak valid **[ASUMSI]**); satuan km **[ASUMSI]**; batas atas **[TBD]**; bila dihitung otomatis dari geometri: lihat BR-607. | PDF §4.3; otomatis/manual = **[TBD]** |
| 9 | `jumlah_sirkit` | SMALLINT, NULL | Opsional ("jika tersedia") | Bilangan bulat positif (≥ 1) **[ASUMSI]**; batas atas **[TBD]**. | PDF §4.3; validasi **[ASUMSI]** |
| 10 | `status_id` (FK → `STATUS_ASET`) | Integer, NULL | Opsional ("jika tersedia") | Nilai harus dari daftar `STATUS_ASET` (FR-CFG-004); contoh nilai tidak ditentukan di sumber — **[TBD]**. | PDF §4.3 "jika tersedia"; daftar PDF §8 |
| 11 | `geometri` (jalur) | GeoJSON `LineString`/`MultiLineString` (disimpan sebagai JSON/TEXT atau tipe spasial MySQL) **[ASUMSI]** | **Wajib untuk tampil di peta**; boleh kosong saat draf (BR-625) | JSON valid; tipe diizinkan; koordinat `[lng, lat]`; WGS84; minimal 2 titik per garis; tidak kosong. Detail: FR-VAL-003. Ukuran maksimum/toleransi **[TBD]**. | PDF §2 (GeoJSON), §4.3, §4 catatan; tipe geometri & WGS84 **[ASUMSI]** |
| 12 | `sumber_geometri` | VARCHAR/TEXT | **Wajib bila geometri diisi** **[ASUMSI]** | Menyebut asal data yang dapat diverifikasi (mis. dokumen/pihak sumber). Daftar nilai/format **[TBD]**. | PDF §4 catatan, §10 |
| 13 | Dokumentasi pendukung | Relasi ke `DOKUMEN_PENDUKUNG` (0..n) | Opsional ("jika diizinkan") | Tipe & ukuran berkas **[TBD]**; visibilitas (FR-VAL-006). | PDF §4.3 |
| 14 | `sumber_data` | Relasi/VARCHAR (`SUMBER_DATA`) | **Wajib** pada setiap simpan | Tidak kosong (FR-VAL-005). | PDF §10 |
| 15 | `diperbarui_pada` / `dibuat_pada` | DATETIME | Otomatis sistem | Dicatat server (zona waktu **[TBD]**, rekomendasi WIB/UTC+7). | PDF §10 |
| 16 | `dibuat_oleh` / `diperbarui_oleh` | FK → `PENGGUNA` | Otomatis sistem | Dari sesi aktif. | PDF §6.1 (pencatatan aktivitas) |
| 17 | `status_kelengkapan` (penanda data belum lengkap/perlu diperiksa) | ENUM/flag | Otomatis sistem | Dihitung dari kelengkapan atribut (FR-VAL-007); aturan kelengkapan **[TBD]**. | PDF §7.1, §7.2, §10 |
| 18 | `dihapus_pada` (soft-delete) | DATETIME, NULL | Otomatis sistem | NULL = aktif. | **[ASUMSI]** |
| 19 | `versi` (kontrol konkurensi) | INT | Otomatis sistem | Digunakan untuk deteksi konflik penyuntingan bersamaan. | **[ASUMSI]** |

> [!NOTE]
> Atribut yang **tidak** disebut PDF §4.3 (kode aset, catatan GI, sumber_geometri, versi, dst.) adalah tambahan teknis penulis PRD dan berlabel [ASUMSI]/[USULAN]; keberadaannya wajib divalidasi bersama PLN (PDF §12: "Format dan atribut resmi … Transmisi").

## 6. Daftar Business Rule Modul (BR-6xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-601 | Geometri jalur harus **geometri jalur sebenarnya**; **tidak boleh** garis perkiraan lurus antarkota/antar-GI. | **[TERKONFIRMASI]** | PDF §4 catatan, §10 |
| BR-602 | `nama_jalur` (nama/identitas jalur) wajib diisi. | **[ASUMSI]** (PDF §4.3 mendaftarkannya tanpa "jika tersedia") | PDF §4.3 |
| BR-603 | GI asal dan GI tujuan bersifat opsional ("jika tersedia"). | **[TERKONFIRMASI]** | PDF §4.3 |
| BR-604 | GI asal **tidak boleh sama** dengan GI tujuan. | **[ASUMSI]** | — |
| BR-605 | Nilai tegangan dipilih dari `KATEGORI_TEGANGAN` dan status dari `STATUS_ASET` (dikelola Admin); tidak ada input teks bebas. | **[USULAN]** | PDF §8 (kelompok "Kategori data"), §4.3 |
| BR-606 | `jumlah_sirkit` harus bilangan bulat positif. | **[ASUMSI]** | PDF §4.3 (atribut) |
| BR-607 | Panjang jalur: apakah diinput manual atau dihitung otomatis dari geometri = **[TBD]**. Rekomendasi: hitung otomatis (satuan km); tampilkan **peringatan** (bukan error) bila selisih dengan input manual melebihi toleransi **[TBD]**. | **[TBD]** | PDF §4.3 |
| BR-608 | Sumber geometri harus dapat diverifikasi dan dicatat. | **[TERKONFIRMASI]** | PDF §4 catatan, §10 |
| BR-609 | Data geometri yang boleh dipakai (sumber/lisensi/format) **belum ditetapkan**; menunggu konfirmasi PLN. | **[TBD]** | PDF §12 |
| BR-610 | Semua role dapat melihat Transmisi; Viewer hanya atribut/dokumen yang diizinkan. | **[TERKONFIRMASI]** (rincian izin **[TBD]**) | PDF §9, §12 |
| BR-611 | Tambah/ubah (termasuk geometri) hanya Admin dan Petugas (Petugas "sesuai tugas"). | **[TERKONFIRMASI]** (mekanisme penugasan **[TBD]**) | PDF §3.2, §9 |
| BR-612 | Hapus permanen: Admin terbatas; Petugas tidak disarankan (sistem menolak); Viewer tidak. | **[TERKONFIRMASI]** | PDF §9 |
| BR-613 | Penghapusan default berupa **soft-delete** (data disembunyikan, dapat dipulihkan); hapus fisik hanya oleh Admin. | **[ASUMSI]** | PDF §9 ("terbatas") |
| BR-614 | Perubahan data oleh Petugas apakah memerlukan persetujuan Admin belum ditetapkan; selama TBD, perubahan langsung tersimpan (dengan audit log). | **[TBD]** | PDF §6.2, §11.2, §12; FR-VAL-008 |
| BR-615 | Setiap simpan (tambah/ubah/hapus/pemulihan) mencatat audit log: pengguna, waktu, aksi, objek. | **[USULAN]** (PDF §6.1 menyebut sistem mencatat aktivitas; riwayat lengkap §11.2) | PDF §6.1, §7, §11.2; FR-AUD-001 |
| BR-616 | Setiap simpan mencatat sumber data dan waktu pembaruan. | **[TERKONFIRMASI]** | PDF §10; FR-VAL-005 |
| BR-617 | Duplikasi diperiksa sebelum simpan. Kunci duplikasi: nama jalur sama (normalisasi huruf besar/kecil & spasi) dan/atau pasangan GI asal–GI tujuan yang sama **[ASUMSI]**; bila `kode_aset` ada, wajib unik. Perilaku (blokir vs peringatan) **[TBD]**; rekomendasi: kode_aset blokir, nama/pasangan GI peringatan. | **[TERKONFIRMASI]** pemeriksaan duplikasi; kunci **[ASUMSI]** | PDF §10; FR-VAL-004 |
| BR-618 | Data belum lengkap diberi penanda dan tampil pada dashboard Admin/Petugas. Daftar atribut "lengkap" **[TBD]**. | **[USULAN]** | PDF §7.1, §7.2, §10; FR-VAL-007 |
| BR-619 | Dokumen/atribut yang tidak boleh dipublikasikan dibatasi aksesnya (default tersembunyi untuk Viewer sampai ditetapkan). | **[TERKONFIRMASI]** pembatasan; default **[ASUMSI]** | PDF §10, §12; FR-VAL-006 |
| BR-620 | Viewer tidak melihat tombol/menu tambah, ubah, atau hapus; akses langsung via URL ditolak server. | **[TERKONFIRMASI]** | PDF §3.3, §7.3, §9 |
| BR-621 | Bila titik ujung garis berjarak lebih dari toleransi **[TBD]** dari titik GI asal/tujuan, tampilkan **peringatan** (bukan error). | **[ASUMSI]** | PDF §10 ("jalur mengikuti geometri yang sesuai") |
| BR-622 | Geometri berformat GeoJSON, koordinat `[longitude, latitude]` dalam WGS84 (EPSG:4326). | GeoJSON **[TERKONFIRMASI]** (PDF §2); `[lng,lat]`/WGS84 **[ASUMSI]** | PDF §2 |
| BR-623 | Metode input geometri: unggah berkas GeoJSON dan/atau gambar/edit vertex pada peta Leaflet; pilihan final **[TBD]**. Rekomendasi: unggah GeoJSON dengan pratinjau + penyuntingan. | **[USULAN]**/**[TBD]** | PDF §2 (Leaflet, GeoJSON), §3.2 |
| BR-624 | Bila GI asal/tujuan tidak tercatat di sistem: perilaku **[TBD]**. Rekomendasi: kolom GI boleh kosong dan diberi catatan teks. | **[TBD]** | PDF §4.3 ("jika tersedia") |
| BR-625 | Transmisi tanpa geometri tetap tersimpan dan tampil di daftar (diberi penanda "geometri belum ada"), tetapi **tidak ditampilkan pada layer peta**. | **[ASUMSI]** | PDF §4.3 (geometri "untuk ditampilkan pada peta") |
| BR-626 | Daftar memakai paginasi; ukuran halaman default **[TBD]**. Pencarian mencakup nama jalur, GI asal, GI tujuan. | **[TBD]** ukuran; fitur **[USULAN]** | PDF §5 |
| BR-627 | Penyuntingan bersamaan dicegah dengan pemeriksaan versi: simpan ditolak bila data telah berubah sejak dibuka. | **[ASUMSI]** | — |
| BR-628 | Pembaruan geometri tidak mengubah data historis tanpa jejak: nilai lama dicatat dalam audit log (minimal ringkasan; riwayat lengkap = FR-AUD-003 P2). | **[ASUMSI]** | PDF §11.2 |

## 7. Pertanyaan Terbuka Modul (untuk dikonfirmasi ke PLN, PDF §12)

| Kode lokal | Pertanyaan | Dampak | Rekomendasi sementara |
|---|---|---|---|
| TBD-TRM-01 | Format & atribut resmi Transmisi (apakah ada kode aset/ID jalur resmi, tegangan sebagai nilai tetap, dll.). | Skema, FR-TRM-003/004 | Gunakan atribut PDF §4.3 + kode_aset opsional. |
| TBD-TRM-02 | Data geometri jalur apa yang boleh dipakai & dari mana (sumber, format, lisensi, akurasi). | FR-TRM-005, BR-609 | Terima berkas GeoJSON dari PLN dengan sumber tercatat. |
| TBD-TRM-03 | Panjang jalur: input manual atau otomatis; toleransi selisih. | BR-607 | Hitung otomatis (km), peringatan bila selisih > toleransi. |
| TBD-TRM-04 | Perilaku bila GI asal/tujuan tidak tercatat di sistem. | FR-TRM-008, BR-624 | Boleh kosong + catatan teks. |
| TBD-TRM-05 | Atribut/dokumen Transmisi yang boleh dilihat Viewer. | FR-TRM-002/007, FR-VAL-006 | Default sembunyikan dokumen; tampilkan atribut dasar. |
| TBD-TRM-06 | Apakah perubahan Petugas memerlukan persetujuan Admin. | BR-614, FR-VAL-008 | Tanpa persetujuan di MVP; audit log aktif. |
| TBD-TRM-07 | Metode input geometri final (unggah/gambar/keduanya), batas ukuran berkas, toleransi penyederhanaan. | FR-TRM-005 | Unggah GeoJSON + pratinjau + edit vertex. |
| TBD-TRM-08 | Ukuran halaman daftar; kolom default; bahasa/format satuan. | FR-TRM-001 | Ditetapkan saat desain UI. |
| TBD-TRM-09 | Definisi "hapus terbatas" Admin dan kebijakan retensi soft-delete. | FR-TRM-006 | Soft-delete oleh Admin, hapus fisik dengan konfirmasi ganda. |
| TBD-TRM-10 | Daftar nilai kategori tegangan dan status aset. | FR-CFG-004 | Dikelola Admin; tidak dikarang di PRD. |
| TBD-TRM-11 | Mekanisme penugasan Petugas ("sesuai tugas"). | FR-USR-006 | Tanpa pembatasan penugasan sampai ditetapkan, atau per kabupaten/kota. |

Kode lokal ini dipetakan ke ID `OQ-nnn` pada dokumen pertanyaan terbuka konsolidasi.

## 8. Diagram Rujukan Modul

| Diagram | Relevansi |
|---|---|
| [fc-02 Kelola data infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) | Alur umum tambah/ubah/hapus data infrastruktur. |
| [fc-03 Validasi data](../11-diagrams/flowchart/fc-03-validasi-data.md) | Pemeriksaan sebelum simpan. |
| [fc-04 Tampil peta & detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) | Pratinjau jalur/detail. |
| [activity-01 Input geometri transmisi](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.md) | Alur input geometri. |
| [sequence-02 Simpan data](../11-diagrams/uml-lain/sequence-02-simpan-data.md) | Urutan interaksi simpan. |
| [state-01 Status aset](../11-diagrams/uml-lain/state-01-status-aset.md) | Status aset. |
| [state-02 Status verifikasi data](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) | Status kelengkapan/verifikasi. |
| [uc-02 Infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md) | Use case pengelolaan infrastruktur. |
| [erd-01 Utama](../11-diagrams/erd/erd-01-utama.md) | Entitas TRANSMISI & relasi. |
| [class-01 Domain](../11-diagrams/uml-lain/class-01-domain.md) | Model domain. |

---

# 9. Spesifikasi Persyaratan Fungsional

---

## FR-TRM-001 — Daftar, Pencarian, Filter, dan Urut Transmisi

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-001 |
| **Nama** | Daftar, pencarian, filter, urut Transmisi |
| **Prioritas** | P0 |

**Deskripsi.** Halaman "Transmisi" menampilkan tabel semua jalur transmisi aktif dengan paginasi, kotak pencarian, filter, dan pengurutan kolom, sesuai fungsi halaman Transmisi "Daftar, pencarian, detail, dan pengelolaan jalur transmisi" (PDF §5).

**Tujuan bisnis.** Pengguna dapat cepat menemukan jalur transmisi dan memahami persebarannya (PDF §1: "menemukan informasi aset").

**Peran pengguna.** Admin, Petugas, Viewer (Viewer sesuai izin — PDF §9). Tombol pengelolaan hanya tampil untuk Admin/Petugas (PDF §7.3).

**Prasyarat.**
- Pengguna sudah terautentikasi (FR-AUTH-002) atau sesuai kebijakan akses Viewer (FR-AUTH-005, **[TBD]**).
- Role pengguna memiliki izin "lihat" (FR-AUTH-004).

**Pemicu.** Pengguna membuka menu **Transmisi**, mengubah kata kunci/filter/urutan, atau berpindah halaman.

**Alur utama.**
1. Pengguna memilih menu **Transmisi**.
2. Sistem memverifikasi sesi dan role (FR-AUTH-004).
3. Sistem mengambil data Transmisi aktif (tidak ber-`dihapus_pada`) dengan urutan default **[TBD]** (rekomendasi: nama jalur A–Z) dan ukuran halaman default **[TBD]**.
4. Sistem menampilkan tabel dengan kolom: nama jalur, GI asal, GI tujuan, tegangan, panjang (km), jumlah sirkit, status, penanda kelengkapan, penanda geometri (ada/belum), waktu pembaruan **[USULAN]**; kolom final **[TBD]**.
5. Pengguna mengetik kata kunci pada pencarian (nama jalur, nama GI asal, nama GI tujuan — BR-626).
6. Pengguna memilih filter: tegangan, status, GI asal, GI tujuan (nilai dari master data).
7. Pengguna mengklik header kolom untuk mengurutkan naik/turun.
8. Sistem memperbarui tabel sesuai kriteria dan menampilkan jumlah hasil.
9. Pengguna mengklik baris untuk membuka detail (FR-TRM-002), atau mengklik tombol **Tambah** (Admin/Petugas, FR-TRM-003).

**Alur alternatif.**
- A1. Kombinasi pencarian + filter + urut diterapkan bersamaan (logika AND antar-filter).
- A2. Pengguna menekan **Reset filter** → semua kriteria dihapus, kembali ke default.
- A3. Pengguna berpindah halaman → kriteria pencarian/filter/urut dipertahankan.
- A4. Admin memilih tampilan "termasuk yang dihapus" untuk pemulihan **[ASUMSI]** (hanya Admin; terkait FR-TRM-006).
- A5. Pengguna memilih tampilan peta ringkas dari daftar (pintasan ke FR-MAP-005) **[USULAN]**.

**Perilaku sistem yang diharapkan.**
- Data dimuat dari sisi server dengan paginasi; hanya halaman aktif yang dikirim.
- Filter pilihan diisi dari `KATEGORI_TEGANGAN`, `STATUS_ASET`, dan `GARDU_INDUK`.
- Baris dengan data belum lengkap diberi penanda visual (FR-VAL-007).
- Untuk Viewer, kolom/atribut yang tidak diizinkan tidak dikirim dalam respons (bukan sekadar disembunyikan di tampilan) (FR-VAL-006).
- Pencarian tidak peka huruf besar/kecil dan mengabaikan spasi berlebih **[ASUMSI]**.

**Input.** Kata kunci (teks), filter tegangan (pilihan), status (pilihan), GI asal (pilihan), GI tujuan (pilihan), kolom & arah urut, nomor halaman, ukuran halaman (bila dapat diubah **[TBD]**).

**Output.** Tabel hasil terpaginasi, jumlah total hasil, penanda kelengkapan; tombol aksi sesuai role.

**Aturan validasi.**
- Kata kunci: panjang maksimum **[TBD]**; karakter khusus di-*escape* (cegah injeksi).
- Nilai filter harus ada pada master data; nilai tak dikenal diabaikan dan pengguna diberi pesan.
- Nomor halaman bilangan bulat ≥ 1; di luar rentang → halaman terakhir yang valid.
- Kolom urut hanya dari daftar kolom yang diizinkan (*whitelist*).

**Aturan bisnis.** BR-610, BR-619, BR-620, BR-625, BR-626; BR-618 (penanda).

**Penanganan error.**
- Kegagalan basis data/server → pesan "Data transmisi tidak dapat dimuat. Coba lagi." + tombol **Muat ulang**; detail teknis hanya di log server.
- Sesi berakhir → arahkan ke login dengan tujuan kembali ke halaman ini (FR-AUTH-003).
- Role tidak berhak → HTTP 403 + halaman "Akses ditolak" (FR-AUTH-004).

**Empty state.**
- Belum ada data Transmisi: "Belum ada data jalur transmisi." + (Admin/Petugas) tombol **Tambah Transmisi**; Viewer hanya pesan informatif tanpa tombol.
- Hasil pencarian/filter kosong: "Tidak ada jalur yang cocok dengan kriteria." + tombol **Reset filter**.

**Loading state.** Indikator *skeleton*/spinner pada tabel; kontrol pencarian/filter dinonaktifkan sementara; target waktu muat **[TBD]** (lihat NFR kinerja).

**Success state.** Tabel tampil dengan data sesuai kriteria; jumlah hasil dan halaman aktif ditampilkan.

**Failure state.** Tabel menampilkan pesan galat inline dengan opsi muat ulang; kriteria pencarian tetap terisi agar pengguna tidak mengulang.

**Edge case.**
- Nama jalur sangat panjang → dipotong dengan elipsis dan *tooltip* penuh.
- GI asal/tujuan yang telah dihapus (soft-delete) masih dirujuk → tampil sebagai "(GI dihapus)" **[ASUMSI]**.
- GI asal/tujuan kosong → tampil "—".
- Ratusan/ribuan baris → tetap menggunakan paginasi; jumlah maksimum yang diuji = **[TBD]**.
- Dua pengguna mengubah data saat daftar terbuka → daftar menampilkan data pada saat dimuat; segarkan manual.
- Karakter Unicode/tanda baca pada nama jalur (mis. "–", "/", tanda kutip) dapat dicari.

**Dependensi.** FR-AUTH-002, FR-AUTH-004, FR-AUTH-005, FR-CFG-004, FR-TRM-002, FR-TRM-008, FR-VAL-006, FR-VAL-007, FR-MAP-005.

**Sumber PDF.** §1, §4.3, §5, §7.3, §9.

**Diagram terkait.** [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md); [fc-04-tampil-peta-detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md); [erd-01-utama](../11-diagrams/erd/erd-01-utama.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-001-1 (daftar & role).**
  *Given* pengguna ber-role Admin/Petugas/Viewer yang berhak melihat, dan terdapat data Transmisi aktif,
  *When* pengguna membuka menu Transmisi,
  *Then* sistem menampilkan tabel terpaginasi berisi hanya Transmisi aktif dengan kolom yang diizinkan untuk role tersebut; tombol Tambah/Ubah/Hapus muncul untuk Admin dan Petugas dan **tidak** muncul pada Viewer.
- **AC-TRM-001-2 (pencarian).**
  *Given* terdapat jalur dengan nama "X", GI asal "A", GI tujuan "B",
  *When* pengguna mengetik "X", "A", atau "B" (tanpa memperhatikan huruf besar/kecil) pada kotak pencarian,
  *Then* jalur tersebut muncul pada hasil, dan jumlah hasil yang ditampilkan sama dengan jumlah baris yang cocok.
- **AC-TRM-001-3 (filter).**
  *Given* data memiliki beberapa tegangan dan status,
  *When* pengguna memilih satu tegangan dan satu status,
  *Then* hanya baris yang memenuhi **kedua** kriteria yang tampil; nilai tegangan/status pada pilihan filter berasal dari master data FR-CFG-004.
- **AC-TRM-001-4 (urut & paginasi).**
  *Given* jumlah data melebihi ukuran halaman (**TBD**),
  *When* pengguna mengklik header kolom "Nama jalur" dua kali lalu pindah ke halaman 2,
  *Then* data terurut menurun berdasarkan nama pada semua halaman dan kriteria pencarian/filter tetap dipertahankan.
- **AC-TRM-001-5 (empty).**
  *Given* tidak ada Transmisi yang cocok dengan kriteria,
  *When* hasil dimuat,
  *Then* sistem menampilkan pesan "Tidak ada jalur yang cocok…" dan tombol Reset filter; tidak ada galat.
- **AC-TRM-001-6 (pembatasan atribut Viewer).**
  *Given* atribut tertentu ditandai tidak boleh dipublikasikan (FR-VAL-006),
  *When* Viewer memuat daftar,
  *Then* respons server untuk Viewer tidak memuat atribut tersebut (diverifikasi pada payload respons, bukan hanya tampilan).
- **AC-TRM-001-7 (akses tanpa sesi).**
  *Given* sesi pengguna telah berakhir,
  *When* pengguna memuat halaman Transmisi,
  *Then* sistem mengarahkan ke halaman login dan setelah login sukses mengembalikan ke halaman Transmisi.

---

## FR-TRM-002 — Detail Transmisi

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-002 |
| **Nama** | Detail Transmisi |
| **Prioritas** | P0 |

**Deskripsi.** Halaman/panel detail satu jalur transmisi yang menampilkan seluruh atribut yang diizinkan, **pratinjau peta jalur** (garis pada peta Leaflet dengan peta dasar OpenStreetMap), GI asal/tujuan, dokumentasi pendukung, sumber & waktu pembaruan, serta riwayat ringkas. Admin/Petugas melihat tombol kelola; Viewer tidak.

**Tujuan bisnis.** Pengguna memahami informasi lengkap sebuah jalur transmisi dan lokasinya (PDF §1, §6.3: "Viewer memilih objek untuk melihat detail").

**Peran pengguna.** Admin, Petugas, Viewer (sesuai izin).

**Prasyarat.**
- Transmisi dengan ID tersebut ada dan aktif (atau pengguna Admin untuk data dihapus **[ASUMSI]**).
- Pengguna berhak lihat (FR-AUTH-004).

**Pemicu.** Klik baris daftar (FR-TRM-001), klik objek garis pada peta lalu "Lihat detail" (FR-MAP-006), atau akses URL detail.

**Alur utama.**
1. Pengguna memilih sebuah jalur.
2. Sistem memeriksa sesi, role, dan keberadaan data.
3. Sistem memuat atribut dengan menerapkan aturan visibilitas per role (FR-VAL-006).
4. Sistem menampilkan: nama/identitas, GI asal & GI tujuan (tautan ke detail GI bila diizinkan), tegangan, panjang jalur, jumlah sirkit, status, sumber data, waktu pembaruan, penanda kelengkapan.
5. Sistem merender pratinjau peta: garis jalur dari geometri, *zoom* otomatis menyesuaikan batas (*fit bounds*), serta penanda titik GI asal/tujuan bila koordinat tersedia.
6. Sistem menampilkan daftar dokumentasi pendukung yang diizinkan (FR-TRM-007).
7. Admin/Petugas melihat tombol **Ubah**, **Ubah geometri**, **Hapus** (sesuai BR-611/BR-612); Viewer tidak melihat tombol apa pun (BR-620).
8. Pengguna dapat kembali ke daftar tanpa kehilangan kriteria filter.

**Alur alternatif.**
- A1. Geometri belum ada → panel peta menampilkan "Geometri jalur belum tersedia" (BR-625); GI asal/tujuan tetap ditandai bila ada koordinatnya.
- A2. Pengguna mengklik GI asal/tujuan → membuka detail GI (FR-GI-002) bila berhak.
- A3. Pengguna mengklik **Lihat di peta penuh** → membuka peta WebGIS terfokus pada jalur (FR-MAP-005) **[USULAN]**.
- A4. Admin membuka detail data yang telah dihapus → ditampilkan dengan label "Dihapus" dan opsi pulihkan (FR-TRM-006).

**Perilaku sistem yang diharapkan.**
- Atribut kosong ditampilkan "—" (bukan "null"/kosong ambigu).
- Atribut yang tidak diizinkan untuk Viewer **tidak dikirim** dari server.
- Pratinjau peta memakai geometri persis seperti tersimpan (tidak disederhanakan menjadi garis lurus).
- Panjang jalur ditampilkan dengan satuan "km" **[ASUMSI]**.
- Untuk jalur MultiLineString, seluruh segmen dirender.

**Input.** ID Transmisi (parameter URL/pilihan).

**Output.** Halaman detail (atribut, pratinjau peta, dokumen, metadata), tombol aksi sesuai role.

**Aturan validasi.** ID harus bilangan bulat positif yang ada; ID tak valid → 404.

**Aturan bisnis.** BR-601, BR-608, BR-610, BR-616, BR-618, BR-619, BR-620, BR-621, BR-625.

**Penanganan error.**
- ID tidak ditemukan/sudah dihapus (bagi non-Admin) → halaman 404 "Data transmisi tidak ditemukan" + tautan ke daftar.
- Tidak berhak → 403.
- Geometri rusak/tidak dapat dirender → panel peta menampilkan "Geometri tidak dapat ditampilkan"; atribut lain tetap tampil; kejadian dicatat di log server.
- Tile OpenStreetMap gagal dimuat → atribut tetap tampil, peta menampilkan pesan dan garis tetap digambar di atas latar kosong **[ASUMSI]**.

**Empty state.** Dokumentasi: "Belum ada dokumen pendukung." Geometri: "Geometri jalur belum tersedia." GI: "—".

**Loading state.** *Skeleton* untuk blok atribut; peta menampilkan spinner sampai geometri dan tile dasar termuat; tombol aksi dinonaktifkan sampai data termuat.

**Success state.** Seluruh blok (atribut, peta, dokumen, metadata) tampil sesuai role.

**Failure state.** Blok yang gagal menampilkan pesan galat lokal dengan opsi coba lagi tanpa memuat ulang seluruh halaman.

**Edge case.**
- Viewer membuka detail objek yang atributnya sebagian dibatasi → hanya atribut izin yang tampil, tanpa petunjuk isi atribut tersembunyi.
- Jalur sangat panjang/kompleks (banyak titik) → rendering tetap responsif; batas jumlah titik = **[TBD]**.
- Jalur melintasi garis bujur 180° — tidak relevan untuk Aceh; diabaikan.
- GI asal = GI tujuan akibat data lama → ditampilkan dengan penanda "perlu diperiksa" (FR-VAL-007).
- Ujung garis jauh dari titik GI → tampil lencana peringatan (BR-621).
- Data diubah pengguna lain saat dibuka → data diperbarui pada pemuatan berikutnya.

**Dependensi.** FR-TRM-001, FR-TRM-005, FR-TRM-007, FR-TRM-008, FR-MAP-001, FR-MAP-005, FR-MAP-006, FR-GI-002, FR-VAL-006, FR-VAL-007, FR-AUTH-004.

**Sumber PDF.** §1, §2, §4.3, §5, §6.3, §9.

**Diagram terkait.** [fc-04-tampil-peta-detail](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md); [erd-01-utama](../11-diagrams/erd/erd-01-utama.md); [state-01-status-aset](../11-diagrams/uml-lain/state-01-status-aset.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-002-1 (atribut & peta).**
  *Given* Transmisi aktif dengan atribut dan geometri tersimpan,
  *When* pengguna berhak membuka detailnya,
  *Then* sistem menampilkan semua atribut yang diizinkan, GI asal/tujuan, sumber data, waktu pembaruan, dan pratinjau peta berisi garis jalur yang sesuai dengan geometri tersimpan serta ter-*fit* ke batas jalur.
- **AC-TRM-002-2 (Viewer baca-saja).**
  *Given* pengguna ber-role Viewer,
  *When* membuka detail,
  *Then* tidak ada tombol Ubah/Hapus/Ubah geometri; pengiriman permintaan ubah/hapus secara langsung ke server mengembalikan penolakan 403 dan data tidak berubah.
- **AC-TRM-002-3 (atribut kosong).**
  *Given* Transmisi tanpa GI asal, tegangan, dan geometri,
  *When* detail dibuka,
  *Then* atribut kosong tampil "—", panel peta menampilkan "Geometri jalur belum tersedia", dan tidak terjadi galat.
- **AC-TRM-002-4 (ID tidak valid).**
  *Given* ID yang tidak ada,
  *When* URL detail diakses,
  *Then* sistem menampilkan halaman 404 dengan tautan kembali ke daftar.
- **AC-TRM-002-5 (visibilitas).**
  *Given* dokumen dan atribut tertentu ditandai tidak boleh dilihat Viewer,
  *When* Viewer membuka detail,
  *Then* dokumen dan atribut tersebut tidak ada dalam respons server maupun tampilan.
- **AC-TRM-002-6 (peringatan jauh dari GI).**
  *Given* ujung garis berjarak melebihi toleransi (**TBD**) dari titik GI asal,
  *When* Admin/Petugas membuka detail,
  *Then* tampil peringatan non-blokir "Ujung jalur jauh dari titik GI asal" dan data tetap dapat dilihat.

---

## FR-TRM-003 — Tambah Transmisi (Atribut)

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-003 |
| **Nama** | Tambah Transmisi (atribut) |
| **Prioritas** | P0 |

**Deskripsi.** Formulir untuk menambahkan jalur transmisi baru dengan atribut sesuai PDF §4.3 (identitas jalur, GI asal & tujuan, tegangan, panjang, jumlah sirkit, status, sumber data). Geometri jalur dimasukkan melalui FR-TRM-005 (dapat pada langkah yang sama atau menyusul); dokumentasi melalui FR-TRM-007.

**Tujuan bisnis.** Menambah data infrastruktur secara terstruktur dengan validasi dan jejak aktivitas (PDF §6.1, §6.2, §10).

**Peran pengguna.** Admin; Petugas (sesuai tugas, **[TBD]** FR-USR-006). Viewer tidak.

**Prasyarat.**
- Pengguna login dengan role Admin/Petugas yang berhak (FR-AUTH-004).
- Master data `KATEGORI_TEGANGAN`, `STATUS_ASET` sudah terisi (FR-CFG-004); data GI tersedia untuk relasi (FR-GI).

**Pemicu.** Klik tombol **Tambah Transmisi** pada daftar (FR-TRM-001), atau akses cepat dashboard (FR-DASH-004).

**Alur utama.**
1. Pengguna menekan **Tambah Transmisi**.
2. Sistem memeriksa hak tambah; menampilkan formulir kosong.
3. Pengguna mengisi **nama/identitas jalur** (wajib) dan atribut opsional: GI asal, GI tujuan (FR-TRM-008), tegangan, panjang, jumlah sirkit, status, kode aset.
4. Pengguna mengisi **sumber data** (wajib).
5. Pengguna (opsional pada langkah ini) menambah geometri (FR-TRM-005) dan dokumen (FR-TRM-007).
6. Pengguna menekan **Simpan**.
7. Sistem menjalankan validasi format/kelengkapan (FR-VAL-001), geometri bila ada (FR-VAL-003), dan duplikasi (FR-VAL-004).
8. Bila lolos, sistem menyimpan, mengisi `dibuat_oleh`, `dibuat_pada`, sumber & waktu (FR-VAL-005), menghitung penanda kelengkapan (FR-VAL-007), dan mencatat audit log (FR-AUD-001).
9. Sistem menampilkan pesan sukses dan mengarahkan ke detail (FR-TRM-002).

**Alur alternatif.**
- A1. Validasi gagal → formulir tidak tersimpan; kesalahan ditampilkan per field; isian dipertahankan.
- A2. Duplikasi terdeteksi → sistem menampilkan data yang mirip; perilaku (blokir/izinkan dengan konfirmasi) **[TBD]** (BR-617).
- A3. Pengguna menekan **Batal** → konfirmasi bila ada perubahan belum tersimpan; kembali ke daftar tanpa menyimpan.
- A4. **Simpan & tambah lagi** → setelah sukses, formulir kosong tampil kembali **[USULAN]**.
- A5. Data disimpan tanpa geometri → status "geometri belum ada" (BR-625) dan penanda belum lengkap.
- A6. Bila persetujuan Admin diberlakukan (**TBD**, BR-614): perubahan Petugas masuk status menunggu pemeriksaan (FR-VAL-008, P2).

**Perilaku sistem yang diharapkan.**
- Validasi dilakukan di sisi klien (umpan balik cepat) **dan** wajib di sisi server (otoritatif).
- Dropdown tegangan/status hanya berisi nilai aktif master data (BR-605).
- Pilihan GI asal tidak mencantumkan GI yang sama dengan GI tujuan (dan sebaliknya) atau menampilkan galat bila sama (BR-604).
- Tidak ada penyimpanan ganda saat tombol Simpan ditekan berulang (tombol dinonaktifkan selama proses; token anti-ganda **[ASUMSI]**).
- Token CSRF disertakan pada formulir **[ASUMSI]**.

**Input.** `nama_jalur`, `kode_aset` (opsional), `gi_asal_id`, `gi_tujuan_id`, `catatan_gi_*`, `tegangan_id`, `panjang_km`, `jumlah_sirkit`, `status_id`, `sumber_data`, geometri (opsional di langkah ini), dokumen (opsional).

**Output.** Record Transmisi baru; ID baru; pesan sukses; entri audit log.

**Aturan validasi.**
- `nama_jalur`: wajib, tidak kosong setelah *trim*, panjang maksimum **[TBD]**.
- `gi_asal_id`/`gi_tujuan_id`: bila diisi harus ada dan aktif; keduanya tidak boleh sama.
- `tegangan_id`/`status_id`: harus anggota master data.
- `panjang_km`: numerik, > 0, batas atas **[TBD]**; format desimal (pemisah) **[TBD]**.
- `jumlah_sirkit`: bilangan bulat ≥ 1.
- `sumber_data`: wajib.
- Duplikasi sesuai BR-617.

**Aturan bisnis.** BR-602, BR-603, BR-604, BR-605, BR-606, BR-607, BR-611, BR-614, BR-615, BR-616, BR-617, BR-618, BR-620, BR-624, BR-625, BR-627.

**Penanganan error.**
- Field wajib kosong: "Nama jalur wajib diisi." di bawah field; fokus ke field pertama yang salah.
- GI asal = GI tujuan: "GI asal dan GI tujuan tidak boleh sama."
- Angka tidak valid: "Jumlah sirkit harus bilangan bulat positif."
- Duplikasi: pesan menyebut data yang mirip dengan tautan ke detailnya.
- Kegagalan simpan (DB): tidak ada data parsial tersimpan (transaksi atomik); pesan "Data gagal disimpan. Coba lagi."; isian dipertahankan.
- Tidak berhak: 403, tidak ada perubahan.
- Sesi berakhir: simpan ditolak; pengguna diarahkan login; isian tidak hilang bila memungkinkan **[ASUMSI]**.

**Empty state.** Formulir awal: field kosong dengan placeholder; dropdown kosong → pesan "Belum ada kategori tegangan/status. Hubungi Admin." (FR-CFG-004); daftar GI kosong → "Belum ada Gardu Induk tercatat; GI dapat dikosongkan."

**Loading state.** Dropdown master data menampilkan "Memuat…"; tombol Simpan menampilkan spinner dan dinonaktifkan saat proses simpan.

**Success state.** Pesan "Transmisi berhasil ditambahkan" dan tampil halaman detail; entri baru muncul pada daftar dan (bila geometri ada) pada peta.

**Failure state.** Formulir tetap terbuka dengan pesan galat; tidak ada record atau audit log "sukses" tercatat (kegagalan dapat dicatat di log teknis).

**Edge case.**
- Nama berisi spasi di awal/akhir atau spasi ganda → dinormalisasi.
- Nama yang sama dengan jalur yang telah dihapus (soft-delete) → ditawarkan pemulihan **[ASUMSI]**.
- Dua petugas menambah jalur sama bersamaan → pemeriksaan duplikasi di server + batasan unik pada kode_aset.
- Unggahan geometri dilakukan pada langkah yang sama namun gagal validasi → atribut lain tetap dapat disimpan sebagai draf tanpa geometri **[USULAN]**, dengan pemberitahuan jelas.
- Petugas di luar penugasan (**TBD**) → ditolak.
- Mode pemeliharaan aktif (FR-CFG-006) → penyimpanan ditolak oleh Petugas **[ASUMSI]**.

**Dependensi.** FR-AUTH-004, FR-CFG-004, FR-GI-001, FR-TRM-005, FR-TRM-007, FR-TRM-008, FR-VAL-001, FR-VAL-003, FR-VAL-004, FR-VAL-005, FR-VAL-007, FR-VAL-008 (P2), FR-AUD-001, FR-USR-006.

**Sumber PDF.** §3.1, §3.2, §4.3, §6.1, §6.2, §9, §10.

**Diagram terkait.** [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md); [fc-03-validasi-data](../11-diagrams/flowchart/fc-03-validasi-data.md); [sequence-02-simpan-data](../11-diagrams/uml-lain/sequence-02-simpan-data.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md); [erd-01-utama](../11-diagrams/erd/erd-01-utama.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-003-1 (simpan valid).**
  *Given* Admin/Petugas berhak mengisi nama jalur dan sumber data yang valid (atribut opsional boleh kosong),
  *When* menekan Simpan,
  *Then* sistem membuat satu record baru, menampilkan pesan sukses, mengisi pembuat dan waktu pembaruan, dan menambahkan satu entri audit log berisi pengguna, waktu, aksi "tambah", dan ID Transmisi.
- **AC-TRM-003-2 (field wajib).**
  *Given* nama jalur dikosongkan,
  *When* menekan Simpan,
  *Then* tidak ada record dibuat, pesan "Nama jalur wajib diisi." tampil pada field, dan isian lain tetap terisi.
- **AC-TRM-003-3 (GI asal ≠ tujuan).**
  *Given* GI asal dan GI tujuan dipilih sama,
  *When* menekan Simpan,
  *Then* simpan ditolak dengan pesan kesalahan pada field GI dan tidak ada data tersimpan.
- **AC-TRM-003-4 (jumlah sirkit).**
  *Given* jumlah sirkit diisi "0", "-1", atau "1,5",
  *When* menekan Simpan,
  *Then* simpan ditolak dengan pesan "Jumlah sirkit harus bilangan bulat positif."; nilai "2" diterima.
- **AC-TRM-003-5 (kategori dari master).**
  *Given* nilai tegangan atau status di luar master data dikirim langsung ke server,
  *When* permintaan diproses,
  *Then* server menolak (validasi sisi server) dan tidak ada data tersimpan.
- **AC-TRM-003-6 (Viewer).**
  *Given* pengguna Viewer,
  *When* mengakses halaman/endpoint tambah Transmisi,
  *Then* tombol tidak ada dan server mengembalikan 403 tanpa membuat data.
- **AC-TRM-003-7 (duplikasi).**
  *Given* sudah ada jalur dengan nama yang sama (setelah normalisasi) dan/atau pasangan GI asal–tujuan yang sama,
  *When* pengguna menyimpan,
  *Then* sistem menampilkan peringatan/penolakan sesuai kebijakan yang ditetapkan (TBD) berisi tautan ke jalur yang mirip.
- **AC-TRM-003-8 (atomik).**
  *Given* simpan gagal akibat galat basis data,
  *When* proses berakhir,
  *Then* tidak ada record setengah jadi, tidak ada entri audit "tambah" sukses, dan pesan kegagalan tampil dengan isian dipertahankan.

---

## FR-TRM-004 — Ubah Atribut Transmisi

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-004 |
| **Nama** | Ubah atribut Transmisi |
| **Prioritas** | P0 |

**Deskripsi.** Formulir untuk memperbarui atribut non-geometri sebuah jalur (nama/identitas, GI asal/tujuan, tegangan, panjang, jumlah sirkit, status, sumber data). Perubahan geometri dilakukan melalui FR-TRM-005.

**Tujuan bisnis.** Menjaga data tetap mutakhir dan akurat (PDF §3.2 "memperbarui atribut", §10 sumber & waktu pembaruan).

**Peran pengguna.** Admin; Petugas (sesuai tugas). Viewer tidak.

**Prasyarat.** Transmisi ada & aktif; pengguna berhak ubah; hak "sesuai tugas" terpenuhi (**TBD**).

**Pemicu.** Klik **Ubah** pada detail (FR-TRM-002) atau pada baris daftar (FR-TRM-001).

**Alur utama.**
1. Pengguna menekan **Ubah**.
2. Sistem memeriksa hak ubah dan memuat formulir terisi nilai saat ini beserta `versi`.
3. Pengguna mengubah satu atau lebih atribut.
4. Pengguna memperbarui **sumber data** bila nilai berubah atau mengonfirmasi sumber yang sama.
5. Pengguna menekan **Simpan**.
6. Sistem memvalidasi (FR-VAL-001, FR-VAL-004) dan memeriksa konflik versi (BR-627).
7. Sistem menyimpan, memperbarui `diperbarui_oleh`/`diperbarui_pada`, menghitung ulang penanda kelengkapan, dan mencatat audit log berisi nilai sebelum & sesudah (minimal field yang berubah).
8. Sistem menampilkan pesan sukses dan kembali ke detail.

**Alur alternatif.**
- A1. Tidak ada perubahan → sistem menampilkan "Tidak ada perubahan" dan tidak menulis audit log.
- A2. Konflik versi (data diubah pengguna lain) → simpan ditolak; sistem menawarkan **Muat ulang data** atau melihat perbedaan **[USULAN]**.
- A3. Batal dengan perubahan belum tersimpan → konfirmasi.
- A4. Persetujuan Admin diberlakukan (TBD): perubahan Petugas menunggu pemeriksaan (FR-VAL-008).
- A5. Panjang jalur otomatis dari geometri: bidang panjang bersifat baca-saja bila kebijakan "otomatis" dipilih (BR-607).

**Perilaku sistem yang diharapkan.**
- Hanya field yang berubah yang diaudit.
- Perubahan GI asal/tujuan memicu pemeriksaan ulang peringatan jarak ujung garis (BR-621) bila geometri ada.
- Perubahan status aset mengikuti daftar status yang berlaku (state-01); transisi yang diperbolehkan **[TBD]**.
- Validasi sisi server wajib.

**Input.** ID Transmisi, nilai atribut baru, `versi`, `sumber_data`.

**Output.** Record terbarui; pesan sukses; entri audit log.

**Aturan validasi.** Sama dengan FR-TRM-003; ditambah: `versi` harus sama dengan versi saat ini; nama yang diubah menjadi duplikat diperiksa (BR-617) dengan mengecualikan record itu sendiri.

**Aturan bisnis.** BR-602 s.d. BR-607, BR-611, BR-614, BR-615, BR-616, BR-617, BR-618, BR-620, BR-621, BR-624, BR-627, BR-628.

**Penanganan error.**
- Validasi: pesan per field (seperti FR-TRM-003).
- Konflik versi: "Data telah diubah oleh pengguna lain. Muat ulang untuk melihat perubahan terbaru."
- Data sudah dihapus saat diedit: "Data transmisi sudah tidak tersedia."
- Tidak berhak: 403.
- Kegagalan DB: perubahan dibatalkan (rollback); data lama utuh.

**Empty state.** Tidak berlaku untuk formulir; atribut opsional kosong ditampilkan sebagai field kosong siap diisi.

**Loading state.** Formulir menampilkan *skeleton* sampai data termuat; tombol Simpan nonaktif selama menyimpan.

**Success state.** "Perubahan berhasil disimpan"; detail menampilkan nilai baru dan waktu pembaruan baru.

**Failure state.** Formulir tetap terbuka dengan nilai yang diketik pengguna; data tersimpan tidak berubah.

**Edge case.**
- Mengosongkan atribut opsional yang sebelumnya terisi → diperbolehkan; penanda belum lengkap diperbarui; audit mencatat nilai lama.
- Mengosongkan `nama_jalur` → ditolak.
- Mengganti status ke nilai yang dinonaktifkan di master data → ditolak; nilai lama yang nonaktif tetap tampil tetapi hanya dapat dipertahankan.
- Dua pengguna menyimpan hampir bersamaan → satu berhasil, yang lain menerima konflik versi.
- Perubahan hanya pada sumber data → tetap dicatat sebagai pembaruan.
- Petugas mengubah data di luar penugasan (TBD) → ditolak.

**Dependensi.** FR-TRM-002, FR-TRM-005, FR-TRM-008, FR-CFG-004, FR-VAL-001, FR-VAL-004, FR-VAL-005, FR-VAL-007, FR-VAL-008 (P2), FR-AUD-001, FR-USR-006.

**Sumber PDF.** §3.2, §4.3, §6.1, §6.2, §9, §10.

**Diagram terkait.** [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md); [fc-03-validasi-data](../11-diagrams/flowchart/fc-03-validasi-data.md); [sequence-02-simpan-data](../11-diagrams/uml-lain/sequence-02-simpan-data.md); [state-01-status-aset](../11-diagrams/uml-lain/state-01-status-aset.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-004-1 (ubah sukses).**
  *Given* Admin/Petugas berhak membuka formulir ubah jalur J,
  *When* mengubah jumlah sirkit menjadi nilai valid dan menyimpan,
  *Then* nilai baru tersimpan, waktu & pengguna pembaruan diperbarui, dan audit log mencatat satu entri "ubah" yang memuat nilai sebelum dan sesudah pada field jumlah sirkit.
- **AC-TRM-004-2 (validasi).**
  *Given* formulir ubah terbuka,
  *When* nama jalur dikosongkan atau GI asal dibuat sama dengan GI tujuan lalu disimpan,
  *Then* simpan ditolak dengan pesan per field dan data tersimpan tidak berubah.
- **AC-TRM-004-3 (konflik).**
  *Given* pengguna A dan B membuka formulir ubah jalur yang sama dan B telah menyimpan,
  *When* A menyimpan,
  *Then* simpan A ditolak dengan pesan konflik versi, data B tidak tertimpa.
- **AC-TRM-004-4 (tanpa perubahan).**
  *Given* pengguna tidak mengubah apa pun,
  *When* menekan Simpan,
  *Then* tidak ada entri audit log baru dan waktu pembaruan tidak berubah.
- **AC-TRM-004-5 (Viewer).**
  *Given* pengguna Viewer,
  *When* mengirim permintaan ubah langsung ke server,
  *Then* server mengembalikan 403 dan data tidak berubah.
- **AC-TRM-004-6 (kategori nonaktif).**
  *Given* status "S" telah dinonaktifkan di master data,
  *When* pengguna mencoba memilih "S" untuk jalur lain,
  *Then* nilai tidak tersedia pada dropdown dan server menolak bila dikirim langsung.

---

## FR-TRM-005 — Input dan Ubah Geometri Jalur (GeoJSON)

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-005 |
| **Nama** | Input & ubah geometri jalur (GeoJSON) |
| **Prioritas** | P0 |

**Deskripsi.** Fitur memasukkan dan mengubah geometri jalur transmisi (LineString/MultiLineString **[ASUMSI]**, GeoJSON, WGS84) agar jalur tampil sebagai garis pada peta. Metode input **[USULAN]**: (a) unggah berkas GeoJSON dan/atau (b) menggambar/mengedit *vertex* langsung pada peta Leaflet. Pilihan final **[TBD]**; **rekomendasi**: unggah GeoJSON dengan pratinjau dan penyuntingan vertex. Geometri **harus** merupakan jalur sebenarnya, **bukan** garis perkiraan antarkota (BR-601, **[TERKONFIRMASI]**).

**Tujuan bisnis.** Menyajikan jaringan transmisi Aceh yang akurat dan dapat diverifikasi pada peta (PDF §1, §4 catatan, §10 "memastikan jalur mengikuti geometri yang sesuai").

**Peran pengguna.** Admin; Petugas (sesuai tugas, PDF §3.2 "memperbarui … geometri"). Viewer tidak.

**Prasyarat.**
- Record Transmisi sudah ada, atau formulir tambah sedang berlangsung (FR-TRM-003).
- Pengguna berhak (BR-611).
- Sumber geometri tersedia dan dapat diverifikasi (BR-608); sumber/format data yang boleh dipakai ditetapkan PLN (**TBD**, BR-609).

**Pemicu.** Klik **Tambah/Ubah geometri** pada formulir tambah, formulir ubah, atau detail.

**Alur utama (metode unggah GeoJSON — rekomendasi).**
1. Pengguna menekan **Tambah/Ubah geometri**.
2. Sistem menampilkan panel geometri: area unggah berkas, peta Leaflet (OpenStreetMap), dan bidang **sumber geometri** (wajib).
3. Pengguna memilih berkas GeoJSON (ekstensi dan ukuran maksimum **[TBD]**).
4. Sistem membaca dan memvalidasi (FR-VAL-003): JSON valid; tipe LineString/MultiLineString (atau Feature/FeatureCollection berisi satu geometri tersebut **[ASUMSI]**); koordinat `[lng, lat]` numerik dalam rentang WGS84 dan sesuai cakupan wilayah yang masuk akal (cakupan Aceh sebagai peringatan **[ASUMSI]**); minimal 2 titik per garis; geometri tidak kosong.
5. Sistem menampilkan **pratinjau** garis pada peta dengan *fit bounds*, serta panjang terhitung (km) bila kebijakan otomatis (BR-607) dan titik GI asal/tujuan bila ada.
6. Sistem menampilkan peringatan (bukan error) bila ujung garis jauh dari titik GI (BR-621) atau selisih panjang melampaui toleransi (BR-607).
7. Pengguna dapat menyunting *vertex* (geser/tambah/hapus titik) pada pratinjau **[USULAN]**.
8. Pengguna mengisi/memeriksa **sumber geometri** dan menegaskan (kotak centang) bahwa geometri adalah jalur sebenarnya, bukan perkiraan antarkota **[USULAN]**.
9. Pengguna menekan **Simpan geometri**.
10. Sistem menyimpan geometri (atomik), memperbarui sumber & waktu (FR-VAL-005), menghitung ulang panjang/kelengkapan, mencatat audit log (FR-AUD-001).
11. Sistem menampilkan pesan sukses; layer Transmisi pada peta (FR-MAP-005) menampilkan jalur terbaru.

**Alur alternatif.**
- A1. **Metode gambar pada peta:** pengguna memilih alat gambar polyline, menambahkan titik dengan klik, menyelesaikan garis, lalu lanjut ke langkah 5.
- A2. **Ubah geometri yang ada:** geometri lama dimuat pada editor; pengguna dapat mengganti dengan unggahan baru (konfirmasi penimpaan) atau menyunting vertex; nilai lama dicatat di audit (BR-628).
- A3. **Validasi gagal:** pesan rinci (mis. "Berkas bukan JSON valid", "Tipe geometri Point tidak diizinkan", "Garis ke-2 hanya memiliki 1 titik", "Urutan koordinat diduga [lat,lng]"); geometri tidak disimpan.
- A4. **Hapus geometri:** Admin/Petugas berhak menghapus geometri (konfirmasi); Transmisi tetap ada tanpa geometri (BR-625).
- A5. **Berkas FeatureCollection berisi banyak fitur:** sistem meminta pengguna memilih satu fitur atau menggabungkan menjadi MultiLineString (perilaku **[TBD]**).
- A6. **Pembatalan:** pengguna menutup panel tanpa menyimpan → geometri tersimpan tidak berubah.
- A7. **Jalur terdeteksi garis lurus 2 titik antar-GI:** sistem menampilkan peringatan "Geometri hanya 2 titik; pastikan ini jalur sebenarnya, bukan garis perkiraan" **[ASUMSI]** (BR-601); apakah memblokir = **[TBD]**.

**Perilaku sistem yang diharapkan.**
- Validasi sisi server otoritatif; validasi klien hanya untuk umpan balik.
- Sistem **tidak** membuat atau menyimpulkan geometri otomatis (mis. menghubungkan GI asal–tujuan dengan garis lurus) — larangan BR-601.
- Berkas tidak dieksekusi; hanya di-*parse* sebagai data (mitigasi keamanan unggahan).
- Penyederhanaan geometri otomatis tidak dilakukan tanpa persetujuan pengguna; toleransi **[TBD]**.
- Koordinat disimpan dengan presisi minimum yang cukup (jumlah desimal **[TBD]**).
- Pratinjau dan peta menggunakan geometri yang sama sehingga tampilan konsisten.

**Input.** Berkas GeoJSON (atau titik-titik hasil gambar), `sumber_geometri`, penegasan keaslian jalur, opsi: konfirmasi timpa.

**Output.** Geometri tersimpan; pratinjau; panjang terhitung; peringatan (bila ada); audit log; layer peta ter-update.

**Aturan validasi (rinci pada FR-VAL-003).**
- Berkas harus JSON valid (UTF-8).
- Tipe: `LineString` atau `MultiLineString` (di dalam `Geometry`/`Feature`); tipe lain (Point, Polygon, GeometryCollection) → ditolak **[ASUMSI]**.
- Setiap garis memiliki ≥ 2 titik; koordinat numerik; tidak ada `NaN`/`null`.
- Urutan koordinat `[lng, lat]`; lng ∈ [−180, 180], lat ∈ [−90, 90]; bila seluruh koordinat tampak tertukar (mis. lat diduga di posisi pertama) → peringatan/penolakan **[ASUMSI]**.
- Geometri tidak kosong (`coordinates` tidak `[]`).
- Ukuran berkas maksimum, jumlah titik maksimum, toleransi — **[TBD]**.
- `sumber_geometri` wajib bila geometri disimpan.
- Titik koordinat berurutan duplikat dibersihkan/diperingatkan **[ASUMSI]**.

**Aturan bisnis.** BR-601, BR-608, BR-609, BR-611, BR-614, BR-615, BR-616, BR-621, BR-622, BR-623, BR-625, BR-627, BR-628, BR-607.

**Penanganan error.**
- Berkas tak terbaca/bukan JSON: "Berkas tidak dapat dibaca sebagai GeoJSON."
- Tipe tidak didukung / titik kurang / koordinat di luar rentang: pesan spesifik menunjuk bagian bermasalah (indeks garis/titik jika memungkinkan).
- Ukuran melebihi batas: "Ukuran berkas melebihi batas (**TBD**)."
- Sumber geometri kosong: "Sumber geometri wajib diisi."
- Gagal simpan: transaksi dibatalkan; geometri lama utuh.
- Konflik versi: lihat BR-627.
- Tidak berhak: 403.
- Tile peta gagal: pratinjau garis tetap digambar tanpa latar; pengguna dapat tetap menyimpan.

**Empty state.** Belum ada geometri: panel menampilkan area unggah kosong dan teks "Belum ada geometri jalur. Unggah berkas GeoJSON atau gambar jalur pada peta."

**Loading state.** Indikator "Memproses berkas…" saat *parse*/validasi; spinner pada peta; tombol Simpan nonaktif sampai validasi selesai.

**Success state.** "Geometri jalur berhasil disimpan"; pratinjau menampilkan jalur tersimpan; panjang dan penanda kelengkapan diperbarui.

**Failure state.** Pratinjau tidak ditampilkan (atau tampil sebagai non-tersimpan) disertai daftar kesalahan; tidak ada perubahan pada data tersimpan.

**Edge case.**
- Berkas besar dengan titik sangat banyak → perilaku sesuai batas **[TBD]**; sistem tidak boleh membekukan browser (pemrosesan bertahap/peringatan).
- MultiLineString dengan segmen terputus → diizinkan; segmen terlalu jauh dari yang lain memicu peringatan **[ASUMSI]**.
- Berkas berasal dari sistem koordinat proyeksi (mis. UTM) atau berisi `crs` non-WGS84 → ditolak/diperingatkan; konversi otomatis tidak dilakukan tanpa keputusan **[TBD]**.
- Titik dengan elevasi (koordinat ke-3) → elevasi diabaikan atau disimpan sesuai keputusan **[TBD]**.
- Geometri di luar wilayah Aceh → peringatan non-blokir **[ASUMSI]**.
- Penimpaan geometri oleh Petugas saat Admin sedang mengubah atribut → konflik versi (BR-627).
- Garis melintasi sangat jauh (kesalahan data) → peringatan panjang tidak wajar vs. panjang input manual (BR-607).
- Pengguna menyunting vertex lalu menutup tab → perubahan tidak tersimpan; konfirmasi *beforeunload* **[USULAN]**.
- Unggah berulang cepat → hanya permintaan terakhir diproses.

**Dependensi.** FR-TRM-002, FR-TRM-003, FR-TRM-004, FR-TRM-008, FR-VAL-003, FR-VAL-005, FR-VAL-007, FR-MAP-001, FR-MAP-005, FR-AUD-001, FR-AUTH-004.

**Sumber PDF.** §2 (Leaflet.js, GeoJSON, OpenStreetMap), §3.2, §4.3, §4 catatan, §10, §12.

**Diagram terkait.** [activity-01-input-geometri-transmisi](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.md); [fc-03-validasi-data](../11-diagrams/flowchart/fc-03-validasi-data.md); [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md); [sequence-02-simpan-data](../11-diagrams/uml-lain/sequence-02-simpan-data.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md); [erd-01-utama](../11-diagrams/erd/erd-01-utama.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-005-1 (unggah valid).**
  *Given* Admin/Petugas berhak mengunggah berkas GeoJSON berisi satu `LineString` dengan ≥ 2 titik berformat `[lng, lat]` WGS84 dan mengisi sumber geometri,
  *When* menekan Simpan geometri,
  *Then* geometri tersimpan, pratinjau dan layer peta menampilkan garis dengan jumlah titik yang sama dengan berkas, dan satu entri audit log "ubah geometri" tercatat.
- **AC-TRM-005-2 (JSON tidak valid).**
  *Given* berkas bukan JSON valid,
  *When* diunggah,
  *Then* sistem menolak dengan pesan "Berkas tidak dapat dibaca sebagai GeoJSON." dan geometri tersimpan tidak berubah.
- **AC-TRM-005-3 (tipe tidak didukung).**
  *Given* berkas berisi geometri tipe `Point` atau `Polygon`,
  *When* diunggah,
  *Then* ditolak dengan pesan yang menyebut tipe yang diizinkan (LineString/MultiLineString) dan tidak ada data berubah.
- **AC-TRM-005-4 (minimal titik).**
  *Given* berkas berisi LineString hanya 1 titik atau `coordinates` kosong,
  *When* diunggah,
  *Then* ditolak dengan pesan "Garis harus memiliki minimal 2 titik" dan tidak ada data berubah.
- **AC-TRM-005-5 (urutan koordinat).**
  *Given* koordinat tampak tertukar sehingga posisi pertama berada di luar rentang longitude/latitude yang sah atau berada di luar Aceh karena tertukar,
  *When* diunggah,
  *Then* sistem menampilkan penolakan atau peringatan jelas terkait urutan `[lng, lat]` sebelum simpan.
- **AC-TRM-005-6 (sumber wajib).**
  *Given* geometri valid tetapi sumber geometri kosong,
  *When* menekan Simpan geometri,
  *Then* simpan ditolak dengan pesan "Sumber geometri wajib diisi."
- **AC-TRM-005-7 (bukan garis perkiraan).**
  *Given* tidak ada fungsi pembuatan geometri otomatis,
  *When* pengguna menyimpan Transmisi tanpa memberi geometri,
  *Then* sistem tidak menghasilkan garis lurus antara GI asal dan GI tujuan; Transmisi tersimpan tanpa geometri dan tidak tampil pada layer peta.
- **AC-TRM-005-8 (peringatan jarak GI).**
  *Given* ujung garis berjarak melebihi toleransi (**TBD**) dari titik GI asal,
  *When* pratinjau ditampilkan,
  *Then* sistem menampilkan peringatan non-blokir dan pengguna tetap dapat menyimpan.
- **AC-TRM-005-9 (penimpaan).**
  *Given* Transmisi sudah memiliki geometri,
  *When* pengguna mengunggah geometri baru dan mengonfirmasi penimpaan,
  *Then* geometri baru menggantikan lama dan audit log menyimpan referensi nilai lama; tanpa konfirmasi, geometri lama tidak berubah.
- **AC-TRM-005-10 (Viewer).**
  *Given* pengguna Viewer,
  *When* mencoba mengakses fitur/endpoint geometri,
  *Then* ditolak 403 dan tombol tidak tersedia.

---

## FR-TRM-006 — Hapus Transmisi

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-006 |
| **Nama** | Hapus Transmisi |
| **Prioritas** | P1 |

**Deskripsi.** Penghapusan data jalur transmisi. Default berupa **soft-delete** (data ditandai dihapus, disembunyikan dari daftar/peta, dapat dipulihkan) **[ASUMSI]**; **hapus permanen** hanya oleh Admin secara terbatas dengan konfirmasi (PDF §9: Admin "Terbatas", Petugas "Tidak disarankan", Viewer "Tidak").

**Tujuan bisnis.** Menyingkirkan data keliru/usang dengan risiko minimal terhadap integritas dan jejak audit (PDF §9, §11.2).

**Peran pengguna.** Admin (terbatas). Petugas: tidak disarankan — sistem tidak menyediakan aksi hapus bagi Petugas **[ASUMSI]**; bila PLN menetapkan lain, petugas hanya dapat mengajukan penghapusan (terkait FR-VAL-008, **TBD**). Viewer: tidak.

**Prasyarat.** Transmisi ada; Admin login; konfirmasi diberikan.

**Pemicu.** Admin menekan **Hapus** pada detail atau daftar; atau **Hapus permanen/Pulihkan** pada tampilan data terhapus.

**Alur utama (soft-delete).**
1. Admin menekan **Hapus**.
2. Sistem menampilkan dialog konfirmasi berisi nama jalur dan dampak ("Jalur akan disembunyikan dari daftar dan peta; dapat dipulihkan Admin.").
3. Admin mengonfirmasi (dan mengisi alasan bila diwajibkan **[TBD]**).
4. Sistem mengisi `dihapus_pada`, mencatat audit log (pengguna, waktu, aksi "hapus", objek, alasan).
5. Sistem menghapus jalur dari layer peta dan daftar, menampilkan pesan sukses, kembali ke daftar.

**Alur alternatif.**
- A1. Admin membatalkan di dialog → tidak ada perubahan.
- A2. **Pulihkan:** Admin memilih data terhapus → **Pulihkan**; `dihapus_pada` dikosongkan; audit log "pulihkan"; data muncul kembali (cek duplikasi dilakukan ulang).
- A3. **Hapus permanen:** Admin memilih data yang sudah soft-delete → konfirmasi ganda (mis. mengetik nama jalur **[USULAN]**) → record dan dokumen terkait dihapus fisik; audit log tetap menyimpan jejak (tanpa menghapus log). Kebijakan retensi **[TBD]**.
- A4. Petugas mencoba menghapus (via URL) → ditolak 403, kejadian ditulis ke audit/log keamanan **[ASUMSI]**.
- A5. Penghapusan massal (banyak jalur sekaligus) tidak disediakan di MVP **[ASUMSI]**.

**Perilaku sistem yang diharapkan.**
- Seluruh penghapusan terjadi dalam transaksi atomik.
- Soft-delete tidak menghapus dokumen pendukung; dokumen tetap tersimpan sampai hapus permanen.
- Setelah soft-delete jalur tidak muncul pada layer peta (FR-MAP-005), pencarian, laporan (FR-RPT-001), dan dashboard hitungan (FR-DASH-001).
- Hapus permanen tidak dapat dibatalkan; sistem menyampaikan hal ini jelas.
- Audit log tidak ikut terhapus.

**Input.** ID Transmisi, konfirmasi, alasan (opsional/wajib **TBD**), jenis aksi (hapus/pulihkan/hapus permanen).

**Output.** Status data berubah; pesan sukses; audit log; daftar/peta/hitungan diperbarui.

**Aturan validasi.** Pengguna harus Admin; ID valid; konfirmasi eksplisit; untuk hapus permanen, data harus sudah berstatus soft-delete **[ASUMSI]** dan konfirmasi ganda terpenuhi.

**Aturan bisnis.** BR-612, BR-613, BR-614, BR-615, BR-619, BR-620, BR-627, BR-628.

**Penanganan error.**
- Bukan Admin: 403, "Anda tidak berwenang menghapus data ini."
- Data sudah dihapus/tidak ada: "Data transmisi sudah tidak tersedia."
- Konflik versi: sama seperti BR-627.
- Gagal DB: rollback; "Penghapusan gagal. Data tidak berubah."

**Empty state.** Tampilan "data terhapus" kosong: "Tidak ada data transmisi yang dihapus."

**Loading state.** Dialog konfirmasi menampilkan spinner dan tombol dinonaktifkan selama proses.

**Success state.** "Jalur transmisi berhasil dihapus" (atau dipulihkan/dihapus permanen); jalur tidak lagi tampil pada daftar aktif/peta (kecuali pulih).

**Failure state.** Dialog menampilkan galat; data tetap seperti semula.

**Edge case.**
- Dua Admin menghapus bersamaan → yang kedua menerima "sudah dihapus".
- Hapus saat pengguna lain membuka detailnya → pengguna lain mendapat 404/pesan saat memuat ulang.
- Pemulihan menyebabkan duplikasi dengan data baru bernama sama → peringatan/pemblokiran sesuai BR-617.
- Hapus permanen jalur yang masih dirujuk laporan terjadwal/riwayat → riwayat audit tetap menyimpan salinan identitas (nama, ID) **[ASUMSI]**.
- Penghapusan GI asal/tujuan (FR-GI-005) tidak boleh menghapus Transmisi; relasi menjadi "(GI dihapus)" atau penghapusan GI diblokir — perilaku ditentukan di FR-GI-005 **[TBD]**.
- Pengguna menekan Hapus dua kali → hanya satu aksi diproses.

**Dependensi.** FR-TRM-001, FR-TRM-002, FR-TRM-007, FR-AUTH-004, FR-AUD-001, FR-VAL-008 (P2), FR-GI-005, FR-MAP-005, FR-RPT-001.

**Sumber PDF.** §3.1, §9, §11.2.

**Diagram terkait.** [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md); [sequence-02-simpan-data](../11-diagrams/uml-lain/sequence-02-simpan-data.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md); [state-01-status-aset](../11-diagrams/uml-lain/state-01-status-aset.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-006-1 (soft-delete Admin).**
  *Given* Admin login dan jalur J aktif,
  *When* Admin menekan Hapus lalu mengonfirmasi,
  *Then* J tidak lagi tampil pada daftar aktif, layer peta, dan hitungan dashboard; record tetap ada dengan `dihapus_pada` terisi; satu entri audit "hapus" tercatat.
- **AC-TRM-006-2 (batal).**
  *Given* dialog konfirmasi terbuka,
  *When* Admin menekan Batal,
  *Then* tidak ada perubahan data dan tidak ada entri audit.
- **AC-TRM-006-3 (Petugas ditolak).**
  *Given* pengguna Petugas,
  *When* mengirim permintaan hapus langsung ke server,
  *Then* server mengembalikan 403, data tidak berubah, dan tombol Hapus tidak tampil pada UI Petugas.
- **AC-TRM-006-4 (Viewer ditolak).**
  *Given* pengguna Viewer,
  *When* mengakses fungsi hapus,
  *Then* tombol tidak ada dan permintaan langsung ditolak 403.
- **AC-TRM-006-5 (pulihkan).**
  *Given* J berstatus soft-delete,
  *When* Admin memilih Pulihkan,
  *Then* J kembali pada daftar/peta, `dihapus_pada` kosong, dan audit "pulihkan" tercatat.
- **AC-TRM-006-6 (hapus permanen).**
  *Given* J berstatus soft-delete dan Admin menyelesaikan konfirmasi ganda,
  *When* hapus permanen diproses,
  *Then* record J dan dokumen terkait terhapus fisik, tidak dapat dipulihkan, dan audit log "hapus permanen" tetap ada.
- **AC-TRM-006-7 (atomik).**
  *Given* terjadi galat saat menghapus,
  *When* proses berakhir,
  *Then* data tidak berubah sebagian dan pengguna menerima pesan kegagalan.

---

## FR-TRM-007 — Dokumentasi Pendukung Transmisi

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-007 |
| **Nama** | Dokumentasi pendukung Transmisi |
| **Prioritas** | P1 |

**Deskripsi.** Mengelola dokumen/foto pendukung jalur transmisi ("dokumentasi pendukung jika diizinkan" — PDF §4.3): unggah, lihat, unduh, ganti, dan hapus, dengan pembatasan visibilitas bagi Viewer (PDF §10: "Membatasi akses terhadap dokumen … yang tidak boleh dipublikasikan").

**Tujuan bisnis.** Mendukung kebenaran data dengan bukti/rujukan resmi (PDF §10) sambil menjaga dokumen sensitif.

**Peran pengguna.** Admin; Petugas (jika diizinkan — PDF §3.2); Viewer hanya melihat dokumen berstatus boleh-dilihat (**TBD**, FR-VAL-006).

**Prasyarat.** Transmisi ada; pengguna berhak; tipe & ukuran berkas ditetapkan (**TBD**).

**Pemicu.** Pengguna membuka tab/blok **Dokumentasi** pada detail/formulir Transmisi.

**Alur utama (unggah).**
1. Pengguna menekan **Tambah dokumen**.
2. Sistem menampilkan dialog: pilih berkas, judul/keterangan, tingkat visibilitas (mis. "Internal"/"Boleh dilihat Viewer" — nilai **[TBD]**).
3. Pengguna memilih berkas dan mengisi metadata.
4. Sistem memvalidasi tipe, ukuran, dan keamanan berkas.
5. Sistem menyimpan berkas di penyimpanan server (di luar *web root* publik atau diakses lewat *handler* terautentikasi **[ASUMSI]**) dan metadata di `DOKUMEN_PENDUKUNG`.
6. Sistem mencatat audit log dan memperbarui waktu pembaruan Transmisi.
7. Dokumen muncul pada daftar dokumentasi.

**Alur alternatif.**
- A1. **Lihat/unduh:** pengguna menekan nama dokumen; sistem memeriksa hak dan visibilitas, lalu menyajikan berkas.
- A2. **Ganti dokumen:** unggah versi baru; versi lama diarsip/dihapus **[TBD]**.
- A3. **Ubah visibilitas/keterangan:** Admin (atau Petugas berhak) mengubah metadata; audit dicatat.
- A4. **Hapus dokumen:** Admin (atau Petugas bila diizinkan) menghapus dengan konfirmasi; audit dicatat.
- A5. Pengunggahan banyak berkas sekaligus **[USULAN]**.
- A6. Pengguna tidak diizinkan → bagian dokumentasi disembunyikan atau tampil "Dokumen tidak tersedia untuk akun Anda" (**TBD**).

**Perilaku sistem yang diharapkan.**
- Akses berkas selalu melalui pemeriksaan otorisasi sisi server; tautan langsung tanpa otorisasi tidak boleh membuka berkas yang dibatasi.
- Nama berkas disanitasi dan disimpan dengan nama internal acak.
- Tipe berkas dicek berdasarkan isi (*MIME*) bukan hanya ekstensi **[ASUMSI]**.
- Dokumen yang tidak diizinkan bagi Viewer tidak muncul pada respons server (bukan hanya disembunyikan UI).
- Penghapusan Transmisi (soft-delete) tidak menghapus dokumen (FR-TRM-006).

**Input.** Berkas, judul/keterangan, visibilitas, ID Transmisi.

**Output.** Metadata dokumen tersimpan; daftar dokumen; audit log.

**Aturan validasi.** Tipe berkas yang diizinkan **[TBD]**; ukuran maksimum **[TBD]**; jumlah dokumen maksimum per jalur **[TBD]**; judul tidak kosong **[ASUMSI]**; berkas tidak boleh berekstensi eksekutabel; pemindaian malware **[TBD]**.

**Aturan bisnis.** BR-610, BR-611, BR-615, BR-619, BR-620, BR-616.

**Penanganan error.**
- Tipe/ukuran tidak valid: "Tipe/ukuran berkas tidak diizinkan (batas: **TBD**)."
- Gagal unggah (jaringan/penyimpanan): "Unggah gagal. Coba lagi."; tidak ada metadata tersisa tanpa berkas.
- Berkas tidak ditemukan saat unduh: "Dokumen tidak ditemukan."
- Tidak berwenang: 403.

**Empty state.** "Belum ada dokumen pendukung." + tombol **Tambah dokumen** (Admin/Petugas berhak); Viewer: hanya teks.

**Loading state.** Bilah kemajuan unggah; tombol Simpan nonaktif; daftar dokumen *skeleton* saat memuat.

**Success state.** "Dokumen berhasil diunggah/diperbarui/dihapus"; daftar diperbarui.

**Failure state.** Pesan galat pada dialog; daftar dokumen tetap seperti sebelumnya.

**Edge case.**
- Nama berkas sama diunggah dua kali → keduanya diterima dengan nama internal berbeda atau meminta konfirmasi **[TBD]**.
- Unggah terputus di tengah → tidak ada berkas parsial dalam daftar.
- Dokumen dengan karakter khusus/sangat panjang pada nama → disanitasi.
- Perubahan visibilitas dari "boleh dilihat" menjadi "internal" saat Viewer sedang melihat → akses berikutnya ditolak.
- Penyimpanan server penuh → galat jelas, tidak ada kerusakan data.
- Hak "jika diizinkan" bagi Petugas dicabut → Petugas tak dapat lagi mengunggah (FR-AUTH-004).

**Dependensi.** FR-TRM-002, FR-TRM-006, FR-VAL-006, FR-AUTH-004, FR-AUD-001, FR-VAL-005.

**Sumber PDF.** §3.2, §4.3, §10, §12.

**Diagram terkait.** [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md); [erd-01-utama](../11-diagrams/erd/erd-01-utama.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-007-1 (unggah valid).**
  *Given* Admin/Petugas berhak dan berkas memenuhi tipe & ukuran yang ditetapkan (TBD),
  *When* mengunggah dengan judul,
  *Then* dokumen tersimpan, muncul pada daftar dokumen Transmisi tersebut, dan satu entri audit "tambah dokumen" tercatat.
- **AC-TRM-007-2 (validasi berkas).**
  *Given* berkas bertipe tidak diizinkan atau melebihi ukuran maksimum,
  *When* diunggah,
  *Then* unggahan ditolak dengan pesan yang menyebut batas dan tidak ada data tersimpan.
- **AC-TRM-007-3 (visibilitas Viewer).**
  *Given* dokumen D berstatus tidak boleh dilihat Viewer,
  *When* Viewer membuka detail atau mengakses URL berkas D secara langsung,
  *Then* D tidak ada pada respons detail dan akses langsung ditolak (403/404) tanpa mengirim isi berkas.
- **AC-TRM-007-4 (Viewer tidak mengelola).**
  *Given* pengguna Viewer,
  *When* membuka bagian dokumentasi,
  *Then* tidak ada tombol tambah/ubah/hapus dan permintaan langsung ditolak 403.
- **AC-TRM-007-5 (hapus dokumen).**
  *Given* dokumen D ada dan pengguna berhak menghapus,
  *When* menghapus dengan konfirmasi,
  *Then* D tidak tampil lagi, berkas tidak dapat diakses, dan audit log mencatat aksi.
- **AC-TRM-007-6 (empty).**
  *Given* Transmisi tanpa dokumen,
  *When* detail dibuka,
  *Then* tampil "Belum ada dokumen pendukung." tanpa galat.

---

## FR-TRM-008 — Relasi Gardu Induk Asal dan Tujuan

| Field | Isi |
|---|---|
| **Feature ID** | FR-TRM-008 |
| **Nama** | Relasi Gardu Induk asal & tujuan |
| **Prioritas** | P1 |

**Deskripsi.** Mengaitkan jalur transmisi dengan Gardu Induk asal dan tujuan yang dipilih dari daftar `GARDU_INDUK` (PDF §4.3 "Gardu induk asal dan tujuan jika tersedia"). Relasi bersifat **opsional**; GI asal ≠ GI tujuan; ditampilkan pada daftar, detail, dan popup peta.

**Tujuan bisnis.** Memperlihatkan konektivitas jaringan (dari mana ke mana) dan memudahkan pencarian/filter jalur berdasarkan GI.

**Peran pengguna.** Admin; Petugas (sesuai tugas) untuk mengubah relasi; semua role dapat melihat (sesuai izin).

**Prasyarat.** Pengguna berhak tambah/ubah (BR-611); data GI tersedia (FR-GI-001) — bila tidak tersedia, relasi dikosongkan (BR-624, TBD).

**Pemicu.** Pengguna memilih GI asal/tujuan pada formulir tambah/ubah Transmisi (FR-TRM-003/004), atau melihat relasi pada detail/daftar.

**Alur utama.**
1. Pada formulir, pengguna membuka kontrol **GI asal**.
2. Sistem menampilkan daftar GI aktif dengan pencarian (nama GI, kode aset bila ada) — *searchable dropdown*.
3. Pengguna memilih GI asal; ulangi untuk **GI tujuan**.
4. Sistem memvalidasi: kedua GI ada & aktif; GI asal ≠ GI tujuan (BR-604).
5. Bila geometri tersedia dan koordinat GI tersedia, sistem menghitung jarak ujung garis ke titik GI dan menampilkan peringatan non-blokir bila melebihi toleransi (**TBD**, BR-621).
6. Pada Simpan, relasi tersimpan sebagai `gi_asal_id` dan `gi_tujuan_id`; audit log mencatat perubahan.
7. Detail menampilkan nama GI asal/tujuan sebagai tautan ke FR-GI-002.

**Alur alternatif.**
- A1. Salah satu/keduanya dikosongkan → diizinkan (BR-603); penanda belum lengkap diperbarui.
- A2. **GI tidak tercatat di sistem:** perilaku **[TBD]** (BR-624). Rekomendasi: kolom GI dikosongkan dan nama GI ditulis pada `catatan_gi_asal/tujuan` (teks); sistem tidak membuat GI baru otomatis. Admin/Petugas dapat menambahkan GI terlebih dahulu (FR-GI-003) lalu kembali.
- A3. **Tukar asal ↔ tujuan** (tombol bantu) **[USULAN]**.
- A4. Filter daftar berdasarkan GI asal/tujuan (FR-TRM-001).
- A5. Bila GI yang dirujuk kemudian dihapus (FR-GI-005) → relasi ditampilkan "(GI dihapus)" atau penghapusan GI diblokir; ditetapkan di FR-GI-005 (**TBD**).
- A6. Arah jalur dianggap simetris untuk pencarian: pencarian GI "A" menemukan jalur dengan A sebagai asal maupun tujuan **[USULAN]**.

**Perilaku sistem yang diharapkan.**
- Daftar GI pada dropdown diambil dari `GARDU_INDUK` aktif; GI yang di-soft-delete tidak dapat dipilih.
- Relasi memakai kunci asing; tidak menyimpan nama GI sebagai teks bebas pada kolom relasi.
- Perubahan nama GI di master otomatis tercermin pada Transmisi (karena referensi ID).
- Peringatan jarak ujung garis bersifat informatif, tidak memblokir simpan (BR-621).
- Dropdown hanya menampilkan data yang boleh dilihat peran pengguna.

**Input.** `gi_asal_id`, `gi_tujuan_id`, `catatan_gi_asal`, `catatan_gi_tujuan` (opsional).

**Output.** Relasi tersimpan; tampilan nama GI; peringatan jarak (opsional); audit log.

**Aturan validasi.** Nilai berupa ID GI yang ada dan aktif; asal ≠ tujuan; catatan teks panjang maksimum **[TBD]**.

**Aturan bisnis.** BR-603, BR-604, BR-610, BR-621, BR-624, BR-615, BR-618.

**Penanganan error.**
- GI asal = GI tujuan: "GI asal dan GI tujuan tidak boleh sama."
- GI tidak ditemukan/sudah dihapus saat simpan: "Gardu Induk yang dipilih tidak tersedia. Pilih ulang."
- Daftar GI gagal dimuat: dropdown menampilkan "Gagal memuat daftar GI" + opsi coba lagi; simpan tanpa mengubah relasi tetap diizinkan.
- Tidak berhak: 403.

**Empty state.** Daftar GI kosong: "Belum ada Gardu Induk tercatat. Anda dapat mengosongkan GI atau menambah GI terlebih dahulu." Detail tanpa relasi: "GI asal: —", "GI tujuan: —".

**Loading state.** Dropdown menampilkan "Memuat…" dan pencarian dinonaktifkan sampai daftar siap.

**Success state.** Nama GI asal/tujuan tampil pada detail sebagai tautan; entri audit mencatat perubahan relasi.

**Failure state.** Relasi tidak tersimpan; pesan galat per field; relasi lama tetap.

**Edge case.**
- Dua GI dengan nama mirip → dropdown menampilkan nama + kabupaten/kota/kode aset agar dapat dibedakan.
- GI tanpa koordinat → pemeriksaan jarak dilewati tanpa galat.
- Jalur dengan lebih dari dua GI (percabangan/T-off) → di luar cakupan atribut PDF; ditampung pada `catatan` atau **[TBD]** (perlu konfirmasi PLN) **[ASUMSI]**.
- Jalur loop (asal = tujuan secara fisik) → ditolak oleh BR-604; kasus nyata dikonfirmasi **[TBD]**.
- GI dinonaktifkan/diubah statusnya setelah dipilih → relasi tetap; peringatan opsional.
- Banyak GI (ratusan) → dropdown memakai pencarian dan *lazy loading*.
- GI yang sama digunakan banyak jalur → diizinkan.

**Dependensi.** FR-GI-001, FR-GI-002, FR-GI-003, FR-GI-005, FR-TRM-001, FR-TRM-003, FR-TRM-004, FR-TRM-005, FR-VAL-007, FR-AUD-001.

**Sumber PDF.** §4.3, §10.

**Diagram terkait.** [erd-01-utama](../11-diagrams/erd/erd-01-utama.md); [class-01-domain](../11-diagrams/uml-lain/class-01-domain.md); [fc-02-kelola-data-infrastruktur](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md); [uc-02-infrastruktur](../11-diagrams/use-case/uc-02-infrastruktur.md).

**Kriteria Penerimaan (Given/When/Then).**

- **AC-TRM-008-1 (pilih relasi).**
  *Given* terdapat GI "A" dan "B" aktif,
  *When* Admin/Petugas memilih A sebagai asal dan B sebagai tujuan lalu menyimpan,
  *Then* detail jalur menampilkan A dan B sebagai tautan ke detail GI masing-masing dan audit log mencatat perubahan relasi.
- **AC-TRM-008-2 (asal ≠ tujuan).**
  *Given* GI asal dan tujuan dipilih GI yang sama,
  *When* menyimpan,
  *Then* simpan ditolak dengan pesan "GI asal dan GI tujuan tidak boleh sama." dan relasi tersimpan tidak berubah.
- **AC-TRM-008-3 (opsional).**
  *Given* GI asal dan tujuan dikosongkan,
  *When* menyimpan dengan atribut wajib lain terisi,
  *Then* data tersimpan, detail menampilkan "—", dan penanda "belum lengkap" aktif bila GI termasuk kriteria kelengkapan (TBD).
- **AC-TRM-008-4 (hanya GI aktif).**
  *Given* GI "C" telah di-soft-delete,
  *When* pengguna membuka dropdown GI,
  *Then* "C" tidak muncul; bila ID "C" dikirim langsung ke server, simpan ditolak.
- **AC-TRM-008-5 (filter/cari).**
  *Given* jalur dengan GI asal "A",
  *When* pengguna memfilter daftar dengan GI asal "A" atau mencari "A",
  *Then* jalur tersebut muncul pada hasil.
- **AC-TRM-008-6 (peringatan jarak).**
  *Given* ujung garis berjarak melebihi toleransi (TBD) dari titik GI tujuan,
  *When* pengguna menyimpan,
  *Then* peringatan tampil tetapi simpan tetap berhasil.
- **AC-TRM-008-7 (GI tidak tercatat).**
  *Given* GI yang dibutuhkan belum ada di sistem,
  *When* pengguna mengosongkan kolom GI dan mengisi catatan teks (sesuai rekomendasi TBD),
  *Then* data tersimpan tanpa relasi GI dan catatan teks tampil pada detail.

---

## 10. Ringkasan Keterlacakan Modul

| FR | Prioritas | BR terkait | Sumber PDF | Dependensi utama |
|---|---|---|---|---|
| FR-TRM-001 | P0 | BR-610, 619, 620, 625, 626 | §4.3, §5, §9 | FR-AUTH-004, FR-CFG-004 |
| FR-TRM-002 | P0 | BR-601, 608, 610, 616, 618–621, 625 | §4.3, §5, §6.3, §9 | FR-MAP-006, FR-VAL-006 |
| FR-TRM-003 | P0 | BR-602–607, 611, 614–618, 620, 624, 625, 627 | §4.3, §6, §9, §10 | FR-VAL-001/003/004/005/007, FR-AUD-001 |
| FR-TRM-004 | P0 | BR-602–607, 611, 614–618, 620, 621, 624, 627, 628 | §3.2, §4.3, §9, §10 | FR-VAL-001/004/005, FR-AUD-001 |
| FR-TRM-005 | P0 | BR-601, 607–609, 611, 614–616, 621–623, 625, 627, 628 | §2, §3.2, §4.3, §4 catatan, §10, §12 | FR-VAL-003, FR-MAP-005 |
| FR-TRM-006 | P1 | BR-612–615, 619, 620, 627, 628 | §9, §11.2 | FR-AUD-001, FR-GI-005 |
| FR-TRM-007 | P1 | BR-610, 611, 615, 616, 619, 620 | §3.2, §4.3, §10, §12 | FR-VAL-006 |
| FR-TRM-008 | P1 | BR-603, 604, 610, 615, 618, 621, 624 | §4.3 | FR-GI-001, FR-GI-002 |

## 11. Hal di Luar Cakupan Modul Ini

- Rendering layer garis, simbol, legenda, popup pada peta → FR-MAP-005, FR-MAP-006, FR-MAP-007.
- Aturan validasi rinci geometri, atribut, dan duplikasi → FR-VAL-001, FR-VAL-003, FR-VAL-004.
- Pencatatan audit log lengkap dan riwayat perubahan → FR-AUD-001, FR-AUD-003 (P2).
- Alur persetujuan Admin atas perubahan Petugas → FR-VAL-008 (P2, TBD).
- Master data kategori tegangan dan status aset → FR-CFG-004.
- Rekap dan unduh data Transmisi → FR-RPT-001, FR-RPT-003.
- Impor massal (bulk) data transmisi, filter spasial lanjutan → tidak ada dalam PDF versi pertama; filter spasial dan pencarian lanjutan masuk pengembangan bertahap (PDF §11.2; FR-MAP-009, P2).
