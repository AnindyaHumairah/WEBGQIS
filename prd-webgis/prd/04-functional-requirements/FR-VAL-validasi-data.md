# FR-VAL — Modul Validasi, Kualitas, Visibilitas, dan Persetujuan Data

> Bagian dari PRD **ACEH POWER MAP** (PT PLN (Persero) UID Aceh).
> Sumber kebenaran: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (disingkat **PDF §x**).
> Konvensi label, katalog FR, dan katalog diagram: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).
> Prefiks aturan bisnis modul ini: **BR-7xx**.
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan di PDF · **[ASUMSI]** inferensi penulis PRD (perlu divalidasi) · **[TBD]** belum ditentukan (alasan + rekomendasi dijelaskan).

---

## 1. Ringkasan Modul

Modul **Validasi Data (FR-VAL)** adalah lapisan penjamin mutu, integritas spasial, kejelasan sumber, dan kontrol visibilitas data infrastruktur kelistrikan pada **ACEH POWER MAP**. Prinsip inti PDF §10 menyatakan: *"Agar informasi pada peta dapat dipercaya, setiap data infrastruktur perlu melewati pemeriksaan sebelum digunakan."*

Modul ini bersifat **lintas-modul** (*cross-cutting*): seluruh operasi penyimpanan/pembaruan pada Gardu Induk (FR-GI), Pembangkit (FR-PBK), dan Jaringan Transmisi (FR-TRM) wajib melewati mesin validasi ini di sisi server (PHP Native) sebelum data disimpan ke MySQL, dan seluruh keluaran data (Peta WebGIS FR-MAP, Tabel/Detail FR-GI/PBK/TRM, Dashboard FR-DASH, Laporan FR-RPT) wajib mematuhi aturan visibilitasnya.

Enam pilar pemeriksaan PDF §10 beserta tindak lanjut operasional (§7.1, §7.2) dan pengembangan bertahap (§11.2) dipetakan ke delapan FR:

1. **Validasi kelengkapan & format atribut** (FR-VAL-001);
2. **Validasi koordinat titik** untuk GI dan Pembangkit (FR-VAL-002);
3. **Validasi geometri jalur** untuk Jaringan Transmisi (FR-VAL-003);
4. **Deteksi duplikasi data** lintas entri aktif (FR-VAL-004);
5. **Pencatatan sumber & waktu pembaruan data** (FR-VAL-005);
6. **Pembatasan atribut/dokumen yang tidak dipublikasikan (visibilitas)** (FR-VAL-006, `[TBD]`);
7. **Penanda data belum lengkap / perlu diperiksa** untuk daftar kerja Dashboard (FR-VAL-007);
8. **Persetujuan perubahan data Petugas oleh Admin** pada pengembangan bertahap Fase 2 (FR-VAL-008, P2 `[TBD]`).

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-VAL-1 | Menjamin nama, identitas, kelengkapan, dan format atribut setiap aset sesuai sumber resmi dan aturan sistem sebelum disimpan. | [TERKONFIRMASI] PDF §6.1, §6.2, §10 |
| T-VAL-2 | Memastikan koordinat titik GI/Pembangkit akurat pada lokasi aset sebenarnya dan geometri jalur Transmisi mengikuti jalur sebenarnya (bukan garis perkiraan antarkota). | [TERKONFIRMASI] PDF §4 catatan, §10 |
| T-VAL-3 | Mencegah duplikasi aset dan menjaga keterlacakan asal-usul informasi melalui pencatatan sumber dan waktu pembaruan data. | [TERKONFIRMASI] PDF §1, §10 |
| T-VAL-4 | Melindungi atribut dan dokumentasi sensitif agar tidak terekspos kepada pengguna yang tidak berwenang (khususnya Viewer). | [TERKONFIRMASI] PDF §1, §9, §10, §12 |
| T-VAL-5 | Membantu Admin dan Petugas menemukan data yang belum lengkap atau perlu diperiksa serta menyiapkan alur persetujuan perubahan Petugas (Fase 2) jika ditetapkan PLN. | [USULAN] PDF §6.2, §7.1, §7.2, §11.2, §12 |

---

## 3. Daftar FR dalam Modul

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-VAL-001 | Validasi kelengkapan & format atribut | P0 | §4, §6.1, §6.2, §10 | Validasi server & klien atas atribut wajib, format data, referensi aktif, dan kode aset |
| FR-VAL-002 | Validasi koordinat titik | P0 | §4 catatan, §4.1–4.2, §10 | Validasi WGS84, anti `(0,0)`, cakupan wilayah Aceh, dan kesesuaian kab/kota untuk GI & Pembangkit |
| FR-VAL-003 | Validasi geometri jalur | P0 | §4 catatan, §4.3, §10 | Validasi skema GeoJSON `LineString`/`MultiLineString`, topologi dasar, wilayah, dan deteksi garis perkiraan |
| FR-VAL-004 | Deteksi duplikasi data | P0 | §10 | Blokir duplikat `kode_aset` aktif dan deteksi kandidat duplikat nama/wilayah/koordinat/jalur |
| FR-VAL-005 | Pencatatan sumber & waktu pembaruan data | P0 | §1, §10 | Pencatatan sumber data (`SUMBER_DATA`) dan stempel waktu/pengguna otomatis pada setiap simpan/ubah |
| FR-VAL-006 | Pembatasan atribut/dokumen yang tidak dipublikasikan (visibilitas) | P0 (TBD) | §1, §9, §10, §12 | Penyaringan atribut dan dokumen per role di sisi server pada seluruh tampilan, peta, unduhan, dan laporan |
| FR-VAL-007 | Penanda data belum lengkap / perlu diperiksa | P1 | §7.1, §7.2, §10 | Perhitungan otomatis status kelengkapan data & daftar isu untuk indikator tabel dan daftar kerja Dashboard |
| FR-VAL-008 | Persetujuan perubahan data Petugas oleh Admin | P2 (TBD) | §6.2, §7.1, §9, §11.2, §12 | Alur pengajuan `PERMINTAAN_PERUBAHAN` oleh Petugas dan tinjauan Setujui/Tolak oleh Admin (jika ditetapkan PLN) |

Prioritas mengikuti kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §2: FR-VAL-001..006 = **P0** (dengan FR-VAL-006 bertanda TBD), FR-VAL-007 = **P1**, FR-VAL-008 = **P2 (TBD)**.

---

## 4. Tabel Hak Akses Modul (PDF §9 & §10)

| Kapabilitas (FR) | Admin | Petugas | Viewer | Sistem (Otomatis) | Catatan & Label |
|---|---|---|---|---|---|
| Menjalankan validasi atribut, koordinat, geometri, & duplikasi (FR-VAL-001..004) | Terpicu saat tambah/ubah | Terpicu saat tambah/ubah | Tidak (tidak ada akses tulis) | **Selalu dijalankan di server** | [TERKONFIRMASI] PDF §6.1, §6.2, §10 |
| Mengisi sumber data (FR-VAL-005) | Ya | Ya (saat tambah/ubah) | Tidak | Mengisi waktu & pembaru otomatis | [TERKONFIRMASI] PDF §10 |
| Melihat sumber & waktu pembaruan (FR-VAL-005) | Ya | Ya | Sesuai izin (FR-VAL-006) | — | [USULAN] PDF §1, §10 |
| Menegakkan pembatasan atribut/dokumen (FR-VAL-006) | Melihat penuh + mengatur visibilitas dokumen | Melihat sesuai izin + mengatur visibilitas saat unggah (jika diizinkan) | Hanya melihat atribut & dokumen yang diizinkan | **Wajib menyaring di server** | [TBD] daftar final untuk Viewer (PDF §12) |
| Mengelola matriks visibilitas atribut (FR-VAL-006) | Ya [ASUMSI; TBD] | Tidak | Tidak | — | [TBD] siapa berwenang mengubah konfigurasi (§12) |
| Melihat penanda & daftar data belum lengkap / perlu diperiksa (FR-VAL-007) | Ya (semua aset) | Ya (aset dalam kewenangannya) | Tidak | Menghitung ulang otomatis saat simpan/ubah | [USULAN] PDF §7.1, §7.2 |
| Mengajukan permintaan perubahan data (FR-VAL-008, P2) | Tidak perlu (langsung simpan) | Ya (jika fitur diaktifkan PLN) | Tidak | Menahan perubahan di antrean `PERMINTAAN_PERUBAHAN` | [TBD] PDF §6.2, §11.2, §12 |
| Meninjau, menyetujui, atau menolak perubahan Petugas (FR-VAL-008, P2) | **Ya** | Tidak (hanya melihat status pengajuannya sendiri) | Tidak | Menerapkan ke data aktif saat disetujui + audit log | [TBD] PDF §6.2, §11.2, §12 |

---

## 5. Daftar Aturan Bisnis Modul (BR-7xx)

