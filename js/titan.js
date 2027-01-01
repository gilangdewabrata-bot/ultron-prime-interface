// =========================================================================
// TITAN (v13.5.0): badan Pintu 12, Gabungan 4 Robot. Bukan manusia: makhluk beruas dari masa paling awal.
// Bentuknya lahir dari satu nomor benih, jadi bentuk yang sama selalu bisa dipanggil lagi.
//   1. Tulang : satu garis lengkung yang dibagi menjadi ruas. Jumlah ruas, kaki, dan mata diambil dari benih.
//   2. Mesin  : tiap ruas adalah cincin enam titik. Dua cincin disambung dua belas batang miring, jadi semua mukanya segitiga.
//   3. Cangkang: zirah hidup yang bertindih dari kepala ke ekor. Celahnya memperlihatkan mesin di dalam.
//   4. Gerak  : kaki dan sirip bergerak berurutan seperti gelombang, cara jalan makhluk berkaki banyak.
// Kepala kelompok Sparky, inti Doc-Bot, rangka Gearbox, kaki Turbo. Perkakas: js/mesin.js dan IH.pahat.
// =========================================================================
const IH_TITAN_ASLI = { tulang: (...x) => ihBone(...x), bola: (...x) => ihBall(...x) };   // perkakas js/sim.js sebelum dihemat
(function () {
  'use strict';
  const PI = Math.PI, cos = Math.cos, sin = Math.sin, abs = Math.abs, min = Math.min, max = Math.max;
  const { campur, geser, acuan, titik, segi, batang, piston, selang, bangun } = IH.mesin, { mulai, nyala, mataBaru } = IH.pahat;
  // Di layar HP bulatannya lebih hemat; susunan partnya tetap sama
  const hp = () => window.innerWidth < 768, ihBone = (S, P, Q, seg, rows) => IH_TITAN_ASLI.tulang(S, P, Q, hp() ? max(5, Math.round(seg * 0.72)) : seg, rows), ihBall = (r, a, c) => IH_TITAN_ASLI.bola(r, hp() ? max(6, Math.round(a * 0.72)) : a, hp() ? max(4, Math.round(c * 0.72)) : c);
  const halus = (x) => { x = min(1, max(0, x)); return x * x * (3 - 2 * x); };
  const acakDari = (n) => { let s = (n * 2654435761 >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  // ---------- pilihan bentuk ----------
  // Garis tulang [z, y] dari ekor ke kepala dalam ukuran satu badan. kaki: bagian tulang yang menapak
  const TULANG = {
    rendah: { garis: [[-1.05, 0.34], [-0.55, 0.50], [0, 0.56], [0.55, 0.50], [1.00, 0.40]], kaki: [0.12, 0.84] },
    tegak: { garis: [[-1.15, 0.50], [-0.70, 0.62], [-0.20, 0.64], [0.18, 0.86], [0.26, 1.30], [0.34, 1.72]], kaki: [0.10, 0.58] },
    busur: { garis: [[-0.95, 0.44], [-0.68, 0.92], [-0.20, 1.24], [0.30, 1.22], [0.66, 0.94], [0.92, 0.66]], kaki: [0.08, 0.90] },
    kobra: { garis: [[-0.62, 1.52], [-0.98, 1.14], [-0.88, 0.70], [-0.40, 0.56], [0.10, 0.66], [0.30, 1.08], [0.34, 1.52]], kaki: [0.34, 0.68] },
    renang: { garis: [[-1.20, 1.06], [-0.70, 0.90], [-0.15, 0.94], [0.35, 1.12], [0.72, 1.36]], kaki: null },
    menara: { garis: [[-0.46, 0.50], [-0.30, 0.86], [-0.06, 1.20], [0.10, 1.56], [0.14, 1.96]], kaki: [0.02, 0.44] }
  };
  const DEPAN = ['gulung', 'sabit', 'kipas'], EKOR = ['kipas', 'lentera', 'cambuk', 'bulat'], PUNGGUNG = ['polos', 'layar', 'tangkai', 'gerbang'];
  const NAMA = { tulang: { rendah: 'rendah dan lebar', tegak: 'separuh badannya berdiri', busur: 'melengkung seperti jembatan', kobra: 'ekor dan lehernya sama-sama naik', renang: 'melayang', menara: 'tegak dengan kaki di bawah' }, depan: { gulung: 'belalai yang menggulung', sabit: 'lengan lipat bertiga', kipas: 'lengan kipas' } };
  // fase: [tinggi dunia, ruas, pasang kaki, mata]
  const FASE = [[1.62, [6, 7], [3, 4], [3, 5]], [2.05, [8, 9], [4, 5], [5, 5]], [2.30, [9, 11], [4, 6], [5, 8]], [2.52, [12, 14], [6, 7], [8, 12]]];
  // Delapan bentuk awal. Sisanya lahir dari benih
  const AWAL = [
    [{ tulang: 'rendah', lebar: 1.34, ruas: 7, kaki: 4, mata: 5, depan: 'gulung', ekor: 'bulat', punggung: 'polos', perisai: 1.25 }, { tulang: 'busur', lebar: 0.96, ruas: 7, kaki: 4, mata: 3, depan: 'kipas', ekor: 'lentera', punggung: 'tangkai', perisai: 0.95 }],
    [{ tulang: 'renang', lebar: 1.10, ruas: 9, kaki: 0, mata: 5, depan: 'gulung', ekor: 'kipas', punggung: 'polos', perisai: 1.05 }, { tulang: 'kobra', lebar: 0.92, ruas: 9, kaki: 4, mata: 5, depan: 'sabit', ekor: 'lentera', punggung: 'polos', perisai: 1.10 }],
    [{ tulang: 'tegak', lebar: 1.14, ruas: 10, kaki: 4, mata: 5, depan: 'sabit', ekor: 'bulat', punggung: 'layar', perisai: 1.15 }, { tulang: 'busur', lebar: 1.12, ruas: 11, kaki: 6, mata: 8, depan: 'gulung', ekor: 'cambuk', punggung: 'tangkai', perisai: 1.20 }],
    [{ tulang: 'tegak', lebar: 1.24, ruas: 13, kaki: 6, mata: 8, depan: 'gulung', ekor: 'kipas', punggung: 'gerbang', perisai: 1.40 }, { tulang: 'menara', lebar: 1.18, ruas: 12, kaki: 6, mata: 12, depan: 'kipas', ekor: 'lentera', punggung: 'gerbang', perisai: 1.30 }]];
  const HADAP = -0.62;   // sedikit menyamping supaya panjang badannya terbaca dari depan
  function gen(fase, v, nomor) {
    if (nomor === undefined) nomor = IH.benihTitan || 0;
    if (!nomor) return Object.assign({ benih: fase * 2 + (v === 'B' ? 1 : 0) + 101 }, AWAL[fase][v === 'B' ? 1 : 0]);
    const r = acakDari(nomor * 16 + fase * 2 + (v === 'B' ? 1 : 0)), p = (L) => L[Math.floor(r() * L.length)], n = (L) => L[0] + Math.floor(r() * (L[1] - L[0] + 1)), F = FASE[fase]; for (let i = 0; i < 6; i++) r();
    const calon = () => { const tulang = p(Object.keys(TULANG));
      return { benih: nomor, tulang, lebar: (tulang === 'rendah' ? 1.15 : 0.90) + r() * 0.32, ruas: n(F[1]), kaki: TULANG[tulang].kaki ? n(F[2]) : 0, mata: p([3, 5, 8, 12].filter((x) => x >= F[3][0] && x <= F[3][1])), depan: p(DEPAN), ekor: p(EKOR), punggung: fase === 3 ? 'gerbang' : p(PUNGGUNG.slice(0, 3)), perisai: 0.95 + r() * 0.45 }; };
    let G = calon(); for (let i = 0; i < 40 && periksa(G, fase).length; i++) G = calon();   // benih yang sama selalu berhenti di bentuk yang sama
    return G;
  }

  // ---------- anatomi: data murni, tanpa bahan dan tanpa layar ----------
  // Semua yang perlu diketahui dunia tentang makhluk ini: ruas, tapak, konektor, titik berat, dan batas berdirinya.
  const di = (q, x, y, z) => [q.p[0] + x, q.p[1] + q.d[1] * y + q.t[1] * (z || 0), q.p[2] + q.d[2] * y + q.t[2] * (z || 0)];
  const sela = (C, i, f) => { const a = C[i], c = C[min(C.length - 1, i + 1)]; return { u: a.u + (c.u - a.u) * f, p: campur(a.p, c.p, f), t: a.t, d: campur(a.d, c.d, f), w: a.w + (c.w - a.w) * f, h: a.h + (c.h - a.h) * f }; };
  const SOKET = [8, 12, 16, 24];
  function anatomi(G, fase) {
    const K = FASE[fase][0], D = TULANG[G.tulang], n = G.ruas, X = new THREE.Vector3(1, 0, 0), C = [], kaki = [], soket = [];
    const kurva = new THREE.CatmullRomCurve3(D.garis.map((q) => new THREE.Vector3(0, q[1] * K, q[0] * K)), false, 'centripetal'), L = kurva.getLength() / n;
    for (let i = 0; i <= n; i++) {
      const u = i / n, p = kurva.getPointAt(u), t = kurva.getTangentAt(u), d = new THREE.Vector3().crossVectors(t, X).normalize();
      const w = K * 0.215 * G.lebar * (0.46 + 0.54 * Math.pow(sin(PI * min(1, 0.16 + u * 0.72)), 0.9)) * (1 + 0.10 * sin(u * 9 + G.benih)); C.push({ u, p: p.toArray(), t: t.toArray(), d: d.toArray(), w, h: w * (G.tulang === 'rendah' ? 0.52 : 0.74) });
    }
    for (let k = 0; k < G.kaki; k++) {   // sisi kanan saja, sisi kiri adalah cerminnya
      const v = G.kaki > 1 ? k / (G.kaki - 1) : 0.5, u = D.kaki[0] + (D.kaki[1] - D.kaki[0]) * v, q = sela(C, Math.floor(u * n), u * n % 1), p = di(q, q.w * 0.60, -q.h * 0.42), sapu = (v - 0.48) * 0.86 * K, jauh = q.w + K * (0.40 + 0.07 * sin(k * 2.1 + G.benih));
      kaki.push({ v, q, pangkal: p, lutut: [q.w + K * 0.24, max(p[1] + K * 0.20, K * 0.50), p[2] + sapu * 0.45], pergelangan: [jauh * 1.03, K * 0.21, p[2] + sapu * 0.86], tapak: [jauh, K * 0.030, p[2] + sapu], tebal: K * (0.058 + 0.026 * sin(PI * (0.25 + 0.6 * v))) * (4.6 / (3.4 + G.kaki * 0.3)) });
    }
    const pasang = SOKET[fase] / 2;
    for (let i = 0; i < pasang; i++) {
      const u = 0.06 + 0.86 * (i + 0.5) / pasang, q = sela(C, Math.floor(u * n), u * n % 1), a = 0.62 + (i % 2) * 0.34;
      [1, -1].forEach((s) => soket.push({ nomor: soket.length + 1, jenis: 'B-BALL', u, letak: di(q, s * sin(a) * q.w * 1.02, cos(a) * q.h * 1.02), arah: [s * sin(a), q.d[1] * cos(a), q.d[2] * cos(a)] }));
    }
    // titik berat dari isi tiap ruas ditambah kepala. Badannya setangkup, jadi yang perlu dijaga hanya arah depan belakang
    let m = 0, y = 0, z = 0; const isi = (v, p) => { m += v; y += v * p[1]; z += v * p[2]; };
    for (let i = 0; i < n; i++) { const q = sela(C, i, 0.5); isi(PI * q.w * q.h * L, q.p); } { const q = C[n], r = q.w * 1.5 * G.perisai; isi(1.6 * r * r * r * 0.5, geser(q.p, q.t, L)); }
    const berat = [0, y / m, z / m], Z = kaki.map((k) => k.tapak[2]), batas = Z.length ? [min(...Z), max(...Z)] : null;
    return { K, L, C, kaki, soket, berat, batas, sisa: batas ? min(berat[2] - batas[0], batas[1] - berat[2]) / K : 0 };
  }
  // Empat syarat sebelum sebuah bentuk boleh tampil
  function periksa(G, fase) {
    const A = anatomi(G, fase), salah = [], jarak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    if (A.batas && A.sisa < 0.10) salah.push('titik berat terlalu dekat ke tepi tapak');
    for (let i = 1; i < A.kaki.length; i++) if (abs(A.kaki[i].tapak[2] - A.kaki[i - 1].tapak[2]) < A.K * 0.10) { salah.push('dua tapak berebut tempat'); break; }
    for (let i = 0; i < A.soket.length; i++) for (let j = i + 1; j < A.soket.length; j++) if (jarak(A.soket[i].letak, A.soket[j].letak) < A.K * 0.070) { salah.push('dua konektor bertindih'); i = 99; break; }
    if (A.C.some((q) => q.p[1] - q.h * 1.1 < A.K * 0.03)) salah.push('perut menyentuh lantai');
    return salah;
  }

  // ---------- bahan ----------
  // Cangkang memakai satu bahan; warnanya berpindah perlahan dari klan ke klan sepanjang badan
  const KULIT = { A: ['gearbox', 'A'], B: ['docbot', 'B'] };
  const WARNA = { A: [0xa8660a, 0x14553c, 0x0f4462, 0x7d2c08], B: [0x94503f, 0x54429c, 0x23688c, 0x8a3454] };
  function bahan(m, A, fase) {
    if (isSilhouette) { const a = m.armor; return { kulit: a, baja: a, gelap: a, cu: a, lensa: a }; }
    const k = (c, met, rough, em) => new THREE.MeshPhysicalMaterial({ color: c, metalness: met, roughness: rough, clearcoat: 0.5, clearcoatRoughness: 0.24, emissive: c, emissiveIntensity: em });
    const kulit = new THREE.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, metalness: 0.38, roughness: 0.34, clearcoat: 0.85, clearcoatRoughness: 0.16 }), q = KULIT[A ? 'A' : 'B'];
    IH.kulit.pasang({ armor: kulit, secondary: new THREE.MeshStandardMaterial() }, q[0], q[1], max(1, fase), ihRingan);
    return A ? { kulit, baja: k(0x8d97aa, 0.92, 0.30, 0.03), gelap: k(0x1f2634, 0.80, 0.44, 0.05), cu: k(0xb8682f, 0.80, 0.34, 0.10), lensa: k(0x0b1220, 0.60, 0.10, 0.02) }
      : { kulit, baja: k(0xa79cb6, 0.92, 0.26, 0.04), gelap: k(0x2c2642, 0.78, 0.42, 0.06), cu: k(0xb06c5c, 0.84, 0.30, 0.08), lensa: k(0x120c22, 0.60, 0.10, 0.02) };
  }
  // Pengumpul cangkang: semua lembar satu kelompok menjadi satu mesh berwarna titik
  function tas(B) {
    const P = [], U = [], C = [], I = [];
    return {
      // titik(s, a): letak titik luar dan dalam. s sepanjang badan 0..1, a melintang -1..1
      lembar(f, n, k, warna, ukur) {
        n = ihFokus(n, 4); k = ihFokus(k, 3); const d = P.length / 3, W = n + 1, H = k + 1, kotak = 2 * W * H;
        for (let sisi = 0; sisi < 2; sisi++) for (let j = 0; j <= k; j++) for (let i = 0; i <= n; i++) { const a = i / n * 2 - 1, s = j / k, p = f(s, a, sisi), c = warna(s, a, sisi); P.push(p[0], p[1], p[2]); C.push(c[0], c[1], c[2]); U.push(a * ukur[0], s * ukur[1]); }
        for (let sisi = 0; sisi < 2; sisi++) for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const a = d + sisi * W * H + j * W + i, b = a + 1, c = a + W, e = c + 1; if (sisi) I.push(a, c, b, b, c, e); else I.push(a, b, c, b, e, c); }
        // tepi: titik digandakan supaya tepinya tajam dan tetap tertutup
        const tepi = []; for (let i = 0; i < n; i++) tepi.push([0, i, 0, i + 1]); for (let j = 0; j < k; j++) tepi.push([j, n, j + 1, n]); for (let i = n; i > 0; i--) tepi.push([k, i, k, i - 1]); for (let j = k; j > 0; j--) tepi.push([j, 0, j - 1, 0]);
        let e = d + kotak; tepi.forEach(([j0, i0, j1, i1]) => { [[j0, i0, 0], [j1, i1, 0], [j0, i0, 1], [j1, i1, 1]].forEach(([j, i, s]) => { const q = (d + s * W * H + j * W + i) * 3; P.push(P[q], P[q + 1], P[q + 2]); C.push(C[q] * 0.7, C[q + 1] * 0.7, C[q + 2] * 0.7); U.push(0, 0); }); I.push(e, e + 2, e + 1, e + 1, e + 2, e + 3); e += 4; });
      },
      ke(g) {
        if (!I.length) return; const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); if (!isSilhouette) q.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
        q.setIndex(I); q.computeVertexNormals(); const o = new THREE.Mesh(q, B.kulit); o.castShadow = true; g.add(o);
      }
    };
  }

  function rakit(T, B, G, fase, A) {
    const { b, rig } = T, r = acakDari(G.benih * 7 + 3), F = FASE[fase], K = F[0], n = G.ruas, body = T.body, w = habBag();
    const palet = WARNA[A ? 'A' : 'B'].map((h) => new THREE.Color(h).lerp(new THREE.Color(h).convertSRGBToLinear(), 0.62)), teal = new THREE.Color(A ? 0x04090c : 0x0c0718);
    const warnaDi = (t) => { const x = min(0.999, max(0, t)) * 3, i = Math.floor(x); return palet[i].clone().lerp(palet[i + 1], halus(x - i)); };
    // pewarna cangkang: pangkal gelap, tengah warna klan, tepi belakang menyala
    const cat = (t, kuat) => { const c = warnaDi(t), o = new THREE.Color(); return (s, a, sisi) => { if (sisi) { o.copy(teal).multiplyScalar(0.8); return [o.r, o.g, o.b]; } const e = halus((abs(a) - 0.50) / 0.5), p = halus((s - 0.72) / 0.2); o.copy(c).lerp(teal, 0.62 * e + 0.30 * (1 - halus(s / 0.3))).multiplyScalar(1 + (kuat === undefined ? 0.45 : kuat) * p * (1 - e)); return [o.r, o.g, o.b]; }; };

    // ---------- 1. tulang: dihitung di anatomi() ----------
    const AN = anatomi(G, fase), { C, L } = AN;
    const antara = (i, f) => sela(C, i, f);

    // ---------- 2. mesin di dalam ----------
    const cincin = C.map((q, i) => Array.from({ length: 6 }, (_, j) => { const a = (j + (i % 2) * 0.5) / 6 * PI * 2; return di(q, sin(a) * q.w * 0.66, cos(a) * q.h * 0.66); })), rb = K * 0.0085;
    for (let i = 0; i <= n; i++) for (let j = 0; j < 6; j++) {
      batang(b, cincin[i][j], cincin[i][(j + 1) % 6], rb, B.baja); b.add(new THREE.IcosahedronGeometry(rb * 2.3, 0), (i + j) % 3 ? B.gelap : B.cu, cincin[i][j]);
      if (i < n) { const k = i % 2 ? 1 : 5; batang(b, cincin[i][j], cincin[i + 1][j], rb, B.baja); batang(b, cincin[i][j], cincin[i + 1][(j + k) % 6], rb, B.gelap); }
    }
    for (let i = 0; i < n; i++) {
      const a = C[i], c = C[i + 1];
      b.add(ihBone([[0, a.w * 0.20], [0.22, a.w * 0.30], [0.5, a.w * 0.19], [0.78, c.w * 0.30], [1, c.w * 0.20]], a.p, c.p, 12, 8), B.gelap);   // ruas tulang seperti gelendong
      [1, -1].forEach((s) => { piston(b, di(a, s * a.w * 0.34, -a.h * 0.44), di(c, s * c.w * 0.34, -c.h * 0.44), K * 0.0105, B.gelap, B.baja); selang(b, [di(a, s * a.w * 0.24, a.h * 0.30), di(antara(i, 0.5), s * a.w * 0.44, a.h * 0.36), di(c, s * c.w * 0.24, c.h * 0.30)], K * 0.0075, B.cu, 7); });
      if (i % 2 && a.w > K * 0.13) [1, -1].forEach((s) => {   // roda gigi di sisi perut, terlihat dari celah cangkang
        const g = new THREE.Group(), o = new THREE.Group(), q = ihBin(), y = makeGearGeo(a.h * 0.40, a.h * 0.32, 12, K * 0.016); y.center(); q.add(y, B.baja); q.add(segi(6, a.h * 0.20, K * 0.026).translate(0, 0, -K * 0.006), B.cu); q.into(g); o.add(g);
        o.position.set(...di(antara(i, 0.5), s * a.w * 0.66, -a.h * 0.16)); o.rotation.y = s * PI / 2; body.add(o); rig.spinners.push({ mesh: g, dir: s * (i % 4 > 1 ? 1 : -1) * 0.8, zSpin: true });
      });
    }
    // jantung: bangun ruang yang berputar mengelilingi bola cahaya, satu di tengah dan satu kecil di dua ruas lain
    [[0.60, 1], [0.34, 0.66], [0.84, 0.60]].forEach(([u, k], i) => {
      const q = antara(Math.floor(u * n), u * n % 1), R = min(q.w, q.h) * 0.52 * k, g = new THREE.Group(), z = ihBin(), N = bangun(['ikosa', 'okta', 'kubokta'][i], new THREE.Matrix4().makeScale(R, R, R));
      N.E.forEach(([x, y]) => batang(z, N.P[x], N.P[y], R * 0.06, B.cu)); z.into(g); g.position.set(...di(q, 0, -q.h * 0.30)); body.add(g); rig.spinners.push({ mesh: g, dir: i % 2 ? -0.7 : 0.7 }); nyala(T, body, new THREE.IcosahedronGeometry(R * 0.66, 1), di(q, 0, -q.h * 0.30));
    });

    // ---------- 3. cangkang punggung: bertindih dari kepala ke ekor ----------
    const buka = new THREE.Group(), cang = tas(B), pusat = C[Math.floor(n / 2)].p, lebarA = 1.72, taju = 0.20 + r() * 0.20, rusuk = 2 + Math.floor(r() * 3), lunas = 0.05 + r() * 0.09;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, kuat = cat(1 - u), Lw = C[i].w;
      cang.lembar((s, a, sisi) => {   // s = 0 sisi kepala, s = 1 tepi belakang yang menindih ruas berikutnya
        const f = 1.06 - s * 1.34, q = f >= 0 ? antara(i, min(1, f)) : i ? antara(i - 1, 1 + f) : Object.assign({}, C[0], { p: geser(C[0].p, C[0].t, f * L) }), A0 = a * lebarA, naik = 1.03 + 0.17 * s * s + (sisi ? -0.055 : 0);
        const e = Math.pow(abs(a), 5) * taju * Lw, g = sisi ? 0 : (lunas * Math.exp(-a * a * 46) + 0.020 * cos(a * PI * rusuk * 2) * (1 - a * a)) * (0.4 + 0.6 * s), belakang = -Math.pow(abs(a), 3) * 0.55 * L * s;
        return di(q, sin(A0) * q.w * (naik + g) + Math.sign(a) * e, cos(A0) * q.h * (naik + g) - e * 0.25, belakang).map((v, x) => v - pusat[x]);
      }, 22, 7, kuat, [Lw * lebarA / 0.40, L * 1.3 / 0.40]);
    }
    cang.ke(buka); buka.position.set(...pusat); body.add(buka); rig.panelMesin = [{ mesh: buka, amp: 0.012 }];

    // ---------- konektor: tersusun berpasangan di bahu tiap ruas ----------
    AN.soket.forEach((k) => {
      const R = K * 0.019, e = geser(k.letak, k.arah, K * 0.062); b.add(ihBone([[0, R * 1.3], [0.55, R * 1.3], [0.7, R * 1.75], [1, R * 1.5]], k.letak, e, 10, 4), B.baja);
      if (!isSilhouette) w.add(new THREE.SphereGeometry(R * 1.05, 10, 7), fase === 3 ? new THREE.Color(DOORS[(k.nomor - 1 >> 1) % 12].hex) : warnaDi(1 - k.u).lerp(new THREE.Color(0xffffff), 0.55), e);
    });

    // ---------- ruas anggota badan: tulang dan piston di dalam, selubung hidup di luar ----------
    rig.ombak = [];
    const ruasBadan = (q, t, P, Q, R0, R1, luar, c, o) => {
      o = o || {}; const M = acuan(P, Q, luar), Lx = new THREE.Vector3(...P).distanceTo(new THREE.Vector3(...Q)), m = o.gembung || 0.34;
      q.add(ihBone([[0, R0 * 0.50], [0.12, R0 * 0.32], [0.88, R1 * 0.36], [1, R1 * 0.52]], P, Q, 8, 3), B.gelap);
      [1, -1].forEach((s) => piston(q, titik(M, [s * R0 * 0.42, Lx * 0.10, -R0 * 0.26]), titik(M, [s * R1 * 0.40, Lx * 0.92, -R1 * 0.22]), R0 * 0.15, B.gelap, B.baja));
      q.add(ihBall(R0 * 0.62, 9, 7), B.baja, P);
      const keping = Lx > K * 0.20 ? 3 : 1, sd = o.sudut || 1.75;   // ruas panjang memakai tiga sisik bertindih, bukan satu tabung
      for (let x = 0; x < keping; x++) t.lembar((s, a, sisi) => {
        const v = 0.05 + 0.92 * (x + s * (keping > 1 ? 1.22 : 1)) / (keping > 1 ? keping + 0.22 : 1), mekar = keping > 1 ? 0.90 + 0.20 * s * s : 1, R = (R0 + (R1 - R0) * v) * (0.70 + m * Math.pow(sin(PI * min(1, 0.10 + v * 0.84)), 0.8)) * mekar * (sisi ? 0.84 : 1) + (sisi ? 0 : R0 * (0.15 * Math.exp(-a * a * 24) + 0.05 * cos(a * PI * 3))), A0 = a * sd;
        return titik(M, [sin(A0) * R, Lx * (v - 0.05 * a * a * s), cos(A0) * R]);
      }, keping > 1 ? 10 : 9, keping > 1 ? 4 : 5, c, [R0 * 3 / 0.40, Lx / keping / 0.40]);
      if (keping > 1) [0.34, 0.66].forEach((v) => q.add(ihBone([[0, R0 * 0.44], [0.5, R0 * 0.58], [1, R0 * 0.44]], campur(P, Q, v - 0.03), campur(P, Q, v + 0.03), 10, 2), B.cu));
    };

    // ---------- 4. kaki: coxa naik, lutut tinggi, telapak tumpul ----------
    AN.kaki.forEach((k) => {
      const { v, q, tebal } = k;
      [1, -1].forEach((s) => {
        const [p, lutut, kaki, tapak] = [k.pangkal, k.lutut, k.pergelangan, k.tapak].map((x) => [s * x[0], x[1], x[2]]);
        const g = new THREE.Group(), z = ihBin(), t = tas(B), rel = (x) => [x[0] - p[0], x[1] - p[1], x[2] - p[2]], c = cat(0.72 + 0.28 * v), luar = [s, 0.5, 0];
        b.add(ihBone([[0, tebal * 0.9], [0.5, tebal * 1.15], [1, tebal * 0.85]], di(q, s * q.w * 0.30, -q.h * 0.34), p, 10, 3), B.baja);
        ruasBadan(z, t, [0, 0, 0], rel(lutut), tebal * 0.95, tebal, [0, 1, 0], c); ruasBadan(z, t, rel(lutut), rel(kaki), tebal * 1.05, tebal * 0.66, luar, c, { gembung: 0.42 }); ruasBadan(z, t, rel(kaki), rel(tapak), tebal * 0.72, tebal * 0.60, luar, c);
        const e = rel(tapak); [[0, 1.15], [-0.75, 0.55], [0.75, 0.55]].forEach(([x, y]) => z.add(ihBone([[0, tebal * 0.55], [0.6, tebal * 0.52], [0.9, tebal * 0.36], [1, tebal * 0.12]], [e[0], e[1] + tebal * 0.15, e[2]], [e[0] + s * y * tebal * 1.5, e[1] - K * 0.030 + tebal * 0.36, e[2] + x * tebal * 1.9], 8, 4), B.gelap));
        nyala(T, g, ihBall(tebal * 0.40, 10, 8), geser(rel(lutut), [s * 0.5, 0.8, 0], tebal * 0.80));
        z.into(g); t.ke(g); g.position.set(...p); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'x', amp: 0.045, fasa: v * PI * 1.7 + (s > 0 ? 0 : PI), cepat: 2.0 });
      });
    });
    // sirip samping: hanya untuk yang melayang, atau sebagai kisi napas kecil di antara kaki
    const sirip = (i, s, S) => {
      const q = antara(i, 0.5), g = new THREE.Group(), t = tas(B), z = ihBin(), akar = di(q, s * q.w * 0.92, -q.h * 0.12);
      t.lembar((v, a, sisi) => { const x = v * S, lb = L * 0.80 * Math.pow(sin(PI * min(1, 0.30 + v * 0.62)), 0.7); return [s * x, -0.20 * x * v + (sisi ? -1 : 1) * K * 0.007 * (1 - v * 0.6) + 0.010 * K * cos(a * 7) * (1 - v), (s > 0 ? a : -a) * lb - v * v * S * 0.42]; }, 10, 7, cat(1 - q.u, 0.9), [L * 2 / 0.4, S / 0.4]);
      [-0.5, 0, 0.5].forEach((a) => selang(z, [[0, 0, a * L * 0.5], [s * S * 0.45, S * 0.00, a * L * 1.0 - S * 0.09], [s * S * 0.86, -S * 0.13, a * L * 0.7 - S * 0.31]], K * 0.0085, B.baja, 8)); z.add(ihBall(K * 0.030, 10, 7), B.gelap, [0, 0, 0]);
      z.into(g); t.ke(g); g.position.set(...akar); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'z', amp: 0.26, fasa: q.u * PI * 2.2, cepat: 2.6, sisi: s });
    };
    if (!G.kaki) for (let i = 0; i < n - 1; i++) [1, -1].forEach((s) => sirip(i, s, K * (0.20 + 0.24 * sin(PI * (0.15 + 0.8 * i / n)))));

    // ---------- 5. kepala: perisai lebar dengan banyak mata ----------
    const ujung = C[n], H = new THREE.Group(), hb = ihBin(), ht = tas(B), hw = ujung.w * 1.5 * G.perisai, hh = hw * 0.56, hl = hw * 0.92, tunduk = G.tulang === 'rendah' ? 0.16 : 0.10; H.name = 'IH_HD';
    { const a = ujung.p, c = geser(ujung.p, ujung.t, L * 0.55), g = new THREE.Group(), z = ihBin(); g.name = 'IH_NK'; for (let i = 0; i < 4; i++) z.add(ihBone([[0, ujung.w * 0.40], [0.5, ujung.w * 0.50], [1, ujung.w * 0.40]], campur(a, c, i * 0.25), campur(a, c, i * 0.25 + 0.20), 14, 3), i % 2 ? B.baja : B.gelap); z.into(g); body.add(g); H.position.set(c[0], c[1] + hh * 0.10, c[2] + hl * 0.30); H.rotation.x = tunduk; }
    const pr = (s, a, sisi) => {   // perisai: kubah yang melebar ke belakang, dua taju tumpul di sudutnya
      const A0 = a * 1.50, k = Math.pow(sin(PI * 0.5 * min(1, 0.16 + s * 0.98)), 0.62), e = Math.pow(abs(a), 4) * halus((s - 0.45) / 0.55), t = sisi ? 0.93 : 1; return [sin(A0) * hw * k * (1 + 0.20 * e) * t, cos(A0) * hh * k * t + hh * (0.05 * cos(a * PI * 4) * k * (sisi ? 0 : 1)) - hh * 0.10, hl * (0.86 - 1.50 * s) - e * hl * 0.62 - (1 - abs(a)) * s * hl * 0.05 + (sisi ? -hl * 0.02 : 0)]; };
    ht.lembar(pr, 30, 12, cat(0.02, 0.5), [hw * 3 / 0.4, hl * 1.7 / 0.4]);
    ht.lembar((s, a, sisi) => { const q = pr(0.34 + s * 0.50, a * 0.40, 0); return [q[0], q[1] + hh * ((sisi ? 0.01 : 0.10) * (1 - a * a * 0.7)), q[2]]; }, 12, 6, cat(0.30, 0.8), [hw / 0.4, hl / 0.4]);
    // rahang mesin di bawah perisai: tiga cincin iris yang berputar, tanpa gigi
    hb.add(ihLoft([[-hl * 0.50, hw * 0.30, hh * 0.40, hh * 0.30], [0, hw * 0.66, hh * 0.52, hh * 0.44], [hl * 0.55, hw * 0.58, hh * 0.40, hh * 0.40], [hl * 0.76, hw * 0.34, hh * 0.22, hh * 0.26]], 20, 7).rotateX(PI / 2), B.gelap, [0, hh * 0.05, 0]);
    for (let i = 0; i < 6; i++) { const a = (i - 2.5) * 0.36; hb.add(ihBone([[0, hw * 0.045], [1, hw * 0.030]], [sin(a) * hw * 0.50, -hh * 0.30, hl * 0.05], [sin(a) * hw * 0.40, -hh * 0.24, hl * (0.50 + 0.22 * cos(a))], 7, 1), i % 2 ? B.baja : B.cu); }
    { const o = new THREE.Group(), g = new THREE.Group(), z = ihBin(), R = hw * 0.27; for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, e = PI / 8 * 0.84, t = (x, y) => [cos(x) * y, sin(x) * y]; z.add(IH.mesin.keping([t(a - e, R * 0.56), t(a + e * 0.5, R * 0.50), t(a + e, R), t(a - e * 0.8, R)], R * 0.26, { sudut: 0.20 }), i % 2 ? B.baja : B.cu); } z.into(g); o.position.set(0, -hh * 0.36, hl * 0.56); o.rotation.x = 0.62; o.add(g); nyala(T, o, ihBall(R * 0.42, 12, 8), [0, 0, R * 0.02]); H.add(o); rig.spinners.push({ mesh: g, dir: 0.5, zSpin: true }); }
    // mata: satu besar di tengah, sisanya berpasangan mengecil ke samping. Semua membulat, memandang ke depan
    const mata = (x, y, z, R, d) => { const q = new THREE.Vector3(...d).normalize().toArray(), p = [x, y, z]; hb.add(ihBone([[0, R * 1.02], [0.55, R * 1.22], [1, R * 1.08]], geser(p, q, -R * 0.80), geser(p, q, R * 0.22), 18, 4), B.baja); hb.add(ihBall(R, 20, 14), B.lensa, p); hb.add(ihBall(R * 0.70, 18, 12), IH.pahat.bahanMata(), geser(p, q, R * 0.42)); hb.add(ihBall(R * 0.34, 12, 9), B.lensa, geser(p, q, R * 0.86)); if (!isSilhouette) hb.add(ihBall(R * 0.15, 8, 6), T.m.warmWhite || B.baja, [p[0] + q[0] * R * 1.08 + R * 0.20, p[1] + q[1] * R * 1.08 + R * 0.30, p[2] + q[2] * R * 1.08]); };
    const ganjil = G.mata % 2, bar = (G.mata - ganjil) / 2; if (ganjil) mata(0, hh * 0.30, hl * 0.78, hw * 0.20, [0, 0.22, 1]);
    for (let i = 0; i < bar; i++) { const baris = i % 2, a = (ganjil ? 0.50 : 0.28) + Math.floor(i / 2) * 0.44 + baris * (ganjil ? 0.10 : 0.22), R = hw * (0.155 - 0.017 * i), y = baris ? hh * 0.66 : hh * 0.14; [1, -1].forEach((s) => mata(s * sin(a) * hw * 0.84, y, hl * (0.10 + 0.70 * cos(a)) - baris * hl * 0.16, R, [s * sin(a), baris ? 0.55 : 0.10, cos(a)])); }
    // sepasang peraba: dua lengkung panjang yang berakhir pada bola lunak
    [1, -1].forEach((s) => { const P = [[s * hw * 0.50, hh * 0.62, hl * 0.20], [s * hw * 0.74, hh * 1.25, hl * 0.38], [s * hw * 1.04, hh * 1.72, hl * 0.06], [s * hw * 1.30, hh * 1.80, -hl * 0.50]]; hb.add(IH.pahat.selang(P, (t) => hw * 0.045 * (1.25 - 0.75 * t), 14, 7), B.cu); [0.3, 0.6].forEach((t) => hb.add(ihBall(hw * 0.055, 8, 6), B.baja, campur(P[1], P[2], t))); nyala(T, H, ihBall(hw * 0.072, 10, 8), P[3]); });
    hb.into(H); ht.ke(H); body.add(H);

    // ---------- 6. anggota depan ----------
    const pangkal = antara(n - 2, 0.6);
    [1, -1].forEach((s) => {
      const g = new THREE.Group(), z = ihBin(), t = tas(B), p = di(pangkal, s * pangkal.w * 0.70, -pangkal.h * 0.52), R = K * 0.060, c = cat(0.20, 0.7); g.position.set(...p); b.add(ihBall(R * 1.15, 14, 10), B.baja, p);
      if (G.depan === 'gulung') {   // rantai ruas yang makin kecil dan menggulung ke dalam
        let x = [0, 0, 0], a = 0.50, N = 8 + fase, len = K * 0.125; for (let i = 0; i < N; i++) { const k = 1 - i / (N + 2), y = [x[0] + s * len * k * (i < 3 ? 0.50 : -0.20), x[1] + sin(a) * -len * k, x[2] + cos(a) * len * k]; y[1] = max(y[1], K * (0.035 + 0.085 * k) - p[1]); ruasBadan(z, t, x, y, R * (0.35 + 0.75 * k), R * (0.30 + 0.70 * k), [0, cos(a), sin(a)], c, { sudut: 1.7 }); if (i > 1 && i < N - 1) { const d = [s * -0.25, -cos(a) * 0.9, -sin(a) * 0.9]; z.add(ihBone([[0, R * 0.26 * k], [0.7, R * 0.24 * k], [1, R * 0.10 * k]], y, geser(y, d, K * 0.070 * k), 7, 3), i % 2 ? B.cu : B.baja); } x = y; a += i < 2 ? -0.10 : 0.44; } nyala(T, g, ihBall(R * 0.42, 10, 8), x);
      } else if (G.depan === 'sabit') {   // tiga ruas panjang yang terlipat, ujungnya telapak lunak
        const P = [[0, 0, 0], [s * K * 0.15, K * 0.10, K * 0.20], [s * K * 0.17, max(-K * 0.26, K * 0.09 - p[1]), K * 0.30], [s * K * 0.04, K * 0.02, K * 0.47]]; ruasBadan(z, t, P[0], P[1], R * 0.9, R * 1.0, [s, 1, 0], c); ruasBadan(z, t, P[1], P[2], R * 1.25, R * 0.95, [s, 0, 0.8], c, { gembung: 0.5 }); ruasBadan(z, t, P[2], P[3], R * 0.95, R * 0.62, [s, -0.6, 0.6], c);
        for (let i = 0; i < 5; i++) { const q = campur(P[2], P[3], 0.18 + i * 0.15); z.add(ihBone([[0, R * 0.22], [0.7, R * 0.22], [1, R * 0.12]], q, geser(q, [-s * 0.2, 0.55, -0.7], K * 0.050), 7, 3), B.cu); } [[-0.5, 0.6], [0.5, 0.5], [0, -0.3]].forEach(([x, y]) => z.add(ihBone([[0, R * 0.36], [0.7, R * 0.34], [1, R * 0.16]], P[3], [P[3][0] + x * K * 0.09, P[3][1] + y * K * 0.08, P[3][2] + K * 0.075], 8, 3), B.gelap)); nyala(T, g, ihBall(R * 0.46, 10, 8), geser(P[2], [s, -0.4, 0.5], R * 0.7));
      } else {   // lima jari kipas seperti sisir penyaring
        const P = [[0, 0, 0], [s * K * 0.22, -K * 0.03, K * 0.14], [s * K * 0.27, K * 0.05, K * 0.34]]; ruasBadan(z, t, P[0], P[1], R, R * 0.95, [0, 1, 0], c); ruasBadan(z, t, P[1], P[2], R * 1.05, R * 0.85, [s, 0.6, 0], c);
        for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.36, d = [s * (0.35 + sin(a) * 0.35), sin(a) * 0.95, cos(a)], m = geser(P[2], d, K * 0.12), e = geser(m, [-s * 0.55, d[1] * 0.6, 0.75], K * 0.11); z.add(ihBone([[0, R * 0.40], [0.5, R * 0.44], [1, R * 0.34]], P[2], m, 8, 3), B.baja); z.add(ihBone([[0, R * 0.34], [0.7, R * 0.30], [1, R * 0.13]], m, e, 8, 3), B.cu); z.add(ihBall(R * 0.42, 8, 6), B.gelap, m); } nyala(T, g, ihBall(R * 0.55, 12, 8), geser(P[2], [0, 0, 1], R * 0.9));
      }
      z.into(g); t.ke(g); body.add(g); rig.arms.push({ mesh: g, side: s });
    });

    // ---------- 7. ekor ----------
    const q0 = C[0], mundur = [0, -q0.t[1], -q0.t[2]], E = (x, y, z) => di(q0, x, y, -z), et = tas(B);
    if (G.ekor === 'kipas') { for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.46, S = K * (0.46 - 0.05 * abs(i - 2)), g = new THREE.Group(), t = tas(B), z = ihBin(), M = acuan([0, 0, 0], di({ p: [0, 0, 0], d: q0.d, t: q0.t }, sin(a) * S, 0.10 * S * (2 - abs(i - 2)), -cos(a) * S), q0.d); t.lembar((v, x, sisi) => titik(M, [-x * K * 0.095 * Math.pow(sin(PI * min(1, 0.16 + v * 0.76)), 0.75), v * S, (sisi ? -1 : 1) * K * 0.008 + K * 0.020 * (1 - x * x) - v * v * K * 0.05]), 8, 8, cat(0.98 - abs(i - 2) * 0.10, 0.9), [0.5, S / 0.4]); z.add(ihBone([[0, K * 0.020], [1, K * 0.007]], [0, 0, 0], titik(M, [0, S * 0.84, K * 0.018]), 7, 2), B.baja); z.into(g); t.ke(g); g.position.set(...E(sin(a) * q0.w * 0.45, 0, 0)); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'x', amp: 0.08, fasa: i * 0.7, cepat: 1.6 }); } b.add(ihBall(q0.w * 0.62, 14, 10), B.gelap, q0.p); }
    else if (G.ekor === 'bulat') { const R = q0.w * 1.02, c = geser(q0.p, mundur, R * 0.62); nyala(T, body, new THREE.IcosahedronGeometry(R * 0.46, 1), c); const N = bangun('ikosa', new THREE.Matrix4().compose(new THREE.Vector3(...c), new THREE.Quaternion(), new THREE.Vector3(R, R * 0.86, R * 1.1))); N.E.forEach(([x, y]) => batang(b, N.P[x], N.P[y], K * 0.010, B.baja)); N.P.forEach((p) => b.add(ihBall(K * 0.021, 8, 6), B.cu, p)); et.lembar((v, a, sisi) => { const A0 = a * 1.45, f = PI * (0.16 + v * 0.66), k = (sisi ? 1.06 : 1.13) + (sisi ? 0 : 0.05 * Math.exp(-a * a * 40)); return geser(geser([sin(A0) * sin(f) * R * k + c[0], c[1], c[2]], q0.d, cos(A0) * sin(f) * R * 0.90 * k), mundur, -cos(f) * R * 1.14 * k); }, 20, 9, cat(0.95), [R * 3 / 0.4, R * 2 / 0.4]); }
    else {   // cambuk dan lentera: rantai ruas kecil yang naik melengkung
      const N = G.ekor === 'cambuk' ? 9 : 5; let x = q0.p, d = mundur.slice(), R = q0.w * 0.62; for (let i = 0; i < N; i++) { const len = K * 0.115 * (1 - i * 0.05), y = geser(x, d, len); y[1] = max(y[1], K * 0.14); b.add(ihBone([[0, R * 0.46], [0.5, R * 0.62], [1, R * 0.40]], x, y, 10, 4), B.gelap); ruasBadan(b, et, x, y, R, R * 0.86, geser([0, 0, 0], [0, -d[2], d[1]], -1), cat(0.90 + i * 0.01), { sudut: 1.8 }); x = y; R *= 0.87; const a = 0.30, c = cos(a), e = sin(a); d = [0, d[1] * c - d[2] * e, d[2] * c + d[1] * e]; }
      const S = G.ekor === 'lentera' ? K * 0.10 : K * 0.055; nyala(T, body, ihBall(S * 0.80, 16, 12), geser(x, d, S * 0.9)); for (let i = 0; i < 5; i++) { const M = acuan(x, geser(x, d, 1), [1, 0, 0]), a = i / 5 * PI * 2, t = (v, k) => titik(M, [sin(a) * S * k, v * S, cos(a) * S * k]); b.add(IH.pahat.selang([t(-0.05, 0.35), t(0.45, 1.05), t(1.20, 1.10), t(1.95, 0.42)], () => S * 0.10, 10, 6), B.cu); } b.add(ihBall(S * 0.34, 10, 8), B.baja, geser(x, d, S * 1.95));
    }
    et.ke(body);

    // ---------- 8. punggung ----------
    if (G.punggung === 'layar' || G.punggung === 'tangkai') for (let i = 1; i < n; i++) {
      const q = C[i], p = di(q, 0, q.h * 1.08), k = sin(PI * (0.10 + 0.84 * i / n)); if (G.punggung === 'layar') { const g = new THREE.Group(), t = tas(B), S = K * (0.10 + 0.24 * k), M = acuan([0, 0, 0], geser(q.d, q.t, -0.55), [1, 0, 0]); t.lembar((v, a, sisi) => titik(M, [-a * L * 0.52 * Math.pow(sin(PI * min(1, 0.30 + v * 0.58)), 0.8), v * S, (sisi ? -1 : 1) * K * 0.011 * (1.2 - v) * (1 + 0.5 * cos(a * 9))]), 10, 7, cat(1 - q.u, 0.9), [0.5, S / 0.4]); t.ke(g); g.position.set(...p); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'z', amp: 0.06, fasa: q.u * 6, cepat: 1.5 }); }
      else if (i % 2) [1, -1].forEach((s) => { const a = di(q, s * q.w * 0.42, q.h * 0.95), S = K * (0.16 + 0.20 * k), c = geser(geser(a, [s * 0.30, q.d[1], q.d[2]], S * 0.6), q.t, -S * 0.10), e = geser(geser(a, [s * 0.52, q.d[1], q.d[2]], S), q.t, -S * 0.34); b.add(IH.pahat.selang([a, c, e], (t) => K * (0.034 - 0.017 * t), 9, 8), B.baja); [0.25, 0.55].forEach((t) => b.add(ihBall(K * (0.040 - 0.012 * t), 10, 7), B.gelap, campur(a, c, t * 1.4))); b.add(ihBall(K * 0.034, 12, 8), B.cu, e); nyala(T, body, ihBall(K * 0.032, 12, 8), geser(e, [s * 0.4, q.d[1], q.d[2]], K * 0.022)); });
    }
    if (G.punggung === 'gerbang') {   // busur dua belas lampu yang tumbuh dari punggung, satu untuk tiap Pintu
      const q = antara(Math.floor(n * 0.72), 0.5), c = geser(q.p, q.d, q.h * 1.0), R = K * 0.52, g = new THREE.Group(), t = tas(B), z = ihBin(), y = habBag();
      for (let i = 0; i < 12; i++) { const a = -0.62 + i / 11 * (PI + 1.24), e = (PI + 1.24) / 11 * 0.44, S = K * (0.13 + 0.06 * sin(i / 11 * PI)), P = (x, k) => [cos(x) * k, sin(x) * k]; t.lembar((v, x, sisi) => { const k = R + v * S * (1 - 0.16 * x * x), u = P(a - x * e * (1 - 0.25 * v), k); return [u[0], u[1], (sisi ? -1 : 1) * K * 0.013 + K * 0.040 * v * v * -1]; }, 8, 6, cat(i / 11, 0.9), [0.5, 0.5]); const u = P(a, R - K * 0.005), o = P(a, R + S * 0.52); z.add(ihBall(K * 0.026, 10, 7), B.baja, [u[0], u[1], 0]); z.add(segi(6, K * 0.034, K * 0.022), B.gelap, [o[0], o[1], K * 0.006]); if (!isSilhouette) y.add(new THREE.SphereGeometry(K * 0.023, 12, 8), new THREE.Color(DOORS[i].hex), [o[0], o[1], K * 0.034]); if (i < 11) { const v = P(a + (PI + 1.24) / 11, R - K * 0.005); z.add(ihBone([[0, K * 0.012], [1, K * 0.012]], [u[0], u[1], 0], [v[0], v[1], 0], 7, 1), B.cu); } if (i % 3 === 1) z.add(ihBone([[0, K * 0.020], [1, K * 0.011]], [0, 0, K * 0.02], [u[0], u[1], 0], 8, 1), B.baja); }
      z.into(g); t.ke(g); if (!isSilhouette) g.add(y.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }))); g.position.set(...c); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'z', amp: 0.05, fasa: 0, cepat: 0.8 });
    }
    if (!isSilhouette) body.add(w.mesh(new THREE.MeshBasicMaterial({ vertexColors: true })));
    b.into(body);
  }

  IH.titan = function (m, rig, fase) {
    const v = ihBuild.variant, A = v === 'A', T = mulai(m, rig); mataBaru(T, A ? 0x22d3ee : 0xf0abfc);
    T.body.rotation.y = HADAP; rakit(T, bahan(m, A, fase), gen(fase, v), fase, A);
  };
  // Gelombang kaki dan sirip, dipanggil setiap bingkai dari js/sim.js
  IH.titan.gerak = (rig, t, kuat) => rig.ombak.forEach((q) => { q.mesh.rotation[q.sumbu] = (q.sisi || 1) * Math.sin(t * q.cepat - q.fasa) * q.amp * kuat; });
  IH.titan.periksa = (G, fase) => periksa(G, fase);
  // Resep: satu makhluk sebagai data, untuk mesin dunia 3D. Ukurannya satuan panggung, y ke atas, makhluk menghadap +z, lantai di y = 0
  const bulat = (x) => (Array.isArray(x) ? x.map(bulat) : Math.round(x * 1e4) / 1e4);
  IH.titan.resep = (fase, v, nomor) => {
    const G = gen(fase, v, nomor), A = anatomi(G, fase), cermin = (p) => [-p[0], p[1], p[2]];
    return { skema: 'infinite-hub/makhluk@1', benih: nomor === undefined ? IH.benihTitan || 0 : nomor, fase: ['Baby', 'Teen', 'Adult', 'Elder'][fase], opsi: v, bentuk: { tulang: G.tulang, lebar: bulat(G.lebar), ruas: G.ruas, pasangKaki: G.kaki, mata: G.mata, depan: G.depan, ekor: G.ekor, punggung: G.punggung, perisai: bulat(G.perisai) },
      tinggi: A.K, putaranModel: HADAP, ruas: A.C.map((q) => ({ pusat: bulat(q.p), maju: bulat(q.t), atas: bulat(q.d), setengahLebar: bulat(q.w), setengahTinggi: bulat(q.h) })),
      tapak: A.kaki.reduce((o, k) => o.concat([bulat(k.tapak), bulat(cermin(k.tapak))]), []), soket: A.soket.map((k) => ({ nomor: k.nomor, jenis: k.jenis, letak: bulat(k.letak), arah: bulat(k.arah) })),
      titikBerat: bulat(A.berat), cadanganImbang: A.batas ? bulat(A.sisa) : null, periksa: periksa(G, fase) };
  };
  IH.titan.cerita = (fase, v) => { const G = gen(fase, v); return `${IH.benihTitan ? `Benih ${IH.benihTitan}. ` : ''}Badannya ${G.ruas} ruas, ${NAMA.tulang[G.tulang]}, dengan ${G.kaki ? G.kaki * 2 + ' kaki' : 'sirip berombak tanpa kaki'}, ${G.mata} mata, dan ${NAMA.depan[G.depan]}. Cangkangnya menutupi rangka mesin dari segitiga, dengan ${SOKET[fase]} konektor di punggung.`; };
})();
