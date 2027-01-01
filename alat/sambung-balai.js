// Menyambungkan semua halaman balai ke aplikasi: satu baris js/semesta.js di <head>.
// Jalankan setiap kali folder balai/ diganti: node alat/sambung-balai.js
const fs = require('fs'), path = require('path');
const akar = path.join(__dirname, '..', 'balai');
const halaman = ['index.html'].concat(fs.readdirSync(akar).map((d) => d + '/index.html')).filter((f) => fs.existsSync(path.join(akar, f)));
for (const f of halaman) {
  const p = path.join(akar, f), s = fs.readFileSync(p, 'utf8'), naik = f.includes('/') ? '../../' : '../';
  if (s.includes('js/semesta.js')) { console.log('sudah', f); continue; }
  if (!s.includes('</head>')) { console.error('tanpa </head>:', f); process.exitCode = 1; continue; }
  fs.writeFileSync(p, s.replace('</head>', `<script src="${naik}js/semesta.js"></script></head>`)); console.log('disambung', f);
}
