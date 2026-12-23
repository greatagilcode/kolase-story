# TAHAPAN: Cara Membuat Website Kolase Story

Dokumen ini menjelaskan **cara** membuatnya. Baca [ISSUE.md](ISSUE.md) dulu untuk tahu apa yang mau dibuat.

## 1. Aturan untuk AI Pelaksana

- Baca `ISSUE.md` sebelum mulai, dan penuhi semua ketentuan serta kriteria selesainya.
- Kerjakan tahap **berurutan**, satu tahap setiap kali. Jangan lanjut sebelum bagian "Cek berhasil" lolos.
- Pakai hanya **HTML, CSS, dan JavaScript biasa**. Tanpa framework, library, atau server.
- Pakai `<script src="script.js">` biasa di akhir `<body>` (bukan `type="module"`), supaya website bisa dibuka dengan klik dua kali.
- Gunakan nama file, `id`, dan fungsi persis seperti di dokumen ini.
- Jelaskan setiap kode kepada pengguna: **apa** fungsinya dan **kenapa** diperlukan, dengan bahasa sederhana. Pengguna adalah pemula.
- Simpan dengan Git setiap satu tahap selesai.
- Untuk hal yang butuh akun pengguna (login, membuat repository), minta pengguna yang melakukannya.

## 2. Kenalan dengan Alat

| Alat | Tugasnya | Perumpamaan |
|---|---|---|
| HTML | Membuat bagian-bagian halaman | Tulang dan kerangka rumah |
| CSS | Mengatur warna, ukuran, posisi | Cat dan dekorasi rumah |
| JavaScript | Membuat website bisa bereaksi | Otak yang menerima perintah |
| Git | Menyimpan riwayat perubahan | Tombol "save" pada game |
| GitHub | Menyimpan proyek di internet | Lemari online |

## 3. Susunan File

```
kolase-story/
├── index.html   (isi halaman)
├── style.css    (tampilan)
├── script.js    (cara kerja)
├── README.md    (penjelasan proyek)
├── ISSUE.md     (apa yang mau dibuat)
└── TAHAPAN.md   (cara membuatnya)
```

**Kenapa dipisah?** Seperti kotak alat tulis: pensil, penghapus, dan penggaris punya tempat masing-masing, jadi mudah dicari saat ada yang rusak.

## 4. Tahapan Pengerjaan

### Tahap 0: Siapkan Alat

- [ ] Pasang **VS Code** (buku tulis untuk kode).
- [ ] Pasang **Git** dari git-scm.com.
- [ ] Buat akun di **github.com**.
- [ ] Siapkan browser (Chrome, Edge, Firefox, atau Safari).

**Kenapa:** sebelum memasak, siapkan dulu panci dan kompornya.

**Cek berhasil:** perintah `git --version` di terminal menampilkan nomor versi.

### Tahap 1: Buat Folder dan Mulai Git

- [ ] Buat folder `kolase-story` beserta `index.html`, `style.css`, `script.js`, dan `README.md` (taruh juga `ISSUE.md` dan `TAHAPAN.md` di sana), lalu buka di VS Code.
- [ ] Jalankan di terminal VS Code:

```bash
git config --global user.name "Nama Kamu"
git config --global user.email "email@kamu.com"
git init
git branch -M main
git add .
git commit -m "Awal proyek"
```

**Kenapa:**
- `git config` memberi tahu Git siapa yang menyimpan (seperti menulis nama di buku). Cukup sekali per komputer.
- `git init` menyuruh Git mulai mengawasi folder ini.
- `git add` memilih apa yang mau disimpan, `git commit` menyimpannya dengan catatan.

**Cek berhasil:** `git log` menampilkan "Awal proyek".

### Tahap 2: Kerangka Halaman (`index.html`)

- [ ] Buat struktur dasar HTML5 dengan `lang="id"`, `meta charset`, dan `meta viewport`.
- [ ] Hubungkan `style.css` dan `script.js`.
- [ ] Buat bagian-bagian berikut:

| Elemen | `id` | Kenapa diperlukan |
|---|---|---|
| Input file (`multiple`, `accept="image/jpeg,image/png,image/webp"`) | `input-foto` | Pintu masuk foto |
| Paragraf pesan | `pesan` | Tempat memberi tahu jika ada masalah |
| Daftar | `daftar-foto` | Melihat foto yang sudah dipilih |
| Grup radio `name="gaya"` | `pilihan-gaya` | Radio hanya bisa dipilih **satu** |
| Grup checkbox `name="efek"` | `pilihan-efek` | Checkbox bisa dipilih **banyak** |
| Canvas 1080 × 1920 | `kanvas` | Kertas gambar tempat kolase dibuat |
| Tombol | `tombol-unduh` | Membawa pulang hasil |
| Tombol | `tombol-reset` | Mengulang dari awal |

