/* Kamar film per klan: ruangnya dibangun orang dewasa, isinya dibuat untuk satu jenis serangga kecil.
   Setiap kamar memakai alat bentuk dari sim.js dan digabung per bahan, jadi tetap ringan. */
(function () {
  'use strict';
  const IH = window.IH = window.IH || {};
  const PI = Math.PI;

  // Alat yang dipakai semua kamar. k = { root, std, basic, texOf, add } dari sutradara
  function alat(k) {
    const T = THREE, V = (p) => new T.Vector3(p[0], p[1], p[2]);
    const DATAR = 3.0, R = 3.2, PANJANG = 15.2, Z = -2.3;
    // Dinding belakang datar di tengah lalu melengkung ke depan di kedua sisi
    const lengkung = (g, maju = 0) => {
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const s = p.getX(i), a = Math.max(0, Math.abs(s) - DATAR) / R, q = R - maju - p.getZ(i), e = Math.sign(s) || 1;
        p.setXYZ(i, a ? e * (DATAR + Math.sin(a) * q) : s, p.getY(i), Z + R - Math.cos(a) * q);
      }
      g.computeVertexNormals();
      return g;
    };
    // Batang meruncing sepanjang kurva, ujungnya tertutup bulat
    const dahan = (pts, r0, r1, n = 20, k2 = 10) => {
      const c = new T.CatmullRomCurve3(pts.map(V)), g = new T.TubeGeometry(c, n, 1, k2, false), p = g.attributes.position, m = new T.Vector3();
      for (let i = 0; i <= n; i++) {
        const t = i / n; c.getPointAt(t, m);
        const u = Math.max(0, (t - 0.93) / 0.07), r = (r0 + (r1 - r0) * Math.pow(t, 0.85)) * Math.sqrt(Math.max(0.0004, 1 - u * u));
        for (let j = 0; j <= k2; j++) { const q = i * (k2 + 1) + j; p.setXYZ(q, m.x + (p.getX(q) - m.x) * r, m.y + (p.getY(q) - m.y) * r, m.z + (p.getZ(q) - m.z) * r); }
      }
      g.computeVertexNormals();
      return g;
    };
    // Papan bersudut bulat, tebal ke arah z
    const papan = (w, h, d, r, lubang) => {
      const kotak = (S, a, b, q) => { const x = a / 2, y = b / 2; S.moveTo(-x + q, -y); S.lineTo(x - q, -y); S.quadraticCurveTo(x, -y, x, -y + q); S.lineTo(x, y - q); S.quadraticCurveTo(x, y, x - q, y); S.lineTo(-x + q, y); S.quadraticCurveTo(-x, y, -x, y - q); S.lineTo(-x, -y + q); S.quadraticCurveTo(-x, -y, -x + q, -y); return S; };
      const s = kotak(new T.Shape(), w, h, r);
      if (lubang) s.holes.push(kotak(new T.Path(), lubang[0], lubang[1], lubang[2]));
      const b = Math.min(0.02, d * 0.2), g = new T.ExtrudeGeometry(s, { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 5 });
      g.translate(0, 0, -d / 2 + b);
      return g;
    };
    // Kumbang mainan: dua cangkang sayap, tengkuk, kepala, dan tanduk tumpul. Panjang sekitar 0,3
    const kumbang = (b, at, ry, sk, kulit, gelap, tanduk) => {
      const g = [], put = (geo, mat, p, r, sc) => g.push([geo, mat, p || [0, 0, 0], r || [0, 0, 0], sc || [1, 1, 1]]);
      put(ihLay(ihLoft([[-0.15, 0.030, 0.045, 0.020], [-0.10, 0.082, 0.090, 0.035], [0, 0.105, 0.115, 0.045], [0.07, 0.092, 0.095, 0.045], [0.10, 0.055, 0.060, 0.035]].map((q) => [q[0], q[1], q[3], q[2]]), 18, 10)), kulit, [0, 0.055, 0]);
      put(ihBone([[0, 0.006], [0.5, 0.008], [1, 0.006]], [0, 0.171, 0.055], [0, 0.128, -0.125], 6, 4), gelap);
      put(ihLay(ihLoft([[0.095, 0.050, 0.030, 0.055], [0.13, 0.074, 0.038, 0.072], [0.17, 0.060, 0.034, 0.058], [0.19, 0.030, 0.020, 0.030]], 16, 6)), gelap, [0, 0.060, 0]);
      put(ihBall(0.046, 12, 8), kulit, [0, 0.068, 0.205]);
      if (tanduk === 1) put(dahan([[0, 0.095, 0.225], [0, 0.150, 0.275], [0, 0.215, 0.265]], 0.020, 0.012, 9, 7), gelap);
      else [-1, 1].forEach((s) => put(dahan([[s * 0.026, 0.085, 0.225], [s * 0.095, 0.150, 0.285], [s * 0.045, 0.215, 0.315]], 0.018, 0.012, 9, 7), gelap));
      [-1, 1].forEach((s) => [-0.07, 0.03, 0.13].forEach((z) => put(ihBone([[0, 0.012], [0.6, 0.011], [1, 0.013]], [s * 0.060, 0.045, z], [s * 0.118, 0.012, z + (z - 0.03) * 0.25], 8, 3), gelap)));
      const M = new T.Matrix4().compose(V(at), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(sk, sk, sk)), N = new T.Matrix4();
      g.forEach(([geo, mat, p, r, sc]) => { N.compose(V(p), new T.Quaternion().setFromEuler(new T.Euler(r[0], r[1], r[2])), V(sc)); geo.applyMatrix4(N); geo.applyMatrix4(M); b.add(geo, mat); });
    };
    return { T, V, lengkung, dahan, papan, kumbang, DATAR, R, PANJANG, Z };
  }

  IH.kamar = { alat };
})();
