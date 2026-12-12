// Layar 5: Cari Destinasi Wisata (hasil filter + pencarian).

import { ikon } from '../components/icons.js';
import { htmlKartuDestinasi } from '../components/destination-card.js';
import { state } from '../state.js';
import { cariDestinasi } from '../data/destinations.js';
import { WILAYAH } from '../config.js';
import { tunda } from '../utils/dom.js';

export default function layarDaftar(akar) {
  akar.innerHTML = `
    <section class="layar-daftar dengan-pemandangan">
      <div class="baris-cari">
        <label class="kolom-cari">${ikon.cari}<input id="cari" type="search" placeholder="Cari destinasi...." autocomplete="off" aria-label="Cari destinasi"></label>
        <a class="btn-bulat btn-bulat-kecil" href="#/peta/filter" aria-label="Filter destinasi">${ikon.filter}</a>
      </div>
      <ul class="daftar-kartu" id="hasil"></ul>
    </section>`;

  const hasil = akar.querySelector('#hasil');

  function isi(kata = '') {
    const data = cariDestinasi({ kategori: state.filter.kategori, urut: state.filter.urut, kata });
    hasil.innerHTML = data.length
      ? data.map((d) => htmlKartuDestinasi(d)).join('')
      : `<li class="kosong"><h2>Tidak ada destinasi</h2><p>${
          kata ? 'Coba kata kunci lain.' : `Belum ada data wisata untuk ${WILAYAH[state.lokasi.wilayah].nama}.`
        }</p></li>`;
  }

  akar.querySelector('#cari').addEventListener('input', tunda((e) => isi(e.target.value), 150));
  isi();
}
