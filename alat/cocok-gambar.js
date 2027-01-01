// Pencocok gambar: memberi tahu gambar mana yang dibuat sebelum sumbernya berubah, supaya tidak ada gambar lama yang bertentangan dengan desain baru.
// Pakai: node alat/cocok-gambar.js            daftar gambar yang perlu dipotret ulang (keluar dengan kode 1 bila ada)
//        node alat/cocok-gambar.js --catat [kelompok ...]   catat bahwa gambarnya sudah cocok dengan sumber sekarang
// Ini hanya petunjuk cepat dari isi berkas. Selisih gambarnya sendiri diukur oleh alat/potret-karakter.js.
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), akar = path.join(__dirname, '..'), buku = path.join(__dirname, 'gambar.json');
const isi = (f) => fs.readFileSync(path.join(akar, f)), daftar = (d, re) => (fs.existsSync(path.join(akar, d)) ? fs.readdirSync(path.join(akar, d)).filter((f) => re.test(f)).map((f) => d + '/' + f) : []);
const BADAN = ['js/kit.js', 'js/kulit.js', 'js/nimfa.js', 'js/dewasa.js', 'js/sesepuh.js', 'js/mesin.js'], BALAI = ['balai/bersama/balai.js', 'balai/bersama/aset.js'];
// kelompok: [gambar, sumber, cara memotret ulang]
const K = {
  'karakter-1-11': [daftar('img', /^(i-)?(SPK|DOC|GBX|MLD|PXL|NVA|FLR|TRB|D9|D10|D11)-/), BADAN, 'node alat/potret-karakter.js 1 11 --tulis'],
  'pintu-12': [daftar('img', /^(i-)?D12-/), BADAN.concat('js/titan.js'), 'node alat/potret-karakter.js 12 12 --tulis'],
  katalog: [daftar('balai/katalog-aset/img', /webp$/), BALAI.concat('balai/katalog-aset/katalog.js', 'balai/katalog-aset/pameran.js', 'balai/katalog-aset/katalog-ajaib.js', 'balai/bersama/benda-ajaib.js', 'balai/bersama/benda-depan.js', 'balai/bersama/benda-alat.js'), 'node alat/potret-aset.js'],
  'tablet-balai': [daftar('balai/tablet/img', /^(?!ide-|roda-|pola-|gabung-|film-|panggung-(?!gema)).*webp$/), BALAI.concat(...['benteng-bengkel', 'central-hub', 'menara-inti', 'menara-navigasi', 'observatorium-antariksa', 'panggung-gema', 'perpustakaan-tersembunyi', 'pohon-besar', 'ruang-makan', 'taman-penyembuh'].map((d) => daftar('balai/' + d, /\.js$/))), 'node alat/rakit-tablet.js --potret <nama balai>'],
  'tablet-benda': [daftar('balai/tablet/img', /^(ide|roda)-/), ['balai/bersama/roda.js', 'balai/bersama/sketsa.js', 'balai/bersama/aset.js'], 'node alat/rakit-tablet.js --potret ide roda'],
  'tablet-gabung': [daftar('balai/tablet/img', /^gabung-/), BADAN.concat('js/gabung.js'), 'node alat/rakit-tablet.js --potret gabung'],
  'tablet-lembar': [daftar('balai/tablet/lembar', /webp$/), daftar('balai/tablet/img', /webp$/), 'node alat/rakit-tablet.js --lembar']
};
Object.entries({ makan: ['ruang-makan', 'makan.js', 'mesin.js'], hub: ['central-hub', 'hub.js'], menara: ['menara-inti'], turbo: ['menara-navigasi'], flora: ['pohon-besar'], taman: ['taman-penyembuh'], benteng: ['benteng-bengkel'], panggung: ['panggung-gema'], pustaka: ['perpustakaan-tersembunyi'], nova: ['observatorium-antariksa'] })
  .forEach(([g, [d, ...f]]) => { K['balai-' + d] = [['balai/gambar/' + g + '.webp'], BALAI.concat(f.length ? f.map((x) => `balai/${d}/${x}`) : daftar('balai/' + d, /\.js$/)), 'node alat/potret-aset.js ' + d]; });
const sidik = (L) => { const h = createHash('sha256'); L.forEach((f) => h.update(f).update(isi(f))); return h.digest('hex').slice(0, 16); }, lama = fs.existsSync(buku) ? JSON.parse(fs.readFileSync(buku, 'utf8')) : {}, pilih = process.argv.slice(2).filter((x) => x !== '--catat');
if (process.argv.includes('--catat')) {
  for (const [n, [g, s]] of Object.entries(K)) if (!pilih.length || pilih.includes(n)) lama[n] = { sumber: sidik(s), gambar: sidik(g), jumlah: g.length };
  fs.writeFileSync(buku, JSON.stringify(lama, null, 1) + '\n'); console.log('dicatat', Object.values(lama).reduce((a, x) => a + x.jumlah, 0), 'gambar');
} else {
  let n = 0; for (const [nama, [g, s, cara]] of Object.entries(K)) { const q = lama[nama]; if (q && q.sumber === sidik(s) && q.jumlah === g.length) continue; n++; console.log(`${nama}: ${g.length} gambar perlu dicocokkan. ${cara}`); }
  console.log(n ? `${n} kelompok belum cocok` : 'Semua gambar cocok dengan sumbernya'); process.exitCode = n ? 1 : 0;
}
