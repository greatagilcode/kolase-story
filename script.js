// Buku catatan website
const state = { foto: [], gaya: 'kotak', efek: [] };
const MAKS_FOTO = 5;

const inputFoto = document.getElementById('input-foto');
const pesan = document.getElementById('pesan');
const daftarFoto = document.getElementById('daftar-foto');

async function tambahFoto(files) {
  pesan.textContent = '';

  for (const file of files) {
    const url = URL.createObjectURL(file);
    const gambar = new Image();
    gambar.src = url;

    try {
      await gambar.decode(); // tunggu sampai foto siap
    } catch {
      URL.revokeObjectURL(url);
      pesan.textContent = 'Ada file yang tidak bisa dibaca.';
      continue;
    }

    if (state.foto.length >= MAKS_FOTO) {
      URL.revokeObjectURL(url);
      pesan.textContent = 'Maksimal 5 foto ya!';
      break;
    }

    state.foto.push({ gambar, url });
  }

  tampilkanDaftarFoto();
}

function tampilkanDaftarFoto() {
  daftarFoto.innerHTML = '';

  state.foto.forEach((item, i) => {
    const li = document.createElement('li');
    const img = document.createElement('img');
    img.src = item.url;
    img.alt = 'Foto ' + (i + 1);

    li.append(
      img,
      buatTombol('Naik', () => tukar(i, i - 1), i === 0),
      buatTombol('Turun', () => tukar(i, i + 1), i === state.foto.length - 1),
      buatTombol('Hapus', () => hapus(i), false)
    );
    daftarFoto.append(li);
  });
  gambarKolase();
}

function buatTombol(teks, aksi, mati) {
  const tombol = document.createElement('button');
  tombol.textContent = teks;
  tombol.disabled = mati;
  tombol.addEventListener('click', aksi);
  return tombol;
}

function tukar(a, b) {
  [state.foto[a], state.foto[b]] = [state.foto[b], state.foto[a]];
  tampilkanDaftarFoto();
}

function hapus(i) {
  URL.revokeObjectURL(state.foto[i].url);
  state.foto.splice(i, 1);
  pesan.textContent = '';
  tampilkanDaftarFoto();
}

inputFoto.addEventListener('change', async () => {
  await tambahFoto([...inputFoto.files]);
  inputFoto.value = ''; // supaya foto yang sama bisa dipilih lagi
});
const kanvas = document.getElementById('kanvas');
const ctx = kanvas.getContext('2d');

// Menentukan tempat tiap foto
function hitungKotak(gaya, n) {
  const x = 40, y = 200, w = 1000, h = 1520, jarak = 24;

  if (n === 1 && gaya !== 'zigzag' && gaya !== 'polaroid') {
    return [{ x, y, w, h, putar: 0 }];
  }

  return Array.from({ length: n }, (_, i) => {
    if (gaya === 'susun' || gaya === 'zigzag') {
      const t = (h - jarak * (n - 1)) / n;
      const lebar = gaya === 'zigzag' ? w * 0.75 : w;
      const geser = gaya === 'zigzag' && i % 2 === 1 ? w - lebar : 0;
      return { x: x + geser, y: y + i * (t + jarak), w: lebar, h: t, putar: 0 };
    }

    if (gaya === 'utama') {
      const atas = h * 0.6;
      if (i === 0) return { x, y, w, h: atas, putar: 0 };
      const lebar = (w - jarak * (n - 2)) / (n - 1);
      return { x: x + (i - 1) * (lebar + jarak), y: y + atas + jarak, w: lebar, h: h - atas - jarak, putar: 0 };
    }

    // gaya kotak dan polaroid
    const kolom = n === 1 ? 1 : 2;
    const baris = Math.ceil(n / kolom);
    const t = (h - jarak * (baris - 1)) / baris;
    let lebar = (w - jarak * (kolom - 1)) / kolom;
    if (i === n - 1 && n % 2 === 1) lebar = w;

    const k = { x: x + (i % kolom) * (lebar + jarak), y: y + Math.floor(i / kolom) * (t + jarak), w: lebar, h: t, putar: 0 };

    if (gaya === 'polaroid') {
      return { x: k.x + 30, y: k.y + 30, w: k.w - 60, h: k.h - 60, putar: i % 2 === 0 ? -5 : 5 };
    }
    return k;
  });
}

// Mengisi kotak tanpa membuat foto gepeng
function gambarPas(sumber, x, y, w, h) {
  const lebarAsli = sumber.naturalWidth || sumber.width;
  const tinggiAsli = sumber.naturalHeight || sumber.height;
  const skala = Math.max(w / lebarAsli, h / tinggiAsli);
  const sw = w / skala;
  const sh = h / skala;
  ctx.drawImage(sumber, (lebarAsli - sw) / 2, (tinggiAsli - sh) / 2, sw, sh, x, y, w, h);
}

