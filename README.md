# Infinite Hub Universe
Semesta robot serangga ramah anak: panggung 3D, 64 karakter, cerita, dan bengkel produksi.

## Dashboard
`dashboard.html` (halaman lama, isinya kini ada di bagian Produksi) menampilkan pintasan 12 pintu, uji HP, antrean lima fase, dan aset. Perubahan status tersimpan di browser masing-masing.

## Penjelajah 64 karakter
`karakter.html` (halaman lama, isinya kini ada di bagian Karakter) menyaring 64 karakter menurut generasi, gender, dan konektor. Tautan langsung: `karakter.html#IH-SPK-G3-M`.

## Pemeriksa aset 3D
`pemeriksa.html` (halaman lama, isinya kini ada di bagian Aset) memeriksa pasangan `.glb` dan `.sidecar.json` langsung di browser, lalu mengunduh `manifest_sync.json`. Berkas tidak dikirim ke server.

## Aplikasi utama
`index.html` adalah aplikasi v13.9.0: panggung 3D, 64 karakter, cerita, produksi, dan pemeriksa aset dalam satu halaman, tersambung langsung ke semua halaman tempat di `balai/`.

Situs: https://gilangdewabrata-bot.github.io/ultron-prime-interface/

Untuk membuka salinan lokal, jalankan server sederhana, misalnya `python3 -m http.server`, supaya lagu dan gambar termuat. Koneksi internet diperlukan karena Three.js dan huruf dimuat dari CDN.

Tautan langsung: `#pintu-7-fase-4-opsi-A`, tambahkan `-lineup` untuk Lineup di Pintu 1 sampai 8. Tambahkan `-tamu-2-1b` supaya Doc-Bot Baby Opsi B datang berkunjung (nomor pintu, fase, opsi). Tautan lama `?pintu=7&fase=4&opsi=A` tetap berfungsi.

Tautan panggung untuk rekam layar dan tangkapan gambar: `?door=sparky&phase=baby&variant=B&noUI=1&bg=transparent&yaw=30&pitch=8&dist=9`.

| Tambahan | Fungsi |
| --- | --- |
| `noUI=1` | Sembunyikan semua tombol |
| `bg=transparent` | Latar bening, hanya karakter |
| `yaw`, `pitch` | Sudut kamera dalam derajat, `yaw=0` dari depan |
| `dist` | Jarak kamera, 2,6 sampai 40 |

Reaksi karakter ada di daftar `KLIP_REAKSI` di `js/sim.js`. Satu objek baru di daftar itu langsung menjadi tombol baru di menu Alat.

| Folder | Isi |
| --- | --- |
| `balai/` | Delapan balai klan, Central Hub, Ruang Makan, Katalog Aset, dan kota pintu masuknya. Mesin bersama ada di `balai/bersama/`. Bentuk dasarnya dikunci di `KANON-BENTUK.md` |
| `js/` | Simulator, fitur, halaman, dan pemeriksa aset |
| `img/` | Gambar karakter dan ikon pintu hasil render simulator |
| `audio/` | 10 lagu penuh, potongan suasana, dan motif klan |
| `alat/` | Pembuat remix musik dan dialog film. `potret-karakter.js` dan `potret-aset.js` memotret ulang gambar, `ukur-beban.js` menyimpan hasil ukur supaya tidak dihitung ulang, `tanpa-browser.js` menjalankan halaman di Node, `gambar-tautan.js` membuat gambar pratinjau tautan, `cocok-gambar.js` memberi tahu gambar yang tertinggal dari desainnya. `sambung-balai.js` menyambungkan ulang halaman tempat setelah folder `balai/` diganti. `panggang-balai.js` mengubah model balai menjadi latar ringan di `data/rumah/` |
| `data/` | `semesta.json`: naskah film, tempat, dan ruang. `suara_ep1.json`: daftar berkas suara Episode 1 |

Lagu di `audio/` adalah musik asli Infinite Hub yang dibuat dengan AI Gemini.

## Lisensi
Mulai v11.2, semua hak dilindungi. Kode, karakter, dunia, cerita, gambar, dan musik tidak boleh dipakai ulang tanpa izin tertulis. Versi 11.1 dan sebelumnya dirilis dengan Lisensi MIT, dan ketentuan itu tetap berlaku untuk salinan versi tersebut. Lihat `LICENSE`.

Pola yang diadaptasi dan ditulis ulang di `js/sim.js`: parameter tautan dari glTF-Sample-Viewer (Apache-2.0), lapisan gerak aditif dari three.js (MIT), pilihan kecepatan dari motion-viewer (MIT), dan daftar klip dari vrm-viewer (tercatat MIT, belum dicocokkan).

