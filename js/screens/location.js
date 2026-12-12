// Layar 3: Pilih Lokasi (otomatis lewat GPS, atau pilih daerah manual).

import { ikon } from '../components/icons.js';
import { PetaView } from '../components/map-view.js';
import { state, setLokasi } from '../state.js';
import { WILAYAH } from '../config.js';
import { deteksiPosisi, wilayahTerdekat } from '../services/location.js';
import { kembali } from '../router.js';
import { esc } from '../utils/format.js';

const CATATAN_GPS = {
  belum: 'Lokasi terdeteksi secara otomatis berdasarkan GPS',
  mencari: 'Mencari lokasi Anda...',
  ok: 'Lokasi terdeteksi secara otomatis berdasarkan GPS',
  ditolak: 'Izin lokasi ditolak. Jarak dihitung dari pusat daerah.',
  gagal: 'Lokasi belum ditemukan. Jarak dihitung dari pusat daerah.',
  'tidak-ada': 'Perangkat ini tidak mendukung GPS. Jarak dihitung dari pusat daerah.',
};

export default function layarLokasi(akar) {
  // Salinan sementara; baru disimpan saat "Terapkan Filter" ditekan.
  const draf = { ...state.lokasi };
  let kata = '';

  akar.innerHTML = `
    <section class="layar-lokasi dengan-pemandangan">
      <header class="kepala-halaman">
        <a class="btn-bulat btn-bulat-kecil" href="#/peta" id="kembali" aria-label="Kembali">${ikon.kembali}</a>
        <h1>Lokasi</h1>
        <button class="btn-bulat btn-bulat-kecil" id="deteksi" aria-label="Deteksi lokasi saya">${ikon.target}</button>
      </header>
      <div class="pil-lokasi">
        <span class="pil-ikon">${ikon.pin}</span>
        <div class="pil-teks"><small>Lokasi Anda Saat Ini</small><strong id="namaWilayah"></strong></div>
        <button class="chip-mode" id="mode" type="button"></button>
      </div>
      <p class="catatan" id="catatan" aria-live="polite"></p>
      <div class="peta-mini" id="petaMini"></div>
      <h2 class="judul-bagian">Pilih Daerah Lain</h2>
      <label class="kolom-cari">${ikon.cari}<input id="cariDaerah" type="search" placeholder="Cari daerah......." autocomplete="off"></label>
      <ul class="daftar-radio" id="daftarDaerah"></ul>
      <button class="btn btn-putih btn-terapkan" id="terapkan">Terapkan Filter</button>
    </section>`;

  const petaMini = new PetaView(akar.querySelector('#petaMini'), { pusat: WILAYAH[draf.wilayah].pusat, zoom: 14, interaktif: false });

  const posisiDraf = () => (draf.mode === 'otomatis' && state.posisi ? state.posisi : WILAYAH[draf.wilayah].pusat);

  function perbarui() {
    akar.querySelector('#namaWilayah').textContent = WILAYAH[draf.wilayah].nama;
    const mode = akar.querySelector('#mode');
    mode.textContent = draf.mode === 'otomatis' ? 'Otomatis' : 'Manual';
    mode.classList.toggle('chip-aktif', draf.mode === 'otomatis');
    mode.title = draf.mode === 'otomatis' ? 'Lokasi mengikuti GPS' : 'Ketuk untuk kembali ke otomatis';
    akar.querySelector('#catatan').textContent =
      draf.mode === 'otomatis' ? CATATAN_GPS[state.statusGps] : 'Daerah dipilih manual. Jarak dihitung dari pusat daerah.';

    const p = posisiDraf();
    petaMini.setPusat(p.lat, p.lng, 14);
    petaMini.hapusPenanda();
    petaMini.tambahPenanda({
      lat: p.lat,
      lng: p.lng,
      kelas: 'anda-disini',
      html: '<span class="gelembung">Anda disini</span><i class="lingkaran"></i><i class="titik"></i>',
    });

    const cocok = Object.values(WILAYAH).filter((w) => w.nama.toLowerCase().includes(kata.toLowerCase()));
    akar.querySelector('#daftarDaerah').innerHTML = cocok.length
      ? cocok
          .map(
            (w) => `<li><label class="baris-radio"><span class="radio-pin">${ikon.pin}</span>
              <span class="radio-teks">${esc(w.singkat)}</span>
              <input type="radio" name="daerah" value="${w.id}" ${draf.wilayah === w.id ? 'checked' : ''}>
              <span class="radio radio-biru" aria-hidden="true"></span></label></li>`,
          )
          .join('')
      : '<li class="kosong-kecil">Daerah tidak ditemukan</li>';
  }

  // Pakai 'click' (bukan 'change') agar memilih daerah yang sudah terpilih pun tetap beralih ke mode manual.
  akar.querySelector('#daftarDaerah').addEventListener('click', (e) => {
    const radio = e.target.closest('input[type="radio"]');
    if (!radio) return;
    draf.wilayah = radio.value;
    draf.mode = 'manual';
    perbarui();
  });

  akar.querySelector('#cariDaerah').addEventListener('input', (e) => {
    kata = e.target.value;
    perbarui();
  });

  async function pakaiGps() {
    draf.mode = 'otomatis';
    if (state.posisi) draf.wilayah = wilayahTerdekat(state.posisi);
    perbarui();
    const p = await deteksiPosisi();
    if (p && draf.mode === 'otomatis') draf.wilayah = wilayahTerdekat(p);
    perbarui();
  }

  akar.querySelector('#mode').addEventListener('click', () => draf.mode !== 'otomatis' && pakaiGps());
  akar.querySelector('#deteksi').addEventListener('click', pakaiGps);
  akar.querySelector('#kembali').addEventListener('click', (e) => {
    e.preventDefault();
    kembali('#/peta');
  });

  akar.querySelector('#terapkan').addEventListener('click', () => {
    setLokasi({ mode: draf.mode, wilayah: draf.wilayah });
    state.petaView = null; // peta akan menyesuaikan diri ke lokasi baru
    location.hash = '#/peta';
  });

  perbarui();
  return () => petaMini.hancurkan();
}
