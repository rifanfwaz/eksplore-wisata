// Perhitungan jarak dan perkiraan waktu tempuh.

import { PERJALANAN } from '../config.js';

const radian = (derajat) => (derajat * Math.PI) / 180;

/** Jarak garis lurus antara dua titik (kilometer), rumus haversine. */
export function jarakKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = radian(lat2 - lat1);
  const dLng = radian(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radian(lat1)) * Math.cos(radian(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Perkiraan menit perjalanan darat, dibulatkan ke 5 menit terdekat. */
export function perkiraanMenit(km) {
  const menit = ((km * PERJALANAN.faktorJalan) / PERJALANAN.kecepatanKmJam) * 60;
  return Math.max(5, Math.round(menit / 5) * 5);
}
