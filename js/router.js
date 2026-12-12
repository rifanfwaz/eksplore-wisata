// Router sederhana berbasis hash (#/peta, #/wisata/id, ...), cocok untuk GitHub Pages.

import { setNav } from './components/nav.js';

/** Setiap rute: pola alamat, modul layar (dimuat saat dibutuhkan), dan tab menu yang aktif. */
const RUTE = [
  { pola: /^$/, modul: () => import('./screens/map.js'), tab: 'peta' }, // halaman pertama langsung peta
  { pola: /^peta$/, modul: () => import('./screens/map.js'), tab: 'peta' },
  { pola: /^peta\/lokasi$/, modul: () => import('./screens/location.js'), tab: 'peta' },
  { pola: /^peta\/filter$/, modul: () => import('./screens/filter.js'), tab: 'peta' },
  { pola: /^peta\/daftar$/, modul: () => import('./screens/list.js'), tab: 'peta' },
  { pola: /^wisata\/([\w-]+)$/, modul: () => import('./screens/detail.js'), tab: (p) => (p.get('dari') === 'favorit' ? 'favorit' : 'peta') },
  { pola: /^favorit$/, modul: () => import('./screens/favorites.js'), tab: 'favorit' },
  { pola: /^informasi$/, modul: () => import('./screens/info.js'), tab: 'informasi' },
];

let bersihkan = null;
let nomorRender = 0;
let jumlahPindah = 0;

export function pindah(hash) {
  location.hash = hash;
}

/** Kembali satu langkah bila pengguna datang dari dalam aplikasi, kalau tidak ke `cadangan`. */
export function kembali(cadangan = '#/peta') {
  if (jumlahPindah > 1) history.back();
  else pindah(cadangan);
}

function bacaAlamat() {
  const [jalur, kueri = ''] = location.hash.replace(/^#\/?/, '').split('?');
  return { jalur: jalur.replace(/\/$/, ''), params: new URLSearchParams(kueri) };
}

async function tampilkan({ akar, nav }) {
  const giliran = ++nomorRender;
  const { jalur, params } = bacaAlamat();
  const rute = RUTE.find((r) => r.pola.test(jalur));
  if (!rute) return pindah('#/peta');

  jumlahPindah++;
  bersihkan?.();
  bersihkan = null;

  const tab = typeof rute.tab === 'function' ? rute.tab(params) : rute.tab;
  setNav(nav, tab);
  akar.parentElement.classList.toggle('tanpa-nav', tab === null);

  const modul = await rute.modul();
  if (giliran !== nomorRender) return; // pengguna sudah pindah lagi

  akar.replaceChildren();
  akar.scrollTop = 0;
  const argumen = rute.pola.exec(jalur).slice(1);
  const hasil = await modul.default(akar, { argumen, params });
  if (giliran !== nomorRender) {
    hasil?.();
    return;
  }
  bersihkan = typeof hasil === 'function' ? hasil : null;
  akar.focus({ preventScroll: true });
}

export function mulaiRouter(unsur) {
  window.addEventListener('hashchange', () => tampilkan(unsur));
  return tampilkan(unsur);
}
