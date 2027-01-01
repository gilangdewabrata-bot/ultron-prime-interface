// Menyambungkan semua halaman balai ke aplikasi: satu baris js/semesta.js di <head>, lalu kartu tautan (judul, gambar img/og/, warna bilah HP) untuk semua halaman.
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

// ---------- kartu tautan: dibaca dari <title> dan deskripsi halamannya sendiri, jadi cukup diubah di satu tempat ----------
const SITUS = 'https://gilangdewabrata-bot.github.io/ultron-prime-interface/', utama = path.join(__dirname, '..'), MULAI = '<!--kartu-->', AKHIR = '<!--/kartu-->', aman = (t) => t.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
for (const f of ['index.html', 'dashboard.html', 'karakter.html', 'pemeriksa.html'].concat(halaman.map((x) => 'balai/' + x))) {
  const p = path.join(utama, f); let s = fs.readFileSync(p, 'utf8'); const a = s.indexOf(MULAI); if (a >= 0) s = s.slice(0, a) + s.slice(s.indexOf(AKHIR) + AKHIR.length);
  s = s.replace(/<meta property="og:[^>]*>\n?/g, ''); const nama = f === 'balai/index.html' ? 'kota' : f.startsWith('balai/') ? f.split('/')[1] : 'app', judul = (/<title>([^<]*)/.exec(s) || [])[1].replace(/ v\d+\.\d+\.\d+$/, ''), isi = (/<meta name="description" content="([^"]*)/.exec(s) || [])[1] || '', dua = /--bg:\s*light-dark\((#[0-9a-f]{3,6}),\s*(#[0-9a-f]{3,6})/i.exec(s), warna = (/--bg:\s*(#[0-9a-f]{3,6})/i.exec(s) || /body\{[^}]*background:(#[0-9a-f]{3,6})/i.exec(s) || [])[1] || '#21183d';
  if (!isi) { console.error('tanpa deskripsi:', f); process.exitCode = 1; } const kalimat = isi.replace(/ v\d+\.\d+\.\d+/, '').split(/(?<=\.) /).reduce((t, k) => (t && (t + ' ' + k).length > 170 ? t : (t + ' ' + k).trim()), '').slice(0, 200), gambar = SITUS + 'img/og/' + nama + '.jpg'; if (!fs.existsSync(path.join(utama, 'img/og', nama + '.jpg'))) console.error('tanpa gambar tautan:', nama);
  const kartu = MULAI + `<meta property="og:type" content="website"><meta property="og:site_name" content="Infinite Hub Universe"><meta property="og:title" content="${aman(judul)}"><meta property="og:description" content="${aman(kalimat)}"><meta property="og:url" content="${SITUS + f.replace(/index\.html$/, '')}"><meta property="og:image" content="${gambar}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">` + (/name="theme-color"/.test(s) ? '' : (dua ? `<meta name="theme-color" media="(prefers-color-scheme: light)" content="${dua[1]}"><meta name="theme-color" media="(prefers-color-scheme: dark)" content="${dua[2]}">` : `<meta name="theme-color" content="${warna}">`)) + AKHIR;
  const s2 = s.replace(/<meta name="viewport"[^>]*>/, (m) => m + kartu); if (s2 === s) { console.error('tanpa viewport:', f); process.exitCode = 1; continue; } fs.writeFileSync(p, s2); console.log('kartu', f, warna, kalimat.length);
}
