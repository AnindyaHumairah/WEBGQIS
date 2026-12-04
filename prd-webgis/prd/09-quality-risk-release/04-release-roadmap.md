# 04 — Strategi Rilis & Peta Jalan (*Release Strategy & Roadmap*)

> **Peringatan Penting — Jadwal & Kapasitas Tim:** Dokumen sumber [Konsep_ACEH_POWER_MAP.pdf](../../Konsep_ACEH_POWER_MAP.pdf) **tidak mencantumkan** tanggal kalender rilis, durasi sprint, maupun jumlah/kapasitas anggota tim pengembang. Sesuai prinsip dokumen ini, penulis PRD **tidak mengarang tanggal atau estimasi durasi** — seluruh linimasa pelaksanaan, urutan sprint internal, dan alokasi sumber daya berstatus **[TBD]** hingga ditetapkan oleh pemilik produk dan PT PLN (Persero) UID Aceh (`OQ-019`).

Peta jalan rilis diturunkan langsung dari **PDF §11 (Ruang Lingkup Pengembangan)**:
- **§11.1 Fokus Versi Pertama** → **MVP (Rilis 1.0)**
- **§11.2 Pengembangan Bertahap** → **Fase 2** dan **Fase 3** (*"Fitur lanjutan dikembangkan setelah fitur inti berjalan stabil dan kebutuhan pengguna dikonfirmasi"*)
- **Pasca-§11.2** → **Peningkatan Masa Depan** (**[USULAN]/[ASUMSI]** di luar ruang lingkup saat ini)

---

## 1. Ringkasan Tahapan Rilis & Pemetaan 70 FR

Seluruh 70 persyaratan fungsional pada [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) terpetakan tuntas tanpa ada yang terlewat:

| Fase Rilis | Sumber PDF | Fokus Utama | Prioritas FR | Jumlah FR | Jadwal & Kapasitas |
|---|---|---|---|---|---|
| **MVP (Rilis 1.0)** | §11.1 Fokus Versi Pertama | Sistem WebGIS inti, autentikasi & RBAC 3 role, dashboard per role, pengelolaan data GI/Pembangkit/Transmisi + validasi + audit dasar, konfigurasi dasar, laporan dasar | `P0` (42 FR) + `P1` (21 FR) | **63 FR** | **[TBD]** |
| **Fase 2 (Rilis 1.1 / 2.0)** | §11.2 Pengembangan Bertahap | Tata kelola persetujuan Petugas→Admin, audit log & riwayat lengkap, filter spasial lanjutan, ekspor periode/kategori, konfigurasi tampilan/laporan/layer lanjutan | `P2` (6 FR + perluasan `FR-CFG-003`) | **6 FR** (+ perluasan 1 FR) | **[TBD]** |
| **Fase 3 (Rilis 2.1)** | §11.2 Pengembangan Bertahap (lanjutan) | Pemeliharaan kualitas data proaktif melalui notifikasi data yang perlu diperbarui | `P3` (1 FR) | **1 FR** | **[TBD]** |
| **Peningkatan Masa Depan** | Di luar PDF (**[USULAN]/[ASUMSI]**) | Opsi integrasi & otomasi pasca-stabilisasi (memerlukan persetujuan ruang lingkup baru) | Di luar katalog FR saat ini | — | **[TBD]** |

---

## 2. Fase 1 — MVP / Versi Pertama (PDF §11.1) **[TERKONFIRMASI]**

### 2.1 Tujuan Fase
Menghadirkan sistem WebGIS operasional pertama **ACEH POWER MAP** yang memungkinkan Admin, Petugas, dan Viewer memahami persebaran Gardu Induk, Pembangkit, dan Jaringan Transmisi Aceh secara akurat, terverifikasi, terstruktur, dan dibatasi sesuai perannya (`G-01`–`G-16`, `KS-01`–`KS-09`).

### 2.2 Cakupan Fitur & Katalog FR-ID Persis

#### A. Persyaratan P0 — Wajib MVP & Blocker Rilis (42 FR)