## Suara film Episode 1
Mode Sutradara punya 13 slot suara, satu untuk tiap baris dialog. Rekam langsung atau pilih file lewat tombol Suara. Rekaman disimpan di perangkat itu saja, dan baris tanpa rekaman tetap tampil sebagai teks.

Supaya suara ikut di situs untuk semua orang, simpan berkasnya di repositori lalu daftarkan di `data/suara_ep1.json`, misalnya `{ "berkas": { "1": "audio/suara/ep1/01.mp3" } }`.

## Riwayat versi

### v13.9.0
- **Tampilan baru menjadi bawaan film Episode 1.** Tampilan lama disimpan: buka dengan `?film=lama`, dan tombol gantinya muncul lagi di Mode Sutradara. Perangkat yang tidak bisa membangun tampilan baru memakai yang lama.
- **Film tampilan baru digambar dengan jauh lebih sedikit perintah** (`js/jahit.js`). Ratusan potongan set dijahit menjadi beberapa jala. Bagian yang bergerak tetap punya sendi sendiri: letak semua bagian satu rombongan dikirim sebagai satu daftar angka per bingkai. Gambar per bingkai turun dari 265 sampai 712 menjadi 60 sampai 115. Rupanya sama: selisihnya hanya beberapa titik di garis tepi.
- **Segitiga yang tidak pernah terlihat tidak dibuat lagi** (`js/kamar-pola.js`): punggung ubin yang menempel di dinding, dan kisi rapat di bidang dinding yang datar. Puncaknya turun dari 862 ribu menjadi 743 ribu per bingkai.
- **Kedalaman gambar lebih hemat** (`js/sinema.js`): letak benda dihitung sekali per bingkai, dan gambar susulan tidak lagi mengubah daftar lampu, yang membuat semua bahan disiapkan ulang.

### v13.8.0
- **Balai bisa digulir selagi disiapkan** (`balai/bersama/halaman.js`). Bahan disusun satu per satu selagi halaman tetap bisa digulir. Saat halaman diam, bahan untuk bagian berikutnya disiapkan lebih dulu, jadi guliran pertama ke ruang baru tidak tersendat.
- **Kekuatan bahan menjadi data** (`balai/bersama/balai.js`). Tebal selaput, relief, tembus cahaya, dan angin dikirim sebagai angka, bukan ditulis di dalam kode gambar. Bahan yang sejenis berbagi satu program: Ruang Makan turun dari 55 menjadi 43, Central Hub dari 58 menjadi 49.
- **Mode Gabungkan menggambar sepertiganya** (`js/gabung.js`). Semua jala diam di dalam satu part dijahit menjadi satu, dengan warna dan kilau dicatat di tiap titiknya. Jumlah gambar per bingkai turun dari 233 sampai 947 menjadi 71 sampai 305. Segitiga dan bentuknya sama.
- **Titan dibangun lebih cepat** dengan hasil yang sama persis: penyatuan titik memakai angka, bukan kalimat (`js/titan.js`).
- **Sembilan konektor Elder terbuka**: Sparky A (5, 6, 13), Pixel B (16, 17), Nova A (1, 9, 13), Flora A (1). Semua 288 konektor Elder kini punya ruang untuk disambung.
- **Buku ukur** (`alat/ukur-beban.js`, `alat/beban.json`, skema `infinite-hub/beban@1`): beban dan sidik gambar 10 balai, 72 karakter, gabungan, dan film. Yang dihitung ulang hanya bagian yang sumbernya berubah.
- **Uji tanpa browser** (`alat/tanpa-browser.js`): halaman aplikasi dijalankan dan digambar di dalam Node. `potret-karakter.js` bisa memakainya dengan `--tanpa-browser`.
- **Sisi kecil**: gambar pratinjau tautan dan warna bilah HP untuk semua halaman (`alat/gambar-tautan.js`, `alat/sambung-balai.js`), nama kanvas untuk pembaca layar, bidang sentuh kata yang lebih tinggi, dan judul halaman yang mengikuti bagian yang dibuka.

