// Pesan singkat di bawah layar, dengan tombol aksi opsional (mis. "Batalkan").

import { esc } from '../utils/format.js';

let timer;

export function tampilkanToast(teks, { aksi, labelAksi = 'Batalkan' } = {}) {
  const akar = document.getElementById('lapisan');
  akar.querySelector('.toast')?.remove();
  clearTimeout(timer);

  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span>${esc(teks)}</span>${aksi ? `<button type="button">${esc(labelAksi)}</button>` : ''}`;
  akar.appendChild(el);

  el.querySelector('button')?.addEventListener('click', () => {
    aksi();
    el.remove();
  });
  timer = setTimeout(() => el.remove(), aksi ? 5000 : 2400);
}