| ID | Aturan Bisnis | Label | Sumber PDF |
|---|---|---|---|
| BR-701 | Setiap penambahan dan pembaruan data GI, Pembangkit, maupun Transmisi wajib melewati pemeriksaan kelengkapan dan format sebelum tersimpan. | [TERKONFIRMASI] | §6.1, §6.2, §10 |
| BR-702 | Seluruh aturan validasi wajib ditegakkan di **sisi server** (PHP Native); validasi sisi klien (JavaScript/Bootstrap) bersifat pelengkap antarmuka dan tidak boleh dipercaya sebagai satu-satunya pengaman. | [ASUMSI] | §6.1, §10 |
| BR-703 | Nama dan identitas aset (termasuk `kode_aset` jika tersedia) harus mengacu pada sumber resmi PLN; format resmi atribut dan pola `kode_aset` = `[TBD]`. | [TERKONFIRMASI] (sumber resmi) + [TBD] (format) | §4, §10, §12 |
| BR-704 | Koordinat titik GI dan Pembangkit wajib valid WGS84 (`lat` ∈ `[-90, 90]`, `lon` ∈ `[-180, 180]`), bukan `(0,0)`, berasal dari data dapat diverifikasi, dan diperiksa terhadap batas wilayah Provinsi Aceh (koordinat batas pasti & kebijakan blokir vs peringatan = `[TBD]`). | [TERKONFIRMASI] (terverifikasi & lokasi benar) + [TBD] (batas & kebijakan) | §4 catatan, §10 |
| BR-705 | Geometri jalur Transmisi wajib berupa GeoJSON `LineString`/`MultiLineString` sah secara struktural dan topologis dasar, mengikuti jalur sebenarnya (bukan garis perkiraan antarkota), dan melewati pemeriksaan wilayah serta deteksi garis lurus perkiraan (ambang & kebijakan interkoneksi lintas provinsi = `[TBD]`). | [TERKONFIRMASI] (jalur sebenarnya) + [TBD] (ambang & kebijakan) | §4 catatan, §10 |
| BR-706 | Deteksi duplikasi berlaku pada seluruh entri aktif (bukan soft-delete): `kode_aset` yang sama persis **diblokir** (duplikasi keras); kemiripan nama pada wilayah sama, kedekatan koordinat, atau tumpang tindih jalur menghasilkan kandidat duplikat lunak (ambang & kebijakan konfirmasi vs blokir = `[TBD]`). | [TERKONFIRMASI] (memeriksa duplikasi) + [TBD] (ambang & kebijakan) | §10 |
| BR-707 | Setiap penyimpanan dan pembaruan aset wajib mencatat sumber data (`SUMBER_DATA`/teks) dan waktu pembaruan (`diperbarui_pada`). Stempel waktu dan identitas pengguna pembuat/pembaru diisi otomatis oleh server dan tidak dapat diubah manual. | [TERKONFIRMASI] (mencatat sumber & waktu) + [ASUMSI] (otomatis) + [TBD] (wajib/taksonomi sumber) | §1, §10 |
| BR-708 | Pembatasan akses terhadap atribut dan dokumentasi yang tidak boleh dipublikasikan (FR-VAL-006) wajib diterapkan di **sisi server** pada seluruh saluran keluaran: daftar, detail, GeoJSON peta, popup/panel peta, pencarian, unduhan berkas, dan laporan. Daftar final untuk Viewer = `[TBD]`. | [TERKONFIRMASI] (prinsip pembatasan) + [TBD] (daftar final) | §1, §9, §10, §12 |
| BR-709 | Berkas dokumentasi pendukung tidak boleh dapat diakses melalui URL statis publik; setiap unduhan wajib melewati pemeriksaan sesi, role, status aktif aset, dan izin visibilitas dokumen di server. | [ASUMSI] | §10 |
| BR-710 | Penanda kelengkapan data (`penanda_kelengkapan`) dihitung otomatis setiap kali aset dibuat, diubah, atau dokumen/geometrinya diperbarui; kriteria kelengkapan final mengikuti format atribut resmi PLN (`[TBD]`). | [USULAN] + [TBD] | §7.1, §7.2, §10 |
| BR-711 | Alur persetujuan perubahan data Petugas oleh Admin (FR-VAL-008) berstatus `[TBD]` dan termasuk Pengembangan Bertahap (P2). Jika diaktifkan, pengajuan Petugas masuk ke `PERMINTAAN_PERUBAHAN` dan **tidak** tampil sebagai data operasional aktif/Viewer hingga disetujui Admin. | [TERKONFIRMASI] (status opsional/P2) + [TBD] (keputusan PLN) | §6.2, §9, §11.2, §12 |
| BR-712 | Jika FR-VAL-008 diaktifkan, perubahan oleh Admin langsung berlaku tanpa antrean persetujuan; keputusan Setujui/Tolak oleh Admin wajib tercatat di `AUDIT_LOG` (FR-AUD-001) dan penolakan wajib menyertakan alasan agar Petugas dapat merevisi. | [ASUMSI] | §3.1, §6.1, §6.2 |
| BR-713 | Seluruh validasi referensi (`KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) membaca daftar nilai aktif dari tabel konfigurasi (FR-CFG-004) secara dinamis, bukan nilai *hard-coded*. | [ASUMSI] | §8 |
| BR-714 | Validasi dan penyimpanan bersifat atomik: kegagalan validasi apa pun membatalkan seluruh transaksi penyimpanan tanpa meninggalkan data parsial di basis data. | [ASUMSI] | §10 |

---

## 6. Ringkasan Item TBD Modul FR-VAL

| Kode | Item TBD | Alasan | Rekomendasi |
|---|---|---|---|
| TBD-VAL-1 | Format resmi atribut & pola `kode_aset` GI, Pembangkit, dan Transmisi (FR-VAL-001, BR-703) | PDF §4 & §12 menegaskan format atribut dan kode resmi aset masih menunggu konfirmasi PLN. | Terapkan skema aturan validasi berbasis konfigurasi dengan baseline PDF §4.1–4.3; perketat pola regex `kode_aset` setelah format resmi PLN diterima. |
| TBD-VAL-2 | Batas koordinat (*bounding box* / poligon) Provinsi Aceh & kebijakan blokir vs peringatan untuk titik di luar wilayah (FR-VAL-002, BR-704) | PDF §10 mewajibkan koordinat berada pada lokasi benar di Aceh, namun tidak menetapkan koordinat batas maupun perilaku bagi aset perbatasan/pulau terluar. | Gunakan poligon resmi `BATAS_WILAYAH` Aceh + buffer longgar (mis. 5 km di sekitar pesisir/pulau terluar seperti Sabang & Simeulue): **blokir** koordinat di luar Indonesia / `(0,0)`, dan tampilkan **peringatan keras + konfirmasi + penanda "Perlu diperiksa"** jika di luar poligon Aceh. |
| TBD-VAL-3 | Ambang deteksi garis lurus perkiraan, batas vertex/ukuran GeoJSON, & kebijakan jalur Transmisi lintas provinsi (FR-VAL-003, BR-705) | PDF §4 catatan melarang garis perkiraan antarkota, namun tidak menetapkan ambang teknis pendeteksian otomatis maupun aturan untuk jalur interkoneksi Aceh–Sumatera Utara. | Tandai peringatan otomatis bila jalur `LineString` hanya memiliki 2 titik dengan panjang > `5 km` (indikasi garis lurus perkiraan); tetapkan batas wajar payload (mis. maks `5 MB` / `50.000` vertex); izinkan segmen interkoneksi keluar batas Aceh dengan peringatan konfirmasi, bukan blokir keras. |
| TBD-VAL-4 | Ambang kemiripan nama, ambang radius kedekatan koordinat, dan kebijakan duplikat lunak (FR-VAL-004, BR-706) | PDF §10 mewajibkan pemeriksaan duplikasi, tetapi tidak menetapkan definisi ambang jarak atau kesamaan nama. | **Blokir keras** bila `kode_aset` aktif identik; tampilkan **peringatan kandidat duplikat dengan konfirmasi wajib** bila nama ternormalisasi sama pada kabupaten sama, atau jarak titik GI/Pembangkit baru < `100 meter` dari aset aktif sejenis. |
| TBD-VAL-5 | Kebijakan wajib/opsional kolom `sumber_data`, taksonomi daftar sumber resmi, & zona waktu tampilan (FR-VAL-005, BR-707) | PDF §10 mewajibkan pencatatan sumber & waktu pembaruan, namun belum menetapkan daftar pilihan sumber resmi PLN atau zona waktu baku. | Jadikan `sumber_data` **wajib** (pilihan `SUMBER_DATA` + keterangan/tanggal sumber); simpan timestamp di MySQL secara konsisten (UTC atau WIB `Asia/Jakarta`) dan tampilkan dalam **WIB (UTC+7)** sesuai wilayah Aceh. |
| TBD-VAL-6 | Matriks final atribut dan dokumen yang boleh dilihat Viewer (FR-VAL-006, BR-708) | PDF §9, §10, dan §12 secara eksplisit menandai akses Viewer terhadap informasi tertentu belum final dan wajib dikonfirmasi PLN. | Terapkan kebijakan **default konservatif (deny-by-default untuk atribut sensitif & dokumen baru)**: hanya atribut publik dasar (nama, jenis, kabupaten/kota, status operasional, waktu pembaruan) terbuka bagi Viewer sampai PLN menyetujui daftar final; simpan matriks sebagai konfigurasi terpusat. |
| TBD-VAL-7 | Kriteria pasti penanda *"Belum lengkap / Perlu diperiksa"* (FR-VAL-007, BR-710) | PDF §7.1 & §7.2 menyebut daftar data belum lengkap, tetapi daftar atribut wajib vs disarankan resmi PLN belum final. | Tetapkan dua kategori transparan: **Belum lengkap** (atribut opsional penting kosong, mis. kode aset/tegangan/kapasitas/geometri/sumber) dan **Perlu diperiksa** (lolos dengan peringatan spasial atau duplikat lunak); jadikan daftar kolom pemeriksa dapat disesuaikan setelah §12 dikonfirmasi. |
| TBD-VAL-8 | Keputusan apakah perubahan data Petugas memerlukan persetujuan Admin (FR-VAL-008, BR-711) | PDF §6.2, §9, §11.2, dan §12 secara eksplisit menanyakan *"Apakah perubahan data Petugas perlu persetujuan Admin"*. | Pada MVP (Fase 1), aktifkan penyimpanan langsung dengan validasi penuh + audit log agar operasional cepat berjalan; siapkan arsitektur `PERMINTAAN_PERUBAHAN` ber-sakelar (*feature flag*) untuk diaktifkan pada Fase 2 bila PLN mewajibkan persetujuan berjenjang. |

---

## 7. Spesifikasi Fungsional

Tautan diagram umum modul: [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [state-02-status-verifikasi-data.md](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md).

---

### FR-VAL-001 — Validasi kelengkapan & format atribut

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-001 |
| **Nama** | Validasi kelengkapan & format atribut |
| **Deskripsi** | Menyediakan mekanisme validasi terstruktur di sisi klien (umpan balik cepat) dan **wajib di sisi server** (penegakan final) untuk memeriksa kelengkapan atribut wajib, format tipe data, batas panjang/rentang nilai, keabsahan kunci asing referensi aktif, serta sanitasi input pada seluruh formulir tambah/ubah Gardu Induk (FR-GI), Pembangkit (FR-PBK), dan Jaringan Transmisi (FR-TRM). |
| **Tujuan bisnis** | Menjaga agar basis data infrastruktur tetap terstruktur, bersih, dan sesuai sumber resmi sebelum digunakan pada peta maupun laporan (PDF §1, §6.1, §6.2, §10). |
| **Peran pengguna** | Admin, Petugas (pengirim formulir); Sistem (pengeksekusi validasi otomatis). |
| **Prasyarat** | Definisi skema atribut aktif untuk GI (§4.1), Pembangkit (§4.2), dan Transmisi (§4.3); tabel referensi aktif (`KABUPATEN_KOTA`, `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) tersedia dari FR-CFG-004. |
| **Pemicu** | Pengguna mengirim formulir tambah atau ubah pada modul FR-GI-003/004, FR-PBK-003/004, atau FR-TRM-003/004 (serta interaksi *on-blur* / pratinjau klien [ASUMSI]). |

**Alur utama**
1. Pengguna mengisi formulir tambah/ubah aset infrastruktur dan menekan tombol **Simpan**.
2. Validasi klien (JavaScript/Bootstrap 5.3) memeriksa kekosongan field wajib dan format dasar untuk memberi umpan balik instan sebelum pengiriman.
3. Setelah lolos validasi klien, permintaan dikirim ke server PHP Native.
4. Modul validator server menjalankan rangkaian pemeriksaan secara deterministik:
   - Normalisasi *whitespace* (*trim* awal/akhir, kompresi spasi ganda bila sesuai [ASUMSI]);
   - Pemeriksaan kelengkapan seluruh atribut wajib per jenis infrastruktur;
   - Pemeriksaan tipe & rentang nilai (angka desimal non-negatif untuk kapasitas/panjang jalur, bilangan bulat untuk jumlah transformator/unit/sirkit, tahun 4 digit dalam rentang valid `[TBD-PBK-3]`, panjang karakter maksimum `[TBD-VAL-1]`);
   - Pemeriksaan format `kode_aset` (bila diisi, pola resmi = `[TBD-VAL-1]`);
   - Pemeriksaan keabsahan seluruh ID referensi (`kabupaten_kota_id`, `jenis_pembangkit_id`, `kategori_tegangan_id`, `status_aset_id`, `gi_asal_id`, `gi_tujuan_id`) harus benar-benar ada dan aktif di basis data;
   - Sanitasi/validasi karakter berbahaya untuk mencegah XSS dan injeksi.
5. Jika seluruh aturan terpenuhi, alur dilanjutkan ke FR-VAL-002 (titik) atau FR-VAL-003 (jalur) dan FR-VAL-004 (duplikasi).
6. Jika terdapat satu atau lebih pelanggaran, server mengembalikan daftar kesalahan terstruktur per nama field (HTTP 422) tanpa menulis apa pun ke basis data, lalu antarmuka menyorot setiap field bermasalah dengan pesan Bahasa Indonesia yang jelas dan mempertahankan seluruh input pengguna.

**Alur alternatif**
- A1. Pengguna mematikan JavaScript di browser atau mengirim permintaan langsung ke endpoint server (bypass klien) → validator server tetap menjalankan seluruh aturan secara utuh (BR-702).
- A2. Atribut bertanda *"jika tersedia"* (opsional) dibiarkan kosong → diterima sebagai `NULL` tanpa kesalahan validasi (dan dievaluasi oleh FR-VAL-007).
- A3. Pada mode Ubah, referensi lama yang sebelumnya dipilih sudah dinonaktifkan di FR-CFG-004 namun tidak diubah oleh pengguna → diizinkan tetap tersimpan agar pengguna tidak terblokir saat mengubah field lain; namun nilai nonaktif ditolak bila baru dipilih untuk data baru [ASUMSI].

**Perilaku sistem yang diharapkan**
- Mengembalikan **seluruh** kesalahan validasi sekaligus dalam satu respons (bukan berhenti pada kesalahan pertama) sehingga pengguna dapat memperbaiki semuanya dalam satu kali sunting [ASUMSI].
- Pesan kesalahan menyebutkan nama field yang akrab bagi pengguna PLN (mis. *"Kapasitas terpasang harus berupa angka ≥ 0"*), bukan nama kolom SQL atau stack trace.
- Seluruh query pemeriksaan referensi menggunakan *prepared statements*.

