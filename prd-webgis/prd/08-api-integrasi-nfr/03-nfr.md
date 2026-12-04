# 03 — Persyaratan Non-Fungsional (Non-Functional Requirements / NFR)

**Sumber kebenaran:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §1, §2, §4, §8, §9, §10, §11, §12) | Kontrak PRD: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) | Selaras dengan: [01-api-requirements.md](01-api-requirements.md) & [02-integrasi-eksternal.md](02-integrasi-eksternal.md).

> **Aturan Ketat Angka Target:** Dokumen konsep PDF **tidak menetapkan angka target SLA, performa, kapasitas, batas ukuran, maupun retensi**. Oleh karena itu, seluruh angka target kuantitatif pada dokumen ini wajib berlabel **[TBD]** beserta **alasan** dan **rekomendasi terukur yang wajar** untuk aplikasi WebGIS internal tingkat provinsi berbasis PHP Native + MySQL di PT PLN (Persero) UID Aceh, hingga ditetapkan secara resmi oleh pemangku kepentingan PLN (`OQ-013`–`OQ-016`, `OQ-018`, `OQ-025`, `OQ-034`).

---

## Ringkasan 12 Kategori NFR

| No | Kategori | Awalan ID | Jumlah Item | Fokus Utama |
|---|---|---|---|---|
| 1 | Performa | `NFR-PERF` | 6 | Waktu muat halaman, GeoJSON, render peta Leaflet, pencarian, laporan, simpan data |
| 2 | Skalabilitas | `NFR-SCAL` | 4 | Pengguna konkuren, pertumbuhan aset/simpul geometri, kapasitas berkas & log, topologi |
| 3 | Ketersediaan | `NFR-AVAIL` | 4 | Target uptime jam operasional, mode pemeliharaan, degradasi anggun OSM & layer parsial |
| 4 | Keandalan | `NFR-REL` | 4 | Transaksi atomik MySQL, penanganan galat tanpa kebocoran, idempotensi, pemulihan unggah/unduh |
| 5 | Keamanan | `NFR-SEC` | 13 | Hashing sandi, HTTPS, RBAC, anti-SQLi/XSS/CSRF, sesi aman, header HTTP, isolasi rahasia, unggahan |
| 6 | Privasi | `NFR-PRIV` | 4 | Minimisasi data akun, pembatasan atribut sensitif Viewer, tanpa sandi di log, retensi data akun |
| 7 | Aksesibilitas | `NFR-A11Y` | 4 | Standar WCAG 2.1 AA, kontras tema biru PLN, navigasi keyboard, padanan tekstual/tabel peta |
| 8 | Maintainability | `NFR-MAINT` | 5 | Arsitektur modular PHP Native, standar kode, pemisahan config, master data dinamis, kesiapan Fase 2–3 |
| 9 | Observability | `NFR-OBS` | 4 | Log server terstruktur + ID korelasi, pemisahan log teknis vs audit log, health check, retensi log |
| 10 | Kompatibilitas | `NFR-COMP` | 4 | Browser modern, tata letak responsif Bootstrap 5.3, versi PHP/MySQL server, standar GeoJSON RFC 7946 |
| 11 | Integritas Data | `NFR-DATA` | 6 | Integritas referensial, validitas spasial aktual, anti-duplikasi, sumber/waktu, konkurensi, soft delete |
| 12 | Backup & Recovery | `NFR-BKP` | 4 | Cakupan backup lengkap, jadwal & retensi, target RPO/RTO, uji pemulihan berkala |

---

## 1. Performa (`NFR-PERF`)