Nilai radio (`value`): `susun`, `kotak` (terpilih awal), `utama`, `zigzag`, `polaroid`.
Nilai checkbox (`value`): `cerah`, `kontras`, `ngejreng`, `sepia`, `hitamputih`.

**Kenapa `meta viewport`:** supaya tulisan tidak jadi kecil sekali di HP.

**Cek berhasil:** semua bagian terlihat, walau masih polos.

**Simpan:** `git add .` lalu `git commit -m "Tambah kerangka HTML"`

### Tahap 3: Percantik (`style.css`)

- [ ] Halaman di tengah, lebar maksimal sekitar 480px, utamakan tampilan HP.
- [ ] Setiap langkah dibuat seperti "kartu" dengan jarak yang lega.
- [ ] Tombol dan pilihan cukup besar untuk disentuh jari.
- [ ] Canvas: `width: 100%`, `max-width: 360px`, `height: auto`.
- [ ] Foto kecil di daftar: ukuran sama besar, `object-fit: cover`.

**Kenapa canvas dikecilkan lewat CSS:** gambar aslinya tetap besar dan tajam, hanya **tampilannya** yang diperkecil. Seperti melihat poster dari jauh.

**Cek berhasil:** tampilan rapi di layar HP (coba lewat mode perangkat di DevTools).

**Simpan:** `git commit -am "Tambah tampilan CSS"`

### Tahap 4: Memilih Foto (`script.js`)

- [ ] Buat "buku catatan" website:

```js
const state = { foto: [], gaya: 'kotak', efek: [] };
```

- [ ] `tambahFoto(files)`: ubah setiap file menjadi gambar (`URL.createObjectURL`, tunggu sampai gambar selesai dimuat), lalu masukkan ke `state.foto`.
- [ ] Batas 5: jika berlebih, ambil yang muat saja dan tulis pesan "Maksimal 5 foto ya!".
- [ ] Jika gambar gagal dibaca, lewati dan tampilkan pesan.
- [ ] Kosongkan `input.value` setelah dipakai, supaya foto yang sama bisa dipilih lagi.
- [ ] `tampilkanDaftarFoto()`: tampilkan foto kecil dengan tombol **Naik**, **Turun**, **Hapus**.

**Kenapa pakai `state`:** semua pilihan dicatat di satu tempat, seperti daftar belanja. Setiap daftar berubah, tampilan digambar ulang mengikuti daftar.

**Kenapa ada Naik/Turun:** urutan foto menentukan posisinya di kolase.

**Cek berhasil:** pilih 7 foto, hanya 5 masuk. Hapus dan tukar urutan berfungsi.

**Simpan:** `git commit -am "Tambah pemilihan foto"`

### Tahap 5: Menyusun Kolase dengan 5 Gaya

Area foto di canvas: mulai dari x=40, y=200, lebar 1000, tinggi 1520, jarak antarfoto 24. Latar krem `#f4ede4`.

**Kenapa atas dan bawah dikosongkan:** Instagram menaruh nama akun di atas dan kolom balasan di bawah. Foto jangan sampai tertutup.

- [ ] `hitungKotak(gaya, jumlah)`: menghasilkan daftar kotak `{x, y, w, h, putar}`, satu kotak per foto.

| Gaya | Susunan |
|---|---|
| `susun` | Ditumpuk ke bawah, sama tinggi |
| `kotak` | 2 kolom. Foto ganjil terakhir melebar penuh. 1 foto = penuh |
| `utama` | Foto pertama besar di atas (60%), sisanya berjajar di bawah. 1 foto = penuh |
| `zigzag` | Lebar 75%, bergantian kiri dan kanan |
| `polaroid` | Posisi seperti `kotak`, agak diperkecil, bingkai putih (bawah lebih tebal), miring bergantian ±5 derajat |

- [ ] `gambarPas(ctx, sumber, kotak)`: isi kotak penuh dengan memotong bagian tepi dari tengah, tanpa membuat foto gepeng.
- [ ] `gambarKolase()`: bersihkan canvas, warnai latar, lalu gambar setiap foto sesuai kotaknya.
- [ ] Panggil `gambarKolase()` setiap foto atau gaya berubah.

