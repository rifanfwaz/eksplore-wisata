// Popup hijau di tengah layar (Tentang Aplikasi, Kebijakan Privasi, Tidak Ada Wisata, dll).

import { esc } from '../utils/format.js';

let nomor = 0;

/**
 * @param {object} opsi
 * @param {string} [opsi.judul]
 * @param {string} [opsi.isi]        HTML isi popup
 * @param {string} [opsi.tombol]     teks tombol bawah; `null` bila isi sudah punya tombol sendiri
 * @param {string} [opsi.ilustrasi]  HTML gambar di atas judul
 * @param {(kotak:HTMLElement, tutup:()=>void)=>void} [opsi.saatDibuka]  untuk isi interaktif
 * @param {boolean} [opsi.lebar]
 * @returns {Promise<void>} selesai saat popup ditutup
 */
export function bukaDialog({ judul = '', isi = '', tombol = 'Kembali', ilustrasi = '', saatDibuka, lebar = false } = {}) {
  return new Promise((selesai) => {
    const id = `dlg-${++nomor}`;
    const akar = document.getElementById('lapisan');
    const sebelum = document.activeElement;

    const latar = document.createElement('div');
    latar.className = 'dialog-latar';
    latar.innerHTML = `
      <div class="dialog-kartu${lebar ? ' dialog-lebar' : ''}" role="dialog" aria-modal="true" aria-labelledby="${id}">
        ${ilustrasi ? `<div class="dialog-ilustrasi">${ilustrasi}</div>` : ''}
        ${judul ? `<h2 id="${id}" class="dialog-judul">${esc(judul)}</h2>` : ''}
        <div class="dialog-isi">${isi}</div>
        ${tombol ? `<button class="btn btn-putih" data-tutup>${esc(tombol)}</button>` : ''}
      </div>`;
    akar.appendChild(latar);

    const tutup = () => {
      document.removeEventListener('keydown', saatTombol);
      latar.remove();
      sebelum?.focus?.();
      selesai();
    };
    const saatTombol = (e) => e.key === 'Escape' && tutup();
    document.addEventListener('keydown', saatTombol);

    latar.addEventListener('click', (e) => {
      if (e.target === latar || e.target.closest('[data-tutup]')) tutup();
    });
    saatDibuka?.(latar.querySelector('.dialog-kartu'), tutup);
    (latar.querySelector('[data-tutup]') || latar.querySelector('button, input'))?.focus();
  });
}
