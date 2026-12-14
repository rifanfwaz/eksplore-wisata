// Peta ubin (tile) OpenStreetMap buatan sendiri, tanpa library.
// Mendukung geser, zoom (tombol, roda mouse, cubit dua jari, dobel klik) dan penanda HTML.

import { PETA } from '../config.js';

const UBIN = 256;
const RAD = Math.PI / 180;

/** Koordinat bumi -> piksel dunia pada tingkat zoom z (proyeksi Web Mercator). */
export function keDunia(lat, lng, z) {
  const n = UBIN * 2 ** z;
  const s = Math.sin(lat * RAD);
  return { x: ((lng + 180) / 360) * n, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n };
}

/** Piksel dunia -> koordinat bumi. */
export function dariDunia(x, y, z) {
  const n = UBIN * 2 ** z;
  const lng = (x / n) * 360 - 180;
  const lat = Math.atan(Math.sinh(Math.PI - (2 * Math.PI * y) / n)) / RAD;
  return { lat, lng };
}

const batas = (nilai, min, maks) => Math.min(maks, Math.max(min, nilai));

export class PetaView {
  /**
   * @param {HTMLElement} el   wadah (harus punya tinggi)
   * @param {{pusat:{lat:number,lng:number}, zoom?:number, interaktif?:boolean, saatGeser?:Function}} opsi
   */
  constructor(el, { pusat, zoom = PETA.zoomAwal, interaktif = true, saatGeser = null } = {}) {
    this.el = el;
    this.interaktif = interaktif;
    this.saatGeser = saatGeser;
    this.z = batas(Math.round(zoom), PETA.zoomMin, PETA.zoomMaks);
    this.ubin = new Map();
    this.penanda = [];
    this.gerak = 0;

    el.classList.add('pv');
    el.innerHTML = '<div class="pv-ubin"></div><div class="pv-penanda"></div><div class="pv-atribusi"></div>';
    this.lapUbin = el.querySelector('.pv-ubin');
    this.lapPenanda = el.querySelector('.pv-penanda');
    el.querySelector('.pv-atribusi').textContent = PETA.atribusi;

    this._ukur();
    const c = keDunia(pusat.lat, pusat.lng, this.z);
    this.cx = c.x;
    this.cy = c.y;

    this.ro = new ResizeObserver(() => {
      this._ukur();
      this.render();
    });
    this.ro.observe(el);

    if (interaktif) this._pasangInteraksi();
    else el.classList.add('pv-diam');
    this.render();
  }

  _ukur() {
    this.lebar = this.el.clientWidth || 320;
    this.tinggi = this.el.clientHeight || 320;
  }

  /* ---------- Menggambar ---------- */

  /** Buang ubin zoom lama begitu semua ubin yang terlihat sudah selesai dimuat. */
  _bersihkanLama() {
    if (this._bersih) return;
    this._bersih = requestAnimationFrame(() => {
      this._bersih = 0;
      this.render();
    });
  }

  render() {
    const { z, cx, cy, lebar, tinggi } = this;
    const n = 2 ** z;
    const kiri = cx - lebar / 2;
    const atas = cy - tinggi / 2;
    const x0 = Math.floor(kiri / UBIN);
    const x1 = Math.floor((cx + lebar / 2) / UBIN);
    const y0 = Math.max(0, Math.floor(atas / UBIN));
    const y1 = Math.min(n - 1, Math.floor((cy + tinggi / 2) / UBIN));
    const MARGIN = 1; // muat satu lapis ubin di luar layar supaya tepi tidak kosong saat digeser

    const dipakai = new Set();
    let terlihatSiap = true;
    for (let y = Math.max(0, y0 - MARGIN); y <= Math.min(n - 1, y1 + MARGIN); y++) {
      for (let x = x0 - MARGIN; x <= x1 + MARGIN; x++) {
        const kunci = `${z}/${x}/${y}`;
        dipakai.add(kunci);
        let img = this.ubin.get(kunci);
        if (!img) {
          img = new Image(UBIN, UBIN);
          img.className = 'pv-kotak';
          img.alt = '';
          img.draggable = false;
          img.decoding = 'async';
          img._z = z;
          img._x = x;
          img._y = y;
          img.onload = () => {
            img._siap = true;
            this._bersihkanLama();
          };
          img.onerror = () => {
            img._siap = true;
            img.style.visibility = 'hidden';
            this._bersihkanLama();
          };
          img.src = PETA.tileUrl.replace('{z}', z).replace('{x}', ((x % n) + n) % n).replace('{y}', y);
          this.lapUbin.appendChild(img);
          this.ubin.set(kunci, img);
        }
        img.style.transform = `translate(${Math.round(x * UBIN - kiri)}px,${Math.round(y * UBIN - atas)}px)`;
        const terlihat = x >= x0 && x <= x1 && y >= y0 && y <= y1;
        if (terlihat && !img._siap) terlihatSiap = false;
      }
    }
    this._lihatSiap = () => terlihatSiap;

    // Ubin dari zoom lain tetap tampil (diskalakan) sampai ubin baru selesai dimuat, jadi tidak ada layar kosong.
    for (const [kunci, img] of this.ubin) {
      if (dipakai.has(kunci)) continue;
      if (img._z !== z && !terlihatSiap) {
        const s = 2 ** (z - img._z);
        img.style.transform = `translate(${img._x * UBIN * s - kiri}px,${img._y * UBIN * s - atas}px) scale(${s})`;
      } else {
        img.remove();
        this.ubin.delete(kunci);
      }
    }

    for (const p of this.penanda) {
      const w = keDunia(p.lat, p.lng, z);
      p.el.style.transform = `translate(${(w.x - kiri).toFixed(1)}px,${(w.y - atas).toFixed(1)}px)`;
    }
    this.el.classList.toggle('pv-jauh', z <= 11);
  }

