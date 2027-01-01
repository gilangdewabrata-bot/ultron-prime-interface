# Cara kerja di repo ini

Repo dan situsnya publik. Jangan tulis alur episode yang belum tayang, arti detail latar, jadwal rilis, atau data pribadi di kode, README, maupun pesan commit.

## Setiap pembaruan
Satu pembaruan berisi satu fitur dan satu peningkatan desain karakter atau part. Kerjakan di branch baru. Gabungkan ke `main` hanya setelah pemilik setuju.

| Peran | Fokus | Berkas |
| --- | --- | --- |
| Pemahat | bentuk karakter dan part | `js/sim.js`, `js/nimfa.js` (badan Teen), `js/dewasa.js` (badan Adult), `js/sesepuh.js` (badan Elder), `js/mesin.js` (perkakas mekanis), `js/titan.js` (makhluk Pintu 12), `js/gabung.js` (dua robot jadi satu), `js/kit.js` (lapisan badan kedua), `js/kulit.js` (tekstur spesies), `js/soket.js` |
| Arsitek | tempat, dunia, model balai | `balai/tablet/`, `balai/bersama/roda.js`, `balai/bersama/sketsa.js`, `js/dunia.js`, `js/ruang.js`, `balai/`, `js/habitat.js`, `js/kamar.js`, `js/kamar-pola.js` (kamar film tampilan baru), `js/semesta.js` (bilah, daftar tempat, pilihan karakter) |
| Pencerita | film, teks, data semesta | `js/fitur.js`, `js/rekam.js` (perekam mulus), `js/sinema.js` (bayangan dan kedalaman), `js/jahit.js` (penjahit potongan set), `js/halaman.js`, `js/daur.js`, `js/bertemu.js` (salam dan percakapan), `data/` |
| Penjaga Kanon | teks DOORS, 64 karakter, urutan dunia D1 sampai D6 tidak berubah | semua |
| Penguji | uji headless, anggaran segitiga, lebar 360 px | semua |

Urutan: Pemahat dan Arsitek atau Pencerita bekerja terpisah, lalu Penjaga Kanon memeriksa, lalu Penguji. Berhenti di tahap yang gagal.

## Evolusi bertahap
Setiap pembaruan membawa perbaikan kecil di banyak sisi, bukan hanya di satu tempat. Pembagian tenaganya:

| Bagian | Isi |
| --- | --- |
| 50% | satu fitur utama |
| 25% | satu peningkatan karakter atau part |
| 15% | kelancaran di HP: segitiga, memori, waktu buka |
| 10% | sisi kecil: teks, tautan, gambar, widget |

## Denyut dan antrean benda
- Benda baru: tambah satu baris di `balai/bersama/antrean.js`. `id` tidak boleh diganti. Setelah bendanya jadi, ubah `status` menjadi `selesai` dan daftarkan di Katalog Aset.
- Urutan tampil datang dari `DENYUT.urut()`. Jangan mengurutkan antrean dengan tangan.
- Halaman yang membutuhkan Denyut menunggu `SEMESTA.denyut`. Denyut tidak pernah mengirim data ke server.

## Tablet Hub dan render
- Setelah menambah bagian balai, benda, pola, atau konsep seni, jalankan `node alat/rakit-tablet.js`, lalu `--potret` untuk ikon yang kurang. Halaman memuat `balai/tablet/lembar/` (satu lembar per app), sedangkan `img/` hanya bahan mentahnya. Alatnya menolak bagian yang belum punya prinsip.
- Semua foto dan video diambil dengan `node alat/ambil.js <kode>`. Kodenya sama dengan yang tertulis di Tablet Hub.
- Roda gigi datang dari `RODA` atau `makeGearGeo`. Setelah mengubahnya, jalankan `node alat/periksa-roda.js`.
- Ide dari rujukan orang lain ditulis ulang di `data/ide-seni.json` beserta sumbernya. Gambar rujukannya tidak disimpan di repo.

## Folder balai
- `balai/` diganti utuh dari berkas pemilik, lalu jalankan `node alat/sambung-balai.js`.
- Sebelum mengganti, bandingkan dulu bagian yang ditambah di sini: pilihan `lensa` dan tanda `data-i` di `bersama/halaman.js`, `mesinKulkas` dan tekstur madu serta sisik di `bersama/aset.js`, `ruang-makan/mesin.js`, dan pemakaiannya di `makan.js`.
- Bentuk dasar kedelapan balai, Central Hub, dan Ruang Makan dikunci di `KANON-BENTUK.md`.

