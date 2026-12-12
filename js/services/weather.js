// Cuaca hari ini dari Open-Meteo (gratis, tanpa API key).

import { CUACA_URL } from '../config.js';

const MASA_SIMPAN_MS = 30 * 60 * 1000;

/** Kode cuaca WMO -> teks Indonesia + nama ikon. */
function artiKode(kode) {
  if (kode === 0) return { teks: 'Cerah', ikon: 'cerah' };
  if (kode <= 2) return { teks: 'Cerah Berawan', ikon: 'berawan' };
  if (kode === 3) return { teks: 'Berawan', ikon: 'mendung' };
  if (kode === 45 || kode === 48) return { teks: 'Berkabut', ikon: 'mendung' };
  if (kode >= 51 && kode <= 57) return { teks: 'Gerimis', ikon: 'hujan' };
  if (kode >= 61 && kode <= 67) return { teks: 'Hujan', ikon: 'hujan' };
  if (kode >= 80 && kode <= 82) return { teks: 'Hujan Lokal', ikon: 'hujan' };
  if (kode >= 95) return { teks: 'Hujan Petir', ikon: 'hujan' };
  return { teks: 'Berawan', ikon: 'mendung' };
}

/** @returns {Promise<{min:number,max:number,teks:string,ikon:string}|null>} null bila gagal */
export async function ambilCuaca(lat, lng) {
  const kunci = `ew:cuaca:${lat.toFixed(2)},${lng.toFixed(2)}`;
  try {
    const tersimpan = JSON.parse(sessionStorage.getItem(kunci) || 'null');
    if (tersimpan && Date.now() - tersimpan.waktu < MASA_SIMPAN_MS) return tersimpan.data;
  } catch {
    /* abaikan */
  }

  try {
    const url = `${CUACA_URL}?latitude=${lat}&longitude=${lng}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FJakarta&forecast_days=1`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const { daily } = await res.json();
    const data = {
      min: Math.round(daily.temperature_2m_min[0]),
      max: Math.round(daily.temperature_2m_max[0]),
      ...artiKode(daily.weather_code[0]),
    };
    try {
      sessionStorage.setItem(kunci, JSON.stringify({ waktu: Date.now(), data }));
    } catch {
      /* abaikan */
    }
    return data;
  } catch {
    return null;
  }
}
