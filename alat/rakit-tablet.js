// Merakit isi Tablet Hub: satu daftar semua fungsi dari semua balai, Buku Pola, Katalog Aset, mesin roda, robot, dan film.
// Teksnya dibaca langsung dari halaman aslinya, jadi tablet tidak pernah berbeda dari tempatnya. Yang ditulis di sini hanya prinsip kerjanya.
//   node alat/rakit-tablet.js                      merakit balai/tablet/daftar.js
//   node alat/rakit-tablet.js --potret             memotret ikon yang belum ada
//   node alat/rakit-tablet.js --potret <app ...>   memotret ulang ikon satu app, misalnya menara-inti, roda, pola, gabung, panggung
//   node alat/rakit-tablet.js --lembar             menyusun ikon menjadi satu lembar per app (otomatis sesudah --potret)
// Halaman hanya memuat lembar/, sedangkan img/ adalah bahan mentahnya.
// Jalankan lagi setiap kali folder balai/ diganti, katalog bertambah, atau ada bagian baru.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), akar = path.join(__dirname, '..'), B = (f) => path.join(akar, 'balai', f), baca = (f) => fs.readFileSync(f, 'utf8');
const polos = (x) => (x || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const jalankan = (f, w = {}) => { const c = vm.createContext({ window: w, document: undefined, console }); vm.runInContext(baca(f), c); return w; };

/* ---------- 16 prinsip: yang menghubungkan satu balai dengan balai lain ---------- */
const PRINSIP = [
  ['putar', 'Roda dan putaran', 'Satu berputar, semuanya ikut.'], ['tuas', 'Engsel dan tuas', 'Menukar jarak dengan tenaga.'], ['lipat', 'Lipat dan mekar', 'Kecil saat ditutup, lebar saat dibuka.'], ['ulir', 'Ulir dan spiral', 'Naik sambil berputar.'],
  ['tumbuh', 'Tumbuh dan sembuh', 'Bertambah sedikit demi sedikit.'], ['sarang', 'Sarang dan ruang', 'Tempat yang pas untuk setiap fase.'], ['cahaya', 'Cahaya', 'Menerangi, memantulkan, memberi tanda.'], ['bunyi', 'Bunyi dan getar', 'Getaran yang bisa didengar dan dilihat.'],
  ['alir', 'Angin, air, napas', 'Sesuatu yang lewat dan memberi tenaga.'], ['imbang', 'Seimbang', 'Yang berat di satu sisi dijaga sisi lain.'], ['serempak', 'Bergerak bersama', 'Kompak tanpa pemimpin.'], ['ingat', 'Ingat dan cari', 'Menyimpan, lalu menemukannya lagi.'],
  ['susun', 'Pola yang pas', 'Potongan kecil yang menutup rapat.'], ['energi', 'Menyimpan tenaga', 'Dikumpulkan sekarang, dipakai nanti.'], ['ukur', 'Ukuran', 'Supaya semua adegan memakai skala yang sama.'], ['urai', 'Urai dan masuk', 'Dibuka lapis demi lapis, atau dimasuki.']];
/* prinsip tiap bagian balai, menurut urutan di halamannya; alat coba memakai nama kelasnya */
const BALAI = {
  'menara-inti': { bab: 'tuas lipat sarang sarang sarang serempak cahaya,sarang urai energi,cahaya urai', coba: 'energi', ukur: 'ukur', tuas: 'tuas' },
  'taman-penyembuh': { bab: 'imbang,putar lipat,tuas tuas ingat,tuas cahaya alir sarang urai alir,lipat urai', coba: 'tumbuh', mesin: 'ingat', titik: 'ingat', barisan: 'ukur' },
  'benteng-bengkel': { bab: 'ulir sarang sarang,putar putar,ulir susun tuas tuas urai cahaya,bunyi urai', coba: 'putar,susun', dalam: 'ukur', jejak: 'ingat,serempak' },
  'panggung-gema': { bab: 'bunyi,lipat bunyi,tuas bunyi,sarang bunyi,sarang bunyi,susun bunyi bunyi,putar urai,bunyi cahaya,lipat urai', coba: 'bunyi,susun', oktaf: 'bunyi,ukur' },
  'perpustakaan-tersembunyi': { bab: 'ulir,putar ulir ingat,tumbuh sarang,alir sarang ingat ingat,cahaya urai,ulir cahaya,lipat urai', coba: 'susun', sambung: 'susun' },
  'observatorium-antariksa': { bab: 'lipat cahaya,ukur sarang,tumbuh cahaya,sarang cahaya,alir urai,cahaya cahaya putar,cahaya serempak,cahaya urai', coba: 'imbang', kedip: 'serempak,cahaya' },
  'pohon-besar': { bab: 'tumbuh sarang sarang lipat ulir,tuas sarang,cahaya susun,putar urai tumbuh urai', coba: 'tumbuh,cahaya', sudut: 'susun,cahaya' },
  'menara-navigasi': { bab: 'imbang alir,sarang tumbuh,sarang alir putar,tuas energi,imbang imbang,putar cahaya urai,alir serempak urai', coba: 'alir', kejar: 'ingat' },
  'central-hub': { bab: 'lipat lipat,susun cahaya,ukur serempak sarang,ulir cahaya putar,serempak sarang urai,susun cahaya,lipat urai', coba: 'susun', ukurhub: 'ukur' },
  'ruang-makan': { bab: 'sarang,ukur lipat,alir energi ulir,ukur lipat,alir susun serempak cahaya urai urai', coba: 'tumbuh,susun', titik: 'sarang' }
};
const POLA = { emas: 'tumbuh', nama: 'susun', engsel: 'tuas,lipat', delapan: 'putar,serempak', zoom: 'susun,ulir', gelombang: 'alir,serempak', pegas: 'energi', tenaga: 'energi,cahaya', air: 'alir', tulang: 'tumbuh,susun', kamboja: 'putar,lipat', anyaman: 'susun', lampu: 'cahaya', daun: 'tumbuh', akar: 'tumbuh,susun', anggrek: 'alir', retak: 'susun', roda: 'putar', pori: 'lipat,alir', jalan: 'ingat,serempak', irama: 'serempak,cahaya', kulit: 'alir' };
const BENDA = { 'alat-petir': 'energi,cahaya', 'alat-angin': 'alir,putar', 'alat-tumbuh': 'tumbuh', 'alat-jahit': 'susun,cahaya', 'alat-susun': 'susun', 'alat-bunyi': 'alir,ingat', 'alat-ingat': 'ingat,cahaya', 'alat-ringan': 'putar,energi', kulkas: 'lipat,energi', baterai: 'energi,cahaya', meja: 'ulir,ukur', mangkuk: 'serempak', sendok: 'ingat', bangku: 'ukur', balok: 'susun', pisang: 'ukur', tikar: 'susun', jendela: 'lipat,cahaya', bingkai: 'sarang', rak: 'sarang', lampu: 'cahaya', ubin: 'susun,alir', isiKulkas: 'sarang', hubRoda: 'putar,serempak',
  'lampu-kecil': 'cahaya,susun', 'bangku-laken': 'lipat', 'balok-gigi': 'putar,energi', 'ubin-opal': 'lipat,susun', 'jendela-nila': 'lipat,cahaya', 'meja-tiga': 'lipat', 'rak-kulit': 'alir,susun', 'sendok-halaman': 'ingat', 'lampu-langit': 'cahaya,alir', 'kubah-kamboja': 'lipat', 'tiang-akar': 'lipat,tumbuh', 'tirai-embun': 'alir', 'lantai-retak': 'susun', 'rak-tepi': 'tumbuh,lipat', 'roda-ombak': 'putar', 'kisi-celah': 'lipat,alir',
  'laut-ubur': 'alir', 'laut-genta': 'bunyi', 'laut-nautilus': 'putar,ulir', 'laut-bintang': 'tumbuh,tuas', 'laut-lensa': 'cahaya,putar', 'laut-siput': 'tumbuh,alir', 'laut-penyu': 'imbang', 'laut-sifonofor': 'serempak,ulir', 'sketsa-rak-jamur': 'tumbuh,sarang', 'sketsa-tangga-akar': 'ulir,tumbuh', 'sketsa-menara-sel': 'sarang,susun', 'sketsa-teater-celah': 'bunyi,lipat', 'sketsa-paviliun-teratai': 'lipat,sarang', 'sketsa-menara-batu': 'imbang', 'sketsa-rumah-keong': 'ulir,sarang',
  'poster-kebun': 'tuas', 'poster-laut': 'alir', 'konsol-kacamata': 'putar', 'kapal-botol': 'alir', 'tambang-kristal': 'ulir', 'kursi-menunggu': 'energi', 'bola-terbang': 'serempak,lipat', 'empat-vas': 'tumbuh', 'lentera-berantai': 'cahaya,serempak', 'tiga-topeng': 'tuas', 'tangga-pilin': 'ulir', 'meja-cahaya': 'cahaya', 'empat-teman': 'serempak', 'mesin-cetak': 'ulir,susun', 'buku-berkunci': 'putar,ingat', 'kotak-kiriman': 'alir', 'dua-menara': 'imbang', 'jam-delapan': 'putar,ingat' };
const RODA = { kubus: 'putar,lipat', rombo: 'putar,susun', bola: 'putar', biji: 'putar', planet: 'putar,energi', deret: 'putar,imbang' };
const KLAN_P = { sparky: 'energi', docbot: 'tumbuh', gearbox: 'putar', melody: 'bunyi', pixel: 'ingat', nova: 'cahaya', flora: 'tumbuh', turbo: 'alir' };
/* [id, nama, fungsi, prinsip, alamat di aplikasi] */
const PANGGUNG = [
  ['panggung', 'Panggung 3D', 'Delapan klan dalam empat fase dan dua desain, ditambah empat pintu gabungan. Diputar dengan jari.', 'urai', 'panggung'],
  ['bongkar', 'Bongkar pasang', 'Membuka engsel dan soket robot sampai rangka dalamnya terlihat, lalu memasangnya lagi.', 'urai,tuas', 'panggung-alat-bongkar'],
  ['daur', 'Daur hidup', 'Memperlihatkan satu klan tumbuh dari Baby sampai Elder.', 'tumbuh', 'panggung-alat-daur'],
  ['soket', '18 soket', 'Menunjukkan soket yang bertambah dari 6 menjadi 18 selama tumbuh.', 'tumbuh,susun', 'panggung-alat-soket'],
  ['bertemu', 'Bertemu', 'Mengajak satu robot berkunjung. Setiap pasangan punya salam dan percakapannya sendiri.', 'serempak', 'panggung-alat-bertemu'],
  ['serempak', 'Belajar serempak', 'Delapan bayi menyamakan irama tanpa ada yang memimpin.', 'serempak,bunyi', 'panggung-alat-serempak'],
  ['klan', 'Bunyi klan', 'Delapan alat musik, satu untuk tiap klan, ditambah bunyi Tik-Tik.', 'bunyi', 'panggung-alat-klan'],
  ['score', 'Skor asli', 'Mengatur suasana musik dan sepuluh lagu semesta.', 'bunyi', 'panggung-alat-score'],
  ['bengkel', 'Bengkel kreasi', 'Mengganti warna, menambah teman kecil, dan memasang halo.', 'cahaya', 'panggung-alat-bengkel'],
  ['semesta', 'Semesta partikel', 'Mengubah bentuk dan kerapatan partikel di sekitar robot.', 'susun', 'panggung-alat-semesta'],
  ['karakter', 'Kartu karakter', 'Semua karakter beserta peran, kekuatan, dan kutipannya.', 'ingat', 'karakter'],
  ['aset', 'Gudang aset', 'Kamera balai, kata, dan bahan produksi lain.', 'ingat', 'aset']];
const FILM = [['ep1-baru', 'Film Pintu 1', 'Film Episode 1. Setiap bingkai dihitung dari waktunya, jadi bisa direkam ulang persis sama.', 'panggung-alat-sutradara', 'sarang']];
const GABUNG = ['sparky-gearbox-baby-tirano', 'flora-docbot-teen-brakio', 'gearbox-flora-baby-stego', 'docbot-melody-teen-trisera', 'turbo-nova-baby-ptera', 'pixel-sparky-baby-penunggang', 'melody-pixel-teen-menara', 'gearbox-turbo-baby-perangkak', 'nova-turbo-teen-peluncur'];

function rakit() {
  const isi = [], app = [], S = baca(path.join(akar, 'js/semesta.js')), KLAN = vm.runInNewContext(/const KLAN = (\[[\s\S]*?\n  \]);/.exec(S)[1]), kurang = [], F = ['Baby', 'Teen', 'Adult', 'Elder'];
  const tambah = (o) => { o.prinsip = (o.prinsip || '').split(',').filter(Boolean); for (const x of o.prinsip) if (!PRINSIP.some((p) => p[0] === x)) throw new Error('Prinsip tidak dikenal: ' + x + ' di ' + o.id); isi.push(o); };
  const WA = jalankan(B('bersama/antrean.js')), A = WA.ANTREAN; WA.KATALOG = jalankan(B('katalog-aset/katalog.js')).KATALOG; const K = jalankan(B('katalog-aset/katalog-ajaib.js'), WA).KATALOG, w = jalankan(B('bersama/roda.js')), PM = w.RODA.PAMER;
  const balai = KLAN.map((k) => [k[4], k[5], k[0]]).concat([['central-hub', 'Central Hub', ''], ['ruang-makan', 'Ruang Makan', '']]);
  app.push({ id: 'roda', nama: 'Mesin Roda', ikon: 'img/roda-kubus.webp', kata: 'Roda gigi yang dihitung sampai giginya pas.' });
  for (const k of PM) tambah({ id: 'roda/' + k.kunci, app: 'roda', nama: k.nama, fungsi: k.guna, prinsip: RODA[k.kunci], gambar: `img/roda-${k.kunci}.webp`, hidup: 1 });
  app.push({ id: 'pola', nama: 'Buku Pola', ikon: 'img/pola-kamboja.webp', kata: 'Dua puluh dua kartu berisi mesin kecil yang bisa disentuh.' });
  { const s = baca(B('buku-pola/index.html')), L = [...s.matchAll(/id="pola-([a-z]+)"/g)]; L.forEach((m, i) => { const t = s.slice(m.index, i + 1 < L.length ? L[i + 1].index : m.index + 3000), h = polos((/<h[12][^>]*>([\s\S]*?)<\/h[12]>/.exec(t) || [])[1]), p = polos((/<p[^>]*>([\s\S]*?)<\/p>/.exec(t) || [])[1]), a = A.find((x) => x.pola === m[1]); if (!POLA[m[1]]) kurang.push('pola ' + m[1]);
    tambah({ id: 'pola/' + m[1], app: 'pola', nama: m[1] === 'kamboja' ? 'Kamboja yang mekar' : h, fungsi: p, prinsip: POLA[m[1]], gambar: `img/pola-${m[1]}.webp`, alamat: `../buku-pola/index.html#pola-${m[1]}`, kait: a ? [a.folder] : [], lahir: a ? `Ide untuk ${a.nama} di ${a.untuk}.` : undefined }); }); }
  app.push({ id: 'benda', nama: 'Benda', ikon: '../katalog-aset/img/kulkas.webp', kata: 'Perabot film, benda ajaib balai, dan pajangan. Semuanya 3D.' });
  for (const k of K) { if (!BENDA[k.kunci]) kurang.push('benda ' + k.kunci); tambah({ id: 'benda/' + k.kunci, app: 'benda', nama: k.nama, fungsi: k.guna, prinsip: BENDA[k.kunci], gambar: `../katalog-aset/img/${k.kunci}.webp`, alamat: '../katalog-aset/index.html#' + k.kunci, hidup: 1, rinci: k.hidup ? `${k.gerak} ${k.bahan}.`.replace('..', '.') : `${k.ukuran} (B). ${k.bahan}.`, kait: KLAN.filter((q) => k.balai.includes(q[1])).map((q) => q[4]).concat(k.kunci === 'hubRoda' ? ['central-hub'] : []) }); }
  for (const [f, nama, klan] of balai) { const s = baca(B(f + '/index.html')), M = BALAI[f], p = M.bab.split(' '); let n = 0; const sec = [...s.matchAll(/<section class="([a-z ]+)"[^>]*>([\s\S]*?)<\/section>/g)], judul = polos((/<section class="judul"[^>]*>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/.exec(s) || /<h1[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/.exec(s) || [])[1]);
    app.push({ id: f, nama, klan: klan || undefined, ikon: `../gambar/k-${{ 'menara-inti': 'menara', 'taman-penyembuh': 'taman', 'benteng-bengkel': 'benteng', 'panggung-gema': 'panggung', 'perpustakaan-tersembunyi': 'pustaka', 'observatorium-antariksa': 'nova', 'pohon-besar': 'flora', 'menara-navigasi': 'turbo', 'central-hub': 'hub' }[f]}.webp`, kata: judul.split(/(?<=\.)\s+/).filter((x) => !/^(Gulir|Geser|Ketuk|Tahan)/.test(x)).join(' '), alamat: `../${f}/index.html` });
    if (f === 'ruang-makan') app[app.length - 1].ikon = '../gambar/makan.webp';
    for (const m of sec) { const c = m[1].split(' ').pop(), h = polos((/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(m[2]) || [])[1]), t = polos((/<p[^>]*>([\s\S]*?)<\/p>/.exec(m[2]) || [])[1]); if (m[1] === 'bab') { n++; if (!p[n - 1]) kurang.push(`${f} bagian ${n}`); tambah({ id: `${f}/${n}`, app: f, nama: h, fungsi: t, prinsip: p[n - 1], gambar: `img/${f}-${n}.webp`, alamat: `../${f}/index.html#bab-${n}` }); } else if (c !== 'lingkar' && c !== 'judul' && h) { if (!M[c]) { kurang.push(`${f} ${c}`); continue; } tambah({ id: `${f}/${c}`, app: f, nama: h, fungsi: t, prinsip: M[c], gambar: f === 'ruang-makan' && c === 'titik' ? '../gambar/latar-2.webp' : `img/${f}-${c}.webp`, alamat: `../${f}/index.html#alat-${c}`, coba: 1 }); } }
    if (n !== p.length) kurang.push(`${f}: prinsip ${p.length}, bagian ${n}`); }
  const ID = JSON.parse(baca(path.join(akar, 'data/ide-seni.json')));
  app.push({ id: 'ide', nama: 'Ide Seni', ikon: 'img/ide-paviliun-teratai.webp', kata: ID.gaya.utama.isi });
  for (const k of ID.konsep) tambah({ id: 'ide/' + k.id, app: 'ide', nama: k.nama, fungsi: k.fungsi + ' ' + k.alasan, prinsip: k.prinsip, gambar: `img/ide-${k.id}.webp`, hidup: 1, sketsa: 1, kamera: k.kamera, kait: [k.folder], lahir: 'Rencana: ' + k.pakai });
  app.push({ id: 'robot', nama: 'Robot', ikon: '../../img/SPK-1A.webp', kata: 'Semua karakter, dari Baby sampai Elder.' });
  { const kr = baca(path.join(akar, 'js/kerangka.js')), SP = vm.runInNewContext(/IH\.SPECIES = (\[.*?\]);/.exec(kr)[1]), ART = vm.runInNewContext(/IH\.ART = (\[.*?\]);/.exec(kr)[1]), KD = KLAN.map((k) => k[0]).concat(['duet-sparky', 'duet-gearbox', 'duet-pixel', 'gabungan']); KD.forEach((k, p) => { const nama = p < 8 ? KLAN[p][1] : SP[p]; for (let f = 0; f < 4; f++) for (const v of 'AB') tambah({ id: `robot/${k}-${F[f].toLowerCase()}-${v.toLowerCase()}`, app: 'robot', rumpun: nama + (p < 8 ? ', ' + SP[p] : ''), nama: `${nama} ${F[f]} ${v}`, singkat: `${F[f]} ${v}`, fungsi: (p < 8 ? SP[p] + '. ' : '') + `Fase ${F[f]}, desain ${v}.`, prinsip: KLAN_P[k], gambar: `../../img/${ART[p]}-${f + 1}${v}.webp`, alamat: `../../index.html#pintu-${p + 1}-fase-${f + 1}-opsi-${v}`, kait: p < 8 ? [KLAN[p][4]] : ['central-hub'] }); }); }
  app.push({ id: 'gabung', nama: 'Gabungan', ikon: `img/gabung-tirano.webp`, kata: 'Dua robot terbuka, lalu menjadi satu makhluk.' });
  { const gb = baca(path.join(akar, 'js/gabung.js')), N = vm.runInNewContext('(' + /NAMA = (\{[^}]*\})/.exec(gb)[1] + ')'); for (const g of GABUNG) { const [a, b, f, q] = g.split('-'), nm = (x) => KLAN.find((k) => k[0] === x); tambah({ id: 'gabung/' + g, app: 'gabung', nama: N[q], fungsi: `${nm(a)[1]} dan ${nm(b)[1]} fase ${f[0].toUpperCase() + f.slice(1)} terbuka sampai ke rangkanya, lalu menyatu. Setiap part dipakai tepat satu kali.`, prinsip: 'urai,tuas', gambar: `img/gabung-${q}.webp`, alamat: '../../index.html#panggung-alat-gabung-' + g, kait: [nm(a)[4], nm(b)[4]] }); } }
  app.push({ id: 'film', nama: 'Film', ikon: 'img/film-ep1-baru.webp', kata: 'Film yang dihitung bingkai demi bingkai.' });
  for (const [i, n, t, u, p] of FILM) tambah({ id: 'film/' + i, app: 'film', nama: n, fungsi: t, prinsip: p, gambar: `img/film-${i}.webp`, alamat: '../../index.html#' + u, kait: ['ruang-makan', 'benda'] });
  app.push({ id: 'panggung', nama: 'Aplikasi', ikon: 'img/panggung-panggung.webp', kata: 'Alat di dalam aplikasi utama.' });
  for (const [i, n, t, p, u] of PANGGUNG) tambah({ id: 'panggung/' + i, app: 'panggung', nama: n, fungsi: t, prinsip: p, gambar: `img/panggung-${i}.webp`, alamat: '../../index.html#' + u, tanpaRekam: 1 });
  if (kurang.length) { console.error('Belum punya prinsip, isi dulu di alat/rakit-tablet.js:\n  ' + kurang.join('\n  ')); process.exit(1); }
  for (const i of isi) { if (!i.kait || !i.kait.length) delete i.kait; if (!i.prinsip.length) delete i.prinsip; if (i.coba) i.tanpaRekam = 1; if (i.app === 'pola') i.tanpaRekam = 1; }
  return { skema: 'infinite-hub/tablet@1', gaya: { prinsip: ID.prinsip, daftar: ID.gaya.daftar }, prinsip: PRINSIP.map(([id, nama, kata]) => ({ id, nama, kata })), lingkar: ['menara-inti', 'menara-navigasi', 'pohon-besar', 'taman-penyembuh', 'benteng-bengkel', 'panggung-gema', 'perpustakaan-tersembunyi', 'observatorium-antariksa'], app, isi };
}
const D = rakit();
/* satu lembar per app: 4 kolom, petak 440 px. Lembar depan berisi ikon app, jadi layar pertama cukup satu gambar */
D.lembar = { depan: D.app.map((a) => a.ikon).filter((g) => g.startsWith('img/')) };
for (const i of D.isi) if (i.gambar.startsWith('img/')) (D.lembar[i.app] = D.lembar[i.app] || []).push(i.gambar);
const jalur = (g) => path.join(B('tablet'), g);
fs.writeFileSync(B('tablet/daftar.js'), '/* Isi Tablet Hub. Dibuat oleh alat/rakit-tablet.js, jangan disunting dengan tangan */\nwindow.TABLET = ' + JSON.stringify(D).replace(/\},\{/g, '},\n{') + ';\n');
console.log(`daftar.js: ${D.app.length} app, ${D.isi.length} fungsi, ${D.prinsip.length} prinsip`);

const susunLembar = async (br) => { const p = await br.c.newPage(); await p.goto('about:blank'); fs.mkdirSync(B('tablet/lembar'), { recursive: true });
  for (const [n, L] of Object.entries(D.lembar)) { const ada = L.map((g) => { if (!fs.existsSync(jalur(g))) throw new Error('Ikon belum ada: ' + g); return fs.readFileSync(jalur(g)).toString('base64'); });
    const u = await p.evaluate(async ([ada, W]) => { const c = document.createElement('canvas'); c.width = Math.min(4, ada.length) * W; c.height = Math.ceil(ada.length / 4) * W; const x = c.getContext('2d'); for (let i = 0; i < ada.length; i++) { const g = new Image(); g.src = 'data:image/webp;base64,' + ada[i]; await g.decode(); x.drawImage(g, i % 4 * W, (i >> 2) * W, W, W); } return c.toDataURL('image/webp', .84); }, [ada, 440]);
    fs.writeFileSync(B(`tablet/lembar/${n}.webp`), Buffer.from(u.split(',')[1], 'base64')); } console.log(`${Object.keys(D.lembar).length} lembar disusun`); await p.close(); };
if (process.argv.includes('--lembar') && !process.argv.includes('--potret')) (async () => { const AM = require('./ambil.js'), br = await AM.buka(await AM.layani(), {}); await susunLembar(br); await br.tutup(); process.exit(0); })().catch((e) => { console.error(e.message); process.exit(1); });

/* ---------- memotret ikon, memakai alat yang sama dengan perekam video ---------- */
if (process.argv.includes('--potret')) (async () => {
  const minta = process.argv.slice(process.argv.indexOf('--potret') + 1), AM = require('./ambil.js'), s = await AM.layani(), br = await AM.buka(s, { pw: { width: 390, height: 844 } }), perlu = D.isi.filter((i) => i.gambar.startsWith('img/') && (minta.length ? minta.includes(i.app) || minta.includes(i.id) : !fs.existsSync(jalur(i.gambar)))), U = `http://127.0.0.1:${s.address().port}/`, W = 440;
  const simpan = async (p, i, buf) => { const u = await p.evaluate(async ([b, W]) => { const g = new Image(); g.src = 'data:image/png;base64,' + b; await g.decode(); const c = document.createElement('canvas'), q = Math.min(g.width, g.height); c.width = c.height = W; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(g, (g.width - q) / 2, (g.height - q) / 2, q, q, 0, 0, W, W); return c.toDataURL('image/webp', .82); }, [buf.toString('base64'), W]); fs.writeFileSync(jalur(i.gambar), Buffer.from(u.split(',')[1], 'base64')); console.log('dipotret', i.gambar); };
  const apps = [...new Set(perlu.map((i) => i.app))], kosong = await br.c.newPage(); await kosong.goto('about:blank');
  for (const a of apps) { const L = perlu.filter((i) => i.app === a);
    if (a === 'pola') { const p = await br.c.newPage(); await p.goto(U + 'balai/buku-pola/index.html'); await p.waitForTimeout(1200); for (const i of L) { const e = p.locator('#pola-' + i.id.split('/')[1] + ' canvas').first(); await e.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600); await simpan(kosong, i, await e.screenshot()); } await p.close(); continue; }
    if (a === 'panggung') { for (const i of L) { const p = await br.c.newPage(); await p.goto(U + i.alamat.slice(6)); await p.waitForTimeout(6000); await simpan(kosong, i, await p.screenshot({ clip: { x: 0, y: /karakter|aset/.test(i.id) ? 60 : 330, width: 390, height: 390 } })); await p.close(); } continue; }
    const coba = L.filter((i) => i.coba), lain = L.filter((i) => !i.coba); let p = null;
    if (coba.length) { const q = await br.c.newPage(); await q.goto(`${U}balai/${a}/index.html`); await q.waitForFunction('!!window.BALAI', null, { timeout: 60000, polling: 400 }); for (const i of coba) { const k = i.id.split('/')[1], e = q.locator(`section.${k} canvas, section.${k} svg, section.${k} .baris, section.${k} table`).first(); await e.scrollIntoViewIfNeeded().catch(() => {}); await q.waitForTimeout(1200); const b = await e.boundingBox().catch(() => null); if (b && k === 'coba') { for (const [x, y] of [[.5, .5], [.3, .35], [.7, .6]]) { await q.mouse.move(b.x + b.width * x, b.y + b.height * y); await q.mouse.down(); await q.mouse.move(b.x + b.width * (x + .12), b.y + b.height * (y - .1), { steps: 5 }); await q.mouse.up(); await q.waitForTimeout(500); } await q.waitForTimeout(1500); } await simpan(kosong, i, await e.screenshot({ timeout: 8000 }).catch(() => q.screenshot())); } await q.close(); }
    for (const i of lain) { const bab = /^\d+$/.test(i.id.split('/')[1]) && fs.existsSync(B(a)); if (p && bab) await p.p.evaluate(`(async function(x){ ${''} return (${AM.PASANG.balai.toString().replace(/^async\s+(\w+)/, 'async function $1')})(x); })(${JSON.stringify({ i: +i.id.split('/')[1], W: 640, H: 640 })})`); else { if (p) await p.p.close(); p = await br.siapkan(i.id, { W: 640, H: 640, latar: a === 'roda' ? '#e9e2d2' : a === 'ide' ? '#22302e' : undefined }); } await simpan(kosong, i, await AM.bingkai(p.p, a === 'roda' ? (/kubus|rombo|biji/.test(i.id) ? 3.6 : 0) : a === 'gabung' ? 17 : 0, 0)); }
    if (p) await p.p.close(); }
  await susunLembar(br); await br.tutup(); process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
