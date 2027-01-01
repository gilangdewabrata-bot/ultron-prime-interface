// =========================================================================
// KAMAR POLA (v13.6.0): tampilan baru film Episode 1, disamakan dengan Ruang Makan dan Katalog Aset (balai/bersama/aset.js).
// Kulkas Kepompong, Baterai Madu, Balok Sarang, Tikar Dua Belas, Jendela Iris, Ubin Sisik, Rak Delapan Mangkuk, Bangku Jamur, Lampu Serbuk Sari.
// Kalau rupa benda di aset.js berubah, samakan juga di sini, lalu jalankan node alat/cocok-gambar.js. Kamar lama tetap di js/kamar.js.
// Mejanya sengaja satu daun saja, supaya lubang kecil di kanan tetap terlihat.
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
    const kayu = std('#7a4c28', { roughness: 0.54 }), kayuMuda = std('#b9824a', { roughness: 0.55 }), kuningan = std('#b88a40', { metalness: 0.8, roughness: 0.32 }), laut = std('#2a7fb6', { roughness: 0.24 }), laut2 = std('#226a9c', { roughness: 0.28 }), laut3 = std('#3c93c4', { roughness: 0.22 }),
      koral = std('#b4603c', { roughness: 0.7 }), hijau = std('#2f8254', { roughness: 0.62 }), hijau2 = std('#55a262', { roughness: 0.6 }), malam = std('#1b2740', { roughness: 0.4 }), ungu = std('#7650ae', { roughness: 0.42 }), merah = std('#d9473f', { roughness: 0.34 }), tembaga = std('#b0623a', { metalness: 0.75, roughness: 0.32 });
    // lantai: papan kayu madu memanjang ke kamera, tiap papan punya serat dan mata kayu sendiri
    const lantai = texOf(1024, 1024, (x, w) => {
      for (let i = 0; i < 6; i++) { const a = i * w / 6, b2 = w / 6, t = rnd(i + 3), c = i % 3 === 1 ? [196, 138, 76] : [168, 110, 58]; x.fillStyle = `rgb(${c.map((v) => v + t * 16 | 0)})`; x.fillRect(a, 0, b2 + 1, w);
        for (let q = 0; q < 46; q++) { const gx = a + rnd(i * 47 + q) * b2, l = 1 + rnd(q + i * 9) * 3; x.fillStyle = `rgba(74,40,16,${0.05 + rnd(q * 3 + i) * 0.11})`; x.fillRect(gx, 0, l, w); }
        for (let q = 0; q < 2; q++) { const ky = (0.2 + q * 0.5 + rnd(i * 5 + q) * 0.25) * w, kx = a + b2 * (0.3 + rnd(i + q * 7) * 0.4); for (let r = 7; r > 0; r--) { x.strokeStyle = `rgba(74,38,14,${0.10 + 0.05 * (7 - r)})`; x.lineWidth = 2; x.beginPath(); x.ellipse(kx, ky, r * 4.2, r * 13, 0, 0, 7); x.stroke(); } }
        x.fillStyle = 'rgba(48,24,8,0.85)'; x.fillRect(a, 0, 5, w); x.fillStyle = 'rgba(255,214,150,0.28)'; x.fillRect(a + 5, 0, 3, w); x.fillStyle = 'rgba(48,24,8,0.75)'; x.fillRect(a, (i * 0.37 % 1) * w, b2, 5); }
    }, 9.6, 3.2);
    const fl = add(root, new T.PlaneGeometry(20, 14), new T.MeshStandardMaterial({ map: lantai, roughness: 0.46 }), 0, -0.002, 3.6); fl.rotation.x = -PI / 2;
    // dinding sutra kepompong: benang krem dililit menyilang tiga arah di bawah plester tipis
    const beton = texOf(1024, 512, (x, w, h) => {
      x.fillStyle = '#d8b87e'; x.fillRect(0, 0, w, h);
      for (let k2 = 0; k2 < 3; k2++) for (let i = 0; i < 150; i++) { const y = rnd(i + k2 * 200) * h * 1.6 - h * 0.3, m = (k2 - 1) * 0.42 + (rnd(i * 3 + k2) - 0.5) * 0.12, a = 0.06 + rnd(i * 7 + k2) * 0.13; for (const [d, c] of [[0, `rgba(255,238,200,${a})`], [3, `rgba(112,72,28,${a * 0.75})`]]) { x.strokeStyle = c; x.lineWidth = 2 + rnd(i) * 3; for (const sx of [-w, 0, w]) { x.beginPath(); x.moveTo(sx, y + d); x.quadraticCurveTo(sx + w / 2, y + m * w * 0.5 + d + 26 * sin(i), sx + w, y + d); x.stroke(); } } }
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(96,56,20,0.46)'); gr.addColorStop(0.45, 'rgba(96,56,20,0.06)'); gr.addColorStop(1, 'rgba(255,214,150,0.16)'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
    });
    beton.wrapS = T.RepeatWrapping; beton.repeat.set(3, 1);
    // dinding berlubang tepat di jendela, jadi jendelanya benar-benar dalam
    const JX = 0.95, JY = 2.8, JR = 0.60, kol = [], brs = [];
    // kisi rapat hanya di sekitar jendela dan di lengkungan. Bidang datar yang luas cukup satu petak
    for (let i = 0; i <= 152; i++) { const x = (i - 76) * 0.1; if (Math.abs(x) > 2.85 || Math.abs(x - JX) < JR + 0.15) kol.push(x); } for (let i = 46; i >= 0; i--) { const y = 1.26 + i * 0.1; if (i === 0 || i === 46 || Math.abs(y - JY) < JR + 0.15) brs.push(y); }
    const dg = new T.PlaneGeometry(PANJANG, 4.6, kol.length - 1, brs.length - 1); { const p = dg.attributes.position; for (let q = 0; q < p.count; q++) p.setXYZ(q, kol[q % kol.length], brs[Math.floor(q / kol.length)], 0); }
    { const p = dg.attributes.position, I = dg.index, sisa = []; for (let q = 0; q < p.count; q++) { const x = p.getX(q) - JX, y = p.getY(q) - JY, r = Math.hypot(x, y); if (r < JR + 0.09 && r > JR - 0.07) { p.setX(q, JX + x / r * JR); p.setY(q, JY + y / r * JR); } } for (let q = 0; q < I.count; q += 3) { const t = [0, 1, 2].map((j) => I.getX(q + j)), c = t.reduce((a, j) => [a[0] + p.getX(j) / 3, a[1] + p.getY(j) / 3], [0, 0]); if (Math.hypot(c[0] - JX, c[1] - JY) > JR - 0.015) sisa.push(...t); } dg.setIndex(sisa);
      const u = dg.attributes.uv; for (let q = 0; q < p.count; q++) u.setXY(q, p.getX(q) / PANJANG + 0.5, (p.getY(q) - 1.26) / 4.6); }
    add(root, lengkung(dg), new T.MeshStandardMaterial({ map: beton, roughness: 0.88 }));

    // jendela iris: lorong sedalam 0,5, dua belas bilah tembaga, langit dan bukit di belakangnya
    const langit = texOf(512, 512, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f9fe0'); gr.addColorStop(0.62, '#a9dcf5'); gr.addColorStop(1, '#ffe2ae'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.95)'; [[190, 250, 1], [350, 190, 1.2]].forEach(([a, c, k2]) => [[0, 0, 30], [32, 8, 22], [-32, 10, 21], [10, -16, 24]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(a + dx * k2, c + dy * k2, r * k2, 0, 7); x.fill(); }));
      [['#8cc7b4', 350, 40], ['#5fae86', 385, 30], ['#3f8d63', 420, 24]].forEach(([c, y, a], i) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let q = 0; q <= w; q += 8) x.lineTo(q, y + sin(q * 0.012 + i * 2) * a + sin(q * 0.03 + i) * a * 0.3); x.lineTo(w, h); x.fill(); });
    });
    add(root, new T.PlaneGeometry(2.6, 2.6), new T.MeshBasicMaterial({ map: langit }), JX, JY, -3.35);
    { const g = new T.CylinderGeometry(JR, JR * 0.96, 0.50, 56, 1, true); g.rotateX(PI / 2); add(root, g, std('#c7a578', { side: T.BackSide, roughness: 0.7 }), JX, JY, -2.55); }
    b.add(new T.TorusGeometry(JR + 0.015, 0.085, 14, 60), kayu, [JX, JY, -2.27]); b.add(new T.TorusGeometry(JR - 0.05, 0.020, 8, 56), kuningan, [JX, JY, -2.215]);
    { const bl = kelopak(0.34, 0.135, 0.010, 0.02); putar((a, i) => { const q = bl.clone(); q.rotateZ(PI - 0.95); q.translate(0, 0, (i % 2) * 0.014); b.add(q, tembaga, [JX + sin(a) * (JR + 0.03), JY + cos(a) * (JR + 0.03), -2.40], [0, 0, -a]); }, 12); putar((a) => b.add(ihBall(0.020, 9, 7), kuningan, [JX + sin(a) * (JR + 0.030), JY + cos(a) * (JR + 0.030), -2.185]), 12); }
    b.add(papan(1.50, 0.34, 0.05, 0.12), kayuMuda, [JX, JY - 0.72, -2.14], [PI / 2, 0, 0]);   // ambang jendela

    // ubin sisik: baris atas menindih baris bawah. Ukurannya mengikuti aset.js, tidak ada ubin yang menyentuh bingkai lubang
    b.add(lengkung(new T.PlaneGeometry(PANJANG, 1.2, 96, 1).translate(0, 0.62, 0.002)), std('#c3ae82', { roughness: 0.95 }));
    { const q = new T.Shape(), r = 0.128; q.moveTo(-r, 0.155); q.lineTo(r, 0.155); q.lineTo(r, 0.01); q.absarc(0, 0, r, 0, PI, true); q.lineTo(-r, 0.155); const ub = new T.ExtrudeGeometry(q, { depth: 0.020, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 9 }); { const p = ub.attributes.position, s = []; for (let i = 0; i < p.count; i += 3) { const d = [0, 1, 2].map((j) => p.getZ(i + j)); if (Math.max(...d) > 0.001) for (let j = 0; j < 3; j++) s.push(p.getX(i + j), p.getY(i + j), d[j]); } ub.attributes.position = new T.Float32BufferAttribute(s, 3); ub.deleteAttribute('uv'); ub.deleteAttribute('normal'); ub.clearGroups(); ub.computeVertexNormals(); }   // punggung ubin menempel di dinding, jadi tidak dibuat
      ub.rotateX(-0.10);
      for (let j = 0; j < 7; j++) for (let i = -21; i <= 21; i++) { const x = (i + (j % 2) * 0.5) * 0.262, y = 0.17 + j * 0.172; if (Math.abs(x) > 5.5 || Math.hypot(x - 1.72, y + 0.04 - 0.4) < 0.12) continue; const g = ub.clone(); g.translate(x, y, 0.012 + j * 0.004);
        if (Math.hypot(x - 1.72, y - 0.4) < 0.45) { const p = g.attributes.position; for (let q = 0; q < p.count; q++) { const a = p.getX(q) - 1.72, c = p.getY(q) - 0.4, d = Math.hypot(a, c) || 1e-4; if (d < 0.206) { p.setX(q, 1.72 + a / d * 0.206); p.setY(q, 0.4 + c / d * 0.206); } } }
        b.add(lengkung(g), [laut, laut2, laut, laut3][Math.floor(rnd(i * 13 + j * 57 + 900) * 4)]); } }
    const garis = (r, y, z, rz = 1) => { const g = new T.CylinderGeometry(r, r, PANJANG, 10, 56, true); g.scale(1, 1, rz); g.rotateZ(PI / 2); g.translate(0, y, z); return lengkung(g); };
    b.add(garis(0.070, 1.290, 0.04, 1), kayu); b.add(garis(0.062, 0.050, 0.04, 0.9), kayu); b.add(garis(0.014, 1.205, 0.072), kuningan);
    // lubang bundar kecil bertepi tembaga, letak dan ukurannya sama dengan kamar lama
    const dark = texOf(64, 64, (x) => { const gr = x.createRadialGradient(32, 30, 4, 32, 32, 32); gr.addColorStop(0, '#120d0b'); gr.addColorStop(1, '#33231a'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); });
    add(root, new T.CircleGeometry(0.19, 40), new T.MeshBasicMaterial({ map: dark }), 1.72, 0.4, -2.262); b.add(new T.TorusGeometry(0.19, 0.024, 12, 48), std('#c8743c', { metalness: 0.55, roughness: 0.38 }), [1.72, 0.4, -2.255]);

    // Tikar Dua Belas: dua belas daun krem mengelilingi segi dua belas
    const kar = texOf(1024, 1024, (x) => {
      x.fillStyle = '#e6d2a4'; x.fillRect(0, 0, 1024, 1024); x.translate(512, 512); x.fillStyle = '#2b8683'; x.beginPath(); x.arc(0, 0, 486, 0, 7); x.fill(); x.strokeStyle = '#e6d2a4'; x.lineWidth = 15; x.beginPath(); x.arc(0, 0, 440, 0, 7); x.stroke(); x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 144, 0, 7); x.stroke();
      for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * PI / 6); x.fillStyle = i % 2 ? '#e6d2a4' : '#8cc0b2'; x.beginPath(); x.moveTo(0, -176); x.quadraticCurveTo(84, -290, 0, -404); x.quadraticCurveTo(-84, -290, 0, -176); x.fill(); x.strokeStyle = 'rgba(20,70,70,0.5)'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -196); x.lineTo(0, -380); x.stroke(); x.restore(); }
      x.fillStyle = '#e6d2a4'; x.beginPath(); for (let i = 0; i < 24; i++) { const r = i % 2 ? 68 : 110, a = i * PI / 12; x.lineTo(sin(a) * r, cos(a) * r); } x.fill();
      for (let y = -512; y < 512; y += 7) { x.fillStyle = `rgba(0,30,30,${0.05 + rnd(y + 600) * 0.06})`; x.fillRect(-512, y, 1024, 3); } for (let q = -512; q < 512; q += 7) { x.fillStyle = 'rgba(255,255,255,0.045)'; x.fillRect(q, -512, 3, 1024); }
    });
    { const kp = add(root, new T.CircleGeometry(1.08, 64), new T.MeshStandardMaterial({ map: kar, roughness: 1 }), -0.15, 0.034, 0.18); kp.rotation.x = -PI / 2; b.add(new T.TorusGeometry(1.07, 0.030, 8, 72), std('#d9c493', { roughness: 0.95 }), [-0.15, 0.012, 0.18], [PI / 2, 0, 0]); }

    // rusuk kepompong: lengkung kayu dari lantai ke atap, dengan simpul kuningan. Di belakang kulkas dan di sisi kanan tetap lengang
    const rusuk = (x, z, c, r) => { b.add(dahan([[x, -0.05, z], [x * 1.04, 1.5, z], [x * 0.98, 2.9, z + 0.02], [x * 0.74, 4.1, z + 0.05], [c, 4.8, z + 0.08]], r, r * 0.9, 34, 12), kayu); [0.66, 1.55, 2.7].forEach((y) => b.add(new T.TorusGeometry(r * 1.10, 0.020, 8, 24), kuningan, [x * (1 + 0.03 * sin(y * 1.1)), y, z], [PI / 2, 0, 0])); };
    rusuk(-2.02, -2.03, -0.2, 0.105); rusuk(2.62, -2.03, 0.3, 0.115); rusuk(-4.3, -1.0, -1.2, 0.13); rusuk(4.5, -0.9, 1.2, 0.13); b.add(garis(0.045, 3.78, 0.05), kuningan);
    // rak mainan mekanis, lebih tebal dan lebih maju supaya bayangannya jatuh ke dinding
    b.add(papan(1.30, 0.34, 0.06, 0.13), kayuMuda, [1.32, 1.62, -2.08], [PI / 2, 0, 0]); [0.90, 1.74].forEach((x) => b.add(dahan([[x, 1.38, -2.26], [x, 1.42, -2.06], [x, 1.58, -1.98]], 0.026, 0.018, 10, 8), kuningan));
    kumbang(b, [0.92, 1.65, -2.06], 0.75, 1.05, merah, malam, 1); kumbang(b, [1.76, 1.65, -2.06], -0.60, 1.05, ungu, malam, 1);
    // Rak Delapan Mangkuk: satu mangkuk dari tiap klan, bentuknya sama persis
    const KLAN = ['#1c5f86', '#12868c', '#a9502f', '#cdbd9e', '#8f5f3a', '#a85c92', '#7a4fd0', '#333f9c'];
    [2.20, 2.56].forEach((y, t) => { b.add(papan(1.24, 0.30, 0.05, 0.13), kayuMuda, [-2.96, y, -2.08], [PI / 2, 0, 0]); [-3.34, -2.58].forEach((x) => b.add(dahan([[x, y - 0.15, -2.24], [x, y - 0.11, -2.06], [x, y - 0.03, -2.0]], 0.020, 0.015, 9, 7), kuningan));
      for (let i = 0; i < 4; i++) { const x = -3.38 + i * 0.28, m = std(KLAN[t * 4 + i], { roughness: 0.34, metalness: 0.25, side: T.DoubleSide }); b.add(new T.LatheGeometry([[0.001, 0], [0.045, 0], [0.050, 0.012], [0.092, 0.062], [0.108, 0.106], [0.099, 0.106], [0.062, 0.038], [0.001, 0.026]].map((q) => new T.Vector2(...q)), 28), m, [x, y + 0.027, -2.06]); b.add(new T.TorusGeometry(0.104, 0.0055, 7, 30), kuningan, [x, y + 0.133, -2.06], [PI / 2, 0, 0]); } });
    b.add(papan(0.34, 0.44, 0.06, 0.13), kayuMuda, [-2.52, 1.74, -2.24]); b.add(ihLens(0.088, 0.030), laut, [-2.52, 1.68, -2.215]); [-0.075, -0.025, 0.025, 0.075].forEach((x, i) => b.add(ihBone([[0, 0.020], [0.8, 0.021], [1, 0.012]], [-2.52 + x * 0.9, 1.75, -2.20], [-2.52 + x * 1.25, 1.86 + (i % 3 ? 0.03 : 0), -2.20], 10, 4), laut));
    // Bangku Jamur, tiga tinggi
    [[-2.75, -0.95, 0.40, '#a9502f'], [-3.45, -0.35, 0.62, '#12868c'], [3.75, -0.55, 0.52, '#7a4fd0']].forEach(([x, z, h, c]) => { const m = std(c, { roughness: 0.42 }), L = (P, mm) => b.add(new T.LatheGeometry(P.map((q) => new T.Vector2(...q)), 34), mm, [x, 0, z]); L([[0.001, 0], [0.19, 0], [0.21, 0.03], [0.12, 0.11], [0.10, h * 0.55], [0.17, h - 0.09]], kayu); L([[0.001, h - 0.11], [0.19, h - 0.10], [0.31, h - 0.06], [0.32, h - 0.025], [0.26, h], [0.001, h + 0.014]], m); b.add(new T.TorusGeometry(0.316, 0.011, 7, 40), kuningan, [x, h - 0.045, z], [PI / 2, 0, 0]); });
    // Lampu Serbuk Sari: dua belas pori
    { const p0 = [2.05, 3.30, -0.95], ico = new T.IcosahedronGeometry(1).attributes.position, U = []; for (let i = 0; i < ico.count; i++) { const v = new T.Vector3().fromBufferAttribute(ico, i); if (!U.some((u) => u.distanceTo(v) < 0.1)) U.push(v); } b.add(ihBall(0.200, 22, 16), std('#dcb978', { roughness: 0.5 }), p0); const o = new T.Object3D(), ny = std('#fff1cf', { emissive: new T.Color(0xffe6b0), emissiveIntensity: 0.55, roughness: 0.6 }); U.forEach((v) => { o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), v); const e = o.rotation, q = (d) => [p0[0] + v.x * d, p0[1] + v.y * d, p0[2] + v.z * d]; b.add(new T.TorusGeometry(0.070, 0.014, 8, 24), kuningan, q(0.190), [e.x, e.y, e.z]); b.add(ihBall(0.060, 12, 9), ny, q(0.168)); }); b.add(ihBone([[0, 0.010], [1, 0.010]], [p0[0], 3.48, p0[2]], [p0[0], 5.0, p0[2]], 8, 1), kuningan); }
    const pakis = (x, z, n, q) => { b.add(ihLoft([[0, 0.15 * q, 0.15 * q, 0.15 * q], [0.05 * q, 0.18 * q, 0.18 * q, 0.18 * q], [0.30 * q, 0.235 * q, 0.235 * q, 0.235 * q], [0.36 * q, 0.25 * q, 0.25 * q, 0.25 * q], [0.40 * q, 0.22 * q, 0.22 * q, 0.22 * q]], 26, 9), koral, [x, 0, z]); for (let i = 0; i < n; i++) b.add(ihLeaf((0.62 + rnd(i) * 0.25) * q, 0.085 * q, 0.022, { n: 6, peak: 0.45, arch: 0.20, rise: -0.16, cup: 0.02, root: 0.25 }), i % 3 ? hijau : hijau2, [x, 0.37 * q, z], [0, i * 2.4, 0.75 + rnd(i + 9) * 0.4]); };
    pakis(3.35, -1.55, 13, 1); 
    // tangga gigi: mainan tumpuk yang giginya benar-benar bertemu
    b.add(ihLoft([[0, 0.30, 0.30, 0.30], [0.03, 0.33, 0.33, 0.33], [0.07, 0.31, 0.31, 0.31], [0.09, 0.26, 0.26, 0.26]], 30, 6), kayuMuda, [2.95, 0, -0.75]); [[0.26, koral], [0.21, hijau], [0.16, ungu], [0.11, laut]].forEach(([r, m], i) => b.add(roda(r, 14 - i * 2, 0.10).rotateX(PI / 2), m, [2.95, 0.15 + i * 0.115, -0.75], [0, i * 0.3, 0]));
    b.into(root); return A;
  }

  // ---------- isi: kulkas bernapas, dudukan baterai, mainan ----------
  function isi(s, k, fr, W, H, D, papan) {
    const T = THREE, { std, glow, add, root } = k, tengah = fr.position, merah = std('#b83a2c', { roughness: 0.26, metalness: 0.12 }), merah2 = std('#8d2820', { roughness: 0.3, metalness: 0.14 }), kuningan = std('#a8752c', { metalness: 0.75, roughness: 0.3 }), baja = std('#8f9bb0', { metalness: 0.85, roughness: 0.28 }), gelap = std('#1a2336', { metalness: 0.5, roughness: 0.36 }), tembaga = std('#b8683a', { metalness: 0.7, roughness: 0.3 });
    const gerak = {}, b = ihBin(), depan = D / 2;
    // KULKAS KEPOMPONG: profilnya sama dengan aset.js, diperkecil supaya masuk bidikan. Kulkas kotak lama dilepas
    while (fr.children.length) { const o = fr.children[0]; fr.remove(o); if (o === s.fridgeLight || o === s.socketRing) { gerak.simpan = (gerak.simpan || []).concat(o); continue; } if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }
    gerak.simpan.forEach((o) => fr.add(o)); s.fridgeLight.position.set(0, 1.62, 0.34);
    const SX = 0.56, SY = 0.735, SZ = 0.46, CZ = 0.20, ty = std('#a9583a', { roughness: 0.82 }), toska = std('#3f9f9c', { roughness: 0.28, metalness: 0.15 }), porselen = std('#eef1ea', { roughness: 0.25 });
    const bentukK = (g) => { g.scale(SX, SY, SZ); g.translate(0, 0, CZ); g.computeVertexNormals(); return g; }, bubut = (P, n = 56, a = 0, c = PI * 2) => bentukK(new T.LatheGeometry(P.map((q) => new T.Vector2(...q)), n, a, c)), ring = (r, t, y) => { const g = new T.TorusGeometry(r, t, 9, 64); g.rotateX(PI / 2); g.translate(0, y, 0); return bentukK(g); };
    const rr = (y) => 0.86 + 0.15 * sin(PI * max(0, min(1, (y - 0.5) / 2.05))), P = Array.from({ length: 15 }, (_, i) => { const y = 0.54 + i / 14 * 1.96; return [rr(y), y]; });
    b.add(bubut([[0.02, 0], [0.86, 0], [1.02, 0.10], [1.06, 0.30], [0.98, 0.48], [0.90, 0.52], [0.02, 0.53]]), ty); b.add(ring(0.95, 0.045, 0.53), kuningan); b.add(ring(1.065, 0.03, 0.28), kuningan);
    [0.56, 2.49].forEach((y) => b.add(ring(rr(y) + 0.01, 0.04, y), kuningan)); [1.12, 1.78].forEach((y) => b.add(ring(rr(y) - 0.04, 0.018, y), kuningan));
    s.inner = new T.Mesh(bubut(P.map(([a, y]) => [a - 0.03, y]), 36, PI / 2, PI), new T.MeshBasicMaterial({ color: 0xf4fbff, side: T.DoubleSide, vertexColors: true })); fr.add(s.inner); { const q = s.inner.geometry, p = q.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const t = (p.getY(i) / SY - 0.54) / 1.96, e = Math.abs(p.getX(i)) / (rr(1.5) * SX), v = (0.50 + 0.50 * t) * (1 - 0.34 * e * e); c[i * 3] = v * 0.86; c[i * 3 + 1] = v * 0.97; c[i * 3 + 2] = v; } q.setAttribute('color', new T.BufferAttribute(c, 3)); }
    for (let i = 0; i < 9; i++) { const a = PI / 2 + i / 8 * PI, g = new T.TubeGeometry(new T.CatmullRomCurve3(P.filter((_, j) => j % 2 === 0).map(([q, y]) => new T.Vector3(sin(a) * (q + 0.02), y, cos(a) * (q + 0.02)))), 20, 0.030, 7, false); b.add(bentukK(g), kuningan); }
    [-0.62, 0.62].forEach((a) => { const g = new T.TubeGeometry(new T.CatmullRomCurve3(P.filter((_, j) => j % 2 === 0).map(([q, y]) => new T.Vector3(sin(a) * (q + 0.012), y, cos(a) * (q + 0.012)))), 20, 0.022, 7, false); b.add(bentukK(g), kuningan); });
    b.add(ihBone([[0, 0.020], [0.5, 0.024], [1, 0.020]], [0.335, 1.00, CZ + 0.40], [0.335, 1.38, CZ + 0.42], 10, 4), tembaga); [1.00, 1.38].forEach((y) => b.add(ihBall(0.030, 10, 8), kuningan, [0.335, y, CZ + 0.395]));
    const kaca = new T.MeshStandardMaterial({ color: new T.Color('#c9f2f2').convertSRGBToLinear(), transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.2, depthWrite: false }); fr.add(new T.Mesh(bubut(P, 48, -PI / 2, PI), kaca)); const rakK = std('#dff7f6', { transparent: true, opacity: 0.42, roughness: 0.1 }); [1.12, 1.78].forEach((y) => fr.add(new T.Mesh(bentukK(new T.CylinderGeometry(rr(y) - 0.06, rr(y) - 0.06, 0.035, 48).translate(0, y, 0)), rakK)));
    b.add(bubut([[0.90, 2.5], [0.97, 2.56], [0.93, 2.68], [0.66, 2.84], [0.46, 2.90], [0.02, 2.93]]), toska); b.add(bubut([[0.47, 2.87], [0.45, 2.99], [0.43, 3.085], [0.02, 3.085]]), gelap); b.add(ring(0.455, 0.018, 2.915), kuningan); s.panel = new T.Mesh(bentukK(new T.CylinderGeometry(0.5, 0.5, 0.03, 36).translate(0, 2.46, -0.1)), glow('#dff6ff', 1.0)); fr.add(s.panel);
    // isi kulkas: urutan dan warnanya sama dengan Katalog Aset
    const bola = (r, c, x, y, z) => b.add(ihBall(r, 22, 16), std(c, { roughness: 0.38 }), [x, y, CZ + z]); [['#9ccb58', -0.17], ['#e8903a', 0.0], ['#7db144', 0.17]].forEach(([c, x], i) => bola(0.088 - i * 0.006, c, x, 1.415, i % 2 ? -0.04 : 0.05));
    b.add(new T.LatheGeometry([[0.001, 0], [0.075, 0], [0.102, 0.235], [0.108, 0.25], [0.094, 0.243], [0.068, 0.02]].map((q) => new T.Vector2(...q)), 30), std('#e59ab8', { roughness: 0.5, side: T.DoubleSide }), [-0.20, 0.840, CZ + 0.06]); { const g = new T.CylinderGeometry(0.115, 0.115, 0.10, 6); g.rotateX(PI / 2); b.add(g, std('#f0dfb6', { roughness: 0.55 }), [0.19, 0.945, CZ + 0.02], [0, -0.3, 0]); }
    b.add(new T.LatheGeometry([[0.001, 0], [0.082, 0], [0.088, 0.03], [0.083, 0.19], [0.038, 0.26], [0.035, 0.30]].map((q) => new T.Vector2(...q)), 26), porselen, [-0.22, 0.400, CZ + 0.10]); b.add(new T.CylinderGeometry(0.037, 0.037, 0.05, 18), std('#2f7fc4', { roughness: 0.35 }), [-0.22, 0.715, CZ + 0.10]); bola(0.098, '#d9473f', 0.03, 0.495, 0.16); bola(0.086, '#e8903a', 0.24, 0.480, 0.09); b.add(ihBone([[0, 0.007], [1, 0.006]], [0.03, 0.58, CZ + 0.16], [0.045, 0.64, CZ + 0.16], 6, 1), gelap);

    // NAPAS: enam belas sirip daun di sabuk gentong dan dua belas sirip tembaga di tutupnya. Membuka saat ada arus, menutup berurutan saat baterai lepas
    gerak.sirip = []; const sirip = (x, y, z, ry, geo, m, n, miring) => { const o = new T.Group(), g = new T.Group(); o.position.set(x, y, z); o.rotation.y = ry; o.userData.miring = miring; g.add(new T.Mesh(geo, m)); o.add(g); fr.add(o); gerak.sirip.push([g, n, miring]); }, dG = kelopak(0.120, 0.062, 0.008, -0.20), dT = kelopak(0.150, 0.056, 0.008, -0.10);
    putar((a, i) => { const q = a > PI ? PI * 2 - a : a; sirip(sin(a) * 1.045 * SX, 0.225, CZ + cos(a) * 1.045 * SZ, a, dG, i % 2 ? toska : tembaga, 10 - q / PI * 8, 0); }, 16);
    putar((a) => { const q = a > PI ? PI * 2 - a : a; sirip(sin(a) * 0.90 * SX, 1.985, CZ + cos(a) * 0.90 * SZ, a, dT, tembaga, 10 - q / PI * 8, -0.85); }, 12);

    // DUDUKAN KAMBOJA: lima kelopak penjepit, cincin kunci bergerigi, pegas pengangkat
    const du = new T.Group(); du.position.set(0, H + 0.055, depan - 0.12); fr.add(du); const q = ihBin();
    q.add(ihLoft([[0, 0.27, 0.27, 0.27], [0.03, 0.285, 0.285, 0.285], [0.065, 0.25, 0.25, 0.25], [0.085, 0.16, 0.16, 0.16], [0.090, 0.05, 0.05, 0.05]], 36, 7), gelap); q.add(new T.TorusGeometry(0.235, 0.014, 8, 40), tembaga, [0, 0.072, 0], [PI / 2, 0, 0]);
    putar((a) => { q.add(ihBone([[0, 0.022], [1, 0.022]], [sin(a) * 0.155 - cos(a) * 0.05, 0.085, cos(a) * 0.155 + sin(a) * 0.05], [sin(a) * 0.155 + cos(a) * 0.05, 0.085, cos(a) * 0.155 - sin(a) * 0.05], 10, 1), baja); }, 5); q.into(du);
    s.socketRing.parent.remove(s.socketRing); du.add(s.socketRing); s.socketRing.position.set(0, 0.090, 0); s.socketRing.scale.setScalar(0.66);
    gerak.cincin = new T.Group(); gerak.cincin.position.y = 0.058; du.add(gerak.cincin); { const z = ihBin(), g = roda(0.262, 20, 0.026); g.rotateX(PI / 2); z.add(g, kuningan); putar((a) => z.add(ihBall(0.017, 9, 7), baja, [sin(a) * 0.226, 0.020, cos(a) * 0.226]), 5); z.into(gerak.cincin); }
    gerak.jepit = putar((a) => { const o = new T.Group(), g = new T.Group(), z = ihBin(); o.position.set(sin(a) * 0.155, 0.088, cos(a) * 0.155); o.rotation.y = a; z.add(kelopak(0.215, 0.070, 0.013, -0.18), merah); z.add(kelopak(0.150, 0.034, 0.010, -0.14), tembaga, [0, 0.012, 0.011]); z.add(ihBall(0.016, 9, 7), baja, [0, 0.196, -0.040]); z.into(g); o.add(g); du.add(o); return g; }, 5);
    gerak.pegas = new T.Group(); gerak.pegas.position.y = 0.085; du.add(gerak.pegas); { const P = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 8; P.push(new T.Vector3(cos(a) * 0.062, i / 60 * 0.10, sin(a) * 0.062)); } const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 90, 0.0075, 6, false), baja); gerak.pegas.add(m); gerak.piring = new T.Mesh(ihLens(0.070, 0.014).rotateX(PI / 2), tembaga); du.add(gerak.piring); }

    // BATERAI MADU: tutup segi enam tembaga, enam batang kuningan, dan inti yang menjulur saat bebas. Badannya tetap paling kuning di ruangan
    { const z = ihBin(), hex = (r, h, y) => z.add(new T.CylinderGeometry(r, r * 1.02, h, 6), tembaga, [0, y, 0]); hex(0.104, 0.034, -0.134); hex(0.104, 0.040, 0.100); putar((a) => z.add(ihBone([[0, 0.0055], [1, 0.0055]], [sin(a + PI / 6) * 0.094, -0.12, cos(a + PI / 6) * 0.094], [sin(a + PI / 6) * 0.094, 0.085, cos(a + PI / 6) * 0.094], 7, 1), kuningan), 6); const g = roda(0.080, 18, 0.016); g.rotateX(PI / 2); z.add(g, gelap, [0, -0.155, 0]); z.into(s.bat); gerak.inti = new T.Mesh(ihLoft([[-0.03, 0.028, 0.028, 0.028], [0.022, 0.028, 0.028, 0.028], [0.034, 0.016, 0.016, 0.016]], 16, 4), glow('#39d3e6', 0.9)); gerak.inti.position.y = 0.150; s.bat.add(gerak.inti); }

    // BALOK SARANG: segi enam yang saling mengunci, tandanya sama dengan Katalog Aset
    while (s.blocks.children.length) { const o = s.blocks.children[0]; s.blocks.remove(o); o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    const putih = std('#f2ead6', { roughness: 0.5 }), R6 = 0.168, AP = R6 * Math.sqrt(3) / 2, TB = 0.25, segi = (n, r, r2, a0 = PI / 2) => { const q = new T.Shape(), m = r2 ? n * 2 : n; for (let i = 0; i < m; i++) { const a = a0 + i / m * PI * 2, e = r2 && i % 2 ? r2 : r; q[i ? 'lineTo' : 'moveTo'](cos(a) * e, sin(a) * e); } q.closePath(); return q; }, bulat = new T.Shape(), hati = new T.Shape(), hr = 0.058;
    bulat.absarc(0, 0, 0.056, 0, PI * 2, false); hati.moveTo(0, -hr * 0.85); hati.bezierCurveTo(-hr * 1.5, hr * 0.1, -hr * 0.75, hr * 1.05, 0, hr * 0.42); hati.bezierCurveTo(hr * 0.75, hr * 1.05, hr * 1.5, hr * 0.1, 0, -hr * 0.85);
    const tebal = (q, d, e) => { const g = new T.ExtrudeGeometry(q, { depth: d, bevelEnabled: true, bevelSize: e, bevelThickness: e, bevelSegments: 3, curveSegments: 18 }); g.translate(0, 0, -d / 2); return g; }, tinta = std('#1b2740', { roughness: 0.5 }); s.blocks.position.x = 0.58;
    [[-3, 0, '#c8352f', bulat], [0, 0, '#2a6fc0', segi(5, 0.074, 0.032)], [3, 0, '#2f8a4e', segi(3, 0.072, 0)], [-1.5, 1, '#7d46b4', hati], [1.5, 1, '#cf6f22', segi(4, 0.074, 0, PI / 4)]].forEach(([k2, t, c, sh]) => {
      const g = new T.Group(), z = ihBin(), m = std(c, { roughness: 0.40 }); z.add(tebal(segi(6, R6 - 0.016, 0, 0), TB - 0.032, 0.014), m);
      [1, -1].forEach((e) => { z.add(tebal(segi(6, R6 * 0.68, 0, 0), 0.006, 0.004), putih, [0, 0, e * (TB / 2 + 0.001)]); z.add(tebal(sh, 0.006, 0.004), m, [0, 0, e * (TB / 2 + 0.009)]); });
      z.into(g); g.position.set(k2 * R6, AP + t * AP + (t ? 0.003 : 0), 0); s.blocks.add(g);
    });
    // mainan putar di rak: bunga roda yang kelopaknya mekar perlahan
    const bm = new T.Group(); bm.position.set(1.34, 1.66, -2.04); root.add(bm); { const z = ihBin(), biru = std('#2a66b8', { roughness: 0.4 }); z.add(ihLoft([[0, 0.10, 0.10, 0.10], [0.03, 0.105, 0.105, 0.105], [0.06, 0.05, 0.05, 0.05]], 22, 4), gelap); z.add(ihBone([[0, 0.014], [1, 0.012]], [0, 0.05, 0], [0, 0.20, 0], 8, 1), kuningan); z.into(bm); gerak.bunga = new T.Group(); gerak.bunga.position.set(0, 0.235, 0.02); bm.add(gerak.bunga); const g = ihBin(); g.add(roda(0.060, 10, 0.026), kuningan); g.into(gerak.bunga); gerak.daunBunga = putar((a, i) => { const o = new T.Group(), e = new T.Mesh(kelopak(0.115, 0.040, 0.010, 0.10), i % 2 ? biru : putih); o.rotation.z = -a; o.position.set(sin(a) * 0.040, cos(a) * 0.040, 0.012); o.add(e); gerak.bunga.add(o); return e; }, 7); }
    // kumbang putar: mainan berkunci di lantai kiri, kuncinya berputar mundur saat berjalan
    const kb = new T.Group(); kb.position.set(-1.62, 0, -0.55); kb.rotation.y = 0.9; root.add(kb); { const z = ihBin(); IH.kamar.alat(k).kumbang(z, [0, 0.02, 0], 0, 1.5, std('#2a66b8', { roughness: 0.34 }), gelap, 2); [-1, 1].forEach((x) => [-0.10, 0.12].forEach((y) => z.add(roda(0.058, 12, 0.03).rotateY(PI / 2), kuningan, [x * 0.17, 0.056, y]))); z.into(kb); gerak.kunci = new T.Group(); gerak.kunci.position.set(0, 0.27, -0.05); kb.add(gerak.kunci); const g = ihBin(); g.add(ihBone([[0, 0.014], [1, 0.014]], [0, -0.06, 0], [0, 0.07, 0], 8, 1), baja); [-1, 1].forEach((x) => g.add(new T.TorusGeometry(0.040, 0.013, 8, 20), baja, [x * 0.040, 0.10, 0])); g.into(gerak.kunci); }
    b.into(fr);

    s.gerakMesin = gerak;   // dibaca js/jahit.js: bagian yang bergerak tidak boleh menyatu dengan yang diam
    // semua gerak mesin dari satu angka waktu
    const wkt = (t, B) => { const lepas = S01(B.pull - 0.30, B.pull + 0.02, t) * (1 - S01(B.seat + 0.02, B.seat + 0.34, t)); return { lepas, kunci: S01(B.pull - 0.32, B.pull - 0.08, t) * (1 - S01(B.seat + 0.20, B.seat + 0.48, t)), pegas: S01(B.pull - 0.10, B.pull + 0.10, t) * (1 - S01(B.seat - 0.06, B.seat + 0.10, t)), daya: t < B.off ? 1 : t < B.cling ? 0 : 1 }; };
    s.gerak = (t, B, th, bt) => {
      const w = th ? { lepas: 1, kunci: 1, pegas: 1, daya: 0 } : wkt(t, B), padam = th ? 9 : t - B.off, nyala = t - B.cling;
      gerak.jepit.forEach((g, i) => { g.rotation.x = -0.30 + (0.98 + 0.05 * sin(i * 2)) * w.lepas; });
      gerak.cincin.rotation.y = -PI / 5 * w.kunci; gerak.pegas.scale.y = 0.16 + 0.84 * w.pegas; gerak.piring.position.y = 0.090 + 0.10 * (0.16 + 0.84 * w.pegas);
      gerak.sirip.forEach(([g, i, m]) => { const buka = nyala > 0 && !th ? S01(0.05 + (10 - i) * 0.045, 0.30 + (10 - i) * 0.045, nyala) * (1 + 0.35 * Math.exp(-max(0, nyala - 0.4) * 3) * sin(nyala * 14)) : 1 - S01((10 - i) * 0.05, (10 - i) * 0.05 + 0.24, padam); g.rotation.x = m + 0.06 + buka * (0.50 + 0.14 * sin(t * 2.1 - i * 0.45)); });
      gerak.inti.position.y = 0.150 + 0.030 * (bt && bt.bebas ? 1 : w.lepas); gerak.bunga.rotation.z = t * 0.5; gerak.daunBunga.forEach((e) => { e.rotation.x = 0.20 + 0.16 * sin(t * 0.9); }); gerak.kunci.rotation.y = -t * 0.8;
      return w;
    };
    s.angkat = (t, B) => { const w = wkt(t, B); return t < B.pull + 0.5 ? 0.085 * w.pegas : t > B.seat - 0.1 ? 0.085 * w.pegas : 0; };
  }
  IH.kamar.pola = pola; IH.kamar.isiPola = isi;
})();
