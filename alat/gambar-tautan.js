// Gambar pratinjau tautan (1200 x 630) untuk semua halaman: img/og/<halaman>.jpg, disusun dari gambar yang sudah ada di repo.
// Pakai: node alat/gambar-tautan.js      Perlu @napi-rs/canvas. Jalankan lagi setelah gambar balai atau karakter dipotret ulang, lalu node alat/sambung-balai.js
'use strict';
const fs = require('fs'), path = require('path'), K = require('@napi-rs/canvas'), akar = path.join(__dirname, '..'), W = 1200, H = 630;
const balai = (n) => ['balai/gambar/' + n + '.webp'];
const DAFTAR = {
  app: ['#dfba78', 'SPK', 'GBX', 'MLD', 'PXL', 'NVA', 'FLR', 'TRB', 'DOC'].map((x, i) => (i ? `img/${x}-1A.webp` : x)),
  kota: ['#dfba78', 'balai/gambar/k-taman.webp', 'balai/gambar/k-hub.webp', 'balai/gambar/k-menara.webp'],
  'benteng-bengkel': [0, ...balai('benteng')], 'central-hub': [0, ...balai('hub')], 'menara-inti': [0, ...balai('menara')], 'menara-navigasi': [0, ...balai('turbo')], 'observatorium-antariksa': [0, ...balai('nova')],
  'panggung-gema': [0, ...balai('panggung')], 'perpustakaan-tersembunyi': [0, ...balai('pustaka')], 'pohon-besar': [0, ...balai('flora')], 'ruang-makan': [0, ...balai('makan')], 'taman-penyembuh': [0, ...balai('taman')],
  'katalog-aset': [0, 'KATALOG'], 'buku-pola': ['#efe3cb', 'POLA'], tablet: ['#dfe6ee', 'balai/tablet/img/gabung-tirano.webp', 'balai/tablet/img/gabung-brakio.webp', 'balai/tablet/img/gabung-stego.webp']
};
const ambil = (d, re, n) => fs.readdirSync(path.join(akar, d)).filter((f) => re.test(f)).slice(0, n).map((f) => d + '/' + f);
(async () => {
  fs.mkdirSync(path.join(akar, 'img/og'), { recursive: true });
  for (const [nama, [warna, ...isi]] of Object.entries(DAFTAR)) {
    const p = path.join(akar, 'balai', nama, 'index.html'), bg = warna || (/--bg:\s*(#[0-9a-f]{6})/i.exec(fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '') || [])[1] || '#dfba78';
    const L = isi[0] === 'KATALOG' ? ambil('balai/katalog-aset/img', /webp$/, 5) : isi[0] === 'POLA' ? ambil('balai/tablet/img', /^pola-.*webp$/, 5) : isi;
    const c = K.createCanvas(W, H), g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, W, H); const s = g.createRadialGradient(W / 2, H * .45, 40, W / 2, H * .45, W * .62); s.addColorStop(0, 'rgba(255,255,255,.34)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high';
    const G = await Promise.all(L.map((f) => K.loadImage(path.join(akar, f)))), baris = G.length > 6 ? 2 : 1, kolom = G.length / baris, jatah = (W - 100) / kolom, tinggi = (H - 50) / baris, kotak = G.length > 1 && G.every((im) => im.width === im.height), lurus = kotak || G.length > 3 && baris === 1;
    G.forEach((im, i) => { const r = Math.floor(i / kolom), k = Math.min((tinggi - (baris > 1 ? 20 : 0)) / im.height, jatah * .96 / im.width), w = im.width * k, h = im.height * k; g.drawImage(im, 50 + jatah * (i % kolom + .5) - w / 2, lurus ? H / 2 - h / 2 : 28 + tinggi * (r + 1) - h, w, h); });
    const b = c.toBuffer('image/jpeg', 84); fs.writeFileSync(path.join(akar, 'img/og', nama + '.jpg'), b); console.log(nama, bg, Math.round(b.length / 1024) + ' KB', G.length);
  }
})();
