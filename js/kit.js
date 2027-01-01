// =========================================================================
// KIT (v13.0.0): bahasa bentuk tiap spesies. Satu motif yang sama muncul di bahu, lengan, kaki, punggung, dan
// belakang kepala, seperti produk dari satu pabrik. Motif diambil dari organ serangganya.
// Semua potongan bentuk tertutup dengan ujung tumpul, dan pangkalnya tertanam di pelat di bawahnya.
// Sparky sudah punya rancangannya sendiri, jadi tidak memakai kit ini.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, Z = new THREE.Vector3(0, 0, 1), X = new THREE.Vector3(1, 0, 0);

  // Alat gambar di permukaan S. z: { a: pusat sudut, w: setengah lebar sudut, u: [bawah, atas], naik, k: skala }
  // c = -1..1 melintang, v = 0..1 dari bawah ke atas
  function kuas(S, z, tambah) {
    const k = z.k || 1, du = z.u[1] - z.u[0], na = z.naik || 0, f = (x, t) => (typeof x === 'function' ? x(t) : x);
    const A = (c) => z.a + c * z.w, U = (v) => z.u[0] + v * du, titik = (c, v, o) => ihPoint(S, U(v), A(c), na + (o || 0) * k);
    const arah = (c, v) => { const p = titik(c, v, 0), q = titik(c, v, 1); return new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(); };
    const tegak = (g, sumbuAwal, c, v, o) => { // arahkan bentuk ke luar permukaan
      const n = arah(c, v), p = titik(c, v, o), t = titik(c, Math.min(1, v + 0.06), o), b = titik(c, Math.max(0, v - 0.06), o), atas = new THREE.Vector3(t[0] - b[0], t[1] - b[1], t[2] - b[2]); atas.addScaledVector(n, -atas.dot(n)).normalize();
      const sisi = atas.clone().cross(n), M = new THREE.Matrix4(); if (sumbuAwal === X) M.makeBasis(n, atas, sisi.negate()); else M.makeBasis(sisi, atas, n); M.setPosition(p[0], p[1], p[2]);
      return g.applyMatrix4(M);
    };
    return {
      k, titik,
      pelat(c0, c1, v0, v1, t, mat, o) { o = o || {}; tambah(ihPlate(S, { a: [(v) => A(f(c0, v)), (v) => A(f(c1, v))], u: [(c) => U(f(v0, c)), (c) => U(f(v1, c))], t: t * k, lift: na + (o.naik || 0) * k, n: o.n || 6, k: o.b || 3, round: o.bulat || 0, back: true, sink: o.sink === undefined ? 0.6 : o.sink }), mat); },
      // pelat berbentuk daun atau kelopak: p = letak bagian terlebar
      daun(c, w, v0, v1, t, mat, o) { o = o || {}; const e = Math.log(0.5) / Math.log(o.p || 0.45), b = (v) => w * Math.max(0.10, Math.pow(Math.sin(PI * Math.pow(Math.min(0.999, Math.max(0.001, v)), e)), o.runcing || 0.7)), m = o.miring || 0; this.pelat((v) => c + m * v - b(v), (v) => c + m * v + b(v), v0, v1, t, mat, { n: o.n || 4, b: o.b || 5, naik: o.naik }); },
      paku(c, v, r, mat, o) { const g = ihBall(r * k, 8, 6); g.scale(1, 1, 0.62); tambah(tegak(g, Z, c, v, o || 0), mat); },
      cakram(c, v, r, d, mat, seg, o) { tambah(tegak(ihDisc(r * k, d * k, seg || 14), X, c, v, (o || 0) - d * 0.35), mat); },
      cincin(c, v, r, tebal, mat, seg, o) { const g = new THREE.TorusGeometry(r * k, tebal * k, 6, seg || 18); if (seg && seg < 8) g.rotateZ(PI / seg); tambah(tegak(g, Z, c, v, o || 0), mat); },
      garis(P, r, mat, rows) { tambah(IH.pahat.selang(P.map((p) => titik(p[0], p[1], p[2] || 0)), IH.pahat.meruncing(r * k, r * k * 0.5), rows || 7, 6), mat); }
    };
  }

  // ---------- motif tiap spesies. besar = bahu, punggung, belakang kepala; kecil = lengan dan kaki ----------
  const MOTIF = {
    // sayap depan belalang sembah: tiga helai memanjang dengan tulang bercahaya
    docbotA(q, m, T, besar) {
      if (besar) [-1, 1].forEach((s) => q.daun(s * 0.60, 0.30, 0.02, 0.80, 0.024, T.sec, { p: 0.55 }));
      q.daun(0, besar ? 0.40 : 0.62, 0.0, 1, 0.036, T.arm, { p: 0.55 }); q.garis([[0, 0.14, 0.030], [0, 0.5, 0.040], [0, 0.86, 0.030]], 0.011, m.core);
      if (besar) [0.34, 0.56].forEach((v) => [-1, 1].forEach((s) => q.garis([[0, v, 0.034], [s * 0.15, v + 0.09, 0.034], [s * 0.28, v + 0.13, 0.026]], 0.007, T.sec, 5)));
    },
    // kelopak anggrek bertumpuk dengan tepi emas
    docbotB(q, m, T, besar) {
      const K = besar ? [[-0.58, 0.36, 0.02, 0.84], [0.58, 0.36, 0.02, 0.84], [0, 0.46, 0.06, 1]] : [[0, 0.62, 0.0, 1]];
      K.forEach((e, i) => { q.daun(e[0], e[1] * 1.10, e[2] - 0.02, e[3] + 0.02, 0.018 + i * 0.006, m.gold, { p: 0.62 }); q.daun(e[0], e[1], e[2] + 0.02, e[3] - 0.03, 0.034 + i * 0.006, i % 2 ? T.sec : T.arm, { p: 0.62 }); });
      q.paku(0, 0.16, besar ? 0.022 : 0.018, m.core, 0.036);
    },
    // pelat las semut pekerja: sabuk, baut, dan celah pendingin
    gearboxA(q, m, T, besar) {
      q.pelat(-0.88, 0.88, 0.24, 0.76, 0.034, T.sec, { n: 8, b: 3, bulat: 0.06 });
      if (besar) [-0.34, 0, 0.34].forEach((c) => q.pelat(c - 0.09, c + 0.09, 0.36, 0.64, 0.012, T.fr, { n: 2, b: 2, naik: 0.030, bulat: 0.2 }));
      (besar ? [[-0.74, 0.34], [-0.74, 0.66], [0.74, 0.34], [0.74, 0.66]] : [[-0.6, 0.5], [0.6, 0.5]]).forEach((p) => q.paku(p[0], p[1], 0.018, m.gold, 0.032));
      if (besar) q.pelat(-0.50, 0.50, 0.80, 0.94, 0.026, T.fr, { n: 5, b: 1, bulat: 0.1 });
    },
    // gelang perut semut akrobat dengan baut segi enam
    gearboxB(q, m, T, besar) {
      (besar ? [0.06, 0.30, 0.76] : [0.16, 0.62]).forEach((v, i) => q.pelat(-0.95 + 0.10 * i, 0.95 - 0.10 * i, (c) => v + 0.05 * Math.sin(PI * c), (c) => v + 0.14 + 0.05 * Math.sin(PI * c), 0.026, i % 2 ? T.tr : T.sec, { n: 8, b: 1 }));
      if (besar) { q.cakram(0, 0.62, 0.046, 0.034, T.fr, 6, 0.004); q.cakram(0, 0.62, 0.026, 0.040, m.core, 6, 0.014); }
    },
    // tymbal tonggeret: rusuk melintang yang makin pendek
    melodyA(q, m, T, besar) {
      const n = besar ? 5 : 3; for (let i = 0; i < n; i++) { const v = 0.08 + i * 0.84 / n, w = (i % 2 ? 0.55 : 0.90) * (1 - 0.08 * i); q.pelat(-w, w, (c) => v + 0.06 * Math.sin(PI * c), (c) => v + 0.52 / n + 0.06 * Math.sin(PI * c), 0.034, i % 2 ? T.sec : m.gold, { n: 7, b: 1 }); }
      if (besar) [-1, 1].forEach((s) => q.paku(s * 0.86, 0.50, 0.020, m.core, 0.006));
    },
    // rumbai sisik ngengat
    melodyB(q, m, T, besar) {
      (besar ? [[0.62, 4, 0.95], [0.34, 3, 0.80], [0.06, 2, 0.60]] : [[0.45, 2, 0.8], [0.10, 1, 0.5]]).forEach(([v, n, w], r) => { for (let i = 0; i < n; i++) { const c = n === 1 ? 0 : -w + (i + 0.5) * 2 * w / n; q.daun(c, w / n * 1.05, v - 0.04, v + 0.38, 0.026 + 0.006 * r, r % 2 ? m.warmWhite : T.sec, { p: 0.34, n: 3, b: 4 }); } });
    },
    // gugus kristal segi enam
    pixelA(q, m, T, besar) {
      if (besar) [[-0.46, 0.34, 0.062, 0.060, T.sec], [0.46, 0.34, 0.062, 0.060, T.sec], [0, 0.72, 0.070, 0.082, T.arm], [0, 0.20, 0.044, 0.048, T.tr]].forEach((e) => q.cakram(e[0], e[1], e[2], e[3], e[4], 6));
      q.cakram(0, besar ? 0.44 : 0.5, besar ? 0.040 : 0.034, besar ? 0.052 : 0.044, m.core, 6, 0.006);
      if (!besar) [0.16, 0.84].forEach((v) => q.cakram(0, v, 0.030, 0.036, T.sec, 6));
    },
    // sel sarang: tiga bingkai segi enam, satu berisi madu cahaya
    pixelB(q, m, T, besar) {
      (besar ? [[-0.36, 0.34], [0.36, 0.34], [0, 0.72]] : [[0, 0.5]]).forEach((p, i) => { const r = besar ? 0.056 : 0.044; q.cincin(p[0], p[1], r, 0.011, m.gold, 6, 0.010); q.cakram(p[0], p[1], r * 0.72, 0.024, i === (besar ? 2 : 0) ? m.core : T.sec, 6); });
      if (besar) q.cakram(0, 0.06, 0.030, 0.034, T.sec, 6);
    },
    // ruas lentera kunang-kunang: jendela menyala berbingkai emas
    novaA(q, m, T, besar) {
      (besar ? [[0.60, 0.62, 0.30], [0.30, 0.48, 0.24], [0.05, 0.34, 0.19]] : [[0.52, 0.58, 0.34], [0.10, 0.42, 0.30]]).forEach(([v, w, t]) => { q.pelat(-w - 0.13, w + 0.13, v - 0.02, v + t + 0.02, 0.022, m.gold, { n: 5, b: 2, bulat: 0.22 }); q.pelat(-w, w, v + 0.02, v + t - 0.02, 0.014, m.core, { n: 4, b: 2, bulat: 0.25, naik: 0.018 }); });
    },
    // bulan sabit dan satu bintang
    novaB(q, m, T, besar) {
      const r = besar ? 1 : 0.8; q.garis([[-0.10 * r, 0.96, 0.006], [-0.56 * r, 0.78, 0.012], [-0.66 * r, 0.48, 0.014], [-0.44 * r, 0.20, 0.012], [0.04 * r, 0.08, 0.006]], 0.020, m.gold, 12);
      q.cakram(0.10, 0.52, besar ? 0.044 : 0.032, 0.036, m.core, 4); if (besar) [[0.56, 0.78], [0.66, 0.30], [0.34, 0.92]].forEach((p) => q.cakram(p[0], p[1], 0.018, 0.022, m.gold, 4));
    },
    // daun bertulang
    floraA(q, m, T, besar) {
      if (besar) q.daun(0, 0.86, 0.0, 1, 0.022, T.tr, { p: 0.40, n: 6, b: 6 });
      q.daun(0, besar ? 0.74 : 0.70, 0.03, 0.97, 0.036, T.sec, { p: 0.40, n: 6, b: 6 }); q.garis([[0, 0.05, 0.030], [0, 0.5, 0.042], [0, 0.94, 0.026]], 0.013, T.tr, 8);
      (besar ? [0.22, 0.42, 0.62] : [0.34]).forEach((v, i) => [-1, 1].forEach((s) => q.garis([[0, v, 0.036], [s * 0.24, v + 0.08, 0.036], [s * (0.50 - 0.10 * i), v + 0.17, 0.026]], 0.008, T.tr, 5)));
    },
    // sayap kupu-kupu dengan satu mata
    floraB(q, m, T, besar) {
      if (besar) [-1, 1].forEach((s) => { q.daun(s * 0.46, 0.44, 0.04, 0.96, 0.020, m.gold, { p: 0.66, miring: s * 0.08, n: 5 }); q.daun(s * 0.46, 0.38, 0.08, 0.92, 0.034, T.sec, { p: 0.66, miring: s * 0.08, n: 5 }); q.cakram(s * 0.50, 0.62, 0.034, 0.030, T.arm, 14, 0.022); q.cakram(s * 0.50, 0.62, 0.019, 0.034, m.core, 12, 0.030); });
      else { q.daun(0, 0.66, 0.0, 1, 0.030, T.sec, { p: 0.62 }); q.cakram(0, 0.60, 0.026, 0.026, m.gold, 12, 0.018); q.cakram(0, 0.60, 0.015, 0.030, m.core, 10, 0.024); }
    },
    // bilah kemudi capung: sirip menyapu dan pemberat sayap
    turboA(q, m, T, besar) {
      (besar ? [-0.52, 0, 0.52] : [-0.30, 0.30]).forEach((c, i) => q.daun(c - 0.10, 0.17, 0.02 + 0.05 * (i % 2), 0.92, 0.056, i % 2 ? T.sec : T.tr, { p: 0.66, miring: 0.20, n: 3 }));
      if (besar) { q.pelat(-0.86, 0.86, 0.02, 0.13, 0.030, T.sec, { n: 8, b: 1, bulat: 0.1 }); [-0.26, 0.26].forEach((c) => q.cakram(c, 0.78, 0.022, 0.030, m.core, 6)); }
    },
    // garis balap dan gelang capung jarum
    turboB(q, m, T, besar) {
      (besar ? [-0.40, 0.40] : [0]).forEach((c) => q.pelat((v) => c - 0.13 + 0.05 * v, (v) => c + 0.13 - 0.05 * v, 0.0, 1, 0.030, T.sec, { n: 3, b: 5, bulat: 0.15 }));
      if (besar) { q.cincin(0, 0.58, 0.046, 0.013, m.gold, 18, 0.012); q.cakram(0, 0.58, 0.030, 0.030, m.core, 14); } else q.paku(0, 0.82, 0.018, m.core, 0.026);
    }
  };
  const motif = () => MOTIF[ihBuild.id + (ihBuild.variant === 'B' ? 'B' : 'A')];

  // Taruh motif di permukaan S, lalu tambahkan ke keranjang b. o: { besar, p, r, sc, M }
  function hias(b, T, S, z, o) {
    const f = motif(); if (!f || isSilhouette) return;
    o = o || {}; f(kuas(S, z, (g, mat) => { g.userData.plat = null; b.add(o.M ? g.applyMatrix4(o.M) : g, mat, o.p, o.r, o.sc); }), T.m, T, !!o.besar);   // motif polos di atas pelat bertekstur, supaya terbaca
  }
  // Motif di sepanjang ruas A (bawah) ke B (atas). prof = [t, lebar, tebal]; a = sudut arah luar
  function ruas(b, T, A, B, prof, a, o) {
    if (!motif() || isSilhouette) return;
    o = o || {}; const p = new THREE.Vector3(...A), d = new THREE.Vector3(...B).sub(p), L = d.length(); if (L < 0.06) return;
    const S = prof.map((e) => [e[0] * L, e[1], e[2] || e[1], e[2] || e[1]]), M = new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1));
    hias(b, T, S, { a, w: o.w || 0.95, u: o.u || [0.35, prof.length - 1.25], naik: o.naik || 0, k: o.k || 1 }, { besar: o.besar, M });
  }
  // Lubang napas di sisi tiap ruas perut: cincin dan lubang gelap, seperti spirakel serangga
  function napas(b, T, S, u, r, M) {
    if (!motif() || isSilhouette) return;
    [1, -1].forEach((s) => { const q = kuas(S, { a: s * 1.60, w: 0.3, u: [u - 0.5, u + 0.5] }, (g, mat) => b.add(M ? g.applyMatrix4(M) : g, mat)); q.cincin(0, 0.5, r, r * 0.34, T.m.gold, 12, r * 0.7); q.cakram(0, 0.5, r * 0.86, r * 0.6, T.fr, 10, r * 0.4); });
  }

  // Lapis kedua di badan: bibir aksen di bawah pelat dada, dan sepasang motif besar di punggung
  const AKSEN = { docbotA: 'sec', docbotB: 'gold', gearboxA: 'gold', gearboxB: 'sec', melodyA: 'gold', melodyB: 'warmWhite', pixelA: 'sec', pixelB: 'gold', novaA: 'gold', novaB: 'gold', floraA: 'sec', floraB: 'gold', turboA: 'sec', turboB: 'sec' };
  const aksen = (T) => { const k = AKSEN[ihBuild.id + (ihBuild.variant === 'B' ? 'B' : 'A')]; return k === 'sec' ? T.sec : (T.m[k] || T.m.gold); };
  function lapisDada(b, T, S, D, q) { // q: { bawah: u(c) tepi bawah pelat dada, lebar sudut, punggung: [u0, u1] }
    if (!motif() || isSilhouette) return;
    const mat = aksen(T);
    [1, -1].forEach((s) => {
      b.add(polos(ihPlate(S, { a: [0.07, q.lebar], u: [(c) => q.bawah(c) - 0.13, (c) => q.bawah(c) + 0.07], t: q.t * 1.15, n: 10, k: 1, back: true })), mat, D.o, D.r, [s, 1, 1]);
      if (q.punggung) hias(b, T, S, { a: PI - 0.82, w: 0.50, u: q.punggung, naik: 0.040, k: 1.7 }, { besar: true, p: D.o, r: D.r, sc: [s, 1, 1] });
    });
  }
  const polos = (g) => { g.userData.plat = null; return g; };

  IH.kit = { lapisDada, polos, aksen, ada: () => !!motif(), hias, ruas, napas, kuas, MOTIF };
})();
