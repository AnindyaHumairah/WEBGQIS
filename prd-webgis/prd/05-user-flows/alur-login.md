# Alur Pengguna 01 — Login, Otorisasi RBAC, Manajemen Sesi & Logout

**Sumber acuan:** [sumber-konsep-pdf.txt](../00-analisis/sumber-konsep-pdf.txt) (PDF §3, §5, §6, §7, §8, §9, §11.1) | [01-api-requirements.md](../08-api-integrasi-nfr/01-api-requirements.md) (§4, §5, §11.1) | [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) (§3.1, §4.1).

---

## 1. Ringkasan & Peran Terlibat

Alur ini menjelaskan proses pengguna membuka **ACEH POWER MAP**, autentikasi pada halaman Landing/Login, pemeriksaan mode pemeliharaan, verifikasi kredensial dan status akun oleh server PHP Native, pembentukan sesi aman, pengarahan otomatis ke Dashboard sesuai peran (*role*), penegakan otorisasi (*Role-Based Access Control* / RBAC) pada setiap permintaan lanjutan, serta pengakhiran sesi (Logout).

| Peran | Keterlibatan dalam Alur | Status |
|---|---|---|
| **Admin** | Wajib login menggunakan akun terdaftar; diarahkan ke **Dashboard Admin**; dapat tetap masuk saat mode pemeliharaan aktif untuk menonaktifkannya (**[TBD]** `OQ-033`). | [TERKONFIRMASI] login & dashboard (PDF §6.1); pengecualian pemeliharaan **[TBD]** |
| **Petugas** | Wajib login menggunakan akun Petugas terdaftar; diarahkan ke **Dashboard Petugas**. | [TERKONFIRMASI] (PDF §6.2) |
| **Viewer** | Membuka sistem dan login jika diwajibkan kebijakan PLN; diarahkan ke **Dashboard Viewer (baca-saja)**. | [TERKONFIRMASI] dashboard baca-saja (PDF §6.3); kebijakan wajib login vs akses publik **[TBD]** (`OQ-009`) |
| **Pengunjung Anonim** | Hanya melihat Halaman Landing/Login (`FR-AUTH-001`) atau pesan pemeliharaan; akses baca-saja peta/dashboard hanya jika kebijakan Viewer publik diaktifkan (**[TBD]** `OQ-009`). | [ASUMSI] / **[TBD]** |

---

## 2. Titik Masuk (Entry Point)

1. Pengguna mengakses URL utama aplikasi **ACEH POWER MAP** melalui browser (menampilkan halaman Landing/Login — `FR-AUTH-001`, `EP-AUTH-01`) **[TERKONFIRMASI]** (PDF §5).
2. Pengguna mengakses langsung URL halaman terlindungi (mis. Dashboard, Peta WebGIS, Data Infrastruktur) dalam kondisi belum login atau sesi kedaluwarsa, sehingga sistem mengalihkan otomatis ke halaman Login sambil menyimpan tujuan awal (**[ASUMSI]**, `API-ER`/kode `TIDAK_TERAUTENTIKASI`).
3. Pengguna terautentikasi memilih tombol **Logout** pada bilah navigasi untuk mengakhiri sesi (**[ASUMSI]**, `FR-AUTH-003`).

---

## 3. Prasyarat

- Aplikasi web (PHP Native) dan basis data MySQL aktif serta dapat dijangkau melalui browser modern (**[TERKONFIRMASI]**, PDF §1–§2).
- Untuk login internal: akun pengguna telah dibuat oleh Admin pada modul Pengguna (`FR-USR-002`), memiliki penetapan peran (`Admin`, `Petugas`, atau `Viewer`), dan berstatus **aktif** (**[TERKONFIRMASI]**, PDF §3.1, §8). Tidak tersedia pendaftaran mandiri (**[ASUMSI]**, `OQ-020`).
- Browser mengizinkan penyimpanan *cookie* sesi agar mekanisme sesi sisi-server PHP dapat berjalan (**[ASUMSI]**, `API-AUTH-02`).

