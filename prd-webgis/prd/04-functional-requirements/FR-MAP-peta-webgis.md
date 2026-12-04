# FR-MAP — Modul Peta WebGIS Interaktif

> Bagian dari PRD **ACEH POWER MAP** (PT PLN (Persero) UID Aceh).
> Sumber kebenaran: [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (disingkat **PDF §x**).
> Konvensi label, katalog FR, dan katalog diagram: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md).
> Prefiks aturan bisnis modul ini: **BR-3xx**.
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan di PDF · **[ASUMSI]** inferensi penulis PRD (perlu divalidasi) · **[TBD]** belum ditentukan (alasan + rekomendasi dijelaskan).

---

## 1. Ringkasan Modul

Modul **Peta WebGIS (FR-MAP)** adalah antarmuka spasial utama **ACEH POWER MAP** yang menyajikan persebaran infrastruktur kelistrikan wilayah Aceh secara interaktif melalui browser (PDF §1, §5). Modul dibangun menggunakan **Leaflet.js**, data spasial berformat **GeoJSON**, peta dasar **OpenStreetMap**, serta komponen antarmuka **Bootstrap 5.3 dan JavaScript** yang terhubung ke backend **PHP Native + MySQL** **[TERKONFIRMASI]** (PDF §2).

Halaman **Peta WebGIS** (PDF §5: *"Peta Aceh, layer infrastruktur, batas wilayah, dan detail objek"*) mengintegrasikan empat kelompok layer utama:

1. **Peta dasar OpenStreetMap** dan kontrol navigasi standar (FR-MAP-001);
2. **Layer batas administrasi Aceh** — provinsi dan kabupaten/kota (FR-MAP-002);
3. **Layer infrastruktur kelistrikan**: titik **Gardu Induk** (FR-MAP-003), titik **Pembangkit** (FR-MAP-004), dan garis **Jaringan Transmisi** (FR-MAP-005);
4. **Interaksi pengguna**: popup & panel detail objek (FR-MAP-006), legenda & kontrol layer (FR-MAP-007), pencarian objek pada peta (FR-MAP-008), serta filter spasial & pencarian lanjutan pada pengembangan bertahap Fase 2 (FR-MAP-009).

Modul FR-MAP bersifat **konsumen data** (*read/visualize*): data aset berasal dari modul FR-GI, FR-PBK, dan FR-TRM, pengaturan peta berasal dari FR-CFG-003, serta penyaringan atribut/dokumen mengikuti kebijakan visibilitas FR-VAL-006 dan otorisasi FR-AUTH-004/005. Peta WebGIS tidak melakukan modifikasi data aset secara langsung (input koordinat dan geometri berada di FR-GI-007, FR-PBK-007, dan FR-TRM-005).

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-MAP-1 | Memudahkan seluruh pengguna memahami persebaran geografis Gardu Induk, Pembangkit, dan Jaringan Transmisi di wilayah Aceh melalui peta yang mudah dipahami. | [TERKONFIRMASI] PDF §1 |
| T-MAP-2 | Menyajikan visualisasi spasial yang akurat: titik GI dan Pembangkit berdasarkan koordinat terverifikasi serta jalur Transmisi mengikuti geometri sebenarnya (bukan garis perkiraan antarkota). | [TERKONFIRMASI] PDF §4 catatan, §10 |
| T-MAP-3 | Memungkinkan pengguna memilih objek pada peta untuk melihat detail atribut, sumber data, dan dokumentasi sesuai hak akses perannya. | [TERKONFIRMASI] PDF §1, §3.3, §5, §6.3, §9 |
| T-MAP-4 | Menyediakan navigasi layer, legenda, pencarian objek, dan (Fase 2) filter spasial agar pengguna cepat menemukan aset tertentu. | [TERKONFIRMASI] PDF §1, §5, §8, §11.1, §11.2 |
| T-MAP-5 | Menjaga konsistensi visual bergaya korporat PLN (biru PLN, putih, abu-abu) serta mematuhi konfigurasi peta yang diatur Admin. | [TERKONFIRMASI] PDF §2 · [USULAN] PDF §8 |

---

## 3. Daftar FR dalam Modul

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-MAP-001 | Peta dasar OpenStreetMap & kontrol navigasi | P0 | §1, §2, §5, §8, §11.1 | Kanvas Leaflet.js dengan basemap OpenStreetMap, pusat/zoom awal Aceh, pan/zoom, reset tampilan, skala, atribusi |
| FR-MAP-002 | Layer batas administrasi Aceh | P0 | §5, §8, §11.1 | Overlay GeoJSON batas provinsi & kabupaten/kota Aceh beserta label/tooltip wilayah |
| FR-MAP-003 | Layer titik Gardu Induk | P0 | §1, §2, §4.1, §5, §11.1 | Visualisasi titik lokasi GI aktif (GeoJSON Point) dengan simbol terkonfigurasi |
| FR-MAP-004 | Layer titik Pembangkit | P0 | §1, §2, §4.2, §5, §11.1 | Visualisasi titik lokasi Pembangkit aktif (GeoJSON Point) dengan simbol pembeda |
| FR-MAP-005 | Layer garis Jaringan Transmisi | P0 | §1, §2, §4.3, §5, §11.1 | Visualisasi jalur Transmisi sebenarnya (GeoJSON LineString/MultiLineString) dengan gaya garis terkonfigurasi |
| FR-MAP-006 | Popup & panel detail objek | P0 | §3.3, §5, §6.3, §9, §10, §11.1 | Popup ringkas & panel detail samping dengan atribut/dokumen terfilter sesuai role |
| FR-MAP-007 | Legenda & kontrol layer | P1 | §5, §8, §11.1, §11.2 | Panel kontrol nyala/mati layer, pilihan peta dasar (jika ada), dan legenda simbol dinamis |
| FR-MAP-008 | Pencarian objek pada peta | P1 | §1, §5 | Kotak pencarian aset (GI/Pembangkit/Transmisi) dengan fokus otomatis (*pan/zoom*) dan buka detail |
| FR-MAP-009 | Filter spasial & pencarian lanjutan | P2 | §11.2 | Filter multi-atribut dan spasial (wilayah/viewport/area) pada peta untuk pengembangan bertahap |

Prioritas mengikuti kontrak [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) §2: FR-MAP-001..006 = **P0**, FR-MAP-007..008 = **P1**, FR-MAP-009 = **P2**.

---

## 4. Tabel Hak Akses Modul (PDF §9)

Matriks PDF §9 merupakan rancangan awal **[USULAN]**; kewenangan final—khususnya kebijakan login Viewer dan atribut yang boleh dilihat Viewer—menunggu konfirmasi PLN **[TBD]** (PDF §5, §9, §12).

| Kapabilitas (FR) | Admin | Petugas | Viewer | Catatan & Label |
|---|---|---|---|---|
| Membuka Peta WebGIS & navigasi peta dasar (FR-MAP-001) | Ya | Ya | Ya | [TERKONFIRMASI] PDF §9 ("Lihat dashboard/peta: Ya/Ya/Ya"); kebijakan wajib login Viewer = [TBD] (FR-AUTH-005) |
| Melihat layer Batas Administrasi, GI, Pembangkit, Transmisi (FR-MAP-002..005) | Ya | Ya | Ya | [TERKONFIRMASI] PDF §3, §9, §11.1 |
| Melihat popup & panel detail objek (FR-MAP-006) | Ya (penuh) | Ya (penuh / sesuai tugas) | Ya, sesuai izin (baca-saja) | [USULAN] PDF §9; daftar atribut & dokumen diizinkan Viewer = [TBD] (FR-VAL-006) |
| Melihat tautan pintas "Ubah data" di panel detail (FR-MAP-006) | Ya | Ya, sesuai tugas | **Tidak** | [TERKONFIRMASI] Viewer baca-saja PDF §3.3, §7.3; definisi "sesuai tugas" Petugas = [TBD] (FR-USR-006) |
| Menggunakan legenda & kontrol layer (FR-MAP-007) | Ya | Ya | Ya | [USULAN] PDF §5, §8 |
| Menggunakan pencarian objek pada peta (FR-MAP-008) | Ya | Ya | Ya (hanya atribut diizinkan) | [ASUMSI] pencarian dibatasi atribut yang boleh diakses role (FR-VAL-006) |
| Menggunakan filter spasial & pencarian lanjutan (FR-MAP-009, P2) | Ya | Ya | Ya (hanya atribut diizinkan) | [USULAN] PDF §11.2; filter atribut terbatas disembunyikan bagi Viewer [ASUMSI] |
| Mengubah konfigurasi peta (pusat, zoom, simbol, legenda) | Ya (via FR-CFG-003) | Tidak | Tidak | [TERKONFIRMASI] PDF §8, §9; siapa berwenang final = [TBD] (§12) |

---

## 5. Daftar Aturan Bisnis Modul (BR-3xx)

| ID | Aturan Bisnis | Label | Sumber PDF |
|---|---|---|---|
| BR-301 | Peta interaktif menggunakan Leaflet.js, data spasial menggunakan format GeoJSON, dan peta dasar bawaan menggunakan OpenStreetMap. | [TERKONFIRMASI] | §2 |
| BR-302 | Seluruh data spasial (batas wilayah, titik GI, titik Pembangkit, jalur Transmisi) memakai sistem koordinat geografis WGS84 (EPSG:4326) sesuai standar GeoJSON (urutan `[longitude, latitude]`). | [ASUMSI] | §2 (GeoJSON & Leaflet.js) |
| BR-303 | Parameter peta (peta dasar, pusat peta awal, tingkat zoom awal, layer batas wilayah, simbol, dan legenda) membaca konfigurasi Admin (FR-CFG-003); bila belum dikonfigurasi, sistem memakai nilai bawaan wilayah Provinsi Aceh (nilai pasti = `[TBD]`). | [USULAN] + [TBD] | §8 |
| BR-304 | Peta WebGIS MVP menampilkan empat layer inti: Batas Administrasi Aceh, titik Gardu Induk, titik Pembangkit, dan garis Jaringan Transmisi. | [TERKONFIRMASI] | §1, §5, §11.1 |
| BR-305 | Layer infrastruktur hanya menampilkan aset aktif (tidak di-soft-delete) yang memiliki koordinat/geometri valid. Bila persetujuan Admin (FR-VAL-008, P2) diaktifkan, perubahan berstatus belum disetujui tidak tampil pada peta operasional/Viewer. | [ASUMSI] + [TBD] (P2) | §10, §11.2 |
| BR-306 | Layer Jaringan Transmisi wajib merender geometri jalur sebenarnya hasil verifikasi, bukan garis lurus perkiraan antarkota/antar-GI. | [TERKONFIRMASI] | §4 catatan, §10 |
| BR-307 | Penyaringan atribut dan dokumen berdasarkan role (FR-VAL-006) wajib diterapkan di **sisi server** saat menghasilkan payload GeoJSON maupun detail objek; data terlarang bagi Viewer tidak boleh dikirim ke browser. | [ASUMSI] | §1, §9, §10 |
| BR-308 | Viewer hanya memperoleh interaksi baca-saja pada peta, popup, dan panel detail; tidak ada tombol/tautan tambah, ubah, atau hapus yang ditampilkan maupun diizinkan di server. | [TERKONFIRMASI] | §3.3, §7.3, §9 |
| BR-309 | Standar simbol, ikon marker, dan warna garis (mis. pembeda jenis pembangkit atau kategori tegangan) menunggu konfirmasi PLN (`[TBD]`). Sebelum standar resmi tersedia, digunakan palet korporat (biru PLN, putih, abu-abu, serta warna pembeda kontras tinggi) yang dapat diubah via FR-CFG-003. | [TERKONFIRMASI] (gaya korporat) + [TBD] (standar simbol) | §2, §8, §12 |
| BR-310 | Sumber berkas GeoJSON batas administrasi Provinsi dan Kabupaten/Kota Aceh serta tingkat generalisasi poligon = `[TBD]`; atribut pengenal wilayah pada GeoJSON wajib selaras dengan tabel referensi `KABUPATEN_KOTA`. | [TBD] + [ASUMSI] | §5, §11.1 |
| BR-311 | Pencarian objek pada peta (FR-MAP-008) dan filter lanjutan (FR-MAP-009) hanya mengembalikan aset aktif yang diizinkan bagi role pengguna dan hanya mencocokkan atribut yang boleh diakses role tersebut. | [ASUMSI] | §9, §10 |
| BR-312 | Kanvas peta wajib menampilkan atribusi sumber peta dasar OpenStreetMap; panel detail objek wajib menampilkan sumber data dan waktu pembaruan terakhir (FR-VAL-005) sesuai izin role. | [TERKONFIRMASI] (sumber jelas) + [ASUMSI] (atribusi OSM) | §1, §2, §10 |
| BR-313 | Kegagalan pemuatan salah satu layer (mis. tile OSM lambat atau endpoint satu layer gagal) bersifat terisolasi: layer lain tetap tampil, disertai notifikasi status layer yang gagal dan tombol muat ulang. | [ASUMSI] | §1 (mudah dipahami) |
| BR-314 | Filter spasial & pencarian lanjutan (FR-MAP-009) dan pengelolaan layer peta lebih lengkap termasuk lingkup Pengembangan Bertahap (Fase 2 / P2); cakupan operator spasial final = `[TBD]`. | [TERKONFIRMASI] (fase) + [TBD] (operator) | §11.2 |
| BR-315 | Akses halaman Peta WebGIS oleh pengguna tanpa login mengikuti keputusan kebijakan akses Viewer pada FR-AUTH-005 (`[TBD]`). | [TBD] | §5, §6.3, §12 |
| BR-316 | Urutan tumpukan visual (*z-index*) layer menjaga keterbacaan: peta dasar di paling bawah → poligon batas administrasi → garis Jaringan Transmisi → titik Pembangkit dan titik Gardu Induk di atas garis agar titik mudah diklik. | [ASUMSI] | §1 (peta mudah dipahami) |

