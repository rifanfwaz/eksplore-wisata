// Tautan keluar: rute Google Maps dan bagikan lewat WhatsApp.

import { teksLokasi } from '../data/destinations.js';

export function linkRute(d) {
  return `https://www.google.com/maps/dir/?api=1&destination=${d.lat},${d.lng}`;
}

export function linkLokasi(d) {
  return `https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lng}`;
}

export function linkWhatsApp(d) {
  const aplikasi = location.href.split('#')[0];
  const teks = [
    `Yuk wisata ke ${d.nama}!`,
    teksLokasi(d),
    `Lokasi: ${linkLokasi(d)}`,
    '',
    `Cari wisata lainnya di Eksplore Wisata: ${aplikasi}`,
  ].join('\n');
  return `https://wa.me/?text=${encodeURIComponent(teks)}`;
}
