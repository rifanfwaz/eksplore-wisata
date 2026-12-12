# Eksplore Wisata

Aplikasi pemetaan wisata interaktif berbasis mobile untuk **Kota dan Kabupaten Tasikmalaya**.
Dibuat sebagai web app (PWA) yang bisa dibuka di HP dan dipasang ke layar utama seperti aplikasi biasa.

> Desain mengikuti file [`docs/desain-app-maps-wisata.pdf`](docs/desain-app-maps-wisata.pdf).

## Fitur

- **Peta polos** (OpenStreetMap) sesuai desain: hanya "Lokasi Saya" dan nama daerah, bisa digeser, di-zoom, dan dicubit dua jari. Wisata dicari lewat tombol **Filter Wisata**.
- **Pilih Lokasi:** otomatis lewat GPS (memilih Kab. atau Kota Tasikmalaya yang terdekat), atau pilih secara manual. Wisata yang tampil di peta, daftar, dan filter selalu hanya dari daerah yang aktif.
- **Filter Destinasi:** kategori (pegunungan, pantai, air terjun, kolam) dan urutan (terfavorit, jarak terdekat, tiket termurah).
- **Cari destinasi** berdasarkan nama atau kecamatan.
- **Info wisata:** jarak dan estimasi waktu, tiket, parkir, jam operasional, fasilitas, akses jalan, estimasi biaya, galeri foto, cuaca hari ini, dan rekomendasi.
- **Buka Rute** ke Google Maps dan **Bagikan** ke teman lewat WhatsApp.
- **Favorit** disimpan di HP (tanpa akun dan tanpa server), lengkap dengan pencarian dan filter daerah.
- **Mode tampilan** Terang, Gelap, atau Ikuti Sistem.
- Bisa dipasang ke layar utama dan dibuka tanpa internet (untuk tampilan aplikasinya; peta dan cuaca butuh internet).

## Menjalankan di laptop

Aplikasi ini memakai ES Modules, jadi **harus dibuka lewat server lokal**, bukan klik dua kali pada `index.html`.

**Cara 1: VS Code (paling mudah)**

1. Buka folder proyek ini di VS Code.
2. Pasang ekstensi **Live Server** (VS Code akan menawarkannya otomatis).
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.

**Cara 2: Python**

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Di laptop, aplikasi tampil sebagai satu kolom selebar HP di tengah layar.
Untuk melihat persis seperti di HP: tekan **F12** di Chrome, lalu klik ikon **Toggle device toolbar** (`Ctrl+Shift+M`).

> Izin lokasi (GPS) hanya bekerja di `localhost` dan situs `https`.

## Struktur folder

```
eksplore-wisata/
├── index.html                 Halaman utama (kerangka aplikasi)
├── manifest.webmanifest       Data agar bisa dipasang di layar utama
├── sw.js                      Service worker (cadangan offline)
│
├── css/
│   ├── theme.css              Warna dan font (tema terang & gelap)
│   ├── base.css               Reset, rangka aplikasi, menu bawah
│   ├── components.css         Tombol, kartu, radio, popup, peta
│   └── screens.css            Gaya khusus tiap layar
│
├── js/
│   ├── main.js                Titik masuk aplikasi
│   ├── router.js              Perpindahan layar (#/peta, #/wisata/...)
│   ├── state.js               Status bersama (favorit, tema, lokasi, filter)
│   ├── config.js              Pengaturan: daerah, kategori, urutan, peta
│   ├── screens/               Satu file = satu layar di desain
│   │   ├── map.js             Halaman peta
│   │   ├── location.js        Pilih lokasi
│   │   ├── filter.js          Filter destinasi
│   │   ├── list.js            Cari destinasi wisata
│   │   ├── detail.js          Info wisata
│   │   ├── favorites.js       Tempat favorit
│   │   └── info.js            Informasi aplikasi
│   ├── components/            Potongan tampilan yang dipakai ulang
│   │   ├── map-view.js        Peta OpenStreetMap (tanpa library)
│   │   ├── destination-card.js
│   │   ├── dialog.js  toast.js  nav.js  icons.js
│   ├── services/              Urusan di luar tampilan
│   │   ├── location.js        GPS
│   │   ├── weather.js         Cuaca (Open-Meteo)
│   │   ├── links.js           Google Maps & WhatsApp
│   │   └── storage.js         Penyimpanan lokal
│   ├── data/destinations.js   Membaca & menyaring data wisata
│   └── utils/                 format.js (rupiah, jarak), geo.js, dom.js
│
├── data/
│   └── destinations.json      <-- DAFTAR WISATA (edit di sini)
│
├── assets/
│   ├── images/                logo, gambar pemandangan, kategori, foto destinasi
│   └── icons/                 ikon aplikasi
│
├── docs/                      Desain (PDF)
└── .github/workflows/         Otomatis publish ke GitHub Pages
```

