// Pengaturan utama aplikasi. Ubah di sini, bukan di dalam layar.

export const VERSI_APP = '1.0.0';

/** Daerah yang tersedia di "Pilih Lokasi". `pusat` dipakai bila GPS tidak aktif. */
export const WILAYAH = {
  kabupaten: {
    id: 'kabupaten',
    singkat: 'Kab.Tasikmalaya',
    nama: 'Kabupaten Tasikmalaya',
    pusat: { lat: -7.351, lng: 108.111 },
  },
  kota: {
    id: 'kota',
    singkat: 'Kota Tasikmalaya',
    nama: 'Kota Tasikmalaya',
    pusat: { lat: -7.3274, lng: 108.2207 },
  },
};

export const WILAYAH_DEFAULT = 'kabupaten';

/** Kategori di halaman Filter Destinasi. `kata` dipakai pada pesan "Tidak Ada Wisata". */
export const KATEGORI = [
  { id: 'pegunungan', nama: 'Wisata Pegunungan', kata: 'pegunungan', gambar: 'assets/images/kategori/pegunungan.jpg' },
  { id: 'pantai', nama: 'Wisata Pantai', kata: 'pantai', gambar: 'assets/images/kategori/pantai.jpg' },
  { id: 'air-terjun', nama: 'Wisata Air Terjun', kata: 'air terjun', gambar: 'assets/images/kategori/air-terjun.jpg' },
  { id: 'kolam', nama: 'Wisata Kolam', kata: 'kolam', gambar: 'assets/images/kategori/kolam.jpg' },
];

export const URUTAN = [
  { id: 'favorit', nama: 'Wisata Terfavorite' },
  { id: 'jarak', nama: 'Wisata Jarak Terdekat' },
  { id: 'tiket', nama: 'Wisata Tiket Termurah' },
];

/** Perkiraan waktu tempuh: jarak lurus x faktor jalan, dibagi kecepatan rata-rata. */
export const PERJALANAN = {
  faktorJalan: 1.4,
  kecepatanKmJam: 40,
};

export const PETA = {
  tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  atribusi: '© OpenStreetMap',
  zoomMin: 8,
  zoomMaks: 18,
  zoomAwal: 11,
  /** Label daerah yang tampil saat peta diperkecil (seperti di desain). */
  labelDaerah: [
    { nama: 'Kab.Tasikmalaya', lat: -7.37, lng: 108.05 },
    { nama: 'Kota Tasikmalaya', lat: -7.3274, lng: 108.2207 },
    { nama: 'Kab.Garut', lat: -7.2, lng: 107.9 },
    { nama: 'Kab.Pangandaran', lat: -7.55, lng: 108.45 },
    { nama: 'Kab.Ciamis', lat: -7.28, lng: 108.4 },
  ],
};

export const CUACA_URL = 'https://api.open-meteo.com/v1/forecast';