| Modul | FR-ID Persis | Ringkasan Kapabilitas | Sumber PDF |
|---|---|---|---|
| **Autentikasi & RBAC** | `FR-AUTH-002`, `FR-AUTH-003`, `FR-AUTH-004`, `FR-AUTH-005` *(TBD)* | Login internal, logout & sesi aman, penegakan RBAC server-side untuk Admin/Petugas/Viewer, kebijakan akses Viewer (`OQ-009`). | §3, §5, §6, §9, §11.1 |
| **Dashboard** | `FR-DASH-001`, `FR-DASH-002`, `FR-DASH-003` | Dashboard Admin, Dashboard Petugas, dan Dashboard Viewer baca-saja tanpa tombol pengelolaan. | §7, §11.1 |
| **Peta WebGIS** | `FR-MAP-001`, `FR-MAP-002`, `FR-MAP-003`, `FR-MAP-004`, `FR-MAP-005`, `FR-MAP-006` | Peta dasar OpenStreetMap & navigasi, layer batas administrasi Aceh, layer titik GI, layer titik Pembangkit, layer garis Transmisi, popup & panel detail objek. | §1, §2, §5, §11.1 |
| **Gardu Induk** | `FR-GI-001`, `FR-GI-002`, `FR-GI-003`, `FR-GI-004` | Daftar/cari/filter/urut, detail, tambah, dan ubah data Gardu Induk. | §4.1, §5, §11.1 |
| **Pembangkit** | `FR-PBK-001`, `FR-PBK-002`, `FR-PBK-003`, `FR-PBK-004` | Daftar/cari/filter/urut, detail, tambah, dan ubah data Pembangkit. | §4.2, §5, §11.1 |
| **Jaringan Transmisi** | `FR-TRM-001`, `FR-TRM-002`, `FR-TRM-003`, `FR-TRM-004`, `FR-TRM-005` | Daftar/cari/filter/urut, detail, tambah/ubah atribut, serta input & ubah geometri jalur Transmisi (GeoJSON sebenarnya). | §4.3, §5, §11.1 |
| **Validasi & Kualitas Data** | `FR-VAL-001`, `FR-VAL-002`, `FR-VAL-003`, `FR-VAL-004`, `FR-VAL-005`, `FR-VAL-006` *(TBD)* | Validasi kelengkapan/format, validasi koordinat titik, validasi geometri jalur, deteksi duplikasi, pencatatan sumber & waktu pembaruan, pembatasan visibilitas atribut/dokumen. | §4, §10 |
| **Pengguna** | `FR-USR-001`, `FR-USR-002`, `FR-USR-003`, `FR-USR-004`, `FR-USR-005` | Daftar/cari pengguna, tambah akun, ubah akun & penetapan role, aktif/nonaktif akun, reset sandi oleh Admin. | §3.1, §5, §8 |
| **Konfigurasi Sistem** | `FR-CFG-004`, `FR-CFG-007` | Pengelolaan kategori data (jenis pembangkit, kategori tegangan, status aset) serta pengecualian tegas pengaturan teknis server dari formulir Admin. | §8, §11.1 |
| **Laporan** | `FR-RPT-001`, `FR-RPT-004` | Rekap laporan infrastruktur dan penegakan kontrol akses laporan per role. | §5, §9, §11.1 |
| **Audit Log** | `FR-AUD-001` | Pencatatan dasar aktivitas pengguna dan perubahan data. | §6.1, §7.1 |

#### B. Persyaratan P1 — MVP Penting (21 FR)

| Modul | FR-ID Persis | Ringkasan Kapabilitas | Sumber PDF |
|---|---|---|---|
| **Autentikasi** | `FR-AUTH-001` | Halaman Landing informatif dan pintu masuk login. | §5 |
| **Dashboard** | `FR-DASH-004` | Akses cepat dan routing dashboard otomatis sesuai role. | §7 |
| **Peta WebGIS** | `FR-MAP-007`, `FR-MAP-008` | Legenda, kontrol hidup/mati layer, dan pencarian objek pada peta. | §1, §5, §8 |
| **Gardu Induk** | `FR-GI-005`, `FR-GI-006`, `FR-GI-007` | Hapus/arsip GI (terbatas sesuai `OQ-010`), dokumentasi pendukung GI, dan penentuan koordinat lewat klik peta. | §4.1, §9 |
| **Pembangkit** | `FR-PBK-005`, `FR-PBK-006`, `FR-PBK-007` | Hapus/arsip Pembangkit, dokumentasi pendukung Pembangkit, dan penentuan koordinat lewat klik peta. | §4.2, §9 |
| **Jaringan Transmisi** | `FR-TRM-006`, `FR-TRM-007`, `FR-TRM-008` | Hapus/arsip Transmisi, dokumentasi pendukung Transmisi, dan relasi Gardu Induk asal & tujuan. | §4.3, §9 |
| **Validasi Data** | `FR-VAL-007` | Penanda otomatis/manual data belum lengkap atau perlu diperiksa untuk widget dashboard. | §7.1, §7.2 |
| **Pengguna** | `FR-USR-006` *(TBD)* | Penetapan cakupan penugasan Petugas (`OQ-011`). | §3.2, §6.2, §9 |
| **Konfigurasi Sistem** | `FR-CFG-001`, `FR-CFG-003` *(dasar)*, `FR-CFG-006` | Identitas aplikasi (nama, logo, favicon, deskripsi), konfigurasi peta dasar (peta dasar, pusat peta, zoom awal, simbol, legenda), serta pesan pemberitahuan & mode pemeliharaan. | §8, §11.1 |
| **Laporan** | `FR-RPT-002`, `FR-RPT-003` *(format TBD)* | Filter laporan dan unduh data laporan sesuai hak akses (`OQ-012`). | §5, §11.1 |
| **Audit Log** | `FR-AUD-002` | Tampilan widget aktivitas terbaru di Dashboard Admin & Petugas. | §7.1, §7.2 |

