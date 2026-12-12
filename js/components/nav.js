// Menu bawah: Peta, Favorite, Informasi.

import { ikon } from './icons.js';

const TAB = [
  { id: 'peta', label: 'Peta', href: '#/peta', ikon: ikon.peta },
  { id: 'favorit', label: 'Favorite', href: '#/favorit', ikon: ikon.hati },
  { id: 'informasi', label: 'Informasi', href: '#/informasi', ikon: ikon.informasi },
];

export function pasangNav(el) {
  el.innerHTML = TAB.map((t) => `<a class="nav-tab" href="${t.href}" data-tab="${t.id}">${t.ikon}<span>${t.label}</span></a>`).join('');
}

/** Menandai tab aktif; `null` menyembunyikan menu. */
export function setNav(el, tab) {
  el.hidden = tab === null;
  el.querySelectorAll('.nav-tab').forEach((a) => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}
