// Layar 2: Halaman Peta. Peta polos (Lokasi Saya + nama daerah); wisata dicari lewat Filter Wisata.

import { ikon } from '../components/icons.js';
import { PetaView } from '../components/map-view.js';
import { state, on, posisiEfektif } from '../state.js';
import { PETA } from '../config.js';
import { esc } from '../utils/format.js';

export default function layarPeta(akar) {
  akar.innerHTML = `
    <section class="layar-peta">
      <div class="peta" id="peta" role="application" aria-label="Peta wisata"></div>
      <div class="peta-atas">
        <a class="btn btn-primer btn-filter" href="#/peta/filter">Filter Wisata <span aria-hidden="true">&gt;</span></a>
        <a class="btn-bulat" href="#/peta/lokasi" aria-label="Pilih lokasi">${ikon.target}</a>
      </div>
      <div class="peta-kontrol">
        <button class="btn-bulat" id="keSaya" aria-label="Ke lokasi saya">${ikon.navigasi}</button>
        <div class="zoom">
          <button id="zoomMasuk" aria-label="Perbesar peta">${ikon.plus}</button>
          <button id="zoomKeluar" aria-label="Perkecil peta">${ikon.minus}</button>
        </div>
      </div>
    </section>`;

  const wadah = akar.querySelector('#peta');
  let sudahGeser = false;

  const awal = state.petaView || { ...posisiEfektif(), zoom: 12 };
  const peta = new PetaView(wadah, {
    pusat: awal,
    zoom: awal.zoom,
    saatGeser: (v) => {
      sudahGeser = true;
      state.petaView = v;
    },
  });

  function gambarPenanda() {
    peta.hapusPenanda();
    const saya = posisiEfektif();

    PETA.labelDaerah.forEach((d) =>
      peta.tambahPenanda({ lat: d.lat, lng: d.lng, kelas: 'label-daerah', html: `<span>${esc(d.nama)}</span>` }),
    );
    peta.tambahPenanda({
      lat: saya.lat,
      lng: saya.lng,
      kelas: 'penanda-saya',
      html: '<i></i><span>Lokasi Saya</span>',
    });
  }

  function pandanganAwal() {
    const saya = posisiEfektif();
    peta.setPusat(saya.lat, saya.lng, 13);
  }

  gambarPenanda();
  if (!state.petaView) pandanganAwal();

  akar.querySelector('#zoomMasuk').addEventListener('click', () => peta.zoomMasuk());
  akar.querySelector('#zoomKeluar').addEventListener('click', () => peta.zoomKeluar());
  akar.querySelector('#keSaya').addEventListener('click', () => {
    const saya = posisiEfektif();
    peta.setPusat(saya.lat, saya.lng, Math.max(peta.z, 14));
    sudahGeser = true;
    state.petaView = peta.getPandangan();
  });

  // Saat GPS selesai mencari atau lokasi diganti, gambar ulang penanda.
  const berhenti = on('lokasi', () => {
    gambarPenanda();
    if (!sudahGeser && !state.petaView) pandanganAwal();
  });

  return () => {
    berhenti();
    peta.hancurkan();
  };
}
