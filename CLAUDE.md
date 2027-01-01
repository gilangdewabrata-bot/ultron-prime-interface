# Cara kerja di repo ini

Repo dan situsnya publik. Jangan tulis alur episode yang belum tayang, arti detail latar, jadwal rilis, atau data pribadi di kode, README, maupun pesan commit.

## Setiap pembaruan
Satu pembaruan berisi satu fitur dan satu peningkatan desain karakter atau part. Kerjakan di branch baru. Gabungkan ke `main` hanya setelah pemilik setuju.

| Peran | Fokus | Berkas |
| --- | --- | --- |
| Pemahat | bentuk karakter dan part | `js/sim.js`, `js/nimfa.js` (badan Teen), `js/dewasa.js` (badan Adult), `js/sesepuh.js` (badan Elder), `js/soket.js` |
| Arsitek | tempat, dunia, model balai | `js/dunia.js`, `js/ruang.js`, `balai/`, `js/habitat.js`, `js/kamar.js` |
| Pencerita | film, teks, data semesta | `js/fitur.js`, `js/halaman.js`, `js/daur.js`, `data/` |
| Penjaga Kanon | teks DOORS, 64 karakter, urutan dunia D1 sampai D6 tidak berubah | semua |
| Penguji | uji headless, anggaran segitiga, lebar 360 px | semua |

Urutan: Pemahat dan Arsitek atau Pencerita bekerja terpisah, lalu Penjaga Kanon memeriksa, lalu Penguji. Berhenti di tahap yang gagal.

## Aturan part
- Setiap part adalah bentuk tertutup dengan sambungan yang masuk akal. Pakai `ihLoft`, `ihBone`, dan `ihPlate` dengan `back: true`.
- Siluet mengikuti serangganya. Tidak semua badan bulat.
- Bayi sekitar 20 ribu segitiga. Ramah anak: ujung tumpul, tanpa senjata atau duri tajam.

## Kamar film
- Setiap klan punya kamar sendiri di `js/kamar.js`. Ruangnya dibangun orang dewasa sesuai balai klannya, isinya dibuat untuk bayi spesies itu.
- Jangan menaruh benda kuning lain di dekat baterai dan pisang.
- Tanpa lampu baru. Benda diam digabung per bahan.

## Beban komputasi
- `ihFokus` memberi detail penuh pada satu karakter dan meringankan barisan karakter.
- Model besar dimuat saat diminta, menggambar hanya saat berubah, dan dibuang saat ditutup.
- Bingkai film adalah fungsi murni dari waktu `t`.