---

## 6. Ringkasan Item TBD Modul FR-MAP

| Kode | Item TBD | Alasan | Rekomendasi |
|---|---|---|---|
| TBD-MAP-1 | Koordinat pusat awal, tingkat zoom awal, dan batas zoom min/maks wilayah Aceh (FR-MAP-001, BR-303) | PDF §8 menyebut pusat peta & zoom awal dapat diatur Admin, tetapi tidak menetapkan nilai numerik bawaan. | Gunakan titik tengah geografis Aceh (sekitar `4.6951, 96.7494`, zoom awal `8`, zoom min `6`, zoom maks `18`) sebagai default di tabel `PENGATURAN` yang dapat diubah Admin via FR-CFG-003. |
| TBD-MAP-2 | Sumber resmi GeoJSON batas administrasi Aceh & tingkat generalisasi geometri (FR-MAP-002, BR-310) | PDF §5 & §11.1 mewajibkan batas administrasi Aceh, namun tidak menentukan sumber peta (BIG/BPS/Pemprov Aceh) maupun resolusi poligon. | Gunakan batas administrasi resmi BIG/BPS 23 kabupaten/kota Aceh yang disederhanakan (*simplify* ringan) agar ukuran berkas GeoJSON kecil (< 500 KB) namun tetap akurat pada zoom operasional, dan sinkronkan kode wilayah ke `KABUPATEN_KOTA`. |
| TBD-MAP-3 | Standar simbol, ikon marker GI/Pembangkit, serta warna/ketebalan garis Transmisi (FR-MAP-003..005, FR-MAP-007, BR-309) | PDF §12 secara eksplisit meminta konfirmasi *"Standar simbol, warna, dan format laporan jika tersedia"*. | Sediakan preset default kontras tinggi selaras tema biru PLN (mis. ikon persegi/petir biru untuk GI, ikon turbin/lingkaran warna pembeda untuk Pembangkit, garis warna berbeda per kategori tegangan Transmisi) dan simpan definisi simbol di FR-CFG-003 agar mudah disesuaikan setelah PLN mengonfirmasi. |
| TBD-MAP-4 | Kebijakan *marker clustering* atau batas jumlah fitur per permintaan pada layer titik & garis (FR-MAP-003..005) | PDF tidak menyebutkan jumlah total aset Aceh maupun kebutuhan agregasi klaster pada zoom rendah. | Mulai tanpa *clustering* wajib bila total titik GI + Pembangkit relatif kecil (< 200 titik), namun siapkan opsi pengelompokan (*marker cluster*) dan penyederhanaan/caching GeoJSON bila volume data meningkat. |
| TBD-MAP-5 | Daftar atribut & dokumen yang ditampilkan di popup/panel detail untuk Viewer (FR-MAP-006, BR-307) | PDF §9, §10, dan §12 menyatakan atribut yang boleh ditampilkan kepada Viewer harus dikonfirmasi PLN. | Terapkan default konservatif (nama, jenis aset, kabupaten/kota, status operasional, waktu pembaruan) untuk Viewer melalui kontrol terpusat FR-VAL-006 hingga matriks final disetujui PLN. |
| TBD-MAP-6 | Cakupan operator filter spasial & batas pencarian lanjutan (FR-MAP-009, BR-314) | PDF §11.2 hanya mencantumkan frasa *"Filter spasial dan pencarian lanjutan"* tanpa merinci jenis filter spasial (poligon wilayah, bounding box, atau radius). | Prioritaskan filter berdasarkan poligon Kabupaten/Kota (`BATAS_WILAYAH`) dan *bounding box* area peta saat ini terlebih dahulu pada Fase 2, lalu tambahkan filter radius/gambar poligon bila dibutuhkan petugas lapangan. |
| TBD-MAP-7 | Kebijakan pemakaian tile OpenStreetMap di lingkungan jaringan internal/terbatas (FR-MAP-001) | PDF §2 menetapkan OpenStreetMap, tetapi belum menjelaskan apakah server/klien memiliki akses internet penuh atau memerlukan *tile proxy* internal. | Konfirmasikan kebijakan jaringan PLN UID Aceh; siapkan URL tile yang dapat dikonfigurasi di FR-CFG-003 agar dapat dialihkan ke *tile server* / proxy internal bila akses OSM langsung dibatasi. |

---

## 7. Spesifikasi Fungsional