**Perumpamaan:** `hitungKotak` seperti menggambar garis pensil tempat foto akan ditempel. `gambarPas` seperti menggunting tepi foto agar pas. `gambarKolase` adalah saat menempelnya.

**Cek berhasil:** coba 5 gaya × 1 sampai 5 foto. Tidak ada foto gepeng atau keluar area.

**Simpan:** `git commit -am "Tambah 5 gaya kolase"`

### Tahap 6: Menambahkan 5 Efek

Gambar terdiri dari titik-titik kecil bernama **piksel**. Setiap piksel punya campuran warna merah, hijau, dan biru. Efek artinya **mengubah angka warna** tersebut.

| Efek | Yang dilakukan |
|---|---|
| `cerah` | Kalikan warna dengan 1,2 |
| `kontras` | `(warna − 128) × 1,3 + 128` |
| `ngejreng` | Naikkan saturasi menjadi 1,5 |
| `sepia` | Rumus sepia standar (cokelat seperti foto lama) |
| `hitamputih` | `abu = 0,299×merah + 0,587×hijau + 0,114×biru` |

- [ ] `olahFoto(gambar, daftarEfek)`: salin foto ke canvas sementara (sisi terpanjang maksimal 2000px), ubah pikselnya dengan `getImageData` / `putImageData`, kembalikan canvas itu.
- [ ] Terapkan dengan urutan tetap: `ngejreng`, `hitamputih`, `sepia`, `cerah`, `kontras`.
- [ ] Simpan hasilnya di setiap item `state.foto`. Hitung ulang hanya saat efek berubah atau ada foto baru.

**Jangan pakai `ctx.filter`.** Fitur itu belum aktif secara bawaan di Safari, termasuk iPhone. Mengubah piksel langsung lebih aman.

**Kenapa pakai canvas sementara:** foto asli tidak rusak, sehingga efek bisa dilepas lagi. Seperti memberi warna pada fotokopi, bukan pada foto asli. Latar dan bingkai juga tidak ikut berubah.

**Cek berhasil:** tiap efek terlihat, bisa digabung, dan hilang saat centang dilepas.

**Simpan:** `git commit -am "Tambah 5 efek foto"`

### Tahap 7: Unduh dan Mulai Ulang

- [ ] `unduhKolase()`: ubah canvas menjadi PNG (`canvas.toBlob`), lalu unduh sebagai `kolase-story.png`.
- [ ] Tombol Unduh nonaktif jika belum ada foto.
- [ ] Mulai Ulang: kosongkan foto dan efek, kembalikan gaya ke `kotak`.

**Kenapa tombol dinonaktifkan:** supaya pengguna tidak mengunduh kertas kosong.

**Cek berhasil:** file terunduh berukuran 1080 × 1920 dan sama dengan pratinjau.

**Simpan:** `git commit -am "Tambah unduh dan reset"`

### Tahap 8: Kirim ke GitHub

- [ ] Isi `README.md`: nama proyek, gunanya, cara memakai, teknologi yang dipakai.
- [ ] Simpan: `git commit -am "Tambah README"`
- [ ] Di GitHub, klik **New repository**, beri nama `kolase-story`, pilih **Public**, jangan centang tambahan README.
- [ ] Hubungkan dan kirim (ganti `USERNAME`):

```bash
git remote add origin https://github.com/USERNAME/kolase-story.git
git push -u origin main
```

**Kenapa:** `remote add` memberi tahu Git alamat lemari online. `push` memasukkan proyek ke lemari itu. Jika diminta, login lewat jendela browser.

**Cek berhasil:** file terlihat di halaman repository.

### Tahap 9: Terbitkan Website

- [ ] Buka **Settings → Pages** di repository.
- [ ] Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
- [ ] Tunggu beberapa menit, buka `https://USERNAME.github.io/kolase-story/`.

**Kenapa:** GitHub Pages memajang website gratis supaya bisa dibuka dari HP.

**Cek berhasil:** alamat tersebut terbuka di HP.

## 5. Jika Ada Masalah

| Gejala | Yang diperiksa |
|---|---|
| Tombol tidak bereaksi | Buka Console (F12), baca pesan merah |
| CSS atau JS tidak jalan | Nama dan lokasi file di `index.html` |
| Canvas kosong | Apakah `gambarKolase()` dipanggil setelah foto selesai dimuat |
| Website online belum berubah | Sudah `commit` dan `push`? Tunggu sebentar, lalu muat ulang |
