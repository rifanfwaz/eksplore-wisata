// Fungsi pemformat teks: rupiah, jarak, waktu, jumlah favorit.

export function esc(teks) {
  return String(teks ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

/** 10000 -> "Rp 10.000" */
export function rupiah(angka) {
  return 'Rp ' + Math.round(angka).toLocaleString('id-ID');
}

/** (10000, 20000) -> "Rp 10.000 - Rp 20.000"; kalau sama hanya satu. */
export function rentangRupiah(min, maks) {
  return min === maks ? rupiah(min) : `${rupiah(min)} - ${rupiah(maks)}`;
}

/** 14.2 -> "14 km", 3.46 -> "3,5 km" */
export function jarakSingkat(km) {
  return (km < 10 ? km.toFixed(1).replace('.', ',') : String(Math.round(km))) + ' km';
}

/** 14.2 -> "14 kilometer" */
export function jarakPanjang(km) {
  return jarakSingkat(km).replace(' km', ' kilometer');
}

/** 65 -> "1 jam 5 menit", 20 -> "20 menit" */
export function waktu(menit) {
  if (menit < 60) return `${menit} menit`;
  const jam = Math.floor(menit / 60);
  const sisa = menit % 60;
  return sisa ? `${jam} jam ${sisa} menit` : `${jam} jam`;
}

export function kapital(teks) {
  return teks.charAt(0).toUpperCase() + teks.slice(1);
}

/** 1200 -> "1,2 ribu+", 900 -> "900+" */
export function jumlahFavorit(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace('.', ',').replace(',0', '') + ' ribu+';
  return `${n}+`;
}
