/* Antrean benda untuk semua tempat. Satu baris per benda; status: antre | selesai.
   id tetap selamanya karena dipakai js/denyut.js untuk mencatat pilihan. pola = id pola di balai/buku-pola/ yang melahirkannya.
   Urutan tampil dihitung DENYUT.urut(): tiap putaran semua balai dapat satu, di dalamnya yang paling berdenyut didahulukan. */
window.ANTREAN = [
  { id: 'lampu-kecil', nama: 'Lampu Serbuk Sari versi kecil', untuk: 'Ruang Baby di Menara Inti', folder: 'menara-inti', status: 'antre' },
  { id: 'bangku-laken', nama: 'Bangku Jamur berlapis kain laken', untuk: 'Tribun Panggung Gema', folder: 'panggung-gema', status: 'antre' },
  { id: 'balok-gigi', nama: 'Balok Sarang dari sisa roda gigi', untuk: 'Kamar magang Benteng Bengkel', folder: 'benteng-bengkel', status: 'antre' },
  { id: 'ubin-opal', nama: 'Ubin Sisik warna opal', untuk: 'Dinding parit Taman Penyembuh', folder: 'taman-penyembuh', status: 'antre' },
  { id: 'jendela-nila', nama: 'Jendela Iris berkaca nila', untuk: 'Kepompong Teen Observatorium', folder: 'observatorium-antariksa', status: 'antre' },
  { id: 'meja-tiga', nama: 'Meja Naik versi tiga daun', untuk: 'Teras Baby Pohon Besar', folder: 'pohon-besar', status: 'antre' },
  { id: 'rak-kulit', nama: 'Rak gantung dari kulit lama', untuk: 'Ruang Adult Menara Navigasi', folder: 'menara-navigasi', status: 'antre' },
  { id: 'sendok-halaman', nama: 'Sendok Embun sebagai penunjuk halaman', untuk: 'Lantai tari Perpustakaan Tersembunyi', folder: 'perpustakaan-tersembunyi', status: 'antre' },
  { id: 'lampu-langit', nama: 'Lampu Langit', untuk: 'Menara Inti', folder: 'menara-inti', pola: 'lampu', guna: 'Cahayanya lebar dan datang dari atas, jadi siapa pun yang terbang di bawahnya tetap tegak.', status: 'antre' },
  { id: 'kubah-kamboja', nama: 'Kubah Kamboja', untuk: 'Panggung Gema', folder: 'panggung-gema', pola: 'kamboja', guna: 'Peredam suara lima bilah yang selalu bergerak bersama.', status: 'antre' },
  { id: 'tiang-akar', nama: 'Tiang Seribu Akar', untuk: 'Benteng Bengkel', folder: 'benteng-bengkel', pola: 'akar', guna: 'Batang sisa bengkel yang dikaitkan tanpa las. Setiap magang menambahkan satu.', status: 'antre' },
  { id: 'tirai-embun', nama: 'Tirai Embun', untuk: 'Taman Penyembuh', folder: 'taman-penyembuh', pola: 'anggrek', guna: 'Untaian penangkap embun. Warnanya memberi tahu kapan airnya cukup.', status: 'antre' },
  { id: 'lantai-retak', nama: 'Lantai Retak', untuk: 'Observatorium Antariksa', folder: 'observatorium-antariksa', pola: 'retak', guna: 'Lempeng pecah yang disambung logam terang, seperti peta langit.', status: 'antre' },
  { id: 'rak-tepi', nama: 'Rak Tepi', untuk: 'Pohon Besar', folder: 'pohon-besar', pola: 'daun', guna: 'Pot memanjang yang bibitnya tumbuh di bibir pot, lalu dipetik Baby.', status: 'antre' },
  { id: 'roda-ombak', nama: 'Roda Ombak', untuk: 'Menara Navigasi', folder: 'menara-navigasi', pola: 'roda', guna: 'Roda kereta barang dari satu lembar logam, tanpa pegas dan tanpa pelumas.', status: 'antre' },
  { id: 'kisi-celah', nama: 'Kisi Celah', untuk: 'Perpustakaan Tersembunyi', folder: 'perpustakaan-tersembunyi', pola: 'anyaman', guna: 'Sekat baca. Lubang besarnya untuk cahaya, celah kecilnya untuk menyelipkan catatan.', status: 'antre' },
  { id: 'laut-ubur', nama: 'Lampu Ubur', untuk: 'Menara Inti', folder: 'menara-inti', status: 'antre' },
  { id: 'laut-genta', nama: 'Genta Delapan Lengan', untuk: 'Panggung Gema', folder: 'panggung-gema', status: 'antre' },
  { id: 'laut-nautilus', nama: 'Roda Gigi Nautilus', untuk: 'Benteng Bengkel', folder: 'benteng-bengkel', status: 'antre' },
  { id: 'laut-bintang', nama: 'Bantal Bintang Laut', untuk: 'Taman Penyembuh', folder: 'taman-penyembuh', status: 'antre' },
  { id: 'laut-lensa', nama: 'Lensa Udang Mantis', untuk: 'Observatorium Antariksa', folder: 'observatorium-antariksa', status: 'antre' },
  { id: 'laut-siput', nama: 'Hiasan Siput Daun', untuk: 'Pohon Besar', folder: 'pohon-besar', status: 'antre' },
  { id: 'laut-penyu', nama: 'Kompas Penyu', untuk: 'Menara Navigasi', folder: 'menara-navigasi', status: 'antre' },
  { id: 'laut-sifonofor', nama: 'Untaian Sifonofor', untuk: 'Perpustakaan Tersembunyi', folder: 'perpustakaan-tersembunyi', status: 'antre' }];
