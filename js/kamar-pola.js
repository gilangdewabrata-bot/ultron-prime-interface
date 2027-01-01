// =========================================================================
// KAMAR POLA (v13.6.0): tampilan baru kamar Sparky untuk film Episode 1. Kamar lama tetap di js/kamar.js.
// Ruangnya memakai pola dari Buku Pola: anyaman di dinding bawah, tulang daun di jendela, akar di saluran dinding,
// kamboja di dudukan baterai dan karpet, roda di kincir panas kulkas. Aturannya sama: fungsi diletakkan di celah, tepi, atau punggung benda.
// Semua gerak adalah fungsi murni dari t. Tanpa lampu baru.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {}, PI = Math.PI, cos = Math.cos, sin = Math.sin, max = Math.max, min = Math.min;
  const S01 = (a, b, t) => { const x = max(0, min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
  const rnd = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const putar = (f, n) => Array.from({ length: n }, (_, i) => f(i / n * PI * 2, i));
  // kelopak: lembar tertutup, lebar di tengah, melengkung ke luar. Pangkal di titik nol, tumbuh ke +y, punggung ke +z
  function kelopak(pj, lb, tb, lengkung) {
    const g = ihLoft([0, 0.14, 0.34, 0.56, 0.76, 0.92, 1].map((v) => { const w = lb * Math.pow(sin(PI * (0.16 + v * 0.74)), 0.8); return [v * pj, max(0.004, w), tb * (1 - v * 0.45), tb * (1 - v * 0.45)]; }), 12, 9), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = p.getY(i) / pj, x = p.getX(i) / lb; p.setZ(i, p.getZ(i) + lengkung * v * v * pj - x * x * lb * 0.18); }
    g.computeVertexNormals(); return g;
  }
  const roda = (r, n, tb) => { const g = makeGearGeo(r, r * 0.84, n, tb); g.center(); return g; };

  // ---------- ruang ----------
  function pola(k) {
    const A = IH.kamar.alat(k), { T, lengkung, dahan, papan, kumbang, PANJANG } = A, { root, std, basic, texOf, add } = k, b = ihBin();
    const kayu = std('#5a3520', { roughness: 0.52 }), kayuMuda = std('#9a6a3c', { roughness: 0.58 }), kuningan = std('#a8752c', { metalness: 0.72, roughness: 0.32 }), laut = std('#175577', { roughness: 0.46 }), laut2 = std('#0f4160', { roughness: 0.5 }),
      krem = std('#d9c7a6', { roughness: 0.92 }), koral = std('#c9503c', { roughness: 0.42 }), hijau = std('#2f8254', { roughness: 0.62 }), hijau2 = std('#55a262', { roughness: 0.6 }), malam = std('#1b2740', { roughness: 0.4 }), putih = std('#e2dccf', { roughness: 0.42 }), ungu = std('#7650ae', { roughness: 0.42 });
    // lantai: papan segi enam yang saling mengunci, tiap papan punya arah serat sendiri
    const lantai = texOf(1024, 1024, (x, w) => {
      // 10 x 9 papan pas di satu gambar, jadi ulangannya tidak punya sambungan
      x.fillStyle = '#4b2c18'; x.fillRect(0, 0, w, w); const R = w / 15, dx = R * 1.5, ky = (w / 9) / (R * Math.sqrt(3)), dy = w / 9 / ky; x.scale(1, ky);
      for (let i = -1; i < 11; i++) for (let j = -1; j < 10; j++) { const a = i * dx, c = j * dy + (i & 1 ? dy / 2 : 0), n = ((i + 10) % 10) * 31 + ((j + 9) % 9) * 7 + 400, t = rnd(n); x.save(); x.translate(a, c); x.beginPath(); for (let q = 0; q < 6; q++) x.lineTo(cos(q * PI / 3) * (R - 2.6), sin(q * PI / 3) * (R - 2.6)); x.closePath(); x.fillStyle = `rgb(${142 + t * 34 | 0},${92 + t * 26 | 0},${52 + t * 18 | 0})`; x.fill(); x.clip(); x.rotate((n % 3) * PI / 3);
        for (let q = 0; q < 15; q++) { x.fillStyle = `rgba(58,30,12,${0.06 + rnd(n + q) * 0.13})`; x.fillRect(-R, -R + q * 10 + rnd(n * 3 + q) * 8, R * 2, 1.4 + rnd(q + n) * 2.6); } x.restore(); }
    }, 5.2, 3.5);
    const fl = add(root, new T.PlaneGeometry(20, 14), new T.MeshStandardMaterial({ map: lantai, roughness: 0.48 }), 0, -0.002, 3.6); fl.rotation.x = -PI / 2;
    // dinding beton laut dalam dengan bekas papan cetakan dan lubang pengikatnya
    const beton = texOf(1024, 512, (x, w, h) => {
      x.fillStyle = '#3f7f9c'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) { const y = i * 57; x.fillStyle = `rgba(${rnd(i) > 0.5 ? '210,240,250' : '8,34,54'},${0.04 + rnd(i + 40) * 0.09})`; x.fillRect(0, y, w, 57); for (let j = 0; j < 26; j++) { x.fillStyle = `rgba(6,30,48,${rnd(i * 12 + j) * 0.09})`; x.fillRect(rnd(i * 5 + j) * w, y + rnd(j + i * 3) * 54, 60 + rnd(j) * 300, 1 + rnd(j * 3) * 2); } x.fillStyle = 'rgba(6,30,48,0.55)'; x.fillRect(0, y, w, 2.5); x.fillStyle = 'rgba(190,230,245,0.20)'; x.fillRect(0, y + 2.5, w, 1.5); }
      for (let i = 0; i < 4; i++) for (let j = 1; j < 4; j++) { const a = i * 256 + 90, c = j * 114 + 28; x.fillStyle = 'rgba(5,24,40,0.75)'; x.beginPath(); x.arc(a, c, 6, 0, 7); x.fill(); x.strokeStyle = 'rgba(190,230,245,0.25)'; x.lineWidth = 2; x.beginPath(); x.arc(a, c, 8, 0.4, 2.7); x.stroke(); }
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(6,26,48,0.72)'); gr.addColorStop(0.5, 'rgba(6,26,48,0.10)'); gr.addColorStop(1, 'rgba(255,190,110,0.26)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    });
    beton.wrapS = T.RepeatWrapping; beton.repeat.set(3, 1);
    // dinding berlubang tepat di jendela, jadi jendelanya benar-benar dalam
    const JX = 0.95, JY = 2.8, JR = 0.60, dg = new T.PlaneGeometry(PANJANG, 4.6, 152, 46); dg.translate(0, 3.56, 0);
    { const p = dg.attributes.position, I = dg.index, sisa = []; for (let q = 0; q < p.count; q++) { const x = p.getX(q) - JX, y = p.getY(q) - JY, r = Math.hypot(x, y); if (r < JR + 0.09 && r > JR - 0.07) { p.setX(q, JX + x / r * JR); p.setY(q, JY + y / r * JR); } } for (let q = 0; q < I.count; q += 3) { const t = [0, 1, 2].map((j) => I.getX(q + j)), c = t.reduce((a, j) => [a[0] + p.getX(j) / 3, a[1] + p.getY(j) / 3], [0, 0]); if (Math.hypot(c[0] - JX, c[1] - JY) > JR - 0.015) sisa.push(...t); } dg.setIndex(sisa);
      const u = dg.attributes.uv; for (let q = 0; q < p.count; q++) u.setXY(q, p.getX(q) / PANJANG + 0.5, (p.getY(q) - 1.26) / 4.6); }
    add(root, lengkung(dg), new T.MeshStandardMaterial({ map: beton, roughness: 0.88 }));

    // jendela daun: lorong sedalam 0,5, rangka tulang daun, langit dan bukit di belakangnya
    const langit = texOf(512, 512, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f9fe0'); gr.addColorStop(0.62, '#a9dcf5'); gr.addColorStop(1, '#ffe2ae'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.95)'; [[190, 250, 1], [350, 190, 1.2]].forEach(([a, c, k2]) => [[0, 0, 30], [32, 8, 22], [-32, 10, 21], [10, -16, 24]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(a + dx * k2, c + dy * k2, r * k2, 0, 7); x.fill(); }));
      [['#8cc7b4', 350, 40], ['#5fae86', 385, 30], ['#3f8d63', 420, 24]].forEach(([c, y, a], i) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let q = 0; q <= w; q += 8) x.lineTo(q, y + sin(q * 0.012 + i * 2) * a + sin(q * 0.03 + i) * a * 0.3); x.lineTo(w, h); x.fill(); });
    });
    add(root, new T.PlaneGeometry(2.6, 2.6), new T.MeshBasicMaterial({ map: langit }), JX, JY, -3.35);
    { const g = new T.CylinderGeometry(JR, JR * 0.96, 0.50, 56, 1, true); g.rotateX(PI / 2); add(root, g, std('#c7a578', { side: T.BackSide, roughness: 0.7 }), JX, JY, -2.55); }
    b.add(new T.TorusGeometry(JR + 0.015, 0.085, 14, 60), kayu, [JX, JY, -2.27]); b.add(new T.TorusGeometry(JR - 0.05, 0.020, 8, 56), kuningan, [JX, JY, -2.215]);
    { const tul = (a, c, r0, r1) => b.add(dahan([a, a.map((v, i) => (v + c[i]) / 2 + (i === 1 ? 0.03 : 0)), c], r0, r1, 10, 8), kayu); b.add(dahan([[JX - 0.06, JY - 0.60, -2.52], [JX - 0.02, JY - 0.1, -2.50], [JX + 0.05, JY + 0.60, -2.52]], 0.036, 0.020, 16, 9), kayu);
      [[-0.34, 0.10, 0.48], [-0.08, 0.38, 0.45], [0.18, 0.55, 0.28]].forEach(([y, e, w]) => [-1, 1].forEach((s) => tul([JX + (y * 0.09), JY + y, -2.51], [JX + s * w, JY + min(e, Math.sqrt(0.335 - w * w)), -2.52], 0.021, 0.011))); }
    b.add(papan(1.50, 0.34, 0.05, 0.12), kayuMuda, [JX, JY - 0.72, -2.14], [PI / 2, 0, 0]);   // ambang jendela

    // dinding bawah: anyaman bilah timbul. Berhenti di pelat rata di sekitar lubang kecil
    const datar = (x) => Math.abs(x - 1.72) < 0.30, Bw = 0.20, BT = 0.145, bl = papan(Bw * 1.06, BT * 0.80, 0.030, 0.030), tg = papan(Bw * 0.44, BT * 1.06, 0.030, 0.026);
    b.add(lengkung(new T.PlaneGeometry(PANJANG, 1.2, 96, 1).translate(0, 0.62, 0.002)), laut2);
    for (let i = 0; i < PANJANG / Bw; i++) for (let j = 0; j < 8; j++) { const x = -PANJANG / 2 + (i + 0.5) * Bw, y = 0.155 + j * BT; if (datar(x) || Math.abs(x) > 5.4) continue; const atas = (i + j) % 2, g = (atas ? bl : tg).clone(); g.translate(x, y, atas ? 0.038 : 0.022); b.add(lengkung(g), atas ? laut : laut2); }
    { const g = papan(0.66, 1.12, 0.03, 0.06); g.translate(1.72, 0.66, 0.012); b.add(lengkung(g), laut); }
    const garis = (r, y, z, rz = 1) => { const g = new T.CylinderGeometry(r, r, PANJANG, 10, 56, true); g.scale(1, 1, rz); g.rotateZ(PI / 2); g.translate(0, y, z); return lengkung(g); };
    b.add(garis(0.070, 1.290, 0.04, 1), kayu); b.add(garis(0.062, 0.050, 0.04, 0.9), kayu); b.add(garis(0.014, 1.205, 0.072), kuningan);
    // lubang bundar kecil bertepi tembaga, letak dan ukurannya sama dengan kamar lama
    const dark = texOf(64, 64, (x) => { const gr = x.createRadialGradient(32, 30, 4, 32, 32, 32); gr.addColorStop(0, '#120d0b'); gr.addColorStop(1, '#33231a'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); });
    add(root, new T.CircleGeometry(0.19, 40), new T.MeshBasicMaterial({ map: dark }), 1.72, 0.4, -2.262); b.add(new T.TorusGeometry(0.19, 0.024, 12, 48), std('#c8743c', { metalness: 0.55, roughness: 0.38 }), [1.72, 0.4, -2.255]);

    // karpet: kamboja lima kelopak, tepinya tebal
    const kar = texOf(1024, 1024, (x) => {
      x.fillStyle = '#d8c7a4'; x.fillRect(0, 0, 1024, 1024); x.translate(512, 512); x.fillStyle = '#14696c'; x.beginPath(); x.arc(0, 0, 462, 0, 7); x.fill();
      for (let i = 0; i < 5; i++) { x.save(); x.rotate(i * PI * 0.4); [['#d8c7a4', 1], ['#1c8582', 0.94], ['#2b9c94', 0.66]].forEach(([c, q]) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, -40); x.bezierCurveTo(-210 * q, -110 * q, -250 * q, -400 * q, 30 * q, -420 * q); x.bezierCurveTo(190 * q, -400 * q, 150 * q, -150 * q, 0, -40); x.fill(); }); x.restore(); }
      x.fillStyle = '#d8c7a4'; x.beginPath(); x.arc(0, 0, 62, 0, 7); x.fill(); x.fillStyle = '#c9503c'; x.beginPath(); x.arc(0, 0, 44, 0, 7); x.fill();
      for (let i = 0; i < 9000; i++) { const a = rnd(i) * 6.283, r = Math.sqrt(rnd(i + 9001)) * 512; x.fillStyle = `rgba(${rnd(i * 3) > 0.5 ? '255,255,255' : '0,24,28'},0.07)`; x.fillRect(cos(a) * r, sin(a) * r, 3, 7); }
    });
    { const kp = add(root, new T.CircleGeometry(1.08, 64), new T.MeshStandardMaterial({ map: kar, roughness: 1 }), -0.15, 0.034, 0.18); kp.rotation.x = -PI / 2; b.add(new T.TorusGeometry(1.07, 0.030, 8, 72), krem, [-0.15, 0.012, 0.18], [PI / 2, 0, 0]); }

    // tiang tanduk rusa dan saluran akar yang mengalir ke kulkas
    const cincin = (p, r) => b.add(new T.TorusGeometry(r, 0.024, 8, 26), kuningan, p, [PI / 2, 0, 0]);
    b.add(dahan([[-1.84, -0.05, -2.04], [-1.92, 1.2, -2.06], [-1.76, 2.3, -2.06], [-1.16, 3.12, -2.02], [-0.45, 3.62, -1.96], [0.18, 3.86, -1.92]], 0.170, 0.062, 36, 14), kayu); b.add(dahan([[-1.34, 2.92, -2.05], [-1.20, 3.38, -2.03], [-1.30, 3.95, -2.0]], 0.095, 0.05), kayu); b.add(dahan([[-1.82, 2.0, -2.06], [-2.26, 2.62, -2.02], [-2.52, 3.5, -1.95]], 0.12, 0.055), kayu);
    b.add(dahan([[2.50, -0.05, -2.04], [2.60, 1.2, -2.06], [2.42, 2.3, -2.06], [2.06, 3.25, -2.0], [1.55, 3.86, -1.92]], 0.178, 0.065, 34, 14), kayu); b.add(dahan([[2.47, 2.0, -2.06], [2.94, 2.75, -1.98], [3.08, 3.7, -1.9]], 0.12, 0.055), kayu);
    cincin([-1.885, 0.62, -2.05], 0.172); cincin([2.565, 0.62, -2.05], 0.182); cincin([-1.905, 1.5, -2.06], 0.156); cincin([2.57, 1.5, -2.06], 0.166);
    const tembaga = std('#a65f35', { metalness: 0.66, roughness: 0.36 });
    [[[-0.60, 3.6, -2.20], [-0.52, 2.9, -2.20], [-0.72, 2.45, -2.19], [-0.80, 2.1, -1.75]], [[0.10, 3.7, -2.20], [0.02, 3.0, -2.20], [-0.30, 2.62, -2.19], [-0.62, 2.35, -2.19]], [[-1.18, 2.55, -2.20], [-1.02, 2.38, -2.19], [-0.86, 2.28, -2.19]]].forEach((P, i) => { b.add(dahan(P, 0.050 - i * 0.008, 0.040 - i * 0.008, 24, 9), tembaga); [0.3, 0.62].forEach((t) => { const c = new T.CatmullRomCurve3(P.map((q) => new T.Vector3(...q))), q = c.getPoint(t), d = c.getTangent(t), o = new T.Object3D(); o.lookAt(d); b.add(new T.TorusGeometry(0.050, 0.014, 7, 18), kuningan, q.toArray(), [o.rotation.x, o.rotation.y, o.rotation.z]); }); });

    // rak mainan mekanis, lebih tebal dan lebih maju supaya bayangannya jatuh ke dinding
    b.add(papan(1.30, 0.34, 0.06, 0.13), kayuMuda, [1.32, 1.62, -2.08], [PI / 2, 0, 0]); [0.90, 1.74].forEach((x) => b.add(dahan([[x, 1.38, -2.26], [x, 1.42, -2.06], [x, 1.58, -1.98]], 0.026, 0.018, 10, 8), kuningan));
    kumbang(b, [0.92, 1.65, -2.06], 0.75, 1.05, koral, malam, 1); kumbang(b, [1.76, 1.65, -2.06], -0.60, 1.05, ungu, malam, 1);
    // rak kiri: stoples getah
    b.add(papan(1.02, 0.34, 0.06, 0.12), kayuMuda, [-2.92, 2.30, -2.06], [PI / 2, 0, 0]);
    [[-3.24, '#b8455c'], [-2.92, '#2f74ac'], [-2.60, '#3b8d54']].forEach(([x, c]) => { b.add(ihLoft([[0, 0.100, 0.100, 0.100], [0.03, 0.128, 0.128, 0.128], [0.22, 0.128, 0.128, 0.128], [0.27, 0.095, 0.095, 0.095]], 20, 8), std(c, { roughness: 0.18 }), [x, 2.33, -2.06]); b.add(ihLoft([[0, 0.100, 0.100, 0.100], [0.02, 0.108, 0.108, 0.108], [0.06, 0.100, 0.100, 0.100]], 18, 4), kayu, [x, 2.59, -2.06]); });
    b.add(papan(0.34, 0.44, 0.06, 0.13), kayuMuda, [-2.42, 1.74, -2.24]); b.add(ihLens(0.088, 0.030), laut, [-2.42, 1.68, -2.215]); [-0.075, -0.025, 0.025, 0.075].forEach((x, i) => b.add(ihBone([[0, 0.020], [0.8, 0.021], [1, 0.012]], [-2.42 + x * 0.9, 1.75, -2.20], [-2.42 + x * 1.25, 1.86 + (i % 3 ? 0.03 : 0), -2.20], 10, 4), laut));
    // sarang tidur dan pakis
    b.add(new T.TorusGeometry(0.60, 0.19, 14, 36), kayuMuda, [-2.95, 0.20, -0.95], [PI / 2, 0, 0]); b.add(ihBall(0.56, 22, 10), krem, [-2.95, 0.20, -0.95], [0, 0, 0], [1, 0.42, 1]); b.add(ihBall(0.24, 14, 10), koral, [-3.12, 0.50, -1.12], [0.3, 0.4, 0.2], [1, 0.5, 0.8]); b.add(ihBall(0.22, 14, 10), laut, [-2.72, 0.47, -1.18], [0.4, -0.3, -0.2], [1, 0.5, 0.8]);
    const pakis = (x, z, n, q) => { b.add(ihLoft([[0, 0.15 * q, 0.15 * q, 0.15 * q], [0.05 * q, 0.18 * q, 0.18 * q, 0.18 * q], [0.30 * q, 0.235 * q, 0.235 * q, 0.235 * q], [0.36 * q, 0.25 * q, 0.25 * q, 0.25 * q], [0.40 * q, 0.22 * q, 0.22 * q, 0.22 * q]], 26, 9), koral, [x, 0, z]); for (let i = 0; i < n; i++) b.add(ihLeaf((0.62 + rnd(i) * 0.25) * q, 0.085 * q, 0.022, { n: 6, peak: 0.45, arch: 0.20, rise: -0.16, cup: 0.02, root: 0.25 }), i % 3 ? hijau : hijau2, [x, 0.37 * q, z], [0, i * 2.4, 0.75 + rnd(i + 9) * 0.4]); };
    pakis(3.35, -1.55, 13, 1); pakis(-1.72, -1.52, 11, 0.72);
    // tangga gigi: mainan tumpuk yang giginya benar-benar bertemu
    b.add(ihLoft([[0, 0.30, 0.30, 0.30], [0.03, 0.33, 0.33, 0.33], [0.07, 0.31, 0.31, 0.31], [0.09, 0.26, 0.26, 0.26]], 30, 6), kayuMuda, [2.95, 0, -0.75]); [[0.26, koral], [0.21, hijau], [0.16, ungu], [0.11, laut]].forEach(([r, m], i) => b.add(roda(r, 14 - i * 2, 0.10).rotateX(PI / 2), m, [2.95, 0.15 + i * 0.115, -0.75], [0, i * 0.3, 0]));
    b.into(root); return A;
  }

  // ---------- isi: kulkas bernapas, dudukan baterai, mainan ----------
  function isi(s, k, fr, W, H, D, papan) {
    const T = THREE, { std, glow, add, root } = k, tengah = fr.position, merah = std('#b83a2c', { roughness: 0.26, metalness: 0.12 }), merah2 = std('#8d2820', { roughness: 0.3, metalness: 0.14 }), kuningan = std('#a8752c', { metalness: 0.75, roughness: 0.3 }), baja = std('#8f9bb0', { metalness: 0.85, roughness: 0.28 }), gelap = std('#1a2336', { metalness: 0.5, roughness: 0.36 }), tembaga = std('#b8683a', { metalness: 0.7, roughness: 0.3 });
    const gerak = {}, b = ihBin(), depan = D / 2;
    // cangkang: dua belah sayap kumbang di sisi kulkas, menutup mesin dingin di punggungnya
    [-1, 1].forEach((x) => { b.add(ihLoft([[0.10, 0.060, D * 0.42, D * 0.42], [0.5, 0.110, D * 0.50, D * 0.50], [1.15, 0.125, D * 0.52, D * 0.52], [1.8, 0.100, D * 0.48, D * 0.48], [2.12, 0.050, D * 0.36, D * 0.36]], 22, 14), merah, [x * (W / 2 - 0.015), 0, -0.02]); b.add(ihBone([[0, 0.014], [0.5, 0.019], [1, 0.012]], [x * (W / 2 + 0.108), 0.45, 0.02], [x * (W / 2 + 0.100), 1.85, 0.02], 8, 5), merah2); });
    [0.16, 2.06].forEach((y) => b.add(papan(W * 0.90, 0.05, 0.06, 0.022), kuningan, [0, y, depan + 0.035]));
    [-0.34, 0.34].forEach((x) => b.add(ihLoft([[0, 0.085, 0.105, 0.105], [0.04, 0.090, 0.110, 0.110], [0.10, 0.060, 0.075, 0.075]], 18, 5), gelap, [x, 0, 0.18]));
    // laci bening dan nampan es di dalam, supaya isinya punya kedalaman
    const kaca = std('#bfe6f5', { transparent: true, opacity: 0.35, roughness: 0.08, metalness: 0.1 }); add(fr, papan(W - 0.26, 0.24, 0.40, 0.05), kaca, 0, 0.42, 0.02); b.add(papan(0.16, 0.035, 0.03, 0.014), kuningan, [0, 0.46, 0.235]);

    // NAPAS: sebelas pasang sirip daun di tepi pintu. Dingin keluar saat sirip membuka; saat listrik padam siripnya menutup satu per satu dari atas
    gerak.sirip = []; const daun = kelopak(0.135, 0.056, 0.010, 0.10);
    for (let i = 0; i < 11; i++) [-1, 1].forEach((x) => { const o = new T.Group(), g = new T.Group(); o.position.set(x * (W / 2 - 0.045), 0.30 + i * 0.163, depan + 0.052); o.rotation.z = -x * PI / 2; g.add(new T.Mesh(daun, i % 2 ? merah2 : merah)); const e = new T.Mesh(ihBone([[0, 0.010], [1, 0.010]], [-0.05, 0, 0], [0.05, 0, 0], 8, 1), kuningan); g.add(e); o.add(g); fr.add(o); gerak.sirip.push([g, i, x]); });
    // KINCIR PANAS di punggung atas: memutar panas ke saluran akar. Berhenti perlahan saat baterai lepas
    const poros = new T.Group(); poros.position.set(-W / 2 - 0.02, H - 0.20, -0.02); poros.rotation.y = -PI / 2; fr.add(poros); gerak.kincir = new T.Group(); poros.add(gerak.kincir);
    { const q = ihBin(); q.add(roda(0.20, 16, 0.045), kuningan); q.add(ihLens(0.075, 0.045), gelap, [0, 0, 0.03]); putar((a, i) => q.add(kelopak(0.13, 0.036, 0.012, 0.25), i % 2 ? tembaga : baja, [sin(a) * 0.05, cos(a) * 0.05, 0.03], [0, 0, -a]), 8); q.into(gerak.kincir); }

    // DUDUKAN KAMBOJA: lima kelopak penjepit, cincin kunci bergerigi, pegas pengangkat
    const du = new T.Group(); du.position.set(0, H + 0.055, depan - 0.12); fr.add(du); const q = ihBin();
    q.add(ihLoft([[0, 0.27, 0.27, 0.27], [0.03, 0.285, 0.285, 0.285], [0.065, 0.25, 0.25, 0.25], [0.085, 0.16, 0.16, 0.16], [0.090, 0.05, 0.05, 0.05]], 36, 7), gelap); q.add(new T.TorusGeometry(0.235, 0.014, 8, 40), tembaga, [0, 0.072, 0], [PI / 2, 0, 0]);
    putar((a) => { q.add(ihBone([[0, 0.022], [1, 0.022]], [sin(a) * 0.155 - cos(a) * 0.05, 0.085, cos(a) * 0.155 + sin(a) * 0.05], [sin(a) * 0.155 + cos(a) * 0.05, 0.085, cos(a) * 0.155 - sin(a) * 0.05], 10, 1), baja); }, 5); q.into(du);
    s.socketRing.parent.remove(s.socketRing); du.add(s.socketRing); s.socketRing.position.set(0, 0.090, 0); s.socketRing.scale.setScalar(0.66);
    gerak.cincin = new T.Group(); gerak.cincin.position.y = 0.058; du.add(gerak.cincin); { const z = ihBin(), g = roda(0.262, 20, 0.026); g.rotateX(PI / 2); z.add(g, kuningan); putar((a) => z.add(ihBall(0.017, 9, 7), baja, [sin(a) * 0.226, 0.020, cos(a) * 0.226]), 5); z.into(gerak.cincin); }
    gerak.jepit = putar((a) => { const o = new T.Group(), g = new T.Group(), z = ihBin(); o.position.set(sin(a) * 0.155, 0.088, cos(a) * 0.155); o.rotation.y = a; z.add(kelopak(0.215, 0.070, 0.013, -0.18), merah); z.add(kelopak(0.150, 0.034, 0.010, -0.14), tembaga, [0, 0.012, 0.011]); z.add(ihBall(0.016, 9, 7), baja, [0, 0.196, -0.040]); z.into(g); o.add(g); du.add(o); return g; }, 5);
    gerak.pegas = new T.Group(); gerak.pegas.position.y = 0.085; du.add(gerak.pegas); { const P = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 8; P.push(new T.Vector3(cos(a) * 0.062, i / 60 * 0.10, sin(a) * 0.062)); } const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 90, 0.0075, 6, false), baja); gerak.pegas.add(m); gerak.piring = new T.Mesh(ihLens(0.070, 0.014).rotateX(PI / 2), tembaga); du.add(gerak.piring); }

    // BATERAI: tiga kuku pengunci tembaga, alas bergerigi, dan inti yang menjulur saat bebas. Badannya tetap kuning
    { const z = ihBin(); putar((a) => z.add(papan(0.040, 0.030, 0.022, 0.010), tembaga, [sin(a) * 0.090, -0.128, cos(a) * 0.090], [0, a, 0]), 3); const g = roda(0.074, 18, 0.018); g.rotateX(PI / 2); z.add(g, gelap, [0, -0.155, 0]); [0.055, 0.070].forEach((y) => z.add(new T.TorusGeometry(0.0865, 0.0045, 7, 40), tembaga, [0, y, 0], [PI / 2, 0, 0])); z.into(s.bat); gerak.inti = new T.Mesh(ihLoft([[-0.03, 0.028, 0.028, 0.028], [0.022, 0.028, 0.028, 0.028], [0.034, 0.016, 0.016, 0.016]], 16, 4), glow('#39d3e6', 0.9)); gerak.inti.position.y = 0.150; s.bat.add(gerak.inti); }

    // BALOK POLA: lima balok bersudut bulat, tiap muka punya pola timbul. Letaknya sama dengan balok lama
    const bentuk = { kamboja: (z, m) => putar((a) => z.add(kelopak(0.082, 0.030, 0.010, 0.05), m, [sin(a) * 0.006, cos(a) * 0.006, 0], [0, 0, -a]), 5), roda: (z, m, g) => { z.add(roda(0.080, 10, 0.022), m); z.add(ihLens(0.032, 0.018), g, [0, 0, 0.006]); }, daun: (z, m, g) => { z.add(kelopak(0.170, 0.056, 0.011, 0.02), m, [-0.045, -0.072, 0], [0, 0, -0.5]); z.add(ihBone([[0, 0.006], [1, 0.004]], [-0.045, -0.072, 0.014], [0.030, 0.060, 0.012], 6, 2), g); }, anyaman: (z, m, g) => [-1, 0, 1].forEach((i) => [-1, 0, 1].forEach((j) => { const u = (i + j) % 2; z.add(papan(u ? 0.030 : 0.056, u ? 0.056 : 0.030, 0.016, 0.008), u ? m : g, [i * 0.050, j * 0.050, u ? 0.004 : 0]); })), akar: (z, m) => [[[0, 0.085], [0, 0.02], [0, -0.03]], [[0, 0.01], [-0.045, -0.03], [-0.070, -0.085]], [[0, 0.0], [0.045, -0.03], [0.070, -0.085]], [[0, -0.02], [0.004, -0.06], [0, -0.090]]].forEach((P) => z.add(IH.kamar.alat(k).dahan(P.map(([x, y]) => [x, y, 0]), 0.018, 0.012, 9, 7), m)) };
    while (s.blocks.children.length) { const o = s.blocks.children[0]; s.blocks.remove(o); o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    const putih = std('#e9e0cd', { roughness: 0.5 });
    [[-0.28, 0.13, '#c23a34', 'kamboja', 0.08], [0.0, 0.13, '#2a66b8', 'roda', -0.05], [0.28, 0.13, '#25844a', 'daun', 0.12], [-0.14, 0.39, '#7d46b4', 'akar', -0.1], [0.14, 0.39, '#c75f22', 'anyaman', 0.06]].forEach(([x, y, c, sh, ry]) => {
      const g = new T.Group(), z = ihBin(), m = std(c, { roughness: 0.40 }), m2 = std(c, { roughness: 0.5 }); m2.color.multiplyScalar(0.55);
      z.add(ihLoft([[-0.126, 0.100, 0.100, 0.100], [-0.118, 0.122, 0.122, 0.122], [-0.10, 0.128, 0.128, 0.128], [0.10, 0.128, 0.128, 0.128], [0.118, 0.122, 0.122, 0.122], [0.126, 0.100, 0.100, 0.100]], 4, 12), m2); const kotak = papan(0.250, 0.250, 0.250, 0.030); z.add(kotak, m2);
      [[0, 0], [PI / 2, 0], [-PI / 2, 0], [0, -PI / 2]].forEach(([a, e]) => { const R = new T.Matrix4().makeRotationFromEuler(new T.Euler(e, a, 0)), sub = { add: (geo, mat, p = [0, 0, 0], r = [0, 0, 0]) => { geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(1, 1, 1))); geo.translate(0, 0, 0.130); geo.applyMatrix4(R); z.add(geo, mat); } }; sub.add(papan(0.236, 0.236, 0.016, 0.034, [0.186, 0.186, 0.024]), m); bentuk[sh](sub, putih, m); });
      z.into(g); g.position.set(x, y, 0); g.rotation.y = ry; s.blocks.add(g);
    });
    // mainan putar di rak: bunga roda yang kelopaknya mekar perlahan
    const bm = new T.Group(); bm.position.set(1.34, 1.66, -2.04); root.add(bm); { const z = ihBin(), biru = std('#2a66b8', { roughness: 0.4 }); z.add(ihLoft([[0, 0.10, 0.10, 0.10], [0.03, 0.105, 0.105, 0.105], [0.06, 0.05, 0.05, 0.05]], 22, 4), gelap); z.add(ihBone([[0, 0.014], [1, 0.012]], [0, 0.05, 0], [0, 0.20, 0], 8, 1), kuningan); z.into(bm); gerak.bunga = new T.Group(); gerak.bunga.position.set(0, 0.235, 0.02); bm.add(gerak.bunga); const g = ihBin(); g.add(roda(0.060, 10, 0.026), kuningan); g.into(gerak.bunga); gerak.daunBunga = putar((a, i) => { const o = new T.Group(), e = new T.Mesh(kelopak(0.115, 0.040, 0.010, 0.10), i % 2 ? biru : putih); o.rotation.z = -a; o.position.set(sin(a) * 0.040, cos(a) * 0.040, 0.012); o.add(e); gerak.bunga.add(o); return e; }, 7); }
    // kumbang putar: mainan berkunci di lantai kiri, kuncinya berputar mundur saat berjalan
    const kb = new T.Group(); kb.position.set(-1.62, 0, -0.55); kb.rotation.y = 0.9; root.add(kb); { const z = ihBin(); IH.kamar.alat(k).kumbang(z, [0, 0.02, 0], 0, 1.5, std('#2a66b8', { roughness: 0.34 }), gelap, 2); [-1, 1].forEach((x) => [-0.10, 0.12].forEach((y) => z.add(roda(0.058, 12, 0.03).rotateY(PI / 2), kuningan, [x * 0.17, 0.056, y]))); z.into(kb); gerak.kunci = new T.Group(); gerak.kunci.position.set(0, 0.27, -0.05); kb.add(gerak.kunci); const g = ihBin(); g.add(ihBone([[0, 0.014], [1, 0.014]], [0, -0.06, 0], [0, 0.07, 0], 8, 1), baja); [-1, 1].forEach((x) => g.add(new T.TorusGeometry(0.040, 0.013, 8, 20), baja, [x * 0.040, 0.10, 0])); g.into(gerak.kunci); }
    b.into(fr);

    // semua gerak mesin dari satu angka waktu
    const wkt = (t, B) => { const lepas = S01(B.pull - 0.30, B.pull + 0.02, t) * (1 - S01(B.seat + 0.02, B.seat + 0.34, t)); return { lepas, kunci: S01(B.pull - 0.32, B.pull - 0.08, t) * (1 - S01(B.seat + 0.20, B.seat + 0.48, t)), pegas: S01(B.pull - 0.10, B.pull + 0.10, t) * (1 - S01(B.seat - 0.06, B.seat + 0.10, t)), daya: t < B.off ? 1 : t < B.cling ? 0 : 1 }; };
    s.gerak = (t, B, th, bt) => {
      const w = th ? { lepas: 1, kunci: 1, pegas: 1, daya: 0 } : wkt(t, B), padam = th ? 9 : t - B.off, nyala = t - B.cling;
      gerak.jepit.forEach((g, i) => { g.rotation.x = -0.30 + (0.98 + 0.05 * sin(i * 2)) * w.lepas; });
      gerak.cincin.rotation.y = -PI / 5 * w.kunci; gerak.pegas.scale.y = 0.16 + 0.84 * w.pegas; gerak.piring.position.y = 0.090 + 0.10 * (0.16 + 0.84 * w.pegas);
      gerak.sirip.forEach(([g, i]) => { const buka = nyala > 0 && !th ? S01(0.05 + (10 - i) * 0.045, 0.30 + (10 - i) * 0.045, nyala) * (1 + 0.35 * Math.exp(-max(0, nyala - 0.4) * 3) * sin(nyala * 14)) : 1 - S01((10 - i) * 0.05, (10 - i) * 0.05 + 0.24, padam); g.rotation.x = 0.10 + buka * (0.62 + 0.14 * sin(t * 2.1 - i * 0.45)); });
      // putaran kincir adalah luas di bawah kecepatannya, jadi tetap fungsi murni dari t
      const aw = min(t, B.off) * 3.2, st = 3.2 * 0.9 * (1 - Math.exp(-max(0, t - B.off) / 0.9)), hi = nyala > 0 ? 5.0 * (nyala - 0.6 * (1 - Math.exp(-nyala / 0.6))) : 0; gerak.kincir.rotation.z = -(aw + st + hi);
      gerak.inti.position.y = 0.150 + 0.030 * (bt && bt.bebas ? 1 : w.lepas); gerak.bunga.rotation.z = t * 0.5; gerak.daunBunga.forEach((e) => { e.rotation.x = 0.20 + 0.16 * sin(t * 0.9); }); gerak.kunci.rotation.y = -t * 0.8;
      return w;
    };
    s.angkat = (t, B) => { const w = wkt(t, B); return t < B.pull + 0.5 ? 0.085 * w.pegas : t > B.seat - 0.1 ? 0.085 * w.pegas : 0; };
  }
  IH.kamar.pola = pola; IH.kamar.isiPola = isi;
})();
