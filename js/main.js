// Titik masuk aplikasi.

import { terapkanTema } from './state.js';
import { muatDestinasi } from './data/destinations.js';
import { pasangNav } from './components/nav.js';
import { mulaiRouter } from './router.js';

async function mulai() {
  terapkanTema();

  const akar = document.getElementById('layar');
  const nav = document.getElementById('nav');
  pasangNav(nav);

  try {
    await muatDestinasi();
  } catch (galat) {
    console.error(galat);
    akar.innerHTML = `
      <div class="galat">
        <h1>Data tidak bisa dimuat</h1>
        <p>Buka aplikasi lewat server (mis. ekstensi <b>Live Server</b> di VS Code atau GitHub Pages), bukan dengan klik dua kali pada <code>index.html</code>.</p>
      </div>`;
    return;
  }

  mulaiRouter({ akar, nav });
  daftarkanServiceWorker();
}

/** Service worker hanya di situs https (bukan localhost) supaya tidak mengganggu saat pengembangan. */
function daftarkanServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

mulai();