---

## 4. Aksi Pengguna & Respons Sistem (Langkah demi Langkah)

| Langkah | Aktor / Komponen | Aksi Pengguna | Respons Sistem | Label / Referensi |
|---|---|---|---|---|
| 1 | Pengguna → Browser → Server | Membuka URL utama ACEH POWER MAP (`GET /login` atau Landing). | Server memeriksa status **mode pemeliharaan** (`FR-CFG-006`) dan keberadaan sesi aktif. Jika sudah memiliki sesi valid, alihkan langsung ke Dashboard sesuai role. Jika belum, tampilkan Halaman Landing/Login beserta token CSRF (**[ASUMSI]**) dan banner pemberitahuan (jika ada). | [TERKONFIRMASI] Landing/Login (PDF §5); CSRF & redirect **[ASUMSI]** |
| 2 | Server | *(Pemeriksaan gerbang pemeliharaan & kebijakan Viewer)* | Jika mode pemeliharaan aktif, tampilkan halaman/pesan pemeliharaan dan tahan login non-Admin (**[TBD]** `OQ-033`). Jika kebijakan akses publik Viewer diaktifkan (**[TBD]** `OQ-009`), sediakan tautan baca-saja menuju Dashboard/Peta Viewer. | [TERKONFIRMASI] mode pemeliharaan (PDF §8); detail **[TBD]** |
| 3 | Pengguna | Mengisi identitas login (username/email — format final **[TBD]**) dan kata sandi, lalu menekan tombol **Masuk**. | Klien melakukan validasi awal keterisian kolom, menonaktifkan tombol sementara untuk mencegah klik ganda, lalu mengirim permintaan `POST` kredensial + token CSRF ke server (`EP-AUTH-02`). | [TERKONFIRMASI] login akun terdaftar (PDF §6.1–§6.2); detail teknis **[ASUMSI]** |
| 4 | Server | — | Server memvalidasi token CSRF, kelengkapan input, format dasar, serta memeriksa batas laju (*rate limit*) percobaan gagal (`API-AUTH-10`, ambang **[TBD]**). | [ASUMSI] / **[TBD]** (`OQ-013`) |
| 5 | Server ↔ MySQL | — | Server mencari rekaman akun di tabel `PENGGUNA` berdasarkan identitas, lalu mengambil *hash* sandi, peran (`PERAN`), dan status aktif. | [ASUMSI] (`sequence-01-login`) |
| 6 | Server | — | Server memverifikasi sandi terhadap *hash* (`password_verify()`, `API-AUTH-03`) dan memeriksa apakah akun berstatus **aktif** (`API-AUTH-07`). | [ASUMSI] hashing; [TERKONFIRMASI] status aktif/nonaktif (PDF §8) |
| 7 | Server ↔ MySQL | — | Jika valid dan aktif: server meregenerasi ID sesi (`API-AUTH-04`), menyimpan identitas pengguna & role di sesi server dengan *cookie* aman (`HttpOnly`, `Secure`, `SameSite`), serta mencatat aktivitas login ke `AUDIT_LOG` (`FR-AUD-001`). | [ASUMSI] sesi aman; [TERKONFIRMASI] catat aktivitas (PDF §6.1) |
| 8 | Server → Browser | — | Server mengarahkan (*redirect*) pengguna ke Dashboard sesuai role (`FR-DASH-004`): Admin → Dashboard Admin, Petugas → Dashboard Petugas, Viewer → Dashboard Viewer baca-saja (atau ke URL tujuan awal bila berwenang). Jika akun baru direset sandinya, arahkan ke formulir wajib ganti sandi (**[USULAN]** `OQ-013`). | [TERKONFIRMASI] dashboard per role (PDF §6, §7); wajib ganti sandi **[USULAN]** |
| 9 | Pengguna ↔ Server | Menggunakan halaman dan fitur sistem (Peta, Infrastruktur, Laporan, Pengguna, Konfigurasi). | Pada **setiap** permintaan halaman atau endpoint API (`EP-AUTH-05`), server memeriksa secara berurutan: (1) sesi masih valid dan belum kedaluwarsa, (2) status akun masih aktif, (3) peran dan cakupan objek berhak atas sumber daya tersebut (*deny by default*). | [TERKONFIRMASI] batasan peran (PDF §1, §9); mekanisme tiap permintaan **[ASUMSI]** |
| 10 | Pengguna → Server | Memilih tombol **Logout** pada navigasi (`EP-AUTH-03`). | Server memvalidasi token CSRF, mencatat aktivitas logout ke `AUDIT_LOG`, menghancurkan data sesi di server, menghapus *cookie* sesi di browser, lalu mengarahkan pengguna kembali ke halaman Landing/Login. | [ASUMSI] (`FR-AUTH-003`) |

