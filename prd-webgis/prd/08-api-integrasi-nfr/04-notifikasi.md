# 04 — Spesifikasi Notifikasi & Pesan Pemberitahuan

**Sumber kebenaran:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §6.2, §7.1–§7.2, §8, §11.2, §12) | Kontrak PRD: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) | Keterkaitan API: [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§7.6, §11.7–§11.9, §11.11).

---

## 1. Prinsip & Batasan Ruang Lingkup Notifikasi

Dokumen ini **hanya** merinci mekanisme notifikasi dan pesan pemberitahuan yang benar-benar relevan dengan konsep **ACEH POWER MAP** sebagai aplikasi WebGIS internal berbasis browser.

> **Di Luar Lingkup (*Explicit Out of Scope*):** Notifikasi *mobile push* (FCM/APNs), **SMS**, **WhatsApp**, Telegram, maupun integrasi aplikasi perpesanan eksternal lainnya **tidak ada dalam dokumen konsep** dan **tidak termasuk ruang lingkup** sistem ini (**[ASUMSI]** berdasarkan PDF §1–§2 yang hanya menetapkan aplikasi web browser).

Kanal utama yang digunakan pada MVP adalah **in-app** (banner global, halaman pemeliharaan, indikator/widget dashboard, dan umpan balik antarmuka). Penggunaan kanal **email (SMTP)** hanya dipertimbangkan sebagai opsi **[TBD]** apabila PT PLN (Persero) UID Aceh menyediakan layanan email internal dan menghendakinya.

---

## 2. Katalog Jenis Notifikasi

| ID | Kelompok | Nama Notifikasi / Pemberitahuan | Fase | FR Terkait | Penerima (Role) | Kanal Utama | Status |
|---|---|---|---|---|---|---|---|
| `NTF-001` | **(a) Pemeliharaan & Pengumuman** | Banner **Pesan Pemberitahuan** aplikasi | MVP (P1) | `FR-CFG-006` | Semua pengguna (termasuk pengunjung Landing/Login) | In-App (banner atas / halaman Landing) | [TERKONFIRMASI] (PDF §8) |
| `NTF-002` | **(a) Pemeliharaan & Pengumuman** | Halaman / Pesan **Mode Pemeliharaan** | MVP (P1) | `FR-CFG-006` | Pengguna non-Admin (Petugas, Viewer, anonim); indikator pengingat khusus bagi Admin | In-App (halaman pemeliharaan HTTP `503` + banner pengingat di sesi Admin) | [TERKONFIRMASI] fitur (PDF §8); akses Admin **[TBD]** (`OQ-033`) |
| `NTF-003` | **(b) Kualitas Data Dashboard** | Penanda & Daftar **Data Belum Lengkap** | MVP (P1) | `FR-VAL-007`, `FR-DASH-001`/`002` | `Admin` (seluruh aset), `Petugas` (sesuai cakupan penugasan **[TBD]**) | In-App (widget/lencana Dashboard & daftar aset) | [TERKONFIRMASI] widget dashboard (PDF §7.1–§7.2); kriteria baku **[TBD]** (`OQ-028`) |
| `NTF-004` | **(b) Kualitas Data Dashboard** | Penanda & Daftar **Data Menunggu Pemeriksaan / Perlu Diperiksa** | MVP (P1) | `FR-VAL-007`, `FR-DASH-001`/`002` | `Admin`, `Petugas` (sesuai cakupan) | In-App (widget/lencana Dashboard & status pada daftar aset) | [TERKONFIRMASI] (PDF §7.1 "menunggu pemeriksaan"); kriteria **[TBD]** (`OQ-028`) |
| `NTF-005` | **(c) Pembaruan Berkala** | Notifikasi **Data Perlu Diperbarui** (berdasar usia pembaruan) | **Fase 3** (P3) | `FR-AUD-004` | `Admin`, `Petugas` (sesuai penugasan) | In-App (ikon/panel notifikasi & widget Dashboard); email opsional **[TBD]** | [TERKONFIRMASI] fitur Fase 3 (PDF §11.2); ambang usia **[TBD]** (`OQ-035`) |
| `NTF-006` | **(d) Persetujuan Perubahan** | Pemberitahuan **Pengajuan Perubahan Baru** dari Petugas | **Fase 2** (P2) | `FR-VAL-008` | `Admin` | In-App (lencana antrean verifikasi & Dashboard Admin); email opsional **[TBD]** | **[TBD]** (`OQ-006`, PDF §6.2, §11.2) |
| `NTF-007` | **(d) Persetujuan Perubahan** | Pemberitahuan **Keputusan Persetujuan / Penolakan** perubahan (disertai alasan jika ditolak) | **Fase 2** (P2) | `FR-VAL-008` | `Petugas` (pengaju terkait) | In-App (panel notifikasi & Dashboard Petugas); email opsional **[TBD]** | **[TBD]** (`OQ-006`) |
| `NTF-008` | **(e) Akun & Reset Sandi** | Penyampaian hasil **Reset Sandi** oleh Admin | MVP (P0) | `FR-USR-005` | Pengguna sasaran (via Admin atau email **[TBD]**) | **MVP rekomendasi:** tampil satu kali di layar Admin (disampaikan lewat jalur internal PLN). **Opsi:** Email tautan/sandi sementara **[TBD]** | [TERKONFIRMASI] reset sandi (PDF §8); kanal penyampaian **[TBD]** (`OQ-013`) |

