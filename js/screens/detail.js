// Layar 6: Info Wisata (detail satu destinasi).

import { ikon } from '../components/icons.js';
import { bukaDialog } from '../components/dialog.js';
import { tampilkanToast } from '../components/toast.js';
import { adalahFavorit, toggleFavorit } from '../state.js';
import { ambilDestinasi, teksLokasi } from '../data/destinations.js';
import { ambilCuaca } from '../services/weather.js';
import { linkRute, linkWhatsApp } from '../services/links.js';
import { kembali, pindah } from '../router.js';
import { esc, jarakPanjang, waktu, rupiah, rentangRupiah, jumlahFavorit } from '../utils/format.js';

const judulKata = (teks) => teks.replace(/\b(menit|jam)\b/g, (k) => k[0].toUpperCase() + k.slice(1));

function bintang(rating) {
  const penuh = Math.round(rating);
  return `<span class="bintang" role="img" aria-label="Rating ${rating} dari 5">${[1, 2, 3, 4, 5]
    .map((i) => `<span class="${i <= penuh ? '' : 'redup'}">${ikon.bintang}</span>`)
    .join('')}</span>`;
}

export default function layarDetail(akar, { argumen, params }) {
  const d = ambilDestinasi(argumen[0]);
  if (!d) {
    pindah('#/peta');
    return;
  }
  const dari = params.get('dari') === 'favorit' ? '#/favorit' : '#/peta/daftar';
  const foto = d.foto.galeri.slice(0, 3);

  akar.innerHTML = `
    <article class="detail">
      <div class="detail-hero">
        <img src="${esc(d.foto.hero)}" alt="Foto ${esc(d.nama)}">
        <button class="btn-bulat btn-bulat-kecil detail-kembali" id="kembali" aria-label="Kembali">${ikon.kembali}</button>
      </div>
      <div class="detail-lembar">
        <h1>${esc(d.nama)}</h1>
        <p class="detail-lokasi">${ikon.pin}<span>${esc(teksLokasi(d))}</span></p>

        <p class="kartu detail-deskripsi">${esc(d.deskripsi)}</p>

        <div class="dua-kolom">
          <div class="kartu kartu-info">
            <div class="info"><span class="info-ikon">${ikon.pin}</span><div><b>Jarak dari lokasi anda</b><span>${jarakPanjang(d.jarakKm)}</span></div></div>
            <div class="info"><span class="info-ikon">${ikon.jam}</span><div><b>Estimasi Waktu</b><span>${esc(judulKata(waktu(d.menit)))}</span></div></div>
          </div>
          <div class="kartu kartu-info">
            <div class="info"><span class="info-ikon">${ikon.tiket}</span><div><b>Tiket Masuk</b><span>${rentangRupiah(d.tiketMin, d.tiketMax)}</span></div></div>
            <div class="info"><span class="info-ikon">${ikon.parkir}</span><div><b>Biaya Parkir</b><span>Motor ${rupiah(d.parkirMotor)} - Mobil - ${rupiah(d.parkirMobil)}</span></div></div>
          </div>
        </div>

        <div class="kartu empat-info">
          <div><span class="info-ikon">${ikon.kalender}</span><div><b>Jam Operasional</b><span>${esc(d.jamOperasional)}</span></div></div>
          <div><span class="info-ikon bulat">${ikon.bintang}</span><div><b>Fasilitas</b><span>${esc(d.fasilitas)}</span></div></div>
          <div><span class="info-ikon">${ikon.jalan}</span><div><b>Akses Jalan</b><span>${esc(d.aksesJalan)}</span></div></div>
          <div><span class="info-ikon bulat">${ikon.uang}</span><div><b>Biaya Perjalanan</b><span>Estimasi biaya ${rentangRupiah(d.biayaMin, d.biayaMax)}</span></div></div>
        </div>

        <div class="judul-baris"><h2>Galeri Foto</h2><button id="lihatSemua">Lihat Semua &gt;</button></div>
        <ul class="galeri">
          ${foto.map((f, i) => `<li><button data-foto="${i}" aria-label="Lihat foto ${i + 1}"><img src="${esc(f)}" alt="Foto ${i + 1} ${esc(d.nama)}" loading="lazy"></button></li>`).join('')}
        </ul>

        <div class="kartu kartu-cuaca">
          <div class="cuaca" id="cuaca" aria-live="polite">
            <span class="cuaca-ikon">${ikon.berawan}</span>
            <div><small>Cuaca Hari Ini</small><strong id="suhu">-- °C</strong><small id="kondisi">Memuat...</small></div>
          </div>
          <div class="rekomendasi">
            <span class="rek-ikon">${ikon.jempol}</span>
            <div><small>Rekomendasi</small>${bintang(d.rating)}<small>${jumlahFavorit(d.favorit)} favorit</small></div>
          </div>
        </div>

        <div class="dua-kolom">
          <a class="kartu aksi" href="${esc(linkRute(d))}" target="_blank" rel="noopener">${ikon.gmaps}<div><b>Buka Rute</b><small>Untuk Melakukan Perjalanan</small></div></a>
          <button class="kartu aksi" id="favorit" type="button"></button>
        </div>
        <a class="kartu bagikan" href="${esc(linkWhatsApp(d))}" target="_blank" rel="noopener">${ikon.bagikan}<span>Bagikan Tempat Wisata Ini Ke Teman</span></a>
        ${d.dataContoh ? '<p class="catatan-data">Data tempat ini masih contoh dan perlu diperiksa kembali.</p>' : ''}
      </div>
    </article>`;

  akar.querySelector('#kembali').addEventListener('click', () => kembali(dari));

  /* Tombol favorit */
  const tombolFav = akar.querySelector('#favorit');
  function gambarFavorit() {
    const fav = adalahFavorit(d.id);
    tombolFav.classList.toggle('aktif', fav);
    tombolFav.setAttribute('aria-pressed', String(fav));
    tombolFav.innerHTML = `<span class="ikon-hati">${ikon.hati}</span><div><b>${fav ? 'Tersimpan di Favorite' : 'Simpan Favorite'}</b><small>${fav ? 'Ketuk untuk menghapus' : 'Untuk Tempat Wisata Ini'}</small></div>`;
  }
  tombolFav.addEventListener('click', () => {
    const sekarang = toggleFavorit(d.id);
    gambarFavorit();
    tampilkanToast(sekarang ? 'Disimpan ke favorit' : 'Dihapus dari favorit');
  });
  gambarFavorit();

  /* Galeri */
  const bukaGaleri = () =>
    bukaDialog({
      judul: `Galeri ${d.nama}`,
      lebar: true,
      isi: `<ul class="galeri-penuh">${d.foto.galeri.map((f, i) => `<li><img src="${esc(f)}" alt="Foto ${i + 1} ${esc(d.nama)}"></li>`).join('')}</ul>`,
    });
  akar.querySelector('#lihatSemua').addEventListener('click', bukaGaleri);
  akar.querySelectorAll('[data-foto]').forEach((b) => b.addEventListener('click', bukaGaleri));

  /* Cuaca (butuh internet; bila gagal tampil pesan) */
  let aktif = true;
  ambilCuaca(d.lat, d.lng).then((c) => {
    if (!aktif) return;
    const wadah = akar.querySelector('#cuaca');
    if (!c) {
      akar.querySelector('#suhu').textContent = '-- °C';
      akar.querySelector('#kondisi').textContent = 'Cuaca tidak tersedia';
      return;
    }
    wadah.querySelector('.cuaca-ikon').innerHTML = ikon[c.ikon];
    akar.querySelector('#suhu').textContent = `${c.min}°C – ${c.max}°C`;
    akar.querySelector('#kondisi').textContent = c.teks;
  });

  return () => {
    aktif = false;
  };
}
