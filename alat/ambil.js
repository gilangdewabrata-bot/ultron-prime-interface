// Mengambil foto atau video dari benda, mekanisme, robot, dan film apa pun, memakai kode yang tertulis di Tablet Hub (balai/tablet/).
// Setiap bingkai dihitung satu per satu, jadi videonya selalu mulus walaupun komputernya lambat.
//
//   node alat/ambil.js <kode> [hasil.png | hasil.mp4] [pilihan]
//
//   roda/kubus  roda/rombo  roda/bola  roda/biji  roda/planet  roda/deret      mesin roda gigi
//   benda/kulkas                                                              benda Katalog Aset
//   ide/rumah-keong                                                           Sketsa Hidup; di video garisnya menggambar dirinya sendiri
//   benteng-bengkel/4                                                         bagian ke-4 balai; videonya bergerak dari bagian sebelumnya
//   robot/sparky-baby-a      robot/gabungan-elder-b                           karakter berputar
//   gabung/sparky-gearbox-baby-tirano                                         dua robot terbuka lalu menyatu
//   film/ep1                 film/ep1-baru                                    film Episode 1, tampilan lama atau baru, lengkap dengan suaranya
//
// Pilihan: --detik 6  --fps 30  --ukuran 1080x1920  --latar '#e9e2d2' (bening hanya untuk png)  --malam 1  --mulai 0  --pekerja 3
// Perlu playwright, dan ffmpeg untuk mp4. THREE_JS=/jalur/three.min.js bila CDN tidak bisa dijangkau.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { spawnSync, spawn } = require('child_process'), akar = path.join(__dirname, '..');
const JENIS = { html: 'text/html', js: 'text/javascript', json: 'application/json', webp: 'image/webp', css: 'text/css', mp3: 'audio/mpeg' };
const KLAN = { sparky: 0, docbot: 1, gearbox: 2, melody: 3, pixel: 4, nova: 5, flora: 6, turbo: 7, 'duet-sparky': 8, 'duet-gearbox': 9, 'duet-pixel': 10, gabungan: 11 }, FASE = ['baby', 'teen', 'adult', 'elder'];