## Menambah atau mengubah data wisata

Semua data ada di **`data/destinations.json`**. Contoh satu tempat:

```json
{
  "id": "air-terjun-contoh",
  "nama": "Air Terjun Contoh",
  "kategori": "air-terjun",
  "wilayah": "kabupaten",
  "kecamatan": "Nama Kecamatan",
  "deskripsi": "Penjelasan singkat tentang tempat ini.",
  "lat": -7.3,
  "lng": 108.1,
  "tiketMin": 10000,
  "tiketMax": 15000,
  "parkirMotor": 3000,
  "parkirMobil": 7000,
  "jamOperasional": "Buka Setiap Hari 08.00 - 17.00 WIB",
  "fasilitas": "Area parkir, toilet, warung",
  "aksesJalan": "Baik, Aspal (Mobil & Motor)",
  "biayaMin": 80000,
  "biayaMax": 200000,
  "favorit": 100,
  "rating": 4.5,
  "foto": {
    "thumb": "assets/images/destinasi/kabupaten/air-terjun-contoh/thumb.jpg",
    "hero": "assets/images/destinasi/kabupaten/air-terjun-contoh/hero.jpg",
    "galeri": ["assets/images/destinasi/kabupaten/air-terjun-contoh/galeri-1.jpg"]
  },
  "dataContoh": false
}
```

| Isian | Pilihan |
|---|---|
| `kategori` | `pegunungan`, `pantai`, `air-terjun`, `kolam` |
| `wilayah` | `kabupaten` atau `kota` |
| `lat`, `lng` | Koordinat. Cara cepat: klik kanan tempatnya di Google Maps, lalu klik angka koordinat untuk menyalin |
| `dataContoh` | `true` menampilkan catatan "data masih contoh" di halaman detail. Ubah ke `false` setelah datanya diperiksa |

Jarak dan estimasi waktu **tidak** perlu diisi. Keduanya dihitung otomatis dari posisi pengguna.
### Foto destinasi

Foto dikelompokkan per daerah, lalu satu folder per tempat. Nama folder **sama persis dengan `id`** di JSON:

```
assets/images/destinasi/
├── kabupaten/
│   ├── gunung-galunggung/
│   ├── bukit-panyangrayan/
│   ├── gunung-bongkok/
│   ├── bukit-pandawa/
│   ├── bukit-cisanta/
│   ├── pantai-karang-tawulan/
│   ├── pantai-cipatujah/
│   ├── pantai-sindangkerta/
│   ├── curug-ciparay/
│   ├── curug-dengdeng/
│   ├── curug-arjuna/
│   ├── ampera-waterpark/
│   └── bukit-kacapi/
└── kota/
    ├── teejay-waterpark/
    ├── waterboom-maarif-garden/
    └── karang-resik/

Isi tiap folder tempat:
    thumb.jpg    foto kecil di daftar (±600 px)
    hero.jpg     foto besar di halaman detail (±1200 px)
    galeri-1.jpg, galeri-2.jpg, galeri-3.jpg
```