  /* ---------- Penanda ---------- */

  tambahPenanda({ lat, lng, html, kelas = '', saatKlik = null, label = '' }) {
    const el = document.createElement('div');
    el.className = `pv-item ${kelas}`.trim();
    el.innerHTML = html;
    if (saatKlik) {
      el.classList.add('pv-bisa-klik');
      el.addEventListener('click', () => {
        if (this.gerak > 6) return; // dianggap geser, bukan ketukan
        saatKlik();
      });
    }
    if (label) el.setAttribute('aria-label', label);
    this.lapPenanda.appendChild(el);
    const p = { lat, lng, el };
    this.penanda.push(p);
    this.render();
    return p;
  }

  hapusPenanda(filter = () => true) {
    this.penanda = this.penanda.filter((p) => {
      if (!filter(p)) return true;
      p.el.remove();
      return false;
    });
  }

  /* ---------- Kamera ---------- */

  setPusat(lat, lng, zoom = this.z) {
    const zb = batas(Math.round(zoom), PETA.zoomMin, PETA.zoomMaks);
    if (zb !== this.z) this._gantiZoom(zb);
    const c = keDunia(lat, lng, this.z);
    this.cx = c.x;
    this.cy = c.y;
    this.render();
  }

  getPandangan() {
    const p = dariDunia(this.cx, this.cy, this.z);
    return { lat: p.lat, lng: p.lng, zoom: this.z };
  }

  /** Mengatur kamera agar semua titik terlihat. */
  muatBatas(titik, { padding = 70, zoomMaks = 15 } = {}) {
    if (!titik.length) return;
    let z = Math.min(zoomMaks, PETA.zoomMaks);
    let kotak;
    for (; z >= PETA.zoomMin; z--) {
      const w = titik.map((t) => keDunia(t.lat, t.lng, z));
      kotak = {
        x0: Math.min(...w.map((p) => p.x)),
        x1: Math.max(...w.map((p) => p.x)),
        y0: Math.min(...w.map((p) => p.y)),
        y1: Math.max(...w.map((p) => p.y)),
      };
      if (kotak.x1 - kotak.x0 <= this.lebar - 2 * padding && kotak.y1 - kotak.y0 <= this.tinggi - 2 * padding) break;
    }
    z = Math.max(z, PETA.zoomMin);
    if (z !== this.z) this._gantiZoom(z);
    this.cx = (kotak.x0 + kotak.x1) / 2;
    this.cy = (kotak.y0 + kotak.y1) / 2;
    this.render();
  }

  zoomMasuk() {
    this.zoomKe(this.z + 1);
  }

  zoomKeluar() {
    this.zoomKe(this.z - 1);
  }