const layani = () => new Promise((ya) => { const s = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split(/[?#]/)[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(path.join(akar, f), (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': JENIS[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1', () => ya(s)); });
// Waktu halaman dipegang alat ini: rAF dan jam hanya maju lewat __maju, angka acaknya selalu sama
const WAKTU = () => { const R = window.requestAnimationFrame.bind(window), P = performance.now.bind(performance); let on = false, T = 0, q = [], s = 7; window.requestAnimationFrame = (f) => on ? q.push(f) : R((x) => on ? q.push(f) : f(x)); performance.now = () => on ? T : P();
  window.__beku = () => { on = true; T = P(); Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; }; window.__maju = (ms) => { for (let n = Math.max(1, Math.round(ms / 20)), i = 0; i < n; i++) { T += ms / n; q.splice(0).forEach((f) => f(T)); } };
  let asli = null; Object.defineProperty(window, 'mulaiHalaman', { configurable: true, set: (f) => { asli = f; }, get: () => asli && ((a) => { window.__HAL = a; return asli(a); }) }); };

/* ---------- cara menggambar tiap jenis. Dijalankan di halaman; masing-masing memasang window.__gambar(t, T) yang mengembalikan kanvas ---------- */
const PASANG = {
  async meja({ jenis, nama, W, H, latar }) {
    const T = THREE, cv = document.createElement('canvas'), P = PAMERAN(cv, { transparan: true, latar: latar || '#e9e2d2' }); P.ukur(W, H, 1);
    const k = jenis === 'ide' ? Object.assign({ kunci: nama }, TABLET.isi.find((x) => x.id === 'ide/' + nama) || {}, { dinding: 0 }) : jenis === 'roda' ? (window.RODA.PAMER || []).find((x) => x.kunci === nama) : KATALOG.find((x) => x.kunci === nama); if (!k || (jenis === 'ide' && !k.sketsa)) throw new Error('Kode tidak dikenal: ' + jenis + '/' + nama);
    const o = P.pilih(k), out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d'); let lalu = 0, yaw = 0;
    window.__gambar = (t, lama) => { const y = !lama ? 0 : k.dinding ? Math.sin(t / lama * 6.283) * .35 : t / lama * 6.283 * (o.h && o.h.jalan ? 0 : o.h && o.h.putar ? .25 : 1) + (o.h && o.h.jalan ? Math.sin(t / lama * 3.1416) * .5 - .25 : 0); P.putar(y - yaw, 0); yaw = y; if (o.h && (o.h.putar || o.h.jalan)) o.jam = 0; for (let d = t - lalu; d > 1e-6; d -= .04) o.m.langkah(Math.min(.04, d)); if (o.h && o.h.jalan) o.h.jalan(lama ? t : 99); else if (o.h && o.h.putar) o.h.putar(RODA.ayun(t, o.h.kembali)); else if (o.h && o.h.buka && k.kunci === 'jendela') o.h.buka(lama ? .5 - .45 * Math.cos(t / lama * 6.283) : .6); lalu = t; P.gambar(); g.clearRect(0, 0, W, H); if (latar) { g.fillStyle = latar; g.fillRect(0, 0, W, H); } g.drawImage(cv, 0, 0, W, H); return out; };
  },
  async balai({ i, W, H, malam, latar }) {
    const B = window.BALAI, A = window.__HAL, S = A.SIKAP; if (!S[i]) throw new Error('Balai ini punya bagian 0 sampai ' + (S.length - 1)); const mk = S[i].maket && B.M.maket;
    __beku(); const R = B.R, K = B.K.clone(), lp = (a, b, t) => a + (b - a) * t, ss = (t) => t * t * (3 - 2 * t), u = 2 * Math.tan(12 * Math.PI / 180), asp = W / H, KEAD = [...new Set(S.flatMap((s) => Object.keys(s)))].filter((k) => !['az', 'el', 'l', 't', 'tx', 'ty', 'tz', 'maket', 'lihatMaket'].includes(k));
    const sikap = (s) => ({ az: s.az || 0, el: s.el || 0, r: Math.max(s.t / u, s.l / (u * asp)), x: s.tx || 0, y: s.ty || 0, z: s.tz || 0 }), a = S[Math.max(0, i - 1)], b = S[i], C = (h) => new THREE.Color(h); R.setPixelRatio(1); R.setSize(W, H, false);
    const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d'); let lalu = 0, bidik = {};
    if (mk) { mk.visible = true; B.S.updateMatrixWorld(true); const q = new THREE.Box3().setFromObject(mk), c = q.getCenter(new THREE.Vector3()), z = q.getSize(new THREE.Vector3()); bidik = { x: c.x, y: c.y, z: c.z, r: Math.max(z.y, Math.hypot(z.x, z.z) * .9 / asp) * 1.35 / u, el: .2 }; }
    window.__gambar = (t, lama) => { const e = lama ? ss(Math.min(1, t / (lama * .62))) : 1, P = sikap(a), Q = sikap(mk ? a : b), p = {}; if (mk) Object.assign(Q, bidik); for (const k in P) p[k] = lp(P[k], Q[k], e); p.az += (lama ? Math.sin(t / lama * 3.1416) * .10 : 0); const o = {}; for (const k of KEAD) o[k] = lp(a[k] || 0, (mk ? a : b)[k] || 0, e); o.malam = malam === undefined ? o.malam || 0 : malam; B.M.atur(o); for (const k in B.M.pudar) B.M.pudar[k].value = B.M.pudar[k].ke = 0; if (B.M.maket) B.M.maket.visible = !!(b.lihatMaket || mk); for (let d = t - lalu; d > 1e-6; d -= .04) B.M.langkah(Math.min(.04, d)); lalu = t; R.shadowMap.needsUpdate = true;
      K.aspect = asp; K.position.set(p.x + Math.sin(p.az) * Math.cos(p.el) * p.r, p.y + Math.sin(p.el) * p.r, p.z + Math.cos(p.az) * Math.cos(p.el) * p.r); K.lookAt(p.x, p.y, p.z); K.near = Math.max(.05, p.r * .05); K.far = p.r + 260; K.updateProjectionMatrix(); R.render(B.S, K); if (latar !== 'bening') { g.fillStyle = latar || '#' + C(A.latar[0]).lerp(C(A.latar[1]), o.malam).getHexString(); g.fillRect(0, 0, W, H); } else g.clearRect(0, 0, W, H); g.drawImage(R.domElement, 0, 0, W, H); return out; };
  },
  async robot({ p, f, v, W, H, latar }) {
    __beku(); currentDoorIdx = p; currentPhaseIdx = f; currentVariant = v; isLineupMode = false; isWorkplaceOn = false; rebuildStage(); __maju(400);
    const box = new THREE.Box3(), t3 = new THREE.Box3(), K = new THREE.PerspectiveCamera(24, W / H, .1, 200), tan = Math.tan(12 * Math.PI / 180); characterGroup.updateMatrixWorld(true); characterGroup.traverse((o) => { if (activeRigs.some((r) => o === r.pedestal || o === r.pedRim) || (o.userData && (o.userData.isAura || o.userData.isGroundShadow)) || o.isSprite) { o.layers.set(5); return; } if (o.isMesh && o.geometry && o.visible) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); t3.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); box.union(t3); } });
    const sz = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3()), lebar = Math.hypot(sz.x, sz.z), r = Math.max(sz.y * 1.16 / (2 * tan), lebar * 1.05 / (2 * tan * K.aspect)) + lebar * .25, lain = [cosmicGroup, doorsRingGroup, workplaceGroup, floorGroup, energyBeamMesh, particleGroup, actionFxGroup, vortexMesh].filter(Boolean); scene.background = null; scene.fog = null;
    const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d'); let lalu = 0, bidik = {};
    if (mk) { mk.visible = true; B.S.updateMatrixWorld(true); const q = new THREE.Box3().setFromObject(mk), c = q.getCenter(new THREE.Vector3()), z = q.getSize(new THREE.Vector3()); bidik = { x: c.x, y: c.y, z: c.z, r: Math.max(z.y, Math.hypot(z.x, z.z) * .9 / asp) * 1.35 / u, el: .2 }; }
    window.__gambar = (t, lama) => { if (t > lalu) __maju((t - lalu) * 1000); lalu = t; lain.forEach((o) => { o.visible = false; }); scene.background = null; const a = .42 + (lama ? t / lama * 6.283 : 0); K.position.set(c.x + Math.sin(a) * r, c.y + .06 * r, c.z + Math.cos(a) * r); K.lookAt(c); renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.setClearColor(0, 0); renderer.render(scene, K); g.clearRect(0, 0, W, H); if (latar !== 'bening') { const q = g.createRadialGradient(W / 2, H * .46, 0, W / 2, H * .46, Math.max(W, H) * .62); q.addColorStop(0, latar || '#f3ead6'); q.addColorStop(1, latar || '#cdbf9f'); g.fillStyle = q; g.fillRect(0, 0, W, H); } g.drawImage(renderer.domElement, 0, 0, W, H); return out; };
  },
  async gabung({ a, b, f, pola, W, H }) {
    // mode gabung mengatur kameranya dari ukuran layar, jadi layarnya yang disesuaikan (lihat layar di baca), dan bilah tombolnya dikempiskan
    Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => 1.5 }); const css = document.createElement('style'); css.textContent = '#ih-gabung>*{min-height:0!important;height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;border:0!important}'; document.head.append(css);
    await IH.bukaGabung({ a, b, fase: f, benih: 0 }); __beku(); if (pola) { const n = IH.gabung.POLA.indexOf(pola); if (n < 0) throw new Error('Bentuk tidak dikenal: ' + pola + '. Pilihan: ' + IH.gabung.POLA.join(', ')); IH.gabung.set({ pola: n + 1 }); } window.dispatchEvent(new Event('resize')); __maju(200);
    const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d'); g.imageSmoothingQuality = 'high';
    window.__gambar = (t, lama) => { IH.gabung.ke(lama ? Math.min(IH.gabung.D, t) : IH.gabung.D); g.drawImage(renderer.domElement, 0, 0, W, H); return out; };
  },
  async film({ gaya, W, H }) {
    document.querySelector('[data-film]').click(); while (!(IH.sutradara && IH.sutradara.state.open)) await new Promise((y) => setTimeout(y, 200)); const tekan = (x) => { const b = [...document.querySelectorAll('button')].filter((q) => q.textContent.trim().startsWith(x)); b.length && b[0].click(); }; tekan(W > H ? '16:9' : '9:16'); if (gaya) IH.sutradara.gaya(gaya); await document.fonts.load('800 80px "Baloo 2"').catch(() => {});
    const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; window.__lama = 45.7; window.__gambar = (t, lama) => { IH.sutradara.frame(lama ? t : 21); g.drawImage(document.querySelector('#ih-dir-canvas') || renderer.domElement, 0, 0, W, H); return out; };
  }
};

