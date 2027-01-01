// =========================================================================
// SESEPUH (v12.3.0): badan fase Elder. Badannya sudah menjadi tempat: takhta, pangkuan, bengkel, ayunan, sarang, observatorium, pohon, kompas.
// Delapan belas soket terpasang sebagai perangkat keras yang sama di semua klan: kerah segi enam emas dan tutup bercahaya.
// Memakai perkakas IH.pahat dari js/nimfa.js dan js/dewasa.js. Semua bentuk tertutup.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, E = {}, P = IH.pahat, { mulai, nyala, sumbu, bentang, selang, meruncing, perut, campur, kaki, jari, lengan, kepala, leher, mataBaru, mata, H7, kristal, sayap, lembar, garis, arahkan, batok, dada, inti, ramping, melayang, putar, keping } = P;

  // ---------- perkakas ----------
  // Urutan soket sesuai registri: 6 saat Baby, 10 Teen, 14 Adult, 18 Elder
  const SOKET = ['kepala', 'bahu', 'bahu', 'pinggang', 'kaki', 'kaki', 'punggung', 'lengan', 'lengan', 'optik', 'lutut', 'lutut', 'rel', 'fusi', 'mahkota', 'energi', 'energi', 'jangkar'];
  const Z3 = new THREE.Vector3(0, 0, 1);
  // v13.3.0: konektor yang dulu tertindih part di dekatnya berdiri di atas leher sendiri. v13.8.0: sembilan konektor yang masih tertutup dipindah atau ditinggikan sampai bebas (diukur alat/ukur-beban.js). Nomor soket: tinggi leher (hasil ukur)
  const LEHER = {
    sparkyA: { 12: 0.10, 13: 0.13, 16: 0.09, 17: 0.09 }, sparkyB: { 9: 0.09, 16: 0.03, 17: 0.03 }, gearboxA: { 2: 0.07, 3: 0.07, 9: 0.04 }, gearboxB: { 1: 0.05 },
    melodyA: { 2: 0.04, 3: 0.04, 8: 0.03 }, melodyB: { 8: 0.03, 9: 0.09, 17: 0.04 }, pixelA: { 8: 0.04, 9: 0.04, 18: 0.05 }, pixelB: { 8: 0.04, 9: 0.04 },
    novaA: { 8: 0.07, 9: 0.05, 13: 0.03 }, floraA: { 8: 0.09, 9: 0.09 }, floraB: { 8: 0.06, 9: 0.06 }, turboA: { 8: 0.06, 9: 0.19 }, turboB: { 7: 0.15, 8: 0.04, 9: 0.13 }
  };
  // letak: { nama: [titik, arah, induk, ukuran, [titik kiri, arah kiri]] }. Nama berpasangan dicerminkan ke sisi kiri, kecuali titik kirinya disebut
  function soket(T, letak) {
    const isi = new Map(), hit = {}, daftar = T.rig.soket = [];
    SOKET.forEach((nama, i) => {
      const q = letak[nama]; if (!q) { console.warn('[IH] soket kosong', nama); return; }
      const ke = hit[nama] = (hit[nama] || 0) + 1, kembar = SOKET.filter((x) => x === nama).length > 1, s = kembar && ke === 2 ? -1 : 1;
      const induk = Array.isArray(q[2]) ? q[2][ke - 1] : q[2] || T.body, k = q[3] || 1, kiri = s < 0 && q[4], p = kiri ? kiri[0].slice() : [q[0][0] * s, q[0][1], q[0][2]], a = (kiri ? new THREE.Vector3(...kiri[1]) : new THREE.Vector3(q[1][0] * s, q[1][1], q[1][2])).normalize();
      const naik = (LEHER[ihBuild.id + ihBuild.variant] || {})[i + 1] || 0; [0, 1, 2].forEach((x) => { p[x] += a.getComponent(x) * naik; });
      if (!isi.has(induk)) isi.set(induk, ihBin());
      const b = isi.get(induk), M = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromUnitVectors(Z3, a), new THREE.Vector3(k, k, k)), taruh = (g, mat) => b.add(g.applyMatrix4(M), mat);
      const d = (r0, r1, z, n) => { const g = ihFlat(ihLoft([[-0.045 - naik / k, r0, r0, r0], [z * 0.6, r0, r0, r0], [z, r1, r1, r1]], n, 2)); g.rotateX(PI / 2); return g; };
      taruh(d(0.082, 0.070, 0.022, 6), T.m.gold); taruh(d(0.058, 0.052, 0.034, 6), T.fr); const c = ihLens(0.040, 0.026); c.translate(0, 0, 0.026); taruh(c, T.m.core);
      daftar.push({ n: i + 1, nama, induk, p: [p[0] + a.x * 0.05 * k, p[1] + a.y * 0.05 * k, p[2] + a.z * 0.05 * k], arah: a });
    });
    isi.forEach((b, induk) => b.into(induk));
  }
  // Kepala dengan batok, pelindung belakang, dan pelat dahi
  function wajah(T, O, rx, H, o) {
    const K = kepala(T, O, rx, H, Object.assign({ u: [1.10, 3.85], w: 0.94, rim: T.m.gold, face: 0.92 }, o));
    K.h.add(ihPlate(K.H, { a: [PI - 1.68, PI + 1.68], u: [1.1, 5.6], t: 0.046, n: 18, k: 9, round: 0.06, back: true }), o.helm || T.arm);
    K.h.add(ihPlate(K.H, { a: [-0.95, 0.95], u: [(q) => 4.45 - 0.45 * Math.abs(q * 2 - 1), 5.65], t: 0.050, n: 13, k: 4, round: 0.10, back: true }), o.dahi || o.helm || T.arm);
    return K;
  }
  // Benda yang menyala dari dalam, dan kaca satu sisi untuk bola tembus pandang
  const cahaya = (m, hex, e) => { if (isSilhouette) return m.armor; return new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: e === undefined ? 0.55 : e, roughness: 0.35, metalness: 0 }); };
  const kacaBola = (m, hex, em, ei, op) => { const k = docGlass(m, hex, em, ei, op); if (!isSilhouette) k.side = THREE.FrontSide; return k; };
  const cos = Math.cos, sin = Math.sin;
  // Kipas sayap: sudut dari mendatar, ke atas positif
  const kipas = (a, z) => ({ X: [cos(a), sin(a), z || 0], Y: [-sin(a), cos(a), 0] });
  const cincin = (b, mat, p, r, t, rot, n) => b.add(new THREE.TorusGeometry(r, t, 8, ihFokus(n || 56, 28)), mat, p, rot || [0, 0, 0]);

  // =========================================================================
  // 1. SPARKY A: kumbang Hercules. Badan mendatar di atas empat kaki, tanduk dada melengkung jadi lengkung petir
  // =========================================================================
  E.sparkyA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, g = m.gold, pt = m.warmWhite; T.sec = pt; mataBaru(T, 0x38bdf8);
    const y0 = 1.40, Z = H7([[-1.86, 0.10, 0.10, 0.12], [-1.64, 0.40, 0.26, 0.34], [-1.16, 0.64, 0.34, 0.54], [-0.62, 0.72, 0.36, 0.62], [-0.14, 0.66, 0.34, 0.56], [0.16, 0.46, 0.30, 0.42], [0.32, 0.20, 0.18, 0.2]], 2.3), zo = [0, y0, 0];
    b.add(ihLay(ihLoft(Z, 26, 16)), fr, zo);
    [0, 1, 2, 3, 4].forEach((i) => b.add(ihLay(ihPlate(Z, { a: [-1.35, 1.35], u: [(c) => 0.55 + i * 0.88 + 0.14 * sin(PI * c), (c) => 1.33 + i * 0.88 + 0.14 * sin(PI * c)], t: 0.046, n: 16, k: 3, back: true })), i % 2 ? g : pt, zo));
    const C = Z.map((q) => [q[0], q[1] + 0.05, q[2] + 0.04, q[3] + 0.06, 0, 0, 2.3]);
    [1, -1].forEach((s) => {
      const k = ihBin(), q = [s, 1, 1], on = (geo, mat) => k.add(ihLay(geo), mat, zo, [0, 0, 0], q);
      on(ihPlate(C, { a: [1.52, 3.09], u: [(c) => 0.10 + 0.9 * Math.pow(1 - c, 2.4), 5.25], t: 0.075, n: 18, k: 18, round: 0.05, back: true }), arm);
      [1.92, 2.30, 2.68].forEach((x, i) => on(ihPlate(C, { a: [x - 0.045, x + 0.045], u: [0.9 - i * 0.15, 4.95], t: 0.100, n: 2, k: 14, round: 0.3, back: true }), i === 1 ? g : pt));
      on(ihPlate(C, { a: [3.01, 3.08], u: [0.35, 5.1], t: 0.104, n: 2, k: 14, round: 0.2, back: true }), m.core);
      cangkangBerengsel(rig, T.body, k, s, [s * 0.26, y0 + 0.44, 0.02]);
      const e = rig.engsel[rig.engsel.length - 1]; e.awal = [0.05, -s * 0.12, s * 0.06]; e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.set(...e.awal);
    });
    rig.mesinDi = [[0, y0 + 0.40, -0.70], 0.10];
    // jubah cahaya: tirai tipis di sisi dan belakang badan
    const J = H7([[0.16, 1.16, 1.0, 2.12], [0.55, 1.06, 0.9, 2.02], [1.02, 0.86, 0.7, 1.86], [1.36, 0.70, 0.5, 1.72]], 2.2);
    for (let i = 0; i < 6; i++) { const a0 = 1.42 + i * (PI * 2 - 2.84) / 6, a1 = a0 + (PI * 2 - 2.84) / 6 - 0.05; b.add(ihPlate(J, { a: [a0, a1], u: [(c) => 0.05 + 0.34 * Math.pow(Math.abs(c * 2 - 1), 2), 2.96], t: 0.022, n: 8, k: 10, round: 0.03, back: true }), m.goldCloak); b.add(ihPlate(J, { a: [a0 + 0.03, a1 - 0.03], u: [(c) => 0.05 + 0.34 * Math.pow(Math.abs(c * 2 - 1), 2), (c) => 0.15 + 0.34 * Math.pow(Math.abs(c * 2 - 1), 2)], t: 0.045, n: 10, k: 1, back: true }), g); }
    const kk = { dua: g, kaki: g, zirah: arm, paha: [[0, 0.056], [0.2, 0.098, 0.110], [0.6, 0.086, 0.096], [1, 0.050]] };
    const k1 = kaki(T, [[0.48, 1.36, 0.06], [1.02, 1.50, 0.50], [1.14, 0.15, 0.80]], 1.50, kk), k2 = kaki(T, [[0.58, 1.30, -0.90], [1.28, 1.48, -1.12], [1.42, 0.15, -1.52]], 1.50, kk);
    // badan depan tegak
    const D = sumbu([0, y0 + 0.02, 0.14], 0.04), S = H7([[-0.14, 0.26, 0.24, 0.24], [0.10, 0.36, 0.30, 0.30], [0.36, 0.44, 0.33, 0.36], [0.70, 0.62, 0.39, 0.42], [0.96, 0.60, 0.36, 0.40], [1.16, 0.28, 0.22, 0.26]], 2.4);
    dada(T, D, S, { pecs: [2.35, 4.2], dada: arm, sabuk: pt, sabuk2: g, tulang: g, sisi: pt }); inti(T, D, 0.66, 0.375, 0.165);
    const Q = H7([[0.66, 0.66, 0.40, 0.60], [0.86, 0.90, 0.46, 0.72], [1.10, 0.82, 0.44, 0.64], [1.30, 0.50, 0.34, 0.44], [1.38, 0.26, 0.2, 0.26]], 2.4);
    b.add(ihLoft(Q.slice(1).map((q) => [q[0], q[1] * 0.93, q[2] * 0.70, q[3] * 0.93, 0, 0, 2.4]), 24, 8), fr, D.o, D.r);
    b.add(ihPlate(Q, { a: [PI - 2.08, PI + 2.08], u: [(c) => 0.18 + 0.5 * sin(PI * c), 3.85], t: 0.080, n: 26, k: 9, round: 0.04, back: true }), arm, D.o, D.r);
    b.add(ihPlate(Q, { a: [PI - 2.03, PI + 2.03], u: [(c) => 0.06 + 0.5 * sin(PI * c), (c) => 0.27 + 0.5 * sin(PI * c)], t: 0.112, n: 26, k: 1, back: true }), g, D.o, D.r);
    // tanduk dada: satu lengkung besar di atas kepala, dua tanduk samping membentuk mahkota
    const H0 = (t) => [0.200 - 0.130 * Math.pow(t, 0.8), 0.225 - 0.150 * Math.pow(t, 0.8)], h1 = [[0, 2.58, -0.28], [0, 3.06, -0.46], [0, 3.62, -0.34], [0, 4.02, 0.10], [0, 4.10, 0.66], [0, 3.90, 1.12]];
    b.add(selang(h1, H0, 34, 16), arm); const hc = new THREE.CatmullRomCurve3(h1.map((p) => new THREE.Vector3(...p)));
    [0.16, 0.30, 0.44, 0.58, 0.72].forEach((t, i) => { const A = hc.getPointAt(t), B = hc.getPointAt(t + 0.030), r = H0(t)[1] * 1.10; b.add(ihBone([[0, r * 0.94], [0.5, r * 1.04], [1, r * 0.94]], [A.x, A.y, A.z], [B.x, B.y, B.z], 20, 3), i % 2 ? pt : g); });
    b.add(ihBall(0.078, 16, 12), g, [0, 3.875, 1.15]);
    [1, -1].forEach((s) => {
      b.add(selang([[s * 0.50, 2.48, -0.14], [s * 0.86, 2.86, -0.18], [s * 1.00, 3.36, -0.02], [s * 0.84, 3.82, 0.26], [s * 0.56, 4.02, 0.50]], (t) => [0.130 - 0.082 * t, 0.145 - 0.092 * t], 26, 14), g);
      b.add(selang([[s * 0.985, 3.26, -0.04], [s * 1.18, 3.46, 0.06], [s * 1.22, 3.68, 0.14]], meruncing(0.066, 0.036), 9, 12), g); b.add(ihBall(0.048, 12, 9), pt, [s * 1.222, 3.695, 0.145]);
      b.add(ihBall(0.060, 14, 10), pt, [s * 0.545, 4.03, 0.51]);
      nyala(T, T.body, selang([[s * 0.50, 4.03, 0.53], [s * 0.40, 4.17, 0.58], [s * 0.30, 4.03, 0.66], [s * 0.20, 4.18, 0.72], [s * 0.09, 4.08, 0.76]], () => 0.017, 16, 7), [0, 0, 0]);
    });
    // enam bilah emas
    const at = [[0, 0.06], [0.18, 0.15], [0.55, 0.17], [0.86, 0.10], [0.97, 0.05], [1, 0]], bw = [[0, -0.06], [0.18, -0.15], [0.55, -0.20], [0.86, -0.13], [0.97, -0.05], [1, 0]];
    [[1.02, 1.95, 0.02], [0.50, 2.12, 0.05], [-0.04, 1.90, 0.08]].forEach(([a, L, am], i) => sayap(T, { p: [0.34, 2.34 - i * 0.14, -0.50 - i * 0.03], L, ...kipas(a, -0.34), atas: at, bawah: bw, th: 0.05, mat: g, amp: 0.05, cepat: 2.2, buka: 0.05 + i * 0.05, pangkal: 0.09,
      tambah(q, s, M) { const lw = lembar(L * 0.62, (t) => 0.050 * sin(PI * Math.min(0.999, t * 0.9 + 0.08)), (t) => -0.050 * sin(PI * Math.min(0.999, t * 0.9 + 0.08)), { th: 0.075, n: 12, k: 4 }); lw.translate(L * 0.20, -0.01, 0); q.add(lw.applyMatrix4(M), m.core, [0, 0, 0], [0, 0, 0], [s, 1, 1]); } }));
    // lengan: satu memegang tongkat sirkuit, satu terbuka
    const la = { sarung: g, bahuMat: arm, bahuR: 1.02, tk: 0.98, bawah: [[0, 0.050], [0.16, 0.088, 0.096], [0.5, 0.100, 0.112], [0.88, 0.078, 0.086], [1, 0.056]] };
    const a1 = lengan(T, D.p(0.72, 0.74, 0.06), [0.24, -0.50, 0.04], [0.36, -0.52, 0.56], 1.50, { ...la, satu: 1, ujung(q, s, W) {
      jari(q, s, W, 1.42, g, fr); const X = W[0] - 0.03, ZZ = W[2] + 0.20, y = (v) => [X, W[1] + v, ZZ];
      q.add(ihBone([[0, 0.030], [0.03, 0.050], [0.5, 0.044], [0.97, 0.046], [1, 0.034]], y(-1.50), y(1.36), 14, 8), pt); [-1.30, -0.70, 0.28, 0.80, 1.20].forEach((v, i) => q.add(ihBone([[0, 0.056], [0.5, 0.072], [1, 0.056]], y(v), y(v + 0.085), 16, 3), i % 2 ? g : arm));
      [0, 1, 2].forEach((i) => { const w = i * 2.1, c = [X + cos(w) * 0.048, 0, ZZ + sin(w) * 0.048]; q.add(selang([[c[0], W[1] - 1.1, c[2]], [c[0], W[1] - 0.2, c[2]], [X + cos(w + 0.8) * 0.048, W[1] + 0.1, ZZ + sin(w + 0.8) * 0.048], [X + cos(w + 0.8) * 0.048, W[1] + 1.1, ZZ + sin(w + 0.8) * 0.048]], () => 0.010, 12, 6), m.core); });
      cincin(q, g, y(1.64), 0.225, 0.034, [0, 0.5, 0], 40); cincin(q, pt, y(1.64), 0.160, 0.016, [PI / 2, 0, 0], 32); q.add(ihBall(0.096, 20, 14), m.core, y(1.64));
      [-0.9, 0.9].forEach((w) => q.add(selang([[X + sin(w) * 0.235, W[1] + 1.64 + cos(w) * 0.235, ZZ], [X + sin(w) * 0.34, W[1] + 1.70 + cos(w) * 0.32, ZZ], [X + sin(w) * 0.34, W[1] + 1.80 + cos(w) * 0.40, ZZ]], meruncing(0.030, 0.018), 7, 10), g)); } })[0];
    const a2 = lengan(T, D.p(0.72, 0.74, 0.06), [0.26, -0.44, 0.02], [0.44, -0.58, 0.46], 1.50, { ...la, satu: -1 })[0];
    nyala(T, a2, ihBall(0.070, 16, 12), [-0.46, -0.52, 0.72]); cincin2(a2, g, [-0.46, -0.52, 0.72], 0.120, 0.012);
    const O = D.p(0, 1.48, 0.30); leher(T, D.p(0, 1.10, 0.06), [O[0], O[1] - 0.16, O[2] - 0.05], 0.150);
    const K = wajah(T, O, 0.02, batok(0.40, 0.40, 0.88, 1.04, 2.4), { dahi: g, face: 0.98 }), h = K.h;
    h.add(selang([[0, 0.20, 0.30], [0, 0.34, 0.56], [0, 0.44, 0.84], [0, 0.62, 1.00]], (t) => [0.095 - 0.040 * t, 0.085 - 0.035 * t], 18, 14), arm); h.add(ihBall(0.058, 14, 10), g, [0, 0.635, 1.01]); h.add(ihBall(0.046, 12, 9), g, [0, 0.475, 0.80]);
    nyala(T, T.body, selang([[0, 3.80, 1.18], [0.07, 3.74, 1.20], [-0.06, 3.68, 1.22], [0, 3.63, 1.22]], () => 0.015, 10, 7), [0, 0, 0]);
    [1, -1].forEach((s) => { h.add(ihPlate(K.H, { a: [1.02, 1.62], u: [0.7, 2.7], t: 0.050, n: 6, k: 5, round: 0.16, back: true }), g, [0, 0, 0], [0, 0, 0], [s, 1, 1]); h.add(ihDisc(0.105, 0.070, 20), fr, [s * 0.375, 0.01, -0.04], [0, 0, 0], [s, 1, 1]); h.add(ihDisc(0.072, 0.058, 6), g, [s * 0.425, 0.01, -0.04], [0, 0, 0], [s, 1, 1]); });
    K.selesai(); b.into(T.body);
    soket(T, { kepala: [[0, 0.335, -0.02], [0, 1, 0], K.head], bahu: [[0.20, 0.06, 0.10], [0.6, 0.4, 0.7], [a1, a2]], pinggang: [D.p(0, 0.16, 0.33), [0, 0, 1]], kaki: [[0.69, 1.51, 0.37], [-0.28, 0.4, 0.87], k1], punggung: [D.p(0, 1.02, -0.72), [0, 0.3, -1]], lengan: [[0.36, -0.40, 0.33], [1, 0.3, 0], [a1, a2]], optik: [[0.44, 0.13, 0.06], [1, 0.1, 0.1], K.head, 0.8], lutut: [[1.14, 1.56, 0.56], [0.7, 0.6, 0.4], k1], rel: [[0, y0 + 0.70, -0.52], [0, 0.84, -0.55]], fusi: [D.p(0, 0.36, 0.40), [0, -0.1, 1]], mahkota: [[0, 4.18, 0.50], [0, 1, 0.2], null, 1.1], energi: [[0.80, 1.52, -0.60], [1, 0.3, 0]], jangkar: [[0, y0 + 0.06, -1.86], [0, 0.1, -1], null, 1.3] });
  };
  const cincin2 = (induk, mat, p, r, t) => { const q = ihBin(); cincin(q, mat, p, r, t, [PI / 2 - 0.3, 0, 0], 32); q.into(induk); };

  // =========================================================================
  // 2. SPARKY B: kumbang suci di atas bola matahari. Bola berkisi emas itu kakinya: ia berjalan dengan menggulirkan cahaya
  // =========================================================================
  E.sparkyB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, g = m.gold, pink = docSolid(m, 0xf59ac4, 0.35), pt = m.warmWhite; T.sec = pink; mataBaru(T, 0xff5fa8);
    const R = 0.86, cy = 0.90;
    // bola: matahari kecil di dalam anyaman emas, berputar ke depan. Dua arah anyaman saling menyilang, seperti biji bunga matahari
    { const q = ihBin(); q.add(new THREE.SphereGeometry(R * 0.95, 30, 20), kacaBola(m, 0xffd98a, 0xffa726, 0.55, 0.34)); q.add(new THREE.SphereGeometry(R * 0.66, 26, 18), cahaya(m, 0xffb13a, 0.75));
      [1, -1].forEach((e) => { for (let i = 0; i < 9; i++) { const a0 = i / 9 * PI * 2, pt2 = []; for (let j = 0; j <= 12; j++) { const t = j / 12, la = (t - 0.5) * 2.56, w = a0 + e * t * 2.3, r = R * (e > 0 ? 1.0 : 0.985); pt2.push([cos(la) * cos(w) * r, sin(la) * r, cos(la) * sin(w) * r]); } q.add(selang(pt2, () => [0.027, 0.020], 20, 6), e > 0 ? g : pink); } });
      [1, -1].forEach((e) => { q.add(ihBone([[0, 0.245], [0.4, 0.262], [1, 0.13]], [0, e * R * 0.945, 0], [0, e * (R + 0.085), 0], 24, 4), g); q.add(ihBall(0.085, 16, 10), m.core, [0, e * (R + 0.09), 0], [0, 0, 0], [1, 0.5, 1]); });
      putar(T, q, [0, cy, -0.06], [0, 0, PI / 2], -0.35); }
    const D = sumbu([0, 2.06, -0.06], 0.10), S = H7([[-0.20, 0.22, 0.20, 0.22], [0.00, 0.36, 0.30, 0.32], [0.26, 0.46, 0.34, 0.38], [0.54, 0.52, 0.34, 0.38], [0.76, 0.42, 0.28, 0.32], [0.90, 0.16, 0.15, 0.17]], 2.15);
    dada(T, D, S, { pecs: [2.3, 4.3], naik: 0.2, dada: arm, sabuk: pt, sabuk2: pink, tulang: g, sisi: arm });
    b.add(ihLens(0.185, 0.060), g, D.p(0, 0.50, 0.325), D.r); nyala(T, T.body, makeHeartGeo(0.200, 0.065), D.p(0, 0.50, 0.380), D.r);
    // cangkang bundar kumbang suci: satu cakram besar, dua belahan
    const C = H7([[-0.86, 0.22, 0.2, 0.30], [-0.66, 0.56, 0.2, 0.54], [-0.24, 0.80, 0.2, 0.70], [0.22, 0.84, 0.2, 0.68], [0.56, 0.72, 0.2, 0.56], [0.76, 0.46, 0.2, 0.42]], 2.1);
    [1, -1].forEach((s) => { const k = ihBin(), q = [s, 1, 1]; k.add(ihPlate(C, { a: [(v) => 1.58 + 0.12 * (1 - v), 3.08], u: [(c) => 0.10 + 0.8 * Math.pow(1 - c, 2.4), 4.85], t: 0.070, n: 17, k: 16, round: 0.06, back: true }), arm, D.o, D.r, q);
      [1.86, 2.16, 2.46, 2.76].forEach((x, i) => k.add(ihPlate(C, { a: [x - 0.028, x + 0.028], u: [0.95 - i * 0.15, 4.5], t: 0.090, n: 2, k: 13, round: 0.3, back: true }), i % 2 ? g : pink, D.o, D.r, q)); k.add(ihPlate(C, { a: [3.01, 3.075], u: [0.3, 4.7], t: 0.096, n: 2, k: 13, round: 0.2, back: true }), m.core, D.o, D.r, q);
      cangkangBerengsel(rig, T.body, k, s, D.p(s * 0.26, 0.74, -0.36)); const e = rig.engsel[rig.engsel.length - 1]; e.awal = [0.10, -s * 0.10, s * 0.14]; e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.set(...e.awal); });
    rig.mesinDi = [D.p(0, 0.20, -0.44), 0.10];
    const Q = H7([[0.56, 0.52, 0.34, 0.48], [0.74, 0.66, 0.38, 0.54], [0.92, 0.56, 0.34, 0.44], [1.04, 0.28, 0.22, 0.26]], 2.2); b.add(ihPlate(Q, { a: [PI - 2.25, PI + 2.25], u: [(c) => 0.2 + 0.55 * sin(PI * c), 2.9], t: 0.070, n: 26, k: 6, round: 0.05, back: true }), arm, D.o, D.r); b.add(ihPlate(Q, { a: [PI - 2.2, PI + 2.2], u: [(c) => 0.08 + 0.55 * sin(PI * c), (c) => 0.28 + 0.55 * sin(PI * c)], t: 0.096, n: 26, k: 1, back: true }), g, D.o, D.r);
    // enam sayap prismatik
    const wm = makeValkyrieWingMat(m), wa = [[0, 0.05], [0.25, 0.22], [0.62, 0.31], [0.88, 0.20], [1, 0]], wb = [[0, -0.05], [0.25, -0.22], [0.6, -0.33], [0.88, -0.21], [1, 0]];
    [[0.98, 1.72], [0.34, 1.86], [-0.26, 1.60]].forEach(([a, L], i) => sayap(T, { p: [0.30, D.p(0, 0.66 - i * 0.14, 0)[1], -0.52], L, ...kipas(a, -0.30), atas: wa, bawah: wb, cekung: 0.05, mat: wm, urat: g, r: 0.017, amp: 0.09, cepat: 3, buka: 0.06 + i * 0.05 }));
    // kaki belakang mendekap bola, kaki depan bergerigi tumpul
    const J = [[0.30, 2.02, 0.02], [0.86, 1.86, 0.30], [0.80, 1.12, 0.44]], k1 = kaki(T, J, 1.30, { dua: g, kaki: pink, tapak: 'gantung', zirah: g }), k2 = kaki(T, [[0.30, 1.98, -0.20], [0.98, 1.66, -0.22], [0.86, 0.92, -0.14]], 1.25, { dua: g, kaki: pink, tapak: 'gantung', zirah: arm });
    const la = { sarung: pink, bahuMat: arm, tk: 1.0 }, sirip = (q, s, A, B) => [0.25, 0.5, 0.75].forEach((t) => { const M = campur(A, B, t); q.add(ihBone([[0, 0.036], [0.6, 0.040], [1, 0.022]], [M[0] + s * 0.05, M[1], M[2]], [M[0] + s * 0.17, M[1] + 0.05, M[2] - 0.02], 12, 5), g); });
    const a1 = lengan(T, D.p(0.54, 0.62, 0.06), [0.30, -0.28, 0.06], [0.40, -0.16, 0.52], 1.26, { ...la, satu: 1, ujung(q, s, W) { jari(q, s, W, 1.20, pink, fr); sirip(q, s, [0.30, -0.28, 0.06], W); const X = W[0] - 0.03, ZZ = W[2] + 0.17, y = (v) => [X, W[1] + v, ZZ];
      q.add(ihBone([[0, 0.026], [0.04, 0.042], [0.5, 0.038], [1, 0.030]], y(-0.86), y(1.06), 14, 6), g); [-0.6, 0.3, 0.85].forEach((v) => q.add(ihBone([[0, 0.046], [0.5, 0.060], [1, 0.046]], y(v), y(v + 0.07), 16, 3), pink)); cincin(q, g, y(1.32), 0.200, 0.028, [0, 0.4, 0], 36); q.add(ihBall(0.088, 18, 12), m.core, y(1.32)); [0, 1, 2, 3, 4].forEach((i) => { const w = -1.2 + i * 0.6; q.add(ihBone([[0, 0.022], [0.7, 0.022], [1, 0.012]], [X + sin(w) * 0.22, W[1] + 1.32 + cos(w) * 0.22, ZZ], [X + sin(w) * 0.34, W[1] + 1.32 + cos(w) * 0.34, ZZ], 10, 4), g); }); } })[0];
    const a2 = lengan(T, D.p(0.54, 0.62, 0.06), [0.32, -0.20, 0.04], [0.52, 0.12, 0.40], 1.26, { ...la, satu: -1, ujung(q, s, W) { jari(q, s, W, 1.20, pink, fr); sirip(q, s, [-0.32, -0.20, 0.04], W); } })[0];
    const O = D.p(0, 1.30, 0.14); leher(T, D.p(0, 0.86, 0), [O[0], O[1] - 0.18, O[2] - 0.04], 0.115);
    const K = wajah(T, O, 0, batok(0.39, 0.38, 0.84, 1.0, 2.3), { face: 0.96, dahi: pink }), h = K.h;
    // tudung sinar: enam gigi tumpul tudung kumbang suci jadi mahkota matahari
    h.add(ihPlate(H7([[0.16, 0.42, 0.38, 0.40], [0.26, 0.36, 0.34, 0.36], [0.34, 0.24, 0.22, 0.24]]), { a: [-1.9, 1.9], u: [0.1, 1.9], t: 0.060, n: 22, k: 3, round: 0.05, back: true }), g);
    for (let i = 0; i < 6; i++) { const w = (i - 2.5) * 0.40, L = 0.40 - 0.045 * Math.abs(i - 2.5), c = cos(w), q = sin(w); h.add(ihBone([[0, 0.060, 0.045], [0.35, 0.072, 0.048], [0.85, 0.040, 0.034], [1, 0.018, 0.018]], [q * 0.30, 0.24 + c * 0.04, 0.16], [q * (0.34 + L * 0.9), 0.28 + c * L, 0.20], 14, 7), i % 2 ? g : arm); nyala(T, K.head, ihBall(0.030, 10, 8), [q * (0.36 + L * 0.9), 0.30 + c * (L + 0.015), 0.20]); }
    mata(T, h, [0.345, 0.03, 0.06], 0.098, [0.60, 1.10, 1.0], 0.4, g);
    [1, -1].forEach((s) => { h.add(selang([[s * 0.30, 0.10, -0.04], [s * 0.52, 0.26, -0.06], [s * 0.66, 0.20, 0.0]], meruncing(0.026, 0.018), 12, 8), fr); [0, 1, 2].forEach((i) => h.add(ihBall(0.060, 14, 10), g, [s * (0.68 + i * 0.02), 0.22 - i * 0.055, 0.02 + i * 0.03], [0, 0, s * 0.3], [1.5, 0.35, 1])); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 6, 1.25, 1.2, 0.4, 0.9, 0.036); b.into(T.body);
    soket(T, { kepala: [[0, 0.335, -0.06], [0, 1, -0.3], K.head], bahu: [[0.16, 0.08, 0.10], [0.6, 0.5, 0.6], [a1, a2]], pinggang: [D.p(0, 0.02, 0.33), [0, -0.2, 1]], kaki: [[0.54, 2.06, 0.20], [0.2, 0.9, 0.4], k1], punggung: [D.p(0, 0.82, -0.60), [0, 0.5, -1]], lengan: [[0.34, -0.06, 0.30], [0.2, 1, 0], [a1, a2], 0.9], optik: [[0.385, -0.10, 0.10], [1, -0.1, 0.5], K.head, 0.75], lutut: [[0.96, 1.94, 0.36], [0.8, 0.5, 0.3], k1], rel: [D.p(0, 0.28, -0.80), [0, 0, -1]], fusi: [D.p(0, 0.22, 0.395), [0, 0, 1]], mahkota: [[0, 0.30, 0.37], [0, 0.5, 1], K.head], energi: [D.p(0.90, 0.10, -0.24), [1, 0, -0.2]], jangkar: [D.p(0, -0.34, -0.66), [0, -0.3, -1], null, 1.3] });
  };

  // =========================================================================
  // 3. DOC-BOT A: belalang sembah daun mati. Duduk melayang, kaki terlipat membentuk pangkuan, perisai tengkuk selebar payung
  // =========================================================================
  E.docbotA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, zam = docGlass(m, 0x34d399, 0x10b981, 0.55, 0.62), hj = docSolid(m, 0x22a884, 0.35), busa = docSolid(m, 0xf4fbfb, 0.6); mataBaru(T, 0x22d3ee);
    const y0 = 1.02;
    // panggul mendatar dan perut yang melengkung naik di belakang, seperti sandaran kursi
    const Z = H7([[-0.60, 0.16, 0.14, 0.15], [-0.40, 0.34, 0.24, 0.26], [-0.04, 0.44, 0.27, 0.32], [0.26, 0.36, 0.24, 0.28], [0.40, 0.16, 0.15, 0.16]], 2.4), zo = [0, y0, -0.06];
    b.add(ihLay(ihLoft(Z, 24, 12)), fr, zo); b.add(ihLay(ihPlate(Z, { a: [PI - 1.4, PI + 1.4], u: [0.5, 3.5], t: 0.055, n: 16, k: 7, round: 0.08, back: true })), arm, zo); b.add(ihLay(ihPlate(Z, { a: [-1.0, 1.0], u: [0.6, 3.4], t: 0.044, n: 12, k: 5, round: 0.12, back: true })), sec, zo);
    const c = perut(b, [[0, y0, -0.48], [0, 0.74, -0.86], [0, 0.56, -1.26], [0, 0.66, -1.72]], [[0.24, 0.20], [0.56, 0.24], [0.68, 0.22], [0.52, 0.17], [0.20, 0.10]], { n: 7, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, garis: g, w: 1.9 }), ek = c.getPointAt(1); nyala(T, T.body, ihBall(0.090, 16, 12), [ek.x, ek.y, ek.z + 0.01]);
    // empat kaki terlipat: lutut rendah ke samping, betis menyilang di bawah pangkuan
    const kk = { dua: sec, kaki: sec, tapak: 'gantung', zirah: g, cuping: zam, lebar: 0.12, paha: [[0, 0.056], [0.2, 0.100, 0.112], [0.6, 0.084, 0.094], [1, 0.050]] };
    const k1 = kaki(T, [[0.30, y0 - 0.02, 0.20], [1.10, 0.78, 0.66], [0.26, 0.44, 0.86]], 1.42, kk), k2 = kaki(T, [[0.34, y0 - 0.04, -0.28], [1.28, 0.86, -0.34], [0.52, 0.34, 0.20]], 1.42, kk);
    // dada depan panjang, condong sedikit ke depan seperti sedang menyimak
    const D = sumbu([0, y0 + 0.10, 0.10], 0.10), S = H7([[-0.14, 0.22, 0.20, 0.20], [0.10, 0.26, 0.24, 0.24], [0.44, 0.22, 0.20, 0.21], [0.82, 0.30, 0.25, 0.25], [1.16, 0.46, 0.30, 0.30], [1.38, 0.34, 0.25, 0.27], [1.52, 0.15, 0.15, 0.15]], 2.3);
    dada(T, D, S, { pecs: [3.0, 5.0], naik: 0.3, rusuk: 4, sabuk: sec, sabuk2: arm, tulang: g, sisi: arm });
    b.add(ihLens(0.205, 0.055), sec, D.p(0, 1.08, 0.300), D.r); cincin(b, g, D.p(0, 1.08, 0.352), 0.205, 0.020, D.r, 40); nyala(T, T.body, makePlusGeo(0.285, 0.07), D.p(0, 1.08, 0.355), D.r);
    // perisai tengkuk: daun lebar dari bahu ke bahu, bertulang emas, tembus cahaya zamrud
    const px = (s, x, y, z) => D.p(s * x, y, z);
    [1, -1].forEach((s) => {
      const tepi = (t) => 0.52 * Math.pow(sin(PI * Math.min(0.995, 0.10 + t * 0.86)), 0.62), L = 1.34, M = arahkan([s * 0.90, 0.34, -0.26], [0, 1, 0.05]), SC = [1, 1, 1], A = px(s, 0.10, 1.16, -0.24), lay = (geo, mat) => b.add(geo.applyMatrix4(M), mat, A, [0, 0, 0], SC);
      lay(lembar(L, (t) => tepi(t) * (1.06 + 0.10 * cos(t * 15)), (t) => -tepi(t) * (1.06 + 0.10 * cos(t * 15 + 1)), { th: 0.060, n: 30, k: 9, cekung: s * 0.13 }), zam);
      lay(lembar(L * 0.60, (t) => tepi(t) * 0.60, (t) => -tepi(t) * 0.60, { th: 0.110, n: 20, k: 7, cekung: s * 0.15 }), arm);
      const Zp = (v) => s * 0.13 * (1 - v * v) + 0.0; [-0.66, -0.34, 0, 0.34, 0.66].forEach((v) => [1, -1].forEach((e) => lay(selang([[0.05, 0, Zp(0) + e * 0.045], [L * 0.34, v * 0.44, Zp(v) + e * 0.066], [L * 0.66, v * 0.52, Zp(v) + e * 0.040], [L * 0.93, v * 0.34, Zp(v * 0.8) + e * 0.020]], meruncing(0.026, 0.010), 14, 7), v ? g : sec)));
    });
    b.add(ihBone([[0, 0.14], [0.25, 0.19, 0.16], [0.75, 0.19, 0.16], [1, 0.14]], D.p(0, 0.72, -0.24), D.p(0, 1.46, -0.22), 18, 6), sec);
    // empat sayap pengikat ke atas: kasa lembut berbingkai emas
    const wm = makeMedWingMat(m, true), wa = [[0, 0.06], [0.2, 0.17], [0.6, 0.24], [0.84, 0.21], [0.95, 0.13], [1, 0]], wb = [[0, -0.06], [0.2, -0.17], [0.6, -0.24], [0.84, -0.21], [0.95, -0.13], [1, 0]];
    [[1.16, 1.76], [0.70, 1.62]].forEach(([a, L], i) => sayap(T, { p: [0.20, D.p(0, 1.16 - i * 0.16, -0.34)[1], D.p(0, 1.16, -0.34)[2] - 0.12 * i], L, ...kipas(a, -0.42), atas: wa, bawah: wb, mat: wm, urat: g, r: 0.018, cekung: 0.05, amp: 0.06, cepat: 2.6, buka: 0.05, bintik: [[0.80, 0.5, 0.075, sec, 0.05]] }));
    // lengan pemeluk bergerigi lembut dengan perisai zamrud, lalu dua tangan kecil di pangkuan
    const perisai = (q, s, W, E0) => { const M = campur(E0, W, 0.55), G = new THREE.Matrix4().compose(new THREE.Vector3(M[0] + s * 0.17, M[1] + 0.02, M[2] + 0.02), new THREE.Quaternion().setFromUnitVectors(Z3, new THREE.Vector3(s * 0.82, 0.25, 0.52).normalize()), new THREE.Vector3(1, 1, 1)), d = (geo, mat) => q.add(geo.applyMatrix4(G), mat);
      const k = keping(0.50, 0.050); k.scale(0.86, 1.22, 1); d(k, zam); const f = pixelHexFrameGeo(0.53, 0.455, 0.055); f.center(); f.scale(0.86, 1.22, 1); d(f, g); d(ihLens(0.16, 0.07), sec); d(makePlusGeo(0.20, 0.06).translate(0, 0, 0.09), busa); const k2b = pixelHexFrameGeo(0.31, 0.275, 0.035); k2b.center(); k2b.scale(0.86, 1.22, 1); d(k2b.translate(0, 0, 0.022), sec); };
    const E1 = [0.56, -0.26, 0.26], W1 = [0.62, 0.34, 0.64], a1 = lengan(T, D.p(0.44, 1.14, 0.06), E1, W1, 1.30, { sarung: g, bahuMat: arm, tk: 0.9, ujung(q, s, W) { jari(q, s, W, 1.05, sec, fr); perisai(q, s, W, [s * E1[0], E1[1], E1[2]]); } });
    lengan(T, D.p(0.24, 0.52, 0.14), [0.24, -0.28, 0.10], [0.05, -0.34, 0.44], 1.00, { bahu: false, sarung: sec });
    const buku = createHoloHealthBook(m, 1.25); buku.rotation.y = 0.30; buku.rotation.x = -0.24; const bk = new THREE.Group(); bk.position.set(-1.05, 1.34, 1.02); bk.add(buku); melayang(T, bk, 1.34, 0.05, 1.4);
    const O = D.p(0, 1.80, 0.12); leher(T, D.p(0, 1.44, 0), [O[0], O[1] - 0.16, O[2] - 0.04], 0.098);
    const K = wajah(T, O, 0.06, H7([[-0.35, 0.10, 0.14, 0.12], [-0.25, 0.20, 0.26, 0.20], [-0.08, 0.35, 0.36, 0.30], [0.08, 0.43, 0.37, 0.34], [0.20, 0.40, 0.33, 0.33], [0.28, 0.27, 0.22, 0.25], [0.32, 0.08, 0.07, 0.09]], 2.2), { rim: sec, face: 0.94, dahi: sec }), h = K.h;
    mata(T, h, [0.405, 0.12, 0.05], 0.118, [0.62, 1.15, 1.0], 0.4, arm);
    [1, -1].forEach((s) => { ihBlade(h, arm, s, [0.16, 0.26, -0.02], 0.52, 0.10, 0.42, 0.30, { th: 0.05 }); h.add(selang([[s * 0.10, 0.28, 0.10], [s * 0.22, 0.66, 0.16], [s * 0.52, 0.96, 0.06], [s * 0.78, 0.94, -0.04]], meruncing(0.026, 0.014), 18, 8), sec); nyala(T, K.head, ihBall(0.040, 12, 9), [s * 0.80, 0.935, -0.045]); });
    const hb = ihBin(); cincin(hb, g, [0, 0, 0], 0.50, 0.020, [PI / 2, 0, 0]); [0, 1, 2, 3, 4, 5].forEach((i) => { const a = i / 6 * PI * 2; hb.add(makePlusGeo(0.095, 0.03), i % 2 ? sec : busa, [cos(a) * 0.50, 0, sin(a) * 0.50], [0, -a + PI / 2, 0]); }); putar(T, hb, D.p(0, 2.42, -0.06), [0.20, 0, 0], 0.4);
    K.selesai(); b.into(T.body);
    soket(T, { kepala: [[0, 0.33, -0.06], [0, 1, -0.2], K.head, 0.9], bahu: [[0.16, 0.10, 0.10], [0.5, 0.6, 0.6], a1], pinggang: [D.p(0, 0.20, 0.265), [0, 0, 1]], kaki: [[0.62, 1.04, 0.42], [0.2, 1, 0.2], k1], punggung: [D.p(0, 1.10, -0.44), [0, 0, -1]], lengan: [[0.56, -0.12, 0.44], [0, -0.3, 1], a1, 0.9], optik: [[0.30, -0.14, 0.20], [1, -0.2, 0.7], K.head, 0.7], lutut: [[1.18, 0.82, 0.74], [0.7, 0.3, 0.7], k1], rel: [D.p(0, 0.66, -0.40), [0, 0, -1]], fusi: [D.p(0, 0.60, 0.245), [0, 0, 1]], mahkota: [D.p(0, 2.40, 0.44), [0, 0, 1]], energi: [[0.40, y0 + 0.22, -0.24], [0.6, 1, 0]], jangkar: [[0, 0.66, -0.06], [0, -1, 0.1], null, 1.4] });
  };

  // =========================================================================
  // 4. DOC-BOT B: belalang biola. Tinggi dan ramping seperti biola yang berdiri, sayap kristal jatuh seperti gaun
  // =========================================================================
  E.docbotB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, kel = docSolid(m, 0xf9d5df, 0.45), kaca = docGlass(m, 0xa5f3fc, 0x67e8f9, 0.5, 0.60), busa = docSolid(m, 0xffffff, 0.5); mataBaru(T, 0xf472b6);
    const D = sumbu([0, 2.02, 0], 0.03), S = H7([[-0.22, 0.16, 0.16, 0.16], [-0.06, 0.25, 0.22, 0.22], [0.12, 0.19, 0.18, 0.18], [0.60, 0.115, 0.115, 0.115], [1.06, 0.115, 0.115, 0.115], [1.30, 0.22, 0.18, 0.18], [1.46, 0.30, 0.20, 0.20], [1.60, 0.15, 0.13, 0.13]], 2.1);
    b.add(ihLoft(S, 24, 26), fr, D.o, D.r);
    // leher dada sepanjang dawai: sebelas ruas tipis berselang emas
    for (let i = 0; i < 11; i++) { const u0 = 1.95 + i * 0.285; b.add(ihPlate(S, { a: [-PI, PI], u: [u0, u0 + 0.235], t: 0.040, n: 18, k: 2, back: true }), i % 3 === 2 ? g : arm, D.o, D.r); }
    b.add(ihPlate(S, { a: [-1.2, 1.2], u: [0.35, 1.85], t: 0.050, n: 13, k: 5, round: 0.12, back: true }), arm, D.o, D.r); b.add(ihPlate(S, { a: [PI - 1.3, PI + 1.3], u: [0.35, 1.85], t: 0.050, n: 13, k: 5, round: 0.12, back: true }), kel, D.o, D.r);
    // bahu cakram biola
    [1, -1].forEach((s) => { const A = D.p(s * 0.14, 1.42, -0.02), M = arahkan([s * 0.97, 0.10, -0.10], [0, 1, 0.2]), lay = (geo, mat) => b.add(geo.applyMatrix4(M), mat, A), w = (t) => 0.27 * Math.pow(sin(PI * Math.min(0.995, 0.16 + t * 0.80)), 0.6); lay(lembar(0.58, (t) => w(t), (t) => -w(t), { th: 0.085, n: 18, k: 8, cekung: s * 0.04 }), arm); lay(lembar(0.44, (t) => w(t) * 0.66, (t) => -w(t) * 0.66, { th: 0.120, n: 14, k: 6, cekung: s * 0.04 }), g); });
    b.add(ihLens(0.150, 0.05), g, D.p(0, 1.42, 0.185), D.r); nyala(T, T.body, makePlusGeo(0.215, 0.06), D.p(0, 1.42, 0.235), D.r);
    // perut menggantung seperti badan biola: lebar, pinggang, lebar lagi
    const c = perut(b, [[0, 1.90, -0.06], [0, 1.44, -0.20], [0, 0.94, -0.30], [0, 0.44, -0.24], [0, 0.14, -0.04]], [[0.20, 0.17], [0.36, 0.24], [0.24, 0.18], [0.34, 0.22], [0.07, 0.06]], { n: 9, mat: (i) => (i % 2 ? kel : arm), bawah: kel, selaput: fr, garis: g }), ek = c.getPointAt(1); nyala(T, T.body, ihBall(0.080, 16, 12), [ek.x, ek.y, ek.z]);
    // empat kaki jangkung dengan cuping daun di lutut
    const kk = { dua: g, kaki: g, zirah: kel, cuping: kel, lebar: 0.13, yaw: 0.35, ...ramping };
    const k1 = kaki(T, [[0.20, 1.96, 0.10], [0.66, 1.30, 0.58], [0.74, 0.12, 0.66]], 1.30, kk), k2 = kaki(T, [[0.20, 1.92, -0.12], [0.84, 1.36, -0.50], [1.04, 0.12, -0.76]], 1.30, kk);
    // gaun: empat sayap kristal jatuh ke bawah, dua kecil melayang di bahu
    const wm = makeMedWingMat(m, true), wa = [[0, 0.05], [0.20, 0.22], [0.55, 0.42], [0.80, 0.40], [0.94, 0.25], [1, 0]], wb = [[0, -0.05], [0.20, -0.18], [0.55, -0.36], [0.80, -0.40], [0.94, -0.25], [1, 0]];
    [[-0.98, 2.16, 0.0], [-0.42, 1.96, 0.05]].forEach(([a, L, z], i) => sayap(T, { p: [0.20, 2.30 + i * 0.16, -0.24 - z], L, ...kipas(a, -0.30 - i * 0.10), atas: wa, bawah: wb, mat: wm, urat: g, r: 0.018, cekung: -0.10, lengkung: -0.12, amp: 0.05, cepat: 1.8, buka: 0.04, lintang: !i, bintik: [[0.80, 0.34, 0.075, kel, 0.05], [0.86, 0.62, 0.060, g, 0.05]] }));
    // lengan pemeluk tipis memegang cincin denyut, seperti memegang busur biola
    const E1 = [0.44, -0.30, 0.16], a1 = lengan(T, D.p(0.52, 1.40, 0.04), E1, [0.30, -0.42, 0.66], 1.10, { sarung: g, bahuMat: arm, bahuR: 0.9, atas: fr, ujung(q, s, W) { jari(q, s, W, 1.05, arm, fr); [0.30, 0.55, 0.80].forEach((t) => { const M = campur([s * E1[0], E1[1], E1[2]], W, t); q.add(ihBall(0.036, 12, 9), g, [M[0], M[1] - 0.085, M[2]]); }); } });
    lengan(T, D.p(0.20, 0.10, 0.14), [0.26, -0.14, 0.12], [0.12, -0.06, 0.46], 0.86, { bahu: false, sarung: g });
    { const q = ihBin(); cincin(q, g, [0, 0, 0], 0.34, 0.018, [0, 0, 0], 48); cincin(q, kaca, [0, 0, 0], 0.27, 0.028, [0, 0, 0], 40); const d = []; for (let i = 0; i <= 24; i++) { const x = -0.24 + i * 0.02, k = i - 12; d.push([x, Math.abs(k) < 5 ? [0.0, 0.05, -0.05, 0.13, -0.09, 0.03, 0, 0.02, 0][k + 4] || 0 : 0, 0]); } q.add(selang(d, () => 0.013, 40, 6), m.core); const gg = new THREE.Group(); q.into(gg); const p = new THREE.Group(); p.position.set(0, 2.86, 0.98); p.add(gg); melayang(T, p, 2.86, 0.03, 1.5); }
    const buku = createHoloHealthBook(m, 1.15); buku.rotation.set(-0.15, 0.35, 0); const bk = new THREE.Group(); bk.position.set(-1.02, 2.38, 0.72); bk.add(buku); melayang(T, bk, 2.38, 0.05, 1.4);
    const O = D.p(0, 1.92, 0.07); leher(T, D.p(0, 1.56, 0), [O[0], O[1] - 0.18, O[2] - 0.03], 0.070);
    const K = wajah(T, O, 0.05, H7([[-0.34, 0.07, 0.11, 0.09], [-0.24, 0.16, 0.24, 0.17], [-0.08, 0.29, 0.34, 0.27], [0.08, 0.37, 0.35, 0.31], [0.20, 0.34, 0.31, 0.30], [0.29, 0.20, 0.19, 0.21], [0.33, 0.06, 0.06, 0.07]], 2.1), { face: 0.88, dahi: arm }), h = K.h;
    mata(T, h, [0.350, 0.12, 0.05], 0.108, [0.58, 1.25, 0.95], 0.4, g);
    // mahkota daun: satu bilah tengah, dua pendamping
    h.add(selang([[0, 0.26, 0.10], [0, 0.56, 0.08], [0, 0.90, -0.08]], (t) => [0.085 * (1 - t) + 0.02 + 0.05 * sin(PI * t), 0.030 - 0.012 * t], 16, 12), arm); h.add(selang([[0, 0.30, 0.145], [0, 0.56, 0.115], [0, 0.80, -0.01]], meruncing(0.020, 0.010), 12, 7), g);
    [1, -1].forEach((s) => { ihBlade(h, kel, s, [0.13, 0.25, 0.02], 0.50, 0.085, 0.50, 0.26, { th: 0.045 }); h.add(selang([[s * 0.08, 0.27, 0.14], [s * 0.24, 0.58, 0.26], [s * 0.50, 0.74, 0.22]], meruncing(0.022, 0.012), 16, 8), g); nyala(T, K.head, ihBall(0.034, 12, 9), [s * 0.515, 0.742, 0.215]); });
    nyala(T, K.head, ihBall(0.050, 14, 10), [0, 0.935, -0.10]);
    // halo besar di belakang kepala: cincin kristal dengan delapan palang kecil
    { const q = ihBin(); cincin(q, g, [0, 0, 0], 0.78, 0.022); cincin(q, kaca, [0, 0, 0], 0.68, 0.045, null, 52); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; q.add(makePlusGeo(0.110, 0.035), i % 2 ? busa : g, [cos(a) * 0.78, sin(a) * 0.78, 0]); } putar(T, q, [0, O[1] + 0.10, O[2] - 0.46], null, 0.25, true); }
    K.selesai(); b.into(T.body);
    soket(T, { kepala: [[0, 0.335, -0.10], [0, 1, -0.5], K.head, 0.8], bahu: [[0.13, 0.10, 0.08], [0.5, 0.7, 0.5], a1, 0.85], pinggang: [D.p(0, -0.06, 0.235), [0, 0, 1], null, 0.9], kaki: [[0.42, 1.70, 0.36], [0.4, 0.5, 0.8], k1, 0.85], punggung: [D.p(0, 1.44, -0.22), [0, 0, -1]], lengan: [[0.39, -0.28, 0.42], [1, 0.5, 0], a1, 0.8], optik: [[0.26, -0.14, 0.17], [1, -0.2, 0.7], K.head, 0.65], lutut: [[0.74, 1.34, 0.64], [0.7, 0.3, 0.7], k1, 0.85], rel: [D.p(0, 0.82, -0.14), [0, 0, -1], null, 0.8], fusi: [D.p(0, 0.10, 0.20), [0, 0, 1], null, 0.9], mahkota: [[0, O[1] + 0.88, O[2] - 0.42], [0, 1, 0.3]], energi: [D.p(0.60, 1.56, -0.02), [0.2, 1, 0], null, 0.85], jangkar: [[0, 1.02, -0.52], [0, -0.1, -1], null, 1.2] });
  };

  // =========================================================================
  // 5. GEARBOX A: semut kura-kura. Bengkel yang berjalan: kota kecil bertingkat di punggung, empat kaki tiang
  // =========================================================================
  E.gearboxA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, g = m.gold, cu = gearCopper(m), dinding = docSolid(m, 0xf3dfb4, 0.7), jend = cahaya(m, 0xffd166, 0.9); T.sec = cu; mataBaru(T, 0xfbbf24);
    const y0 = 1.22, Z = H7([[-1.72, 0.22, 0.20, 0.20], [-1.52, 0.60, 0.34, 0.36], [-1.00, 0.82, 0.42, 0.46], [-0.40, 0.80, 0.42, 0.46], [0.10, 0.62, 0.38, 0.42], [0.42, 0.40, 0.32, 0.36], [0.56, 0.20, 0.2, 0.2]], 2.6), zo = [0, y0, 0], on = (geo, mat, sc) => b.add(ihLay(geo), mat, zo, [0, 0, 0], sc);
    on(ihLoft(Z, 28, 16), fr);
    // cangkang kura-kura: lempeng lebar berlapis di sisi
    for (let i = 0; i < 4; i++) [1, -1].forEach((s) => { const u0 = 0.55 + i * 1.12; on(ihPlate(Z, { a: [0.62, i ? 2.20 : 3.06], u: [(c) => u0 + 0.16 * sin(PI * c), (c) => u0 + 1.02 + 0.16 * sin(PI * c)], t: 0.075, n: 14, k: 5, round: 0.08, back: true }), i % 2 ? cu : arm, [s, 1, 1]); });
    on(ihPlate(Z, { a: [-0.62, 0.62], u: [0.6, 5.2], t: 0.060, n: 10, k: 12, round: 0.10, back: true }), tr);
    // kaki tiang: tebal di atas, bercincin, telapak lebar
    const kk = { dua: cu, kaki: cu, fk: 1.35, yaw: 0.25, piston: true, paha: [[0, 0.070], [0.2, 0.124, 0.134], [0.6, 0.116, 0.124], [1, 0.072]], betis: [[0, 0.064], [0.12, 0.100, 0.106], [0.5, 0.104, 0.110], [0.88, 0.086, 0.090], [1, 0.064]] };
    const k1 = kaki(T, [[0.56, 1.24, 0.22], [1.00, 1.08, 0.46], [1.02, 0.16, 0.44]], 1.66, kk), k2 = kaki(T, [[0.68, 1.20, -1.12], [1.16, 1.06, -1.22], [1.18, 0.16, -1.30]], 1.66, kk);
    // roda gigi penggerak di kedua sisi
    [1, -1].forEach((s) => { const q = ihBin(), gg = makeGearGeo(0.40, 0.325, 12, 0.085); gg.center(); q.add(gg, cu); q.add(ihBone([[0, 0.10], [0.5, 0.14], [1, 0.10]], [0, 0, -0.08], [0, 0, 0.09], 18, 4), g); q.add(ihBall(0.066, 14, 10), m.core, [0, 0, 0.085 * s]); putar(T, q, [s * 0.94, y0 + 0.10, -0.46], [0, PI / 2, 0], s * 0.8, true); });
    // kota di punggung: tiga teras, rumah, cerobong, derek, menara lampu
    const teras = (r, y, h, x, z) => { const k = [[-h, r * 0.90, r * 0.90, r * 0.90], [-h * 0.5, r * 0.98, r * 0.98, r * 0.98], [0, r, r, r], [h * 0.25, r * 0.97, r * 0.97, r * 0.97]]; b.add(ihLoft(k, 30, 4), cu, [x, y, z]); b.add(ihLoft([[h * 0.20, r * 0.94, r * 0.94, r * 0.94], [h * 0.34, r * 0.92, r * 0.92, r * 0.92]], 30, 1), dinding, [x, y, z]); cincin(b, g, [x, y + 0.13, z], r * 0.955, 0.012, [PI / 2, 0, 0], 40); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; b.add(ihBone([[0, 0.012], [1, 0.012]], [x + cos(a) * r * 0.955, y, z + sin(a) * r * 0.955], [x + cos(a) * r * 0.955, y + 0.13, z + sin(a) * r * 0.955], 6, 1), g); } };
    const zk = -0.66; teras(0.80, y0 + 0.56, 0.16, 0, zk); teras(0.50, y0 + 0.86, 0.16, 0.02, zk - 0.06); teras(0.27, y0 + 1.18, 0.14, 0.04, zk - 0.08);
    b.add(ihLoft([[0, 0.52, 0.52, 0.52], [0.30, 0.44, 0.44, 0.44]], 26, 2), dinding, [0.02, y0 + 0.56, zk - 0.06]); b.add(ihLoft([[0, 0.28, 0.28, 0.28], [0.32, 0.23, 0.23, 0.23]], 22, 2), dinding, [0.04, y0 + 0.86, zk - 0.08]);
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + 0.2; b.add(ihBall(0.052, 10, 8), jend, [0.02 + cos(a) * 0.485, y0 + 0.69, zk - 0.06 + sin(a) * 0.485], [0, 0, 0], [0.8, 1.2, 0.8]); } for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; b.add(ihBall(0.042, 10, 8), jend, [0.04 + cos(a) * 0.252, y0 + 1.00, zk - 0.08 + sin(a) * 0.252], [0, 0, 0], [0.8, 1.2, 0.8]); }
    const rumah = (x, y, z, w, h, ry, atap) => { const c = cos(ry), q = sin(ry), pt2 = (u, v, k) => [x + u * c + k * q, y + v, z - u * q + k * c]; b.add(ihLoft([[0, w * 0.5, w * 0.5, w * 0.5, 0, 0, 5], [h, w * 0.5, w * 0.5, w * 0.5, 0, 0, 5]], 20, 2), dinding, [x, y, z], [0, ry, 0]); b.add(ihLoft([[0, w * 0.64, w * 0.64, w * 0.64, 0, 0, 4], [0.03, w * 0.64, w * 0.64, w * 0.64, 0, 0, 4], [h * 0.62, w * 0.10, w * 0.10, w * 0.10, 0, 0, 2.5]], 20, 3), atap, [x, y + h, z], [0, ry, 0]); [1, -1].forEach((e) => b.add(new THREE.BoxGeometry(w * 0.30, h * 0.42, 0.02), jend, pt2(e * w * 0.20, h * 0.55, w * 0.495), [0, ry, 0])); };
    rumah(-0.60, y0 + 0.60, zk + 0.26, 0.24, 0.20, -0.5, arm); rumah(0.60, y0 + 0.60, zk + 0.30, 0.26, 0.22, 0.5, arm); rumah(0.64, y0 + 0.60, zk - 0.34, 0.22, 0.26, 2.0, cu); rumah(-0.62, y0 + 0.60, zk - 0.36, 0.25, 0.20, -2.1, arm); rumah(-0.28, y0 + 0.90, zk + 0.20, 0.19, 0.19, -0.4, arm); rumah(0.34, y0 + 0.90, zk + 0.14, 0.18, 0.20, 0.6, cu);
    [[-0.34, 0.90, -0.34, 0.62], [-0.20, 0.90, -0.44, 0.48]].forEach(([x, y, z, h]) => { const A = [x, y0 + y, zk + z + 0.06], B = [x, y0 + y + h, zk + z + 0.06]; b.add(ihBone([[0, 0.062], [0.8, 0.052], [1, 0.052]], A, B, 14, 3), cu); b.add(ihBone([[0, 0.060], [0.5, 0.076], [1, 0.060]], campur(A, B, 0.80), campur(A, B, 0.96), 16, 3), g); nyala(T, T.body, ihBall(0.038, 10, 8), [B[0], B[1] + 0.01, B[2]]); });
    { const A = [0.04, y0 + 1.18, zk - 0.08], B = [0.04, y0 + 1.94, zk - 0.08]; b.add(ihBone([[0, 0.060], [0.9, 0.040], [1, 0.040]], A, B, 12, 4), arm); [0.25, 0.5, 0.75].forEach((t) => b.add(ihBone([[0, 0.05], [0.5, 0.066], [1, 0.05]], campur(A, B, t), campur(A, B, t + 0.07), 14, 2), g)); const dr = new THREE.Group(), q = ihBin(); dr.position.set(...B); q.add(ihBone([[0, 0.055], [0.3, 0.048], [1, 0.030]], [-0.22, 0.02, 0], [0.74, 0.10, 0], 10, 4), cu); q.add(ihBall(0.080, 14, 10), fr, [-0.24, 0.0, 0]); q.add(ihBall(0.060, 12, 9), g, [0, 0.03, 0]); q.add(ihBone([[0, 0.010], [1, 0.010]], [0.68, 0.09, 0], [0.68, -0.24, 0], 6, 1), fr); q.add(selang([[0.68, -0.24, 0], [0.74, -0.31, 0], [0.68, -0.37, 0], [0.62, -0.33, 0]], () => 0.018, 10, 7), g); q.add(selang([[-0.20, 0.06, 0], [0.04, 0.24, 0], [0.66, 0.11, 0]], () => 0.009, 14, 6), g); q.into(dr); T.body.add(dr); rig.spinners.push({ mesh: dr, dir: 0.22, zSpin: false }); nyala(T, T.body, ihBall(0.058, 14, 10), [B[0], B[1] + 0.10, B[2]]); }
    // badan depan tegak dan berbahu lebar
    const D = sumbu([0, y0 + 0.14, 0.36], 0.05), S = H7([[-0.20, 0.30, 0.28, 0.28], [0.06, 0.42, 0.36, 0.36], [0.34, 0.52, 0.40, 0.42], [0.68, 0.72, 0.44, 0.46], [0.94, 0.72, 0.40, 0.44], [1.12, 0.44, 0.30, 0.34], [1.20, 0.22, 0.2, 0.2]], 2.9);
    dada(T, D, S, { pecs: [2.4, 4.4], naik: 0.15, dada: arm, sabuk: cu, sabuk2: arm, tulang: cu, sisi: cu, t: 0.075 });
    b.add(ihLens(0.285, 0.065), fr, D.p(0, 0.66, 0.405), D.r); { const gg = makeGearGeo(0.290, 0.235, 10, 0.06); gg.center(); const q = ihBin(); q.add(gg, cu); putar(T, q, D.p(0, 0.66, 0.490), D.r, 0.5, true); nyala(T, T.body, ihLens(0.135, 0.065), D.p(0, 0.66, 0.475), D.r); cincin(b, g, D.p(0, 0.66, 0.535), 0.150, 0.018, D.r, 32); }
    // lengan tembaga besar: kanan bor spiral, kiri membawa peta
    const la = { sarung: g, shell: cu, bahuMat: arm, bahuR: 1.08, bawah: [[0, 0.056], [0.16, 0.104, 0.112], [0.5, 0.118, 0.128], [0.88, 0.096, 0.104], [1, 0.062]] };
    const a1 = lengan(T, D.p(0.82, 0.78, 0.06), [0.36, -0.44, 0.10], [0.40, -0.66, 0.66], 1.74, { ...la, satu: 1, ujung(q, s, W) { const d = new THREE.Vector3(W[0] - 0.36, W[1] + 0.44, W[2] - 0.10).normalize(), at2 = (v) => [W[0] + d.x * v, W[1] + d.y * v, W[2] + d.z * v]; q.add(ihBone([[0, 0.12], [0.3, 0.205], [0.75, 0.215], [1, 0.170]], at2(-0.05), at2(0.20), 22, 5), arm); q.add(ihBone([[0, 0.200], [0.5, 0.228], [1, 0.200]], at2(0.13), at2(0.21), 24, 3), g); } })[0];
    { const aa = new THREE.Vector3(0.04, -0.22, 0.56).normalize(), W = [0.40, -0.66, 0.66], A = [W[0] + aa.x * 0.20, W[1] + aa.y * 0.20, W[2] + aa.z * 0.20], p = new THREE.Group(), sp = new THREE.Group(), q = ihBin(); p.position.set(...A); p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), aa);
      q.add(ihLoft([[-0.02, 0.165, 0.165, 0.165], [0.10, 0.160, 0.160, 0.160], [0.36, 0.105, 0.105, 0.105], [0.56, 0.056, 0.056, 0.056], [0.62, 0.030, 0.030, 0.030]], 20, 8), cu); const ul = []; for (let i = 0; i <= 30; i++) { const t = i / 30, w = t * PI * 6, r = 0.172 * (1 - t) + 0.045 * t; ul.push([cos(w) * r, 0.03 + t * 0.55, sin(w) * r]); } q.add(selang(ul, (t) => 0.026 - 0.010 * t, 46, 7), g); q.add(ihBall(0.045, 12, 9), m.core, [0, 0.615, 0]); q.into(sp); p.add(sp); a1.add(p); rig.spinners.push({ mesh: sp, dir: 1.1, zSpin: false }); }
    const a2 = lengan(T, D.p(0.82, 0.78, 0.06), [0.40, -0.42, 0.06], [0.36, -0.44, 0.68], 1.74, { ...la, satu: -1, tk: 1.0 })[0];
    const peta = createHoloBlueprint(m, 0.86, 0xfcd34d, 0xf59e0b), pp = new THREE.Group(); peta.rotation.x = 0.25; pp.position.set(-1.20, 2.02, 1.30); pp.add(peta); melayang(T, pp, 2.02, 0.05, 1.3);
    // kepala cakram semut kura-kura dengan helm mandor
    const O = D.p(0, 1.52, 0.18); leher(T, D.p(0, 1.14, 0.02), [O[0], O[1] - 0.16, O[2] - 0.05], 0.170);
    const K = wajah(T, O, 0, H7([[-0.33, 0.20, 0.26, 0.20], [-0.25, 0.38, 0.38, 0.32], [-0.08, 0.50, 0.42, 0.38], [0.08, 0.53, 0.42, 0.40], [0.20, 0.48, 0.37, 0.38], [0.28, 0.32, 0.26, 0.28], [0.32, 0.10, 0.09, 0.1]], 2.8), { rim: cu, face: 1.06, dahi: cu, w: 0.86 }), h = K.h;
    { const HH = H7([[0.10, 0.60, 0.50, 0.50], [0.15, 0.59, 0.49, 0.49], [0.24, 0.52, 0.43, 0.43], [0.40, 0.42, 0.36, 0.36], [0.52, 0.24, 0.20, 0.2], [0.56, 0.08, 0.07, 0.07]], 2.3); h.add(ihLoft(HH, 30, 12), cu); [-0.5, 0, 0.5].forEach((a) => h.add(ihPlate(HH, { a: [a - 0.10, a + 0.10], u: [1.6, 4.6], t: 0.070, n: 3, k: 8, round: 0.2, back: true }), arm)); h.add(ihPlate(HH, { a: [-PI, PI], u: [0.15, 0.95], t: 0.040, n: 28, k: 2, back: true }), g); h.add(ihBone([[0, 0.085], [0.6, 0.105], [1, 0.094]], [0, 0.34, 0.36], [0, 0.36, 0.50], 20, 4), fr); nyala(T, K.head, ihLens(0.082, 0.05), [0, 0.362, 0.49], [-0.1, 0, 0]); }
    mata(T, h, [0.505, 0.0, 0.10], 0.095, [0.55, 1.05, 1.0], 0.45, cu);
    [1, -1].forEach((s) => { h.add(ihBone([[0, 0.060], [0.5, 0.075], [1, 0.050]], [s * 0.24, -0.27, 0.26], [s * 0.12, -0.33, 0.46], 14, 5), cu); h.add(selang([[s * 0.38, 0.30, 0.22], [s * 0.62, 0.60, 0.30], [s * 0.74, 0.74, 0.16], [s * 0.90, 0.72, 0.16]], meruncing(0.036, 0.022), 16, 9), arm); h.add(ihBall(0.048, 12, 9), g, [s * 0.66, 0.655, 0.255]); nyala(T, K.head, ihBall(0.046, 12, 9), [s * 0.915, 0.718, 0.16]); });
    // halo roda gigi di belakang kepala
    { const q = ihBin(), bd = new THREE.Shape(), n = 96; for (let i = 0; i < n; i++) { const a = i / n * PI * 2, r = (i % 4 === 1 || i % 4 === 2) ? 0.88 : 0.80; if (i) bd.lineTo(cos(a) * r, sin(a) * r); else bd.moveTo(cos(a) * r, sin(a) * r); } bd.closePath(); const lb = new THREE.Path(); lb.absarc(0, 0, 0.70, 0, PI * 2, true); bd.holes.push(lb); const hg = makeBeveledExtrude(bd, 0.045, 0.012, 0.012, 12); hg.center(); q.add(hg, g); cincin(q, m.core, [0, 0, 0.035], 0.745, 0.012, null, 48); putar(T, q, [0, O[1] + 0.16, O[2] - 0.42], null, 0.18, true); }
    K.selesai(); b.into(T.body);
    soket(T, { kepala: [[0, 0.57, 0], [0, 1, 0], K.head], bahu: [[0.20, 0.14, 0.14], [0.5, 0.6, 0.6], [a1, a2], 1.1], pinggang: [D.p(0, 0.04, 0.37), [0, 0, 1]], kaki: [[0.80, 1.34, 0.44], [0.4, 0.7, 0.5], k1, 1.1], punggung: [[0, y0 + 0.62, 0.12], [0, 1, 0.2]], lengan: [[0.50, -0.42, 0.40], [1, 0.5, 0], [a1, a2], 1.1], optik: [[0.36, 0.29, 0.30], [0.6, 0.5, 0.7], K.head, 0.8], lutut: [[1.16, 1.12, 0.58], [0.9, 0.3, 0.4], k1, 1.1], rel: [[0, y0 + 0.74, -1.34], [0, 0.6, -1]], fusi: [D.p(0, 0.32, 0.43), [0, 0, 1]], mahkota: [[0, O[1] + 1.06, O[2] - 0.40], [0, 1, 0.3], null, 1.1], energi: [[0.86, y0 + 0.16, -0.94], [1, 0.3, 0], null, 1.1], jangkar: [[0, y0 + 0.02, -1.74], [0, 0, -1], null, 1.5] });
  };

  // =========================================================================
  // 6. GEARBOX B: semut akrobat penjaga madu. Perutnya melengkung lewat atas kepala dan menjadi lampu madu
  // =========================================================================
  E.gearboxB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, cu = gearCopper(m), madu = cahaya(m, 0xe98a10, 0.34), kaca = kacaBola(m, 0xffd58a, 0xffa93a, 0.45, 0.40); mataBaru(T, 0x2dd4bf);
    const D = sumbu([0, 1.86, 0.06], 0.10), S = H7([[-0.16, 0.16, 0.15, 0.15], [0.00, 0.23, 0.19, 0.20], [0.22, 0.22, 0.19, 0.20], [0.50, 0.36, 0.27, 0.28], [0.74, 0.42, 0.27, 0.29], [0.90, 0.28, 0.21, 0.22], [1.00, 0.13, 0.13, 0.13]], 2.3);
    dada(T, D, S, { pecs: [2.5, 4.8], dada: arm, sabuk: cu, sabuk2: arm, tulang: sec, sisi: cu });
    { const gg = makeGearGeo(0.185, 0.145, 9, 0.05); gg.center(); const q = ihBin(); q.add(gg, cu); b.add(ihLens(0.190, 0.045), fr, D.p(0, 0.58, 0.262), D.r); putar(T, q, D.p(0, 0.58, 0.320), D.r, 0.5, true); nyala(T, T.body, ihLens(0.085, 0.055), D.p(0, 0.58, 0.315), D.r); }
    // pinggang dua simpul, lalu perut melengkung melewati kepala
    const A0 = [0, 1.78, -0.10]; [[0, 1.80, -0.28, 0.120], [0, 1.90, -0.50, 0.135]].forEach(([x, y, z, r]) => { b.add(ihBall(r, 18, 12), arm, [x, y, z]); cincin(b, g, [x, y, z], r * 0.98, 0.016, [0.2, 0, 0], 28); }); b.add(selang([A0, [0, 1.80, -0.28], [0, 1.90, -0.50], [0, 2.06, -0.70]], () => 0.060, 12, 10), fr);
    const jl = [[0, 2.02, -0.66], [0, 2.50, -1.16], [0, 3.20, -1.34], [0, 3.90, -1.04], [0, 4.28, -0.50]];
    perut(b, jl, [[0.14, 0.14], [0.30, 0.26], [0.34, 0.29], [0.30, 0.27], [0.24, 0.23]], { n: 9, mat: (i) => (i % 3 === 1 ? cu : arm), bawah: sec, selaput: fr, t: 0.034, garis: g });
    // lampu madu: bola kaca berisi madu, pelat perut jadi sisik di atasnya
    const L = [0, 4.06, 0.14], R = 0.60; b.add(new THREE.SphereGeometry(R, 32, 22), kaca, L); b.add(new THREE.SphereGeometry(R * 0.80, 26, 18), madu, [L[0], L[1] - 0.05, L[2]], [0, 0, 0], [1, 0.94, 1]); const SL = []; for (let i = 0; i <= 8; i++) { const a = -PI / 2 + i / 8 * PI, r = Math.max(0.02, cos(a) * R * 1.02); SL.push([sin(a) * R * 1.02, r, r, r, 0, 0, 2]); }
    const miring = [-0.62, 0, 0]; b.add(ihPlate(SL, { a: [-PI, PI], u: [6.3, 7.9], t: 0.050, n: 26, k: 5, back: true }), arm, L, miring); [0, 1, 2, 3, 4, 5].forEach((i) => b.add(ihPlate(SL, { a: [i * PI / 3 - 0.26, i * PI / 3 + 0.26], u: [(c) => 3.6 + 0.7 * Math.pow(Math.abs(c * 2 - 1), 2), 5.9], t: 0.036, n: 7, k: 6, round: 0.12, back: true }), i % 2 ? cu : arm, L, miring)); cincin(b, g, [L[0], L[1] + 0.30, L[2] - 0.20], 0.50, 0.022, [PI / 2 - 0.62, 0, 0], 44);
    b.add(ihBone([[0, 0.05], [0.4, 0.085], [1, 0.03]], [0, L[1] - R * 0.98, L[2] + 0.02], [0, L[1] - R * 1.16, L[2] + 0.02], 14, 4), g); nyala(T, T.body, ihBall(0.046, 12, 9), [0, L[1] - R * 1.18, L[2] + 0.02]);
    // dua kaki penari, tumit tinggi
    P.pinggul(T, 0.17, 1.78, 0.04, 0.130, cu);
    const k1 = kaki(T, [[0.17, 1.76, 0.04], [0.36, 1.12, 0.40], [0.30, 0.52, -0.02], [0.34, 0.13, 0.18]], 1.34, { dua: cu, kaki: cu, zirah: g, yaw: 0.20, ...ramping, paha: [[0, 0.044], [0.22, 0.086, 0.096], [0.55, 0.066, 0.074], [1, 0.038]] });
    // empat lengan: atas membawa bor dan peta, bawah memainkan roda gigi
    const la = { sarung: cu, shell: cu, bahuMat: arm, tk: 0.96 };
    const a1 = lengan(T, D.p(0.46, 0.72, 0.03), [0.34, -0.22, 0.06], [0.50, 0.12, 0.44], 1.18, { ...la, satu: 1, ujung(q, s, W) { jari(q, s, W, 1.08, sec, fr); } })[0], a2 = lengan(T, D.p(0.46, 0.72, 0.03), [0.32, -0.30, 0.06], [0.46, -0.16, 0.50], 1.18, { ...la, satu: -1, ujung(q, s, W) { jari(q, s, W, 1.08, sec, fr); } })[0];
    { const p = new THREE.Group(), sp = new THREE.Group(), q = ihBin(); p.position.set(0.48, 0.16, 0.60); q.add(ihLoft([[-0.10, 0.060, 0.060, 0.060], [-0.02, 0.120, 0.120, 0.120], [0.06, 0.120, 0.120, 0.120], [0.26, 0.078, 0.078, 0.078], [0.42, 0.036, 0.036, 0.036], [0.46, 0.018, 0.018, 0.018]], 18, 8), cu); const ul = []; for (let i = 0; i <= 24; i++) { const t = i / 24, w = t * PI * 5, r = 0.126 * (1 - t) + 0.030 * t; ul.push([cos(w) * r, 0.04 + t * 0.38, sin(w) * r]); } q.add(selang(ul, (t) => 0.020 - 0.008 * t, 36, 7), g); q.add(ihBall(0.030, 10, 8), m.core, [0, 0.465, 0]); q.into(sp); p.add(sp); a1.add(p); rig.spinners.push({ mesh: sp, dir: 1.1, zSpin: false }); }
    const peta = createHoloBlueprint(m, 0.70, 0x5eead4, 0x14b8a6), pp = new THREE.Group(); peta.rotation.x = 0.25; pp.position.set(-1.02, 2.66, 0.80); pp.add(peta); melayang(T, pp, 2.66, 0.05, 1.4);
    lengan(T, D.p(0.24, 0.26, 0.12), [0.26, -0.16, 0.10], [0.10, -0.06, 0.44], 0.84, { bahu: false, sarung: g, shell: cu });
    [[0.0, 2.02, 0.74, 0.15, 10, 1], [0.235, 2.10, 0.74, 0.11, 8, -1.36]].forEach(([x, y, z, r, n, d], i) => { const gg = makeGearGeo(r, r * 0.80, n, 0.035); gg.center(); const q = ihBin(); q.add(gg, i ? cu : g); q.add(ihBall(r * 0.26, 10, 8), m.core); putar(T, q, [x, y, z], null, d * 0.5, true); });
    // empat sayap ratu terlipat ke belakang seperti jas panjang
    const wm = m.wing, wa = [[0, 0.04], [0.25, 0.14], [0.7, 0.19], [0.92, 0.12], [1, 0]], wb = [[0, -0.04], [0.25, -0.13], [0.7, -0.19], [0.92, -0.12], [1, 0]];
    [[-0.70, 1.56], [-0.28, 1.40]].forEach(([a, l], i) => sayap(T, { p: [0.20, D.p(0, 0.66 + i * 0.10, -0.26)[1], D.p(0, 0.66, -0.26)[2]], L: l, ...kipas(a, -0.50), atas: wa, bawah: wb, mat: wm, urat: cu, r: 0.015, cekung: -0.05, amp: 0.07, cepat: 3, buka: 0.04 }));
    const O = D.p(0, 1.34, 0.12); leher(T, D.p(0, 0.94, 0), [O[0], O[1] - 0.18, O[2] - 0.04], 0.088);
    const K = wajah(T, O, 0.02, H7([[-0.34, 0.12, 0.18, 0.13], [-0.25, 0.25, 0.30, 0.22], [-0.08, 0.35, 0.37, 0.32], [0.08, 0.38, 0.37, 0.36], [0.20, 0.34, 0.33, 0.35], [0.29, 0.22, 0.21, 0.25], [0.33, 0.07, 0.07, 0.08]], 2.3), { rim: cu, face: 0.93, dahi: cu }), h = K.h;
    mata(T, h, [0.355, 0.06, 0.06], 0.090, [0.58, 1.15, 1.0], 0.4, cu);
    h.add(ihPlate(H7([[0.17, 0.41, 0.40, 0.40], [0.27, 0.36, 0.34, 0.36], [0.33, 0.28, 0.26, 0.28]]), { a: [-PI, PI], u: [0.1, 1.0], t: 0.050, n: 28, k: 2, back: true }), g);
    [1, -1].forEach((s) => { h.add(selang([[s * 0.16, 0.26, 0.22], [s * 0.34, 0.46, 0.34], [s * 0.50, 0.38, 0.52], [s * 0.60, 0.24, 0.60]], meruncing(0.026, 0.016), 16, 8), arm); h.add(ihBall(0.036, 12, 9), g, [s * 0.40, 0.455, 0.40]); nyala(T, K.head, ihBall(0.036, 12, 9), [s * 0.61, 0.225, 0.605]); h.add(ihBone([[0, 0.040], [0.5, 0.052], [1, 0.032]], [s * 0.15, -0.28, 0.22], [s * 0.07, -0.33, 0.36], 12, 4), cu); });
    K.selesai(); b.into(T.body);
    rig.keluar = { arah: [0, 0.35, 1], atap: 3.42 };
    soket(T, { kepala: [[0, 0.335, 0.02], [0, 1, 0.1], K.head, 0.9], bahu: [[0.15, 0.10, 0.10], [0.5, 0.6, 0.6], [a1, a2], 0.9], pinggang: [D.p(0, 0.02, 0.225), [0, 0, 1], null, 0.9], kaki: [[0.28, 1.60, 0.30], [0.5, 0.2, 0.9], k1, 0.85], punggung: [D.p(0, 0.66, -0.34), [0, 0.1, -1]], lengan: [[0.46, -0.12, 0.28], [1, -0.4, 0], [a1, a2], 0.8], optik: [[0.32, 0.20, 0.24], [0.8, 0.3, 0.6], K.head, 0.65], lutut: [[0.42, 1.14, 0.48], [0.7, 0.1, 0.7], k1, 0.85], rel: [D.p(0, 0.26, -0.24), [0, 0, -1], null, 0.9], fusi: [D.p(0, 0.30, 0.235), [0, 0, 1], null, 0.85], mahkota: [[0, L[1] + 0.60, L[2] + 0.06], [0, 1, 0.1], null, 1.1], energi: [[0.36, 3.20, -1.34], [1, 0, 0]], jangkar: [[0, 2.62, -1.52], [0, -0.4, -1], null, 1.3] });
  };

  // =========================================================================
  // 7. MELODY A: tonggeret dan wereng pohon. Tubuhnya lonceng bergaun, sayapnya dua piringan suara, mahkotanya ranting bola nada
  // =========================================================================
  // Piringan suara: cincin sepusat seperti alur piringan hitam, tembus cahaya di sela
  const piring = (T, q, M, r, n, A, B) => {
    const put2 = (geo, mat) => q.add(geo.applyMatrix4(M), mat), k = docGlass(T.m, 0xfcd9a0, 0xf59e0b, 0.5, 0.46);
    put2(new THREE.CylinderGeometry(r * 0.98, r * 0.98, 0.020, ihFokus(56, 30)).rotateX(PI / 2), k); put2(new THREE.TorusGeometry(r, r * 0.042, 8, ihFokus(56, 28)), T.m.gold);
    for (let i = 1; i < n; i++) { const x = r * (0.22 + 0.76 * i / n); put2(new THREE.TorusGeometry(x, r * 0.020, 5, ihFokus(44, 24)).scale(1, 1, 1.6), i % 2 ? A : B); }
    put2(ihLens(r * 0.20, 0.075), T.m.gold); const d = ihLens(r * 0.20, 0.075); d.rotateY(PI); put2(d, T.m.gold); put2(ihLens(r * 0.125, 0.105), T.m.core); const e = ihLens(r * 0.125, 0.105); e.rotateY(PI); put2(e, T.m.core);
  };
  const sayapPiring = (T, p, arah, r, n, A, B, o) => [1, -1].forEach((s) => {
    const g = new THREE.Group(), q = ihBin(), L = r + (o.jarak || 0.18), d = new THREE.Vector3(s * arah[0], arah[1], arah[2]).normalize(), c = d.clone().multiplyScalar(L); g.position.set(s * p[0], p[1], p[2]);
    const M = new THREE.Matrix4().compose(c, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s * (o.putar || -0.22), 0)), new THREE.Vector3(1, 1, 1)); piring(T, q, M, r, n, A, B);
    q.add(ihBone([[0, 0.060], [0.4, 0.048], [1, 0.040]], [0, 0, 0], [c.x - d.x * r * 0.96, c.y - d.y * r * 0.96, c.z], 12, 4), T.m.gold); q.add(ihBall(0.085, 14, 10), T.fr); q.into(g); T.body.add(g); T.rig.wings.push({ mesh: g, side: s, baseRot: 0, amp: o.amp || 0.06, speed: o.cepat || 2.4 });
  });
  E.melodyA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, g = m.gold, kay = docSolid(m, 0x7a4320, 0.55), krem = docSolid(m, 0xfff1dc, 0.6), sutra = m.silkCloak, amb = docSolid(m, 0xc97b2c, 0.45); T.sec = amb; mataBaru(T, 0xf59e0b);
    // lonceng: dinding rusuk seperti timbal tonggeret, tiga bibir bergelombang
    const B = H7([[0.34, 1.16, 1.06, 1.14], [0.42, 1.14, 1.04, 1.12], [0.72, 0.94, 0.86, 0.94], [1.10, 0.72, 0.64, 0.72], [1.48, 0.55, 0.47, 0.54], [1.82, 0.44, 0.36, 0.42], [2.00, 0.30, 0.25, 0.29]], 2.0);
    b.add(ihLoft(B, 40, 18), fr); b.add(ihLoft([[0.30, 1.08, 0.98, 1.06], [0.36, 1.15, 1.05, 1.13], [0.50, 1.10, 1.00, 1.08]], 40, 3), g);
    // jubah kiri dan kanan jadi part kaki: dua belah lonceng yang bisa dilepas
    [1, -1].forEach((s) => { const q = ihBin(), SC = [s, 1, 1], n = 7; for (let i = 0; i < n; i++) { const a0 = 0.10 + i * (PI - 0.20) / n, a1 = a0 + (PI - 0.20) / n - 0.045; q.add(ihPlate(B, { a: [a0, a1], u: [(c) => 0.22 + 0.35 * Math.pow(Math.abs(c * 2 - 1), 2), 3.60], t: 0.085, n: 5, k: 9, round: 0.06, back: true }), i % 2 ? arm : krem, [0, 0, 0], [0, 0, 0], SC); q.add(ihPlate(B, { a: [a0 + 0.14, a1 - 0.14], u: [0.75, 3.3], t: 0.125, n: 3, k: 9, round: 0.3, back: true }), i % 2 ? amb : g, [0, 0, 0], [0, 0, 0], SC); }
      q.add(ihPlate(B, { a: [0.04, PI - 0.04], u: [(c) => 3.48 + 0.10 * Math.abs(sin(c * PI * 7)), (c) => 3.76 + 0.10 * Math.abs(sin(c * PI * 7))], t: 0.120, n: 44, k: 1, back: true }), g, [0, 0, 0], [0, 0, 0], SC); const isi = ihHipGroup(T.body, [s * 0.40, 1.50, 0]); q.into(isi); (T.kk = T.kk || []).push(isi); });
    b.add(ihPlate(B, { a: [-PI, PI], u: [(c) => 3.80 + 0.13 * Math.abs(sin(c * PI * 10)), 5.4], t: 0.085, n: 50, k: 4, back: true }), arm); b.add(ihPlate(B, { a: [-PI, PI], u: [(c) => 3.74 + 0.13 * Math.abs(sin(c * PI * 10)), (c) => 3.88 + 0.13 * Math.abs(sin(c * PI * 10))], t: 0.112, n: 50, k: 1, back: true }), krem);
    // jubah sutra tipis yang melayang di atas lonceng
    const J = H7([[0.62, 1.34, 1.22, 1.44], [1.00, 1.10, 1.00, 1.20], [1.50, 0.82, 0.72, 0.94], [2.05, 0.62, 0.46, 0.64], [2.42, 0.54, 0.34, 0.48]], 2.0); [0, 1, 2, 3, 4].forEach((i) => { const a0 = 1.20 + i * (PI * 2 - 2.40) / 5; b.add(ihPlate(J, { a: [a0, a0 + (PI * 2 - 2.40) / 5 - 0.03], u: [(c) => 0.06 + 0.40 * Math.pow(Math.abs(c * 2 - 1), 1.6), 3.9], t: 0.020, n: 10, k: 12, round: 0.02, back: true }), sutra); });
    // bandul lonceng yang menyala
    { const q = new THREE.Group(), w = ihBin(); w.add(ihBone([[0, 0.03], [1, 0.03]], [0, 0.30, 0], [0, 0, 0], 8, 1), g); cincin(w, g, [0, -0.06, 0], 0.17, 0.02, [PI / 2, 0, 0], 32); w.into(q); nyala(T, q, ihBall(0.155, 22, 16), [0, -0.06, 0]); q.position.set(0, 0.26, 0); melayang(T, q, 0.26, 0.03, 2.0); }
    const D = sumbu([0, 1.86, 0], 0.04), S = H7([[-0.06, 0.34, 0.28, 0.32], [0.16, 0.40, 0.32, 0.36], [0.44, 0.58, 0.38, 0.42], [0.70, 0.64, 0.38, 0.42], [0.88, 0.44, 0.29, 0.33], [0.98, 0.20, 0.18, 0.20]], 2.3);
    dada(T, D, S, { pecs: [1.9, 4.2], rusuk: 2, naik: 0.25, dada: arm, sabuk: krem, sabuk2: g, tulang: g, sisi: kay });
    b.add(ihLens(0.235, 0.06), kay, D.p(0, 0.56, 0.345), D.r); [0.215, 0.160, 0.110].forEach((r, i) => cincin(b, i % 2 ? krem : g, D.p(0, 0.56, 0.405), r, 0.018, D.r, 36)); nyala(T, T.body, ihLens(0.075, 0.06), D.p(0, 0.56, 0.385), D.r);
    // kerah kipas
    b.add(ihPlate(H7([[0.80, 0.62, 0.40, 0.46], [0.96, 0.66, 0.46, 0.50], [1.20, 0.80, 0.56, 0.62]]), { a: [1.0, PI * 2 - 1.0], u: [0.1, (c) => 1.55 + 0.28 * Math.abs(sin(c * PI * 9))], t: 0.045, n: 54, k: 3, back: true }), krem, D.o, D.r); b.add(ihPlate(H7([[0.80, 0.62, 0.40, 0.46], [0.96, 0.66, 0.46, 0.50], [1.20, 0.80, 0.56, 0.62]]), { a: [1.0, PI * 2 - 1.0], u: [(c) => 1.48 + 0.28 * Math.abs(sin(c * PI * 9)), (c) => 1.62 + 0.28 * Math.abs(sin(c * PI * 9))], t: 0.070, n: 54, k: 1, back: true }), g, D.o, D.r);
    sayapPiring(T, [0.40, D.p(0, 0.70, 0)[1], -0.44], [0.93, 0.34, 0], 0.98, 9, arm, kay, { putar: -0.16, amp: 0.05 }); sayapPiring(T, [0.36, D.p(0, 0.34, 0)[1], -0.48], [0.90, -0.42, 0], 0.60, 6, amb, krem, { putar: -0.20, amp: 0.08, cepat: 2.9 });
    // tangan dirigen
    const tongkat = (q, s, W) => { const A = [W[0] - s * 0.02, W[1] - 0.06, W[2] + 0.10], Bt = [W[0] + s * 0.16, W[1] + 0.48, W[2] + 0.42]; q.add(ihBone([[0, 0.034], [0.15, 0.040], [0.3, 0.020], [1, 0.013]], A, Bt, 10, 6), krem); q.add(ihBall(0.036, 12, 9), T.m.core, Bt); };
    const a1 = lengan(T, D.p(0.68, 0.64, 0.04), [0.30, -0.34, 0.12], [0.30, -0.12, 0.60], 1.38, { satu: 1, sarung: g, bahuMat: arm, ujung(q, s, W) { jari(q, s, W, 1.24, krem, fr); tongkat(q, s, W); } })[0], a2 = lengan(T, D.p(0.68, 0.64, 0.04), [0.32, -0.38, 0.08], [0.44, -0.42, 0.56], 1.38, { satu: -1, sarung: g, bahuMat: arm, ujung(q, s, W) { jari(q, s, W, 1.24, krem, fr); } })[0];
    const O = D.p(0, 1.30, 0.14); leher(T, D.p(0, 0.94, 0), [O[0], O[1] - 0.16, O[2] - 0.05], 0.130);
    const K = wajah(T, O, 0, H7([[-0.31, 0.18, 0.24, 0.18], [-0.23, 0.33, 0.36, 0.28], [-0.08, 0.43, 0.41, 0.36], [0.07, 0.47, 0.41, 0.40], [0.19, 0.43, 0.37, 0.39], [0.28, 0.28, 0.25, 0.29], [0.32, 0.09, 0.08, 0.1]], 2.3), { face: 0.98, dahi: krem }), h = K.h;
    mata(T, h, [0.465, 0.03, 0.05], 0.140, [0.72, 1.0, 1.0], 0.4, g); [-0.13, 0, 0.13].forEach((x, i) => nyala(T, K.head, ihBall(0.030, 10, 8), [x, 0.235 - Math.abs(x) * 0.15, 0.352 - Math.abs(x) * 0.1]));
    // mahkota wereng pohon: satu batang, lima bola nada, cincin cakram suara
    const P0 = [0, 0.30, -0.06], P1 = [P0[0], P0[1] + 0.52, P0[2] - 0.12]; h.add(selang([P0, [P0[0], P0[1] + 0.26, P0[2] - 0.10], P1], meruncing(0.066, 0.048), 12, 12), kay); h.add(ihBall(0.085, 16, 12), g, P1);
    [[0, 0.36, 0.02, 0.205], [0.60, 0.10, 0.22, 0.170], [-0.60, 0.10, 0.22, 0.170], [0.44, 0.14, -0.48, 0.155], [-0.44, 0.14, -0.48, 0.155]].forEach(([x, y, z, r], i) => { const C = [P1[0] + x, P1[1] + y, P1[2] + z]; h.add(selang([P1, [P1[0] + x * 0.5, P1[1] + y * 0.5 + 0.10, P1[2] + z * 0.5], C], meruncing(0.036, 0.024), 12, 9), kay); h.add(ihBall(r, 22, 16), i % 2 ? arm : amb, C); cincin(h, g, C, r * 1.01, 0.014, [PI / 2, 0, 0], 32); nyala(T, K.head, ihBall(r * 0.34, 12, 9), [C[0], C[1] + r * 0.88, C[2]]); });
    { const q = ihBin(); cincin(q, g, [0, 0, 0], 0.92, 0.018, [PI / 2, 0, 0], 64); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, c = [cos(a) * 0.92, 0, sin(a) * 0.92], d = ihLens(i % 2 ? 0.075 : 0.105, 0.03); q.add(d, i % 2 ? krem : arm, c, [0, PI / 2 - a, 0]); q.add(new THREE.TorusGeometry(i % 2 ? 0.075 : 0.105, 0.013, 6, 24), g, c, [0, PI / 2 - a, 0]); } putar(T, q, [O[0], O[1] + P1[1] + 0.02, O[2] + P1[2] - 0.04], [0.10, 0, 0], 0.35); }
    K.selesai(); b.into(T.body);
    soket(T, { kepala: [[0, 0.30, 0.20], [0, 1, 0.6], K.head, 0.85], bahu: [[0.17, 0.10, 0.10], [0.5, 0.6, 0.6], [a1, a2]], pinggang: [[0, 1.86, 0.40], [0, 0.1, 1]], kaki: [[0.72, 1.46, 0.10], [1, 0.35, 0.1], T.kk], punggung: [D.p(0, 0.56, -0.46), [0, 0, -1]], lengan: [[0.34, -0.20, 0.32], [1, 0.4, 0], [a1, a2], 0.9], optik: [[0.30, -0.15, 0.27], [0.9, -0.2, 0.6], K.head, 0.7], lutut: [[1.00, 0.66, 0.52], [0.9, 0.35, 0.5], T.kk, 1.1], rel: [[0, 1.50, -0.64], [0, 0.3, -1]], fusi: [[0, 1.52, 0.60], [0, 0.3, 1]], mahkota: [[P1[0], P1[1] + 0.58, P1[2] + 0.02], [0, 1, 0], K.head], energi: [D.p(0.60, 0.34, -0.24), [1, 0, -0.5]], jangkar: [[0, 0.70, -1.04], [0, 0.3, -1], null, 1.4] });
  };

  // =========================================================================
  // 8. MELODY B: ngengat sutra pengantar tidur. Duduk di kepompong yang terbuka, tergantung di kecapi berbentuk bulan sabit
  // =========================================================================
  E.melodyB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, sutra = docSolid(m, 0xfbf3ff, 0.6), bulu = docSolid(m, 0xfff5fb, 0.9), kabut = docGlass(m, 0xf5d0fe, 0xe879f9, 0.35, 0.42); mataBaru(T, 0xa855f7);
    // bulan sabit: busur menebal di bawah, menipis di kedua ujung, terbuka di kanan atas
    const C0 = [0.10, 2.12, -0.42], R = 1.72, bl = (t) => { const a = (0.30 + t * 1.42) * PI; return [C0[0] + cos(a) * R * (1 - 0.02 * t), C0[1] + sin(a) * R, C0[2]]; }, TT = []; for (let i = 0; i <= 16; i++) TT.push(bl(i / 16));
    const te = (t) => 0.045 + 0.155 * Math.pow(sin(PI * Math.min(1, t * 0.98 + 0.01)), 1.3); b.add(selang(TT, (t) => [te(t), te(t) * 0.72], 60, 14), g); b.add(selang(TT.map((q) => [C0[0] + (q[0] - C0[0]) * 0.955, C0[1] + (q[1] - C0[1]) * 0.955, q[2] + 0.10]), (t) => 0.018 + 0.016 * sin(PI * t), 50, 7), m.core);
    [0, 1].forEach((t) => { const q = bl(t); b.add(ihBall(0.085, 16, 12), arm, q); nyala(T, T.body, ihBall(0.050, 12, 9), [q[0], q[1], q[2] + 0.07]); });
    // tujuh dawai dari busur atas ke busur bawah
    for (let i = 0; i < 7; i++) { const x = -1.28 + i * 0.155, y = Math.sqrt(Math.max(0, R * R - (x - 0.10) * (x - 0.10))) * 0.955, A = [x, C0[1] + y, C0[2] + 0.02], Bt = [x, C0[1] - y, C0[2] + 0.02]; if (i < 7) b.add(ihBone([[0, 0.011], [1, 0.011]], A, Bt, 6, 1), i % 2 ? sec : m.core); [A, Bt].forEach((q) => b.add(ihBall(0.030, 10, 7), i % 2 ? arm : g, q)); }
    // kepompong terbuka: mangkuk lilitan sutra
    const KP = H7([[0.34, 0.14, 0.14, 0.14], [0.44, 0.44, 0.42, 0.42], [0.72, 0.74, 0.68, 0.66], [1.08, 0.86, 0.74, 0.76], [1.44, 0.82, 0.64, 0.76], [1.80, 0.68, 0.5, 0.70], [2.10, 0.50, 0.4, 0.58]], 2.1), zk = 0.06;
    b.add(ihLoft(KP.slice(0, 4).map((q) => [q[0] + 0.03, q[1] * 0.93, q[2] * 0.93, q[3] * 0.93, 0, 0, 2.1]), 30, 9), kabut, [0, 0, zk]);
    for (let i = 0; i < 10; i++) { const u0 = 0.35 + i * 0.50, lebar = i < 4 ? PI : PI - 0.55 - (i - 4) * 0.24; b.add(ihPlate(KP, { a: [PI - lebar, PI + lebar], u: [(c) => u0 + 0.20 * sin(c * PI * 2 + i), (c) => u0 + 0.40 + 0.20 * sin(c * PI * 2 + i)], t: 0.085, n: 34, k: 2, back: true }), i % 3 === 1 ? sec : i % 3 === 2 ? arm : sutra, [0, 0, zk]); }
    for (let i = 0; i < 3; i++) { const lp2 = []; for (let j = 0; j <= 22; j++) { const t = j / 22, a = 1.0 + i * 2.1 + t * 7.4, y = 0.50 + t * 0.80, r = 0.60 + 0.34 * sin(PI * Math.min(1, t * 0.7 + 0.18)) ; lp2.push([sin(a) * r * 0.98, y, cos(a) * r * 0.86 + zk]); } b.add(selang(lp2, () => 0.018, 56, 6), g); }
    [[-0.55, 1.95, -1.18, 2.62], [0.55, 1.95, 1.42, 2.55]].forEach(([x, y, X, Y]) => b.add(selang([[x, y, zk - 0.42], [(x + X) / 2, (y + Y) / 2 - 0.10, -0.42], [X, Y, C0[2]]], () => 0.024, 14, 7), sutra));
    // kaki kecil berselonjor di bibir kepompong
    const k1 = kaki(T, [[0.17, 1.44, 0.26], [0.30, 1.50, 0.86], [0.27, 0.92, 1.04]], 1.02, { dua: sec, kaki: sec, tapak: 'gantung', shell: sutra, zirah: g });
    const D = sumbu([0, 1.44, 0.14], 0.03), S = H7([[-0.10, 0.28, 0.26, 0.28], [0.10, 0.32, 0.29, 0.32], [0.36, 0.34, 0.28, 0.30], [0.64, 0.44, 0.30, 0.32], [0.82, 0.34, 0.24, 0.27], [0.92, 0.15, 0.14, 0.15]], 2.1);
    dada(T, D, S, { pecs: [2.1, 4.1], rusuk: 2, naik: 0.2, dada: arm, sabuk: sutra, sabuk2: sec, tulang: g, sisi: sutra });
    b.add(ihLens(0.155, 0.05), g, D.p(0, 0.48, 0.295), D.r); nyala(T, T.body, new THREE.OctahedronGeometry(0.115, 0).scale(1, 1.25, 0.6), D.p(0, 0.48, 0.345), D.r);
    // kerah bulu: dua baris helai tebal
    [[0.72, 0.36, 0.20, 20, bulu], [0.84, 0.29, 0.17, 16, sec]].forEach(([y, r, L, n, mat], q) => { for (let i = 0; i < n; i++) { const a = (i + q * 0.5) / n * PI * 2, A = D.p(sin(a) * r, y, cos(a) * r * 0.80), Bt = D.p(sin(a) * (r + L), y - 0.13, cos(a) * (r * 0.80 + L)); b.add(ihBone([[0, 0.058], [0.45, 0.076, 0.055], [1, 0.018]], A, Bt, 10, 4), mat); } });
    // sayap pelangi empat lembar
    const pm = makeValkyrieWingMat(m), wa = [[0, 0.06], [0.2, 0.28], [0.55, 0.48], [0.86, 0.50], [0.97, 0.30], [1, 0.04]], wb = [[0, -0.06], [0.2, -0.22], [0.55, -0.34], [0.86, -0.18], [0.97, 0.0], [1, 0.0]], va = [[0, 0.05], [0.25, 0.26], [0.6, 0.36], [0.88, 0.24], [0.97, 0.10], [1, 0]], vb = [[0, -0.05], [0.25, -0.26], [0.6, -0.36], [0.88, -0.24], [0.97, -0.10], [1, 0]];
    sayap(T, { p: [0.24, D.p(0, 0.64, 0)[1], -0.20], L: 1.92, ...kipas(0.50, -0.20), atas: wa, bawah: wb, mat: pm, urat: g, r: 0.017, cekung: 0.05, amp: 0.05, cepat: 1.6, buka: 0.06, bintik: [[0.66, 0.50, 0.150, g, 0.06], [0.66, 0.50, 0.100, arm, 0.08], [0.66, 0.50, 0.048, m.core, 0.1]] }); sayap(T, { p: [0.22, D.p(0, 0.42, 0)[1], -0.24], L: 1.42, ...kipas(-0.38, -0.20), atas: va, bawah: vb, mat: pm, urat: g, r: 0.016, cekung: 0.05, amp: 0.07, cepat: 1.8, buka: 0.08, bintik: [[0.64, 0.5, 0.110, g, 0.06], [0.64, 0.5, 0.070, sec, 0.08]] });
    // satu tangan memetik dawai, satu menimang cahaya
    const a1 = lengan(T, D.p(0.44, 0.62, 0.04), [0.24, -0.32, 0.10], [0.14, -0.24, 0.52], 1.10, { satu: 1, sarung: sutra, bahuMat: arm })[0], a2 = lengan(T, D.p(0.44, 0.62, 0.04), [0.34, -0.22, 0.02], [0.66, 0.06, 0.14], 1.10, { satu: -1, sarung: sutra, bahuMat: arm })[0];
    nyala(T, a1, ihBall(0.085, 18, 12), [0.02, -0.16, 0.66]); cincin2(a1, g, [0.02, -0.16, 0.66], 0.135, 0.011);
    const O = D.p(0, 1.24, 0.10); leher(T, D.p(0, 0.88, 0), [O[0], O[1] - 0.16, O[2] - 0.04], 0.095);
    const K = wajah(T, O, 0.04, H7([[-0.32, 0.15, 0.20, 0.15], [-0.24, 0.29, 0.33, 0.25], [-0.08, 0.38, 0.39, 0.34], [0.08, 0.41, 0.39, 0.37], [0.20, 0.37, 0.35, 0.36], [0.29, 0.24, 0.22, 0.26], [0.33, 0.07, 0.07, 0.08]], 2.1), { face: 0.97, helm: sutra, dahi: arm }), h = K.h;
    // mahkota emas lima kelopak dan antena bulu
    h.add(ihPlate(H7([[0.15, 0.43, 0.40, 0.41], [0.23, 0.40, 0.37, 0.38], [0.30, 0.34, 0.31, 0.33]]), { a: [-PI, PI], u: [0.1, 1.2], t: 0.045, n: 32, k: 2, back: true }), g); [-2, -1, 0, 1, 2].forEach((i) => { const a = i * 0.52, L = 0.46 - 0.06 * Math.abs(i), A = [sin(a) * 0.37, 0.20, cos(a) * 0.35], Bt = [sin(a) * 0.46, 0.20 + L, cos(a) * 0.36]; h.add(ihBone([[0, 0.070, 0.030], [0.35, 0.092, 0.034], [0.75, 0.052, 0.028], [1, 0.016, 0.016]], A, Bt, 14, 7), g); nyala(T, K.head, ihBall(i ? 0.030 : 0.044, 10, 8), [Bt[0], Bt[1] + 0.02, Bt[2]]); });
    [1, -1].forEach((s) => { const pts = [[s * 0.22, 0.26, 0.0], [s * 0.52, 0.52, -0.04], [s * 0.86, 0.60, -0.06], [s * 1.10, 0.50, -0.06]], c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))); h.add(selang(pts, meruncing(0.028, 0.014), 18, 8), arm); for (let i = 1; i < 11; i++) { const t = i / 11, q = c.getPointAt(t), L = 0.20 * sin(PI * (0.15 + t * 0.8)); [1, -1].forEach((e) => h.add(ihBone([[0, 0.014], [0.6, 0.016], [1, 0.008]], [q.x, q.y, q.z], [q.x + s * 0.05, q.y + e * L, q.z - 0.02], 7, 2), sec)); } });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 5, 1.35, 1.9, 0.7, 0.6, 0.034); b.into(T.body);
    soket(T, { kepala: [[0, 0.33, -0.12], [0, 1, -0.4], K.head, 0.85], bahu: [[0.14, 0.09, 0.09], [0.5, 0.6, 0.6], [a1, a2], 0.9], pinggang: [D.p(0, 0.10, 0.325), [0, 0, 1], null, 0.9], kaki: [[0.27, 1.60, 0.60], [0.3, 1, 0.1], k1, 0.8], punggung: [D.p(0, 0.52, -0.36), [0, 0, -1]], lengan: [[0.22, -0.20, 0.30], [1, 0.3, 0.2], [a1, a2], 0.8, [[-0.52, -0.02, 0.09], [-0.2, 1, 0.4]]], optik: [[0.30, -0.15, 0.24], [0.9, -0.2, 0.6], K.head, 0.65], lutut: [[0.33, 1.56, 0.92], [0.5, 0.6, 0.7], k1, 0.75], rel: [[0, 1.16, -0.74], [0, 0, -1]], fusi: [[0, 0.98, 0.84], [0, 0, 1]], mahkota: [[C0[0] + cos(0.72 * PI) * R, C0[1] + sin(0.72 * PI) * R, C0[2] + 0.10], [0, 0, 1], null, 1.1], energi: [[0.84, 1.16, 0.12], [1, 0, 0]], jangkar: [[C0[0] + cos(1.5 * PI) * R, C0[1] - R - 0.16, C0[2] + 0.02], [0, -1, 0], null, 1.3] });
  };

  // =========================================================================
  // 9. PIXEL A: lebah yang sudah menjadi sarangnya. Delapan belas laci segi enam tersusun jadi badan, sebagian lepas dan melayang
  // =========================================================================
  // Laci segi enam menghadap depan: rumah, bibir, dan isi
  const laci = (b, x, y, z0, z1, r, dinding, bibir, isi, e) => {
    const P6 = (rows) => { const q = ihFlat(ihLoft(rows.map((w) => [w[0], w[1], w[1], w[1], 0, 0, 2]), 6, rows.length - 1)); q.rotateX(PI / 2); return q; };
    const t = z1 > z0 ? 1 : -1; b.add(P6(t > 0 ? [[z0, r * 0.93], [z0 + 0.03, r], [z1 - 0.045, r], [z1, r * 0.92]] : [[z1, r * 0.92], [z1 + 0.045, r], [z0 - 0.03, r], [z0, r * 0.93]]), dinding, [x, y, 0]);
    const f = z1 + t * 0.004; b.add(P6(t > 0 ? [[f - 0.01, r * 0.80], [f + 0.028, r * 0.76]] : [[f - 0.028, r * 0.76], [f + 0.01, r * 0.80]]), bibir, [x, y, 0]); if (isi) b.add(P6(t > 0 ? [[f, r * 0.60], [f + 0.045 + (e || 0), r * 0.54]] : [[f - 0.045, r * 0.54], [f, r * 0.60]]), isi, [x, y, 0]);
  };
  // Tungkai kristal: dua prisma dengan sendi segi delapan
  const tungkai = (T, A, B, C, r, atas, bawah) => [1, -1].map((s) => {
    const q = ihBin(), X = (p) => [p[0] * s, p[1], p[2]], pr = (U, V, k, mat) => { const L = Math.hypot(V[0] - U[0], V[1] - U[1], V[2] - U[2]); q.add(bentang(kristal([[0, k * 0.55, k * 0.55, k * 0.55], [L * 0.22, k, k, k], [L * 0.72, k * 0.86, k * 0.86, k * 0.86], [L, k * 0.45, k * 0.45, k * 0.45]]), U, V), mat); };
    q.add(new THREE.OctahedronGeometry(r * 0.80, 1), T.fr, X(A)); pr(X(A), X(B), r, atas); q.add(new THREE.OctahedronGeometry(r * 0.66, 1), T.m.gold, X(B)); pr(X(B), X(C), r * 0.86, bawah);
    q.add(kristal([[0, r * 1.20, r * 1.35, r * 1.20], [0.05, r * 1.25, r * 1.40, r * 1.25], [0.15, r * 0.60, r * 0.66, r * 0.60]]), atas, [C[0] * s, C[1] - 0.09, C[2]]);
    const isi = ihHipGroup(T.body, X(A)); q.into(isi); return isi;
  });
  // Kubus empat dimensi: kubus di dalam kubus, sudutnya saling terhubung
  const kubus4 = (m, r, t, luar, dalam) => {
    const q = ihBin(), V = []; for (let i = 0; i < 8; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]); const S = (v, k) => v.map((x) => x * k), rus = (A, B, k, mat) => q.add(ihBone([[0, k], [1, k]], A, B, 6, 1), mat);
    V.forEach((v, i) => { [1, 2, 4].forEach((d) => { if (!(i & d)) { rus(S(v, r), S(V[i | d], r), t, luar); rus(S(v, r * 0.5), S(V[i | d], r * 0.5), t * 0.8, dalam); } }); rus(S(v, r), S(v, r * 0.5), t * 0.6, dalam); q.add(new THREE.OctahedronGeometry(t * 2.1, 0), m.core, S(v, r)); });
    q.add(new THREE.OctahedronGeometry(r * 0.26, 0), m.core); return q;
  };
  E.pixelA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, kc = docGlass(m, 0x67e8f9, 0x22d3ee, 0.75, 0.62), es = cahaya(m, 0xbdf4ff, 0.55), ung = docSolid(m, 0xa855f7, 0.3); mataBaru(T, 0x67e8f9);
    const r = 0.262, dx = r * Math.sqrt(3) * 1.02, dy = r * 1.5 * 1.02, y0 = 1.14, baris = [2, 3, 4, 5, 4]; let ke = 0; const zs = (x, j) => 0.50 - 0.24 * Math.pow(Math.abs(x) / 1.1, 2) - 0.045 * Math.pow(j - 2.6, 2);
    b.add(ihFlat(ihLoft([[0.86, 0.34, 0.20, 0.20, 0, 0, 2], [1.10, 0.52, 0.30, 0.30, 0, 0, 2], [1.90, 0.94, 0.36, 0.36, 0, 0, 2], [2.40, 1.12, 0.34, 0.34, 0, 0, 2], [2.84, 0.84, 0.28, 0.28, 0, 0, 2], [3.00, 0.34, 0.2, 0.2, 0, 0, 2]], 12, 6)), fr);
    baris.forEach((n, j) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * dx, y = y0 + j * dy, z = zs(x, j), tengah = j === 3 && i === 2; ke++; if (tengah) { laci(b, x, y, 0.1, z + 0.05, r, arm, g, null); continue; } const tarik = [3, 7, 12, 16].includes(ke) ? 0.13 : 0, pola = (ke * 5) % 3; laci(b, x, y, 0.1, z + tarik, r, tarik ? kc : arm, pola ? sec : g, pola === 1 ? es : kc, tarik * 0.3); laci(b, x, y, -0.1, -z * 0.86, r, pola === 2 ? sec : arm, pola ? arm : ung, kc); } });
    const ct = [0, y0 + 3 * dy, zs(0, 3) + 0.09]; nyala(T, T.body, ihFlat(ihLoft([[0, 0.155, 0.155, 0.155, 0, 0, 2], [0.06, 0.150, 0.150, 0.150, 0, 0, 2], [0.11, 0.085, 0.085, 0.085, 0, 0, 2]], 6, 2)), ct, [PI / 2, 0, 0]);
    // perut kristal beruas di belakang, ujungnya prisma tumpul
    const c = perut(b, [[0, 1.50, -0.30], [0, 1.26, -0.74], [0, 0.98, -1.14], [0, 0.86, -1.58]], [[0.34, 0.32], [0.46, 0.42], [0.36, 0.33], [0.12, 0.11]], { n: 6, mat: () => arm, selaput: arm, faset: true, tindih: 0.16 }); [0.17, 0.5, 0.83].forEach((t) => { const A = c.getPointAt(t - 0.05), B = c.getPointAt(t + 0.05), k = 0.46 - 0.24 * Math.abs(t - 0.34); b.add(bentang(kristal([[0, k, k * 0.92, k * 0.92], [0.05, k * 1.05, k * 0.97, k * 0.97], [0.10, k, k * 0.92, k * 0.92]]), [A.x, A.y, A.z], [B.x, B.y, B.z]), sec); }); const ek = c.getPointAt(1); nyala(T, T.body, new THREE.OctahedronGeometry(0.105, 0), [ek.x, ek.y, ek.z]);
    const k1 = tungkai(T, [0.34, 1.02, 0.16], [0.62, 0.66, 0.38], [0.58, 0.10, 0.42], 0.135, arm, sec), k2 = tungkai(T, [0.40, 1.04, -0.22], [0.86, 0.72, -0.44], [0.92, 0.10, -0.62], 0.135, arm, sec);
    // empat sayap kristal besar
    P.prisma(T, { p: [0.42, 2.72, -0.46], L: 2.05, ...kipas(0.62, -0.30), atas: [[0, 0.06], [0.2, 0.22], [0.6, 0.34], [0.9, 0.18], [1, 0.02]], bawah: [[0, -0.06], [0.2, -0.20], [0.6, -0.30], [0.9, -0.16], [1, -0.02]], amp: 0.06, cepat: 3, buka: 0.05, r: 0.022 }); P.prisma(T, { p: [0.42, 2.34, -0.48], L: 1.66, ...kipas(-0.10, -0.34), atas: [[0, 0.06], [0.2, 0.18], [0.6, 0.27], [0.9, 0.15], [1, 0.02]], bawah: [[0, -0.06], [0.2, -0.19], [0.6, -0.28], [0.9, -0.15], [1, -0.02]], amp: 0.08, cepat: 3.4, buka: 0.08, r: 0.020 });
    // tangan terbuka
    const la = { sarung: sec, bahuMat: arm, bahuR: 1.0, bawah: [[0, 0.050], [0.14, 0.096, 0.104], [0.3, 0.104, 0.114], [0.85, 0.070, 0.078], [1, 0.056]] }, a1 = lengan(T, [1.10, 2.44, 0.06], [0.26, -0.42, 0.12], [0.42, -0.24, 0.64], 1.36, { ...la, tk: 1.02 });
    // laci yang lepas: melayang di kanan atas dan kiri bawah
    [[1.62, 3.34, -0.10, 0.20], [1.20, 3.62, -0.24, 0.155], [1.96, 2.98, 0.16, 0.135], [1.66, 3.86, -0.10, 0.100], [-1.50, 1.20, 0.30, 0.165], [-1.84, 0.84, 0.10, 0.115]].forEach(([x, y, z, k], i) => { const q = ihBin(), p = new THREE.Group(); laci(q, 0, 0, -0.07, 0.07, k, i % 2 ? kc : arm, i % 2 ? sec : g, es); q.into(p); p.position.set(x, y, z); p.rotation.set(0.2 * (i % 3) - 0.2, -0.3 * Math.sign(x), 0.15 * i); melayang(T, p, y, 0.06 + 0.01 * i, 1.0 + i * 0.13); });
    { const k = createArchiveLattice(m, 0.52, 'A'), p = new THREE.Group(); p.position.set(-1.58, 2.66, 0.90); p.add(k); melayang(T, p, 2.66, 0.05, 1.2); rig.corePulseMeshes.push(k.userData.orb); }
    const O = [0, 3.42, 0.12]; leher(T, [0, 2.96, 0], [O[0], O[1] - 0.18, O[2] - 0.04], 0.125);
    const K = kepala(T, O, 0, H7([[-0.34, 0.20, 0.24, 0.20], [-0.24, 0.34, 0.35, 0.30], [-0.06, 0.42, 0.40, 0.37], [0.10, 0.42, 0.40, 0.38], [0.24, 0.34, 0.33, 0.33], [0.33, 0.20, 0.20, 0.21], [0.36, 0.08, 0.08, 0.08]], 2.0), { u: [1.1, 3.9], w: 0.94, rim: sec, face: 0.96 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.1, 5.6], t: 0.050, n: 6, k: 5, round: 0.05, back: true }), arm); h.add(ihPlate(K.H, { a: [-0.95, 0.95], u: [4.25, 5.6], t: 0.052, n: 6, k: 3, round: 0.1, back: true }), sec); mata(T, h, [0.415, 0.05, 0.05], 0.115, [0.66, 1.1, 1.0], 0.4, sec);
    [1, -1].forEach((s) => { const A = [s * 0.14, 0.30, 0.10], B = [s * 0.26, 0.58, 0.16], C = [s * 0.48, 0.74, 0.10]; h.add(ihBone([[0, 0.030], [1, 0.024]], A, B, 6, 1), sec); h.add(new THREE.OctahedronGeometry(0.046, 0), g, B); h.add(ihBone([[0, 0.022], [1, 0.016]], B, C, 6, 1), arm); nyala(T, K.head, new THREE.OctahedronGeometry(0.056, 0), C); });
    // mahkota empat dimensi
    putar(T, kubus4(m, 0.25, 0.016, g, sec), [0, O[1] + 0.84, O[2] - 0.06], [0.62, 0.0, 0.62], 0.5); { const q = ihBin(), f = pixelHexFrameGeo(0.74, 0.69, 0.035); f.center(); q.add(f, g); for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6 * PI * 2, v = (i + 1.5) / 6 * PI * 2; q.add(ihBone([[0, 0.014], [1, 0.014]], [cos(u) * 0.60, sin(u) * 0.60, 0], [cos(v) * 0.60, sin(v) * 0.60, 0], 6, 1), m.core); } putar(T, q, [0, O[1] + 0.20, O[2] - 0.48], null, 0.2, true); }
    K.selesai(); pixelOrbitDots(T.body, rig, m, 10, 1.72, 1.7, 0.9, 0.7, 0.038); b.into(T.body);
    soket(T, { kepala: [[0, 0.365, 0.0], [0, 1, 0], K.head, 0.9], bahu: [[0.17, 0.12, 0.10], [0.5, 0.6, 0.6], a1], pinggang: [[0, 0.98, 0.36], [0, -0.3, 1]], kaki: [[0.56, 0.90, 0.40], [0.4, 0.4, 0.9], k1, 0.9], punggung: [[0, 2.55, -0.50], [0, 0, -1]], lengan: [[0.40, -0.24, 0.38], [0.6, 1, 0], a1, 0.9], optik: [[0.34, -0.16, 0.20], [0.9, -0.2, 0.6], K.head, 0.7], lutut: [[0.68, 0.68, 0.50], [0.7, 0.2, 0.8], k1, 0.85], rel: [[0, 2.06, -0.52], [0, 0, -1]], fusi: [[0, y0 + 2 * dy - 0.04, zs(0, 2) + 0.03], [0, 0, 1]], mahkota: [[0, O[1] + 0.98, O[2] - 0.48], [0, 1, 0.2], null, 1.1], energi: [[1.20, 2.16, 0.0], [1, -0.2, 0]], jangkar: [[0, 1.44, -1.02], [0, 1, -0.5], null, 1.3] });
  };

  // =========================================================================
  // 10. PIXEL B: ratu lebah waktu. Perutnya untaian kristal panjang yang melingkar jadi angka delapan rebah: awal bertemu akhir
  // =========================================================================
  E.pixelB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, kc = docGlass(m, 0xc4b5fd, 0xa78bfa, 0.7, 0.66), es = docGlass(m, 0x67e8f9, 0x22d3ee, 0.75, 0.70), pk = docSolid(m, 0xf5b8fb, 0.35); mataBaru(T, 0xe879f9);
    // lintasan angka delapan, menyilang di punggung
    const cy = 2.10, LT = (u) => { const t = PI / 2 + u * PI * 2; return [1.10 * sin(2 * t) * (cos(t) > 0 ? 1.0 : 0.92), cy + 1.72 * cos(t) * (cos(t) > 0 ? 1.10 : 1.0), -0.62 + 0.24 * sin(t)]; }, n = 34;
    const cv = new THREE.CatmullRomCurve3(Array.from({ length: 61 }, (_, i) => new THREE.Vector3(...LT(i / 60 * 0.985))));
    b.add(selang(Array.from({ length: 25 }, (_, i) => cv.getPointAt(i / 24).toArray()), (t) => 0.072 - 0.040 * t, 96, 7), fr);
    for (let i = 0; i < n; i++) { const a = (i + 0.10) / n, z = (i + 0.90) / n, A = cv.getPointAt(a), B = cv.getPointAt(z), L = A.distanceTo(B), k = 0.205 - 0.125 * Math.pow(i / n, 1.2), mat = i % 4 === 3 ? g : i % 4 === 1 ? kc : i % 4 === 2 ? sec : arm; b.add(bentang(kristal([[0, k * 0.58, k * 0.58, k * 0.58], [L * 0.24, k, k, k], [L * 0.76, k * 0.97, k * 0.97, k * 0.97], [L, k * 0.56, k * 0.56, k * 0.56]]), [A.x, A.y, A.z], [B.x, B.y, B.z]), i % 4 === 3 ? arm : mat); if (i % 4 === 3) b.add(bentang(kristal([[L * 0.36, k * 1.05, k * 1.05, k * 1.05], [L * 0.44, k * 1.14, k * 1.14, k * 1.14], [L * 0.56, k * 1.14, k * 1.14, k * 1.14], [L * 0.64, k * 1.05, k * 1.05, k * 1.05]]), [A.x, A.y, A.z], [B.x, B.y, B.z]), g); }
    const ek = cv.getPointAt(1); nyala(T, T.body, new THREE.OctahedronGeometry(0.095, 0), [ek.x, ek.y, ek.z]);
    // enam cahaya kecil menyusuri lintasan
    [0.10, 0.27, 0.43, 0.58, 0.75, 0.91].forEach((t) => { const q = cv.getPointAt(t); nyala(T, T.body, new THREE.OctahedronGeometry(0.052, 0), [q.x, q.y, q.z + 0.24 - 0.10 * t]); });
    const D = sumbu([0, 1.98, 0.02], 0.05), pr = (S, mat) => b.add(kristal(S), mat, D.o, D.r);
    pr([[-0.22, 0.13, 0.12, 0.13], [-0.12, 0.22, 0.19, 0.20], [0.06, 0.25, 0.21, 0.23], [0.12, 0.20, 0.17, 0.19]], sec); pr([[0.14, 0.19, 0.17, 0.18], [0.20, 0.27, 0.22, 0.24], [0.34, 0.32, 0.25, 0.28], [0.40, 0.26, 0.21, 0.24]], arm); pr([[0.42, 0.28, 0.22, 0.25], [0.50, 0.42, 0.29, 0.32], [0.70, 0.44, 0.28, 0.32], [0.84, 0.26, 0.20, 0.23], [0.92, 0.13, 0.12, 0.13]], arm); b.add(ihLoft([[-0.20, 0.10, 0.10, 0.10], [0.4, 0.17, 0.15, 0.16], [0.94, 0.10, 0.10, 0.10]], 12, 4), fr, D.o, D.r);
    { const f = pixelHexFrameGeo(0.205, 0.165, 0.045); f.center(); b.add(f, g, D.p(0, 0.60, 0.285), D.r); nyala(T, T.body, makeHeartGeo(0.190, 0.065), D.p(0, 0.60, 0.315), D.r); }
    // rok kelopak kristal
    for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * PI * 2, rr = 0.19, A = [sin(a) * rr, 1.90, cos(a) * rr * 0.85], B = [sin(a) * 0.56, 1.12 + 0.16 * (i % 2), cos(a) * 0.46]; b.add(bentang(kristal([[0, 0.05, 0.022, 0.022], [0.30, 0.115, 0.030, 0.030], [0.62, 0.082, 0.026, 0.026], [0.80, 0.018, 0.014, 0.014]]), A, B), i % 3 === 0 ? sec : i % 3 === 1 ? es : kc); }
    const k1 = tungkai(T, [0.14, 1.72, 0.06], [0.24, 1.10, 0.22], [0.20, 0.44, 0.06], 0.090, arm, sec);
    P.prisma(T, { p: [0.28, D.p(0, 0.72, 0)[1], -0.30], L: 2.05, ...kipas(0.40, -0.14), atas: [[0, 0.05], [0.2, 0.18], [0.6, 0.27], [0.9, 0.15], [1, 0.02]], bawah: [[0, -0.05], [0.2, -0.17], [0.6, -0.25], [0.9, -0.14], [1, -0.02]], mat: es, amp: 0.06, cepat: 3, buka: 0.05, r: 0.018 }); P.prisma(T, { p: [0.26, D.p(0, 0.52, 0)[1], -0.32], L: 1.66, ...kipas(-0.22, -0.16), atas: [[0, 0.05], [0.2, 0.15], [0.6, 0.22], [0.9, 0.12], [1, 0.02]], bawah: [[0, -0.05], [0.2, -0.15], [0.6, -0.22], [0.9, -0.12], [1, -0.02]], mat: kc, amp: 0.08, cepat: 3.4, buka: 0.08, r: 0.016 });
    const a1 = lengan(T, D.p(0.46, 0.66, 0.02), [0.26, -0.34, 0.06], [0.50, -0.26, 0.52], 1.12, { sarung: sec, bahuMat: arm, bahuR: 0.94, tk: 1.02 });
    { const k = createArchiveLattice(m, 0.46, 'B'), p = new THREE.Group(); p.position.set(-1.16, 2.72, 0.86); p.add(k); melayang(T, p, 2.72, 0.05, 1.2); rig.corePulseMeshes.push(k.userData.orb); } { const p = new THREE.Group(), q = kubus4(m, 0.19, 0.013, g, sec); const sp = new THREE.Group(); q.into(sp); p.position.set(1.12, 2.76, 0.84); p.rotation.set(0.6, 0, 0.6); p.add(sp); T.body.add(p); rig.spinners.push({ mesh: sp, dir: 0.5, zSpin: false }); }
    const O = D.p(0, 1.26, 0.08); leher(T, D.p(0, 0.88, 0), [O[0], O[1] - 0.18, O[2] - 0.03], 0.085);
    const K = kepala(T, O, 0, H7([[-0.34, 0.14, 0.19, 0.15], [-0.24, 0.27, 0.32, 0.25], [-0.06, 0.37, 0.37, 0.34], [0.10, 0.37, 0.37, 0.36], [0.24, 0.29, 0.30, 0.31], [0.33, 0.16, 0.16, 0.18], [0.36, 0.06, 0.06, 0.07]], 2.0), { u: [1.1, 3.9], w: 0.95, rim: g, face: 0.91 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.1, 5.6], t: 0.046, n: 6, k: 5, round: 0.05, back: true }), arm); h.add(ihPlate(K.H, { a: [-0.95, 0.95], u: [4.25, 5.6], t: 0.050, n: 6, k: 3, round: 0.1, back: true }), sec); mata(T, h, [0.362, 0.05, 0.05], 0.098, [0.62, 1.15, 1.0], 0.4, g);
    // mahkota tujuh prisma
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.36, L = 0.52 - 0.055 * Math.abs(i - 3), A = [sin(a) * 0.27, 0.22 + 0.03 * cos(a), 0.12 - 0.04 * Math.abs(i - 3)], B = [sin(a) * (0.30 + L * 0.72), 0.24 + cos(a) * L, 0.06 - 0.05 * Math.abs(i - 3)]; h.add(bentang(kristal([[0, 0.036, 0.036, 0.036], [L * 0.3, 0.056, 0.050, 0.050], [L * 0.72, 0.044, 0.040, 0.040], [L * 0.96, 0.012, 0.012, 0.012]]), A, B), i % 2 ? sec : pk); if (i % 2 === 0) nyala(T, K.head, new THREE.OctahedronGeometry(0.034, 0), B); }
    K.selesai(); pixelOrbitDots(T.body, rig, m, 9, 1.55, 1.9, 0.9, 0.7, 0.036); b.into(T.body);
    soket(T, { kepala: [[0, 0.36, -0.08], [0, 1, -0.4], K.head, 0.8], bahu: [[0.14, 0.10, 0.08], [0.5, 0.6, 0.6], a1, 0.85], pinggang: [D.p(0, -0.02, 0.215), [0, 0, 1], null, 0.85], kaki: [[0.26, 1.40, 0.24], [0.6, 0.1, 0.8], k1, 0.75], punggung: [D.p(0, 0.62, -0.34), [0, 0, -1]], lengan: [[0.42, -0.26, 0.32], [0.5, 1, 0], a1, 0.8], optik: [[0.29, -0.16, 0.19], [0.9, -0.2, 0.6], K.head, 0.65], lutut: [[0.26, 1.08, 0.31], [0.4, 0, 1], k1, 0.7], rel: [D.p(0, 0.28, -0.28), [0, 0, -1], null, 0.9], fusi: [D.p(0, 0.27, 0.255), [0, 0, 1], null, 0.85], mahkota: [[0, LT(0.75)[1] + 0.10, LT(0.75)[2] + 0.02], [0, 1, 0.2], null, 1.1], energi: [[1.02, 3.04, -0.60], [1, -0.05, -0.34]], jangkar: [[0, LT(0.25)[1] - 0.17, LT(0.25)[2]], [0, -1, 0], null, 1.3] });
  };

  // =========================================================================
  // 11. NOVA A: kunang-kunang observatorium. Kubah terbelah di punggung, kaki tiga penyangga teropong, matahari kecil di belakang
  // =========================================================================
  E.novaA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, g = m.gold, kg = novaBrassMat(m), ung = docSolid(m, 0x6d5bd0, 0.35), lm = cahaya(m, 0xffa51f, 0.42); T.sec = kg; mataBaru(T, 0x60a5fa);
    // kaki tiga: dua di depan, satu di belakang
    const kk = { dua: kg, kaki: g, zirah: g, yaw: 0.25, piston: true, paha: [[0, 0.050], [0.2, 0.086, 0.094], [0.6, 0.076, 0.084], [1, 0.050]] }, k1 = kaki(T, [[0.34, 1.52, 0.10], [0.92, 1.06, 0.42], [1.08, 0.14, 0.52]], 1.40, kk);
    { const A = [0, 1.50, -0.34], B = [0, 1.10, -0.96], C = [0, 0.06, -1.30]; b.add(ihBall(0.13, 16, 12), fr, A); b.add(ihBone([[0, 0.08], [0.3, 0.12], [0.8, 0.10], [1, 0.07]], A, B, 16, 6), arm); b.add(ihBone([[0, 0.085], [0.5, 0.110], [1, 0.085]], [-0.10, B[1], B[2]], [0.10, B[1], B[2]], 16, 3), kg); b.add(ihBone([[0, 0.07], [0.3, 0.10], [0.85, 0.07], [1, 0.05]], B, C, 16, 6), arm); b.add(ihLoft([[0, 0.16, 0.16, 0.16], [0.05, 0.17, 0.17, 0.17], [0.13, 0.08, 0.08, 0.08]], 18, 3), g, [C[0], 0.0, C[2]]); }
    // meja penyangga bundar berskala derajat
    b.add(ihLoft([[1.44, 0.40, 0.40, 0.40], [1.50, 0.56, 0.56, 0.56], [1.60, 0.60, 0.60, 0.60], [1.68, 0.54, 0.54, 0.54], [1.74, 0.36, 0.36, 0.36]], 36, 6), arm); cincin(b, g, [0, 1.60, 0], 0.605, 0.026, [PI / 2, 0, 0], 56); for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2, L = i % 6 ? 0.045 : 0.09; b.add(ihBone([[0, 0.010], [1, 0.010]], [sin(a) * 0.585, 1.665, cos(a) * 0.585], [sin(a) * (0.585 - L), 1.695, cos(a) * (0.585 - L)], 6, 1), i % 6 ? g : m.core); }
    // perut lentera menggantung di tengah, seperti bandul
    { const tail = new THREE.Group(), G = H7([[0, 0.16, 0.16, 0.16], [0.12, 0.30, 0.30, 0.30], [0.36, 0.38, 0.38, 0.38], [0.62, 0.34, 0.34, 0.34], [0.84, 0.20, 0.20, 0.20], [0.94, 0.06, 0.06, 0.06]], 2); const q = ihBin(); q.add(ihLoft(G, 26, 14), fr); q.into(tail); perutLentera(m, rig, tail, G, [[0.5, 1.7], [1.8, 2.8], [2.9, 3.9]], arm, g, 0.030); tail.rotation.x = PI; const p = new THREE.Group(); p.position.set(0, 1.46, 0); p.add(tail); p.name = 'bandul'; T.body.add(p); rig.floaters.push({ mesh: p, baseY: 1.46, amp: 0.02, speed: 1.2 }); cincin(b, kg, [0, 1.42, 0], 0.22, 0.03, [PI / 2, 0, 0], 32); }
    const D = sumbu([0, 1.78, 0.04], 0.05), S = H7([[-0.08, 0.30, 0.27, 0.28], [0.10, 0.36, 0.31, 0.33], [0.36, 0.46, 0.35, 0.37], [0.66, 0.60, 0.38, 0.42], [0.88, 0.52, 0.33, 0.37], [1.02, 0.22, 0.2, 0.22]], 2.3);
    dada(T, D, S, { pecs: [2.0, 4.2], rusuk: 2, naik: 0.2, dada: arm, sabuk: g, sabuk2: arm, tulang: g, sisi: kg }); inti(T, D, 0.60, 0.345, 0.150, null, g);
    // kubah observatorium di punggung: dua belahan dan celah, teropong keluar dari celahnya
    const KB = H7([[0, 0.66, 0.66, 0.66], [0.10, 0.68, 0.68, 0.68], [0.32, 0.62, 0.62, 0.62], [0.52, 0.46, 0.46, 0.46], [0.64, 0.24, 0.24, 0.24], [0.68, 0.06, 0.06, 0.06]], 2), ko = D.p(0, 0.94, -0.50), kr = [0.16, 0, 0];
    b.add(ihLoft([[-0.24, 0.48, 0.48, 0.48], [-0.10, 0.66, 0.66, 0.66], [0.0, 0.70, 0.70, 0.70], [0.05, 0.66, 0.66, 0.66]], 36, 5), kg, ko, kr); b.add(ihLoft([[0, 0.60, 0.60, 0.60], [0.3, 0.56, 0.56, 0.56], [0.58, 0.20, 0.20, 0.20]], 24, 6), fr, ko, kr);
    [1, -1].forEach((s) => { b.add(ihPlate(KB, { a: [0.30, PI - 0.02], u: [0.1, 4.9], t: 0.050, n: 22, k: 12, back: true }), arm, ko, kr, [s, 1, 1]); [0.9, 1.6, 2.3].forEach((a) => b.add(ihPlate(KB, { a: [a - 0.035, a + 0.035], u: [0.2, 4.6], t: 0.075, n: 2, k: 10, back: true }), g, ko, kr, [s, 1, 1])); b.add(ihPlate(KB, { a: [0.24, 0.36], u: [0.1, 4.8], t: 0.085, n: 2, k: 12, back: true }), g, ko, kr, [s, 1, 1]); }); cincin(b, g, [ko[0], ko[1] + 0.02, ko[2]], 0.70, 0.024, [PI / 2 + 0.16, 0, 0], 56);
    { const A = [ko[0], ko[1] + 0.20, ko[2] + 0.05], d = new THREE.Vector3(0, 0.80, 0.60).normalize(), t = (v) => [0, A[1] + d.y * v, A[2] + d.z * v], rr = [[0, 0.11], [0.35, 0.13], [0.38, 0.155], [0.72, 0.165], [0.76, 0.20], [1.0, 0.215]]; b.add(bentang(ihLoft(rr.map((q) => [q[0] * 1.36, q[1], q[1], q[1]]), 24, 12), t(0), t(1)), arm); [0.36, 0.72, 0.985].forEach((v, i) => b.add(bentang(ihLoft([[v * 1.36 - 0.03, 0.15 + i * 0.032, 0.15 + i * 0.032, 0.15 + i * 0.032], [v * 1.36, 0.168 + i * 0.032, 0.168 + i * 0.032, 0.168 + i * 0.032], [v * 1.36 + 0.03, 0.15 + i * 0.032, 0.15 + i * 0.032, 0.15 + i * 0.032]], 26, 3), t(0), t(1)), i === 2 ? g : kg)); const le = ihBall(0.185, 22, 14); const M = new THREE.Mesh(le, m.core), q = t(1.37); M.position.set(...q); M.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); M.scale.set(1, 0.34, 1); T.body.add(M); rig.corePulseMeshes.push(M); }
    // matahari kecil dan cincin armilar di belakang
    const ms = [0, D.p(0, 1.72, 0)[1], -1.46]; b.add(new THREE.SphereGeometry(0.74, 32, 22), lm, ms); b.add(new THREE.SphereGeometry(0.87, 30, 20), kacaBola(m, 0xffd98a, 0xffb02e, 0.55, 0.28), ms); for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, L = i % 2 ? 0.20 : 0.34; b.add(ihBone([[0, 0.060, 0.030], [0.4, 0.052, 0.028], [1, 0.016, 0.014]], [cos(a) * 0.93, ms[1] + sin(a) * 0.93, ms[2]], [cos(a) * (0.93 + L), ms[1] + sin(a) * (0.93 + L), ms[2]], 10, 5), g); }
    [[1.34, [0.25, 0.35, 0], 0.22, ung, 7], [1.52, [-0.30, 0.20, 0.4], -0.16, g, 5]].forEach(([r, rot, dir, mat, n]) => { const q = ihBin(); cincin(q, mat, [0, 0, 0], r, 0.024, null, 80); for (let i = 0; i < n; i++) { const a = i / n * PI * 2; q.add(ihBall(i ? 0.050 : 0.105, 14, 10), i ? m.core : kg, [cos(a) * r, sin(a) * r, 0]); if (!i) cincin(q, g, [cos(a) * r, sin(a) * r, 0], 0.160, 0.014, [1.2, 0.3, 0], 28); } putar(T, q, ms, rot, dir, true); });
    sayap(T, { p: [0.40, D.p(0, 0.66, 0)[1], -0.44], L: 1.74, ...kipas(-0.30, -0.30), atas: [[0, 0.06], [0.2, 0.22], [0.6, 0.30], [0.9, 0.18], [1, 0]], bawah: [[0, -0.06], [0.2, -0.24], [0.6, -0.38], [0.9, -0.22], [1, 0]], mat: makeNovaNebulaWingMat(m, false, true), urat: g, r: 0.017, amp: 0.06, cepat: 2, buka: 0.08, bintik: [[0.3, 0.5, 0.030, m.core], [0.5, 0.7, 0.024, m.core], [0.6, 0.35, 0.034, m.core], [0.78, 0.55, 0.026, m.core]] });
    const a1 = lengan(T, D.p(0.66, 0.68, 0.06), [0.28, -0.36, 0.12], [0.34, -0.18, 0.62], 1.42, { satu: 1, sarung: g, bahuMat: arm })[0], a2 = lengan(T, D.p(0.66, 0.68, 0.06), [0.34, -0.36, 0.08], [0.46, -0.34, 0.58], 1.42, { satu: -1, sarung: g, bahuMat: arm })[0];
    { const k = createNovaStarMap(m, 0.95), p = new THREE.Group(); p.position.set(-1.20, 2.56, 0.92); p.add(k); melayang(T, p, 2.56, 0.05, 1.2); rig.corePulseMeshes.push(k.userData.core); } { const k = createNovaAstrolabe(m, 0.24), p = new THREE.Group(); p.position.set(1.02, 2.66, 0.94); p.add(k); melayang(T, p, 2.66, 0.04, 1.5); rig.corePulseMeshes.push(k.userData.core); }
    { const L = createNovaPhotonLantern(m, 0.72, true), p = [-0.50, 1.38, 0.42]; b.add(ihBone([[0, 0.014], [1, 0.014]], [p[0], 1.62, p[2]], [p[0], p[1] + 0.14, p[2]], 6, 1), g); L.position.set(...p); T.body.add(L); rig.corePulseMeshes.push(L.userData.core); }
    const O = D.p(0, 1.34, 0.24); leher(T, D.p(0, 0.98, 0.02), [O[0], O[1] - 0.16, O[2] - 0.05], 0.130);
    const K = wajah(T, O, 0, batok(0.395, 0.39, 0.86, 1.0, 2.3), { face: 0.97, dahi: g }), h = K.h;
    h.add(ihPlate(H7([[0.20, 0.50, 0.50, 0.46], [0.25, 0.48, 0.48, 0.45], [0.33, 0.34, 0.33, 0.33]]), { a: [-PI, PI], u: [0.05, 1.3], t: 0.045, n: 34, k: 2, back: true }), arm); h.add(ihPlate(H7([[0.19, 0.505, 0.505, 0.465], [0.23, 0.505, 0.505, 0.465]]), { a: [-PI, PI], u: [0, 1], t: 0.040, n: 34, k: 1, back: true }), g);
    mata(T, h, [0.370, 0.02, 0.06], 0.100, [0.58, 1.1, 1.0], 0.4, g);
    [1, -1].forEach((s) => { h.add(selang([[s * 0.16, 0.30, 0.20], [s * 0.34, 0.56, 0.30], [s * 0.60, 0.60, 0.26]], meruncing(0.026, 0.016), 14, 8), kg); nyala(T, K.head, new THREE.OctahedronGeometry(0.066, 0), [s * 0.63, 0.60, 0.255]); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 6, 1.60, 2.2, 0.8, 0.5, 0.034); b.into(T.body);
    rig.keluar = { arah: [0, 0.30, 1], atap: 3.50 };
    soket(T, { kepala: [[0, 0.235, 0.29], [0, 0.94, 0.34], K.head, 0.8], bahu: [[0.17, 0.12, 0.10], [0.5, 0.6, 0.6], [a1, a2]], pinggang: [D.p(0, 0.10, 0.325), [0, 0, 1], null, 0.9], kaki: [[0.66, 1.34, 0.34], [0.4, 0.8, 0.5], k1, 0.9], punggung: [[0, 1.60, -0.62], [0, 0, -1]], lengan: [[0.32, -0.24, 0.38], [1, 0.4, 0], [a1, a2], 0.9], optik: [[0.335, -0.14, 0.21], [0.9, -0.2, 0.6], K.head, 0.7], lutut: [[0.98, 1.08, 0.53], [0.7, 0.2, 0.7], k1, 0.9], rel: [[ko[0], ko[1] - 0.02, ko[2] - 0.72], [0, 0, -1]], fusi: [D.p(0, 0.33, 0.37), [0, 0, 1]], mahkota: [[0, ms[1] + 0.84, ms[2] + 0.18], [0, 0.9, 0.5], null, 1.2], energi: [[0.60, 1.56, -0.18], [1, 0, -0.2], null, 0.9], jangkar: [[0, 1.06, -1.06], [0, 0.2, -1], null, 1.3] });
  };

  // =========================================================================
  // 12. NOVA B: larva kunang-kunang raksasa bertitik cahaya. Ekornya melingkar jadi galaksi spiral tempat ia bersila
  // =========================================================================
  E.novaB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, lv = docSolid(m, 0xb79cf5, 0.35), kabut = docGlass(m, 0x818cf8, 0x6366f1, 0.5, 0.30); mataBaru(T, 0xfde047);
    // ekor: spiral mendatar dari bawah pinggang keluar, tiap ruas punya sepasang jendela cahaya
    const n = 30, sp = (t) => { const w = -0.6 - t * PI * 3.5, r = 0.16 + 1.62 * Math.pow(t, 0.80); return [sin(w) * r, 1.06 - 0.74 * Math.min(1, t * 2.4) + 0.10 * Math.pow(Math.max(0, t - 0.72) / 0.28, 2), cos(w) * r * 0.96 - 0.06]; };
    const cv = new THREE.CatmullRomCurve3(Array.from({ length: 70 }, (_, i) => new THREE.Vector3(...sp(i / 69))));
    for (let i = 0; i < n; i++) { const A = cv.getPointAt(i / n), B = cv.getPointAt((i + 1) / n), L = A.distanceTo(B), k = 0.255 - 0.165 * Math.pow(i / n, 1.25), T3 = B.clone().sub(A).normalize(), up = new THREE.Vector3(0, 1, 0), sd = T3.clone().cross(up).normalize(), C = A.clone().lerp(B, 0.5), S = [[-0.08 * L, k * 0.80, k * 0.80, k * 0.80], [0.12 * L, k * 0.97, k * 0.97, k * 0.97], [0.55 * L, k * 1.05, k * 1.05, k * 1.05], [1.0 * L, k * 0.99, k * 0.99, k * 0.99], [1.10 * L, k * 0.82, k * 0.82, k * 0.82]];
      b.add(bentang(ihLoft(S, 16, 6), A.toArray(), B.toArray()), i % 3 === 2 ? lv : i % 3 === 1 ? sec : arm); const ck = B.clone(), M = new THREE.Matrix4().compose(ck, new THREE.Quaternion().setFromUnitVectors(Z3, T3), new THREE.Vector3(1, 1, 1)); b.add(new THREE.TorusGeometry(k * 1.02, 0.014, 6, 24).applyMatrix4(M), g);
      [1, -1].forEach((e) => { const q = C.clone().addScaledVector(sd, e * k * 0.74).addScaledVector(up, k * 0.68); b.add(ihBall(0.058 - 0.022 * i / n, 12, 9), m.core, q.toArray()); }); }
    const ek = cv.getPointAt(1); nyala(T, T.body, ihBall(0.120, 18, 12), [ek.x, ek.y, ek.z]);
    // piringan debu bintang di bawah ekor
    b.add(ihLoft([[0.06, 1.80, 1.74, 1.74], [0.075, 1.84, 1.78, 1.78], [0.09, 1.80, 1.74, 1.74]], 48, 2), kabut, [0, 0, -0.06]); cincin(b, g, [0, 0.075, -0.06], 1.84, 0.020, [PI / 2, 0, 0], 72);
    for (let i = 0; i < 34; i++) { const t = (i * 0.618) % 1, a = i * 2.4, r = 0.5 + 1.25 * t; b.add(new THREE.OctahedronGeometry(0.018 + 0.016 * ((i * 7) % 5) / 5, 0), i % 3 ? m.core : g, [sin(a) * r, 0.16 + 0.06 * (i % 4), cos(a) * r * 0.96 - 0.06]); }
    // badan tegak dari pusat spiral
    const D = sumbu([0, 1.28, 0.02], 0.04), S = H7([[-0.34, 0.26, 0.25, 0.26], [-0.10, 0.28, 0.26, 0.27], [0.16, 0.24, 0.22, 0.23], [0.44, 0.28, 0.24, 0.25], [0.76, 0.44, 0.30, 0.32], [1.00, 0.42, 0.27, 0.30], [1.14, 0.18, 0.16, 0.17]], 2.2);
    dada(T, D, S, { pecs: [3.1, 5.1], rusuk: 4, naik: 0.25, dada: arm, sabuk: sec, sabuk2: lv, tulang: g, sisi: sec });
    b.add(ihLens(0.170, 0.05), g, D.p(0, 0.82, 0.285), D.r); nyala(T, T.body, new THREE.OctahedronGeometry(0.125, 0).scale(1, 1.2, 0.6), D.p(0, 0.82, 0.335), D.r);
    // perisai tengkuk kunang-kunang betina: lebar bersayap pendek, bertabur bintang
    const Q = H7([[0.80, 0.52, 0.34, 0.44], [0.98, 0.74, 0.38, 0.54], [1.16, 0.66, 0.34, 0.48], [1.28, 0.34, 0.22, 0.28]], 2.2); b.add(ihPlate(Q, { a: [PI - 2.0, PI + 2.0], u: [(c) => 0.2 + 0.5 * sin(PI * c), 2.9], t: 0.060, n: 26, k: 6, round: 0.05, back: true }), arm, D.o, D.r); b.add(ihPlate(Q, { a: [PI - 1.96, PI + 1.96], u: [(c) => 0.08 + 0.5 * sin(PI * c), (c) => 0.26 + 0.5 * sin(PI * c)], t: 0.086, n: 26, k: 1, back: true }), g, D.o, D.r);
    // dua belahan pinggul jadi part kaki: tunas kaki larva yang melipat di atas spiral
    const k1 = kaki(T, [[0.20, 1.16, 0.12], [0.62, 1.02, 0.44], [0.24, 0.72, 0.74]], 1.02, { dua: g, kaki: lv, tapak: 'gantung', zirah: lv });
    const nb = makeNovaNebulaWingMat(m, true, true), bt = [[0.25, 0.5, 0.028, m.core], [0.42, 0.72, 0.022, m.core], [0.50, 0.30, 0.032, m.core], [0.66, 0.60, 0.026, m.core], [0.80, 0.40, 0.030, m.core]];
    sayap(T, { p: [0.28, D.p(0, 0.92, 0)[1], -0.34], L: 1.86, ...kipas(0.52, -0.40), atas: [[0, 0.06], [0.2, 0.20], [0.6, 0.30], [0.88, 0.22], [0.97, 0.10], [1, 0]], bawah: [[0, -0.06], [0.2, -0.24], [0.6, -0.40], [0.88, -0.26], [0.97, -0.10], [1, 0]], mat: nb, urat: g, r: 0.017, amp: 0.06, cepat: 2, buka: 0.05, bintik: bt }); sayap(T, { p: [0.26, D.p(0, 0.66, 0)[1], -0.34], L: 1.62, ...kipas(-0.36, -0.42), atas: [[0, 0.05], [0.2, 0.18], [0.6, 0.26], [0.88, 0.20], [0.97, 0.09], [1, 0]], bawah: [[0, -0.05], [0.2, -0.20], [0.6, -0.34], [0.88, -0.22], [0.97, -0.09], [1, 0]], mat: nb, urat: lv, r: 0.015, amp: 0.08, cepat: 2.4, buka: 0.08, bintik: bt });
    // dua galaksi kecil di atas telapak tangan
    const a1 = lengan(T, D.p(0.48, 0.86, 0.04), [0.34, -0.30, 0.10], [0.56, 0.02, 0.48], 1.20, { sarung: g, bahuMat: arm, tk: 1.0 });
    [1, -1].forEach((s) => { const k = createNovaSpiralGalaxy(m, 0.40, s > 0 ? g : lv), p = new THREE.Group(), q = new THREE.Group(); q.add(k); p.rotation.set(-0.85, s * 0.35, 0); p.position.set(s * 1.10, 2.44, 0.66); p.add(q); T.body.add(p); rig.spinners.push({ mesh: q, dir: s * 0.5, zSpin: true }); rig.corePulseMeshes.push(k.userData.core); });
    { const k = createNovaStarMap(m, 0.60), p = new THREE.Group(); p.position.set(0, 1.66, 0.92); p.add(k); melayang(T, p, 1.66, 0.05, 1.3); rig.corePulseMeshes.push(k.userData.core); }
    const O = D.p(0, 1.50, 0.12); leher(T, D.p(0, 1.10, 0), [O[0], O[1] - 0.16, O[2] - 0.04], 0.095);
    const K = wajah(T, O, 0.02, batok(0.37, 0.38, 0.88, 0.94, 2.2), { face: 0.94, dahi: sec }), h = K.h; mata(T, h, [0.345, 0.03, 0.06], 0.092, [0.58, 1.1, 1.0], 0.4, g);
    // mahkota bulan sabit dan kunang-kunang kecil
    h.add(selang([[-0.40, 0.66, 0.02], [-0.30, 0.38, 0.10], [0, 0.27, 0.14], [0.30, 0.38, 0.10], [0.40, 0.66, 0.02]], (t) => [0.016 + 0.052 * sin(PI * t), 0.016 + 0.034 * sin(PI * t)], 30, 12), g); nyala(T, K.head, new THREE.OctahedronGeometry(0.080, 0), [0, 0.50, 0.11]); [1, -1].forEach((s) => { nyala(T, K.head, ihBall(0.036, 12, 9), [s * 0.405, 0.69, 0.02]); h.add(selang([[s * 0.24, 0.24, 0.08], [s * 0.46, 0.44, 0.16], [s * 0.66, 0.38, 0.22]], meruncing(0.024, 0.014), 14, 8), sec); nyala(T, K.head, new THREE.OctahedronGeometry(0.050, 0), [s * 0.685, 0.37, 0.225]); });
    putar(T, (() => { const q = ihBin(); cincin(q, g, [0, 0, 0], 0.78, 0.016, null, 64); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; q.add(new THREE.OctahedronGeometry(i % 3 ? 0.036 : 0.060, 0), m.core, [cos(a) * 0.78, sin(a) * 0.78, 0]); } return q; })(), [0, O[1] + 0.18, O[2] - 0.44], null, 0.2, true);
    K.selesai(); pixelOrbitDots(T.body, rig, m, 7, 1.50, 1.5, 0.9, 0.5, 0.034); b.into(T.body);
    soket(T, { kepala: [[0, 0.325, -0.10], [0, 1, -0.4], K.head, 0.8], bahu: [[0.14, 0.11, 0.09], [0.5, 0.6, 0.6], a1, 0.9], pinggang: [D.p(0, -0.06, 0.285), [0, 0, 1], null, 0.9], kaki: [[0.46, 1.16, 0.34], [0.4, 0.9, 0.3], k1, 0.8], punggung: [D.p(0, 0.72, -0.40), [0, 0, -1]], lengan: [[0.46, -0.20, 0.30], [0.5, -0.9, 0.2], a1, 0.8], optik: [[0.31, -0.14, 0.20], [0.9, -0.2, 0.6], K.head, 0.65], lutut: [[0.68, 1.04, 0.52], [0.7, 0.4, 0.6], k1, 0.8], rel: [D.p(0, 0.30, -0.29), [0, 0, -1], null, 0.9], fusi: [D.p(0, 0.46, 0.265), [0, 0, 1], null, 0.85], mahkota: [[0, O[1] + 0.98, O[2] - 0.42], [0, 1, 0.2], null, 1.1], energi: [[1.62, 0.50, 0.30], [0.5, 1, 0]], jangkar: [[0, 0.10, 1.72], [0, 0.1, 1], null, 1.3] });
  };

  // =========================================================================
  // 13. FLORA A: belalang daun yang tumbuh jadi pohon redwood. Batangnya rumah, akarnya kaki, sayapnya kanopi
  // =========================================================================
  // Daun tebal di ujung ranting: condong a (putar y), naik n
  const daun = (b, mat, p, L, w, a, naik, o) => { const g = ihLeaf(L, w, 0.055, Object.assign({ arch: L * 0.14, rise: -L * 0.10, cup: w * 0.20, peak: 0.52, root: 0.35, n: 8 }, o)); g.rotateZ(naik); b.add(g, mat, p, [0, a, 0]); };
  E.floraA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm } = T, g = m.gold, kayu = floraWoodMat(m), kulit = m.bark, lumut = floraMossMat(m, 0x2f9e44), muda = docSolid(m, 0x86d94f, 0.5), jend = cahaya(m, 0xffd166, 0.9); T.sec = kayu; mataBaru(T, 0x34d399);
    // batang: melebar di pangkal, beralur kulit kayu tebal
    const B = H7([[0.34, 0.60, 0.56, 0.58], [0.56, 0.74, 0.66, 0.70], [0.86, 0.62, 0.56, 0.60], [1.30, 0.52, 0.47, 0.50], [1.80, 0.50, 0.44, 0.48], [2.16, 0.56, 0.44, 0.50], [2.36, 0.42, 0.36, 0.40]], 2.2);
    b.add(ihLoft(B, 30, 16), fr); for (let i = 0; i < 15; i++) { const a = (i + 0.5) / 15 * PI * 2, d = 0.155 + 0.03 * (i % 3), depan = Math.abs(Math.atan2(sin(a), cos(a))) < 0.55, u0 = depan ? 2.6 : 0.25 + 0.12 * (i % 4), ge = (c) => 0.05 * sin(i * 2.1 + c * 5); b.add(ihPlate(B, { a: [a - d, a + d], u: [(c) => u0 + 0.25 * Math.abs(c * 2 - 1) + ge(c), (c) => 4.5 + 0.3 * (i % 3) - 0.25 * Math.abs(c * 2 - 1)], t: 0.085 + 0.02 * (i % 2), n: 5, k: 12, round: 0.18, back: true }), i % 3 === 1 ? kayu : kulit); }
    b.add(ihPlate(B, { a: [-0.60, 0.60], u: [0.2, 4.4], t: 0.040, n: 12, k: 12, round: 0.08, back: true }), kayu); [-0.42, 0.42].forEach((x) => b.add(ihPlate(B, { a: [x - 0.11, x + 0.11], u: [0.3, 2.9], t: 0.085, n: 4, k: 9, round: 0.25, back: true }), kulit));
    // pintu kecil, jendela, dan undakan melingkar: batang ini bisa ditinggali
    { const z = 0.66; b.add(ihPlate(B, { a: [-0.26, 0.26], u: [0.35, (c) => 2.05 + 0.40 * sin(PI * c)], t: 0.050, n: 12, k: 8, round: 0.05, back: true }), kayu); b.add(ihPlate(B, { a: [-0.19, 0.19], u: [0.5, (c) => 1.92 + 0.34 * sin(PI * c)], t: 0.085, n: 12, k: 8, round: 0.08, back: true }), jend); b.add(ihBone([[0, 0.014], [1, 0.014]], [0, 0.48, z + 0.14], [0, 1.02, z + 0.02], 6, 2), kayu); b.add(ihBone([[0, 0.014], [1, 0.014]], [-0.115, 0.72, z + 0.09], [0.115, 0.72, z + 0.09], 6, 2), kayu); }
    for (let i = 0; i < 11; i++) { const t = i / 10, a = 0.62 + t * 4.3, y = 0.56 + t * 1.24, r = 0.90 - 0.22 * t; b.add(ihLoft([[-0.030, 0.13, 0.090, 0.090], [0, 0.160, 0.110, 0.110], [0.026, 0.140, 0.096, 0.096]], 12, 2), i % 2 ? kayu : g, [sin(a) * r, y, cos(a) * r * 0.94], [0, a + PI / 2, 0]); }
    [[0.95, 1.30], [-1.05, 1.14], [-0.80, 1.72], [2.5, 1.20], [-2.4, 1.50]].forEach(([a, y]) => { const r = 0.64; b.add(ihBall(0.092, 14, 10), jend, [sin(a) * r, y, cos(a) * r * 0.95], [0, a, 0], [0.9, 1.2, 0.45]); b.add(new THREE.TorusGeometry(0.096, 0.022, 7, 22), g, [sin(a) * (r + 0.02), y, cos(a) * (r + 0.02) * 0.95], [0, a, 0], [0.9, 1.2, 1]); });
    // akar jadi kaki: sepasang besar di depan, tiga penopang
    const akar = (q, s, pts, r, mat) => q.add(selang(pts.map((p) => [p[0] * s, p[1], p[2]]), (t) => [r * (1 - 0.72 * t), r * (1 - 0.66 * t)], 20, 11), mat);
    const k1 = [1, -1].map((s) => { const q = ihBin(); akar(q, s, [[0.30, 0.86, 0.26], [0.62, 0.62, 0.46], [0.84, 0.24, 0.62], [1.12, 0.07, 0.84]], 0.215, kulit); akar(q, s, [[0.60, 0.60, 0.42], [0.98, 0.34, 0.50], [1.38, 0.07, 0.48]], 0.140, kayu); akar(q, s, [[0.62, 0.48, 0.52], [0.66, 0.18, 0.86], [0.62, 0.06, 1.14]], 0.120, kayu); q.add(ihBone([[0, 0.19], [0.5, 0.215], [1, 0.18]], [s * 0.50, 0.72, 0.39], [s * 0.57, 0.66, 0.43], 18, 3), g); q.add(ihBall(0.115, 14, 10), lumut, [s * 0.86, 0.30, 0.66], [0, 0, 0], [1.2, 0.6, 1.1]); const isi = ihHipGroup(T.body, [s * 0.34, 0.86, 0.24]); q.into(isi); return isi; });
    [[2.25, 1.40], [PI, 1.55], [-2.25, 1.40]].forEach(([a, R], i) => { const at2 = (r, y, d) => [sin(a + (d || 0)) * r, y, cos(a + (d || 0)) * r]; akar(b, 1, [at2(0.34, 0.80), at2(0.70, 0.46), at2(R * 0.72, 0.16, 0.12), at2(R, 0.06, 0.22)], 0.190, i % 2 ? kayu : kulit); akar(b, 1, [at2(0.66, 0.44), at2(1.0, 0.16, -0.24), at2(R * 0.84, 0.05, -0.34)], 0.110, kayu); });
    [[0.50, 0.98, 0.42, 0.075], [0.58, 0.86, 0.36, 0.055], [-0.56, 1.02, 0.30, 0.070]].forEach(([x, y, z, r]) => { b.add(ihBone([[0, r * 0.32], [1, r * 0.26]], [x, y - 0.02, z], [x * 1.14, y + r * 0.8, z * 1.14], 8, 2), m.warmWhite); b.add(ihLoft([[-0.10 * r, r * 0.5, r * 0.5, r * 0.5], [0, r, r, r], [r * 0.5, r * 0.74, r * 0.74, r * 0.74], [r * 0.78, r * 0.2, r * 0.2, r * 0.2]], 14, 5), jend, [x * 1.14, y + r * 0.8, z * 1.14]); });
    // dada zirah daun, bahu ranting
    const D = sumbu([0, 1.98, 0.02], 0.04), S = H7([[-0.10, 0.40, 0.36, 0.38], [0.14, 0.50, 0.42, 0.42], [0.42, 0.66, 0.44, 0.46], [0.72, 0.70, 0.42, 0.46], [0.94, 0.50, 0.34, 0.38], [1.06, 0.22, 0.2, 0.22]], 2.3);
    dada(T, D, S, { pecs: [2.0, 4.3], rusuk: 2, naik: 0.35, dada: arm, sabuk: muda, sabuk2: arm, tulang: kayu, sisi: kulit }); inti(T, D, 0.58, 0.395, 0.155, null, g);
    [1, -1].forEach((s) => [[0.5, 0.30], [0.95, 0.12], [1.4, 0.36]].forEach(([a, n], i) => daun(b, i % 2 ? muda : arm, D.p(s * 0.58, 0.92 - i * 0.04, -0.06 + i * 0.12), 0.56, 0.30, s > 0 ? 0.6 - a : PI - 0.6 + a, n)));
    const a1 = lengan(T, D.p(0.80, 0.66, 0.08), [0.34, -0.42, 0.14], [0.42, -0.46, 0.68], 1.60, { sarung: kulit, shell: kayu, bahuMat: lumut, bahuR: 1.04, tk: 1.0, bawah: [[0, 0.056], [0.14, 0.092, 0.098], [0.4, 0.106, 0.114], [0.7, 0.084, 0.092], [0.9, 0.096, 0.104], [1, 0.060]] });
    [1, -1].forEach((s, i) => { const q = ihBin(), W = [s * 0.42, -0.46, 0.68]; daun(q, muda, [W[0] - s * 0.05, W[1] + 0.14, W[2] - 0.20], 0.34, 0.17, s > 0 ? 0.5 : PI - 0.5, 0.55); daun(q, arm, [W[0] - s * 0.05, W[1] + 0.13, W[2] - 0.24], 0.28, 0.15, s > 0 ? -0.5 : PI + 0.5, 0.70); q.into(a1[i]); });
    { const f = createFloraFlowerBud(m, 1.5, docSolid(m, 0xffe08a, 0.5), m.core), p = new THREE.Group(); p.position.set(-1.22, 2.44, 1.00); p.rotation.x = 0.5; p.add(f); melayang(T, p, 2.44, 0.04, 1.4); rig.corePulseMeshes.push(f.userData.core); }
    // ranting utama dari punggung menopang tiga lapis kanopi
    const pk = [0, 4.02, -0.34]; b.add(selang([[0, 2.60, -0.34], [0, 3.20, -0.56], [0, 3.72, -0.50], pk], meruncing(0.230, 0.120), 20, 12), kulit); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2 + 0.22, A = [0, 3.40 + 0.10 * (i % 2), -0.54], Bt = [cos(a) * 1.02, 3.92 + 0.10 * (i % 3), -0.36 + sin(a) * 0.92]; b.add(selang([A, [Bt[0] * 0.5, 3.68, (A[2] + Bt[2]) / 2], Bt], meruncing(0.092, 0.040), 12, 9), i % 2 ? kayu : kulit); }
    [[13, 1.54, 0.58, 3.92, -0.06, 0.34], [12, 1.30, 0.52, 4.12, 0.06, 0.28], [10, 1.04, 0.46, 4.34, 0.24, 0.22], [8, 0.78, 0.38, 4.54, 0.52, 0.16], [5, 0.52, 0.28, 4.70, 1.02, 0.06]].forEach(([n, L, w, y, naik, r], li) => { for (let i = 0; i < n; i++) { const a = (i + li * 0.5) / n * PI * 2; daun(b, (i + li) % 3 === 0 ? muda : (i + li) % 3 === 1 ? arm : lumut, [cos(a) * r, y, -0.34 - sin(a) * r], L, w, a, naik); } }); b.add(ihBall(0.42, 18, 12), lumut, [0, 4.30, -0.34], [0, 0, 0], [1.1, 0.9, 1.1]); cincin(b, g, [0, 3.98, -0.34], 0.92, 0.024, [PI / 2, 0, 0], 60);
    // lentera kepompong bergantung di bawah kanopi
    [[1.28, 3.72, 0.10, 0.30], [-1.24, 3.76, 0.16, 0.42], [0.96, 3.74, -1.16, 0.36], [-1.02, 3.78, -1.12, 0.26]].forEach(([x, y, z, L], i) => { const q = ihBin(), p = new THREE.Group(); q.add(ihBone([[0, 0.010], [1, 0.010]], [0, 0, 0], [0, -L, 0], 6, 1), g); q.add(ihLoft([[-0.34, 0.03, 0.03, 0.03], [-0.24, 0.10, 0.10, 0.10], [-0.10, 0.13, 0.13, 0.13], [0, 0.07, 0.07, 0.07]], 16, 6), jend, [0, -L, 0]); [-0.24, -0.10].forEach((v, j) => q.add(new THREE.TorusGeometry(j ? 0.132 : 0.104, 0.013, 6, 22).rotateX(PI / 2), g, [0, -L + v, 0])); q.add(ihLoft([[-0.03, 0.09, 0.09, 0.09], [0.03, 0.05, 0.05, 0.05], [0.06, 0.02, 0.02, 0.02]], 12, 2), i % 2 ? arm : muda, [0, -L, 0]); q.into(p); p.position.set(x, y, z); melayang(T, p, y, 0.018, 1.1 + i * 0.2); });
    // dua pasang sayap daun besar
    const wm = docSolid(m, 0x3fbf63, 0.45), va = [[0, 0.05], [0.14, 0.20], [0.42, 0.37], [0.68, 0.34], [0.88, 0.18], [0.97, 0.07], [1, 0]], vb = [[0, -0.05], [0.14, -0.20], [0.42, -0.38], [0.68, -0.34], [0.88, -0.18], [0.97, -0.07], [1, 0]];
    sayap(T, { p: [0.42, D.p(0, 0.60, 0)[1], -0.46], L: 1.66, ...kipas(0.16, -0.34), atas: va, bawah: vb, mat: wm, urat: muda, r: 0.020, cekung: 0.07, th: 0.030, amp: 0.045, cepat: 1.4, buka: 0.04 }); sayap(T, { p: [0.40, D.p(0, 0.26, 0)[1], -0.46], L: 1.36, ...kipas(-0.50, -0.36), atas: va, bawah: vb, mat: lumut, urat: g, r: 0.018, cekung: 0.07, th: 0.030, amp: 0.060, cepat: 1.6, buka: 0.06 });
    const O = D.p(0, 1.36, 0.28); leher(T, D.p(0, 0.98, 0.04), [O[0], O[1] - 0.16, O[2] - 0.05], 0.140);
    const K = wajah(T, O, 0, H7([[-0.35, 0.16, 0.22, 0.17], [-0.26, 0.31, 0.35, 0.28], [-0.08, 0.41, 0.41, 0.37], [0.08, 0.44, 0.40, 0.40], [0.20, 0.40, 0.36, 0.38], [0.29, 0.26, 0.24, 0.28], [0.33, 0.08, 0.08, 0.09]], 2.3), { face: 0.98, helm: kulit, dahi: arm, rim: kayu }), h = K.h; mata(T, h, [0.435, 0.03, 0.05], 0.105, [0.62, 1.1, 1.0], 0.4, kayu);
    [1, -1].forEach((s) => { daun(h, arm, [s * 0.16, 0.24, 0.20], 0.50, 0.24, s > 0 ? 0.35 : PI - 0.35, 0.72); daun(h, muda, [s * 0.22, 0.16, 0.16], 0.44, 0.20, s > 0 ? 0.1 : PI - 0.1, 0.34); h.add(selang([[s * 0.12, -0.28, 0.32], [s * 0.20, -0.40, 0.36], [s * 0.12, -0.52, 0.32]], meruncing(0.046, 0.018), 10, 8), lumut); }); h.add(selang([[0, -0.28, 0.34], [0, -0.44, 0.38], [0, -0.60, 0.33]], meruncing(0.056, 0.020), 10, 8), lumut); nyala(T, K.head, new THREE.OctahedronGeometry(0.060, 0).scale(1, 1.4, 0.7), [0, 0.265, 0.345]);
    K.selesai(); pixelOrbitDots(T.body, rig, m, 8, 1.66, 2.4, 1.2, 0.35, 0.036); b.into(T.body);
    rig.keluar = { arah: [0, 0.25, 1], atap: 3.60 };
    soket(T, { kepala: [[0, 0.155, 0.415], [0, 0.66, 0.75], K.head, 0.7], bahu: [[0.18, 0.06, 0.16], [0.6, 0.2, 0.9], a1], pinggang: [[0, 1.86, 0.52], [0, 0, 1]], kaki: [[0.60, 0.86, 0.50], [0.5, 0.6, 0.7], k1], punggung: [D.p(0, 0.44, -0.50), [0, 0, -1]], lengan: [[0.42, -0.38, 0.40], [1, 0.3, 0], a1, 0.9], optik: [[0.33, -0.15, 0.25], [0.9, -0.2, 0.6], K.head, 0.7], lutut: [[0.82, 0.48, 0.66], [0.5, 0.7, 0.6], k1, 0.9], rel: [[0, 1.50, -0.58], [0, 0, -1]], fusi: [D.p(0, 0.28, 0.45), [0, 0, 1]], mahkota: [[0, 5.14, -0.34], [0, 1, 0.2], null, 1.2], energi: [[0.64, 1.16, -0.02], [1, 0.1, 0]], jangkar: [[0, 0.94, -0.68], [0, 0.2, -1], null, 1.4] });
  };

  // =========================================================================
  // 14. FLORA B: Ratu Kanopi. Bunga lonceng terbalik yang melayang: rok mahkota bunga, benang sari bercahaya, sayap kelopak
  // =========================================================================
  E.floraB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec } = T, g = m.gold, kel = makeFloraPetalWingMat(m, true, true), krem = docSolid(m, 0xfff0f6, 0.55), muda = docSolid(m, 0x5eead4, 0.45), ungu = docSolid(m, 0xa855c9, 0.4), rona = docSolid(m, 0xf490bf, 0.45); mataBaru(T, 0xf472b6);
    const D = sumbu([0, 2.10, 0.02], 0.04), S = H7([[-0.14, 0.18, 0.16, 0.17], [0.04, 0.23, 0.20, 0.21], [0.28, 0.23, 0.20, 0.21], [0.56, 0.36, 0.27, 0.28], [0.78, 0.40, 0.26, 0.28], [0.92, 0.26, 0.19, 0.20], [1.02, 0.12, 0.12, 0.12]], 2.2);
    dada(T, D, S, { pecs: [2.5, 4.6], rusuk: 3, naik: 0.25, dada: arm, sabuk: muda, sabuk2: sec, tulang: g, sisi: sec }); inti(T, D, 0.62, 0.255, 0.110, null, g);
    // mahkota bunga bertumpuk: lonceng dalam, lonceng tengah, lalu lima kelopak luar yang melengkung naik
    const L1 = H7([[1.00, 0.56, 0.52, 0.52], [1.08, 0.60, 0.56, 0.56], [1.34, 0.56, 0.52, 0.52], [1.66, 0.42, 0.39, 0.39], [1.94, 0.24, 0.22, 0.22], [2.06, 0.18, 0.17, 0.17]], 2), L2 = L1.map((q) => [q[0] + 0.20 * (2.06 - q[0]) / 1.06, q[1] * 1.13 + 0.01, q[2] * 1.13 + 0.01, q[3] * 1.13 + 0.01, 0, 0, 2]);
    b.add(ihLoft([[1.50, 0.20, 0.19, 0.19], [1.70, 0.34, 0.32, 0.32], [1.98, 0.20, 0.18, 0.18]], 24, 5), fr);
    for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2, d = 0.50; b.add(ihPlate(L1, { a: [a - d, a + d], u: [(c) => 0.10 + 1.05 * Math.pow(Math.abs(c * 2 - 1), 2.4), 4.8], t: 0.034 + 0.012 * (i % 2), n: 12, k: 10, round: 0.05, back: true }), i % 2 ? ungu : rona); }
    for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * PI * 2, d = 0.52; b.add(ihPlate(L2, { a: [a - d, a + d], u: [(c) => 1.10 + 1.3 * Math.pow(Math.abs(c * 2 - 1), 2.2), 4.9], t: 0.044 + 0.012 * (i % 2), n: 12, k: 9, round: 0.05, back: true }), i % 2 ? sec : rona); }
    [1, -1].forEach((s) => { const q = ihBin(), LU = [0.62, 1.40, 2.20], isi = ihHipGroup(T.body, [s * 0.24, 1.90, 0]); LU.forEach((a, i) => { const ry = s > 0 ? a - PI / 2 : -PI / 2 - a, L = 1.22 - 0.06 * i, pd = ihLeaf(L, 0.47, 0.060, { arch: -0.42, rise: 0.10, cup: 0.10, peak: 0.50, root: 0.40, n: 12 }); pd.rotateZ(-0.16); q.add(pd, i % 2 ? arm : sec, [s * sin(a) * 0.20, 1.93, cos(a) * 0.20], [0, ry, 0]); const U = [0, 0.25, 0.5, 0.75, 0.97].map((t) => { const x = L * t, y = -0.42 * Math.sin(PI * t) + 0.10 * t * t + 0.055, c = cos(-0.16), n = sin(-0.16), X = x * c - y * n, Y = x * n + y * c; return [s * sin(a) * (0.20 + X), 1.93 + Y, cos(a) * (0.20 + X)]; }); q.add(selang(U, (t) => 0.020 - 0.008 * t, 16, 7), g); q.add(ihBall(0.036, 10, 8), m.core, [U[4][0], U[4][1] - 0.01, U[4][2]]); }); q.into(isi); (T.kk = T.kk || []).push(isi); }); cincin(b, g, [0, 1.98, 0], 0.235, 0.030, [PI / 2, 0, 0], 40);
    // benang sari bergantung, ujungnya kantong serbuk bercahaya
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + 0.3, r = i % 3 === 0 ? 0.10 : 0.26, L = i % 3 === 0 ? 0.24 : 0.50 + 0.12 * (i % 2), e = [sin(a) * r * 1.5, L, cos(a) * r * 1.5]; b.add(selang([[sin(a) * 0.10, 1.66, cos(a) * 0.10], [sin(a) * r, 1.10, cos(a) * r], e], () => 0.017, 14, 7), i % 2 ? rona : g); nyala(T, T.body, ihBall(i % 3 === 0 ? 0.070 : 0.054, 14, 10), e); if (i % 3 === 0) b.add(ihLoft([[0, 0.05, 0.05, 0.05], [0.05, 0.062, 0.062, 0.062], [0.13, 0.02, 0.02, 0.02]], 12, 3), g, [e[0], e[1] + 0.02, e[2]]); }
    // sayap kelopak bio-luminesen
    const wa = [[0, 0.05], [0.16, 0.24], [0.45, 0.44], [0.74, 0.46], [0.92, 0.32], [0.99, 0.16], [0.97, 0.02]], wb = [[0, -0.05], [0.16, -0.20], [0.45, -0.36], [0.74, -0.38], [0.92, -0.26], [0.99, -0.12], [0.97, 0.02]];
    sayap(T, { p: [0.26, D.p(0, 0.72, 0)[1], -0.26], L: 1.76, ...kipas(0.62, -0.18), atas: wa, bawah: wb, mat: kel, urat: g, r: 0.018, cekung: 0.07, amp: 0.07, cepat: 2.0, buka: 0.05, bintik: [[0.40, 0.5, 0.034, m.core], [0.58, 0.68, 0.042, m.core], [0.60, 0.32, 0.036, m.core], [0.78, 0.5, 0.046, m.core]] }); sayap(T, { p: [0.24, D.p(0, 0.50, 0)[1], -0.28], L: 1.52, ...kipas(-0.14, -0.20), atas: wa, bawah: wb, mat: kel, urat: muda, r: 0.016, cekung: 0.07, amp: 0.09, cepat: 2.2, buka: 0.08, bintik: [[0.44, 0.5, 0.034, m.core], [0.66, 0.66, 0.040, m.core], [0.66, 0.34, 0.036, m.core]] });
    const a1 = lengan(T, D.p(0.42, 0.72, 0.03), [0.30, -0.28, 0.08], [0.58, -0.12, 0.42], 1.12, { sarung: muda, bahuMat: arm, tk: 1.0 }); [1, -1].forEach((s, i) => { const q = ihBin(); [[0.2, 0.30], [0.9, 0.16], [-0.5, 0.18]].forEach(([a, n], j) => daun(q, j ? muda : arm, [s * 0.02, 0.06, 0.0], 0.28, 0.16, s > 0 ? a : PI - a, n)); q.into(a1[i]); });
    { const f = createFloraFlowerBud(m, 2.0, rona, m.core), p = new THREE.Group(); p.position.set(1.14, 2.88, 0.62); p.rotation.set(0.5, 0, -0.2); p.add(f); melayang(T, p, 2.88, 0.05, 1.3); rig.corePulseMeshes.push(f.userData.core); } { const f = createFloraFlowerBud(m, 1.7, krem, m.core), p = new THREE.Group(); p.position.set(-1.12, 2.90, 0.62); p.rotation.set(0.5, 0, 0.2); p.add(f); melayang(T, p, 2.90, 0.05, 1.5); rig.corePulseMeshes.push(f.userData.core); }
    const O = D.p(0, 1.40, 0.10); leher(T, D.p(0, 0.98, 0), [O[0], O[1] - 0.17, O[2] - 0.04], 0.085);
    const K = wajah(T, O, 0.03, H7([[-0.35, 0.11, 0.17, 0.12], [-0.26, 0.24, 0.29, 0.22], [-0.10, 0.35, 0.37, 0.32], [0.06, 0.40, 0.38, 0.37], [0.19, 0.37, 0.35, 0.36], [0.29, 0.24, 0.23, 0.27], [0.33, 0.08, 0.08, 0.09]], 2.2), { face: 0.94, dahi: muda }), h = K.h; mata(T, h, [0.380, 0.03, 0.05], 0.096, [0.60, 1.15, 1.0], 0.4, g);
    // tajuk ratu: mahkota daun, kelopak, dan satu putik
    for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.34, L = 0.62 - 0.045 * Math.abs(i - 4); const A = [sin(a) * 0.32, 0.20, 0.10 + cos(a) * 0.14], Bt = [sin(a) * (0.34 + L * 0.85), 0.22 + cos(a) * L, -0.02]; h.add(ihBone([[0, 0.040, 0.022], [0.35, 0.105, 0.030], [0.65, 0.090, 0.028], [1, 0.016, 0.014]], A, Bt, 12, 8), i % 2 ? rona : arm); if (!(i % 2)) nyala(T, K.head, ihBall(0.030, 10, 8), Bt); } h.add(ihPlate(H7([[0.15, 0.43, 0.41, 0.42], [0.22, 0.41, 0.39, 0.40], [0.28, 0.35, 0.33, 0.35]]), { a: [-PI, PI], u: [0.1, 1.1], t: 0.044, n: 30, k: 2, back: true }), g); nyala(T, K.head, new THREE.OctahedronGeometry(0.062, 0).scale(1, 1.3, 0.7), [0, 0.235, 0.435]);
    [1, -1].forEach((s) => { h.add(selang([[s * 0.20, 0.22, 0.26], [s * 0.42, 0.40, 0.48], [s * 0.66, 0.34, 0.60], [s * 0.74, 0.20, 0.58]], meruncing(0.022, 0.013), 18, 7), muda); nyala(T, K.head, ihBall(0.040, 12, 9), [s * 0.745, 0.18, 0.578]); });
    // kanopi payung: lingkar daun dan bunga yang berputar pelan di atas ratu
    { const q = ihBin(); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; daun(q, i % 2 ? arm : muda, [cos(a) * 0.62, 0, -sin(a) * 0.62], 0.46, 0.22, a + 0.45, 0.10); } cincin(q, g, [0, 0, 0], 0.62, 0.020, [PI / 2, 0, 0], 52); for (let i = 0; i < 4; i++) { const a = (i + 0.5) / 4 * PI * 2, c = [cos(a) * 0.62, 0.05, sin(a) * 0.62]; for (let j = 0; j < 5; j++) { const u = j / 5 * PI * 2; q.add(ihBall(0.064, 9, 7), i % 2 ? krem : rona, [c[0] + cos(u) * 0.072, c[1], c[2] + sin(u) * 0.072], [0, -u, 0], [1.3, 0.5, 0.9]); } q.add(ihBall(0.044, 10, 8), m.core, [c[0], c[1] + 0.02, c[2]]); } putar(T, q, [0, O[1] + 0.98, O[2] - 0.10], [0.12, 0, 0], 0.25); }
    K.selesai(); pixelOrbitDots(T.body, rig, m, 11, 1.40, 1.9, 1.3, 0.4, 0.034); b.into(T.body);
    soket(T, { kepala: [[0, 0.33, -0.14], [0, 1, -0.4], K.head, 0.8], bahu: [[0.13, 0.04, 0.13], [0.6, 0.2, 0.9], a1, 0.85], pinggang: [D.p(0, 0.08, 0.225), [0, 0, 1], null, 0.85], kaki: [[0.50, 1.62, 0.34], [0.5, 0.8, 0.5], T.kk, 0.9], punggung: [D.p(0, 0.60, -0.31), [0, 0, -1], null, 0.9], lengan: [[0.46, -0.20, 0.27], [0.6, -0.8, 0.3], a1, 0.75], optik: [[0.315, -0.15, 0.20], [0.9, -0.2, 0.6], K.head, 0.65], lutut: [[0.88, 1.53, 0.18], [0.2, 1, 0.1], T.kk, 0.9], rel: [D.p(0, 0.20, -0.25), [0, 0, -1], null, 0.9], fusi: [D.p(0, 0.38, 0.245), [0, 0, 1], null, 0.8], mahkota: [[0, O[1] + 1.02, O[2] + 0.50], [0, 0.5, 1], null, 1.0], energi: [[0.50, 1.22, 0.38], [0.8, 0.1, 0.6], null, 0.9], jangkar: [[0, 1.34, -0.66], [0, 0.2, -1], null, 1.3] });
  };

  // =========================================================================
  // 15. TURBO A: capung purba raksasa sebagai giroskop hidup. Delapan sayap jadi delapan arah mata angin, ekornya unting-unting
  // =========================================================================
  // Cincin giroskop: gelang berpenampang kotak tumpul, tanda derajat, dan poros
  const gelang = (q, r, t, A, B, n, M) => { q.add(new THREE.TorusGeometry(r, t, 10, ihFokus(80, 40)).scale(1, 1, 1.7), A); q.add(new THREE.TorusGeometry(r, t * 1.16, 6, ihFokus(80, 40)).scale(1, 1, 0.5), B); for (let i = 0; i < n; i++) { const a = i / n * PI * 2, k = i % (n / 4) === 0; q.add(ihBone([[0, k ? 0.030 : 0.012], [1, k ? 0.014 : 0.010]], [cos(a) * (r - t), sin(a) * (r - t), 0], [cos(a) * (r - t - (k ? 0.15 : 0.06)), sin(a) * (r - t - (k ? 0.15 : 0.06)), 0], k ? 10 : 6, 1), k ? M : B); } };
  E.turboA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm } = T, g = m.gold, bt = turboSlateMat(m), krem = docSolid(m, 0xfff3d6, 0.55), langit = docSolid(m, 0x38bdf8, 0.35); T.sec = krem; mataBaru(T, 0x38bdf8);
    const D = sumbu([0, 1.96, 0.02], 0.04), S = H7([[-0.16, 0.22, 0.20, 0.22], [0.02, 0.32, 0.29, 0.32], [0.30, 0.40, 0.34, 0.40], [0.62, 0.54, 0.36, 0.44], [0.86, 0.52, 0.32, 0.40], [1.02, 0.32, 0.24, 0.28], [1.10, 0.14, 0.14, 0.14]], 2.3);
    dada(T, D, S, { pecs: [2.3, 4.6], rusuk: 2, naik: 0.25, dada: arm, sabuk: krem, sabuk2: arm, tulang: g, sisi: bt });
    b.add(ihLens(0.215, 0.055), bt, D.p(0, 0.62, 0.325), D.r); cincin(b, g, D.p(0, 0.62, 0.385), 0.205, 0.022, D.r, 40); { const q = ihBin(); [0, 1, 2, 3].forEach((i) => { const a = i / 4 * PI * 2; q.add(ihBone([[0, 0.030, 0.018], [0.3, 0.038, 0.020], [1, 0.010, 0.010]], [0, 0, 0], [cos(a) * 0.165, sin(a) * 0.165, 0], 8, 3), i % 2 ? krem : langit); }); putar(T, q, D.p(0, 0.62, 0.405), D.r, 0.35, true); nyala(T, T.body, ihLens(0.070, 0.050), D.p(0, 0.62, 0.395), D.r); }
    // ekor tegak lurus: unting-unting beruas dengan pemberat emas
    for (let i = 0; i < 8; i++) { const y = 1.76 - i * 0.168, k = 0.168 - 0.010 * i + (i > 5 ? 0.012 : 0); b.add(ihLoft([[-0.150, k * 0.74, k * 0.74, k * 0.74], [-0.125, k * 0.98, k * 0.98, k * 0.98], [-0.06, k, k, k], [-0.02, k * 0.93, k * 0.93, k * 0.93], [0, k * 0.70, k * 0.70, k * 0.70]], 20, 6), i % 3 === 2 ? krem : i % 3 === 1 ? bt : arm, [0, y, 0]); cincin(b, g, [0, y - 0.160, 0], k * 0.84, 0.014, [PI / 2, 0, 0], 28); } b.add(ihBone([[0, 0.085], [1, 0.060]], [0, 1.90, 0], [0, 0.40, 0], 12, 6), fr);
    b.add(ihLoft([[-0.40, 0.022, 0.022, 0.022], [-0.34, 0.050, 0.050, 0.050], [-0.12, 0.150, 0.150, 0.150], [-0.02, 0.165, 0.165, 0.165], [0.04, 0.130, 0.130, 0.130], [0.09, 0.07, 0.07, 0.07]], 24, 10), g, [0, 0.38, 0]); nyala(T, T.body, ihBall(0.040, 12, 9), [0, -0.01, 0]); [0, 1, 2, 3].forEach((i) => { const a = i / 4 * PI * 2; b.add(ihBone([[0, 0.016], [1, 0.010]], [cos(a) * 0.150, 0.38, sin(a) * 0.150], [cos(a) * 0.052, 0.07, sin(a) * 0.052], 6, 2), bt); });
    // tiga gelang giroskop: besar di belakang, rebah di pinggang, kecil miring
    { const q = ihBin(); gelang(q, 1.92, 0.046, g, arm, 48, m.core); b.add(ihBone([[0, 0.085], [0.5, 0.11], [1, 0.085]], [0, 4.02, -0.56], [0, 4.20, -0.56], 16, 3), arm); putar(T, q, [0, 2.16, -0.56], null, 0.06, true); }
    { const q = ihBin(); gelang(q, 0.92, 0.036, bt, g, 24, m.core); [0, PI].forEach((a) => q.add(ihBall(0.082, 14, 10), g, [cos(a) * 0.92, sin(a) * 0.92, 0])); putar(T, q, [0, 1.26, 0], [PI / 2 - 0.16, 0, 0], 0.25, true); } { const q = ihBin(); gelang(q, 0.66, 0.030, arm, g, 16, m.core); putar(T, q, [0, 1.00, 0], [PI / 2 + 0.34, 0.24, 0], -0.35, true); }
    // delapan sayap: U, TL, T, TG, S, BD, B, BL dalam kipas simetris
    const wm = makeTurboWingMat(m, false, true), wa = [[0, 0.04], [0.15, 0.09], [0.5, 0.125], [0.82, 0.130], [0.95, 0.085], [1, 0.01]], wb = [[0, -0.05], [0.15, -0.14], [0.5, -0.165], [0.82, -0.115], [0.95, -0.060], [1, 0.0]];
    [[1.02, 1.80, 0.88], [0.44, 2.02, 0.76], [-0.10, 2.02, 0.60], [-0.62, 1.74, 0.44]].forEach(([a, L, y], i) => sayap(T, { p: [0.34 - 0.02 * i, D.p(0, y, 0)[1], -0.36], L, ...kipas(a, -0.10), atas: wa, bawah: wb, mat: wm, urat: i % 2 ? g : bt, r: 0.015, lintang: 5, cekung: 0.02, amp: 0.10, cepat: 5 + i * 0.4, buka: 0.05, bintik: [[0.88, 0.62, 0.052, arm, 0.03]] }));
    [1, -1].forEach((s) => b.add(ihBone([[0, 0.12], [0.5, 0.15], [1, 0.11]], D.p(s * 0.34, 0.38, -0.34), D.p(s * 0.32, 0.94, -0.34), 14, 4), bt));
    const a1 = lengan(T, D.p(0.60, 0.72, 0.06), [0.28, -0.36, 0.12], [0.36, -0.20, 0.62], 1.34, { satu: 1, sarung: krem, shell: bt, bahuMat: arm })[0], a2 = lengan(T, D.p(0.60, 0.72, 0.06), [0.34, -0.34, 0.10], [0.50, -0.26, 0.58], 1.34, { satu: -1, sarung: krem, shell: bt, bahuMat: arm })[0];
    const k1 = kaki(T, [[0.20, 1.80, 0.12], [0.44, 1.46, 0.46], [0.24, 1.02, 0.50]], 1.10, { dua: krem, kaki: bt, shell: bt, tapak: 'gantung', zirah: g });
    { const k = createTurboRouteCompass(m, 1.30, true), p = new THREE.Group(); p.position.set(-1.28, 2.62, 0.96); p.rotation.set(-0.30, 0.25, 0); p.add(k); melayang(T, p, 2.62, 0.05, 1.2); } { const k = createTurboWindRibbon(m, 1.46, 0.60, false), p = new THREE.Group(); p.position.set(0, 1.34, 0); p.add(k); T.body.add(p); rig.spinners.push({ mesh: p, dir: 0.3, zSpin: false }); }
    const O = D.p(0, 1.42, 0.12); leher(T, D.p(0, 1.04, 0.02), [O[0], O[1] - 0.17, O[2] - 0.04], 0.115);
    const K = wajah(T, O, 0, H7([[-0.31, 0.16, 0.22, 0.16], [-0.23, 0.31, 0.34, 0.27], [-0.08, 0.42, 0.39, 0.36], [0.08, 0.46, 0.39, 0.40], [0.20, 0.41, 0.35, 0.38], [0.28, 0.26, 0.23, 0.28], [0.32, 0.08, 0.08, 0.09]], 2.2), { face: 0.96, dahi: krem, rim: g }), h = K.h; mata(T, h, [0.405, 0.12, 0.10], 0.185, [0.72, 1.05, 1.0], 0.5, g);
    // kacamata penerbang emas di dahi, tali kulit, dan jambul baling-baling
    { const q = createTurboGoggles(m, 1.50, true); q.position.set(0, 0.300, 0.300); q.rotation.x = -0.62; K.head.add(q); (q.userData.glows || []).forEach((x) => rig.corePulseMeshes.push(x)); h.add(ihPlate(H7([[0.16, 0.45, 0.42, 0.42], [0.24, 0.40, 0.37, 0.38]]), { a: [0.55, PI * 2 - 0.55], u: [0, 1], t: 0.040, n: 24, k: 1, back: true }), bt); }
    [1, -1].forEach((s) => { h.add(ihBone([[0, 0.030], [0.5, 0.024], [1, 0.014]], [s * 0.10, 0.26, 0.10], [s * 0.20, 0.62, 0.02], 8, 3), bt); nyala(T, K.head, ihBall(0.040, 12, 9), [s * 0.205, 0.645, 0.015]); });
    { const q = ihBin(); cincin(q, g, [0, 0, 0], 0.66, 0.020, null, 56); [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => { const a = i / 8 * PI * 2, L = i % 2 ? 0.12 : 0.24; q.add(ihBone([[0, 0.030, 0.016], [0.4, 0.045, 0.020], [1, 0.012, 0.010]], [cos(a) * 0.68, sin(a) * 0.68, 0], [cos(a) * (0.68 + L), sin(a) * (0.68 + L), 0], 8, 3), i % 2 ? krem : i ? g : m.core); }); putar(T, q, [0, O[1] + 0.12, O[2] - 0.44], null, 0.15, true); }
    K.selesai(); pixelOrbitDots(T.body, rig, m, 6, 1.62, 1.6, 0.8, 0.8, 0.034); b.into(T.body);
    soket(T, { kepala: [[0, 0.33, -0.10], [0, 1, -0.3], K.head, 0.85], bahu: [[0.16, 0.06, 0.15], [0.6, 0.2, 0.9], [a1, a2], 0.95], pinggang: [D.p(0, 0.04, 0.315), [0, 0, 1], null, 0.9], kaki: [[0.38, 1.64, 0.36], [0.6, 0.6, 0.5], k1, 0.8], punggung: [D.p(0, 0.66, -0.46), [0, 0, -1]], lengan: [[0.34, -0.28, 0.36], [1, 0.3, 0], [a1, a2], 0.85], optik: [[0.335, -0.17, 0.22], [0.9, -0.2, 0.6], K.head, 0.65], lutut: [[0.48, 1.44, 0.56], [0.6, 0.1, 0.8], k1, 0.75], rel: [D.p(0, 0.28, -0.43), [0, 0, -1], null, 0.9], fusi: [D.p(0, 0.30, 0.375), [0, 0, 1], null, 0.9], mahkota: [[0, 4.22, -0.56], [0, 1, 0], null, 1.1], energi: [[0.16, 1.06, 0.0], [1, 0, 0.2], null, 0.8], jangkar: [[0, 0.40, -0.17], [0, 0, -1], null, 1.2] });
  };

  // =========================================================================
  // 16. TURBO B: capung jarum helikopter sebagai layang-layang naga. Ekor panjang berkelok, empat pasang sayap mengecil sampai ujung
  // =========================================================================
  E.turboB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec } = T, g = m.gold, bt = turboSlateMat(m), krem = docSolid(m, 0xeafcff, 0.5), kar = docSolid(m, 0xff9f9a, 0.45), kain = docGlass(m, 0xffc2b8, 0xff8a7a, 0.45, 0.66); mataBaru(T, 0x22d3ee);
    const D = sumbu([0, 2.44, 0.18], 0.24), S = H7([[-0.20, 0.14, 0.14, 0.15], [0.0, 0.22, 0.21, 0.23], [0.30, 0.28, 0.26, 0.30], [0.60, 0.36, 0.27, 0.32], [0.80, 0.34, 0.24, 0.28], [0.94, 0.20, 0.17, 0.18], [1.00, 0.10, 0.1, 0.1]], 2.2);
    dada(T, D, S, { pecs: [2.4, 4.7], rusuk: 2, naik: 0.25, dada: arm, sabuk: krem, sabuk2: sec, tulang: g, sisi: bt }); inti(T, D, 0.58, 0.255, 0.100, null, g);
    // ekor: lintasan berkelok kiri kanan seperti ekor layang-layang
    const jl = [[0, 2.32, 0.02], [0.02, 1.96, -0.24], [0.34, 1.58, -0.36], [0.46, 1.20, -0.34], [0.06, 0.90, -0.30], [-0.48, 0.70, -0.28], [-0.62, 0.36, -0.22], [-0.20, 0.14, -0.12], [0.40, 0.12, 0.02], [0.86, 0.30, 0.10]], cv = new THREE.CatmullRomCurve3(jl.map((q) => new THREE.Vector3(...q))), n = 17;
    b.add(selang(jl, (t) => 0.080 - 0.040 * t, 60, 9), fr); for (let i = 0; i < n; i++) { const A = cv.getPointAt(i / n + 0.006), B = cv.getPointAt((i + 1) / n - 0.006), L = A.distanceTo(B), k = 0.142 - 0.078 * i / n; b.add(bentang(ihLoft([[0, k * 0.74, k * 0.74, k * 0.74], [L * 0.14, k, k, k], [L * 0.60, k * 0.98, k * 0.98, k * 0.98], [L * 0.88, k * 1.04, k * 1.04, k * 1.04], [L, k * 0.74, k * 0.74, k * 0.74]], 14, 6), A.toArray(), B.toArray()), i % 4 === 3 ? sec : i % 4 === 1 ? krem : i % 4 === 2 ? bt : arm); }
    // kipas layang-layang di ujung ekor: lima bilah kain berangka emas
    { const e = cv.getPointAt(1), t = cv.getTangentAt(1); nyala(T, T.body, ihBall(0.066, 14, 10), [e.x + t.x * 0.05, e.y + t.y * 0.05, e.z]); [-0.9, -0.45, 0, 0.45, 0.9].forEach((a, i) => { const q = new THREE.Vector3(t.x, t.y, t.z).applyAxisAngle(Z3, a), L = 0.62 - 0.14 * Math.abs(a), A = [e.x + q.x * 0.06, e.y + q.y * 0.06, e.z], B = [e.x + q.x * L, e.y + q.y * L, e.z + 0.02]; b.add(ihBone([[0, 0.022, 0.012], [0.45, 0.082, 0.016], [0.8, 0.070, 0.014], [1, 0.016, 0.010]], A, B, 12, 7), i % 2 ? sec : arm); b.add(ihBall(0.026, 10, 8), g, B); }); }
    // empat pasang sayap: dua di dada, dua di ekor sebagai pita layang-layang
    const wm = makeTurboWingMat(m, true, true), wa = [[0, 0.02], [0.2, 0.045], [0.5, 0.105], [0.80, 0.150], [0.94, 0.100], [1, 0.01]], wb = [[0, -0.02], [0.2, -0.045], [0.5, -0.095], [0.80, -0.120], [0.94, -0.075], [1, 0]];
    [[0.58, 2.10, 0.78], [0.06, 1.96, 0.56]].forEach(([a, L, y], i) => sayap(T, { p: [0.24, D.p(0, y, 0)[1], D.p(0, y, -0.28)[2]], L, ...kipas(a, -0.12), atas: wa, bawah: wb, mat: wm, urat: g, r: 0.014, lintang: 5, cekung: 0.02, amp: 0.13, cepat: 5.5, buka: 0.05, bintik: [[0.86, 0.55, 0.066, sec, 0.03], [0.86, 0.55, 0.036, m.core, 0.045]] }));
    [[0.235, 1.34, 0.04], [0.52, 0.94, -0.06]].forEach(([t, L, z], i) => { const c = cv.getPointAt(t); b.add(ihBall(0.118 - 0.02 * i, 14, 10), g, [c.x, c.y, c.z]); [1, -1].forEach((s) => sayap(T, { satu: s, p: [s * c.x + 0.10, c.y, c.z - 0.02], L, ...kipas(i ? 0.24 : -0.16, z), atas: wa, bawah: wb, mat: wm, urat: i ? sec : g, r: 0.013, lintang: 4, cekung: 0.02, amp: 0.15, cepat: 6.2 + i, buka: 0.05, bintik: [[0.86, 0.55, 0.050, sec, 0.03]] })); });
    // pita kain berkibar di ruas ekor
    [[0.38, 1], [0.66, -1], [0.82, 1]].forEach(([t, s], i) => { const c = cv.getPointAt(t), pts = []; for (let j = 0; j <= 8; j++) { const u = j / 8; pts.push([c.x + s * (0.08 + u * 0.56), c.y - 0.10 * sin(u * 6.0) - 0.16 * u, c.z - 0.10 - 0.22 * u]); } b.add(selang(pts, (u) => [0.012, 0.064 - 0.040 * u], 20, 8), i % 2 ? kar : kain); });
    { const k = createTurboWindRibbon(m, 1.34, 0.90, true), p = new THREE.Group(); p.position.set(0, 1.50, -0.10); p.add(k); T.body.add(p); rig.spinners.push({ mesh: p, dir: 0.35, zSpin: false }); }
    const k1 = kaki(T, [[0.14, 2.24, 0.14], [0.34, 1.96, 0.50], [0.20, 1.56, 0.44]], 0.94, { dua: krem, kaki: sec, shell: bt, tapak: 'gantung', zirah: g, ...ramping });
    const a1 = lengan(T, D.p(0.38, 0.66, 0.04), [0.28, -0.26, 0.14], [0.44, -0.08, 0.56], 1.08, { satu: 1, sarung: krem, bahuMat: arm })[0], a2 = lengan(T, D.p(0.38, 0.66, 0.04), [0.32, -0.28, 0.10], [0.54, -0.20, 0.52], 1.08, { satu: -1, sarung: krem, bahuMat: arm })[0];
    { const k = createTurboRouteCompass(m, 1.20, true), p = new THREE.Group(); p.position.set(-1.16, 3.02, 1.02); p.rotation.set(-0.25, 0.25, 0); p.add(k); melayang(T, p, 3.02, 0.05, 1.3); }
    // gulungan benang layang-layang di tangan kanan
    { const q = ihBin(), W = [0.47, -0.04, 0.70]; q.add(ihBone([[0, 0.085], [0.12, 0.090], [0.16, 0.050], [0.84, 0.050], [0.88, 0.090], [1, 0.085]], [W[0] - 0.11, W[1], W[2]], [W[0] + 0.11, W[1], W[2]], 18, 8), g); q.add(ihBone([[0, 0.060], [0.5, 0.074], [1, 0.060]], [W[0] - 0.075, W[1], W[2]], [W[0] + 0.075, W[1], W[2]], 18, 4), kar); q.into(a1); }
    const O = D.p(0, 1.32, 0.02); leher(T, D.p(0, 0.94, 0), [O[0], O[1] - 0.16, O[2] - 0.05], 0.085);
    const K = wajah(T, O, 0.04, H7([[-0.32, 0.11, 0.17, 0.12], [-0.23, 0.25, 0.29, 0.22], [-0.08, 0.37, 0.36, 0.33], [0.08, 0.42, 0.36, 0.38], [0.20, 0.38, 0.33, 0.37], [0.28, 0.24, 0.21, 0.27], [0.31, 0.08, 0.08, 0.09]], 2.1), { face: 0.90, dahi: krem, rim: g }), h = K.h; mata(T, h, [0.425, 0.10, 0.06], 0.158, [0.80, 1.0, 1.0], 0.45, g);
    { const q = createTurboGoggles(m, 1.35, true); q.position.set(0, 0.285, 0.285); q.rotation.x = -0.62; K.head.add(q); (q.userData.glows || []).forEach((x) => rig.corePulseMeshes.push(x)); h.add(ihPlate(H7([[0.15, 0.42, 0.38, 0.40], [0.23, 0.37, 0.34, 0.36]]), { a: [0.55, PI * 2 - 0.55], u: [0, 1], t: 0.038, n: 24, k: 1, back: true }), bt); }
    // tanduk naga lembut dan jambul
    [1, -1].forEach((s) => { h.add(selang([[s * 0.20, 0.24, -0.06], [s * 0.34, 0.46, -0.22], [s * 0.30, 0.68, -0.44], [s * 0.18, 0.80, -0.62]], meruncing(0.056, 0.020), 18, 10), sec); h.add(selang([[s * 0.28, 0.40, -0.16], [s * 0.48, 0.52, -0.24], [s * 0.56, 0.66, -0.34]], meruncing(0.034, 0.016), 12, 8), sec); nyala(T, K.head, ihBall(0.034, 12, 9), [s * 0.18, 0.815, -0.64]); h.add(selang([[s * 0.16, -0.20, 0.34], [s * 0.34, -0.28, 0.50], [s * 0.52, -0.20, 0.56], [s * 0.66, -0.26, 0.52]], meruncing(0.018, 0.010), 18, 7), g); }); [0, 1, 2, 3].forEach((i) => { const a = 0.35 + i * 0.52; h.add(ihBone([[0, 0.046, 0.022], [0.45, 0.066, 0.024], [1, 0.014, 0.012]], [0, cos(a) * 0.30, -sin(a) * 0.34], [0, cos(a) * 0.30 + 0.24 * cos(a * 0.7), -sin(a) * 0.34 - 0.26 * sin(a * 0.8 + 0.2)], 10, 4), i % 2 ? krem : sec); });
    { const q = ihBin(), V = [[0, 0.86], [0.66, 0.06], [0, -0.74], [-0.66, 0.06]]; V.forEach((v, i) => { const w = V[(i + 1) % 4]; q.add(ihBone([[0, 0.026], [0.5, 0.032], [1, 0.026]], [v[0], v[1], 0], [w[0], w[1], 0], 9, 2), g); q.add(ihBall(0.050, 12, 9), i ? arm : sec, [v[0], v[1], 0]); q.add(ihBone([[0, 0.012], [1, 0.012]], [v[0] * 0.82, v[1] * 0.82, 0.02], [w[0] * 0.82, w[1] * 0.82, 0.02], 6, 1), m.core); }); const p = new THREE.Group(); q.into(p); p.position.set(0, O[1] + 0.18, O[2] - 0.66); melayang(T, p, O[1] + 0.18, 0.02, 1.2); }
    K.selesai(); pixelOrbitDots(T.body, rig, m, 7, 1.40, 2.2, 0.9, 0.8, 0.032); b.into(T.body);
    const j1 = cv.getPointAt(0.10), j2 = cv.getPointAt(0.86); soket(T, { kepala: [[0, 0.30, 0.08], [0, 1, 0], K.head, 0.75], bahu: [[0.13, 0.05, 0.12], [0.6, 0.2, 0.9], [a1, a2], 0.8], pinggang: [D.p(0, 0.06, 0.235), [0, 0, 1], null, 0.8], kaki: [[0.29, 2.10, 0.38], [0.6, 0.6, 0.5], k1, 0.7], punggung: [D.p(0, 0.66, -0.35), [0, 0, -1], null, 0.9], lengan: [[0.38, -0.21, 0.33], [1, 0.3, 0], [a1, a2], 0.7], optik: [[0.315, -0.15, 0.21], [0.9, -0.2, 0.6], K.head, 0.6], lutut: [[0.37, 1.93, 0.57], [0.6, 0.1, 0.8], k1, 0.7], rel: [D.p(0, 0.28, -0.33), [0, 0, -1], null, 0.85], fusi: [D.p(0, 0.32, 0.285), [0, 0, 1], null, 0.8], mahkota: [[0, O[1] + 1.08, O[2] - 0.66], [0, 1, 0.2], null, 1.0], energi: [[j1.x + 0.13, j1.y, j1.z], [1, 0.2, 0.3], null, 0.8, [[j1.x - 0.13, j1.y, j1.z], [-1, 0.2, 0.3]]], jangkar: [[j2.x, j2.y - 0.07, j2.z], [0, -1, 0.2], null, 1.1] });
  };

  IH.sesepuh = (id, varian, m, rig) => { E[id + varian](m, rig); };
  IH.sesepuh.ada = (id, varian) => !!E[id + varian];
  IH.sesepuh.SOKET = SOKET;
})();