| ID | Persyaratan | Target Kuantitatif & Alasan / Rekomendasi | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-PERF-001` | **Waktu muat halaman web & Dashboard** (Login, Dashboard Admin/Petugas/Viewer, halaman daftar aset). | **[TBD]** — PDF tidak menetapkan batas waktu. **Alasan:** bergantung spesifikasi server hosting PLN (`OQ-014`) dan kondisi jaringan internal. **Rekomendasi:** waktu muat awal (*Time to Interactive* / p95) ≤ **2–3 detik** pada jaringan LAN/intranet standar untuk halaman dengan paginasi. | **[TBD]** (`OQ-016`) | Uji performa browser / Lighthouse & uji beban |
| `NFR-PERF-002` | **Waktu respons endpoint GeoJSON layer peta** (`EP-MAP-01`–`04`: batas wilayah, GI, Pembangkit, Transmisi) termasuk kompresi gzip/brotli dan *cache* kondisional (`ETag`/`304`, `API-GJ-09`–`10`). | **[TBD]** — bergantung jumlah aset dan kepadatan simpul jalur Transmisi nyata PLN (`OQ-025`). **Rekomendasi:** p95 respons server ≤ **1,5 detik** untuk layer aktif provinsi Aceh; ukuran payload terkompresi per layer idealnya ≤ **1–2 MB**. | **[TBD]** (`OQ-016`, `OQ-025`) | Profil endpoint API & inspeksi ukuran payload GeoJSON |
| `NFR-PERF-003` | **Waktu render Peta WebGIS & responsivitas interaksi** (*pan*, *zoom*, toggle layer, klik objek → popup ringkas di Leaflet.js). | **[TBD]** — bergantung spesifikasi perangkat pengguna dan jumlah fitur. **Rekomendasi:** peta siap berinteraksi ≤ **3 detik** (di luar latensi tile OSM eksternal), pembukaan popup ringkas ≤ **300 ms** setelah klik, dan navigasi *pan/zoom* halus tanpa *UI freeze*. | **[TBD]** (`OQ-016`) | Pengujian DevTools Performance pada dataset simulasi Aceh |
| `NFR-PERF-004` | **Waktu respons pencarian & filter** (pencarian objek di peta `EP-MAP-06`, daftar/cari/filter tabel GI/Pembangkit/Transmisi, serta pembukaan panel detail `EP-MAP-05`). | **[TBD]** — belum ditentukan PDF. **Rekomendasi:** p95 respons API ≤ **1 detik** didukung indeks basis data MySQL pada kolom nama, kode aset, kabupaten/kota, dan status. | **[TBD]** (`OQ-016`) | Analisis *EXPLAIN* kueri MySQL & uji beban |
| `NFR-PERF-005` | **Waktu penyusunan rekap & unduh laporan** (`FR-RPT-001`–`005`). | **[TBD]** — bergantung format berkas (`OQ-012`) dan volume data. **Rekomendasi:** rekap layar ≤ **2 detik**; unduh CSV/XLSX standar ≤ **5 detik**; unduh PDF kompleks ≤ **10–15 detik** (atau alihkan ke *background job* `JOB-01` bila melebihi batas). | **[TBD]** (`OQ-012`, `OQ-016`) | Uji ekspor pada volume data penuh provinsi |
| `NFR-PERF-006` | **Waktu validasi & simpan formulir CRUD aset** (termasuk cek duplikasi, validasi geometri, dan pencatatan audit log atomik). | **[TBD]** — belum ditentukan PDF. **Rekomendasi:** p95 ≤ **1,5 detik** (tidak termasuk waktu transfer unggahan berkas dokumentasi besar). | **[TBD]** (`OQ-016`) | Uji integrasi endpoint tulis |

---

## 2. Skalabilitas (`NFR-SCAL`)

| ID | Persyaratan | Target Kuantitatif & Alasan / Rekomendasi | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-SCAL-001` | **Kapasitas pengguna konkuren (*concurrent users*)** pada operasional normal dan puncak (rapat/monitoring gangguan). | **[TBD]** — PDF tidak menyebut jumlah pengguna PT PLN UID Aceh. **Alasan:** populasi pengguna internal belum dikonfirmasi (`OQ-016`). **Rekomendasi:** mampu melayani minimal **50–100 pengguna aktif konkuren** tanpa degradasi melampaui target `NFR-PERF` pada satu node server web + MySQL. | **[TBD]** (`OQ-016`) | *Load testing* (k6 / JMeter) |
| `NFR-SCAL-002` | **Skalabilitas volume data aset & simpul geometri** (pertumbuhan jumlah GI, Pembangkit, ruas Transmisi, serta kepadatan koordinat jalur aktual). | **[TBD]** — jumlah aset resmi belum diberikan (`OQ-003`, `OQ-004`). **Rekomendasi:** mendukung minimal **5.000 objek titik** dan **2.000 ruas garis transmisi** (hingga ratusan ribu simpul total) dengan dukungan paginasi tabel, indeks spasial/atribut, serta kesiapan simplifikasi geometri berbasis zoom / filter *bbox* (`FR-MAP-009`, `OQ-025`). | **[TBD]** (`OQ-016`, `OQ-025`) | Uji data sintetis skala besar |
| `NFR-SCAL-003` | **Pertumbuhan penyimpanan dokumentasi pendukung & `AUDIT_LOG`**. | **[TBD]** — kebijakan unggahan dan retensi belum final (`OQ-015`, `OQ-018`). **Rekomendasi:** pisahkan penyimpanan berkas unggahan ke direktori/volume terdedikasi yang mudah diperbesar kapasitasnya; pasang indeks waktu pada `AUDIT_LOG` agar kueri tetap cepat hingga **≥ 1 juta baris** (dengan strategi pengarsipan periodik bila diperlukan). | **[TBD]** (`OQ-015`, `OQ-018`) | Tinjauan desain skema DB & kapasitas disk |
| `NFR-SCAL-004` | **Kesiapan penskalaan arsitektur (pemisahan server web & database)**. | Aplikasi PHP Native tidak boleh mengasumsikan MySQL selalu berada pada `localhost` dan harus meminimalkan ketergantungan state lokal agar server aplikasi dan server MySQL dapat dipisahkan sesuai topologi hosting PLN ([deployment-01-deployment.md](../11-diagrams/uml-lain/deployment-01-deployment.md)). | [ASUMSI] (`OQ-014`) | Tinjauan konfigurasi koneksi & sesi |

---

## 3. Ketersediaan (`NFR-AVAIL`)