function baca(kode, o) {
  const [a, b = ''] = kode.toLowerCase().split('/'), q = b.split('-');
  if (a === 'ide') return { url: 'balai/tablet/index.html', siap: 'window.PAMERAN && window.SKETSA && window.TABLET', pasang: 'meja', x: { jenis: a, nama: b }, lama: 8 };
  if (a === 'roda' || a === 'benda') return { url: 'balai/katalog-aset/index.html', siap: 'window.PAMERAN && window.KATALOG && window.ASET && window.RODA', pasang: 'meja', x: { jenis: a, nama: a === 'benda' ? (['isiKulkas', 'hubRoda'].find((x) => x.toLowerCase() === b) || b) : b }, lama: a === 'roda' ? 12 : 6 };
  if (a === 'robot') { const v = (q.pop() || 'a').toUpperCase(), f = FASE.indexOf(q.pop()), p = KLAN[q.join('-')]; if (p === undefined || f < 0) throw new Error('Contoh kode robot: robot/sparky-baby-a'); return { url: `index.html#pintu-${p + 1}-fase-${f + 1}-opsi-${v}`, siap: "window.IH && IH.bukaGabung && typeof rebuildStage === 'function' && activeRigs.length", pasang: 'robot', x: { p, f, v }, lama: 8 }; }
  if (a === 'gabung') { const [m, n, f, pola] = q; if (!(KLAN[m] < 8 && KLAN[n] < 8)) throw new Error('Contoh kode gabung: gabung/sparky-gearbox-baby-tirano'); return { url: 'index.html#pintu-1-fase-1-opsi-A', siap: "window.IH && IH.bukaGabung && typeof rebuildStage === 'function' && activeRigs.length", pasang: 'gabung', x: { a: KLAN[m], b: KLAN[n], f: Math.max(0, FASE.indexOf(f)), pola }, layar: 1.5, lama: 17 }; }
  if (a === 'film') return { url: 'index.html#produksi-pintu1', siap: "window.IH && document.querySelector('[data-film]')", pasang: 'film', x: { gaya: /baru/.test(b) ? 'baru' : 'lama' }, lama: 45.7, suara: true };
  if (fs.existsSync(path.join(akar, 'balai', a, 'index.html')) && /^\d+$/.test(b)) return { url: `balai/${a}/index.html`, siap: 'window.BALAI && window.__HAL', pasang: 'balai', x: { i: +b }, lama: 7 };
  throw new Error('Kode tidak dikenal: ' + kode);
}

