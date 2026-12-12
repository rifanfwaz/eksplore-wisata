// Membaca data wisata dan menyaring/mengurutkannya.

import { state, posisiEfektif } from '../state.js';
import { WILAYAH } from '../config.js';
import { jarakKm, perkiraanMenit } from '../utils/geo.js';

export async function muatDestinasi() {
  const res = await fetch('data/destinations.json');
  if (!res.ok) throw new Error(`Gagal memuat data wisata (${res.status})`);
  state.destinasi = await res.json();
}

/** Menambahkan jarak & estimasi waktu dari posisi pengguna ke sebuah destinasi. */
export function denganJarak(d) {
  const p = posisiEfektif();
  const km = jarakKm(p.lat, p.lng, d.lat, d.lng);
  return { ...d, jarakKm: km, menit: perkiraanMenit(km) };
}

export function ambilDestinasi(id) {
  const d = state.destinasi.find((x) => x.id === id);
  return d ? denganJarak(d) : null;
}

/** "Kab.Tasikmalaya - Sukaratu" */
export function teksLokasi(d) {
  return `${WILAYAH[d.wilayah].singkat} - ${d.kecamatan}`;
}

const PENGURUT = {
  favorit: (a, b) => b.favorit - a.favorit,
  jarak: (a, b) => a.jarakKm - b.jarakKm,
  tiket: (a, b) => a.tiketMin - b.tiketMin,
};

/**
 * Daftar destinasi. Selalu hanya menampilkan daerah yang aktif (Kab. atau Kota Tasikmalaya).
 * Mode "otomatis" memilih daerah terdekat dari GPS, mode "manual" memakai pilihan di Pilih Lokasi.
 * @param {{kategori?:string|null, urut?:string, kata?:string, wilayah?:string}} opsi
 */
export function cariDestinasi({ kategori = null, urut = 'favorit', kata = '', wilayah = state.lokasi.wilayah } = {}) {
  const kunci = kata.trim().toLowerCase();
  return state.destinasi
    .filter((d) => d.wilayah === wilayah)
    .filter((d) => !kategori || d.kategori === kategori)
    .filter((d) => !kunci || `${d.nama} ${d.kecamatan}`.toLowerCase().includes(kunci))
    .map(denganJarak)
    .sort(PENGURUT[urut] || PENGURUT.favorit);
}
