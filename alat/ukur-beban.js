// Buku ukur: beban dan sidik gambar semua balai, karakter, gabungan, dan film, dihitung sekali lalu disimpan di alat/beban.json.
// Sesi berikutnya cukup membaca bukunya. Yang dihitung ulang hanya kelompok yang sumbernya berubah.
//
//   node alat/ukur-beban.js                       kelompok mana yang sumbernya berubah sejak diukur (seketika, tanpa menggambar; kode keluar 1 bila ada)
//   node alat/ukur-beban.js --hitung [kelompok]   hitung kelompok yang berubah (atau yang disebut), laporkan bedanya, lalu simpan
//   node alat/ukur-beban.js --periksa [kelompok]  hitung ulang dan bandingkan dengan buku tanpa menyimpan (kode keluar 1 bila berbeda)
//   node alat/ukur-beban.js --semua --hitung      semuanya, sekitar tiga menit di empat inti
//
// Perlu paket di alat/tanpa-browser.js. Di Linux tanpa layar: xvfb-run -a node alat/ukur-beban.js --hitung
// Sidik gambar hanya bisa dibandingkan pada mesin gambar yang sama (kolom "mesin"). Angka beban (gambar, segitiga, program, konektor) sama di mana pun.
'use strict';
const fs = require('fs'), path = require('path'), { createHash } = require('crypto'), { spawn } = require('child_process'), akar = path.join(__dirname, '..'), BUKU = path.join(__dirname, 'beban.json'), SKEMA = 'infinite-hub/beban@1';
const js = (d) => fs.readdirSync(path.join(akar, d)).filter((f) => /\.(js|html)$/.test(f)).map((f) => d + '/' + f), BADAN = ['js/sim.js', 'js/kit.js', 'js/kulit.js', 'js/nimfa.js', 'js/dewasa.js', 'js/sesepuh.js', 'js/mesin.js'], KODE = ['SPK', 'DOC', 'GBX', 'MLD', 'PXL', 'NVA', 'FLR', 'TRB', 'D9', 'D10', 'D11', 'D12'];
const BALAI = ['menara-inti', 'taman-penyembuh', 'benteng-bengkel', 'panggung-gema', 'perpustakaan-tersembunyi', 'observatorium-antariksa', 'pohon-besar', 'menara-navigasi', 'central-hub', 'ruang-makan'], GABUNG = ['sparky-gearbox-baby-tirano', 'flora-docbot-teen-brakio', 'turbo-nova-baby-ptera', 'melody-pixel-elder-stego'];
// kelompok: [sumber, pekerjaan]
const K = {}; BALAI.forEach((h) => { K['balai/' + h] = ['balai/bersama/balai.js', 'balai/bersama/halaman.js', 'balai/bersama/aset.js', 'js/sinema.js', ...js('balai/' + h)]; });
KODE.forEach((k, i) => { if (i < 8 || i === 11) K['karakter/' + k] = i === 11 ? BADAN.concat('js/titan.js') : BADAN; }); K.gabung = BADAN.concat('js/gabung.js', 'js/sinema.js');
['lama', 'baru'].forEach((g) => { K['film/' + g] = BADAN.concat('js/fitur.js', 'js/kamar.js', 'data/semesta.json', g === 'baru' ? ['js/kamar-pola.js', 'js/jahit.js', 'js/sinema.js', 'balai/bersama/balai.js', 'balai/bersama/aset.js'] : []); });
const sidikSumber = (L) => { const h = createHash('sha256'); L.forEach((f) => h.update(f).update(fs.readFileSync(path.join(akar, f), 'utf8').replace(/\bv?\d+\.\d+\.\d+\b/g, '')));   // nomor versi tidak mengubah ukuran
  return h.digest('hex').slice(0, 16); }, sidik = (b) => createHash('sha1').update(b).digest('hex').slice(0, 12);

