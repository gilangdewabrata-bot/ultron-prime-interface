/* Isi Katalog Aset. Menambah benda: tulis pembuatnya di aset.js, lalu tambahkan satu baris di sini.
   kunci = nama di ASET(...).benda; dulu = rupa lamanya di film; ukuran dalam B; balai = tempat yang cocok kalau dijadikan perabot */
window.KATALOG = [
  { kunci: 'kulkas', nama: 'Kulkas Kepompong', dulu: 'Kulkas kotak berpintu kaca', ukuran: '3,1 tinggi, 2,1 lebar', bahan: 'Kaca, kuningan, tanah liat basah', guna: 'Pintunya bergeser memutar. Lampunya padam saat baterainya dicabut.', balai: 'Doc-Bot, untuk menyimpan ramuan dingin', kamera: [.1, .1, 4.0, 1.6], opsi: 1 },
  { kunci: 'baterai', nama: 'Baterai Madu', dulu: 'Baterai kuning polos', ukuran: '0,55 tinggi', bahan: 'Kaca madu, tembaga', guna: 'Benda paling kuning di ruangan, supaya anak mudah menunjuknya.', balai: 'Sparky, sebagai lampu meja di ruang Baby', kamera: [.25, .14, .78, .27] },
  { kunci: 'meja', nama: 'Meja Naik', dulu: 'Meja bundar berkaki satu', ukuran: '2,2 tinggi, 3,5 lebar', bahan: 'Kayu tua dan delapan bahan klan', guna: 'Dua belas daun yang menanjak. Setiap generasi punya tingginya sendiri.', balai: 'Flora, di Teras Baby', kamera: [.3, .3, 4.0, 1.05] },
  { kunci: 'mangkuk', nama: 'Mangkuk Es Krim Melon', dulu: 'Mangkuk putih bertepi biru', ukuran: '0,63 lebar', bahan: 'Porselen, delapan titik bahan klan', guna: 'Tetesannya dipakai saat es krimnya meleleh.', balai: 'Ruang Makan saja', kamera: [.3, .3, 1.0, .3] },
  { kunci: 'sendok', nama: 'Sendok Embun', dulu: 'Sendok panjang', ukuran: '0,62 panjang', bahan: 'Kuningan, ujung kristal ungu', guna: 'Dipegang Tik-Tik di akhir episode.', balai: 'Pixel, sebagai penunjuk halaman', kamera: [.9, .6, .74, .03] },
  { kunci: 'bangku', nama: 'Bangku Jamur', dulu: 'Belum ada', ukuran: '0,34 sampai 0,95 tinggi', bahan: 'Kayu tua, dudukan bahan klan', guna: 'Satu bentuk, empat tinggi. Elder melayang, jadi tidak memakainya.', balai: 'Semua balai, memakai bahannya masing-masing', kamera: [.3, .22, 1.1, .3], opsi: { h: .62, m: 'kFlora' } },
  { kunci: 'balok', nama: 'Balok Sarang', dulu: 'Kubus mainan bergambar', ukuran: '0,52 tinggi tiap balok', bahan: 'Kayu cat, gambar timbul', guna: 'Segi enam yang saling mengunci seperti sel lebah, jadi tumpukannya tidak roboh.', balai: 'Gearbox, di kamar magang', kamera: [.22, .16, 2.5, .52] },
  { kunci: 'pisang', nama: 'Pisang', dulu: 'Pisang', ukuran: '0,75 panjang', bahan: 'Kulit bersegi enam', guna: 'Bentuknya sengaja tidak diubah. Anak harus langsung mengenalinya.', balai: 'Ruang Makan saja', kamera: [.25, .35, .95, .14] },
  { kunci: 'tikar', nama: 'Tikar Dua Belas', dulu: 'Karpet bundar polos', ukuran: '3,6 lebar', bahan: 'Kain tenun', guna: 'Dua belas daun, sama banyak dengan pintu Central Hub. Tempat Sparky berdiri.', balai: 'Melody, di ruang sunyi', kamera: [.2, .75, 3.9, .05] },
  { kunci: 'jendela', nama: 'Jendela Iris', dulu: 'Jendela bundar bertirai awan', ukuran: '2,4 lebar', bahan: 'Kayu tua, dua belas bilah tembaga', guna: 'Membuka dan menutup seperti pori Central Hub.', balai: 'Nova, di kepompong Teen', kamera: [.2, .06, 2.7, 0], dinding: 1 },
  { kunci: 'bingkai', nama: 'Bingkai Tembaga', dulu: 'Lubang bertepi cokelat', ukuran: '0,7 lebar', bahan: 'Tembaga', guna: 'Letaknya tetap: dinding kanan bawah, 0,62 B dari lantai.', balai: 'Ruang Makan saja', kamera: [.35, .1, .95, 0], dinding: 1 },
  { kunci: 'rak', nama: 'Rak Delapan Mangkuk', dulu: 'Papan dengan stoples', ukuran: '2,1 lebar', bahan: 'Kayu madu, delapan bahan klan', guna: 'Satu mangkuk dari tiap klan, bentuknya sama persis.', balai: 'Turbo, di ruang Adult', kamera: [.25, .2, 2.4, .35], dinding: 1 },
  { kunci: 'lampu', nama: 'Lampu Serbuk Sari', dulu: 'Belum ada', ukuran: '0,7 lebar', bahan: 'Kaca madu, kuningan', guna: 'Dua belas pori bercahaya. Kembaran kecil Central Hub.', balai: 'Semua balai, di ruang Baby', kamera: [.3, .1, 1.5, .25] },
  { kunci: 'ubin', nama: 'Ubin Sisik', dulu: 'Ubin kotak biru', ukuran: '0,4 lebar tiap sisik', bahan: 'Keramik berlapis tipis', guna: 'Baris atas menindih baris bawah, seperti sisik sayap.', balai: 'Doc-Bot, di dinding parit', kamera: [.3, .08, 2.0, 0], dinding: 1 },
  { kunci: 'isiKulkas', nama: 'Isi Kulkas', dulu: 'Gelas, kotak, botol, dua bola', ukuran: 'sekitar 1,5 lebar', bahan: 'Campuran', guna: 'Warna dan letaknya dipertahankan supaya sambungan adegannya cocok.', balai: 'Flora, di dapur tanaman', kamera: [.2, .12, 1.9, 1.3] }];
/* Antrean: yang dikerjakan berikutnya, satu per satu dari atas. status: antre | selesai */
window.ANTREAN = [
  { nama: 'Lampu Serbuk Sari versi kecil', untuk: 'Ruang Baby di Menara Inti', status: 'antre' },
  { nama: 'Bangku Jamur berlapis kain laken', untuk: 'Tribun Panggung Gema', status: 'antre' },
  { nama: 'Balok Sarang dari sisa roda gigi', untuk: 'Kamar magang Benteng Bengkel', status: 'antre' },
  { nama: 'Ubin Sisik warna opal', untuk: 'Dinding parit Taman Penyembuh', status: 'antre' },
  { nama: 'Jendela Iris berkaca nila', untuk: 'Kepompong Teen Observatorium', status: 'antre' },
  { nama: 'Meja Naik versi tiga daun', untuk: 'Teras Baby Pohon Besar', status: 'antre' },
  { nama: 'Rak gantung dari kulit lama', untuk: 'Ruang Adult Menara Navigasi', status: 'antre' },
  { nama: 'Sendok Embun sebagai penunjuk halaman', untuk: 'Lantai tari Perpustakaan Tersembunyi', status: 'antre' }];
