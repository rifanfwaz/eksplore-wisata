// Kartu hijau satu destinasi, dipakai di daftar wisata dan daftar favorit.

import { ikon } from './icons.js';
import { esc, jarakSingkat, waktu, jumlahFavorit } from '../utils/format.js';
import { teksLokasi } from '../data/destinations.js';

/**
 * @param {object} d  destinasi (sudah ada jarakKm & menit)
 * @param {{mode?:'daftar'|'favorit', dari?:string}} opsi
 */
export function htmlKartuDestinasi(d, { mode = 'daftar', dari = '' } = {}) {
  const href = `#/wisata/${d.id}${dari ? `?dari=${dari}` : ''}`;
  const baris =
    mode === 'favorit'
      ? `<div class="kartu-baris">${ikon.pin}<span>${esc(teksLokasi(d))}</span></div>`
      : `<div class="kartu-baris">${ikon.pin}<span>${esc(teksLokasi(d))}</span></div>
         <div class="kartu-baris">${ikon.hati}<span>${jumlahFavorit(d.favorit)}</span></div>
         <div class="kartu-baris">${ikon.pin}<span>${jarakSingkat(d.jarakKm)} - ${waktu(d.menit)}</span></div>`;
  return `
    <li class="kartu kartu-wisata" data-id="${esc(d.id)}">
      <a class="kartu-link" href="${href}" aria-label="Buka info ${esc(d.nama)}">
        <img class="kartu-foto" src="${esc(d.foto.thumb)}" alt="" width="62" height="56" loading="lazy">
        <div class="kartu-teks"><h3>${esc(d.nama)}</h3>${baris}</div>
      </a>
      ${mode === 'favorit' ? `<button class="kartu-hapus" data-hapus="${esc(d.id)}" aria-label="Hapus ${esc(d.nama)} dari favorit">${ikon.sampah}</button>` : ''}
      <a class="kartu-panah" href="${href}" tabindex="-1" aria-hidden="true">&gt;</a>
    </li>`;
}
