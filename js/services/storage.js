// Penyimpanan lokal di HP (localStorage). Aman dari error bila penyimpanan diblokir.

const AWALAN = 'ew:';

export function muat(kunci, bawaan) {
  try {
    const nilai = localStorage.getItem(AWALAN + kunci);
    return nilai === null ? bawaan : JSON.parse(nilai);
  } catch {
    return bawaan;
  }
}

export function simpan(kunci, nilai) {
  try {
    localStorage.setItem(AWALAN + kunci, JSON.stringify(nilai));
  } catch {
    /* penyimpanan penuh atau diblokir: abaikan */
  }
}
