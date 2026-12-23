# ISSUE: Website Kolase Foto untuk Instagram Story

Dokumen ini menjelaskan **apa** yang mau dibuat. Cara membuatnya ada di [TAHAPAN.md](TAHAPAN.md).

## 1. Masalah dan Tujuan

**Masalah:** Saya sering bingung memilih foto dan menyusunnya menjadi kolase untuk Instagram Story.

**Tujuan:** Membuat website sederhana. Pengguna memilih foto, memilih gaya, memilih efek, melihat hasilnya langsung, lalu mengunduh gambar.

**Bayangkan begini:** website ini seperti **meja prakarya**. Kamu menaruh foto di meja, memilih cara menempelnya, memberi hiasan warna, lalu membawa pulang hasilnya.

## 2. Ketentuan Fitur

| Hal | Ketentuan |
|---|---|
| Jumlah foto | 1 sampai **maksimal 5** |
| Gaya kolase | 5 pilihan, dipakai satu per satu |
| Efek | 5 pilihan, boleh digabung (paling banyak 5) |
| Ukuran hasil | 1080 × 1920 piksel (bentuk tegak 9:16 untuk Story) |
| Hasil unduhan | `kolase-story.png` |
| Privasi | Foto **tidak dikirim ke internet**, hanya diolah di perangkat pengguna |

> Asumsi: "berbagai gaya" diartikan 5 susunan kolase, dan "maksimal 5 efek" diartikan ada 5 efek yang boleh dicentang bersamaan.

## 3. Teknologi

- HTML
- CSS
- JavaScript
- Git & GitHub

## 4. Gambaran Tampilan

```
[ Judul: Kolase Story ]
[ 1. Pilih Foto ]   → daftar foto kecil (naik, turun, hapus)
[ 2. Pilih Gaya ]   → 5 tombol pilihan
[ 3. Pilih Efek ]   → 5 kotak centang
[ 4. Hasil ]        → pratinjau kolase
[ Unduh ]  [ Mulai Ulang ]
```

## 5. Kriteria Selesai

- [ ] Memilih lebih dari 5 foto (sekaligus atau bertahap) tetap maksimal 5.
- [ ] Foto tegak dan mendatar tidak gepeng.
- [ ] Foto yang sudah dihapus bisa dipilih lagi.
- [ ] File yang rusak atau bukan gambar tidak membuat website macet.
- [ ] Semua efek bekerja di HP Android dan iPhone.
- [ ] Unduhan berhasil di HP. Di iPhone, hasilnya bisa masuk ke aplikasi **File**, lalu simpan ke Foto sebelum diunggah ke Story.

## 6. Ide Tambahan (Setelah Semua Selesai)

- Tombol **Acak** untuk mencoba urutan dan gaya secara acak (membantu saat bingung).
- Pilihan warna latar.
- Menambahkan tulisan atau stiker.
- Tombol **Bagikan** langsung dari HP.
