# Metode Engineering AI — Pedoman Singkat

**Delapan metode, satu pemilik pekerjaan.** Ketika mengubah kode, gunakan **Karpathy + Ponytail dalam satu pemeriksaan**. Enam metode lainnya dipilih hanya jika benar-benar dibutuhkan.

```text
Permintaan pengguna
        ↓
Tentukan pemilik source dan izin
        ↓
Perubahan kode? Karpathy + Ponytail (satu pemeriksaan)
        ↓
Ada keputusan yang belum selesai? Pilih maksimal satu metode pendukung
        ↓
Perbaiki source → Periksa bukti yang tersedia → STOP
```

| Metode | Dipakai untuk | Tidak perlu ketika |
| --- | --- | --- |
| **Karpathy + Ponytail** | Perubahan kode paling sederhana **namun tetap lengkap dan aman** | Tanya jawab biasa |
| **Pstack / Poteto** | Diagnosis penyebab atau struktur yang belum jelas | Penyebab dan koreksi sudah diketahui |
| **OITS Harness (adaptasi Harness²)** | Perbaikan berulang berbasis bukti, perbandingan solusi, kualitas dan efisiensi | Solusi deterministik sudah jelas atau tidak ada bukti pembeda |
| **DeepSeek Harness** | Desain lifecycle tool/sesi yang belum terselesaikan | Pemulihan tool biasa sudah ditangani kebijakan |
| **REA** | Bukti opaque yang diperlukan, dengan hak dan provider nyata | Source/inspeksi biasa cukup atau akses tidak tersedia |
| **UI UX Pro Max** | Keputusan interaksi, layout atau aksesibilitas yang belum terselesaikan | Backend, koreksi deterministik atau prosedur UI domain sudah cukup |
| **Matt Pocock** | Arti istilah domain atau kontrak antarmodul yang belum jelas | Kontrak sudah jelas; review dua sumbu tetap wajib |

**Rujukan kanonis:** [registry/methods.json](../../registry/methods.json) memuat kondisi aktivasi, kondisi penolakan, langkah kerja, pembatasan, sumber yang dipin, dan kasus evaluasi. Saat standar dipasang ke suatu repository, salinan identik bernama `.agent-standard/methods.json` digunakan.

Metode adalah **cara kerja**, bukan agent atau plugin baru. Jika beberapa trigger cocok, pilih berdasarkan keputusan yang belum selesai. Jika prosedur biasa sudah cukup, tidak perlu metode tambahan. Lihat [aturan pemilihan](../../.agent-standard/core/engineering-and-review-methods.md#conditional-methods--one-decision-changing-trigger-only). Detail khusus Minecraft, Blockbench, UI dan proyek lainnya tetap dimiliki skill repository masing-masing.

**Batas pengujian:** Dalam ChatGPT + GitHub, selesaikan source dan pemeriksaan source. Tidak meminta localtest atau menjalankan GitHub Actions/cloud. Pengukuran efektivitas metode memerlukan pengujian agent nyata yang diizinkan kemudian.