async function buka(server, { pw } = {}) {
  const { chromium } = require('playwright'), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), c = await b.newContext({ viewport: pw || { width: 540, height: 960 } });
  if (process.env.THREE_JS) await c.route('**/three.min.js', (q) => q.fulfill({ path: process.env.THREE_JS, contentType: 'text/javascript' })); await c.addInitScript(WAKTU);
  return { c, tutup: () => b.close(), async siapkan(kode, o) { const d = baca(kode, o), p = await c.newPage(), galat = []; p.on('pageerror', (e) => galat.push(e.message)); const u = `http://127.0.0.1:${server.address().port}/${d.url}`; if (d.layar) await p.setViewportSize({ width: Math.round(o.W / d.layar), height: Math.round(o.H / d.layar) }); await p.goto(u, { waitUntil: 'load' }); await p.waitForFunction(d.siap, null, { timeout: 60000 }); await p.evaluate(`(${('async ' + PASANG[d.pasang].toString().replace(/^async\s+/, 'function ')).replace(/^async function (\w+)/, 'async function $1')})(${JSON.stringify(Object.assign({}, d.x, { W: o.W, H: o.H, latar: o.latar, malam: o.malam }))})`); return { p, d, galat }; } };
}
const bingkai = async (p, t, lama, jenis = 'image/png', mutu) => Buffer.from((await p.evaluate(([t, l, j, m]) => window.__gambar(t, l).toDataURL(j, m), [t, lama, jenis, mutu])).split(',')[1], 'base64');

// Suara film dirender luring dari sintesis yang sama dengan aplikasi
async function suaraFilm(server, hasil, gaya) {
  const { chromium } = require('playwright'), b = await chromium.launch(), c = await b.newContext(); if (process.env.THREE_JS) await c.route('**/three.min.js', (q) => q.fulfill({ path: process.env.THREE_JS, contentType: 'text/javascript' })); const p = await c.newPage(); await p.addInitScript(() => { const O = window.OfflineAudioContext; window.AudioContext = window.webkitAudioContext = function () { const c = new O(2, 48000 * 46, 48000); window.__oc = c; return c; }; });
  await p.goto(`http://127.0.0.1:${server.address().port}/index.html#produksi-pintu1`); await p.waitForFunction(() => window.IH && document.querySelector('[data-film]')); await p.click('[data-film]'); await p.waitForFunction(() => IH.sutradara && IH.sutradara.state.open, null, { timeout: 60000 }); const u = await p.evaluate(async () => { await IH.sutradara.play(0); const b = await window.__oc.startRendering(); IH.sutradara.pause(); const L = b.getChannelData(0), R = b.getChannelData(1), o = Math.round(.12 * 48000), n = Math.round(45.7 * 48000), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { s[2 * i] = L[o + i] || 0; s[2 * i + 1] = R[o + i] || 0; } const a = new Uint8Array(s.buffer); let t = ''; for (let j = 0; j < a.length; j += 32768) t += String.fromCharCode.apply(null, a.subarray(j, j + 32768)); return btoa(t); }); fs.writeFileSync(hasil, Buffer.from(u, 'base64')); await b.close();
}
module.exports = { layani, buka, bingkai, baca, PASANG };