### 2.3 Dependensi MVP
- Penyelesaian seluruh **9 pertanyaan terbuka pemblokir (Blocker)**: `OQ-001`, `OQ-002`, `OQ-003`, `OQ-004`, `OQ-005`, `OQ-006`, `OQ-009`, `OQ-010`, `OQ-021`.
- Ketersediaan data batas administrasi Aceh resmi (`OQ-017`), master kategori awal (`OQ-029`), dan sampel data terverifikasi GI/Pembangkit/Transmisi dari PLN.
- Kesiapan server PHP Native + MySQL dan verifikasi akses jaringan terhadap OpenStreetMap (`OQ-014`, `OQ-026`).

### 2.4 Kriteria Rilis MVP (*Exit Criteria*)
1. **100% FR P0** (42 FR) terimplementasi penuh dan lulus seluruh kasus uji fungsional & integrasi.
2. Seluruh **FR P1** (21 FR) selesai dan lulus uji, atau pengecualian parsial P1 (bila ada karena keputusan `TBD` belum turun) mendapat persetujuan tertulis pemilik produk.
3. **0 cacat Kritis (S1)** dan **0 cacat Tinggi (S2)** terbuka — termasuk 0 pelanggaran hak akses RBAC/IDOR dan 0 kebocoran atribut terlarang pada respons Viewer (`KPI-08`).
4. Seluruh 9 kriteria sukses Versi Pertama (`KS-01`–`KS-09`) pada [01-overview/05-goals-metrics.md](../01-overview/05-goals-metrics.md) terverifikasi lulus.
5. Pengaturan teknis server dipastikan **tidak muncul** di halaman Konfigurasi Sistem (`FR-CFG-007`).
6. Data awal terverifikasi (bukan garis lurus perkiraan antarkota dan bukan data dummy) telah dimuat dan diverifikasi bersama pembimbing PLN.
7. Persetujuan resmi UAT (*User Acceptance Testing*) ditandatangani oleh perwakilan PT PLN (Persero) UID Aceh (`OQ-019`).

### 2.5 *Definition of Done* (DoD) MVP
- Memenuhi seluruh daftar periksa 9 area pada [06-definition-of-done.md](06-definition-of-done.md).
- Panduan pengguna per role (Admin, Petugas, Viewer) dan *runbook* instalasi/backup server tersedia.
- Prosedur *backup* basis data sebelum *go-live* dan rencana *rollback* telah diuji.

---

## 3. Fase 2 — Penguatan Tata Kelola, Audit & Analisis Lanjutan (PDF §11.2) **[TERKONFIRMASI / USULAN]**

### 3.1 Tujuan Fase
Meningkatkan tata kelola perubahan data, ketertelusuran audit menyeluruh, kemampuan pencarian/analisis spasial, fleksibilitas ekspor laporan, serta keleluasaan konfigurasi non-teknis setelah sistem inti MVP berjalan stabil di lingkungan operasional (`G-14`, `G-17`).

### 3.2 Cakupan Fitur & Katalog FR-ID Persis