### v13.7.0
- **Tablet Hub** (`balai/tablet/`): 286 fungsi dari semua balai sebagai ikon dalam 18 app. Tiap fungsi menyebut cara kerjanya, tempat lain yang memakai cara yang sama, tautan ke tempat aslinya, dan kode rekamnya. Daftarnya dirakit dari sumber aslinya oleh `node alat/rakit-tablet.js`. Ikonnya disusun menjadi 17 lembar, jadi layar pertama cukup mengunduh satu lembar kecil.
- **Hub Roda** (`balai/bersama/roda.js`): delapan roda kerucut yang menyatu sebagai kubus dan membuka menjadi bintang. Bentuk giginya dihitung, lalu diperiksa `node alat/periksa-roda.js`.
- **Ide Seni** (`data/ide-seni.json`, `balai/bersama/sketsa.js`): tujuh konsep bangunan di dalam benda alam, digambar sebagai garis putih, ditambah penilaian 19 gaya grafis.
- **Perekam mulus** (`js/rekam.js`): film digambar satu per satu lalu disusun menjadi MP4 di dalam browser. HP yang lambat hanya lebih lama, hasilnya tetap 30 gambar per detik. Browser yang belum mendukung memakai perekam lama.
- **Satu perintah render** (`alat/ambil.js`): foto PNG atau video MP4 dari benda, mekanisme, robot, gabungan, balai, dan film.
- **Roda gigi sungguhan** di semua robot: sisi melengkung, ujung tumpul, berceruk, permukaan tertutup. Roda dada Gearbox A di Teen dan Adult bertaut dengan roda kedua.

### v13.6.0
- **Mode Gabungkan** (`js/gabung.js`, di Alat dan di Bertemu). Dua robot terbuka menjadi part yang melayang di roda jam, lalu part yang sama menyusun satu makhluk. Semua 64 karakter bisa dipasangkan.
- **Lima siluet dinosaurus**: Tiranosaurus, Brakiosaurus, Stegosaurus, Triseratops, dan Pteranodon, ditambah empat bentuk bebas. Leher dan ekornya ruas mekanis yang keluar dari dalam badan. Kalau kakinya kurang, lengan turun menjadi kaki depan.
- **Titan dari part asli.** Keempat robot benar-benar dibongkar: 4 badan, 4 kepala, dan semua lengan, kaki, serta sayapnya terpakai tepat satu kali. Opsi A bersiluet dinosaurus, Opsi B makhluk beruas. Skema resep naik ke `infinite-hub/makhluk@2`.
- **Film, tampilan baru** (pilihan di Mode Sutradara, film lama tetap bawaan): kamar yang selaras dengan Ruang Makan, kulkas yang bernapas, baterai dengan pelepasan mekanis, bayangan, dan kedalaman lensa (`js/sinema.js`).
- **Ruang Makan**: tekstur dan Kulkas Kepompong dari aset yang sama, bayangan, dan kedalaman.
- **Gambar selaras.** Potret Pintu 12, balai, dan katalog dibuat ulang. `node alat/cocok-gambar.js` memberi tahu bila ada gambar yang tertinggal.

### v13.5.0
- **Titan bukan lagi humanoid** (`js/titan.js`, ditulis ulang, menggantikan wujud v13.2.0). Badannya makhluk beruas dari masa paling awal: banyak kaki atau sirip, banyak mata, cangkang hidup yang bertindih, dan rangka mesin segitiga yang terlihat dari celahnya. Delapan bentuk awal, dua untuk tiap fase.
- **Acak bentuk**: satu nomor benih melahirkan satu bentuk, dan nomor yang sama selalu memberi bentuk yang sama. Nomornya ikut di tautan, misalnya `#pintu-12-fase-3-opsi-B-benih-77`.
- **Anatomi sebagai data.** `IH.titan.resep(fase, opsi, benih)` mengembalikan ruas, tapak, konektor beserta arahnya, dan titik berat dengan skema `infinite-hub/makhluk@1`. Tombol Simpan resep 3D mengunduhnya, dan ekspor `.glb` Titan membawanya.
- **Empat syarat** sebelum bentuk acak tampil: titik berat di dalam daerah tapak, tapak tidak berebut tempat, konektor tidak bertindih, dan perut tidak menyentuh lantai.
- **Konektor**: 8 di Baby, 12 di Teen, 16 di Adult, 24 di Elder.

### v13.4.0
- **Buku Pola** di `balai/buku-pola/`: delapan pola dari alam, empat fusi, dan mesin 28 ide. Terbuka dari Kota, Katalog Aset, dan kartu baru di tiap balai.
- **Denyut** (`js/denyut.js`): ingatan bersama semua halaman. Tempat dan pola yang sering dibuka menebal, yang dibiarkan menipis separuh tiap 14 hari. Hasilnya mengatur ulang antrean benda, kartu di tiap balai, dan Jaring Denyut. Catatan hanya ada di browser pengunjung dan tidak dikirim ke mana pun. Di artefak claude.ai, salinannya masuk ruang pribadi pengguna.
- **Antrean benda** pindah ke satu berkas, `balai/bersama/antrean.js`. Setiap putaran, semua balai mendapat satu benda.

