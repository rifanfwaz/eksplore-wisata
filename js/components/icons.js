// Semua ikon SVG ada di sini. Warna mengikuti `color` CSS (currentColor).

const s = (isi, atribut = '') =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${atribut}>${isi}</svg>`;
const isi = (d) => `<path fill="currentColor" d="${d}"/>`;
const garis = (d, lebar = 2.4) =>
  `<path fill="none" stroke="currentColor" stroke-width="${lebar}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;

export const ikon = {
  // menu bawah
  peta: s(isi('M9 3 3 5.2V21l6-2.2 6 2.2 6-2.2V3l-6 2.2zm1 2.6 4 1.4v11.4l-4-1.4z')),
  hati: s(isi('M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z')),
  informasi: s(
    isi('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 13.5a8 8 0 0 1-6-2.7c.1-2 4-3.1 6-3.1s5.9 1.1 6 3.1a8 8 0 0 1-6 2.7z'),
  ),

  // aksi umum
  cari: s(`<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/>${garis('m16 16 4.5 4.5')}`),
  filter: s(garis('M4 7h16M7 12h10M10 17h4')),
  kembali: s(garis('m15 5-7 7 7 7', 3)),
  tutup: s(garis('M5 5l14 14M19 5 5 19', 2.8)),
  panahKanan: s(garis('M4 12h15M13 6l6 6-6 6', 2.6)),
  target: s(
    `<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/>${garis('M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3', 2.2)}`,
  ),
  navigasi: s(isi('M20.5 3 3.5 10.6l6 2.4 2.5 6.2z')),
  plus: s(garis('M12 5v14M5 12h14', 3)),
  minus: s(garis('M5 12h14', 3)),
  sampah: s(isi('M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 12H7z')),

  // info wisata
  pin: s(isi('M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z')),
  jam: s(isi('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v5.2l4 2.3-.8 1.3L11 13V7z')),
  tiket: s(isi('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5zm6 1v8h2V8zm4 0v8h2V8z')),
  parkir: s(isi('M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm6 3v8h2v-2.5h1.5a2.8 2.8 0 0 0 0-5.5zm2 1.8h1.5a1 1 0 0 1 0 2H12z')),
  kalender: s(isi('M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 9h14v10H5zm2 2v2h3v-2zm5 0v2h3v-2z')),
  bintang: s(isi('m12 2 2.9 6.3 6.8.7-5.1 4.6 1.5 6.7L12 16.8 5.9 20.3l1.5-6.7L2.3 9l6.8-.7z')),
  jalan: s(isi('M8 2h3l-1 6h4l-1-6h3l3 20h-4l-.5-4h-5L8 22H4zm3 8-.5 5h3l-.5-5z')),
  uang: s(isi('M2 6h20v12H2zm10 2.5A3.5 3.5 0 1 0 12 15.500 3.500 3.500 0 0 0 12 8.500zM5 9v2h2V9zm12 4v2h2v-2z')),
  jempol: s(isi('M2 10h4v11H2zm6 11V10l4-8a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.5l-2 8A2 2 0 0 1 18 21z')),
  bagikan: s(
    `<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>${garis('M9 15c0-5 3-7 9-7M14 4l5 4-5 4', 2)}`,
  ),
  gmaps: s(
    '<path fill="#34a853" d="M12 22s-7-6.600-7-12h7z"/><path fill="#fbbc04" d="M12 22s7-6.600 7-12h-7z"/><path fill="#ea4335" d="M12 2a7 7 0 0 0-7 7h7z"/><path fill="#4285f4" d="M12 2a7 7 0 0 1 7 7h-7z"/><circle cx="12" cy="9" r="2.600" fill="#fff"/>',
  ),

  // cuaca
  cerah: s('<circle cx="12" cy="12" r="5" fill="#f6c343"/>' + garis('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', 2).replace('currentColor', '#f6c343')),
  berawan:
    '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="17" cy="17" r="7" fill="#f6c343"/><path d="M17 3v4M3 17h4M7 7l3 3M27 7l-3 3" stroke="#f6c343" stroke-width="3" stroke-linecap="round"/><path d="M14 41h22a7 7 0 0 0 0-14 9 9 0 0 0-17-2 7 7 0 0 0-5 16z" fill="#fff"/></svg>',
  mendung:
    '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M12 38h24a8 8 0 0 0 0-16 11 11 0 0 0-21-2 9 9 0 0 0-3 18z" fill="#fff"/></svg>',
  hujan:
    '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M12 32h24a8 8 0 0 0 0-16 11 11 0 0 0-21-2 9 9 0 0 0-3 18z" fill="#fff"/><path d="M16 36l-2 6M25 36l-2 6M34 36l-2 6" stroke="#9fd3ff" stroke-width="3" stroke-linecap="round"/></svg>',

  // halaman informasi
  matahari: s(`<circle cx="12" cy="12" r="4.5" fill="currentColor"/>${garis('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', 2)}`),
  bulan: s(isi('M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z')),
  monitor: s(`<rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>${garis('M9 20h6M12 16v4', 2)}`),
  tentang: s(isi('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2zm0-8h-2V7h2z')),
  perisai: s(isi('M12 2 4 5v6c0 5 3.400 9.400 8 11 4.600-1.600 8-6 8-11V5zm-1.500 14L7 12.500l1.400-1.400 2.100 2.100 5-5L17 9.600z')),
  versi: s(isi('M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4 5v6h2V7zm0 8v2h2v-2z')),
};

/** Ilustrasi pada popup "Tidak Ada Wisata". */
export const ilustrasiKosong = `<svg viewBox="0 0 120 90" width="120" height="90" aria-hidden="true" focusable="false">
  <path d="M14 52c-6-18 10-34 28-34 6-10 24-12 34-2 16-2 30 10 28 26 2 16-10 28-26 26-10 8-26 8-34 0-16 4-32-4-30-16z" fill="#dbeeff"/>
  <circle cx="52" cy="44" r="24" fill="#fff" stroke="#2a6fd1" stroke-width="4"/>
  <path d="M46 62c0-14 2-22 6-30" stroke="#1d4f98" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M52 32c-8-2-14 2-17 8 6-3 11-3 17-1zM52 32c7-4 14-2 18 4-6-2-12-2-18 0zM52 32c-3-7-9-10-16-7 7 0 12 3 16 7z" fill="#2a6fd1"/>
  <path d="M30 64 74 24" stroke="#2a6fd1" stroke-width="4" stroke-linecap="round"/>
  <circle cx="82" cy="62" r="13" fill="#fff" stroke="#1d4f98" stroke-width="4"/>
  <path d="m78 58 8 8m0-8-8 8" stroke="#1d4f98" stroke-width="3" stroke-linecap="round"/>
  <path d="m91 71 12 12" stroke="#1d4f98" stroke-width="5" stroke-linecap="round"/>
</svg>`;
