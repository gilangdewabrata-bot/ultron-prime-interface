/* Menara Inti, balai klan Sparky. Perlu balai.js lebih dulu.
   Pakai: const m = buatMenaraInti(THREE, { gambar: 'img/' }); scene.add(m.grup); m.atur({ buka, urai, malam }); */
window.buatMenaraInti = function (T, opsi = {}) {
  const W = .98, PI = Math.PI, TAU = PI * 2;       // W: setengah lebar irisan depan, radian
  const A0 = -PI / 2 + W, A1 = -PI / 2 + TAU - W; opsi = { latar: '#dcb878', ...opsi, rentang: [A0, A1] };
  const { cl, lp, ss, C, U, L, grup, mat, lampu, taruh, geoSektor, sektor, banyak, keliling, pipa, lapis, bagian, orang, hujan, maket, tutup, kipasLipat } = window.ALAT_BALAI(T, opsi);
  const X = {
    beton: mat('#54809c', { s: 'papan', r: .78 }), betonTua: mat('#2f4d63', { s: 'papan', r: .74 }), lantai: mat('#cfc6b6', { s: 'ubin', r: .52 }), batu: mat('#b9b0a1', { s: 'batu', r: .8 }), plaza: mat('#a9a296', { s: 'ubin', r: .82 }),
    kayu: mat('#6b4a31', { s: 'bilah', r: .56 }), kayuMuda: mat('#8f6a45', { s: 'bilah', r: .6 }), tanah: mat('#84664a', { s: 'tanah', r: .95 }), emas: mat('#c4934a', { s: 'sikat', r: .32, m: 1 }), iris: mat('#c99a4e', { r: .5, m: .55, datar: 1 }), galian: mat('#6b4f38', { s: 'tanah', r: .95, datar: 1 }), tembaga: mat('#a4643c', { s: 'sikat', r: .36, m: 1 }),
    tinta: mat('#141f33', { r: .24, env: 1.2 }), jala: mat('#d8903c', { s: 'jaring', r: .22, m: .25, op: .72, dua: 1, env: 1.3, film: 360, kuat: .45, em: '#ffcf7a', emi: [.05, .5] }), elitra: mat('#1c5f86', { s: 'sikat', r: .30, m: .72, film: 345, kuat: .34, env: 1.2 }), elitraTua: mat('#123a55', { r: .34, m: .7, film: 345, kuat: .2 }), kain: mat('#dccfb8', { tipis: .25, r: .95 }), kainBiru: mat('#33566d', { tipis: .25, r: .95 }), kaca: mat('#6f8a97', { film: 330, kuat: .5, r: .08, op: .2, env: 1.6, dua: 1 }),
    hangat: lampu('#ffdca0', .9, 1.25), inti: lampu('#ffd98a', 1, 1.5), jalur: lampu('#ffcf7a', .75, 1.3), busur: lampu('#bfeaff', 1, 1.3) };

  opsi.iris = X.iris;

  /* ================= 1. Tanah dan ruang Baby ================= */
  { const g = lapis('baby'); const D = -5.9, H = 4, BW = -7.4;
    sektor(g, X.tanah, 8.2, 23, D, 5.46, A0, A1, X.galian); sektor(g, X.tanah, 0, 23, BW, D - BW, A0, A1, X.galian); sektor(g, X.plaza, 13.2, 23, -.4, .4, A0, A1, X.batu); sektor(g, X.batu, 23, 23.6, BW, -BW);
    sektor(g, X.kayu, 7.5, 8.2, D, H);                                          // dinding bilah kayu tua
    sektor(g, X.kayuMuda, 0, 7.5, D, .35);
    banyak(new T.CylinderGeometry(.2, .32, H - .35, 14), X.kayuMuda, g, keliling(11, 7.1, D + .35 + (H - .35) / 2));
    banyak(new T.BoxGeometry(6.6, .34, .3), X.kayu, g, keliling(11, 3.95, D + H - .17).map(v => [v[0], v[1], v[2], v[3]]));  // balok atap seperti akar
    sektor(g, X.betonTua, 1.7, 13.2, -1.9, 1.5);                               // pelat antara ruang Baby dan aula
    taruh(new T.CylinderGeometry(1.15, 1.5, .4, 40), X.tanah, g, 0, D + .55, 0); taruh(new T.SphereGeometry(.62, 32, 20), X.hangat, g, 0, D + 1.45, 0); taruh(new T.TorusGeometry(1.02, .07, 12, 60), X.emas, g, 0, D + 1.45, 0, { rx: PI / 2 });
    for (const [t] of keliling(5, 4.9, 0).map(v => [v[3]])) { const x = Math.cos(t) * 4.9, z = -Math.sin(t) * 4.9; taruh(new T.TorusGeometry(1.02, .4, 16, 40), X.kayuMuda, g, x, D + .62, z, { rx: PI / 2 }); const k = taruh(new T.SphereGeometry(.98, 28, 16), X.kain, g, x, D + .5, z); k.scale.y = .42; }
    orang(g, 'SPK-1A.webp', 1.2, -2.5, D + .35, 2.2); orang(g, 'SPK-1A.webp', 1.2, 2.6, D + .35, 1.5); orang(g, 'SPK-1A.webp', 1.2, .3, D + .35, 3.6);
    /* bagian depan tanah: turun saat dibuka */
    const f = bagian(g, 'baby'); f.position.y = BW; const k = (m, r0, r1, y, h) => taruh(geoSektor(r0, r1, h, A1 - TAU, A0), m, f, 0, y - BW, 0); k(X.tanah, 0, 23, BW, -BW - .4); k(X.plaza, 0, 23, -.4, .4); k(X.batu, 23, 23.6, BW, -BW); L.depan = f;
    /* jalan masuk: delapan jalur cahaya menuju gerbang */
    for (let i = -1; i <= 1; i += 2) taruh(new T.BoxGeometry(.14, .03, 8.6), X.jalur, f, i * 2.7, -BW + .02, 18.6); }

  /* ================= 2. Aula dan cincin Teen ================= */
  { const g = lapis('teen');
    sektor(g, X.lantai, 0, 12.6, -.4, .4); sektor(g, X.beton, 12.2, 13.2, 0, 5.4);
    sektor(g, X.betonTua, 7.6, 12.2, 4.9, .5);
    const n = 9, a = keliling(n, 0, 0, A0 + .02, A1 - .02, 0).map(v => v[3]);
    a.forEach((t, i) => { if (i === 0 || i === n - 1) return; const q = taruh(new T.BoxGeometry(4.5, 4.9, .34), X.beton, g, Math.cos(t) * 9.95, 2.45, -Math.sin(t) * 9.95); q.rotation.y = t; });
    for (let i = 0; i < n - 1; i++) { const t = (a[i] + a[i + 1]) / 2, b = (a[i + 1] - a[i]) / 2, c = Math.cos(t), s = -Math.sin(t);
      const bd = taruh(new T.BoxGeometry(1.5, .5, 3), X.kayu, g, c * 11.2, .25, s * 11.2); bd.rotation.y = t; const ks = taruh(new T.BoxGeometry(1.36, .24, 2.85), i % 2 ? X.kain : X.kainBiru, g, c * 11.2, .62, s * 11.2); ks.rotation.y = t;
      const mj = taruh(new T.BoxGeometry(.8, .1, 1.7), X.kayu, g, c * 9.1 + s * 1.2, 1.05, s * 9.1 - c * 1.2); mj.rotation.y = t; taruh(new T.CylinderGeometry(.05, .05, 1, 8), X.emas, g, c * 9.1 + s * 1.2, .5, s * 9.1 - c * 1.2);
      taruh(new T.BoxGeometry(.08, .08, 2.3), X.hangat, g, c * 12.05, 3.6, s * 12.05).rotation.y = t;
      sektor(g, X.kaca, 7.62, 7.72, 0, 4.9, t - b * .92, t + b * .1, false); }                      // daun pintu kaca berasap: tiap bilik punya pintu sendiri
    banyak(new T.CylinderGeometry(.2, .2, 4.9, 16), X.emas, g, keliling(n, 7.67, 2.45, A0 + .02, A1 - .02, 0));
    for (let i = 0; i < 8; i++) { const t = lp(A0, A1, i / 7); const q = taruh(new T.BoxGeometry(5.4, .035, .1), X.jalur, g, Math.cos(t) * 4.5, .02, -Math.sin(t) * 4.5); q.rotation.y = t; }
    taruh(new T.TorusGeometry(1.75, .12, 12, 60), X.emas, g, 0, .06, 0, { rx: PI / 2 });
    orang(g, 'SPK-2A.webp', 1.85, -3.4, 0, 2.2); const t = (a[3] + a[4]) / 2; orang(g, 'SPK-2A.webp', 1.85, Math.cos(t) * 9.6, 0, -Math.sin(t) * 9.6 + .4); }

  /* ================= 3. Lantai kerja Adult dan jembatan ================= */
  { const g = lapis('adult'); const y = 5.4, B = .76;                             // B = arah jembatan
    sektor(g, X.beton, 12.2, 13.2, y, 7.6, B + .13, A1); sektor(g, X.beton, 12.2, 13.2, y, 7.6, A0 + .5, B - .13); sektor(g, X.beton, 12.2, 13.2, y + 4.4, 3.2, A0, B + .13);
    sektor(g, X.lantai, 7.6, 12.2, y, .16); sektor(g, X.betonTua, 6.2, 13.2, y + 7.1, .5);
    sektor(g, X.emas, 7.55, 7.66, y + 1.25, .1, A0, A1, false); banyak(new T.CylinderGeometry(.035, .035, 1.2, 6), X.emas, g, keliling(46, 7.6, y + .7));
    banyak(new T.CylinderGeometry(.42, .42, 7, 20), X.betonTua, g, keliling(8, 8.4, y + 3.6));
    keliling(6, 10.7, y).forEach((v, i) => { const t = v[3], q = new T.Group(); q.position.set(v[0], y + .16, v[2]); q.rotation.y = t; g.add(q); taruh(new T.BoxGeometry(1.5, .16, 3.4), X.kayu, q, 0, 1.75, 0); for (const s of [-1, 1]) taruh(new T.BoxGeometry(1.2, 1.7, .14), X.tembaga, q, 0, .85, s * 1.5); const pn = taruh(new T.BoxGeometry(.1, 1.5, 3), X.tinta, q, .85, 3.1, 0); taruh(new T.BoxGeometry(.02, .05, 2.6), X.busur, q, .78, 3.4, 0); taruh(new T.BoxGeometry(.02, .05, 1.6), X.jalur, q, .78, 2.9, -.4); });
    banyak(new T.BoxGeometry(.5, .07, 1.5), X.hangat, g, keliling(16, 9.9, y + 6.98)).castShadow = false;
    /* jembatan ke Menara Pembangkit */
    const j = bagian(g, 'jembatan'); j.rotation.y = B; taruh(new T.BoxGeometry(16, .5, 2.8), X.betonTua, j, 20.6, y - .1, 0); for (const s of [-1, 1]) { taruh(new T.BoxGeometry(16, .1, .1), X.emas, j, 20.6, y + 1.4, s * 1.3); for (let i = 0; i < 9; i++) taruh(new T.CylinderGeometry(.035, .035, 1.3, 6), X.emas, j, 13.4 + i * 1.8, y + .75, s * 1.3); }
    taruh(new T.CylinderGeometry(4.6, 5.2, 19, 48), X.beton, j, 31.5, 9.1, 0); for (let i = 0; i < 4; i++) taruh(new T.TorusGeometry(5.3 - i * .1, .3, 14, 64), X.tembaga, j, 31.5, 9.5 + i * 2.2, 0, { rx: PI / 2 }); taruh(new T.CylinderGeometry(3.2, 4.6, 1.4, 48), X.betonTua, j, 31.5, 19.3, 0); taruh(new T.SphereGeometry(1.7, 32, 20), X.inti, j, 31.5, 20.9, 0); taruh(new T.TorusGeometry(2.4, .16, 12, 60), X.emas, j, 31.5, 20.9, 0, { rx: PI / 2 }); taruh(new T.CylinderGeometry(7, 7.4, .5, 48), X.plaza, j, 31.5, -.15, 0);
    const v = keliling(6, 9.4, y + .16); orang(g, 'SPK-3A.webp', 2.9, v[1][0], v[1][1], v[1][2] + .3); orang(g, 'SPK-3A.webp', 2.9, v[4][0], v[4][1], v[4][2] + .3); }

  /* ================= 4. Ruang Dewan ================= */
  { const g = lapis('dewan'); const y = 13;
    sektor(g, X.beton, 10.4, 11.4, y, 8); sektor(g, X.lantai, 2.6, 10.4, y, .2); sektor(g, X.batu, 9, 10.4, y + .2, .55); sektor(g, X.batu, 9.7, 10.4, y + .75, .55); sektor(g, X.betonTua, 2.6, 11.4, y + 7.5, .5);
    sektor(g, X.kayu, 10.2, 10.4, y + 1.3, 5.2);
    banyak(new T.BoxGeometry(.5, 5.2, .16), X.emas, g, keliling(26, 10.2, y + 3.9));
    const mj = bagian(g, 'meja'); sektor(mj, X.tinta, 4.9, 6.1, y + 1.35, .22); sektor(mj, X.emas, 4.82, 4.92, y + 1.33, .28, A0, A1, false); sektor(mj, X.emas, 6.08, 6.18, y + 1.33, .28, A0, A1, false); sektor(mj, X.betonTua, 5.3, 5.7, y + .2, 1.15);
    const W8 = ['#d3a02c', '#c76a38', '#4c7d55', '#a9c9cf', '#7c5a3a', '#b46a80', '#6d5ea6', '#3d4f8c']; keliling(8, 5.5, 0).forEach((v, i) => { const q = taruh(new T.CylinderGeometry(.36, .36, .06, 32), mat(W8[i], { r: .3, m: .4 }), mj, v[0], y + 1.6, v[2]); q.castShadow = false; const d = taruh(new T.TorusGeometry(.92, .08, 12, 48), X.emas, mj, Math.cos(v[3]) * 7.5, y + 2.1, -Math.sin(v[3]) * 7.5, { rx: PI / 2 }); });
    /* reaktor teras */
    const r = bagian(g, 'reaktor'); r.position.set(0, y + 3.7, 0); taruh(new T.SphereGeometry(1.35, 48, 32), X.inti, r); L.cincin = [[2, 0], [2.35, 1.1], [2.7, 2.2]].map(([R, a]) => taruh(new T.TorusGeometry(R, .07, 12, 90), X.emas, r, 0, 0, 0, { rx: PI / 2 + .35 * Math.sin(a * 2), ry: .4 * Math.cos(a) })); L.inti = r;
    for (let i = 0; i < 3; i++) { const t = i * TAU / 3 + .5; taruh(new T.CylinderGeometry(.045, .045, 3.4, 8), X.emas, g, Math.cos(t) * 2.72, y + 5.8, Math.sin(t) * 2.72); }
    sektor(g, X.emas, 2.5, 2.62, y - .02, .24, A0, A1, false);
    orang(g, 'SPK-4A.webp', 3.4, -5.2, y + .2, -5.4, .7); orang(g, 'SPK-1A.webp', 1.2, 7.9, y + .75, -5.2); orang(g, 'SPK-2A.webp', 1.85, 6.7, y + .75, -6.8); }

  /* ================= 5. Galeri Elder ================= */
  { const g = lapis('elder'); const y = 21;
    sektor(g, X.lantai, 2.6, 8.8, y, .2); sektor(g, X.emas, 2.5, 2.62, y - .1, .36, A0, A1, false);
    sektor(g, X.beton, 8, 8.8, y + .2, .9); sektor(g, X.beton, 8, 8.8, y + 8.1, 1.3);
    banyak(new T.BoxGeometry(1.15, 7, .16), X.betonTua, g, keliling(54, 8.35, y + 4.6).map(v => [v[0], v[1], v[2], v[3] + .5]));   // sirip penyaring cahaya
    sektor(g, X.beton, 2.6, 8.8, y + 8.9, .5); sektor(g, X.emas, 2.45, 2.62, y + 8.8, .8, A0, A1, false);
    const dm = bagian(g, 'dermaga'); for (const [a, r, h] of [[2.35, 5.4, 1.9], [.55, 5.4, 1.9]]) { const x = Math.cos(a) * r, z = -Math.sin(a) * r; taruh(new T.TorusGeometry(1.5, .11, 14, 60), X.emas, dm, x, y + h, z, { rx: PI / 2 }); taruh(new T.TorusGeometry(1.15, .05, 10, 60), X.jalur, dm, x, y + h - .02, z, { rx: PI / 2 }); }
    const m = taruh(new T.CylinderGeometry(.9, 1.1, .7, 40), X.batu, g, 0, y + .55, -6); taruh(new T.TorusGeometry(.95, .05, 8, 50), X.emas, g, 0, y + .92, -6, { rx: PI / 2 });
    orang(g, 'SPK-4A.webp', 3.4, -3.8, y + .2, -2.6, 1); orang(g, 'SPK-4B.webp', 3.3, 4.2, y + .2, -2.2, 1); }

  /* sisi melengkung: profil tubuh kumbang, dipakai cangkang depan, sirip belakang, dan punggung atas */
  const PRF = new T.SplineCurve([[14.5, 0], [15.5, 4], [15.9, 10], [15.2, 16], [13.6, 21], [11.7, 25], [10.0, 28.2]].map(q => new T.Vector2(...q))).getPoints(26), PNT = new T.SplineCurve([[9.6, 30.2], [9.3, 31], [7.4, 32.3], [4.8, 33.1], [2.75, 33.3]].map(q => new T.Vector2(...q))).getPoints(14);
  const kulit = (P, d, a, b, k = 12) => new T.LatheGeometry([...P, ...P.slice().reverse().map(q => new T.Vector2(q.x - d, q.y - d * .3)), P[0]], k, a + PI / 2, b - a), garisP = (P, t, g) => new T.CatmullRomCurve3(P.map(q => new T.Vector3(Math.cos(t) * (q.x + g), q.y, -Math.sin(t) * (q.x + g))));
  taruh(kulit(PNT, .22, A0, A1, 44), X.elitra, L.elder); for (let i = 0; i <= 12; i++) pipa(garisP(PNT, lp(A0, A1, i / 12), .02), () => .07, X.emas, L.elder, 12, 6);
  L.muka = [-1, 1].map(s => { const p = bagian(L.elder, 'elder'), y = 21, a = s < 0 ? -PI / 2 - W : -PI / 2, b = s < 0 ? -PI / 2 : -PI / 2 + W; for (const [q, h] of [[y + .2, .9], [y + 8.1, .8]]) sektor(p, X.beton, 8.9, 9.5, q, h, a, b, false); banyak(new T.BoxGeometry(.9, 7, .16), X.betonTua, p, keliling(13, 9.2, y + 4.6, a, b).map(v => [v[0], v[1], v[2], v[3] + .5])); taruh(kulit(PNT, .22, a, b, 14), X.elitra, p); for (let i = 0; i < 4; i++) pipa(garisP(PNT, lp(a, b, i / 3), .02), () => .07, X.emas, p, 12, 6); return { p, s }; });

  /* menara pelayan: tangga dan lift untuk semua lantai, di luar ruang tinggal */
  { const g = lapis('pelayan'), a = 2.15, x = Math.cos(a) * 15.2, z = -Math.sin(a) * 15.2; const p = new T.Group(); p.position.set(x, 0, z); p.rotation.y = a; g.add(p);
    taruh(new T.CylinderGeometry(1.95, 2.15, 24.4, 40), X.betonTua, p, 0, 12.2, 0); taruh(new T.CylinderGeometry(2.1, 2.1, .4, 40), X.emas, p, 0, 24.5, 0); for (let i = 0; i < 11; i++) for (const s of [-1, 1]) taruh(new T.BoxGeometry(.5, 1.1, .22), X.hangat, p, .1, 2.4 + i * 2, s * 2.02);
    for (const [y, r] of [[5, 13], [13, 11.2], [21, 9]]) taruh(new T.BoxGeometry(15.2 - r, .4, 2), X.betonTua, p, -(15.2 - r) / 2, y + .2, 0); }

  /* ================= 6. Mahkota ================= */
  { const g = lapis('mahkota'); const y = 34.6; taruh(new T.TorusGeometry(6.6, .42, 20, 120), X.emas, g, 0, y, 0, { rx: PI / 2 }); taruh(new T.TorusGeometry(6.6, .12, 12, 120), X.jalur, g, 0, y - .46, 0, { rx: PI / 2 }); taruh(new T.TorusGeometry(5.3, .1, 10, 100), X.emas, g, 0, y, 0, { rx: PI / 2 }); for (let i = 0; i < 24; i++) { const t = i / 24 * TAU; const q = taruh(new T.BoxGeometry(1.3, .07, .07), X.emas, g, Math.cos(t) * 5.95, y, Math.sin(t) * 5.95); q.rotation.y = -t; } }

  /* ================= 7. Cangkang gerbang dan tanduk ================= */
  L.sayap = [-1, 1].map(s => { const luar = bagian(grup, 'tanduk'), putar = bagian(luar, 'gerbang'); const a = s < 0 ? -PI / 2 - W - .04 : -PI / 2 + .035, b = s < 0 ? -PI / 2 - .035 : -PI / 2 + W + .04;
    taruh(kulit(PRF, .35, a, b, 20), X.elitra, putar); for (let i = 1; i < 9; i++) pipa(garisP(PRF, lp(a, b, i / 9), .04), u => .13 * Math.sin(PI * lp(.12, .9, u)), X.elitraTua, putar, 40, 6); for (const q of [a, b]) pipa(garisP(PRF, q, -.16), () => .24, X.emas, putar, 40, 8); { const q = PRF[PRF.length - 1]; for (const [Q, r] of [[q, .2], [PRF[0], .16]]) pipa(new T.CatmullRomCurve3([...Array(13)].map((_, i) => { const t = lp(a, b, i / 12); return new T.Vector3(Math.cos(t) * (Q.x - .16), Q.y + (Q === q ? 0 : .12), -Math.sin(t) * (Q.x - .16)); })), () => r, X.emas, putar, 24, 7); }
    const t = s < 0 ? b : a; for (const y of [3, 6, 9, 12, 15, 18]) { const q = PRF.reduce((m, v) => Math.abs(v.y - y) < Math.abs(m.y - y) ? v : m); taruh(new T.BoxGeometry(.7, .16, .8), X.emas, putar, Math.cos(t + s * .03) * q.x, y, -Math.sin(t + s * .03) * q.x).rotation.y = t; }
    const K = new T.CatmullRomCurve3([[13.6, -.3, -7], [16.8, 8, -7.4], [18.6, 18, -6.2], [17.4, 28, -4.2], [12.8, 35.5, -2], [7.6, 39.6, -.6], [4.4, 39.4, 0]].map(p => new T.Vector3(p[0] * s, p[1], p[2])));
    /* rahang: satu tuas besar. Engselnya di pangkal, tumitnya di luar, piston pendek mendorong tumit */
    const rh = bagian(luar, 'tanduk'), P0 = new T.Vector3(13.6 * s, .3, -7), geser = q => q.sub(P0); rh.position.copy(P0); K.points.forEach(geser); K.updateArcLengths();
    const jr = u => lp(1.75, .34, Math.pow(u, .8)); pipa(K, jr, X.tinta, rh, 90, 20); for (const u of [.12, .3, .5, .7]) { const P = K.getPointAt(u), q = taruh(new T.TorusGeometry(jr(u) + .06, .12, 10, 36), X.emas, rh, P.x, P.y, P.z); q.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), K.getTangentAt(u)); }
    const C2 = new T.CatmullRomCurve3([[17.2, 25.6, -4.8], [15.7, 27.1, -4.4], [13.9, 27.5, -4], [12.9, 29.6, -3.6]].map(p => geser(new T.Vector3(p[0] * s, p[1], p[2])))); pipa(C2, u => lp(.8, .12, u), X.tinta, rh, 30, 14);
    for (const u of [.70, .78, .85, .91]) { const P = K.getPointAt(u), r = jr(u), t = K.getTangentAt(u), d = new T.Vector3(-s, -.9, .1); d.addScaledVector(t, -t.dot(d)).normalize(); pipa(new T.CatmullRomCurve3([P.clone().addScaledVector(d, r * .5), P.clone().addScaledVector(d, r + .5), P.clone().addScaledVector(d, r + 1.1).addScaledVector(t, .35)]), v => lp(r * .62, .06, v), X.tinta, rh, 10, 9); }
    const uj = K.getPointAt(1); taruh(new T.SphereGeometry(.46, 20, 14), X.tembaga, rh, uj.x, uj.y, uj.z); taruh(new T.SphereGeometry(2.15, 30, 20), X.emas, rh); taruh(new T.CylinderGeometry(3, 3.4, 1.1, 40), X.betonTua, luar, P0.x, .1, P0.z); taruh(new T.TorusGeometry(2.9, .12, 8, 48), X.emas, luar, P0.x, .66, P0.z, { rx: PI / 2 });
    const tm = new T.Vector3(5 * s, 3.4, -.2); pipa(new T.CatmullRomCurve3([new T.Vector3(), new T.Vector3(2.8 * s, 2.5, -.1), tm]), u => lp(1.2, .5, u), X.tinta, rh, 14, 14); taruh(new T.SphereGeometry(.6, 20, 14), X.emas, rh, tm.x, tm.y, tm.z);
    const jk = new T.Vector3(20.4 * s, .3, -7.4), tb = bagian(luar, 'tanduk'), bt = bagian(luar, 'tanduk'); taruh(new T.CylinderGeometry(1, 1.2, .7, 26), X.betonTua, luar, jk.x, .2, jk.z); tb.position.copy(jk); taruh(new T.CylinderGeometry(.42, .42, 2.3, 20), X.tembaga, tb, 0, 1.15, 0); for (const y of [.2, 2.2]) taruh(new T.TorusGeometry(.43, .07, 8, 24), X.emas, tb, 0, y, 0, { rx: PI / 2 }); taruh(new T.CylinderGeometry(.2, .2, 2.4, 14), X.emas, bt, 0, -1.2, 0);
    const gerakRahang = v => { rh.rotation.z = s * lp(-.02, .102, v); const H = tm.clone().applyAxisAngle(new T.Vector3(0, 0, 1), rh.rotation.z).add(P0), d = H.clone().sub(jk).normalize(); bt.position.copy(H); tb.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); bt.quaternion.copy(tb.quaternion); return uj.clone().applyAxisAngle(new T.Vector3(0, 0, 1), rh.rotation.z).add(P0); }; gerakRahang(0);
    return { luar, putar, s, gerakRahang }; });
  /* sirip belakang meneruskan garis punggung kumbang */
  { const g = L.pelayan, P = PRF; for (let i = 0; i < 17; i++) { const t = lp(A0 + .06, A1 - .06, i / 16); if (Math.abs(t - 2.15) < .2 || Math.abs(t - .76) < .14) continue; pipa(garisP(P, t, 1.1), u => lp(.34, .16, u), X.elitraTua, g, 30, 7); } for (const y of [10, 21]) { const q = P.reduce((m, v) => Math.abs(v.y - y) < Math.abs(m.y - y) ? v : m); taruh(new T.TorusGeometry(q.x + 1.1, .13, 8, 80, A1 - A0), X.emas, g, 0, q.y, 0).rotation.set(-PI / 2, 0, A0); } }
  { const p = []; for (let i = 0; i <= 26; i++) { const u = i / 26; p.push(new T.Vector3(lp(-4.4, 4.4, u), 39.4 + (i % 2 ? .42 : -.42) * Math.sin(u * PI), 0)); } L.bola = bagian(grup, 'tanduk'); taruh(new T.SphereGeometry(.7, 20, 14), X.busur, L.bola); L.busur = bagian(grup, 'tanduk'); pipa(new T.CatmullRomCurve3(p), () => .1, X.busur, L.busur, 120, 8); }

  /* poros cahaya: dari lubang atap sampai lantai aula */
  const poros = new T.Mesh(new T.CylinderGeometry(2.3, 2.3, 30, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, premultipliedAlpha: true, uniforms: { k: { value: .2 } }, vertexShader: 'varying vec3 n,v;varying float y;void main(){y=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;varying float y;uniform float k;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(1.,.86,.6)*k*f*(.35+.65*y),0.);}' })); poros.position.y = 15; poros.renderOrder = 5; poros.userData.tanpaMaket = 1; grup.add(poros);

  /* debu cahaya: butir kecil yang naik pelan di poros */
  const debu = (() => { const n = 150, P = new Float32Array(n * 3), S = new Float32Array(n); for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 2.1 * Math.sqrt((i + .5) / n); P[i * 3] = Math.cos(a) * r; P[i * 3 + 1] = (i * 7.31) % 30; P[i * 3 + 2] = Math.sin(a) * r; S[i] = (i * .618) % 1; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('s', new T.BufferAttribute(S, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(0, 15, 0), 20);
    const q = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, premultipliedAlpha: true, uniforms: { uT: U.t, k: { value: 0 } }, vertexShader: 'attribute float s;uniform float uT;varying float a;void main(){vec3 p=position;p.y=mod(p.y+uT*(.25+s*.4),30.);p.x+=.3*sin(uT*.5+s*20.);p.z+=.3*cos(uT*.4+s*31.);a=(.4+.6*sin(uT*(1.+s)+s*40.))*smoothstep(0.,3.,p.y)*smoothstep(30.,26.,p.y);vec4 w=modelViewMatrix*vec4(p,1.);gl_PointSize=min(7.,(60.+90.*s)/-w.z*3.);gl_Position=projectionMatrix*w;}', fragmentShader: 'varying float a;uniform float k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.88,.62)*k*max(a,0.)*smoothstep(.5,.1,d),0.);}' })); q.renderOrder = 6; q.userData.tanpaMaket = 1; grup.add(q); return q; })();

  /* badai: hujan di luar dinding, dan petir yang disambar dua tanduk */
  const rintik = hujan([-23, 23, 0, 48, -23, 23], '(length(p.xz)<14.9&&p.y<21.4)||(length(p.xz)<9.7&&p.y<31.)', 700);
  const petir = [0, 1].map(j => { const g = lapis('petir' + j), p = []; for (let i = 0; i <= 13; i++) { const u = i / 13; p.push(new T.Vector3((j ? -5 : 6) * (1 - u) * (1 - u) + 1.5 * Math.sin(i * 12.9 + j * 5) * (1 - u) + (j ? 3.2 : -3), lp(66, 39.6, u), 1.6 * Math.sin(i * 7.7 + j * 3) * (1 - u))); } for (let i = 0; i < 13; i++) taruh(new T.CylinderGeometry(.16, .16, p[i].distanceTo(p[i + 1]) + .1, 7), X.busur, g, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2, (p[i].z + p[i + 1].z) / 2, { b: 0 }).quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), p[i + 1].clone().sub(p[i]).normalize()); g.userData.tanpaMaket = 1; g.visible = false; return g; });

  /* sayap belakang: tersimpan terlipat di punggung, baru mengembang setelah cangkang memberi jalan */
  { const g = lapis('jala'); L.dSayap = [-1, 1].map(s => { const q = kipasLipat(g, 'jala', { n: 9, ap: .185, s, pj: u => lp(13.6, 16.8, Math.sin(PI * lp(.15, .95, u))), bahan: X.jala, rusuk: X.emas, depan: X.tembaga, tebal: .13 }); q.position.set(s * 9.4, 23.2, -9.6); q.userData.s = s; taruh(new T.SphereGeometry(.8, 20, 14), X.emas, g, s * 9.4, 23.2, -9.6); pipa(new T.CatmullRomCurve3([[s * 9.4, 23.2, -9.6], [s * 8.4, 22.3, -8.4], [s * 6.2, 21.4, -7.4]].map(v => new T.Vector3(...v))), () => .36, X.tinta, g, 10, 9); return q; }); }
  let jepit = 0, kenaLalu = false, kilat = 0, badai = 0, sambar = 3, giliran = 0;
  const m = tutup({
    naik: { baby: -5, teen: 2, adult: 8.5, dewan: 15.5, elder: 22, mahkota: 24, jala: 22 }, urut: { jala: .08, mahkota: 0, elder: .08, dewan: .18, adult: .28, teen: .38, baby: .3 },
    anak: { dewan: ['reaktor', 'meja'], adult: ['jembatan'], elder: ['dermaga', 'maket'], tanduk: ['gerbang'] },
    titik: [['baby', '#ffb45e', 0, -3.4, 1.5, 15, .7, 1.5], ['teen', '#ffcf94', 0, 3.8, 1, 20, .25, 1.0], ['dewan', '#ffc873', 0, 16.4, 2.4, 22, .45, 1.6], ['elder', '#ffd49a', 0, 25, -1, 20, .15, 1.0]],
    saat(st, e, n) { badai = st.hujan; rintik.visible = badai > .01; L.depan.scale.y = Math.max(.001, 1 - e); L.depan.visible = e < .995;
      for (const w of L.sayap) { w.putar.rotation.y = w.s * (W + .1) * e; w.luar.position.x = w.s * 13 * ss(cl(st.urai / .5)); }
      L.gigit = st.gali || 0; L.bukaBusur = st.urai < .02; debu.visible = poros.visible = st.urai < .02; { const u = ss(cl((st.buka - .42) / .25)), v = ss(cl((st.buka - .56) / .42)); for (const q of L.dSayap) { q.rotation.set(lp(-.02, -.22, u), 0, -q.userData.s * lp(2.96, 0, u)); q.visible = st.buka > .02; q.atur(lp(0, .02, v), lp(.16, 1.5, v)); } } for (const w of L.muka) w.p.rotation.y = w.s * (W + .02) * e;
      poros.material.uniforms.k.value = lp(.10, .24, n) * e; debu.material.uniforms.k.value = lp(.5, .9, n) * e; },
    /* petir di antara dua tanduk tidak pernah diam, reaktor berputar pelan */
    tiap(dt, t) { jepit = Math.max(0, jepit - dt / 2.6); const v = ss(cl(Math.max(L.gigit || 0, Math.min(1, 3.2 * Math.sin(PI * jepit))))); let uj; for (const w of L.sayap) uj = w.gerakRahang(v); const celah = Math.abs(uj.x) - .44, kena = celah < .12; if (kena && !kenaLalu) { m.kilat = 1; if (m.saatNada) { m.saatNada(0, .8); m.saatNada(7, .35); } } kenaLalu = kena; L.busur.visible = L.bukaBusur && !kena; L.busur.scale.x = Math.max(.02, celah / 4.4); L.bola.visible = kena && L.bukaBusur; L.bola.position.y = uj.y; L.bola.scale.setScalar(1 + .25 * Math.sin(t * 23) + m.kilat); if (kena) m.kilat = Math.max(m.kilat, .34); L.inti.rotation.y += dt * (.22 + 1.6 * m.kilat); L.inti.scale.setScalar(1 + .16 * m.kilat); m.kilat = Math.max(0, m.kilat - dt * 2.4); if (badai > .6 && (sambar -= dt) < 0) { sambar = 3.6 + 2 * Math.abs(Math.sin(t)); m.kilat = 1; giliran ^= 1; } petir.forEach((g, j) => { g.visible = badai > .3 && m.kilat > .55 && j === giliran; }); if ((kilat -= dt) < 0) { kilat = .07 + .12 * Math.abs(Math.sin(t * 7.3)); L.busur.position.y = uj.y - 39.4 * (L.busur.scale.y = (Math.sin(t * 91) > 0 ? 1 : -1) * (.6 + .7 * Math.abs(Math.sin(t * 57))) * (1 + 2.2 * m.kilat)); } } });
  /* ketukan memancing listrik: busur di antara tanduk melompat dan reaktor berdenyut */
  m.ketuk = () => { if (jepit <= 0) jepit = 1; m.kilat = .6; giliran ^= 1; };
  m.kilat = 0; const mk = maket(1 / 34, 0, 22.14, -6); mk.visible = false; grup.add(mk); m.maket = mk; if (m.pudar.maket) m.pudar.maket.value = 0;
  m.X = X; return m;
};