### v13.3.0
- **Tubuh mesin di balik cangkang** (`js/mesin.js`, fungsi `tubuh`): pelat serangga adalah zirah. Di celahnya kini terlihat badan aslinya, yaitu anyaman batang yang membentuk segitiga, simpul yang menyala dengan warna inti, kabel otot di tulang anggota badan, dan roda gigi yang berputar lebih cepat saat tombol aksi ditekan.
- **Satu keluarga.** Anyamannya sama untuk semua klan dan mengikuti bentuk badan masing-masing. Segitiga dipilih karena tidak bisa berubah bentuk tanpa mengubah panjang batangnya, aturan yang sama dengan rangka Titan.
- **Konektor Elder**: 35 konektor di 13 badan yang tertindih part lain diberi leher, tingginya dari hasil ukur.
- **Kepala, film, dan Sparky Baby tidak berubah.** Di barisan karakter dan Belajar serempak, tubuh mesin dimatikan supaya HP tetap ringan.

### v13.2.0
- **Titan empat fase** (`js/titan.js`): Gabungan 4 Robot kini punya satu wujud untuk tiap fase, masing-masing dua opsi. Siluetnya mesin, tanpa bentuk serangga. Kepala dari Sparky, inti dari Doc-Bot, lengan dari Gearbox, kaki dari Turbo.
- **Rangkanya dihitung.** Empat robot membawa 24, 40, 56, lalu 72 soket. Satu batang rangka memakai dua soket.

  | Titan | Rangka dada | Titik | Batang | Soket tersisa | Sifat |
  | --- | --- | --- | --- | --- | --- |
  | Baby | tetrahedron | 4 | 6 | 12 | kaku persis, berdiri di tiga kaki |
  | Teen | oktahedron | 6 | 12 | 16 | kaku persis, pinggang enam piston |
  | Adult | kuboktahedron | 12 | 24 | 8 | masih bisa melipat, enam muka persegi jadi tempat pasang |
  | Elder | ikosahedron | 12 | 30 | 12 | kaku persis, satu soket sisa untuk tiap Pintu |

- **Perkakas mesin bersama** (`js/mesin.js`): keping, batang, piston, engsel, selang, dan bangun ruang yang titik, batang, serta mukanya dihitung sendiri.
- **Yang bergerak**: roda gigi, inti bersarang, gerbang dua belas lampu, dan zirah dada yang membuka saat tombol aksi ditekan.

### v13.1.0
- **Bertemu** (`js/bertemu.js`): dua karakter dari klan dan fase mana pun bisa bertemu di panggung. Badan saling menghadap, yang tinggi menunduk, yang kecil menengadah. Tiap klan punya salam khas serangganya, lalu percakapan empat giliran. Tautannya menyimpan pertemuan itu, dan tiap halaman balai bisa mengajak karakter yang terakhir dipilih.
- **Central Hub asli di belakang Pintu 12**, dipanggang dari model di `balai/central-hub` tanpa mengubah bentuknya.
- **Lebih cepat dibuka**: berkas panggung diunduh bersamaan. Di jaringan uji dengan jeda 150 ms, panggung siap dalam 2,1 detik, sebelumnya 3,9 detik.
- **Sisi kecil**: Karakter hari ini (sama dengan widget), tautan dua arah antara halaman Aset dan Katalog Aset, balon kata di layar lebar tidak lagi menutupi wajah, judul halaman Cerita tidak lagi menabrak subjudul, dan pesan mode hemat tidak lagi muncul.

### v13.0.0
- **Satu aplikasi.** Aplikasi dan semua halaman di `balai/` memakai satu bilah, satu daftar tempat, dan satu pilihan karakter yang sama (`js/semesta.js`). Pilih Flora Opsi B di Panggung, lalu kota berputar ke Pohon Besar, balainya menampilkan empat fase Flora B, dan halaman Cerita membuka Flora B.
- **Central Hub, Ruang Makan, dan Katalog Aset** punya halaman 3D sendiri. Pintu gabungan membuka Central Hub.
- **Tujuh klan lain mengikuti kerumitan Sparky** (`js/kit.js`): pelat dada berlapis dengan bibir aksen, motif klan di kepala belakang, bahu, punggung, dan paha, ruas perut, serta lubang napas di sisi badan. Badan kristal Pixel dibingkai dan diberi jendela sel.
- **Kulit khas 16 spesies** (`js/kulit.js`): tekstur timbul dan kilau tepi, dari sisik sayap, kerutan cangkang, sampai sel sarang lebah. Tekstur dibuat saat dibutuhkan, tanpa berkas gambar tambahan.
- Gambar karakter dan ikon dibuat ulang, dan hasil uji part di `js/audit.js` dihitung ulang dengan bentuk baru.