/* ---------- pekerja: satu kelompok per proses ---------- */
async function kerja(n) {
  const { buka } = require('./tanpa-browser'), [jenis, nama] = n.split('/'), piksel = (g, W, H) => { const p = new Uint8Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, p); return sidik(Buffer.from(p)); }, panggung = "window.IH && IH.bukaGabung && typeof rebuildStage === 'function' && activeRigs.length";
  if (jenis === 'balai') {
    const W = 300, H = 420, w = await buka(`balai/${nama}/index.html`, { W, H, sebelum(w) { let f0; Object.defineProperty(w, 'mulaiHalaman', { configurable: true, set: (f) => { f0 = f; }, get: () => f0 && ((x) => { w.__hal = x; w.requestAnimationFrame = () => 0; const st = w.setTimeout; w.setTimeout = () => 0; const r = f0(x); w.setTimeout = st; return r; }) }); } });
    await w.__tunggu((w) => w.BALAI); await new Promise((y) => setTimeout(y, 1500));
    const B = w.BALAI, R = B.R, S = w.__hal.SIKAP, g = R.getContext(), KE = ['buka', 'urai', 'gali', 'hujan', 'redam', 'jam', 'tumbuh'], u = 2 * Math.tan(12 * Math.PI / 180), asp = W / H, M = B.K.clone(), bagian = []; R.setPixelRatio(1); R.setSize(W, H, false); let awal = 0;
    for (const [i, malam] of S.map((_, i) => [i, 0]).concat([[0, 1], [Math.min(3, S.length - 2), 1]])) {
      const a = S[i].maket ? S[0] : S[i], o = { malam }; for (const k of KE) o[k] = a[k] || 0; B.M.atur(o); for (const k in B.M.pudar) B.M.pudar[k].value = B.M.pudar[k].ke = 0;
      const r = Math.max(a.t / u, a.l / (u * asp)), az = a.az || 0, el = a.el || 0, x = a.tx || 0, y = a.ty || 0, z = a.tz || 0; M.aspect = asp; M.position.set(x + Math.sin(az) * Math.cos(el) * r, y + Math.sin(el) * r, z + Math.cos(az) * Math.cos(el) * r); M.lookAt(x, y, z); M.near = Math.max(.05, r * .05); M.far = r + 260; M.updateProjectionMatrix(); M.updateMatrixWorld();
      R.shadowMap.needsUpdate = true; R.setRenderTarget(null); R.render(B.S, M); if (!bagian.length) awal = R.info.programs.length; bagian.push([R.info.render.calls, R.info.render.triangles, piksel(g, W, H)]);
    }
    return { program: [awal, R.info.programs.length], gambarTerbanyak: Math.max(...bagian.map((x) => x[0])), segitigaTerbanyak: Math.max(...bagian.map((x) => x[1])), bagian, galat: w.__galat.length };
  }
  if (jenis === 'karakter') {
    const w = await buka('index.html#pintu-1-fase-1-opsi-A', { W: 1280, H: 800 }); await w.__tunggu((w) => w.eval(panggung)); w.requestAnimationFrame = () => 0;
    return JSON.parse(w.eval(`(${(d) => {
      const hasil = {}, V = THREE.Vector3;
      for (let f = 0; f < 4; f++) for (const v of ['A', 'B']) {
        const lama = currentVariant; currentVariant = v; const R = buildCharacterInstance(DOORS[d], f, 0, null); currentVariant = lama; R.root.updateMatrixWorld(true); let jala = 0, seg = 0; const bahan = new Set(), kotak = new THREE.Box3(), q = new THREE.Box3(), M = [];
        R.root.traverse((m) => { if (!m.isMesh) return; const g = m.geometry; jala++; seg += (g.index ? g.index.count : g.attributes.position.count) / 3 * (m.isInstancedMesh ? m.count : 1); bahan.add(m.material.uuid); if (m.visible && !(m.userData.isAura || m.userData.isGroundShadow)) { if (!g.boundingBox) g.computeBoundingBox(); kotak.union(q.copy(g.boundingBox).applyMatrix4(m.matrixWorld)); } });
        const o = { jala, segitiga: Math.round(seg), bahan: bahan.size, kotak: kotak.min.toArray().concat(kotak.max.toArray()).map((x) => +x.toFixed(3)) };
        // konektor: 24 sinar dalam kerucut 55 derajat. Angkanya persen sinar yang bebas sampai jarak 0,5; di bawah 55 dihitung tertutup
        const S = R.soket || (R.rig && R.rig.soket); if (S && S.length) {
          R.body.traverse((m) => { if (m.isMesh && m.visible && !(m.material.transparent && m.material.opacity < 0.6) && !m.userData.isAura) { [].concat(m.material).forEach((x) => { x.side = THREE.DoubleSide; }); M.push(m); } }); const rc = new THREE.Raycaster(), s = new V(), D = new V(); o.konektor = {};
          S.forEach((k) => { const P = k.induk.localToWorld(new V(...k.p)), N = k.arah.clone().normalize().transformDirection(k.induk.matrixWorld), t = new V(Math.abs(N.x) > 0.8 ? 0 : 1, Math.abs(N.x) > 0.8 ? 1 : 0, 0).cross(N).normalize(), u = N.clone().cross(t); k.induk.getWorldScale(s); let b = 0; P.addScaledVector(N, 0.02 * s.x); for (let i = 0; i < 24; i++) { const a = Math.acos(1 - (i + 0.5) / 24 * (1 - Math.cos(0.96))), c = i * 2.39996; D.copy(N).multiplyScalar(Math.cos(a)).addScaledVector(t, Math.sin(a) * Math.cos(c)).addScaledVector(u, Math.sin(a) * Math.sin(c)); rc.set(P, D); rc.far = 0.5; if (!rc.intersectObjects(M, false).length) b++; } o.konektor[k.n] = Math.round(b / 24 * 100); });
        }
        hasil[(f + 1) + v] = o; disposeHierarchy(R.root);
      }
      return JSON.stringify(hasil);
    }})(${KODE.indexOf(nama)})`));
  }
  if (jenis === 'gabung') {
    const W = 360, H = 640, w = await buka('index.html#pintu-1-fase-1-opsi-A', { W, H, tenang: true }); await w.__tunggu((w) => w.eval(panggung)); await new Promise((y) => setTimeout(y, 1200)); w.requestAnimationFrame = () => 0; w.Element.prototype.getBoundingClientRect = () => ({ left: 0, right: W, width: W, height: 60, top: 520, bottom: 60, x: 0, y: 0 });
    const I = ['sparky', 'docbot', 'gearbox', 'melody', 'pixel', 'nova', 'flora', 'turbo'], F = ['baby', 'teen', 'adult', 'elder'], R = w.eval('renderer'), hasil = {}; R.info.autoReset = false;
    for (const k of GABUNG) { const [a, b, f, pola] = k.split('-'); if (w.IH.gabung) w.IH.gabung.close(); await w.IH.bukaGabung({ a: I.indexOf(a), b: I.indexOf(b), fase: F.indexOf(f), benih: 0 }); w.IH.gabung.set({ pola: w.IH.gabung.POLA.indexOf(pola) + 1 }); hasil[k] = [0, 3.6, 8.5, 10.2, 13].map((T) => { const q = w.performance.now; w.performance.now = () => 5000; R.info.reset(); w.IH.gabung.ke(T); w.performance.now = q; return [R.info.render.calls, R.info.render.triangles, piksel(R.getContext(), R.domElement.width, R.domElement.height)]; }); }
    return hasil;
  }
  if (jenis === 'film') {
    const W = 270, H = 480; let acak; const w = await buka('index.html#produksi-pintu1', { W, H, sebelum(w) { let s = 7; acak = () => { s = 7; w.Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; }; acak(); } });
    await w.__tunggu((w) => w.IH && w.document.querySelector('[data-film]')); w.document.querySelector('[data-film]').click(); await w.__tunggu((w) => w.IH.sutradara && w.IH.sutradara.state.open); const b = [...w.document.querySelectorAll('button')].find((q) => q.textContent.trim().startsWith('9:16')); if (b) b.click(); w.IH.sutradara.gaya(nama); await new Promise((y) => setTimeout(y, 2500)); w.requestAnimationFrame = () => 0; const R = w.eval('renderer'); R.info.autoReset = false;
    return Object.fromEntries([.5, 2.5, 5.3, 8, 11, 15, 21, 24, 28, 35, 39.5, 42, 44].map((t) => { acak(); R.info.reset(); w.IH.sutradara.frame(t); return [String(t), [R.info.render.calls, R.info.render.triangles, piksel(R.getContext(), R.domElement.width, R.domElement.height)]]; }));
  }
}

