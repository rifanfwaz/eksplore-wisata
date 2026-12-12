// Status aplikasi yang dipakai bersama oleh semua layar.
// Layar membaca `state`, dan saling memberi tahu lewat `emit` / `on`.

import { muat, simpan } from './services/storage.js';
import { WILAYAH, WILAYAH_DEFAULT } from './config.js';

const pendengar = {};

/** Dengarkan sebuah kejadian. Mengembalikan fungsi untuk berhenti mendengar. */
export function on(nama, fn) {
  (pendengar[nama] ||= new Set()).add(fn);
  return () => pendengar[nama].delete(fn);
}

export function emit(nama, data) {
  pendengar[nama]?.forEach((fn) => fn(data));
}

export const state = {
  destinasi: [],
  favorit: new Set(muat('favorit', [])),
  tema: muat('tema', 'terang'), // 'terang' (bawaan) | 'gelap' | 'sistem'
  lokasi: muat('lokasi', { mode: 'otomatis', wilayah: WILAYAH_DEFAULT }), // mode: 'otomatis' | 'manual'
  posisi: null, // {lat, lng} dari GPS (tidak disimpan)
  statusGps: 'belum', // 'belum' | 'mencari' | 'ok' | 'ditolak' | 'gagal' | 'tidak-ada'
  filter: { kategori: null, urut: 'favorit' },
  filterFavorit: null, // null | 'kabupaten' | 'kota'
  petaView: null, // posisi terakhir peta digeser pengguna
};

/* ---------- Tema ---------- */

export function terapkanTema() {
  const root = document.documentElement;
  if (state.tema === 'sistem') root.removeAttribute('data-tema');
  else root.setAttribute('data-tema', state.tema);
}

export function setTema(tema) {
  state.tema = tema;
  simpan('tema', tema);
  terapkanTema();
  emit('tema');
}

/* ---------- Favorit ---------- */

export function adalahFavorit(id) {
  return state.favorit.has(id);
}

/** Mengembalikan true bila sekarang menjadi favorit. */
export function toggleFavorit(id) {
  if (state.favorit.has(id)) state.favorit.delete(id);
  else state.favorit.add(id);
  simpan('favorit', [...state.favorit]);
  emit('favorit');
  return state.favorit.has(id);
}

/* ---------- Lokasi ---------- */

export function setLokasi(lokasi) {
  state.lokasi = lokasi;
  simpan('lokasi', lokasi);
  emit('lokasi');
}

/** Titik yang dipakai menghitung jarak: GPS (mode otomatis) atau pusat daerah. */
export function posisiEfektif() {
  if (state.lokasi.mode === 'otomatis' && state.posisi) return state.posisi;
  return WILAYAH[state.lokasi.wilayah].pusat;
}