| Field | Isi |
|---|---|
| **Input** | Payload atribut formulir GI, Pembangkit, atau Transmisi; konteks operasi (`create` / `update`, `id` saat update); daftar referensi aktif dari MySQL. |
| **Output** | Status lulus validasi atribut; atau objek kesalahan terstruktur `{ field: [pesan_kesalahan] }` (HTTP 422). |
| **Aturan validasi** | Field wajib tidak boleh kosong/hanya spasi; panjang karakter ≤ batas per field (`[TBD-VAL-1]`); angka numerik valid tanpa karakter tak sah; nilai non-negatif untuk kapasitas/panjang/jumlah; `tahun_operasi` 4 digit valid; FK referensi eksis & aktif; `gi_asal_id ≠ gi_tujuan_id` untuk Transmisi (kecuali kebijakan khusus FR-TRM-008); format `kode_aset` sesuai `[TBD-VAL-1]`. |
| **Aturan bisnis** | BR-701, BR-702, BR-703, BR-713, BR-714. |
| **Penanganan error** | Pelanggaran aturan input → HTTP 422 + daftar pesan per field; input formulir dipertahankan. Referensi master tidak dapat dibaca (kegagalan DB) → HTTP 500, batalkan penyimpanan, tampilkan *"Sistem gagal memverifikasi data, silakan coba lagi"*. |
| **Empty state** | Tidak ada kesalahan validasi → blok ringkasan galat pada formulir tidak ditampilkan. |
| **Loading state** | Indikator pemuatan pada tombol Simpan formulir induk saat server memvalidasi seluruh field dan kunci asing. |
| **Success state** | Validasi atribut lulus bersih dan alur berlanjut ke tahap validasi spasial (FR-VAL-002/003) & duplikasi (FR-VAL-004). |
| **Failure state** | Penyimpanan dibatalkan atomik (BR-714); ringkasan galat muncul di bagian atas formulir dan setiap field bermasalah disorot merah (`is-invalid` Bootstrap 5.3) lengkap dengan petunjuk perbaikan. |
| **Edge case** | (1) Input hanya berisi spasi atau karakter tak terlihat (*zero-width space*) pada field wajib → di-*trim* dan ditolak sebagai kosong. (2) Input menyisipkan tag `<script>` pada `nama` atau `keterangan_lokasi` → ditolak atau di-encode aman saat dirender agar tidak pernah dieksekusi. (3) Angka sangat besar (*integer/decimal overflow*) melebihi kapasitas kolom MySQL → ditolak oleh batas atas validasi sebelum mencapai query DB. (4) Pengguna mengirim `status_aset_id` yang tidak ada di DB dengan memodifikasi HTML dropdown → ditolak server (HTTP 422). |
| **Dependensi** | FR-CFG-004, FR-GI-003/004, FR-PBK-003/004, FR-TRM-003/004, FR-VAL-002, FR-VAL-003, FR-VAL-004, FR-VAL-007. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §4 (4.1–4.3), §6.1, §6.2 (*"Sistem memeriksa kelengkapan dan format data"*), §10, §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna mengirim formulir tambah/ubah GI, Pembangkit, atau Transmisi dengan seluruh atribut wajib valid dan referensi aktif, **When** validator server (FR-VAL-001) berjalan, **Then** validasi atribut lulus tanpa pesan galat dan diteruskan ke tahap validasi berikutnya.
2. **Given** pengguna mengosongkan dua field wajib dan mengisi satu field numerik dengan huruf sekaligus, **When** formulir dikirim ke server, **Then** server mengembalikan HTTP 422 berisi **seluruh** kesalahan per field sekaligus, basis data tidak berubah, dan nilai field lain tetap dipertahankan di formulir.
3. **Given** pengguna memodifikasi nilai dropdown `status_aset_id` di HTML menjadi ID yang tidak terdaftar lalu mengirim POST langsung ke server, **When** validator server memeriksa referensi, **Then** permintaan ditolak dengan HTTP 422 dan pesan referensi tidak valid.
4. **Given** pengguna membiarkan seluruh field opsional bertanda *"jika tersedia"* kosong sementara field wajib lengkap dan valid, **When** validasi atribut dijalankan, **Then** validasi atribut menyatakan lulus dengan menyimpan field opsional sebagai `NULL`.

---

### FR-VAL-002 — Validasi koordinat titik

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-002 |
| **Nama** | Validasi koordinat titik |
| **Deskripsi** | Memvalidasi koordinat geografis (`latitude` dan `longitude`) pada aset titik Gardu Induk (FR-GI-003/004/007) dan Pembangkit (FR-PBK-003/004/007) untuk menjamin format WGS84 sah, bukan titik kosong `(0,0)`, sesuai cakupan wilayah Provinsi Aceh, dan konsisten dengan kabupaten/kota yang dipilih. |
| **Tujuan bisnis** | Menegakkan ketentuan PDF §4 catatan (*"koordinat GI dan Pembangkit harus berasal dari data yang dapat diverifikasi"*) dan §10 (*"Memastikan koordinat titik berada pada lokasi aset yang benar"*). |
| **Peran pengguna** | Admin, Petugas (penginput data titik); Sistem (pengeksekusi validasi). |
| **Prasyarat** | Input `latitude`, `longitude`, dan `kabupaten_kota_id` diterima dari FR-GI-003/004 atau FR-PBK-003/004; poligon `BATAS_WILAYAH` / batas koordinat Aceh (`[TBD-VAL-2]`) tersedia. |
| **Pemicu** | Pengiriman formulir Tambah/Ubah GI atau Pembangkit; serta pratinjau cepat saat pengguna memilih/mengubah titik di peta pemilih (FR-GI-007 / FR-PBK-007). |

**Alur utama**
1. Validator menerima `latitude`, `longitude`, dan `kabupaten_kota_id`.
2. **Pemeriksaan format & rentang global (blokir keras):**
   - Keduanya wajib ada dan berupa bilangan desimal terbatas (*finite number*, bukan `NaN`, `Infinity`, atau teks non-numerik);
   - `latitude` berada pada `[-90, 90]` dan `longitude` berada pada `[-180, 180]`;
   - Pasangan koordinat bukan `(0, 0)` (*null island* [ASUMSI]).
3. **Pemeriksaan wilayah Provinsi Aceh (peringatan/blokir sesuai `[TBD-VAL-2]`):**
   - Sistem memeriksa apakah titik `(longitude, latitude)` berada di dalam *bounding box* / poligon `BATAS_WILAYAH` Provinsi Aceh (termasuk wilayah kepulauan seperti Sabang dan Simeulue).
   - Bila di luar batas wajar Aceh: tampilkan kesalahan atau peringatan keras yang memerlukan konfirmasi + otomatis memberi penanda *"Perlu diperiksa"* pada FR-VAL-007 (kebijakan blokir vs konfirmasi = `[TBD-VAL-2]`).
4. **Pemeriksaan keselarasan Kabupaten/Kota (peringatan lunak [ASUMSI]):**
   - Jika titik berada di dalam poligon Aceh namun jatuh pada poligon kabupaten/kota yang berbeda dengan `kabupaten_kota_id` pilihan pengguna, sistem menampilkan peringatan *"Koordinat berada di wilayah Kabupaten/Kota X, berbeda dari pilihan Y — periksa kembali sebelum menyimpan"*.
5. Jika lolos pemeriksaan keras (dan konfirmasi peringatan bila ada), koordinat diteruskan untuk pemeriksaan duplikasi kedekatan lokasi (FR-VAL-004) dan penyimpanan.

**Alur alternatif**
- A1. Data poligon `BATAS_WILAYAH` sementara belum terpasang di server → sistem tetap menjalankan validasi rentang global + *bounding box* kasar Provinsi Aceh sebagai fallback dan mencatat peringatan operasional [ASUMSI].
- A2. Koordinat berada di daerah pesisir/dermaga/pulau kecil yang berjarak sangat tipis di luar garis pantai poligon generalisasi → toleransi *buffer* pesisir (`[TBD-VAL-2]`, rekomendasi ~5 km) mencegah blokir palsu namun tetap dapat memberi peringatan ringan.

**Perilaku sistem yang diharapkan**
- Membedakan secara tegas antara **galat keras** (format salah, di luar `-90..90`/`-180..180`, `(0,0)` → selalu diblokir) dan **peringatan spasial** (beda kabupaten atau tepi pesisir → memberi info jelas kepada pengguna dan ditandai bila tetap dilanjutkan).
- Presisi angka desimal koordinat tidak dipotong secara serampangan saat disimpan (jumlah digit presisi kolom `DECIMAL` = `[TBD]`, rekomendasi minimal 6–7 angka di belakang koma).

| Field | Isi |
|---|---|
| **Input** | `latitude` (numerik), `longitude` (numerik), `kabupaten_kota_id` (opsional untuk pemeriksaan silang), bendera konfirmasi peringatan spasial (bila kebijakan `[TBD-VAL-2]` mengizinkan lanjut dengan konfirmasi). |
| **Output** | Status validasi koordinat (`VALID`, `WARNING_NEEDS_CONFIRM`, atau `INVALID`) beserta pesan spesifik dan nama kabupaten/kota hasil deteksi spasial (bila berbeda). |
| **Aturan validasi** | `latitude` & `longitude` numerik valid WGS84; `-90 ≤ lat ≤ 90`; `-180 ≤ lon ≤ 180`; tidak boleh `lat == 0 && lon == 0`; pengecekan *point-in-polygon* / bounding box terhadap Aceh (`[TBD-VAL-2]`). |
| **Aturan bisnis** | BR-701, BR-702, BR-704, BR-710, BR-714. |
| **Penanganan error** | Galat keras → HTTP 422 pada field `latitude`/`longitude`, penyimpanan dibatalkan. Peringatan spasial tanpa konfirmasi → tampilkan banner peringatan beserta pratinjau posisi titik dan opsi **Perbaiki koordinat** atau (jika diizinkan kebijakan `[TBD-VAL-2]`) **Tetap simpan & tandai perlu diperiksa**. |
| **Empty state** | Tidak ada peringatan spasial → indikator hijau/netral bahwa koordinat berada dalam cakupan Aceh. |
| **Loading state** | Berjalan sebagai bagian dari *loading state* tombol Simpan formulir (atau spinner mini saat pratinjau di FR-GI-007/FR-PBK-007). |
| **Success state** | Koordinat valid secara format, berada di wilayah Aceh, selaras dengan kabupaten/kota terpilih, dan siap disimpan. |
| **Failure state** | Koordinat tidak sah ditolak; tidak ada titik korup `(0,0)` atau di luar bumi yang masuk basis data. |
| **Edge case** | (1) Pengguna menukar posisi `latitude` dan `longitude` (mis. mengisi `lat = 95.32`, `lon = 5.55`) → langsung tertangkap karena `lat > 90` dan/atau di luar Aceh dengan pesan menyarankan memeriksa apakah lat dan lon tertukar [ASUMSI]. (2) Tanda negatif salah (mis. `lat = -5.55`, berada di Samudra Hindia selatan Lampung alih-alih Aceh di utara khatulistiwa) → tertangkap oleh pemeriksaan wilayah Aceh. (3) Titik pembangkit/GI berada di Pulau Weh (Sabang) atau Pulau Simeulue → termasuk `MultiPolygon` Aceh sehingga dinyatakan valid. |
| **Dependensi** | FR-GI-003/004/007, FR-PBK-003/004/007, FR-MAP-002 (`BATAS_WILAYAH`), FR-VAL-004, FR-VAL-005, FR-VAL-007. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §4 catatan, §4.1, §4.2, §10 (*"Memastikan koordinat titik berada pada lokasi aset yang benar"*), §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna mengisi formulir GI atau Pembangkit dengan koordinat valid di dalam wilayah Aceh (termasuk Sabang/Simeulue) yang selaras dengan kabupaten/kota terpilih, **When** FR-VAL-002 dijalankan di server, **Then** koordinat dinyatakan `VALID` tanpa peringatan.
2. **Given** pengguna memasukkan `latitude = 95.32` dan `longitude = 5.55` (tertukar) atau `(0, 0)` atau teks non-numerik, **When** formulir dikirim ke server, **Then** server menolak penyimpanan dengan HTTP 422 dan pesan kesalahan jelas pada field koordinat.
3. **Given** pengguna memasukkan koordinat valid WGS84 tetapi berada jauh di luar batas Provinsi Aceh (mis. `-6.20, 106.81`), **When** FR-VAL-002 memeriksa wilayah, **Then** sistem memicu galat/peringatan luar wilayah Aceh sesuai kebijakan `[TBD-VAL-2]` dan tidak menyimpannya secara diam-diam sebagai data bersih.
4. **Given** pengguna memasukkan koordinat yang berada di dalam Aceh namun jatuh di kabupaten berbeda dari dropdown `kabupaten_kota_id`, **When** FR-VAL-002 berjalan, **Then** sistem menampilkan peringatan ketidaksesuaian wilayah yang menyebutkan nama kabupaten hasil deteksi koordinat.