/* ---------- ringkasan satu angka per kelompok, untuk dibaca manusia dan dijumlahkan ---------- */
function ringkas(n, h) {
  if (n.startsWith('balai/')) return `program ${h.program.join(' lalu ')}, gambar paling banyak ${h.gambarTerbanyak}, segitiga ${Math.round(h.segitigaTerbanyak / 1000)} ribu`;
  if (n.startsWith('karakter/')) { const L = Object.values(h), t = L.flatMap((x) => Object.values(x.konektor || {})).filter((x) => x < 55).length; return `segitiga ${L.map((x) => Math.round(x.segitiga / 1000)).join('/')} ribu, jala ${L.map((x) => x.jala).join('/')}, konektor tertutup ${t}`; }
  const L = Object.values(h).flatMap((x) => (Array.isArray(x[0]) ? x : [x])); return `gambar ${Math.min(...L.map((x) => x[0]))} sampai ${Math.max(...L.map((x) => x[0]))}, segitiga sampai ${Math.round(Math.max(...L.map((x) => x[1])) / 1000)} ribu`;
}
function beda(a, b, jalur = '') { if (JSON.stringify(a) === JSON.stringify(b)) return []; if (a && b && typeof a === 'object' && typeof b === 'object') return [...new Set(Object.keys(a).concat(Object.keys(b)))].flatMap((k) => beda(a[k], b[k], jalur ? jalur + '.' + k : k)); return [`${jalur}: ${JSON.stringify(a)} menjadi ${JSON.stringify(b)}`]; }