### v12.3.0
- **Enam belas badan Elder baru** di `js/sesepuh.js`. Tiap Elder menjadi sebuah tempat: kumbang Hercules berlengkung petir, skarab di atas bola matahari anyaman, belalang daun yang duduk melayang, bengkel berjalan dengan kota kecil di punggung, semut pembawa lampu madu, gaun lonceng berpiringan suara, kecapi bulan sabit, sarang berlaci, angka delapan dari kristal, observatorium berkaki tiga, ekor galaksi, pohon berpintu dan berjendela, bunga lonceng terbalik, giroskop, dan layang-layang naga.
- **Panel "18 soket"** di menu Alat (`js/soket.js`). Soket menyala menurut urutan tumbuhnya: 6 saat Baby, 10 saat Teen, 14 saat Adult, 18 saat Elder. Ketuk satu nomor untuk memutar kamera ke letaknya.
- **Meja "Langsung coba"** di kedelapan halaman balai: mesin gambar dua roda, pelat petir, melukis dengan arus, melempar bulan, pelat yang bernyanyi, sel yang saling mendesak, tunas yang mengejar cahaya, dan jaringan yang menutup lukanya. Semuanya digerakkan dengan jari. Mesinnya satu, di `balai/bersama/coba.js`.
- Panel Daur hidup menjelaskan bentuk tiap Elder satu per satu, dengan catatan bahwa serangga asli tidak punya tahap ini.
- Bongkar pasang mengenali Elder yang beratap di atas kepala (kanopi, teropong, lampu madu). Kepalanya keluar miring ke depan.
- Hasil uji part cocok dan audit Pixel serta Nova di `js/audit.js` dihitung ulang dengan badan Teen, Adult, dan Elder yang baru. Angka lama masih memakai bentuk sebelumnya.

### v12.2.0
- **Delapan balai** di folder `balai/`: satu halaman 3D untuk tiap klan, satu kota sebagai pintu masuk, dan Lingkar Delapan yang menghubungkan semuanya. Mesin bersamanya hanya satu, di `balai/bersama/`.
- Tombol "Kunjungi balai" ada di Panggung, Karakter, Cerita, dan Peta 12 Pintu. Klan dicocokkan menurut nama. Pintu gabungan membuka kota delapan balai.
- Penampil 3D kecil di halaman Cerita dan salinan modelnya di `js/balai/` dihapus, karena halaman balai memuat isi yang sama dengan model yang lebih baru.

### v12.1.0
- **Enam belas badan Adult baru** di `js/dewasa.js`. Tiap karakter memakai bentuk serangga dewasanya: kumbang tanduk, belalang sembah berkaki empat, semut, tonggeret, ngengat, lebah, kunang-kunang berperut lentera, serangga daun, kupu-kupu, capung, dan capung jarum. Kepala, dada, perut, kaki, dan sayapnya berbeda satu sama lain.
- **Delapan rumah klan dalam 3D** di halaman Cerita: bab, bahan, mesin klan, ukuran empat generasi, dan percobaan kecil. Modelnya ada di `js/balai/` dan datanya di `data/rumah/`. Rumah yang sama kini berdiri di panggung untuk 12 Pintu (`js/habitat.js`), menggantikan habitat lama.
- Gambar karakter dan ikon pintu dibuat ulang dari model sekarang. Ikon mengikuti fase dan opsi yang dipilih.
- Partikel semesta mati saat sunyi, lalu menyala saat musik atau Imersif.
- Badan Elder belum berubah.

### v12.0.0
- **Enam belas badan Teen baru** di `js/nimfa.js`. Tiap spesies memakai bentuk masa mudanya sendiri: nimfa belalang sembah berkaki empat, larva kunang-kunang beruas, nimfa tonggeret yang bungkuk, ngengat di kepompong, calon ratu di sel sarang, nimfa capung, dan lainnya. Kepala, perut, kaki, sikap berdiri, dan sayapnya berbeda satu sama lain.
- Mata Teen kini punya bentuk sendiri, di antara mata bulat Baby dan mata runcing Adult.
- **Daur hidup** (menu Alat): empat fase tiap klan, tahap serangga yang ditiru, dan rantai manfaat delapan klan yang kembali ke awal.
- Bongkar pasang mengenali cangkang yang sejak awal setengah terbuka dan letak mesin sayap pada badan yang condong.
- Pembangun badan Teen lama dihapus. Badan Adult dan Elder belum berubah.

