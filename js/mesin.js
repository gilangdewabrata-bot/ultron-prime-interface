// =========================================================================
// MESIN (v13.2.0): bahasa bentuk tubuh mekanis asli semesta ini. Dipakai js/titan.js dan tubuh semua klan.
// Kerangka diambil dari bangun ruang: simpul, batang, dan muka dihitung, bukan dikira-kira.
// Semua bentuk tertutup dan sudutnya dipotong tumpul.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, V = (a) => new THREE.Vector3(a[0], a[1], a[2]), G = (1 + Math.sqrt(5)) / 2;
  const campur = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const geser = (a, d, k) => [a[0] + d[0] * k, a[1] + d[1] * k, a[2] + d[2] * k];

  // Kerangka acuan dari A ke B: y sepanjang garis, z sedekat mungkin ke arah f
  function acuan(A, B, f) {
    const y = V(B).sub(V(A)).normalize(), z = V(f || [0, 0, 1]); z.addScaledVector(y, -z.dot(y));
    if (z.length() < 0.02) z.set(1, 0, 0).addScaledVector(y, -y.x); z.normalize();
    return new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z).setPosition(A[0], A[1], A[2]);
  }
  const titik = (M, p) => V(p).applyMatrix4(M).toArray();
  const arah = (M, p) => V(p).transformDirection(M).toArray();

  // Keping: bidang banyak sudut yang tebal, sudutnya dipotong, tepinya miring
  function keping(pts, d, o) {
    o = o || {}; const s = new THREE.Shape(), n = pts.length, c = o.sudut === undefined ? 0.16 : o.sudut, bv = o.miring === undefined ? Math.min(0.016, d * 0.35) : o.miring;
    pts.forEach((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], m = (q) => [p[0] + (q[0] - p[0]) * c, p[1] + (q[1] - p[1]) * c], u = m(a), v = m(b); if (i) s.lineTo(u[0], u[1]); else s.moveTo(u[0], u[1]); s.lineTo(v[0], v[1]); });
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.002, d - bv * 2), bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: 1, curveSegments: 1 });
    g.translate(0, 0, bv); g.clearGroups(); return g;
  }
  const kotak = (w, h, d, o) => keping([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], d, o);
  const segi = (n, r, d, o) => keping(Array.from({ length: n }, (_, i) => { const a = PI / 2 + i / n * PI * 2; return [Math.cos(a) * r, Math.sin(a) * r]; }), d, o);

  // Batang penghubung dengan kerah di kedua ujung
  function batang(b, A, B, r, mat, kerah) {
    b.add(ihBone([[0, r], [1, r]], A, B, 8, 1), mat);
    if (kerah) [[0.10, 0.17], [0.83, 0.90]].forEach((q) => b.add(ihBone([[0, r * 1.35], [0.5, r * 1.6], [1, r * 1.35]], campur(A, B, q[0]), campur(A, B, q[1]), 8, 2), kerah));
  }
  // Piston: tabung, leher, batang licin, dan dua mata pasak
  function piston(b, A, B, r, tabung, licin, t) {
    t = t || 0.56;
    b.add(ihBone([[0, r * 0.8], [0.06, r], [0.86, r], [0.90, r * 1.22], [1, r * 1.22]], A, campur(A, B, t), 10, 4), tabung);
    b.add(ihBone([[0, r * 0.52], [1, r * 0.52]], campur(A, B, t * 0.96), B, 8, 1), licin);
    [A, B].forEach((p) => b.add(ihBall(r * 1.15, 9, 7), tabung, p));
  }
  function selang(b, P, r, mat, n) { b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(V)), n || 10, r, 6, false), mat); }
  // Engsel bersumbu x pada acuan M: poros, dua tutup, gelang gigi
  function engsel(b, p, ax, r, w, fr, tutup, gigi) {
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), V(ax).normalize()), M = new THREE.Matrix4().compose(V(p), q, new THREE.Vector3(1, 1, 1));
    const taruh = (g, z, mat) => { g.translate(0, 0, z); g.applyMatrix4(M); b.add(g, mat); };
    taruh(segi(10, r, w * 2, { sudut: 0.2 }), -w, fr);
    [1, -1].forEach((s) => { const g = segi(6, r * 0.86, 0.030, { sudut: 0.22 }); if (s < 0) g.rotateY(PI); taruh(g, s * w, tutup); const c = segi(6, r * 0.40, 0.022, { sudut: 0.22 }); if (s < 0) c.rotateY(PI); taruh(c, s * (w + 0.024), fr); });
    if (gigi) { const g = makeGearGeo(r * 1.16, r * 0.96, 12, w * 0.5); g.center(); taruh(g, 0, gigi); }
  }

  // ---------- bangun ruang ----------
  const putaran = (L) => L.reduce((o, v) => o.concat([v, [v[2], v[0], v[1]], [v[1], v[2], v[0]]]), []);
  const BANGUN = {
    tetra: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]],
    okta: putaran([[1, 0, 0], [-1, 0, 0]]),
    kubokta: putaran([[1, 1, 0], [1, -1, 0], [-1, 1, 0], [-1, -1, 0]]),
    ikosa: putaran([[0, 1, G], [0, 1, -G], [0, -1, G], [0, -1, -G]])
  };
  // Simpul, batang, muka. M memindahkan dan membentuk ulang bangun supaya pas menjadi badan
  function bangun(nama, M) {
    const v0 = BANGUN[nama].map((a) => V(a).normalize()), E = [], n = v0.length; let m = 9;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) m = Math.min(m, v0[i].distanceTo(v0[j]));
    const sisi = (i, j) => i !== j && v0[i].distanceTo(v0[j]) < m * 1.01;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (sisi(i, j)) E.push([i, j]);
    const F = [], ada = new Set();
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
      const c = new THREE.Vector3().crossVectors(v0[j].clone().sub(v0[i]), v0[k].clone().sub(v0[i])); if (c.length() < 1e-6) continue; c.normalize(); let d = c.dot(v0[i]); if (d < 0) { c.negate(); d = -d; }
      if (v0.some((p) => p.dot(c) > d + 1e-5)) continue;
      const isi = v0.map((p, x) => x).filter((x) => Math.abs(v0[x].dot(c) - d) < 1e-5), kunci = isi.join(); if (ada.has(kunci)) continue; ada.add(kunci);
      const u = v0[isi[0]].clone().addScaledVector(c, -d).normalize(), w = new THREE.Vector3().crossVectors(c, u);
      F.push(isi.sort((a, b) => Math.atan2(v0[a].dot(w), v0[a].dot(u)) - Math.atan2(v0[b].dot(w), v0[b].dot(u))));
    }
    const P = v0.map((p) => p.clone().applyMatrix4(M).toArray()); return { P, E, F };
  }
  // Panel yang mengisi muka bangun, menyisakan celah di sepanjang batang
  function panel(P, isi, kecil, keluar, tebal) {
    const c = isi.reduce((s, i) => geser(s, P[i], 1 / isi.length), [0, 0, 0]), a = V(P[isi[0]]).sub(V(c)), e = V(P[isi[1]]).sub(V(c)), z = new THREE.Vector3().crossVectors(a, e).normalize(), x = a.clone().normalize(), y = new THREE.Vector3().crossVectors(z, x);
    const pts = isi.map((i) => { const d = V(P[i]).sub(V(c)); return [d.dot(x) * kecil, d.dot(y) * kecil]; }), g = keping(pts, tebal);
    g.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(c[0] + z.x * keluar, c[1] + z.y * keluar, c[2] + z.z * keluar)); return { g, c: geser(c, z.toArray(), keluar + tebal), n: z.toArray() };
  }

  // Zirah ruas: keping bertingkat mengelilingi tulang. sisi: [sudut, u0, u1, lebar0, lebar1, jarak0, jarak1, tebal, bahan]
  function zirah(b, A, B, f, k, sisi) {
    const M = acuan(A, B, f), L = V(B).distanceTo(V(A));
    sisi.forEach((q) => {
      const d = [Math.sin(q[0]), 0, Math.cos(q[0])], p = titik(M, [d[0] * q[5] * k, q[1] * L, d[2] * q[5] * k]), r = titik(M, [d[0] * q[6] * k, q[2] * L, d[2] * q[6] * k]), h = V(r).distanceTo(V(p)), a = q[3] * k / 2, c = q[4] * k / 2;
      const g = keping([[-a * 0.72, 0], [a * 0.72, 0], [a, h * 0.16], [c, h * 0.80], [c * 0.62, h], [-c * 0.62, h], [-c, h * 0.80], [-a, h * 0.16]], q[7] * k); g.applyMatrix4(acuan(p, r, arah(M, d))); b.add(g, q[8]);
    });
    return M;
  }

  // =======================================================================
  // TUBUH (v13.3.0): badan mesin asli di balik cangkang serangga. Dipanggil ihBin setiap kali sebuah kerangka gelap
  // ditambahkan, jadi setiap celah di antara pelat klan mana pun memperlihatkan anyaman segitiga yang sama.
  // Cangkang berbeda-beda, tubuh di dalamnya satu keluarga. Segitiga dipilih karena tidak bisa berubah bentuk tanpa mengubah
  // panjang batangnya, aturan yang sama dengan rangka Titan.
  // =======================================================================
  function tubuh(b, geo, mat, M) {
    const B = ihBuild, m = B && B.m; if (!m || isSilhouette || ihRingan || isLineupActive() || (mat !== m.frame && mat !== m.joint) || mat === m.secondary) return;
    if (B.id === 'megababy' || (B.phase === 0 && B.id === 'sparky')) return;   // Titan punya rangkanya sendiri; Sparky Baby adalah bintang film
    const S = geo.userData.loft.map((q) => [q[0], q[1], q[2], q[3] === undefined ? q[2] : q[3], q[4] || 0, q[5] || 0, q[6] || 2]), n = S.length - 1;
    const R = Math.max(...S.map((q) => Math.max(q[1], q[2], q[3]))), y0 = S[0][0], H = S[n][0] - y0, T = geo.userData.letak ? M.clone().multiply(geo.userData.letak) : M.clone();
    const baja = m.rangka || (m.rangka = new THREE.MeshStandardMaterial({ color: 0x8792a8, metalness: 0.86, roughness: 0.34 }));
    const taruh = (g, bahan) => { g.applyMatrix4(T); b.add(g, bahan); };
    if (R < 0.085) {   // tulang anggota badan: tiga kabel otot dan dua kerah
      if (H < 0.11 || n > 3) return; const r = S[0][1];
      for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + 0.5, g = new THREE.CylinderGeometry(r * 0.30, r * 0.30, H * 0.94, 5, 1); g.translate(Math.sin(a) * r * 0.98, y0 + H / 2, Math.cos(a) * r * 0.98); taruh(g, baja); }
      return;
    }
    if (R < 0.17 || H < 0.40) return;
    const bayi = B.phase === 0, N = bayi ? 6 : 8, putar = PI / 2, r = Math.min(0.017, Math.max(0.009, R * 0.036));
    const U = (v) => { const y = y0 + H * v; let i = 0; while (i < n - 1 && S[i + 1][0] < y) i++; return i + Math.min(1, Math.max(0, (y - S[i][0]) / Math.max(1e-5, S[i + 1][0] - S[i][0]))); };
    const di = (v, a, o) => ihPoint(S, U(v), a, o === undefined ? r * 0.25 : o), v0 = 0.06, v1 = 0.94, hp = window.innerWidth < 768, rows = bayi || hp ? 7 : 10, sisi = hp ? 4 : 5;
    for (let i = 0; i < N; i++) [1, -1].forEach((s) => taruh(IH.pahat.selang(Array.from({ length: rows + 1 }, (_, j) => { const v = j / rows; return di(v0 + (v1 - v0) * v, (i / N) * PI * 2 + s * putar * v); }), () => r, rows, sisi), baja));
    const baris = Math.round(2 * putar / (PI * 2 / N));   // baris persilangan dua arah anyaman
    for (let q = 1; q < baris; q++) {
      const v = v0 + (v1 - v0) * q / baris, L = Array.from({ length: 24 }, (_, j) => new THREE.Vector3(...di(v, j / 24 * PI * 2)));
      taruh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L, true), hp ? 18 : 24, r * 0.8, sisi, true), baja);
      for (let i = 0; i < N; i++) { const a = (i + (q % 2) * 0.5) / N * PI * 2 , g = ihBall(r * 2.1, hp ? 5 : 6, hp ? 4 : 5), p = di(v, a); g.translate(p[0], p[1], p[2]); taruh(g, (i + q) % 3 ? mat : m.core); }
    }
    // Roda gigi yang berputar, duduk di persilangan anyaman di sisi badan. Hanya di kerangka terbesar
    if (bayi || b.roda || R < 0.26 || !B.rig) return; b.roda = true; b.gerak = b.gerak || [];
    const RODA = [[1.02, 0.30, 1], [-1.02, 0.30, -1], [1.35, 0.62, -1], [-1.35, 0.62, 1], [0.42, 0.90, -1], [-0.42, 0.90, 1]]; if (B.id === 'turbo' && B.phase === 1) RODA.length = 4;   // kerah Turbo sudah menutup dadanya
    RODA.forEach(([a, v, arahnya]) => {
      const p = V(di(v, a, 0)).applyMatrix4(T), z = V(di(v, a, 1)).applyMatrix4(T).sub(p).normalize(), k = Math.min(0.082, R * 0.19), g = makeGearGeo(k, k * 0.80, 12, 0.022), o = new THREE.Group(), w = new THREE.Mesh(g, baja);
      g.center(); o.position.copy(p).addScaledVector(z, 0.006); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), z); o.add(w); b.gerak.push(o); B.rig.spinners.push({ mesh: w, dir: arahnya * 0.9, zSpin: true });
    });
  }
  IH.tubuh = tubuh;

  IH.mesin = { V, G, campur, geser, acuan, titik, arah, keping, kotak, segi, batang, piston, selang, engsel, bangun, panel, zirah };
})();
