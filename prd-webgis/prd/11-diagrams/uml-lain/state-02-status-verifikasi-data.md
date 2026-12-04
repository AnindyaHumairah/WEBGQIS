# State Machine Diagram — Status Kelengkapan & Verifikasi Data (`state-02-status-verifikasi-data`)

> **Jenis UML:** UML State Machine Diagram (Mermaid `stateDiagram-v2`) · **Modul:** `FR-VAL`, `FR-DASH`, `FR-AUD` · **Sumber PDF:** §7.1, §7.2, §10, §11.2

## 1. Jenis UML & Tujuan Diagram

Diagram mesin status (*State Machine Diagram*) ini memodelkan **dimensi kualitas dan keabsahan data aset** secara terpisah dari siklus hidup penyimpanannya ([state-01-status-aset.md](state-01-status-aset.md)). Status-status ini secara langsung memberi umpan pada widget Dashboard Admin dan Dashboard Petugas (PDF §7.1–§7.2: *"Data belum lengkap atau menunggu pemeriksaan"* dan *"Daftar data yang belum lengkap atau perlu diperbarui"*) serta notifikasi pembaruan Fase 3 (`FR-AUD-004`).

## 2. Visualisasi Diagram

![State Machine Diagram — Status Kelengkapan & Verifikasi Data](state-02-status-verifikasi-data.png)

- **Versi Vektor (SVG):** [state-02-status-verifikasi-data.svg](state-02-status-verifikasi-data.svg)
- **Berkas Sumber (Mermaid):** [state-02-status-verifikasi-data.mmd](state-02-status-verifikasi-data.mmd)

### Sumber Mermaid (Render Langsung)

```mermaid
stateDiagram-v2
    [*] --> BelumLengkap: Data disimpan dengan atribut wajib minimal
    BelumLengkap --> Lengkap: Semua atribut yang disyaratkan terisi
    Lengkap --> BelumLengkap: Atribut dikosongkan / aturan baru
    Lengkap --> PerluDiperiksa: Koordinat/geometri ragu atau potensi duplikat
    BelumLengkap --> PerluDiperiksa: Ditandai validasi
    PerluDiperiksa --> TerverifikasiSumber: Dicocokkan dengan sumber resmi PLN
    TerverifikasiSumber --> PerluDiperbarui: Melewati batas usia data (TBD) - Fase 3
    PerluDiperbarui --> TerverifikasiSumber: Data diperbarui
    TerverifikasiSumber --> [*]
    note left of PerluDiperiksa
        Muncul pada dashboard sebagai
        "data belum lengkap / menunggu pemeriksaan"
    end note
```

## 3. Penjelasan State, Transisi & Aturan Bisnis Kunci

### 3.1 Daftar State Kualitas Data

| State | Pemicu Masuk | Dampak pada Antarmuka & Operasional |
|---|---|---|
| `BelumLengkap` | Data disimpan hanya dengan atribut wajib minimal (kolom target kelengkapan opsional masih kosong), atau atribut dikosongkan kembali / terdapat aturan kelengkapan baru. | Muncul pada daftar *"data belum lengkap"* di Dashboard Admin (`FR-DASH-001`) dan Dashboard Petugas (`FR-DASH-002`). |
| `Lengkap` | Seluruh atribut wajib maupun atribut target kelengkapan yang disyaratkan telah terisi lengkap. | Memenuhi kriteria kelengkapan atribut (`FR-VAL-007`). |
| `PerluDiperiksa` | Ditandai oleh Modul Validasi (`fc-03` simpul `D3`) karena koordinat/geometri diragukan, ujung jalur transmisi belum konsisten dengan GI asal/tujuan, atau terdapat indikasi potensi duplikat. | Tampil menonjol pada widget *"data belum lengkap / menunggu pemeriksaan"* di Dashboard agar segera diverifikasi oleh Admin/Petugas. |
| `TerverifikasiSumber` | Data telah dicocokkan dan dikonfirmasi sesuai sumber resmi PT PLN (Persero) UID Aceh (atau telah diperbarui dari status `PerluDiperbarui`). | Status kualitas optimal; menandakan data spasial dan atribut dapat dipercaya sepenuhnya. |
| `PerluDiperbarui` *(Fase 3, TBD)* | Data berstatus `TerverifikasiSumber` melewati ambang batas usia pembaruan (`diperbarui_pada` terlalu lama). | Memicu notifikasi/daftar pengingat pembaruan pada `FR-AUD-004` dan Dashboard Petugas/Admin. |

### 3.2 Aturan Bisnis Kunci

1. **Komputasi Otomatis saat Simpan (`FR-VAL-007`):** Transisi antara `BelumLengkap`, `Lengkap`, dan `PerluDiperiksa` dihitung secara deterministik oleh server setiap kali aset ditambah atau diubah (selaras dengan simpul `D3` dan `H` pada [fc-03-validasi-data.md](../flowchart/fc-03-validasi-data.md)).
2. **Pemulihan Kredibilitas Sumber (`PerluDiperiksa` → `TerverifikasiSumber`):** Status `PerluDiperiksa` hanya dapat naik ke `TerverifikasiSumber` setelah koordinat/geometri/atribut dicocokkan dengan dokumen sumber resmi PLN (PDF §10).
3. **Kesegaran Data Berkelanjutan (Fase 3):** Siklus `TerverifikasiSumber` ↔ `PerluDiperbarui` menjaga agar peta infrastruktur Aceh tetap mutakhir dari waktu ke waktu (`FR-AUD-004`).

## 4. Catatan `[TBD]` & `[ASUMSI]`

- **[TBD] Kriteria baku `BelumLengkap` & `PerluDiperiksa` (`OQ-028`):** Kolom mana saja yang menjadi syarat status `Lengkap` (mengingat banyak atribut pada PDF §4 bertanda *"jika tersedia"*) serta aturan pasti penandaan `PerluDiperiksa` menunggu kesepakatan PT PLN (Persero) UID Aceh.
- **[TBD] Ambang usia data pemicu `PerluDiperbarui` (`OQ-035`, Fase 3):** Batas waktu kedaluwarsa data (mis. 6 atau 12 bulan sejak `diperbarui_pada`) akan dijadikan parameter konfigurasi pada Fase 3.
- **[ASUMSI] Transisi `Lengkap` → `TerverifikasiSumber`:** Jika data diinput langsung dari sumber resmi PLN tanpa keraguan validasi, Admin/Petugas berwenang dapat memverifikasi sumber secara langsung sesuai prosedur operasional yang disepakati.

## 5. Tautan Dokumen PRD Terkait

- **Persyaratan Fungsional:** [FR-VAL-validasi-data.md](../../04-functional-requirements/FR-VAL-validasi-data.md) (`FR-VAL-005`, `FR-VAL-007`) · [FR-DASH-dashboard.md](../../04-functional-requirements/FR-DASH-dashboard.md) (`FR-DASH-001`, `FR-DASH-002`) · [FR-AUD-audit-log.md](../../04-functional-requirements/FR-AUD-audit-log.md) (`FR-AUD-004`)
- **Siklus Hidup Data:** [03-lifecycle-retensi.md](../../07-data/03-lifecycle-retensi.md)
- **Diagram Terkait:** [fc-03-validasi-data.md](../flowchart/fc-03-validasi-data.md) · [state-01-status-aset.md](state-01-status-aset.md)