## Aturan part
- Setiap part adalah bentuk tertutup dengan sambungan yang masuk akal. Pakai `ihLoft`, `ihBone`, dan `ihPlate` dengan `back: true`.
- Sparky adalah tolok ukur kerumitan. Klan lain tidak boleh lebih polos dari Sparky, dan warna kanonnya tetap terbaca di bawah kilau.
- Siluet mengikuti serangganya. Tidak semua badan bulat.
- Bayi sekitar 20 ribu segitiga. Ramah anak: ujung tumpul, tanpa senjata atau duri tajam.

## Kamar film
- Setiap klan punya kamar sendiri di `js/kamar.js`. Ruangnya dibangun orang dewasa sesuai balai klannya, isinya dibuat untuk bayi spesies itu.
- Jangan menaruh benda kuning lain di dekat baterai dan pisang.
- Tanpa lampu baru. Benda diam digabung per bahan.
- Set tampilan baru dijahit `js/jahit.js` setelah dibangun. Benda baru yang digerakkan `pose` harus bisa dicapai dari catatan `s` di `js/fitur.js` (atau `gerak` di `js/kamar-pola.js`), dan bahan yang pijarnya berubah masuk daftar `nyala` di `jahitSet`. Kalau terlewat, bendanya diam di tempat.

## Fondasi mesin dunia
- Semesta ini akan menjadi dasar mesin pembangun dunia 3D. Anatomi, letak, dan sambungan disimpan sebagai data, lalu gambarnya dibangun dari data itu.
- Bentuk acak selalu lahir dari nomor benih. Jangan memakai `Math.random` di dalam pembangun bentuk.
- Skema data punya nomor, misalnya `infinite-hub/makhluk@1`. Kalau isinya berubah arti, naikkan nomornya.
- Titan tidak humanoid. Opsi A bersiluet dinosaurus, Opsi B makhluk beruas. Setiap bentuk baru harus lolos `IH.titan.periksa`.
- Titan dan mode gabung hanya memakai part asli robotnya. Tiap part terpakai tepat satu kali, tetapi perannya boleh berganti: lengan boleh menjadi kaki.
- Siluet dinosaurus disimpan sebagai garis tulang dan profil badan, di `TULANG` (`js/titan.js`) dan `susunDino` (`js/gabung.js`).

## Gambar dan aset selalu selaras
- Setelah mengubah bentuk, jalankan `node alat/cocok-gambar.js`, potret ulang kelompok yang disebut, lalu catat dengan `--catat`. Tidak boleh ada gambar lama yang bertentangan dengan desain baru.
- `img/rumah/` dan `balai/gambar/k-*.webp` dilihat dengan mata, belum dijaga alat itu.
- Film, Ruang Makan, dan Katalog memakai benda yang sama dari `balai/bersama/aset.js`. Film hanya punya satu tampilan; tampilan lamanya dihapus di v13.10.0 dan tersimpan di riwayat git.
- Arah film (rasa, sikap, pandangan, kamera, transisi) ditulis di `js/arahan-ep1.js`. Mesinnya umum dan dipakai bersama: `js/ekspresi.js`, `js/gerak.js`, `js/kamera.js`, `js/transisi.js`. Semuanya fungsi murni dari waktu: gambar pada detik yang sama harus selalu sama.

## Beban komputasi
- Mulai dari `node alat/ukur-beban.js`: buku ukur di `alat/beban.json` menyebut kelompok mana yang berubah. Setelah mengubah bentuk atau bahan, jalankan `--hitung`; kelompok yang lain tidak perlu digambar ulang. Uji yang mengharuskan gambar sama persis memakai `--periksa`.
- Angka yang membedakan dua bahan dikirim sebagai uniform atau dicatat di titik (lihat `kait` di `balai/bersama/balai.js` dan `padatkan` di `js/gabung.js`), bukan ditulis di dalam kode shader. Tiap variasi kode shader menjadi satu program baru yang harus disusun HP.
- Lampu yang hilang dan muncul mengubah program semua bahan. Kalau jumlah lampu berubah di tengah guliran, siapkan dulu lewat pemanasan di `balai/bersama/halaman.js`.
- `ihFokus` memberi detail penuh pada satu karakter dan meringankan barisan karakter.
- Model besar dimuat saat diminta, menggambar hanya saat berubah, dan dibuang saat ditutup.
- Bingkai film adalah fungsi murni dari waktu `t`.