> **Catatan Umpan Balik Langsung (UI Feedback):** Pesan hasil aksi sinkron seperti konfirmasi sukses simpan, galat validasi per kolom (`422`), peringatan duplikasi (`409`), atau gagal muat tile OSM ditangani langsung sebagai umpan balik halaman (*inline alert / toast*) pada masing-masing alur pengguna ([05-user-flows](../05-user-flows/README.md)) dan tidak memerlukan sistem notifikasi persisten terpisah **[ASUMSI]**.

---

## 3. Kondisi Pemicu, Penerima & Perilaku Pesan

| ID | Kondisi Pemicu (*Trigger*) | Target Penerima | Konten Pesan Wajib | Aksi Klik (*Deep-Link*) | Persistensi, Penyelesaian & Deduplikasi |
|---|---|---|---|---|---|
| `NTF-001` | Admin mengisi dan mengaktifkan *Pesan Pemberitahuan* pada `FR-CFG-006`. | Semua pengunjung & pengguna aktif | Teks pengumuman dari Admin (disanitasi/di-*escape* aman dari XSS, maks. panjang **[TBD]**, rekomendasi 500 karakter). | Opsional (teks informatif saja; tidak perlu tautan eksternal). | Tampil selama saklar aktif; pengguna dapat menyembunyikan banner sementara dalam sesi berjalan jika tidak berstatus darurat **[ASUMSI]**. |
| `NTF-002` | Admin mengaktifkan saklar *Mode Pemeliharaan* pada `FR-CFG-006`. | Non-Admin menerima halaman `503`; Admin melihat banner peringatan tetap di header. | Pesan pemeliharaan yang diatur Admin (atau pesan baku bila kosong) + perkiraan waktu bila diisi Admin. | Bagi Admin: tautan langsung ke `Konfigurasi → Pemeliharaan` untuk mematikan mode. | **Tidak dapat ditutup** selama mode pemeliharaan aktif; otomatis hilang segera setelah Admin menonaktifkan mode. |
| `NTF-003` | Aset GI/Pembangkit/Transmisi disimpan dengan atribut target kelengkapan belum terpenuhi (dihitung saat simpan — `fc-03`). | `Admin` & `Petugas` berwenang (`Viewer` **tidak menerima** — PDF §7.3). | Jumlah aset belum lengkap + daftar ringkas (nama aset, jenis, kabupaten/kota, atribut yang kurang). | Klik item mengarah langsung ke formulir **Ubah Aset** terkait (`alur-kelola-data.md`). | Bersifat **dinamis berbasis kondisi data** (bukan pesan statis berulang): otomatis hilang dari daftar segera setelah atribut dilengkapi. |
| `NTF-004` | Aset ditandai `Perlu Diperiksa` saat validasi (mis. koordinat/jalur perlu verifikasi sumber resmi atau ujung jalur Transmisi tidak selaras GI asal–tujuan — `fc-03`). | `Admin` & `Petugas` berwenang. | Jumlah & daftar aset `Perlu Diperiksa` beserta alasan penandaannya. | Klik item mengarah ke halaman detail/ubah aset terkait. | Dinamis berbasis status verifikasi; otomatis hilang setelah aset diperiksa dan status verifikasi dinyatakan valid. |
| `NTF-005` | *(Fase 3)* Pekerjaan terjadwal (`JOB-02`) mendeteksi `waktu_pembaruan` aset melebihi ambang usia data yang ditetapkan (mis. > 6 atau 12 bulan — **[TBD]** `OQ-035`). | `Admin` & `Petugas` sesuai penugasan aset terkait. | Nama aset, kelompok infrastruktur, tanggal pembaruan terakhir, dan durasi keterlambatan pembaruan. | Klik mengarah ke formulir **Ubah / Tinjau Aset** untuk verifikasi atau pembaruan. | **Deduplikasi wajib:** maksimal **1 notifikasi aktif per aset** per siklus periode (tidak mengirim pengingat berulang setiap hari untuk aset yang sama); otomatis selesai saat aset diperbarui atau ditandai "masih valid" **[ASUMSI]**. |
| `NTF-006` | *(Fase 2)* Petugas mengirim tambah/ubah aset ketika fitur persetujuan (`FR-VAL-008`) aktif. | Seluruh `Admin` aktif (atau Admin peninjau bila dibatasi pada `OQ-007`). | Nama Petugas pengaju, jenis aksi (tambah/ubah), nama aset, dan waktu pengajuan. | Klik mengarah ke halaman tinjauan `PERMINTAAN_PERUBAHAN`. | Dikelompokkan dalam antrean persetujuan; otomatis hilang dari antrean begitu disetujui atau ditolak oleh salah satu Admin (mencegah peninjauan ganda). |
| `NTF-007` | *(Fase 2)* Admin menyetujui atau menolak `PERMINTAAN_PERUBAHAN` milik Petugas. | Hanya `Petugas` yang mengajukan perubahan tersebut. | Nama aset, status keputusan (**Disetujui** / **Ditolak**), waktu keputusan, dan **alasan penolakan** (wajib jika ditolak). | Jika disetujui → detail aset; jika ditolak → formulir perbaikan/pengajuan ulang. | Disimpan sebagai notifikasi in-app dengan status `Belum Dibaca` → `Sudah Dibaca` saat dibuka oleh Petugas. |
| `NTF-008` | Admin menekan konfirmasi **Reset Sandi** pada `FR-USR-005`. | Pengguna sasaran. | **Tanpa email:** sandi sementara ditampilkan satu kali pada modal Admin + instruksi wajib ganti sandi.<br>**Dengan email ([TBD]):** tautan reset sekali pakai berbatas waktu (rekomendasi: kedaluwarsa 30–60 menit **[TBD]**) ke email akun terdaftar. | Tautan reset (bila memakai email) mengarah ke halaman atur sandi baru; langsung menjadi tidak berlaku setelah dipakai. | Tidak disimpan dalam riwayat notifikasi; teks sandi sementara atau token mentah **tidak pernah** dicatat di `AUDIT_LOG` maupun log server (`NFR-PRIV-003`). |

