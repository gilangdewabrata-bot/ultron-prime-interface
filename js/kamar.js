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

  // KAMAR SPARKY: beton biru dan kayu dari Menara Inti, perabot untuk kumbang rusa kecil
  function sparky(k) {
    const A = alat(k), { T, lengkung, dahan, papan, kumbang, PANJANG, DATAR } = A, { root, std, basic, texOf, add } = k;
    const b = ihBin(), rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const kayu = std('#7a4a2a', { roughness: 0.55 }), kayuMuda = std('#b9824e', { roughness: 0.6 }), kuningan = std('#c08a35', { metalness: 0.6, roughness: 0.34 }), biru = std('#1f6d9c', { roughness: 0.34 }),
      krem = std('#f3e6cf', { roughness: 0.9 }), koral = std('#e4604a', { roughness: 0.42 }), hijau = std('#3a9c63', { roughness: 0.6 }), malam = std('#22304a', { roughness: 0.4 }), putih = std('#f4f1ea', { roughness: 0.4 }), ungu = std('#8a5fc4', { roughness: 0.42 });

    // Lantai kayu ek
    const lantai = texOf(512, 512, (x, w, h) => {
      for (let i = 0; i < 8; i++) {
        const t = rnd(i + 3); x.fillStyle = `rgb(${178 + t * 26 | 0},${128 + t * 22 | 0},${80 + t * 18 | 0})`; x.fillRect(0, i * 64, w, 64);
        for (let j = 0; j < 9; j++) { x.fillStyle = `rgba(92,54,24,${0.05 + rnd(i * 9 + j) * 0.07})`; x.fillRect(0, i * 64 + 6 + rnd(i * 31 + j) * 52, w, 1.5 + rnd(j + i) * 2); }
        x.fillStyle = 'rgba(70,40,18,0.55)'; x.fillRect(0, i * 64, w, 2.5); x.fillRect((i * 197) % w, i * 64, 2.5, 64);
      }
    }, 5, 3.6);
    const fl = add(root, new T.PlaneGeometry(20, 14), new T.MeshStandardMaterial({ map: lantai, roughness: 0.55 }), 0, -0.002, 3.6);
    fl.rotation.x = -PI / 2;

    // Dinding beton biru dengan bekas papan cetakan, hangat di bagian bawah
    const beton = texOf(1024, 512, (x, w, h) => {
      x.fillStyle = '#6fb0cc'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) {
        const y = i * 32; x.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,255,255' : '20,62,92'},${0.03 + rnd(i + 40) * 0.08})`; x.fillRect(0, y, w, 32);
        for (let j = 0; j < 12; j++) { x.fillStyle = `rgba(20,62,92,${rnd(i * 12 + j) * 0.05})`; x.fillRect(rnd(i * 5 + j) * w, y + rnd(j + i * 3) * 30, 90 + rnd(j) * 260, 1.6); }
        x.fillStyle = 'rgba(16,58,88,0.30)'; x.fillRect(0, y, w, 2);
      }
      const gr = x.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(18,62,98,0.50)'); gr.addColorStop(0.55, 'rgba(18,62,98,0)'); gr.addColorStop(0.86, 'rgba(255,214,150,0.05)'); gr.addColorStop(1, 'rgba(255,210,140,0.55)');
      x.fillStyle = gr; x.fillRect(0, 0, w, h);
    });
    beton.wrapS = T.RepeatWrapping; beton.repeat.set(3, 1);
    const dg = new T.PlaneGeometry(PANJANG, 4.6, 72, 1); dg.translate(0, 3.56, 0);
    add(root, lengkung(dg), new T.MeshStandardMaterial({ map: beton, roughness: 0.9 }));

    // Keramik beralur biru laut. Alur berhenti di pelat rata sekitar lubang kecil
    const N = 95 * 4, kg = new T.PlaneGeometry(PANJANG, 1.2, N, 1); kg.translate(0, 0.62, 0);
    { const p = kg.attributes.position; for (let i = 0; i < p.count; i++) { const s = p.getX(i), a = ((s + PANJANG / 2) / PANJANG * 95) % 1, rata = Math.abs(s - 1.72) < 0.24; p.setZ(i, rata ? 0.012 : 0.034 * Math.sqrt(Math.max(0, 1 - Math.pow(a * 2 - 1, 2)))); } }
    b.add(lengkung(kg), biru);
    const garis = (r, y, z, rz = 1) => { const g = new T.CylinderGeometry(r, r, PANJANG, 8, 56, true); g.scale(1, 1, rz); g.rotateZ(PI / 2); g.translate(0, y, z); return lengkung(g); };
    b.add(garis(0.062, 1.265, 0.03, 0.9), kayu);
    b.add(garis(0.055, 0.045, 0.03, 0.8), kayu);
    add(root, garis(0.016, 1.342, 0.03), basic('#ffd894'));

    // Karpet bundar bergambar cangkang sayap
    const kar = texOf(512, 512, (x) => {
      // seluruh gambar terisi: tepi transparan membuat bingkai lama ikut terlihat
      x.fillStyle = '#e8d9bd'; x.fillRect(0, 0, 512, 512); x.translate(256, 256);
      x.fillStyle = '#1f8f8c'; x.beginPath(); x.arc(0, 0, 232, 0, 7); x.fill();
      x.strokeStyle = '#e8d9bd'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -96); x.lineTo(0, 232); x.stroke();
      x.beginPath(); x.arc(0, -330, 292, 0.72, PI - 0.72); x.stroke();
      x.lineWidth = 5; x.strokeStyle = 'rgba(232,217,189,0.6)';
      [70, 138].forEach((r) => [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(s * r * 0.92, -62 + r * 0.05); x.quadraticCurveTo(s * r * 1.35, 70, s * r * 0.62, 206 - r * 0.24); x.stroke(); }));
    });
    const karpet = add(root, new T.CircleGeometry(1.05, 56), new T.MeshStandardMaterial({ map: kar, roughness: 0.95 }), -0.15, 0.005, 0.18);
    karpet.rotation.x = -PI / 2;

    // Jendela bundar dalam bingkai kayu tebal
    const langit = texOf(256, 256, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#58b8f5'); gr.addColorStop(0.7, '#cdeeff'); gr.addColorStop(1, '#ffe9bd');
      x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffffff';
      [[92, 150], [178, 104]].forEach(([a, c]) => [[0, 0, 20], [21, 5, 15], [-21, 7, 14], [6, -10, 16]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(a + dx, c + dy, r, 0, 7); x.fill(); }));
      x.fillStyle = '#7fc09a'; x.beginPath(); x.moveTo(0, 226); x.quadraticCurveTo(70, 188, 140, 220); x.quadraticCurveTo(200, 240, 256, 204); x.lineTo(256, 256); x.lineTo(0, 256); x.fill();
    });
    add(root, new T.CircleGeometry(0.5, 56), new T.MeshBasicMaterial({ map: langit }), 0.95, 2.8, -2.255);
    b.add(new T.TorusGeometry(0.555, 0.085, 12, 48), kayu, [0.95, 2.8, -2.25]);
    b.add(new T.TorusGeometry(0.485, 0.022, 8, 48), kuningan, [0.95, 2.8, -2.185]);

    // Lubang bundar kecil bertepi tembaga
    const dark = texOf(64, 64, (x) => { const gr = x.createRadialGradient(32, 30, 4, 32, 32, 32); gr.addColorStop(0, '#120d0b'); gr.addColorStop(1, '#33231a'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); });
    add(root, new T.CircleGeometry(0.19, 40), new T.MeshBasicMaterial({ map: dark }), 1.72, 0.4, -2.262);
    b.add(new T.TorusGeometry(0.19, 0.024, 12, 48), std('#c8743c', { metalness: 0.55, roughness: 0.38 }), [1.72, 0.4, -2.255]);

    // Tiang kayu bercabang seperti tanduk rusa, menopang langit-langit
    const cincin = (p, r) => b.add(new T.TorusGeometry(r, 0.022, 7, 24), kuningan, p, [PI / 2, 0, 0]);
    b.add(dahan([[-1.84, -0.05, -2.10], [-1.90, 1.2, -2.12], [-1.76, 2.3, -2.12], [-1.16, 3.12, -2.10], [-0.35, 3.50, -2.08], [0.28, 3.46, -2.06]], 0.155, 0.055, 34, 12), kayu);
    b.add(dahan([[-1.34, 2.92, -2.11], [-1.22, 3.35, -2.11], [-1.30, 3.85, -2.10]], 0.085, 0.045), kayu);
    b.add(dahan([[-1.80, 2.0, -2.12], [-2.22, 2.62, -2.12], [-2.50, 3.45, -2.05]], 0.11, 0.05), kayu);
    b.add(dahan([[2.50, -0.05, -2.10], [2.58, 1.2, -2.12], [2.42, 2.3, -2.12], [1.98, 3.25, -2.10], [1.35, 3.72, -2.08], [0.80, 3.80, -2.06]], 0.165, 0.055, 34, 12), kayu);
    b.add(dahan([[2.47, 2.0, -2.12], [2.92, 2.75, -2.06], [3.05, 3.6, -1.98]], 0.11, 0.05), kayu);
    cincin([-1.875, 0.62, -2.11], 0.158); cincin([2.555, 0.62, -2.11], 0.168); cincin([-1.885, 1.5, -2.12], 0.142); cincin([2.565, 1.5, -2.12], 0.152);

    // Rak pendek dengan tiga kumbang mainan
    b.add(papan(1.16, 0.26, 0.05, 0.10), kayuMuda, [1.32, 1.66, -2.14], [PI / 2, 0, 0]);
    [0.94, 1.70].forEach((x) => b.add(ihBone([[0, 0.020], [1, 0.016]], [x, 1.50, -2.27], [x, 1.635, -2.10], 10, 2), kuningan));
    kumbang(b, [0.98, 1.685, -2.13], 0.75, 1.0, koral, malam, 1);
    kumbang(b, [1.34, 1.685, -2.15], 0.30, 1.0, putih, malam, 2);
    kumbang(b, [1.70, 1.685, -2.13], -0.60, 1.0, ungu, malam, 1);

    // Rak kiri: stoples getah pohon
    b.add(papan(1.02, 0.30, 0.06, 0.10), kayuMuda, [-2.92, 2.30, -2.10], [PI / 2, 0, 0]);
    [[-3.24, '#d8586f'], [-2.92, '#3f8fd0'], [-2.60, '#4fae68']].forEach(([x, c]) => {
      b.add(ihLoft([[0, 0.100, 0.100, 0.100], [0.03, 0.128, 0.128, 0.128], [0.22, 0.128, 0.128, 0.128], [0.27, 0.095, 0.095, 0.095]], 20, 8), std(c, { roughness: 0.18 }), [x, 2.33, -2.10]);
      b.add(ihLoft([[0, 0.100, 0.100, 0.100], [0.02, 0.108, 0.108, 0.108], [0.06, 0.100, 0.100, 0.100]], 18, 4), kayu, [x, 2.59, -2.10]);
    });
    // Soket cas berbentuk tapak tangan
    b.add(papan(0.34, 0.44, 0.05, 0.13), kayuMuda, [-2.42, 1.74, -2.26]);
    b.add(ihLens(0.088, 0.030), biru, [-2.42, 1.68, -2.245]);
    [-0.075, -0.025, 0.025, 0.075].forEach((x, i) => b.add(ihBone([[0, 0.020], [0.8, 0.021], [1, 0.012]], [-2.42 + x * 0.9, 1.75, -2.225], [-2.42 + x * 1.25, 1.86 + (i % 3 ? 0.03 : 0), -2.225], 10, 4), biru));

    // Sarang tidur: lingkar kayu berisi bantal
    b.add(new T.TorusGeometry(0.60, 0.19, 14, 36), kayuMuda, [-2.95, 0.20, -0.95], [PI / 2, 0, 0]);
    b.add(ihBall(0.56, 22, 10), krem, [-2.95, 0.20, -0.95], [0, 0, 0], [1, 0.42, 1]);
    b.add(ihBall(0.24, 14, 10), koral, [-3.12, 0.50, -1.12], [0.3, 0.4, 0.2], [1, 0.5, 0.8]);
    b.add(ihBall(0.22, 14, 10), biru, [-2.72, 0.47, -1.18], [0.4, -0.3, -0.2], [1, 0.5, 0.8]);

    // Lempar gelang: sepasang tanduk kayu di atas alas
    b.add(ihLoft([[0, 0.30, 0.30, 0.30], [0.03, 0.33, 0.33, 0.33], [0.07, 0.31, 0.31, 0.31], [0.09, 0.26, 0.26, 0.26]], 30, 6), kayuMuda, [2.95, 0, -0.75]);
    [-1, 1].forEach((s) => b.add(dahan([[2.95 + s * 0.08, 0.06, -0.75], [2.95 + s * 0.20, 0.36, -0.75], [2.95 + s * 0.17, 0.66, -0.75], [2.95 + s * 0.04, 0.84, -0.75]], 0.055, 0.030, 16, 9), kayu));
    [[koral, 1, 0.20, 0.28], [hijau, -1, 0.19, 0.24], [ungu, 1, 0.215, 0.40]].forEach(([m, s, x, y]) => b.add(new T.TorusGeometry(0.105, 0.024, 8, 24), m, [2.95 + s * x, y, -0.75], [PI / 2 + 0.12, s * 0.12, 0]));

    // Terowongan batang kayu untuk dipanjat
    const batang = (x, r, t) => ihLoft([[0, r, r, r], [0.04, r * 1.06, r * 1.02, r * 1.02], [t - 0.04, r * 1.02, r * 1.05, r], [t, r * 0.97, r * 0.97, r * 0.97]], 28, 8, false);
    { const g = batang(0, 0.46, 0.95), i = batang(0, 0.36, 0.95), ix = i.index; for (let q = 0; q < ix.count; q += 3) { const a = ix.getX(q); ix.setX(q, ix.getX(q + 1)); ix.setX(q + 1, a); } i.computeVertexNormals();
      [g, i].forEach((e, n) => { e.rotateX(PI / 2); b.add(e, n ? kayuMuda : kayu, [4.15, 0.44, -0.70], [0, 2.6, 0]); });
      [0, 0.95].forEach((z) => { const e = new T.TorusGeometry(0.415, 0.055, 8, 32); e.translate(0, 0, z); b.add(e, krem, [4.15, 0.44, -0.70], [0, 2.6, 0]); }); }

    // Pakis dalam pot
    b.add(ihLoft([[0, 0.15, 0.15, 0.15], [0.05, 0.18, 0.18, 0.18], [0.30, 0.235, 0.235, 0.235], [0.36, 0.25, 0.25, 0.25], [0.40, 0.22, 0.22, 0.22]], 26, 9), koral, [3.35, 0, -1.55]);
    for (let i = 0; i < 11; i++) b.add(ihLeaf(0.62 + rnd(i) * 0.25, 0.085, 0.022, { n: 6, peak: 0.45, arch: 0.20, rise: -0.16, cup: 0.02, root: 0.25 }), i % 3 ? hijau : std('#62b36f', { roughness: 0.6 }), [3.35, 0.37, -1.55], [0, i * 2.4, 0.75 + rnd(i + 9) * 0.4]);

    b.into(root);
    return A;
  }

  IH.kamar = { alat, sparky };
})();