---

### FR-VAL-003 — Validasi geometri jalur

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-003 |
| **Nama** | Validasi geometri jalur |
| **Deskripsi** | Memvalidasi data geometri GeoJSON untuk Jaringan Transmisi (FR-TRM-005) agar memenuhi struktur GeoJSON sah (`LineString` atau `MultiLineString`), memiliki koordinat WGS84 valid, tidak kosong/rusak, sesuai batas cakupan geografis, tidak melebihi batas ukuran/kompleksitas payload, serta mendeteksi indikasi garis lurus perkiraan antarkota. |
| **Tujuan bisnis** | Menegakkan ketentuan ketat PDF §4 catatan (*"Jalur transmisi harus menggunakan geometri jalur sebenarnya, bukan garis perkiraan antarkota"*) dan §10 (*"Memastikan jalur transmisi mengikuti geometri yang sesuai"*). |
| **Peran pengguna** | Admin, Petugas (penginput/pengunggah geometri jalur Transmisi); Sistem (pengeksekusi validasi). |
| **Prasyarat** | Input geometri GeoJSON (dari unggah berkas, tempel JSON, atau gambar/edit di peta pada FR-TRM-005); batas wilayah Aceh (`BATAS_WILAYAH`) tersedia; kebijakan batas ukuran & ambang garis perkiraan (`[TBD-VAL-3]`) ditetapkan. |
| **Pemicu** | Pengguna mengunggah, menempel, menggambar, atau menyimpan geometri jalur Transmisi pada FR-TRM-005. |

**Alur utama**
1. Pengguna menyerahkan geometri GeoJSON pada modul Transmisi (FR-TRM-005).
2. Validator server memverifikasi ukuran berkas/payload tidak melampaui batas maksimum (`[TBD-VAL-3]`, rekomendasi 5 MB) dan sintaks JSON dapat di-parse tanpa error.
3. Validator menormalisasi dan memeriksa skema GeoJSON (RFC 7946):
   - Jika berupa `Feature` tunggal atau `FeatureCollection` berisi tepat 1 geometri garis, ekstrak objek `geometry`-nya (atau tolak bila berisi banyak fitur berbeda dengan pesan jelas [ASUMSI]);
   - Properti `geometry.type` wajib `LineString` atau `MultiLineString` (tolak `Point`, `Polygon`, `GeometryCollection`, dll.);
   - Array `coordinates` tidak boleh kosong; setiap `LineString` (dan setiap segmen dalam `MultiLineString`) wajib memiliki minimal **2 pasangan koordinat** `[longitude, latitude]` dan panjang geometri total > 0 (tidak seluruh titik identik);
   - Seluruh angka koordinat wajib terbatas (*finite*), `longitude` ∈ `[-180, 180]`, `latitude` ∈ `[-90, 90]`, tanpa `(0,0)`;
   - Jumlah total simpul (*vertex*) tidak melampaui batas maksimum (`[TBD-VAL-3]`).
4. **Pemeriksaan geografis & anti-garis perkiraan:**
   - Memeriksa apakah minimal sebagian besar/seluruh segmen berada dalam wilayah Aceh (`BATAS_WILAYAH`); jika segmen keluar batas Aceh (mis. jalur interkoneksi Aceh–Sumatera Utara), tampilkan peringatan & minta konfirmasi (kebijakan blokir vs konfirmasi = `[TBD-VAL-3]`);
   - Memeriksa indikasi **garis perkiraan antarkota**: apabila geometri hanya terdiri dari tepat 2 simpul (garis lurus tunggal) dengan jarak haversine melebihi ambang wajar (`[TBD-VAL-3]`, rekomendasi > 5 km), sistem memunculkan **peringatan keras** bahwa jalur tampak seperti garis lurus perkiraan dan menanyakan konfirmasi bahwa geometri berasal dari data jalur sebenarnya (serta menandai *"Perlu diperiksa"* pada FR-VAL-007 jika tetap dilanjutkan).
5. Jika lolos validasi, geometri bersih diteruskan ke FR-VAL-004 (duplikasi) dan disimpan di `TRANSMISI`.

**Alur alternatif**
- A1. Pengguna mengunggah berkas `.geojson` berisi banyak `Feature` (lebih dari 1 jalur dalam satu berkas) → sistem menolak untuk form satu jalur dengan pesan *"Berkas memuat lebih dari satu jalur; unggah tepat satu geometri jalur (LineString/MultiLineString)"* [ASUMSI].
- A2. Koordinat pada GeoJSON menyertakan nilai ketinggian (*Z-coordinate* `[lon, lat, elev]`) → validator dapat menerima angka Z numerik valid atau menormalkannya menjadi 2D `[lon, lat]` secara konsisten [ASUMSI].
- A3. Geometri dikosongkan pada mode pembuatan draf awal atribut (FR-TRM-003) sebelum geometri diinput pada FR-TRM-005 → diperbolehkan hanya jika kebijakan FR-TRM-003/005 mengizinkan simpan atribut dulu, dengan otomatis memberi penanda *"Belum lengkap"* di FR-VAL-007 dan tidak merendernya di peta (BR-306).

**Perilaku sistem yang diharapkan**
- Pesan kesalahan menyebutkan penyebab spesifik (mis. *"Tipe geometri 'Polygon' tidak didukung; gunakan LineString atau MultiLineString"*, atau *"Segmen ke-2 memiliki koordinat tidak valid pada titik ke-14"*).
- Geometri tervalidasi disimpan dalam struktur standar WGS84 agar langsung kompatibel dengan Leaflet.js (FR-MAP-005) dan query spasial MySQL (FR-MAP-009).

