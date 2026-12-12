// Layar 7: Halaman Tempat Favorit.

import { ikon } from '../components/icons.js';
import { bukaDialog } from '../components/dialog.js';
import { tampilkanToast } from '../components/toast.js';
import { htmlKartuDestinasi } from '../components/destination-card.js';
import { state, toggleFavorit } from '../state.js';
import { denganJarak } from '../data/destinations.js';
import { WILAYAH } from '../config.js';
import { esc } from '../utils/format.js';
import { tunda } from '../utils/dom.js';

export default function layarFavorit(akar) {
  let kata = '';

  akar.innerHTML = `
    <section class="layar-daftar dengan-pemandangan">
      <div class="baris-cari">
        <label class="kolom-cari">${ikon.cari}<input id="cari" type="search" placeholder="Cari Favorite" autocomplete="off" aria-label="Cari favorit"></label>
        <button class="btn-bulat btn-bulat-kecil" id="filter" aria-label="Filter daerah">${ikon.filter}</button>
      </div>
      <ul class="daftar-kartu" id="hasil"></ul>
    </section>`;

  const hasil = akar.querySelector('#hasil');

  function gambar() {
    const kunci = kata.trim().toLowerCase();
    const data = state.destinasi
      .filter((d) => state.favorit.has(d.id))
      .filter((d) => !state.filterFavorit || d.wilayah === state.filterFavorit)
      .filter((d) => !kunci || d.nama.toLowerCase().includes(kunci))
      .map(denganJarak);

    if (data.length) {
      hasil.innerHTML = data.map((d) => htmlKartuDestinasi(d, { mode: 'favorit', dari: 'favorit' })).join('');
      return;
    }
    const kosongAwal = state.favorit.size === 0;
    hasil.innerHTML = `<li class="kosong"><h2>${kosongAwal ? 'Belum ada favorit' : 'Tidak ditemukan'}</h2><p>${
      kosongAwal ? 'Buka sebuah destinasi lalu ketuk "Simpan Favorite".' : 'Coba ubah kata kunci atau filter daerah.'
    }</p></li>`;
  }

  akar.querySelector('#cari').addEventListener(
    'input',
    tunda((e) => {
      kata = e.target.value;
      gambar();
    }, 150),
  );

  hasil.addEventListener('click', (e) => {
    const tombol = e.target.closest('[data-hapus]');
    if (!tombol) return;
    const id = tombol.dataset.hapus;
    const nama = state.destinasi.find((d) => d.id === id)?.nama ?? 'Tempat';
    toggleFavorit(id);
    gambar();
    tampilkanToast(`${nama} dihapus`, { aksi: () => { toggleFavorit(id); gambar(); } });
  });

  akar.querySelector('#filter').addEventListener('click', () => {
    bukaDialog({
      judul: 'Filter Daerah Wisata',
      tombol: null,
      isi: `
        <ul class="daftar-radio daftar-radio-putih">
          ${Object.values(WILAYAH)
            .map(
              (w) => `<li><label class="baris-radio"><span class="radio-pin">${ikon.pin}</span>
                <span class="radio-teks">${esc(w.singkat)}</span>
                <input type="radio" name="daerah" value="${w.id}" ${state.filterFavorit === w.id ? 'checked' : ''}>
                <span class="radio radio-biru" aria-hidden="true"></span></label></li>`,
            )
            .join('')}
        </ul>
        <button class="btn btn-putih" data-terapkan>Terapkan Filter</button>
        <button class="btn-teks" data-reset>Tampilkan semua daerah</button>`,
      saatDibuka: (kotak, tutup) => {
        let pilihan = state.filterFavorit;
        kotak.querySelectorAll('input').forEach((i) =>
          i.addEventListener('change', () => {
            pilihan = i.value;
          }),
        );
        kotak.querySelector('[data-terapkan]').addEventListener('click', () => {
          state.filterFavorit = pilihan;
          gambar();
          tutup();
        });
        kotak.querySelector('[data-reset]').addEventListener('click', () => {
          state.filterFavorit = null;
          gambar();
          tutup();
        });
      },
    });
  });

  gambar();
}