| ID | Persyaratan | Target Kuantitatif & Alasan / Rekomendasi | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-AVAIL-001` | **Target ketersediaan layanan (*uptime / SLA*)** pada jam kerja dan operasional pemantauan PLN. | **[TBD]** — PDF tidak menyebut angka SLA. **Alasan:** bergantung kategori layanan dan infrastruktur hosting PT PLN (`OQ-014`, `OQ-016`). **Rekomendasi:** minimal **99,0%–99,5%** per bulan di luar jendela pemeliharaan terencana (setara maks. ~3,6–7,2 jam *downtime* tak terencana/bulan). | **[TBD]** (`OQ-014`, `OQ-016`) | Monitoring uptime bulanan |
| `NFR-AVAIL-002` | **Pemeliharaan terencana dengan Mode Pemeliharaan terkendali** (`FR-CFG-006`). | Admin dapat mengaktifkan pesan pemberitahuan awal sebelum pemeliharaan dan mengaktifkan Mode Pemeliharaan (`503`) selama pembaruan sistem tanpa menampilkan galat mentah PHP/server; jadwal jendela pemeliharaan rutin **[TBD]** (rekomendasi: di luar jam kerja utama PLN). | [TERKONFIRMASI] fitur (PDF §8); jadwal **[TBD]** (`OQ-033`) | Uji aktivasi/nonaktivasi mode pemeliharaan |
| `NFR-AVAIL-003` | **Degradasi anggun (*graceful degradation*) terhadap OpenStreetMap**. | Apabila layanan tile OpenStreetMap tidak terjangkau atau diblokir firewall internal, aplikasi **tetap tersedia** dan menyajikan layer GeoJSON batas administrasi Aceh serta seluruh aset kelistrikan beserta detail dan laporannya (lihat [02-integrasi-eksternal.md](02-integrasi-eksternal.md) §2.2). | [ASUMSI] (`OQ-026`) | Uji simulasi pemblokiran domain OSM |
| `NFR-AVAIL-004` | **Isolasi kegagalan antar-layer peta & modul**. | Kegagalan pemuatan salah satu layer GeoJSON atau satu widget dashboard tidak boleh membuat seluruh halaman Peta atau Dashboard gagal ditampilkan (`API` §12.4). | [ASUMSI] | Uji injeksi kesalahan (*fault injection*) per endpoint |

---

## 4. Keandalan (`NFR-REL`)

| ID | Persyaratan | Target & Ketentuan | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-REL-001` | **Atomisitas transaksi basis data (ACID)**. | Seluruh operasi tulis multi-tabel (simpan/ubah/hapus aset + sumber data + metadata dokumen + entri `AUDIT_LOG`) wajib dijalankan dalam transaksi MySQL (`InnoDB`); bila salah satu langkah gagal (termasuk pencatatan audit), seluruh transaksi di-*rollback* (`API` §7.2–§7.3). | [ASUMSI] selaras PDF §6.1 & §10 | Uji simulasi kegagalan tengah transaksi |
| `NFR-REL-002` | **Penanganan galat terkendali tanpa *crash* maupun kebocoran detail teknis**. | Pengecualian tak terduga (mis. koneksi DB putus sementara, berkas korup) wajib ditangani penangan galat terpusat, mengembalikan pesan berbahasa Indonesia ramah pengguna + `id_korelasi`, dan mematikan `display_errors` PHP di lingkungan produksi (`API-ER-04`). | [ASUMSI] | Uji kesalahan terinduksi & audit konfigurasi `php.ini` |
| `NFR-REL-003` | **Idempotensi pengiriman formulir & perlindungan klik ganda**. | Pengiriman ulang formulir secara tak sengaja atau klik ganda tombol Simpan tidak boleh menciptakan duplikat rekaman data atau entri audit ganda (`API-ID-01`, `API-ID-03`). | [ASUMSI] | Uji kirim ganda cepat (*double-submit*) |
| `NFR-REL-004` | **Ketahanan unggah dokumentasi & unduh laporan**. | Jika penyimpanan berkas dokumentasi gagal setelah validasi, entri metadata di DB tidak boleh tertinggal (*orphan record*), dan berkas sementara yang gagal harus dibersihkan. | [ASUMSI] | Uji simulasi disk penuh / izin tulis gagal |

---

## 5. Keamanan (`NFR-SEC`)

> **Catatan Keselarasan:** Penomoran `NFR-SEC-001` s.d. `NFR-SEC-012` diselaraskan 1-ke-1 dengan rujukan pada [01-api-requirements.md](01-api-requirements.md) (§4, §6, §10, §14).