(async () => {
  const A = process.argv.slice(2); if (A[0] === '--pekerja') { process.stdout.write('\n@@' + JSON.stringify(await kerja(A[1]))); process.exit(0); }
  const buku = fs.existsSync(BUKU) ? JSON.parse(fs.readFileSync(BUKU, 'utf8')) : { skema: SKEMA, mesin: '', isi: {} }; if (buku.skema !== SKEMA) throw new Error('Skema buku berbeda: ' + buku.skema + '. Hitung ulang dengan --semua --hitung.');
  const sebut = A.filter((x) => !x.startsWith('--')), semua = A.includes('--semua'), usang = Object.keys(K).filter((n) => !buku.isi[n] || buku.isi[n].sumber !== sidikSumber(K[n]));
  if (!A.includes('--hitung') && !A.includes('--periksa')) { Object.keys(K).forEach((n) => console.log((usang.includes(n) ? 'UBAH  ' : 'cocok ') + n.padEnd(34) + (buku.isi[n] ? ringkas(n, buku.isi[n].hasil) : 'belum diukur'))); console.log(usang.length ? `${usang.length} kelompok perlu dihitung: node alat/ukur-beban.js --hitung` : 'Semua ukuran cocok dengan sumbernya'); process.exit(usang.length ? 1 : 0); }
  const daftar = semua ? Object.keys(K) : sebut.length ? Object.keys(K).filter((n) => sebut.some((s) => n.startsWith(s))) : A.includes('--periksa') ? Object.keys(K) : usang, antre = daftar.slice(), simpan = A.includes('--hitung'); let n = 0, gagal = 0; const mesin = require('os').platform() + ' ' + 'gl ' + require('gl/package.json').version + ' three ' + require('three/package.json').version;
  await Promise.all(Array.from({ length: +((/--pekerja-(\d+)/.exec(A.join(' ')) || [])[1] || 4) }, async () => {
    for (let x; (x = antre.shift());) {
      const t = Date.now(), h = await new Promise((ya) => { let o = '', e = ''; const p = spawn(process.execPath, [__filename, '--pekerja', x]); p.stdout.on('data', (d) => { o += d; }); p.stderr.on('data', (d) => { e += d; }); const jam = setTimeout(() => p.kill(), 150000); p.on('close', () => { clearTimeout(jam); const i = o.lastIndexOf('\n@@'); if (i < 0) { console.error(x, 'GAGAL', e.slice(0, 400)); ya(null); } else ya(JSON.parse(o.slice(i + 3))); }); });
      if (!h) { gagal++; continue; } const lama = buku.isi[x] && buku.isi[x].hasil, b = lama ? beda(lama, h) : []; if (b.length) n++; console.log(x, ringkas(x, h), `(${((Date.now() - t) / 1000).toFixed(0)} detik)`, lama ? (b.length ? `BERBEDA ${b.length} nilai: ${b.slice(0, 4).join('; ')}` : 'sama dengan buku') : 'baru'); if (simpan) buku.isi[x] = { sumber: sidikSumber(K[x]), hasil: h };
    }
  }));
  if (simpan) { buku.mesin = mesin; buku.isi = Object.fromEntries(Object.keys(K).filter((k) => buku.isi[k]).map((k) => [k, buku.isi[k]])); fs.writeFileSync(BUKU, '{\n "skema": ' + JSON.stringify(SKEMA) + ',\n "mesin": ' + JSON.stringify(mesin) + ',\n "isi": {\n' + Object.entries(buku.isi).map(([k, v]) => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n }\n}\n'); }
  console.log(`${daftar.length} kelompok dihitung, ${n} berbeda dari buku, ${gagal} gagal`); process.exit(gagal || (!simpan && n) ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