Tautan diagram umum modul: [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [component-01-arsitektur.md](../11-diagrams/uml-lain/component-01-arsitektur.md) · [ia-01-navigasi.md](../11-diagrams/ia/ia-01-navigasi.md).

---

### FR-MAP-001 — Peta dasar OpenStreetMap & kontrol navigasi

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-001 |
| **Nama** | Peta dasar OpenStreetMap & kontrol navigasi |
| **Deskripsi** | Menampilkan kanvas peta interaktif berbasis Leaflet.js dengan peta dasar (*basemap*) OpenStreetMap yang berpusat pada wilayah Provinsi Aceh, dilengkapi kontrol navigasi (perbesar/perkecil, geser/*pan*, tombol kembali ke tampilan awal Aceh, bilah skala, dan atribusi peta dasar). |
| **Tujuan bisnis** | Menyediakan fondasi visualisasi geografis wilayah Aceh yang mudah dipahami melalui browser tanpa instalasi perangkat lunak GIS khusus (PDF §1, §2, §5). |
| **Peran pengguna** | Admin, Petugas, Viewer (termasuk akses baca terbatas jika diizinkan oleh kebijakan FR-AUTH-005 [TBD]). |
| **Prasyarat** | Pengguna terautentikasi dengan sesi valid (FR-AUTH-002/003) atau memenuhi kebijakan akses Viewer (FR-AUTH-005); role diizinkan mengakses Peta WebGIS (FR-AUTH-004); konfigurasi peta tersedia dari FR-CFG-003 (atau fallback bawaan Aceh); koneksi klien ke layanan tile OpenStreetMap (atau proxy tile terkonfigurasi [TBD]) tersedia. |
| **Pemicu** | Pengguna membuka menu **Peta WebGIS** dari navigasi utama, mengklik tautan "Buka Peta" dari Dashboard (FR-DASH-001..004), atau menekan kontrol navigasi peta (zoom, pan, reset). |

**Alur utama**
1. Pengguna membuka halaman **Peta WebGIS**.
2. Sistem memeriksa sesi dan otorisasi role di server (FR-AUTH-004/005).
3. Sistem merender tata letak halaman Bootstrap 5.3 bertema korporat PLN (biru PLN, putih, abu-abu) dan menampilkan *loading state* pada area kanvas peta.
4. Sistem mengambil parameter konfigurasi peta dari server (FR-CFG-003): URL/jenis peta dasar aktif (bawaan OpenStreetMap), koordinat pusat awal Aceh, tingkat zoom awal, serta batas zoom minimum/maksimum (nilai bawaan = [TBD]).
5. Klien menginisialisasi objek peta Leaflet.js pada kontainer penuh (*full-viewport* di bawah navbar [ASUMSI]) dengan pusat dan zoom awal tersebut.
6. Leaflet memuat ubin (*tiles*) peta dasar OpenStreetMap dan menampilkan kontrol zoom (`+`/`−`), tombol **Reset Tampilan Aceh**, bilah skala metrik [ASUMSI], dan teks atribusi OpenStreetMap.
7. Pengguna melakukan interaksi geser (*drag/pan*), perbesar/perkecil (*scroll wheel*, *pinch-to-zoom*, atau tombol `+`/`−`), dan menekan **Reset Tampilan Aceh** untuk kembali ke pusat & zoom awal.
8. Setelah kanvas peta siap, sistem secara paralel memicu pemuatan layer batas administrasi dan layer infrastruktur (FR-MAP-002..005).

**Alur alternatif**
- A1. Konfigurasi peta (FR-CFG-003) belum pernah disimpan Admin → sistem otomatis memakai parameter bawaan wilayah Aceh (`[TBD]`) dan peta dasar OpenStreetMap.
- A2. Admin telah mengaktifkan pilihan peta dasar tambahan di FR-CFG-003 → pengguna dapat mengganti peta dasar lewat kontrol layer (FR-MAP-007) tanpa kehilangan posisi pusat/zoom saat ini.
- A3. URL halaman menyertakan parameter fokus objek atau koordinat (mis. dari tombol "Lihat di peta" di modul GI/PBK/TRM) → peta langsung diarahkan ke koordinat/bounds objek tersebut alih-alih pusat awal Aceh [ASUMSI].
- A4. Pengguna mengubah ukuran jendela browser atau melipat sidebar → sistem memanggil penyegaran ukuran kanvas (`invalidateSize` [ASUMSI]) agar tile tidak terpotong atau kosong.

**Perilaku sistem yang diharapkan**
- Kanvas peta responsif pada layar desktop, tablet, dan perangkat layar kecil (Bootstrap 5.3).
- Kontrol navigasi tetap terlihat jelas, tidak tertutup oleh navbar, panel detail, atau legenda.
- Atribusi OpenStreetMap selalu ditampilkan pada sudut kanvas peta sesuai ketentuan penggunaan tile [ASUMSI].
- Batas geser (*maxBounds* longgar di sekitar Aceh/Sumatera bagian utara [ASUMSI; batas pasti = TBD]) dapat diterapkan agar pengguna tidak tersesat jauh ke luar Indonesia.

| Field | Isi |
|---|---|
| **Input** | Permintaan halaman Peta WebGIS; konfigurasi peta dari `PENGATURAN` (peta dasar, pusat `[lat, lon]`, zoom awal, min/max zoom); parameter URL opsional (`lat`, `lng`, `zoom`, atau `tipe` & `id` objek [ASUMSI]); gestur/klik kontrol navigasi pengguna. |
| **Output** | Kanvas peta interaktif Leaflet.js dengan ubin OpenStreetMap, kontrol zoom, tombol reset tampilan, bilah skala, dan atribusi. |
| **Aturan validasi** | Parameter konfigurasi pusat peta harus koordinat WGS84 valid (`-90..90`, `-180..180`); zoom awal harus bilangan bulat dalam rentang `minZoom..maxZoom`; parameter URL fokus (jika ada) divalidasi numerik/daftar putih sebelum dipakai agar tidak memicu error JavaScript atau XSS [ASUMSI]. |
| **Aturan bisnis** | BR-301, BR-302, BR-303, BR-312, BR-313, BR-315. |
| **Penanganan error** | Sesi habis → arahkan ke halaman login (FR-AUTH-002/003). Role tidak berwenang → HTTP 403. Konfigurasi peta gagal dimuat dari DB → gunakan nilai bawaan Aceh dan tampilkan peringatan ringan non-blokir. Layanan tile OpenStreetMap gagal/timeout → tampilkan banner pemberitahuan *"Peta dasar gagal dimuat; periksa koneksi jaringan"* + tombol **Muat ulang peta dasar**, sementara overlay batas wilayah dan data aset GeoJSON tetap dirender di atas latar abu-abu lembut [ASUMSI]. |
| **Empty state** | Tidak berlaku untuk peta dasar (peta dasar selalu memiliki latar wilayah Aceh); jika seluruh layer aset belum memiliki data, kanvas peta dasar Aceh tetap tampil utuh dengan catatan informatif pada panel layer. |
| **Loading state** | Indikator pemuatan (spinner/overlay ringan bertema biru PLN) pada area peta saat inisialisasi konfigurasi dan pemuatan ubin awal; progres ubin tidak memblokir interaksi setelah kanvas terbentuk. Target waktu muat = [TBD] (lihat NFR kinerja). |
| **Success state** | Ubin OpenStreetMap wilayah Aceh tampil tajam sesuai pusat & zoom awal; seluruh kontrol navigasi merespons mulus. |
| **Failure state** | Jika library Leaflet gagal dimuat atau browser tidak mendukung rendering peta → tampilkan blok pesan galat ramah pengguna dengan tombol **Muat ulang halaman** dan tautan alternatif menuju daftar tabel infrastruktur (GI/Pembangkit/Transmisi). |
| **Edge case** | (1) Koneksi lambat/offline parsial sehingga sebagian tile gagal → tile gagal menampilkan placeholder tanpa menghentikan layer GeoJSON. (2) Pengguna membuka peta di layar ponsel (≤ 576px) → kontrol zoom dan reset tidak bertumpuk dengan kotak pencarian. (3) Parameter URL `zoom` bernilai negatif atau > 25 → diabaikan dan kembali ke zoom awal. (4) Klien berada di jaringan intranet PLN yang memblokir `tile.openstreetmap.org` → perlu solusi proxy/tile internal [TBD-MAP-7]. (5) Perubahan ukuran jendela/rotasi layar → kanvas otomatis menyesuaikan tanpa celah putih. |
| **Dependensi** | FR-AUTH-002, FR-AUTH-003, FR-AUTH-004, FR-AUTH-005, FR-CFG-003, FR-MAP-002..008. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1, §2 (Leaflet.js, OpenStreetMap, Bootstrap 5.3), §5 (Peta WebGIS), §8 (Konfigurasi Peta), §11.1 |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [component-01-arsitektur.md](../11-diagrams/uml-lain/component-01-arsitektur.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna ber-role Admin, Petugas, atau Viewer yang terotorisasi dan konfigurasi peta telah ditetapkan di FR-CFG-003, **When** pengguna membuka halaman Peta WebGIS, **Then** sistem merender kanvas Leaflet.js dengan peta dasar OpenStreetMap pada koordinat pusat dan tingkat zoom awal sesuai konfigurasi beserta atribusi OpenStreetMap.
2. **Given** konfigurasi peta belum diisi Admin, **When** halaman Peta WebGIS dimuat, **Then** sistem menggunakan pusat dan zoom bawaan wilayah Provinsi Aceh (`[TBD]`) tanpa error.
3. **Given** pengguna telah menggeser dan memperbesar peta ke lokasi tertentu, **When** pengguna mengklik tombol **Reset Tampilan Aceh**, **Then** peta kembali ke koordinat pusat dan tingkat zoom awal dalam satu aksi.
4. **Given** layanan tile OpenStreetMap tidak dapat dijangkau atau mengalami timeout, **When** halaman Peta WebGIS dimuat, **Then** sistem menampilkan pemberitahuan bahwa peta dasar gagal dimuat beserta tombol muat ulang, sementara layer GeoJSON batas wilayah dan infrastruktur tetap dapat ditampilkan.
5. **Given** halaman Peta WebGIS dibuka pada ukuran layar desktop maupun tablet/ponsel Bootstrap 5.3, **When** jendela diubah ukurannya, **Then** kanvas peta menyesuaikan otomatis tanpa area terpotong dan kontrol navigasi tetap dapat dioperasikan.

---

### FR-MAP-002 — Layer batas administrasi Aceh

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-002 |
| **Nama** | Layer batas administrasi Aceh |
| **Deskripsi** | Menampilkan overlay poligon GeoJSON batas administrasi Provinsi Aceh dan wilayah Kabupaten/Kota di Aceh pada peta WebGIS sehingga pengguna dapat memahami konteks kewilayahan setiap aset kelistrikan. |
| **Tujuan bisnis** | Memenuhi cakupan MVP *"Peta WebGIS Aceh dengan batas administrasi"* (PDF §11.1) dan membantu pembacaan persebaran infrastruktur per kabupaten/kota (PDF §1, §5). |
| **Peran pengguna** | Admin, Petugas, Viewer. |
| **Prasyarat** | Kanvas peta aktif (FR-MAP-001); data spasial `BATAS_WILAYAH` berformat GeoJSON (WGS84) tersedia di server dan terhubung ke referensi `KABUPATEN_KOTA`; pengaturan visibilitas awal layer batas wilayah tersedia dari FR-CFG-003. |
| **Pemicu** | Halaman Peta WebGIS selesai menginisialisasi kanvas (pemuatan otomatis bila aktif secara default) atau pengguna menyalakan layer "Batas Administrasi Aceh" pada kontrol layer (FR-MAP-007). |

**Alur utama**
1. Sistem memeriksa konfigurasi peta (FR-CFG-003) apakah layer batas administrasi aktif secara bawaan.
2. Klien mengirim permintaan ke endpoint server untuk mengambil GeoJSON `BATAS_WILAYAH` (poligon provinsi dan kabupaten/kota Aceh).
3. Server memverifikasi otorisasi permintaan dan mengembalikan FeatureCollection GeoJSON (dengan *caching* header HTTP agar hemat bandwidth [ASUMSI]).
4. Klien merender poligon batas wilayah pada pane bawah di atas peta dasar dan di bawah layer infrastruktur (BR-316), dengan garis tepi (*stroke*) yang jelas dan isi (*fill*) transparan/sangat tipis agar tidak menghalangi basemap maupun objek infrastruktur.
5. Saat kursor melayang (*hover*) atau pengguna mengklik area poligon (bila tidak mengenai objek aset di atasnya), sistem menampilkan tooltip/label nama Kabupaten/Kota [ASUMSI].
6. Layer terdaftar pada kontrol layer dan legenda (FR-MAP-007) sehingga dapat dinyalakan atau dimatikan oleh pengguna.

**Alur alternatif**
- A1. Konfigurasi FR-CFG-003 mengatur layer batas administrasi nonaktif secara bawaan → sistem menunda pemuatan GeoJSON hingga pengguna menyalakannya di FR-MAP-007 (*lazy load* [ASUMSI]).
- A2. Pengguna mematikan layer batas administrasi melalui kontrol layer → poligon disembunyikan tanpa memengaruhi layer GI, Pembangkit, dan Transmisi.
- A3. Pada tingkat zoom sangat rendah (keseluruhan Aceh), label nama kabupaten/kota disembunyikan atau hanya tampil saat *hover* agar peta tidak penuh tulisan [ASUMSI].

**Perilaku sistem yang diharapkan**
- Urutan tumpukan (*z-index*) poligon batas wilayah selalu berada di bawah garis Transmisi dan titik GI/Pembangkit sehingga klik pada objek infrastruktur tidak pernah terhalang poligon wilayah.
- Setiap fitur poligon memiliki properti kode/ID wilayah yang cocok dengan entitas `KABUPATEN_KOTA` sehingga kelak dapat digunakan langsung oleh filter spasial (FR-MAP-009).
- Warna garis tepi dan opasitas selaras dengan gaya korporat PLN (abu-abu gelap/biru lembut) dan dapat disesuaikan di FR-CFG-003 [USULAN].

| Field | Isi |
|---|---|
| **Input** | Permintaan data GeoJSON `BATAS_WILAYAH`; pengaturan gaya & status awal layer dari FR-CFG-003. |
| **Output** | Layer GeoJSON poligon (`Polygon`/`MultiPolygon`) batas Provinsi dan Kabupaten/Kota Aceh pada peta, beserta tooltip nama wilayah. |
| **Aturan validasi** | Respons server harus berformat GeoJSON FeatureCollection valid (tipe `Polygon`/`MultiPolygon`, koordinat WGS84); setiap fitur wajib memiliki properti `kabupaten_kota_id` dan `nama_wilayah` [ASUMSI]. |
| **Aturan bisnis** | BR-301, BR-302, BR-303, BR-304, BR-310, BR-313, BR-316. |
| **Penanganan error** | Berkas/endpoint GeoJSON tidak ditemukan (404) atau korup/gagal parse → tampilkan peringatan non-blokir *"Layer batas administrasi gagal dimuat"* + tombol **Coba lagi** pada kontrol layer; peta dasar dan layer infrastruktur tetap berjalan normal. |
| **Empty state** | Jika data `BATAS_WILAYAH` belum diunggah/kosong (`features: []`), layer tetap muncul di kontrol layer dengan status *"Data batas wilayah belum tersedia"* tanpa error JavaScript. |
| **Loading state** | Indikator pemuatan kecil pada entri "Batas Administrasi Aceh" di kontrol layer saat GeoJSON sedang diunduh. |
| **Success state** | Seluruh poligon batas administrasi Provinsi dan Kabupaten/Kota Aceh tampil utuh di posisi geografis yang tepat dan dapat di-toggle. |
| **Failure state** | Layer ditandai gagal pada kontrol layer dengan opsi muat ulang; tidak ada poligon parsial/rusak yang tertinggal di kanvas. |
| **Edge case** | (1) Wilayah kepulauan di Aceh (mis. Kota Sabang, Kabupaten Simeulue, Aceh Singkil) menggunakan tipe `MultiPolygon` → seluruh pulau terrender utuh. (2) Ukuran file GeoJSON beresolusi tinggi terlalu besar → perlu generalisasi geometri [TBD-MAP-2] dan kompresi respons HTTP (gzip [ASUMSI]). (3) Pengguna mengklik titik GI yang berada di atas poligon → hanya event klik GI yang dipicu (*stopPropagation*), bukan tooltip/popup poligon. (4) Nama kabupaten/kota panjang → tooltip terbungkus rapi tanpa keluar layar. |
| **Dependensi** | FR-MAP-001, FR-MAP-007, FR-CFG-003, FR-MAP-009 (konsumen Fase 2). |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §5 (Peta WebGIS: batas wilayah), §8 (Konfigurasi Peta: layer batas wilayah), §11.1 (Peta WebGIS Aceh dengan batas administrasi) |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** data GeoJSON `BATAS_WILAYAH` Provinsi dan Kabupaten/Kota Aceh tersedia di server dan layer aktif secara default, **When** pengguna membuka Peta WebGIS, **Then** seluruh poligon batas administrasi Aceh (termasuk wilayah kepulauan `MultiPolygon`) dirender tepat di atas peta dasar OpenStreetMap.
2. **Given** layer batas administrasi aktif bersamaan dengan layer GI, Pembangkit, dan Transmisi, **When** pengguna mengklik sebuah titik GI yang berada di dalam poligon kabupaten/kota, **Then** sistem membuka popup/detail GI tersebut (FR-MAP-006) dan klik tidak terhalang oleh layer poligon batas wilayah.
3. **Given** layer batas administrasi tampil pada peta, **When** pengguna mengarahkan kursor ke sebuah poligon kabupaten/kota, **Then** sistem menampilkan nama kabupaten/kota yang sesuai dengan referensi `KABUPATEN_KOTA`.
4. **Given** endpoint GeoJSON batas administrasi mengalami kegagalan server (500) atau format tidak valid, **When** peta dimuat, **Then** sistem menampilkan peringatan terisolasi pada kontrol layer dengan opsi muat ulang, sementara peta dasar dan layer infrastruktur tetap tampil dan interaktif.

---

### FR-MAP-003 — Layer titik Gardu Induk

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-003 |
| **Nama** | Layer titik Gardu Induk |
| **Deskripsi** | Memuat data spasial Gardu Induk aktif dari server dalam format GeoJSON (`Point`) dan menampilkannya sebagai marker titik pada Peta WebGIS dengan simbol yang mudah dibedakan dari Pembangkit dan Transmisi. |
| **Tujuan bisnis** | Memenuhi fungsi inti sistem: *"Gardu Induk: menampilkan titik lokasi dan informasi gardu induk"* (PDF §1, §11.1). |
| **Peran pengguna** | Admin, Petugas, Viewer. |
| **Prasyarat** | Kanvas peta aktif (FR-MAP-001); otorisasi role valid (FR-AUTH-004/005); entitas `GARDU_INDUK` tersedia dari modul FR-GI; aturan visibilitas atribut FR-VAL-006 aktif di server; simbol marker tersedia dari FR-CFG-003 (atau simbol bawaan). |
| **Pemicu** | Peta WebGIS dimuat (aktif secara default [ASUMSI]), pengguna menyalakan layer "Gardu Induk" di kontrol layer (FR-MAP-007), atau hasil filter/pencarian diperbarui (FR-MAP-008/009). |

**Alur utama**
1. Klien mengirim permintaan GET ke endpoint GeoJSON Gardu Induk.
2. Server memverifikasi sesi dan role (FR-AUTH-004/005).
3. Server mengambil seluruh catatan `GARDU_INDUK` yang berstatus aktif (tidak di-soft-delete), memiliki `latitude` dan `longitude` valid, dan (jika FR-VAL-008 aktif pada Fase 2) telah disetujui.
4. Server membentuk GeoJSON `FeatureCollection` bertipe `Point` (`[longitude, latitude]`) dan menyaring properti atribut sesuai izin role pengguna (FR-VAL-006) — data terbatas tidak disertakan untuk Viewer.
5. Klien menerima GeoJSON, menerapkan gaya/ikon marker Gardu Induk sesuai konfigurasi FR-CFG-003 (standar simbol PLN = `[TBD-MAP-3]`), lalu merender seluruh titik pada pane teratas (BR-316).
6. Saat pengguna mengarahkan kursor (*hover*) ke marker, sistem menampilkan tooltip singkat berupa nama Gardu Induk [ASUMSI].
7. Saat pengguna mengklik marker, sistem memicu FR-MAP-006 (popup ringkas & panel detail objek).

**Alur alternatif**
- A1. Pengguna mematikan layer "Gardu Induk" pada FR-MAP-007 → seluruh marker GI disembunyikan (dan popup/panel detail GI yang sedang terbuka dapat ditutup atau diberi tanda layernya disembunyikan [ASUMSI]).
- A2. Terdapat banyak titik GI berdekatan pada zoom rendah dan opsi *clustering* diaktifkan (`[TBD-MAP-4]`) → titik dikelompokkan dalam bulatan jumlah; mengklik klaster memperbesar peta hingga titik terurai.
- A3. Data GI baru ditambahkan atau diubah di modul FR-GI → saat peta dimuat ulang atau disegarkan, titik GI tampil pada koordinat terbaru.

**Perilaku sistem yang diharapkan**
- Marker GI memiliki bentuk/ikon dan warna yang jelas berbeda dari marker Pembangkit agar mudah dibedakan sekalipun pada layar monokrom/aksesibilitas warna [ASUMSI].
- Jumlah titik GI aktif yang dirender dapat ditampilkan pada label kontrol layer (mis. `Gardu Induk (N)`) [ASUMSI].
- Data yang memiliki koordinat kosong/rusak (jika ada dari migrasi data lama) tidak menyebabkan crash rendering: diabaikan di layer peta dan ditandai di FR-VAL-007.

| Field | Isi |
|---|---|
| **Input** | Permintaan endpoint GeoJSON GI (opsional parameter filter dari FR-MAP-009 pada Fase 2); konfigurasi simbol GI dari FR-CFG-003; identitas role dari sesi server. |
| **Output** | Layer marker titik Gardu Induk pada peta beserta tooltip nama dan keterhubungan event klik ke FR-MAP-006. |
| **Aturan validasi** | Di server: hanya catatan dengan `latitude` ∈ `[-90, 90]`, `longitude` ∈ `[-180, 180]`, bukan `(0,0)`, dan `dihapus_pada IS NULL`. Di klien: validasi struktur FeatureCollection sebelum render. |
| **Aturan bisnis** | BR-301, BR-302, BR-303, BR-304, BR-305, BR-307, BR-308, BR-309, BR-313, BR-316. |
| **Penanganan error** | Sesi kedaluwarsa (401) → arahkan ke login. Akses ditolak (403) → tampilkan pesan akses ditolak. Error server (500) / jaringan putus → tampilkan peringatan terisolasi *"Layer Gardu Induk gagal dimuat"* + tombol **Coba lagi**; layer lain tetap tampil. |
| **Empty state** | Tidak ada data GI aktif (`features: []`) → layer dirender kosong tanpa error; kontrol layer menunjukkan `Gardu Induk (0)` dengan info *"Belum ada data Gardu Induk"*. |
| **Loading state** | Spinner/indikator pemuatan pada entri "Gardu Induk" di kontrol layer saat GeoJSON diambil. |
| **Success state** | Seluruh titik GI aktif dengan koordinat valid tampil tepat pada posisinya, dapat di-hover dan diklik untuk membuka detail. |
| **Failure state** | Entri layer GI menampilkan status gagal + tombol **Coba lagi**; marker lama (jika ada dari muatan sebelumnya yang usang) tidak ditampilkan sebagai hasil terbaru. |
| **Edge case** | (1) Dua GI memiliki koordinat identik atau sangat berdekatan → mekanisme *spiderfy* atau zoom-in memungkinkan pengguna memilih keduanya [ASUMSI; terkait TBD-MAP-4]. (2) GI di-soft-delete oleh Admin → hilang dari payload GeoJSON pada pemuatan berikutnya. (3) Viewer menginspeksi respons jaringan (DevTools) → properti yang dilarang untuk Viewer (FR-VAL-006) sama sekali tidak ada di JSON. (4) Simbol ikon kustom dari FR-CFG-003 gagal dimuat → fallback ke simbol marker vektor bawaan agar titik tetap terlihat. |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-GI-001..007, FR-VAL-002, FR-VAL-006, FR-CFG-003, FR-MAP-001, FR-MAP-006, FR-MAP-007. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1 (Gardu Induk), §2 (Leaflet.js, GeoJSON), §4.1, §4 catatan, §5, §8, §11.1 (Visualisasi titik GI) |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** terdapat data `GARDU_INDUK` aktif dengan koordinat valid di basis data, **When** pengguna membuka Peta WebGIS, **Then** sistem mengambil GeoJSON `Point` dari server dan merender setiap GI tepat pada koordinat `[latitude, longitude]`-nya menggunakan simbol GI dari konfigurasi (atau bawaan).
2. **Given** terdapat satu GI yang telah di-soft-delete dan satu GI aktif, **When** endpoint GeoJSON GI dipanggil, **Then** hanya GI aktif yang dikembalikan dan dirender pada peta.
3. **Given** pengguna login sebagai Viewer, **When** payload GeoJSON GI diterima browser, **Then** properti yang dibatasi bagi Viewer (FR-VAL-006) tidak disertakan dalam respons server.
4. **Given** marker GI tampil di peta, **When** pengguna mengarahkan kursor dan mengklik marker tersebut, **Then** tooltip nama GI tampil saat hover dan klik membuka popup/panel detail GI (FR-MAP-006).
5. **Given** tidak ada data GI aktif di basis data, **When** peta dimuat, **Then** tidak muncul galat dan kontrol layer menampilkan jumlah `0` secara informatif.

---

### FR-MAP-004 — Layer titik Pembangkit

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-004 |
| **Nama** | Layer titik Pembangkit |
| **Deskripsi** | Memuat data spasial Pembangkit aktif dari server dalam format GeoJSON (`Point`) dan menampilkannya sebagai marker titik pada Peta WebGIS dengan pembedaan visual yang jelas terhadap Gardu Induk (serta opsi pembedaan simbol/warna per jenis pembangkit sesuai konfigurasi). |
| **Tujuan bisnis** | Memenuhi fungsi inti sistem: *"Pembangkit: menampilkan lokasi serta informasi pembangkit listrik"* (PDF §1, §11.1). |
| **Peran pengguna** | Admin, Petugas, Viewer. |
| **Prasyarat** | Kanvas peta aktif (FR-MAP-001); otorisasi role valid (FR-AUTH-004/005); entitas `PEMBANGKIT` dan referensi `JENIS_PEMBANGKIT` tersedia dari FR-PBK dan FR-CFG-004; penyaringan visibilitas FR-VAL-006 aktif; konfigurasi simbol tersedia dari FR-CFG-003. |
| **Pemicu** | Peta WebGIS dimuat (aktif secara default [ASUMSI]), pengguna menyalakan layer "Pembangkit" di FR-MAP-007, atau filter/pencarian berubah (FR-MAP-008/009). |

**Alur utama**
1. Klien mengirim permintaan GET ke endpoint GeoJSON Pembangkit.
2. Server memverifikasi sesi dan role (FR-AUTH-004/005).
3. Server mengambil seluruh catatan `PEMBANGKIT` aktif (tidak di-soft-delete), berkoordinat valid, dan (jika FR-VAL-008 aktif pada Fase 2) telah disetujui, beserta label `JENIS_PEMBANGKIT` dan `STATUS_ASET`.
4. Server menyusun GeoJSON `FeatureCollection` bertipe `Point` dengan menyaring atribut di sisi server sesuai hak akses role (FR-VAL-006).
5. Klien merender marker Pembangkit menggunakan simbol/warna sesuai FR-CFG-003 (dapat membedakan jenis pembangkit jika dikonfigurasi; standar simbol PLN = `[TBD-MAP-3]`).
6. Hover pada marker menampilkan tooltip nama pembangkit (dan jenis pembangkit bila diizinkan [ASUMSI]); klik pada marker memicu FR-MAP-006.

**Alur alternatif**
- A1. Pengguna menonaktifkan layer "Pembangkit" pada kontrol layer → seluruh marker Pembangkit disembunyikan tanpa memengaruhi layer lain.
- A2. Opsi pembedaan simbol per `JENIS_PEMBANGKIT` diaktifkan di FR-CFG-003 → setiap jenis pembangkit tampil dengan warna/ikon berbeda yang tercermin pula di legenda (FR-MAP-007).
- A3. Terdapat klaster titik yang rapat (jika *clustering* diaktifkan, `[TBD-MAP-4]`) → titik dikelompokkan pada zoom rendah dan terurai saat diperbesar.

**Perilaku sistem yang diharapkan**
- Simbol titik Pembangkit secara visual mudah dibedakan dari titik Gardu Induk (bentuk dan warna berbeda) dan tetap kontras terhadap peta dasar OpenStreetMap maupun garis Transmisi.
- Bila `jenis_pembangkit` suatu aset tidak memiliki simbol khusus di konfigurasi, sistem memakai simbol bawaan Pembangkit tanpa error.
- Penggantian data di modul FR-PBK (tambah/ubah/hapus) tercermin saat peta dimuat ulang.

| Field | Isi |
|---|---|
| **Input** | Permintaan endpoint GeoJSON Pembangkit (opsional parameter filter Fase 2); konfigurasi simbol Pembangkit/jenis pembangkit dari FR-CFG-003; identitas role dari sesi server. |
| **Output** | Layer marker titik Pembangkit pada peta beserta tooltip singkat dan event klik menuju FR-MAP-006. |
| **Aturan validasi** | Di server: hanya catatan aktif (`dihapus_pada IS NULL`) dengan `latitude` ∈ `[-90, 90]`, `longitude` ∈ `[-180, 180]`, bukan `(0,0)`. Di klien: validasi GeoJSON FeatureCollection sebelum render. |
| **Aturan bisnis** | BR-301, BR-302, BR-303, BR-304, BR-305, BR-307, BR-308, BR-309, BR-313, BR-316. |
| **Penanganan error** | 401 → arahkan ke login; 403 → pesan akses ditolak; error server/jaringan → tampilkan peringatan terisolasi *"Layer Pembangkit gagal dimuat"* + tombol **Coba lagi** pada kontrol layer tanpa mengganggu layer lain. |
| **Empty state** | Tidak ada data Pembangkit aktif → kontrol layer menampilkan `Pembangkit (0)` dan keterangan *"Belum ada data Pembangkit"* tanpa pesan galat. |
| **Loading state** | Indikator pemuatan pada entri "Pembangkit" di kontrol layer saat GeoJSON diambil dari server. |
| **Success state** | Seluruh titik Pembangkit aktif tampil pada koordinat yang tepat dengan simbol sesuai konfigurasi dan merespons hover/klik. |
| **Failure state** | Entri layer Pembangkit menunjukkan status gagal + tombol **Coba lagi**; tidak ada data rusak yang dirender. |
| **Edge case** | (1) Pembangkit berada sangat dekat atau di dalam kompleks yang sama dengan GI → keduanya tetap dapat diklik (offset/spiderfy/zoom-in [ASUMSI]). (2) Jenis pembangkit pada catatan lama sudah dinonaktifkan di FR-CFG-004 → titik tetap dirender dengan simbol default/lama. (3) Ikon gambar simbol gagal dimuat → fallback ke marker vektor bawaan. (4) Payload GeoJSON untuk Viewer diperiksa lewat DevTools → tidak memuat atribut/dokumen non-publik (FR-VAL-006). |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-PBK-001..007, FR-VAL-002, FR-VAL-006, FR-CFG-003, FR-CFG-004, FR-MAP-001, FR-MAP-006, FR-MAP-007. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1 (Pembangkit), §2 (Leaflet.js, GeoJSON), §4.2, §4 catatan, §5, §8, §11.1 (Visualisasi titik Pembangkit) |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** terdapat data `PEMBANGKIT` aktif dengan koordinat valid di basis data, **When** pengguna membuka Peta WebGIS, **Then** sistem merender seluruh titik Pembangkit pada koordinatnya masing-masing menggunakan simbol yang berbeda secara jelas dari simbol Gardu Induk.
2. **Given** Pembangkit memiliki atribut `jenis_pembangkit` dan konfigurasi simbol per jenis tersedia di FR-CFG-003, **When** layer Pembangkit dirender, **Then** setiap marker mengikuti warna/ikon jenisnya dan terwakili secara konsisten di legenda (FR-MAP-007).
3. **Given** pengguna ber-role Viewer memuat layer Pembangkit, **When** server mengirim payload GeoJSON Pembangkit, **Then** hanya properti yang diizinkan untuk Viewer (FR-VAL-006) yang terkandung di dalam respons JSON.
4. **Given** sebuah Pembangkit di-soft-delete oleh Admin, **When** pengguna memuat ulang Peta WebGIS, **Then** marker Pembangkit tersebut tidak lagi tampil pada peta.
5. **Given** endpoint GeoJSON Pembangkit gagal merespons (HTTP 500), **When** peta dimuat, **Then** peringatan gagal dimuat muncul khusus pada layer Pembangkit dengan tombol coba lagi, sementara layer GI, Transmisi, dan Batas Wilayah tetap tampil normal.

---

### FR-MAP-005 — Layer garis Jaringan Transmisi

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-005 |
| **Nama** | Layer garis Jaringan Transmisi |
| **Deskripsi** | Memuat data spasial Jaringan Transmisi aktif dari server dalam format GeoJSON (`LineString` / `MultiLineString`) dan menampilkannya sebagai jalur garis sebenarnya pada Peta WebGIS, dengan gaya garis (warna/ketebalan/pola) berdasarkan kategori tegangan atau konfigurasi peta. |
| **Tujuan bisnis** | Memenuhi fungsi inti sistem: *"Jaringan Transmisi: menampilkan jalur jaringan transmisi sebagai garis pada peta"* menggunakan geometri jalur sebenarnya, bukan garis perkiraan antarkota (PDF §1, §4 catatan, §11.1). |
| **Peran pengguna** | Admin, Petugas, Viewer. |
| **Prasyarat** | Kanvas peta aktif (FR-MAP-001); otorisasi role valid (FR-AUTH-004/005); entitas `TRANSMISI` dengan geometri GeoJSON valid tersedia dari FR-TRM (khususnya FR-TRM-005); referensi `KATEGORI_TEGANGAN` tersedia dari FR-CFG-004; gaya garis tersedia dari FR-CFG-003; aturan visibilitas FR-VAL-006 aktif. |
| **Pemicu** | Peta WebGIS dimuat (aktif secara default [ASUMSI]), pengguna menyalakan layer "Jaringan Transmisi" pada FR-MAP-007, atau filter/pencarian berubah (FR-MAP-008/009). |

**Alur utama**
1. Klien mengirim permintaan GET ke endpoint GeoJSON Jaringan Transmisi.
2. Server memverifikasi sesi dan role (FR-AUTH-004/005).
3. Server mengambil seluruh catatan `TRANSMISI` aktif (tidak di-soft-delete), memiliki geometri `LineString`/`MultiLineString` valid, dan (jika FR-VAL-008 aktif pada Fase 2) telah disetujui.
4. Server menyusun GeoJSON `FeatureCollection` dengan menyaring atribut di sisi server sesuai role (FR-VAL-006).
5. Klien merender setiap jalur sebagai polyline pada pane garis (di atas poligon batas wilayah dan di bawah titik GI/Pembangkit, BR-316) menggunakan warna, ketebalan, dan pola garis sesuai kategori tegangan/status yang dikonfigurasi pada FR-CFG-003 (standar warna PLN = `[TBD-MAP-3]`).
6. Saat kursor melayang (*hover*) pada garis, garis disorot (*highlight* ketebalan/opasitas) dan menampilkan tooltip nama jalur (serta tegangan bila tersedia & diizinkan) [ASUMSI].
7. Saat pengguna mengklik garis, sistem menyorot jalur terpilih dan memicu FR-MAP-006 (popup ringkas & panel detail objek).

**Alur alternatif**
- A1. Pengguna menonaktifkan layer "Jaringan Transmisi" di FR-MAP-007 → seluruh garis transmisi disembunyikan tanpa memengaruhi layer lain.
- A2. Data `TRANSMISI` belum memiliki nilai tegangan (opsional "jika tersedia", PDF §4.3) → garis dirender dengan gaya default "Tegangan belum ditentukan" yang dijelaskan di legenda.
- A3. Data `TRANSMISI` sudah tercatat atributnya tetapi geometrinya belum lengkap/kosong → tidak dirender pada peta (tidak menggambar garis lurus perkiraan antar-GI!) dan ditandai di FR-VAL-007.

**Perilaku sistem yang diharapkan**
- Sistem **tidak pernah** secara otomatis menggambar garis lurus penghubung antara koordinat GI asal dan GI tujuan bila geometri jalur belum tersedia — sepenuhnya mematuhi larangan PDF §4 catatan **[TERKONFIRMASI]**.
- Area klik (*hit tolerance*) garis dibuat cukup nyaman di perangkat desktop maupun sentuh agar pengguna mudah memilih garis yang tipis [ASUMSI].
- Gaya garis berbeda secara visual untuk setiap kategori tegangan (bila standar warna PLN/FR-CFG-003 ditetapkan) dan dapat dikelompokkan dalam legenda (FR-MAP-007).

| Field | Isi |
|---|---|
| **Input** | Permintaan endpoint GeoJSON Transmisi (opsional parameter filter Fase 2); konfigurasi warna/ketebalan garis dari FR-CFG-003; identitas role dari sesi server. |
| **Output** | Layer garis jalur Jaringan Transmisi pada peta, highlight saat hover/pilih, tooltip ringkas, dan event klik menuju FR-MAP-006. |
| **Aturan validasi** | Di server: hanya catatan aktif (`dihapus_pada IS NULL`) dengan geometri GeoJSON valid bertipe `LineString` atau `MultiLineString` minimal 2 titik valid WGS84. Di klien: validasi tipe geometri sebelum render. |
| **Aturan bisnis** | BR-301, BR-302, BR-303, BR-304, BR-305, BR-306, BR-307, BR-308, BR-309, BR-313, BR-316. |
| **Penanganan error** | 401 → login; 403 → akses ditolak; error server/jaringan atau GeoJSON tidak valid → tampilkan peringatan terisolasi *"Layer Jaringan Transmisi gagal dimuat"* + tombol **Coba lagi**; layer lain tetap berfungsi. |
| **Empty state** | Tidak ada jalur transmisi aktif yang memiliki geometri → kontrol layer menampilkan `Jaringan Transmisi (0)` dengan info *"Belum ada data jalur Transmisi"* tanpa pesan galat. |
| **Loading state** | Indikator pemuatan pada entri "Jaringan Transmisi" di kontrol layer saat GeoJSON diunduh dan dirender. |
| **Success state** | Seluruh jalur transmisi aktif tampil akurat mengikuti geometri sebenarnya, dapat disorot, dan membuka detail saat diklik. |
| **Failure state** | Status gagal + tombol **Coba lagi** tampil khusus pada layer Transmisi; tidak ada garis korup/sebagian yang tampak sebagai jalur sah. |
| **Edge case** | (1) Jalur `MultiLineString` (mis. jalur terputus/bercabang) → seluruh segmen dirender sebagai satu objek yang sama dan menyorot serentak saat diklik. (2) Jalur dengan ribuan titik (*vertex*) → dirender menggunakan renderer Canvas Leaflet atau generalisasi tampil untuk menjaga kelancaran zoom/pan [ASUMSI]. (3) Dua jalur transmisi sejajar/bertumpukan sangat dekat → klik pada titik pertemuan pada zoom tinggi memungkinkan pemilihan jalur yang tepat (atau menampilkan daftar pilihan bila bertumpuk persis [ASUMSI]). (4) Jalur memiliki GI asal & tujuan terisi tetapi geometrinya kosong → tidak digambar garis lurus otomatis (BR-306). |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-TRM-001..008, FR-VAL-003, FR-VAL-006, FR-VAL-007, FR-CFG-003, FR-CFG-004, FR-MAP-001, FR-MAP-006, FR-MAP-007. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1 (Jaringan Transmisi), §2 (Leaflet.js, GeoJSON), §4.3, §4 catatan, §5, §8, §10, §11.1 (Visualisasi garis jaringan Transmisi) |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [erd-01-utama.md](../11-diagrams/erd/erd-01-utama.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** terdapat data `TRANSMISI` aktif dengan geometri GeoJSON `LineString` dan `MultiLineString` valid di basis data, **When** pengguna membuka Peta WebGIS, **Then** sistem merender seluruh jalur sesuai koordinat geometri sebenarnya di bawah layer titik GI/Pembangkit dan di atas layer batas wilayah.
2. **Given** terdapat catatan `TRANSMISI` yang memiliki GI asal dan tujuan tetapi tidak memiliki geometri jalur, **When** peta dimuat, **Then** sistem tidak menggambar garis lurus penghubung antara kedua GI tersebut.
3. **Given** dua jalur transmisi memiliki kategori tegangan berbeda yang sudah dikonfigurasi warnanya pada FR-CFG-003, **When** layer Transmisi dirender, **Then** masing-masing jalur ditampilkan dengan warna/ketebalan sesuai kategorinya dan cocok dengan legenda (FR-MAP-007).
4. **Given** pengguna mengarahkan kursor dan mengklik sebuah jalur transmisi, **When** interaksi terjadi, **Then** jalur tersebut disorot secara visual dan sistem membuka popup/panel detail jalur (FR-MAP-006).
5. **Given** pengguna ber-role Viewer memuat layer Transmisi, **When** respons GeoJSON diterima browser, **Then** atribut yang dibatasi untuk Viewer (FR-VAL-006) tidak disertakan di dalam payload JSON.

---

### FR-MAP-006 — Popup & panel detail objek

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-006 |
| **Nama** | Popup & panel detail objek |
| **Deskripsi** | Menampilkan informasi ringkas dalam popup Leaflet dan informasi atribut lengkap (beserta sumber data, waktu pembaruan, serta dokumentasi pendukung yang diizinkan) pada panel detail samping (*side panel* Bootstrap 5.3 [ASUMSI]) ketika pengguna memilih objek Gardu Induk, Pembangkit, atau Jaringan Transmisi pada peta. |
| **Tujuan bisnis** | Memungkinkan pengguna—termasuk Viewer—menemukan dan membaca informasi aset terstruktur yang bersumber jelas langsung dari peta (PDF §1, §3.3, §5, §6.3). |
| **Peran pengguna** | Admin, Petugas, Viewer (sesuai izin visibilitas FR-VAL-006). |
| **Prasyarat** | Salah satu layer infrastruktur (FR-MAP-003, FR-MAP-004, atau FR-MAP-005) aktif dan dirender; pengguna terotorisasi (FR-AUTH-004/005); aturan pembatasan atribut/dokumen (FR-VAL-006) aktif di server. |
| **Pemicu** | Pengguna mengklik marker GI, marker Pembangkit, atau garis Transmisi pada peta; atau memilih hasil pencarian objek pada FR-MAP-008. |

**Alur utama**
1. Pengguna mengklik salah satu objek infrastruktur pada peta (GI, Pembangkit, atau Transmisi).
2. Klien menyorot objek terpilih dan langsung menampilkan **popup ringkas** Leaflet berisi jenis aset, nama aset, kabupaten/kota (atau GI asal–tujuan untuk Transmisi), status operasional, serta tombol **Lihat detail** [ASUMSI].
3. Saat pengguna mengklik **Lihat detail** (atau langsung membuka panel samping secara otomatis sesuai desain UX [ASUMSI]), klien menampilkan *loading state* di panel detail samping dan memanggil endpoint detail objek di server berdasarkan `tipe_aset` dan `id`.
4. Server memeriksa sesi, role (FR-AUTH-004), keberadaan objek aktif, dan menyaring atribut serta daftar `DOKUMEN_PENDUKUNG` sesuai aturan visibilitas role (FR-VAL-006).
5. Panel detail menampilkan:
   - Identitas & jenis aset (badge jenis + status operasional);
   - Seluruh atribut yang diizinkan sesuai jenis aset (GI §4.1, Pembangkit §4.2, atau Transmisi §4.3); nilai opsional yang belum tersedia ditampilkan `"—"`;
   - Informasi **Sumber data** dan **Waktu pembaruan terakhir** (FR-VAL-005) bila diizinkan;
   - Daftar **Dokumentasi pendukung** yang diizinkan (tautan lihat/unduh terotorisasi, FR-GI-006 / FR-PBK-006 / FR-TRM-007);
   - Untuk Admin/Petugas: indikator kelengkapan data (FR-VAL-007), tautan ke halaman detail penuh (FR-GI-002 / FR-PBK-002 / FR-TRM-002), dan tombol **Ubah data** (bila berwenang);
   - Untuk Viewer: tautan ke halaman detail baca-saja (bila diizinkan) dan **tanpa** tombol pengelolaan data (BR-308).
6. Pengguna dapat menutup panel detail atau mengklik objek lain; memilih objek lain menggantikan isi panel dengan detail objek baru.

**Alur alternatif**
- A1. Pengguna mengklik area kosong pada peta atau menekan tombol `Esc`/ikon tutup (`×`) → popup dan/atau panel detail tertutup, sorotan objek dilepas.
- A2. Pada layar kecil (ponsel), panel detail tampil sebagai *bottom sheet* atau drawer penuh agar mudah dibaca tanpa menutupi kontrol tutup [ASUMSI].
- A3. Untuk Transmisi yang memiliki relasi GI asal/tujuan (FR-TRM-008) → nama GI asal/tujuan dapat diklik untuk memfokuskan peta ke GI tersebut [ASUMSI].

**Perilaku sistem yang diharapkan**
- Gaya kartu, tipografi, dan warna panel detail konsisten dengan halaman tabel dan dashboard korporat PLN (PDF §2).
- Seluruh nilai atribut yang di-render di-escape untuk mencegah XSS [ASUMSI].
- Pengambilan detail dilakukan *on-demand* ke server saat objek dipilih sehingga payload GeoJSON awal tetap ringan sekaligus menjamin data detail selalu mutakhir [ASUMSI].
- Tidak pernah menampilkan atribut atau tautan dokumen yang dilarang bagi Viewer (BR-307, FR-VAL-006).

| Field | Isi |
|---|---|
| **Input** | Jenis aset (`gi`, `pembangkit`, `transmisi`) dan ID aset yang dipilih; sesi pengguna. |
| **Output** | Popup ringkas Leaflet di atas objek + panel detail samping berisi atribut terfilter per role, metadata sumber & waktu pembaruan, dokumentasi yang diizinkan, serta tautan navigasi sesuai role. |
| **Aturan validasi** | `tipe_aset` hanya boleh dari daftar putih (`gi`, `pembangkit`, `transmisi`); `id` harus bilangan bulat positif valid; server memastikan catatan aktif (`dihapus_pada IS NULL`). |
| **Aturan bisnis** | BR-305, BR-307, BR-308, BR-312. |
| **Penanganan error** | Sesi habis (401) → arahkan ke login. Objek baru saja dihapus oleh Admin saat peta terbuka (404) → tampilkan pesan *"Data objek tidak lagi tersedia"* pada panel detail dan tawarkan penyegaran layer. Error server (500) → tampilkan pesan *"Detail objek gagal dimuat"* + tombol **Coba lagi** pada panel detail; peta tetap interaktif. |
| **Empty state** | Tidak ada dokumentasi pendukung yang tersedia/diizinkan → bagian dokumentasi menampilkan teks *"Tidak ada dokumentasi pendukung"* (atau disembunyikan jika akses dokumen tidak diizinkan untuk Viewer). Atribut opsional kosong → ditampilkan `"—"`. |
| **Loading state** | Skeleton loader pada panel detail saat mengambil data dari server; jika pengguna cepat mengklik objek B sebelum permintaan objek A selesai, respons A diabaikan (*abort/race-condition guard* [ASUMSI]). |
| **Success state** | Popup dan panel detail menampilkan informasi akurat, terformat rapi, sesuai hak akses role, dengan sumber & waktu pembaruan jelas. |
| **Failure state** | Panel detail menampilkan pesan galat + tombol **Coba lagi** tanpa membekukan peta atau menampilkan detail objek sebelumnya sebagai data objek yang baru diklik. |
| **Edge case** | (1) Pengguna mengklik cepat beberapa marker berurutan → hanya detail objek terakhir yang dirender. (2) Nama aset atau keterangan lokasi sangat panjang → teks terbungkus rapi dengan gulir vertikal di dalam panel. (3) Viewer tidak diizinkan melihat atribut tertentu (`[TBD-MAP-5]`) → baris atribut tersebut tidak dirender sama sekali (bukan sekadar dikosongkan) dan tidak ada di respons JSON. (4) Objek berada di tepi layar saat diklik → Leaflet menggeser peta seperlunya (*autoPan*) agar popup terlihat utuh. |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-MAP-003..005, FR-VAL-005, FR-VAL-006, FR-VAL-007, FR-GI-002/004/006, FR-PBK-002/004/006, FR-TRM-002/004/007/008. |
| **Prioritas** | P0 |
| **Sumber PDF (§)** | §1, §2 (panel detail konsisten), §3.3, §4.1–4.3, §5 (detail objek), §6.3, §7.3, §9, §10, §11.1, §12 |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) · [ia-01-navigasi.md](../11-diagrams/ia/ia-01-navigasi.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** peta menampilkan marker GI, marker Pembangkit, dan garis Transmisi, **When** pengguna mengklik salah satu objek, **Then** sistem menampilkan popup ringkas objek dan panel detail berisi atribut sesuai jenis aset (PDF §4.1/§4.2/§4.3) beserta sumber data dan waktu pembaruan terakhir.
2. **Given** pengguna ber-role Viewer mengklik sebuah objek pada peta, **When** panel detail dirender, **Then** tidak terdapat tombol Tambah/Ubah/Hapus dan respons server tidak mengandung atribut atau dokumen yang dibatasi oleh FR-VAL-006.
3. **Given** pengguna ber-role Admin atau Petugas yang berwenang mengklik sebuah objek, **When** panel detail dirender, **Then** sistem menampilkan tautan ke halaman detail penuh serta tombol pintas menuju formulir ubah data.
4. **Given** pengguna mengklik objek A lalu sebelum respons A selesai segera mengklik objek B, **When** kedua respons tiba, **Then** panel detail hanya menampilkan data objek B dan tidak tertimpa oleh respons objek A.
5. **Given** sebuah objek baru saja di-soft-delete oleh pengguna lain saat peta masih terbuka, **When** pengguna mengklik objek tersebut untuk melihat detail, **Then** panel detail menampilkan pesan bahwa data tidak lagi tersedia tanpa error JavaScript.

---

### FR-MAP-007 — Legenda & kontrol layer

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-007 |
| **Nama** | Legenda & kontrol layer |
| **Deskripsi** | Menyediakan panel kontrol layer untuk menyalakan/mematikan masing-masing layer peta (Batas Administrasi Aceh, Gardu Induk, Pembangkit, Jaringan Transmisi) serta memilih peta dasar (bila tersedia di FR-CFG-003), dilengkapi legenda dinamis yang menjelaskan arti setiap simbol, ikon, dan warna pada peta. |
| **Tujuan bisnis** | Memastikan *"peta mudah dipahami"* (PDF §1) sehingga pengguna dapat membaca arti simbol infrastruktur dan menyederhanakan tampilan peta sesuai fokus analisis (PDF §5, §8). |
| **Peran pengguna** | Admin, Petugas, Viewer. |
| **Prasyarat** | Kanvas peta dan layer utama terdaftar (FR-MAP-001..005); definisi simbol, warna, dan keterangan legenda tersedia dari konfigurasi peta (FR-CFG-003) atau preset bawaan. |
| **Pemicu** | Halaman Peta WebGIS dimuat (panel legenda/layer tersedia); pengguna mengklik tombol buka/tutup panel layer atau mencentang/menghapus centang layer. |

**Alur utama**
1. Saat Peta WebGIS dimuat, sistem membentuk panel **Kontrol Layer & Legenda** berdasarkan daftar layer aktif dan konfigurasi simbol dari FR-CFG-003 (standar simbol & warna PLN = `[TBD-MAP-3]`).
2. Panel kontrol layer menampilkan:
   - Pilihan **Peta Dasar** (radio button: OpenStreetMap sebagai bawaan + opsi tambahan bila dikonfigurasi Admin pada FR-CFG-003);
   - Daftar **Layer Overlay** (checkbox): Batas Administrasi Aceh, Gardu Induk, Pembangkit, Jaringan Transmisi, masing-masing dengan indikator status/jumlah fitur [ASUMSI];
   - Bagian **Legenda** yang menampilkan simbol, warna garis/marker, dan label arti untuk setiap layer aktif (termasuk rincian per jenis pembangkit atau per kategori tegangan jika konfigurasi mengaktifkannya).
3. Pengguna menghapus centang pada salah satu layer (mis. Batas Administrasi) → layer langsung disembunyikan dari kanvas peta dan bagian legendanya ikut disamarkan/disembunyikan.
4. Pengguna mencentang kembali layer tersebut → layer ditampilkan kembali di kanvas dengan urutan tumpukan benar (BR-316).
5. Pengguna dapat melipat (*collapse*) atau membuka (*expand*) panel kontrol layer & legenda agar area peta tetap luas.

**Alur alternatif**
- A1. Layar perangkat kecil (ponsel/tablet sempit) → panel kontrol layer & legenda otomatis dimulai dalam kondisi terlipat sebagai tombol ikon mengambang agar tidak menutupi peta [ASUMSI].
- A2. Admin mengubah simbol, warna, atau label legenda pada FR-CFG-003 → perubahan otomatis tercermin pada panel legenda saat peta dimuat ulang.
- A3. Pengelolaan layer peta lebih lengkap (mis. pengurutan layer kustom, opasitas per layer, atau layer tematik tambahan) → termasuk cakupan Fase 2 (PDF §11.2) dan tidak memblokir MVP.

**Perilaku sistem yang diharapkan**
- Status centang pada kontrol layer selalu sinkron 100% dengan layer yang benar-benar tampil di kanvas peta.
- Urutan tumpukan visual (BR-316) tetap terjaga meskipun pengguna menyalakan dan mematikan layer dalam urutan sembarang.
- Simbol pada legenda digambar menggunakan sumber gaya/ikon yang sama persis dengan renderer layer (FR-MAP-002..005) agar tidak terjadi ketidaksesuaian antara peta dan legenda [ASUMSI].

| Field | Isi |
|---|---|
| **Input** | Konfigurasi simbol, warna, peta dasar, dan visibilitas awal layer dari FR-CFG-003; interaksi pengguna (centang/hapus centang layer, pilih peta dasar, lipat/buka panel). |
| **Output** | Panel interaktif Kontrol Layer & Legenda; pembaruan visibilitas layer dan basemap pada kanvas peta. |
| **Aturan validasi** | Hanya satu peta dasar yang dapat aktif pada satu waktu (radio); pengenal layer harus berasal dari daftar layer terdaftar. |
| **Aturan bisnis** | BR-301, BR-303, BR-304, BR-309, BR-313, BR-316. |
| **Penanganan error** | Konfigurasi legenda/simbol gagal dimuat → gunakan simbol dan label legenda bawaan. Layer yang dinyalakan gagal memuat data → tampilkan ikon peringatan + tombol **Coba lagi** tepat di samping nama layer tersebut. |
| **Empty state** | Jika seluruh layer overlay dimatikan pengguna → kanvas menampilkan peta dasar kosong dan legenda menampilkan pesan *"Tidak ada layer aktif yang dipilih"*. |
| **Loading state** | Indikator pemuatan per baris layer saat layer pertama kali dimuat atau dimuat ulang. |
| **Success state** | Setiap perubahan centang langsung memperbarui kanvas peta dan legenda secara sinkron tanpa memuat ulang halaman. |
| **Failure state** | Jika pergantian peta dasar tambahan gagal dimuat (tile error) → tampilkan pemberitahuan dan tawarkan kembali ke OpenStreetMap bawaan. |
| **Edge case** | (1) Pengguna mematikan layer saat panel detail objek dari layer tersebut sedang terbuka → panel detail tetap bisa dibaca dengan catatan layer disembunyikan, atau tertutup rapi secara konsisten [ASUMSI]. (2) Daftar kategori tegangan/jenis pembangkit pada legenda sangat panjang → area legenda memiliki gulir vertikal internal dengan tinggi maksimum proporsional. (3) Mematikan lalu menyalakan kembali Batas Administrasi setelah GI/Transmisi aktif → Batas Administrasi tetap berada di bawah garis dan titik (BR-316). |
| **Dependensi** | FR-MAP-001..005, FR-CFG-003, FR-CFG-004. |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §1, §5 (layer infrastruktur, batas wilayah), §8 (Konfigurasi Peta: simbol dan legenda), §11.1, §11.2 (Pengelolaan layer peta lebih lengkap), §12 (standar simbol & warna) |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [ia-01-navigasi.md](../11-diagrams/ia/ia-01-navigasi.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** Peta WebGIS telah dimuat, **When** pengguna membuka panel Kontrol Layer & Legenda, **Then** seluruh empat layer inti (Batas Administrasi Aceh, Gardu Induk, Pembangkit, Jaringan Transmisi) tampil beserta simbol legenda yang identik dengan tampilan di peta.
2. **Given** layer Gardu Induk dan Batas Administrasi sedang aktif, **When** pengguna menghapus centang layer Gardu Induk, **Then** seluruh marker GI hilang dari peta dalam satu aksi tanpa menyembunyikan layer lain dan legenda memperbarui status layer tersebut.
3. **Given** pengguna mematikan lalu menyalakan kembali layer Batas Administrasi Aceh saat layer GI dan Transmisi aktif, **When** layer Batas Administrasi tampil kembali, **Then** poligon batas tetap berada di bawah garis Transmisi dan titik GI/Pembangkit.
4. **Given** pengguna mematikan semua layer overlay, **When** legenda dirender, **Then** legenda menampilkan informasi bahwa tidak ada layer aktif yang dipilih tanpa galat.

---

### FR-MAP-008 — Pencarian objek pada peta

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-008 |
| **Nama** | Pencarian objek pada peta |
| **Deskripsi** | Menyediakan kotak pencarian terpadu pada halaman Peta WebGIS agar pengguna dapat mencari Gardu Induk, Pembangkit, atau Jaringan Transmisi berdasarkan nama, kode aset (jika diizinkan bagi role), atau kabupaten/kota, lalu langsung mengarahkan peta dan membuka detail objek terpilih. |
| **Tujuan bisnis** | Memenuhi tujuan utama PDF §1 (*"menemukan informasi aset"*) secara langsung dari antarmuka peta tanpa harus berpindah ke tiga menu tabel terpisah. |
| **Peran pengguna** | Admin, Petugas, Viewer (terbatas pada atribut yang diizinkan oleh FR-VAL-006). |
| **Prasyarat** | Peta WebGIS aktif (FR-MAP-001..006); endpoint pencarian server tersedia dan menegakkan FR-AUTH-004 serta FR-VAL-006. |
| **Pemicu** | Pengguna mengetik kata kunci pada kotak pencarian di Peta WebGIS dan/atau memilih salah satu hasil; atau halaman Peta WebGIS dibuka dengan parameter *deep link* objek tertentu dari modul GI/PBK/TRM [ASUMSI]. |

**Alur utama**
1. Pengguna mengetik kata kunci pada kotak pencarian di Peta WebGIS (mis. minimal 2 karakter dengan jeda ketik/*debounce* agar tidak membebani server [ASUMSI; nilai jeda & batas hasil = TBD]).
2. Klien menampilkan *loading state* pada daftar dropdown hasil dan mengirim kata kunci ke endpoint pencarian peta di server.
3. Server memverifikasi sesi dan role (FR-AUTH-004/005), membersihkan input, lalu mencari kecocokan (tidak peka huruf besar/kecil [ASUMSI]) pada aset aktif yang memiliki koordinat/geometri valid di `GARDU_INDUK`, `PEMBANGKIT`, dan `TRANSMISI` (mencakup nama, kabupaten/kota, serta `kode_aset` hanya bila role diizinkan mengakses `kode_aset` sesuai FR-VAL-006).
4. Server mengembalikan daftar hasil terkelompok (atau berlabel badge jenis: **Gardu Induk**, **Pembangkit**, **Transmisi**) dengan batas maksimum jumlah item per kueri (`[TBD]`, rekomendasi: 15–20 hasil teratas).
5. Pengguna memilih salah satu objek dari daftar hasil (melalui klik atau tombol panah + Enter).
6. Jika layer objek tersebut sedang dimatikan di FR-MAP-007, sistem otomatis menyalakannya kembali [ASUMSI].
7. Sistem mengarahkan peta ke objek terpilih: *pan & zoom* ke koordinat titik untuk GI/Pembangkit (tingkat zoom fokus = `[TBD]`, rekomendasi zoom `14–15`) atau `fitBounds` ke seluruh rentang garis untuk Jaringan Transmisi.
8. Sistem menyorot objek terpilih dan membuka popup/panel detail objek (FR-MAP-006).

**Alur alternatif**
- A1. Kata kunci tidak cocok dengan aset mana pun → tampilkan *empty state* *"Objek tidak ditemukan"* pada dropdown hasil.
- A2. Pengguna menekan tombol hapus (`×`) pada kotak pencarian → kata kunci dikosongkan dan daftar saran ditutup; posisi peta saat ini dipertahankan.
- A3. Objek cocok secara nama di basis data tetapi belum memiliki koordinat/geometri valid → tidak dapat difokuskan di peta; hasil ditandai *"Belum memiliki lokasi peta"* (untuk Admin/Petugas dengan tautan ke halaman detail/ubah) atau tidak ditampilkan pada pencarian peta (kebijakan tampilan untuk Viewer = `[ASUMSI]`: disembunyikan).
- A4. Halaman dibuka lewat tautan "Lihat di peta" (`?tipe=gi&id=12` [ASUMSI]) dari modul daftar GI/PBK/TRM → sistem langsung menjalankan langkah 6–8 setelah layer terkait selesai dimuat.

**Perilaku sistem yang diharapkan**
- Pencarian diproses di sisi server dengan query berparameter (*prepared statements*) untuk mencegah injeksi SQL dan menjaga performa serta keamanan filter atribut per role (BR-311) [ASUMSI].
- Permintaan pencarian lama dibatalkan (*abort*) jika pengguna melanjutkan pengetikan agar daftar hasil tidak berkedip atau salah urutan.
- Hasil pencarian mencantumkan penanda jenis aset dan kabupaten/kota (atau GI asal–tujuan untuk Transmisi) agar pengguna mudah membedakan aset dengan nama mirip.

| Field | Isi |
|---|---|
| **Input** | Kata kunci pencarian (teks); atau parameter URL `tipe` dan `id` objek (deep link); sesi pengguna. |
| **Output** | Daftar saran/hasil pencarian terlabel jenis aset; aksi fokus peta (*pan/zoom* atau *fitBounds*), aktivasi layer bila mati, sorotan objek, dan pembukaan FR-MAP-006. |
| **Aturan validasi** | Kata kunci dibersihkan dari spasi berlebih (*trim*); panjang maksimum = `[TBD]` (rekomendasi 100 karakter); karakter wildcard SQL (`%`, `_`) di-escape sebagai karakter literal [ASUMSI]; parameter deep link `tipe` harus dari daftar putih dan `id` bilangan bulat positif. |
| **Aturan bisnis** | BR-305, BR-307, BR-308, BR-311. |
| **Penanganan error** | Sesi habis (401) → arahkan ke login. Error server/jaringan saat mencari → tampilkan pesan *"Pencarian gagal, coba lagi"* di dalam dropdown hasil tanpa mengganggu peta. Deep link mengarah ke ID yang tidak ada/sudah dihapus → tampilkan notifikasi *"Objek yang diminta tidak ditemukan"* dan tampilkan peta default Aceh. |
| **Empty state** | Tidak ada hasil yang cocok → dropdown menampilkan *"Tidak ada objek yang sesuai dengan kata kunci"*. |
| **Loading state** | Spinner kecil di dalam/ujung kotak pencarian dan teks *"Mencari..."* pada dropdown selama permintaan berjalan. |
| **Success state** | Daftar hasil muncul cepat dan akurat; memilih hasil langsung memfokuskan peta ke objek tersebut dan membuka detailnya. |
| **Failure state** | Dropdown menampilkan pesan galat pencarian + opsi coba ulang; kotak teks tetap dapat diedit pengguna. |
| **Edge case** | (1) Viewer mengetik `kode_aset` yang termasuk atribut terlarang bagi Viewer (FR-VAL-006) → server tidak mencocokkan kolom `kode_aset` sehingga tidak ada kebocoran informasi (*inference leak*). (2) Pengguna mengetik hanya spasi → tidak memicu permintaan ke server. (3) Hasil lebih banyak daripada batas dropdown → tampilkan keterangan *"Menampilkan N hasil teratas, persempit kata kunci"*. (4) Layer objek yang dipilih sebelumnya sedang gagal dimuat → sistem mencoba memuat ulang layer tersebut atau tetap membuka panel detail dengan informasi batas peta. |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-MAP-001, FR-MAP-003..007, FR-VAL-006, FR-GI-001, FR-PBK-001, FR-TRM-001. |
| **Prioritas** | P1 |
| **Sumber PDF (§)** | §1 (menemukan informasi aset), §5 (Peta WebGIS & pencarian), §10 |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** terdapat data aktif GI, Pembangkit, dan Transmisi dengan koordinat/geometri valid, **When** pengguna mengetik sebagian nama aset pada kotak pencarian peta, **Then** dropdown menampilkan daftar hasil yang cocok disertai label jenis aset dan kabupaten/kota.
2. **Given** hasil pencarian menampilkan sebuah Gardu Induk dan layer GI sedang dimatikan, **When** pengguna memilih hasil tersebut, **Then** sistem otomatis mengaktifkan layer GI, menggeser & memperbesar peta ke lokasi GI, dan membuka popup/panel detail GI (FR-MAP-006).
3. **Given** hasil pencarian menampilkan sebuah jalur Transmisi, **When** pengguna memilih hasil tersebut, **Then** peta melakukan `fitBounds` sehingga seluruh rentang garis jalur terlihat utuh, jalur disorot, dan detail jalur terbuka.
4. **Given** pengguna ber-role Viewer mengetik nilai atribut yang dibatasi bagi Viewer (FR-VAL-006), **When** pencarian diproses di server, **Then** server tidak mengembalikan kecocokan dari atribut terlarang tersebut.
5. **Given** tidak ada objek yang cocok dengan kata kunci yang diketik, **When** hasil diterima, **Then** dropdown menampilkan pesan empty state yang jelas tanpa error.

---

### FR-MAP-009 — Filter spasial & pencarian lanjutan

| Field | Isi |
|---|---|
| **Feature ID** | FR-MAP-009 |
| **Nama** | Filter spasial & pencarian lanjutan |
| **Deskripsi** | Fitur pengembangan bertahap (Fase 2) yang memungkinkan pengguna menyaring objek pada Peta WebGIS berdasarkan kombinasi multi-atribut (jenis infrastruktur, kabupaten/kota, jenis pembangkit, kategori tegangan, status operasional) dan kriteria spasial (wilayah poligon kabupaten/kota, area tampilan peta/*bounding box*, atau area gambar/radius pada peta — cakupan operator spasial final = `[TBD-MAP-6]`). |
| **Tujuan bisnis** | Memenuhi agenda pengembangan bertahap PDF §11.2 (*"Filter spasial dan pencarian lanjutan"*) agar analisis persebaran dan kesenjangan infrastruktur per wilayah atau kategori dapat dilakukan secara cepat di peta. |
| **Peran pengguna** | Admin, Petugas, Viewer (pilihan kriteria filter atribut dibatasi hanya pada atribut yang diizinkan role sesuai FR-VAL-006). |
| **Prasyarat** | Fitur inti Peta WebGIS MVP (FR-MAP-001..008) berjalan stabil (PDF §11.2); layer `BATAS_WILAYAH` tersinkron dengan `KABUPATEN_KOTA`; referensi `JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, dan `STATUS_ASET` tersedia dari FR-CFG-004; dukungan query spasial di backend (MySQL spatial / filter koordinat) tersedia [ASUMSI]. |
| **Pemicu** | Pengguna membuka panel **Filter Lanjutan** pada halaman Peta WebGIS, memilih satu atau lebih kriteria atribut/spasial, lalu menekan **Terapkan filter** (atau **Reset filter**). |

**Alur utama**
1. Pengguna membuka panel **Filter Spasial & Pencarian Lanjutan** di Peta WebGIS.
2. Sistem menampilkan kelompok kriteria filter yang diizinkan bagi role pengguna:
   - **Jenis infrastruktur:** Gardu Induk, Pembangkit, Jaringan Transmisi (multi-pilih);
   - **Kriteria wilayah/spasial:** pilihan Kabupaten/Kota (berbasis `KABUPATEN_KOTA` / poligon `BATAS_WILAYAH`), opsi *"Hanya dalam area peta saat ini (viewport)"*, dan (jika disepakati pada `[TBD-MAP-6]`) gambar poligon/radius di peta;
   - **Kriteria atribut:** Status operasional (`STATUS_ASET`), Jenis Pembangkit (`JENIS_PEMBANGKIT`, aktif bila Pembangkit dipilih), Kategori Tegangan (`KATEGORI_TEGANGAN`, aktif bila GI/Transmisi dipilih), serta kata kunci lanjutan.
3. Pengguna memilih kombinasi kriteria dan menekan **Terapkan filter**.
4. Klien menampilkan *loading state* dan mengirim parameter filter ke endpoint spasial server (atau memfilter query per layer di server).
5. Server memvalidasi seluruh parameter filter terhadap daftar putih dan aturan visibilitas role (FR-VAL-006), menjalankan query gabungan atribut + spasial (logika AND antarkelompok filter, OR dalam multi-pilih kelompok yang sama [ASUMSI]), lalu mengembalikan GeoJSON hasil terfilter beserta ringkasan jumlah per jenis aset.
6. Klien memperbarui tampilan marker GI, marker Pembangkit, dan garis Transmisi sesuai hasil filter, menampilkan badge indikator filter aktif beserta ringkasan jumlah hasil (mis. *"Menampilkan X GI, Y Pembangkit, Z Transmisi"*), dan menyesuaikan batas pandang peta (*fitBounds*) ke cakupan hasil (kecuali bila mode *viewport* yang dipakai) [ASUMSI].
7. Pengguna dapat menekan **Reset filter** untuk mengembalikan seluruh layer ke data lengkap semula.

**Alur alternatif**
- A1. Kombinasi filter tidak menghasilkan objek apa pun → peta menampilkan kanvas tanpa marker/garis terfilter beserta banner *empty state* *"Tidak ada infrastruktur yang memenuhi kriteria filter"* + tombol **Reset filter**.
- A2. Pengguna memilih satu atau lebih Kabupaten/Kota → poligon wilayah terpilih ikut disorot tipis pada layer batas administrasi (FR-MAP-002) sebagai umpan balik visual area filter [ASUMSI].
- A3. Pengguna menghapus satu chip/badge filter aktif secara individual → filter langsung diterapkan ulang tanpa harus mengisi ulang kriteria lainnya.

**Perilaku sistem yang diharapkan**
- Panel filter bersifat *collapsible* sehingga tidak menghalangi tampilan peta setelah filter diterapkan.
- Filter atribut yang khusus milik satu jenis infrastruktur (mis. *Jenis Pembangkit*) tidak menyaring keluar jenis infrastruktur lain secara keliru, atau secara jelas memberi tahu pengguna jenis mana yang terpengaruh [ASUMSI].
- Kinerja query spasial tetap responsif menggunakan indeks spasial/koordinat di MySQL (`SPATIAL INDEX` atau indeks B-Tree `latitude`/`longitude` & FK `kabupaten_kota_id`) [ASUMSI].
- Parameter filter yang dilarang untuk Viewer tidak ditampilkan di antarmuka dan ditolak/diabaikan di sisi server.

| Field | Isi |
|---|---|
| **Input** | Daftar jenis aset; `kabupaten_kota_id[]`; batas spasial (`bbox` `[minLon, minLat, maxLon, maxLat]` atau geometri area/radius `[TBD-MAP-6]`); `status_aset_id[]`; `jenis_pembangkit_id[]`; `kategori_tegangan_id[]`; kata kunci teks; sesi pengguna. |
| **Output** | Layer peta terfilter (GI, Pembangkit, Transmisi), sorotan wilayah terpilih (jika filter wilayah aktif), ringkasan jumlah hasil per kategori, daftar chip filter aktif. |
| **Aturan validasi** | Semua ID referensi harus bilangan bulat yang terdaftar pada tabel referensi; koordinat `bbox` harus memenuhi `minLon < maxLon` dan `minLat < maxLat` dalam WGS84; jika filter radius/poligon diaktifkan, batas maksimum radius dan jumlah vertex poligon = `[TBD]`; atribut terlarang bagi Viewer tidak diterima sebagai parameter filter. |
| **Aturan bisnis** | BR-302, BR-305, BR-307, BR-308, BR-311, BR-314. |
| **Penanganan error** | Sesi habis (401) → login. Parameter spasial/filter tidak valid (400) → tampilkan pesan validasi spesifik tanpa merusak tampilan peta saat ini. Timeout/error server (500/504) → tampilkan pesan *"Filter gagal diterapkan"* + tombol **Coba lagi** dan pertahankan kondisi filter sebelum galat. |
| **Empty state** | Hasil filter kosong (`0` objek di seluruh layer terpilih) → tampilkan pemberitahuan informatif *"Tidak ada aset yang sesuai dengan kriteria filter"* + tombol **Reset filter** tanpa menampilkan pesan galat. |
| **Loading state** | Indikator pemuatan pada tombol **Terapkan filter** dan overlay progres tipis pada peta; tombol **Terapkan** dinonaktifkan sementara untuk mencegah pengiriman ganda. |
| **Success state** | Peta hanya menampilkan objek yang memenuhi seluruh kriteria filter, hitungan hasil akurat, dan chip filter aktif tampil jelas. |
| **Failure state** | Pesan galat tampil di panel filter dengan opsi coba ulang; peta tidak menampilkan campuran hasil lama dan hasil baru secara parsial. |
| **Edge case** | (1) Jalur Transmisi melintasi dua kabupaten/kota: jika filter spasial berbasis interseksi poligon (`ST_Intersects`), jalur yang melintasi wilayah terpilih ikut masuk hasil [ASUMSI]. (2) Pengguna menekan "Reset filter" saat permintaan filter sedang berjalan → permintaan berjalan dibatalkan (*abort*) dan tampilan penuh dipulihkan. (3) Pilihan filter referensi yang sudah dinonaktifkan di FR-CFG-004 → tidak lagi muncul di dropdown filter baru (kecuali bila masih ada data lama, kebijakan = `[ASUMSI]` mengikuti FR-GI-001). (4) Filter menghasilkan sangat banyak fitur → tetap menghormati batasan performa rendering layer (FR-MAP-003..005). |
| **Dependensi** | FR-AUTH-004, FR-AUTH-005, FR-MAP-001..008, FR-CFG-004, FR-VAL-006, `BATAS_WILAYAH`, `KABUPATEN_KOTA`. |
| **Prioritas** | P2 |
| **Sumber PDF (§)** | §11.2 (Filter spasial dan pencarian lanjutan), §1, §5, §10 |
| **Diagram terkait** | [uc-03-peta-webgis.md](../11-diagrams/use-case/uc-03-peta-webgis.md) · [fc-04-tampil-peta-detail.md](../11-diagrams/flowchart/fc-04-tampil-peta-detail.md) · [sequence-03-muat-peta.md](../11-diagrams/uml-lain/sequence-03-muat-peta.md) |

**Kriteria Penerimaan (Given/When/Then)**
1. **Given** pengguna membuka panel Filter Spasial & Pencarian Lanjutan pada Peta WebGIS, **When** pengguna memilih Kabupaten/Kota tertentu dan status operasional tertentu lalu menekan **Terapkan filter**, **Then** peta hanya menampilkan objek yang berada pada wilayah dan status tersebut, disertai ringkasan jumlah hasil per jenis aset dan chip filter aktif.
2. **Given** filter lanjutan sedang aktif, **When** pengguna menekan tombol **Reset filter**, **Then** seluruh chip filter hilang dan peta kembali menampilkan seluruh data aktif pada layer yang dicentang.
3. **Given** kombinasi kriteria filter yang dipilih tidak cocok dengan satu pun data aktif, **When** pengguna menekan **Terapkan filter**, **Then** peta tidak menampilkan objek terfilter dan memunculkan pesan empty state disertai tombol **Reset filter**, tanpa pesan galat.
4. **Given** pengguna ber-role Viewer membuka panel Filter Lanjutan, **When** antarmuka dirender dan permintaan dikirim ke server, **Then** atribut yang dibatasi oleh FR-VAL-006 tidak tampil sebagai pilihan filter dan ditolak/diabaikan apabila disisipkan langsung melalui parameter URL/API.
5. **Given** jalur Transmisi melintasi batas dua kabupaten/kota dan filter spasial wilayah diterapkan pada salah satu kabupaten/kota tersebut, **When** hasil dihitung server, **Then** jalur Transmisi yang beririsan dengan poligon wilayah terpilih turut ditampilkan pada hasil peta.