if (require.main === module) (async () => {
  const A = process.argv.slice(2), op = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : A[i + 1]; }, bebas = A.filter((x, i) => !x.startsWith('--') && !(i && A[i - 1].startsWith('--'))), [kode, hasil = (bebas[0] || '').replace(/\//g, '-') + '.png'] = bebas; if (!kode) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n')); return; }
  const [W, H] = op('ukuran', '1080x1920').split('x').map(Number), video = /\.mp4$/i.test(hasil), fps = +op('fps', 30), d = baca(kode), lama = +op('detik', d.lama), mulai = +op('mulai', 0), n = Math.round(lama * fps), o = { W, H, latar: op('latar'), malam: op('malam') === undefined ? undefined : +op('malam') }, server = await layani();
  const bagi = process.env.AMBIL_BAGIAN ? process.env.AMBIL_BAGIAN.split(',') : null;
  if (!video) { const b = await buka(server), { p, galat } = await b.siapkan(kode, o); fs.writeFileSync(hasil, await bingkai(p, mulai, 0)); console.log(hasil, `${W}x${H}`, galat.length ? galat : ''); await b.tutup(); process.exit(0); }
  if (bagi) { /* pekerja: mengambil bingkai dari..sampai. Kembali ke awal lalu maju, jadi gerak yang menumpuk pun sama persis di semua pekerja */ const [dir, dari, sampai] = [bagi[0], +bagi[1], +bagi[2]], b = await buka(server), { p, galat } = await b.siapkan(kode, o), total = d.suara ? 45.7 : lama + mulai; if (dari && !d.suara && kode.split('/')[0] !== 'gabung') await p.evaluate(([t, l]) => { window.__gambar(t, l); }, [mulai + (dari - 1) / fps, total]); for (let i = dari; i < sampai; i++) { const f = path.join(dir, String(i).padStart(5, '0') + '.jpg'); if (!fs.existsSync(f)) { fs.writeFileSync(f + '.t', await bingkai(p, mulai + i / fps, total, 'image/jpeg', .95)); fs.renameSync(f + '.t', f); } } if (galat.length) console.log(galat.slice(0, 3)); await b.tutup(); process.exit(0); }
  const dir = op('sementara') || fs.mkdtempSync(path.join(os.tmpdir(), 'ambil-')); fs.mkdirSync(dir, { recursive: true }); const pekerja = Math.min(+op('pekerja', Math.min(3, os.cpus().length)), n), t0 = Date.now(), kerja = []; for (let w = 0; w < pekerja; w++) kerja.push(new Promise((ya) => spawn(process.execPath, process.argv.slice(1), { env: Object.assign({}, process.env, { AMBIL_BAGIAN: [dir, Math.round(n * w / pekerja), Math.round(n * (w + 1) / pekerja)].join() }), stdio: 'inherit' }).on('exit', ya)));
  let suara = null; if (d.suara && !A.includes('--tanpa-suara')) kerja.push(suaraFilm(server, suara = path.join(dir, 'suara.f32'), d.x.gaya).catch((e) => { console.log('Suara gagal:', e.message); suara = null; }));
  await Promise.all(kerja); const jadi = fs.readdirSync(dir).filter((f) => /^\d{5}\.jpg$/.test(f)).length; if (jadi < n) { console.error(`Baru ${jadi} dari ${n} bingkai. Ulangi dengan --sementara ${dir} untuk melanjutkan.`); process.exit(1); }
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(dir, '%05d.jpg'), ...(suara ? ['-f', 'f32le', '-ar', '48000', '-ac', '2', '-ss', String(mulai), '-i', suara] : []), '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', ...(suara ? ['-c:a', 'aac', '-b:a', '192k'] : []), '-t', String(n / fps), '-movflags', '+faststart', hasil], { encoding: 'utf8' }); if (r.status) { console.error(r.stderr || r.error); process.exit(1); }
  if (!op('sementara')) fs.rmSync(dir, { recursive: true }); console.log(hasil, `${W}x${H}`, `${n} bingkai`, `${Math.round((Date.now() - t0) / 1000)} detik`, suara ? 'dengan suara' : ''); process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
