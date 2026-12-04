# Flowchart — Pengelolaan Pengguna & Penetapan Role (`fc-06-kelola-pengguna`)

> **Jenis Diagram:** Flowchart (Mermaid `flowchart TD`) · **Modul:** `FR-USR`, `FR-AUTH`, `FR-AUD` · **Sumber PDF:** §3.1, §5, §8, §9

## 1. Tujuan Diagram

Diagram alir ini menggambarkan seluruh operasi manajemen akun pengguna internal yang secara eksklusif dijalankan oleh **Admin**: melihat dan menyaring daftar pengguna, menambah akun baru, mengubah akun dan menetapkan role, mengaktifkan/menonaktifkan akun dengan proteksi Admin aktif terakhir, mereset sandi, menetapkan cakupan penugasan Petugas (**[TBD]**), serta mencatat seluruh aksi ke `AUDIT_LOG`.

## 2. Visualisasi Diagram

![Flowchart — Pengelolaan Pengguna & Penetapan Role](fc-06-kelola-pengguna.png)

- **Versi Vektor (SVG):** [fc-06-kelola-pengguna.svg](fc-06-kelola-pengguna.svg)
- **Berkas Sumber (Mermaid):** [fc-06-kelola-pengguna.mmd](fc-06-kelola-pengguna.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
flowchart TD
    A([Admin membuka menu Pengguna]) --> B[Daftar pengguna: cari, filter role/status]
    B --> C{Pilih aksi}
    C -- Tambah akun --> D[Isi nama, identitas login, role, sandi awal<br/>kebijakan sandi TBD]
    D --> E{Valid dan identitas unik?}
    E -- Tidak --> E1[Galat: kolom tidak valid / identitas sudah dipakai] --> D
    E -- Ya --> F[Simpan akun - sandi disimpan ter-hash] --> L
    C -- Ubah akun / role --> G[Ubah data atau tetapkan role]
    G --> H{Mengubah role Admin terakhir<br/>atau akun sendiri?}
    H -- Ya --> H1[Tolak: minimal satu Admin aktif harus ada] --> B
    H -- Tidak --> I[Simpan perubahan] --> L
    C -- Aktif / nonaktifkan --> J{Akun sendiri atau Admin aktif terakhir?}
    J -- Ya --> H1
    J -- Tidak --> K[Ubah status akun; sesi akun nonaktif diakhiri] --> L
    C -- Reset sandi --> R[Konfirmasi reset] --> S[Buat sandi sementara / tautan reset - mekanisme TBD] --> T[Wajib ganti sandi saat login berikutnya - usulan] --> L
    C -- Tetapkan penugasan Petugas --> P[Pilih cakupan penugasan - TBD] --> L
    L[Catat aktivitas ke audit log] --> M[Tampilkan konfirmasi] --> B
    classDef start fill:#0B5EA8,color:#fff,stroke:#0B5EA8
    classDef err fill:#FDECEA,stroke:#C62828
    class A start
    class E1,H1 err
```

## 3. Narasi Langkah demi Langkah & Titik Keputusan

### 3.1 Alur Langkah Utama

1. **Daftar & Filter Pengguna (`A` → `B`):** Admin membuka menu Pengguna dan melihat daftar seluruh akun dengan kemampuan pencarian serta filter berdasarkan role dan status aktif/nonaktif (`FR-USR-001`).
2. **Tambah Akun (`C` → `D` → `E` → `F`):** Admin mengisi nama, identitas login, role (`Admin`/`Petugas`/`Viewer`), dan sandi awal. Server memvalidasi format, kebijakan sandi, dan keunikan identitas (`E`). Jika lolos, akun disimpan dengan sandi ter-*hash* satu arah (`F`).
3. **Ubah Akun / Tetapkan Role (`C` → `G` → `H` → `I`):** Admin memperbarui profil atau mengganti role pengguna. Sistem memeriksa aturan pengaman (`H`): perubahan yang menurunkan role akun sendiri atau satu-satunya Admin aktif ditolak (`H1`). Jika aman, perubahan disimpan (`I`).
4. **Aktif / Nonaktifkan Akun (`C` → `J` → `K`):** Admin mengubah status aktif akun. Sistem melarang penonaktifan akun sendiri atau Admin aktif terakhir (`J` → `H1`). Jika sah, status diperbarui dan sesi aktif milik akun yang dinonaktifkan segera diakhiri (`K`).
5. **Reset Sandi (`C` → `R` → `S` → `T`):** Setelah konfirmasi Admin (`R`), sistem membuat sandi sementara atau tautan reset (`S`) serta menandai akun wajib mengganti sandi saat login berikutnya (`T`, **[USULAN]**).
6. **Tetapkan Penugasan Petugas (`C` → `P`):** Admin menetapkan cakupan wilayah/kelompok aset bagi akun ber-role `Petugas` (`FR-USR-006`, **[TBD]**).
7. **Audit & Konfirmasi (`L` → `M` → `B`):** Seluruh lima jalur perubahan di atas bermuara pada pencatatan aktivitas ke `AUDIT_LOG` (`L`, tanpa mencatat nilai sandi) dan tampilan pesan konfirmasi (`M`) sebelum kembali ke daftar pengguna.

### 3.2 Ringkasan Titik Keputusan

| Simpul | Titik Keputusan | Cabang Ya | Cabang Tidak |
|---|---|---|---|
| `C` | Pilih aksi Admin | Tambah akun (`D`) / Ubah akun & role (`G`) / Aktif-nonaktif (`J`) / Reset sandi (`R`) / Penugasan Petugas (`P`). | — |
| `E` | Input valid & identitas login unik? | Simpan akun dengan sandi ter-hash (`F` → `L`). | Galat validasi / duplikasi identitas (`E1` → `D`). |
| `H` | Mengubah role Admin terakhir atau akun sendiri? | Tolak: minimal satu Admin aktif harus ada (`H1` → `B`). | Simpan perubahan akun/role (`I` → `L`). |
| `J` | Menonaktifkan akun sendiri atau Admin aktif terakhir? | Tolak: minimal satu Admin aktif harus ada (`H1` → `B`). | Ubah status & akhiri sesi akun nonaktif (`K` → `L`). |

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kebijakan sandi & mekanisme reset (`OQ-013`):** Panjang/kompleksitas minimum sandi, apakah reset menggunakan sandi sementara yang diserahkan manual oleh Admin atau tautan via email internal, serta fitur ubah sandi mandiri (*self-service*) menunggu keputusan PLN.
- **[TBD] Cakupan penugasan Petugas (`OQ-011`):** Bentuk entitas `PENUGASAN_PETUGAS` (berdasarkan kabupaten/kota, jenis infrastruktur, atau unit kerja PLN) belum ditetapkan.
- **[ASUMSI] Proteksi Admin aktif terakhir (`H`, `J`):** Aturan keselamatan operasional untuk mencegah seluruh akun Admin terhapus/dinonaktifkan sehingga sistem tidak lagi bisa dikelola.
- **[ASUMSI] Penyimpanan sandi ter-hash (`F`):** Menggunakan `password_hash()` PHP (bcrypt/Argon2id); sandi teks asli tidak pernah disimpan maupun dicatat pada `AUDIT_LOG`.

## 5. Tautan Balik ke Dokumen PRD

- **Alur Pengguna:** [alur-pengguna.md](../../05-user-flows/alur-pengguna.md)
- **Persyaratan Fungsional:** [FR-USR-pengguna.md](../../04-functional-requirements/FR-USR-pengguna.md) (`FR-USR-001` s.d. `FR-USR-006`) · [FR-AUTH-autentikasi.md](../../04-functional-requirements/FR-AUTH-autentikasi.md) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md)
- **Diagram Terkait:** [uc-04-pengguna-konfigurasi.md](../use-case/uc-04-pengguna-konfigurasi.md)
