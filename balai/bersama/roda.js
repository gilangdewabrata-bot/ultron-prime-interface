/* Mesin roda gigi: bentuk gigi dihitung, bukan dikira-kira. Three.js r128, tanpa berkas model, tanpa bahan.
   RODA(T).hub({...})    delapan roda kerucut di delapan sudut kubus. Tertutup = kubus, diputar = bintang
   RODA(T).planet({...}) matahari, planet, dan cincin bergigi dalam
   RODA(T).deret([...])  deretan roda lurus yang saling menggerakkan
   Semuanya mengembalikan { skema, data, bagian: [{ nama, geo, pos, poros, laju }], putar(sudut) → daftar sudut tiap bagian }.
   Gigi lurus memakai lengkung involut 20 derajat. Gigi kerucut dibentuk dengan menggelindingkannya di atas roda mahkota (oktoid),
   jadi dua roda mana pun yang satu keluarga pasti pas. Pemeriksanya ada di RODA(T).periksa dan dijalankan oleh alat/periksa-roda.js */
(function (G) {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, cl = (v, a, b) => Math.min(b, Math.max(a, v)), inv = a => Math.tan(a) - a;
  const fpb = (a, b) => b ? fpb(b, a % b) : a;

  /* ---------- gigi lurus (involut) ---------- */
  /* Setengah lebar gigi, dalam radian, pada jari-jari r. Lebih kecil dari dasar involut = dinding lurus ke pusat */
  const A0 = 20 * PI / 180;
  function lebarGigi(N, m, r, longgar) { const R = N * m / 2, rb = R * Math.cos(A0); return PI / (2 * N) - longgar / (2 * R) + inv(A0) - (r > rb ? inv(Math.acos(rb / r)) : 0); }
  /* Garis tepi roda: gigi ke-0 tepat di sudut 0. dalam = gigi cincin (celahnya yang berbentuk gigi) */
  function garis(N, m, o = {}) {
    const R = N * m / 2, lg = (o.longgar === undefined ? .06 : o.longgar) * m * (o.dalam ? -1 : 1), ra = R + m * (o.dalam ? 1.2 : 1), rd = R - m * (o.dalam ? .9 : 1.2), n = o.halus || 5, P = [], geser = o.dalam ? PI / N : 0;
    const sisi = []; for (let i = 0; i <= n; i++) { const r = rd + (ra - rd) * i / n; sisi.push([r, Math.max(.0015, lebarGigi(N, m, r, lg))]); }
    for (let i = 0; i < N; i++) { const c = i / N * TAU + geser; for (const [r, w] of sisi) P.push([r, c - w]); for (const [r, w] of sisi.slice().reverse()) P.push([r, c + w]); }
    return P.map(([r, a]) => [Math.cos(a) * r, Math.sin(a) * r]);
  }

  /* ---------- gigi kerucut (oktoid) ---------- */
  /* Batas gigi pada bola satuan: sudut kutub θ untuk azimut φ. tirus = sudut kerucut jarak bagi, Nm = jumlah gigi roda mahkota.
     Titik dianggap bagian roda kalau tidak pernah disapu gigi mahkota selama menggelinding */
  function profilKerucut(N, tirus, Nm, o) {
    const ad = 2 / Nm, dasar = tirus - ad * 1.25, puncak = tirus + ad * .92, n = o.halus, J = 90, tb = new Float32Array(n + 1), lg = o.longgar * 2 / Nm, tT = Math.tan(A0);
    const gigi = (lam, psi) => { /* di dalam gigi mahkota? lam = tinggi dari bidang bagi ke arah roda, psi = azimut */ if (lam < -ad * 1.3) return true; const k = Math.round(psi / TAU * Nm) * TAU / Nm, lebar = PI / (2 * Nm) + lg / 2 - Math.tan(lam) * tT; return lebar > 0 && lam < ad * 1.25 && Math.abs(psi - k) < lebar; };
    const st = Math.sin(tirus), ct = Math.cos(tirus), kena = (th, ph) => {
      for (let j = -J; j <= J; j++) { const gul = j / J * 2.2 * TAU / N, a = ph + gul, s = Math.sin(th), x = s * Math.cos(a), y = s * Math.sin(a), z = Math.cos(th);
        /* kerangka mahkota: garis bagi (sudut kutub = tirus, azimut 0) menjadi sumbu-x, normal bidang bagi menjadi z */
        const px = x * st + z * ct, pz = x * -ct + z * st, lam = Math.asin(cl(pz, -1, 1)), psi = Math.atan2(y, px) - gul * st;
        if (gigi(lam, psi + PI / Nm)) return true; } return false; };
    for (let i = 0; i <= n; i++) { const ph = (i / n - .5) * TAU / N; let a = dasar, b = puncak; if (!kena(puncak, ph)) { tb[i] = puncak; continue; } for (let k = 0; k < 13; k++) { const c = (a + b) / 2; if (kena(c, ph)) b = c; else a = c; } tb[i] = a; }
    return { n, tb, dasar, puncak, di(ph) { const u = ph / TAU * N + .5, f = (u - Math.floor(u)) * n, i = Math.min(n - 1, Math.floor(f)); return tb[i] + (tb[i + 1] - tb[i]) * (f - i); } };
  }

  /* ---------- bentuk luar hub ---------- */
  const nrm = (a, p) => Math.pow(a.reduce((s, v) => s + Math.pow(Math.abs(v), p), 0), 1 / p);
  const BENTUK = {
    kubus: (x, y, z) => 1 / nrm([x, y, z], 22),
    rombo: (x, y, z) => 1.3 / nrm([(x + y), (x - y), (x + z), (x - z), (y + z), (y - z)].map(v => v * .7071 * 1.02), 18),
    bola: () => 1.3,
    biji: (x, y, z) => 1.17 + .34 * Math.pow(Math.max(0, (Math.abs(x) + Math.abs(y) + Math.abs(z)) / 1.7320508 - .8) / .2, 1.5)
  };
  /* Urutan sudut kubus mengikuti Lingkar Delapan: dua balai yang bertetangga di lingkar selalu menjadi dua roda yang bertaut */
  const SUDUT = [[-1, 1, 1], [1, 1, 1], [1, -1, 1], [-1, -1, 1], [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]];

  G.RODA = function (T) {
    const V = a => new T.Vector3(a[0], a[1], a[2]);
    const jaring = (P, I, rata) => { let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); if (rata) g = g.toNonIndexed(); g.computeVertexNormals(); return g; };
    const gabung = L => { const p = [], n = []; for (const g0 of L) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g; };
    const lempeng = (luar, lubang, tebal) => { const s = new T.Shape(luar.map(q => new T.Vector2(q[0], q[1]))); for (const l of lubang) s.holes.push(new T.Path(l.map(q => new T.Vector2(q[0], q[1])))); const b = Math.min(.12 * tebal, .02), g = new T.ExtrudeGeometry(s, { depth: tebal - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, b - tebal / 2); g.clearGroups(); return g; };
    const bundar = (r, n = 40, a0 = 0) => Array.from({ length: n }, (_, i) => [Math.cos(a0 + i / n * TAU) * r, Math.sin(a0 + i / n * TAU) * r]);
    const jendela = (r0, r1, n) => r1 - r0 < .05 ? [] : Array.from({ length: n }, (_, i) => { const c = i / n * TAU, h = TAU / n * .34, p = []; for (let k = 0; k <= 6; k++) { const a = c - h + 2 * h * k / 6; p.push([Math.cos(a) * r1, Math.sin(a) * r1]); } for (let k = 6; k >= 0; k--) { const a = c - h * .7 + 1.4 * h * k / 6; p.push([Math.cos(a) * r0, Math.sin(a) * r0]); } return p; });

    /* ===== Hub: delapan roda, satu kubus ===== */
    function hub(o = {}) {
      const d = Object.assign({ gigi: [15, 15], bentuk: 'kubus', jari: 1, longgar: .09, halus: 14, lapis: 5 }, o); if (d.gigi.some(n => n % 3 || n < 9)) throw new Error('Jumlah gigi hub harus kelipatan 3, paling sedikit 9');
      const BETA = Math.acos(1 / 3), [NA, NB] = d.gigi, gA = Math.atan2(Math.sin(BETA), NB / NA + Math.cos(BETA)), tirus = [gA, BETA - gA], Nm = NA / Math.sin(gA), luar = BENTUK[d.bentuk], r0 = .40 * d.jari, prof = [0, 1].map(k => profilKerucut(d.gigi[k], tirus[k], Nm, d)), bagian = [];
      const kerangka = SUDUT.map(s => { const z = V(s).normalize(), t = V([s[0], 0, 0]).multiplyScalar(-1); t.addScaledVector(z, -t.dot(z)).normalize(); const y = new T.Vector3().crossVectors(z, t); return { s, jenis: s[0] * s[1] * s[2] > 0 ? 0 : 1, z, M: new T.Matrix4().makeBasis(t, y, z) }; });
      kerangka.forEach((k, i) => {
        const N = d.gigi[k.jenis], pf = prof[k.jenis], n = N * d.halus, fas = k.jenis ? PI / N : 0, arah = (th, ph) => { const s = Math.sin(th); return new T.Vector3(s * Math.cos(ph), s * Math.sin(ph), Math.cos(th)); }, R = v => { const w = v.clone().applyMatrix4(k.M); return luar(w.x, w.y, w.z) * d.jari; };
        /* permukaan luar: cincin-cincin dari poros ke ujung gigi, tepinya dipotong miring sedikit */
        const tepi = []; for (let j = 0; j < n; j++) { const ph = j / n * TAU; tepi.push([ph, pf.di(ph - fas)]); }
        const cin = (u, kr) => tepi.map(([ph, th]) => { const v = arah(th * u, ph); return v.multiplyScalar(R(v) * kr); }), ring = []; for (let q = 1; q <= d.lapis; q++) ring.push(cin(q / d.lapis * .955, 1)); ring.push(cin(1, .975));
        const P = [], I = [], pu = (v) => (P.push(v.x, v.y, v.z), P.length / 3 - 1), pusat = pu(arah(0, 0).multiplyScalar(R(arah(0, 0)))), id = ring.map(c => c.map(pu)); for (let j = 0; j < n; j++) { const j1 = (j + 1) % n; I.push(pusat, id[0][j], id[0][j1]); for (let q = 0; q < id.length - 1; q++) I.push(id[q][j], id[q + 1][j], id[q + 1][j1], id[q][j], id[q + 1][j1], id[q][j1]); } const gLuar = jaring(P, I);
        /* arah cahaya dihitung dari rumus bentuknya, jadi muka kubus benar-benar rata dan rusuknya tegas. Cincin terakhir dimiringkan sebagai tepi potong */
        { const nn = gLuar.attributes.normal, f = v => v.length() / R(v.clone().normalize()), e = .002, t = new T.Vector3(), w = new T.Vector3(); for (let c = 0; c < nn.count; c++) { t.set(P[c * 3], P[c * 3 + 1], P[c * 3 + 2]); const f0 = f(t); w.set(f(t.clone().setX(t.x + e)) - f0, f(t.clone().setY(t.y + e)) - f0, f(t.clone().setZ(t.z + e)) - f0).normalize(); if (c >= nn.count - n) w.addScaledVector(t.setZ(0).normalize(), .55).normalize(); nn.setXYZ(c, w.x, w.y, w.z); } }
        /* dinding gigi lurus menuju pusat, lalu mangkuk dalam */
        const P2 = [], I2 = [], a = ring[ring.length - 1].map(v => (P2.push(v.x, v.y, v.z), P2.length / 3 - 1)), b = tepi.map(([ph, th]) => { const v = arah(th, ph).multiplyScalar(r0); P2.push(v.x, v.y, v.z); return P2.length / 3 - 1; }); for (let j = 0; j < n; j++) { const j1 = (j + 1) % n; I2.push(a[j], b[j], b[j1], a[j], b[j1], a[j1]); } const gSisi = jaring(P2, I2);
        const P3 = [], I3 = [], c0 = (P3.push(0, 0, r0), 0), c1 = tepi.map(([ph, th]) => { const v = arah(th * .5, ph).multiplyScalar(r0); P3.push(v.x, v.y, v.z); return P3.length / 3 - 1; }), c2 = tepi.map(([ph, th]) => { const v = arah(th, ph).multiplyScalar(r0); P3.push(v.x, v.y, v.z); return P3.length / 3 - 1; }); for (let j = 0; j < n; j++) { const j1 = (j + 1) % n; I3.push(c0, c1[j1], c1[j], c1[j], c2[j1], c2[j], c1[j], c1[j1], c2[j1]); } const gDalam = jaring(P3, I3);
        bagian.push({ nama: 'roda', ke: i, jenis: k.jenis, geo: gabung([gLuar, gSisi, gDalam]), luar: gLuar, sisi: gabung([gSisi, gDalam]), M: k.M, poros: k.z.toArray(), N, laju: k.jenis ? -NA / NB : 1, ujung: R(arah(0, 0)) });
      });
      /* inti: bola dengan delapan as dan enam tiang muka. Tiang mengisi daerah yang tidak pernah disapu roda mana pun */
      const inti = [new T.IcosahedronGeometry(r0 * .86, 3)]; for (const k of kerangka) { const g = new T.CylinderGeometry(.075 * d.jari, .075 * d.jari, r0 * .5, 14); g.rotateX(PI / 2); g.translate(0, 0, r0 * .95); g.applyMatrix4(k.M); inti.push(g); }
      bagian.push({ nama: 'inti', geo: gabung(inti), M: new T.Matrix4(), laju: 0 });
      const aman = prof.map(p => Math.max(...p.tb) + .022), tutup = []; for (const [ax, u, w] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [1, -1]) {
        const n = 72, t = []; for (let j = 0; j < n; j++) { const a = j / n * TAU; let lo = 0, hi = .75; const di = b => { const v = [0, 0, 0]; v[ax] = s * Math.cos(b); v[u] = Math.sin(b) * Math.cos(a) * s; v[w] = Math.sin(b) * Math.sin(a); return v; }; for (let q = 0; q < 18; q++) { const c = (lo + hi) / 2, v = V(di(c)); kerangka.some(k => v.angleTo(k.z) < aman[k.jenis]) ? hi = c : lo = c; } t.push([a, Math.min(lo, .44), di]); }
        const P = [], I = [], pu = (b, r, di) => { const v = di(b), e = r || Math.min(luar(...v), 1.16) * d.jari * .985; P.push(v[0] * e, v[1] * e, v[2] * e); return P.length / 3 - 1; }, c = pu(0, 0, t[0][2]), c9 = pu(0, r0 * .8, t[0][2]), A = [.55, .94, 1].map((f, q) => t.map(([, b, di]) => { const v = di(b * f), e = Math.min(luar(...v), 1.16) * d.jari * (q === 2 ? .955 : .985); P.push(v[0] * e, v[1] * e, v[2] * e); return P.length / 3 - 1; })), B = t.map(([, b, di]) => pu(b, r0 * .8, di));
        for (let j = 0; j < n; j++) { const j1 = (j + 1) % n; I.push(c, A[0][j], A[0][j1], c9, B[j1], B[j]); for (let q = 0; q < 2; q++) I.push(A[q][j], A[q + 1][j], A[q + 1][j1], A[q][j], A[q + 1][j1], A[q][j1]); I.push(A[2][j], B[j], B[j1], A[2][j], B[j1], A[2][j1]); } tutup.push(jaring(P, I, true)); }
      bagian.push({ nama: 'muka', geo: gabung(tutup), M: new T.Matrix4(), laju: 0 });
      /* satu putaran penuh sampai kembali menjadi bentuk awal: kedua jenis roda harus menempuh kelipatan 120 derajat */
      const g = fpb(NA, NB), kembali = TAU / 3 * NB / g;
      return { skema: 'infinite-hub/roda@1', jenis: 'hub', data: d, tirus, prof, kerangka, bagian, kembali, putar: a => bagian.map(b => a * b.laju), sudut: i => bagian[i].laju };
    }

    /* ===== Planet ===== */
    function planet(o = {}) {
      const d = Object.assign({ matahari: 24, planet: 15, jumlah: 3, modul: .05, tebal: .16 }, o), { matahari: S, planet: P, jumlah: K, modul: m, tebal: b } = d, C = S + 2 * P; if ((S + C) % K) throw new Error('Gigi matahari + cincin harus habis dibagi jumlah planet');
      const j = (S + P) * m / 2, bagian = [], rs = S * m / 2, rp = P * m / 2, rc = C * m / 2;
      bagian.push({ nama: 'matahari', geo: lempeng(garis(S, m), [bundar(rs * .22, 24), ...jendela(rs * .38, rs * .72, 5)], b), pos: [0, 0, 0], N: S, fas: 0, laju: 1 });
      const wL = S / (S + C); /* lengan pembawa, cincin diam */
      for (let i = 0; i < K; i++) { const a = i / K * TAU; bagian.push({ nama: 'planet', ke: i, geo: lempeng(garis(P, m), [bundar(rp * .26, 20), ...jendela(rp * .42, rp * .70, 3)], b), a0: a, j, N: P, laju: wL - (1 - wL) * S / P }); }
      bagian.push({ nama: 'cincin', geo: lempeng(bundar(rc + m * 3.2, 96), [garis(C, m, { dalam: true }).reverse()], b * 1.15), pos: [0, 0, 0], N: C, laju: 0 });
      { const s = []; const seg = 24; for (let i = 0; i < K; i++) { const a = i / K * TAU, h = PI / K; for (let q = -seg / 2; q <= seg / 2; q++) { const t = q / (seg / 2), r = j * .62 + (j * 1.0 + rp * .42 - j * .62) * Math.pow(Math.max(0, Math.cos(t * PI / 2)), .8); s.push([Math.cos(a + t * h * .98) * r, Math.sin(a + t * h * .98) * r]); } } const g = lempeng(s, [bundar(rs * .22, 24)], b * .35); g.translate(0, 0, -b * .85); const L = [g]; for (let i = 0; i < K; i++) { const a = i / K * TAU, q = new T.CylinderGeometry(rp * .23, rp * .23, b * 1.5, 18); q.rotateX(PI / 2); q.translate(Math.cos(a) * j, Math.sin(a) * j, -b * .1); L.push(q); } bagian.push({ nama: 'lengan', geo: gabung(L), pos: [0, 0, 0], laju: wL }); }
      /* sudut awal planet supaya giginya masuk ke celah matahari; cincin lalu otomatis pas karena (S + C) habis dibagi K */
      const putar = a => bagian.map(q => q.nama === 'planet' ? { sudut: (q.a0 + a * wL) + PI + PI / P + (q.a0 + a * wL - a) * S / P, x: Math.cos(q.a0 + a * wL) * j, y: Math.sin(q.a0 + a * wL) * j } : { sudut: a * q.laju + (q.nama === 'cincin' ? (P % 2 ? PI / C : 0) : 0), x: 0, y: 0 });
      return { skema: 'infinite-hub/roda@1', jenis: 'planet', data: d, bagian, rasio: 1 / wL, putar, jariLuar: rc + m * 3.2, C };
    }

    /* ===== Deret: [gigi, arah menuju roda berikutnya dalam radian], ... ===== */
    function deret(L, o = {}) {
      const m = o.modul || .05, b = o.tebal || .16, bagian = []; let x = 0, y = 0, fas = 0, laju = 1;
      L.forEach(([N, arah], i) => { const r = N * m / 2; if (i) { const [Na, t] = L[i - 1], j = (Na + N) * m / 2; x += Math.cos(t) * j; y += Math.sin(t) * j; fas = t + PI + PI / N + (t - fas) * Na / N; laju *= -Na / N; } bagian.push({ nama: 'roda', ke: i, geo: lempeng(garis(N, m), [bundar(Math.max(r * .16, .03), 20), ...jendela(r * .36, r * .74, N > 30 ? 6 : N > 18 ? 5 : 3)], b), N, fas, laju, pos: [x, y, 0] }); });
      return { skema: 'infinite-hub/roda@1', jenis: 'deret', data: { L, modul: m, tebal: b }, bagian, putar: a => bagian.map(q => ({ sudut: q.fas + a * q.laju, x: q.pos[0], y: q.pos[1] })) };
    }

    /* ---------- pemeriksa: dua roda tidak boleh menempati tempat yang sama ---------- */
    /* Roda kerucut mengarah ke pusat, jadi cukup diperiksa pada satu bola. Roda lurus cukup diperiksa pada satu bidang */
    function periksa(r, langkah = 40, titik = 24000) {
      let tabrak = 0, n = 0, jarak = 9;
      if (r.jenis === 'hub') { const inv = r.kerangka.map(k => k.M.clone().invert()), v = new T.Vector3(), g = (1 + Math.sqrt(5)) / 2, [NA, NB] = r.data.gigi;
        for (let s = 0; s < langkah; s++) { const a = s / langkah * TAU / NA * 3.37; for (let i = 0; i < titik; i++) { const z = 1 - 2 * (i + .5) / titik, q = Math.sqrt(1 - z * z), f = i / g * TAU; let isi = 0, lebih = []; for (let k = 0; k < 8; k++) { v.set(q * Math.cos(f), q * Math.sin(f), z).applyMatrix4(inv[k]); const J = r.kerangka[k].jenis, th = Math.acos(cl(v.z, -1, 1)); if (th > r.prof[J].puncak + .15) continue; const e = r.prof[J].di(Math.atan2(v.y, v.x) - a * (J ? -NA / NB : 1) - (J ? PI / NB : 0)) - th; lebih.push(e); if (e > 0) isi++; } n++; if (isi > 1) tabrak++; lebih.sort((a, b) => b - a); if (lebih.length > 1 && lebih[1] > -9) jarak = Math.min(jarak, -lebih[1] - Math.min(0, lebih[0])); } } }
      else { const dalam = (N, m, x, y, cin) => { const R = Math.hypot(x, y), a = Math.atan2(y, x), lg = .06 * m, ra = N * m / 2 + m, rd = N * m / 2 - m * 1.2; if (cin) { if (R > N * m / 2 + m * 1.2) return true; if (R < N * m / 2 - m * .9) return false; const u = ((a - PI / N) / TAU * N + .5), d = (u - Math.floor(u) - .5) * TAU / N; return Math.abs(d) > lebarGigi(N, m, R, -lg); } if (R < rd) return true; if (R > ra) return false; const u = a / TAU * N + .5, d = (u - Math.floor(u) - .5) * TAU / N; return Math.abs(d) < lebarGigi(N, m, R, lg); };
        const m = r.data.modul, roda = r.bagian.map((b, i) => [b, i]).filter(([b]) => b.nama !== 'lengan'); for (let s = 0; s < langkah; s++) { const a = s / langkah * TAU / roda[0][0].N * 3.37, P = r.putar(a); for (let i = 0; i < roda.length; i++) for (let k = i + 1; k < roda.length; k++) { const [A, ia] = roda[i], [B, ib] = roda[k], p = P[ia], q = P[ib], cinB = B.nama === 'cincin', kec = A.nama === 'cincin' ? B : A, kp = kec === A ? p : q, R = kec.N * m / 2 + m * 1.3; for (let t = 0; t < titik / 40; t++) { const rr = R * (.72 + .28 * ((t * .61803) % 1)), f = t / (titik / 40) * TAU, x = kp.x + Math.cos(f) * rr, y = kp.y + Math.sin(f) * rr, c = (o, x, y, cin, N) => { const u = x - o.x, v = y - o.y, cs = Math.cos(-o.sudut), sn = Math.sin(-o.sudut); return dalam(N, m, u * cs - v * sn, u * sn + v * cs, cin); }; n++; if (c(p, x, y, false, A.N) && c(q, x, y, cinB, B.N)) tabrak++; } } } }
      return { tabrak, diperiksa: n, jarak };
    }
    return { hub, planet, deret, periksa, garis, lempeng, bundar, gabung, SUDUT, BENTUK: Object.keys(BENTUK) };
  };
  /* Gerak pamer: berhenti sebentar saat menjadi kubus, lalu berputar halus ke kubus berikutnya */
  G.RODA.ayun = (t, kembali = TAU / 3, lama = 6, diam = 1.4) => { const n = Math.floor(t / lama), u = Math.max(0, (t - n * lama - diam) / (lama - diam)); return (n + u * u * u * (u * (u * 6 - 15) + 10)) * kembali; };
  /* Daftar mesin roda untuk Tablet Hub dan alat/ambil.js. buat = pembuatnya di aset.js */
  G.RODA.PAMER = [
    { kunci: 'kubus', buat: 'hubRoda', nama: 'Hub Roda, bentuk kubus', guna: 'Delapan roda kerucut, satu untuk tiap balai. Tertutup menjadi kubus, diputar menjadi bintang.', kamera: [.62, .3, 2.5, 1.12] },
    { kunci: 'rombo', buat: 'hubRoda', nama: 'Hub Roda, dua belas muka', guna: 'Mesin yang sama, dipotong menjadi dua belas muka seperti Central Hub.', kamera: [.62, .3, 2.75, 1.2], opsi: { bentuk: 'rombo', gigi: [18, 18] } },
    { kunci: 'bola', buat: 'hubRoda', nama: 'Hub Roda, bola', guna: 'Dari luar selalu bulat, walaupun kedelapan rodanya sedang berputar.', kamera: [.62, .3, 2.5, 1.12], opsi: { bentuk: 'bola', gigi: [12, 12] } },
    { kunci: 'biji', buat: 'hubRoda', nama: 'Hub Roda, buah biji', guna: 'Roda kecil dan roda besar bergantian. Yang kecil berputar lebih cepat.', kamera: [.62, .3, 2.5, 1.12], opsi: { bentuk: 'biji', gigi: [12, 18] } },
    { kunci: 'planet', buat: 'planetRoda', nama: 'Roda Planet', guna: 'Roda tengah memutar tiga roda di dalam cincin yang diam. Putarannya jadi lebih pelan dan lebih kuat.', kamera: [.35, .12, 2.7, 1.1] },
    { kunci: 'deret', buat: 'deretRoda', nama: 'Deret Roda', guna: 'Lima roda saling menggerakkan. Arahnya selalu berganti, dan yang kecil berputar paling cepat.', kamera: [.3, .12, 4.0, .9] }];
})(typeof window === 'undefined' ? globalThis : window);