function gambarKolase() {
    document.getElementById('tombol-unduh').disabled = state.foto.length === 0; // baris baru
  ctx.fillStyle = '#f4ede4';
  ctx.fillRect(0, 0, kanvas.width, kanvas.height);

  const kotak = hitungKotak(state.gaya, state.foto.length);

  state.foto.forEach((item, i) => {
    const k = kotak[i];
    const sumber = ambilHasil(item);

    ctx.save();
    ctx.translate(k.x + k.w / 2, k.y + k.h / 2);
    ctx.rotate((k.putar * Math.PI) / 180);

    if (state.gaya === 'polaroid') {
      ctx.fillStyle = 'white';
      ctx.fillRect(-k.w / 2, -k.h / 2, k.w, k.h);
      gambarPas(sumber, -k.w / 2 + 20, -k.h / 2 + 20, k.w - 40, k.h - 100);
    } else {
      gambarPas(sumber, -k.w / 2, -k.h / 2, k.w, k.h);
    }

    ctx.restore();
  });
}

document.querySelectorAll('input[name="gaya"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    state.gaya = radio.value;
    gambarKolase();
  });
});

gambarKolase();
function olahFoto(gambar, efek) {
  const skala = Math.min(1, 2000 / Math.max(gambar.naturalWidth, gambar.naturalHeight));
  const salinan = document.createElement('canvas');
  salinan.width = Math.round(gambar.naturalWidth * skala);
  salinan.height = Math.round(gambar.naturalHeight * skala);

  const c = salinan.getContext('2d');
  c.drawImage(gambar, 0, 0, salinan.width, salinan.height);

  const data = c.getImageData(0, 0, salinan.width, salinan.height);
  const p = data.data; // urutannya: merah, hijau, biru, transparan

  for (let i = 0; i < p.length; i += 4) {
    let r = p[i], g = p[i + 1], b = p[i + 2];

    if (efek.includes('ngejreng')) {
      const abu = 0.299 * r + 0.587 * g + 0.114 * b;
      r = abu + (r - abu) * 1.5;
      g = abu + (g - abu) * 1.5;
      b = abu + (b - abu) * 1.5;
    }
    if (efek.includes('hitamputih')) {
      r = g = b = 0.299 * r + 0.587 * g + 0.114 * b;
    }
    if (efek.includes('sepia')) {
      [r, g, b] = [
        0.393 * r + 0.769 * g + 0.189 * b,
        0.349 * r + 0.686 * g + 0.168 * b,
        0.272 * r + 0.534 * g + 0.131 * b,
      ];
    }
    if (efek.includes('cerah')) {
      r *= 1.2; g *= 1.2; b *= 1.2;
    }
    if (efek.includes('kontras')) {
      r = (r - 128) * 1.3 + 128;
      g = (g - 128) * 1.3 + 128;
      b = (b - 128) * 1.3 + 128;
    }

    p[i] = r; p[i + 1] = g; p[i + 2] = b;
  }

  c.putImageData(data, 0, 0);
  return salinan;
}

// Mengolah ulang hanya kalau pilihan efek berubah
function ambilHasil(item) {
  if (state.efek.length === 0) return item.gambar;

  const kunci = state.efek.join(',');
  if (item.kunci !== kunci) {
    item.hasil = olahFoto(item.gambar, state.efek);
    item.kunci = kunci;
  }
  return item.hasil;
}

const kotakEfek = document.querySelectorAll('input[name="efek"]');

kotakEfek.forEach((kotak) => {
  kotak.addEventListener('change', () => {
    state.efek = [...kotakEfek].filter((k) => k.checked).map((k) => k.value);
    gambarKolase();
  });
});
const tombolUnduh = document.getElementById('tombol-unduh');
const tombolReset = document.getElementById('tombol-reset');

function unduhKolase() {
  if (state.foto.length === 0) return;

  kanvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kolase-story.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}

function mulaiUlang() {
  state.foto.forEach((item) => URL.revokeObjectURL(item.url));
  state.foto = [];
  state.efek = [];
  state.gaya = 'kotak';

  kotakEfek.forEach((k) => (k.checked = false));
  document.querySelector('input[name="gaya"][value="kotak"]').checked = true;
  pesan.textContent = '';

  tampilkanDaftarFoto();
}

tombolUnduh.addEventListener('click', unduhKolase);
tombolReset.addEventListener('click', mulaiUlang);