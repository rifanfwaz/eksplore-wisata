// Layanan lokasi (GPS) dan penentuan daerah terdekat.

import { state, emit, setLokasi } from '../state.js';
import { WILAYAH } from '../config.js';
import { jarakKm } from '../utils/geo.js';

/** Daerah (Kab/Kota) yang pusatnya paling dekat dengan sebuah titik. */
export function wilayahTerdekat(pos) {
  return Object.values(WILAYAH).sort(
    (a, b) => jarakKm(pos.lat, pos.lng, a.pusat.lat, a.pusat.lng) - jarakKm(pos.lat, pos.lng, b.pusat.lat, b.pusat.lng),
  )[0].id;
}

/**
 * Meminta lokasi dari GPS perangkat. Tidak pernah melempar error:
 * bila gagal, hasilnya `null` dan `state.statusGps` menjelaskan sebabnya.
 */
export function deteksiPosisi() {
  return new Promise((selesai) => {
    if (!('geolocation' in navigator)) {
      state.statusGps = 'tidak-ada';
      emit('lokasi');
      return selesai(null);
    }
    state.statusGps = 'mencari';
    emit('lokasi');
    navigator.geolocation.getCurrentPosition(
      (hasil) => {
        state.posisi = { lat: hasil.coords.latitude, lng: hasil.coords.longitude };
        state.statusGps = 'ok';
        if (state.lokasi.mode === 'otomatis') {
          setLokasi({ mode: 'otomatis', wilayah: wilayahTerdekat(state.posisi) });
        } else {
          emit('lokasi');
        }
        selesai(state.posisi);
      },
      (galat) => {
        state.statusGps = galat.code === 1 ? 'ditolak' : 'gagal';
        emit('lokasi');
        selesai(null);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}
