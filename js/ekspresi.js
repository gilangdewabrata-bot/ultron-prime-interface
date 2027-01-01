// =========================================================================
// EKSPRESI (v13.10.0): wajah lentur untuk kepala robot berkaca gelap. Mata, kelopak, alis, pipi, mulut, dan lidah adalah satu jala
// yang titiknya dihitung ulang tiap bingkai, jadi wajahnya berubah mulus, bukan berganti gambar. Satu wajah = satu perintah gambar.
//   IH.ekspresi.pasang(kepala, o)   memasang wajah lentur, mengembalikan { jala, atur(rupa) }
//   IH.ekspresi.RUPA                daftar perasaan. Tiap perasaan hanya menulis angka yang berbeda dari wajah biasa
//   IH.ekspresi.main(jalur, t)      membaca jalur perasaan [[waktu, nama, lama, kuat], ...] pada waktu t
//   IH.ekspresi.ucap(daftar)        bentuk mulut dari ejaan dan kerasnya suara
//   IH.ekspresi.kedip(t, benih)     kedipan alami yang selalu sama untuk waktu yang sama
// Semuanya fungsi murni dari waktu, jadi film, geser waktu, dan rekaman selalu memberi wajah yang sama.
// Bentuk dan warna wajah biasa mengikuti addExpressionFace di js/sim.js.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {}, PI = Math.PI, cos = Math.cos, sin = Math.sin, abs = Math.abs, max = Math.max, min = Math.min;
  const klem = (x, a, b) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k, halus = (k) => { k = klem(k, 0, 1); return k * k * (3 - 2 * k); };
  const acak = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ---------- angka wajah ----------
  // buka: kelopak atas (0 tutup, 1 biasa, 1,2 terbelalak)   bawah: kelopak bawah naik   lengkung: kelopak bawah melengkung ke atas (mata senyum)
  // kiriBuka, kananBuka: pengali per mata   serong: kelopak dan alis miring (+ cemas, - tegas)   besar: ukuran mata   pupil: ukuran manik
  // bintang: mata bintang   kaca: mata berkaca-kaca   putar: manik berputar pusing   lx, ly: arah lirikan
  // alis: tampak atau tidak, alisY: naik turun, alisBeda: satu alis lebih tinggi   pipi: merona
  // senyum (-1 cemberut, 1 senyum), lebar, buka2 (mulut terbuka), bulat (bibir O), miring, tebal, lidah
  const BIASA = { buka: 1, bawah: 0, lengkung: 0, kiriBuka: 1, kananBuka: 1, serong: 0, besar: 1, pupil: 1, bintang: 0, kaca: 0, putar: 0, lx: 0, ly: 0, alis: 0, alisY: 0, alisBeda: 0, pipi: 0, senyum: 1, lebar: 0.98, mulut: 0, bulat: 0, miring: 0, lidah: 0.5 };
  const KUNCI = Object.keys(BIASA);
  const RUPA = {
    biasa: {},
    senang: { bawah: 0.16, lengkung: 0.1, senyum: 1.05, lebar: 1.24, pipi: 0.35 },
    girang: { bawah: 0.84, lengkung: 1.05, pupil: 0.6, senyum: 0.9, lebar: 1.34, mulut: 0.66, pipi: 0.85, alis: 0.5, alisY: 0.55 },
    tawa: { bawah: 0.9, lengkung: 1.1, pupil: 0.5, senyum: 0.9, lebar: 1.44, mulut: 0.96, pipi: 1, alis: 0.6, alisY: 0.7, lidah: 0.8 },
    kaget: { buka: 1.2, besar: 1.17, pupil: 0.66, senyum: 0, lebar: 0.86, mulut: 0.84, bulat: 1, alis: 1, alisY: 1, serong: 0.16, lidah: 0.1 },
    melongo: { buka: 1.2, besar: 1.14, pupil: 0.84, senyum: -0.15, lebar: 0.72, mulut: 0.5, bulat: 0.9, alis: 0.9, alisY: 0.8, serong: 0.3, lidah: 0.1 },
    sedih: { buka: 0.84, bawah: 0.1, serong: 0.62, pupil: 1.24, besar: 1.05, kaca: 1, senyum: -0.85, lebar: 0.86, alis: 1, alisY: 0.25 },
    cemas: { buka: 1.06, serong: 0.5, pupil: 0.86, besar: 1.06, senyum: -0.45, lebar: 0.9, alis: 1, alisY: 0.55, miring: 0.12 },
    panik: { buka: 1.2, besar: 1.14, pupil: 0.58, serong: 0.38, senyum: -0.55, lebar: 1.22, mulut: 0.5, alis: 1, alisY: 0.95 },
    gatal: { buka: 0.5, bawah: 0.34, serong: 0.5, pupil: 0.9, senyum: -0.2, lebar: 0.9, mulut: 0.55, bulat: 0.5, alis: 1, alisY: 0.9, pipi: 0.45 },
    bersin: { buka: 0.02, bawah: 0.5, serong: -0.75, senyum: -0.1, lebar: 1.25, mulut: 0.95, alis: 1, alisY: -0.55, pipi: 0.8, lidah: 0.9 },
    pusing: { buka: 0.92, kananBuka: 0.72, besar: 1.06, pupil: 0.7, putar: 1, serong: 0.3, senyum: -0.1, lebar: 0.9, miring: 0.5, alis: 0.8, alisY: 0.2, alisBeda: 0.7, pipi: 0.5 },
    malu: { buka: 0.78, bawah: 0.16, serong: 0.42, pupil: 1.08, senyum: 0.35, lebar: 0.72, miring: 0.42, pipi: 1, alis: 0.9, alisY: 0.3 },
    lega: { bawah: 0.88, lengkung: 1.05, pupil: 0.5, senyum: 0.9, lebar: 1.16, pipi: 0.6 },
    penasaran: { buka: 1.1, kiriBuka: 1, kananBuka: 0.84, pupil: 1.1, senyum: 0.35, lebar: 0.84, miring: 0.25, alis: 1, alisY: 0.5, alisBeda: 0.9 },
    mikir: { buka: 0.8, bawah: 0.16, kananBuka: 0.86, senyum: 0.05, lebar: 0.62, miring: 0.72, alis: 1, alisY: 0.15, alisBeda: 1, serong: -0.16 },
    harap: { buka: 1.14, besar: 1.1, pupil: 1.24, kaca: 0.55, serong: 0.3, senyum: 0.7, lebar: 0.92, alis: 0.9, alisY: 0.75, pipi: 0.35 },
    semangat: { buka: 1.1, besar: 1.05, senyum: 1, lebar: 1.24, mulut: 0.4, alis: 0.9, alisY: 0.7, pipi: 0.35 },
    bintang: { bintang: 1, besar: 0.98, senyum: 1, lebar: 1.24, mulut: 0.6, pipi: 0.55, lidah: 0.7 },
    jail: { buka: 0.66, bawah: 0.22, serong: -0.3, senyum: 0.85, lebar: 1.06, miring: 0.62, alis: 1, alisY: 0.15, alisBeda: 0.85 },
    tekad: { buka: 0.82, bawah: 0.2, serong: -0.5, pupil: 0.95, senyum: 0.5, lebar: 1.05, miring: 0.2, alis: 1, alisY: -0.15 },
    kuat: { buka: 0.46, bawah: 0.36, serong: -0.7, senyum: -0.25, lebar: 1.3, mulut: 0.12, alis: 1, alisY: -0.5, pipi: 0.6 },
    sayang: { buka: 0.84, bawah: 0.3, lengkung: 0.24, pupil: 1.26, kaca: 0.5, senyum: 0.9, lebar: 1.02, pipi: 0.9, serong: 0.16, alis: 0.55, alisY: 0.35 },
    tidur: { buka: 0, bawah: 0.1, senyum: 0.4, lebar: 0.8 },
    menyanyi: { buka: 0.94, bawah: 0.5, lengkung: 0.5, senyum: 0.5, lebar: 0.86, mulut: 0.66, bulat: 0.6, pipi: 0.6, alis: 0.7, alisY: 0.8 }
  };
  const lengkap = {}; Object.keys(RUPA).forEach((n) => { lengkap[n] = Object.assign({}, BIASA, RUPA[n]); });
  const campur = (a, b, k) => { const o = {}; for (const q of KUNCI) o[q] = lerp(a[q], b[q], k); return o; };

  // Jalur: [waktu mulai, nama, lama peralihan, kuat]. Mata dan alis bergerak sedikit lebih dulu, mulut menyusul, seperti wajah sungguhan
  const MULUT = new Set(['senyum', 'lebar', 'mulut', 'bulat', 'miring', 'lidah', 'pipi']);
  function main(J, t) {
    let i = 0; while (i < J.length - 1 && t >= J[i + 1][0]) i++;
    const isi = (q) => { const r = lengkap[q[1]] || lengkap.biasa; return q[3] === undefined || q[3] === 1 ? r : campur(lengkap.biasa, r, q[3]); };
    const b = isi(J[i]); if (!i) return Object.assign({}, b);
    const a = isi(J[i - 1]), d = J[i][2] || 0.26, o = {}, u = t - J[i][0];
    // lonjakan kecil di awal membuat kaget terasa kaget
    const k1 = halus(u / d), k2 = halus((u - 0.045) / d), lonjak = u > 0 && u < d * 2.4 ? sin(PI * klem((u - d * 0.5) / (d * 1.9), 0, 1)) * 0.13 : 0;
    for (const q of KUNCI) { const k = MULUT.has(q) ? k2 : k1; o[q] = a[q] + (b[q] - a[q]) * (k + lonjak); }
    return o;
  }

  // Kedip: jarak 2,1 sampai 4,8 detik, kadang dua kali. Menutup cepat, membuka lebih pelan. Mengembalikan 1 (terbuka) sampai 0 (tertutup)
  const satuKedip = (u) => (u <= 0 || u >= 0.24 ? 1 : u < 0.075 ? 1 - halus(u / 0.075) : u < 0.105 ? 0 : halus((u - 0.105) / 0.135));
  function kedip(t, benih = 0) {
    const L = 3.3, n = Math.floor(t / L); let k = 1;
    for (let i = n - 1; i <= n; i++) { const mulai = i * L + 0.35 + acak(i * 3 + benih) * 2.2; k = min(k, satuKedip(t - mulai)); if (acak(i * 7 + benih + 5) > 0.68) k = min(k, satuKedip(t - mulai - 0.3)); }
    return k;
  }

  // ---------- mulut dari ejaan ----------
  // [terbuka, lebar, bulat, lama]
  const BUNYI = { a: [1, 1.08, 0, 1], e: [0.6, 1.14, 0, 0.9], i: [0.38, 1.26, 0, 0.9], o: [0.74, 0.7, 0.9, 1], u: [0.42, 0.52, 1, 1], m: [0, 0.94, 0, 0.55], b: [0, 0.94, 0, 0.45], p: [0, 0.94, 0, 0.45], f: [0.12, 1, 0, 0.45], v: [0.12, 1, 0, 0.45], w: [0.26, 0.6, 0.9, 0.5], s: [0.2, 1.14, 0, 0.55], z: [0.2, 1.2, 0, 0.8], c: [0.26, 0.9, 0.3, 0.45], j: [0.28, 0.9, 0.3, 0.45], t: [0.22, 1.02, 0, 0.35], d: [0.26, 1.02, 0, 0.35], n: [0.24, 1, 0, 0.45], l: [0.34, 1.02, 0, 0.45], r: [0.34, 0.98, 0, 0.45], k: [0.4, 1, 0, 0.35], g: [0.4, 1, 0, 0.35], h: [0.6, 1, 0, 0.5], y: [0.34, 1.12, 0, 0.45], q: [0.4, 1, 0, 0.4], x: [0.3, 1, 0, 0.5] };
  // daftar: [[mulai, selesai, 'ejaan'], ...]; keras: fungsi waktu -> 0..1 (boleh kosong)
  function ucap(D, keras) {
    const R = D.map(([a, b, s]) => { const B = s.toLowerCase().replace(/ng|ny/g, 'n').split('').map((c) => BUNYI[c]).filter(Boolean), n = B.reduce((q, x) => q + x[3], 0) || 1; let x = a; const T = B.map((q) => { const d = (b - a) * q[3] / n, o = [x + d / 2, q[0], q[1], q[2]]; x += d; return o; }); return { a, b, T }; });
    const diam = { mulut: 0, lebar: 1, bulat: 0, ada: 0 };
    return (t) => {
      for (const { a, b, T } of R) {
        if (t < a - 0.07 || t > b + 0.09 || !T.length) continue;
        let i = 0; while (i < T.length - 1 && T[i + 1][0] < t) i++; const p = T[i], q = T[min(i + 1, T.length - 1)], k = q === p ? 0 : halus((t - p[0]) / (q[0] - p[0]));
        const tepi = halus((t - a + 0.07) / 0.09) * (1 - halus((t - b) / 0.09)), e = keras ? 0.3 + 0.85 * Math.pow(klem(keras(t), 0, 1), 0.6) : 0.85;
        return { mulut: lerp(p[1], q[1], k) * e * tepi, lebar: lerp(1, lerp(p[2], q[2], k), tepi), bulat: lerp(p[3], q[3], k) * tepi, ada: tepi };
      }
      return diam;
    };
  }
  // menempelkan ucapan di atas perasaan: orang senang bicara sambil tersenyum, orang sedih bicara dengan sudut bibir turun
  function bicara(r, u) {
    if (!u.ada) return r; const k = u.ada; r.mulut = lerp(r.mulut, max(u.mulut * 0.92, r.mulut * 0.12 * u.mulut), k); r.lebar *= lerp(1, u.lebar, k); r.bulat = lerp(r.bulat, u.bulat, k); r.senyum *= lerp(1, 1 - 0.62 * u.bulat - 0.34 * u.mulut * (1 - u.bulat), k); r.lidah = lerp(r.lidah, 0.35, k * 0.6); return r;
  }

  // ---------- jala ----------
  const BINTANG = Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 10, j = Math.floor(a), f = a - j, r0 = j % 2 ? 0.47 : 1.12, r1 = j % 2 ? 1.12 : 0.47, A = PI / 5, x = lerp(r0, r1 * cos(A), f), y = r1 * sin(A) * f; return [Math.hypot(x, y), Math.atan2(y, x) + j * A + PI / 2]; });
  const SEG = 40, CIN = 6;

  // o = { kaca: bahan atau jala kaca, di: [y, z, skala], warna: {mata, manik, kilau, mulut, dalam, lidah, pipi}, pijar, datar }
  function pasang(kepala, o) {
    const T = THREE, sc = o.di[2], FY = o.di[0], FZ = o.di[1], W = Object.assign({ mata: '#38bdf8', manik: '#070b16', kilau: '#ffffff', bibir: null, dalam: '#12060f', lidah: '#ff7f97', pipi: '#ff7fa6', alis: null }, o.warna || {});
    // permukaan kaca sebagai kisi tinggi z(x, y), supaya wajah mengikuti lekuknya dari sudut mana pun
    const NX = 29, NY = 19, X0 = -0.44, Y0 = -0.26, DX = 0.88 / (NX - 1), DY = 0.5 / (NY - 1), Z = new Float32Array(NX * NY).fill(NaN);
    if (o.kaca && o.kaca.isMesh) {
      const q = new T.Mesh(o.kaca.geometry, new T.MeshBasicMaterial({ side: T.DoubleSide })), R = new T.Raycaster(), a = new T.Vector3(), d = new T.Vector3(0, 0, -1); q.updateMatrixWorld();
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { R.set(a.set(X0 + i * DX, Y0 + j * DY, 3), d); const h = R.intersectObject(q)[0]; if (h && h.point.z > 0) Z[j * NX + i] = h.point.z; }
      q.material.dispose();
      for (let n = 0; n < 12; n++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (isNaN(Z[j * NX + i])) { let s = 0, c = 0; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => { const u = i + x, v = j + y; if (u >= 0 && v >= 0 && u < NX && v < NY && !isNaN(Z[v * NX + u])) { s += Z[v * NX + u]; c++; } }); if (c) Z[j * NX + i] = s / c - 0.01; }
    }
    const datar = o.datar || isNaN(Z[0]) && isNaN(Z[(NX * NY) >> 1]);
    const muka = (x, y) => { if (datar) return FZ - (o.lekuk || 0) * x * x; const u = klem((x - X0) / DX, 0, NX - 1.001), v = klem((y - Y0) / DY, 0, NY - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, q = j * NX + i; return (Z[q] * (1 - f) + Z[q + 1] * f) * (1 - g) + (Z[q + NX] * (1 - f) + Z[q + NX + 1] * f) * g; };

    // susun titik dan segitiga
    const C = [], E = [], I = []; let nv = 0; const lin = (h) => { const c = new T.Color(h); if (o.linear !== false) c.convertSRGBToLinear(); return c; };
    const titik = (n, warna, pijar) => { const a = nv; for (let i = 0; i < n; i++) { C.push(warna.r, warna.g, warna.b); E.push(pijar); } nv += n; return a; };
    const cakram = (seg, cin, warna, pijar) => { const a = titik(1 + seg * cin, warna, pijar); for (let s = 0; s < seg; s++) { const q = (s + 1) % seg; I.push(a, a + 1 + s, a + 1 + q); for (let r = 1; r < cin; r++) { const p = a + 1 + (r - 1) * seg, w = a + 1 + r * seg; I.push(p + s, w + s, w + q, p + s, w + q, p + q); } } return a; };
    const pipa = (n, m, tutup, warna, pijar) => { const a = titik(n * m, warna, pijar); for (let i = 0; i < (tutup ? n : n - 1); i++) for (let j = 0; j < m; j++) { const p = a + i * m + j, q = a + i * m + (j + 1) % m, r = a + ((i + 1) % n) * m + j, s = a + ((i + 1) % n) * m + (j + 1) % m; I.push(p, r, s, p, s, q); } return a; };
    const kisi = (n, m, warna, pijar) => { const a = titik(n * m, warna, pijar); for (let j = 0; j < m - 1; j++) for (let i = 0; i < n - 1; i++) { const p = a + j * n + i; I.push(p, p + 1, p + n + 1, p, p + n + 1, p + n); } return a; };
    const w = {}; Object.keys(W).forEach((k) => { if (W[k]) w[k] = lin(W[k]); }); w.bibir = w.bibir || w.mata; w.alis = w.alis || w.mata; const pj = o.pijar === undefined ? 1.05 : o.pijar, redup = 0.02;
    const bag = { pipi: [0, 1].map(() => cakram(18, 3, w.pipi, pj * 0.55)), mata: [0, 1].map(() => cakram(SEG, CIN + 1, w.mata, pj)), manik: [0, 1].map(() => cakram(24, 4, w.manik, 0)), kilau: [0, 1, 2, 3].map(() => cakram(12, 2, w.kilau, 0.55)), alis: [0, 1].map(() => pipa(11, 8, false, w.alis, pj)), dalam: kisi(23, 7, w.dalam, 0), lidah: kisi(17, 5, w.lidah, pj * 0.34), bibir: pipa(60, 8, true, w.bibir, pj) };
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), g = new T.BufferGeometry(), pa = new T.BufferAttribute(P, 3), na = new T.BufferAttribute(N, 3); pa.setUsage(T.DynamicDrawUsage); na.setUsage(T.DynamicDrawUsage);
    g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('aPijar', new T.Float32BufferAttribute(E, 1)); g.setIndex(I); g.setDrawRange(0, I.length);   // jangkauan gambar yang pasti = tanda bagi js/jahit.js supaya tidak dijahit
    g.boundingSphere = new T.Sphere(new T.Vector3(0, FY, FZ), 0.5 * sc);
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: o.kasar === undefined ? 0.16 : o.kasar, metalness: 0, side: T.DoubleSide });
    m.onBeforeCompile = (h) => { h.vertexShader = 'attribute float aPijar; varying float vPijar;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPijar = aPijar;'); h.fragmentShader = 'varying float vPijar;\n' + h.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor * vPijar;'); };
    m.customProgramCacheKey = () => 'ih-ekspresi';
    const jala = new T.Mesh(g, m); jala.name = 'IH_EKSPRESI'; jala.userData.tanpaBayangan = true; kepala.add(jala);

    const taruh = (i, x, y, z, nx, ny, nz) => { const q = i * 3, l = Math.hypot(nx, ny, nz) || 1; P[q] = x; P[q + 1] = y; P[q + 2] = z; N[q] = nx / l; N[q + 1] = ny / l; N[q + 2] = nz / l; };
    const dx = (o.jarakMata || 0.150) * sc, ey = FY + 0.022 * sc, RR = (o.mata || 0.088) * sc, tonjol = (o.tonjol || 0.15) * sc * 0.1, LAPIS = 0.0035;

    function atur(r) {
      const kaca = r.kaca, tt = r.waktu || 0;
      [-1, 1].forEach((s, e) => {
        const per = s < 0 ? r.kiriBuka : r.kananBuka, buka = klem(r.buka * per, 0, 1.25), rx = RR * 0.92 * r.besar, ry = RR * 1.08 * r.besar * (1 + 0.05 * max(0, buka - 1)), cx = s * dx, b = r.bintang, dekat = 1 - b;
        // kelopak dalam satuan mata: atas turun saat menutup, bawah naik saat tersenyum
        const miring = -r.serong * s * 0.55, tutup = halus(1 - buka), kA = (u) => lerp(-0.62, 1.12, klem(buka, 0, 1)) + (buka > 1 ? 0.2 : 0) + miring * u * (0.35 + 0.65 * dekat) * (1 - tutup * 0.5) - u * u * 0.16 * (1 - tutup) , kB = (u) => lerp(-1.15, -0.62, tutup) + r.bawah * 1.02 * (1 - tutup * 0.7) + (r.lengkung * 0.62) * (1 - u * u) - r.lengkung * 0.30 * u * u + tutup * 0.42 * u * u + miring * 0.35 * u * r.bawah;
        const batas = (u, v) => { const c = lerp(Math.sqrt(max(0, 1 - u * u)), 1, tutup * tutup); let at = kA(u), bw = kB(u); const t0 = 0.17 * (1 - 0.35 * u * u) * (tutup > 0.5 ? Math.sqrt(max(0.03, 1 - u * u * u * u)) : 1); if (at - bw < t0) { const m2 = (at + bw) / 2; at = m2 + t0 / 2; bw = m2 - t0 / 2; } at = min(at, c); bw = max(bw, -c); if (at < bw) at = bw = klem((at + bw) / 2, -c, c); return klem(v, bw, at); };
        const kubah = (u, v) => tonjol * Math.sqrt(max(0, 1 - min(1, u * u + v * v) * 0.96));
        const A = bag.mata[e]; const tulisMata = (i, u, v, kulit) => { const x = cx + u * rx, y = ey + v * ry; taruh(i, x, y, muka(x, y) + (kulit ? -(o.rok || 0.004) : LAPIS + kubah(u, v)), u * 0.55, v * 0.55, kulit ? 0.25 : 1); };
        tulisMata(A, 0, lerp(batas(0, 0), 0, b), false);
        for (let c = 1; c <= CIN + 1; c++) { const q = min(1, c / CIN); for (let k = 0; k < SEG; k++) { const a = k / SEG * PI * 2 + PI / 2; let u = cos(a) * q, v = batas(cos(a) * q, sin(a) * q); if (b > 0.001) { const B = BINTANG[k], bu = cos(B[1]) * B[0] * q, bv = sin(B[1]) * B[0] * q; u = lerp(u, bu, b); v = lerp(v, bv, b); } tulisMata(A + 1 + (c - 1) * SEG + k, u, v, c > CIN); } }
        // manik: bergeser mengikuti lirikan, tetap di dalam mata, dan ikut tertutup kelopak
        const R0 = 0.56 * r.pupil * (1 - b), goy = r.putar ? [cos(tt * 9 + s) * 0.2 * r.putar, sin(tt * 9 + s) * 0.2 * r.putar] : [0, 0]; let gx = r.lx * 0.42 - s * 0.05 + goy[0], gy = r.ly * 0.36 - 0.05 + goy[1]; { const l = Math.hypot(gx, gy), m2 = max(0.02, 0.93 - R0); if (l > m2) { gx *= m2 / l; gy *= m2 / l; } }
        const M = bag.manik[e], tulisManik = (i, u, v, n) => { const vv = batas(u, v), x = cx + u * rx, y = ey + vv * ry, rata = tutup > 0.9 ? -0.006 : 0.0022; taruh(i, x, y, muka(x, y) + LAPIS + kubah(u, vv) + rata + n * 0.002, (u - gx) * 0.5, (vv - gy) * 0.5, 1); };
        tulisManik(M, gx, gy, 1); for (let c = 1; c <= 4; c++) for (let k = 0; k < 24; k++) { const a = k / 24 * PI * 2, q = R0 * c / 4; tulisManik(M + 1 + (c - 1) * 24 + k, gx + cos(a) * q * 0.96, gy + sin(a) * q * 1.02, 1 - c / 4); }
        // kilau: dua titik cahaya. Mata berkaca-kaca membuatnya membesar dan bergoyang halus
        [[0.24, 0.34, 0.25], [-0.24, -0.26, 0.135]].forEach(([ox, oy, kr], n) => { const K = bag.kilau[e * 2 + n], kx = gx * 0.86 + ox * r.pupil + kaca * sin(tt * 7 + n * 2) * 0.02, ky = gy * 0.86 + oy * r.pupil + kaca * cos(tt * 6 + n) * 0.02, rr = kr * (1 + kaca * 0.42) * (1 - b) * (batas(kx, ky) === ky ? 1 : 0.001);
          const tl = (i, u, v) => { const vv = batas(u, v), x = cx + u * rx, y = ey + vv * ry; taruh(i, x, y, muka(x, y) + LAPIS + kubah(u, vv) + (tutup > 0.9 ? -0.008 : 0.0058), 0, 0, 1); }; tl(K, kx, ky); for (let c = 1; c <= 2; c++) for (let k = 0; k < 12; k++) { const a = k / 12 * PI * 2; tl(K + 1 + (c - 1) * 12 + k, kx + cos(a) * rr * c / 2, ky + sin(a) * rr * c / 2); } });
        // alis: garis cahaya tipis di atas mata, hanya muncul saat dibutuhkan
        const L = bag.alis[e], al = r.alis, pj2 = 0.072 * sc * (0.55 + 0.45 * al), ay = ey + ry * 1.0 + (0.030 + 0.026 * r.alisY + (s > 0 ? 0.020 : -0.006) * r.alisBeda) * sc, tb = 0.0135 * sc * halus(al * 1.4);
        for (let i = 0; i < 11; i++) { const u = i / 10 * 2 - 1, x = cx + u * pj2, y = min(ay - r.serong * s * u * 0.034 * sc + (1 - u * u) * 0.014 * sc * (1 - 0.6 * max(0, -r.serong)), FY + 0.181 * sc), z = muka(x, y) + LAPIS, rr = tb * (u * u > 0.999 ? 0.05 : Math.pow(1 - Math.pow(abs(u), 4), 0.5) * 0.35 + 0.65); for (let j = 0; j < 8; j++) { const a = j / 8 * PI * 2; taruh(L + i * 8 + j, x, y + cos(a) * rr, z + sin(a) * rr * 0.7 - (al < 0.02 ? 0.02 : 0), 0, cos(a), sin(a)); } }
        // pipi
        const Q = bag.pipi[e], pr = 0.052 * sc * halus(r.pipi * 1.3), px = s * dx * 1.52, py = FY - 0.062 * sc; taruh(Q, px, py, muka(px, py) + (pr > 0.001 ? 0.0024 : -0.02), 0, 0, 1); for (let c = 1; c <= 3; c++) for (let k = 0; k < 18; k++) { const a = k / 18 * PI * 2, x = px + cos(a) * pr * 1.35 * c / 3, y = py + sin(a) * pr * 0.72 * c / 3; taruh(Q + 1 + (c - 1) * 18 + k, x, y, muka(x, y) + (pr > 0.001 ? 0.0024 : -0.02), 0, 0, 1); }
      });

      // mulut: garis senyum yang bisa membuka. Bibir bawah turun lebih jauh daripada bibir atas naik
      const buka = max(0, r.mulut), bul = klem(r.bulat, 0, 1), lb = (o.mulut || 0.062) * sc * r.lebar * (1 - 0.22 * bul) * (1 + 0.10 * buka * (1 - bul)), tg = buka * 0.088 * sc * (o.tinggiMulut || 1), atas = tg * lerp(0.12, 0.44, bul), turun = tg * lerp(0.88, 0.56, bul), sg = r.senyum * 0.047 * sc * (1 - 0.5 * bul), my = FY - (o.mulutY || 0.070) * sc + tg * 0.24 - 0.022 * sc * halus((r.lebar - 0.95) / 0.35) * (1 - bul) - 0.012 * sc * halus(buka * 1.5) * (1 - bul), tb = 0.0118 * sc, MX = r.miring * 0.016 * sc;
      const pangkat = lerp(0.62, 1, bul), dasar = (u) => my - sg * Math.pow(max(0, 1 - u * u), 0.72) + sg * 0.35 + r.miring * 0.016 * sc * u, yA = (u) => dasar(u) + atas * Math.pow(max(0, 1 - u * u), 0.5), yB = (u) => dasar(u) - turun * Math.pow(max(0, 1 - u * u), 0.5 * pangkat + 0.02);
      const B = bag.bibir; for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, u = cos(a), x = MX + u * lb, y = sin(a) >= 0 ? yA(u) : yB(u), d = 0.02, u1 = cos(a + d), u0 = cos(a - d), y1 = sin(a + d) >= 0 ? yA(u1) : yB(u1), y0 = sin(a - d) >= 0 ? yA(u0) : yB(u0); let tx = (u1 - u0) * lb, ty = y1 - y0; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const z = muka(x, y) + LAPIS, rr = tb * (1 + 0.12 * buka); for (let j = 0; j < 8; j++) { const q = j / 8 * PI * 2, c = cos(q), k = sin(q); taruh(B + i * 8 + j, x - ty * c * rr, y + tx * c * rr, z + k * rr * 0.75, -ty * c, tx * c, k); } }
      const ada = tg > 0.004 * sc; for (let j = 0; j < 7; j++) for (let i = 0; i < 23; i++) { const u = (i / 22 * 2 - 1) * 0.995, x = MX + u * lb, y = lerp(yB(u), yA(u), j / 6); taruh(bag.dalam + j * 23 + i, x, y, muka(x, y) + (ada ? 0.0016 : -0.02), 0, 0, 1); }
      // lidah: gundukan di dasar mulut, dipotong oleh bibir
      const tl = klem(r.lidah, 0, 1) * halus((tg / sc - 0.03) / 0.035) * (1 - 0.5 * bul); for (let j = 0; j < 5; j++) for (let i = 0; i < 17; i++) { const u = (i / 16 * 2 - 1) * 0.74, x = MX + u * lb, a = yB(u), y = lerp(a, min(yA(u), a + (yA(0) - yB(0)) * 0.50 * tl * (1 - Math.pow(abs(u) / 0.74, 2.4)) * (1 - 0.10 * Math.exp(-u * u * 90))), j / 4); taruh(bag.lidah + j * 17 + i, x, y, muka(x, y) + (tl > 0.02 ? 0.0032 : -0.02), 0, (j / 4 - 0.4) * 0.8, 1); }
      pa.needsUpdate = na.needsUpdate = true;
    }
    atur(Object.assign({}, BIASA)); return { jala, atur, muka, buang() { g.dispose(); m.dispose(); } };
  }

  IH.ekspresi = { RUPA, BIASA, pasang, main, kedip, ucap, bicara, campur, rupa: (n) => Object.assign({}, lengkap[n] || lengkap.biasa) };
})();
