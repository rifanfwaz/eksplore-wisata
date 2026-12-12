// Layar 8: Halaman Informasi (mode tampilan, tentang, privasi, versi).

import { ikon } from '../components/icons.js';
import { bukaDialog } from '../components/dialog.js';
import { state, setTema } from '../state.js';
import { VERSI_APP } from '../config.js';

const MODE = [
  { id: 'terang', label: 'Terang', ikon: ikon.matahari },
  { id: 'gelap', label: 'Gelap', ikon: ikon.bulan },
  { id: 'sistem', label: 'Ikuti Sistem', ikon: ikon.monitor },
];

const TENTANG = `
  <p>Peta Wisata Tasikmalaya merupakan aplikasi pemetaan destinasi wisata berbasis mobile yang dirancang untuk membantu masyarakat menemukan berbagai tempat wisata di wilayah Kota Tasikmalaya dan Kabupaten Tasikmalaya.</p>
  <p>Melalui aplikasi ini, pengguna dapat mencari destinasi wisata, melihat lokasi pada peta, mengetahui informasi tempat wisata, menyimpan destinasi favorit, serta memperoleh petunjuk arah menuju lokasi wisata.</p>`;

const PRIVASI = `
  <p>Aplikasi Peta Wisata Tasikmalaya tidak mewajibkan pengguna untuk melakukan registrasi atau login untuk mengakses fitur yang tersedia. Aplikasi dapat menggunakan izin lokasi perangkat untuk membantu menampilkan posisi pengguna dan mengetahui jarak menuju destinasi wisata. Daftar destinasi favorit disimpan secara lokal pada perangkat pengguna tanpa memerlukan akun atau database server.</p>
  <p>Aplikasi juga menyediakan integrasi dengan Google Maps untuk petunjuk arah dan WhatsApp untuk membagikan informasi destinasi wisata. Penggunaan layanan tersebut mengikuti kebijakan privasi masing-masing penyedia layanan. Pengguna disarankan menjaga keamanan perangkat karena data favorit tersimpan secara lokal. Kebijakan privasi ini dapat diperbarui apabila terdapat perubahan fitur atau pengelolaan informasi dalam aplikasi.</p>`;

export default function layarInformasi(akar) {
  akar.innerHTML = `
    <section class="layar-info dengan-pemandangan">
      <div class="info-sampul">
        <span class="info-chip">Informasi Aplikasi</span>
      </div>
      <div class="info-logo"><img src="assets/images/logo.png" alt="" width="84" height="84"></div>
      <h1 class="judul-app judul-tengah">Eksplore <span>Wisata</span></h1>
      <p class="info-sub">Jelajahi berbagai wisata dengan mudah</p>

      <div class="kartu kartu-mode">
        <h2>${ikon.bulan} Mode Tampilan</h2>
        <div class="grup-mode" role="radiogroup" aria-label="Mode tampilan"></div>
      </div>

      <ul class="kartu menu-info">
        <li><button class="menu-baris" id="tentang">${ikon.tentang}<span>Tentang Aplikasi</span><b>&gt;</b></button></li>
        <li><button class="menu-baris" id="privasi">${ikon.perisai}<span>Kebijakan Privasi</span><b>&gt;</b></button></li>
        <li class="menu-baris menu-versi">${ikon.versi}<span>Versi Aplikasi</span><b>v${VERSI_APP}</b></li>
      </ul>
    </section>`;

  const grup = akar.querySelector('.grup-mode');
  function gambarMode() {
    grup.innerHTML = MODE.map(
      (m) => `<button class="pilih-mode${state.tema === m.id ? ' aktif' : ''}" role="radio" aria-checked="${state.tema === m.id}" data-mode="${m.id}">${m.ikon}<span>${m.label}</span></button>`,
    ).join('');
  }
  gambarMode();

  grup.addEventListener('click', (e) => {
    const tombol = e.target.closest('[data-mode]');
    if (!tombol) return;
    setTema(tombol.dataset.mode);
    gambarMode();
  });

  akar.querySelector('#tentang').addEventListener('click', () => bukaDialog({ judul: 'Tentang Aplikasi', isi: TENTANG }));
  akar.querySelector('#privasi').addEventListener('click', () => bukaDialog({ judul: 'Kebijakan Privasi', isi: PRIVASI }));
}