| ID | Persyaratan | Target / Ketentuan & Rekomendasi | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-SEC-001` | **Autentikasi kuat & penyimpanan sandi ter-hash**. | Sandi wajib di-*hash* satu arah dengan `password_hash()` PHP (Argon2id atau bcrypt dengan *cost* aman) dan diverifikasi via `password_verify()` (`API-AUTH-03`). Panjang minimum, kompleksitas, masa berlaku sandi, dan integrasi MFA/SSO PLN: **[TBD]** (`OQ-013`) — **rekomendasi:** minimal 10–12 karakter kombinasi huruf besar/kecil/angka/simbol, tanpa menyimpan sandi asli di mana pun. | [ASUMSI] hashing; kebijakan sandi **[TBD]** (`OQ-013`) | Audit kode autentikasi & inspeksi tabel `PENGGUNA` |
| `NFR-SEC-002` | **Enkripsi transport (HTTPS / TLS)**. | Seluruh lalu lintas antara browser pengguna dan server aplikasi wajib melalui **HTTPS (TLS 1.2/1.3)** dengan pengalihan otomatis dari HTTP ke HTTPS serta header `Strict-Transport-Security` (HSTS) bila domain/hosting PLN mendukung (`API-SC-05`). | [ASUMSI] / sertifikat hosting **[TBD]** (`OQ-014`) | Pemindaian konfigurasi TLS/SSL |
| `NFR-SEC-003` | **Penegakan otorisasi RBAC sisi server (*deny by default* & anti-IDOR)**. | Setiap halaman dan endpoint wajib memeriksa sesi valid, status akun aktif, peran (`Admin`/`Petugas`/`Viewer`), cakupan penugasan objek (anti-IDOR), dan penyaringan atribut Viewer di **sisi server** (`API-P-01`, `API-P-02`, `API-P-05`, `API-AZ-01`–`02`). | [TERKONFIRMASI] pembatasan peran & atribut (PDF §1, §9, §10); penegakan teknis **[ASUMSI]** | Pengujian otorisasi negatif lintas role (curl/automated) |
| `NFR-SEC-004` | **Pencegahan SQL Injection**. | Seluruh akses ke MySQL wajib menggunakan ***prepared statements / parameterized queries*** (PDO atau MySQLi) tanpa penggabungan string input pengguna ke dalam kueri SQL; daftar kolom `ORDER BY` wajib melalui *whitelist* eksplisit (`API-SC-01`). | [ASUMSI] | Review kode & uji injeksi SQL (OWASP) |
| `NFR-SEC-005` | **Pencegahan Cross-Site Scripting (XSS)**. | Seluruh keluaran data ke HTML, atribut, JavaScript, dan **konten popup/panel detail Leaflet.js** wajib di-*escape* sesuai konteks (`htmlspecialchars(..., ENT_QUOTES, 'UTF-8')` atau manipulasi DOM teks murni `textContent`, bukan `innerHTML` mentah) (`API-SC-02`). | [ASUMSI] | Review kode & uji payload XSS pada nama/keterangan aset |
| `NFR-SEC-006` | **Manajemen & kebijakan sesi aman**. | Sesi PHP sisi server dengan *cookie* `HttpOnly`, `Secure` (di HTTPS), dan `SameSite=Lax`/`Strict`; regenerasi ID sesi saat login (`session_regenerate_id(true)`); hancurkan sesi saat logout atau saat akun dinonaktifkan (`API-AUTH-02`, `04`, `07`). **Durasi timeout & sesi paralel: [TBD]** (`OQ-013`) — **alasan:** PDF tidak mengatur durasi sesi; **rekomendasi:** *idle timeout* **30 menit**, *absolute timeout* **8–12 jam** (satu hari kerja), dan pembatasan sesi paralel sesuai kebijakan TI PLN. | [ASUMSI] atribut sesi; angka durasi **[TBD]** (`OQ-013`) | Inspeksi header `Set-Cookie` & uji kedaluwarsa sesi |
| `NFR-SEC-007` | **Proteksi Cross-Site Request Forgery (CSRF)**. | Seluruh permintaan pengubah state (login, logout, tambah/ubah/hapus aset, kelola pengguna, ubah konfigurasi) wajib menyertakan dan memvalidasi **token CSRF** acak kriptografis per sesi/formulir di sisi server (`API-SC-03`, `API-RQ-03`). | [ASUMSI] | Uji pengiriman permintaan tanpa/dengan token CSRF salah |
| `NFR-SEC-008` | **Jejak audit keamanan (*append-only*)**. | Mencatat login, gagal login, logout, penolakan akses (`403`), perubahan data aset, perubahan akun/role, dan perubahan konfigurasi (nilai lama–baru) ke `AUDIT_LOG`. Entri audit **tidak dapat diubah atau dihapus** oleh peran mana pun melalui aplikasi (`BR-1103`). | [TERKONFIRMASI] pencatatan aktivitas (PDF §6.1); *append-only* **[ASUMSI]** | Uji tidak adanya endpoint ubah/hapus audit |
| `NFR-SEC-009` | **Header keamanan HTTP & kebijakan CORS ketat**. | Server menyertakan header `Content-Security-Policy` (CSP yang mengizinkan aset lokal dan domain tile peta yang disetujui), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (atau CSP `frame-ancestors 'none'`), dan `Referrer-Policy: strict-origin-when-cross-origin`. CORS **tidak** dibuka untuk asal eksternal karena API hanya dikonsumsi halaman sama-asal (`API-SC-04`, `API-SC-08`). | [ASUMSI] | Inspeksi HTTP response headers |
| `NFR-SEC-010` | **Isolasi rahasia & konfigurasi teknis server**. | Kredensial MySQL, password server, *secret key*, dan parameter keamanan server disimpan di luar *webroot* dan di luar repositori kode (berkas lingkungan terproteksi / *environment variables*), serta **dilarang** diakses atau diubah melalui formulir Admin (`FR-CFG-007`, `API-SC-07`). | [TERKONFIRMASI] (PDF §8) | Audit struktur direktori deployment & izin berkas |
| `NFR-SEC-011` | **Pembatasan laju (*rate limiting*) & anti-enumerasi akun**. | Endpoint login menerapkan pembatasan percobaan gagal dan pesan galat generik (`API-AUTH-09`, `API-AUTH-10`). **Ambang batas: [TBD]** (`OQ-013`) — **rekomendasi:** maks. **5 kali gagal berturut-turut** dalam 15 menit memicu jeda/penguncian sementara **15 menit**. | [ASUMSI] anti-enumerasi; ambang **[TBD]** (`OQ-013`) | Uji brute-force terukur pada lingkungan uji |
| `NFR-SEC-012` | **Keamanan unggahan berkas & batas ukuran payload**. | Unggahan dokumentasi (`FR-GI/PBK/TRM`), logo/favicon (`FR-CFG-001`), dan berkas GeoJSON (`FR-TRM-005`) wajib melalui: *whitelist* ekstensi + pemeriksaan *MIME type/magic bytes* sisi server, penggantian nama berkas menjadi acak, penyimpanan di luar *webroot* (atau penonaktifan eksekusi skrip di direktori unggahan), serta pengunduhan melalui endpoint berotorisasi (`API` §12.2, `API-SC-06`). **Batas ukuran & tipe berkas: [TBD]** (`OQ-018`) — **rekomendasi:** dokumentasi `PDF/JPG/PNG` maks. **5–10 MB**/berkas, logo/favicon `PNG/SVG/ICO` maks. **1–2 MB**, payload GeoJSON maks. **5–10 MB**. | [ASUMSI] kontrol keamanan; batas ukuran/tipe **[TBD]** (`OQ-018`) | Uji unggah berkas PHP tersamar, berkas berlebih, & akses langsung URL |
| `NFR-SEC-013` | **Kepatuhan klasifikasi informasi infrastruktur vital PLN**. | Klasifikasi tingkat kerahasiaan data aset kelistrikan (atribut publik/Viewer vs terbatas internal) dan tinjauan keamanan (*VA/Pentest* internal) mengikuti standar tata kelola TI PT PLN (Persero). | **[TBD]** (`OQ-005`, `OQ-034`) | Peninjauan keamanan bersama unit TI/Keamanan Informasi PLN |

---

## 6. Privasi (`NFR-PRIV`)

| ID | Persyaratan | Ketentuan & Rekomendasi | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-PRIV-001` | **Minimisasi data pribadi akun pengguna**. | Sistem hanya menyimpan data pribadi minimum yang dibutuhkan untuk autentikasi dan akuntabilitas operasional (nama, identitas login, peran, status akun, unit/penugasan — tanpa mengumpulkan data sensitif pribadi yang tidak relevan seperti NIK/alamat rumah). | [ASUMSI] | Tinjauan skema tabel `PENGGUNA` |
| `NFR-PRIV-002` | **Kerahasiaan atribut & dokumentasi sensitif terhadap Viewer**. | Dokumen atau atribut aset yang tidak boleh dipublikasikan tidak boleh dikirim dalam respons HTML, JSON, GeoJSON, maupun berkas laporan bagi Viewer (`FR-VAL-006`, `API-P-05`). Daftar atribut sensitif: **[TBD]** (`OQ-005`). | [TERKONFIRMASI] arah kebijakan (PDF §10); daftar atribut **[TBD]** (`OQ-005`) | Inspeksi payload jaringan sebagai Viewer |
| `NFR-PRIV-003` | **Larangan pencatatan kredensial & data rahasia pada log/notifikasi**. | Kata sandi asli, token sesi, token reset sandi mentah, dan kredensial basis data **dilarang** ditulis ke log server, `AUDIT_LOG`, pesan galat, maupun riwayat notifikasi. | [ASUMSI] | Audit pola logging pada kode sumber |
| `NFR-PRIV-004` | **Retensi data akun nonaktif & kepatuhan privasi**. | Akun yang dinonaktifkan tetap mempertahankan identitas minimal untuk integritas keterlacakan `AUDIT_LOG` selama masa retensi yang ditetapkan PLN (**[TBD]** `OQ-015`, `OQ-034`; rekomendasi retensi audit minimal **1–3 tahun** selaras kebijakan internal PLN & prinsip UU PDP No. 27/2022). | **[TBD]** (`OQ-015`, `OQ-034`) | Tinjauan kebijakan retensi bersama PLN |