---

## 5. Titik Keputusan (Decision Points)

| ID | Kondisi Keputusan | Cabang **Ya** | Cabang **Tidak** | Status |
|---|---|---|---|---|
| DP-L01 | Apakah mode pemeliharaan (`FR-CFG-006`) sedang aktif? | Tampilkan halaman/pesan pemeliharaan; tahan akses/login non-Admin (jalur masuk Admin tetap tersedia **[TBD]** `OQ-033`). | Lanjutkan ke tampilan formulir Landing/Login normal. | [TERKONFIRMASI] fitur (PDF §8); detail **[TBD]** |
| DP-L02 | Apakah kebijakan Viewer mewajibkan login (`FR-AUTH-005`)? | Seluruh peran termasuk Viewer wajib login terlebih dahulu (rekomendasi MVP). | Pengunjung dapat langsung melihat Dashboard/Peta Viewer baca-saja dengan atribut minimum tanpa login. | **[TBD]** (`OQ-009`) |
| DP-L03 | Apakah input identitas & sandi lengkap serta berformat valid? | Kirim ke pemeriksaan kredensial di server. | Tampilkan pesan validasi per kolom di formulir tanpa memanggil pemeriksaan kredensial; pengguna memperbaiki input. | [ASUMSI] |
| DP-L04 | Apakah kredensial cocok dengan data di MySQL? | Lanjut ke pemeriksaan status aktif akun (`DP-L06`). | Catat percobaan gagal ke `AUDIT_LOG`, tampilkan pesan generik `KREDENSIAL_SALAH` (tidak membedakan akun tidak ada vs sandi salah), lalu cek `DP-L05`. | [ASUMSI] (`API-AUTH-09`) |
| DP-L05 | Apakah batas percobaan login gagal terlampaui? | Tahan login sementara (*cooldown*/kunci sementara, HTTP `429` `TERLALU_BANYAK_PERMINTAAN`). | Kembalikan ke formulir login agar pengguna dapat mencoba ulang. | **[TBD]** (`OQ-013`) |
| DP-L06 | Apakah akun berstatus aktif? | Buat & regenerasi sesi, muat role, catat login, lanjut ke `DP-L07`. | Tolak login (`403` `AKUN_NONAKTIF`) dengan pesan "Akun Anda dinonaktifkan, hubungi Admin" dan hentikan proses. | [TERKONFIRMASI] aktif/nonaktif (PDF §8) |
| DP-L07 | Apa role pengguna yang terautentikasi? | `Admin` → Dashboard Admin; `Petugas` → Dashboard Petugas; `Viewer` → Dashboard Viewer (baca-saja). | *(Tidak ada role lain — bila data role korup, tolak & catat galat server).* | [TERKONFIRMASI] 3 role (PDF §3, §6, §7) |
| DP-L08 | Pada setiap permintaan lanjutan: apakah sesi valid, akun aktif, & role berhak? | Proses permintaan dan kembalikan halaman/respons. | **Sesi kedaluwarsa / akun dinonaktifkan** → alihkan ke Login dengan pesan sesi berakhir (`401`); **Role tidak berhak** → tolak `403` `TIDAK_BERHAK` + catat ke audit log. | [ASUMSI] (`API-AZ-01`–`04`) |

