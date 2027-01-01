// =========================================================================
// DEWASA (v12.1.0): badan fase Adult, dipahat dari bentuk dewasa (imago) serangganya sendiri.
// Sayap penuh, kepala lebih kecil terhadap badan, enam anggota gerak, dan alat kerja tiap klan.
// Memakai perkakas IH.pahat dari js/nimfa.js. Semua bentuk tertutup.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, A = {}, { mulai, nyala, sumbu, bentang, selang, meruncing, perut, campur, kaki, jari, lengan, kepala, leher, mataBaru, mata, bahanMata, H7, kristal, cakram } = IH.pahat;

  // ---------- perkakas ----------
  // Garis halus lewat titik [t, nilai]
  const garis = (P) => (t) => {
    let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++;
    const p = (k) => P[Math.min(P.length - 1, Math.max(0, k))], a = p(i), b = p(i + 1), h = b[0] - a[0] || 1, u = Math.min(1, Math.max(0, (t - a[0]) / h));
    const lereng = (k) => { const q = p(k - 1), r = p(k + 1); return r[0] === q[0] ? 0 : (r[1] - q[1]) / (r[0] - q[0]); };
    const u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * h * lereng(i) + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * h * lereng(i + 1);
  };
  // Lembar tertutup: x sepanjang sayap, tepi atas dan bawah bebas, tebal di tengah dan menipis di tepi
  function lembar(L, atas, bawah, o) {
    o = o || {};
    const n = ihFokus(o.n || 22, 9), k = ihFokus(o.k || 8, 5), W = k + 1, th = o.th || 0.03, pos = [], uv = [], idx = [];
    [1, -1].forEach((sisi) => {
      const d = pos.length / 3;
      for (let j = 0; j <= n; j++) {
        const t = 1 - Math.pow(1 - j / n, 1.35), a = atas(t), c = bawah(t), e = Math.sqrt(Math.min(1, Math.sin(PI * Math.min(0.999, 0.04 + t * 0.958)) * 2.2));
        for (let i = 0; i <= k; i++) { const v = i / k, w = v * 2 - 1; pos.push(t * L, c + (a - c) * v, (o.cekung || 0) * (1 - w * w) * e - (o.lengkung || 0) * t * t + sisi * th * 0.5 * Math.sqrt(Math.max(0, 1 - w * w)) * e); uv.push(t, v); }
      }
      for (let j = 0; j < n; j++) for (let i = 0; i < k; i++) { const a = d + j * W + i; if (sisi > 0) idx.push(a, a + W, a + 1, a + 1, a + W, a + W + 1); else idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
    });
    return ihGrid(pos, uv, idx);
  }
  const arahkan = (X, Y) => { const x = new THREE.Vector3(...X).normalize(), y = new THREE.Vector3(...Y); y.addScaledVector(x, -y.dot(x)).normalize(); return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)); };
  // Sepasang sayap. o: p pangkal, L, atas/bawah titik tepi, X arah ujung, Y arah tepi atas (sisi kanan), mat, urat, v, bintik
  function sayap(T, o) {
    const at = garis(o.atas), bw = garis(o.bawah), M = arahkan(o.X, o.Y || [0, 1, 0]);
    (o.satu ? [o.satu] : [1, -1]).forEach((s) => {
      const g = new THREE.Group(), b = ihBin(), SC = [s, 1, 1], taruh = (geo, mat) => b.add(geo.applyMatrix4(M), mat, [0, 0, 0], [0, 0, 0], SC);
      const Z = (t, v) => { const w = v * 2 - 1; return (o.cekung || 0) * (1 - w * w) - (o.lengkung || 0) * t * t; }, P = (t, v, z) => [t * o.L, bw(t) + (at(t) - bw(t)) * v, Z(t, v) + (z || 0)];
      g.position.set(s * o.p[0], o.p[1], o.p[2]);
      taruh(lembar(o.L, at, bw, o), o.mat);
      if (o.urat) {
        const r = o.r || 0.020;
        taruh(selang([[0, 0, 0], P(0.12, 0.96), P(0.35, 0.985), P(0.62, 0.985), P(0.90, 0.96)], meruncing(r * 1.5, r * 0.6), 12, 6), o.urat);
        (o.v || [0.16, 0.38, 0.60, 0.80]).forEach((v, i) => { const e = o.ujungUrat || (0.93 - 0.10 * Math.abs(v - 0.6)); taruh(selang([[0, 0, 0], P(0.14, 0.5 + (v - 0.5) * 0.5), P(e * 0.55, v), P(e, v)], meruncing(r, r * 0.4), 9, 5), o.urat); if (o.lintang) [0.34, 0.54, 0.74].forEach((t) => { const t1 = t + 0.05 * (i % 2); taruh(selang([P(t1, v), P(t1 + 0.015, v + 0.09), P(t1 + 0.03, Math.min(0.97, v + 0.20))], () => r * 0.45, 4, 5), o.urat); }); });
      }
      (o.bintik || []).forEach(([t, v, r, mat, tb]) => { const c = P(t, v); if (r < 0.066) { const k = new THREE.SphereGeometry(r, 9, 6); k.scale(1, 1, 0.55); k.translate(c[0], c[1], c[2]); taruh(k, mat); return; } const q = ihLens(r, tb || 0.05); q.translate(c[0], c[1], c[2]); taruh(q, mat); const q2 = ihLens(r, tb || 0.05); q2.rotateY(PI); q2.translate(c[0], c[1], c[2]); taruh(q2, mat); });
      b.add(ihBall(o.pangkal || 0.075, 14, 10), T.fr); if (o.tambah) o.tambah(b, s, M);
      b.into(g); T.body.add(g);
      T.rig.wings.push({ mesh: g, side: s, baseRot: s * (o.buka || 0), amp: o.amp === undefined ? 0.10 : o.amp, speed: o.cepat || 4 });
    });
  }
  // Bentuk tengkorak dewasa: dagu lebih ramping daripada Teen
  const batok = (w, d, h, dagu, p) => H7([[-0.345, 0.27, 0.36, 0.28], [-0.262, 0.60, 0.70, 0.58], [-0.105, 0.90, 0.94, 0.86], [0.050, 1, 0.98, 0.98], [0.185, 0.93, 0.85, 0.99], [0.285, 0.64, 0.56, 0.72], [0.332, 0.19, 0.17, 0.22]].map((q, i) => [q[0] * h, q[1] * w * (i < 2 ? dagu || 1 : 1), q[2] * d, q[3] * d]), p || 2.2);
  // Dada: rangka, dua pelat dada, sabuk perut, punggung, tulang punggung
  function dada(T, D, S, o) {
    const b = T.b, n = S.length - 1, p = o.pecs || [n - 3, n - 1.1], r = o.rusuk === undefined ? 3 : o.rusuk, w = o.w || 1.15;
    b.add(ihLoft(S, 26, 16), T.fr, D.o, D.r);
    [1, -1].forEach((s) => {
      b.add(ihPlate(S, { a: [0.05, (v) => w + 0.28 * v], u: [(c) => p[0] + (o.naik === undefined ? 0.35 : o.naik) * c, (c) => p[1] - 0.15 * c], t: o.t || 0.060, n: 12, k: 7, round: 0.10, back: true }), o.dada || T.arm, D.o, D.r, [s, 1, 1]);
      b.add(ihPlate(S, { a: [w - 0.02, 2.02], u: [0.9, p[0] + 0.30], t: 0.044, n: 9, k: 5, round: 0.12, back: true }), o.sisi || T.tr, D.o, D.r, [s, 1, 1]);
    });
    if (o.kit !== false) IH.kit.lapisDada(b, T, S, D, { bawah: (c) => p[0] + (o.naik === undefined ? 0.35 : o.naik) * c, lebar: w - 0.02, t: o.t || 0.060, punggung: [n * 0.42, n - 1.25] });
    const L = (p[0] - 0.45) / Math.max(1, r);
    for (let i = 0; i < r; i++) b.add(ihPlate(S, { a: [-0.98 + 0.05 * i, 0.98 - 0.05 * i], u: [(c) => 0.45 + i * L + 0.16 * Math.sin(PI * c), (c) => 0.38 + (i + 1) * L + 0.16 * Math.sin(PI * c)], t: 0.040, n: 12, k: 2, back: true }), i % 2 ? (o.sabuk2 || T.sec) : (o.sabuk || T.arm), D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 1.45, PI + 1.45], u: [0.6, n - 1], t: 0.052, n: 16, k: 10, round: 0.07, back: true }), o.punggung || T.arm, D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 0.14, PI + 0.14], u: [0.9, n - 1.3], t: 0.092, n: 3, k: 10, round: 0.2, back: true }), o.tulang || T.sec, D.o, D.r);
  }
  // Reaktor dada: rumah, cincin baut, inti
  function inti(T, D, y, z, r, geo, cincin) {
    const b = T.b; b.add(ihLens(r * 1.42, 0.075), T.fr, D.p(0, y, z), D.r); b.add(new THREE.TorusGeometry(r * 1.22, r * 0.19, 10, 32), cincin || T.m.gold, D.p(0, y, z + 0.062), D.r);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; b.add(ihBall(r * 0.14, 8, 6), T.sec, D.p(Math.cos(a) * r * 1.22, y + Math.sin(a) * r * 1.22, z + 0.095)); }
    return nyala(T, T.body, geo || ihLens(r * 0.95, 0.060), D.p(0, y, z + 0.045), D.r);
  }
  const pinggul = (T, x, y, z, r, mat) => {
    T.b.add(ihBone([[0, r * 0.78], [0.2, r, r * 1.1], [0.8, r, r * 1.1], [1, r * 0.78]], [-x, y, z], [x, y, z], 18, 6), T.fr);
    T.b.add(ihPlate(H7([[-0.34, 0.07, 0.08, 0.08], [-0.20, 0.17, 0.20, 0.17], [0.0, x * 0.98, r * 1.34, r * 1.2], [0.12, x * 0.86, r * 1.22, r * 1.1]]), { a: [-0.86, 0.86], u: [0.15, (c) => 2.5 + 0.35 * Math.abs(c * 2 - 1)], t: 0.050, n: 11, k: 6, round: 0.10, back: true }), mat, [0, y, z + 0.02]);
  };
  const berat = [[0, 0.056], [0.2, 0.108, 0.120], [0.5, 0.112, 0.126], [0.86, 0.070, 0.078], [1, 0.048]], beratB = [[0, 0.050], [0.14, 0.088, 0.096], [0.45, 0.094, 0.104], [0.88, 0.060, 0.066], [1, 0.046]];
  const ramping = { paha: [[0, 0.040], [0.2, 0.064, 0.072], [0.6, 0.054, 0.062], [1, 0.036]], betis: [[0, 0.036], [0.15, 0.052, 0.056], [0.6, 0.044, 0.048], [1, 0.030]] };
  const melayang = (T, mesh, y, amp, speed) => { T.body.add(mesh); T.rig.floaters.push({ mesh, baseY: y, amp: amp || 0.05, speed: speed || 1.8 }); };
  const putar = (T, g, p, r, dir, z) => { const o = new THREE.Group(), q = new THREE.Group(); o.position.set(...p); if (r) o.rotation.set(...r); g.into(q); o.add(q); T.body.add(o); T.rig.spinners.push({ mesh: q, dir, zSpin: !!z }); return o; };

  // =========================================================================
  // 1. SPARKY A: kumbang rusa dewasa. Cangkang penuh seperti jubah zirah, rahang tanduk bercabang, koil di bahu
  // =========================================================================
  A.sparkyA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.92, 0], 0.09);
    mataBaru(T, 0x38bdf8);
    const S = H7([[-0.16, 0.20, 0.18, 0.20], [0.00, 0.31, 0.25, 0.29], [0.22, 0.35, 0.28, 0.33], [0.50, 0.53, 0.36, 0.42], [0.78, 0.61, 0.37, 0.44], [0.98, 0.48, 0.30, 0.37], [1.12, 0.20, 0.18, 0.21]], 2.5);
    dada(T, D, S, { pecs: [2.75, 5.1], dada: arm, sabuk2: g, tulang: g }); inti(T, D, 0.60, 0.335, 0.155);
    // perisai tengkuk selebar bahu
    const E = H7([[0.66, 0.56, 0.36, 0.52], [0.84, 0.70, 0.40, 0.56], [1.02, 0.60, 0.37, 0.48], [1.17, 0.32, 0.25, 0.31]], 2.5);
    b.add(ihPlate(E, { a: [PI - 2.05, PI + 2.05], u: [(c) => 0.30 + 0.45 * Math.sin(PI * c), 2.8], t: 0.075, n: 24, k: 6, round: 0.05, back: true }), arm, D.o, D.r);
    b.add(ihPlate(E, { a: [PI - 2.0, PI + 2.0], u: [(c) => 0.16 + 0.45 * Math.sin(PI * c), (c) => 0.40 + 0.45 * Math.sin(PI * c)], t: 0.100, n: 24, k: 1, back: true }), g, D.o, D.r);
    // dua cangkang sayap penuh, dari bahu sampai lutut
    const C = H7([[-1.22, 0.10, 0.1, 0.24], [-1.02, 0.32, 0.2, 0.44], [-0.62, 0.52, 0.26, 0.60], [-0.10, 0.62, 0.30, 0.68], [0.36, 0.62, 0.30, 0.66], [0.66, 0.52, 0.28, 0.56], [0.80, 0.38, 0.26, 0.44]], 2.3);
    [1, -1].forEach((s) => {
      const k = ihBin(), q = [s, 1, 1];
      k.add(ihPlate(C, { a: [(v) => 1.66 + 0.30 * Math.pow(1 - v, 2), 3.08], u: [(c) => 0.12 + 1.2 * Math.pow(1 - c, 2.2), 5.85], t: 0.070, n: 16, k: 18, round: 0.05, back: true }), arm, D.o, D.r, q);
      [2.05, 2.42, 2.76].forEach((x, i) => k.add(ihPlate(C, { a: [x - 0.040, x + 0.040], u: [1.35 - i * 0.25, 5.5], t: 0.092, n: 2, k: 14, round: 0.3, back: true }), i === 1 ? g : sec, D.o, D.r, q));
      k.add(ihPlate(C, { a: [3.00, 3.07], u: [0.45, 5.6], t: 0.096, n: 2, k: 14, round: 0.2, back: true }), m.core, D.o, D.r, q);
      cangkangBerengsel(rig, T.body, k, s, D.p(s * 0.34, 0.76, -0.44));
      const e = rig.engsel[rig.engsel.length - 1]; e.awal = [0.16, -s * 0.10, s * 0.20]; e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.set(...e.awal);
      // koil bahu: tiang bercincin dengan bola cahaya
      const P = D.p(s * 0.60, 1.00, -0.20), Q = [P[0] + s * 0.20, P[1] + 0.56, P[2] - 0.16];
      b.add(ihBone([[0, 0.120], [0.15, 0.130], [0.7, 0.075], [1, 0.060]], P, Q, 18, 5), fr);
      [0.16, 0.34, 0.52, 0.70].forEach((t, i) => b.add(ihBone([[0, 0.120 - i * 0.016], [0.5, 0.152 - i * 0.020], [1, 0.120 - i * 0.016]], campur(P, Q, t), campur(P, Q, t + 0.11), 20, 3), i % 2 ? sec : g));
      nyala(T, T.body, ihBall(0.098, 18, 14), [Q[0] + s * 0.018, Q[1] + 0.050, Q[2] - 0.014]);
    });
    sayap(T, { p: [0.36, D.p(0, 0.62, 0)[1], -0.46], L: 1.55, X: [0.92, -0.10, -0.42], Y: [0, 1, 0.1], atas: [[0, 0.05], [0.3, 0.17], [0.7, 0.22], [1, 0]], bawah: [[0, -0.05], [0.3, -0.26], [0.7, -0.24], [1, 0]], mat: m.wing, urat: sec, amp: 0.12, cepat: 5.5, buka: 0.16 });
    rig.mesinDi = [D.p(0, 0.20, -0.36), 0.09];
    perut(b, [D.p(0, -0.08, -0.10), [0, 1.62, -0.34], [0, 1.22, -0.48], [0, 0.90, -0.44]], [[0.26, 0.24], [0.36, 0.28], [0.30, 0.24], [0.10, 0.09]], { n: 6, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr });
    pinggul(T, 0.33, 1.82, 0, 0.20, arm);
    kaki(T, [[0.32, 1.80, 0.0], [0.52, 1.04, 0.24], [0.56, 0.15, -0.02]], 1.72, { dua: sec, kaki: arm, zirah: g, yaw: 0.20, paha: berat, betis: beratB });
    lengan(T, D.p(0.36, 0.16, 0.12), [0.22, -0.18, 0.04], [0.06, -0.30, 0.24], 0.82, { bahu: false, sarung: g });
    lengan(T, D.p(0.74, 0.78, 0.02), [0.22, -0.50, -0.06], [0.16, -0.86, 0.26], 1.66, { sarung: g, bahuMat: arm, bahuR: 1.06, tk: 0.96, bawah: [[0, 0.052], [0.16, 0.094, 0.104], [0.5, 0.108, 0.120], [0.88, 0.082, 0.090], [1, 0.058]] });
    const O = D.p(0, 1.34, 0.14); leher(T, D.p(0, 1.04, 0), [O[0], O[1] - 0.14, O[2] - 0.03], 0.155);
    const K = kepala(T, O, 0.02, batok(0.42, 0.40, 0.90, 1.06, 2.5), { u: [1.10, 3.85], w: 0.94, rim: g, face: 0.96, dy: -0.01 }), h = K.h;
    h.add(ihPlate(K.H, { a: [-0.34, 0.34], u: [4.05, 5.75], t: 0.060, n: 7, k: 5, round: 0.14, back: true }), g); h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.2, 5.5], t: 0.044, n: 17, k: 8, round: 0.07, back: true }), arm);
    [1, -1].forEach((s) => {
      h.add(ihPlate(K.H, { a: [0.42, 1.50], u: [(c) => 4.02 - 0.4 * c, 5.6], t: 0.052, n: 9, k: 5, round: 0.12, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
      h.add(ihPlate(K.H, { a: [1.02, 1.62], u: [0.7, 2.6], t: 0.050, n: 6, k: 5, round: 0.16, back: true }), sec, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
      const p = (x, y, z) => [s * x, y, z];
      // rahang tanduk: pangkal tebal, dua cabang dalam, satu garpu di ujung
      h.add(ihBone([[0, 0.110], [0.5, 0.122], [1, 0.096]], p(0.30, 0.13, 0.10), p(0.42, 0.22, 0.20), 20, 5), g);
      h.add(selang([p(0.40, 0.20, 0.18), p(0.62, 0.36, 0.28), p(0.72, 0.64, 0.36), p(0.62, 0.92, 0.42), p(0.40, 1.08, 0.46), p(0.22, 1.06, 0.50)], (t) => [0.092 - 0.050 * t, 0.076 - 0.040 * t], 30, 16), fr);
      h.add(selang([p(0.71, 0.56, 0.34), p(0.56, 0.64, 0.42), p(0.44, 0.63, 0.48)], meruncing(0.056, 0.030), 9, 12), fr); h.add(ihBall(0.042, 12, 9), g, p(0.43, 0.63, 0.485));
      h.add(selang([p(0.64, 0.90, 0.415), p(0.70, 1.06, 0.40), p(0.66, 1.20, 0.38)], meruncing(0.050, 0.026), 8, 12), fr); h.add(ihBall(0.036, 12, 9), g, p(0.655, 1.21, 0.378));
      h.add(selang([p(0.67, 0.38, 0.25), p(0.785, 0.64, 0.34), p(0.68, 0.945, 0.40), p(0.44, 1.135, 0.445)], meruncing(0.022, 0.012), 18, 8), m.core);
      h.add(ihDisc(0.100, 0.065, 20), fr, [s * 0.395, 0, -0.05], [0, 0, 0], [s, 1, 1]); h.add(ihDisc(0.070, 0.055, 6), g, [s * 0.440, 0, -0.05], [0, 0, 0], [s, 1, 1]);
    });
    nyala(T, K.head, selang([[-0.20, 1.055, 0.505], [-0.10, 1.13, 0.52], [0, 1.05, 0.51], [0.10, 1.13, 0.52], [0.20, 1.055, 0.505]], () => 0.014, 16, 7), [0, 0, 0]);
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 2. SPARKY B: kumbang permata. Ramping, terbang, cangkang runcing terangkat seperti dua perisai
  // =========================================================================
  A.sparkyB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.98, 0], 0.06);
    mataBaru(T, 0xff5fa8);
    const S = H7([[-0.14, 0.15, 0.15, 0.15], [0.00, 0.20, 0.18, 0.19], [0.20, 0.22, 0.19, 0.20], [0.42, 0.33, 0.27, 0.27], [0.62, 0.38, 0.27, 0.28], [0.78, 0.29, 0.21, 0.23], [0.90, 0.12, 0.12, 0.13]]);
    dada(T, D, S, { pecs: [2.5, 4.9], naik: 0.15, sabuk: sec, sabuk2: arm, tulang: g, sisi: arm });
    b.add(ihLens(0.160, 0.055), g, D.p(0, 0.50, 0.252), D.r); nyala(T, T.body, makeHeartGeo(0.165, 0.06), D.p(0, 0.50, 0.300), D.r);
    const Q = H7([[0.66, 0.34, 0.25, 0.30], [0.79, 0.42, 0.29, 0.34], [0.92, 0.34, 0.25, 0.29], [1.00, 0.17, 0.15, 0.17]]);
    b.add(ihPlate(Q, { a: [PI - 2.35, PI + 2.35], u: [(c) => 0.2 + 0.6 * Math.sin(PI * c), 2.9], t: 0.055, n: 24, k: 5, round: 0.05, back: true }), arm, D.o, D.r);
    // perut permata: panjang meruncing, pita berkilau
    const c = perut(b, [D.p(0, -0.06, -0.04), [0, 1.60, -0.20], [0, 1.14, -0.44], [0, 0.66, -0.54]], [[0.17, 0.16], [0.28, 0.24], [0.23, 0.19], [0.06, 0.05]], { n: 7, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, garis: g }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.060, 14, 10), [u.x, u.y, u.z]);
    // cangkang terangkat
    const ca = [[0, 0.06], [0.14, 0.24], [0.45, 0.34], [0.78, 0.27], [0.94, 0.14], [1, 0]], cb = [[0, -0.06], [0.14, -0.19], [0.45, -0.22], [0.78, -0.18], [0.94, -0.10], [1, 0]];
    sayap(T, { p: [0.25, D.p(0, 0.72, 0)[1], -0.28], L: 1.62, X: [0.50, 0.82, -0.30], Y: [-0.8, 0.5, 0.25], atas: ca, bawah: cb, th: 0.085, cekung: -0.13, mat: arm, amp: 0.05, cepat: 3, buka: 0.06, pangkal: 0.10,
      bintik: [[0.34, 0.56, 0.120, sec, 0.11], [0.60, 0.52, 0.095, sec, 0.10], [0.80, 0.50, 0.060, g, 0.08]], urat: g, v: [], r: 0.026 });
    const wm = makeValkyrieWingMat(m), wa = [[0, 0.05], [0.25, 0.20], [0.62, 0.27], [0.88, 0.17], [1, 0]], wb = [[0, -0.05], [0.25, -0.22], [0.6, -0.33], [0.88, -0.20], [1, 0]];
    sayap(T, { p: [0.25, D.p(0, 0.56, 0)[1], -0.27], L: 1.72, X: [0.95, 0.16, -0.28], Y: [-0.1, 1, 0.1], atas: wa, bawah: wb, mat: wm, urat: g, amp: 0.16, cepat: 7, buka: 0.10, lintang: true });
    // kaki terbang, ujung menunjuk ke bawah
    pinggul(T, 0.20, 1.88, 0.02, 0.145, arm);
    kaki(T, [[0.19, 1.86, 0.02], [0.30, 1.20, 0.22], [0.28, 0.40, -0.02]], 1.42, { dua: sec, kaki: sec, tapak: 'gantung', zirah: g, ...ramping, paha: [[0, 0.046], [0.2, 0.084, 0.092], [0.6, 0.066, 0.074], [1, 0.040]] });
    lengan(T, D.p(0.24, 0.20, 0.12), [0.19, -0.12, 0.06], [0.08, -0.20, 0.22], 0.66, { bahu: false, sarung: sec });
    // lengan berbilah cahaya: sirip tumpul di lengan bawah
    lengan(T, D.p(0.44, 0.66, 0.02), [0.26, -0.34, 0.0], [0.34, -0.66, 0.26], 1.20, { sarung: sec, bahuMat: arm,
      ujung(q, s, W) { jari(q, s, W, 1.10, sec, fr); const E = [s * 0.26, -0.34, 0], M = campur(E, W, 0.50), gg = ihLeaf(0.54, 0.105, 0.060, { peak: 0.46, root: 0.55, pow: 0.42, n: 14 }); gg.rotateZ(PI / 2 + 0.16); gg.rotateY(0); q.add(gg, m.core, [M[0] + s * 0.115, M[1] - 0.10, M[2] - 0.02], [0.42, 0, 0], [s, 1, 1]); q.add(ihBone([[0, 0.030], [0.5, 0.052], [1, 0.030]], [M[0] + s * 0.07, M[1] - 0.10, M[2]], [M[0] + s * 0.10, M[1] + 0.12, M[2] - 0.06], 12, 4), g); } });
    const O = D.p(0, 1.20, 0.10); leher(T, D.p(0, 0.84, 0), [O[0], O[1] - 0.18, O[2] - 0.03], 0.092);
    const K = kepala(T, O, 0, batok(0.345, 0.365, 0.94, 0.90), { u: [1.10, 3.85], w: 0.96, rim: g, face: 0.90 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.75, PI + 1.75], u: [(q) => 1.0 + 1.8 * Math.pow(Math.abs(q * 2 - 1), 3), 5.7], t: 0.044, n: 18, k: 9, round: 0.05, back: true }), arm);
    h.add(ihPlate(K.H, { a: [-0.92, 0.92], u: [(q) => 4.55 - 0.5 * Math.abs(q * 2 - 1), 5.6], t: 0.050, n: 13, k: 4, round: 0.10, back: true }), sec);
    mata(T, h, [0.310, 0.045, 0.055], 0.092, [0.60, 1.15, 1.0], 0.4, g);
    h.add(selang([[0, 0.24, 0.20], [0, 0.44, 0.19], [0, 0.60, 0.08]], (t) => [0.040 - 0.014 * t, 0.072 - 0.034 * t], 12, 12), g);
    [1, -1].forEach((s) => { ihBlade(h, sec, s, [0.28, 0.06, -0.06], 0.50, 0.090, 0.72, 0.55, { th: 0.045 }); ihBlade(h, arm, s, [0.27, -0.03, -0.08], 0.34, 0.066, 1.05, 0.60, { th: 0.040 });
      h.add(selang([[s * 0.10, 0.27, 0.10], [s * 0.18, 0.50, 0.14], [s * 0.34, 0.66, 0.10]], meruncing(0.024, 0.014), 14, 8), fr); nyala(T, K.head, makeHeartGeo(0.085, 0.045), [s * 0.36, 0.69, 0.095], [0, 0, -s * 0.4]); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 5, 1.0, 1.5, 0.3, 1.1, 0.034); b.into(T.body);
  };

  // =========================================================================
  // 3 & 4. DOC-BOT: belalang sembah dewasa.
  // A: penjaga medis, badan panjang, sayap penutup terlipat rata di punggung. B: belalang anggrek, sayap kelopak mekar
  // =========================================================================
  function belalang(m, rig, B) {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, busa = docSolid(m, 0xf8fafc), kel = B ? docSolid(m, 0xf9c9da, 0.5) : null, ak = B ? g : sec, Y = B ? 1.80 : 1.66, D = sumbu([0, Y, 0.02], B ? 0.08 : 0.24);
    mataBaru(T, B ? 0xf472b6 : 0x22d3ee);
    // dada belakang mendatar: dudukan empat kaki
    const Z = H7([[-0.66, 0.11, 0.11, 0.11], [-0.52, 0.25, 0.20, 0.21], [-0.22, 0.32, 0.24, 0.26], [0.06, 0.30, 0.23, 0.26], [0.22, 0.17, 0.16, 0.18]]), zo = [0, Y, 0];
    b.add(ihLay(ihLoft(Z, 22, 12)), fr, zo); b.add(ihLay(ihPlate(Z, { a: [PI - 1.45, PI + 1.45], u: [0.6, 3.6], t: 0.055, n: 16, k: 7, round: 0.08, back: true })), arm, zo); b.add(ihLay(ihPlate(Z, { a: [-0.95, 0.95], u: [0.8, 3.3], t: 0.040, n: 11, k: 5, round: 0.12, back: true })), ak, zo);
    // dada depan panjang
    const f = B ? 0.94 : 1.0, S = H7([[-0.12, 0.15, 0.15, 0.15], [0.08, 0.185, 0.180, 0.180], [0.34, 0.170, 0.165, 0.165], [0.64, 0.230, 0.205, 0.195], [0.90, B ? 0.320 : 0.375, 0.255, 0.240], [1.08, 0.265, 0.215, 0.215], [1.22, 0.125, 0.125, 0.125]].map((q) => [q[0] * f, ...q.slice(1)]));
    dada(T, D, S, { pecs: [3.0, 5.1], naik: 0.3, rusuk: 4, sabuk: ak, sabuk2: arm, tulang: ak, sisi: B ? kel : arm });
    b.add(ihLens(0.168, 0.045), ak, D.p(0, 0.86 * f, 0.255), D.r); nyala(T, T.body, makePlusGeo(0.235, 0.06), D.p(0, 0.86 * f, 0.300), D.r);
    if (B) { // perut kuncup melengkung ke atas di belakang
      const c = perut(b, [[0, Y, -0.52], [0, 1.66, -0.94], [0, 1.84, -1.30], [0, 2.30, -1.36], [0, 2.66, -1.10]], [[0.17, 0.16], [0.32, 0.25], [0.36, 0.27], [0.26, 0.19], [0.08, 0.07]], { n: 8, mat: (i) => (i % 2 ? kel : arm), bawah: kel, selaput: fr, garis: g }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.080, 16, 12), [u.x, u.y, u.z]);
    } else {
      const c = perut(b, [[0, Y, -0.54], [0, 1.60, -1.00], [0, 1.44, -1.50], [0, 1.22, -1.90]], [[0.17, 0.16], [0.33, 0.26], [0.30, 0.23], [0.08, 0.07]], { n: 8, mat: (i) => (i % 3 === 2 ? ak : arm), bawah: tr, selaput: fr }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.072, 16, 12), [u.x, u.y, u.z]);
    }
    // empat kaki jangkung
    const kk = B ? { cuping: kel, lebar: 0.235, dua: g, kaki: g, ...ramping } : { dua: sec, kaki: arm, zirah: sec, paha: [[0, 0.044], [0.2, 0.078, 0.086], [0.6, 0.066, 0.074], [1, 0.042]], betis: [[0, 0.042], [0.15, 0.062, 0.068], [0.6, 0.052, 0.058], [1, 0.036]] };
    kaki(T, B ? [[0.24, Y - 0.05, 0.06], [0.72, 1.62, 0.42], [0.74, 0.14, 0.44]] : [[0.25, Y - 0.06, 0.06], [0.84, 2.02, 0.40], [1.02, 0.14, 0.66]], 1.36, kk);
    kaki(T, B ? [[0.24, Y - 0.05, -0.40], [0.76, 1.56, -0.74], [0.86, 0.14, -0.92]] : [[0.25, Y - 0.06, -0.42], [0.88, 1.94, -0.80], [1.10, 0.14, -1.24]], 1.36, kk);
    if (B) {
      const w1 = docGlass(m, 0xfbd5e5, 0xf9a8d4, 0.35, 0.90), ur = g;
      sayap(T, { p: [0.20, Y + 0.34, -0.20], L: 1.78, X: [0.62, 0.74, -0.26], Y: [-0.74, 0.62, 0.1], atas: [[0, 0.05], [0.2, 0.22], [0.55, 0.40], [0.85, 0.28], [1, 0]], bawah: [[0, -0.05], [0.2, -0.20], [0.55, -0.34], [0.85, -0.25], [1, 0]], cekung: -0.12, th: 0.045, mat: w1, urat: ur, amp: 0.09, cepat: 2.6, buka: 0.10 });
      sayap(T, { p: [0.20, Y + 0.20, -0.30], L: 1.42, X: [0.95, 0.08, -0.34], Y: [0, 1, 0.1], atas: [[0, 0.05], [0.25, 0.30], [0.6, 0.38], [0.88, 0.22], [1, 0]], bawah: [[0, -0.05], [0.25, -0.28], [0.6, -0.42], [0.88, -0.26], [1, 0]], cekung: -0.10, th: 0.045, mat: w1, urat: ur, amp: 0.09, cepat: 2.6, buka: 0.14 });
    } else {
      // sayap penutup terlipat: dua lembar panjang menutup punggung sampai ujung perut, sayap bawah mengintip
      sayap(T, { p: [0.13, Y + 0.28, -0.10], L: 2.05, X: [0.10, -0.16, -1], Y: [1, 0.25, 0.1], atas: [[0, 0.06], [0.2, 0.28], [0.6, 0.30], [0.9, 0.16], [1, 0]], bawah: [[0, -0.05], [0.2, -0.10], [0.6, -0.12], [0.9, -0.08], [1, 0]], cekung: 0.05, th: 0.055, mat: arm, urat: sec, amp: 0.03, cepat: 2, buka: 0.06 });
      sayap(T, { p: [0.16, Y + 0.20, -0.14], L: 1.72, X: [0.42, -0.10, -0.92], Y: [0.95, 0.2, 0.4], atas: [[0, 0.05], [0.25, 0.26], [0.65, 0.34], [0.9, 0.18], [1, 0]], bawah: [[0, -0.05], [0.25, -0.14], [0.65, -0.16], [0.9, -0.1], [1, 0]], mat: docGlass(m, 0x5eead4, 0x14b8a6, 0.45, 0.82), urat: sec, amp: 0.05, cepat: 2.4, buka: 0.10 });
      [1, -1].forEach((s) => { // pilon penyaring udara di bahu
        const P = D.p(s * 0.40, 0.98, -0.20), R = [P[0] + s * 0.16, P[1] + 0.62, P[2] - 0.20];
        b.add(ihBone([[0, 0.095], [0.10, 0.145], [0.86, 0.125], [1, 0.080]], P, R, 20, 6), arm); [0.20, 0.34, 0.48, 0.62].forEach((t) => b.add(ihBone([[0, 0.134], [0.5, 0.158], [1, 0.134]], campur(P, R, t), campur(P, R, t + 0.07), 20, 3), sec)); nyala(T, T.body, ihBone([[0, 0.088], [0.6, 0.090], [1, 0.050]], [0, 0, 0], [s * 0.028, 0.11, -0.035], 18, 4), R);
        // modul bedah lipat di punggung
        const a = D.p(s * 0.20, 0.62, -0.22), e = [a[0] + s * 0.50, a[1] + 0.20, a[2] - 0.34], w = [a[0] + s * 0.56, a[1] - 0.26, a[2] - 0.10]; b.add(ihBall(0.085, 14, 10), fr, a); b.add(ihBone([[0, 0.046], [0.3, 0.060], [1, 0.044]], a, e, 12, 5), arm); b.add(ihBall(0.066, 12, 9), sec, e); b.add(ihBone([[0, 0.040], [0.5, 0.052], [1, 0.036]], e, w, 12, 5), arm); b.add(ihBone([[0, 0.044], [0.6, 0.060], [1, 0.050]], w, [w[0], w[1] - 0.12, w[2] + 0.07], 14, 4), sec); nyala(T, T.body, ihBall(0.046, 12, 9), [w[0], w[1] - 0.14, w[2] + 0.08]);
      });
    }
    // lengan lipat belalang: bantalan busa di tempat duri
    lengan(T, D.p(B ? 0.34 : 0.42, 0.90 * f, 0.06), B ? [0.24, -0.46, 0.14] : [0.26, -0.52, 0.16], B ? [0.20, -0.06, 0.62] : [0.20, -0.02, 0.70], B ? 1.18 : 1.44, {
      sarung: ak, bahuR: 0.98, bahuMat: B ? kel : arm, bawah: [[0, 0.052], [0.20, 0.090, 0.124], [0.60, 0.082, 0.108], [0.90, 0.058, 0.070], [1, 0.048]],
      ujung(q, s, W) {
        const k = B ? 1 : 1.2, E = [s * (B ? 0.24 : 0.26), B ? -0.46 : -0.52, B ? 0.14 : 0.16], F = [W[0] - s * 0.05, W[1] - 0.40 * k, W[2] - 0.10];
        IH.pahat.engsel(q, W, new THREE.Vector3(1, 0, 0), 0.070 * k, 0.074 * k, fr, ak);
        q.add(ihBone([[0, 0.054 * k], [0.3, 0.076 * k, 0.086 * k], [0.8, 0.060 * k, 0.068 * k], [1, 0.050 * k]], W, F, 14, 7), B ? kel : ak);
        [0.20, 0.40, 0.60, 0.80].forEach((t) => { const p = campur(E, W, t); q.add(ihBall(0.050 * k, 12, 8), busa, [p[0], p[1] - 0.112 * k, p[2] + 0.050]); });
        q.add(ihBone([[0, 0.080 * k], [0.4, 0.092 * k], [1, 0.080 * k]], campur(W, F, 0.84), campur(W, F, 1.06), 18, 4), ak); jari(q, s, [F[0], F[1] - 0.03, F[2]], 1.06 * k, busa, fr);
      }
    });
    const O = D.p(0, (B ? 1.50 : 1.52) * f, 0.12); leher(T, D.p(0, 1.14 * f, 0), [O[0], O[1] - 0.20, O[2] - 0.04], B ? 0.090 : 0.110);
    const K = kepala(T, O, 0.03, H7([[-0.370, 0.055, 0.085, 0.065], [-0.285, 0.155, 0.215, 0.155], [-0.130, 0.285, 0.315, 0.265], [0.030, 0.405, 0.355, 0.320], [0.150, 0.435, 0.325, 0.320], [0.235, 0.325, 0.230, 0.250], [0.280, 0.09, 0.07, 0.08]], 2.15), { u: [1.15, 3.92], w: 0.90, rim: ak, face: 0.88 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.2, 5.5], t: 0.040, n: 17, k: 8, round: 0.08, back: true }), arm); h.add(ihPlate(K.H, { a: [-0.98, 0.98], u: [(q) => 4.05 + 0.35 * Math.abs(q * 2 - 1), 5.6], t: 0.048, n: 13, k: 4, round: 0.10, back: true }), B ? kel : arm);
    mata(T, h, [0.410, 0.105, 0.030], B ? 0.145 : 0.155, B ? [0.74, 1.36, 0.92] : [0.78, 1.16, 1.0], 0.35, ak);
    nyala(T, K.head, makePlusGeo(0.125, 0.04), [0, 0.225, 0.300], [-0.40, 0, 0]);
    [1, -1].forEach((s) => {
      if (B) { ihBlade(h, kel, s, [0.13, 0.22, 0.02], 0.66, 0.105, 0.42, 0.22, { th: 0.050 }); ihBlade(h, g, s, [0.06, 0.23, 0.09], 0.48, 0.056, 0.24, 0.06, { th: 0.040 }); h.add(ihBone([[0, 0.066], [0.5, 0.044], [0.92, 0.022], [1, 0.008]], [s * 0.43, 0.24, 0.01], [s * 0.49, 0.40, -0.03], 14, 6), kel); }
      else { h.add(ihBall(0.042, 10, 7), fr, [s * 0.09, 0.245, 0.12]); h.add(selang([[s * 0.09, 0.245, 0.12], [s * 0.20, 0.50, 0.22], [s * 0.42, 0.74, 0.14], [s * 0.66, 0.84, -0.06]], meruncing(0.028, 0.014), 22, 9), sec); nyala(T, K.head, ihBall(0.042, 12, 9), [s * 0.67, 0.845, -0.07]); ihBlade(h, arm, s, [0.18, 0.20, -0.02], 0.34, 0.080, 0.55, 0.60, { th: 0.050 }); }
    });
    K.selesai();
    if (B) { // salib melayang dan dua cincin sonik
      const p = new THREE.Group(), q = ihBin(); p.position.set(0, O[1] + 0.98, -0.02); q.add(makePlusGeo(0.30, 0.07), m.core); q.add(new THREE.TorusGeometry(0.235, 0.014, 8, 36), g); q.into(p); melayang(T, p, O[1] + 0.98, 0.05, 1.6);
      [[1.02, 1.30, 0.20, 0.4], [0.84, 1.02, -0.16, -0.5]].forEach(([r, y, t, d]) => { const q2 = ihBin(); q2.add(new THREE.TorusGeometry(r, 0.014, 8, 72), m.core, [0, 0, 0], [PI / 2, 0, 0]); q2.add(ihBall(0.046, 12, 9), g, [r, 0, 0]); q2.add(ihBall(0.046, 12, 9), g, [-r, 0, 0]); putar(T, q2, [0, y, -0.20], [t, 0, t * 0.6], d); });
    } else { const pin = new THREE.Group(), q = ihBin(); pin.position.set(-1.16, 2.78, 0.50); q.add(ihLoft([[-0.095, 0.03, 0.03, 0.03], [-0.060, 0.105, 0.105, 0.105], [0.012, 0.130, 0.130, 0.130], [0.070, 0.085, 0.085, 0.085], [0.095, 0.02, 0.02, 0.02]], 22, 9), arm); q.add(new THREE.TorusGeometry(0.150, 0.018, 8, 30), sec, [0, 0, 0], [PI / 2, 0, 0]); q.add(ihLens(0.062, 0.040), m.core, [0, 0, 0.106]); q.into(pin); melayang(T, pin, 2.78, 0.06, 1.9); }
    b.into(T.body);
  }
  A.docbotA = (m, rig) => belalang(m, rig, false);
  A.docbotB = (m, rig) => belalang(m, rig, true);

  // =========================================================================
  // 5. GEARBOX A: semut pekerja besar. Empat lengan, dua kaki tiang, kepala kotak berahang sekop, derek di bahu
  // =========================================================================
  A.gearboxA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.50, 0.02], 0.10);
    mataBaru(T, 0x2dd4bf);
    const S = H7([[-0.16, 0.25, 0.22, 0.24], [0.02, 0.37, 0.29, 0.33], [0.26, 0.45, 0.34, 0.38], [0.58, 0.68, 0.42, 0.48], [0.88, 0.78, 0.43, 0.50], [1.10, 0.62, 0.35, 0.43], [1.24, 0.25, 0.21, 0.25]], 2.9);
    dada(T, D, S, { pecs: [2.75, 5.0], t: 0.075, w: 1.05, sabuk2: sec, sisi: sec, tulang: g });
    // roda gigi dada berputar
    b.add(ihLens(0.285, 0.060), fr, D.p(0, 0.66, 0.385), D.r); const rg = ihBin(), gg = makeGearGeo(0.290, 0.222, 12, 0.070); gg.center(); rg.add(gg, sec); rg.add(new THREE.TorusGeometry(0.135, 0.022, 8, 26), g, [0, 0, 0.040]); putar(T, rg, D.p(0, 0.66, 0.475), [D.r[0], 0, 0], 0.6, true); nyala(T, T.body, ihLens(0.100, 0.065), D.p(0, 0.66, 0.490), D.r);
    { // roda penerus: giginya bertaut dengan roda dada, jadi putarannya dua kali lebih cepat ke arah sebaliknya
      const q = ihBin(), f = PI / 4, d = 0.387, gp = makeGearGeo(0.163, 0.095, 6, 0.060); gp.center(); gp.rotateZ(f + PI); q.add(gp, g); q.add(ihLens(0.050, 0.045), fr, [0, 0, 0.030]); b.add(ihBone([[0, 0.060], [1, 0.048]], D.p(Math.cos(f) * d, 0.66 + Math.sin(f) * d, 0.36), D.p(Math.cos(f) * d, 0.66 + Math.sin(f) * d, 0.475), 14, 2), fr); putar(T, q, D.p(Math.cos(f) * d, 0.66 + Math.sin(f) * d, 0.478), [D.r[0], 0, 0], -1.2, true); }
    // pinggang bersisik lalu perut telur besar
    b.add(ihBone([[0, 0.14], [0.5, 0.095], [1, 0.14]], [0, 1.46, -0.24], [0, 1.36, -0.60], 16, 6), fr); b.add(ihBone([[0, 0.120, 0.086], [0.45, 0.150, 0.072], [0.82, 0.110, 0.048], [1, 0.040, 0.020]], [0, 1.30, -0.42], [0, 1.66, -0.50], 18, 8), sec);
    const c = perut(b, [[0, 1.38, -0.56], [0, 1.34, -0.90], [0, 1.14, -1.24], [0, 0.82, -1.40]], [[0.18, 0.17], [0.48, 0.42], [0.50, 0.43], [0.32, 0.28], [0.09, 0.08]], { n: 5, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, t: 0.050 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.082, 16, 12), [u.x, u.y, u.z]);
    pinggul(T, 0.40, 1.34, 0, 0.23, arm);
    kaki(T, [[0.40, 1.32, 0.0], [0.62, 0.80, 0.22], [0.64, 0.15, 0.0]], 2.02, { dua: sec, kaki: arm, zirah: g, piston: true, betisMat: sec, yaw: 0.22, fk: 1.06, paha: berat, betis: [[0, 0.056], [0.14, 0.100, 0.110], [0.5, 0.108, 0.118], [0.9, 0.080, 0.088], [1, 0.056]] });
    const hid = (E, tk, capit) => ({ sarung: sec, bahuR: 1.10, tk: 1.0, bawah: [[0, 0.056], [0.16, 0.098, 0.106], [0.55, 0.120, 0.128], [0.88, 0.104, 0.112], [1, 0.070]], ujung(q, s, W) {
      const Ee = [s * E[0], E[1], E[2]], a = [s * E[0] * 0.55, E[1] * 0.35, E[2] + 0.16], z = campur(Ee, W, 0.86); z[1] += 0.16; z[2] += 0.05;
      q.add(ihBone([[0, 0.048], [1, 0.048]], a, campur(a, z, 0.55), 14, 1), fr); q.add(ihBone([[0, 0.028], [1, 0.028]], campur(a, z, 0.5), z, 10, 1), g); q.add(ihBall(0.050, 10, 8), sec, a); q.add(ihBall(0.044, 10, 8), sec, z);
      q.add(ihBone([[0, 0.130 * tk], [0.2, 0.152 * tk], [0.8, 0.152 * tk], [1, 0.130 * tk]], campur(Ee, W, 0.84), campur(Ee, W, 1.03), 20, 4), sec);
      if (!capit) { jari(q, s, W, 1.58 * tk, sec, fr); return; }
      // capit hidrolik: dua rahang tumpul berbantalan
      const P = (x, y, zz) => [W[0] + s * x, W[1] + y, W[2] + zz]; q.add(ihBone([[0, 0.100], [0.5, 0.118], [1, 0.096]], P(0, 0.02, 0), P(0, -0.13, 0.05), 18, 4), fr);
      [1, -1].forEach((e) => { q.add(selang([P(e * 0.06, -0.12, 0.05), P(e * 0.20, -0.24, 0.09), P(e * 0.19, -0.42, 0.15), P(e * 0.07, -0.54, 0.19)], (t) => [0.072 - 0.022 * t, 0.088 - 0.022 * t], 16, 14), e > 0 ? sec : arm); q.add(ihBall(0.052, 12, 9), g, P(e * 0.07, -0.13, 0.07)); q.add(ihBone([[0, 0.030], [0.5, 0.038], [1, 0.030]], P(e * 0.125, -0.32, 0.12), P(e * 0.085, -0.46, 0.165), 10, 4), fr); });
    } });
    lengan(T, D.p(0.92, 0.92, 0), [0.26, -0.50, -0.06], [0.22, -0.84, 0.30], 1.98, hid([0.26, -0.50, -0.06], 1.08, false));
    lengan(T, D.p(0.56, 0.38, 0.16), [0.28, -0.28, 0.10], [0.14, -0.44, 0.48], 1.28, { ...hid([0.28, -0.28, 0.10], 0.78, true), bahu: false });
    // derek bahu kanan dan cerobong kiri
    const P0 = D.p(-0.62, 1.10, -0.30), P1 = [-0.86, P0[1] + 0.72, -0.44], P2 = [-1.12, P0[1] + 1.02, 0.34];
    b.add(ihBone([[0, 0.150], [0.5, 0.165], [1, 0.130]], [P0[0], P0[1] - 0.06, P0[2]], [P0[0] - 0.03, P0[1] + 0.12, P0[2] - 0.01], 20, 4), fr); b.add(ihBone([[0, 0.088], [0.2, 0.104], [0.9, 0.078], [1, 0.062]], P0, P1, 14, 6), sec); b.add(ihBone([[0, 0.110], [0.5, 0.118], [1, 0.110]], [P1[0] - 0.10, P1[1], P1[2]], [P1[0] + 0.10, P1[1], P1[2]], 18, 3), g); b.add(ihBone([[0, 0.078], [0.2, 0.090], [1, 0.050]], P1, P2, 14, 6), arm); b.add(ihBone([[0, 0.030], [1, 0.030]], campur(P0, P1, 0.45), campur(P1, P2, 0.42), 10, 1), g); b.add(ihDisc(0.085, 0.07, 20), sec, [P2[0] - 0.035, P2[1], P2[2]]);
    const kt = new THREE.Group(), kq = ihBin(); kt.position.set(P2[0], P2[1] - 0.06, P2[2] + 0.02); kq.add(ihBone([[0, 0.012], [1, 0.012]], [0, 0, 0], [0, -0.34, 0], 8, 1), fr); kq.add(ihBone([[0, 0.050], [0.5, 0.066], [1, 0.045]], [0, -0.32, 0], [0, -0.44, 0], 14, 4), g); kq.add(selang([[0, -0.43, 0], [0.085, -0.52, 0], [0.050, -0.63, 0], [-0.050, -0.62, 0], [-0.075, -0.55, 0]], meruncing(0.030, 0.022), 16, 10), sec); kq.into(kt); T.body.add(kt);
    [0.50, 0.74].forEach((x, i) => { const p = D.p(x, 1.06 - i * 0.04, -0.34), q = [p[0] + 0.05, p[1] + 0.62 - i * 0.14, p[2] - 0.10]; b.add(ihBone([[0, 0.100], [0.1, 0.108], [0.9, 0.088], [1, 0.080]], p, q, 18, 4), fr); [0.35, 0.82].forEach((t) => b.add(ihBone([[0, 0.100], [0.5, 0.122], [1, 0.100]], campur(p, q, t), campur(p, q, t + 0.13), 18, 3), g)); nyala(T, T.body, ihLens(0.070, 0.03), [q[0], q[1] + 0.012, q[2]], [-PI / 2, 0, 0]); });
    // kepala kotak lebar, rahang sekop tumpul, helm pelat
    const O = D.p(0, 1.44, 0.20); leher(T, D.p(0, 1.14, 0.04), [O[0], O[1] - 0.14, O[2] - 0.04], 0.175);
    const K = kepala(T, O, 0.02, H7([[-0.320, 0.190, 0.220, 0.160], [-0.245, 0.345, 0.350, 0.270], [-0.100, 0.450, 0.420, 0.370], [0.050, 0.500, 0.425, 0.420], [0.180, 0.495, 0.390, 0.430], [0.285, 0.390, 0.300, 0.350], [0.335, 0.11, 0.09, 0.10]], 2.7), { u: [1.12, 3.72], w: 0.92, rim: sec, face: 1.0, dy: 0 }), h = K.h;
    h.add(ihPlate(K.H, { a: [-1.35, 1.35], u: [(q) => 3.98 + 0.16 * Math.abs(q * 2 - 1), 5.75], t: 0.075, n: 20, k: 5, round: 0.06, back: true }), sec); h.add(ihPlate(K.H, { a: [-1.30, 1.30], u: [3.88, 4.24], t: 0.120, n: 20, k: 1, back: true }), g); h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.0, 5.7], t: 0.056, n: 20, k: 9, round: 0.06, back: true }), arm); [-0.55, 0, 0.55].forEach((a) => h.add(ihPlate(K.H, { a: [a - 0.10, a + 0.10], u: [4.3, 5.8], t: 0.105, n: 3, k: 5, round: 0.2, back: true }), a ? arm : g));
    h.add(ihLens(0.088, 0.070), fr, [0, 0.235, 0.370], [-0.30, 0, 0]); nyala(T, K.head, ihLens(0.064, 0.050), [0, 0.252, 0.425], [-0.30, 0, 0]);
    [1, -1].forEach((s) => {
      h.add(ihDisc(0.130, 0.075, 22), fr, [s * 0.475, -0.02, -0.02], [0, 0, 0], [s, 1, 1]); h.add(ihDisc(0.098, 0.065, 6), sec, [s * 0.530, -0.02, -0.02], [0, 0, 0], [s, 1, 1]);
      h.add(ihBall(0.080, 14, 10), g, [s * 0.300, -0.225, 0.235]); h.add(selang([[s * 0.300, -0.235, 0.25], [s * 0.390, -0.330, 0.42], [s * 0.320, -0.390, 0.56], [s * 0.130, -0.400, 0.62]], (t) => [0.066 - 0.020 * t, 0.096 - 0.030 * t], 18, 14), sec); [0.45, 0.70].forEach((t) => h.add(ihBall(0.036, 10, 8), fr, campur([s * 0.34, -0.365, 0.44], [s * 0.15, -0.385, 0.57], t)));
      ihAntenna(h, [s * 0.24, 0.28, 0.16], [s * 0.42, 0.56, 0.16], [s * 0.50, 0.62, 0.48], arm, fr, 1.30); nyala(T, K.head, ihBall(0.054, 12, 9), [s * 0.50, 0.62, 0.48]);
    });
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 6. GEARBOX B: semut-tawon pandu dewasa. Pinggang setipis benang, empat lengan gesit, dua pasang sayap sempit
  // =========================================================================
  A.gearboxB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 2.08, 0.02], 0.16);
    mataBaru(T, 0x2dd4bf);
    const S = H7([[-0.10, 0.11, 0.11, 0.12], [0.04, 0.21, 0.19, 0.22], [0.24, 0.29, 0.24, 0.29], [0.46, 0.39, 0.28, 0.33], [0.64, 0.38, 0.26, 0.30], [0.78, 0.27, 0.20, 0.23], [0.90, 0.11, 0.11, 0.12]], 2.3);
    dada(T, D, S, { pecs: [2.4, 4.9], naik: 0.3, rusuk: 2, sabuk2: sec, tulang: g, sisi: sec });
    b.add(ihLens(0.190, 0.045), fr, D.p(0, 0.48, 0.255), D.r); const rg = ihBin(), gg = makeGearGeo(0.190, 0.145, 10, 0.05); gg.center(); rg.add(gg, sec); putar(T, rg, D.p(0, 0.48, 0.315), [D.r[0], 0, 0], 0.9, true); nyala(T, T.body, ihLens(0.072, 0.05), D.p(0, 0.48, 0.325), D.r);
    // pinggang benang, perut menggantung runcing
    b.add(selang([D.p(0, -0.06, 0), [0, 1.84, -0.12], [0, 1.66, -0.24], [0, 1.50, -0.28]], (t) => 0.085 - 0.035 * Math.sin(PI * t), 14, 12), fr); [[1.79, -0.155], [1.64, -0.245]].forEach(([y, z]) => b.add(ihBall(0.088, 14, 10), g, [0, y, z], [0.4, 0, 0], [1, 0.72, 1]));
    const c = perut(b, [[0, 1.54, -0.28], [0, 1.28, -0.38], [0, 0.94, -0.42], [0, 0.56, -0.26]], [[0.10, 0.10], [0.31, 0.27], [0.30, 0.26], [0.17, 0.15], [0.04, 0.04]], { n: 7, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.056, 14, 10), [u.x, u.y, u.z]);
    b.add(ihBone([[0, 0.085], [0.5, 0.110], [1, 0.085]], [-0.19, 2.02, 0.0], [0.19, 2.02, 0.0], 16, 4), fr);
    kaki(T, [[0.19, 2.00, 0.0], [0.42, 1.40, 0.40], [0.36, 0.60, 0.02], [0.40, 0.13, 0.20]], 1.42, { dua: sec, kaki: sec, zirah: g, yaw: 0.14, ...ramping, paha: [[0, 0.046], [0.22, 0.090, 0.100], [0.55, 0.070, 0.078], [1, 0.040]] });
    lengan(T, D.p(0.45, 0.66, 0.02), [0.24, -0.40, -0.02], [0.24, -0.66, 0.34], 1.26, { sarung: sec, bahuMat: arm });
    lengan(T, D.p(0.30, 0.26, 0.14), [0.26, -0.20, 0.06], [0.12, -0.34, 0.36], 0.94, { bahu: false, sarung: g });
    const kc = docGlass(m, 0x5eead4, 0x14b8a6, 0.45, 0.78), at = [[0, 0.04], [0.3, 0.13], [0.7, 0.17], [0.93, 0.10], [1, 0]], bw = [[0, -0.04], [0.3, -0.16], [0.7, -0.19], [0.93, -0.11], [1, 0]];
    sayap(T, { p: [0.20, D.p(0, 0.62, 0)[1], -0.32], L: 1.86, X: [0.78, 0.50, -0.38], Y: [-0.5, 0.85, 0.1], atas: at, bawah: bw, mat: kc, urat: sec, amp: 0.15, cepat: 9, buka: 0.08, lintang: true, bintik: [[0.72, 0.93, 0.050, g, 0.05]] });
    sayap(T, { p: [0.19, D.p(0, 0.40, 0)[1], -0.33], L: 1.36, X: [0.92, 0.06, -0.40], Y: [0, 1, 0], atas: at, bawah: bw, mat: kc, urat: sec, amp: 0.15, cepat: 9, buka: 0.12 });
    // tas perkakas ramping di punggung
    b.add(ihLoft(H7([[0.10, 0.10, 0.07, 0.07], [0.16, 0.16, 0.10, 0.11], [0.50, 0.17, 0.11, 0.12], [0.58, 0.11, 0.07, 0.08]], 2.8), 18, 7), g, D.p(0, 0, -0.38), D.r);
    const O = D.p(0, 1.20, 0.14); leher(T, D.p(0, 0.84, 0), [O[0], O[1] - 0.18, O[2] - 0.05], 0.085);
    const K = kepala(T, O, 0.02, batok(0.335, 0.375, 0.96, 0.84, 2.15), { u: [1.12, 3.85], w: 0.98, rim: sec, face: 0.88 }), h = K.h;
    mata(T, h, [0.315, 0.040, 0.045], 0.150, [0.56, 1.24, 1.0], 0.42, tr); h.add(ihPlate(K.H, { a: [PI - 1.75, PI + 1.75], u: [(q) => 1.6 + 1.8 * Math.pow(Math.abs(q * 2 - 1), 3), 5.7], t: 0.048, n: 18, k: 9, round: 0.05, back: true }), arm);
    h.add(ihPlate(K.H, { a: [-1.05, 1.05], u: [(q) => 4.00 + 0.25 * Math.abs(q * 2 - 1), 5.75], t: 0.056, n: 15, k: 5, round: 0.08, back: true }), sec); h.add(ihPlate(K.H, { a: [-0.10, 0.10], u: [4.2, 5.9], t: 0.095, n: 3, k: 6, round: 0.2, back: true }), g); h.add(selang([[0, 0.28, -0.14], [0, 0.34, -0.34], [0, 0.26, -0.56]], (t) => [0.085 - 0.055 * t, 0.060 - 0.035 * t], 12, 12), sec);
    [1, -1].forEach((s) => { h.add(selang([[s * 0.150, -0.240, 0.225], [s * 0.195, -0.330, 0.320], [s * 0.140, -0.370, 0.415], [s * 0.060, -0.360, 0.440]], (t) => [0.038 - 0.015 * t, 0.050 - 0.022 * t], 12, 10), sec); ihAntenna(h, [s * 0.10, 0.26, 0.12], [s * 0.30, 0.60, 0.04], [s * 0.44, 0.74, 0.40], arm, fr, 1.0); nyala(T, K.head, ihBall(0.044, 12, 9), [s * 0.44, 0.74, 0.40]); });
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 7. MELODY A: tonggeret dewasa. Badan pasak, kepala terlebar di badan, sayap kaca menyelimuti seperti atap tenda
  // =========================================================================
  A.melodyA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.46, 0.02], 0.10);
    mataBaru(T, 0xf59e0b);
    const S = H7([[-0.18, 0.27, 0.25, 0.27], [0.02, 0.42, 0.33, 0.40], [0.28, 0.54, 0.38, 0.47], [0.60, 0.70, 0.42, 0.52], [0.88, 0.74, 0.40, 0.50], [1.08, 0.58, 0.32, 0.41], [1.22, 0.26, 0.20, 0.25]], 2.25);
    dada(T, D, S, { pecs: [3.1, 5.1], naik: 0.1, sabuk2: g, sisi: arm, tulang: g });
    // membran tymbal dada berusuk: pengeras suara besar
    b.add(ihLens(0.330, 0.085), sec, D.p(0, 0.50, 0.385), D.r); [[0.290, 0.034, g], [0.215, 0.018, sec], [0.150, 0.018, g]].forEach(([r, t, mt], i) => b.add(new THREE.TorusGeometry(r, t, 10, 40), mt, D.p(0, 0.50, 0.475 + i * 0.008), D.r)); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; b.add(ihBone([[0, 0.014], [1, 0.010]], D.p(Math.cos(a) * 0.155, 0.50 + Math.sin(a) * 0.155, 0.478), D.p(Math.cos(a) * 0.275, 0.50 + Math.sin(a) * 0.275, 0.474), 7, 1), g); } nyala(T, T.body, ihBall(0.105, 20, 14), D.p(0, 0.50, 0.445));
    // kerah punggung bertanda X, ciri tonggeret
    const E = H7([[0.72, 0.68, 0.38, 0.50], [0.92, 0.80, 0.41, 0.56], [1.10, 0.68, 0.36, 0.48], [1.23, 0.34, 0.24, 0.31]], 2.4); b.add(ihPlate(E, { a: [PI - 2.1, PI + 2.1], u: [(c) => 0.2 + 0.4 * Math.sin(PI * c), 2.85], t: 0.070, n: 24, k: 6, round: 0.05, back: true }), arm, D.o, D.r); [1, -1].forEach((s) => b.add(ihPlate(E, { a: [(v) => PI - 0.10 - 0.75 * v, (v) => PI + 0.10 - 0.75 * v], u: [0.7, 2.6], t: 0.100, n: 3, k: 6, round: 0.2, back: true }), g, D.o, D.r, [s, 1, 1]));
    const c = perut(b, [D.p(0, -0.08, -0.12), [0, 1.22, -0.44], [0, 0.90, -0.68], [0, 0.56, -0.72]], [[0.36, 0.34], [0.46, 0.38], [0.36, 0.30], [0.10, 0.09]], { n: 6, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, garis: g, t: 0.042 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.072, 14, 10), [u.x, u.y, u.z]);
    // sayap kaca: panjang melewati badan, miring seperti atap
    const wm = makeCicadaWingMat(m);
    sayap(T, { p: [0.50, D.p(0, 0.86, 0)[1], -0.40], L: 2.16, X: [0.34, -0.88, -0.34], Y: [0.92, 0.36, 0.05], atas: [[0, 0.06], [0.12, 0.26], [0.45, 0.42], [0.8, 0.36], [0.95, 0.18], [1, 0]], bawah: [[0, -0.06], [0.12, -0.16], [0.45, -0.28], [0.8, -0.27], [0.95, -0.14], [1, 0]], cekung: 0.05, mat: wm, urat: g, r: 0.026, amp: 0.05, cepat: 3.4, buka: 0.16, lintang: true });
    sayap(T, { p: [0.42, D.p(0, 0.66, 0)[1], -0.44], L: 1.36, X: [0.80, -0.48, -0.36], Y: [0.5, 0.85, 0], atas: [[0, 0.05], [0.25, 0.24], [0.7, 0.28], [1, 0]], bawah: [[0, -0.05], [0.25, -0.20], [0.7, -0.24], [1, 0]], mat: wm, urat: g, amp: 0.06, cepat: 3.4, buka: 0.10 });
    pinggul(T, 0.38, 1.34, 0, 0.21, arm);
    kaki(T, [[0.38, 1.32, 0.02], [0.66, 0.84, 0.26], [0.66, 0.15, 0.06]], 1.76, { dua: sec, kaki: sec, zirah: g, yaw: 0.24, paha: berat, betis: beratB });
    lengan(T, D.p(0.44, 0.24, 0.20), [0.24, -0.20, 0.06], [0.08, -0.30, 0.30], 0.84, { bahu: false, sarung: g });
    // lengan pengeras suara
    lengan(T, D.p(0.86, 0.88, 0.02), [0.22, -0.46, 0.0], [0.20, -0.80, 0.30], 1.72, { sarung: g, bahuR: 1.06, ujung(q, s, W) {
      const E0 = [s * 0.22, -0.46, 0], P = campur(E0, W, 0.10), R = campur(E0, W, 1.0); q.add(ihBone([[0, 0.130], [0.14, 0.205], [0.5, 0.222], [0.88, 0.205], [1, 0.150]], P, R, 24, 7), arm); [0.26, 0.72].forEach((t) => q.add(ihBone([[0, 0.208], [0.5, 0.240], [1, 0.208]], campur(P, R, t), campur(P, R, t + 0.12), 24, 3), g));
      const M = campur(P, R, 0.52); q.add(ihDisc(0.180, 0.075, 28), sec, [M[0] + s * 0.205, M[1], M[2]], [0, 0, 0], [s, 1, 1]); q.add(ihDisc(0.128, 0.055, 28), g, [M[0] + s * 0.262, M[1], M[2]], [0, 0, 0], [s, 1, 1]); q.add(ihBall(0.062, 14, 10), m.core, [M[0] + s * 0.295, M[1], M[2]], [0, 0, 0], [0.6, 1, 1]); jari(q, s, W, 1.48, sec, fr); } });
    const O = D.p(0, 1.44, 0.18); leher(T, D.p(0, 1.14, 0.02), [O[0], O[1] - 0.14, O[2] - 0.05], 0.170);
    const K = kepala(T, O, 0.02, H7([[-0.320, 0.150, 0.190, 0.140], [-0.245, 0.305, 0.325, 0.245], [-0.105, 0.430, 0.405, 0.340], [0.045, 0.500, 0.420, 0.380], [0.165, 0.485, 0.420, 0.370], [0.265, 0.360, 0.345, 0.290], [0.330, 0.190, 0.200, 0.170], [0.348, 0.05, 0.06, 0.05]], 2.25), { u: [1.08, 3.60], w: 0.88, rim: g, face: 0.97, dy: -0.01 }), h = K.h;
    [0, 1, 2, 3].forEach((i) => h.add(ihPlate(K.H, { a: [-0.72 + i * 0.09, 0.72 - i * 0.09], u: [3.84 + i * 0.58, 4.32 + i * 0.58], t: 0.062, n: 13, k: 3, round: 0.12, back: true }), i % 2 ? g : arm)); h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.2, 6.2], t: 0.044, n: 19, k: 9, round: 0.06, back: true }), arm); mata(T, h, [0.545, 0.075, 0.015], 0.165, [0.88, 0.96, 1.0], 0.3, tr); [1, -1].forEach((s) => h.add(ihBone([[0, 0.150], [0.6, 0.140], [1, 0.150]], [s * 0.36, 0.06, 0.0], [s * 0.52, 0.073, 0.01], 20, 4), arm));
    [-1, 0, 1].forEach((i) => nyala(T, K.head, ihBall(0.034, 12, 8), ihPoint(K.H, i ? 4.62 : 5.0, i * 0.26, 0.062))); [1, -1].forEach((s) => { h.add(selang([[s * 0.15, 0.31, 0.16], [s * 0.24, 0.48, 0.26], [s * 0.26, 0.58, 0.40]], meruncing(0.022, 0.013), 10, 8), fr); nyala(T, K.head, ihBall(0.030, 10, 8), [s * 0.26, 0.585, 0.41]); });
    K.selesai(); cakram(T, 1.34, [[-1, 3.06, 0.10], [1, 3.06, 0.10], [-1, 0.86, 0.50], [1, 0.86, 0.50]]); b.into(T.body);
  };

  // =========================================================================
  // 8. MELODY B: ngengat sutra dewasa. Badan berbulu, sayap raksasa berekor pita, antena sisir lebar
  // =========================================================================
  A.melodyB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, bulu = docSolid(m, 0xfff4fa, 0.9), D = sumbu([0, 1.96, 0], 0.06);
    mataBaru(T, 0xa855f7);
    const S = H7([[-0.14, 0.20, 0.19, 0.20], [0.02, 0.26, 0.23, 0.25], [0.24, 0.30, 0.25, 0.28], [0.48, 0.36, 0.28, 0.32], [0.66, 0.34, 0.26, 0.29], [0.80, 0.22, 0.19, 0.21], [0.90, 0.12, 0.12, 0.12]]);
    dada(T, D, S, { pecs: [2.4, 4.6], naik: -0.15, rusuk: 2, sabuk: sec, sabuk2: bulu, tulang: sec, sisi: bulu }); inti(T, D, 0.46, 0.255, 0.115, new THREE.OctahedronGeometry(0.115, 0));
    // kerah bulu tiga lapis
    [[0.84, 0.20, 18, 0.30, arm], [0.74, 0.27, 20, 0.28, bulu], [0.62, 0.32, 22, 0.24, sec]].forEach(([y, r, n, L, mt], q) => { for (let i = 0; i < n; i++) { const a = (i + q * 0.5) / n * PI * 2, gg = ihLeaf(L, 0.075, 0.042, { peak: 0.45, root: 0.6, rise: -0.14, n: 7 }); gg.rotateY(a - PI / 2); b.add(gg, mt, D.p(Math.sin(a) * r * 0.66, y, Math.cos(a) * r * 0.56), D.r); } });
    // perut gemuk berbulu, tiap ruas berjumbai
    const c = perut(b, [D.p(0, -0.06, -0.02), [0, 1.52, -0.14], [0, 1.08, -0.24], [0, 0.66, -0.18]], [[0.22, 0.21], [0.37, 0.33], [0.35, 0.31], [0.24, 0.21], [0.07, 0.07]], { n: 6, mat: (i) => (i % 2 ? sec : bulu), bawah: arm, selaput: fr, t: 0.046 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.080, 16, 12), [u.x, u.y - 0.01, u.z]);
    ihHoverLegs(T.body, [0.20, 1.86, 0.14, 0.14, 0.80], 1.45, arm, sec, fr);
    lengan(T, D.p(0.40, 0.58, 0.04), [0.26, -0.28, 0.06], [0.34, -0.38, 0.42], 1.22, { sarung: sec, bahuMat: bulu }); lengan(T, D.p(0.30, 0.22, 0.14), [0.18, -0.10, 0.10], [0.06, -0.08, 0.34], 0.76, { bahu: false, sarung: sec });
    const wm = makeSilkMothWingMat(m), bt = (t, v, r) => [[t, v, r, g, 0.07], [t, v, r * 0.68, arm, 0.09], [t, v, r * 0.34, m.core, 0.11]];
    sayap(T, { p: [0.24, D.p(0, 0.62, 0)[1], -0.26], L: 1.90, X: [0.84, 0.50, -0.20], Y: [-0.5, 0.85, 0.05], atas: [[0, 0.06], [0.18, 0.22], [0.5, 0.34], [0.82, 0.36], [0.95, 0.24], [1, 0.08]], bawah: [[0, -0.06], [0.18, -0.40], [0.45, -0.56], [0.72, -0.44], [0.90, -0.20], [1, 0.06]], th: 0.050, cekung: 0.05, k: 10, mat: wm, urat: g, r: 0.024, amp: 0.13, cepat: 2.6, buka: 0.16, bintik: bt(0.60, 0.50, 0.150) });
    sayap(T, { p: [0.22, D.p(0, 0.36, 0)[1], -0.28], L: 1.94, X: [0.50, -0.84, -0.20], Y: [0.84, 0.5, 0], atas: [[0, 0.06], [0.16, 0.44], [0.36, 0.52], [0.52, 0.30], [0.66, 0.11], [0.86, 0.13], [0.95, 0.10], [1, 0]], bawah: [[0, -0.06], [0.16, -0.20], [0.36, -0.26], [0.52, -0.16], [0.66, -0.06], [0.86, -0.07], [0.95, -0.06], [1, 0]], th: 0.050, cekung: 0.04, n: 30, k: 10, mat: wm, urat: g, r: 0.022, v: [0.3, 0.6], ujungUrat: 0.90, amp: 0.13, cepat: 2.6, buka: 0.22, bintik: bt(0.34, 0.54, 0.115) });
    const O = D.p(0, 1.26, 0.10); leher(T, D.p(0, 0.84, 0), [O[0], O[1] - 0.18, O[2] - 0.02], 0.105);
    const K = kepala(T, O, 0, batok(0.375, 0.380, 0.94, 0.94), { u: [1.08, 3.80], w: 0.94, rim: sec, face: 0.94 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.72, PI + 1.72], u: [1.0, 5.7], t: 0.058, n: 18, k: 9, round: 0.06, back: true }), bulu); mata(T, h, [0.345, 0.045, 0.055], 0.125, [0.64, 1.10, 1.0], 0.35, sec);
    for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.25, p = ihPoint(K.H, 4.45, a, -0.01), gg = ihLeaf(0.25 - Math.abs(i - 4) * 0.016, 0.070, 0.042, { peak: 0.45, root: 0.6, rise: 0.05, n: 7 }); gg.rotateX(PI / 2); gg.rotateZ(PI / 2); gg.rotateX(0.10); gg.rotateZ(-a * 0.9); h.add(gg, i % 2 ? bulu : arm, p); }
    [1, -1].forEach((s) => {
      const P = [[s * 0.12, 0.27, 0.02], [s * 0.26, 0.58, 0.06], [s * 0.50, 0.80, 0.08], [s * 0.76, 0.84, 0.05]], cv = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p))); h.add(ihBall(0.050, 12, 8), fr, P[0]); h.add(selang(P, meruncing(0.030, 0.014), 22, 9), g);
      for (let i = 0; i < 13; i++) [1, -1].forEach((e) => { const t = 0.14 + i * 0.066, p = cv.getPointAt(t), d = cv.getTangentAt(t), n = new THREE.Vector3(-d.y, d.x, 0).multiplyScalar(e), L = 0.215 * Math.sin(PI * (0.18 + 0.68 * t)), q = p.clone().addScaledVector(n, L).addScaledVector(d, 0.075); h.add(ihBone([[0, 0.016, 0.022], [0.6, 0.017, 0.024], [1, 0.007, 0.009]], [p.x, p.y, p.z], [q.x, q.y, q.z], 7, 3), i % 3 === 1 ? sec : arm); }); nyala(T, K.head, ihBall(0.034, 12, 9), P[3]); });
    K.selesai();
    // cincin gelombang cymatic di sekitar perut
    [[0.66, 1.34, 0.5], [0.52, 0.98, -0.6], [0.38, 0.66, 0.7]].forEach(([r, y, d], i) => { const q = ihBin(), n = 8 - i * 2; const pts = []; for (let j = 0; j <= 72; j++) { const a = j / 72 * PI * 2, R = r * (1 + 0.055 * Math.cos(a * n)); pts.push([Math.cos(a) * R, 0.035 * Math.sin(a * n), Math.sin(a) * R]); } q.add(selang(pts, () => 0.013, 90, 6), m.core); putar(T, q, [0, y, -0.18], [0.14, 0, 0], d); });
    b.into(T.body);
  };

  // =========================================================================
  // 9. PIXEL A: tawon pelacak kristal. Dada berfaset, perut menekuk ke depan, perisai heksagon di lengan
  // =========================================================================
  const prisma = (T, o) => sayap(T, { n: 6, k: 2, th: 0.045, amp: 0.15, cepat: 9, mat: T.m.wing, urat: T.sec, atas: [[0, 0.05], [0.3, 0.20], [0.72, 0.24], [1, 0]], bawah: [[0, -0.05], [0.3, -0.18], [0.72, -0.20], [1, 0]], ...o });
  const keping = (r, t) => { const q = pixelHexPlateGeo(r, t); q.center(); return q; };
  A.pixelA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, D = sumbu([0, 2.02, 0], 0.20);
    mataBaru(T, 0x67e8f9);
    b.add(ihLoft([[-0.18, 0.18, 0.17, 0.18], [0.35, 0.36, 0.28, 0.32], [0.95, 0.16, 0.15, 0.16]], 16, 7), fr, D.o, D.r);
    [[[[-0.14, 0.20, 0.19, 0.20], [-0.04, 0.32, 0.27, 0.30], [0.12, 0.34, 0.28, 0.31], [0.20, 0.28, 0.24, 0.27]], sec], [[[0.22, 0.32, 0.28, 0.30], [0.34, 0.50, 0.37, 0.42], [0.58, 0.54, 0.37, 0.43], [0.68, 0.42, 0.31, 0.36]], arm], [[[0.70, 0.42, 0.30, 0.35], [0.77, 0.46, 0.33, 0.38], [0.89, 0.34, 0.26, 0.30], [0.98, 0.17, 0.16, 0.17]], sec]].forEach(([S, mt], i) => { b.add(kristal(S), mt, D.o, D.r); IH.pahat.bingkai(b, S, i === 1 ? sec : tr, i === 1 ? [fr, m.core] : null, { t: 0.018, muka: [0, 1, 4, 5] }, (q) => q.applyMatrix4(IH.pahat.miring(D))); });
    b.add(keping(0.250, 0.060), sec, D.p(0, 0.47, 0.355), D.r); nyala(T, T.body, keping(0.165, 0.065), D.p(0, 0.47, 0.405), D.r);
    // perut tawon bergaris, menekuk ke depan di antara kaki
    b.add(ihBone([[0, 0.14], [0.5, 0.080], [1, 0.12]], D.p(0, -0.12, 0), [0, 1.66, -0.20], 12, 5), fr);
    const c = perut(b, [[0, 1.72, -0.18], [0, 1.44, -0.48], [0, 1.02, -0.56], [0, 0.66, -0.36], [0, 0.50, -0.04]], [[0.16, 0.15], [0.41, 0.36], [0.40, 0.35], [0.28, 0.25], [0.13, 0.12]], { n: 7, faset: true, mat: (i) => (i % 2 ? sec : arm), selaput: null, tindih: 0.05, bingkai: (q, S, i, f) => IH.pahat.bingkai(q, S, i % 2 ? tr : sec, i % 2 || i > 5 ? null : [fr, m.core], { t: 0.016, isi: 0.42 }, f) }), u = c.getPointAt(1), d = c.getTangentAt(1), lg = nyala(T, T.body, kristal([[0, 0.125, 0.125, 0.125], [0.06, 0.155, 0.155, 0.155], [0.17, 0.125, 0.125, 0.125], [0.24, 0.045, 0.045, 0.045]]), [u.x, u.y, u.z]); lg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const gt = { tapak: 'gantung', dua: sec, kaki: sec, zirah: tr };
    kaki(T, [[0.30, 1.92, 0.08], [0.54, 1.34, 0.40], [0.50, 0.62, 0.16]], 1.50, gt); lengan(T, D.p(0.36, 0.16, 0.14), [0.26, -0.24, 0.06], [0.18, -0.44, 0.26], 0.90, { bahu: false, sarung: sec });
    // sayap prisma empat
    prisma(T, { p: [0.28, D.p(0, 0.74, 0)[1], -0.36], L: 1.80, X: [0.72, 0.62, -0.32], Y: [-0.6, 0.78, 0.1], buka: 0.10 }); prisma(T, { p: [0.28, D.p(0, 0.50, 0)[1], -0.38], L: 1.46, X: [0.96, 0.06, -0.32], Y: [0, 1, 0.1], buka: 0.12 });
    lengan(T, D.p(0.58, 0.70, 0.02), [0.26, -0.40, 0.04], [0.20, -0.58, 0.46], 1.46, { sarung: sec, bahuMat: arm, ujung(q, s, W) {
      jari(q, s, W, 1.34, sec, fr); const E = [s * 0.26, -0.40, 0.04], M = campur(E, W, 0.60), R = [0, s * (PI / 2 - 0.22), 0], X = (x) => [M[0] + s * x, M[1] + 0.02, M[2] + 0.02]; q.add(ihBone([[0, 0.060], [1, 0.050]], X(0.08), X(0.20), 12, 2), fr);
      q.add(keping(0.360, 0.050), arm, X(0.22), R); q.add(pixelHexFrameGeo(0.385, 0.315, 0.080).center(), sec, X(0.225), R); q.add(keping(0.155, 0.060), m.core, X(0.250), R); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2 + PI / 6, y = Math.sin(a) * 0.245, z = Math.cos(a) * 0.245; q.add(keping(0.070, 0.050), i % 2 ? sec : tr, [X(0.248)[0] + z * 0.22 * 0, X(0)[1] + y, X(0)[2] + z], R); } } });
    const O = D.p(0, 1.28, 0.12); leher(T, D.p(0, 0.92, 0), [O[0], O[1] - 0.18, O[2] - 0.05], 0.115);
    const K = kepala(T, O, 0.02, batok(0.385, 0.390, 0.96, 0.90, 2.9), { u: [1.10, 3.85], w: 0.92, rim: sec, face: 0.95 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.3, 5.6], t: 0.046, n: 6, k: 6, round: 0.06, back: true }), arm); h.add(ihPlate(K.H, { a: [-0.80, 0.80], u: [(q) => 4.55 - 0.5 * Math.abs(q * 2 - 1), 5.7], t: 0.056, n: 4, k: 3, back: true }), arm);
    [1, -1].forEach((s) => { h.add(ihFlat(new THREE.SphereGeometry(0.195, 9, 7)), tr, [s * 0.345, 0.055, 0.020], [0, s * 0.3, 0], [0.55, 1.20, 1.0]); h.add(ihFlat(new THREE.IcosahedronGeometry(0.180, 1)), bahanMata(), [s * 0.388, 0.055, 0.038], [0.3, s * 0.3, 0], [0.55, 1.18, 1.0]); [[0.15, 0.30, 0.42, 0.38], [0.25, 0.22, 0.28, 0.75]].forEach(([x, y, L, a], i) => h.add(kristal([[0, 0.066, 0.060, 0.060], [L * 0.5, 0.056, 0.050, 0.050], [L * 0.88, 0.034, 0.030, 0.030], [L, 0.018, 0.016, 0.016]]), i ? arm : sec, [s * x, y, -0.06], [-0.30, 0, -s * a]));
      ihAntenna(h, [s * 0.09, 0.28, 0.15], [s * 0.20, 0.54, 0.26], [s * 0.34, 0.66, 0.52], arm, fr, 1.05); nyala(T, K.head, new THREE.OctahedronGeometry(0.058, 0), [s * 0.34, 0.66, 0.52]); });
    nyala(T, K.head, keping(0.090, 0.045), [0, 0.260, 0.295], [-0.45, 0, 0]); K.selesai();
    [[-1.32, 2.74, 0.10, 0.150], [1.32, 2.74, 0.10, 0.150], [-1.10, 0.98, 0.20, 0.120], [1.10, 0.98, 0.20, 0.120]].forEach(([x, y, z, r], i) => { const g = new THREE.Group(), q = ihBin(); q.add(keping(r, 0.045), sec); q.add(keping(r * 0.52, 0.055), m.core, [0, 0, 0.012]); q.into(g); g.position.set(x, y, z); g.rotation.y = -Math.sign(x) * 0.5; melayang(T, g, y, 0.05, 1.8 + i * 0.2); });
    b.into(T.body);
  };

  // =========================================================================
  // 10. PIXEL B: ratu lebah kristal. Perut panjang menjadi gaun sampai tanah, rok pecahan cahaya, sayap jubah
  // =========================================================================
  A.pixelB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 2.10, 0.04], 0.02);
    mataBaru(T, 0xe879f9);
    const S = H7([[-0.12, 0.15, 0.15, 0.15], [0.02, 0.19, 0.17, 0.18], [0.18, 0.21, 0.19, 0.20], [0.40, 0.33, 0.27, 0.27], [0.58, 0.36, 0.26, 0.27], [0.72, 0.26, 0.19, 0.21], [0.84, 0.11, 0.11, 0.12]], 2.3);
    dada(T, D, S, { pecs: [2.4, 4.9], naik: 0.1, rusuk: 2, sabuk: sec, sabuk2: arm, tulang: g, sisi: sec }); b.add(keping(0.150, 0.045), g, D.p(0, 0.44, 0.262), D.r); nyala(T, T.body, makeHeartGeo(0.150, 0.06), D.p(0, 0.44, 0.300), D.r);
    // perut ratu beruas melebar sampai tanah
    const c = perut(b, [[0, 2.06, 0.02], [0, 1.52, -0.02], [0, 0.94, -0.14], [0, 0.42, -0.42], [0, 0.20, -0.86]], [[0.19, 0.18], [0.38, 0.35], [0.50, 0.45], [0.48, 0.38], [0.30, 0.20], [0.08, 0.07]], { n: 9, mat: (i) => (i % 2 ? sec : arm), selaput: fr, bawah: tr, garis: g, t: 0.040, w: PI - 0.9 }), u = c.getPointAt(1); nyala(T, T.body, kristal([[-0.10, 0.02, 0.02, 0.02], [0, 0.085, 0.085, 0.085], [0.10, 0.02, 0.02, 0.02]]), [u.x, u.y, u.z]);
    // rok pecahan kristal dua lapis
    [[1.84, 0.34, 11, 0.92, 0.44], [1.56, 0.44, 13, 1.02, 0.34]].forEach(([y, r, n, L, buka], q) => { for (let i = 0; i < n; i++) { const a = (i + q * 0.5) / n * PI * 2, LL = L * (0.86 + 0.14 * Math.cos(a * 3)), gg = kristal([[0, 0.060, 0.030, 0.030], [LL * 0.35, 0.120, 0.046, 0.046], [LL * 0.80, 0.090, 0.038, 0.038], [LL, 0.030, 0.018, 0.018]]); gg.rotateX(PI - buka); gg.rotateY(a); b.add(gg, (i + q) % 3 === 0 ? m.wing : (i + q) % 3 === 1 ? sec : arm, [Math.sin(a) * r, y, Math.cos(a) * r * 0.9 - 0.02]); } });
    b.add(ihBone([[0, 0.24], [0.5, 0.285], [1, 0.24]], [0, 1.94, 0.02], [0, 2.05, 0.02], 6, 3), g);
    // dua kaki depan kecil di tepi gaun
    kaki(T, [[0.34, 1.06, 0.22], [0.58, 0.72, 0.48], [0.50, 0.12, 0.46]], 1.10, { dua: sec, kaki: g, ...ramping });
    // sayap jubah: turun di punggung
    prisma(T, { p: [0.20, D.p(0, 0.62, 0)[1], -0.28], L: 2.02, X: [0.62, -0.66, -0.42], Y: [0.75, 0.62, 0], amp: 0.05, cepat: 2.6, buka: 0.10, atas: [[0, 0.05], [0.3, 0.30], [0.72, 0.32], [1, 0]], bawah: [[0, -0.05], [0.3, -0.24], [0.72, -0.24], [1, 0]] }); prisma(T, { p: [0.20, D.p(0, 0.68, 0)[1], -0.26], L: 1.50, X: [0.86, 0.42, -0.30], Y: [-0.4, 0.9, 0.1], amp: 0.07, cepat: 2.6, buka: 0.10 });
    lengan(T, D.p(0.42, 0.62, 0.02), [0.26, -0.34, 0.02], [0.34, -0.54, 0.38], 1.14, { sarung: sec, bahuMat: arm }); lengan(T, D.p(0.26, 0.22, 0.12), [0.18, -0.16, 0.08], [0.02, -0.16, 0.30], 0.72, { bahu: false, sarung: g });
    const O = D.p(0, 1.18, 0.10); leher(T, D.p(0, 0.78, 0), [O[0], O[1] - 0.19, O[2] - 0.03], 0.085);
    const K = kepala(T, O, 0, batok(0.350, 0.370, 0.98, 0.84, 2.3), { u: [1.14, 3.82], w: 0.94, rim: sec, face: 0.89 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.2, 5.6], t: 0.044, n: 8, k: 6, round: 0.06, back: true }), arm); mata(T, h, [0.318, 0.060, 0.040], 0.128, [0.58, 1.34, 1.0], 0.38, sec); h.add(ihPlate(K.H, { a: [-1.35, 1.35], u: [4.05, 4.50], t: 0.060, n: 16, k: 2, round: 0.1, back: true }), g);
    for (let i = -4; i <= 4; i++) { const p = ihPoint(K.H, 4.42, i * 0.36, -0.02), L = 0.56 - Math.abs(i) * 0.075 - (i % 2 ? 0.10 : 0); h.add(kristal([[0, 0.055, 0.044, 0.044], [L * 0.50, 0.062, 0.046, 0.046], [L * 0.88, 0.036, 0.030, 0.030], [L, 0.018, 0.016, 0.016]]), i % 2 ? sec : i ? arm : m.core, p, [0.06 - 0.10 * Math.abs(i) * 0.4, 0, -i * 0.17]); }
    [1, -1].forEach((s) => { const p2 = [s * 0.58, 0.48, 0.24]; ihAntenna(h, [s * 0.20, 0.23, 0.10], [s * 0.42, 0.42, 0.10], p2, sec, fr, 0.92); nyala(T, K.head, new THREE.OctahedronGeometry(0.050, 0), p2); }); K.selesai();
    [[-1.18, 1.30, 0.30], [1.18, 1.30, 0.30], [-1.30, 2.30, 0.20], [1.30, 2.30, 0.20]].forEach(([x, y, z], i) => { const q = new THREE.Mesh(kristal([[-0.20, 0.008, 0.008, 0.008], [-0.03, 0.095, 0.058, 0.058], [0.03, 0.095, 0.058, 0.058], [0.20, 0.008, 0.008, 0.008]]), i > 1 ? m.core : sec); q.position.set(x, y, z); melayang(T, q, y, 0.07, 1.6 + i * 0.25); });
    b.into(T.body);
  };
  // =========================================================================
  // 11. NOVA A: kunang-kunang jantan dewasa. Kumbang bersayap lunak, perut lentera besar, dua teleskop orbital di bahu
  // =========================================================================
  A.novaA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.72, 0], 0.07);
    mataBaru(T, 0xfacc15);
    const kc = isSilhouette ? arm : new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xe8a90c, emissiveIntensity: 0.45, roughness: 0.3 });
    const S = H7([[-0.16, 0.20, 0.18, 0.20], [0.02, 0.30, 0.25, 0.28], [0.24, 0.36, 0.29, 0.33], [0.54, 0.53, 0.35, 0.40], [0.80, 0.57, 0.34, 0.40], [1.00, 0.43, 0.27, 0.33], [1.12, 0.19, 0.17, 0.20]], 2.4);
    dada(T, D, S, { pecs: [2.8, 5.0], sabuk2: g, tulang: g, sisi: sec }); inti(T, D, 0.60, 0.335, 0.150, new THREE.OctahedronGeometry(0.150, 1));
    // perut lentera: tiga ruas gelap lalu empat ruas menyala
    const c = perut(b, [D.p(0, -0.08, -0.14), [0, 1.42, -0.52], [0, 1.02, -0.80], [0, 0.56, -0.76]], [[0.24, 0.22], [0.42, 0.35], [0.46, 0.39], [0.36, 0.31], [0.12, 0.11]], { n: 7, mat: (i) => (i < 2 ? (i ? sec : arm) : kc), selaput: fr, garis: g, t: 0.042 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.130, 20, 14), [u.x, u.y + 0.02, u.z]);
    // cangkang lunak setengah terbuka
    const C = H7([[-0.92, 0.08, 0.1, 0.20], [-0.74, 0.28, 0.2, 0.40], [-0.34, 0.46, 0.26, 0.56], [0.12, 0.54, 0.28, 0.60], [0.50, 0.50, 0.28, 0.54], [0.72, 0.38, 0.26, 0.42]], 2.2);
    [1, -1].forEach((s) => { const k = ihBin(), q = [s, 1, 1]; k.add(ihPlate(C, { a: [(v) => 1.72 + 0.3 * Math.pow(1 - v, 2), 3.08], u: [(q2) => 0.10 + 1.0 * Math.pow(1 - q2, 2), 4.85], t: 0.058, n: 15, k: 15, round: 0.06, back: true }), arm, D.o, D.r, q); k.add(ihPlate(C, { a: [1.90, 2.00], u: [1.25, 4.6], t: 0.080, n: 2, k: 12, round: 0.3, back: true }), g, D.o, D.r, q); [[2.50, 3.9, 0.13], [2.72, 3.0, 0.10], [2.34, 2.5, 0.08], [2.62, 1.8, 0.07]].forEach(([a, uu, e]) => k.add(ihPlate(C, { a: [a - e, a + e], u: [uu - e * 1.7, uu + e * 1.7], t: 0.030, lift: 0.048, n: 8, k: 8, round: 0.42, back: true }), m.core, D.o, D.r, q));
      cangkangBerengsel(rig, T.body, k, s, D.p(s * 0.28, 0.66, -0.42)); const e = rig.engsel[rig.engsel.length - 1]; e.awal = [0.40, -s * 0.30, s * 0.46]; e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.set(...e.awal); });
    rig.mesinDi = [D.p(0, 0.16, -0.36), 0.07];
    const wm = makeNovaNebulaWingMat(m); sayap(T, { p: [0.30, D.p(0, 0.56, 0)[1], -0.42], L: 1.66, X: [0.92, 0.22, -0.36], Y: [-0.2, 1, 0.1], atas: [[0, 0.05], [0.25, 0.17], [0.7, 0.24], [0.93, 0.14], [1, 0]], bawah: [[0, -0.05], [0.25, -0.28], [0.65, -0.34], [0.92, -0.18], [1, 0]], mat: wm, urat: g, amp: 0.13, cepat: 5.5, buka: 0.12 });
    pinggul(T, 0.30, 1.62, 0, 0.185, arm);
    kaki(T, [[0.30, 1.60, 0.0], [0.48, 0.94, 0.22], [0.50, 0.15, 0.0]], 1.58, { dua: sec, kaki: sec, zirah: g, yaw: 0.20, paha: berat, betis: beratB });
    lengan(T, D.p(0.36, 0.18, 0.14), [0.20, -0.16, 0.06], [0.06, -0.24, 0.26], 0.76, { bahu: false, sarung: sec });
    const L = lengan(T, D.p(0.68, 0.78, 0.02), [0.24, -0.44, -0.02], [0.20, -0.74, 0.30], 1.52, { sarung: sec, bahuMat: arm }), lam = createNovaPhotonLantern(m, 1.0, true), pg = ihBin();
    lam.position.set(0.18, -1.32, 0.46); L[0].add(lam); rig.corePulseMeshes.push(lam.userData.core); pg.add(new THREE.TorusGeometry(0.080, 0.016, 8, 20), g, [0.18, -1.095, 0.46]); pg.into(L[0]);
    // dua teleskop orbital pada dudukan bahu berengsel
    [1, -1].forEach((s) => { const P = D.p(s * 0.52, 1.00, -0.24), Q = [P[0] + s * 0.20, P[1] + 0.34, P[2] - 0.02], A0 = [Q[0] + s * 0.02, Q[1] + 0.02, Q[2] - 0.34], B0 = [Q[0] + s * 0.05, Q[1] + 0.34, Q[2] + 0.50]; b.add(ihBall(0.110, 14, 10), fr, P); b.add(ihBone([[0, 0.090], [0.5, 0.070], [1, 0.090]], P, Q, 14, 4), sec); b.add(ihBone([[0, 0.110], [0.5, 0.125], [1, 0.110]], [Q[0] - 0.13, Q[1], Q[2]], [Q[0] + 0.13, Q[1], Q[2]], 18, 3), g); b.add(ihBone([[0, 0.078], [0.08, 0.100], [0.46, 0.100], [0.50, 0.132], [0.92, 0.150], [1, 0.140]], A0, B0, 22, 10), arm); [0.10, 0.50, 0.90].forEach((t) => b.add(ihBone([[0, 0.120 + t * 0.040], [0.5, 0.136 + t * 0.040], [1, 0.120 + t * 0.040]], campur(A0, B0, t), campur(A0, B0, t + 0.055), 22, 3), g)); nyala(T, T.body, ihBall(0.120, 20, 12), campur(A0, B0, 0.965)); });
    // kepala di bawah tudung pronotum bulat
    const O = D.p(0, 1.34, 0.18); leher(T, D.p(0, 1.02, 0), [O[0], O[1] - 0.15, O[2] - 0.04], 0.130);
    const K = kepala(T, O, 0, batok(0.390, 0.395, 0.92, 1.0), { u: [1.06, 3.85], w: 0.98, rim: g, face: 0.96 }), h = K.h, Q = H7([[0.205, 0.640, 0.500, 0.640, -0.05], [0.245, 0.668, 0.525, 0.668, -0.05], [0.320, 0.610, 0.475, 0.610, -0.05], [0.415, 0.440, 0.350, 0.450, -0.05], [0.495, 0.240, 0.200, 0.240, -0.05], [0.520, 0.06, 0.06, 0.06, -0.05]], 2.3);
    h.add(ihLoft(Q, 36, 12), arm); h.add(ihPlate(Q, { a: [-PI, PI], u: [0.50, 1.02], t: 0.030, n: 38, k: 1, back: true }), g); h.add(ihPlate(Q, { a: [-0.16, 0.16], u: [1.3, 4.6], t: 0.050, n: 4, k: 8, round: 0.2, back: true }), g); nyala(T, K.head, new THREE.OctahedronGeometry(0.066, 0), ihPoint(Q, 2.1, 0, 0.030));
    [1, -1].forEach((s) => { h.add(ihPlate(Q, { a: [0.34, 1.35], u: [1.4, 4.0], t: 0.036, n: 10, k: 7, round: 0.3, back: true }), sec, [0, 0, 0], [0, 0, 0], [s, 1, 1]); [[0.62, 2.0], [0.90, 2.6], [1.12, 1.9]].forEach(([a, v]) => h.add(ihBall(0.026, 10, 8), g, ihPoint(Q, v, s * a, 0.042)));
      h.add(new THREE.TorusGeometry(0.112, 0.021, 8, 28), g, [s * 0.150, 0.030, 0.440], [0, s * 0.20, 0]); h.add(ihDisc(0.085, 0.06, 20), sec, [s * 0.365, 0, -0.01], [0, 0, 0], [s, 1, 1]); h.add(selang([[s * 0.258, 0.030, 0.412], [s * 0.368, 0.025, 0.25], [s * 0.395, 0.010, 0.05]], () => 0.014, 10, 7), g); ihAntenna(h, [s * 0.18, 0.46, 0.06], [s * 0.30, 0.70, 0.12], [s * 0.48, 0.84, 0.26], sec, fr, 1.0); nyala(T, K.head, new THREE.OctahedronGeometry(0.060, 0), [s * 0.48, 0.84, 0.26]); });
    h.add(selang([[-0.046, 0.040, 0.450], [0, 0.062, 0.462], [0.046, 0.040, 0.450]], () => 0.015, 6, 7), g); K.selesai(); pixelOrbitDots(T.body, rig, m, 5, 1.2, 1.1, 0.34, 0.8, 0.038); b.into(T.body);
  };

  // =========================================================================
  // 12. NOVA B: kunang-kunang aurora. Melayang, sayap menjuntai sebagai jubah nebula, perut lentera jadi lampu gaun
  // =========================================================================
  A.novaB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 2.12, 0.04], 0.04);
    mataBaru(T, 0xfde047);
    const kc = isSilhouette ? arm : new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xe8a90c, emissiveIntensity: 0.45, roughness: 0.3 });
    const S = H7([[-0.14, 0.15, 0.14, 0.15], [0.02, 0.20, 0.18, 0.19], [0.20, 0.22, 0.19, 0.21], [0.42, 0.34, 0.27, 0.28], [0.60, 0.37, 0.26, 0.28], [0.74, 0.27, 0.20, 0.22], [0.86, 0.11, 0.11, 0.12]]);
    dada(T, D, S, { pecs: [2.5, 4.9], naik: 0.25, rusuk: 2, sabuk: sec, sabuk2: arm, tulang: g, sisi: arm }); inti(T, D, 0.46, 0.245, 0.095, new THREE.OctahedronGeometry(0.100, 0));
    // kerah bintang
    for (let i = 0; i < 9; i++) { const a = PI + (i - 4) * 0.42, gg = ihLeaf(0.40 - Math.abs(i - 4) * 0.032, 0.095, 0.036, { peak: 0.5, root: 0.6, pow: 0.55, rise: 0.20, n: 9 }); gg.rotateY(a - PI / 2); b.add(gg, i % 2 ? g : arm, D.p(Math.sin(a) * 0.20, 0.72, Math.cos(a) * 0.17), D.r); }
    // perut: tetes besar yang menyala di dalam kelopak gaun
    const c = perut(b, [[0, 2.08, 0.02], [0, 1.62, -0.04], [0, 1.10, -0.06], [0, 0.62, 0.02], [0, 0.34, 0.16]], [[0.18, 0.17], [0.34, 0.31], [0.47, 0.43], [0.38, 0.34], [0.10, 0.09]], { n: 8, mat: (i) => (i < 3 ? (i % 2 ? sec : arm) : kc), selaput: fr, garis: g, t: 0.036, w: PI - 0.04 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.105, 18, 14), [u.x, u.y, u.z]);
    [[1.80, 0.27, 7, 1.00, 0.46, 0.20], [1.62, 0.34, 7, 0.86, 0.34, 0.17]].forEach(([y, r, n, L, bk, w], q) => { for (let i = 0; i < n; i++) { const a = (i + 0.5 + q * 0.5) / n * PI * 2, gg = ihLeaf(L, w, 0.046, { peak: 0.50, root: 0.45, pow: 0.55, cup: 0.05, arch: 0.13, n: 12 }); gg.rotateZ(-(PI / 2 - bk)); gg.rotateY(a - PI / 2); b.add(gg, q ? arm : sec, [Math.sin(a) * r, y, Math.cos(a) * r * 0.92]); } });
    b.add(ihBone([[0, 0.20], [0.5, 0.235], [1, 0.20]], [0, 1.95, 0.02], [0, 2.05, 0.03], 22, 3), g);
    // jubah: dua pasang sayap panjang bertabur rasi
    const wm = makeNovaNebulaWingMat(m, true), rasi = [[0.30, 0.62, 0.040], [0.42, 0.34, 0.030], [0.55, 0.72, 0.046], [0.66, 0.42, 0.034], [0.80, 0.60, 0.038]].map((q) => [...q, m.core, 0.05]);
    sayap(T, { p: [0.24, D.p(0, 0.68, 0)[1], -0.24], L: 2.42, X: [0.52, -0.80, -0.32], Y: [0.85, 0.52, 0], atas: [[0, 0.06], [0.14, 0.30], [0.45, 0.42], [0.80, 0.40], [0.95, 0.20], [1, 0]], bawah: [[0, -0.06], [0.14, -0.24], [0.45, -0.40], [0.80, -0.44], [0.95, -0.24], [1, 0]], cekung: 0.10, th: 0.045, k: 10, mat: wm, urat: g, r: 0.022, amp: 0.07, cepat: 2.0, buka: 0.16, bintik: rasi });
    sayap(T, { p: [0.24, D.p(0, 0.62, 0)[1], -0.22], L: 1.72, X: [0.82, 0.44, -0.30], Y: [-0.45, 0.88, 0], atas: [[0, 0.05], [0.25, 0.18], [0.7, 0.28], [0.93, 0.16], [1, 0]], bawah: [[0, -0.05], [0.25, -0.26], [0.65, -0.32], [0.92, -0.16], [1, 0]], cekung: 0.05, mat: wm, urat: g, amp: 0.10, cepat: 2.4, buka: 0.12, bintik: rasi.slice(1, 4) });
    lengan(T, D.p(0.43, 0.64, 0.02), [0.28, -0.30, 0.02], [0.46, -0.26, 0.38], 1.14, { sarung: sec, bahuMat: arm }); lengan(T, D.p(0.26, 0.24, 0.12), [0.18, -0.16, 0.08], [0.05, -0.20, 0.30], 0.72, { bahu: false, sarung: g });
    const O = D.p(0, 1.22, 0.08); leher(T, D.p(0, 0.80, 0), [O[0], O[1] - 0.19, O[2] - 0.02], 0.084);
    const K = kepala(T, O, 0, batok(0.345, 0.370, 0.96, 0.86), { u: [1.10, 3.85], w: 0.96, rim: g, face: 0.90 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.75, PI + 1.75], u: [(q) => 0.9 + 2.2 * Math.pow(Math.abs(q * 2 - 1), 3), 5.7], t: 0.054, n: 18, k: 9, round: 0.05, back: true }), arm); h.add(ihPlate(K.H, { a: [-0.95, 0.95], u: [(q) => 4.45 - 0.35 * Math.abs(q * 2 - 1), 5.0], t: 0.060, n: 13, k: 2, round: 0.1, back: true }), g); mata(T, h, [0.322, 0.030, 0.035], 0.098, [0.55, 1.05, 1.0], 0.3, g);
    // ekor komet kembar dari tengkuk
    [1, -1].forEach((s) => { h.add(selang([[s * 0.10, 0.22, -0.16], [s * 0.22, 0.30, -0.42], [s * 0.36, 0.06, -0.66], [s * 0.42, -0.30, -0.74], [s * 0.54, -0.60, -0.70]], (t) => [0.115 * (1 - t) + 0.022, 0.085 * (1 - t) + 0.018], 24, 14), sec); nyala(T, K.head, new THREE.OctahedronGeometry(0.060, 0), [s * 0.56, -0.65, -0.70]); h.add(selang([[s * 0.11, 0.28, 0.08], [s * 0.20, 0.54, 0.12], [s * 0.42, 0.66, 0.20]], meruncing(0.024, 0.014), 14, 8), sec); nyala(T, K.head, new THREE.OctahedronGeometry(0.058, 0), [s * 0.44, 0.67, 0.205]); });
    K.selesai();
    const cr = createNovaConstellationHalo(m, 0.62, 8, g, m.core); cr.position.set(0, O[1] + 0.14, -0.30); T.body.add(cr);
    [[0.98, 1.36, 0.26, 0.4]].forEach(([r, y, t, d]) => { const q = ihBin(); q.add(new THREE.TorusGeometry(r, 0.013, 8, 72), g, [0, 0, 0], [PI / 2, 0, 0]); q.add(ihBall(0.062, 14, 10), m.core, [r, 0, 0]); q.add(ihBall(0.044, 12, 9), sec, [-r * 0.71, 0, r * 0.71]); putar(T, q, [0, y, -0.02], [0.10, 0, t], d); });
    b.into(T.body);
  };

  // =========================================================================
  // 13. FLORA A: serangga daun dewasa. Punggung selembar daun raksasa, dua perisai daun, panel surya di bahu
  // =========================================================================
  A.floraA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.68, 0.06], 0.12), muda = docSolid(m, 0x9bd36a, 0.55), tua = docSolid(m, 0x1c7a43, 0.6);
    mataBaru(T, 0x34d399);
    const S = H7([[-0.18, 0.19, 0.17, 0.18], [0.02, 0.29, 0.24, 0.26], [0.28, 0.33, 0.27, 0.28], [0.58, 0.48, 0.32, 0.34], [0.86, 0.52, 0.31, 0.33], [1.08, 0.38, 0.25, 0.27], [1.22, 0.16, 0.15, 0.16]]);
    dada(T, D, S, { pecs: [2.9, 5.0], sabuk: sec, sabuk2: muda, punggung: tua, tulang: sec, sisi: tua }); b.add(new THREE.TorusGeometry(0.155, 0.026, 10, 30), g, D.p(0, 0.64, 0.350), D.r, [0.85, 1.15, 1]); nyala(T, T.body, ihBall(0.128, 20, 14), D.p(0, 0.64, 0.315)).scale.set(0.85, 1.15, 0.6); [1, -1].forEach((s) => b.add(ihLeaf(0.54, 0.16, 0.052, { peak: 0.48, root: 0.6, pow: 0.6, arch: 0.07, rise: -0.06, n: 12 }), sec, D.p(s * 0.16, 1.14, 0.02), [0.30, 0, 0.10 * s], [s, 1, 1]));
    // perut daun pipih di bawah sayap
    perut(b, [D.p(0, -0.10, -0.10), [0, 1.24, -0.52], [0, 0.86, -0.90], [0, 0.56, -1.16]], [[0.24, 0.16], [0.50, 0.13], [0.46, 0.11], [0.10, 0.06]], { n: 6, mat: (i) => (i % 2 ? sec : muda), bawah: tr, selaput: tua, t: 0.030 });
    // sayap depan berbentuk daun raksasa: menutup punggung, bertulang daun, tepi bercuping
    const cup = (a, n, k) => { const r = []; for (let i = 0; i <= n; i++) { const t = i / n; r.push([t, a(t) * (1 + k * Math.cos(i * PI) * (i > 1 && i < n - 1 ? 1 : 0))]); } return r; };
    const la = cup((t) => 0.50 * Math.pow(Math.sin(PI * Math.pow(Math.min(0.999, t + 0.02), 0.85)), 0.72), 12, 0.075), lb = cup((t) => -0.26 * Math.pow(Math.sin(PI * Math.pow(Math.min(0.999, t + 0.02), 0.80)), 0.8), 12, 0.05);
    const uw = isSilhouette ? arm : m.core;
    sayap(T, { p: [0.26, D.p(0, 1.02, 0)[1], -0.34], L: 2.26, X: [0.34, -0.80, -0.56], Y: [0.94, 0.30, 0.06], atas: la, bawah: lb, th: 0.060, cekung: 0.09, n: 30, k: 8, mat: arm, urat: uw, r: 0.018, v: [0.36], ujungUrat: 0.95, amp: 0.05, cepat: 1.8, buka: 0.20,
      tambah(q, s, M) { const at = garis(la), bw = garis(lb), L = 2.26; [0.12, 0.26, 0.40, 0.54, 0.68].forEach((t) => [0.92, 0.06].forEach((v) => { const P = (x, y) => { const w = y * 2 - 1; return [x * L, bw(x) + (at(x) - bw(x)) * y, 0.09 * (1 - w * w) - 0.004]; }, gg = selang([P(t, 0.36), P(t + 0.07, 0.36 + (v - 0.36) * 0.5), P(t + 0.16, v)], meruncing(0.046, 0.034), 9, 7); q.add(gg.applyMatrix4(M), sec, [0, 0, 0], [0, 0, 0], [s, 1, 1]); })); } });
    sayap(T, { p: [0.30, D.p(0, 0.94, 0)[1], -0.30], L: 1.34, X: [0.90, 0.30, -0.36], Y: [-0.3, 0.95, 0], atas: [[0, 0.06], [0.25, 0.26], [0.6, 0.30], [0.9, 0.14], [1, 0]], bawah: [[0, -0.06], [0.25, -0.24], [0.6, -0.28], [0.9, -0.13], [1, 0]], th: 0.045, cekung: 0.05, mat: makeFloraPetalWingMat(m, false), urat: g, amp: 0.08, cepat: 2.2, buka: 0.14 });
    const dn = { cuping: sec, lebar: 0.20, dua: tua, kaki: tua, zirah: null, paha: [[0, 0.050], [0.2, 0.086, 0.094], [0.6, 0.076, 0.084], [1, 0.046]], betis: [[0, 0.046], [0.15, 0.068, 0.074], [0.6, 0.060, 0.066], [1, 0.040]] };
    b.add(ihBone([[0, 0.14], [0.2, 0.18, 0.20], [0.8, 0.18, 0.20], [1, 0.14]], [-0.28, 1.58, 0.02], [0.28, 1.58, 0.02], 18, 6), fr); b.add(ihBone([[0, 0.14], [0.5, 0.17], [1, 0.12]], [0, 1.58, 0.0], [0, 1.44, -0.36], 16, 5), fr);
    kaki(T, [[0.28, 1.56, 0.08], [0.64, 1.02, 0.46], [0.66, 0.14, 0.34]], 1.50, dn); kaki(T, [[0.22, 1.46, -0.28], [0.78, 1.08, -0.56], [0.90, 0.14, -0.86]], 1.36, { ...dn, cuping: muda });
    // lengan berperisai daun
    lengan(T, D.p(0.62, 0.84, 0.02), [0.28, -0.42, 0.04], [0.26, -0.62, 0.46], 1.44, { sarung: tua, bahuMat: sec, ujung(q, s, W) {
      jari(q, s, W, 1.32, tua, fr); const E = [s * 0.28, -0.42, 0.04], M = campur(E, W, 0.58), X = M[0] + s * 0.20; q.add(ihBone([[0, 0.066], [1, 0.052]], [M[0] + s * 0.06, M[1], M[2]], [X, M[1], M[2]], 12, 2), g);
      const A3 = arahkan([0.10, 1, -0.16], [0.18, 0.1, 1]), pa = [[0, 0.03], [0.14, 0.22], [0.42, 0.34], [0.75, 0.24], [0.94, 0.09], [1, 0]], lf = lembar(1.52, garis(pa), garis(pa.map(([t, y]) => [t, -y])), { th: 0.075, cekung: 0.10, n: 24, k: 10 }); lf.translate(-0.78, 0, 0); q.add(lf.applyMatrix4(A3), arm, [X + s * 0.02, M[1] - 0.02, M[2]], [0, 0, 0], [s, 1, 1]);
      const tl = (pts, a, z, mt) => q.add(selang(pts, meruncing(a, z), 12, 8).translate(-0.78, 0, 0).applyMatrix4(A3), mt, [X + s * 0.02, M[1] - 0.02, M[2]], [0, 0, 0], [s, 1, 1]); tl([[0.02, 0, 0.03], [0.5, 0, 0.125], [1.0, 0, 0.125], [1.46, 0, 0.03]], 0.034, 0.014, m.core); [0.28, 0.52, 0.76, 1.00].forEach((x) => [1, -1].forEach((e) => tl([[x, 0, 0.128], [x + 0.12, e * 0.12, 0.112], [x + 0.25, e * (0.25 - x * 0.08), 0.050]], 0.022, 0.012, sec))); } });
    // panel surya lipat di bahu
    [1, -1].forEach((s) => { const P = D.p(s * 0.48, 1.08, -0.20), Q = [P[0] + s * 0.16, P[1] + 0.30, P[2] - 0.08]; b.add(ihBall(0.090, 14, 10), fr, P); b.add(ihBone([[0, 0.060], [0.5, 0.050], [1, 0.060]], P, Q, 12, 4), g); [-0.46, 0.04, 0.54].forEach((r, i) => { const L = 0.66 - Math.abs(i - 1) * 0.10, pa = [[0, 0.03], [0.25, 0.13], [0.6, 0.16], [0.9, 0.09], [1, 0]], M3 = arahkan([0.55 * Math.cos(r) - 0.0, 0.85, r * 0.75], [0, -0.5, 1]), gg = lembar(L, garis(pa), garis(pa.map(([t, y]) => [t, -y])), { th: 0.050, cekung: 0.02, n: 14 }), g2 = lembar(L * 0.80, garis(pa.map(([t, y]) => [t, y * 0.72])), garis(pa.map(([t, y]) => [t, -y * 0.72])), { th: 0.066, cekung: 0.02, n: 14 }); g2.translate(L * 0.09, 0, 0); b.add(gg.applyMatrix4(M3), sec, Q, [0, 0, 0], [s, 1, 1]); b.add(g2.applyMatrix4(M3), m.visor, Q, [0, 0, 0], [s, 1, 1]); }); });
    const O = D.p(0, 1.50, 0.14); leher(T, D.p(0, 1.14, 0), [O[0], O[1] - 0.20, O[2] - 0.05], 0.110);
    const K = kepala(T, O, 0.02, H7([[-0.375, 0.095, 0.140, 0.110], [-0.285, 0.215, 0.275, 0.210], [-0.115, 0.325, 0.370, 0.320], [0.060, 0.370, 0.385, 0.365], [0.225, 0.335, 0.330, 0.345], [0.350, 0.215, 0.205, 0.235], [0.410, 0.06, 0.06, 0.07]]), { u: [1.15, 3.72], w: 0.96, rim: sec, face: 0.95, dy: 0.01 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.1, 5.7], t: 0.050, n: 18, k: 9, round: 0.06, back: true }), tua); [0, 1, -1].forEach((i) => h.add(ihPlate(K.H, { a: [i * 0.54 - 0.25, i * 0.54 + 0.25], u: [3.98 + Math.abs(i) * 0.05, 5.7], t: 0.058, n: 6, k: 5, round: 0.22, back: true }), i ? arm : sec)); mata(T, h, [0.330, 0.055, 0.070], 0.098, [0.60, 1.12, 1.0], 0.4, tua);
    [1, -1].forEach((s) => { ihBlade(h, sec, s, [0.29, 0.13, -0.06], 0.66, 0.150, 0.80, 0.35, { th: 0.055 }); ihBlade(h, muda, s, [0.27, 0.02, -0.10], 0.44, 0.105, 1.20, 0.40, { th: 0.050 }); ihBlade(h, arm, s, [0.10, 0.32, -0.06], 0.46, 0.110, 0.30, 0.45, { th: 0.055 }); const p = [[s * 0.12, 0.33, 0.10], [s * 0.26, 0.58, 0.16], [s * 0.46, 0.70, 0.28]]; h.add(selang(p, meruncing(0.028, 0.016), 14, 8), tr); const bd = createFloraFlowerBud(m, 1.2, docSolid(m, 0xf08ab8, 0.5), m.core); bd.position.set(...p[2]); bd.rotation.set(0.6, 0, -s * 0.6); K.head.add(bd); rig.corePulseMeshes.push(bd.userData.core); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 6, 1.35, 1.2, 0.36, 0.7, 0.038); b.into(T.body);
  };

  // =========================================================================
  // 14. FLORA B: kupu-kupu dewasa. Sayap kaca patri raksasa, rok kelopak, antena ujung bunga
  // =========================================================================
  A.floraB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 2.02, 0.02], 0.05), bulu = docSolid(m, 0xd8f5e6, 0.85);
    mataBaru(T, 0xf472b6);
    const S = H7([[-0.16, 0.16, 0.15, 0.16], [0.00, 0.20, 0.18, 0.19], [0.20, 0.22, 0.19, 0.21], [0.42, 0.33, 0.27, 0.28], [0.60, 0.36, 0.26, 0.27], [0.76, 0.26, 0.19, 0.21], [0.88, 0.11, 0.11, 0.12]]);
    dada(T, D, S, { pecs: [2.5, 4.9], naik: 0.10, rusuk: 3, sabuk: sec, sabuk2: arm, tulang: g, sisi: arm }); inti(T, D, 0.46, 0.240, 0.090, ihBall(0.088, 16, 12));
    const c = perut(b, [D.p(0, -0.08, -0.06), [0, 1.68, -0.30], [0, 1.22, -0.56], [0, 0.74, -0.60]], [[0.15, 0.14], [0.235, 0.215], [0.205, 0.185], [0.06, 0.06]], { n: 8, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, t: 0.026 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.060, 14, 10), [u.x, u.y, u.z]);
    // kaca patri: panel membran berbingkai timah emas dan noktah kaca
    const bs = makeFloraPetalWingMat(m, true), tepi = isSilhouette ? arm : sec;
    const titik = (at, bw, n, r, mat) => { const q = []; for (let i = 0; i < n; i++) { const t = 0.34 + i / (n - 1) * 0.60; q.push([t, 0.90, r * (1 - 0.3 * t), mat, 0.05]); q.push([t, 0.10, r * (1 - 0.3 * t), mat, 0.05]); } return q; };
    const fa = [[0, 0.05], [0.15, 0.18], [0.5, 0.36], [0.80, 0.46], [0.94, 0.34], [1, 0.14]], fb = [[0, -0.05], [0.15, -0.20], [0.45, -0.40], [0.75, -0.40], [0.93, -0.18], [1, 0.12]];
    const lintas = (L, aa, bb, R) => (q, s, M) => { const at = garis(aa), bw = garis(bb), P = (t, v) => [t * L, bw(t) + (at(t) - bw(t)) * v, 0]; R.forEach((ps) => q.add(selang(ps.map(([t, v]) => P(t, v)), () => 0.017, 12, 5).applyMatrix4(M), g, [0, 0, 0], [0, 0, 0], [s, 1, 1])); };
    sayap(T, { p: [0.16, D.p(0, 0.60, 0)[1], -0.25], L: 1.98, X: [0.74, 0.66, -0.20], Y: [-0.66, 0.74, 0], atas: fa, bawah: fb, th: 0.040, k: 10, mat: bs, urat: g, r: 0.030, v: [0.12, 0.32, 0.54, 0.76], amp: 0.14, cepat: 2.2, buka: 0.16, bintik: titik(0, 0, 6, 0.060, tepi), tambah: lintas(1.98, fa, fb, [[[0.36, 0.04], [0.40, 0.35], [0.40, 0.65], [0.36, 0.96]], [[0.66, 0.04], [0.71, 0.35], [0.71, 0.65], [0.66, 0.96]], [[0.90, 0.04], [0.945, 0.4], [0.94, 0.7], [0.90, 0.96]], [[0.05, 0.02], [0.3, 0.02], [0.6, 0.015], [0.85, 0.02], [0.985, 0.2]]]) });
    const ha = [[0, 0.05], [0.18, 0.34], [0.5, 0.48], [0.8, 0.40], [0.95, 0.20], [1, 0]], hb = [[0, -0.05], [0.18, -0.22], [0.5, -0.36], [0.8, -0.32], [0.95, -0.16], [1, 0]];
    sayap(T, { p: [0.15, D.p(0, 0.34, 0)[1], -0.27], L: 1.56, X: [0.80, -0.56, -0.20], Y: [0.56, 0.80, 0], atas: ha, bawah: hb, th: 0.040, k: 10, mat: bs, urat: g, r: 0.027, v: [0.18, 0.44, 0.72], amp: 0.14, cepat: 2.2, buka: 0.22, bintik: titik(0, 0, 5, 0.056, tepi).concat([[0.55, 0.52, 0.135, g, 0.05], [0.55, 0.52, 0.090, m.core, 0.065]]), tambah: lintas(1.56, ha, hb, [[[0.34, 0.04], [0.38, 0.35], [0.38, 0.65], [0.34, 0.96]], [[0.74, 0.04], [0.79, 0.35], [0.79, 0.65], [0.74, 0.96]], [[0.05, 0.02], [0.3, 0.02], [0.6, 0.015], [0.88, 0.02]]]) });
    // rok kelopak pendek
    b.add(ihBone([[0, 0.18], [0.5, 0.215], [1, 0.18]], [0, 1.83, 0], [0, 1.93, 0.005], 20, 3), g);
    [[1.86, 0.17, 6, 0.66, 0.70, 0.20], [1.84, 0.16, 6, 0.50, 0.95, 0.16]].forEach(([y, r, n, L, bk, w], q) => { for (let i = 0; i < n; i++) { const a = (i + 0.5 + q * 0.5) / n * PI * 2, gg = ihLeaf(L, w, 0.044, { peak: 0.60, root: 0.45, pow: 0.5, cup: 0.05, arch: 0.10, n: 11 }); gg.rotateZ(-(PI / 2 - bk)); gg.rotateY(a - PI / 2); b.add(gg, q ? arm : sec, [Math.sin(a) * r, y, Math.cos(a) * r * 0.92]); } });
    kaki(T, [[0.17, 1.80, 0.04], [0.30, 1.08, 0.26], [0.27, 0.14, 0.02]], 1.34, { dua: sec, kaki: sec, zirah: g, yaw: 0.16, ...ramping, paha: [[0, 0.044], [0.2, 0.078, 0.086], [0.6, 0.062, 0.070], [1, 0.038]] });
    const L = lengan(T, D.p(0.42, 0.64, 0.02), [0.26, -0.34, 0.02], [0.28, -0.54, 0.36], 1.12, { sarung: sec, bahuMat: arm }), can = createFloraWateringCan(m, 0.95); can.position.set(0.25, -1.06, 0.50); L[0].add(can); lengan(T, D.p(0.26, 0.22, 0.12), [0.19, -0.14, 0.06], [0.06, -0.20, 0.26], 0.70, { bahu: false, sarung: g });
    for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, gg = ihLeaf(0.24, 0.076, 0.040, { peak: 0.45, root: 0.6, rise: -0.11, n: 7 }); gg.rotateY(a - PI / 2); b.add(gg, i % 2 ? bulu : sec, D.p(Math.sin(a) * 0.15, 0.82, Math.cos(a) * 0.14), D.r); }
    const O = D.p(0, 1.24, 0.10); leher(T, D.p(0, 0.84, 0), [O[0], O[1] - 0.19, O[2] - 0.03], 0.082);
    const K = kepala(T, O, 0, batok(0.345, 0.370, 0.94, 0.88), { u: [1.10, 3.85], w: 0.92, rim: sec, face: 0.90 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.0, 5.7], t: 0.048, n: 18, k: 8, round: 0.06, back: true }), arm); mata(T, h, [0.315, 0.050, 0.045], 0.150, [0.60, 1.05, 1.0], 0.38, tr);
    const gl = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = -1.2 + t * PI * 3.1, r = 0.110 * (1 - t * 0.78); gl.push([0, -0.325 + Math.cos(a) * r, 0.285 + Math.sin(a) * r]); } h.add(selang(gl, meruncing(0.025, 0.012), 40, 9), g); h.add(ihBone([[0, 0.042], [1, 0.030]], [0, -0.235, 0.20], [0, -0.295, 0.222], 12, 2), fr);
    [-2, -1, 0, 1, 2].forEach((i) => { const p = ihPoint(K.H, 4.5, i * 0.34, -0.01), gg = ihLeaf(0.34 - Math.abs(i) * 0.045, 0.100, 0.042, { peak: 0.55, root: 0.5, pow: 0.6, rise: 0.06, n: 9 }); gg.rotateX(PI / 2); gg.rotateZ(PI / 2); gg.rotateX(0.12); gg.rotateZ(-i * 0.30); h.add(gg, i % 2 ? arm : sec, p); }); const tb = createFloraFlowerBud(m, 1.1, sec, m.core); tb.position.set(0, 0.255, 0.290); tb.rotation.x = 1.15; K.head.add(tb); rig.corePulseMeshes.push(tb.userData.core);
    [1, -1].forEach((s) => { const p = [[s * 0.10, 0.28, 0.02], [s * 0.20, 0.60, 0.06], [s * 0.42, 0.90, 0.16]]; h.add(selang(p, meruncing(0.024, 0.014), 18, 8), arm); const bd = createFloraFlowerBud(m, 1.35, sec, m.core); bd.position.set(...p[2]); bd.rotation.set(0.6, 0, -s * 0.5); K.head.add(bd); rig.corePulseMeshes.push(bd.userData.core); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 6, 1.15, 1.3, 0.34, 0.8, 0.036); b.into(T.body);
  };

  // =========================================================================
  // 15. TURBO A: capung dewasa. Badan condong melesat, ekor lurus panjang, empat sayap serbu, pendorong vektor di bahu
  // =========================================================================
  const AT = [[0, 0.05], [0.10, 0.09], [0.5, 0.12], [0.85, 0.12], [0.96, 0.07], [1, 0]], BT = [[0, -0.05], [0.10, -0.13], [0.45, -0.20], [0.82, -0.18], [0.96, -0.09], [1, 0]], BL = [[0, -0.05], [0.08, -0.26], [0.35, -0.32], [0.80, -0.21], [0.96, -0.09], [1, 0]];
  A.turboA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, sl = turboSlateMat(m), g = m.gold, D = sumbu([0, 1.66, -0.10], 0.50);
    T.sec = sl; mataBaru(T, 0x38bdf8);
    const S = H7([[-0.20, 0.20, 0.20, 0.22], [-0.02, 0.33, 0.28, 0.33], [0.26, 0.41, 0.33, 0.42], [0.56, 0.52, 0.36, 0.46], [0.82, 0.55, 0.34, 0.42], [1.02, 0.42, 0.27, 0.33], [1.14, 0.18, 0.16, 0.19]], 2.5);
    dada(T, D, S, { pecs: [2.7, 5.0], naik: 0.5, sabuk: sl, sabuk2: arm, tulang: sl, sisi: sl, t: 0.066 }); b.add(ihLens(0.205, 0.060), sl, D.p(0, 0.58, 0.345), D.r); nyala(T, T.body, ihFlat(ihLoft([[0, 0.145, 0.145, 0.145], [0.045, 0.142, 0.142, 0.142], [0.075, 0.085, 0.085, 0.085]], 6, 2)), D.p(0, 0.58, 0.395), [PI / 2 + 0.50, 0, 0]);
    // ekor: sembilan ruas lurus, gada di ujung dengan semburan
    const c = perut(b, [D.p(0, -0.06, -0.06), [0, 1.42, -0.62], [0, 1.34, -1.20], [0, 1.44, -1.78], [0, 1.58, -2.16]], [[0.25, 0.22], [0.23, 0.20], [0.155, 0.140], [0.165, 0.150], [0.200, 0.180], [0.13, 0.12]], { n: 10, mat: (i) => (i % 3 === 1 ? sl : arm), bawah: tr, selaput: fr, garis: g, t: 0.026 }), u = c.getPointAt(1), d = c.getTangentAt(1); const B1 = [u.x, u.y + d.y * 0.20, u.z + d.z * 0.20]; b.add(ihBone([[0, 0.110], [0.3, 0.140], [0.8, 0.132], [1, 0.110]], [u.x, u.y, u.z + 0.04], B1, 20, 5), sl); nyala(T, T.body, ihBall(0.095, 18, 12), B1); [1, -1].forEach((s) => b.add(ihLeaf(0.36, 0.085, 0.040, { peak: 0.5, root: 0.6, pow: 0.55, n: 10 }), sl, [u.x + s * 0.09, u.y, u.z + 0.06], [0, s > 0 ? 0.85 : -0.85, 0.10], [s, 1, 1]));
    // empat sayap panjang, sayap belakang lebih lebar di pangkal
    const wm = makeTurboWingMat(m), st = [[0.88, 0.90, 0.056, g, 0.05]];
    sayap(T, { p: [0.26, D.p(0, 0.86, -0.40)[1], D.p(0, 0.86, -0.40)[2]], L: 2.02, X: [0.95, 0.24, -0.10], Y: [-0.22, 0.90, 0.40], atas: AT, bawah: BT, mat: wm, urat: sl, r: 0.022, lintang: true, amp: 0.10, cepat: 11, buka: 0.02, bintik: st });
    sayap(T, { p: [0.26, D.p(0, 0.50, -0.46)[1], D.p(0, 0.50, -0.46)[2]], L: 1.86, X: [0.92, 0.05, -0.38], Y: [-0.05, 0.90, 0.40], atas: AT, bawah: BL, mat: wm, urat: sl, r: 0.022, lintang: true, amp: 0.10, cepat: 11, buka: 0.08, bintik: st });
    // pod pendorong vektor di bahu
    [1, -1].forEach((s) => { const P = D.p(s * 0.50, 0.98, -0.26), C0 = [P[0] + s * 0.36, P[1] + 0.34, P[2] - 0.22], A0 = [C0[0], C0[1] + 0.13, C0[2] + 0.38], B0 = [C0[0] + s * 0.02, C0[1] - 0.14, C0[2] - 0.42]; b.add(ihBall(0.100, 14, 10), fr, P); b.add(ihBone([[0, 0.080], [0.5, 0.064], [1, 0.080]], P, C0, 14, 4), fr); b.add(ihBone([[0, 0.110], [0.10, 0.165], [0.45, 0.190], [0.80, 0.160], [1, 0.120]], A0, B0, 24, 9), arm); b.add(ihBone([[0, 0.140], [0.5, 0.178], [1, 0.160]], campur(A0, B0, 0.02), campur(A0, B0, 0.16), 24, 3), sl); b.add(ihBone([[0, 0.170], [0.5, 0.205], [1, 0.170]], campur(A0, B0, 0.58), campur(A0, B0, 0.68), 24, 3), g); b.add(ihBone([[0, 0.120], [1, 0.155]], campur(A0, B0, 0.94), campur(A0, B0, 1.14), 22, 2), sl); nyala(T, T.body, ihBall(0.122, 18, 12), campur(A0, B0, 1.10)); nyala(T, T.body, ihBall(0.100, 18, 12), campur(A0, B0, 0.03)); b.add(ihLeaf(0.40, 0.100, 0.046, { peak: 0.5, root: 0.7, pow: 0.55, n: 10 }), sl, [C0[0] + s * 0.14, C0[1] + 0.06, C0[2] - 0.06], [0, s > 0 ? 0.55 : -0.55, s * 0.35], [s, 1, 1]); });
    // kaki pelari tumit tinggi dan keranjang kaki depan
    b.add(ihBone([[0, 0.14], [0.2, 0.19, 0.21], [0.8, 0.19, 0.21], [1, 0.14]], [-0.29, 1.56, -0.10], [0.29, 1.56, -0.10], 18, 6), fr);
    kaki(T, [[0.29, 1.54, -0.10], [0.46, 1.08, 0.34], [0.44, 0.52, -0.22], [0.48, 0.13, 0.12]], 1.66, { dua: sl, kaki: sl, zirah: g, yaw: 0.16, paha: [[0, 0.054], [0.22, 0.108, 0.122], [0.5, 0.104, 0.120], [0.85, 0.064, 0.072], [1, 0.044]] });
    lengan(T, D.p(0.38, 0.22, 0.16), [0.20, -0.20, 0.08], [0.06, -0.28, 0.28], 0.80, { bahu: false, sarung: g }); lengan(T, D.p(0.64, 0.78, 0.06), [0.24, -0.38, -0.08], [0.16, -0.66, 0.24], 1.46, { sarung: sl, bahuMat: arm });
    const O = D.p(0, 1.30, 0.06); O[1] += 0.14; leher(T, D.p(0, 1.00, 0), [O[0], O[1] - 0.17, O[2] - 0.07], 0.130);
    const K = kepala(T, O, 0, H7([[-0.315, 0.140, 0.180, 0.130], [-0.240, 0.270, 0.310, 0.235], [-0.095, 0.375, 0.395, 0.345], [0.050, 0.415, 0.400, 0.410], [0.170, 0.380, 0.345, 0.420], [0.265, 0.260, 0.225, 0.320], [0.305, 0.08, 0.07, 0.11]], 2.35), { u: [1.10, 3.75], w: 0.84, rim: sl, face: 0.93 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.2, 5.7], t: 0.050, n: 17, k: 8, round: 0.06, back: true }), arm); mata(T, h, [0.345, 0.095, 0.055], 0.240, [0.70, 1.05, 1.08], 0.44, sl); h.add(ihPlate(K.H, { a: [-0.42, 0.42], u: [4.02, 5.8], t: 0.066, n: 8, k: 5, round: 0.14, back: true }), arm); h.add(selang([[0, 0.255, 0.20], [0, 0.345, 0.04], [0, 0.350, -0.20], [0, 0.22, -0.46]], (t) => [0.050 - 0.020 * t, 0.085 - 0.045 * t], 18, 12), sl); h.add(ihPlate(K.H, { a: [-0.85, 0.85], u: [0.35, 1.05], t: 0.064, n: 12, k: 3, round: 0.12, back: true }), sl);
    [1, -1].forEach((s) => { h.add(selang([[s * 0.11, 0.26, 0.20], [s * 0.16, 0.36, 0.28], [s * 0.20, 0.42, 0.38]], meruncing(0.022, 0.012), 8, 8), sl); nyala(T, K.head, ihBall(0.030, 10, 8), [s * 0.20, 0.425, 0.39]); }); K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 16. TURBO B: capung jarum dewasa. Badan setipis jarum tegak, ekor melengkung panjang, sayap terkatup ke belakang
  // =========================================================================
  A.turboB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 2.10, 0.0], 0.20);
    mataBaru(T, 0xfb7185);
    const S = H7([[-0.14, 0.12, 0.12, 0.13], [0.02, 0.20, 0.19, 0.22], [0.24, 0.25, 0.22, 0.28], [0.48, 0.33, 0.26, 0.32], [0.66, 0.34, 0.24, 0.28], [0.80, 0.24, 0.18, 0.21], [0.91, 0.10, 0.10, 0.11]]);
    dada(T, D, S, { pecs: [2.4, 4.9], naik: 0.45, rusuk: 2, sabuk: sec, sabuk2: arm, tulang: sec, sisi: sec }); inti(T, D, 0.48, 0.240, 0.092, new THREE.OctahedronGeometry(0.098, 0));
    const c = perut(b, [D.p(0, -0.08, -0.02), [0, 1.66, -0.26], [0, 1.10, -0.62], [0, 0.66, -1.10], [0, 0.56, -1.66], [0, 0.82, -2.04]], [[0.135, 0.130], [0.150, 0.145], [0.115, 0.110], [0.100, 0.096], [0.115, 0.108], [0.130, 0.120], [0.07, 0.07]], { n: 12, mat: (i) => (i % 3 === 1 ? sec : i === 10 ? g : arm), bawah: tr, selaput: fr, t: 0.020 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.085, 16, 12), [u.x, u.y, u.z]); [1, -1].forEach((s) => b.add(ihLeaf(0.30, 0.060, 0.034, { peak: 0.5, root: 0.6, pow: 0.55, arch: 0.05, n: 9 }), sec, [u.x + s * 0.05, u.y + 0.02, u.z + 0.04], [0, s > 0 ? 1.05 : -1.05, s * 0.45], [s, 1, 1]));
    // sayap berpangkal tangkai, terkatup miring di atas ekor
    const wm = makeTurboWingMat(m, true), sa = [[0, 0.035], [0.16, 0.045], [0.45, 0.16], [0.82, 0.18], [0.96, 0.10], [1, 0]], sb = [[0, -0.035], [0.16, -0.045], [0.45, -0.18], [0.82, -0.20], [0.96, -0.11], [1, 0]], st = [[0.84, 0.90, 0.052, sec, 0.05]];
    sayap(T, { p: [0.15, D.p(0, 0.64, -0.28)[1], D.p(0, 0.64, -0.28)[2]], L: 2.06, X: [0.52, 0.60, -0.62], Y: [-0.35, 0.80, 0.45], atas: sa, bawah: sb, mat: wm, urat: sec, lintang: true, amp: 0.08, cepat: 8, buka: 0.06, bintik: st }); sayap(T, { p: [0.15, D.p(0, 0.42, -0.30)[1], D.p(0, 0.42, -0.30)[2]], L: 1.86, X: [0.64, 0.22, -0.74], Y: [-0.15, 0.97, 0.18], atas: sa, bawah: sb, mat: wm, urat: sec, lintang: true, amp: 0.08, cepat: 8, buka: 0.08, bintik: st });
    b.add(ihBone([[0, 0.085], [0.5, 0.110], [1, 0.085]], [-0.17, 2.00, -0.02], [0.17, 2.00, -0.02], 16, 4), fr);
    kaki(T, [[0.17, 1.98, -0.02], [0.32, 1.38, 0.36], [0.26, 0.60, -0.10], [0.30, 0.13, 0.12]], 1.36, { dua: sec, kaki: sec, zirah: g, yaw: 0.12, ...ramping, paha: [[0, 0.044], [0.22, 0.088, 0.098], [0.55, 0.068, 0.076], [1, 0.038]] });
    lengan(T, D.p(0.40, 0.68, 0.03), [0.26, -0.34, 0.0], [0.28, -0.54, 0.36], 1.12, { sarung: sec, bahuMat: arm }); lengan(T, D.p(0.26, 0.24, 0.12), [0.18, -0.18, 0.08], [0.05, -0.24, 0.30], 0.70, { bahu: false, sarung: g });
    // syal kurir
    b.add(ihLoft([[0.775, 0.170, 0.160, 0.170], [0.815, 0.245, 0.235, 0.245], [0.885, 0.235, 0.225, 0.235], [0.925, 0.150, 0.150, 0.150]], 24, 6), sec, D.o, D.r); [[1.10, 0.26, 0.22], [0.86, -0.20, 0.44]].forEach((q) => b.add(ihLeaf(q[0], 0.115, 0.040, { n: 14, peak: 0.66, arch: 0.13, rise: 0.10, root: 0.55, pow: 0.5 }), sec, D.p(0.03, 0.85, -0.18), [0, PI / 2 + q[1], q[2]]));
    // dua kompas rute hologram
    [1, -1].forEach((s) => { const k = createTurboRouteCompass(m, 0.86, s < 0), p = new THREE.Group(); p.position.set(s * 1.14, 2.34, 0.30); p.rotation.y = -s * 0.35; p.add(k); melayang(T, p, 2.34, 0.07, 1.5 + s * 0.2); });
    const O = D.p(0, 1.26, 0.06); O[1] += 0.06; leher(T, D.p(0, 0.90, 0), [O[0], O[1] - 0.18, O[2] - 0.05], 0.080);
    const K = kepala(T, O, 0, batok(0.335, 0.365, 0.90, 0.88), { u: [1.10, 3.85], w: 0.88, rim: sec, face: 0.88 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.1, 5.7], t: 0.046, n: 18, k: 8, round: 0.06, back: true }), arm); h.add(ihPlate(K.H, { a: [PI - 0.15, PI + 0.15], u: [1.6, 5.8], t: 0.080, n: 3, k: 8, round: 0.15, back: true }), sec); [1, -1].forEach((s) => { h.add(ihBone([[0, 0.125], [0.5, 0.100], [1, 0.120]], [s * 0.26, 0.03, 0.01], [s * 0.50, 0.05, 0.02], 18, 4), arm); h.add(selang([[s * 0.10, 0.25, 0.0], [s * 0.18, 0.44, -0.04], [s * 0.26, 0.58, -0.18]], meruncing(0.022, 0.013), 12, 8), sec); nyala(T, K.head, ihBall(0.034, 12, 9), [s * 0.263, 0.586, -0.19]); }); mata(T, h, [0.555, 0.055, 0.025], 0.172, [0.88, 1.0, 1.0], 0.3, sec);
    const gog = createTurboGoggles(m, 1.0, true); gog.position.set(0, 0.215, 0.285); gog.rotation.x = -0.66; K.head.add(gog); gog.userData.glows.forEach((q) => rig.corePulseMeshes.push(q)); K.selesai(); pixelOrbitDots(T.body, rig, m, 4, 1.05, 1.5, 0.32, 1.6, 0.036); b.into(T.body);
  };

  // Dipakai bersama js/sesepuh.js
  Object.assign(IH.pahat, { garis, lembar, arahkan, sayap, batok, dada, inti, pinggul, berat, beratB, ramping, melayang, putar, prisma, keping });

  IH.dewasa = (id, varian, m, rig) => { A[id + varian](m, rig); };
  IH.dewasa.ada = (id, varian) => !!A[id + varian];
})();