| Modul | FR-ID Persis | Ringkasan Kapabilitas | Sumber PDF | Status |
|---|---|---|---|---|
| **Validasi & Tata Kelola** | `FR-VAL-008` *(TBD)* | Alur persetujuan perubahan data Petugas oleh Admin (antrean *Menunggu Persetujuan*, setujui/tolak dengan catatan, tidak langsung tampil ke Viewer sebelum disetujui). | §6.2, §7.1, §11.2, §12 | **[TBD]** (diaktifkan bila PLN menetapkan wajib pada `OQ-006`) |
| **Audit Log** | `FR-AUD-003` | Halaman riwayat perubahan data per objek (nilai lama vs baru) dan audit log lengkap dengan pencarian & filter untuk Admin. | §11.2 | **[TERKONFIRMASI]** sebagai pengembangan bertahap |
| **Peta WebGIS** | `FR-MAP-009` | Filter spasial (mis. per kabupaten/kota, multi-kriteria kategori/tegangan/status) dan pencarian lanjutan terintegrasi pada peta. | §11.2 | **[TERKONFIRMASI]** sebagai pengembangan bertahap |
| **Laporan** | `FR-RPT-005` | Ekspor laporan lanjutan dengan pilihan rentang periode waktu dan kombinasi kategori/wilayah. | §11.2 | **[TERKONFIRMASI]** sebagai pengembangan bertahap |
| **Konfigurasi Sistem** | `FR-CFG-002`, `FR-CFG-005`, serta perluasan `FR-CFG-003` | Konfigurasi tampilan (tema/footer/elemen umum), konfigurasi laporan (kolom, judul, filter, periode), serta pengelolaan layer peta lebih lengkap (urutan/visibilitas default/gaya layer lanjutan). | §8, §11.2 | **[USULAN]** (perluasan §8 & §11.2) |

### 3.3 Dependensi Fase 2
- MVP telah beroperasi stabil di lingkungan target tanpa insiden kritis terbuka.
- Keputusan final PLN terkait kewajiban persetujuan perubahan Petugas (`OQ-006`), format/template ekspor laporan berkala (`OQ-012`), serta kebutuhan layer/tampilan tambahan (`OQ-008`).
- Skema `AUDIT_LOG` dan status verifikasi MVP sudah teruji menampung data operasional nyata.

### 3.4 Kriteria Rilis Fase 2 (*Exit Criteria*)
1. Seluruh FR `P2` yang dikonfirmasi berlaku lulus uji fungsional, integrasi, dan regresi (tanpa merusak satu pun fitur MVP).
2. Bila `FR-VAL-008` diaktifkan: perubahan Petugas dipastikan tidak bocor ke peta/laporan Viewer sebelum status berubah menjadi disetujui Admin; riwayat nilai lama–baru tercatat akurat di `FR-AUD-003`.
3. Pengujian performa ekspor periode/kategori dan filter spasial memenuhi ambang yang disepakati (`OQ-016`).
4. 0 cacat S1 dan 0 cacat S2 terbuka; UAT Fase 2 disetujui pemilik produk/pembimbing PLN.

### 3.5 *Definition of Done* (DoD) Fase 2
- Skrip migrasi basis data (penambahan tabel `PERMINTAAN_PERUBAHAN`, indeks audit lanjutan, kolom konfigurasi baru) bersifat *non-destructive* dan dilengkapi skrip *rollback*.
- Pengujian regresi penuh terhadap seluruh 63 FR MVP lulus 100%.
- Dokumentasi pengguna, matriks hak akses (termasuk status persetujuan), dan *runbook* diperbarui.

---

## 4. Fase 3 — Pemeliharaan Data Proaktif & Notifikasi (PDF §11.2 Lanjutan) **[TERKONFIRMASI / USULAN]**

### 4.1 Tujuan Fase
Membantu Admin dan Petugas menjaga kesegaran dan keakuratan data aset kelistrikan jangka panjang melalui deteksi proaktif dan notifikasi untuk data yang sudah melewati batas usia pembaruan atau memerlukan verifikasi ulang (`G-15`, `G-17`, `KPI-09`).

### 4.2 Cakupan Fitur & Katalog FR-ID Persis

| Modul | FR-ID Persis | Ringkasan Kapabilitas | Sumber PDF | Status |
|---|---|---|---|---|
| **Audit & Notifikasi** | `FR-AUD-004` | Notifikasi dalam aplikasi (dan mekanisme pemicu terjadwal) untuk data GI, Pembangkit, dan Transmisi yang perlu diperbarui berdasarkan batas usia pembaruan atau status pemeriksaan. | §11.2 | **[TERKONFIRMASI]** sebagai pengembangan bertahap; ambang usia **[TBD]** (`OQ-035`) |

*(Catatan: Penyempurnaan optimasi peta seperti penyederhanaan geometri dinamis `OQ-025` juga dapat digabungkan di Fase 3 apabila evaluasi volume data pasca-Fase 2 menunjukkan kebutuhan.)* **[ASUMSI]**

### 4.3 Dependensi Fase 3
- Fase 2 stabil dan `FR-VAL-005` (pencatatan waktu pembaruan) serta `FR-VAL-007` (penanda data belum lengkap/perlu diperiksa) berjalan konsisten.
- Penetapan batas usia data pemicu notifikasi (`OQ-035`) dan kanal notifikasi yang disepakati PLN (dalam aplikasi vs email internal **[TBD]**).

