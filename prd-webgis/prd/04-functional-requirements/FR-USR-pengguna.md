# FR-USR — Manajemen Pengguna dan Penugasan

> Modul: **FR-USR** · Sumber utama: [PDF §3.1 (Admin), §5 (Halaman Pengguna), §8 (Kelompok Pengguna), §9 (Hak Akses & Batasan Role)](../00-analisis/sumber-konsep-pdf.txt) · Prefiks aturan bisnis: **BR-8xx**
>
> Konvensi kontrak, katalog FR, dan entitas: [03-arsitektur-prd.md](../00-analisis/03-arsitektur-prd.md) · Matriks hak akses: [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) · Aturan RBAC: [03-rbac-rules.md](../02-roles-permissions/03-rbac-rules.md)
>
> Label status informasi: **[TERKONFIRMASI]** tertulis di PDF sebagai keputusan · **[USULAN]** rancangan awal/usulan PDF · **[ASUMSI]** inferensi penulis PRD (wajib divalidasi) · **[TBD]** belum ditentukan (disertai alasan & rekomendasi).

---

## 1. Ringkasan Modul

Modul **Manajemen Pengguna (FR-USR)** menyediakan halaman **Pengguna** (PDF §5: *"Pengelolaan akun dan role oleh Admin"*) untuk mengelola seluruh akun internal ACEH POWER MAP di lingkungan PT PLN (Persero) UID Aceh. PDF §3.1 menegaskan kewenangan Admin untuk *"Mengelola akun pengguna serta menetapkan role"*, dan PDF §8 (kelompok *Pengguna*) merinci pengaturan yang dapat dipertimbangkan: *"Aktif/nonaktif akun, reset sandi, dan penetapan role"*.

Selain pengelolaan siklus hidup akun (`FR-USR-001` s.d. `FR-USR-005`), modul ini mencakup rancangan penetapan penugasan Petugas (`FR-USR-006`, **[TBD]**) untuk menindaklanjuti kualifikator *"sesuai penugasan"* / *"Ya, sesuai tugas"* pada PDF §3.2 dan §9. Modul ini **eksklusif bagi Admin**; Petugas dan Viewer tidak memiliki akses baca maupun tulis atas data akun pengguna lain. Seluruh perubahan pada modul ini dicatat pada `AUDIT_LOG` (`FR-AUD-001`) dan dikelola melalui entitas konseptual `PENGGUNA`, `PERAN`, dan `PENUGASAN_PETUGAS` (**[TBD]**).

---

## 2. Tujuan

| Kode | Tujuan | Label & Sumber |
|---|---|---|
| T-USR-1 | Memastikan hanya pengguna internal yang memiliki akun sah dari Admin yang dapat mengakses ACEH POWER MAP (tanpa registrasi mandiri publik). | [TERKONFIRMASI] akun oleh Admin (PDF §3.1, §5); tanpa swadaftar [ASUMSI] |
| T-USR-2 | Menetapkan tepat satu role (`Admin`, `Petugas`, atau `Viewer`) bagi setiap akun guna menegakkan pemisahan kewenangan. | Tiga role [TERKONFIRMASI] (PDF §3); satu role/akun [ASUMSI] |
| T-USR-3 | Mengendalikan siklus hidup akses melalui aktivasi/penonaktifan akun dan reset sandi tanpa menghapus rekam jejak audit. | [TERKONFIRMASI] aktif/nonaktif & reset sandi (PDF §8); tanpa hapus permanen [USULAN] |
| T-USR-4 | Menjaga keberlangsungan administrasi sistem dengan mencegah penonaktifan/penurunan role akun Admin sendiri atau Admin aktif terakhir. | [ASUMSI] (BR-810) |
| T-USR-5 | Menyediakan titik desain bagi pembatasan cakupan *"sesuai penugasan"* Petugas sembari menunggu keputusan final pihak PLN. | [TBD] (PDF §3.2, §9) |

---

## 3. Daftar FR

| ID | Nama | Prioritas | Sumber PDF | Ringkasan |
|---|---|---|---|---|
| FR-USR-001 | Daftar & pencarian pengguna | P0 | §3.1, §5, §9 | Menampilkan tabel seluruh akun, pencarian, filter role/status, dan paginasi khusus Admin |
| FR-USR-002 | Tambah akun pengguna | P0 | §3.1, §5, §8 | Pembuatan akun internal baru, penetapan role, dan sandi awal ter-hash |
| FR-USR-003 | Ubah akun & penetapan role | P0 | §3.1, §5, §8 | Pembaruan data profil akun dan perubahan role dengan proteksi Admin aktif terakhir |
| FR-USR-004 | Aktif/nonaktif akun | P0 | §8, §9 | Mengaktifkan atau menonaktifkan akun (pengganti hapus permanen) dan menghentikan sesi aktif |
| FR-USR-005 | Reset sandi oleh Admin | P0 | §8 | Menyetel ulang sandi pengguna oleh Admin dengan audit dan invalidasi sesi aktif |
| FR-USR-006 | Penetapan penugasan Petugas | P1 (TBD) | §3.2, §9 | Pengaturan cakupan kerja (*"sesuai tugas"*) bagi akun ber-role Petugas |

---

## 4. Tabel Hak Akses Modul

Mengacu 100% pada [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) §3.8 dan PDF §9 (*Kelola pengguna: Admin = Ya, Petugas = Tidak, Viewer = Tidak*):