---

## 4. Preferensi Pengguna & Kontrol Admin

| Jenis Notifikasi | Dapat Dinonaktifkan oleh Pengguna? | Kontrol oleh Admin | Status |
|---|---|---|---|
| `NTF-001` (Pesan Pemberitahuan) | Tidak permanen (hanya tutup sementara selama sesi jika bersifat informatif). | Admin mengaktifkan, mengubah teks, dan menonaktifkan via `FR-CFG-006`. | [TERKONFIRMASI] kontrol Admin (PDF §8); tutup sesi **[ASUMSI]** |
| `NTF-002` (Mode Pemeliharaan) | **Tidak dapat dinonaktifkan** oleh pengguna mana pun. | Admin mengaktifkan/menonaktifkan via `FR-CFG-006`. | [TERKONFIRMASI] (PDF §8) |
| `NTF-003` & `NTF-004` (Dashboard Kualitas Data) | Tidak perlu dimatikan (bagian inti Dashboard Admin & Petugas, PDF §7.1–§7.2); dapat difilter menurut kelompok infrastruktur/wilayah. | Admin meninjau keseluruhan; kriteria ambang kelengkapan disepakati pada `OQ-028`. | [TERKONFIRMASI] tampilan dashboard (PDF §7); filter **[ASUMSI]** |
| `NTF-005` (Data Perlu Diperbarui — Fase 3) | Pengguna dapat menandai sudah dibaca; preferensi matikan/nyalakan ringkasan email (jika email diaktifkan) bersifat opsional **[TBD]**. | Admin mengatur ambang batas usia data (`OQ-035`) dan dapat mengaktifkan/menonaktifkan fitur per kelompok aset **[ASUMSI]**. | **[TBD]** (`OQ-035`) |
| `NTF-006` & `NTF-007` (Persetujuan — Fase 2) | **Tidak** untuk kanal in-app (kritis bagi alur kerja verifikasi); preferensi email opsional bila kanal email diaktifkan **[TBD]**. | Admin mengaktifkan/menonaktifkan fitur persetujuan sesuai keputusan PLN (`OQ-006`). | **[TBD]** (`OQ-006`) |
| `NTF-008` (Reset Sandi) | **Tidak** (notifikasi keamanan transaksional wajib). | Dipicu hanya oleh Admin melalui `FR-USR-005`. | [TERKONFIRMASI] aksi Admin (PDF §8) |