---

## 6. Jalur Sukses (Happy Path)

1. Pengguna (mis. Admin atau Petugas) membuka halaman Landing/Login saat aplikasi beroperasi normal (mode pemeliharaan tidak aktif).
2. Pengguna memasukkan identitas terdaftar dan sandi yang benar, lalu menekan **Masuk**.
3. Server memvalidasi input, mencocokkan *hash* sandi, memastikan akun berstatus aktif, meregenerasi ID sesi, dan mencatat kejadian login di `AUDIT_LOG`.
4. Sistem mengarahkan pengguna ke Dashboard yang sesuai perannya (`Dashboard Admin`, `Dashboard Petugas`, atau `Dashboard Viewer`).
5. Selama sesi aktif, pengguna mengakses menu/fitur yang diizinkan oleh perannya dengan lancar.
6. Setelah selesai bekerja, pengguna menekan **Logout**; sesi dihancurkan di server, aktivitas dicatat di audit log, dan browser kembali ke halaman Landing/Login.

---

## 7. Jalur Gagal & Alternatif (Failure / Exception Paths)

| Kode | Skenario | Respons Sistem & Penanganan | Referensi API / OQ |
|---|---|---|---|
| FE-L01 | **Input kosong / format tidak valid** | Soroti kolom yang bermasalah dengan pesan validasi spesifik berbahasa Indonesia; fokus kembali ke formulir login. | `VALIDASI_GAGAL` (422) |
| FE-L02 | **Identitas tidak terdaftar atau sandi salah** | Tampilkan pesan generik *"Identitas atau kata sandi tidak sesuai"* (cegah enumerasi akun); catat percobaan gagal beserta IP/waktu ke `AUDIT_LOG`. | `KREDENSIAL_SALAH` (401), `API-AUTH-09` |
| FE-L03 | **Percobaan gagal melebihi ambang batas** | Tahan percobaan login sementara untuk akun/IP tersebut dan tampilkan pesan tunggu; ambang jumlah & durasi tahan **[TBD]**. | `TERLALU_BANYAK_PERMINTAAN` (429), `OQ-013` |
| FE-L04 | **Akun berstatus nonaktif** | Tolak login, jangan buat sesi, tampilkan pesan bahwa akun dinonaktifkan dan sarankan menghubungi Admin. | `AKUN_NONAKTIF` (403), `FR-USR-004` |
| FE-L05 | **Mode pemeliharaan aktif** | Tampilkan pesan pemberitahuan pemeliharaan (dari konfigurasi `FR-CFG-006`) dengan status HTTP `503`; pengguna non-Admin tidak dapat masuk hingga Admin menonaktifkan mode tersebut. | `LAYANAN_PEMELIHARAAN` (503), `OQ-033` |
| FE-L06 | **Sesi kedaluwarsa (*idle/absolute timeout*) atau akun dinonaktifkan di tengah sesi** | Permintaan ditolak (`401`), sesi dibersihkan, pengguna diarahkan ke halaman Login dengan pemberitahuan *"Sesi Anda telah berakhir, silakan masuk kembali"*. | `TIDAK_TERAUTENTIKASI` (401), `API-AUTH-05`/`07` |
| FE-L07 | **Akses langsung URL/endpoint di luar wewenang role** | Server menolak dengan halaman/respons **403 Akses Ditolak** (`TIDAK_BERHAK`), tidak membocorkan data, dan mencatat percobaan pelanggaran akses ke `AUDIT_LOG`. | `TIDAK_BERHAK` (403), `API-AZ-03`/`04` |
| FE-L08 | **Token CSRF tidak valid / halaman login dibiarkan terlalu lama** | Tolak permintaan (`403` `TOKEN_TIDAK_VALID`) dan minta pengguna memuat ulang halaman login sebelum mencoba kembali. | `TOKEN_TIDAK_VALID` (403) |
| FE-L09 | **Akses Viewer tanpa login (jalur alternatif jika PLN mengizinkan)** | Apabila PLN menetapkan akses publik untuk Viewer (`OQ-009`), pengunjung dapat langsung menuju Peta/Dashboard baca-saja tanpa melewati langkah 3–7, namun tetap terbatas pada atribut yang diizinkan (`FR-VAL-006`). | `EP-AUTH-06`, `OQ-009` **[TBD]** |