---

## 7. Aksesibilitas (`NFR-A11Y`)

| ID | Persyaratan | Target & Ketentuan | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-A11Y-001` | **Standar aksesibilitas antarmuka web**. | Tingkat kepatuhan aksesibilitas belum disebut di PDF: **[TBD]**. **Alasan:** belum ada mandat formal di dokumen konsep. **Rekomendasi:** menargetkan prinsip **WCAG 2.1 Level AA** untuk halaman inti (Login, Dashboard, Daftar Aset, Formulir, Laporan) memanfaatkan semantik HTML5 dan atribut ARIA bawaan Bootstrap 5.3. | **[TBD]** / [ASUMSI] | Audit otomatis (axe / Lighthouse Accessibility) |
| `NFR-A11Y-002` | **Kontras warna & konsistensi tema korporat PLN**. | Palet korporat biru PLN, putih, dan abu-abu (**[TERKONFIRMASI]**, PDF §2) serta simbol/warna status pada peta dan lencana wajib memenuhi rasio kontras teks yang nyaman dibaca (**rekomendasi:** minimal **4,5:1** untuk teks normal dan **3:1** untuk teks besar/komponen UI **[TBD]**) serta tidak mengandalkan warna semata untuk membedakan status (sertakan ikon/teks label). | [TERKONFIRMASI] palet warna (PDF §2); rasio kontras **[TBD]** | Pemeriksaan rasio kontras warna UI & legenda |
| `NFR-A11Y-003` | **Dukungan navigasi papan ketik (*keyboard*) & fokus**. | Seluruh elemen navigasi, tombol aksi, kotak pencarian, filter, formulir, dan dialog modal dapat dijangkau menggunakan tombol `Tab`/`Shift+Tab`/`Enter`/`Esc` dengan indikator fokus visual yang jelas. | [ASUMSI] | Uji navigasi keyboard tanpa tetikus |
| `NFR-A11Y-004` | **Padanan tekstual untuk informasi peta & kejelasan formulir**. | Karena peta interaktif bersifat visual, seluruh informasi objek yang tampil pada Peta WebGIS juga dapat diakses dalam bentuk **tabel terstruktur** (menu GI, Pembangkit, Transmisi, dan Laporan). Setiap kolom formulir memiliki `<label>` eksplisit dan pesan validasi per kolom terhubung ke inputnya (`aria-describedby`). | [TERKONFIRMASI] keberadaan halaman tabel & peta (PDF §5); atribut ARIA **[ASUMSI]** | Review markup HTML & uji pembacaan formulir |

---

## 8. Maintainability (`NFR-MAINT`)

| ID | Persyaratan | Ketentuan | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-MAINT-001` | **Struktur kode modular pada PHP Native**. | Mengingat backend dibangun dengan **PHP Native** tanpa kerangka kerja *full-stack* (PDF §2), basis kode wajib dipisahkan secara disiplin ke lapisan/modul jelas: *routing/front-controller*, *middleware* terpusat (autentikasi, RBAC, CSRF), lapisan layanan/validasi domain, lapisan akses data (PDO), dan *template* tampilan — agar pencegahan celah keamanan dan pemeliharaan seragam di semua modul (`01-api-requirements.md` §2). | [ASUMSI] berdasar PDF §2 | Review arsitektur & struktur direktori kode |
| `NFR-MAINT-002` | **Standar pengkodean & dokumentasi teknis**. | Kode PHP mengikuti konvensi penulisan konsisten (rekomendasi: **PSR-12** **[ASUMSI]**), penamaan berkas/fungsi konsisten, disertai dokumentasi instalasi (*README teknis*), skema migrasi/DDL MySQL terversi, dan panduan konfigurasi lingkungan. | [ASUMSI] | Code review & uji instalasi ulang di lingkungan bersih |
| `NFR-MAINT-003` | **Pemisahan konfigurasi lingkungan vs kode sumber**. | Parameter lingkungan (koneksi DB, path unggahan, mode debug/produksi, URL dasar) dipisahkan dalam berkas konfigurasi lingkungan yang tidak di-*commit* ke repositori kode, dilengkapi berkas contoh `.env.example` / `config.example.php`. | [TERKONFIRMASI] batas teknis (PDF §8); pola file contoh **[ASUMSI]** | Audit repositori kode |
| `NFR-MAINT-004` | **Ekstensibilitas master data tanpa ubah kode**. | Penambahan nilai kategori (`JENIS_PEMBANGKIT`, `KATEGORI_TEGANGAN`, `STATUS_ASET`) serta perubahan parameter dasar peta/identitas dilakukan melalui modul **Konfigurasi Sistem (`FR-CFG-001`–`004`)**, bukan *hardcode* di kode sumber. | [TERKONFIRMASI] (PDF §8) | Uji tambah kategori baru & verifikasi tampil di formulir |
| `NFR-MAINT-005` | **Kesiapan evolusi bertahap (Fase 2 & Fase 3)**. | Desain skema data dan modul harus mengakomodasi pengaktifan bertahap tanpa perombakan besar (saklar kebijakan login Viewer `FR-AUTH-005`, saklar penugasan Petugas `FR-USR-006`, saklar persetujuan perubahan `FR-VAL-008`, dan pemindaian notifikasi usia data `FR-AUD-004`). | [TERKONFIRMASI] pengembangan bertahap (PDF §11.2); desain saklar **[ASUMSI]** | Review desain skema & *feature flags* |