### 4.4 Kriteria Rilis Fase 3 (*Exit Criteria*)
1. `FR-AUD-004` mendeteksi aset melewati batas usia pembaruan dengan akurat tanpa menghasilkan duplikasi notifikasi berulang untuk objek yang sama.
2. Notifikasi hanya dikirim/ditampilkan kepada Admin dan Petugas sesuai cakupan penugasan — **tidak pernah** tampil kepada Viewer.
3. Pengujian regresi MVP dan Fase 2 lulus 100%; 0 cacat S1/S2; persetujuan UAT Fase 3 diterima.

### 4.5 *Definition of Done* (DoD) Fase 3
- Mekanisme penjadwalan pemeriksaan data (*cron job*/pemicu server) terdokumentasi di *runbook* administrator server dan teruji tidak membebani basis data produksi.
- Daftar periksa 9 area pada [06-definition-of-done.md](06-definition-of-done.md) terpenuhi seluruhnya untuk rilis Fase 3.

---

## 5. Peningkatan Masa Depan (*Future Enhancements* — Pasca-Fase 3) **[USULAN / ASUMSI]**

> **Peringatan Ruang Lingkup:** Seluruh gagasan di bawah ini **TIDAK tertulis** di PDF konsep dan berstatus **di luar ruang lingkup saat ini** (selaras [01-overview/07-scope.md](../01-overview/07-scope.md)). Item berikut hanya merupakan wawasan strategis yang memerlukan kajian kebutuhan, persetujuan ruang lingkup, dan dokumen persyaratan baru apabila kelak diminta oleh PT PLN (Persero) UID Aceh.

| Gagasan | Manfaat Potensial | Prasyarat / Ketergantungan | Status |
|---|---|---|---|
| **Integrasi SSO / Direktori Pengguna Internal PLN** | Menyatukan manajemen identitas akun dan kebijakan sandi korporat (`OQ-013`, `OQ-020`). | Kebijakan & API IAM/LDAP/SSO internal PT PLN (Persero). | **[USULAN]** (Di luar PDF) |
| **Tile Server Peta Dasar Mandiri (Offline/Intranet)** | Menghilangkan ketergantungan akses internet eksternal ke OpenStreetMap pada jaringan tertutup (`OQ-026`). | Penyediaan server tile internal dan pembaruan berkala peta Aceh. | **[USULAN]** (Di luar PDF) |
| **Impor Massal (*Batch Import*) Data Aset & GIS** | Mempercepat pembaruan puluhan/ratusan aset sekaligus dari berkas CSV/GeoJSON/Shapefile standar PLN dengan pratinjau validasi. | Standar format pertukaran data resmi PLN (`OQ-001`, `OQ-004`). | **[USULAN]** (Di luar PDF) |
| **Dasbor Tren Historis Infrastruktur** | Melihat pertumbuhan kapasitas terpasang dan penambahan GI/Pembangkit/Transmisi lintas tahun berdasarkan riwayat perubahan. | Kematangan data historis dari Fase 2 (`FR-AUD-003`). | **[USULAN]** (Di luar PDF) |

---

## 6. Strategi Penerapan (*Rollout*) & Pemulihan (*Rollback*) **[ASUMSI]**

1. **Tahapan lingkungan (*Environment Promotion*):** Pengembangan (*Development*) → Pengujian/Staging (*UAT* dengan data representatif dan uji pembimbing PLN) → Produksi (*Production*).
2. **Penerapan bertahap (*Phased Rollout*):**
   - *Tahap Pilot Internal:* Akses awal diberikan ke Admin dan Petugas terpilih untuk memasukkan/memverifikasi data resmi GI, Pembangkit, dan Transmisi serta memastikan akurasi peta.
   - *Pembukaan Luas (Go-Live):* Setelah verifikasi data awal selesai, akun Viewer dibuka sesuai kebijakan `OQ-009` dan `OQ-005`.
3. **Rencana *Rollback*:**
   - Sebelum setiap pembaruan versi produksi, administrator server wajib mengambil *snapshot/dump* MySQL dan arsip berkas aplikasi versi sebelumnya serta mengaktifkan mode pemeliharaan (`FR-CFG-006`).
   - Jika ditemukan cacat S1 pasca-deployment yang tidak dapat segera diperbaiki, kode aplikasi dikembalikan ke rilis stabil sebelumnya dan skrip migrasi basis data dibalik (*rollback*) secara terkendali.
4. **Jadwal & Kapasitas Tim:** Seluruh tanggal target tiap fase, panjang iterasi, dan komposisi tim pengembang/QA ditetapkan tersendiri pada rencana proyek (**[TBD]**).
