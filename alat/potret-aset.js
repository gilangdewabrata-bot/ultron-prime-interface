// Memotret ulang gambar kecil Katalog Aset dan gambar diam tiap balai dari model yang sama dengan halamannya.
// Perlu playwright. Pakai: node alat/potret-aset.js [kunci benda ... | folder balai ...]   (tanpa kunci = semua benda katalog)
// THREE_JS=/jalur/three.min.js bila CDN tidak bisa dijangkau. Setelah selesai: node alat/cocok-gambar.js --catat
const BALAI_ = ['ruang-makan', 'central-hub', 'menara-inti', 'menara-navigasi', 'pohon-besar', 'taman-penyembuh', 'benteng-bengkel', 'panggung-gema', 'perpustakaan-tersembunyi', 'observatorium-antariksa'];
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright'), akar = path.join(__dirname, '..'), minta = process.argv.slice(2);
const JENIS = { html: 'text/html', js: 'text/javascript', json: 'application/json', webp: 'image/webp' };
(async () => {
  const s = http.createServer((q, r) => fs.readFile(path.join(akar, decodeURIComponent(q.url.split(/[?#]/)[0])), (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': JENIS[q.url.split(/[?#]/)[0].split('.').pop()] || 'application/octet-stream' }); r.end(b); })).listen(0, '127.0.0.1'); await new Promise((ya) => s.once('listening', ya)); const A = `http://127.0.0.1:${s.address().port}/balai/`, rumah = minta.filter((x) => BALAI_.includes(x)), benda = minta.filter((x) => !BALAI_.includes(x));
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 1100, height: 1100 } }); if (process.env.THREE_JS) await c.route('**/three.min.js', (q) => q.fulfill({ path: process.env.THREE_JS, contentType: 'text/javascript' }));
  const p = await c.newPage(), tulis = (f, u) => { fs.writeFileSync(path.join(akar, 'balai', f), Buffer.from(u.split(',')[1], 'base64')); console.log('dipotret', f); };
  if (!rumah.length || benda.length) {
    await p.goto(A + 'katalog-aset/index.html', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.PAMERAN && window.KATALOG && window.ASET);
    const daftar = await p.evaluate(() => KATALOG.map((k) => k.kunci));
    for (const k of daftar.filter((x) => !benda.length || benda.includes(x))) tulis(`katalog-aset/img/${k}.webp`, await p.evaluate((k) => { const cv = window._cv || (window._cv = document.createElement('canvas')), P = window._P || (window._P = PAMERAN(cv, { transparan: true })); P.ukur(640, 640, 1); P.pilih(KATALOG.find((x) => x.kunci === k)); P.langkah(0.016); P.gambar(); const o = document.createElement('canvas'); o.width = o.height = 320; const x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, 320, 320); return o.toDataURL('image/webp', 0.86); }, k));
  }
  for (const f of rumah) {
    await p.goto(A + f + '/index.html', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.BALAI, null, { timeout: 30000 }); await p.waitForTimeout(2000);
    const [nama, u] = await p.evaluate(() => new Promise((ya) => { const cv = document.querySelector('#panggung canvas'), q = document.querySelector('#diam'), W = q.naturalWidth, H = q.naturalHeight, g = document.querySelector('#panggung'); g.style.cssText += `;width:${W}px;height:${H}px;min-height:0;max-height:none`; setTimeout(() => { BALAI.gambarUlang(); requestAnimationFrame(() => requestAnimationFrame(() => { const o = document.createElement('canvas'); o.width = W; o.height = H; BALAI.R.render(BALAI.S, BALAI.K); BALAI.gambarUlang(); requestAnimationFrame(() => { o.getContext('2d').drawImage(cv, 0, 0, W, H); ya([q.getAttribute('src').replace('../', ''), o.toDataURL('image/webp', 0.86)]); }); })); }, 1800); }));
    tulis(nama, u);
  }
  await b.close(); process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