### v11.9.0
- **Bongkar pasang** (menu Alat): robot dibuka bertahap lewat engselnya. Empat penjepit leher membuka satu per satu, cincin kunci berputar, colokan menjulur, lalu kepala naik lewat rel pemandu. Lengan, sayap, cangkang, dan kaki menyusul. Saat dipasang, urutannya dibalik dan kepala masuk ke slot paling akhir.
- Berlaku untuk 64 karakter di Pintu 1 sampai 8. Letak slot diukur dari bentuk tiap robot oleh `js/bongkar.js`, jadi semut dan lalat membuka ke depan. Penggeser mengatur seberapa terbuka, dan tiap part bisa dilihat dari dekat.
- Satu rancangan konektor untuk semua sendi: slot berongga, tiga rel, pin kontak, cincin kunci, penjepit berporos, dan colokan beralur. Bentuknya tertutup dan berujung tumpul.
- Cangkang sayap Sparky Baby (Opsi A dan B) serta Nova Baby Opsi A kini part terpisah dengan engsel di pangkalnya.

### v11.8.0
- **Belajar serempak** (menu Alat): delapan Baby berdiri bersama, masing-masing dengan iramanya sendiri. Ketuk satu bayi supaya ia dan tetangganya saling mendengarkan. Iramanya perlahan menyatu tanpa pemimpin, memakai model Kuramoto di `js/serempak.js`.
- Tiap detak dibunyikan dengan alat musik klannya. Setelah serempak, kedelapannya menjadi satu akor. Bunyi bisa dimatikan, dan tombol 1 sampai 8 di papan ketik memilih bayi.
- Perut Nova Baby (Opsi A dan B) dipahat ulang: tiga ruas lentera dengan rusuk kaca, punggung zirah, dan bingkai logam. Cahayanya mengalir dari pangkal ke ujung.

### v11.7.0
- Bunyi klan: tiap klan punya satu alat musik akustik untuk tema, tombol, aksi, dan reaksi. Bonang (Sparky), lonceng kaca (Doc-Bot), marimba (Gearbox), suling (Melody), petikan (Pixel), kalimba (Nova), angklung (Flora), dan ukulele (Turbo).
- Tik-Tik punya motif empat nada sendiri. Semua bunyi dihitung di perangkat oleh `js/klan.js`, tanpa unduhan. Film Episode 1 tidak berubah.
- Cangkang Sparky Teen, Adult, dan Elder kini berkilau seperti kumbang asli: warnanya bergeser saat robot diputar. Tanpa segitiga atau lampu baru. Baby tetap seperti semula.
- Bisa didengarkan dan dimatikan lewat menu Alat, Bunyi klan.
- Belum diuji di HP asli.

### v11.6.1
- Reaksi, sendi leher, kecepatan gerak, dan tautan panggung dari v11.5.3 kini berjalan di atas v11.6.0.
- Kebiasaan diam karakter menunggu sampai reaksi selesai, supaya dua gerakan tidak bertabrakan.
- Belum diuji di HP asli.

### v11.6.0
- Cahaya Senja Hub untuk Baby dan Teen, dengan mode Otomatis di tombol Cahaya.
- Jeda Napas 3 Detik di menu Alat.
- Bank Kata: kalimat pendek tiap karakter dan peribahasa beserta sumbernya, di `data/kutipan.json`.
- Ekspresi baru: Ragu, Malu, dan Lega. Lima karakter punya kebiasaan diam, dan Tik-Tik sesekali mengintip di panggung.
- Kalimat Fase Adult dan Duet Adult diganti dengan nada yang lebih hangat.

### v11.5.3
- Empat reaksi: Sapa, Kaget, Loncat Kecil, dan Bersin Lucu. Tombol Reaksi ada di panggung, pilihannya ada di menu Alat. Elder menyapa dengan menunduk pelan.
- Kecepatan gerak karakter 0,25x, 0,5x, 1x, dan 2x. Rekam klip ikut merekam satu reaksi setelah aksi profesi.
- Sendi leher hidup di 64 karakter: kepala bisa menunduk, menoleh, dan miring, bersama tanduk dan antenanya.
- Tautan panggung dengan `noUI`, `bg`, `yaw`, `pitch`, dan `dist`.
- Belum diuji di HP asli.

### v11.5.2
- Film Episode 1 punya latar baru: kamar Sparky di dalam Menara Inti. Dinding beton biru, tiang kayu bercabang seperti tanduk, dan perabot untuk kumbang kecil: sarang tidur, terowongan batang, lempar gelang tanduk, dan kumbang mainan. Adegan, kamera, dan dialog tidak berubah.
- `js/kamar.js` menyimpan kamar film per klan, jadi klan lain bisa mendapat ruangnya sendiri.
- Bayi Opsi B delapan klan dipahat ulang: kumbang koksi, belalang anggrek, semut gurun, ngengat sutra, lebah anggrek, lalat renda, kupu-kupu, dan capung jarum.
- Lambang hati yang dulu terbalik sudah tegak.
- Data dan gambar Menara Inti disamakan dengan model 3D-nya.
- Belum diuji di HP asli.