---

## 5. Pengiriman, Kegagalan & Percobaan Ulang (*Failure & Retry*)

### 5.1 Kanal In-App (MVP & Lanjutan)
- **Mekanisme:** `NTF-001`–`NTF-004` dibaca langsung dari tabel MySQL (`PENGATURAN` dan status data aset) saat halaman/dashboard dirender, sedangkan `NTF-005`–`NTF-007` disimpan pada tabel notifikasi in-app di MySQL dalam transaksi yang sama (atau oleh `JOB-02` untuk Fase 3) **[ASUMSI]**.
- **Keandalan:** Karena tidak bergantung pada layanan eksternal, risiko kegagalan pengiriman sangat kecil. Jika query widget notifikasi pada Dashboard mengalami galat sementara, komponen lain di Dashboard tetap tampil normal dan widget menampilkan pesan *"Gagal memuat daftar pemeriksaan — Coba Lagi"*.
- **Pencatatan gagal pada `JOB-02` (Fase 3):** Jika pemindaian terjadwal gagal di tengah jalan, log server mencatat galat dan pekerjaan bersifat **idempoten** sehingga dapat dijalankan ulang pada jadwal berikutnya tanpa menggandakan notifikasi **[ASUMSI]**.

### 5.2 Kanal Email / SMTP Opsional **[TBD]** (`OQ-013`)
- **Alasan TBD:** PDF tidak menyebutkan ketersediaan server SMTP internal PT PLN maupun kepemilikan alamat email korporat pada seluruh akun pengguna (khususnya akun Viewer/Petugas lapangan).
- **Rekomendasi jika kanal email disetujui PLN:**
  1. **Tidak memblokir transaksi utama:** Kegagalan pengiriman email (mis. untuk `NTF-005`–`NTF-007`) **tidak boleh** membatalkan penyimpanan data aset atau keputusan persetujuan; notifikasi in-app tetap tercatat sebagai sumber kebenaran utama.
  2. **Percobaan ulang (*Retry*):** Kirim melalui antrean tabel MySQL dengan percobaan ulang bertahap (*exponential backoff*, rekomendasi: maks. 3 kali percobaan dalam rentang 15–60 menit **[TBD]**) sebelum ditandai `Gagal Permanen`.
  3. **Fallback Reset Sandi (`NTF-008`):** Jika pengiriman email reset sandi gagal segera, tampilkan pesan kegagalan kepada Admin disertai opsi fallback penyampaian sandi sementara secara manual melalui jalur internal PLN yang aman.
  4. **Audit & Log:** Catat status pengiriman (berhasil/gagal + kode galat SMTP) di log teknis server tanpa mencatat isi sandi maupun token reset.