| Fitur / Aksi | Admin | Petugas | Viewer | Label & Catatan |
|---|---|---|---|---|
| Lihat daftar, cari, filter pengguna (`FR-USR-001`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §3.1, §5, §9; server menolak 403 untuk non-Admin |
| Tambah akun baru (`FR-USR-002`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §3.1, §5, §9 |
| Ubah data akun & tetapkan role (`FR-USR-003`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §3.1, §8; dilarang menurunkan role akun sendiri / Admin aktif terakhir (BR-810) [ASUMSI] |
| Aktif/nonaktifkan akun (`FR-USR-004`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8; dilarang menonaktifkan akun sendiri / Admin aktif terakhir (BR-810) [ASUMSI] |
| Reset sandi pengguna (`FR-USR-005`) | Ya | Tidak | Tidak | [TERKONFIRMASI] PDF §8; mekanisme pengiriman & ubah sandi mandiri [TBD] |
| Tetapkan penugasan Petugas (`FR-USR-006`) | Ya | Tidak | Tidak | [TBD] (PDF §3.2, §9); hanya berlaku pada akun ber-role Petugas |
| Hapus permanen akun | Tidak | Tidak | Tidak | [USULAN] Akun hanya dinonaktifkan untuk menjaga integritas `AUDIT_LOG` (BR-806) |

---

## 5. Aturan Bisnis Modul (BR-8xx)

| ID | Aturan | Label | Sumber |
|---|---|---|---|
| BR-801 | Hanya peran **Admin** yang berwenang mengakses dan mengelola modul Pengguna; permintaan dari Petugas, Viewer, atau anonim ditolak di sisi server (`403`/`401`). | [TERKONFIRMASI] | PDF §3.1, §5, §9 |
| BR-802 | Sistem hanya mengenal tiga peran (`Admin`, `Petugas`, `Viewer`). Setiap akun pengguna terautentikasi wajib memiliki **tepat satu** peran aktif. | 3 peran [TERKONFIRMASI]; tepat satu peran [ASUMSI] | PDF §3; `01-roles.md` |
| BR-803 | Seluruh akun pengguna internal dibuat oleh Admin; tidak tersedia fitur registrasi mandiri (*self-registration*) oleh pengguna publik. | Akun oleh Admin [TERKONFIRMASI]; tanpa swadaftar [ASUMSI] | PDF §3.1, §5 |
| BR-804 | Identitas login (`identitas_login`) wajib unik secara global di seluruh tabel `PENGGUNA` (termasuk akun berstatus nonaktif) dan dibandingkan tanpa membedakan huruf besar/kecil (*case-insensitive*) [ASUMSI]. Format resmi identitas login (username, email korporat, atau NIP PLN) = **[TBD]**. | [ASUMSI] & [TBD] | — |
| BR-805 | Sandi pengguna tidak pernah disimpan atau ditampilkan dalam teks asli (*plaintext*); wajib disimpan dalam bentuk *hash* satu arah ber-*salt* (rekomendasi: `password_hash()` PHP). Kebijakan panjang minimum, kompleksitas, dan masa berlaku sandi = **[TBD]**. | [ASUMSI] & [TBD] | — |
| BR-806 | Akun pengguna **tidak dapat dihapus permanen** melalui antarmuka aplikasi; penghentian akses dilakukan dengan mengubah status menjadi nonaktif (`aktif = false`) agar referensi pelaku pada `AUDIT_LOG` dan riwayat pembaruan aset tetap utuh. | [USULAN] / [ASUMSI] | `02-permission-matrix.md` §3.8 |
| BR-807 | Saat akun dinonaktifkan, pengguna tidak dapat login kembali dan seluruh sesi aktif akun tersebut segera diakhiri pada permintaan server berikutnya (BR-104). | Aktif/nonaktif [TERKONFIRMASI]; perilaku sesi [ASUMSI] | PDF §8 |
| BR-808 | Saat role pengguna diubah oleh Admin, hak akses baru berlaku efektif pada permintaan berikutnya melalui verifikasi ulang role di basis data (atau memaksa login ulang — keputusan final **[TBD]**; rekomendasi: berlaku segera via verifikasi DB per permintaan + regenerasi/invalidasi sesi saat penurunan kewenangan). | [ASUMSI] / [TBD] | `01-api-requirements.md` API-AZ-05 |
| BR-809 | Mekanisme penyampaian sandi awal (`FR-USR-002`) dan hasil reset sandi (`FR-USR-005`) — apakah sandi sementara sekali tampil kepada Admin untuk diserahkan langsung atau tautan reset via email/kanal internal — serta kewajiban ganti sandi mandiri saat login pertama = **[TBD]** (PDF tidak menyebut integrasi server email). Rekomendasi: sandi sementara sekali tampil (tidak dapat dilihat lagi setelah dialog ditutup) + penanda wajib ganti sandi saat login berikutnya. | [TBD] | PDF §8 |
| BR-810 | Admin **tidak dapat** menonaktifkan akun dirinya sendiri maupun menurunkan role dirinya sendiri; sistem wajib menjaga agar selalu terdapat **minimal 1 (satu) akun Admin berstatus aktif** setiap saat guna mencegah terkuncinya sistem. | [ASUMSI] | `01-roles.md` §2.4; `02-permission-matrix.md` §3.8 |
| BR-811 | Dimensi cakupan penugasan Petugas (*"sesuai tugas"*) belum ditetapkan oleh PDF (**[TBD]**). Opsi: (a) kelompok infrastruktur, (b) kabupaten/kota, (c) gabungan a+b, (d) per objek. Rekomendasi: model `PENUGASAN_PETUGAS` berbasis gabungan (c) dilengkapi **saklar pembatasan penugasan** (nilai bawaan MVP: nonaktif sehingga Petugas dapat mengelola ketiga kelompok infrastruktur di Aceh **[ASUMSI]**; bila diaktifkan, Petugas tanpa penugasan berlaku *default-deny*). | [TBD] | PDF §3.2, §9; `02-permission-matrix.md` §4.2 |
| BR-812 | Setiap aksi tambah, ubah, penetapan role, aktif/nonaktif, reset sandi, dan ubah penugasan Petugas wajib dicatat secara atomik di `AUDIT_LOG` (`FR-AUD-001`) tanpa pernah mencatat nilai sandi. | Aktivitas dicatat [TERKONFIRMASI]; detail [ASUMSI] | PDF §6.1 |

> **Ringkasan TBD modul:** BR-804 (jenis identitas login: rekomendasi *username* unik karena PDF tidak menyebut email), BR-805 (kebijakan sandi: tetapkan bersama PLN sebelum UAT), BR-809 (mekanisme reset & ubah sandi mandiri: rekomendasi sandi sementara sekali tampil + wajib ganti sandi), BR-811 (dimensi *"sesuai tugas"*: rekomendasi model kelompok infrastruktur × kabupaten/kota + saklar).

---

## FR-USR-001 — Daftar & Pencarian Pengguna

- **Feature ID:** FR-USR-001
- **Nama:** Daftar & pencarian pengguna
- **Deskripsi:** Menyediakan tampilan daftar seluruh akun pengguna terdaftar pada halaman **Pengguna** beserta kemampuan pencarian kata kunci, penyaringan berdasarkan role dan status aktif/nonaktif, pengurutan, dan paginasi agar Admin dapat memantau dan menemukan akun dengan cepat.
- **Tujuan bisnis:** Memudahkan Admin mengawasi siapa saja pengguna internal yang memiliki akses ke sistem dan memastikan akun nonaktif atau peran yang keliru dapat segera ditindaklanjuti (PDF §3.1, §5).
- **Peran pengguna:** Admin (eksklusif).
- **Prasyarat:** Admin telah login dengan sesi valid dan akun berstatus aktif (`FR-AUTH-002`, `FR-AUTH-004`).
- **Pemicu:** Admin memilih menu **Pengguna** dari bilah navigasi atau kartu/akses cepat Dashboard Admin (`FR-DASH-001`), atau mengubah kata kunci pencarian/filter/halaman pada daftar pengguna.
- **Alur utama:**
  1. Admin membuka halaman **Pengguna**.
  2. Sistem memverifikasi sesi dan role Admin di sisi server (BR-801).
  3. Sistem mengambil daftar pengguna dari entitas `PENGGUNA` yang digabung dengan `PERAN` (tanpa mengambil/mengirim kolom `sandi_hash`) dengan paginasi bawaan.
  4. Sistem menampilkan tabel berisi nama, identitas login, role (`Admin`/`Petugas`/`Viewer`), status (`Aktif`/`Nonaktif`), tanggal dibuat, serta tombol aksi yang diizinkan (ubah, aktif/nonaktif, reset sandi, dan penugasan untuk akun Petugas).
  5. Admin memasukkan kata kunci pencarian (nama atau identitas login) dan/atau memilih filter role/status serta urutan kolom.
  6. Sistem memvalidasi parameter kueri di server, menjalankan pencarian/penyaringan, dan memperbarui tabel beserta jumlah total hasil.
- **Alur alternatif:**
  - A1: Pengguna ber-role Petugas atau Viewer membuka URL halaman Pengguna langsung → server menolak dengan HTTP `403` dan mencatat percobaan akses tak sah di `AUDIT_LOG` (`FR-AUD-001`).
  - A2: Pencarian/filter tidak menghasilkan kecocokan → tampilkan *empty state* pencarian dengan tombol **Reset filter**.
  - A3: Admin memilih baris akun dirinya sendiri → tombol **Nonaktifkan** pada baris tersebut dinonaktifkan/disembunyikan dengan keterangan proteksi akun sendiri (BR-810).
- **Perilaku sistem:** Pengurutan dan pencarian dilakukan di sisi server dengan *prepared statement* (mencegah *SQL injection*) [ASUMSI]; output di-*escape* terhadap XSS [ASUMSI]; ukuran halaman default dan maksimum = **[TBD]** (rekomendasi: default 20, maksimum 100 baris per halaman **[ASUMSI]**); kolom `sandi_hash` tidak pernah dikirim ke respons HTML/JSON (BR-805).
- **Input:** Kata kunci pencarian `q` (opsional), filter `peran` (`Admin`/`Petugas`/`Viewer`/semua), filter `status` (`aktif`/`nonaktif`/semua), parameter `urut_kolom` (dari daftar putih kolom sah), `arah_urut` (`asc`/`desc`), `halaman`, `ukuran_halaman`.
- **Output:** Tabel daftar pengguna terpaginasi, indikator jumlah total pengguna & jumlah hasil filter, serta kontrol aksi per baris.
- **Aturan validasi:** Nilai filter `peran` hanya boleh salah satu dari tiga role resmi atau kosong; `status` hanya `aktif`/`nonaktif`/kosong; `halaman` dan `ukuran_halaman` berupa bilangan bulat positif dalam batas yang ditetapkan; `urut_kolom` dibatasi pada daftar putih kolom yang diizinkan; panjang kata kunci pencarian dibatasi [TBD].
- **Aturan bisnis:** BR-801, BR-802, BR-805, BR-810.
- **Penanganan error:** Parameter filter/halaman tidak valid → fallback ke nilai bawaan atau tampilkan pesan validasi ringan tanpa galat 500; kegagalan kueri basis data → pesan umum *"Gagal memuat daftar pengguna, silakan coba lagi"* dengan tombol muat ulang dan catat ke log server.
- **Empty state:** Jika filter tidak menemukan kecocokan → pesan *"Tidak ada pengguna yang sesuai dengan pencarian/filter"* beserta tombol **Atur Ulang Filter**. (Daftar seluruh pengguna tidak mungkin benar-benar kosong karena minimal 1 Admin aktif sedang login, BR-810.)
- **Loading state:** Menampilkan indikator pemuatan (*spinner*/*skeleton* baris tabel) saat data diambil/disaring dan menonaktifkan sementara kontrol paginasi agar tidak terjadi permintaan tumpang tindih.
- **Success state:** Tabel pengguna tampil lengkap, akurat, responsif (Bootstrap 5.3), tanpa data kredensial, dan jumlah total hasil sesuai kriteria aktif.
- **Failure state:** Area tabel menampilkan pesan kegagalan ramah pengguna beserta tombol **Coba Lagi** tanpa membocorkan detail SQL/stack trace.
- **Edge case:** (a) Kata kunci berisi karakter khusus SQL (`%`, `_`, `'`, `"`) atau tag HTML → diperlakukan sebagai teks biasa tanpa error/XSS; (b) nomor halaman melebihi total halaman (mis. via manipulasi URL) → diarahkan ke halaman terakhir yang valid atau *empty state* aman; (c) dua Admin mengakses daftar saat satu Admin menambah akun → data terbaru muncul saat muat ulang/pindah halaman; (d) nama pengguna sangat panjang → terpotong rapi (*text wrap*/elipsis) tanpa merusak tata letak responsif.
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-USR-002, FR-USR-003, FR-USR-004, FR-USR-005, FR-USR-006, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §3.1, §5 (*Pengguna*), §9
- **Diagram terkait:** [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [ia-01-navigasi](../11-diagrams/ia/ia-01-navigasi.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin login dan membuka halaman Pengguna, **When** halaman dimuat, **Then** sistem menampilkan tabel seluruh akun (nama, identitas login, role, status) dengan paginasi dan tanpa menyertakan nilai sandi atau *hash* sandi pada HTML maupun respons JSON.
  2. **Given** terdapat akun dengan berbagai role dan status, **When** Admin memfilter role = `Petugas` dan status = `Aktif` serta memasukkan kata kunci nama tertentu, **Then** sistem hanya menampilkan akun Petugas aktif yang namanya/identitas loginnya cocok dengan kata kunci tersebut.
  3. **Given** Admin memasukkan filter yang tidak cocok dengan akun mana pun, **When** permintaan diproses, **Then** sistem menampilkan *empty state* yang informatif beserta tombol atur ulang filter.
  4. **Given** pengguna ber-role Petugas atau Viewer mengakses URL atau endpoint daftar pengguna secara langsung, **When** server memproses permintaan, **Then** server menolak dengan HTTP `403`, tidak mengembalikan data pengguna, dan mencatat kejadian di audit log.

---

## FR-USR-002 — Tambah Akun Pengguna

- **Feature ID:** FR-USR-002
- **Nama:** Tambah akun pengguna
- **Deskripsi:** Memungkinkan Admin mendaftarkan akun pengguna internal baru, menentukan identitas login unik, menetapkan tepat satu role (`Admin`, `Petugas`, atau `Viewer`), menyetel sandi awal yang disimpan dalam bentuk *hash*, serta mengaktifkan akun.
- **Tujuan bisnis:** Menyediakan akses terkontrol bagi personil PT PLN (Persero) UID Aceh sesuai perannya tanpa membuka registrasi publik (PDF §3.1, §5).
- **Peran pengguna:** Admin (eksklusif).
- **Prasyarat:** Admin telah login dengan sesi valid; daftar peran resmi (`Admin`, `Petugas`, `Viewer`) tersedia pada entitas `PERAN`.
- **Pemicu:** Admin menekan tombol **Tambah Pengguna** pada halaman Pengguna (`FR-USR-001`) dan mengirim formulir pembuatan akun.
- **Alur utama:**
  1. Admin menekan tombol **Tambah Pengguna**.
  2. Sistem menampilkan formulir tambah pengguna dengan token CSRF valid.
  3. Admin mengisi nama lengkap, identitas login unik, pilihan role (`Admin`, `Petugas`, atau `Viewer`), status awal (default: `Aktif`), dan sandi awal + konfirmasi sandi (atau memilih pembuatan sandi otomatis bila opsi disediakan **[TBD]**).
  4. Admin menekan **Simpan**.
  5. Sistem memverifikasi sesi Admin, token CSRF, kelengkapan input, format identitas login, keunikan `identitas_login` di basis data, keabsahan role, dan kepatuhan kebijakan sandi (BR-802, BR-804, BR-805).
  6. Dalam satu transaksi MySQL, sistem meng-*hash* sandi dengan algoritma satu arah ber-*salt*, menyimpan rekaman baru ke `PENGGUNA`, dan mencatat peristiwa pembuatan akun ke `AUDIT_LOG` (pelaku Admin, target akun baru, role yang ditetapkan, waktu — tanpa sandi) (BR-812).
  7. Sistem menampilkan notifikasi sukses (dan bila sandi sementara dibuat otomatis, menampilkan sandi tersebut tepat sekali untuk disalin Admin **[TBD]**, BR-809) serta memperbarui daftar pengguna.
- **Alur alternatif:**
  - A1: `identitas_login` sudah digunakan oleh akun lain (aktif maupun nonaktif) → tolak dengan error validasi per kolom (*"Identitas login sudah digunakan"*), simpanan dibatalkan, input non-sandi tetap dipertahankan.
  - A2: Admin memilih role `Petugas` dan fitur penugasan aktif (`FR-USR-006`, **[TBD]**) → setelah simpan, sistem menawarkan tautan langsung untuk menetapkan cakupan penugasan Petugas.
  - A3: Admin menekan **Batal** → formulir ditutup tanpa menyimpan data.
- **Perilaku sistem:** Seluruh validasi dijalankan di server; tombol Simpan dinonaktifkan saat pengiriman dengan token idempotensi untuk mencegah pembuatan akun ganda akibat klik berulang (`API-ID-01`); penyimpanan `PENGGUNA` dan `AUDIT_LOG` bersifat atomik (jika audit gagal, pembuatan akun dibatalkan); sandi tidak pernah tertulis di log aplikasi, audit log, maupun respons GET berikutnya.
- **Input:** `nama` (teks wajib), `identitas_login` (teks wajib unik; jenis username/email/NIP **[TBD]**), `peran_id` (wajib: `Admin`/`Petugas`/`Viewer`), `sandi_awal` & `konfirmasi_sandi` (atau opsi *generate* otomatis **[TBD]**), `aktif` (boolean, default `true`), `csrf_token`.
- **Output:** Rekaman akun baru di `PENGGUNA`, entri `AUDIT_LOG`, notifikasi sukses, dan pembaruan daftar pengguna.
- **Aturan validasi:** `nama` wajib diisi (panjang min/maks **[TBD]**); `identitas_login` wajib diisi, tanpa spasi/karakter kontrol, di-*trim*, unik secara *case-insensitive*; `peran_id` wajib merujuk tepat satu peran sah; `sandi_awal` wajib memenuhi kebijakan sandi (**[TBD]**, rekomendasi minimal 8–12 karakter dengan kombinasi huruf & angka **[ASUMSI]**) dan cocok dengan `konfirmasi_sandi`; token CSRF valid.
- **Aturan bisnis:** BR-801, BR-802, BR-803, BR-804, BR-805, BR-809, BR-812.
- **Penanganan error:** Input tidak lengkap/tidak valid → HTTP `422` (`VALIDASI_GAGAL`) menampilkan semua kesalahan per kolom dan mengosongkan kolom sandi; identitas duplikat → HTTP `422`/`409` pesan spesifik pada kolom identitas; token CSRF kedaluwarsa → HTTP `403` (`TOKEN_TIDAK_VALID`) minta muat ulang formulir; kegagalan transaksi DB → rollback penuh dan tampilkan pesan umum tanpa detail teknis.
- **Empty state:** Formulir kosong awal dengan fokus pada kolom Nama, pilihan role belum dipilih (memaksa pilihan sadar oleh Admin), dan status awal default `Aktif`.
- **Loading state:** Tombol **Simpan** dinonaktifkan dengan indikator proses selama permintaan berlangsung.
- **Success state:** Pesan konfirmasi *"Akun pengguna berhasil dibuat"* tampil; akun baru muncul pada daftar `FR-USR-001` dan dapat langsung digunakan login (`FR-AUTH-002`) bila statusnya `Aktif`.
- **Failure state:** Formulir tetap terbuka dengan sorotan merah dan pesan error per kolom; kolom sandi dikosongkan demi keamanan; tidak ada rekaman parsial di basis data.
- **Edge case:** (a) Dua Admin secara bersamaan mendaftarkan `identitas_login` yang sama → *unique constraint* MySQL menangkap duplikasi pada permintaan kedua dan mengembalikan pesan validasi yang ramah; (b) `identitas_login` hanya berbeda huruf besar/kecil (mis. `Budi` vs `budi`) → ditolak sebagai duplikat (BR-804); (c) Admin menekan Simpan dua kali dengan cepat → hanya satu akun terbentuk berkat proteksi idempotensi; (d) pembuatan akun berstatus awal `Nonaktif` → akun tersimpan tetapi tidak dapat login sampai diaktifkan (`FR-USR-004`).
- **Dependensi:** FR-AUTH-002, FR-AUTH-004, FR-USR-001, FR-USR-006 (TBD), FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §3.1, §5, §8
- **Diagram terkait:** [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [erd-01-utama](../11-diagrams/erd/erd-01-utama.md)
- **Kriteria Penerimaan:**
  1. **Given** Admin mengisi nama, identitas login unik, role `Petugas`, dan sandi valid, **When** Admin menekan Simpan, **Then** akun tersimpan dengan sandi ter-hash (bukan plaintext), akun baru dapat login sebagai Petugas, dan peristiwa pembuatan akun tercatat di `AUDIT_LOG` tanpa menyertakan sandi.
  2. **Given** identitas login `petugas01` sudah terdaftar (baik aktif maupun nonaktif), **When** Admin mencoba menambah akun baru dengan identitas `PETUGAS01`, **Then** server menolak penyimpanan dengan pesan validasi identitas sudah digunakan dan tidak ada duplikasi akun.
  3. **Given** Admin mengirim formulir dengan kolom wajib kosong atau konfirmasi sandi tidak cocok, **When** divalidasi server, **Then** sistem menampilkan seluruh pesan kesalahan per kolom secara bersamaan tanpa menyimpan data.
  4. **Given** pengguna non-Admin mengirim permintaan langsung ke endpoint tambah akun, **When** server memproses permintaan, **Then** server menolak dengan HTTP `403` dan mencatat percobaan tak sah di audit log.

---

## FR-USR-003 — Ubah Akun & Penetapan Role

- **Feature ID:** FR-USR-003
- **Nama:** Ubah akun & penetapan role
- **Deskripsi:** Memungkinkan Admin memperbarui informasi dasar akun pengguna (nama dan identitas login bila diizinkan) serta mengubah penetapan role pengguna di antara tiga peran resmi (`Admin`, `Petugas`, `Viewer`), dengan proteksi agar Admin tidak menurunkan role dirinya sendiri maupun role Admin aktif terakhir.
- **Tujuan bisnis:** Menyesuaikan kewenangan akses secara dinamis saat terjadi mutasi jabatan, perubahan tanggung jawab, atau koreksi data pengguna internal (PDF §3.1, §8).
- **Peran pengguna:** Admin (eksklusif).
- **Prasyarat:** Admin telah login; akun target terdaftar di `PENGGUNA`.
- **Pemicu:** Admin memilih aksi **Ubah** pada baris akun di daftar pengguna (`FR-USR-001`) dan menyimpan perubahan.
- **Alur utama:**
  1. Admin memilih tombol **Ubah** pada salah satu pengguna di daftar pengguna.
  2. Sistem memuat data akun terkini (nama, identitas login, role saat ini, penanda versi) ke formulir ubah — tanpa menampilkan kolom sandi.
  3. Admin memperbarui nama, identitas login (jika diubah), dan/atau memilih role baru (`Admin`, `Petugas`, atau `Viewer`).
  4. Admin menekan **Simpan**.
  5. Sistem memverifikasi sesi Admin, token CSRF, keunikan identitas login bila berubah, dan penanda versi untuk kontrol konkurensi optimistik (`API-RQ-06`) [ASUMSI].
  6. Jika role berubah, sistem memeriksa aturan proteksi BR-810: (a) apakah target adalah akun Admin sendiri yang sedang login dan role diturunkan dari `Admin`; (b) apakah target adalah satu-satunya akun `Admin` aktif tersisa.
  7. Jika lolos, dalam satu transaksi MySQL sistem memperbarui rekaman `PENGGUNA` dan mencatat perubahan di `AUDIT_LOG` (termasuk role lama → role baru) (BR-812).
  8. Jika pengguna target sedang memiliki sesi aktif, hak akses baru diberlakukan pada permintaan berikutnya (BR-808).
  9. Sistem menampilkan notifikasi sukses dan kembali ke daftar pengguna.
- **Alur alternatif:**
  - A1: Admin mencoba mengubah role akun dirinya sendiri dari `Admin` ke `Petugas`/`Viewer` → server menolak dengan pesan *"Anda tidak dapat menurunkan role akun Anda sendiri"* (BR-810).
  - A2: Target adalah satu-satunya akun `Admin` aktif yang tersisa dan role diturunkan → server menolak dengan pesan *"Sistem harus memiliki minimal satu Admin aktif"* (BR-810).
  - A3: Role berubah dari `Petugas` ke `Viewer` atau `Admin` → data penugasan pada `PENUGASAN_PETUGAS` (bila ada, `FR-USR-006`) diabaikan/dinonaktifkan agar tidak membingungkan bila kelak kembali menjadi Petugas [ASUMSI].
  - A4: Role berubah dari `Viewer` ke `Petugas` dan saklar penugasan aktif → sistem mengingatkan Admin untuk menetapkan penugasan Petugas (`FR-USR-006`).
  - A5: Penanda versi tidak cocok karena akun baru saja diubah Admin lain → server mengembalikan HTTP `409` (`KONFLIK_VERSI`) dan meminta Admin memuat ulang data terbaru.
- **Perilaku sistem:** Perubahan role dievaluasi secara atomik di server (termasuk penghitungan jumlah Admin aktif dalam transaksi/kunci baris untuk mencegah *race condition* dua Admin saling menurunkan role secara bersamaan [ASUMSI]); perubahan role tidak mengubah sandi pengguna; pengubahan identitas login (apakah diperbolehkan atau *read-only* setelah dibuat) = **[TBD]** (rekomendasi: diperbolehkan dengan pengecekan unik dan pencatatan audit karena referensi internal memakai `id` numerik **[ASUMSI]**).
- **Input:** `id` pengguna, `nama`, `identitas_login` (jika dapat diubah), `peran_id` baru, penanda versi objek, `csrf_token`.
- **Output:** Data akun dan role terbaru di `PENGGUNA`, entri `AUDIT_LOG` (mencatat role lama & baru), notifikasi sukses.
- **Aturan validasi:** `id` akun ada di basis data; `nama` wajib diisi; `identitas_login` unik (mengecualikan akun target sendiri); `peran_id` wajib salah satu dari tiga role resmi; aturan proteksi BR-810 terpenuhi; token CSRF & versi cocok.
- **Aturan bisnis:** BR-801, BR-802, BR-804, BR-808, BR-810, BR-812.
- **Penanganan error:** Pelanggaran BR-810 → HTTP `422`/`409` dengan pesan jelas tanpa mengubah data; identitas duplikat → HTTP `422` per kolom; akun tidak ditemukan → HTTP `404` (`TIDAK_DITEMUKAN`); konflik versi → HTTP `409` (`KONFLIK_VERSI`).
- **Empty state:** Tidak berlaku (formulir selalu terisi data akun yang sudah ada).
- **Loading state:** Indikator pemuatan saat mengambil data akun ke formulir dan saat mengirim perubahan (tombol Simpan dinonaktifkan).
- **Success state:** Notifikasi *"Perubahan akun dan role berhasil disimpan"* tampil; daftar pengguna menampilkan role terbaru.
- **Failure state:** Perubahan dibatalkan; formulir menampilkan pesan kesalahan spesifik tanpa memodifikasi basis data.
- **Edge case:** (a) Admin menyimpan tanpa mengubah nilai apa pun → operasi idempoten, tidak menimbulkan galat dan tidak perlu menulis log perubahan semu [ASUMSI]; (b) dua Admin secara serentak mencoba menurunkan role satu sama lain ketika hanya tersisa 2 Admin aktif → transaksi terkunci memastikan minimal 1 Admin aktif tetap bertahan (BR-810); (c) akun target berstatus `Nonaktif` diubah rolenya → perubahan role tetap tersimpan, status tetap `Nonaktif`; (d) pengguna target sedang membuka halaman formulir input saat rolenya diturunkan dari `Petugas` menjadi `Viewer` → saat ia menekan Simpan, server menolak dengan HTTP `403` (BR-808).
- **Dependensi:** FR-AUTH-004, FR-USR-001, FR-USR-004, FR-USR-006 (TBD), FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §3.1, §5, §8 (*penetapan role*), §9
- **Diagram terkait:** [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** akun target ber-role `Viewer`, **When** Admin mengubah rolenya menjadi `Petugas` dan menyimpan, **Then** role tersimpan sebagai `Petugas`, tercatat di `AUDIT_LOG` (lama: `Viewer`, baru: `Petugas`), dan pada permintaan berikutnya pengguna memperoleh hak akses Petugas.
  2. **Given** Admin membuka formulir ubah untuk akun dirinya sendiri, **When** Admin mencoba mengganti role menjadi `Petugas` atau `Viewer` (termasuk melalui manipulasi request langsung), **Then** server menolak perubahan dan role tetap `Admin`.
  3. **Given** hanya tersisa satu akun Admin berstatus aktif, **When** terdapat permintaan menurunkan role akun Admin tersebut, **Then** server menolak permintaan dengan pesan pelanggaran minimal satu Admin aktif.
  4. **Given** pengguna ber-role `Petugas` sedang login dan Admin mengubah rolenya menjadi `Viewer`, **When** pengguna tersebut mengirim permintaan simpan data infrastruktur, **Then** server menolak permintaan dengan HTTP `403` tanpa menunggu pengguna logout.

---

## FR-USR-004 — Aktif/Nonaktif Akun

- **Feature ID:** FR-USR-004
- **Nama:** Aktif/nonaktif akun
- **Deskripsi:** Memungkinkan Admin menonaktifkan akun pengguna yang tidak lagi berwenang (mis. pegawai mutasi/selesai tugas) serta mengaktifkan kembali akun yang sebelumnya dinonaktifkan, sebagai mekanisme penghentian akses tanpa menghapus akun permanen.
- **Tujuan bisnis:** Mencabut akses pengguna dengan cepat guna melindungi data infrastruktur sekaligus mempertahankan integritas riwayat aktivitas dan keterlacakan data (PDF §8, BR-806).
- **Peran pengguna:** Admin (eksklusif).
- **Prasyarat:** Admin telah login dengan sesi valid; akun target terdaftar di `PENGGUNA`.
- **Pemicu:** Admin menekan tombol **Nonaktifkan** atau **Aktifkan** pada baris akun di daftar pengguna (`FR-USR-001`) dan mengonfirmasi dialog.
- **Alur utama:**
  1. Admin memilih aksi **Nonaktifkan** (pada akun aktif) atau **Aktifkan** (pada akun nonaktif).
  2. Sistem menampilkan dialog konfirmasi yang menyebut nama, identitas login, dan dampak aksi (mis. sesi aktif pengguna akan segera berakhir saat dinonaktifkan).
  3. Admin mengonfirmasi aksi.
  4. Sistem memverifikasi sesi Admin dan token CSRF di sisi server.
  5. Jika aksi adalah menonaktifkan, sistem memeriksa aturan proteksi BR-810: target bukan akun Admin sendiri dan bukan satu-satunya Admin aktif tersisa.
  6. Dalam satu transaksi MySQL, sistem memperbarui kolom `aktif` pada `PENGGUNA` dan mencatat perubahan status ke `AUDIT_LOG` (pelaku, target, status lama → status baru, waktu) (BR-812).
  7. Bila akun dinonaktifkan, sistem memastikan sesi aktif akun tersebut ditolak dan dihancurkan pada permintaan berikutnya (BR-807, BR-104).
  8. Sistem memperbarui status akun pada tabel dan menampilkan pesan konfirmasi.
- **Alur alternatif:**
  - A1: Admin mencoba menonaktifkan akun dirinya sendiri atau Admin aktif terakhir (termasuk lewat request langsung) → server menolak dengan pesan pelanggaran BR-810; status akun tidak berubah.
  - A2: Admin membatalkan dialog konfirmasi → tidak ada permintaan dikirim dan status tetap sama.
  - A3: Akun yang sudah nonaktif diaktifkan kembali → pengguna dapat login kembali menggunakan kredensial dan role terakhirnya.
- **Perilaku sistem:** Aksi perubahan status wajib memakai metode `POST`/`PATCH` + token CSRF (bukan tautan `GET`) [ASUMSI]; pemeriksaan jumlah Admin aktif dijalankan dalam transaksi agar tahan terhadap kondisi balapan (*race condition*); penonaktifan akun **tidak** menghapus maupun menyembunyikan data infrastruktur yang pernah diinput/diubah oleh akun tersebut [ASUMSI]; riwayat pada `AUDIT_LOG` tetap menampilkan identitas pelaku tersebut.
- **Input:** `id` pengguna, `status_tujuan` (`aktif`/`nonaktif`), alasan opsional **[ASUMSI]**, `csrf_token`.
- **Output:** Status `aktif` terbaru di `PENGGUNA`, terminasi efektivitas sesi aktif (bila nonaktif), entri `AUDIT_LOG`, notifikasi sukses.
- **Aturan validasi:** `id` pengguna valid dan ada; `status_tujuan` boolean sah; proteksi BR-810 terpenuhi; token CSRF valid.
- **Aturan bisnis:** BR-801, BR-806, BR-807, BR-810, BR-812 (serta BR-104 pada `FR-AUTH`).
- **Penanganan error:** Pelanggaran BR-810 → HTTP `422`/`409` dengan pesan jelas; akun tidak ditemukan → HTTP `404`; kegagalan DB → rollback transaksi dan tampilkan pesan galat umum.
- **Empty state:** Tidak berlaku (aksi pada entri akun yang sudah ada).
- **Loading state:** Tombol konfirmasi pada modal dinonaktifkan dengan indikator proses selama transaksi berjalan.
- **Success state:** Badge status pada daftar pengguna berubah (`Aktif` ↔ `Nonaktif`) disertai notifikasi sukses.
- **Failure state:** Status akun tetap seperti semula dan pesan galat tampil di modal/halaman.
- **Edge case:** (a) Permintaan menonaktifkan akun yang sudah berstatus nonaktif → ditangani idempoten tanpa membuat entri audit ganda yang menyesatkan [ASUMSI]; (b) pengguna nonaktif mencoba membuka tab aplikasi yang sudah terbuka sebelum ia dinonaktifkan → permintaan halaman/AJAX berikutnya ditolak (`401`/`403` `AKUN_NONAKTIF`), sesi dihancurkan, dan pengguna diarahkan ke halaman login dengan pesan hubungi Admin; (c) akun nonaktif tidak lagi dihitung sebagai "Admin aktif" saat evaluasi BR-810.
- **Dependensi:** FR-AUTH-002, FR-AUTH-003, FR-AUTH-004, FR-USR-001, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §8 (*Pengguna: Aktif/nonaktif akun*), §9
- **Diagram terkait:** [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [fc-01-login-rbac](../11-diagrams/flowchart/fc-01-login-rbac.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** akun Petugas aktif sedang login di sesi aktif, **When** Admin menonaktifkan akun tersebut, **Then** status akun berubah menjadi `Nonaktif`, perubahan tercatat di `AUDIT_LOG`, dan permintaan berikutnya dari sesi Petugas tersebut ditolak serta sesinya diakhiri.
  2. **Given** akun berstatus `Nonaktif`, **When** pemilik akun mencoba login dengan sandi yang benar, **Then** login ditolak oleh server dan tidak ada sesi yang dibuat.
  3. **Given** Admin mencoba menonaktifkan akun dirinya sendiri atau satu-satunya Admin aktif tersisa, **When** permintaan dikirim ke server, **Then** server menolak permintaan dan status akun tetap `Aktif`.
  4. **Given** akun yang sebelumnya nonaktif diaktifkan kembali oleh Admin, **When** pengguna login dengan kredensial sah, **Then** login berhasil dengan role terakhirnya dan seluruh data infrastruktur yang pernah dikelolanya tetap utuh.

---

## FR-USR-005 — Reset Sandi oleh Admin

- **Feature ID:** FR-USR-005
- **Nama:** Reset sandi oleh Admin
- **Deskripsi:** Memungkinkan Admin menyetel ulang sandi akun pengguna internal yang lupa sandi atau membutuhkan pemulihan akses, menyimpan sandi baru dalam bentuk *hash*, mengakhiri sesi lama akun target, dan mencatat peristiwa reset di audit log.
- **Tujuan bisnis:** Menjamin pemulihan akses pengguna internal yang terkendali tanpa ketergantungan pada layanan email eksternal yang tidak tercantum dalam arsitektur konsep (PDF §8).
- **Peran pengguna:** Admin (eksklusif).
- **Prasyarat:** Admin telah login dengan sesi valid; akun target terdaftar di `PENGGUNA`.
- **Pemicu:** Admin memilih aksi **Reset Sandi** pada akun target di halaman Pengguna (`FR-USR-001`) dan mengonfirmasi proses reset.
- **Alur utama:**
  1. Admin memilih aksi **Reset Sandi** pada baris pengguna target.
  2. Sistem menampilkan dialog konfirmasi reset sandi yang menjelaskan bahwa sandi lama tidak akan berlaku lagi dan sesi aktif pengguna target akan diakhiri [ASUMSI].
  3. Admin mengonfirmasi (dan memasukkan sandi sementara baru atau memilih pembuatan sandi sementara otomatis sesuai mekanisme yang disepakati **[TBD]**, BR-809).
  4. Sistem memverifikasi sesi Admin, token CSRF, dan kepatuhan sandi terhadap kebijakan sandi (**[TBD]**, BR-805).
  5. Dalam satu transaksi MySQL, sistem mengganti `sandi_hash` dengan *hash* sandi baru, menandai akun agar wajib mengganti sandi saat login berikutnya (rekomendasi **[USULAN]/[TBD]**), membatalkan sesi aktif lama akun target [ASUMSI], dan mencatat peristiwa `RESET_SANDI` pada `AUDIT_LOG` (tanpa menyertakan nilai sandi) (BR-812).
  6. Sistem menampilkan konfirmasi sukses (dan bila sandi sementara dihasilkan otomatis, menampilkannya tepat sekali di layar dengan tombol salin agar diserahkan Admin melalui kanal internal aman **[TBD]**).
- **Alur alternatif:**
  - A1: Akun target berstatus `Nonaktif` → sistem menampilkan peringatan bahwa akun sedang nonaktif (reset tetap dapat diproses bila Admin ingin menyiapkan pemulihan sebelum mengaktifkan, atau ditolak sesuai kebijakan **[TBD]**; rekomendasi: izinkan dengan peringatan jelas **[ASUMSI]**).
  - A2: Kebijakan ubah sandi mandiri pasca-reset (`EP-AUTH-07` pada `01-api-requirements.md`) diaktifkan **[TBD]** → saat pengguna target login dengan sandi sementara, sistem langsung mengarahkan ke formulir ganti sandi mandiri sebelum mengakses dashboard.
  - A3: Admin membatalkan konfirmasi → sandi lama dan sesi pengguna target tetap tidak berubah.
- **Perilaku sistem:** Sandi sementara/baru wajib di-*hash* sebelum disimpan (`password_hash()`); sandi tidak pernah dikirim lewat URL, tidak pernah disimpan dalam log/audit, dan tidak dapat dilihat ulang setelah dialog hasil reset ditutup; sesi aktif lama pengguna target diinvalidasi agar kredensial lama yang mungkin bocor tidak lagi dapat digunakan [ASUMSI]; Admin tidak disarankan mereset sandi akun dirinya sendiri lewat alur reset pengguna lain (disarankan memakai fitur ubah sandi mandiri jika disetujui **[TBD]**).
- **Input:** `id` pengguna target, `sandi_baru` & `konfirmasi_sandi` (atau flag `buat_otomatis` sesuai keputusan **[TBD]**), `csrf_token`.
- **Output:** Pembaruan `sandi_hash` pada `PENGGUNA`, invalidasi sesi aktif akun target, entri `AUDIT_LOG`, notifikasi sukses (dan tampilan sekali-pakai sandi sementara bila otomatis).
- **Aturan validasi:** `id` pengguna ada di basis data; sandi baru memenuhi kebijakan panjang/kompleksitas (**[TBD]**); token CSRF valid; konfirmasi eksplisit Admin diberikan.
- **Aturan bisnis:** BR-801, BR-805, BR-809, BR-812.
- **Penanganan error:** Sandi tidak memenuhi kebijakan → HTTP `422` pesan validasi spesifik; akun tidak ditemukan → HTTP `404`; kegagalan transaksi DB → rollback penuh, sandi lama tetap berlaku, pesan galat ramah pengguna tampil.
- **Empty state:** Tidak berlaku.
- **Loading state:** Tombol konfirmasi reset dinonaktifkan dengan indikator proses selama server memproses *hashing* dan penyimpanan.
- **Success state:** Pesan *"Sandi pengguna berhasil direset"* tampil (beserta kotak salin satu kali bila sandi otomatis); dialog memberi peringatan untuk menyerahkan sandi sementara secara aman.
- **Failure state:** Sandi lama tetap aktif dan pesan kesalahan tampil tanpa detail teknis.
- **Edge case:** (a) Admin tidak sengaja menutup modal sebelum menyalin sandi sementara otomatis → sandi tidak dapat dilihat ulang, Admin dapat menjalankan ulang aksi Reset Sandi; (b) pengguna target sedang login saat sandinya direset → permintaan berikutnya ditolak (`401`) dan diarahkan untuk login ulang dengan sandi baru [ASUMSI]; (c) akun target terkunci sementara akibat gagal login berulang (BR-110 **[TBD]**) → reset sandi oleh Admin sekaligus membuka kunci akun tersebut [ASUMSI].
- **Dependensi:** FR-AUTH-002, FR-AUTH-003, FR-USR-001, FR-AUD-001.
- **Prioritas:** P0
- **Sumber PDF:** §8 (*Pengguna: reset sandi*)
- **TBD & rekomendasi:** *Alasan:* PDF §8 menyebut *"reset sandi"* tanpa menjelaskan mekanisme distribusi (tidak ada server email di PDF §2), kebijakan kompleksitas sandi, maupun apakah pengguna dapat mengubah sandi sendiri. *Rekomendasi:* Admin menghasilkan sandi sementara sekali tampil untuk diserahkan via kanal internal PLN, disertai penanda wajib ganti sandi saat login berikutnya (menyediakan formulir ubah sandi mandiri minimal bagi pengguna yang terkena reset); ajukan konfirmasi kebijakan sandi dalam rapat PLN sebelum UAT.
- **Diagram terkait:** [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md)
- **Kriteria Penerimaan:**
  1. **Given** akun pengguna terdaftar memiliki sandi lama, **When** Admin menjalankan Reset Sandi dan mengonfirmasi, **Then** sandi lama tidak lagi diterima saat login, sandi baru tersimpan sebagai *hash* dan dapat digunakan login, serta peristiwa reset tercatat di `AUDIT_LOG` tanpa mencatat teks sandi.
  2. **Given** pengguna target sedang memiliki sesi login aktif, **When** Admin mereset sandi akun tersebut, **Then** sesi aktif lama pengguna tersebut berakhir pada permintaan berikutnya sehingga pengguna wajib login ulang.
  3. **Given** mekanisme sandi sementara otomatis digunakan, **When** Admin menutup dialog hasil reset lalu memuat ulang halaman Pengguna, **Then** sandi sementara tidak dapat dilihat lagi di antarmuka maupun respons API.
  4. **Given** Petugas atau Viewer mengirim permintaan langsung ke endpoint reset sandi, **When** server menerima permintaan, **Then** server menolak dengan HTTP `403`, sandi target tidak berubah, dan percobaan tercatat di audit log.

---

## FR-USR-006 — Penetapan Penugasan Petugas

- **Feature ID:** FR-USR-006
- **Nama:** Penetapan penugasan Petugas
- **Deskripsi:** Memungkinkan Admin menetapkan cakupan penugasan (*"sesuai penugasan"* / *"sesuai tugas"*, PDF §3.2 & §9) bagi setiap akun ber-role `Petugas`, sekaligus menyediakan saklar pengaktifan pembatasan penugasan sembari menunggu keputusan final PLN mengenai dimensi penugasan.
- **Tujuan bisnis:** Menjamin Petugas hanya menambah atau memperbarui data infrastruktur pada lingkup kerja yang menjadi tanggung jawabnya sehingga mengurangi risiko salah ubah lintas wilayah/kelompok aset (PDF §3.2, §9).
- **Peran pengguna:** Admin (pengelola); Petugas (terdampak pada modul `FR-GI`, `FR-PBK`, `FR-TRM`, dan ringkasan `FR-DASH-002`).
- **Prasyarat:** Admin telah login; akun target ber-role `Petugas`; data referensi `KABUPATEN_KOTA` dan tiga kelompok infrastruktur (GI, Pembangkit, Transmisi) tersedia.
- **Pemicu:** Admin memilih aksi **Atur Penugasan** pada baris akun Petugas di halaman Pengguna (`FR-USR-001`), atau mengubah saklar pembatasan penugasan.
- **Alur utama:**
  1. Admin memilih aksi **Atur Penugasan** pada sebuah akun ber-role `Petugas`.
  2. Sistem memuat cakupan penugasan saat ini dari entitas `PENUGASAN_PETUGAS` (**[TBD]**) dan status saklar pembatasan penugasan.
  3. Admin memilih cakupan penugasan untuk Petugas tersebut (rekomendasi dimensi: kombinasi **kelompok infrastruktur** — Gardu Induk, Pembangkit, Transmisi — dan **kabupaten/kota** di Aceh, termasuk opsi "Seluruh Aceh", serta sub-izin pembaruan lokasi/geometri/dokumentasi bila diaktifkan **[TBD]**).
  4. Admin menekan **Simpan Penugasan**.
  5. Sistem memverifikasi sesi Admin, token CSRF, role target = `Petugas`, serta keabsahan ID kelompok infrastruktur dan kabupaten/kota.
  6. Dalam satu transaksi MySQL, sistem menyimpan cakupan ke `PENUGASAN_PETUGAS` dan mencatat perubahan (cakupan lama → baru) ke `AUDIT_LOG` (BR-812).
  7. Sistem segera menerapkan cakupan baru tersebut pada pemeriksaan otorisasi server (`FR-AUTH-004`) untuk permintaan tulis Petugas berikutnya.
- **Alur alternatif:**
  - A1: Saklar pembatasan penugasan dalam kondisi **nonaktif** (nilai bawaan MVP **[ASUMSI]**) → sistem menampilkan catatan info bahwa saat ini seluruh Petugas dapat mengelola ketiga kelompok infrastruktur di seluruh Aceh, namun data penugasan tetap dapat disiapkan sejak awal.
  - A2: Saklar pembatasan penugasan **aktif** dan Petugas belum memiliki entri penugasan → Petugas tetap dapat melihat peta/daftar baca-saja, tetapi setiap operasi tambah/ubah ditolak (*default-deny*) dengan pesan belum ada penugasan aktif (BR-811).
  - A3: Target bukan akun `Petugas` (mis. `Admin` atau `Viewer`) → opsi Atur Penugasan tidak tersedia di UI dan server menolak jika diminta langsung.
- **Perilaku sistem:** Evaluasi penugasan ditegakkan di sisi server pada setiap operasi Create/Update modul `FR-GI`, `FR-PBK`, `FR-TRM` (bukan sekadar menyembunyikan tombol di UI); untuk Jaringan Transmisi yang melintasi lebih dari satu kabupaten/kota, aturan pencocokan penugasan wilayah (apakah cukup terhubung dengan GI asal/tujuan di wilayah tugas atau berdasarkan kelompok infrastruktur Transmisi saja) = **[TBD]** (rekomendasi: untuk Transmisi, penugasan berbasis kelompok infrastruktur Transmisi atau kecocokan GI asal/tujuan **[ASUMSI]**).
- **Input:** `pengguna_id` (akun Petugas), daftar `kelompok_infrastruktur` (`gardu_induk`, `pembangkit`, `transmisi`), daftar `kabupaten_kota_id` (atau tanda `seluruh_aceh`), sub-izin opsional (`izin_ubah_lokasi_geometri`, `izin_kelola_dokumen` **[TBD]**), `csrf_token`.
- **Output:** Data penugasan tersimpan pada `PENUGASAN_PETUGAS`, entri `AUDIT_LOG`, notifikasi sukses.
- **Aturan validasi:** Akun target wajib berstatus terdaftar dan ber-role `Petugas`; seluruh ID kabupaten/kota dan kode kelompok infrastruktur harus valid sesuai data master; token CSRF valid.
- **Aturan bisnis:** BR-801, BR-802, BR-811, BR-812.
- **Penanganan error:** Target bukan Petugas → HTTP `422` pesan *"Penugasan hanya berlaku untuk pengguna ber-role Petugas"*; ID wilayah/kelompok tidak valid → HTTP `422`; kegagalan DB → rollback penuh dan pesan galat umum.
- **Empty state:** Jika Petugas belum memiliki penugasan → tampilan menjelaskan *"Belum ada cakupan penugasan yang ditetapkan"* disertai status saklar pembatasan saat ini.
- **Loading state:** Indikator pemuatan saat mengambil daftar wilayah & penugasan eksisting serta saat menyimpan.
- **Success state:** Pesan *"Penugasan Petugas berhasil diperbarui"* tampil; ringkasan cakupan terlihat pada detail/daftar pengguna.
- **Failure state:** Perubahan tidak tersimpan; pesan kesalahan ditampilkan dengan jelas.
- **Edge case:** (a) Admin mencabut seluruh penugasan Petugas saat saklar aktif dan Petugas sedang membuka formulir edit → saat Petugas menekan Simpan, server menolak dengan HTTP `403` dan mencatat di audit log; (b) role akun diubah dari `Petugas` ke `Viewer` → entri penugasan tidak lagi dievaluasi; (c) Petugas dengan penugasan wilayah A mencoba mengubah data GI wilayah B via manipulasi ID objek (IDOR) → ditolak server dengan HTTP `403`.
- **Dependensi:** FR-AUTH-004, FR-USR-001, FR-USR-003, FR-GI-003/004, FR-PBK-003/004, FR-TRM-003/004/005, FR-DASH-002, FR-AUD-001.
- **Prioritas:** P1 (TBD)
- **Sumber PDF:** §3.2 (*"Menambahkan data infrastruktur sesuai penugasan"*, *"jika diizinkan"*), §9 (*"Ya, sesuai tugas"*)
- **TBD & rekomendasi:** *Alasan:* PDF tidak mendefinisikan dimensi *"sesuai tugas"* (wilayah, kelompok infrastruktur, atau per objek) maupun siapa penetapnya, serta kualifikator *"jika diizinkan"* untuk lokasi/geometri/dokumentasi. *Rekomendasi:* bangun model `PENUGASAN_PETUGAS` berbasis gabungan kelompok infrastruktur × kabupaten/kota + saklar pembatasan (default MVP nonaktif agar sistem langsung dapat digunakan; saat PLN menyepakati skema penugasan, saklar diaktifkan tanpa perubahan arsitektur). Lihat [02-permission-matrix.md](../02-roles-permissions/02-permission-matrix.md) §4.2 dan [03-rbac-rules.md](../02-roles-permissions/03-rbac-rules.md) §6.
- **Diagram terkait:** [fc-06-kelola-pengguna](../11-diagrams/flowchart/fc-06-kelola-pengguna.md) · [uc-04-pengguna-konfigurasi](../11-diagrams/use-case/uc-04-pengguna-konfigurasi.md) · [erd-01-utama](../11-diagrams/erd/erd-01-utama.md)
- **Kriteria Penerimaan:**
  1. **Given** saklar pembatasan penugasan aktif dan Admin menetapkan Petugas A hanya untuk kelompok `Gardu Induk` di kabupaten X, **When** Petugas A mengirim permintaan tambah/ubah GI di kabupaten X, **Then** server memproses permintaan; namun ketika Petugas A mengirim permintaan ubah GI di kabupaten Y atau data `Pembangkit`, **Then** server menolak dengan HTTP `403` dan mencatatnya di audit log.
  2. **Given** saklar pembatasan penugasan aktif dan Petugas B belum memiliki penugasan apa pun, **When** Petugas B mencoba menambah atau mengubah data infrastruktur, **Then** server menolak dengan HTTP `403` (*default-deny*) sambil tetap mengizinkan akses baca.
  3. **Given** saklar pembatasan penugasan nonaktif (default MVP [ASUMSI]), **When** Petugas aktif mengakses formulir tambah/ubah GI, Pembangkit, atau Transmisi, **Then** server mengizinkan operasi tulis di seluruh Aceh sesuai matriks hak akses MVP.
  4. **Given** Admin mencoba menetapkan penugasan pada akun ber-role `Viewer` atau `Admin`, **When** permintaan dikirim ke server, **Then** server menolak dengan HTTP `422` dan tidak menyimpan entri penugasan.
