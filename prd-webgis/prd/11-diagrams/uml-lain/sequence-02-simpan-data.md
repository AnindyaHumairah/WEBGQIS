# Sequence Diagram — Penyimpanan & Validasi Data Infrastruktur (`sequence-02-simpan-data`)

> **Jenis UML:** UML Sequence Diagram (Mermaid `sequenceDiagram`) · **Modul:** `FR-GI`, `FR-PBK`, `FR-TRM`, `FR-VAL`, `FR-AUD` · **Sumber PDF:** §4, §6, §9, §10, §11.2

## 1. Jenis UML & Tujuan Diagram

Diagram urutan (*Sequence Diagram*) ini merinci orkestrasi sinkron antara browser, Server PHP Native, Modul Validasi, dan MySQL saat **Admin** atau **Petugas** mengirimkan data tambah/ubah aset infrastruktur (Gardu Induk, Pembangkit, atau Transmisi). Diagram menegaskan urutan gerbang keamanan dan kualitas: validasi klien ringan → pemeriksaan sesi & RBAC (`403`) → validasi server & deteksi duplikasi (`422`) → opsi antrean persetujuan Fase 2 → penyimpanan aset + sumber data + audit log.

## 2. Visualisasi Diagram

![Sequence Diagram — Penyimpanan & Validasi Data Infrastruktur](sequence-02-simpan-data.png)

- **Versi Vektor (SVG):** [sequence-02-simpan-data.svg](sequence-02-simpan-data.svg)
- **Berkas Sumber (Mermaid):** [sequence-02-simpan-data.mmd](sequence-02-simpan-data.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
sequenceDiagram
    autonumber
    actor P as Petugas / Admin
    participant B as Browser (Leaflet + form)
    participant S as Server PHP Native
    participant V as Modul Validasi
    participant D as MySQL
    P->>B: Isi formulir aset (atribut + koordinat/geometri)
    B->>B: Validasi dasar sisi klien
    B->>S: POST data aset (+ berkas dokumentasi opsional)
    S->>S: Periksa sesi & role (RBAC)
    alt Tidak berwenang
        S-->>B: 403 Ditolak
    else Berwenang
        S->>V: Validasi kelengkapan, format, koordinat/geometri, duplikasi
        V->>D: Cek duplikasi (nama / kode aset / lokasi)
        D-->>V: Hasil
        alt Tidak valid
            V-->>S: Daftar galat
            S-->>B: 422 + galat per kolom
        else Valid
            opt Persetujuan Admin diterapkan (Fase 2, TBD)
                S->>D: Simpan sebagai permintaan perubahan (menunggu)
            end
            S->>D: Simpan aset + sumber data + waktu pembaruan
            S->>D: Catat aktivitas (audit log)
            D-->>S: OK
            S-->>B: Sukses + data tersimpan
            B-->>P: Notifikasi sukses
        end
    end
```

## 3. Penjelasan Partisipan & Aturan Bisnis Kunci

### 3.1 Partisipan

| Partisipan | Peran dalam Interaksi |
|---|---|
| **Petugas / Admin (`P`)** | Aktor pengisi atau pemelihara data aset infrastruktur. |
| **Browser (`B`)** | Menjalankan form Bootstrap + komponen Leaflet (pemilih koordinat / pratinjau geometri), melakukan validasi klien awal, mengirim payload `POST` (+ berkas dokumentasi opsional), dan menampilkan notifikasi sukses/galat. |
| **Server PHP Native (`S`)** | Titik kendali utama yang memverifikasi sesi, role, dan cakupan tugas (RBAC), memanggil Modul Validasi, menulis ke MySQL, dan mengembalikan respons terstruktur (`403`, `422`, atau `200`/`201`). |
| **Modul Validasi (`V`)** | Komponen logika bisnis terpusat (`FR-VAL`) yang memeriksa kelengkapan, format, batas koordinat Aceh, validitas GeoJSON transmisi, dan duplikasi terhadap basis data. |
| **MySQL (`D`)** | Basis data relasional tempat pengecekan duplikasi, penyimpanan rekaman aset/permintaan perubahan, dan pencatatan `AUDIT_LOG`. |

### 3.2 Aturan Bisnis Kunci

1. **Otorisasi Mendahului Validasi (`Langkah 4–5`):** Permintaan dari role tak berwenang (mis. Viewer atau Petugas di luar cakupan tugas) langsung ditolak `403 Ditolak` sebelum menyentuh logika validasi maupun basis data.
2. **Validasi Terpusat di Server (`Langkah 6–10`):** Meskipun klien menjalankan validasi dasar (`Langkah 2`), seluruh aturan kritis termasuk pengecekan duplikasi nama/kode aset/lokasi ke MySQL wajib lolos di server; pelanggaran mengembalikan `422` beserta daftar galat per kolom.
3. **Pencatatan Sumber, Waktu & Audit (`Langkah 12–13`):** Setiap simpan data wajib menyertakan referensi `SUMBER_DATA`, stempel waktu `diperbarui_pada`, dan catatan `AUDIT_LOG` dalam transaksi yang konsisten.
4. **Blok Opsional Fase 2 (`opt`, `Langkah 11`):** Bila persetujuan Admin atas perubahan Petugas diaktifkan di Fase 2, alur penulisan dialihkan ke entitas `PERMINTAAN_PERUBAHAN` berstatus *menunggu* (sehingga tidak langsung mengubah data utama sebelum disetujui Admin).

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Aktivasi alur persetujuan (`OQ-006`):** Blok `opt` mencerminkan fitur Fase 2 (`FR-VAL-008`). Pada implementasi riil saat fitur aktif, simpan perubahan Petugas berhenti di `PERMINTAAN_PERUBAHAN` (bukan langsung menimpa tabel aset utama pada langkah 12).
- **[TBD] Kriteria deteksi duplikasi (`OQ-002`) & kebijakan unggah berkas (`OQ-018`):** Parameter batas kedekatan lokasi duplikat serta jenis/ukuran berkas dokumentasi menunggu konfirmasi PLN.
- **[ASUMSI] Kode status HTTP:** Penggunaan `403` (Forbidden) dan `422` (Unprocessable Entity) mengikuti konvensi API pada [01-api-requirements.md](../../08-api-integrasi-nfr/01-api-requirements.md).

## 5. Tautan Dokumen PRD Terkait

- **Persyaratan Fungsional:** [FR-GI-gardu-induk.md](../../04-functional-requirements/FR-GI-gardu-induk.md) · [FR-PBK-pembangkit.md](../../04-functional-requirements/FR-PBK-pembangkit.md) · [FR-TRM-transmisi.md](../../04-functional-requirements/FR-TRM-transmisi.md) · [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md)
- **Alur Pengguna & API:** [alur-kelola-data.md](../../05-user-flows/alur-kelola-data.md) · [01-api-requirements.md](../../08-api-integrasi-nfr/01-api-requirements.md)
- **Diagram Terkait:** [fc-02-kelola-data-infrastruktur.md](../flowchart/fc-02-kelola-data-infrastruktur.md) · [fc-03-validasi-data.md](../flowchart/fc-03-validasi-data.md) · [state-01-status-aset.md](state-01-status-aset.md)