| Field | Isi |
|---|---|
| **Input** | String/berkas GeoJSON geometri jalur Transmisi; opsional ID GI asal & tujuan (untuk pemeriksaan keselarasan jarak ujung jalur [ASUMSI]); bendera konfirmasi peringatan. |
| **Output** | Status validasi (`VALID`, `WARNING_NEEDS_CONFIRM`, `INVALID`), geometri GeoJSON ternormalisasi, perhitungan panjang perkiraan (bantu), dan daftar kesalahan/peringatan spesifik. |
| **Aturan validasi** | JSON valid; ukuran ≤ batas `[TBD-VAL-3]`; tipe hanya `LineString` / `MultiLineString`; tiap segmen ≥ 2 titik tidak identik; seluruh pasangan `[lon, lat]` dalam rentang WGS84 & bukan `(0,0)`; jumlah vertex ≤ batas `[TBD-VAL-3]`; pemeriksaan wilayah Aceh & deteksi garis lurus 2 titik jarak jauh (`[TBD-VAL-3]`). |
| **Aturan bisnis** | BR-701, BR-702, BR-705, BR-710, BR-714. |
| **Penanganan error** | JSON rusak / tipe bukan garis / koordinat di luar WGS84 / melebihi batas ukuran → HTTP 422, penyimpanan dibatalkan, pesan spesifik ditampilkan. Peringatan garis lurus perkiraan atau lintasan luar Aceh → tampilkan dialog/banner peringatan beserta pratinjau jalur pada peta sebelum dapat disimpan. |
| **Empty state** | Jika geometri belum diisi (pada alur FR-TRM-003 yang mengizinkan input bertahap) → tampilkan status *"Geometri jalur belum diunggah (tidak akan tampil di peta)"*. |
| **Loading state** | Indikator pemuatan *"Memvalidasi geometri jalur..."* selama parsing dan pengecekan simpul di server. |
| **Success state** | Geometri valid, dirender pada pratinjau peta dengan benar, dan tersimpan utuh di `TRANSMISI`. |
| **Failure state** | Geometri korup/tidak sah ditolak total; geometri lama (pada mode Ubah) tetap utuh tidak tertimpa. |
| **Edge case** | (1) Urutan koordinat GeoJSON terbalik `[lat, lon]` alih-alih `[lon, lat]` (mis. `[5.55, 95.32]`) → tertangkap karena nilai kedua `> 90` (melampaui batas latitude) dengan pesan khusus *"Periksa urutan koordinat GeoJSON: harus [longitude, latitude]"* [ASUMSI]. (2) GeoJSON memakai CRS proyeksi (mis. UTM meter seperti `[754123, 612345]`) bukan WGS84 → tertangkap di luar rentang `-180..180` / `-90..90` dengan pesan *"Gunakan sistem koordinat WGS84 (EPSG:4326)"*. (3) Jalur memiliki beberapa simpul identik berurutan (nol panjang antar-simpul) → dibersihkan atau ditolak bila total panjang jalur menjadi nol. (4) Jalur interkoneksi berakhir di provinsi Sumatera Utara → hanya menampilkan peringatan lintas batas yang dapat dikonfirmasi (rekomendasi `[TBD-VAL-3]`). |
| **Dependensi** | FR-TRM-003, FR-TRM-005, FR-MAP-002 (`BATAS_WILAYAH`), FR-MAP-005, FR-VAL-004, FR-VAL-005, FR-VAL-007. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §2 (GeoJSON), §4 catatan (geometri jalur sebenarnya, bukan garis perkiraan antarkota), §4.3, §10 (*"Memastikan jalur transmisi mengikuti geometri yang sesuai"*), §12 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [activity-01-input-geometri-transmisi.md](../11-diagrams/uml-lain/activity-01-input-geometri-transmisi.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna menyerahkan GeoJSON `LineString` atau `MultiLineString` valid dalam WGS84 yang mengikuti jalur transmisi di wilayah Aceh, **When** FR-VAL-003 dijalankan di server, **Then** geometri dinyatakan `VALID` dan siap disimpan serta dirender pada FR-MAP-005.
2. **Given** pengguna mengunggah GeoJSON bertipe `Point` atau `Polygon`, atau file JSON yang sintaksnya rusak, **When** server memvalidasi geometri, **Then** penyimpanan ditolak (HTTP 422) dengan pesan yang menjelaskan kesalahan tipe/sintaks secara spesifik.
3. **Given** pengguna mengunggah GeoJSON dengan urutan koordinat terbalik `[lat, lon]` (mis. `[5.55, 95.32]`) atau sistem koordinat UTM non-WGS84, **When** FR-VAL-003 memeriksa pasangan koordinat, **Then** server menolak dengan HTTP 422 dan pesan panduan penggunaan WGS84 `[longitude, latitude]`.
4. **Given** pengguna menyerahkan `LineString` yang hanya berisi 2 titik lurus dengan jarak melebihi ambang deteksi (`[TBD-VAL-3]`), **When** FR-VAL-003 memeriksa indikasi garis perkiraan, **Then** sistem memunculkan peringatan keras bahwa geometri tampak seperti garis perkiraan antarkota dan tidak menyimpannya tanpa peninjauan/konfirmasi eksplisit.

---

### FR-VAL-004 — Deteksi duplikasi data

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-004 |
| **Nama** | Deteksi duplikasi data |
| **Deskripsi** | Memeriksa potensi duplikasi saat penambahan atau pembaruan data Gardu Induk, Pembangkit, maupun Jaringan Transmisi terhadap seluruh aset aktif di basis data: memblokir duplikasi keras (`kode_aset` identik) dan mendeteksi kandidat duplikasi lunak (kemiripan nama/wilayah, kedekatan koordinat titik, atau pasangan GI/jalur sama) beserta ringkasan pembanding. |
| **Tujuan bisnis** | Menjaga integritas statistik dashboard, akurasi peta, dan keandalan rekap laporan agar satu aset fisik tidak tercatat ganda (PDF §10 *"Memeriksa duplikasi data dan kelengkapan atribut"*). |
| **Peran pengguna** | Admin, Petugas (penerima peringatan/penolakan saat simpan/ubah); Sistem (pengeksekusi pemeriksaan). |
| **Prasyarat** | Input telah lolos FR-VAL-001 dan (jika relevan) FR-VAL-002/003; daftar catatan aktif pada entitas target (`GARDU_INDUK`, `PEMBANGKIT`, atau `TRANSMISI`) tersedia; ambang kemiripan & jarak (`[TBD-VAL-4]`) terkonfigurasi. |
| **Pemicu** | Pengiriman formulir Tambah/Ubah pada FR-GI-003/004, FR-PBK-003/004, atau FR-TRM-003/004/005. |

**Alur utama**
1. Setelah validasi atribut dan spasial selesai, validator duplikasi server menerima payload aset dan konteks (`create` atau `update` beserta `exclude_id`).
2. **Pemeriksaan Duplikasi Keras (Blokir):**
   - Jika `kode_aset` diisi (tidak kosong): server memeriksa apakah sudah ada catatan aktif (`dihapus_pada IS NULL`, `id != exclude_id`) dengan `kode_aset` ternormalisasi sama (tidak peka huruf besar/kecil & spasi tepi [ASUMSI]) pada jenis aset yang sama (atau lintas jenis sesuai `[TBD-VAL-4]`).
   - Jika ditemukan → penyimpanan **diblokir** (HTTP 409/422) dengan pesan jelas yang menyebut aset eksisting pemilik kode tersebut.
3. **Pemeriksaan Duplikasi Lunak (Kandidat Duplikat):**
   - **Untuk GI & Pembangkit:** mencari catatan aktif sejenis (`id != exclude_id`) yang memiliki (a) nama ternormalisasi identik/sangat mirip pada `kabupaten_kota_id` yang sama, ATAU (b) jarak haversine koordinat lebih kecil dari ambang jarak (`[TBD-VAL-4]`, rekomendasi 100 meter).
   - **Untuk Transmisi:** mencari catatan aktif (`id != exclude_id`) yang memiliki (a) nama/identitas jalur ternormalisasi identik, ATAU (b) kombinasi `gi_asal_id`–`gi_tujuan_id` dan `kategori_tegangan_id` yang sama (mempertimbangkan urutan bolak-balik A→B dan B→A [ASUMSI]).
4. Jika tidak ada kandidat duplikat → lanjut ke penyimpanan (FR-VAL-005 & commit).
5. Jika ditemukan satu atau lebih kandidat duplikat lunak dan pengguna belum memberi konfirmasi → sistem mengembalikan daftar kandidat duplikat (nama, kode aset, kabupaten/kota, status, tautan detail pembanding, serta alasan kemiripan mis. *"Jarak 35 m dari GI X"*) dan meminta pengguna memilih **Batal / Periksa aset eksisting** atau **Konfirmasi bukan duplikat & simpan** (apabila kebijakan `[TBD-VAL-4]` mengizinkan konfirmasi; jika dikonfirmasi, aset dapat diberi penanda *"Perlu diperiksa"* di FR-VAL-007 dan konfirmasinya dicatat di `AUDIT_LOG`).

**Alur alternatif**
- A1. Pengguna memilih **Batal** setelah melihat kandidat duplikat → tidak ada data ganda tersimpan; pengguna dapat membuka dan memperbarui aset yang sudah ada.
- A2. Dua pengguna mengirim aset baru dengan `kode_aset` sama pada milidetik bersamaan (*race condition*) → indeks `UNIQUE` pada MySQL (untuk `kode_aset` aktif) menjamin penolakan bersih dan server mengembalikan pesan duplikasi yang ramah, bukan error SQL mentah [ASUMSI].
- A3. Aset lama sudah di-soft-delete → secara default dikecualikan dari pemeriksaan duplikasi aktif (kecuali jika PLN menetapkan `kode_aset` terhapus tidak boleh dipakai ulang, `[TBD-VAL-4]`).

**Perilaku sistem yang diharapkan**
- Pada operasi **Ubah**, ID aset yang sedang diedit selalu dikecualikan agar tidak memicu duplikasi terhadap dirinya sendiri.
- Kandidat duplikat ditampilkan berdampingan secara ringkas agar pengguna dapat membedakan aset berbeda yang memang berdekatan (mis. dua unit pembangkit berbeda di satu kompleks) dari entri ganda tidak disengaja.
- Seluruh konfirmasi "tetap simpan meski ada kandidat duplikat" dicatat dalam `AUDIT_LOG` untuk keterlacakan pemeriksaan Admin.

| Field | Isi |
|---|---|
| **Input** | Jenis aset (`gi`, `pembangkit`, `transmisi`); `exclude_id` (pada ubah); `kode_aset`; `nama`; `kabupaten_kota_id`; `latitude`/`longitude` (titik) atau `gi_asal_id`/`gi_tujuan_id`/`kategori_tegangan_id` (jalur); bendera konfirmasi duplikat lunak + alasan (opsional [ASUMSI]). |
| **Output** | Status pemeriksaan (`NO_DUPLICATE`, `HARD_DUPLICATE_BLOCKED`, atau `SOFT_DUPLICATE_CANDIDATES`), beserta daftar ringkas kandidat duplikat dan alasan kemiripan. |
| **Aturan validasi** | Normalisasi string (`trim`, `lowercase`, hapus spasi ganda); `kode_aset` unik pada catatan aktif; ambang jarak haversine & kemiripan nama mengikuti `[TBD-VAL-4]`. |
| **Aturan bisnis** | BR-701, BR-702, BR-706, BR-710, BR-714. |
| **Penanganan error** | Duplikasi keras `kode_aset` → HTTP 409/422, penyimpanan diblokir, pesan spesifik pada field `kode_aset`. Duplikasi lunak belum dikonfirmasi → tampilkan dialog/panel kandidat duplikat; input formulir tetap utuh. Gagal query pemeriksaan → batalkan penyimpanan (HTTP 500) + pesan coba lagi. |
| **Empty state** | Tidak ditemukan duplikat → tidak menampilkan peringatan apa pun; langsung lanjut simpan. |
| **Loading state** | Berjalan dalam proses *loading state* saat pengiriman formulir tambah/ubah. |
| **Success state** | Tidak ada duplikasi keras; data bersih (atau terkonfirmasi bukan duplikat) tersimpan aman tanpa entri ganda. |
| **Failure state** | Penyimpanan dibatalkan bila melanggar keunikan `kode_aset` atau bila pengguna membatalkan setelah meninjau kandidat duplikat; tidak ada data masuk ke basis data. |
| **Edge case** | (1) `kode_aset` kosong (`NULL`) pada banyak aset → **tidak** dianggap duplikat satu sama lain (beberapa `NULL` diperbolehkan pada constraint unik MySQL). (2) `kode_aset` berbeda hanya pada huruf besar/kecil atau spasi tepi (`" GI-01 "` vs `"gi-01"`) → dianggap identik dan diblokir. (3) Jalur Transmisi multi-sirkit paralel antara GI A dan GI B yang memang merupakan dua entri berbeda sesuai standar PLN → masuk kategori duplikat lunak sehingga tetap dapat disimpan setelah dikonfirmasi. (4) Pembangkit dan GI berada bersebelahan di koordinat berjarak 50 m → pemeriksaan jarak membandingkan aset **sejenis** agar GI tidak dianggap duplikat dari Pembangkit [ASUMSI]. |
| **Dependensi** | FR-GI-003/004, FR-PBK-003/004, FR-TRM-003/004/005, FR-VAL-001..003, FR-VAL-007, FR-AUD-001. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §10 (*"Memeriksa duplikasi data dan kelengkapan atribut"*) |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** terdapat aset aktif dengan `kode_aset = "GI-ACH-01"`, **When** pengguna mencoba menambahkan aset baru sejenis dengan `kode_aset = " gi-ach-01 "`, **Then** server memblokir penyimpanan (duplikasi keras) dan menampilkan pesan bahwa kode aset tersebut sudah digunakan.
2. **Given** terdapat dua aset aktif yang tidak mengisi `kode_aset` (bernilai `NULL`), **When** pengguna menambahkan aset ketiga tanpa `kode_aset`, **Then** pemeriksaan keunikan `kode_aset` tidak menganggap `NULL` sebagai duplikat dan penyimpanan berjalan normal.
3. **Given** terdapat Pembangkit aktif pada koordinat tertentu di Kabupaten X, **When** pengguna menambahkan Pembangkit baru dengan nama sama di Kabupaten X atau pada jarak lebih dekat dari ambang jarak (`[TBD-VAL-4]`), **Then** sistem menampilkan daftar kandidat duplikat pembanding sebelum data disimpan.
4. **Given** pengguna mengubah atribut status pada GI eksisting tanpa mengubah nama, kode aset, dan koordinatnya, **When** FR-VAL-004 dijalankan, **Then** sistem mengecualikan ID GI tersebut sendiri sehingga tidak memunculkan peringatan duplikasi palsu.

---

### FR-VAL-005 — Pencatatan sumber & waktu pembaruan data

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-005 |
| **Nama** | Pencatatan sumber & waktu pembaruan data |
| **Deskripsi** | Memastikan setiap data infrastruktur (GI, Pembangkit, Transmisi) dan dokumentasinya menyimpan catatan **sumber data** (referensi `SUMBER_DATA` atau deskripsi sumber resmi) serta **waktu pembaruan** (`diperbarui_pada`) dan identitas pengguna pembuat/pembaru (`dibuat_oleh`, `dibuat_pada`, `diubah_oleh`) yang diisi otomatis oleh server pada setiap aksi tambah/ubah. |
| **Tujuan bisnis** | Memenuhi prinsip utama PDF §1 (*"informasi bersumber jelas"*) dan ketentuan PDF §10 (*"Mencatat sumber dan waktu pembaruan data"*) agar pengguna dapat menilai keandalan dan kebaruan informasi pada peta maupun laporan. |
| **Peran pengguna** | Admin, Petugas (pengisi informasi sumber data); Sistem (pengisi stempel waktu & pelaku otomatis); Viewer (pembaca sumber & waktu pembaruan sesuai izin FR-VAL-006). |
| **Prasyarat** | Entitas `SUMBER_DATA` (atau kolom sumber) dan kolom metadata waktu/pengguna tersedia pada `GARDU_INDUK`, `PEMBANGKIT`, `TRANSMISI`, dan `DOKUMEN_PENDUKUNG`; jam server sinkron (NTP) dan zona waktu standar disepakati (`[TBD-VAL-5]`). |
| **Pemicu** | Setiap operasi simpan baru (FR-GI-003, FR-PBK-003, FR-TRM-003), ubah data/geometri (FR-GI-004, FR-PBK-004, FR-TRM-004/005), atau unggah/hapus dokumentasi pendukung (FR-GI-006, FR-PBK-006, FR-TRM-007). |

**Alur utama**
1. Pada formulir tambah/ubah aset infrastruktur, sistem menampilkan bagian **Sumber Data** (pilihan referensi `SUMBER_DATA` dan/atau teks nama sumber resmi + opsional tanggal rujukan/nomor dokumen sumber [ASUMSI]; status wajib/opsional & daftar sumber resmi = `[TBD-VAL-5]`).
2. Pengguna mengisi atau memperbarui keterangan sumber data (termasuk sumber koordinat/geometri) lalu mengirim formulir.
3. Server memvalidasi kelengkapan dan format `sumber_data` (sesuai kebijakan wajib/opsional `[TBD-VAL-5]`).
4. Saat transaksi penyimpanan dieksekusi di server, sistem secara otomatis mengisi:
   - Pada aksi **Tambah**: `dibuat_oleh = current_user_id`, `dibuat_pada = NOW()`, `diubah_oleh = current_user_id`, `diperbarui_pada = NOW()`;
   - Pada aksi **Ubah** (atau perubahan geometri/dokumen terkait): `diubah_oleh = current_user_id`, `diperbarui_pada = NOW()` (tanpa mengubah `dibuat_oleh` dan `dibuat_pada`).
5. Nilai `sumber_data` dan `diperbarui_pada` ditampilkan secara konsisten pada halaman detail (FR-GI-002, FR-PBK-002, FR-TRM-002), popup/panel detail peta (FR-MAP-006), daftar tabel, dan laporan (FR-RPT-001) dengan menghormati batasan visibilitas Viewer (FR-VAL-006).

**Alur alternatif**
- A1. Pengguna mencoba mengirimkan nilai `diperbarui_pada`, `dibuat_pada`, atau `diubah_oleh` buatan sendiri dalam body POST → server sepenuhnya mengabaikan nilai klien tersebut dan selalu mengisi dari jam server + sesi login (BR-707).
- A2. Admin mengubah data melalui skrip migrasi/impor data awal dari berkas resmi PLN → impor tetap wajib mengisi kolom `sumber_data` (mis. nama berkas resmi PLN & tanggal terima) dan waktu impor [ASUMSI].

**Perilaku sistem yang diharapkan**
- Stempel waktu disimpan secara seragam di basis data (rekomendasi: konsisten UTC atau WIB) dan diformat jelas dengan penanda zona waktu (mis. `WIB`) pada seluruh tampilan dan laporan (`[TBD-VAL-5]`).
- Pembaruan `diperbarui_pada` terjadi dalam transaksi atomik yang sama dengan penyimpanan aset sehingga tidak pernah terjadi data berubah namun waktu pembaruan tidak ikut bergerak.
- Data yang tidak memiliki keterangan sumber (apabila kebijakan `[TBD-VAL-5]` mengizinkan opsional sementara) otomatis ditandai oleh FR-VAL-007 agar segera dilengkapi.

| Field | Isi |
|---|---|
| **Input** | `sumber_data_id` (FK → `SUMBER_DATA`) dan/atau `keterangan_sumber` (teks), opsional `tanggal_sumber`; sesi pengguna aktif & waktu server (otomatis). |
| **Output** | Metadata sumber data, `dibuat_oleh`, `dibuat_pada`, `diubah_oleh`, dan `diperbarui_pada` tersimpan di basis data dan tampil pada UI/laporan sesuai role. |
| **Aturan validasi** | Bila `sumber_data` wajib (`[TBD-VAL-5]`): tidak boleh kosong setelah *trim*, panjang maks `[TBD]`; bila memakai `sumber_data_id`, ID harus ada di `SUMBER_DATA`; `tanggal_sumber` (jika diisi) tidak boleh di masa depan [ASUMSI]; stempel waktu sistem selalu *read-only* dari sisi klien. |
| **Aturan bisnis** | BR-701, BR-702, BR-707, BR-710, BR-714. |
| **Penanganan error** | Sumber data kosong (saat kebijakan mewajibkan) → HTTP 422 dengan pesan *"Sumber data wajib diisi untuk menjaga kejelasan asal informasi"*. Kegagalan penyimpanan metadata → rollback penuh transaksi penyimpanan aset. |
| **Empty state** | Untuk data lama/opsional yang belum memiliki `sumber_data` → ditampilkan `"Sumber belum dicatat"` (dan diberi penanda FR-VAL-007); `diperbarui_pada` tidak pernah kosong karena selalu diisi server. |
| **Loading state** | Mengikuti *loading state* operasi simpan/ubah pada formulir induk. |
| **Success state** | Sumber data, identitas pelaku, dan waktu pembaruan terbaru langsung tercatat akurat dan tampil di halaman detail serta panel peta. |
| **Failure state** | Tidak ada pembaruan waktu parsial jika penyimpanan aset gagal. |
| **Edge case** | (1) Akun pengguna pembuat/pembaru di kemudian hari dinonaktifkan (FR-USR-004) → nama pengguna tersebut tetap terbaca di metadata riwayat (referensi tidak dihapus/NULL). (2) Pengguna mengubah hanya dokumentasi pendukung (FR-GI-006/FR-PBK-006/FR-TRM-007) → `diperbarui_pada` aset induk turut diperbarui agar mencerminkan perubahan terbaru [ASUMSI]. (3) Pengguna mengubah zona waktu komputer lokalnya → tidak memengaruhi stempel waktu karena `diperbarui_pada` berasal dari jam server. |
| **Dependensi** | FR-AUTH-002/003, FR-GI-002..006, FR-PBK-002..006, FR-TRM-002..007, FR-MAP-006, FR-RPT-001, FR-VAL-006, FR-VAL-007, FR-AUD-001. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1 (*"informasi bersumber jelas"*), §10 (*"Mencatat sumber dan waktu pembaruan data"*) |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** Admin atau Petugas menambahkan aset infrastruktur baru beserta keterangan `sumber_data`, **When** data disimpan, **Then** server menyimpan `sumber_data` dan secara otomatis mengisi `dibuat_oleh`, `dibuat_pada`, `diubah_oleh`, dan `diperbarui_pada` berdasarkan sesi dan waktu server.
2. **Given** pengguna mengubah salah satu atribut aset eksisting, **When** perubahan berhasil disimpan, **Then** `diperbarui_pada` dan `diubah_oleh` diperbarui ke waktu dan pengguna terbaru, sementara `dibuat_oleh` dan `dibuat_pada` tetap tidak berubah.
3. **Given** pengguna mencoba menyisipkan nilai `diperbarui_pada` palsu melalui request HTTP POST/PUT, **When** server memproses penyimpanan, **Then** nilai buatan klien diabaikan dan server tetap mencatat waktu server aktual.
4. **Given** aset telah tersimpan dengan `sumber_data` dan `diperbarui_pada`, **When** pengguna membuka halaman detail aset dan panel detail peta (FR-MAP-006), **Then** kedua tampilan menampilkan nilai sumber data dan waktu pembaruan yang identik (dengan mematuhi FR-VAL-006 untuk Viewer).

---

### FR-VAL-006 — Pembatasan atribut/dokumen yang tidak dipublikasikan (visibilitas)

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-006 |
| **Nama** | Pembatasan atribut/dokumen yang tidak dipublikasikan (visibilitas) |
| **Deskripsi** | Mekanisme terpusat di sisi server untuk membatasi atribut aset (GI, Pembangkit, Transmisi) dan berkas `DOKUMEN_PENDUKUNG` mana saja yang boleh diakses atau disembunyikan berdasarkan role pengguna—khususnya untuk **Viewer**—di seluruh permukaan sistem (tabel, detail, payload GeoJSON peta, pencarian, unduhan berkas, dan laporan). **Status daftar final atribut & dokumen Viewer = `[TBD-VAL-6]`.** |
| **Tujuan bisnis** | Melindungi kerahasiaan data dan dokumen operasional PLN yang tidak boleh dipublikasikan sambil tetap memungkinkan pemantauan sesuai hak akses peran (PDF §1, §9, §10 *"Membatasi akses terhadap dokumen atau atribut yang tidak boleh dipublikasikan"*, §12). |
| **Peran pengguna** | Sistem (penegak penyaringan otomatis pada setiap respons); Admin (melihat penuh & mengelola penandaan visibilitas dokumen / konfigurasi visibilitas `[TBD]`); Petugas (melihat sesuai izin & menandai visibilitas dokumen saat unggah bila diizinkan); Viewer (hanya menerima atribut & dokumen yang diizinkan). |
| **Prasyarat** | Otorisasi role aktif (FR-AUTH-004); matriks kebijakan visibilitas atribut per role tersimpan terpusat (dengan default konservatif `[TBD-VAL-6]`); setiap baris `DOKUMEN_PENDUKUNG` memiliki flag visibilitas (`internal` / `viewer_allowed`). |
| **Pemicu** | Setiap permintaan baca data infrastruktur (FR-GI-001/002, FR-PBK-001/002, FR-TRM-001/002), muat layer GeoJSON & detail peta (FR-MAP-003..006/008/009), unduh/lihat dokumentasi (FR-GI-006, FR-PBK-006, FR-TRM-007), ringkasan dashboard Viewer (FR-DASH-003), dan rekap/ekspor laporan (FR-RPT-001..005). |

**Alur utama**
1. Pengguna meminta data infrastruktur, GeoJSON peta, hasil pencarian, berkas dokumen, atau ekspor laporan.
2. Server mengidentifikasi role pengguna dari sesi (FR-AUTH-004/005).
3. Lapisan penyaring visibilitas (*serializer/projection* terpusat di PHP [ASUMSI]) membaca aturan visibilitas untuk role tersebut:
   - **Untuk atribut:** memilih hanya daftar kolom yang diizinkan (daftar putih/*allowlist*) bagi role pengguna; kolom non-publik untuk Viewer **dihapus sepenuhnya** dari query/HTML/JSON/CSV/PDF dan tidak disertakan dalam pencocokan kata kunci pencarian maupun opsi filter;
   - **Untuk dokumen (`DOKUMEN_PENDUKUNG`):** bagi Viewer, hanya menampilkan dan mengizinkan unduh dokumen yang berstatus `viewer_allowed`; dokumen berstatus `internal` (default saat unggah) tidak disertakan dalam daftar dan ditolak (HTTP 403) jika URL endpoint unduhnya dipanggil langsung.
4. Server mengembalikan keluaran terfilter ke klien.
5. Jika Admin memperbarui status visibilitas suatu dokumen (atau memperbarui matriks visibilitas atribut bila dikonfigurasi `[TBD-VAL-6]`), perubahan langsung berlaku pada permintaan berikutnya dan dicatat di `AUDIT_LOG` (FR-AUD-001).

**Alur alternatif**
- A1. PLN memutuskan bahwa suatu atribut tertentu (mis. `kode_aset` atau `keterangan_sumber`) boleh dibuka atau harus ditutup untuk Viewer saat konfirmasi PDF §12 → perubahan dilakukan pada konfigurasi/matriks visibilitas terpusat tanpa harus mengubah kode di puluhan halaman terpisah.
- A2. Pengguna belum login (bila FR-AUTH-005 mengizinkan akses Viewer tanpa login `[TBD]`) → dikenakan pembatasan setidaknya seketat (atau lebih ketat daripada) role Viewer.
- A3. Seluruh dokumen pada suatu aset berstatus `internal` → bagi Viewer bagian dokumentasi tampil kosong (*empty state*) tanpa mengindikasikan jumlah dokumen internal yang tersembunyi (*no existence leak* [ASUMSI]).

**Perilaku sistem yang diharapkan**
- Mengikuti prinsip **deny-by-default** untuk atribut baru dan dokumen baru: dokumen baru otomatis `internal` sampai secara sadar ditandai `viewer_allowed` oleh Admin/Petugas berizin, dan atribut baru tidak otomatis terbuka ke Viewer sebelum masuk *allowlist* [ASUMSI].
- Penegakan 100% di sisi server (BR-708, BR-709): menyembunyikan elemen lewat CSS/JavaScript saja dinyatakan **gagal** uji penerimaan.
- Tidak ada kebocoran tidak langsung melalui fitur pencarian (FR-MAP-008, FR-GI/PBK/TRM-001), pengurutan kolom, atau ekspor laporan (FR-RPT-003/005).

| Field | Isi |
|---|---|
| **Input** | Role pengguna dari sesi server; permintaan data (entitas/ID/query/ekspor) atau ID dokumen; aturan matriks visibilitas terpusat (`[TBD-VAL-6]`). |
| **Output** | Objek HTML/JSON/GeoJSON/laporan yang hanya berisi atribut *allowlist* untuk role tersebut; atau aliran berkas dokumen yang diizinkan; atau penolakan HTTP 403 untuk akses dokumen/atribut terlarang. |
| **Aturan validasi** | Daftar atribut yang dikembalikan wajib merupakan himpunan bagian dari *allowlist* role; status visibilitas dokumen hanya dari nilai valid (`internal`, `viewer_allowed`); parameter pencarian/filter/urut dari Viewer ditolak/diabaikan bila merujuk kolom di luar *allowlist*. |
| **Aturan bisnis** | BR-702, BR-708, BR-709. |
| **Penanganan error** | Viewer mengakses endpoint unduh dokumen berstatus `internal` → HTTP 403 (*"Anda tidak memiliki izin untuk mengakses dokumen ini"*). Gagal membaca konfigurasi matriks visibilitas → *fail-closed* (terapkan profil paling restriktif untuk non-Admin, jangan pernah membuka seluruh kolom secara otomatis! [ASUMSI]). |
| **Empty state** | Tidak ada dokumen yang berstatus `viewer_allowed` untuk aset tertentu → tampilan Viewer tidak membocorkan adanya dokumen internal, hanya menampilkan *"Tidak ada dokumentasi yang tersedia"* (atau menyembunyikan bagian dokumen). |
| **Loading state** | Transparan (berjalan di sisi server dalam waktu respons permintaan induk). |
| **Success state** | Setiap role menerima tepat atribut dan dokumen yang menjadi haknya secara konsisten di seluruh modul (tabel, detail, peta, pencarian, unduhan, laporan). |
| **Failure state** | Mode *fail-closed*: bila pengecekan izin gagal karena kesalahan sistem, akses terhadap data/dokumen diblokir (HTTP 403/500) daripada membiarkan data sensitif bocor. |
| **Edge case** | (1) Viewer mencoba menebak URL berkas di server (mis. `/uploads/dokumen1.pdf`) → berkas disimpan di luar webroot sehingga akses langsung web server selalu gagal (403/404) dan hanya bisa diakses melalui skrip PHP terotorisasi (BR-709). (2) Viewer mengekspor laporan (FR-RPT-003) → kolom yang tersembunyi di tampilan juga tidak ikut terunduh di berkas ekspor. (3) Admin mengubah status dokumen dari `viewer_allowed` menjadi `internal` → URL unduh di tab Viewer yang sudah terbuka langsung ditolak (403) pada klik berikutnya. (4) Penambahan kolom baru pasca konfirmasi format resmi PLN → secara default tertutup untuk Viewer sampai dimasukkan ke *allowlist*. |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-GI-001/002/006, FR-PBK-001/002/006, FR-TRM-001/002/007, FR-MAP-003..009, FR-DASH-003, FR-RPT-001..005, FR-AUD-001. |
| **Prioritas** | P0 (TBD) |
| **Sumber PDF (§)** | §1, §3.3, §4.1, §4.3, §9 (*"Lihat detail infrastruktur: Viewer Ya, sesuai izin"*), §10 (*"Membatasi akses terhadap dokumen atau atribut yang tidak boleh dipublikasikan"*), §12 (*"Atribut yang boleh ditampilkan kepada Viewer"*) |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-01-login-rbac.md](../11-diagrams/flowchart/fc-01-login-rbac.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** matriks visibilitas menetapkan atribut X tidak boleh ditampilkan kepada Viewer (`[TBD-VAL-6]`), **When** pengguna ber-role Viewer mengakses halaman daftar, halaman detail, endpoint GeoJSON peta, dan unduhan laporan, **Then** atribut X tidak muncul pada tampilan HTML maupun di dalam payload JSON/berkas ekspor dari server.
2. **Given** sebuah berkas dokumentasi pendukung diunggah dengan status `internal` (default), **When** Viewer membuka halaman detail/panel peta atau mengakses URL unduh dokumen tersebut secara langsung, **Then** dokumen tidak ditampilkan di daftar Viewer dan akses langsung ke endpoint unduh ditolak server dengan HTTP 403.
3. **Given** atribut X dibatasi bagi Viewer, **When** Viewer mengetik nilai atribut X pada kotak pencarian tabel atau pencarian peta (FR-MAP-008), **Then** sistem tidak mencocokkan kolom X sehingga tidak mengembalikan aset tersebut hanya karena kecocokan atribut rahasia.
4. **Given** berkas dokumentasi tersimpan di server, **When** pihak luar mencoba mengakses berkas secara langsung melalui path web publik tanpa autentikasi, **Then** web server menolak akses (403/404) karena berkas tersimpan di luar direktori web publik.

---

### FR-VAL-007 — Penanda data belum lengkap / perlu diperiksa

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-007 |
| **Nama** | Penanda data belum lengkap / perlu diperiksa |
| **Deskripsi** | Menghitung dan memperbarui secara otomatis status kelengkapan dan pemeriksaan setiap data GI, Pembangkit, dan Transmisi (mis. `Lengkap`, `Belum lengkap`, `Perlu diperiksa` [ASUMSI]) beserta daftar alasan spesifiknya, lalu menampilkannya sebagai indikator pada tabel/detail modul serta sebagai daftar kerja pada Dashboard Admin dan Petugas. |
| **Tujuan bisnis** | Mewujudkan fitur Dashboard Admin (§7.1: *"Data belum lengkap atau menunggu pemeriksaan jika fitur verifikasi digunakan"*) dan Dashboard Petugas (§7.2: *"Daftar data yang belum lengkap atau perlu diperbarui"*) agar kualitas data terus meningkat (PDF §10). |
| **Peran pengguna** | Admin (melihat seluruh daftar & indikator), Petugas (melihat daftar & indikator sesuai kewenangannya), Sistem (menghitung ulang otomatis). Viewer **tidak melihat** penanda kerja internal ini [ASUMSI]. |
| **Prasyarat** | Data aset pada `GARDU_INDUK`, `PEMBANGKIT`, dan `TRANSMISI`; aturan kriteria kelengkapan (`[TBD-VAL-7]`) tersedia; hasil peringatan dari FR-VAL-002, FR-VAL-003, FR-VAL-004, dan FR-VAL-005 tercatat. |
| **Pemicu** | Otomatis setiap kali data aset dibuat, diubah, geometrinya diperbarui, atau dokumen pendukungnya berubah; serta saat Admin/Petugas membuka Dashboard (FR-DASH-001/002) atau memfilter daftar berdasarkan status kelengkapan. |

**Alur utama**
1. Setiap kali aset GI, Pembangkit, atau Transmisi berhasil disimpan atau diperbarui, layanan evaluasi kelengkapan server dijalankan di dalam transaksi yang sama.
2. Layanan mengevaluasi aturan kriteria (`[TBD-VAL-7]`), antara lain:
   - **Kriteria `Belum lengkap`:** satu atau lebih atribut penting yang direkomendasikan masih kosong (mis. untuk GI: `kode_aset`, `tegangan`, `kapasitas`, atau `sumber_data`; untuk Pembangkit: `kode_aset`, `kapasitas_terpasang`, `jumlah_unit`, `tahun_operasi`, atau `sumber_data`; untuk Transmisi: geometri jalur kosong, `gi_asal`/`gi_tujuan`, `tegangan`, `panjang`, atau `sumber_data`);
   - **Kriteria `Perlu diperiksa`:** data lolos simpan dengan peringatan spasial luar batas/beda kabupaten (FR-VAL-002), peringatan garis lurus perkiraan/lintas batas (FR-VAL-003), atau konfirmasi duplikat lunak (FR-VAL-004);
   - **Kriteria `Lengkap`:** seluruh atribut wajib & disarankan terisi dan tidak ada peringatan terbuka.
3. Sistem menyimpan status `penanda_kelengkapan` dan rincian daftar item penyebab (mis. JSON/daftar terstruktur *"Kapasitas terpasang belum diisi; Geometri belum diunggah"* [ASUMSI]) pada catatan aset.
4. Indikator badge tampil pada daftar dan detail modul (untuk Admin/Petugas), dan daftar ringkas aset berstatus `Belum lengkap` atau `Perlu diperiksa` disajikan pada Dashboard Admin (FR-DASH-001) dan Dashboard Petugas (FR-DASH-002) lengkap dengan tautan langsung menuju formulir Ubah.
5. Saat Admin atau Petugas melengkapi atribut/memperbaiki isu dan menyimpan ulang, status otomatis berubah menjadi `Lengkap` dan aset hilang dari daftar data belum lengkap.

**Alur alternatif**
- A1. Admin telah meninjau aset berstatus `Perlu diperiksa` (mis. jalur interkoneksi lintas provinsi yang memang sah) dan menandainya **"Sudah diverifikasi / abaikan peringatan"** → status berubah menjadi `Lengkap` (atau `Belum lengkap` jika masih ada field kosong) dan tindakan verifikasi dicatat di `AUDIT_LOG` [ASUMSI].
- A2. Pada Fase 3 (FR-AUD-004), daftar aset berstatus `Belum lengkap` / `Perlu diperiksa` atau yang melewati umur pembaruan tertentu dapat memicu notifikasi pembaruan data.

**Perilaku sistem yang diharapkan**
- Perhitungan penanda bersifat deterministik dan konsisten di seluruh modul (Dashboard, tabel GI/PBK/TRM, dan halaman detail selalu menampilkan jumlah dan status yang sama).
- Badge status mudah dibedakan (mis. hijau `Lengkap`, kuning `Belum lengkap`, oranye/merah `Perlu diperiksa`) dengan tooltip/daftar alasan spesifik sehingga Petugas langsung tahu apa yang harus dilengkapi.
- Tidak ditampilkan kepada Viewer agar tampilan pemantauan publik tetap bersih dan tidak membocorkan isu kualitas internal [ASUMSI].

| Field | Isi |
|---|---|
| **Input** | Catatan aset GI/Pembangkit/Transmisi yang baru disimpan/diubah; hasil peringatan dari FR-VAL-002/003/004/005; kriteria aturan kelengkapan (`[TBD-VAL-7]`); opsional aksi tanda verifikasi Admin. |
| **Output** | Nilai `penanda_kelengkapan` (`Lengkap`, `Belum lengkap`, `Perlu diperiksa`) + daftar alasan spesifik; indikator badge pada daftar/detail; daftar data belum lengkap pada Dashboard Admin & Petugas. |
| **Aturan validasi** | Status hanya boleh dari himpunan nilai sah; setiap status selain `Lengkap` wajib memiliki minimal 1 alasan penyebab; hanya Admin yang dapat menutup peringatan `Perlu diperiksa` secara manual [ASUMSI]. |
| **Aturan bisnis** | BR-710, BR-714. |
| **Penanganan error** | Gagal menghitung penanda saat transaksi simpan → rollback transaksi atau log galat server (500) agar status tidak pernah tidak sinkron dengan isi data. |
| **Empty state** | Jika seluruh aset aktif berstatus `Lengkap` → widget *"Data belum lengkap / perlu diperiksa"* di Dashboard menampilkan pesan positif *"Semua data infrastruktur sudah lengkap dan tidak ada pemeriksaan tertunda"*. |
| **Loading state** | Skeleton/spinner pada widget daftar data belum lengkap di Dashboard saat data diambil. |
| **Success state** | Penanda langsung terbarui segera setelah simpan/ubah dan tautan cepat membawa pengguna tepat ke formulir Ubah aset bersangkutan. |
| **Failure state** | Widget Dashboard menampilkan pesan *"Daftar pemeriksaan gagal dimuat"* + tombol **Coba lagi** tanpa menampilkan angka `0` palsu. |
| **Edge case** | (1) Aset di-soft-delete → otomatis dikeluarkan dari hitungan dan daftar data belum lengkap di Dashboard. (2) Satu aset memiliki dua kondisi sekaligus (atribut kosong **dan** peringatan koordinat) → prioritas tampilan menunjukkan `Perlu diperiksa` (lebih kritis) namun tetap mencantumkan seluruh alasan kelengkapan dan pemeriksaan sekaligus [ASUMSI]. (3) Kriteria kelengkapan diubah setelah PLN memfinalkan atribut §12 → tersedia utilitas hitung ulang massal agar data lama selaras dengan kriteria baru [ASUMSI]. |
| **Dependensi** | FR-GI-001..004, FR-PBK-001..004, FR-TRM-001..005, FR-VAL-001..005, FR-DASH-001, FR-DASH-002, FR-AUD-001, FR-AUD-004 (P3). |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §7.1 (Dashboard Admin: data belum lengkap/menunggu pemeriksaan), §7.2 (Dashboard Petugas: daftar data belum lengkap/perlu diperbarui), §10 |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [state-02-status-verifikasi-data.md](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna menyimpan data Pembangkit dengan field wajib lengkap namun beberapa field opsional disarankan (`[TBD-VAL-7]`) masih kosong, **When** penyimpanan selesai, **Then** sistem otomatis memberi status `Belum lengkap` beserta daftar kolom kosongnya, dan aset muncul di widget daftar data belum lengkap pada Dashboard Admin/Petugas.
2. **Given** aset berstatus `Belum lengkap` muncul di Dashboard, **When** Petugas/Admin melengkapi seluruh atribut penyebab lalu menyimpan perubahan, **Then** status otomatis berubah menjadi `Lengkap` dan aset tidak lagi muncul di daftar data belum lengkap.
3. **Given** aset disimpan dengan konfirmasi peringatan spasial (FR-VAL-002/003) atau duplikat lunak (FR-VAL-004), **When** penyimpanan selesai, **Then** sistem menandai aset sebagai `Perlu diperiksa` beserta keterangan peringatannya.
4. **Given** pengguna ber-role Viewer mengakses daftar, detail, dan Dashboard Viewer, **When** halaman dirender, **Then** indikator dan daftar kerja `Belum lengkap / Perlu diperiksa` tidak ditampilkan kepada Viewer.

---

### FR-VAL-008 — Persetujuan perubahan data Petugas oleh Admin

| Field | Isi |
|---|---|
| **Feature ID** | FR-VAL-008 |
| **Nama** | Persetujuan perubahan data Petugas oleh Admin |
| **Deskripsi** | Fitur pengembangan bertahap (Fase 2, **status keputusan = `[TBD-VAL-8]`**) yang, apabila ditetapkan oleh PLN, menahan setiap penambahan atau pembaruan data infrastruktur (GI, Pembangkit, Transmisi) oleh **Petugas** ke dalam antrean `PERMINTAAN_PERUBAHAN` berstatus `Menunggu Persetujuan` agar ditinjau, dibandingkan (nilai lama vs baru + pratinjau peta), lalu **Disetujui** atau **Ditolak/Diminta Revisi** oleh **Admin** sebelum diterapkan ke data aktif. |
| **Tujuan bisnis** | Menyediakan kontrol mutu berjenjang (empat mata / *maker-checker*) atas perubahan data lapangan Petugas apabila PLN menetapkan kewajiban persetujuan Admin (PDF §6.2, §7.1, §9, §11.2, §12). |
| **Peran pengguna** | **Petugas** (pengaju permintaan perubahan & pemantau status pengajuan sendiri); **Admin** (peninjau antrean, penyetuju, atau penolak dengan alasan). **Viewer** tidak memiliki akses sama sekali. |
| **Prasyarat** | Fitur inti MVP berjalan stabil (PDF §11.2); PLN mengonfirmasi kebutuhan alur persetujuan (PDF §12, `[TBD-VAL-8]`); sakelar/konfigurasi fitur persetujuan aktif; entitas `PERMINTAAN_PERUBAHAN` tersedia; pengguna terotorisasi (FR-AUTH-004). |
| **Pemicu** | (a) Petugas mengirim formulir tambah/ubah pada FR-GI-003/004, FR-PBK-003/004, atau FR-TRM-003/004/005 saat mode persetujuan aktif; (b) Admin membuka antrean **Persetujuan Perubahan** (dari menu atau widget Dashboard Admin FR-DASH-001) lalu memilih **Setujui** atau **Tolak**. |

**Alur utama**
1. **Pengajuan oleh Petugas:**
   1. Petugas mengisi formulir tambah atau ubah aset (GI/Pembangkit/Transmisi) dan menekan **Kirim untuk Persetujuan**.
   2. Server tetap menjalankan seluruh validasi dasar terlebih dahulu (FR-VAL-001..005) sehingga pengajuan yang masuk antrean sudah tervalidasi secara teknis.
   3. Alih-alih langsung menulis ke tabel aktif (`GARDU_INDUK`/`PEMBANGKIT`/`TRANSMISI`), server menyimpan payload perubahan sebagai baris baru pada `PERMINTAAN_PERUBAHAN` berstatus `Menunggu Persetujuan` (berisi jenis aset, ID target bila ubah, jenis aksi `CREATE`/`UPDATE`, snapshot nilai lama & nilai usulan baru, pemohon, waktu ajuan), mencatatnya di `AUDIT_LOG`, dan menampilkan status kepada Petugas.
   4. Data aktif pada Peta WebGIS dan Laporan **tidak berubah** sampai disetujui.
2. **Peninjauan & Keputusan oleh Admin:**
   1. Admin membuka halaman antrean **Menunggu Persetujuan** (atau mengklik tautan dari Dashboard Admin, PDF §7.1).
   2. Admin memilih satu pengajuan → sistem menampilkan tampilan perbandingan sisi-ke-sisi (*diff*) antara **Nilai Saat Ini** dan **Nilai Usulan Petugas** (termasuk pratinjau perbandingan posisi titik/garis pada peta Leaflet bila koordinat/geometri berubah [ASUMSI]), sumber data, serta catatan peringatan validasi jika ada.
   3. **Jika Admin memilih Setujui:** server menjalankan ulang pemeriksaan konflik versi & duplikasi keras (untuk memastikan tidak ada perubahan Admin lain atau kode aset ganda yang terjadi selama menunggu [ASUMSI]), lalu secara atomik menerapkan perubahan ke tabel aset aktif, memperbarui `diperbarui_pada` & `penanda_kelengkapan`, mengubah status `PERMINTAAN_PERUBAHAN` menjadi `Disetujui` (mencatat `ditinjau_oleh` & `ditinjau_pada`), serta menulis `AUDIT_LOG`.
   4. **Jika Admin memilih Tolak / Minta Revisi:** Admin wajib mengisi **alasan penolakan**, server mengubah status `PERMINTAAN_PERUBAHAN` menjadi `Ditolak` dengan alasan tersebut dan mencatat `AUDIT_LOG`; data aktif tetap tidak tersentuh dan Petugas dapat melihat alasan penolakan pada daftar pengajuannya untuk memperbaiki dan mengajukan ulang.

**Alur alternatif**
- A1. Mode persetujuan **tidak diaktifkan** (baseline MVP atau PLN memutuskan tanpa persetujuan) → perubahan Petugas yang lolos FR-VAL-001..005 langsung tersimpan ke data aktif tanpa membentuk `PERMINTAAN_PERUBAHAN`.
- A2. Admin melakukan tambah/ubah data sendiri → langsung tersimpan ke data aktif tanpa masuk antrean persetujuan (BR-712).
- A3. Petugas membatalkan pengajuannya sendiri selagi masih berstatus `Menunggu Persetujuan` → status berubah menjadi `Dibatalkan` dan hilang dari antrean Admin [ASUMSI].
- A4. Data aset aktif sudah diubah oleh Admin lain setelah Petugas mengajukan ubah (konflik saat persetujuan) → saat Admin menekan **Setujui**, sistem menampilkan peringatan konflik (*data aktif berubah sejak pengajuan dibuat*) dan menampilkan perbandingan terbaru agar Admin dapat memutuskan apakah menolak atau meninjau ulang.

**Perilaku sistem yang diharapkan**
- Siklus status pengajuan mematuhi diagram [state-02-status-verifikasi-data.md](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) (`Menunggu Persetujuan` → `Disetujui` / `Ditolak` / `Dibatalkan`); status final tidak dapat diproses ulang dua kali (*idempotent guard* [ASUMSI]).
- Pengajuan `Menunggu Persetujuan` tidak pernah bocor ke Peta WebGIS Viewer maupun Laporan operasional sebelum berstatus `Disetujui`.
- Penerapan persetujuan bersifat atomik: perubahan tabel aset aktif, pembaruan status `PERMINTAAN_PERUBAHAN`, dan penulisan `AUDIT_LOG` berhasil bersama atau gagal bersama.

| Field | Isi |
|---|---|
| **Input** | (Petugas) payload tambah/ubah aset yang lolos FR-VAL-001..005 + catatan pengajuan opsional. (Admin) ID `PERMINTAAN_PERUBAHAN`, keputusan (`approve` / `reject`), alasan penolakan (wajib bila `reject`), token CSRF. |
| **Output** | Catatan `PERMINTAAN_PERUBAHAN` dengan status terkini; tampilan perbandingan lama vs baru (atribut & peta); penerapan atomik ke data aktif (jika disetujui); catatan penolakan bagi Petugas (jika ditolak); entri `AUDIT_LOG`. |
| **Aturan validasi** | Hanya Petugas yang membuat permintaan (melalui alur simpan); hanya Admin yang dapat menyetujui/menolak; status pengajuan harus `Menunggu Persetujuan` saat diputuskan; alasan penolakan wajib tidak kosong bila keputusan `reject` (panjang min/maks = `[TBD]`); validasi ulang konflik & duplikasi keras sebelum commit persetujuan. |
| **Aturan bisnis** | BR-701, BR-702, BR-711, BR-712, BR-714. |
| **Penanganan error** | 401 → login; 403 (Petugas/Viewer mencoba mengakses endpoint Setujui/Tolak) → tolak akses; 404 → pengajuan tidak ditemukan; 409 (pengajuan sudah diputuskan Admin lain, atau data aktif mengalami konflik versi/kode aset ganda saat disetujui) → tampilkan pesan konflik jelas tanpa menimpa data aktif; 422 (alasan penolakan kosong) → sorot kolom alasan; 500 → rollback atomik + pesan coba lagi. |
| **Empty state** | Antrean Admin kosong: *"Tidak ada pengajuan perubahan data yang menunggu persetujuan"*. Daftar pengajuan Petugas kosong: *"Anda belum memiliki pengajuan perubahan data"*. |
| **Loading state** | Skeleton pada daftar/detail perbandingan; tombol **Setujui** dan **Tolak** dinonaktifkan dengan spinner selama transaksi keputusan berlangsung. |
| **Success state** | Saat disetujui: data aktif terbarui (segera tampil di peta & laporan), status pengajuan `Disetujui`, audit log tercatat, notifikasi sukses tampil. Saat ditolak: status `Ditolak` + alasan tampil jelas pada daftar pengajuan Petugas dan data aktif tetap utuh. |
| **Failure state** | Transaksi dibatalkan penuh; status `PERMINTAAN_PERUBAHAN` tetap `Menunggu Persetujuan` dan data aktif tidak mengalami perubahan parsial. |
| **Edge case** | (1) Dua Admin membuka antrean pengajuan yang sama dan keduanya mengklik **Setujui** hampir bersamaan → penguncian baris transaksi (*row lock* / status check `WHERE status = 'PENDING'`) memastikan hanya satu keputusan yang berhasil dan Admin kedua mendapat pesan bahwa pengajuan sudah diproses. (2) Petugas mengajukan dua perubahan berturut-turut untuk aset yang sama selagi pengajuan pertama masih menunggu → kebijakan sistem: blokir pengajuan kedua hingga yang pertama diputuskan atau izinkan mengganti draf pengajuan (`[TBD]`, rekomendasi: blokir/arahkan untuk memperbarui atau membatalkan pengajuan aktif yang masih menunggu agar antrean tidak saling menimpa). (3) Aset target dihapus (soft-delete) oleh Admin sementara ada pengajuan ubah dari Petugas → pengajuan ubah tidak dapat disetujui (409) dan ditandai gagal/ditolak dengan keterangan aset induk sudah dihapus. |
| **Dependensi** | FR-AUTH-004, FR-GI-003/004, FR-PBK-003/004, FR-TRM-003/004/005, FR-VAL-001..005, FR-VAL-007, FR-DASH-001, FR-DASH-002, FR-AUD-001, FR-AUD-003. |
| **Prioritas** | P2 (TBD) |
| **Sumber PDF (§)** | §6.2 (*"persetujuan Admin dapat diterapkan jika ditetapkan PLN"*), §7.1 (*"menunggu pemeriksaan jika fitur verifikasi digunakan"*), §9, §11.2 (*"Persetujuan data Petugas oleh Admin jika dibutuhkan"*), §12 (*"Apakah perubahan data Petugas perlu persetujuan Admin"*) |
| **Diagram terkait** | [uc-02-infrastruktur.md](../11-diagrams/use-case/uc-02-infrastruktur.md) · [fc-02-kelola-data-infrastruktur.md](../11-diagrams/flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../11-diagrams/flowchart/fc-03-validasi-data.md) · [state-02-status-verifikasi-data.md](../11-diagrams/uml-lain/state-02-status-verifikasi-data.md) · [sequence-02-simpan-data.md](../11-diagrams/uml-lain/sequence-02-simpan-data.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** fitur persetujuan (FR-VAL-008) diaktifkan dan Petugas mengirim perubahan data GI/Pembangkit/Transmisi yang valid, **When** server memproses pengiriman, **Then** perubahan disimpan sebagai `PERMINTAAN_PERUBAHAN` berstatus `Menunggu Persetujuan` dan data aktif di Peta WebGIS serta Laporan belum berubah.
2. **Given** terdapat pengajuan `Menunggu Persetujuan` pada antrean Admin, **When** Admin membuka detail pengajuan lalu menekan **Setujui**, **Then** perubahan diterapkan secara atomik ke tabel aset aktif, status pengajuan menjadi `Disetujui`, `AUDIT_LOG` mencatat keputusan Admin, dan data terbaru tampil pada daftar dan peta.
3. **Given** terdapat pengajuan `Menunggu Persetujuan` pada antrean Admin, **When** Admin menekan **Tolak** dengan mengisi alasan penolakan, **Then** status pengajuan menjadi `Ditolak`, data aktif tetap tidak berubah, dan Petugas dapat membaca alasan penolakan pada daftar pengajuannya; jika alasan kosong, penolakan ditolak validasi (HTTP 422).
4. **Given** pengguna ber-role Petugas atau Viewer mengirim permintaan langsung ke endpoint persetujuan/penolakan Admin, **When** server memverifikasi otorisasi, **Then** permintaan ditolak dengan HTTP 403 dan status pengajuan tidak berubah.
5. **Given** fitur persetujuan dalam kondisi nonaktif (baseline MVP), **When** Petugas mengirim penambahan/perubahan valid, **Then** data langsung tersimpan ke tabel aktif tanpa melalui antrean `PERMINTAAN_PERUBAHAN`.
