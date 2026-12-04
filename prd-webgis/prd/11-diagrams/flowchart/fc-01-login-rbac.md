# Flowchart — Login, Manajemen Sesi & Otorisasi RBAC (`fc-01-login-rbac`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-AUTH`, `FR-DASH`, `FR-CFG`, `FR-AUD` · **Sumber PDF:** §3, §5, §6, §8, §9

## 1. Tujuan Diagram

Diagram alir ini menggambarkan secara end-to-end proses masuk pengguna ke **ACEH POWER MAP**, mulai dari pemeriksaan mode pemeliharaan, validasi formulir dan kredensial di sisi server, penanganan percobaan gagal dan akun nonaktif, pembentukan sesi dan pengarahan otomatis ke dashboard sesuai role (`Admin`, `Petugas`, `Viewer`), penegakan otorisasi RBAC pada setiap permintaan halaman/aksi, hingga proses *logout*.

## 2. Visualisasi Diagram

![Flowchart — Login, Sesi & Otorisasi RBAC](fc-01-login-rbac.png)

- **Versi Vektor (SVG):** [fc-01-login-rbac.svg](fc-01-login-rbac.svg)
- **Berkas Sumber (Mermaid):** [fc-01-login-rbac.mmd](fc-01-login-rbac.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Mulai: pengguna membuka ACEH POWER MAP]) --> B[Halaman Landing / Login]
    B --> M{Mode pemeliharaan aktif?}
    M -- Ya --> M1[Tampilkan pesan pemeliharaan<br/>login non-Admin ditahan - TBD]
    M1 --> Z1([Selesai])
    M -- Tidak --> C[Pengguna mengisi identitas & sandi]
    C --> D{Input lengkap<br/>dan berformat valid?}
    D -- Tidak --> D1[Tampilkan pesan validasi per kolom] --> C
    D -- Ya --> E[Server memeriksa kredensial]
    E --> F{Kredensial benar?}
    F -- Tidak --> F1[Catat percobaan gagal<br/>pesan generik tanpa membocorkan detail] --> F2{Batas percobaan<br/>terlampaui? - TBD}
    F2 -- Ya --> F3[Tahan login sementara] --> Z2([Selesai])
    F2 -- Tidak --> C
    F -- Ya --> G{Akun aktif?}
    G -- Tidak --> G1[Tolak: akun dinonaktifkan] --> Z3([Selesai])
    G -- Ya --> H[Buat sesi & muat role]
    H --> I{Role pengguna}
    I -- Admin --> J1[Dashboard Admin]
    I -- Petugas --> J2[Dashboard Petugas]
    I -- Viewer --> J3[Dashboard Viewer - baca saja]
    J1 --> K[Catat aktivitas login ke audit log]
    J2 --> K
    J3 --> K
    K --> L[Pengguna menggunakan sistem]
    L --> N{Setiap permintaan halaman/aksi:<br/>sesi valid & role berhak?}
    N -- Sesi kedaluwarsa --> N1[Arahkan ke login dengan pesan sesi berakhir] --> B
    N -- Role tidak berhak --> N2[Tolak 403 & catat percobaan akses] --> L
    N -- Ya --> O[Proses permintaan] --> L
    L --> P[Pengguna memilih Logout]
    P --> Q[Hancurkan sesi & catat logout] --> B
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    class A,Z1,Z2,Z3 start
    class D1,F1,F3,G1,N2 err
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Akses Awal (`A` → `B`):** Pengguna membuka URL **ACEH POWER MAP** dan masuk ke halaman Landing/Login (`FR-AUTH-001`).
2. **Pemeriksaan Mode Pemeliharaan (`M`):** Sistem mengecek konfigurasi `FR-CFG-006`. Jika aktif, non-Admin melihat pesan pemeliharaan dan proses berhenti (`M1` → `Z1`).
3. **Pengisian & Validasi Input (`C` → `D`):** Pengguna mengisi identitas login dan sandi. Jika ada kolom kosong atau berformat tidak sah, sistem menampilkan pesan validasi per kolom (`D1`) dan meminta pengisian ulang.
4. **Verifikasi Kredensial & Status Akun (`E` → `F` → `G`):** Server PHP Native memeriksa identitas dan hash sandi pada MySQL, kemudian memastikan status akun aktif (`aktif = true`).
5. **Pembuatan Sesi & Routing Role (`H` → `I` → `J1`/`J2`/`J3` → `K`):** Jika lolos, server membentuk sesi terautentikasi, memuat role pengguna, mengarahkan ke Dashboard Admin, Dashboard Petugas, atau Dashboard Viewer (baca-saja), serta mencatat aktivitas login ke `AUDIT_LOG`.
6. **Penegakan RBAC Berkelanjutan (`L` → `N` → `O`):** Selama pengguna memakai aplikasi, setiap permintaan halaman maupun endpoint API diperiksa ulang di server untuk keabsahan sesi dan hak akses role.
7. **Logout (`P` → `Q` → `B`):** Saat pengguna memilih *Logout*, server menghancurkan sesi aktif, mencatat aktivitas *logout* ke audit log, dan mengembalikan pengguna ke halaman Landing/Login.

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Cabang Ya / Valid | Cabang Tidak / Pengecualian |
|---|---|---|---|
| `M` | Mode pemeliharaan aktif? | Tampilkan halaman pemeliharaan; tahan login non-Admin (`M1` → `Z1`). | Lanjutkan ke form login (`C`). |
| `D` | Input lengkap dan berformat valid? | Kirim kredensial ke server (`E`). | Tampilkan pesan galat per kolom (`D1`) dan ulangi (`C`). |
| `F` | Kredensial benar? | Lanjut cek status aktif akun (`G`). | Catat gagal login + tampilkan pesan generik (`F1`), cek batas percobaan (`F2`). |
| `F2` | Batas percobaan terlampaui? (`[TBD]`) | Tahan login sementara (`F3` → `Z2`). | Kembali ke form login (`C`). |
| `G` | Akun aktif? | Buat sesi & muat role (`H`). | Tolak akses dengan pesan akun dinonaktifkan (`G1` → `Z3`). |
| `I` | Role pengguna | `Admin` → `J1` · `Petugas` → `J2` · `Viewer` → `J3`. | *(Tidak ada role di luar 3 role resmi PDF §3.)* |
| `N` | Sesi valid & role berhak? | Proses permintaan normal (`O`) dan lanjut sesi (`L`). | Sesi kedaluwarsa → redirect ke login (`N1` → `B`); role tak berhak → tolak HTTP 403 + catat audit (`N2`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kebijakan login Viewer (`OQ-009`):** Diagram memodelkan alur bawaan di mana Viewer login seperti pengguna internal lainnya (`FR-AUTH-005` Mode A). Apabila PLN memutuskan akses Viewer tanpa login, halaman Landing dapat menyediakan jalur langsung ke Peta/Dashboard baca-saja terbatas.
- **[TBD] Batas percobaan login gagal & *timeout* sesi (`OQ-013`):** Jumlah maksimum kegagalan login, durasi penahanan (*cooldown*), serta batas waktu tidak aktif (*idle timeout*) menunggu ketetapan keamanan PLN.
- **[TBD] Perilaku mode pemeliharaan untuk Admin (`OQ-033`):** Disarankan Admin tetap memiliki jalur login khusus agar dapat menonaktifkan mode pemeliharaan kembali.
- **[ASUMSI] Pesan galat generik & pemeriksaan server-side:** Pesan kegagalan kredensial tidak membocorkan apakah identitas atau sandi yang keliru, dan pemeriksaan `N` selalu dilakukan di sisi server.

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-login.md](../../05-user-flows/alur-login.md)
- **Persyaratan Fungsional:** [FR-AUTH-autentikasi.md](../../04-functional-requirements/FR-AUTH-autentikasi.md) · [FR-DASH-dashboard.md](../../04-functional-requirements/FR-DASH-dashboard.md) · [FR-CFG-konfigurasi.md](../../04-functional-requirements/FR-CFG-konfigurasi.md) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Diagram Terkait:** [uc-01-autentikasi.md](../use-case/uc-01-autentikasi.md) · [sequence-01-login.md](../uml-lain/sequence-01-login.md)
