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