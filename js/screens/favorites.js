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

// Ikon tempat sampah di dalam lingkaran putih (sesuai desain).
const ILUSTRASI_HAPUS = `<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true" focusable="false">
  <circle cx="40" cy="40" r="36" fill="none" stroke="#fff" stroke-width="5"/>
  <path fill="#fff" d="M32 20h16l2 4h10v5H20v-5h10zM24 33h32l-2.5 27a3 3 0 0 1-3 2.7h-21a3 3 0 0 1-3-2.7z"/>
  <path fill="#3f7a5e" d="M31 38h3v19h-3zm7.5 0h3v19h-3zm7.5 0h3v19h-3z"/>
</svg>`;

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
    bukaDialog({
      judul: 'Hapus Destinasi?',
      ilustrasi: ILUSTRASI_HAPUS,
      tombol: null,
      isi: `<p>Apakah Anda yakin ingin menghapus destinasi ini dari daftar favorit?</p>
        <div class="dialog-baris">
          <button class="btn btn-putih" data-batal>Batal</button>
          <button class="btn btn-putih" data-yakin>Hapus</button>
        </div>`,
      saatDibuka: (kotak, tutup) => {
        kotak.querySelector('[data-batal]').addEventListener('click', tutup);
        kotak.querySelector('[data-yakin]').addEventListener('click', () => {
          toggleFavorit(id);
          gambar();
          tutup();
          tampilkanToast(`${nama} dihapus dari favorit`);
        });
      },
    });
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
