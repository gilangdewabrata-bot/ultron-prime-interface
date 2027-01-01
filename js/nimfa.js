// =========================================================================
// NIMFA (v12.0.0): badan fase Teen, dipahat dari tahap muda serangganya sendiri.
// Tiap spesies punya rancangan badan, sikap berdiri, wajah, dan tunas sayapnya sendiri.
// Memakai mesin pahat dari sim.js (ihLoft, ihBone, ihPlate). Semua bentuk tertutup.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, N = {};

  // ---------- perkakas ----------
  const mulai = (m, rig) => {
    const body = new THREE.Group(); rig.body.add(body); kitM = m;
    return { m, rig, body, b: ihBin(), fr: ihFrame(m), arm: m.armor, sec: m.secondary, tr: m.trim || m.secondary };
  };
  const nyala = (T, induk, geo, p, r, mat) => {
    const g = new THREE.Mesh(geo, mat || T.m.core); g.position.set(p[0], p[1], p[2]); if (r) g.rotation.set(r[0], r[1], r[2]);
    induk.add(g); T.rig.corePulseMeshes.push(g); return g;
  };
  // Sumbu badan yang condong: t = 0 tegak, t > 0 menunduk ke depan
  const sumbu = (o, t) => ({ o, r: [t, 0, 0], p: (x, y, z) => [o[0] + x, o[1] + y * Math.cos(t) - z * Math.sin(t), o[2] + y * Math.sin(t) + z * Math.cos(t)] });
  // Pindahkan bentuk yang tumbuh ke +y supaya membentang dari A ke B
  const bentang = (g, A, B) => {
    const a = new THREE.Vector3(...A), d = new THREE.Vector3(...B).sub(a).normalize();
    const L = new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d), new THREE.Vector3(1, 1, 1));
    if (g.userData.loft) g.userData.letak = g.userData.letak ? L.clone().multiply(g.userData.letak) : L;
    return g.applyMatrix4(L);
  };
  // Batang melengkung tertutup dengan ujung bulat. jari(t) = [a, b] atau angka
  function selang(pts, jari, rows, seg) {
    rows = ihFokus(rows || 16, 5); seg = ihFokus(seg || 12, 7);
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), f = c.computeFrenetFrames(rows, false), pos = [], uv = [], idx = [], v = new THREE.Vector3(), W = seg + 1;
    const cincin = (P, j, a, b, t) => { for (let i = 0; i <= seg; i++) { const w = i / seg * PI * 2; v.copy(P).addScaledVector(f.normals[j], Math.cos(w) * a).addScaledVector(f.binormals[j], Math.sin(w) * b); pos.push(v.x, v.y, v.z); uv.push(i / seg, t); } };
    const rr = (t) => { const q = typeof jari === 'function' ? jari(t) : jari; return Array.isArray(q) ? q : [q, q]; };
    let n = 0;
    const tutup = (j, arah) => {
      const P = c.getPointAt(j / rows), T = f.tangents[j], [a, b] = rr(j / rows), ks = arah < 0 ? [1, 0.8, 0.45] : [0.45, 0.8, 1];
      ks.forEach((k) => { const q = Math.sqrt(1 - k * k * 0.998); cincin(P.clone().addScaledVector(T, arah * k * Math.min(a, b)), j, a * Math.max(0.02, q), b * Math.max(0.02, q), j / rows); n++; });
    };
    tutup(0, -1);
    for (let j = 0; j <= rows; j++) { const [a, b] = rr(j / rows); cincin(c.getPointAt(j / rows), j, a, b, j / rows); n++; }
    tutup(rows, 1);
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < seg; i++) { const a = j * W + i; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
    return ihGrid(pos, uv, idx);
  }
  let kitM = null;   // bahan badan yang sedang dipahat, dipakai lubang napas di perut()
  const letak = (A, B) => { const a = new THREE.Vector3(...A), d = new THREE.Vector3(...B).sub(a).normalize(); return new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d), new THREE.Vector3(1, 1, 1)); };
  const meruncing = (a, b, p) => (t) => a + (b - a) * Math.pow(t, p || 1);
  const antara = (R, t) => { const u = Math.min(0.9999, Math.max(0, t)) * (R.length - 1), i = Math.floor(u), k = u - i, s = k * k * (3 - 2 * k), A = R[i], B = R[Math.min(R.length - 1, i + 1)]; return A.map((x, j) => x + (B[j] - x) * s); };

  // Perut beruas mengikuti lengkung: tiap ruas cangkang sendiri, saling menindih, selaput gelap di sela.
  // R: daftar [lebar, tebal]; o.n ruas, o.mat(i) bahan, o.bawah bahan pelat perut, o.sayap = lebar tepi pipih
  function perut(b, pts, R, o) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n = o.n || 6, seg = o.seg || 18;
    for (let i = 0; i < n; i++) {
      const A = c.getPointAt(i / n), B = c.getPointAt((i + 1) / n), L = A.distanceTo(B), r0 = antara(R, i / n), r1 = antara(R, (i + 1) / n), q = 1 + (o.tindih === undefined ? 0.10 : o.tindih);
      const rm = [Math.max(r0[0], r1[0]) * 0.52 + (r0[0] + r1[0]) * 0.25, Math.max(r0[1], r1[1]) * 0.52 + (r0[1] + r1[1]) * 0.25], p = o.p || 2.1;
      const S = [[-0.10 * L, r0[0] * 0.80, r0[1] * 0.80], [0.10 * L, r0[0] * 0.97, r0[1] * 0.97], [0.50 * L, rm[0], rm[1]], [0.90 * L, r1[0] * q, r1[1] * q], [1.02 * L, r1[0] * q * 0.95, r1[1] * q * 0.95], [1.08 * L, r1[0] * 0.80, r1[1] * 0.80]].map((e) => [e[0], e[1], e[2], e[2] * (o.dasar || 0.92), 0, 0, p]);
      const mat = o.mat(i), P = [A.x, A.y, A.z], Q = [B.x, B.y, B.z];
      b.add(bentang(o.faset ? ihFlat(ihLoft(S, 6, 5)) : ihLoft(S, seg, 7), P, Q), o.selaput || mat);
      if (o.bingkai) o.bingkai(b, S.slice(1, 5), i, (g) => bentang(g, P, Q));
      const w = o.w || 1.72;
      if (!o.faset) b.add(bentang(ihPlate(S, { a: [-w, w], u: [(k) => 0.55 - 0.28 * Math.pow(Math.abs(k * 2 - 1), 2), (k) => 4.05 - 0.28 * Math.pow(Math.abs(k * 2 - 1), 2)], t: (o.t || 0.030), n: 14, k: 3, back: true }), P, Q), mat);
      if (o.bawah) b.add(bentang(ihPlate(S, { a: [PI - 0.95, PI + 0.95], u: [0.9, 3.7], t: (o.t || 0.030) * 0.6, n: 8, k: 2, back: true }), P, Q), o.bawah);
      if (!o.faset && i < n - 1) IH.kit.napas(b, { m: kitM, fr: o.selaput || mat }, S, 2, Math.min(0.022, rm[1] * 0.13), IH.pahat.letak(P, Q));
      if (o.garis) b.add(bentang(ihPlate(S, { a: [-0.13, 0.13], u: [0.7, 3.9], t: (o.t || 0.030) * 1.9, n: 3, k: 3, round: 0.2, back: true }), P, Q), o.garis);
    }
    return c;
  }

  const engsel = (l, P, ax, r, w, fr, tutup) => {
    const at = (d) => [P[0] + ax.x * d, P[1] + ax.y * d, P[2] + ax.z * d];
    l.add(ihBone([[0, r * 0.88], [0.10, r], [0.90, r], [1, r * 0.88]], at(-w), at(w), 14, 3), fr);
    [1, -1].forEach((e) => l.add(ihBone([[0, r * 0.62], [0.7, r * 0.62], [1, r * 0.48]], at(e * w * 0.9), at(e * w * 1.28), 6, 3), tutup));
  };
  const campur = (A, B, t) => A.map((v, i) => v + (B[i] - v) * t);

  // Kaki serangga berengsel. J: [pangkal, lutut, tumit, (jari)] untuk sisi kanan; pangkal kaki jadi part sendiri.
  // o.paha / o.betis: [t, lebar, tebal]; o.cuping: bahan pelebaran daun; o.tapak: 'cakar' | 'bot' | 'jari'
  function kaki(T, J, k, o) {
    o = o || {};
    const fr = T.fr, shell = o.shell || T.arm, dua = o.dua || shell, tapak = o.kaki || T.sec, K = (S) => S.map((e) => e.map((v, i) => (i ? v * k : v)));
    return (o.satu ? [o.satu] : [1, -1]).map((s) => {
      const P = J.map((p) => [p[0] * s, p[1], p[2]]), l = ihBin(), n = P.length;
      const d = new THREE.Vector3(P[1][0] - P[0][0], 0, P[1][2] - P[0][2]); if (d.length() < 0.02) d.set(0, 0, 1); d.normalize();
      const ax = new THREE.Vector3(-d.z, 0, d.x);
      l.add(ihBall(0.090 * k, 14, 10), fr, P[0]);
      l.add(ihBone(K(o.paha || [[0, 0.052], [0.20, 0.084, 0.092], [0.50, 0.088, 0.100], [0.84, 0.060, 0.068], [1, 0.046]]), campur(P[0], P[1], 0.08), P[1], 14, 8), shell);
      if (o.kit !== false && !o.cuping) IH.kit.ruas(l, T, P[1], campur(P[0], P[1], 0.08), K((o.paha || [[0, 0.052], [0.20, 0.084, 0.092], [0.50, 0.088, 0.100], [0.84, 0.060, 0.068], [1, 0.046]]).map((e) => [1 - e[0], e[1], e[2]]).reverse()), Math.atan2(P[1][0] - P[0][0], P[1][2] - P[0][2] + 0.10) * 0.8, { k: k * 0.95, u: [1.1, 3.1] });
      engsel(l, P[1], ax, 0.066 * k * (o.lutut || 1), 0.060 * k * (o.lutut || 1), fr, dua);
      l.add(ihBone(K([[0, 0.036], [1, 0.026]]), P[1], P[2], 10, 2), fr);
      l.add(ihBone(K(o.betis || [[0, 0.048], [0.12, 0.070, 0.076], [0.45, 0.070, 0.078], [0.88, 0.048, 0.054], [1, 0.040]]), campur(P[1], P[2], 0.14), campur(P[1], P[2], 0.90), 14, 7), o.betisMat || shell);
      if (o.cuping) {
        const lebar = o.lebar || 0.17;
        [[0, 1, 0.16, 0.92, lebar], [1, 2, 0.18, 0.84, lebar * 0.72]].forEach(([i, j, t0, t1, w]) => {
          const A = campur(P[i], P[j], t0), B = campur(P[i], P[j], t1), L = Math.hypot(...A.map((v, q) => B[q] - v));
          [1, -1].forEach((e) => {
            const g = ihLeaf(L, w * k, 0.036, { peak: e > 0 ? 0.62 : 0.42, root: 0.25, arch: 0.02, pow: 0.75, n: 12, saw: 0 });
            g.rotateX(e * 0.25); g.rotateZ(PI / 2); g.rotateY(Math.atan2(-ax.z, ax.x) * 0); l.add(bentang(g, A, B), o.cuping);
          });
        });
      }
      if (o.piston) {
        const off = (p, q) => [p[0] - d.x * q * k, p[1] + 0.03 * k, p[2] - d.z * q * k];
        l.add(ihBone(K([[0, 0.030], [1, 0.030]]), off(campur(P[0], P[1], 0.35), 0.10), off(campur(P[0], P[1], 0.72), 0.10), 10, 1), fr);
        l.add(ihBone(K([[0, 0.018], [1, 0.018]]), off(campur(P[0], P[1], 0.70), 0.10), campur(P[1], P[2], 0.20), 8, 1), T.m.gold);
      }
      if (o.zirah) { // pelindung lutut dan tulang kering fase Adult
        const mj = (p, q, y) => [p[0] + d.x * q * k, p[1] + (y || 0) * k, p[2] + d.z * q * k];
        l.add(ihBone(K([[0, 0.030, 0.026], [0.25, 0.066, 0.050], [0.60, 0.074, 0.052], [0.9, 0.042, 0.034], [1, 0.012, 0.012]]), mj(P[1], 0.052, -0.105), mj(P[1], 0.050, 0.125), 16, 8), o.zirah);
        l.add(ihBone(K([[0, 0.014, 0.012], [0.12, 0.044, 0.030], [0.45, 0.050, 0.034], [0.85, 0.030, 0.024], [1, 0.010, 0.010]]), mj(campur(P[1], P[2], 0.22), 0.058), mj(campur(P[1], P[2], 0.88), 0.040), 14, 8), o.zirah);
      }
      let ujung = P[2];
      if (n > 3) { // kaki pelari: tumit tinggi, ruas telapak panjang
        engsel(l, P[2], ax, 0.052 * k, 0.048 * k, fr, dua);
        l.add(ihBone(K([[0, 0.044], [0.25, 0.058, 0.064], [0.80, 0.050, 0.058], [1, 0.044]]), campur(P[2], P[3], 0.08), P[3], 12, 6), dua);
        ujung = P[3];
      }
      l.add(ihBall(0.050 * k, 10, 7), fr, ujung);
      const yaw = o.yaw === undefined ? Math.atan2(d.x, d.z) * 0.45 : o.yaw * s, f = o.fk || 1, Y = (S) => S.map((e) => [e[0] * k, e[1] * k * f, e[2] * k * f, e[3] * k * f]), ps = [ujung[0], 0, ujung[2]];
      if (o.tapak === 'gantung') { // kaki melayang: ujung kaki lemas menunjuk ke bawah
        const c = [ujung[0] + s * 0.012, ujung[1] - 0.05 * k, ujung[2] + 0.17 * k];
        l.add(ihBone(K([[0, 0.042, 0.046], [0.3, 0.070, 0.062], [0.72, 0.074, 0.062], [0.95, 0.044, 0.038], [1, 0.02, 0.02]]), [ujung[0], ujung[1] + 0.02, ujung[2] - 0.05 * k], c, 14, 7), tapak);
      } else {
        l.add(ihLoft(Y([[0, 0.086, 0.130, 0.082], [0.024, 0.097, 0.142, 0.090], [0.040, 0.092, 0.136, 0.086]]), 18, 2), fr, ps, [0, yaw, 0]);
        l.add(ihLoft(Y([[0.036, 0.085, 0.124, 0.080], [0.070, 0.082, 0.112, 0.078], [0.112, 0.058, 0.064, 0.060], [0.135, 0.038, 0.040, 0.040]]), 18, 5), tapak, ps, [0, yaw, 0]);
        // dua cakar tumpul, ciri telapak serangga
        [1, -1].forEach((e) => { const c = Math.cos(yaw), q = Math.sin(yaw), pt = (x, y, z) => [ps[0] + (x * c + z * q) * k * f, y * k, ps[2] + (-x * q + z * c) * k * f]; l.add(ihBone(K([[0, 0.030], [0.5, 0.034], [0.9, 0.024], [1, 0.010]]), pt(e * 0.040, 0.060, 0.085), pt(e * 0.062, 0.036, 0.205), 10, 5), dua); });
      }
      if (n > 3 && ujung[1] > 0.14 * k) l.add(ihBone(K([[0, 0.040], [1, 0.044]]), ujung, [ujung[0], 0.10 * k, ujung[2]], 10, 1), fr);
      const isi = ihHipGroup(T.body, P[0]); l.into(isi); return isi;
    });
  }

  // Tangan tiga jari dan jempol di ujung pergelangan wr
  function jari(b, s, wr, k, mat, fr) {
    const P = (x, y, z) => [wr[0] + s * x * k, wr[1] + y * k, wr[2] + z * k], K = (S) => S.map((e) => e.map((v, i) => (i ? v * k : v)));
    b.add(ihBone(K([[0, 0.060], [1, 0.054]]), wr, P(-0.003, -0.050, 0.030), 12, 2), fr);
    b.add(ihBone(K([[0, 0.052, 0.060], [0.35, 0.078, 0.092], [0.80, 0.074, 0.090], [1, 0.050, 0.070]]), P(-0.003, -0.030, 0.020), P(-0.011, -0.155, 0.085), 14, 6), mat);
    [-0.052, 0, 0.052].forEach((z) => b.add(ihBone(K([[0, 0.030], [0.55, 0.033], [0.90, 0.024], [1, 0.010]]), P(-0.011, -0.130, 0.085 + z), P(-0.035, -0.250, 0.120 + z * 1.15), 10, 5), mat));
    b.add(ihBone(K([[0, 0.028], [0.6, 0.032], [0.92, 0.022], [1, 0.010]]), P(-0.035, -0.075, 0.100), P(-0.073, -0.145, 0.170), 10, 5), mat);
  }
  // Lengan remaja: bahu bertutup (part bahu sendiri), lengan atas ramping, engsel siku, lengan bawah, tangan.
  // el dan wr relatif ke bahu, sisi kanan
  function lengan(T, pos, el, wr, k, o) {
    o = o || {};
    const fr = T.fr, shell = o.shell || T.arm, sarung = o.sarung || T.sec, K = (S) => S.map((e) => e.map((v, i) => (i ? v * k : v)));
    return (o.satu ? [o.satu] : [1, -1]).map((s) => {
      const arm = new THREE.Group(), b = ihBin(), E = [s * el[0], el[1], el[2]], W = [s * wr[0], wr[1], wr[2]];
      arm.position.set(s * pos[0], pos[1], pos[2]);
      b.add(ihBall(0.092 * k, 14, 10), fr);
      b.add(ihBone(K([[0, 0.052], [0.25, 0.066, 0.072], [0.75, 0.064, 0.070], [1, 0.050]]), [0, 0, 0], E, 12, 6), o.atas || fr);
      b.add(ihBone(K([[0, 0.046], [0.2, 0.080, 0.088], [0.75, 0.076, 0.084], [1, 0.052]]), campur([0, 0, 0], E, 0.34), campur([0, 0, 0], E, 0.86), 14, 6), shell);
      const d = new THREE.Vector3(W[0] - E[0], W[1] - E[1], W[2] - E[2]), u = new THREE.Vector3(E[0], E[1], E[2]), ax = u.clone().cross(d); if (ax.length() < 0.004) ax.set(1, 0, 0); ax.normalize();
      engsel(b, E, ax, 0.060 * k, 0.060 * k, fr, sarung);
      b.add(ihBone(K([[0, 0.042], [1, 0.040]]), E, W, 10, 2), fr);
      b.add(ihBone(K(o.bawah || [[0, 0.052], [0.18, 0.082, 0.090], [0.55, 0.088, 0.096], [0.88, 0.070, 0.076], [1, 0.056]]), campur(E, W, 0.14), campur(E, W, 0.97), 14, 7), o.bawahMat || shell);
      if (o.kit !== false && !o.bawahMat) IH.kit.ruas(b, T, campur(E, W, 0.97), campur(E, W, 0.14), K([[0, 0.056], [0.12, 0.070, 0.076], [0.45, 0.088, 0.096], [0.82, 0.082, 0.090], [1, 0.052]]), s * 0.95, { k: k * 0.95, u: [0.9, 3.1] });
      if (o.ujung) o.ujung(b, s, W, arm); else jari(b, s, W, k * (o.tk || 0.92), sarung, fr);
      b.into(arm);
      if (o.bahu !== false) {
        const sh = new THREE.Group(), q = ihBin(), r = o.bahuR || 1; sh.name = 'IH_SH';
        const S = K([[-0.125, 0.110, 0.120, 0.115], [-0.060, 0.142, 0.152, 0.146], [0.030, 0.140, 0.150, 0.144], [0.100, 0.100, 0.108, 0.104], [0.138, 0.030, 0.034, 0.034]]).map((e) => [e[0] * k, ...e.slice(1)]);
        q.add(ihPlate(S, { a: [-2.35, 2.35], u: [(c) => 0.05 + 0.5 * Math.pow(Math.abs(c * 2 - 1), 3), 3.96], t: 0.026 * k, n: 16, k: 6, round: 0.05, back: true }), o.bahuMat || shell, [s * 0.018 * k, 0.02 * k, 0], [0, s * PI / 2, -s * 0.42], [r, r, r]);
        q.add(ihPlate(S, { a: [-1.5, 1.5], u: [0.10, 0.95], t: 0.040 * k, n: 12, k: 2, back: true }), sarung, [s * 0.018 * k, 0.02 * k, 0], [0, s * PI / 2, -s * 0.42], [r, r, r]);
        if (o.kit !== false) IH.kit.hias(q, T, S, { a: 0, w: 1.20, u: [1.05, 3.35], naik: 0.020 * k, k }, { besar: true, p: [s * 0.018 * k, 0.02 * k, 0], r: [0, s * PI / 2, -s * 0.42], sc: [r, r, r] });
        q.into(sh); arm.add(sh);
      }
      T.body.add(arm); T.rig.arms.push({ mesh: arm, side: s });
      return arm;
    });
  }

  // Kepala dari profil H: tengkorak, bingkai, kaca, wajah LED
  function kepala(T, pos, rx, H, o) {
    const head = new THREE.Group(), h = ihBin(); head.name = 'IH_HD'; head.position.set(...pos); head.rotation.x = rx || 0;
    ihBabyHead(T.m, h, head, H, o);
    return { head, h, H, selesai() { h.into(head); T.body.add(head); return head; } };
  }
  const leher = (T, A, B, r) => {
    const g = new THREE.Group(), b = ihBin(); g.name = 'IH_NK';
    b.add(ihBone([[0, r * 1.15], [0.3, r], [0.7, r * 0.96], [1, r * 1.12]], A, B, 16, 5), T.fr);
    [0.30, 0.55].forEach((t) => { const p = campur(A, B, t), q = campur(A, B, t + 0.13); b.add(ihBone([[0, r * 1.10], [0.5, r * 1.20], [1, r * 1.10]], p, q, 16, 3), T.tr); });
    b.into(g); T.body.add(g);
  };
  // Mata majemuk: rumah gelap, lensa berkilau, titik pantul
  let bahanMata = null;
  const mataBaru = (T, hex) => { bahanMata = isSilhouette ? T.arm : new THREE.MeshPhysicalMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.28, metalness: 0.35, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 }); };
  function mata(T, h, p, r, sk, ry, rumah) {
    [1, -1].forEach((s) => {
      h.add(ihBall(r * 1.10, 20, 14), rumah || T.fr, [s * p[0], p[1], p[2]], [0, s * (ry || 0), 0], sk);
      h.add(ihBall(r, 24, 16), bahanMata, [s * (p[0] + r * 0.20 * sk[0]), p[1], p[2] + r * 0.10], [0, s * (ry || 0), 0], sk);
    });
  }
  // Tunas sayap: bantalan pendek berlapis di punggung, engselnya di pangkal
  function tunas(T, pos, L, w, r, mat, urat, o) {
    o = o || {};
    [1, -1].forEach((s) => {
      const g = new THREE.Group(), b = ihBin(), R = [r[0], s * r[1], s * r[2]], S = [s, 1, 1];
      g.position.set(s * pos[0], pos[1], pos[2]);
      const geo = () => ihLeaf(L, w, 0.055, { peak: o.puncak || 0.55, root: 0.55, arch: 0.05, cup: w * 0.20, pow: 0.7, n: 14 });
      b.add(geo(), mat, [0, 0, 0], R, S);
      (o.urat || [-0.45, 0, 0.45]).forEach((v) => b.add(selang([[0.04 * L, 0.030, v * w * 0.25], [0.45 * L, 0.085 - 0.05 * Math.abs(v), v * w * 0.85], [0.86 * L, 0.040, v * w * 0.55]], meruncing(0.016, 0.009), 10, 7), urat, [0, 0, 0], R, S));
      b.add(ihBall(0.050, 12, 8), T.fr); b.into(g); T.body.add(g);
      T.rig.wings.push({ mesh: g, side: s, baseRot: s * (o.buka || 0), amp: o.amp === undefined ? 0.05 : o.amp, speed: o.cepat || 3.2 });
    });
  }
  const pelan = (T, n, amp) => T.rig.wings.slice(-n).forEach((w) => { w.amp = amp; });
  const H7 = (rows, p) => rows.map((q) => [q[0], q[1], q[2], q[3], q[4] || 0, 0, p || 2.2]);

  // =========================================================================
  // 1. SPARKY A: kumbang rusa muda. Pelari berkaki tumit tinggi, cangkang masih pendek dan terbuka
  // =========================================================================
  N.sparkyA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.10, -0.04], 0.34);
    mataBaru(T, 0x38bdf8);
    const S = H7([[-0.12, 0.13, 0.13, 0.13], [0.00, 0.23, 0.19, 0.22], [0.20, 0.31, 0.24, 0.29], [0.42, 0.41, 0.29, 0.34], [0.60, 0.43, 0.28, 0.33], [0.75, 0.32, 0.23, 0.27], [0.85, 0.17, 0.15, 0.17]], 2.5);
    b.add(ihLoft(S, 24, 14), fr, D.o, D.r);
    [1, -1].forEach((s) => {
      b.add(ihPlate(S, { a: [0.10, (v) => 1.15 + 0.35 * v], u: [(c) => 2.45 + 0.35 * c, 4.75], t: 0.055, n: 10, k: 6, round: 0.10, back: true }), arm, D.o, D.r, [s, 1, 1]);
      b.add(ihPlate(S, { a: [1.05, 2.10], u: [1.0, (c) => 2.45 + 0.35 * c], t: 0.040, n: 8, k: 4, round: 0.10, back: true }), tr, D.o, D.r, [s, 1, 1]);
    });
    [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [-0.95 + 0.06 * i, 0.95 - 0.06 * i], u: [(c) => 0.45 + i * 0.62 + 0.14 * Math.sin(PI * c), (c) => 0.98 + i * 0.62 + 0.14 * Math.sin(PI * c)], t: 0.034, n: 11, k: 2, back: true }), i === 1 ? sec : arm, D.o, D.r));
    // reaktor dada
    const R = D.p(0, 0.50, 0.30), rr = [0.34, 0, 0];
    b.add(ihLens(0.150, 0.070), fr, D.p(0, 0.50, 0.245), rr);
    b.add(new THREE.TorusGeometry(0.128, 0.024, 10, 28), g, R, rr);
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; b.add(ihBall(0.020, 8, 6), sec, D.p(Math.cos(a) * 0.128, 0.50 + Math.sin(a) * 0.128, 0.326)); }
    nyala(T, T.body, ihLens(0.100, 0.055), D.p(0, 0.50, 0.285), rr);
    // perisai tengkuk lebar, tepi depan melengkung
    const E = H7([[0.52, 0.42, 0.30, 0.42], [0.66, 0.50, 0.32, 0.44], [0.80, 0.44, 0.30, 0.38], [0.92, 0.26, 0.20, 0.25]], 2.4);
    b.add(ihPlate(E, { a: [PI - 1.95, PI + 1.95], u: [(c) => 0.35 + 0.35 * Math.sin(PI * c), 2.75], t: 0.060, n: 20, k: 5, round: 0.06, back: true }), arm, D.o, D.r);
    b.add(ihPlate(E, { a: [PI - 1.90, PI + 1.90], u: [(c) => 0.20 + 0.35 * Math.sin(PI * c), (c) => 0.42 + 0.35 * Math.sin(PI * c)], t: 0.080, n: 20, k: 1, back: true }), g, D.o, D.r);
    // cangkang sayap muda: baru setengah punggung, terbuka, tepinya menyala
    const C = H7([[-0.14, 0.18, 0.2, 0.34], [0.04, 0.34, 0.26, 0.47], [0.28, 0.42, 0.28, 0.50], [0.50, 0.42, 0.28, 0.46], [0.62, 0.34, 0.26, 0.40]], 2.3);
    [1, -1].forEach((s) => {
      const k = ihBin(), a = [(v) => 1.75 + 0.55 * (1 - v), 3.06], u = [(c) => 0.10 + 0.9 * Math.pow(1 - c, 2), 3.95];
      k.add(ihPlate(C, { a, u, t: 0.050, n: 13, k: 9, round: 0.08, back: true }), arm, D.o, D.r, [s, 1, 1]);
      [2.35, 2.72].forEach((x) => k.add(ihPlate(C, { a: [x - 0.035, x + 0.035], u: [1.0, 3.7], t: 0.066, n: 2, k: 8, round: 0.3, back: true }), sec, D.o, D.r, [s, 1, 1]));
      k.add(ihPlate(C, { a: [2.98, 3.05], u: [0.35, 3.7], t: 0.070, n: 2, k: 8, round: 0.2, back: true }), m.core, D.o, D.r, [s, 1, 1]);
      cangkangBerengsel(rig, T.body, k, s, D.p(s * 0.26, 0.62, -0.32));
      const e = rig.engsel[rig.engsel.length - 1]; e.awal = [0.30, -s * 0.24, s * 0.42]; e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.set(...e.awal);
      mountSculptedWing(T.body, rig, s, [0.20, D.p(0, 0.48, 0)[1], -0.22], 0.92, 0.28, 0.10, m.wing, null, 7.5, 0.62);
    });
    rig.mesinDi = [D.p(0, 0.30, -0.30), 0.34];
    // perut runcing beruas, turun di belakang
    perut(b, [D.p(0, 0.02, -0.08), [0, 0.98, -0.34], [0, 0.80, -0.62], [0, 0.66, -0.92]], [[0.23, 0.20], [0.27, 0.21], [0.22, 0.17], [0.08, 0.07]], { n: 5, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr });
    nyala(T, T.body, ihBall(0.060, 14, 10), [0, 0.645, -0.965]);
    // pinggul
    b.add(ihBone([[0, 0.13], [0.2, 0.17, 0.19], [0.8, 0.17, 0.19], [1, 0.13]], [-0.27, 1.02, -0.05], [0.27, 1.02, -0.05], 18, 6), fr);
    b.add(ihPlate(H7([[-0.20, 0.10, 0.10, 0.10], [-0.10, 0.19, 0.19, 0.18], [0.02, 0.25, 0.22, 0.22], [0.10, 0.22, 0.20, 0.20]]), { a: [-0.80, 0.80], u: [0.2, (c) => 2.5 + 0.4 * Math.abs(c * 2 - 1)], t: 0.045, n: 9, k: 4, round: 0.12, back: true }), arm, [0, 1.02, -0.03]);
    kaki(T, [[0.27, 1.02, -0.05], [0.37, 0.68, 0.27], [0.36, 0.34, -0.17], [0.38, 0.10, 0.08]], 1.32, { dua: sec, kaki: g, yaw: 0.16, paha: [[0, 0.055], [0.22, 0.110, 0.125], [0.50, 0.108, 0.125], [0.85, 0.066, 0.074], [1, 0.046]] });
    // pasangan kaki tengah: masih kecil, terlipat di pinggang (kumbang tetap berkaki enam)
    lengan(T, D.p(0.30, 0.17, 0.10), [0.13, -0.15, 0.03], [0.05, -0.22, 0.19], 0.60, { bahu: false, sarung: g });
    lengan(T, D.p(0.47, 0.62, 0.04), [0.17, -0.27, -0.09], [0.13, -0.42, 0.18], 1.12, { sarung: g, bahuMat: arm });
    // kepala pipih lebar, tanduk muda bercabang satu
    const A = D.p(0, 0.82, 0.02), O = D.p(0, 1.07, 0.10); leher(T, A, [O[0], O[1] - 0.10, O[2] - 0.02], 0.125);
    const K = kepala(T, O, 0.02, H7([[-0.260, 0.13, 0.19, 0.13], [-0.195, 0.27, 0.32, 0.24], [-0.075, 0.375, 0.385, 0.34], [0.050, 0.415, 0.380, 0.38], [0.160, 0.375, 0.315, 0.36], [0.235, 0.255, 0.205, 0.26], [0.272, 0.07, 0.06, 0.07]], 2.5), { u: [1.05, 3.95], w: 0.98, rim: g, face: 0.98, dy: -0.01 }), h = K.h;
    h.add(ihPlate(K.H, { a: [-0.36, 0.36], u: [4.15, 5.7], t: 0.046, n: 7, k: 4, round: 0.14, back: true }), g);
    h.add(ihPlate(K.H, { a: [PI - 1.55, PI + 1.55], u: [1.3, 5.4], t: 0.036, n: 16, k: 7, round: 0.08, back: true }), arm);
    [1, -1].forEach((s) => {
      h.add(ihPlate(K.H, { a: [0.46, 1.50], u: [4.15, 5.5], t: 0.036, n: 8, k: 4, round: 0.14, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
      const p = (x, y, z) => [s * x, y, z];
      h.add(ihBone([[0, 0.095], [0.5, 0.100], [1, 0.080]], p(0.30, 0.105, 0.14), p(0.375, 0.165, 0.215), 18, 4), g);
      h.add(selang([p(0.36, 0.15, 0.20), p(0.50, 0.25, 0.32), p(0.52, 0.43, 0.43), p(0.40, 0.58, 0.50), p(0.27, 0.62, 0.54)], (t) => [0.066 - 0.030 * t, 0.056 - 0.026 * t], 20, 14), fr);
      h.add(selang([p(0.505, 0.36, 0.39), p(0.42, 0.40, 0.45), p(0.36, 0.40, 0.49)], meruncing(0.040, 0.026), 8, 10), fr);
      h.add(selang([p(0.525, 0.27, 0.33), p(0.548, 0.42, 0.42), p(0.45, 0.575, 0.485)], meruncing(0.017, 0.010), 12, 7), m.core);
      h.add(ihDisc(0.085, 0.055, 18), fr, [s * 0.385, 0.0, -0.05], [0, 0, 0], [s, 1, 1]); h.add(ihDisc(0.060, 0.045, 6), g, [s * 0.425, 0.0, -0.05], [0, 0, 0], [s, 1, 1]);
      const bolt = new THREE.Mesh(makeLightningBoltGeo(0.62, 0.05), m.core); bolt.position.set(s * 0.15, 0.22, -0.10); bolt.rotation.set(-0.42, s < 0 ? PI : 0, s * -0.30); K.head.add(bolt); rig.corePulseMeshes.push(bolt);
      h.add(ihBone([[0, 0.048], [1, 0.034]], p(0.13, 0.17, -0.08), p(0.155, 0.28, -0.11), 12, 2), fr);
    });
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 2. SPARKY B: kepik muda. Kubah cangkang besar seperti ransel, badan ramping di depannya
  // =========================================================================
  N.sparkyB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 0.72, 0.02], 0.16);
    mataBaru(T, 0xff5fa8);
    const S = H7([[-0.08, 0.13, 0.13, 0.13], [0.04, 0.24, 0.21, 0.22], [0.26, 0.29, 0.25, 0.28], [0.52, 0.32, 0.27, 0.30], [0.76, 0.33, 0.25, 0.28], [0.92, 0.24, 0.20, 0.22], [1.00, 0.13, 0.13, 0.13]]);
    b.add(ihLoft(S, 22, 14), fr, D.o, D.r);
    b.add(ihPlate(S, { a: [-0.98, 0.98], u: [(c) => 3.05 - 0.45 * Math.sin(PI * c), 5.0], t: 0.050, n: 13, k: 5, round: 0.10, back: true }), arm, D.o, D.r);
    [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [-0.92, 0.92], u: [(c) => 0.75 + i * 0.68 - 0.18 * Math.sin(PI * c), (c) => 1.33 + i * 0.68 - 0.18 * Math.sin(PI * c)], t: 0.036, n: 11, k: 2, back: true }), i % 2 ? arm : sec, D.o, D.r));
    b.add(ihLens(0.150, 0.050), g, D.p(0, 0.665, 0.262), D.r);
    nyala(T, T.body, makeHeartGeo(0.150, 0.06), D.p(0, 0.665, 0.300), [0.16, 0, 0]);
    // kubah: dua cangkang berengsel di bahu, totol besar, perut kecil di dalamnya
    const E = H7([[-0.22, 0.26, 0.10, 0.42], [-0.08, 0.46, 0.16, 0.66], [0.20, 0.63, 0.20, 0.82], [0.50, 0.66, 0.22, 0.80], [0.76, 0.56, 0.22, 0.62], [0.94, 0.36, 0.20, 0.38], [1.00, 0.20, 0.16, 0.22]], 2.1), z = [0, 0.02, -0.02], oE = D.p(...z);
    const In = E.map((q) => [q[0], q[1] * 0.90, q[2] * 0.9, q[3] * 0.90, q[4], 0, 2.1]);
    b.add(ihLoft(In, 26, 12), fr, oE, D.r);
    [0, 1, 2, 3].forEach((i) => b.add(ihPlate(In, { a: [PI - 2.2, PI + 2.2], u: [0.12 + i * 0.34, 0.38 + i * 0.34], t: 0.030, n: 20, k: 1, back: true }), i % 2 ? sec : tr, oE, D.r));
    [1, -1].forEach((s) => {
      const k = ihBin(), q = [s, 1, 1];
      k.add(ihPlate(E, { a: [(v) => 1.28 + 0.25 * (1 - v), 3.095], u: [(c) => 0.62 + 1.0 * Math.pow(1 - c, 2.2), 5.55], t: 0.060, n: 18, k: 13, round: 0.05, back: true }), arm, oE, D.r, q);
      [[2.55, 2.75, 0.20, 0.62], [2.60, 4.35, 0.18, 0.60], [1.92, 3.55, 0.19, 0.58], [2.05, 2.05, 0.15, 0.46]].forEach(([a, u, da, du]) => k.add(ihPlate(E, { a: [a - da, a + da], u: [u - du, u + du], t: 0.030, lift: 0.050, n: 14, k: 14, round: 0.42, back: true }), sec, oE, D.r, q));
      k.add(ihPlate(E, { a: [3.00, 3.09], u: [0.75, 5.3], t: 0.085, n: 2, k: 12, round: 0.2, back: true }), g, oE, D.r, q);
      cangkangBerengsel(rig, T.body, k, s, D.p(s * 0.32, 0.92, -0.20));
      const e = rig.engsel[rig.engsel.length - 1]; e.awal = [0.06, -s * 0.05, s * 0.10]; e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.set(...e.awal);
      mountIridescentWing(T.body, rig, s, [0.42, 1.28, -0.30], 0.86, 0.36, 0.42, makeValkyrieWingMat(m), g, 7.0, 0.55); pelan(T, 1, 0.10);
    });
    rig.mesinDi = [D.p(0, 0.42, -0.68), 0.16];
    // kerah tengkuk: tudung pendek dengan dua pipi terang
    const Q = H7([[0.80, 0.34, 0.26, 0.34], [0.93, 0.40, 0.30, 0.38], [1.06, 0.36, 0.28, 0.34], [1.14, 0.24, 0.20, 0.23]]);
    b.add(ihLoft(Q, 24, 6), arm, D.o, D.r);
    [1, -1].forEach((s) => b.add(ihPlate(Q, { a: [0.55, 1.55], u: [0.5, 2.3], t: 0.030, n: 8, k: 4, round: 0.3, back: true }), m.warmWhite, D.o, D.r, [s, 1, 1]));
    b.add(ihBone([[0, 0.12], [0.2, 0.16, 0.18], [0.8, 0.16, 0.18], [1, 0.12]], [-0.22, 0.70, 0.0], [0.22, 0.70, 0.0], 18, 6), fr);
    kaki(T, [[0.23, 0.70, 0.0], [0.33, 0.44, 0.13], [0.30, 0.12, 0.02]], 1.42, { dua: sec, kaki: sec, yaw: 0.20, fk: 1.05 });
    lengan(T, D.p(0.28, 0.40, 0.16), [0.14, -0.14, 0.05], [0.03, -0.19, 0.20], 0.62, { bahu: false, sarung: sec });
    lengan(T, D.p(0.37, 0.80, 0.06), [0.20, -0.20, 0.00], [0.14, -0.36, 0.22], 1.0, { sarung: sec, bahuMat: arm });
    // kepala bulat kecil setengah masuk ke tudung
    const O = D.p(0, 1.34, 0.12); leher(T, D.p(0, 1.02, 0), [O[0], O[1] - 0.14, O[2] - 0.03], 0.115);
    const K = kepala(T, O, 0, H7([[-0.275, 0.13, 0.17, 0.13], [-0.210, 0.25, 0.29, 0.23], [-0.085, 0.345, 0.365, 0.33], [0.050, 0.370, 0.375, 0.365], [0.180, 0.335, 0.325, 0.345], [0.275, 0.225, 0.205, 0.24], [0.318, 0.07, 0.06, 0.07]]), { u: [1.05, 3.95], w: 0.98, rim: g, face: 0.96 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.80, PI + 1.80], u: [(c) => 1.1 + 2.6 * Math.pow(Math.abs(c * 2 - 1), 3), 5.7], t: 0.040, n: 18, k: 8, round: 0.05, back: true }), sec);
    h.add(ihPlate(K.H, { a: [-0.62, 0.62], u: [4.20, 5.7], t: 0.042, n: 10, k: 4, round: 0.16, back: true }), g);
    mata(T, h, [0.335, 0.045, 0.075], 0.095, [0.62, 1.15, 1.0], 0.4, g);
    [1, -1].forEach((s) => {
      ihAntenna(h, [s * 0.115, 0.265, 0.10], [s * 0.20, 0.46, 0.13], [s * 0.31, 0.58, 0.20], sec, fr, 0.95);
      const q = new THREE.Mesh(makeHeartGeo(0.115, 0.05), sec); q.position.set(s * 0.325, 0.635, 0.215); q.rotation.set(-0.2, s * 0.2, s * -0.35); K.head.add(q); rig.corePulseMeshes.push(q);
    });
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 3 & 4. DOC-BOT: nimfa belalang sembah. Leher panjang, lengan melipat, perut melingkar ke atas.
  // A: belalang medis. B: belalang anggrek berpaha kelopak
  // =========================================================================
  function belalang(m, rig, B) {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, busa = docSolid(m, 0xf8fafc), kelopak = B ? docSolid(m, 0xf9c9da, 0.5) : null, aksen = B ? g : sec;
    const D = sumbu([0, 1.02, 0.02], B ? 0.16 : 0.40), PJ = B ? 0.98 : 1.06;
    mataBaru(T, B ? 0xf472b6 : 0x22d3ee);
    // dada belakang mendatar: dudukan empat kaki dan tunas sayap
    const Z = H7([[-0.52, 0.10, 0.10, 0.10], [-0.42, 0.20, 0.16, 0.17], [-0.20, 0.26, 0.19, 0.21], [0.02, 0.25, 0.19, 0.21], [0.16, 0.15, 0.14, 0.15]]);
    b.add(ihLay(ihLoft(Z, 20, 10)), fr, [0, 1.02, 0]);
    b.add(ihLay(ihPlate(Z, { a: [PI - 1.40, PI + 1.40], u: [0.6, 3.6], t: 0.045, n: 14, k: 6, round: 0.10, back: true })), arm, [0, 1.02, 0]);
    b.add(ihLay(ihPlate(Z, { a: [-0.95, 0.95], u: [0.8, 3.3], t: 0.032, n: 10, k: 5, round: 0.12, back: true })), aksen, [0, 1.02, 0]);
    // dada depan panjang, ciri belalang sembah
    const S = H7([[-0.10, 0.12, 0.12, 0.12], [0.06, 0.155, 0.150, 0.150], [0.28, 0.150, 0.150, 0.145], [0.52, 0.185, 0.175, 0.165], [0.72, 0.255, 0.215, 0.200], [0.86, 0.215, 0.185, 0.180], [0.97, 0.110, 0.110, 0.110]]).map((q) => { q[0] *= PJ; return q; });
    b.add(ihLoft(S, 20, 14), fr, D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 1.45, PI + 1.45], u: [0.7, 5.3], t: 0.040, n: 14, k: 10, round: 0.08, back: true }), arm, D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 0.12, PI + 0.12], u: [1.0, 5.0], t: 0.066, n: 3, k: 9, round: 0.2, back: true }), aksen, D.o, D.r);
    b.add(ihPlate(S, { a: [-1.0, 1.0], u: [(c) => 3.05 + 0.45 * Math.abs(c * 2 - 1), 5.1], t: 0.045, n: 12, k: 6, round: 0.08, back: true }), arm, D.o, D.r);
    [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [-0.95, 0.95], u: [0.75 + i * 0.76, 1.36 + i * 0.76], t: 0.030, n: 9, k: 3, round: 0.10, back: true }), i % 2 ? arm : aksen, D.o, D.r));
    b.add(ihLens(0.128, 0.030), aksen, D.p(0, 0.72 * PJ, 0.225), D.r);
    nyala(T, T.body, makePlusGeo(0.185, 0.05), D.p(0, 0.72 * PJ, 0.262), D.r);
    // perut melingkar ke atas punggung, sikap khas nimfa belalang
    const c = perut(b, B ? [[0, 1.03, -0.42], [0, 0.98, -0.80], [0, 1.22, -1.08], [0, 1.62, -1.02], [0, 1.84, -0.74]] : [[0, 1.03, -0.44], [0, 0.96, -0.86], [0, 1.14, -1.22], [0, 1.54, -1.30], [0, 1.86, -1.12]],
      B ? [[0.14, 0.13], [0.26, 0.20], [0.30, 0.22], [0.24, 0.17], [0.09, 0.08]] : [[0.14, 0.13], [0.24, 0.20], [0.26, 0.21], [0.19, 0.15], [0.08, 0.07]],
      { n: 7, mat: (i) => (B && i % 2 ? kelopak : i % 3 === 2 ? aksen : arm), bawah: B ? kelopak : tr, selaput: fr, garis: B ? g : null });
    const u = c.getPointAt(1); nyala(T, T.body, B ? ihLoft([[0, 0.050, 0.050, 0.050], [0.05, 0.075, 0.075, 0.075], [0.13, 0.040, 0.040, 0.040], [0.17, 0.008, 0.008, 0.008]], 14, 8) : ihBall(0.075, 16, 12), [u.x, u.y, u.z], [0.9, 0, 0]);
    // empat kaki jangkung
    const kk = B ? { cuping: kelopak, lebar: 0.21, dua: g, kaki: g } : { dua: sec, kaki: sec }, tipis = { paha: [[0, 0.040], [0.2, 0.062, 0.068], [0.6, 0.056, 0.062], [1, 0.038]], betis: [[0, 0.040], [0.15, 0.052, 0.056], [0.6, 0.046, 0.050], [1, 0.032]] };
    kaki(T, B ? [[0.20, 0.98, 0.02], [0.60, 1.10, 0.30], [0.70, 0.12, 0.50]] : [[0.20, 0.98, 0.02], [0.66, 1.26, 0.34], [0.80, 0.12, 0.62]], 1.10, { ...tipis, ...kk });
    kaki(T, B ? [[0.20, 0.98, -0.34], [0.64, 1.08, -0.60], [0.76, 0.12, -0.92]] : [[0.20, 0.98, -0.34], [0.72, 1.22, -0.64], [0.88, 0.12, -1.04]], 1.10, { ...tipis, ...kk });
    // tunas sayap: dua pasang bantalan kecil
    const bahanT = B ? docGlass(m, 0xfbd5e5, 0xf9a8d4, 0.35, 0.92) : docGlass(m, 0x5eead4, 0x14b8a6, 0.45, 0.88);
    tunas(T, [0.15, 1.225, -0.02], 0.46, 0.15, [0.10, 0.90, 0.26], bahanT, aksen, { buka: 0.10 });
    tunas(T, [0.15, 1.205, -0.24], 0.38, 0.13, [0.10, 1.05, 0.16], bahanT, aksen, { buka: 0.10 });
    // lengan pemburu yang dijadikan lengan perawat: terlipat, bantalan busa, bukan duri
    lengan(T, D.p(0.20, 0.74 * PJ, 0.06), [0.17, -0.34, 0.10], [0.16, -0.10, 0.44], 1.02, {
      sarung: aksen, bahuR: 0.92, bawah: [[0, 0.052], [0.20, 0.092, 0.118], [0.60, 0.084, 0.104], [0.90, 0.060, 0.070], [1, 0.050]],
      ujung(q, s, W) {
        const E = [W[0], W[1], W[2]], F = [W[0] - s * 0.05, W[1] - 0.24, W[2] - 0.06];
        engsel(q, E, new THREE.Vector3(1, 0, 0), 0.056, 0.060, fr, aksen);
        q.add(ihBone([[0, 0.044], [0.3, 0.058, 0.066], [0.8, 0.048, 0.054], [1, 0.040]], E, F, 12, 6), B ? kelopak : aksen);
        [0.25, 0.5, 0.75].forEach((t) => { const p = campur([s * 0.17, -0.34, 0.10], W, t); q.add(ihBall(0.042, 12, 8), busa, [p[0], p[1] - 0.088, p[2] + 0.030]); });
        q.add(ihBone([[0, 0.066], [0.4, 0.074], [1, 0.066]], campur(E, F, 0.86), campur(E, F, 1.12), 16, 4), aksen);
        jari(q, s, [F[0], F[1] - 0.03, F[2]], 0.86, busa, fr);
      }
    });
    // kepala segitiga: puncak lebar, dagu kecil, mata di kedua sudut
    const O = D.p(0, 1.20 * PJ, 0.10); leher(T, D.p(0, 0.92 * PJ, 0), [O[0], O[1] - 0.18, O[2] - 0.04], 0.085);
    const K = kepala(T, O, B ? 0.02 : 0.06, H7([[-0.335, 0.055, 0.085, 0.065], [-0.255, 0.150, 0.205, 0.150], [-0.115, 0.275, 0.305, 0.255], [0.030, 0.385, 0.345, 0.310], [0.140, 0.410, 0.315, 0.310], [0.220, 0.310, 0.225, 0.240], [0.262, 0.09, 0.07, 0.08]], 2.15), { u: [1.12, 3.98], w: (0.92), rim: aksen, face: 0.90, dy: 0.0 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.2, 5.5], t: 0.034, n: 16, k: 8, round: 0.08, back: true }), arm);
    h.add(ihPlate(K.H, { a: [-0.95, 0.95], u: [(q) => 4.10 + 0.25 * Math.abs(q * 2 - 1), 5.6], t: 0.040, n: 12, k: 4, round: 0.10, back: true }), arm);
    mata(T, h, [0.375, 0.100, 0.035], B ? 0.130 : 0.138, B ? [0.78, 1.32, 0.92] : [0.80, 1.12, 1.0], 0.35, aksen);
    if (B) { // mata kerucut dan jambul kelopak belalang anggrek
      [1, -1].forEach((s) => { h.add(ihBone([[0, 0.060], [0.5, 0.040], [0.92, 0.020], [1, 0.008]], [s * 0.40, 0.22, 0.02], [s * 0.445, 0.355, -0.01], 14, 6), kelopak); ihBlade(h, kelopak, s, [0.105, 0.215, 0.02], 0.42, 0.095, 0.42, 0.25, { th: 0.045 }); ihBlade(h, g, s, [0.045, 0.225, 0.09], 0.27, 0.050, 0.18, 0.05, { th: 0.035 }); });
      ihBlade(h, arm, 1, [0, 0.225, -0.02], 0.50, 0.085, 0, 0.32, { th: 0.045 });
      nyala(T, K.head, makePlusGeo(0.105, 0.035), [0, 0.215, 0.285], [-0.35, 0, 0]);
    }
    [1, -1].forEach((s) => {
      const p0 = [s * 0.085, 0.235, 0.12], p1 = [s * 0.17, 0.43, 0.20], p2 = [s * 0.27, 0.60, 0.14];
      if (!B) { h.add(ihBall(0.040, 10, 7), fr, p0); h.add(selang([p0, p1, p2, [s * 0.36, 0.68, 0.02]], meruncing(0.026, 0.015), 16, 9), sec); nyala(T, K.head, ihBall(0.040, 12, 9), [s * 0.365, 0.69, 0.012]); }
    });
    // visor holografik: lembar kaca melayang di depan wajah
    const kaca = new THREE.Mesh(ihPlate(K.H, { a: [-0.98, 0.98], u: [2.35, 3.75], t: 0.010, lift: 0.105, n: 16, k: 5, round: 0.22, back: true }), docGlass(m, 0x67e8f9, 0x22d3ee, 0.55, 0.26)); K.head.add(kaca);
    [1, -1].forEach((s) => h.add(ihBone([[0, 0.026], [1, 0.020]], [s * 0.335, 0.075, 0.13], [s * 0.345, 0.080, 0.29], 10, 1), aksen));
    K.selesai();
    // pemindai mungil yang melayang di samping
    const pin = new THREE.Group(), q = ihBin(); pin.position.set(-0.78, 1.72, 0.52);
    q.add(ihLoft([[-0.075, 0.03, 0.03, 0.03], [-0.050, 0.085, 0.085, 0.085], [0.010, 0.105, 0.105, 0.105], [0.055, 0.070, 0.070, 0.070], [0.075, 0.02, 0.02, 0.02]], 20, 8), arm); q.add(new THREE.TorusGeometry(0.120, 0.016, 8, 28), aksen, [0, 0.0, 0], [PI / 2, 0, 0]); q.add(ihLens(0.050, 0.035), bahanMata, [0, 0.0, 0.085]);
    q.into(pin); T.body.add(pin); rig.floaters.push({ mesh: pin, baseY: 1.72, amp: 0.06, speed: 1.9 });
    b.into(T.body);
  }
  N.docbotA = (m, rig) => belalang(m, rig, false);
  N.docbotB = (m, rig) => belalang(m, rig, true);

  // =========================================================================
  // 5. GEARBOX A: semut tukang muda. Badan depan terangkat, empat kaki berpiston, helm proyek
  // =========================================================================
  N.gearboxA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 0.92, 0.20], 0.10);
    mataBaru(T, 0x2dd4bf);
    const Z = H7([[-0.50, 0.10, 0.10, 0.10], [-0.36, 0.21, 0.18, 0.20], [-0.12, 0.28, 0.21, 0.25], [0.12, 0.32, 0.23, 0.27], [0.32, 0.28, 0.22, 0.24], [0.42, 0.16, 0.15, 0.15]], 2.4), o = [0, 0.94, 0];
    b.add(ihLay(ihLoft(Z, 22, 12)), fr, o);
    [[0.7, 1.85, sec], [1.98, 3.10, arm]].forEach(([u0, u1, mt]) => b.add(ihLay(ihPlate(Z, { a: [PI - 1.45, PI + 1.45], u: [(c) => u0 + 0.22 * Math.pow(Math.abs(c * 2 - 1), 2), (c) => u1 + 0.22 * Math.pow(Math.abs(c * 2 - 1), 2)], t: 0.050, n: 16, k: 4, back: true })), mt, o));
    b.add(ihLay(ihPlate(Z, { a: [-0.95, 0.95], u: [0.8, 4.0], t: 0.034, n: 10, k: 5, round: 0.12, back: true })), tr, o);
    // dada tegak: pekerja yang berdiri untuk mengangkat
    const S = H7([[-0.10, 0.19, 0.16, 0.18], [0.05, 0.27, 0.21, 0.24], [0.24, 0.32, 0.24, 0.27], [0.46, 0.41, 0.28, 0.31], [0.62, 0.40, 0.27, 0.30], [0.75, 0.27, 0.20, 0.23], [0.83, 0.15, 0.14, 0.15]], 2.6);
    b.add(ihLoft(S, 24, 14), fr, D.o, D.r);
    [1, -1].forEach((s) => b.add(ihPlate(S, { a: [0.62, 1.42], u: [2.2, 4.9], t: 0.052, n: 8, k: 6, round: 0.12, back: true }), arm, D.o, D.r, [s, 1, 1]));
    b.add(ihPlate(S, { a: [-0.98, 0.98], u: [4.35, 5.3], t: 0.058, n: 12, k: 3, round: 0.12, back: true }), arm, D.o, D.r);
    [0, 1].forEach((i) => b.add(ihPlate(S, { a: [-0.85, 0.85], u: [0.8 + i * 0.74, 1.42 + i * 0.74], t: 0.040, n: 10, k: 3, round: 0.08, back: true }), i ? sec : arm, D.o, D.r));
    b.add(ihPlate(S, { a: [PI - 1.35, PI + 1.35], u: [1.4, 5.2], t: 0.050, n: 15, k: 8, round: 0.08, back: true }), arm, D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 0.30, PI + 0.30], u: [1.6, 5.0], t: 0.075, n: 4, k: 8, round: 0.16, back: true }), sec, D.o, D.r);
    // roda gigi dada yang berputar pada porosnya
    b.add(ihLens(0.195, 0.045), fr, D.p(0, 0.44, 0.262), D.r);
    const roda = new THREE.Group(), pr = new THREE.Group(); pr.position.set(...D.p(0, 0.44, 0.330)); pr.rotation.x = D.r[0];
    const gg = makeGearGeo(0.205, 0.158, 10, 0.055); gg.center(); if (sec.userData && sec.userData.kulit) sec.userData.kulit.uv(gg); roda.add(new THREE.Mesh(gg, sec)); pr.add(roda); T.body.add(pr); rig.spinners.push({ mesh: roda, dir: 0.7, zSpin: true });
    nyala(T, T.body, ihLens(0.070, 0.050), D.p(0, 0.44, 0.335), D.r);
    { // roda penerus kecil yang bertaut dengan roda dada
      const f = PI * 0.3, d = 0.275, x = Math.cos(f) * d, y = 0.44 + Math.sin(f) * d, gp = makeGearGeo(0.119, 0.066, 6, 0.048), q = new THREE.Group(), r2 = new THREE.Group(); gp.center(); gp.rotateZ(f + PI); q.position.set(...D.p(x, y, 0.332)); q.rotation.x = D.r[0]; r2.add(new THREE.Mesh(gp, g)); q.add(r2); T.body.add(q); rig.spinners.push({ mesh: r2, dir: -0.7 * 10 / 6, zSpin: true }); b.add(ihBone([[0, 0.046], [1, 0.034]], D.p(x, y, 0.22), D.p(x, y, 0.365), 12, 2), fr); }
    // pinggang semut: satu sisik tegak, lalu perut bulat telur
    b.add(ihBone([[0, 0.10], [0.4, 0.066], [0.7, 0.070], [1, 0.11]], [0, 0.93, -0.40], [0, 0.96, -0.68], 14, 6), fr);
    b.add(ihBone([[0, 0.090, 0.066], [0.45, 0.110, 0.056], [0.82, 0.080, 0.038], [1, 0.030, 0.016]], [0, 0.92, -0.52], [0, 1.16, -0.56], 16, 8), sec);
    const c = perut(b, [[0, 0.95, -0.62], [0, 1.02, -0.90], [0, 1.03, -1.20], [0, 0.93, -1.48]], [[0.14, 0.13], [0.36, 0.32], [0.38, 0.33], [0.25, 0.22], [0.07, 0.07]], { n: 5, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, t: 0.040 });
    const u = c.getPointAt(1); nyala(T, T.body, ihBall(0.066, 14, 10), [u.x, u.y, u.z]);
    const tebal = { dua: sec, kaki: arm, piston: true, betisMat: sec, fk: 1.12, lutut: 1.15, paha: [[0, 0.060], [0.2, 0.100, 0.110], [0.6, 0.096, 0.106], [1, 0.054]], betis: [[0, 0.054], [0.14, 0.092, 0.100], [0.5, 0.088, 0.098], [0.9, 0.060, 0.066], [1, 0.048]] };
    kaki(T, [[0.26, 0.88, 0.14], [0.66, 0.98, 0.36], [0.72, 0.13, 0.52]], 1.18, tebal);
    kaki(T, [[0.23, 0.88, -0.24], [0.64, 0.98, -0.44], [0.74, 0.13, -0.62]], 1.18, tebal);
    // lengan hidrolik muda dengan sarung kerja
    lengan(T, D.p(0.48, 0.60, 0.02), [0.17, -0.30, -0.02], [0.13, -0.50, 0.26], 1.28, { sarung: sec, bahuR: 1.10, tk: 1.02, bawah: [[0, 0.054], [0.16, 0.092, 0.100], [0.55, 0.112, 0.120], [0.88, 0.098, 0.106], [1, 0.066]],
      ujung(q, s, W) {
        const E = [s * 0.17, -0.30, -0.02], n = campur(E, W, 0.2), a = [n[0] + s * 0.02, n[1] + 0.13, n[2] + 0.04], z = campur(E, W, 0.92);
        q.add(ihBone([[0, 0.036], [1, 0.036]], [s * 0.10, -0.10, 0.12], campur([s * 0.10, -0.10, 0.12], [z[0], z[1] + 0.13, z[2] + 0.03], 0.55), 12, 1), fr);
        q.add(ihBone([[0, 0.021], [1, 0.021]], campur([s * 0.10, -0.10, 0.12], [z[0], z[1] + 0.13, z[2] + 0.03], 0.5), [z[0], z[1] + 0.12, z[2] + 0.03], 10, 1), g);
        q.add(ihBone([[0, 0.100], [0.2, 0.116], [0.8, 0.116], [1, 0.100]], campur(E, W, 0.86), campur(E, W, 1.02), 18, 4), sec); void a;
        jari(q, s, W, 1.22, sec, fr);
      } });
    // kepala semut berbentuk hati, helm proyek, rahang tumpul
    const O = D.p(0, 1.10, 0.06); leher(T, D.p(0, 0.78, 0), [O[0], O[1] - 0.14, O[2] - 0.03], 0.115);
    const K = kepala(T, O, 0.02, H7([[-0.300, 0.140, 0.180, 0.130], [-0.225, 0.270, 0.310, 0.235], [-0.095, 0.370, 0.390, 0.345], [0.050, 0.425, 0.400, 0.400], [0.175, 0.430, 0.375, 0.410], [0.270, 0.340, 0.290, 0.330], [0.318, 0.10, 0.09, 0.10]], 2.35), { u: [1.08, 3.80], w: 0.98, rim: tr, face: 0.98, dy: -0.01 }), h = K.h;
    const HL = H7([[0.100, 0.455, 0.430, 0.440, -0.01], [0.180, 0.462, 0.420, 0.448, -0.01], [0.295, 0.410, 0.370, 0.400, -0.01], [0.395, 0.290, 0.262, 0.285, -0.01], [0.452, 0.140, 0.125, 0.140, -0.01], [0.466, 0.04, 0.04, 0.04, -0.01]], 2.3);
    h.add(ihLoft(HL, 28, 11), sec);
    h.add(ihPlate(HL, { a: [-PI, PI], u: [-0.02, 0.44], t: 0.034, n: 28, k: 1, back: true }), g);
    h.add(ihPlate(HL, { a: [-1.0, 1.0], u: [0.02, (q) => 0.45 + 0.42 * Math.sin(PI * q)], t: 0.105, n: 16, k: 3, back: true, round: 0.08 }), sec);
    [0, PI].forEach((a) => h.add(ihPlate(HL, { a: [a - 0.17, a + 0.17], u: [a ? 0.6 : 1.5, 4.5], t: 0.034, n: 4, k: 8, back: true, sink: 0.6 }), g));
    h.add(ihLens(0.084, 0.080), fr, [0, 0.265, 0.360], [-0.18, 0, 0]); nyala(T, K.head, ihLens(0.062, 0.050), [0, 0.277, 0.430], [-0.18, 0, 0]);
    [1, -1].forEach((s) => {
      h.add(ihPlate(HL, { a: [0.62, 0.80], u: [1.3, 3.2], t: 0.028, n: 2, k: 6, round: 0.3, back: true }), g, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
      h.add(ihDisc(0.108, 0.055, 18), fr, [s * 0.405, 0.0, -0.03], [0, 0, 0], [s, 1, 1]); h.add(ihDisc(0.082, 0.050, 6), sec, [s * 0.445, 0.0, -0.03], [0, 0, 0], [s, 1, 1]);
      h.add(ihBall(0.056, 12, 8), fr, [s * 0.215, -0.205, 0.265]);
      h.add(selang([[s * 0.215, -0.215, 0.27], [s * 0.255, -0.285, 0.38], [s * 0.205, -0.330, 0.475], [s * 0.115, -0.335, 0.510]], (t) => [0.046 - 0.018 * t, 0.060 - 0.028 * t], 14, 12), sec);
      const p0 = [s * 0.20, 0.355, 0.17], p1 = [s * 0.30, 0.60, 0.20], p2 = [s * 0.335, 0.70, 0.44]; ihAntenna(h, p0, p1, p2, arm, fr, 1.05); nyala(T, K.head, ihBall(0.046, 12, 9), p2);
    });
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 6. GEARBOX B: semut-tawon pandu. Badan rendah mendatar, kaki jangkung, leher menjulur ke depan
  // =========================================================================
  N.gearboxB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold;
    mataBaru(T, 0x2dd4bf);
    // dada tiga bagian yang menanjak ke depan
    const Rs = [[[0, 1.18, -0.42], [0, 1.24, -0.08], 0.20, arm], [[0, 1.26, -0.12], [0, 1.40, 0.24], 0.235, sec], [[0, 1.42, 0.20], [0, 1.66, 0.42], 0.185, arm]];
    Rs.forEach(([A, B, r, mt], i) => {
      const L = Math.hypot(B[1] - A[1], B[2] - A[2]), S = H7([[-0.03, r * 0.62, r * 0.62, r * 0.58], [0.16 * L, r * 0.96, r * 0.96, r * 0.80], [0.5 * L, r * 1.06, r * 1.05, r * 0.86], [0.85 * L, r * 0.94, r * 0.92, r * 0.78], [1.04 * L, r * 0.60, r * 0.60, r * 0.55]]);
      b.add(bentang(ihLoft(S, 20, 10), A, B), fr);
      b.add(bentang(ihPlate(S, { a: [-1.75, 1.75], u: [(c) => 0.65 + 0.2 * Math.abs(c * 2 - 1), 3.45], t: 0.042, n: 16, k: 6, round: 0.06, back: true }), A, B), mt);
      b.add(bentang(ihPlate(S, { a: [PI - 0.85, PI + 0.85], u: [0.8, 3.3], t: 0.030, n: 9, k: 4, round: 0.1, back: true }), A, B), i === 2 ? sec : tr);
    });
    // pinggang tawon sangat ramping, perut runcing panjang
    b.add(selang([[0, 1.17, -0.40], [0, 1.18, -0.60], [0, 1.24, -0.78]], (t) => 0.070 - 0.022 * Math.sin(PI * t), 12, 12), fr);
    b.add(ihBall(0.078, 14, 10), sec, [0, 1.185, -0.60], [0, 0, 0], [1, 1.1, 0.8]);
    const c = perut(b, [[0, 1.23, -0.74], [0, 1.24, -1.00], [0, 1.10, -1.28], [0, 0.86, -1.46]], [[0.08, 0.08], [0.22, 0.20], [0.235, 0.21], [0.15, 0.14], [0.04, 0.04]], { n: 6, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, t: 0.026 });
    const u = c.getPointAt(1); nyala(T, T.body, ihBall(0.052, 14, 10), [u.x, u.y, u.z]);
    const tipis = { dua: sec, kaki: sec, paha: [[0, 0.044], [0.2, 0.070, 0.076], [0.6, 0.058, 0.064], [1, 0.038]], betis: [[0, 0.040], [0.15, 0.054, 0.058], [0.6, 0.046, 0.050], [1, 0.032]] };
    kaki(T, [[0.17, 1.22, 0.06], [0.58, 1.62, 0.30], [0.80, 0.12, 0.62]], 1.08, tipis);
    kaki(T, [[0.17, 1.17, -0.24], [0.64, 1.58, -0.50], [0.88, 0.12, -0.98]], 1.08, tipis);
    tunas(T, [0.14, 1.485, 0.02], 0.60, 0.13, [0.10, 0.98, 0.34], docGlass(m, 0x5eead4, 0x14b8a6, 0.45, 0.88), sec, { buka: 0.10 });
    tunas(T, [0.14, 1.40, -0.18], 0.44, 0.11, [0.10, 1.10, 0.20], docGlass(m, 0x5eead4, 0x14b8a6, 0.45, 0.88), sec, { buka: 0.10 });
    // roda gigi di dada depan, menghadap ke depan bawah
    const pr = new THREE.Group(), roda = new THREE.Group(), gg = makeGearGeo(0.135, 0.102, 9, 0.042); gg.center(); if (sec.userData && sec.userData.kulit) sec.userData.kulit.uv(gg); roda.add(new THREE.Mesh(gg, sec)); pr.add(roda); pr.position.set(0, 1.455, 0.505); pr.rotation.x = 0.62; T.body.add(pr); rig.spinners.push({ mesh: roda, dir: 0.8, zSpin: true });
    b.add(ihLens(0.110, 0.080), fr, [0, 1.485, 0.430], [0.62, 0, 0]); nyala(T, T.body, ihLens(0.048, 0.045), [0, 1.453, 0.512], [0.62, 0, 0]);
    lengan(T, [0.21, 1.56, 0.34], [0.20, -0.26, 0.10], [0.12, -0.24, 0.42], 0.92, { sarung: sec, bahuR: 0.92 });
    // kepala lonjong menunduk ke depan, mata besar di samping, topi pandu ringan
    leher(T, [0, 1.66, 0.40], [0, 1.88, 0.52], 0.080);
    const K = kepala(T, [0, 2.02, 0.60], 0.02, H7([[-0.290, 0.090, 0.140, 0.100], [-0.215, 0.200, 0.265, 0.190], [-0.090, 0.290, 0.350, 0.300], [0.045, 0.325, 0.365, 0.370], [0.165, 0.300, 0.320, 0.380], [0.255, 0.205, 0.205, 0.285], [0.295, 0.06, 0.06, 0.09]], 2.15), { u: [1.10, 3.90], w: 1.02, rim: sec, face: 0.90 }), h = K.h;
    mata(T, h, [0.305, 0.035, 0.050], 0.140, [0.58, 1.22, 1.0], 0.42, tr);
    h.add(ihPlate(K.H, { a: [PI - 1.75, PI + 1.75], u: [(q) => 2.2 + 1.6 * Math.pow(Math.abs(q * 2 - 1), 3), 5.7], t: 0.044, n: 18, k: 8, round: 0.05, back: true }), arm);
    h.add(ihPlate(K.H, { a: [-1.02, 1.02], u: [4.10, 5.75], t: 0.050, n: 14, k: 5, round: 0.08, back: true }), sec);
    h.add(ihPlate(K.H, { a: [-0.92, 0.92], u: [4.00, 4.42], t: 0.120, n: 14, k: 2, round: 0.10, back: true }), sec);
    h.add(ihPlate(K.H, { a: [-0.11, 0.11], u: [4.5, 5.9], t: 0.078, n: 3, k: 5, round: 0.2, back: true }), g);
    [1, -1].forEach((s) => {
      h.add(selang([[s * 0.150, -0.215, 0.235], [s * 0.180, -0.300, 0.330], [s * 0.125, -0.335, 0.415], [s * 0.060, -0.325, 0.435]], (t) => [0.034 - 0.014 * t, 0.044 - 0.020 * t], 12, 10), sec);
      const p0 = [s * 0.105, 0.250, 0.13], p1 = [s * 0.24, 0.53, 0.10], p2 = [s * 0.32, 0.66, 0.42]; ihAntenna(h, p0, p1, p2, arm, fr, 0.92); nyala(T, K.head, ihBall(0.040, 12, 9), p2);
    });
    K.selesai(); b.into(T.body);
  };

  // =========================================================================
  // 7. MELODY A: nimfa tonggeret. Punggung bungkuk, dahi menggembung bergaris, dua tangan penggali jadi genderang
  // =========================================================================
  N.melodyA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 0.82, -0.02], 0.52);
    mataBaru(T, 0xf59e0b);
    const S = H7([[-0.14, 0.24, 0.22, 0.24], [0.02, 0.38, 0.30, 0.36], [0.24, 0.49, 0.33, 0.44], [0.48, 0.54, 0.33, 0.47], [0.68, 0.48, 0.30, 0.40], [0.82, 0.30, 0.22, 0.26], [0.90, 0.15, 0.14, 0.14]], 2.25);
    b.add(ihLoft(S, 26, 14), fr, D.o, D.r);
    // punuk: pelat punggung besar terbelah di tengah, tempat kulit lama kelak membuka
    [1, -1].forEach((s) => {
      b.add(ihPlate(S, { a: [1.62, PI - 0.05], u: [1.2, 4.55], t: 0.062, n: 14, k: 9, round: 0.08, back: true }), arm, D.o, D.r, [s, 1, 1]);
      b.add(ihPlate(S, { a: [0.42, 1.52], u: [1.6, (c) => 4.3 + 0.3 * c], t: 0.050, n: 10, k: 7, round: 0.12, back: true }), arm, D.o, D.r, [s, 1, 1]);
      b.add(ihPlate(S, { a: [2.15, 2.75], u: [2.6, 3.6], t: 0.084, n: 6, k: 5, round: 0.35, back: true }), sec, D.o, D.r, [s, 1, 1]);
    });
    nyala(T, T.body, ihPlate(S, { a: [PI - 0.030, PI + 0.030], u: [1.3, 4.5], t: 0.034, n: 2, k: 10, back: true }), D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 1.7, PI + 1.7], u: [(c) => 4.62 + 0.1 * Math.sin(PI * c), 5.45], t: 0.066, n: 20, k: 3, round: 0.06, back: true }), g, D.o, D.r);
    // speaker dada
    b.add(ihLens(0.205, 0.070), sec, D.p(0, 0.44, 0.295), D.r); b.add(new THREE.TorusGeometry(0.172, 0.026, 10, 32), g, D.p(0, 0.44, 0.370), D.r); b.add(new THREE.TorusGeometry(0.112, 0.016, 8, 28), g, D.p(0, 0.44, 0.376), D.r);
    nyala(T, T.body, ihBall(0.070, 16, 12), D.p(0, 0.44, 0.360));
    // perut gemuk beruas yang melengkung ke bawah
    const c = perut(b, [[0, 0.98, -0.32], [0, 0.98, -0.66], [0, 0.78, -0.98], [0, 0.46, -1.10]], [[0.34, 0.33], [0.42, 0.37], [0.36, 0.31], [0.20, 0.18], [0.07, 0.07]], { n: 6, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, t: 0.036, garis: g });
    const u = c.getPointAt(1); nyala(T, T.body, ihBall(0.062, 14, 10), [u.x, u.y, u.z]);
    // membran tymbal muda di sisi perut
    [1, -1].forEach((s) => { b.add(ihDisc(0.150, 0.060, 22), g, [s * 0.375, 1.02, -0.50], [0, s * 0.10, 0], [s, 1, 1]); b.add(ihDisc(0.118, 0.045, 22), sec, [s * 0.420, 1.02, -0.50], [0, s * 0.10, 0], [s, 1, 1]); });
    kaki(T, [[0.32, 0.80, 0.04], [0.68, 0.72, 0.26], [0.66, 0.13, 0.34]], 1.22, { dua: sec, kaki: sec });
    kaki(T, [[0.30, 0.82, -0.28], [0.72, 0.80, -0.46], [0.74, 0.13, -0.64]], 1.22, { dua: sec, kaki: sec });
    // sayap tipis baru keluar dari bantalannya
    const bs = makeCicadaWingMat(m);
    tunas(T, [0.34, D.p(0, 0.48, -0.36)[1], -0.20], 0.56, 0.17, [0.55, 1.05, -0.34], arm, g, { buka: 0.08, urat: [-0.5, 0.5] });
    [1, -1].forEach((s) => { mountSculptedWing(T.body, rig, s, [0.36, 1.32, -0.42], 1.02, 0.36, -0.30, bs, null, 6.0, 0.80); }); pelan(T, 2, 0.10);
    // tangan penggali: sekop tumpul berlapis pengeras suara
    lengan(T, D.p(0.50, 0.60, 0.14), [0.24, -0.20, 0.10], [0.20, -0.42, 0.40], 1.30, { sarung: g, bahuR: 1.08,
      ujung(q, s, W) {
        const P = (x, y, z) => [W[0] + s * x, W[1] + y, W[2] + z];
        q.add(ihBone([[0, 0.085], [0.18, 0.165, 0.190], [0.52, 0.190, 0.225], [0.82, 0.165, 0.195], [1, 0.110, 0.130]], P(0, 0.06, -0.06), P(-0.03, -0.27, 0.14), 20, 9), arm);
        q.add(ihDisc(0.158, 0.050, 26), g, P(0.140, -0.085, 0.030), [0.5, 0, 0], [s, 1, 1]); q.add(ihDisc(0.125, 0.045, 26), sec, P(0.175, -0.085, 0.030), [0.5, 0, 0], [s, 1, 1]); q.add(ihBall(0.050, 14, 10), g, P(0.215, -0.085, 0.030), [0, 0, 0], [0.6, 1, 1]);
        [-0.115, 0, 0.115].forEach((z) => q.add(ihBone([[0, 0.060, 0.066], [0.5, 0.062, 0.066], [0.88, 0.044, 0.046], [1, 0.018]], P(-0.025, -0.22, 0.110 + z), P(-0.075, -0.375, 0.185 + z * 1.12), 14, 7), sec));
      } });
    // kepala lebar: dahi menggembung bergaris, mata jauh di tepi, tiga mata kecil di dahi
    const O = D.p(0, 1.04, 0.24); leher(T, D.p(0, 0.82, 0.04), [O[0], O[1] - 0.10, O[2] - 0.08], 0.125);
    const K = kepala(T, O, 0.0, H7([[-0.295, 0.130, 0.180, 0.130], [-0.225, 0.270, 0.310, 0.230], [-0.095, 0.390, 0.385, 0.320], [0.045, 0.440, 0.400, 0.360], [0.160, 0.420, 0.405, 0.345], [0.260, 0.320, 0.355, 0.270], [0.325, 0.180, 0.215, 0.160], [0.345, 0.05, 0.07, 0.05]], 2.2), { u: [1.05, 3.55], w: 0.94, rim: g, face: 0.95, dy: -0.01 }), h = K.h;
    [0, 1, 2, 3].forEach((i) => h.add(ihPlate(K.H, { a: [-0.80 + i * 0.09, 0.80 - i * 0.09], u: [3.86 + i * 0.56, 4.30 + i * 0.56], t: 0.050, n: 13, k: 3, round: 0.12, back: true }), i % 2 ? g : arm));
    h.add(ihPlate(K.H, { a: [PI - 1.65, PI + 1.65], u: [1.2, 6.2], t: 0.036, n: 18, k: 9, round: 0.06, back: true }), arm);
    mata(T, h, [0.435, 0.085, 0.035], 0.125, [0.85, 0.95, 1.0], 0.3, tr);
    [-1, 0, 1].forEach((i) => nyala(T, K.head, ihBall(0.030, 12, 8), ihPoint(K.H, i ? 4.62 : 4.98, i * 0.26, 0.052)));
    // pengeras telinga dan gagang: ciri yang dibawa dari Baby
    h.add(selang([[-0.40, 0.18, -0.09], [-0.30, 0.36, -0.10], [0, 0.445, -0.10], [0.30, 0.36, -0.10], [0.40, 0.18, -0.09]], () => [0.034, 0.050], 24, 12), g);
    [1, -1].forEach((s) => { h.add(ihDisc(0.115, 0.070, 22), sec, [s * 0.375, 0.02, -0.12], [0, 0, 0], [s, 1, 1]); h.add(selang([[s * 0.13, 0.30, 0.18], [s * 0.18, 0.40, 0.27], [s * 0.20, 0.43, 0.36]], meruncing(0.018, 0.012), 8, 8), fr); });
    K.selesai(); cakram(T, 0.92, [[-1, 2.05, 0.10], [1, 2.05, 0.10], [-1, 1.30, 0.30], [1, 1.30, 0.30]]);
    b.into(T.body);
  };
  // Empat cakram suara yang melayang
  function cakram(T, x, list) {
    list.forEach(([s, y, z], i) => {
      const g = new THREE.Group(), q = ihBin(), r = i < 2 ? 0.150 : 0.115; g.position.set(s * (x + (i < 2 ? 0.10 : 0.02)), y, z); g.rotation.y = -s * 0.42;
      q.add(ihLens(r, 0.030), T.fr, [0, 0, -0.015]); q.add(new THREE.TorusGeometry(r, 0.018, 8, 32), T.m.gold); q.add(new THREE.TorusGeometry(r * 0.66, 0.010, 6, 26), T.sec, [0, 0, 0.022]); q.add(ihLens(r * 0.30, 0.030), T.m.core, [0, 0, 0.012]);
      q.into(g); T.body.add(g); T.rig.floaters.push({ mesh: g, baseY: y, amp: 0.05, speed: 1.7 + i * 0.2 });
    });
  }

  // =========================================================================
  // 8. MELODY B: ngengat sutra keluar dari kepompong. Melayang, tanpa kaki berdiri, sayap masih lembap dan pendek
  // =========================================================================
  N.melodyB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.22, 0], 0.08), sutra = docSolid(m, 0xf6eefb, 0.62), bulu = docSolid(m, 0xfff4fa, 0.9);
    mataBaru(T, 0xa855f7);
    // kepompong: badan lonjong dari lilitan sutra, terbuka di atas seperti kelopak
    const C = H7([[0.16, 0.045, 0.045, 0.045], [0.24, 0.17, 0.17, 0.17], [0.44, 0.33, 0.32, 0.33], [0.72, 0.44, 0.43, 0.45], [0.98, 0.46, 0.45, 0.47], [1.18, 0.41, 0.40, 0.42], [1.28, 0.36, 0.35, 0.37]]);
    b.add(ihLoft(C, 30, 18), sutra);
    for (let i = 0; i < 9; i++) {
      const pts = [], u0 = 0.75 + i * 0.52, k = i % 2 ? 1 : -1; for (let j = 0; j <= 14; j++) { const a = j / 14 * PI * 2; pts.push(ihPoint(C, Math.min(5.85, Math.max(0.5, u0 + k * 0.34 * Math.sin(a) + 0.10 * Math.cos(a * 2))), a + i * 0.7, 0.012)); }
      b.add(selang(pts, () => [0.022, 0.030], 44, 8), i % 3 === 1 ? arm : sec);
    }
    b.add(ihLoft([[1.20, 0.33, 0.32, 0.34], [1.275, 0.335, 0.325, 0.345], [1.29, 0.20, 0.20, 0.20]], 26, 4), fr);
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2 + 0.2, p = ihPoint(C, 5.55, a, 0.006), L = 0.26 + 0.07 * (i % 3), gg = ihLeaf(L, 0.135, 0.040, { peak: 0.45, root: 0.8, cup: -0.035, arch: 0.045, rise: 0.08, n: 9 }); gg.rotateZ(PI / 2 - 0.26); gg.rotateY(PI / 2); gg.rotateY(PI); gg.rotateY(a); b.add(gg, i % 3 === 1 ? sec : sutra, p); }
    b.add(selang([[0, 0.20, 0], [0.03, 0.12, 0.02], [-0.02, 0.05, 0]], meruncing(0.030, 0.012), 10, 8), sec); nyala(T, T.body, ihBall(0.040, 12, 9), [-0.02, 0.045, 0]);
    // badan ngengat berbulu
    const S = H7([[-0.02, 0.22, 0.20, 0.21], [0.12, 0.25, 0.22, 0.23], [0.30, 0.29, 0.24, 0.26], [0.46, 0.28, 0.23, 0.26], [0.58, 0.18, 0.17, 0.18], [0.64, 0.12, 0.12, 0.12]]);
    b.add(ihLoft(S, 22, 10), fr, D.o, D.r);
    b.add(ihPlate(S, { a: [-0.92, 0.92], u: [(c) => 1.75 - 0.35 * Math.sin(PI * c), 3.7], t: 0.044, n: 12, k: 5, round: 0.12, back: true }), arm, D.o, D.r);
    [0, 1].forEach((i) => b.add(ihPlate(S, { a: [-0.95, 0.95], u: [0.35 + i * 0.52, 0.80 + i * 0.52], t: 0.034, n: 11, k: 2, back: true }), i ? sec : arm, D.o, D.r));
    b.add(ihPlate(S, { a: [PI - 1.6, PI + 1.6], u: [0.5, 3.8], t: 0.044, n: 16, k: 7, round: 0.08, back: true }), arm, D.o, D.r);
    nyala(T, T.body, new THREE.OctahedronGeometry(0.100, 0), D.p(0, 0.335, 0.285));
    [[0.54, 0.255, 16, 0.19], [0.47, 0.285, 18, 0.17]].forEach(([y, r, n, L], q) => { for (let i = 0; i < n; i++) { const a = (i + q * 0.5) / n * PI * 2, gg = ihLeaf(L, 0.060, 0.034, { peak: 0.45, root: 0.6, rise: -0.09, n: 6 }); gg.rotateY(a - PI / 2); b.add(gg, q ? bulu : arm, D.p(Math.sin(a) * r * 0.62, y, Math.cos(a) * r * 0.55), D.r); } });
    lengan(T, D.p(0.29, 0.42, 0.04), [0.19, -0.16, 0.04], [0.20, -0.18, 0.30], 0.90, { sarung: sec, bahuMat: bulu });
    lengan(T, D.p(0.23, 0.16, 0.12), [0.12, -0.05, 0.10], [0.06, 0.00, 0.24], 0.56, { bahu: false, sarung: sec });
    // sayap lembap: pendek, tebal, bergelombang, dengan bintik mata
    const bs = makeSilkMothWingMat(m);
    [[[0.22, 1.66, -0.20], 0.92, 0.46, 0.46, 0.40], [[0.20, 1.46, -0.22], 0.68, 0.40, -0.34, 0.50]].forEach(([p, L, w, tz, sw], i) => [1, -1].forEach((s) => {
      const pv = new THREE.Group(), q = ihBin(), R = [0, 0, s * tz], SC = [s, 1, 1]; pv.position.set(s * p[0], p[1], p[2]);
      const gg = ihLeaf(L, w * 0.62, 0.050, { peak: 0.62, root: 0.35, cup: 0.10, arch: 0.05, pow: 0.55, n: 16 }); gg.rotateX(PI / 2); q.add(gg, bs, [0, 0, 0], R, SC);
      const cs = Math.cos(tz), sn = Math.sin(tz), ex = L * 0.62, e = [s * ex * cs, ex * sn, 0.02]; q.add(ihLens(0.095 - i * 0.02, 0.045), g, [e[0], e[1], -0.005]); q.add(ihLens(0.062 - i * 0.014, 0.050), arm, [e[0], e[1], 0.012]);
      q.into(pv); T.body.add(pv); rig.wings.push({ mesh: pv, side: s, baseRot: s * sw, amp: 0.10, speed: 3.6 });
    }));
    // kepala bulat berbulu, antena sisir lebar
    const O = D.p(0, 0.96, 0.08); leher(T, D.p(0, 0.60, 0), [O[0], O[1] - 0.16, O[2] - 0.02], 0.100);
    const K = kepala(T, O, 0, H7([[-0.285, 0.130, 0.170, 0.130], [-0.215, 0.255, 0.290, 0.235], [-0.085, 0.350, 0.370, 0.335], [0.055, 0.385, 0.380, 0.375], [0.185, 0.350, 0.330, 0.355], [0.285, 0.235, 0.210, 0.250], [0.330, 0.07, 0.06, 0.08]]), { u: [1.05, 3.80], w: 0.95, rim: sec, face: 0.96 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.72, PI + 1.72], u: [1.0, 5.7], t: 0.050, n: 18, k: 9, round: 0.06, back: true }), bulu);
    mata(T, h, [0.345, 0.045, 0.060], 0.118, [0.66, 1.05, 1.0], 0.35, sec);
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.26, p = ihPoint(K.H, 4.55, a, -0.01), gg = ihLeaf(0.19 - Math.abs(i - 3) * 0.012, 0.062, 0.040, { peak: 0.45, root: 0.6, rise: 0.04, n: 7 }); gg.rotateX(PI / 2); gg.rotateZ(PI / 2); gg.rotateX(0.10); gg.rotateZ(-a * 0.9); h.add(gg, i % 2 ? bulu : arm, p); }
    [1, -1].forEach((s) => {
      const P = [[s * 0.115, 0.265, 0.02], [s * 0.21, 0.46, 0.05], [s * 0.36, 0.62, 0.07], [s * 0.52, 0.68, 0.06]], cv = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p)));
      h.add(ihBall(0.046, 12, 8), fr, P[0]); h.add(selang(P, meruncing(0.026, 0.014), 18, 9), g);
      for (let i = 0; i < 9; i++) [1, -1].forEach((e) => { const t = 0.16 + i * 0.094, p = cv.getPointAt(t), d = cv.getTangentAt(t), n = new THREE.Vector3(-d.y, d.x, 0).multiplyScalar(e), L = 0.150 * Math.sin(PI * (0.20 + 0.66 * t)), q = p.clone().addScaledVector(n, L).addScaledVector(d, 0.060); h.add(ihBone([[0, 0.016, 0.022], [0.6, 0.017, 0.024], [1, 0.007, 0.009]], [p.x, p.y, p.z], [q.x, q.y, q.z], 8, 4), i % 3 === 1 ? sec : arm); });
      nyala(T, K.head, ihBall(0.030, 12, 9), P[3]);
    });
    K.selesai(); cakram(T, 0.86, [[-1, 1.95, 0.16], [1, 1.95, 0.16], [-1, 1.05, 0.36], [1, 1.05, 0.36]]);
    b.into(T.body);
  };

  // =========================================================================
  // 9. PIXEL A: tawon kristal muda. Badan bersegi enam, melayang miring, perut menggantung
  // =========================================================================
  const miring = (D) => new THREE.Matrix4().compose(new THREE.Vector3(...D.o), new THREE.Quaternion().setFromEuler(new THREE.Euler(...D.r)), new THREE.Vector3(1, 1, 1));
  // Kristal yang dibingkai seperti permata: rusuk di enam tepinya, lalu sel segi enam di muka yang dipilih.
  // pasang(g) memindahkan bentuk dari sumbu kristal ke badan
  function bingkai(b, S, rusuk, sel, o, pasang) {
    const R = S.map((q) => [q[0], q[1], q[2], q[3] === undefined ? q[2] : q[3], q[4] || 0, 0, 2]), n = R.length - 1, t = o.t || 0.016, sudut = (i) => -PI + i / 6 * PI * 2;
    for (let i = 0; i < 6; i++) for (let j = 0; j < n; j++) b.add(pasang(ihBone([[-0.02, t], [1.02, t]], ihPoint(R, j, sudut(i), t * 0.10), ihPoint(R, j + 1, sudut(i), t * 0.10), 6, 1)), rusuk);
    if (!sel) return;
    const u = o.u === undefined ? n / 2 : o.u;
    (o.muka || [0, 1, 2, 3, 4, 5]).forEach((i) => {
      const A = new THREE.Vector3(...ihPoint(R, u, sudut(i))), B = new THREE.Vector3(...ihPoint(R, u, sudut(i + 1))), P = A.clone().add(B).multiplyScalar(0.5), L = A.distanceTo(B), h = R[n][0] - R[0][0];
      const r = Math.min(L * 0.36, h * (o.isi || 0.34)), N = new THREE.Vector3(P.x, 0, P.z).normalize(), M = new THREE.Matrix4().makeRotationY(Math.atan2(N.x, N.z));
      const sg = (q, tb) => ihFlat(new THREE.CylinderGeometry(q * 0.90, q, tb, 6).rotateX(PI / 2));
      const taruh = (g, d) => { g.applyMatrix4(M); g.translate(P.x + N.x * d, P.y, P.z + N.z * d); return pasang(g); };
      b.add(taruh(sg(r, 0.030), 0.004), rusuk); b.add(taruh(sg(r * 0.72, 0.034), 0.010), sel[0]); b.add(taruh(sg(r * 0.34, 0.036), 0.018), sel[1]);
    });
  }
  const kristal = (S, rows) => ihFlat(ihLoft(S.map((q) => [q[0], q[1], q[2], q[3], q[4] || 0, 0, 2]), 6, rows || S.length - 1));
  N.pixelA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, D = sumbu([0, 1.34, 0], 0.62);
    mataBaru(T, 0x67e8f9);
    // dada: tiga prisma bertumpuk dengan sela gelap
    [[[-0.12, 0.20, 0.18, 0.20], [-0.04, 0.29, 0.25, 0.27], [0.10, 0.33, 0.28, 0.30], [0.17, 0.28, 0.24, 0.26]], [[0.19, 0.31, 0.27, 0.29], [0.26, 0.38, 0.32, 0.35], [0.44, 0.39, 0.32, 0.36], [0.51, 0.31, 0.26, 0.29]], [[0.53, 0.31, 0.26, 0.29], [0.59, 0.35, 0.29, 0.32], [0.69, 0.29, 0.24, 0.27], [0.76, 0.17, 0.15, 0.16]]].forEach((S, i) => { b.add(kristal(S), i === 1 ? arm : i ? arm : sec, D.o, D.r); bingkai(b, S, i ? sec : tr, i === 1 ? [fr, tr] : null, { t: 0.014, muka: [0, 1, 4, 5] }, (g) => { g.applyMatrix4(miring(D)); return g; }); });
    b.add(ihLoft([[-0.14, 0.16, 0.15, 0.16], [0.3, 0.27, 0.23, 0.25], [0.80, 0.13, 0.13, 0.13]], 16, 6), fr, D.o, D.r);
    const hx = pixelHexPlateGeo(0.185, 0.045); hx.center(); b.add(hx, sec, D.p(0, 0.35, 0.300), D.r);
    const it = pixelHexPlateGeo(0.125, 0.050); it.center(); nyala(T, T.body, it, D.p(0, 0.35, 0.340), D.r);
    // perut kristal melengkung ke bawah dan ke depan, ujungnya lampu segi enam
    const c = perut(b, [D.p(0, -0.06, -0.02), [0, 1.14, -0.42], [0, 0.84, -0.60], [0, 0.52, -0.52], [0, 0.34, -0.28]], [[0.17, 0.16], [0.29, 0.26], [0.31, 0.27], [0.23, 0.20], [0.13, 0.12]], { n: 6, faset: true, mat: (i) => (i % 2 ? sec : arm), selaput: null, tindih: 0.04, bingkai: (q, S, i, f) => bingkai(q, S, i % 2 ? tr : sec, i % 2 || i > 4 ? null : [fr, m.core], { t: 0.013, isi: 0.40 }, f) });
    const u = c.getPointAt(1), d = c.getTangentAt(1), lamp = kristal([[0, 0.120, 0.120, 0.120], [0.05, 0.140, 0.140, 0.140], [0.14, 0.120, 0.120, 0.120], [0.20, 0.05, 0.05, 0.05]]), lg = nyala(T, T.body, lamp, [u.x, u.y, u.z]); lg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    // kaki lebah terlipat saat terbang, dengan keranjang di betis belakang
    const gt = { tapak: 'gantung', dua: sec, kaki: sec, paha: [[0, 0.044], [0.25, 0.068, 0.074], [0.7, 0.058, 0.064], [1, 0.040]] };
    kaki(T, [[0.24, 1.40, 0.10], [0.44, 1.18, 0.34], [0.40, 0.86, 0.22]], 1.0, gt);
    kaki(T, [[0.22, 1.24, -0.06], [0.46, 0.98, 0.10], [0.43, 0.60, -0.06]], 1.12, { ...gt, betis: [[0, 0.050], [0.20, 0.074, 0.086], [0.65, 0.096, 0.112], [0.92, 0.064, 0.074], [1, 0.040]] });
    // empat sayap prisma muda
    const sm = m.wing, ur = m.secondary;
    [[[0.20, D.p(0, 0.50, -0.30)[1], D.p(0, 0.50, -0.30)[2]], 0.98, 0.44, 0.42, 0.42], [[0.20, D.p(0, 0.28, -0.32)[1], D.p(0, 0.28, -0.32)[2]], 0.74, 0.34, 0.02, 0.52]].forEach(([p, L, w, tz, sw]) => [1, -1].forEach((s) => {
      const pv = new THREE.Group(); pv.position.set(s * p[0], p[1], p[2]);
      const w1 = new THREE.Mesh(makeBeveledExtrude(pixelWingShape(L, w), 0.022, 0.010, 0.010, 5), sm); w1.scale.x = s; w1.rotation.z = s * tz; pv.add(w1);
      const q = ihBin(), R = [0, 0, s * tz]; [[[0, 0.02, 0.02], [L * 0.45, w * 0.36, 0.03], [L * 0.94, w * 0.10, 0.02]], [[0, 0, 0.02], [L * 0.42, -w * 0.10, 0.03], [L * 0.80, -w * 0.16, 0.02]]].forEach((k) => q.add(selang(k, meruncing(0.018, 0.009), 8, 6), ur, [0, 0, 0], R, [s, 1, 1])); q.add(ihBall(0.050, 12, 8), fr); q.into(pv);
      T.body.add(pv); rig.wings.push({ mesh: pv, side: s, baseRot: s * sw, amp: 0.16, speed: 10 });
    }));
    lengan(T, D.p(0.41, 0.46, 0.06), [0.15, -0.24, 0.06], [0.08, -0.30, 0.36], 1.0, { sarung: sec });
    // kepala segi enam: helm berfaset dengan mata majemuk bidang banyak
    const O = D.p(0, 0.98, -0.02); O[1] += 0.14; leher(T, D.p(0, 0.72, 0), [O[0], O[1] - 0.18, O[2] - 0.05], 0.105);
    const K = kepala(T, O, 0, H7([[-0.300, 0.140, 0.180, 0.140], [-0.230, 0.270, 0.310, 0.250], [-0.090, 0.365, 0.390, 0.350], [0.055, 0.390, 0.395, 0.385], [0.185, 0.355, 0.345, 0.360], [0.285, 0.235, 0.220, 0.250], [0.320, 0.09, 0.08, 0.09]], 2.9), { u: [1.05, 3.85], w: 0.94, rim: sec, face: 0.98 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.3, 5.6], t: 0.036, n: 6, k: 6, round: 0.06, back: true }), arm);
    [1, -1].forEach((s) => {
      h.add(ihFlat(new THREE.SphereGeometry(0.165, 9, 7)), tr, [s * 0.355, 0.045, 0.030], [0, s * 0.3, 0], [0.55, 1.10, 1.0]); h.add(ihFlat(new THREE.IcosahedronGeometry(0.152, 1)), bahanMata, [s * 0.392, 0.045, 0.045], [0.3, s * 0.3, 0], [0.55, 1.10, 1.0]);
      h.add(kristal([[0, 0.060, 0.060, 0.060], [0.10, 0.048, 0.048, 0.048], [0.20, 0.018, 0.018, 0.018]]), sec, [s * 0.155, 0.285, -0.02], [-0.20, 0, -s * 0.38]);
      const p0 = [s * 0.085, 0.270, 0.150], p1 = [s * 0.155, 0.48, 0.215], p2 = [s * 0.235, 0.60, 0.40]; ihAntenna(h, p0, p1, p2, arm, fr, 0.95); nyala(T, K.head, new THREE.OctahedronGeometry(0.052, 0), p2);
    });
    const dh = pixelHexPlateGeo(0.075, 0.035); dh.center(); nyala(T, K.head, dh, [0, 0.240, 0.290], [-0.42, 0, 0]);
    K.selesai();
    // pelat kristal melayang di sisi badan
    [[-0.86, 1.85, 0.05, 0.155], [0.86, 1.85, 0.05, 0.155], [-0.76, 1.15, 0.30, 0.115], [0.76, 1.15, 0.30, 0.115]].forEach(([x, y, z, r], i) => { const g = new THREE.Group(), q = ihBin(), f = pixelHexPlateGeo(r, 0.040), n = pixelHexPlateGeo(r * 0.52, 0.050); f.center(); n.center(); q.add(f, sec); q.add(n, m.core, [0, 0, 0.012]); q.into(g); g.position.set(x, y, z); g.rotation.y = -Math.sign(x) * 0.5; T.body.add(g); rig.floaters.push({ mesh: g, baseY: y, amp: 0.05, speed: 1.8 + i * 0.2 }); });
    pixelOrbitDots(T.body, rig, m, 6, 1.00, 1.00, 0.30, 1.4, 0.036);
    b.into(T.body);
  };

  // =========================================================================
  // 10. PIXEL B: calon ratu lebah. Baru keluar dari sel sarang kristal segi enam
  // =========================================================================
  N.pixelB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.10, 0], 0.06);
    mataBaru(T, 0xe879f9);
    // sel sarang: dinding tebal berongga, dua sel kecil di sampingnya
    const sel = (x, z, y0, y1, R, mt, isi) => {
      const f = pixelHexFrameGeo(R, R * 0.80, y1 - y0); f.rotateX(-PI / 2); f.computeBoundingBox(); f.translate(0, y0 - f.boundingBox.min.y, 0); b.add(f, mt, [x, 0, z], [0, PI / 6, 0]);
      const r1 = pixelHexFrameGeo(R * 1.10, R * 0.84, 0.060); r1.rotateX(-PI / 2); b.add(r1, sec, [x, y1 - 0.03, z], [0, PI / 6, 0]);
      b.add(ihFlat(new THREE.CylinderGeometry(R * 0.90, R * 0.70, 0.10, 6)), fr, [x, y0 + 0.02, z], [0, 0, 0]);
      b.add(ihFlat(new THREE.CylinderGeometry(R * 0.70, 0.05, R * 0.50, 6)), tr, [x, y0 - 0.03 - R * 0.25, z], [0, 0, 0]);
      if (isi) nyala(T, T.body, ihFlat(new THREE.CylinderGeometry(R * 0.72, R * 0.72, 0.05, 6)), [x, y1 - 0.09, z], [0, 0, 0]);
    };
    sel(0, 0, 0.42, 1.00, 0.58, arm, false); sel(-0.74, -0.24, 0.52, 0.82, 0.30, arm, true); sel(0.72, -0.30, 0.62, 0.96, 0.27, arm, true); sel(-0.30, -0.78, 0.60, 1.04, 0.30, arm, true); sel(0.34, -0.80, 0.50, 0.78, 0.26, arm, true);
    b.add(ihFlat(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 6)), fr, [0, 0.72, 0]);
    // perut ratu: panjang, sebagian masih di dalam sel
    perut(b, [[0, 1.16, 0], [0, 0.98, -0.02], [0, 0.72, -0.02]].reverse(), [[0.36, 0.33], [0.33, 0.30], [0.20, 0.18]], { n: 4, mat: (i) => (i % 2 ? sec : arm), selaput: fr, w: PI - 0.02, tindih: 0.06 });
    const S = H7([[-0.02, 0.14, 0.13, 0.14], [0.10, 0.20, 0.18, 0.19], [0.28, 0.28, 0.23, 0.25], [0.44, 0.31, 0.24, 0.27], [0.57, 0.22, 0.18, 0.20], [0.66, 0.11, 0.11, 0.11]], 2.3);
    b.add(ihLoft(S, 22, 10), fr, D.o, D.r);
    b.add(ihPlate(S, { a: [-0.95, 0.95], u: [(c) => 2.05 - 0.55 * Math.sin(PI * c), 4.2], t: 0.044, n: 6, k: 4, round: 0.10, back: true }), arm, D.o, D.r);
    b.add(ihPlate(S, { a: [-0.80, 0.80], u: [0.5, (c) => 1.85 - 0.5 * Math.sin(PI * c)], t: 0.034, n: 8, k: 3, round: 0.08, back: true }), sec, D.o, D.r);
    b.add(ihPlate(S, { a: [PI - 1.6, PI + 1.6], u: [0.7, 4.3], t: 0.044, n: 8, k: 5, round: 0.08, back: true }), arm, D.o, D.r);
    nyala(T, T.body, makeHeartGeo(0.150, 0.06), D.p(0, 0.375, 0.285), D.r);
    lengan(T, D.p(0.31, 0.43, 0.03), [0.21, -0.17, 0.02], [0.27, -0.22, 0.30], 0.92, { sarung: sec });
    lengan(T, D.p(0.23, 0.18, 0.10), [0.16, -0.10, 0.08], [0.21, -0.17, 0.26], 0.58, { bahu: false, sarung: sec });
    [[[0.18, 1.55, -0.22], 0.84, 0.36, 0.50, 0.36], [[0.17, 1.36, -0.24], 0.62, 0.28, 0.06, 0.48]].forEach(([p, L, w, tz, sw]) => [1, -1].forEach((s) => {
      const pv = new THREE.Group(); pv.position.set(s * p[0], p[1], p[2]);
      const w1 = new THREE.Mesh(makeBeveledExtrude(pixelWingShape(L, w), 0.022, 0.010, 0.010, 5), m.wing); w1.scale.x = s; w1.rotation.z = s * tz; pv.add(w1);
      const q = ihBin(); q.add(selang([[0, 0.02, 0.02], [L * 0.45, w * 0.36, 0.03], [L * 0.94, w * 0.10, 0.02]], meruncing(0.018, 0.009), 8, 6), sec, [0, 0, 0], [0, 0, s * tz], [s, 1, 1]); q.add(ihBall(0.046, 12, 8), fr); q.into(pv);
      T.body.add(pv); rig.wings.push({ mesh: pv, side: s, baseRot: s * sw, amp: 0.12, speed: 8 });
    }));
    const O = D.p(0, 1.00, 0.08); leher(T, D.p(0, 0.62, 0), [O[0], O[1] - 0.17, O[2] - 0.02], 0.088);
    const K = kepala(T, O, 0, H7([[-0.310, 0.080, 0.120, 0.090], [-0.235, 0.205, 0.255, 0.205], [-0.095, 0.320, 0.355, 0.315], [0.050, 0.370, 0.375, 0.365], [0.180, 0.350, 0.330, 0.350], [0.280, 0.235, 0.210, 0.245], [0.320, 0.08, 0.07, 0.08]], 2.3), { u: [1.12, 3.85], w: 0.96, rim: sec, face: 0.92 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.2, 5.6], t: 0.036, n: 8, k: 6, round: 0.06, back: true }), arm);
    mata(T, h, [0.335, 0.060, 0.045], 0.120, [0.62, 1.30, 1.0], 0.38, sec);
    [-2, -1, 0, 1, 2].forEach((i) => { const p = ihPoint(K.H, 4.45, i * 0.36, -0.02), L = 0.24 - Math.abs(i) * 0.045; h.add(kristal([[0, 0.045, 0.036, 0.036], [L * 0.55, 0.050, 0.038, 0.038], [L * 0.90, 0.020, 0.016, 0.016], [L, 0.008, 0.008, 0.008]]), i % 2 ? sec : i ? arm : m.core, p, [0.12, 0, -i * 0.20]); });
    h.add(ihPlate(K.H, { a: [-1.0, 1.0], u: [4.10, 4.52], t: 0.046, n: 12, k: 2, round: 0.1, back: true }), g);
    [1, -1].forEach((s) => { const p0 = [s * 0.125, 0.255, 0.05], p1 = [s * 0.24, 0.45, 0.06], p2 = [s * 0.38, 0.55, 0.18]; ihAntenna(h, p0, p1, p2, sec, fr, 0.85); nyala(T, K.head, new THREE.OctahedronGeometry(0.046, 0), p2); });
    K.selesai();
    [[-0.88, 1.80, 0.10], [0.88, 1.80, 0.10], [0.0, 0.22, 0.0]].forEach(([x, y, z], i) => { if (i === 2) return; const q = new THREE.Mesh(kristal([[-0.17, 0.008, 0.008, 0.008], [-0.03, 0.085, 0.050, 0.050], [0.03, 0.085, 0.050, 0.050], [0.17, 0.008, 0.008, 0.008]]), sec); q.position.set(x, y, z); T.body.add(q); rig.floaters.push({ mesh: q, baseY: y, amp: 0.06, speed: 1.8 + i * 0.3 }); });
    pixelOrbitDots(T.body, rig, m, 6, 0.96, 1.15, 0.26, 1.3, 0.034);
    b.into(T.body);
  };

  // =========================================================================
  // 11. NOVA A: larva kunang-kunang. Badan beruas pipih mengular di tanah, dada terangkat, lentera di ekor
  // =========================================================================
  N.novaA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold;
    mataBaru(T, 0xfacc15);
    // punggung bersisik: tiap ruas perisai lebar bersayap samping, seperti larva kunang-kunang asli
    const jalur = [[0, 1.72, 0.10], [0, 1.36, 0.02], [0, 0.90, -0.10], [0, 0.50, -0.42], [0, 0.34, -0.86], [0, 0.36, -1.28], [0, 0.60, -1.62]], R = [[0.27, 0.20], [0.33, 0.24], [0.35, 0.26], [0.36, 0.25], [0.33, 0.23], [0.25, 0.18], [0.12, 0.10]], n = 10;
    const c = perut(b, jalur, R, { n, mat: (i) => (i >= 7 ? m.core : i % 2 ? tr : arm), selaput: fr, bawah: sec, t: 0.026, p: 2.3 });
    for (let i = 0; i < n; i++) {
      const A = c.getPointAt((i + 0.06) / n), B = c.getPointAt(Math.min(1, (i + 1.02) / n)), L = A.distanceTo(B), r = antara(R, (i + 0.5) / n), w = r[0] * 1.22, h = r[1] * 0.98;
      const S = [[0, w * 0.86, h, h], [L * 0.25, w, h * 1.05, h], [L * 0.78, w * 1.06, h * 1.12, h], [L * 1.05, w * 0.94, h * 1.04, h]].map((q) => [...q, 0, 0, 2.6]);
      b.add(bentang(ihPlate(S, { a: [-1.62, 1.62], u: [(q) => 0.10 + 0.25 * Math.pow(Math.abs(q * 2 - 1), 3), (q) => 2.75 + 0.22 * Math.pow(Math.abs(q * 2 - 1), 3)], t: 0.048, lift: 0.012, n: 16, k: 3, round: 0.05, back: true }), [A.x, A.y, A.z], [B.x, B.y, B.z]), i >= 7 ? g : i % 2 ? sec : arm);
      b.add(bentang(ihPlate(S, { a: [-0.10, 0.10], u: [0.4, 2.5], t: 0.082, n: 3, k: 3, round: 0.25, back: true }), [A.x, A.y, A.z], [B.x, B.y, B.z]), i >= 7 ? m.core : g);
    }
    const u = c.getPointAt(1), d = c.getTangentAt(1), lt = nyala(T, T.body, ihLoft([[-0.02, 0.10, 0.09, 0.09], [0.06, 0.155, 0.150, 0.150], [0.17, 0.165, 0.160, 0.160], [0.27, 0.105, 0.100, 0.100], [0.31, 0.03, 0.03, 0.03]], 22, 12), [u.x, u.y, u.z]); lt.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const D = sumbu([0, 1.34, 0.04], 0.14);
    b.add(ihLens(0.155, 0.05), sec, D.p(0, 0.16, 0.215), D.r); b.add(new THREE.TorusGeometry(0.132, 0.020, 8, 28), g, D.p(0, 0.16, 0.268), D.r); nyala(T, T.body, new THREE.OctahedronGeometry(0.092, 0), D.p(0, 0.16, 0.275));
    // tiga pasang kaki pendek hanya di dada, sisanya badan yang merayap
    kaki(T, [[0.26, 0.88, 0.00], [0.52, 0.74, 0.22], [0.50, 0.12, 0.28]], 1.18, { dua: sec, kaki: sec });
    lengan(T, D.p(0.30, -0.06, 0.10), [0.15, -0.14, 0.05], [0.10, -0.12, 0.26], 0.68, { bahu: false, sarung: sec });
    const L = lengan(T, D.p(0.34, 0.30, 0.02), [0.20, -0.22, 0.02], [0.17, -0.30, 0.30], 1.0, { sarung: sec });
    // lentera foton di tangan
    const lam = createNovaPhotonLantern(m, 0.72, true); lam.position.set(0.15, -0.68, 0.43); L[0].add(lam); rig.corePulseMeshes.push(lam.userData.core);
    const pg = ihBin(); pg.add(new THREE.TorusGeometry(0.055, 0.012, 8, 18), g, [0.15, -0.515, 0.43]); pg.into(L[0]);
    // teleskop mini di dudukan bahu
    const tl = createNovaToyTelescope(m, 0.92); tl.position.set(-0.52, 1.98, 0.10); tl.rotation.set(-0.42, 0.16, 0); T.body.add(tl);
    b.add(ihBone([[0, 0.055], [0.3, 0.042], [1, 0.050]], [-0.33, 1.68, 0.02], [-0.50, 1.90, 0.08], 14, 4), sec); b.add(ihBall(0.066, 12, 9), g, [-0.50, 1.90, 0.08]);
    tunas(T, [0.17, 1.62, -0.20], 0.50, 0.15, [0.95, 1.05, -0.30], makeNovaNebulaWingMat(m), g, { buka: 0.10 });
    // tudung pronotum lebar: kepala larva bersembunyi di bawahnya
    const O = [0, 2.13, 0.22]; leher(T, [0, 1.72, 0.10], [0, 1.96, 0.17], 0.105);
    const K = kepala(T, O, 0, H7([[-0.280, 0.130, 0.170, 0.130], [-0.210, 0.250, 0.290, 0.235], [-0.085, 0.340, 0.370, 0.330], [0.050, 0.365, 0.380, 0.360], [0.170, 0.330, 0.330, 0.340], [0.260, 0.225, 0.215, 0.240], [0.300, 0.07, 0.07, 0.08]]), { u: [1.05, 3.90], w: 0.98, rim: g, face: 0.95 }), h = K.h;
    const Q = H7([[0.075, 0.560, 0.520, 0.500, -0.02], [0.115, 0.585, 0.545, 0.525, -0.02], [0.185, 0.540, 0.495, 0.485, -0.02], [0.290, 0.390, 0.350, 0.360, -0.02], [0.370, 0.210, 0.185, 0.200, -0.02], [0.395, 0.05, 0.05, 0.05, -0.02]], 2.3);
    h.add(ihLoft(Q, 32, 11), arm); h.add(ihPlate(Q, { a: [-PI, PI], u: [0.55, 1.05], t: 0.024, n: 34, k: 1, back: true }), g);
    [1, -1].forEach((s) => { h.add(ihPlate(Q, { a: [0.30, 1.25], u: [1.5, 4.0], t: 0.030, n: 9, k: 6, round: 0.3, back: true }), sec, [0, 0, 0], [0, 0, 0], [s, 1, 1]); nyala(T, K.head, ihBall(0.028, 10, 8), ihPoint(Q, 2.4, s * 0.16, 0.01)); });
    // kacamata optik bintang
    [1, -1].forEach((s) => { h.add(new THREE.TorusGeometry(0.108, 0.020, 8, 26), g, [s * 0.145, 0.035, 0.425], [0, s * 0.20, 0]); h.add(ihDisc(0.075, 0.05, 18), sec, [s * 0.335, 0.01, 0.0], [0, 0, 0], [s, 1, 1]); h.add(selang([[s * 0.250, 0.035, 0.400], [s * 0.345, 0.030, 0.25], [s * 0.365, 0.015, 0.06]], () => 0.013, 10, 7), g);
      const p0 = [s * 0.16, 0.335, 0.05], p1 = [s * 0.225, 0.50, 0.10], p2 = [s * 0.31, 0.60, 0.22]; ihAntenna(h, p0, p1, p2, sec, fr, 0.95); nyala(T, K.head, new THREE.OctahedronGeometry(0.052, 0), p2); });
    h.add(selang([[-0.045, 0.045, 0.435], [0, 0.066, 0.447], [0.045, 0.045, 0.435]], () => 0.014, 6, 7), g);
    K.selesai(); pixelOrbitDots(T.body, rig, m, 4, 0.92, 1.25, 0.34, 0.9, 0.034);
    b.into(T.body);
  };

  // =========================================================================
  // 12. NOVA B: kunang-kunang komet. Melayang, perut lentera melengkung ke depan, dua cincin orbit
  // =========================================================================
  N.novaB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.24, 0], 0.10);
    mataBaru(T, 0xfde047);
    const S = H7([[-0.10, 0.15, 0.14, 0.15], [0.04, 0.21, 0.18, 0.20], [0.24, 0.28, 0.23, 0.26], [0.42, 0.33, 0.25, 0.29], [0.56, 0.27, 0.21, 0.24], [0.66, 0.13, 0.13, 0.13]]);
    b.add(ihLoft(S, 22, 12), fr, D.o, D.r);
    [1, -1].forEach((s) => b.add(ihPlate(S, { a: [0.05, (v) => 1.10 + 0.3 * v], u: [(c) => 2.2 + 0.35 * c, 4.4], t: 0.048, n: 9, k: 5, round: 0.12, back: true }), arm, D.o, D.r, [s, 1, 1]));
    b.add(ihPlate(S, { a: [-0.9, 0.9], u: [0.8, (c) => 2.05 + 0.25 * Math.abs(c * 2 - 1)], t: 0.036, n: 10, k: 4, round: 0.1, back: true }), sec, D.o, D.r); b.add(ihPlate(S, { a: [PI - 1.6, PI + 1.6], u: [0.8, 4.4], t: 0.046, n: 15, k: 8, round: 0.08, back: true }), arm, D.o, D.r);
    b.add(ihLens(0.110, 0.040), g, D.p(0, 0.375, 0.262), D.r); nyala(T, T.body, new THREE.OctahedronGeometry(0.086, 0), D.p(0, 0.375, 0.305));
    // perut lentera: membesar lalu melengkung ke depan, separuh ruasnya menyala
    const kc = isSilhouette ? arm : new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xe8a90c, emissiveIntensity: 0.38, roughness: 0.3 });
    const jl = [[0, 1.20, -0.03], [0, 0.96, -0.26], [0, 0.62, -0.34], [0, 0.34, -0.14], [0, 0.30, 0.22]], c = perut(b, jl, [[0.17, 0.16], [0.28, 0.26], [0.33, 0.30], [0.29, 0.26], [0.12, 0.11]], { n: 7, mat: (i) => (i < 3 ? (i % 2 ? sec : arm) : kc), selaput: fr, t: 0.030, garis: g, bawah: null });
    const u = c.getPointAt(1); nyala(T, T.body, ihBall(0.100, 18, 14), [u.x, u.y, u.z + 0.02]);
    ihHoverLegs(T.body, [0.15, 1.12, 0.10, 0.11, 0.56], 1.12, arm, sec, fr);
    lengan(T, D.p(0.24, 0.16, 0.12), [0.14, -0.12, 0.06], [0.07, -0.10, 0.24], 0.58, { bahu: false, sarung: sec });
    lengan(T, D.p(0.34, 0.44, 0.03), [0.23, -0.16, 0.02], [0.30, -0.06, 0.28], 0.96, { sarung: sec });
    const bs = makeNovaNebulaWingMat(m, true);
    [1, -1].forEach((s) => { mountSculptedWing(T.body, rig, s, [0.20, 1.66, -0.24], 0.98, 0.42, 0.46, bs, null, 6.4, 0.42); mountSculptedWing(T.body, rig, s, [0.18, 1.46, -0.26], 0.70, 0.32, -0.02, bs, null, 6.4, 0.52); }); pelan(T, 4, 0.12);
    // dua cincin orbit dengan planet kecil
    [[0.78, 0.98, 0.30, g, 0.5], [0.62, 0.80, -0.34, sec, -0.7]].forEach(([r, y, tl, mt, dir]) => { const o = new THREE.Group(), p = new THREE.Group(), q = ihBin(); o.position.set(0, y, -0.04); o.rotation.z = tl; q.add(new THREE.TorusGeometry(r, 0.013, 8, 64), mt, [0, 0, 0], [PI / 2, 0, 0]); q.add(ihBall(0.050, 14, 10), m.core, [r, 0, 0]); q.add(ihBall(0.036, 12, 9), mt, [-r * 0.71, 0, r * 0.71]); q.into(p); o.add(p); T.body.add(o); rig.spinners.push({ mesh: p, dir, zSpin: false }); });
    // kepala tetes: tudung ramping yang menjuntai ke belakang seperti ekor komet
    const O = D.p(0, 1.02, 0.08); leher(T, D.p(0, 0.62, 0), [O[0], O[1] - 0.17, O[2] - 0.02], 0.092);
    const K = kepala(T, O, 0, H7([[-0.295, 0.110, 0.150, 0.120], [-0.220, 0.235, 0.280, 0.225], [-0.090, 0.330, 0.365, 0.325], [0.050, 0.365, 0.380, 0.365], [0.185, 0.335, 0.335, 0.355], [0.290, 0.225, 0.210, 0.260], [0.335, 0.07, 0.07, 0.09]]), { u: [1.08, 3.85], w: 0.96, rim: g, face: 0.95 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.75, PI + 1.75], u: [(q) => 0.9 + 2.2 * Math.pow(Math.abs(q * 2 - 1), 3), 5.7], t: 0.050, n: 18, k: 9, round: 0.05, back: true }), arm);
    h.add(selang([[0, 0.30, -0.02], [0, 0.34, -0.26], [0, 0.18, -0.50], [0, -0.05, -0.66], [0, -0.18, -0.90]], (t) => [0.16 * (1 - t) + 0.020, 0.13 * (1 - t) + 0.016], 22, 16), sec); nyala(T, K.head, new THREE.OctahedronGeometry(0.060, 0), [0, -0.21, -0.95]);
    mata(T, h, [0.340, 0.030, 0.040], 0.095, [0.55, 1.0, 1.0], 0.3, g);
    [1, -1].forEach((s) => { const p0 = [s * 0.12, 0.29, 0.10], p1 = [s * 0.19, 0.48, 0.14], p2 = [s * 0.31, 0.60, 0.24]; ihAntenna(h, p0, p1, p2, sec, fr, 0.88); nyala(T, K.head, new THREE.OctahedronGeometry(0.052, 0), p2); });
    // teleskop mini di pinggang depan, dan mahkota rasi
    const cr = createNovaConstellationHalo(m, 0.36, 5, g, m.core); cr.position.set(0, 0.50, -0.02); cr.rotation.x = PI / 2 - 0.16; K.head.add(cr);
    const tl = createNovaToyTelescope(m, 0.62); tl.position.set(0.36, 1.10, 0.30); tl.rotation.set(-0.35, 0.35, 0); T.body.add(tl); b.add(ihBone([[0, 0.034], [1, 0.030]], [0.20, 1.20, 0.10], [0.35, 1.12, 0.26], 12, 2), g);
    K.selesai(); pixelOrbitDots(T.body, rig, m, 5, 0.98, 1.30, 0.30, 0.9, 0.032);
    b.into(T.body);
  };

  // =========================================================================
  // 13. FLORA A: nimfa serangga daun. Perut selembar daun lebar yang menengadah, paha bercuping daun
  // =========================================================================
  N.floraA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 0.98, 0.04], 0.30);
    mataBaru(T, 0x34d399);
    const muda = docSolid(m, 0x9bd36a, 0.55), tua = docSolid(m, 0x1c7a43, 0.6);
    // perut daun: lebar dan pipih, tepi bercuping, tulang daun menyala
    const P0 = [0, 0.98, -0.20], P1 = [0, 2.36, -0.86], Lf = Math.hypot(P1[1] - P0[1], P1[2] - P0[2]);
    const F = H7([[0, 0.10, 0.08, 0.08], [0.10, 0.26, 0.085, 0.10], [0.32, 0.56, 0.080, 0.10], [0.60, 0.72, 0.070, 0.09], [0.88, 0.64, 0.060, 0.08], [1.14, 0.40, 0.050, 0.06], [1.36, 0.16, 0.038, 0.04], [Lf, 0.02, 0.015, 0.015]], 2.0);
    b.add(bentang(ihLoft(F, 36, 20), P0, P1), arm);
    [0, 1, 2, 3, 4].forEach((i) => [1, -1].forEach((s) => { const u = 1.3 + i * 0.92, p = ihPoint(F, u, s * PI / 2, -0.10), L = 0.30 - Math.abs(i - 1.8) * 0.035, gg = ihLeaf(L, 0.17 - i * 0.012, 0.050, { peak: 0.40, root: 0.9, n: 9, pow: 0.7 }); gg.rotateX(PI / 2); if (s < 0) gg.rotateY(PI); gg.rotateZ(s * (0.18 + i * 0.20)); gg.translate(p[0], p[1], p[2]); b.add(bentang(gg, P0, P1), i % 2 ? muda : sec); }));
    [1.15, 2.15, 3.15, 4.15, 5.15].forEach((u, i) => b.add(bentang(ihPlate(F, { a: [-1.40, 1.40], u: [(q) => u - 0.06 + 0.42 * Math.pow(Math.abs(q * 2 - 1), 1.4), (q) => u + 0.84 + 0.42 * Math.pow(Math.abs(q * 2 - 1), 1.4)], t: 0.026, n: 20, k: 3, back: true }), P0, P1), i % 2 ? sec : arm));
    [0.95, 1.95, 2.95, 3.95, 4.95].forEach((u, i) => b.add(bentang(ihPlate(F, { a: [PI - 1.42, PI + 1.42], u: [(q) => u + 0.46 * Math.pow(Math.abs(q * 2 - 1), 1.4), (q) => u + 0.88 + 0.46 * Math.pow(Math.abs(q * 2 - 1), 1.4)], t: 0.030, n: 20, k: 3, back: true }), P0, P1), i % 2 ? arm : tua));
    b.add(bentang(ihPlate(F, { a: [PI - 0.10, PI + 0.10], u: [0.8, 6.3], t: 0.062, n: 3, k: 12, round: 0.25, back: true }), P0, P1), sec);
    const tulang = (pts, a, z) => { const q = selang(pts, meruncing(a, z), 14, 8); return bentang(q, P0, P1); };
    const nv = ihBin(); nv.add(tulang([[0, 0.10, 0.10], [0, 0.6, 0.115], [0, 1.1, 0.085], [0, Lf - 0.06, 0.03]], 0.030, 0.012), 'x');
    [0.34, 0.56, 0.78, 1.00].forEach((y, i) => [1, -1].forEach((s) => nv.add(tulang([[0, y, 0.108], [s * 0.24, y + 0.12, 0.112], [s * (0.55 - i * 0.075), y + 0.30, 0.060]], 0.018, 0.008), 'x'))); nyala(T, T.body, nv.one(), [0, 0, 0]);
    T.rig.corePulseMeshes.pop();
    // dada ramping berpunggung daun
    const S = H7([[-0.14, 0.16, 0.14, 0.15], [0.02, 0.23, 0.19, 0.20], [0.24, 0.25, 0.20, 0.21], [0.46, 0.32, 0.22, 0.24], [0.62, 0.30, 0.20, 0.23], [0.74, 0.15, 0.13, 0.14]]);
    b.add(ihLoft(S, 22, 12), fr, D.o, D.r);
    b.add(ihPlate(S, { a: [-1.05, 1.05], u: [(c) => 2.7 + 0.5 * Math.abs(c * 2 - 1), 4.5], t: 0.048, n: 13, k: 5, round: 0.1, back: true }), arm, D.o, D.r);
    [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [-0.9, 0.9], u: [(c) => 0.55 + i * 0.68 + 0.18 * Math.abs(c * 2 - 1), (c) => 1.12 + i * 0.68 + 0.18 * Math.abs(c * 2 - 1)], t: 0.034, n: 11, k: 2, back: true }), i % 2 ? sec : muda, D.o, D.r));
    b.add(ihPlate(S, { a: [PI - 1.5, PI + 1.5], u: [0.6, 4.5], t: 0.045, n: 14, k: 8, round: 0.08, back: true }), tua, D.o, D.r);
    b.add(new THREE.TorusGeometry(0.110, 0.020, 8, 26), g, D.p(0, 0.47, 0.262), D.r, [0.82, 1.12, 1]); nyala(T, T.body, ihBall(0.092, 18, 12), D.p(0, 0.47, 0.235)).scale.set(0.8, 1.1, 0.6);
    [1, -1].forEach((s) => { const gg = ihLeaf(0.42, 0.13, 0.045, { peak: 0.45, root: 0.6, arch: 0.05, rise: -0.05, n: 11 }); b.add(gg, sec, D.p(s * 0.14, 0.70, 0.02), [0.30, 0, 0.12 * s], [s, 1, 1]); });
    const dn = { cuping: sec, lebar: 0.19, dua: tua, kaki: tua, shell: arm, paha: [[0, 0.044], [0.2, 0.066, 0.072], [0.6, 0.058, 0.064], [1, 0.040]], betis: [[0, 0.040], [0.15, 0.054, 0.058], [0.6, 0.048, 0.052], [1, 0.034]] };
    kaki(T, [[0.21, 0.96, 0.10], [0.62, 0.96, 0.36], [0.66, 0.12, 0.52]], 1.12, dn);
    kaki(T, [[0.20, 0.94, -0.14], [0.66, 0.92, -0.40], [0.74, 0.12, -0.64]], 1.12, { ...dn, cuping: muda });
    const L = lengan(T, D.p(0.33, 0.55, 0.03), [0.18, -0.24, 0.02], [0.13, -0.34, 0.30], 1.0, { sarung: tua, bahuMat: sec });
    const can = createFloraWateringCan(m, 0.92); can.position.set(0.10, -0.84, 0.46); L[0].add(can);
    const bs = makeFloraPetalWingMat(m, true); tunas(T, [0.17, D.p(0, 0.60, -0.22)[1], D.p(0, 0.60, -0.22)[2]], 0.62, 0.17, [1.20, 0.30, 0.46], bs, g, { buka: 0.24, amp: 0.10 });
    // kepala lonjong memanjang ke atas, telinga daun, tunas
    const O = D.p(0, 1.04, 0.10); leher(T, D.p(0, 0.70, 0), [O[0], O[1] - 0.18, O[2] - 0.04], 0.088);
    const K = kepala(T, O, 0.02, H7([[-0.330, 0.090, 0.130, 0.100], [-0.250, 0.200, 0.255, 0.195], [-0.100, 0.300, 0.350, 0.300], [0.060, 0.340, 0.365, 0.340], [0.210, 0.310, 0.315, 0.320], [0.330, 0.205, 0.200, 0.220], [0.390, 0.06, 0.06, 0.07]]), { u: [1.12, 3.75], w: 0.98, rim: sec, face: 0.92, dy: 0.01 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.1, 5.7], t: 0.042, n: 18, k: 9, round: 0.06, back: true }), tua);
    [0, 1, -1].forEach((i) => h.add(ihPlate(K.H, { a: [i * 0.52 - 0.23, i * 0.52 + 0.23], u: [4.02 + Math.abs(i) * 0.05, 5.7], t: 0.046, n: 6, k: 5, round: 0.22, back: true }), i ? arm : sec));
    mata(T, h, [0.300, 0.055, 0.080], 0.092, [0.62, 1.1, 1.0], 0.4, tua);
    [1, -1].forEach((s) => { ihBlade(h, sec, s, [0.27, 0.12, -0.06], 0.46, 0.115, 0.95, 0.35, { th: 0.045 }); ihBlade(h, muda, s, [0.25, 0.02, -0.10], 0.30, 0.080, 1.35, 0.40, { th: 0.040 });
      const p = [[s * 0.10, 0.33, 0.06], [s * 0.19, 0.52, 0.08], [s * 0.31, 0.64, 0.14]]; h.add(selang(p, meruncing(0.024, 0.014), 12, 8), tr); const bd = createFloraFlowerBud(m, 1.05, bs === m.armor ? arm : docSolid(m, 0xf08ab8, 0.5), m.core); bd.position.set(...p[2]); bd.rotation.set(0.5, 0, -s * 0.6); K.head.add(bd); rig.corePulseMeshes.push(bd.userData.core); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 5, 1.05, 0.95, 0.34, 0.8, 0.034);
    b.into(T.body);
  };

  // =========================================================================
  // 14. FLORA B: kupu-kupu yang baru menetas. Badan langsing, sayap kelopak tegak setengah terbuka, belalai tergulung
  // =========================================================================
  N.floraB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.10, 0.02], 0.20), bulu = docSolid(m, 0xd8f5e6, 0.85);
    mataBaru(T, 0xf472b6);
    const S = H7([[-0.12, 0.13, 0.13, 0.13], [0.02, 0.18, 0.17, 0.18], [0.20, 0.24, 0.21, 0.24], [0.38, 0.27, 0.22, 0.27], [0.52, 0.22, 0.18, 0.21], [0.62, 0.11, 0.11, 0.11]]);
    b.add(ihLoft(S, 22, 12), fr, D.o, D.r);
    b.add(ihPlate(S, { a: [-1.0, 1.0], u: [(c) => 2.35 - 0.5 * Math.sin(PI * c), 4.35], t: 0.044, n: 13, k: 5, round: 0.12, back: true }), arm, D.o, D.r); b.add(ihPlate(S, { a: [-0.85, 0.85], u: [0.5, (c) => 2.1 - 0.5 * Math.sin(PI * c)], t: 0.036, n: 10, k: 4, round: 0.1, back: true }), sec, D.o, D.r); b.add(ihPlate(S, { a: [PI - 1.6, PI + 1.6], u: [0.5, 4.4], t: 0.044, n: 15, k: 8, round: 0.08, back: true }), arm, D.o, D.r);
    b.add(new THREE.TorusGeometry(0.095, 0.018, 8, 26), g, D.p(0, 0.33, 0.262), D.r); nyala(T, T.body, ihBall(0.078, 16, 12), D.p(0, 0.33, 0.240)).scale.set(1, 1, 0.6);
    // perut panjang langsing melengkung ke bawah
    const c = perut(b, [D.p(0, -0.04, -0.02), [0, 0.96, -0.30], [0, 0.72, -0.56], [0, 0.44, -0.66]], [[0.13, 0.13], [0.185, 0.175], [0.165, 0.155], [0.06, 0.06]], { n: 7, mat: (i) => (i % 2 ? sec : arm), bawah: tr, selaput: fr, t: 0.022 }), u = c.getPointAt(1); nyala(T, T.body, ihBall(0.050, 14, 10), [u.x, u.y, u.z]);
    // sayap kelopak: dua pasang, berdiri di atas punggung
    const bs = makeFloraPetalWingMat(m, true), tepi = isSilhouette ? arm : m.secondary;
    [[[0.075, D.p(0, 0.46, -0.24)[1], D.p(0, 0.46, -0.24)[2]], 1.30, 0.50, 1.02, 0.46, 0.62], [[0.075, D.p(0, 0.28, -0.26)[1], D.p(0, 0.28, -0.26)[2]], 0.88, 0.42, 0.18, 0.62, 0.55]].forEach(([p, L, w, tz, sw, pk], q) => [1, -1].forEach((s) => {
      const pv = new THREE.Group(), k = ihBin(), R = [0, 0, s * tz], SC = [s, 1, 1]; pv.position.set(s * p[0], p[1], p[2]);
      const lm = ihLeaf(L, w, 0.030, { peak: pk, root: 0.22, pow: 0.62, arch: 0.04, cup: 0.05, n: 20 }); lm.rotateX(PI / 2); k.add(lm, bs, [0, 0, 0], R, SC);
      [-0.72, -0.34, 0, 0.34, 0.72].forEach((v) => k.add(selang([[0.04, 0, 0.02], [L * 0.45, v * w * 0.62, 0.050], [L * (0.92 - 0.16 * Math.abs(v)), v * w * 0.80, 0.024]], meruncing(0.020, 0.008), 12, 7), g, [0, 0, 0], R, SC));
      for (let i = 0; i < 6; i++) { const a = -1.05 + i * 0.42, e = [L * (0.60 + 0.37 * Math.cos(a)), w * 0.86 * Math.sin(a), 0.012]; k.add(ihLens(0.050 - 0.004 * Math.abs(i - 2.5), 0.026), tepi, [s * (e[0] * Math.cos(tz) - e[1] * Math.sin(tz)), e[0] * Math.sin(tz) + e[1] * Math.cos(tz), e[2]]); }
      k.add(ihBall(0.050, 12, 8), fr); k.into(pv); T.body.add(pv); rig.wings.push({ mesh: pv, side: s, baseRot: s * sw, amp: 0.15, speed: 2.6 }); void q;
    }));
    const tipis = { dua: sec, kaki: sec, paha: [[0, 0.040], [0.2, 0.058, 0.064], [0.6, 0.050, 0.056], [1, 0.036]], betis: [[0, 0.036], [0.15, 0.048, 0.052], [0.6, 0.042, 0.046], [1, 0.030]] };
    kaki(T, [[0.15, 1.05, 0.10], [0.42, 0.86, 0.36], [0.40, 0.11, 0.34]], 1.02, tipis);
    kaki(T, [[0.15, 1.00, -0.08], [0.50, 0.84, -0.18], [0.52, 0.11, -0.36]], 1.02, tipis);
    const L = lengan(T, D.p(0.27, 0.42, 0.04), [0.19, -0.19, 0.03], [0.17, -0.24, 0.30], 0.90, { sarung: sec }), can = createFloraWateringCan(m, 0.78); can.position.set(0.15, -0.66, 0.42); L[0].add(can);
    // kerah bulu halus
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, gg = ihLeaf(0.16, 0.062, 0.034, { peak: 0.45, root: 0.6, rise: -0.07, n: 6 }); gg.rotateY(a - PI / 2); b.add(gg, i % 2 ? bulu : sec, D.p(Math.sin(a) * 0.13, 0.57, Math.cos(a) * 0.12), D.r); }
    // kepala: mata besar bulat, belalai tergulung di dagu
    const O = D.p(0, 0.96, 0.10); leher(T, D.p(0, 0.58, 0), [O[0], O[1] - 0.17, O[2] - 0.03], 0.085);
    const K = kepala(T, O, 0, H7([[-0.285, 0.110, 0.150, 0.120], [-0.215, 0.230, 0.275, 0.220], [-0.085, 0.325, 0.355, 0.315], [0.050, 0.355, 0.370, 0.350], [0.175, 0.320, 0.320, 0.330], [0.270, 0.215, 0.205, 0.235], [0.310, 0.07, 0.06, 0.08]]), { u: [1.08, 3.85], w: 0.92, rim: sec, face: 0.93 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.0, 5.7], t: 0.044, n: 18, k: 8, round: 0.06, back: true }), arm);
    mata(T, h, [0.320, 0.050, 0.055], 0.145, [0.62, 1.0, 1.0], 0.38, tr);
    const gl = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = -1.2 + t * PI * 3.1, r = 0.105 * (1 - t * 0.78); gl.push([0, -0.315 + Math.cos(a) * r, 0.275 + Math.sin(a) * r]); } h.add(selang(gl, meruncing(0.024, 0.012), 40, 9), g); h.add(ihBone([[0, 0.040], [1, 0.028]], [0, -0.225, 0.19], [0, -0.285, 0.215], 12, 2), fr);
    [-1.5, -0.5, 0.5, 1.5].forEach((i) => { const p = ihPoint(K.H, 4.6, i * 0.34, -0.01), gg = ihLeaf(0.20, 0.080, 0.036, { peak: 0.5, root: 0.5, rise: 0.05, n: 8 }); gg.rotateX(PI / 2); gg.rotateZ(PI / 2); gg.rotateX(0.35); gg.rotateZ(-i * 0.30); h.add(gg, Math.abs(i) > 1 ? sec : arm, p); });
    const tb = createFloraFlowerBud(m, 1.0, sec, m.core); tb.position.set(0, 0.245, 0.285); tb.rotation.x = 1.15; K.head.add(tb); rig.corePulseMeshes.push(tb.userData.core);
    [1, -1].forEach((s) => { const p = [[s * 0.10, 0.27, 0.04], [s * 0.19, 0.50, 0.06], [s * 0.34, 0.70, 0.12]]; h.add(selang(p, meruncing(0.022, 0.013), 14, 8), arm); const bd = createFloraFlowerBud(m, 1.10, sec, m.core); bd.position.set(...p[2]); bd.rotation.set(0.6, 0, -s * 0.5); K.head.add(bd); rig.corePulseMeshes.push(bd.userData.core); });
    K.selesai(); pixelOrbitDots(T.body, rig, m, 5, 0.95, 1.05, 0.34, 0.9, 0.034);
    b.into(T.body);
  };

  // =========================================================================
  // 15 & 16. TURBO: nimfa capung hidup di air dan melesat dengan semburan air.
  // A: nimfa capung besar, rendah dan lebar, tiga pendorong di ekor. B: nimfa capung jarum, tiga insang daun di ekor
  // =========================================================================
  // Sayap rotor muda: cincin pelindung dan tiga bilah tumpul pada tangkai
  function rotor(T, p, r, tl, sw, gelang, bilah, tangkai) {
    [1, -1].forEach((s) => {
      const pv = new THREE.Group(), q = ihBin(), e = [s * tangkai * Math.cos(tl), tangkai * Math.sin(tl), 0]; pv.position.set(s * p[0], p[1], p[2]);
      q.add(ihBall(0.055, 12, 9), T.fr); q.add(ihBone([[0, 0.044, 0.060], [0.5, 0.034, 0.050], [1, 0.044, 0.056]], [0, 0, 0], e, 12, 5), T.arm);
      const R = [PI / 2 - 0.42, 0, s * tl]; q.add(new THREE.TorusGeometry(r, 0.030, 10, 40), gelang, e, R); q.add(new THREE.TorusGeometry(r * 1.02, 0.012, 8, 40), T.m.core, [e[0], e[1] + 0.026, e[2]], R); q.into(pv);
      const h = new THREE.Group(), k = new THREE.Group(), bb = ihBin(); h.position.set(...e); h.rotation.set(-0.42, 0, s * tl);
      for (let i = 0; i < 3; i++) { const gg = ihLeaf(r * 0.94, r * 0.30, 0.026, { peak: 0.55, root: 0.5, cup: 0.02, n: 8 }); bb.add(gg, bilah, [0, 0, 0], [0.28, i / 3 * PI * 2, 0]); }
      bb.add(ihLoft([[-0.045, 0.045, 0.045, 0.045], [0.02, 0.062, 0.062, 0.062], [0.065, 0.02, 0.02, 0.02]], 14, 5), T.m.gold); bb.into(k); h.add(k); pv.add(h); T.rig.spinners.push({ mesh: k, dir: s * 7, zSpin: false });
      T.body.add(pv); T.rig.wings.push({ mesh: pv, side: s, baseRot: s * sw, amp: 0.05, speed: 3 });
    });
  }
  N.turboA = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, tr } = T, sl = turboSlateMat(m), g = m.gold, D = sumbu([0, 0.92, -0.06], 0.62);
    T.sec = sl; mataBaru(T, 0x38bdf8);
    const S = H7([[-0.12, 0.22, 0.20, 0.20], [0.04, 0.32, 0.25, 0.28], [0.26, 0.39, 0.28, 0.33], [0.46, 0.41, 0.28, 0.33], [0.62, 0.33, 0.24, 0.27], [0.76, 0.17, 0.15, 0.16]], 2.4);
    b.add(ihLoft(S, 24, 12), fr, D.o, D.r);
    [1, -1].forEach((s) => b.add(ihPlate(S, { a: [0.42, 1.42], u: [1.3, (c) => 4.4 - 0.4 * c], t: 0.052, n: 10, k: 7, round: 0.10, back: true }), arm, D.o, D.r, [s, 1, 1]));
    b.add(ihPlate(S, { a: [-0.95, 0.95], u: [3.7, 4.5], t: 0.050, n: 12, k: 3, round: 0.1, back: true }), arm, D.o, D.r); b.add(ihPlate(S, { a: [PI - 1.6, PI + 1.6], u: [0.6, 4.5], t: 0.050, n: 16, k: 9, round: 0.06, back: true }), arm, D.o, D.r); b.add(ihPlate(S, { a: [PI - 0.16, PI + 0.16], u: [0.8, 4.3], t: 0.088, n: 3, k: 8, round: 0.2, back: true }), sl, D.o, D.r);
    b.add(ihLens(0.142, 0.05), sl, D.p(0, 0.40, 0.265), D.r); nyala(T, T.body, ihFlat(ihLoft([[0, 0.098, 0.098, 0.098], [0.035, 0.096, 0.096, 0.096], [0.058, 0.055, 0.055, 0.055]], 6, 2)), D.p(0, 0.40, 0.305), [PI / 2 + 0.62, 0, 0]);
    // perut lebar nimfa: tempat air diisap dan disemburkan
    const c = perut(b, [D.p(0, -0.04, -0.02), [0, 0.88, -0.46], [0, 0.90, -0.84], [0, 0.98, -1.18]], [[0.24, 0.20], [0.40, 0.25], [0.38, 0.23], [0.19, 0.15]], { n: 6, mat: (i) => (i % 2 ? sl : arm), bawah: tr, selaput: fr, t: 0.034, garis: g }), u = c.getPointAt(1), d = c.getTangentAt(1);
    // tiga pendorong tumpul di ujung ekor
    [[0, 0.10], [0.115, -0.045], [-0.115, -0.045]].forEach(([x, y]) => { const A = [u.x + x, u.y + y, u.z + 0.04], B = [A[0] + x * 0.7, A[1] + y * 0.7 + d.y * 0.34, A[2] + d.z * 0.34]; b.add(ihBone([[0, 0.060], [0.3, 0.092], [0.75, 0.088], [1, 0.072]], A, B, 16, 6), arm); b.add(ihBone([[0, 0.080], [0.5, 0.098], [1, 0.080]], campur(A, B, 0.68), campur(A, B, 0.88), 16, 3), sl); nyala(T, T.body, ihBall(0.064, 16, 12), B); });
    // empat kaki terentang rendah, siap melesat
    const kk = { dua: sl, kaki: sl, paha: [[0, 0.052], [0.2, 0.084, 0.094], [0.6, 0.076, 0.086], [1, 0.046]] };
    kaki(T, [[0.30, 0.90, 0.10], [0.80, 1.04, 0.30], [0.98, 0.12, 0.52]], 1.16, kk); kaki(T, [[0.28, 0.88, -0.22], [0.80, 1.02, -0.46], [1.00, 0.12, -0.80]], 1.16, kk);
    lengan(T, D.p(0.42, 0.52, 0.06), [0.19, -0.24, 0.02], [0.12, -0.36, 0.30], 1.08, { sarung: g, bahuMat: arm });
    rotor(T, [0.24, D.p(0, 0.50, -0.30)[1], D.p(0, 0.50, -0.30)[2]], 0.250, 0.56, 0.20, sl, m.wing, 0.52); rotor(T, [0.24, D.p(0, 0.16, -0.30)[1], D.p(0, 0.16, -0.30)[2]], 0.205, 0.20, 0.42, sl, m.wing, 0.52);
    // kepala besar pipih, mata raksasa, rahang topeng yang melipat di bawah dagu
    const O = D.p(0, 0.98, 0.06); O[1] += 0.10; leher(T, D.p(0, 0.70, 0), [O[0], O[1] - 0.15, O[2] - 0.06], 0.115);
    const K = kepala(T, O, 0, H7([[-0.285, 0.160, 0.200, 0.140], [-0.215, 0.285, 0.320, 0.240], [-0.085, 0.375, 0.390, 0.340], [0.050, 0.405, 0.395, 0.390], [0.165, 0.370, 0.350, 0.390], [0.255, 0.255, 0.230, 0.300], [0.295, 0.08, 0.07, 0.10]], 2.35), { u: [1.12, 3.85], w: 0.88, rim: sl, face: 0.95, dy: 0.0 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.6, PI + 1.6], u: [1.2, 5.7], t: 0.044, n: 17, k: 8, round: 0.06, back: true }), arm); h.add(ihPlate(K.H, { a: [PI - 0.20, PI + 0.20], u: [1.6, 5.9], t: 0.110, n: 4, k: 9, round: 0.12, back: true, sink: 0.15 }), sl); h.add(ihPlate(K.H, { a: [-0.85, 0.85], u: [4.15, 5.7], t: 0.046, n: 11, k: 4, round: 0.12, back: true }), arm);
    mata(T, h, [0.375, 0.055, 0.075], 0.182, [0.64, 1.0, 1.05], 0.42, sl);
    const J = H7([[-0.345, 0.150, 0.200, 0.120], [-0.285, 0.235, 0.330, 0.180], [-0.205, 0.300, 0.420, 0.240], [-0.145, 0.300, 0.415, 0.240]], 2.5); h.add(ihLoft(J, 26, 6), sl); h.add(ihPlate(J, { a: [-0.95, 0.95], u: [0.7, 2.6], t: 0.034, n: 12, k: 4, round: 0.12, back: true }), arm); h.add(ihPlate(J, { a: [-0.05, 0.05], u: [0.8, 2.6], t: 0.050, n: 2, k: 4, round: 0.2, back: true }), g);
    [1, -1].forEach((s) => { h.add(ihBall(0.058, 12, 9), g, [s * 0.275, -0.205, 0.10]); h.add(selang([[s * 0.13, 0.25, -0.02], [s * 0.20, 0.38, -0.08], [s * 0.24, 0.48, -0.20]], meruncing(0.026, 0.014), 10, 8), sl); nyala(T, K.head, ihBall(0.034, 12, 9), [s * 0.243, 0.488, -0.21]); });
    const gog = createTurboGoggles(m, 1.12, false); gog.position.set(0, 0.245, 0.330); gog.rotation.x = -0.62; K.head.add(gog); gog.userData.glows.forEach((q) => rig.corePulseMeshes.push(q));
    K.selesai(); b.into(T.body);
  };
  N.turboB = (m, rig) => {
    const T = mulai(m, rig), { b, fr, arm, sec, tr } = T, g = m.gold, D = sumbu([0, 1.18, -0.02], 0.66);
    mataBaru(T, 0xfb7185);
    const S = H7([[-0.10, 0.13, 0.13, 0.13], [0.04, 0.19, 0.18, 0.20], [0.24, 0.235, 0.21, 0.26], [0.42, 0.25, 0.21, 0.26], [0.56, 0.20, 0.17, 0.20], [0.68, 0.11, 0.11, 0.11]]);
    b.add(ihLoft(S, 22, 12), fr, D.o, D.r); b.add(ihPlate(S, { a: [-0.85, 0.85], u: [0.7, 4.5], t: 0.040, n: 11, k: 8, round: 0.10, back: true }), arm, D.o, D.r); b.add(ihPlate(S, { a: [PI - 1.35, PI + 1.35], u: [0.6, 4.5], t: 0.044, n: 14, k: 8, round: 0.08, back: true }), arm, D.o, D.r);
    [1, -1].forEach((s) => b.add(ihPlate(S, { a: [(v) => 0.95 + 0.10 * v, 1.72], u: [0.8, 4.3], t: 0.046, n: 6, k: 8, round: 0.12, back: true }), sec, D.o, D.r, [s, 1, 1]));
    b.add(new THREE.TorusGeometry(0.104, 0.018, 8, 28), g, D.p(0, 0.34, 0.250), D.r); nyala(T, T.body, new THREE.OctahedronGeometry(0.084, 0), D.p(0, 0.34, 0.255));
    // perut jarum panjang yang meliuk, lalu tiga insang daun di ekornya
    const c = perut(b, [D.p(0, -0.04, -0.02), [0, 1.02, -0.40], [0, 0.92, -0.76], [0, 1.04, -1.10], [0, 1.30, -1.30]], [[0.125, 0.125], [0.125, 0.120], [0.105, 0.100], [0.095, 0.090], [0.080, 0.078]], { n: 8, mat: (i) => (i % 3 === 1 ? sec : arm), bawah: tr, selaput: fr, t: 0.018 }), u = c.getPointAt(1);
    const ins = docGlass(m, 0x7dd3fc, 0x38bdf8, 0.45, 0.90); b.add(ihBall(0.092, 16, 12), fr, [u.x, u.y, u.z]);
    [[0, 0.72, 0.23], [1, 0.66, 0.21], [-1, 0.66, 0.21]].forEach(([s, L, w]) => { const gg = ihLeaf(L, w, 0.045, { peak: 0.55, root: 0.30, arch: 0.03, n: 14, pow: 0.8 }), R = [s ? 0.25 * s : PI / 2, 0, 0], q = ihBin(); q.add(gg, s ? sec : ins); q.add(selang([[0.02, 0.02, 0], [L * 0.5, 0.055, 0], [L * 0.92, 0.02, 0]], meruncing(0.018, 0.009), 10, 7), g); [0.30, 0.50, 0.70].forEach((t) => [1, -1].forEach((e) => q.add(selang([[L * t, 0.045, 0], [L * (t + 0.10), 0.040, e * w * 0.45], [L * (t + 0.15), 0.026, e * w * 0.68]], meruncing(0.010, 0.006), 6, 6), g))); const dl = new THREE.Group(); q.into(dl); dl.rotation.set(...R); const pv = new THREE.Group(); pv.add(dl); pv.position.set(u.x, u.y, u.z); pv.rotation.order = 'YXZ'; pv.rotation.set(0, PI / 2 + s * 0.85, 0.95 - Math.abs(s) * 0.40); T.body.add(pv); });
    ihHoverLegs(T.body, [0.16, 1.18, 0.16, 0.14, 0.60], 1.0, arm, sec, fr); ihHoverLegs(T.body, [0.15, 1.06, -0.12, 0.17, 0.52], 1.0, arm, sec, fr);
    lengan(T, D.p(0.255, 0.46, 0.06), [0.17, -0.18, 0.10], [0.15, -0.12, 0.40], 0.88, { sarung: sec });
    rotor(T, [0.15, D.p(0, 0.44, -0.24)[1], D.p(0, 0.44, -0.24)[2]], 0.205, 0.62, 0.22, sec, m.wing, 0.56); rotor(T, [0.15, D.p(0, 0.20, -0.26)[1], D.p(0, 0.20, -0.26)[2]], 0.165, 0.16, 0.46, sec, m.wing, 0.54);
    // syal pembalap
    b.add(ihLoft([[0.545, 0.145, 0.145, 0.150], [0.575, 0.205, 0.200, 0.205], [0.635, 0.200, 0.195, 0.200], [0.670, 0.130, 0.130, 0.130]], 22, 6), sec, D.o, D.r); [[0.60, 0.20, 0.30], [0.46, -0.16, 0.46]].forEach((q) => b.add(ihLeaf(q[0], 0.085, 0.034, { n: 11, peak: 0.62, arch: 0.07, rise: 0.05, root: 0.55 }), sec, D.p(0.03, 0.60, -0.14), [0, PI / 2 + q[1], q[2]]));
    // kepala palu: mata di ujung kiri dan kanan
    const O = D.p(0, 0.94, 0.02); O[1] += 0.12; leher(T, D.p(0, 0.66, 0), [O[0], O[1] - 0.13, O[2] - 0.06], 0.080);
    const K = kepala(T, O, 0, H7([[-0.250, 0.110, 0.160, 0.110], [-0.185, 0.250, 0.275, 0.200], [-0.075, 0.355, 0.345, 0.285], [0.045, 0.385, 0.350, 0.320], [0.150, 0.340, 0.300, 0.315], [0.225, 0.225, 0.190, 0.235], [0.258, 0.07, 0.06, 0.08]], 2.25), { u: [1.08, 3.90], w: 0.86, rim: sec, face: 0.90 }), h = K.h;
    h.add(ihPlate(K.H, { a: [PI - 1.7, PI + 1.7], u: [1.1, 5.7], t: 0.040, n: 18, k: 8, round: 0.06, back: true }), arm); h.add(ihPlate(K.H, { a: [PI - 0.15, PI + 0.15], u: [1.6, 5.8], t: 0.070, n: 3, k: 8, round: 0.15, back: true }), sec);
    [1, -1].forEach((s) => { h.add(ihBone([[0, 0.110], [0.5, 0.088], [1, 0.105]], [s * 0.30, 0.02, 0.02], [s * 0.47, 0.035, 0.03], 18, 4), arm); }); mata(T, h, [0.515, 0.040, 0.035], 0.150, [0.86, 1.0, 1.0], 0.3, sec);
    [1, -1].forEach((s) => { ihAntenna(h, [s * 0.11, 0.21, 0.02], [s * 0.18, 0.36, 0.0], [s * 0.22, 0.47, -0.10], sec, fr, 0.72); nyala(T, K.head, ihBall(0.032, 12, 9), [s * 0.222, 0.478, -0.107]); });
    const gog = createTurboGoggles(m, 1.05, true); gog.position.set(0, 0.215, 0.290); gog.rotation.x = -0.66; K.head.add(gog); gog.userData.glows.forEach((q) => rig.corePulseMeshes.push(q));
    K.selesai(); pixelOrbitDots(T.body, rig, m, 4, 0.92, 0.85, 0.32, 1.8, 0.034);
    b.into(T.body);
  };

  // Perkakas pahat yang dipakai bersama js/dewasa.js
  IH.pahat = { letak, mulai, nyala, sumbu, bentang, selang, meruncing, antara, perut, engsel, campur, kaki, jari, lengan, kepala, leher, mataBaru, mata, bahanMata: () => bahanMata, H7, kristal, bingkai, miring, cakram, rotor };

  IH.nimfa = (id, varian, m, rig) => { N[id + varian](m, rig); };
  IH.nimfa.ada = (id, varian) => !!N[id + varian];
})();