---

## 8. Kondisi Keluar (Exit Conditions)

- **Sukses Masuk:** Sesi terautentikasi aktif di server, peran termuat, kejadian login tercatat di `AUDIT_LOG`, dan pengguna berada di Dashboard sesuai perannya.
- **Sukses Keluar (Logout):** Sesi dihancurkan di server, *cookie* sesi terhapus, kejadian logout tercatat di `AUDIT_LOG`, dan browser berada di halaman Landing/Login.
- **Gagal / Tertahan:** Tidak ada sesi aktif yang dibuat (atau sesi lama dihapus), pengguna berada di halaman Login / halaman Pemeliharaan / halaman 403 dengan pesan yang jelas, dan kejadian keamanan tercatat di `AUDIT_LOG`.

---

## 9. Diagram Terkait

### 9.1 Flowchart Login & Penegakan RBAC
Lihat dokumentasi sumber diagram: [fc-01-login-rbac.md](../11-diagrams/flowchart/fc-01-login-rbac.md)

![Flowchart Login dan Otorisasi RBAC](../11-diagrams/flowchart/fc-01-login-rbac.png)

### 9.2 Sequence Diagram Login
Lihat dokumentasi sumber diagram: [sequence-01-login.md](../11-diagrams/uml-lain/sequence-01-login.md)

![Sequence Diagram Login](../11-diagrams/uml-lain/sequence-01-login.png)

---

## 10. Referensi FR & Open Questions

### Persyaratan Fungsional Terkait
- `FR-AUTH-001` (Halaman Landing), `FR-AUTH-002` (Login pengguna internal), `FR-AUTH-003` (Logout & manajemen sesi), `FR-AUTH-004` (Otorisasi berbasis role / RBAC), `FR-AUTH-005` (Kebijakan akses Viewer — **[TBD]**) → [FR-AUTH-autentikasi.md](../04-functional-requirements/FR-AUTH-autentikasi.md)
- `FR-DASH-001`–`004` (Dashboard Admin, Petugas, Viewer & routing per role) → [FR-DASH-dashboard.md](../04-functional-requirements/FR-DASH-dashboard.md)
- `FR-CFG-006` (Pesan pemberitahuan & mode pemeliharaan), `FR-USR-004` (Aktif/nonaktif akun), `FR-AUD-001` (Pencatatan aktivitas)

### Pertanyaan Terbuka (*Open Questions*)
| ID OQ | Topik Terkait Alur Ini | Dampak |
|---|---|---|
| [OQ-009](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan login Viewer (wajib login vs akses baca publik) | Menentukan aktif/tidaknya jalur alternatif `FE-L09` dan `DP-L02`. |
| [OQ-013](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan sandi, batas gagal login, *timeout* sesi, ubah sandi mandiri, & MFA/SSO | Menetapkan ambang `DP-L05`, `FE-L03`, `FE-L06`, serta langkah wajib ganti sandi. |
| [OQ-020](../10-open-questions-glosarium/01-open-questions.md) | Kebijakan pendaftaran akun (khusus Admin vs integrasi direktori PLN) | Menegaskan tidak adanya pendaftaran mandiri pada halaman Landing/Login. |
| [OQ-033](../10-open-questions-glosarium/01-open-questions.md) | Perilaku mode pemeliharaan terhadap akun Admin | Menentukan bagaimana Admin tetap bisa masuk untuk mematikan mode pemeliharaan (`DP-L01`). |