Semua folder sudah dibuat dan berisi foto sementara. Untuk mengganti, cukup **timpa file dengan nama yang sama**. JSON tidak perlu diubah. Gunakan `.jpg` huruf kecil dan usahakan tiap foto di bawah 300 KB. Setelah mengganti, refresh dengan Ctrl + Shift + R.
Tempat baru: buat folder baru bernama `id`-nya di `kabupaten/` atau `kota/`, isi 5 file di atas, lalu tulis alamatnya di `foto` seperti contoh di atas.

### Status data saat ini

| Daerah | Kategori | Tempat | Status |
|---|---|---|---|
| Kabupaten | Pegunungan | Gunung Galunggung | Teks, harga, dan jam buka dari desain. Koordinat perlu dicek |
| Kabupaten | Pegunungan | Bukit Panyangrayan, Gunung Bongkok, Bukit Pandawa, Bukit Cisanta | **Data contoh** |
| Kabupaten | Pantai | Karang Tawulan, Cipatujah, Sindangkerta | Tiket/jam dari artikel wisata (bisa sudah berubah). Koordinat perkiraan |
| Kabupaten | Air Terjun | Curug Ciparay, Curug Dengdeng, Curug Arjuna | Lokasi kecamatan dari artikel. Tiket Dengdeng/Arjuna **perkiraan**. Koordinat perkiraan |
| Kabupaten | Kolam | Ampera Waterpark, Bukit Kacapi | Tiket dan jam dari artikel. Koordinat perkiraan |
| Kota | Kolam | Teejay Waterpark, Waterboom Ma'arif Garden, Karang Resik | Tiket Teejay/Karang Resik **perkiraan**. Koordinat perkiraan |
| Kota | Pegunungan, Pantai, Air Terjun | (kosong) | Memang tidak ada, jadi muncul popup "Tidak Ada Wisata" |

Semua tempat selain Galunggung bertanda `dataContoh: true`, dan harga, jam buka, serta koordinatnya wajib dicek ulang. Foto tempat baru memakai gambar kategori sementara. Ganti dengan foto asli.

## Publish ke GitHub Pages

1. Buat repository baru di GitHub, lalu unggah isi folder ini:
   ```bash
   git init
   git add .
   git commit -m "Versi pertama Eksplore Wisata"
   git branch -M main
   git remote add origin https://github.com/USERNAME/eksplore-wisata.git
   git push -u origin main
   ```
2. Di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Setiap `git push` ke `main`, situs otomatis diperbarui (lihat tab **Actions**).
4. Alamatnya: `https://USERNAME.github.io/eksplore-wisata/`

Semua alamat file memakai jalur relatif, jadi aplikasi jalan di sub-folder GitHub Pages tanpa pengaturan tambahan.

## Memasang di HP

Buka alamat GitHub Pages di HP:

- **Android (Chrome):** menu ⋮ → **Tambahkan ke layar utama** / **Instal aplikasi**.
- **iPhone (Safari):** tombol Bagikan → **Tambah ke Layar Utama**.

Setelah ada update, tutup dan buka aplikasinya dua kali. Jika masih tampilan lama, naikkan angka `VERSI` di `sw.js`.

## Teknologi

HTML, CSS, dan JavaScript murni (ES Modules). Tanpa framework dan tanpa proses build.

| Layanan | Kegunaan |
|---|---|
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Peta. Atribusi wajib ditampilkan (sudah ada di pojok peta) |
| [Open-Meteo](https://open-meteo.com/) | Cuaca hari ini (gratis, tanpa API key) |
| Google Maps | Hanya tautan "Buka Rute" |
| WhatsApp | Hanya tautan "Bagikan" |
| Google Fonts (Inter) | Font |

> Server ubin OpenStreetMap publik cocok untuk proyek kecil. Jika pengunjung banyak, gunakan penyedia ubin sendiri
> (ubah `tileUrl` di `js/config.js`). Lihat [kebijakan penggunaan ubin](https://operations.osmfoundation.org/policies/tiles/).

## Lisensi

Kode: [MIT](LICENSE). Foto dan gambar pada folder `assets/images` adalah milik pembuat desain; ganti dengan karya atau foto yang boleh Anda gunakan sebelum dipublikasikan luas.