---

## 6. Keamanan & Privasi Pesan Notifikasi

| ID | Aturan Keamanan & Privasi | Status |
|---|---|---|
| `NTF-SEC-01` | **Penegakan visibilitas peran:** Viewer **tidak pernah** menerima notifikasi kualitas data internal (`NTF-003`–`NTF-005`), antrean persetujuan (`NTF-006`–`NTF-007`), maupun atribut sensitif yang dibatasi `FR-VAL-006`. | [ASUMSI] berdasar PDF §3.3, §7.3, §10 |
| `NTF-SEC-02` | **Sanitasi konten:** Seluruh teks notifikasi (termasuk pesan pemberitahuan yang diketik Admin pada `FR-CFG-006` dan alasan penolakan `NTF-007`) wajib di-*escape* sesuai konteks HTML sebelum dirender untuk mencegah XSS (`NFR-SEC-005`). | [ASUMSI] |
| `NTF-SEC-03` | **Tidak membocorkan kredensial/rahasia:** Pesan notifikasi, riwayat notifikasi, dan email (bila digunakan) tidak boleh menyimpan sandi asli permanen; tautan reset sandi hanya berisi token acak kriptografis sekali pakai berbatas waktu. | [ASUMSI] (`NFR-PRIV-003`) |
| `NTF-SEC-04` | **Pencegahan enumerasi/akses lintas akun:** Endpoint pembacaan dan penandaan baca notifikasi in-app wajib memverifikasi bahwa notifikasi tersebut memang milik pengguna yang sedang login (`API-AZ-02`). | [ASUMSI] |

---

## 7. Keterlacakan FR, API, NFR & Open Questions

| Acuan | Item Terkait |
|---|---|
| **FR** | `FR-CFG-006` (pesan & pemeliharaan), `FR-VAL-007` (belum lengkap/periksa), `FR-VAL-008` (persetujuan P2), `FR-USR-005` (reset sandi), `FR-AUD-004` (data perlu diperbarui P3), `FR-DASH-001`/`002` |
| **API** | `EP-CFG-06`, `EP-DASH-04`, `EP-VAL-05`, `EP-VAL-06`, `EP-USR-05`, `EP-AUD-04` ([01-api-requirements.md](01-api-requirements.md)) |
| **NFR** | `NFR-SEC-005` (XSS), `NFR-PRIV-003` (tanpa sandi di log/pesan), `NFR-AVAIL-002` (mode pemeliharaan) ([03-nfr.md](03-nfr.md)) |
| **Open Questions** | [OQ-006](../10-open-questions-glosarium/01-open-questions.md) (persetujuan Petugas), [OQ-013](../10-open-questions-glosarium/01-open-questions.md) (mekanisme reset sandi & email), [OQ-028](../10-open-questions-glosarium/01-open-questions.md) (kriteria belum lengkap/periksa), [OQ-033](../10-open-questions-glosarium/01-open-questions.md) (mode pemeliharaan vs Admin), [OQ-035](../10-open-questions-glosarium/01-open-questions.md) (ambang usia data Fase 3) |