### v11.5.1
- Bayi Opsi A delapan klan dipahat ulang: kumbang rusa, belalang sembah, semut, tonggeret, lebah, kunang-kunang, ulat daun, dan capung. Badan, kepala, lengan, dan kaki berbentuk tertutup dengan engsel sendiri. Sebagian aksesori belum tertutup.
- Film Episode 1 memakai Sparky yang baru. Tunas tanduknya tumbuh menjadi tanduk kumbang rusa saat adegan mengisi daya.
- Mesin fokus: satu karakter di panggung tampil penuh, barisan karakter memakai bentuk yang lebih ringan.
- Menara Inti bisa dibuka dalam 3D dari halaman Cerita. Modelnya baru dimuat saat tombol ditekan dan berhenti menggambar saat diam.
- `CLAUDE.md` mencatat pembagian tugas untuk setiap pembaruan.
- Belum diuji di HP asli.

### v11.5
- Halaman Cerita punya bagian Tempat: sepuluh tempat dengan gambar, material, perabot, dan suaranya.
- Peta 120 Ruang: pilih satu ruang untuk melihat 12 tetangga, Pintu Kuning, dan Pintu Hijau. Tombol "Kirim gema" menunjukkan gema menyebar sampai ke semua ruang.
- Peta 12 Pintu menjadi denah Central Hub. Gelar dan wilayah Elder sudah dikunci.
- Belum diuji di HP asli.

### v11.4.1
- Musik film Episode 1 sekarang remix dari tiga lagu asli, dipotong mengikuti suasana tiap adegan: gelap saat bingung, terang saat jawabannya ketemu, hening sebelum hantaman.
- Tiga potongan lagu diputar terbalik sebagai ancang-ancang.
- Slot suara bisa memakai berkas siap pakai dengan emosi dan gema per adegan. Musik menepi hanya selama tokoh berbicara.
- `alat/remix_ep1.py` membuat ulang musik dan berkas dialog dengan satu perintah.
- Remix mengikuti waktu adegan saat dibuat. Kalau waktu di `data/semesta.json` berubah, sesuaikan daftar potongan di alat itu lalu jalankan lagi.
- Belum diuji di HP asli.

### v11.4
- Film Episode 1 memakai naskah 3.0. Dialog, batas adegan, jeda, dan teks YouTube dibaca dari `data/semesta.json`.
- Teka-teki sekarang memakai dua benda kuning, baterai di kiri dan pisang mainan di kanan, dengan ukuran dan kedip yang sama.
- Ruang makan digambar ulang: dinding polos, ubin biru laut, dan jendela bundar.
- Badan Sparky dan Tik-Tik lebih halus di film. Model di panggung tidak berubah.
- 13 slot suara dengan perataan volume otomatis. Musik menepi saat tokoh berbicara.
- Tab Pintu 1 di Produksi berisi naskah baru dan daftar rekam.
- Belum diuji di HP asli.

### v11.3
- Mode Sutradara punya kamera terpisah untuk layar tegak dan lebar. Teks tidak lagi menutupi wajah tokoh.
- Musik di bagian awal film tidak lagi terlalu pelan, dan getaran kamera lebih lembut.
- Akhir rekaman tetap bergerak sampai frame terakhir.
- Belum diuji di HP asli.

### v11.2
- Habitat baru untuk Sparky dan Doc-Bot, lengkap dengan muka portal Dunia D 1/6. Lampu latar hijau dan siluet tetap memakai latar polos.
- Halaman Cerita punya Peta 12 Pintu. Penempatan pintu di peta ini masih usulan.
- Halaman Aset menampilkan hasil audit Pintu 5 dan 6 serta data portal, keduanya bisa diunduh sebagai JSON.
- Lisensi berubah dari MIT menjadi semua hak dilindungi.
- Belum diuji di HP asli.

### v11.1
- Enam slot (`HD`, `NK`, `SH`, `WG`, `TR`, `LM`) terpisah di semua 64 karakter dan bisa diekspor per slot. Slot yang memang tidak ada pada karakternya dicatat kosong di manifest.
- "Paket lengkap" berisi part, sidecar, manifest, dan gambar putar, untuk kedelapan klan.

### v11.0
- Semua halaman Infinite Hub menyatu dalam satu aplikasi dengan lima bagian: Panggung, Karakter, Cerita, Produksi, dan Aset.
- Skor asli, semesta partikel, mode imersif, Mode Sutradara, dan Uji Batas.
- Tanda di halaman Produksi tersimpan di browser masing-masing.

