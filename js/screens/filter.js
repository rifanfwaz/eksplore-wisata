// Layar 4: Filter Destinasi (kategori + urutan).

import { ikon, ilustrasiKosong } from '../components/icons.js';
import { bukaDialog } from '../components/dialog.js';
import { KATEGORI, URUTAN } from '../config.js';
import { state } from '../state.js';
import { cariDestinasi } from '../data/destinations.js';
import { kembali, pindah } from '../router.js';
import { esc } from '../utils/format.js';

export default function layarFilter(akar) {
  const draf = { ...state.filter };

  akar.innerHTML = `
    <section class="layar-filter dengan-pemandangan">
      <header class="kepala-filter">
        <h1>Filter Destinasi</h1>
        <button class="tombol-tutup" id="tutup" aria-label="Tutup filter">${ikon.tutup}</button>
      </header>
      <div class="kartu panel-filter">
        <fieldset>
          <legend>Kategori Tempat Wisata</legend>
          <ul class="daftar-kategori">
            ${KATEGORI.map(
              (k) => `<li><label class="baris-kategori">
                  <img src="${esc(k.gambar)}" alt="" width="52" height="52">
                  <span class="kategori-pil"><span>${esc(k.nama)}</span>
                    <input type="radio" name="kategori" value="${k.id}" data-kat>
                    <span class="radio" aria-hidden="true"></span></span>
                </label></li>`,
            ).join('')}
          </ul>
        </fieldset>
        <fieldset>
          <legend>Urutkan Berdasarkan</legend>
          <ul class="daftar-urutan">
            ${URUTAN.map(
              (u) => `<li><label class="baris-urutan"><span>${esc(u.nama)}</span>
                  <input type="radio" name="urut" value="${u.id}" data-urut>
                  <span class="radio radio-terbalik" aria-hidden="true"></span></label></li>`,
            ).join('')}
          </ul>
        </fieldset>
        <button class="btn btn-putih" id="terapkan">Terapkan Filter</button>
      </div>
    </section>`;

  const tandai = () => {
    akar.querySelectorAll('[data-kat]').forEach((i) => (i.checked = i.value === draf.kategori));
    akar.querySelectorAll('[data-urut]').forEach((i) => (i.checked = i.value === draf.urut));
  };
  tandai();

  // Mengetuk kategori yang sudah dipilih akan membatalkannya (artinya: semua kategori).
  akar.querySelectorAll('.baris-kategori').forEach((baris) => {
    baris.addEventListener('click', (e) => {
      e.preventDefault();
      const id = baris.querySelector('input').value;
      draf.kategori = draf.kategori === id ? null : id;
      tandai();
    });
  });
  akar.querySelectorAll('[data-urut]').forEach((i) =>
    i.addEventListener('change', () => {
      draf.urut = i.value;
    }),
  );

  akar.querySelector('#tutup').addEventListener('click', () => kembali('#/peta'));

  akar.querySelector('#terapkan').addEventListener('click', () => {
    const hasil = cariDestinasi({ kategori: draf.kategori });
    if (!hasil.length) {
      const kat = KATEGORI.find((k) => k.id === draf.kategori);
      bukaDialog({
        judul: 'Tidak Ada Wisata',
        ilustrasi: ilustrasiKosong,
        isi: `<p>Maaf, saat ini belum ada<br>destinasi wisata ${esc(kat ? kat.kata : '')} di wilayah ini.</p>`,
        tombol: 'Mengerti',
      });
      return;
    }
    state.filter = { ...draf };
    pindah('#/peta/daftar');
  });
}