  /** Zoom ke tingkat baru dengan titik (sx, sy) di layar tetap pada tempatnya. */
  zoomKe(zBaru, sx = this.lebar / 2, sy = this.tinggi / 2) {
    zBaru = batas(zBaru, PETA.zoomMin, PETA.zoomMaks);
    if (zBaru === this.z) return;
    const bumi = dariDunia(this.cx - this.lebar / 2 + sx, this.cy - this.tinggi / 2 + sy, this.z);
    this._gantiZoom(zBaru);
    const w = keDunia(bumi.lat, bumi.lng, this.z);
    this.cx = w.x - sx + this.lebar / 2;
    this.cy = w.y - sy + this.tinggi / 2;
    this.render();
    this.saatGeser?.(this.getPandangan());
  }

  _gantiZoom(z) {
    const p = dariDunia(this.cx, this.cy, this.z);
    this.z = z;
    const c = keDunia(p.lat, p.lng, z);
    this.cx = c.x;
    this.cy = c.y;
    // ubin zoom lama sengaja dibiarkan; render() menskalakannya sampai ubin baru selesai dimuat
  }

  /* ---------- Interaksi ---------- */

  _pasangInteraksi() {
    const el = this.el;
    const jari = new Map();
    let jarakAwal = 0;
    const jarakJari = () => {
      const [a, b] = [...jari.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };

    this._turun = (e) => {
      jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.gerak = 0;
      if (jari.size === 2) jarakAwal = jarakJari();
      if (!e.target.closest('.pv-bisa-klik')) {
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* abaikan */
        }
      }
      el.classList.add('pv-geser');
    };

    this._gerak = (e) => {
      const lama = jari.get(e.pointerId);
      if (!lama) return;
      const baru = { x: e.clientX, y: e.clientY };
      if (jari.size === 1) {
        this.cx -= baru.x - lama.x;
        this.cy -= baru.y - lama.y;
        this.gerak += Math.abs(baru.x - lama.x) + Math.abs(baru.y - lama.y);
      } else if (jari.size === 2) {
        jari.set(e.pointerId, baru);
        const d = jarakJari();
        if (jarakAwal) {
          const rasio = d / jarakAwal;
          const r = el.getBoundingClientRect();
          const [a, b] = [...jari.values()];
          const tx = (a.x + b.x) / 2 - r.left;
          const ty = (a.y + b.y) / 2 - r.top;
          if (rasio > 1.5) {
            this.zoomKe(this.z + 1, tx, ty);
            jarakAwal = d;
          } else if (rasio < 0.67) {
            this.zoomKe(this.z - 1, tx, ty);
            jarakAwal = d;
          }
        }
        this.gerak += 10;
      }
      jari.set(e.pointerId, baru);
      // gambar ulang paling banyak sekali per frame supaya geseran mulus
      if (!this._rafGeser) {
        this._rafGeser = requestAnimationFrame(() => {
          this._rafGeser = 0;
          this.render();
          this.saatGeser?.(this.getPandangan());
        });
      }
    };

    this._naik = (e) => {
      jari.delete(e.pointerId);
      if (jari.size < 2) jarakAwal = 0;
      if (!jari.size) el.classList.remove('pv-geser');
    };

    this._roda = (e) => {
      e.preventDefault();
      const sekarang = Date.now();
      if (sekarang - (this._tRoda || 0) < 250) return;
      this._tRoda = sekarang;
      const r = el.getBoundingClientRect();
      this.zoomKe(this.z + (e.deltaY < 0 ? 1 : -1), e.clientX - r.left, e.clientY - r.top);
    };

    this._dobel = (e) => {
      if (e.target.closest('.pv-bisa-klik')) return;
      const r = el.getBoundingClientRect();
      this.zoomKe(this.z + 1, e.clientX - r.left, e.clientY - r.top);
    };

    el.addEventListener('pointerdown', this._turun);
    el.addEventListener('pointermove', this._gerak);
    el.addEventListener('pointerup', this._naik);
    el.addEventListener('pointercancel', this._naik);
    el.addEventListener('wheel', this._roda, { passive: false });
    el.addEventListener('dblclick', this._dobel);
  }

  hancurkan() {
    this.ro.disconnect();
    const el = this.el;
    if (this.interaktif) {
      el.removeEventListener('pointerdown', this._turun);
      el.removeEventListener('pointermove', this._gerak);
      el.removeEventListener('pointerup', this._naik);
      el.removeEventListener('pointercancel', this._naik);
      el.removeEventListener('wheel', this._roda);
      el.removeEventListener('dblclick', this._dobel);
    }
    el.replaceChildren();
    el.classList.remove('pv', 'pv-jauh', 'pv-geser', 'pv-diam');
  }
}
