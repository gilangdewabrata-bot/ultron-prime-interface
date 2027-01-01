// =========================================================================
// TITAN (v13.2.0): badan Pintu 12, Gabungan 4 Robot, satu wujud untuk tiap fase.
// Siluetnya mesin, bukan serangga. Rangka dadanya bangun ruang yang dihitung dari jumlah soket empat robot:
//   Baby  tetrahedron    4 simpul,  6 batang, kaku persis. Tiga kaki selalu menapak di lantai apa pun.
//   Teen  oktahedron     6 simpul, 12 batang, kaku persis. Pinggangnya enam piston, bergerak ke enam arah.
//   Adult kuboktahedron 12 simpul, 24 batang, masih bisa melipat. Enam muka persegi menjadi enam tempat pasang.
//   Elder ikosahedron   12 simpul, 30 batang, kaku persis. Tersisa 12 soket, satu untuk tiap Pintu.
// Kepala Sparky, inti Doc-Bot, lengan Gearbox, kaki Turbo. Perkakas: js/mesin.js dan IH.pahat.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, cos = Math.cos, sin = Math.sin, X = IH.mesin, { campur, geser, acuan, titik, arah, keping, kotak, segi, batang, piston, selang, engsel, bangun, panel, zirah } = X, { mulai, nyala, mataBaru } = IH.pahat;
  const M4 = (p, s, q) => new THREE.Matrix4().compose(new THREE.Vector3(...p), q || new THREE.Quaternion(), new THREE.Vector3(...s));
  const pada = (g, M) => { g.applyMatrix4(M); return g; };

  function bahan(m, A) {
    if (isSilhouette) { const a = m.armor; return { emas: a, putih: a, biru: a, hijau: a, jingga: a, baja: a, gelap: a, cu: a }; }
    const k = (c, met, rough, em) => new THREE.MeshPhysicalMaterial({ color: c, metalness: met, roughness: rough, clearcoat: 0.55, clearcoatRoughness: 0.22, emissive: c, emissiveIntensity: em });
    return A ? { emas: k(0xdc8f04, 0.62, 0.30, 0.13), putih: k(0xd5dbe6, 0.42, 0.32, 0.05), biru: k(0x1c74b8, 0.55, 0.32, 0.09), hijau: k(0x1f7a4a, 0.55, 0.36, 0.09), jingga: k(0xcb4f0c, 0.55, 0.32, 0.10), baja: k(0x7f899c, 0.92, 0.32, 0.03), gelap: k(0x222938, 0.80, 0.44, 0.05), cu: k(0xb8682f, 0.80, 0.34, 0.10) }
      : { emas: k(0xc77b62, 0.70, 0.28, 0.12), putih: k(0xe8dde8, 0.45, 0.26, 0.05), biru: k(0x6f9bdc, 0.50, 0.30, 0.09), hijau: k(0x5fae8c, 0.50, 0.34, 0.09), jingga: k(0xd4774e, 0.52, 0.30, 0.10), baja: k(0x9a8fa9, 0.92, 0.28, 0.04), gelap: k(0x332c4a, 0.78, 0.42, 0.06), cu: k(0xb06c5c, 0.84, 0.30, 0.08) };
  }

  // ---------- kepala: helm berlapis, wajah LED yang sama dengan semua karakter ----------
  function kepala(T, B, pos, k, rx, jenis) {
    const H = [[-0.36, 0.20, 0.25, 0.20], [-0.25, 0.35, 0.37, 0.32], [-0.02, 0.43, 0.41, 0.42], [0.18, 0.42, 0.385, 0.44], [0.33, 0.32, 0.29, 0.36], [0.40, 0.16, 0.15, 0.20]].map((q) => [q[0] * k, q[1] * k, q[2] * k, q[3] * k, 0, 0, 3.1]);
    const K = IH.pahat.kepala(T, pos, rx, H, { u: [0.95, 3.55], w: 0.98, rim: B.gelap, shell: B.baja, face: 1.0 * k, kit: false }), h = K.h, p = (s, x, y, z) => [s * x * k, y * k, z * k];
    const plat = (pts, d, M, mat) => h.add(pada(keping(pts.map((q) => [q[0] * k, q[1] * k]), d * k), M), mat);
    // topi: tiga bilah bertingkat dari dahi ke belakang, tengahnya paling tinggi
    [[0, 0.11, B.emas, 0.46], [0.19, 0.085, B.emas, 0.43], [-0.19, 0.085, B.emas, 0.43]].forEach(([x, w, mat, y]) => {
      const a = [x * k, (y - 0.16) * k, 0.40 * k - Math.abs(x) * 0.20 * k], e = [x * k * 1.05, (y - 0.015) * k, 0.08 * k], g = [x * k, (y - 0.10) * k, -0.38 * k];
      plat([[-w, 0], [w, 0], [w * 1.05, 0.34], [-w * 1.05, 0.34]], 0.050, acuan(a, e, [0, 1, 0.9]), mat); plat([[-w * 1.05, 0], [w * 1.05, 0], [w * 0.8, 0.46], [-w * 0.8, 0.46]], 0.050, acuan(e, g, [0, 1, -0.2]), x ? B.baja : mat);
    });
    plat([[-0.075, 0], [0.075, 0], [0.055, 0.20], [-0.055, 0.20]], 0.060, acuan(p(1, 0, 0.27, 0.42), p(1, 0, 0.50, 0.26), [0, 0.4, 1]), B.putih);
    [1, -1].forEach((s) => {
      // pipi dan rahang: dua keping yang bergeser satu di atas yang lain
      plat([[-0.10, 0], [0.10, 0], [0.13, 0.34], [-0.06, 0.40]], 0.050, acuan(p(s, 0.37, -0.30, 0.20), p(s, 0.445, 0.10, 0.17), [s, 0, 0.35]), B.putih);
      plat([[-0.13, 0], [0.13, 0], [0.13, 0.30], [-0.13, 0.30]], 0.050, acuan(p(s, 0.41, -0.16, -0.10), p(s, 0.44, 0.16, -0.12), [s, 0, 0]), B.emas);
      plat([[-0.10, 0], [0.10, 0], [0.075, 0.18], [-0.075, 0.18]], 0.055, acuan(p(s, 0.10, -0.395, 0.27), p(s, 0.26, -0.29, 0.29), [0, -0.5, 1]), B.baja);
      engsel(h, p(s, 0.455, 0.00, -0.02), [1, 0, 0], 0.115 * k, 0.035 * k, B.gelap, s > 0 ? B.biru : B.jingga);
      // dua bilah penerima sinyal, pipih dan tumpul, condong ke belakang
      const t = jenis.bilah; if (t) [[0, t, 0.055], [-0.10, t * 0.66, 0.045]].forEach(([z, L, w]) => plat([[-w, 0], [w, 0], [w * 0.85, L], [-w * 0.30, L * 1.08]], 0.034, acuan(p(s, 0.505, 0.02, z - 0.02), p(s, 0.505 + 0.12 * L, 0.02 + L, z - 0.05 - 0.30 * L), [1, 0, 0]), z ? B.baja : B.emas));
    });
    plat([[-0.16, 0], [0.16, 0], [0.10, 0.11], [-0.10, 0.11]], 0.060, acuan(p(1, 0, -0.42, 0.24), p(1, 0, -0.30, 0.34), [0, -0.3, 1]), B.emas);
    // belakang kepala: dua cangkang besar, tulang tengah, dan tiga kisi udara
    [1, -1].forEach((s) => { h.add(ihPlate(H, { a: [1.90, PI - 0.20], u: [0.70, 3.05], t: 0.048 * k, n: 7, k: 6, round: 0.10, back: true }), B.emas, [0, 0, 0], [0, 0, 0], [s, 1, 1]); h.add(ihPlate(H, { a: [1.70, PI - 0.16], u: [3.20, 4.35], t: 0.044 * k, n: 7, k: 3, round: 0.10, back: true }), B.baja, [0, 0, 0], [0, 0, 0], [s, 1, 1]); });
    h.add(ihPlate(H, { a: [PI - 0.12, PI + 0.12], u: [0.50, 4.50], t: 0.066 * k, n: 4, k: 8, round: 0.06, back: true }), B.gelap);
    [0.95, 1.45, 1.95, 2.45].forEach((u) => h.add(ihPlate(H, { a: [PI - 0.085, PI + 0.085], u: [u, u + 0.28], t: 0.098 * k, n: 4, k: 2, back: true }), B.putih));
    // lampu dahi
    nyala(T, K.head, segi(6, 0.050 * k, 0.03 * k), p(1, 0, 0.345, 0.425), [-0.45, 0, 0]);
    K.selesai(); return K.head;
  }
  function leher(T, B, A, C, r) {
    const g = new THREE.Group(), b = ihBin(); g.name = 'IH_NK'; b.add(ihBone([[0, r * 0.62], [1, r * 0.62]], A, C, 12, 1), B.gelap);
    for (let i = 0; i < 3; i++) b.add(ihBone([[0, r * 0.86], [0.5, r], [1, r * 0.86]], campur(A, C, 0.12 + i * 0.26), campur(A, C, 0.28 + i * 0.26), 12, 2), i % 2 ? B.gelap : B.baja);
    for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, d = [cos(a) * r * 1.25, 0, sin(a) * r * 1.25]; piston(b, [A[0] + d[0] * 1.35, A[1] - 0.02, A[2] + d[2] * 1.35], [C[0] + d[0], C[1] + 0.02, C[2] + d[2]], r * 0.20, B.gelap, B.baja); }
    b.into(g); T.body.add(g);
  }

  // ---------- zirah ruas: susunan keping untuk lengan dan tungkai ----------
  const KULIT = {
    atas: (u, v, B) => [[0, 0.10, 0.52, 0.17, 0.20, 0.090, 0.118, 0.034, u], [0, 0.44, 0.92, 0.18, 0.12, 0.085, 0.092, 0.032, v], [PI / 2, 0.06, 0.66, 0.14, 0.17, 0.090, 0.112, 0.034, u], [-PI / 2, 0.06, 0.66, 0.14, 0.17, 0.090, 0.112, 0.034, u], [PI * 0.78, 0.16, 0.80, 0.09, 0.10, 0.082, 0.094, 0.030, B.baja], [-PI * 0.78, 0.16, 0.80, 0.09, 0.10, 0.082, 0.094, 0.030, B.baja]],
    bawah: (u, v, B) => [[0, 0.16, 0.66, 0.16, 0.24, 0.100, 0.150, 0.042, u], [0, 0.56, 1.00, 0.22, 0.17, 0.118, 0.112, 0.038, v], [PI / 2, 0.02, 0.78, 0.15, 0.20, 0.104, 0.140, 0.040, u], [-PI / 2, 0.02, 0.78, 0.15, 0.20, 0.104, 0.140, 0.040, u], [PI / 2, 0.30, 0.66, 0.085, 0.085, 0.158, 0.172, 0.026, v], [-PI / 2, 0.30, 0.66, 0.085, 0.085, 0.158, 0.172, 0.026, v], [PI * 0.76, 0.20, 0.94, 0.11, 0.12, 0.094, 0.110, 0.032, B.baja], [-PI * 0.76, 0.20, 0.94, 0.11, 0.12, 0.094, 0.110, 0.032, B.baja]]
  };
  // Isi ruas: tulang, dua piston, satu selang. Ini yang terlihat dari celah zirah
  function isi(b, B, A, C, f, k) {
    const M = acuan(A, C, f), L = new THREE.Vector3(...C).distanceTo(new THREE.Vector3(...A)), q = (x, u, z) => titik(M, [x * k, u * L, z * k]);
    b.add(ihBone([[0, 0.060 * k], [0.12, 0.040 * k], [0.88, 0.040 * k], [1, 0.056 * k]], A, C, 8, 3), B.gelap);
    [1, -1].forEach((s) => piston(b, q(s * 0.052, 0.10, -0.030), q(s * 0.046, 0.90, -0.020), 0.021 * k, B.gelap, B.baja));
    selang(b, [q(0.02, 0.06, -0.07), q(0.055, 0.35, -0.098), q(-0.035, 0.65, -0.098), q(-0.01, 0.94, -0.06)], 0.013 * k, B.cu, 8);
  }
  function tangan(b, B, M, s, k, u) {
    const p = (x, y, z) => titik(M, [x * k, y * k, z * k]), d = (v) => arah(M, v);
    b.add(pada(keping([[-0.085 * k, 0], [0.085 * k, 0], [0.105 * k, 0.15 * k], [-0.105 * k, 0.15 * k]], 0.085 * k), acuan(p(0, 0, -0.04), p(0, 0.15, -0.04), d([0, 0, 1]))), B.gelap);
    b.add(pada(keping([[-0.075 * k, 0], [0.075 * k, 0], [0.090 * k, 0.12 * k], [-0.090 * k, 0.12 * k]], 0.032 * k), acuan(p(0, 0.01, 0.038), p(0, 0.13, 0.044), d([0, 0, 1]))), u);
    [-0.070, 0, 0.070].forEach((x) => {
      const a = p(x, 0.15, 0), e = p(x * 1.12, 0.255, 0.018), c = p(x * 1.10, 0.335, -0.022);
      b.add(ihBall(0.030 * k, 9, 7), B.baja, a); b.add(ihBone([[0, 0.026 * k], [0.5, 0.031 * k], [1, 0.026 * k]], a, e, 8, 2), B.gelap); b.add(ihBall(0.028 * k, 9, 7), B.baja, e);
      b.add(ihBone([[0, 0.027 * k], [0.5, 0.031 * k], [0.9, 0.024 * k], [1, 0.013 * k]], e, c, 8, 4), B.putih); b.add(pada(kotak(0.046 * k, 0.080 * k, 0.020 * k), acuan(campur(a, e, 0.14), campur(a, e, 0.9), d([0, 0, 1]))).translate(...geser([0, 0, 0], d([0, 0, 1]), 0.022 * k)), u);
    });
    const a = p(-s * 0.100, 0.045, 0.02), e = p(-s * 0.165, 0.125, 0.045), c = p(-s * 0.150, 0.205, 0.035);
    b.add(ihBall(0.034 * k, 9, 7), B.baja, a); b.add(ihBone([[0, 0.028 * k], [1, 0.029 * k]], a, e, 8, 1), B.gelap); b.add(ihBone([[0, 0.030 * k], [0.6, 0.031 * k], [1, 0.014 * k]], e, c, 8, 3), B.putih);
  }
  // Lengan: pangkal, bahu, ruas atas, siku, ruas bawah, tangan. E dan W relatif terhadap bahu
  function lengan(T, B, pos, E, W, k, o) {
    return [1, -1].map((s) => {
      const arm = new THREE.Group(), b = ihBin(), e = [s * E[0], E[1], E[2]], w = [s * W[0], W[1], W[2]], u = o.u[s > 0 ? 0 : 1], v = o.v[s > 0 ? 0 : 1], ka = k * (o.atas || 1), kb = k * (o.bawah || 1);
      arm.position.set(s * pos[0], pos[1], pos[2]);
      engsel(b, [0, 0, 0], [0, 0, 1], 0.125 * ka, 0.085 * ka, B.gelap, B.baja, B.cu);
      isi(b, B, [0, 0, 0], e, [0, 0, 1], ka); zirah(b, [0, 0, 0], e, [0, 0, 1], ka, KULIT.atas(u, v, B));
      const ax = new THREE.Vector3(...e).cross(new THREE.Vector3(w[0] - e[0], w[1] - e[1], w[2] - e[2])); if (ax.length() < 0.004) ax.set(1, 0, 0);
      engsel(b, e, ax.normalize().toArray(), 0.090 * kb, 0.075 * kb, B.gelap, u, B.cu);
      isi(b, B, e, w, [s * 0.5, 0, 1], kb); const M = zirah(b, e, w, [s * 0.5, 0, 1], kb, KULIT.bawah(u, v, B)), L = new THREE.Vector3(...w).distanceTo(new THREE.Vector3(...e));
      b.add(ihBone([[0, 0.052 * kb], [0.5, 0.066 * kb], [1, 0.052 * kb]], campur(e, w, 0.98), campur(e, w, 1.10), 10, 2), B.baja);
      const H = M.clone(); { const q = titik(M, [0, L * 1.06, 0]); H.setPosition(...q); } H.multiply(new THREE.Matrix4().makeRotationY(-s * 0.5));
      tangan(b, B, H, s, k * (o.tangan || 1), v);
      b.into(arm);
      { const c = titik(M, [0, L * 0.60, 0.165 * kb]), g = nyala(T, arm, pada(kotak(0.030 * kb, 0.16 * kb, 0.018 * kb), new THREE.Matrix4().makeTranslation(0, -0.08 * kb, 0)), c); g.quaternion.setFromRotationMatrix(M); }
      if (o.bahu) { const sh = new THREE.Group(), q = ihBin(); sh.name = 'IH_SH'; o.bahu(q, s, u, v, sh); q.into(sh); arm.add(sh); }
      if (o.isi) o.isi(arm, s, M, L, u, v);
      T.body.add(arm); T.rig.arms.push({ mesh: arm, side: s }); return arm;
    });
  }
  // Pelindung bahu: keping bertumpuk seperti genting, tiap keping menutup sambungan di bawahnya
  const bahu = (B, k, lapis, sudut) => (q, s, u, v) => {
    for (let i = 0; i < lapis; i++) {
      const a = sudut + i * 0.44, r = (0.20 + i * 0.030) * k, L = (0.34 - i * 0.02) * k, w = (0.25 - i * 0.022) * k, c = [s * sin(a) * r, cos(a) * r, 0], t = [s * cos(a), -sin(a), 0], n = [s * sin(a), cos(a), 0];
      q.add(pada(keping([[-w, 0], [w, 0], [w * 1.08, L * 0.70], [w * 0.62, L], [-w * 0.62, L], [-w * 1.08, L * 0.70]], 0.050 * k), acuan(geser(c, t, -L * 0.45), geser(c, t, L * 0.55), n)), i % 2 ? v : u);
      if (i === 0) q.add(pada(keping([[-w * 0.16, 0], [w * 0.16, 0], [w * 0.16, L * 0.8], [-w * 0.16, L * 0.8]], 0.030 * k), acuan(geser(geser(c, t, -L * 0.40), n, 0.046 * k), geser(geser(c, t, L * 0.5), n, 0.046 * k), n)), B.emas);
    }
    [1, -1].forEach((z) => batang(q, [0, 0, z * 0.07 * k], [s * sin(sudut) * 0.20 * k, cos(sudut) * 0.20 * k, z * 0.13 * k], 0.022 * k, B.gelap));
  };

  // ---------- tungkai: dua atau tiga ruas, telapak berbantalan ----------
  function telapak(b, B, p, yaw, k, u) {
    const M = M4([p[0], 0, p[2]], [k, k, k], new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw)), d = (v) => arah(M, v), q = (x, y, z) => titik(M, [x, y, z]);
    const sol = keping([[-0.13, -0.20], [0.13, -0.20], [0.17, 0.05], [0.12, 0.25], [-0.12, 0.25], [-0.17, 0.05]], 0.060); sol.rotateX(-PI / 2); sol.scale(1, 1, -1); { const i = sol.attributes.position, n = sol.attributes.normal; for (let t = 0; t < i.count; t += 3) for (const a of [i, n]) { const x = [a.getX(t + 1), a.getY(t + 1), a.getZ(t + 1)]; a.setXYZ(t + 1, a.getX(t + 2), a.getY(t + 2), a.getZ(t + 2)); a.setXYZ(t + 2, ...x); } sol.computeVertexNormals(); } b.add(pada(sol, M), B.gelap);
    const naik = (a, e, w0, w1, t, mat) => b.add(pada(keping([[-w0 * k, 0], [w0 * k, 0], [w1 * k, k * Math.hypot(e[1] - a[1], e[2] - a[2])], [-w1 * k, k * Math.hypot(e[1] - a[1], e[2] - a[2])]], t * k), acuan(q(...a), q(...e), d([0, 1, 0.35]))), mat);
    [-0.095, 0, 0.095].forEach((x) => naik([x, 0.055, 0.265], [x * 0.9, 0.120, 0.08], 0.038, 0.044, 0.055, x ? B.baja : u));
    naik([0, 0.125, 0.165], [0, 0.245, 0.00], 0.13, 0.10, 0.050, u); naik([0, 0.060, -0.215], [0, 0.210, -0.10], 0.095, 0.075, 0.050, B.baja);
    [1, -1].forEach((s) => b.add(pada(keping([[-0.10 * k, 0], [0.13 * k, 0], [0.07 * k, 0.15 * k], [-0.05 * k, 0.15 * k]], 0.036 * k), acuan(q(s * 0.145, 0.05, 0), q(s * 0.115, 0.20, 0), d([s, 0.2, 0]))), B.putih));
    b.add(ihBall(0.082 * k, 12, 9), B.gelap, q(0, 0.155, 0));
  }
  function kaki(T, B, b, J, k, o) {
    const n = J.length - 1, f = [sin(o.yaw || 0), 0, cos(o.yaw || 0)], ax = [cos(o.yaw || 0), 0, -sin(o.yaw || 0)];
    b.add(ihBall(0.105 * k, 12, 9), B.gelap, J[0]);
    for (let i = 0; i < n; i++) {
      const kk = k * (o.ruas ? o.ruas[i] : 1); isi(b, B, J[i], J[i + 1], f, kk); zirah(b, J[i], J[i + 1], f, kk, (i === n - 1 && n < 3) || i === 1 ? KULIT.bawah(o.u, o.v, B) : KULIT.atas(i > 1 ? o.v : o.u, i > 1 ? B.baja : o.v, B));
      if (i < n - 1) { engsel(b, J[i + 1], ax, 0.098 * kk, 0.085 * kk, B.gelap, o.u, B.cu); const z = i % 2 ? -1 : 1, g = geser(J[i + 1], f, z * 0.085 * kk); if (i % 2 === 0) b.add(pada(keping([[-0.085 * kk, 0], [0.085 * kk, 0], [0.105 * kk, 0.11 * kk], [0.060 * kk, 0.22 * kk], [-0.060 * kk, 0.22 * kk], [-0.105 * kk, 0.11 * kk]], 0.046 * kk), acuan([g[0], g[1] - 0.10 * kk, g[2]], [g[0], g[1] + 0.12 * kk, g[2]], [f[0] * z, 0.1, f[2] * z])), o.v); }
    }
    telapak(b, B, J[n], o.yaw || 0, k * (o.tapak || 1), o.u);
  }

  // ---------- dada: rangka bangun ruang, panel yang bernapas, inti bersarang ----------
  function dada(T, B, b, nama, M, o) {
    const R = bangun(nama, M), c = new THREE.Vector3().setFromMatrixPosition(M).toArray(), r = o.r;
    R.E.forEach(([i, j]) => batang(b, R.P[i], R.P[j], r, B.baja, B.gelap));
    R.P.forEach((p, i) => { b.add(new THREE.IcosahedronGeometry(r * 2.5, 0), B.gelap, p); if (o.simpul) o.simpul(p, i, c); });
    const buka = new THREE.Group(), q = ihBin(); buka.position.set(...c);
    R.F.forEach((f, i) => { const t = o.muka(f, i, R.P); if (!t) return; const w = panel(R.P, f, t.kecil || 0.74, t.keluar === undefined ? r * 1.4 : t.keluar, t.tebal || 0.05); w.g.translate(-c[0], -c[1], -c[2]); q.add(w.g, t.mat); if (t.lapis) { const y = panel(R.P, f, (t.kecil || 0.74) * 0.52, (t.keluar === undefined ? r * 1.4 : t.keluar) + (t.tebal || 0.05) * 0.8, 0.026); y.g.translate(-c[0], -c[1], -c[2]); q.add(y.g, t.lapis); } });
    q.into(buka); T.body.add(buka); T.rig.panelMesin = (T.rig.panelMesin || []).concat([{ mesh: buka, amp: o.buka || 0.03 }]);
    // inti bersarang: bangun kecil berputar di sekeliling bola cahaya
    const ri = o.inti, g = new THREE.Group(), z = ihBin(), N = bangun(o.dalam || 'okta', M4([0, 0, 0], [ri, ri, ri])); N.E.forEach(([i, j]) => batang(z, N.P[i], N.P[j], ri * 0.055, B.emas)); N.P.forEach((p) => z.add(ihBall(ri * 0.10, 8, 6), B.emas, p));
    z.into(g); g.position.set(...c); T.body.add(g); T.rig.spinners.push({ mesh: g, dir: 0.6 }); nyala(T, T.body, new THREE.IcosahedronGeometry(ri * 0.62, 1), c);
    return Object.assign(R, { c });
  }
  // Inti Doc-Bot di muka dada: bingkai segi enam, keping putih, tanda tambah bercahaya
  function inti(T, B, b, p, k, n) {
    const M = acuan(p, [p[0], p[1] + 1, p[2]], n || [0, 0, 1]), q = (g, z, mat) => { g.scale(k, k, k); g.translate(0, 0, z * k); b.add(pada(g, M), mat); };
    q(segi(6, 0.235, 0.070), -0.03, B.gelap); q(segi(6, 0.205, 0.050), 0.03, B.biru); q(segi(6, 0.160, 0.045), 0.070, B.putih);
    for (let i = 0; i < 6; i++) { const a = PI / 2 + i * PI / 3; q(segi(6, 0.022, 0.030).translate(cos(a) * 0.182, sin(a) * 0.182, 0), 0.075, B.emas); }
    const g = nyala(T, T.body, makePlusGeo(0.16 * k, 0.040 * k), titik(M, [0, 0, 0.125 * k])); g.quaternion.setFromRotationMatrix(M);
  }
  const roda = (T, B, p, r, n, dir, ry) => { const o = new THREE.Group(), g = new THREE.Group(), q = ihBin(), y = makeGearGeo(r, r * 0.82, n, r * 0.28); y.center(); q.add(y, B.cu); q.add(segi(6, r * 0.50, r * 0.38).translate(0, 0, -r * 0.19), B.gelap); for (let i = 0; i < 6; i++) { const a = i * PI / 3; q.add(ihBall(r * 0.07, 7, 5), B.emas, [cos(a) * r * 0.66, sin(a) * r * 0.66, r * 0.14]); } q.into(g); o.position.set(...p); o.rotation.y = ry || 0; o.add(g); T.body.add(o); T.rig.spinners.push({ mesh: g, dir, zSpin: true }); };
  // Enam piston di antara dua segitiga yang saling berputar 60 derajat: bergerak ke enam arah
  function enamPiston(b, B, bawah, atas, r0, r1, tb) {
    const t = (c, r, a) => [c[0] + sin(a) * r, c[1], c[2] + cos(a) * r * 0.85];
    for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3; [[-0.22, -PI / 3 + 0.22], [0.22, PI / 3 - 0.22]].forEach(([x, y]) => piston(b, t(bawah, r0, a + x), t(atas, r1, a + y), tb, B.gelap, B.baja)); }
    [[bawah, r0], [atas, r1]].forEach(([c, r], i) => { const g = segi(6, r * 1.16, 0.06); g.rotateX(-PI / 2); g.scale(1, 1, 0.85); g.translate(c[0], c[1] - (i ? 0 : 0.05), c[2]); b.add(g, B.baja); });
  }

  // =================== BABY: tetrahedron, tiga kaki ===================
  function baby(T, B) {
    const { b } = T, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 1, 1).normalize(), new THREE.Vector3(0, 1, 0)), v = new THREE.Vector3(1, -1, -1).normalize().applyQuaternion(q), yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), PI - Math.atan2(v.x, v.z)).multiply(q);
    const M = M4([0, 1.06, 0], [0.56, 0.50, 0.52], yaw), R = dada(T, B, b, 'tetra', M, { r: 0.034, inti: 0.17, muka: (f, i, P) => { const c = f.reduce((s, x) => s + P[x][1], 0) / 3; return c < 0.95 ? { mat: B.baja, kecil: 0.6 } : { mat: f.every((x) => P[x][2] > -0.3) ? B.putih : B.emas, kecil: 0.66, tebal: 0.06, keluar: 0.05, lapis: B.gelap }; }, buka: 0.05 });
    inti(T, B, b, [0, 1.06, 0.335], 0.86, [0, 0.42, 1]);
    const W = [[B.biru, B.putih], [B.hijau, B.emas], [B.jingga, B.emas]];
    R.P.filter((p) => p[1] < 1).sort((a, c) => a[2] - c[2]).forEach((p, i) => { const a = Math.atan2(p[0], p[2]), d = [sin(a), 0, cos(a)], t = (r, y) => [d[0] * r, y, d[2] * r]; kaki(T, B, b, [p, t(0.80, 0.80), t(0.80, 0.16)], 1.18, { yaw: a, u: W[i][0], v: W[i][1], tapak: 1.02, ruas: [0.92, 1.08] }); roda(T, B, [d[0] * 0.34, 0.90, d[2] * 0.34], 0.12, 10, i % 2 ? 0.6 : -0.6, a); });
    lengan(T, B, [0.43, 1.36, 0.06], [0.20, -0.16, 0.04], [0.27, -0.33, 0.27], 0.92, { u: [B.hijau, B.hijau], v: [B.emas, B.emas], tangan: 1.15, bahu: bahu(B, 0.62, 2, 0.5) });
    [1, -1].forEach((s) => { batang(b, [0, 1.46, 0], [s * 0.43, 1.36, 0.06], 0.045, B.gelap, B.baja); piston(b, [s * 0.16, 1.16, 0.02], [s * 0.40, 1.34, 0.02], 0.026, B.gelap, B.baja); });
    leher(T, B, [0, 1.42, 0], [0, 1.66, 0.02], 0.150); kepala(T, B, [0, 2.06, 0.05], 1.26, 0.02, { bilah: 0.24 });
    { const g = segi(6, 0.34, 0.09); g.rotateX(-PI / 2); g.translate(0, 1.44, 0); b.add(g, B.baja); const h = segi(6, 0.28, 0.05); h.rotateX(-PI / 2); h.translate(0, 1.53, 0); b.add(h, B.emas); }
  }

  // =================== TEEN: oktahedron, pinggang enam piston, tungkai tiga ruas ===================
  function teen(T, B) {
    const { b } = T, M = M4([0, 2.72, 0], [0.60, 0.50, 0.40]);
    dada(T, B, b, 'okta', M, { r: 0.032, inti: 0.18, dalam: 'kubokta', buka: 0.05, muka: (f, i, P) => { const y = f.reduce((s, x) => s + P[x][1], 0) / 3, z = f.reduce((s, x) => s + P[x][2], 0); return { mat: y > 2.72 ? (z > 0 ? B.emas : B.baja) : z > 0 ? B.putih : B.gelap, kecil: 0.80, tebal: 0.060, keluar: 0.045, lapis: y > 2.72 && z > 0 ? B.putih : B.baja }; } });
    inti(T, B, b, [0, 2.72, 0.43], 0.80);
    enamPiston(b, B, [0, 2.06, 0], [0, 2.30, 0], 0.17, 0.20, 0.022);
    { const P = bangun('okta', M4([0, 1.92, 0], [0.36, 0.17, 0.20])); P.E.forEach(([i, j]) => batang(b, P.P[i], P.P[j], 0.026, B.baja)); P.F.forEach((f) => b.add(panel(P.P, f, 0.84, 0.02, 0.045).g, f.reduce((s, x) => s + P.P[x][2], 0) > 0 ? B.jingga : B.gelap)); b.add(pada(keping([[-0.11, 0], [0.11, 0], [0.07, 0.30], [-0.07, 0.30]], 0.05), acuan([0, 1.98, 0.22], [0, 1.66, 0.20], [0, 0, 1])), B.emas); }
    [1, -1].forEach((s) => {
      kaki(T, B, b, [[s * 0.33, 1.90, 0], [s * 0.42, 1.30, 0.24], [s * 0.44, 0.68, -0.24], [s * 0.44, 0.16, 0.02]], 1.10, { yaw: s * 0.10, u: B.jingga, v: s > 0 ? B.putih : B.emas, ruas: [1.16, 1.06, 0.84], tapak: 1.05 });
      roda(T, B, [s * 0.47, 1.92, 0.02], 0.13, 10, s * 0.7, PI / 2);
      // dua nosel pendorong di punggung, condong keluar
      const a = [s * 0.17, 2.86, -0.36], c = [s * 0.34, 2.42, -0.62]; b.add(ihBone([[0, 0.060], [0.15, 0.105], [0.70, 0.120], [0.86, 0.095], [1, 0.120]], a, c, 12, 6), B.gelap); zirah(b, a, c, [0, 0, -1], 1.05, [[0, 0, 0.80, 0.14, 0.18, 0.110, 0.135, 0.032, B.jingga], [PI / 2, 0.06, 0.74, 0.12, 0.15, 0.108, 0.130, 0.030, B.emas], [-PI / 2, 0.06, 0.74, 0.12, 0.15, 0.108, 0.130, 0.030, B.emas]]);
      nyala(T, T.body, ihBall(0.080, 12, 8), campur(a, c, 0.97));
      // bilah penyeimbang di atas bahu: panjangnya sama dengan jarak bahu ke inti
      b.add(pada(keping([[-0.09, 0], [0.09, 0], [0.05, 0.60], [-0.07, 0.52]], 0.045), acuan([s * 0.30, 2.96, -0.24], [s * 0.52, 3.50, -0.52], [0, 0.5, 1])), B.baja); b.add(pada(keping([[-0.06, 0], [0.06, 0], [0.03, 0.40], [-0.045, 0.36]], 0.03), acuan([s * 0.315, 3.02, -0.215], [s * 0.52, 3.50, -0.480], [0, 0.5, 1])), B.emas);
    });
    lengan(T, B, [0.74, 2.80, 0], [0.15, -0.56, -0.06], [0.15, -1.06, 0.26], 1.10, { u: [B.hijau, B.hijau], v: [B.putih, B.emas], atas: 0.92, bawah: 1.10, bahu: bahu(B, 1.02, 3, 0.12) });
    [1, -1].forEach((s) => { [[0.10, 0.10], [0.10, -0.10], [-0.12, 0]].forEach(([y, z]) => batang(b, [s * 0.56, 2.73 + y * 0.3, z * 0.3], [s * 0.76, 2.80 + y, z], 0.026, B.gelap, B.baja)); piston(b, [s * 0.22, 3.06, -0.06], [s * 0.70, 2.90, -0.07], 0.024, B.gelap, B.baja); });
    leher(T, B, [0, 3.14, 0], [0, 3.34, 0.04], 0.095); kepala(T, B, [0, 3.62, 0.08], 0.86, 0.04, { bilah: 0.34 });
  }

  // =================== ADULT: kuboktahedron, enam muka persegi sebagai tempat pasang ===================
  function adult(T, B) {
    const { b } = T, c = [0, 2.80, 0], M = M4(c, [0.98, 0.72, 0.66]);
    dada(T, B, b, 'kubokta', M, { r: 0.042, inti: 0.27, dalam: 'ikosa', buka: 0.045, muka: (f, i, P) => {
      const n = f.reduce((s, x) => geser(s, P[x], 1 / f.length), [0, 0, 0]), z = n[2], y = n[1] - c[1];
      if (f.length === 4) return Math.abs(n[0]) > 0.3 ? null : { mat: z > 0.3 ? B.gelap : B.baja, kecil: 0.80, tebal: 0.06, keluar: 0.03 };
      return { mat: y > 0 ? (z > 0 ? B.emas : B.hijau) : z > 0 ? B.putih : B.baja, kecil: 0.80, tebal: 0.075, keluar: 0.055, lapis: y > 0 ? B.putih : B.gelap };
    } });
    inti(T, B, b, [0, 2.80, 0.53], 1.20);
    enamPiston(b, B, [0, 2.00, 0], [0, 2.30, 0], 0.27, 0.34, 0.036);
    { const P = bangun('kubokta', M4([0, 1.80, 0], [0.52, 0.27, 0.34])); P.E.forEach(([i, j]) => batang(b, P.P[i], P.P[j], 0.026, B.baja)); P.F.forEach((f) => b.add(panel(P.P, f, 0.82, 0.02, 0.05).g, f.length === 4 ? B.gelap : f.reduce((s, x) => s + P.P[x][2], 0) > 0 ? B.jingga : B.baja)); [-0.21, 0, 0.21].forEach((x) => b.add(pada(keping([[-0.092, 0], [0.092, 0], [0.070, 0.40], [-0.070, 0.40]], 0.05), acuan([x, 1.92, 0.31 - Math.abs(x) * 0.25], [x * 1.1, 1.50, 0.33 - Math.abs(x) * 0.25], [x, 0, 1])), x ? B.baja : B.emas)); }
    // hukum pangkat tiga: berat naik lebih cepat daripada luas penampang, jadi kakinya paling tebal
    [1, -1].forEach((s) => { kaki(T, B, b, [[s * 0.42, 1.72, 0], [s * 0.54, 1.02, 0.12], [s * 0.58, 0.24, -0.02]], 1.72, { yaw: s * 0.16, u: B.jingga, v: s > 0 ? B.putih : B.emas, ruas: [0.94, 1.02], tapak: 0.98 }); roda(T, B, [s * 0.66, 1.76, 0.02], 0.20, 12, s * 0.5, PI / 2); });
    lengan(T, B, [1.05, 2.86, 0.02], [0.24, -0.62, -0.06], [0.20, -1.24, 0.30], 1.62, { u: [B.hijau, B.hijau], v: [B.emas, B.putih], atas: 0.98, bawah: 1.22, tangan: 1.20, bahu: bahu(B, 1.48, 3, 0.10), isi: (arm, s, N, L) => {
      // drum pemutar di lengan bawah
      const g = new THREE.Group(), q = ihBin(), o = new THREE.Group(); const y = makeGearGeo(0.20, 0.168, 14, 0.07); y.center(); q.add(y, B.cu); q.add(segi(6, 0.10, 0.10).translate(0, 0, -0.02), B.emas); q.into(g); o.add(g); o.position.set(...titik(N, [s * 0.305, L * 0.50, 0])); o.quaternion.setFromRotationMatrix(N.clone().multiply(new THREE.Matrix4().makeRotationY(s * PI / 2))); arm.add(o); T.rig.spinners.push({ mesh: g, dir: s * 1.2, zSpin: true });
    } });
    [1, -1].forEach((s) => { [[0.20, 0.22], [-0.20, 0.22], [0.20, -0.22], [-0.20, -0.22]].forEach(([y, z]) => batang(b, [s * 0.68, 2.80 + y * 1.3, z * 1.1], [s * 0.98, 2.86 + y * 0.5, z * 0.5], 0.034, B.gelap, B.baja)); });
    // sepasang lengan kecil untuk pekerjaan halus
    lengan(T, B, [0.46, 2.34, 0.34], [0.16, -0.20, 0.16], [0.02, -0.26, 0.46], 0.72, { u: [B.biru, B.biru], v: [B.putih, B.putih] });
    // ransel: dua tabung tenaga dan derek lipat
    [1, -1].forEach((s) => { const a = [s * 0.26, 2.46, -0.62], e = [s * 0.26, 3.24, -0.66]; b.add(ihBone([[0, 0.10], [0.08, 0.15], [0.92, 0.15], [1, 0.10]], a, e, 14, 5), B.baja); [0.22, 0.50, 0.78].forEach((t) => b.add(ihBone([[0, 0.156], [0.5, 0.172], [1, 0.156]], campur(a, e, t - 0.05), campur(a, e, t + 0.05), 14, 2), t === 0.5 ? B.emas : B.hijau)); nyala(T, T.body, ihBall(0.085, 12, 8), [e[0], e[1] + 0.05, e[2]]); selang(b, [[s * 0.26, 2.44, -0.62], [s * 0.42, 2.20, -0.58], [s * 0.34, 2.02, -0.30]], 0.034, B.cu, 9); });
    leher(T, B, [0, 3.26, 0.04], [0, 3.46, 0.12], 0.125); kepala(T, B, [0, 3.74, 0.17], 0.86, 0.05, { bilah: 0 });
  }

  // =================== ELDER: ikosahedron, 12 soket untuk 12 Pintu ===================
  function elder(T, B) {
    const { b, body } = T, c = [0, 3.34, 0], M = M4(c, [0.80, 0.82, 0.62]), w = habBag();
    dada(T, B, b, 'ikosa', M, { r: 0.034, inti: 0.30, dalam: 'kubokta', buka: 0.05, muka: (f, i, P) => { const n = f.reduce((s, x) => geser(s, P[x], 1 / 3), [0, 0, 0]), y = n[1] - c[1]; return { mat: y > 0.42 ? B.emas : y > -0.1 ? (n[2] > 0 ? B.putih : B.emas) : n[2] > 0 ? B.emas : B.baja, kecil: 0.80, tebal: 0.055, keluar: 0.045, lapis: i % 2 ? B.baja : B.gelap }; },
      simpul: (p, i) => { const n = new THREE.Vector3(p[0], p[1] - c[1], p[2]).normalize().toArray(), q = geser(p, n, 0.10); b.add(ihBone([[0, 0.070], [0.4, 0.085], [1, 0.072]], geser(p, n, 0.02), q, 12, 2), B.emas); if (!isSilhouette) w.add(new THREE.SphereGeometry(0.058, 12, 8), new THREE.Color(DOORS[i].hex), geser(p, n, 0.112)); } });
    inti(T, B, b, [0, 3.34, 0.585], 1.05);
    enamPiston(b, B, [0, 2.42, 0], [0, 2.72, 0], 0.22, 0.26, 0.030);
    { const P = bangun('ikosa', M4([0, 2.22, 0], [0.44, 0.27, 0.32])); P.E.forEach(([i, j]) => batang(b, P.P[i], P.P[j], 0.020, B.baja)); P.F.forEach((f) => b.add(panel(P.P, f, 0.80, 0.016, 0.040).g, f.reduce((s, x) => s + P.P[x][2], 0) > 0 ? B.putih : B.gelap)); }
    [1, -1].forEach((s) => { kaki(T, B, b, [[s * 0.32, 2.14, 0], [s * 0.38, 1.24, 0.10], [s * 0.40, 0.22, 0.02]], 1.42, { yaw: s * 0.10, u: B.jingga, v: B.putih, ruas: [1, 1.08], tapak: 1.02 }); });
    // jubah mesin: delapan lajur keping bertingkat. Luas permukaannya membuang panas dari badan yang besar
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) / 8 * PI * 2; if (Math.abs(Math.atan2(sin(a), cos(a))) < 0.5) continue;
      const t = (r, y) => [sin(a) * r, y, cos(a) * r * 0.86], d = [sin(a), 0.12, cos(a)], u = i % 2 ? B.putih : B.emas;
      [[0.42, 2.18, 0.66, 1.52, 0.17, 0.22, u], [0.64, 1.64, 0.80, 0.98, 0.20, 0.22, B.baja], [0.78, 1.10, 0.86, 0.46, 0.20, 0.13, u]].forEach(([r0, y0, r1, y1, w0, w1, mat], x) => { const p = t(r0, y0), e = t(r1, y1), L = Math.hypot(e[0] - p[0], e[1] - p[1], e[2] - p[2]); b.add(pada(keping([[-w0, 0], [w0, 0], [w1, L * 0.86], [w1 * 0.5, L], [-w1 * 0.5, L], [-w1, L * 0.86]], 0.046), acuan(p, e, d)), mat); if (x < 2) engsel(b, campur(p, e, 0.95), [cos(a), 0, -sin(a)], 0.040, 0.07, B.gelap, B.emas); });
      batang(b, t(0.30, 2.16), t(0.72, 1.06), 0.020, B.gelap, B.baja);
    }
    lengan(T, B, [0.98, 3.56, 0], [0.24, -0.62, -0.02], [0.30, -1.16, 0.34], 1.34, { u: [B.hijau, B.hijau], v: [B.emas, B.emas], atas: 0.96, bawah: 1.12, tangan: 1.08, bahu: bahu(B, 1.26, 4, -0.10) });
    lengan(T, B, [0.70, 2.92, 0.20], [0.30, -0.34, 0.12], [0.20, -0.44, 0.62], 1.00, { u: [B.biru, B.biru], v: [B.putih, B.putih] });
    [1, -1].forEach((s) => { [0.14, -0.14].forEach((z) => batang(b, [s * 0.60, 3.56, z], [s * 0.94, 3.56, z * 0.5], 0.036, B.gelap, B.baja)); batang(b, [s * 0.44, 2.96, 0.12], [s * 0.68, 2.92, 0.20], 0.034, B.gelap, B.baja); });
    // gerbang dua belas: bingkai segi dua belas di punggung, dua lapis berputar berlawanan
    const pusat = [0, 3.72, -0.72]; batang(b, [0, 3.40, -0.50], pusat, 0.07, B.gelap, B.baja); batang(b, [0, 3.72, -0.44], pusat, 0.05, B.gelap);
    [[1.46, 12, 0.22, 0.12, B.emas, 0.05], [1.16, 6, 0.12, 0.09, B.baja, -0.09]].forEach(([r, n, lebar, tebal, mat, dir]) => {
      const g = new THREE.Group(), o = new THREE.Group(), q = ihBin(), y = habBag();
      for (let i = 0; i < n; i++) { const a0 = i / n * PI * 2, e = PI / n * 0.86, t = (a, x) => [cos(a) * x, sin(a) * x]; q.add(keping([t(a0 - e, r), t(a0 + e, r), t(a0 + e * 0.96, r + lebar), t(a0 - e * 0.96, r + lebar)], tebal, { sudut: 0.12 }), i % 2 && n > 6 ? B.putih : mat); const j = a0 + PI / n; q.add(ihBone([[0, 0.030], [1, 0.030]], [...t(j, r + lebar * 0.5), -0.01], [...t(j, r + lebar * 0.5), tebal * 0.9], 8, 1), B.gelap);
        if (n > 6) { const k = t(a0, r + lebar * 0.5); q.add(segi(6, 0.080, 0.040).translate(k[0], k[1], tebal * 0.9), B.gelap); if (!isSilhouette) y.add(new THREE.SphereGeometry(0.058, 12, 8), new THREE.Color(DOORS[i].hex), [k[0], k[1], tebal + 0.030]); } else batang(q, [...t(a0, 0.20), 0.04], [...t(a0, r), 0.04], 0.018, B.gelap, B.emas); }
      q.into(g); if (n > 6 && !isSilhouette) g.add(y.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }))); o.position.set(pusat[0], pusat[1], pusat[2] - (n > 6 ? 0.06 : 0)); o.add(g); body.add(o); T.rig.spinners.push({ mesh: g, dir, zSpin: true });
    });
    if (!isSilhouette) body.add(w.mesh(new THREE.MeshBasicMaterial({ vertexColors: true })));
    leher(T, B, [0, 4.02, 0.02], [0, 4.22, 0.08], 0.110); kepala(T, B, [0, 4.52, 0.12], 0.90, 0.03, { bilah: 0.44 });
  }

  IH.titan = function (m, rig, fase) {
    const A = ihBuild.variant === 'A', B = bahan(m, A), T = mulai(m, rig); T.fr = B.gelap; T.arm = B.emas; T.sec = B.putih; T.tr = B.baja; mataBaru(T, A ? 0x22d3ee : 0xf0abfc);
    [baby, teen, adult, elder][fase](T, B); T.b.into(T.body);
  };
  IH.titan.RANGKA = [
    'Rangka dadanya tetrahedron: 4 titik dan 6 batang, bentuk kaku yang paling sederhana. Kakinya tiga, jadi ia tidak goyang di lantai yang tidak rata.',
    'Rangka dadanya oktahedron: 6 titik dan 12 batang. Pinggangnya enam piston, jadi dadanya bisa bergeser dan berputar ke semua arah.',
    'Rangka dadanya kuboktahedron: 12 titik dan 24 batang. Enam muka perseginya menjadi tempat pasang leher, pinggang, dua lengan, inti, dan ransel.',
    'Rangka dadanya ikosahedron: 12 titik dan 30 batang. Empat Elder membawa 72 soket, 60 mengunci rangka, dan 12 sisanya menyala untuk dua belas Pintu.'];
})();
