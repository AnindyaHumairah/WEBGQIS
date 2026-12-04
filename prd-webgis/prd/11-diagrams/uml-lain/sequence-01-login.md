# Sequence Diagram — Proses Login & Pengarahan Dashboard (`sequence-01-login`)

> **Jenis UML:** UML Sequence Diagram (Mermaid `sequenceDiagram`) · **Modul:** `FR-AUTH`, `FR-DASH`, `FR-AUD` · **Sumber PDF:** §2, §5, §6, §9

## 1. Jenis UML & Tujuan Diagram

Diagram urutan (*Sequence Diagram*) ini memperlihatkan pertukaran pesan secara kronologis antar komponen sistem selama proses autentikasi pengguna internal: permintaan form login (beserta token CSRF), pengiriman kredensial, kueri akun pada MySQL, percabangan penanganan kredensial salah, akun nonaktif, dan login berhasil dengan pencatatan audit log serta pengarahan otomatis ke Dashboard sesuai role.

## 2. Visualisasi Diagram

![Sequence Diagram — Proses Login & Pengarahan Dashboard](sequence-01-login.png)

- **Versi Vektor (SVG):** [sequence-01-login.svg](sequence-01-login.svg)
- **Berkas Sumber (Mermaid):** [sequence-01-login.mmd](sequence-01-login.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
sequenceDiagram
    autonumber
    actor U as Pengguna
    participant B as Browser (Bootstrap + JS)
    participant S as Server PHP Native
    participant D as MySQL
    U->>B: Buka halaman Login
    B->>S: GET /login
    S-->>B: Form login (+ token CSRF - usulan)
    U->>B: Isi identitas & sandi, kirim
    B->>S: POST kredensial
    S->>S: Validasi input
    S->>D: Cari pengguna berdasarkan identitas
    D-->>S: Data pengguna (hash sandi, role, status)
    alt Kredensial salah / pengguna tidak ada
        S->>D: Catat percobaan gagal (audit log)
        S-->>B: Pesan galat generik
    else Akun nonaktif
        S-->>B: Pesan akun dinonaktifkan
    else Berhasil
        S->>S: Verifikasi hash sandi, buat sesi, simpan role
        S->>D: Catat login (audit log)
        S-->>B: Redirect ke Dashboard sesuai role
        B->>S: GET /dashboard
        S-->>B: Dashboard (Admin / Petugas / Viewer)
    end
```

## 3. Penjelasan Partisipan & Aturan Bisnis Kunci

### 3.1 Partisipan

| Partisipan | Peran dalam Interaksi |
|---|---|
| **Pengguna (`U`)** | Aktor internal (`Admin`, `Petugas`, atau `Viewer` bila wajib login) yang membuka halaman dan memasukkan kredensial. |
| **Browser (`B`)** | Klien web berbasis Bootstrap 5.3 + JavaScript yang merender formulir login, mengirim permintaan HTTP, dan mengikuti *redirect* ke dashboard. |
| **Server PHP Native (`S`)** | Backend yang menerbitkan token CSRF (**[USULAN]**), memvalidasi input, memverifikasi hash sandi (`password_verify`), mengelola sesi server dan role, serta merender dashboard sesuai role. |
| **MySQL (`D`)** | Penyimpanan data akun pengguna (`PENGGUNA`, `PERAN`) dan pencatatan jejak percobaan gagal maupun login sukses (`AUDIT_LOG`). |

### 3.2 Aturan Bisnis & Keamanan Kunci

1. **Proteksi CSRF (`Langkah 3`):** Formulir login direkomendasikan menyertakan token CSRF sesi untuk melindungi permintaan `POST` (**[ASUMSI]** / **[USULAN]**).
2. **Anti-Enumerasi Akun (`Langkah 9–10`):** Ketika pengguna tidak ditemukan atau sandi salah, server selalu mengembalikan **pesan galat generik** yang identik dan mencatat percobaan gagal ke `AUDIT_LOG`.
3. **Verifikasi Status Aktif (`Langkah 11–12`):** Akun yang berstatus nonaktif (`aktif = false`) ditolak masuk meskipun sandi benar (`FR-USR-004`).
4. **Sesi & Routing Berbasis Role (`Langkah 13–17`):** Setelah hash sandi terverifikasi, server membentuk sesi (dengan regenerasi ID sesi), menyimpan role, mencatat login ke audit log, lalu mengarahkan ke Dashboard `Admin`, `Petugas`, atau `Viewer` (`FR-DASH-004`).

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[ASUMSI] Jalur endpoint ilustratif:** Rute `GET /login`, `POST kredensial`, dan `GET /dashboard` bersifat konseptual; penamaan URL final ditetapkan saat desain teknis (lihat [01-api-requirements.md](../../08-api-integrasi-nfr/01-api-requirements.md)).
- **[TBD] Kebijakan login Viewer (`OQ-009`), kebijakan sandi & batas gagal login (`OQ-013`):** Apabila Viewer diizinkan tanpa login, alur ini tidak wajib untuk Viewer; batas percobaan gagal (*rate limiting*) dan *idle timeout* menunggu ketetapan PLN.
- **[ASUMSI] Sesi sisi server PHP:** Autentikasi menggunakan sesi PHP standar dengan cookie `HttpOnly`, `SameSite`, dan `Secure` (saat HTTPS aktif).

## 5. Tautan Dokumen PRD Terkait

- **Persyaratan Fungsional:** [FR-AUTH-autentikasi.md](../../04-functional-requirements/FR-AUTH-autentikasi.md) · [FR-DASH-dashboard.md](../../04-functional-requirements/FR-DASH-dashboard.md)
- **Alur Pengguna & API:** [alur-login.md](../../05-user-flows/alur-login.md) · [01-api-requirements.md](../../08-api-integrasi-nfr/01-api-requirements.md) (§4 Autentikasi)
- **Diagram Terkait:** [fc-01-login-rbac.md](../flowchart/fc-01-login-rbac.md) · [uc-01-autentikasi.md](../use-case/uc-01-autentikasi.md)