---

## 9. Observability (`NFR-OBS`)

| ID | Persyaratan | Target & Ketentuan | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-OBS-001` | **Pencatatan log teknis terstruktur & ID korelasi**. | Setiap galat server (`5xx`), kegagalan koneksi DB, kegagalan unggah/ekspor, dan kejadian keamanan teknis dicatat ke log sisi server dalam format terstruktur (stempel waktu, level log, `id_korelasi`, endpoint logis, ID pengguna jika ada, pesan teknis) tanpa ditampilkan ke browser (`API-ER-04`). | [ASUMSI] | Uji memicu error 500 & pencocokan `id_korelasi` di log |
| `NFR-OBS-002` | **Pemisahan log teknis server vs `AUDIT_LOG` bisnis**. | Log teknis aplikasi/web server (untuk troubleshooting developer/admin server) dipisahkan secara tegas dari tabel `AUDIT_LOG` bisnis (aktivitas pengguna & riwayat perubahan data untuk pemantauan Admin di aplikasi — PDF §6.1, §7.1, §11.2). | [ASUMSI] | Tinjauan desain logging & DB |
| `NFR-OBS-003` | **Pemeriksaan kesehatan dasar (*Health Check*)**. | Menyediakan mekanisme pemeriksaan kesehatan internal (dapat dibatasi akses lokal/monitoring server) untuk memverifikasi status runtime PHP, konektivitas MySQL, dan keterbacaan/keterulisan direktori unggahan tanpa membocorkan informasi sensitif. | [ASUMSI] / **[TBD]** (`OQ-014`) | Uji endpoint/skrip *health check* |
| `NFR-OBS-004` | **Rotasi & retensi log teknis**. | Log teknis server menerapkan rotasi berkala agar tidak memenuhi disk. **Durasi retensi: [TBD]** (`OQ-015`) — **rekomendasi:** rotasi harian dengan retensi log teknis minimal **30–90 hari** dan retensi `AUDIT_LOG` bisnis minimal **1 tahun** (menyesuaikan kebijakan TI PLN). | **[TBD]** (`OQ-015`) | Tinjauan konfigurasi `logrotate` / server |

---

## 10. Kompatibilitas (`NFR-COMP`)

| ID | Persyaratan | Target & Ketentuan | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-COMP-001` | **Kompatibilitas browser klien**. | Aplikasi diakses melalui browser (**[TERKONFIRMASI]**, PDF §1). Daftar versi browser resmi PLN: **[TBD]** — **rekomendasi:** mendukung penuh **2 versi mayor terakhir** dari Google Chrome, Microsoft Edge, Mozilla Firefox, dan Safari pada sistem operasi desktop/laptop (Windows/macOS/Linux); tidak mendukung Internet Explorer. | [TERKONFIRMASI] akses browser (PDF §1); matriks versi **[TBD]** | Uji lintas-browser (*cross-browser testing*) |
| `NFR-COMP-002` | **Kompatibilitas ukuran layar (responsif)**. | Memanfaatkan sistem grid **Bootstrap 5.3** (PDF §2) agar antarmuka optimal pada layar desktop/laptop (`≥ 1280×720`) dan tetap dapat digunakan dengan baik pada tablet (`≥ 768px`), termasuk panel peta & tabel bergulir horizontal. | [TERKONFIRMASI] Bootstrap 5.3 (PDF §2); ambang layar **[ASUMSI]** | Uji responsivitas di berbagai *viewport* |
| `NFR-COMP-003` | **Kompatibilitas runtime server (PHP & MySQL)**. | Versi server hosting PLN: **[TBD]** (`OQ-014`). **Alasan:** spesifikasi server PLN belum dikonfirmasi. **Rekomendasi:** **PHP 8.1 / 8.2 / 8.3** (versi yang masih mendapat pembaruan keamanan aktif) dan **MySQL 8.0** (atau MariaDB 10.6+ yang kompatibel penuh dengan JSON/spasial dan InnoDB) di atas Apache atau Nginx. | [TERKONFIRMASI] PHP Native & MySQL (PDF §2); versi **[TBD]** (`OQ-014`) | Verifikasi lingkungan staging/produksi PLN |
| `NFR-COMP-004` | **Kompatibilitas standar data spasial & berkas laporan**. | Pertukaran spasial mematuhi **GeoJSON RFC 7946** (UTF-8, WGS 84 `EPSG:4326`, urutan `[bujur, lintang]`, `API-GJ-01`/`03`). Berkas laporan unduhan (`OQ-012`) dapat dibuka tanpa kerusakan karakter di Microsoft Excel, LibreOffice Calc, dan penampil PDF standar. | [TERKONFIRMASI] GeoJSON (PDF §2); standar RFC & UTF-8 **[ASUMSI]** | Validasi skema GeoJSON & uji buka berkas laporan |