### Pahatan karakter v9.5.0
- Badan, lengan, kaki, pinggul, dan 15 dari 16 kepala dipahat ulang mengikuti lembar konsep. Zirahnya kini melengkung mengikuti badan. Kepala layar segi enam Baby Pixel Opsi A tetap.
- Sendi siku, lutut, dan pergelangan terlihat jelas, dan tangan punya empat jari serta jempol. Bahu Opsi A berbeda untuk tiap klan.
- Organ: Baby Sparky dan Baby Doc-Bot Opsi A berkaki empat, bayi terbang (Nova, Flora, Turbo Opsi B) punya dua pasang kaki kecil, Sparky Teen dan Adult Opsi A bersayap empat.
- Perbaikan: pelat perut Baby Sparky menghadap depan, wajah Baby Melody tidak tertutup pengeras suara, Melody Opsi B punya pinggul.
- Beban: segitiga naik sampai sekitar dua kali lipat (tertinggi sekitar 70 ribu di Pintu 10 Elder Opsi B), sedangkan jumlah gambar per bingkai turun sekitar 15%. Belum diuji di HP asli.

### Acuan Sparky v9.4.0 (Fase 3)
- Sparky dipecah menjadi enam slot (`HD`, `NK`, `SH`, `WG`, `TR`, `LM`) untuk semua fase dan opsi, tanpa mengubah bentuknya.
- Ekspor "Paket acuan" berisi part `LOD0_CLAY` dan `LOD1_HERO`, sidecar, manifest, serta gambar putar clay dan hero.
- Bahu (`SH`) kini slot sendiri di Tukar Part dan ekspor. Akibatnya, ekspor lengan (`LM`) tidak lagi memuat bahu.
- Soket leher Sparky Baby hanya berupa catatan di manifest, karena modelnya tidak punya leher.
- Soket yang belum punya part dicatat sebagai `sockets_unmapped`, misalnya 5 dari 14 pada fase Adult.

### Tukar Part v9.3.0 (Fase 2)
- Sayap, bahu (sejak v9.4.0), dan lengan bisa ditukar antar-klan di Pintu 1 sampai 8, pada fase dan opsi yang sama.
- Part donor menempati soket yang sudah ada, jadi jumlah soket tidak bertambah. Part asli dicatat sebagai `D-DORM`.
- Kombinasi ditolak jika part donor masuk ke tubuh lebih dari 15 poin persen di atas part aslinya.
- Tabrakan diukur pada pose diam terhadap tubuh. Sayap terhadap lengan dan pose bergerak belum diukur.
- Tautan: tambahkan `&sayap=PXL`, `&bahu=GBX`, atau `&lengan=TRB`. Ekspor .GLB tetap memakai part asli.

### Ekspor .GLB v9.2.0 (Fase 1)
- Sayap (`WG`) dan lengan (`LM`) diekspor per part sebagai `.zip`: `LOD0_CLAY`, `LOD1_HERO`, dan sidecar masing-masing.
- Titik nol tiap berkas adalah pivot soketnya. Posisi pada tubuh disimpan di `ihSchema.anchor`.
- `LOD0_CLAY` memakai bentuk yang sama dengan `LOD1_HERO`, hanya materialnya yang polos.
- Karakter utuh diekspor sebagai satu `.glb` tanpa sidecar. Hanya untuk Pintu 1 sampai 8.
- Belum diuji di HP asli atau di Blender.

### Polesan v9.1.0
- Warna hex dikonversi dengan benar, jadi karakter tidak lagi pucat.
- Palet Gearbox, Melody, Nova, Flora, dan Turbo yang dulu digelapkan untuk mengakali warna pucat disetel ulang.
- Pencahayaan, latar, lantai, bayangan, portal pintu, dan cahaya Elder diperbarui.
- Bintang dan gerbang tidak lagi menghalangi karakter.
- Tombol lebih besar di HP dan nama aplikasi tidak terpotong.
- Belum diuji di HP asli.

### Perbaikan v9.0.4
- Lineup tidak lagi terpotong di layar HP portrait, juga saat kamera Close-Up.
- Mengetuk karakter duet saat Lineup ON kini menjalankan aksi, bukan mematikan Lineup.
- Pintu 12 selalu tercatat sebagai Fase 4 di tombol, kartu lore, tautan, dan nama PNG; Close-Up mengarah ke wajah.
- Ketukan ganda pada Rekam tidak lagi memotong klip.
- Panggung dipulihkan bila ekspor PNG gagal.
- Pemuat .GLB cadangan bisa dicoba ulang; berkas .GLB kosong tidak menghapus model yang sedang tampil.
- Tombol 1–4 dan L keluar dari model .GLB, sama seperti tombol di layar.
- Musik tidak menampilkan ON bila pustaka audio gagal dimuat.
- Gestur sentuh yang dibatalkan sistem tidak lagi mengunci kontrol kamera.

Belum diuji di HP asli: kelancaran GPU, suara, dan cubit-zoom.