---

## 11. Integritas Data (`NFR-DATA`)

> **Catatan Penomoran:** Kategori ini memakai awalan resmi `NFR-DATA` sesuai konvensi PRD. Rujukan `NFR-INTG` / `NFR-INTG-001…006` yang terdapat pada [01-api-requirements.md](01-api-requirements.md) (§14) merujuk langsung pada enam persyaratan `NFR-DATA-001` s.d. `NFR-DATA-006` di bawah ini.

| ID | Persyaratan | Ketentuan | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-DATA-001` | **Integritas referensial basis data**. | Menggunakan *foreign key constraint* pada tabel MySQL (InnoDB) untuk relasi antar entitas (aset → kabupaten/kota, kategori tegangan, jenis pembangkit, status aset, sumber data; Transmisi → GI asal/tujuan). Penghapusan kategori atau GI yang masih direferensikan wajib ditolak (`409` `MASIH_DIGUNAKAN`, `BR-910`). | [ASUMSI] selaras PDF §1 ("data terstruktur") | Uji skema DDL & uji hapus data terpakai |
| `NFR-DATA-002` | **Integritas spasial & keabsahan geometri**. | Koordinat GI dan Pembangkit wajib berupa desimal derajat WGS 84 valid yang berada dalam cakupan wilayah Aceh (`FR-VAL-002`). Geometri Jaringan Transmisi wajib bertipe `LineString`/`MultiLineString` valid (≥ 2 titik, tanpa simpul rusak) yang mengikuti **jalur sebenarnya**, bukan garis perkiraan antarkota (`FR-VAL-003`). | [TERKONFIRMASI] (PDF §4 catatan, §10) | Uji validasi koordinat luar Aceh & geometri tak valid |
| `NFR-DATA-003` | **Pencegahan duplikasi data aset**. | Menerapkan *unique constraint* untuk kode aset resmi (bila diisi dan disepakati PLN pada `OQ-002`) serta pemeriksaan duplikasi berbasis nama/kode/kedekatan lokasi sebelum penyimpanan (`FR-VAL-004`). | [TERKONFIRMASI] cek duplikasi (PDF §10); kunci final **[TBD]** (`OQ-002`) | Uji simpan aset ganda |
| `NFR-DATA-004` | **Keterlacakan sumber & stempel waktu pembaruan**. | Setiap data infrastruktur wajib menyimpan referensi sumber data resmi (`SUMBER_DATA`) serta stempel waktu pembuatan dan pembaruan terakhir (`waktu_pembaruan`, zona waktu konsisten — `API-RS-06`) agar asal dan kebaruan informasi selalu dapat dipertanggungjawabkan (`FR-VAL-005`). | [TERKONFIRMASI] (PDF §1, §10) | Uji simpan tanpa sumber ditolak & verifikasi stempel waktu |
| `NFR-DATA-005` | **Pengendalian pembaruan bersamaan (*concurrency control*)**. | Perubahan atas aset yang sama oleh dua pengguna secara serentak wajib dilindungi *optimistic locking* (penanda versi / `diperbarui_pada`, `API` §7.5) agar perubahan pengguna pertama tidak tertimpa diam-diam (`409` `KONFLIK_VERSI`). | [ASUMSI] / **[TBD]** (`OQ-032`) | Uji sunting simultan dua sesi |
| `NFR-DATA-006` | **Pelestarian jejak data (*soft delete* & nonaktifkan akun)**. | Penghapusan aset oleh Admin direkomendasikan memakai *soft delete*/arsip (`OQ-010`) dan penghentian akun memakai status nonaktif (`FR-USR-004`) sehingga data historis dan relasi `AUDIT_LOG` tidak terputus. | [USULAN] / **[TBD]** (`OQ-010`) | Uji arsip aset & verifikasi integritas audit |

---

## 12. Backup & Recovery (`NFR-BKP`)

| ID | Persyaratan | Target Kuantitatif & Alasan / Rekomendasi | Status | Verifikasi |
|---|---|---|---|---|
| `NFR-BKP-001` | **Cakupan cadangan (*backup scope*)**. | Strategi backup wajib mencakup: (1) seluruh skema dan data **basis data MySQL** (termasuk data spasial GeoJSON, konfigurasi, pengguna, dan `AUDIT_LOG`), (2) seluruh direktori **berkas unggahan** (dokumentasi pendukung, logo, favicon), serta (3) cadangan aman konfigurasi teknis lingkungan (dikelola administrator server, PDF §8). | [ASUMSI] (`OQ-015`) | Checklist kelengkapan paket backup |
| `NFR-BKP-002` | **Jadwal & retensi backup otomatis**. | **[TBD]** — PDF tidak menetapkan jadwal backup. **Alasan:** harus selaras dengan prosedur operasional pusat data/hosting PT PLN (`OQ-015`). **Rekomendasi:** backup harian otomatis (di luar jam kerja) dengan retensi bergilir minimal **7 hari harian, 4 minggu mingguan, dan 3–6 bulan bulanan**, serta salinan terpisah (*off-site* / storage berbeda) yang terenkripsi. | **[TBD]** (`OQ-015`) | Audit jadwal backup otomatis & pemeriksaan berkas salinan |
| `NFR-BKP-003` | **Target pemulihan bencana: RPO & RTO**. | **[TBD]** — belum ditetapkan oleh PLN (`OQ-015`). **Alasan:** ACEH POWER MAP adalah sistem pemetaan & monitoring administratif (bukan kontrol SCADA *real-time*), namun ketepatan data tetap penting. **Rekomendasi wajar:** **RPO (*Recovery Point Objective*) ≤ 24 jam** (selaras backup harian; atau ≤ 4–6 jam bila memakai *binary log* MySQL) dan **RTO (*Recovery Time Objective*) ≤ 4–8 jam kerja**. | **[TBD]** (`OQ-015`) | Pengukuran durasi pemulihan pada simulasi insiden |
| `NFR-BKP-004` | **Uji pemulihan (*restore drill*) berkala & prosedur rollback rilis**. | Salinan backup wajib diuji pemulihannya pada lingkungan non-produksi secara berkala (**rekomendasi:** minimal 1 kali per triwulan/semester **[TBD]**) untuk memastikan cadangan tidak korup. Setiap rilis pembaruan aplikasi/skema MySQL wajib disertai langkah *backup* pra-rilis dan prosedur *rollback*. | **[TBD]** (`OQ-015`) | Dokumentasi berita acara uji restore |

---

## 13. Ringkasan Target Angka Berstatus [TBD] untuk Konfirmasi PLN

| ID NFR | Parameter Angka [TBD] | Rekomendasi Awal PRD | ID OQ Terkait |
|---|---|---|---|
| `NFR-PERF-001`–`006` | Target latensi halaman, GeoJSON, peta, pencarian, laporan, CRUD | Halaman ≤ 2–3 dtk; GeoJSON ≤ 1,5 dtk; Peta ≤ 3 dtk; Cari ≤ 1 dtk; Laporan ≤ 5–15 dtk | [OQ-016](../10-open-questions-glosarium/01-open-questions.md), [OQ-025](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-SCAL-001`–`002` | Jumlah pengguna konkuren & volume aset/simpul target | 50–100 pengguna konkuren; ≥ 5.000 titik & 2.000 ruas garis | [OQ-016](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-AVAIL-001` | Target uptime bulanan (SLA) | 99,0%–99,5% di luar pemeliharaan terencana | [OQ-014](../10-open-questions-glosarium/01-open-questions.md), [OQ-016](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-SEC-001`, `006`, `011` | Kebijakan sandi, durasi timeout sesi, batas gagal login | Sandi ≥ 10–12 kar.; *idle* 30 mnt / *absolute* 8–12 jam; 5× gagal → kunci 15 mnt | [OQ-013](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-SEC-012` | Format & batas ukuran unggahan dokumen/logo/GeoJSON | Dokumen PDF/JPG/PNG ≤ 5–10 MB; Logo ≤ 1–2 MB; GeoJSON ≤ 5–10 MB | [OQ-018](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-PRIV-004`, `NFR-OBS-004` | Masa retensi log teknis & `AUDIT_LOG` bisnis | Log teknis 30–90 hari; `AUDIT_LOG` ≥ 1 tahun | [OQ-015](../10-open-questions-glosarium/01-open-questions.md), [OQ-034](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-COMP-001`, `003` | Matriks versi browser & versi PHP/MySQL server PLN | 2 versi terakhir browser modern; PHP 8.1–8.3 + MySQL 8.0 / MariaDB 10.6+ | [OQ-014](../10-open-questions-glosarium/01-open-questions.md) |
| `NFR-BKP-002`–`004` | Jadwal backup, RPO, RTO, & frekuensi *restore drill* | Harian otomatis; RPO ≤ 24 jam; RTO ≤ 4–8 jam kerja; uji per triwulan/semester | [OQ-015](../10-open-questions-glosarium/01-open-questions.md) |
