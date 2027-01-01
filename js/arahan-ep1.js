// =========================================================================
// ARAHAN EPISODE 1 (v13.10.0): catatan sutradara. Siapa merasa apa, melihat ke mana, bergerak bagaimana, dan kamera mengambilnya dari mana.
// Hanya angka dan nama. Mesinnya: js/ekspresi.js (wajah), js/gerak.js (tubuh), js/kamera.js (kamera), js/transisi.js (peralihan).
// B = ketukan film dari data/semesta.json. bantu = { tik(t), suara(n) }
// Semua waktu dalam detik film, jadi geser waktu dan rekaman selalu sama.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {}, PI = Math.PI, sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min;
  const klem = (x, a = 0, b = 1) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k, halus = (k) => { k = klem(k); return k * k * (3 - 2 * k); }, antara = (t, a, b) => klem((t - a) / (b - a)), bel = (t, a, b) => (t <= a || t >= b ? 0 : sin(PI * (t - a) / (b - a))), acak = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ---------- mulut: [nomor baris, mulai berkas, keras tiap 0,04 detik, [[mulai, selesai, ejaan], ...]] ----------
  // Angka kerasnya diukur dari suara bawaan. Kalau barisnya diganti rekaman sendiri, kerasnya dihitung dari rekaman itu
  const UCAP = {
    1: [1.0, '001110003464444410007999999873111000000000014522576874445556577322100', [[1.26, 1.72, 'es krim'], [1.84, 2.34, 'kuu'], [2.68, 3.72, 'kok meleleh']]],
    2: [4.0, '931058100765433343320001100036565159977645746410', [[4.0, 4.08, 'tik'], [4.14, 4.22, 'tik'], [4.32, 4.78, 'tik'], [5.1, 5.94, 'kabur']]],
    3: [6.2, '455304566047412553210018999841000277742101110368987520011102356762182036963326612379899344222111', [[6.2, 7.0, 'baterai'], [7.1, 7.46, 'kulkas'], [7.5, 7.84, 'nya'], [8.02, 8.42, 'haa'], [8.54, 8.82, 'ha'], [8.86, 9.84, 'hatchii']]],
    4: [10.0, '1123212555578522221113777523294468979655696543542111', [[10.04, 10.74, 'aduh'], [10.76, 11.24, 'helmku'], [11.26, 12.0, 'miring']]],
    5: [13.0, '23326724689756875652222356434699973322111111000000221111222231343685135886658984333311011', [[13.0, 13.5, 'ada dua'], [13.5, 14.5, 'benda kuning'], [14.9, 16.3, 'yang mana baterainya']]],
    6: [17.0, '22234689779942000025337114931242223434330000', [[17.04, 17.6, 'ayo'], [17.64, 17.96, 'tunjuk'], [17.96, 18.15, 'di'], [18.2, 18.68, 'sini']]],
    7: [23.2, '3852211269854766555420000000001274367216631007941679866862', [[23.2, 23.46, 'yang'], [23.6, 24.04, 'kiri'], [24.34, 24.74, 'terima'], [24.76, 24.96, 'kasih'], [25.02, 25.58, 'ya']]],
    8: [26.1, '22554235556522134432332221336668887667445322100110000005841000007989994221110002109813530111000000069505730', [[26.1, 27.9, 'kalau ini'], [28.24, 28.45, 'pi'], [28.6, 29.1, 'sang'], [29.3, 29.46, 'hi'], [29.5, 29.7, 'hi'], [30.08, 30.2, 'hi'], [30.34, 30.56, 'hi']]],
    9: [32.2, '24444667101101334796765665100000000000000000023310004521143344572256977657421000000000000000000001233532332211100110000005999999677545454221', [[32.2, 32.66, 'tanduk'], [32.74, 33.24, 'siap'], [33.96, 35.2, 'cas tenaga'], [36.0, 36.5, 'zzz'], [36.96, 37.7, 'kling']]],
    10: [38.0, '02774564454532111166332247764315999520130152033332', [[38.04, 38.6, 'hore'], [38.7, 39.28, 'dingin lagi'], [39.28, 39.56, 'tik tik'], [39.66, 40.0, 'mau']]],
    11: [40.1, '998600011', [[40.1, 40.24, 'tik']]]
  }, TIK = [2, 11];

  IH.arahan = IH.arahan || {};
  IH.arahan.ep1 = function (B, bantu) {
    const G = IH.gerak, E = IH.ekspresi, K = IH.kamera, NO = G.NO, POTONG = [B.melt, B.run, B.close, B.share, B.end];

    // ---------- tempat berdiri: [waktu, x, z, hadap, lama] ----------
    const AKAR = [[0, 0.78, -1.0, 0.1], [B.melt, 0.2, -1.0, 0.36], [B.run, -0.15, 0.12, -0.28], [B.run + 0.25, -0.15, 0.12, 0.3, 0.8], [B.close, -0.15, 0.12, -0.2], [B.ha - 0.2, -0.15, 0.12, 0, 0.4], [B.win, -0.15, 0.12, -0.12, 0.4], [B.banana, -0.15, 0.12, 0.08, 0.5], [B.horn, -0.15, 0.12, -0.34, 0.4], [B.seat, -0.15, 0.12, -0.14, 0.5], [B.share, -0.42, 0.36, 0.46], [B.give, -0.42, 0.36, 0.62, 0.5], [B.wave, -0.42, 0.36, 0, 0.55]];
    const akar = (t) => { let i = 0; while (i < AKAR.length - 1 && t >= AKAR[i + 1][0]) i++; const b = AKAR[i], a = AKAR[i - 1]; if (!b[4] || !a) return { x: b[1], z: b[2], ry: b[3] }; const k = halus((t - b[0]) / b[4]); return { x: lerp(a[1], b[1], k), z: lerp(a[2], b[2], k), ry: lerp(a[3], b[3], k) }; };

    // ---------- sikap badan ----------
    const SIKAP = [
      [0, { dari: 'santai', Lf: 0.5, Rf: 0.5, Le: 1.3, Re: 1.3, Lr: 0.5, Rr: 0.5, dp: 0.1 }], [B.melt, 'santai'], [B.melt + 0.06, 'kaget', 0.16], [B.melt + 0.95, 'pipi', 0.4], [B.melt + 1.75, { dari: 'pipi', dp: 0.08, kp: -0.1, py: -0.05, sq: 0.06 }, 0.5],
      [B.run, 'santai'], [B.run + 0.03, 'kaget', 0.15], [B.run + 0.42, { dari: 'bingung', dp: 0.1 }, 0.3], [B.stop + 0.1, { dari: 'bingung', dw: 0.35, dr: 0.06, px: 0.08, Rf: 1.3, Rs: 0.35, Re: 0.15, Rr: 0 }, 0.3], [B.go + 0.25, { dari: 'kaget', dw: 0.3 }, 0.2],
      [B.close, 'bingung'], [B.close + 0.5, { dari: 'bingung', Lf: 1.0, Rf: 1.0, Le: 0.8, Re: 0.8, dp: 0.12 }, 0.3], [B.ha - 0.05, 'ciut', 0.24], [B.ha + 0.18, { dari: 'tarik', dp: -0.16, kp: -0.16, py: 0.02 }, 0.26], [B.ha + 0.48, { dari: 'ciut', kp: 0.02 }, 0.2], [B.ha + 0.72, 'tarik', 0.55], [B.sn - 0.05, 'lontar', 0.11], [B.sn + 0.5, { dari: 'lesu', dp: 0.1, kp: 0.02, Ls: 0.5, Rs: 0.5, Le: 0.5, Re: 0.5 }, 0.4], [10.02, { dari: 'pipi', dp: 0.1 }, 0.3], [10.72, { dari: 'mikir', Rf: 2.1, Rs: 0.1, Re: 1.2, Rr: 0.5 }, 0.3], [B.fix - 0.03, 'pegangHelm', 0.24], [B.fix + 0.64, 'pinggang', 0.3],
      [B.find + 0.35, 'intip', 0.4], [B.find + 1.0, { dari: 'bingung', dp: 0.1, kr: -0.1, dr: -0.08 }, 0.35], [B.find + 1.9, 'mikir', 0.4], [B.find + 2.95, { dari: 'intip', px: 0.1, pr: -0.08, dr: 0.22, kr: 0.18, Rf: 1.3, Re: 1.7, Rs: -0.1, Rr: 0.7 }, 0.45], [B.find + 4.3, { dari: 'pinggang', kr: -0.14, dr: 0.06 }, 0.35], [B.find + 4.92, { dari: 'tunjukDepan', dw: -0.16, Rf: 1.45, Re: 0.25 }, 0.3], [B.find + 6.1, 'ajak', 0.35], [B.ask + 0.02, { dari: 'siaga', Lf: 0.9, Rf: 0.9, Le: 1.35, Re: 1.35, Lr: 0.6, Rr: 0.6, Ls: 0.2, Rs: 0.2, dp: 0.13, kp: -0.1 }, 0.35],
      [B.win + 0.04, 'hore', 0.18], [B.win + 0.5, 'horeKiri', 0.35], [B.win + 2.2, { dari: 'horeKiri', Rs: 0.95, Re: 1.2, Rf: 0.5 }, 0.5],
      [B.banana + 0.08, { dari: 'santai', Rf: 1.15, Rs: 0.3, Re: 0.15, dp: 0.24, dw: -0.1, py: -0.06 }, 0.36], [B.banana + 0.62, { dari: 'mikir', Rf: 1.15, Re: 1.15, Rs: 0.35, Rr: 0.1, dw: -0.05, kr: 0.1, Lf: 0, Ls: 0.24, Lr: 0.25, Le: 0.42 }, 0.34], [B.stick - 0.28, 'jangkauAtas', 0.34], [B.stick + 0.34, { dari: 'pinggang', kp: -0.1, dr: 0.05 }, 0.4], [B.slip + 0.08, { dari: 'kaget', kp: -0.2 }, 0.2], [B.slip + 0.62, { dari: 'kaget', kp: 0.16, dp: 0.06, Rf: 1.1, Rs: 0.5, Re: 0.9 }, 0.26], [B.land - 0.02, 'tawa', 0.24], [B.horn - 0.5, { dari: 'pinggang' }, 0.4],
      [B.fly - 0.26, { dari: 'kudaKuda', py: -0.08, Lf: 0.3, Ls: 0.5, Le: 1.0 }, 0.2], [B.fly, { dari: 'hore', dp: -0.16, Rs: 0.6, Re: 1.2, Rf: 0.4, kp: -0.24 }, 0.14], [B.horns - 0.06, { dari: 'kudaKuda', dp: 0.18, kp: 0.1 }, 0.28], [B.horns + 0.42, { dari: 'tenagaNaik', kp: -0.06 }, 0.4], [B.charge - 0.12, 'kudaKuda', 0.36], [B.charge + 0.95, { dari: 'tenagaNaik', dp: -0.05 }, 0.9], [B.cling - 0.42, { dari: 'kudaKuda', py: -0.15, sq: 0.1, dp: 0.2, kp: 0.14 }, 0.3], [B.cling - 0.02, { dari: 'tenagaAtas', py: 0.06 }, 0.12], [B.cling + 0.5, 'hore', 0.3],
      [B.share, { dari: 'horeKiri', Rf: 1.5, Rs: 0.35, Re: 0.9, Rr: 0 }], [B.give - 0.15, 'suapi', 0.5], [B.eat + 0.06, { dari: 'suapi', dp: 0.04, kp: 0.02, Re: 0.7 }, 0.24],
      [B.wave + 0.02, 'lambai', 0.4]
    ];
    // tari: [dari, sampai, ketukan nol, lama satu ketuk, kuat, urutan gerak]
    const TARI = [[0, B.melt, 0, 0.5, 0.55, [[0, 'ayun']]], [B.ask + 0.1, B.win, 20.0, 0.5, 0.45, [[-9, 'hentak']]], [B.win + 0.55, B.banana + 0.3, 23.39, 0.46875, 0.85, [[-9, 'hentak'], [3, 'ayun']]], [B.land + 0.55, B.horn - 0.3, B.land, 0.46875, 0.4, [[-9, 'hentak']]], [B.cling + 0.55, B.share, 37.32, 0.46875, 0.8, [[-9, 'hentak']]], [B.share, B.give, 38.26, 0.46875, 0.8, [[-9, 'pinggul', 0.7]]], [B.eat + 0.1, B.wave, B.eat, 0.44, 0.6, [[-9, 'hentak']]], [B.wave + 0.45, 99, 41.07, 0.46875, 0.75, [[-9, 'ayun']]]];
    const LOMPAT = [[B.melt + 0.05, 0.36, 0.09], [B.run + 0.02, 0.36, 0.1], [B.win + 0.02, 0.44, 0.24], [B.win + 0.5, 0.42, 0.16], [B.slip + 0.05, 0.3, 0.06], [B.cling - 0.02, 0.56, 0.34], [B.cling + 0.6, 0.4, 0.14], [B.share + 0.02, 0.42, 0.14], [B.eat + 0.12, 0.38, 0.1]];

    // ---------- pandangan: [waktu, sasaran] ----------
    const ES = [0.82, 0.98, -0.2], TITIK = { es: () => ES, tik: (t) => { const p = bantu.tik(t); return [p.x, p.y + 0.4, p.z]; }, kulkas: () => [-0.72, 2.2, -0.8], puncak: () => [-1.1, 2.15, 0.95], pisang: () => [0.45, 1.3, 0.75], atas: () => [0.25, 2.3, 0.35], lantai: () => [0.02, 0.1, 1.28], baterai: (t) => [lerp(-0.1, -0.86, halus(antara(t, B.win + 0.1, B.win + 1))), lerp(0.3, 1.6, halus(antara(t, B.win + 0.1, B.win + 1))), 1], sendok: () => [0.5, 1.15, 0.5], blok: () => [0.6, 0.3, 1.3], kamera: (t) => kamera(t, rasio).dari };
    let rasio = '9:16';
    const LIHAT = [[0, 'es'], [B.melt, 'es'], [B.melt + 1.35, 'kamera'], [B.melt + 1.95, 'es'], [B.run, 'tik'], [B.close, 'kulkas'], [B.close + 0.5, 'kamera'], [B.sn + 0.55, 'lantai'], [10.1, 'kamera'], [B.fix + 0.6, 'kamera'], [B.find + 0.3, 'blok'], [B.find + 1.15, 'kamera'], [B.find + 1.95, 'atas'], [B.find + 3.0, 'blok'], [B.find + 4.2, 'kamera'], [B.win, 'baterai'], [B.win + 1.15, 'kamera'], [B.banana + 0.05, 'pisang'], [B.banana + 0.7, 'kamera'], [B.stick - 0.25, 'atas'], [B.stick + 0.5, 'kamera'], [B.slip + 0.02, 'atas'], [B.slip + 0.6, 'lantai'], [B.land + 0.5, 'kamera'], [B.fly - 0.1, 'puncak'], [B.seat + 0.1, 'kamera'], [B.charge + 1.3, 'puncak'], [B.cling + 0.35, 'kamera'], [B.share, 'kamera'], [B.share + 0.62, 'tik'], [B.eat + 0.5, 'tik'], [B.wave + 0.1, 'kamera']];
    function pandang(t) {
      let i = 0; while (i < LIHAT.length - 1 && t >= LIHAT[i + 1][0]) i++; let p = TITIK[LIHAT[i][1]](t); const u = t - LIHAT[i][0]; if (i && u < 0.09 && !POTONG.includes(LIHAT[i][0])) { const q = TITIK[LIHAT[i - 1][1]](t), k = halus(u / 0.09); p = p.map((v, j) => lerp(q[j], v, k)); }
      const a = akar(t), dx = p[0] - a.x, dz = p[2] - a.z, d = Math.hypot(dx, dz); let y = Math.atan2(dx, dz) - a.ry; y = Math.atan2(sin(y), cos(y)); return [y, Math.atan2(p[1] - 1.42, max(0.35, d))];
    }

    // baterai dibawa di telapak kiri selama adegan pisang
    const pegang = (t) => halus(antara(t, B.win + 1.9, B.banana + 0.35)) * (1 - halus(antara(t, B.fly - 0.02, B.fly + 0.1))), PEGANG = { Lf: 0.62, Ls: 0.78, Lr: -0.25, Le: 1.05, Lw: -0.55 };
    function dasar(t) {
      const p = G.main(SIKAP, t), h = pegang(t); if (h > 0) for (const s in PEGANG) p[NO[s]] = lerp(p[NO[s]], PEGANG[s], h);
      for (const [a, b, nol, satu, kuat, U] of TARI) if (t >= a - 0.01 && t < b) { const k = kuat * halus((t - a) / 0.3 + (POTONG.includes(a) || !a ? 1 : 0)) * halus((b - t) / 0.25 + (POTONG.includes(b) ? 1 : 0)), q = new Float64Array(G.SAL.length); G.tari(U, (t - nol) / satu, q); for (let c = 0; c < q.length; c++) { const s = G.SAL[c][0]; p[c] += q[c] * k * (s === 'L' && h > 0 ? 1 - 0.85 * h : (s === 'L' || s === 'R') ? 0.45 : 1); } }
      // napas, lompatan, dan pandangan kepala
      p[NO.dp] += 0.018 * sin(t * 2.1); p[NO.py] += 0.007 * sin(t * 2.1 + 0.6); p[NO.px] += 0.012 * sin(t * 0.9); p[NO.pr] -= 0.014 * sin(t * 0.9); p[NO.Ls] += 0.03 * sin(t * 1.7); p[NO.Rs] += 0.03 * sin(t * 1.7 + 0.8);
      const [y, e] = pandang(t); p[NO.kw] += klem(y * 0.62 - p[NO.dw] * 0.5, -0.72, 0.72); p[NO.kp] += klem(-e * 0.55, -0.34, 0.34);
      // goyang pusing sesudah bersin, lalu helm miring yang dibetulkan
      const pusing = halus(antara(t, B.sn + 0.3, B.sn + 0.7)) * (1 - halus(antara(t, B.fix - 0.1, B.fix + 0.3))); p[NO.px] += 0.05 * sin(t * 4.2) * pusing; p[NO.dr] += 0.07 * sin(t * 4.2 + 0.5) * pusing;
      p[NO.kr] += 0.34 * halus(antara(t, B.sn + 0.08, B.sn + 0.4)) * (1 - halus(antara(t, B.fix + 0.34, B.fix + 0.52)));
      // lambaian: siku dan pergelangan bergantian
      const lam = halus(antara(t, B.wave + 0.3, B.wave + 0.6)); p[NO.Ls] += 0.20 * sin(t * 9) * lam; p[NO.Lw] += 0.55 * sin(t * 9 - 0.9) * lam; p[NO.Le] += 0.2 * sin(t * 9 - 0.5) * lam;
      const jari = bel(t, B.find + 5.1, B.find + 6.1); p[NO.Rf] += 0.13 * sin(t * 11) * jari;
      return p;
    }
    const lenting = G.pegas(dasar, POTONG);
    function badan(t) {
      const p = lenting(t); let y = 0; for (const [a, d, tinggi] of LOMPAT) { const u = (t - a) / d; if (u > 0 && u < 1) y = max(y, 4 * tinggi * u * (1 - u)); } p[NO.py] = p[NO.py] + y; p[NO.Ay] = p[NO.By] = max(y * 0.94, p[NO.Ay]); if (y) p[NO.By] = y * 0.94; if (y > 0.03) { p[NO.Ap] += 0.5 * klem(y * 6); p[NO.Bp] += 0.5 * klem(y * 6); }
      const c = cas(t); if (c > 0) { p[NO.px] += sin(t * 61) * 0.007 * c; p[NO.dr] += sin(t * 53) * 0.008 * c; p[NO.kr] += sin(t * 47) * 0.012 * c; } return p;
    }
    const cas = (t) => halus(antara(t, B.charge, B.cling - 0.2)) * (1 - antara(t, B.cling - 0.02, B.cling + 0.1));

    // ---------- perasaan ----------
    const RASA = [[0, 'senang'], [B.melt, 'senang'], [B.melt + 0.05, 'kaget', 0.12], [B.melt + 0.9, 'sedih', 0.4], [B.run, 'kaget', 0.1], [B.stop + 0.15, 'cemas', 0.25], [B.go + 0.1, 'kaget', 0.14], [B.close, 'panik', 0.1], [B.ha - 0.02, 'gatal', 0.18], [B.ha + 0.44, 'pusing', 0.14, 0.5], [B.ha + 0.68, 'gatal', 0.16], [B.sn - 0.05, 'bersin', 0.07], [B.sn + 0.5, 'pusing', 0.2], [10.0, 'malu', 0.3], [B.fix, 'kuat', 0.16, 0.6], [B.fix + 0.6, 'lega', 0.18], [B.find + 0.15, 'penasaran', 0.25], [B.find + 1.0, 'senang', 0.25], [B.find + 1.95, 'mikir', 0.3], [B.find + 4.2, 'senang', 0.25], [B.find + 4.95, 'semangat', 0.2], [B.ask + 0.02, 'harap', 0.25], [B.win, 'bintang', 0.12], [B.win + 1.12, 'girang', 0.22], [B.banana + 0.05, 'jail', 0.25], [B.stick - 0.2, 'tekad', 0.2, 0.8], [B.stick + 0.3, 'senang', 0.22], [B.slip + 0.02, 'kaget', 0.1], [B.slip + 0.62, 'melongo', 0.16], [B.land + 0.1, 'tawa', 0.16], [B.horn - 0.55, 'senang', 0.3], [B.horn, 'tekad', 0.25], [B.charge, 'kuat', 0.5], [B.cling, 'bintang', 0.09], [B.share, 'girang', 0.1], [B.share + 1.25, 'sayang', 0.3], [B.eat + 0.05, 'girang', 0.16], [B.wave + 0.05, 'senang', 0.25], [B.wave + 1.85, 'girang', 0.25]];
    const RASA_TIK = [[0, 'tekad'], [B.pull + 0.3, 'girang', 0.14], [B.run, 'panik'], [B.stop, 'penasaran', 0.14], [B.go, 'panik', 0.12], [B.close, 'cemas', 0.1], [B.ha + 0.6, 'penasaran', 0.2], [B.sn, 'kaget', 0.1], [B.sn + 0.9, 'malu', 0.3], [B.find, 'malu'], [B.find + 2.3, 'senang', 0.3], [B.win, 'kaget', 0.1], [B.win + 0.9, 'senang', 0.2], [B.banana + 0.4, 'penasaran', 0.2], [B.slip, 'kaget', 0.1], [B.land + 0.15, 'tawa', 0.16], [B.horn, 'penasaran', 0.25], [B.cling, 'kaget', 0.08], [B.cling + 0.5, 'bintang', 0.16], [B.share, 'malu'], [B.share + 1.0, 'harap', 0.3], [B.eat - 0.14, 'melongo', 0.12], [B.eat + 0.04, 'girang', 0.1], [B.wave + 0.9, 'senang', 0.2], [B.end, 'senang'], [B.end + 1.1, 'girang', 0.2]];
    const keras = (n) => { const q = UCAP[n], s = q[1]; return (t) => { const v = bantu.suara && bantu.suara(n); if (v && v.keras) return v.keras(t); const x = (t - q[0]) / 0.04 - 0.5, i = Math.floor(x), a = +s[i] || 0, b = +s[i + 1] || 0; return lerp(a, b, x - i) / 9; }; };
    // baris yang direkam sendiri: ejaannya disebar sepanjang rekaman itu
    const mulut = {}; const ucapan = (n, t) => { const v = bantu.suara && bantu.suara(n), id = v && v.sendiri ? v.id : ''; if (!mulut[n] || mulut[n].id !== id) { let D = UCAP[n][2]; if (id) { const L = D.reduce((s, q) => s + q[2].length + 1, 0), r = (v.sampai - v.dari) / L; let x = v.dari; D = D.map((q) => { const o = [x, x + q[2].length * r, q[2]]; x += (q[2].length + 1) * r; return o; }); } mulut[n] = { id, f: E.ucap(D, keras(n)) }; } return mulut[n].f(t); };
    const bicara = (r, t, punya) => { for (const n in UCAP) if (TIK.includes(+n) === punya) { const u = ucapan(n, t); if (u.ada) return E.bicara(r, u); } return r; };
    const suara = (t) => { let k = 0; for (const n in UCAP) if (!TIK.includes(+n)) k = max(k, keras(n)(t)); return k; };   // keras suara Sparky, dipakai garis LED
    const gelisah = (t, b) => { const i = Math.floor(t / 0.7 + b); return [(acak(i + b * 9) - 0.5) * 0.16, (acak(i + b * 9 + 50) - 0.5) * 0.1]; };
    function wajah(t, p) {
      const r = bicara(E.main(RASA, t), t, false), [y, e] = pandang(t), g = gelisah(t, 1), dx = (y - (p[NO.kw] + p[NO.dw] + p[NO.pw])) / 0.62, dy = (e + p[NO.kp] + p[NO.dp] + p[NO.pp]) / 0.55;
      r.lx = klem(dx, -1, 1) + g[0]; r.ly = klem(dy, -1, 1) + g[1]; const k = E.kedip(t, 3); r.buka *= k; if (k < 1 && r.bawah > 0.5) r.buka = max(r.buka, 0.3);
      const ked = bel(t, B.wave + 1.35, B.wave + 1.8); r.kananBuka *= 1 - min(1, ked * 1.6); r.waktu = t; return r;
    }
    function wajahTik(t, p) { const r = bicara(E.main(RASA_TIK, t), t, true), g = gelisah(t, 2); r.lx = klem((p.look || 0) * 2.6 + (p.lx || 0), -1, 1) + g[0]; r.ly = klem(p.ly || 0, -1, 1) + g[1]; r.buka *= E.kedip(t, 8); r.waktu = t; return r; }

    // =====================================================================
    // KAMERA. P = tegak, L = lebar. Tiap rangkaian menyambung sendiri; antar rangkaian ada potongan atau transisi.
    // =====================================================================
    const RANGKAI = [
      // 1. mengitari kulkas lalu merapat ke Tik-Tik
      { t: 0, alat: 'bahu', P: [[0, { at: [-0.70, 1.98, -0.7], hw: 0.74, hh: 1.3, yaw: 0.42, pitch: -0.04, mm: 28, roll: -0.05 }], [0.98, { at: [-0.66, 2.34, -0.75], hw: 0.56, hh: 0.96, yaw: 0.06, pitch: 0.02, mm: 32, roll: 0 }, 'datang']], L: [[0, { at: [-0.34, 1.80, -0.7], hw: 1, hh: 1.1, yaw: 0.36, pitch: -0.02, mm: 28, roll: -0.04 }], [0.98, { at: [-0.50, 2.16, -0.75], hw: 1, hh: 0.72, yaw: 0.08, pitch: 0.02, mm: 32, roll: 0 }, 'datang']] },
      // 2. makro es krim, naik ke wajah Sparky, lalu dolly zoom saat ia sadar
      { t: B.melt, alat: 'dolly', P: [[B.melt, { at: [0.78, 0.94, -0.2], hw: 0.36, hh: 0.6, yaw: -0.34, pitch: 0.34, mm: 50 }], [B.melt + 0.5, { at: [0.76, 0.96, -0.2], hw: 0.34, hh: 0.57, yaw: -0.26, pitch: 0.28 }, 'halus'], [B.melt + 0.95, { at: [0.42, 1.26, -0.65], hw: 0.66, hh: 1.1, yaw: -0.12, pitch: 0.12, mm: 50 }, 'lembut'], [B.run, { at: [0.36, 1.2, -0.75], hw: 0.47, hh: 0.8, yaw: -0.05, pitch: 0.06, mm: 27 }, 'lurus']], L: [[B.melt, { at: [0.72, 0.94, -0.2], hw: 0.6, hh: 0.36, yaw: -0.34, pitch: 0.34, mm: 50 }], [B.melt + 0.5, { at: [0.7, 0.96, -0.2], hh: 0.35, yaw: -0.26, pitch: 0.28 }, 'halus'], [B.melt + 0.95, { at: [0.5, 1.28, -0.65], hw: 0.8, hh: 0.68, yaw: -0.12, pitch: 0.11, mm: 50 }, 'lembut'], [B.run, { at: [0.48, 1.24, -0.75], hw: 0.7, hh: 0.49, yaw: -0.06, pitch: 0.06, mm: 27 }, 'lurus']] },
      // 3. kamera rendah berlari di samping Tik-Tik
      { t: B.run, alat: 'tangan', ikut: 0.4, P: [[B.run, { at: [0.16, 0.86, 0.3], hw: 0.84, hh: 1.36, yaw: -0.14, pitch: 0.05, mm: 26, roll: 0.05 }], [B.stop, { at: [0.16, 0.92, 0.3], hw: 0.88, hh: 1.5, yaw: 0.04, pitch: 0.10, roll: -0.02 }, 'halus'], [B.go, { hw: 0.84, hh: 1.44, yaw: 0.06 }, 'halus'], [B.close, { at: [0.1, 0.9, 0.3], hw: 0.8, hh: 1.38, yaw: 0.12, pitch: 0.14, roll: 0 }, 'datang']], L: [[B.run, { at: [0.3, 0.84, 0.3], hw: 1.1, hh: 1.24, yaw: -0.14, pitch: 0.09, mm: 26, roll: 0.04 }], [B.stop, { at: [0.1, 0.72, 0.3], hh: 1.06, yaw: 0.06, pitch: 0.15, roll: -0.02 }, 'halus'], [B.go, { hh: 1.0 }, 'halus'], [B.close, { at: [0.06, 0.76, 0.3], hh: 1.02, yaw: 0.14, pitch: 0.14, roll: 0 }, 'datang']] },
      // 4. merayap mendekat selama bersin ditahan, lalu terlempar mundur
      { t: B.close, alat: 'bahu', guncang: [[B.sn, 0.05, 0.6]], P: [[B.close, { at: [-0.15, 0.98, 0.12], hw: 0.84, hh: 1.3, yaw: -0.24, pitch: 0.04, mm: 32 }], [B.ha, { at: [-0.13, 1.06, 0.12], hw: 0.74, hh: 1.12, yaw: -0.1, pitch: 0.03, mm: 37 }, 'halus'], [B.sn - 0.04, { at: [-0.12, 1.24, 0.12], hw: 0.5, hh: 0.76, yaw: 0.02, pitch: 0.0, mm: 50, roll: 0.02 }, 'pergi'], [B.sn + 0.2, { at: [-0.12, 0.96, 0.12], hw: 0.92, hh: 1.4, yaw: 0.06, pitch: 0.04, mm: 24, roll: 0.07 }, 'sentak'], [10.3, { at: [-0.1, 1.04, 0.12], hw: 0.78, hh: 1.18, yaw: 0.16, pitch: 0.04, mm: 32, roll: 0.045 }, 'lembut'], [B.fix + 0.36, { hw: 0.74, hh: 1.12, yaw: 0.1, roll: 0.03 }, 'halus'], [B.fix + 0.62, { roll: 0, yaw: 0.08 }, 'sentak'], [B.find, { hw: 0.72, hh: 1.08, yaw: 0.04 }, 'halus']],
        L: [[B.close, { at: [0.12, 1.06, 0.12], hw: 1, hh: 1.1, yaw: -0.24, pitch: 0.04, mm: 32 }], [B.ha, { at: [0.06, 1.12, 0.12], hh: 0.96, yaw: -0.1, pitch: 0.03, mm: 37 }, 'halus'], [B.sn - 0.04, { at: [-0.05, 1.34, 0.12], hh: 0.58, yaw: 0.02, pitch: 0, mm: 50, roll: 0.02 }, 'pergi'], [B.sn + 0.2, { at: [0.08, 1.02, 0.12], hh: 1.2, yaw: 0.06, pitch: 0.04, mm: 24, roll: 0.06 }, 'sentak'], [10.3, { at: [0.06, 1.12, 0.12], hh: 0.98, yaw: 0.16, pitch: 0.04, mm: 32, roll: 0.04 }, 'lembut'], [B.fix + 0.36, { hh: 0.94, yaw: 0.1, roll: 0.03 }, 'halus'], [B.fix + 0.62, { roll: 0, yaw: 0.08 }, 'sentak'], [B.find, { hh: 0.9, yaw: 0.04 }, 'halus']] },
      // 5-7. turun dari atas seperti kran, diam lurus untuk teka-teki, lalu mengitari saat menang dan merapat ke antena
      { t: B.find, alat: 'kran', tenang: [B.find + 1.5, B.win], P: [[B.find, { at: [0.32, 0.72, 0.8], hw: 1.3, hh: 2.0, yaw: -0.16, pitch: 0.62, mm: 30 }], [B.find + 1.5, { at: [0.36, 0.84, 0.7], hw: 1.04, hh: 1.62, yaw: 0.02, pitch: 0.13, mm: 37 }, 'lembut'], [B.ask, { hw: 1.0, hh: 1.56 }, 'halus'], [B.win, { at: [0.36, 0.84, 0.7], hw: 0.95, hh: 1.5 }, 'lurus'], [B.win + 0.95, { at: [-0.16, 1.02, 0.5], hw: 1.0, hh: 1.56, yaw: -0.34, pitch: -0.03, mm: 28 }, 'lembut'], [B.banana, { at: [-0.14, 1.0, 0.5], hw: 1.0, hh: 1.5, yaw: 0.2, pitch: 0.0, mm: 28 }, 'lurus'], [B.stick - 0.2, { at: [0.02, 1.2, 0.3], hw: 0.84, hh: 1.24, yaw: 0.14, pitch: 0.03, mm: 40 }, 'lembut'], [B.slip, { at: [0.04, 1.32, 0.3], hw: 0.7, hh: 1.08, yaw: 0.04, pitch: 0.02, mm: 50 }, 'halus'], [B.slip + 0.55, { at: [0.06, 1.2, 0.3], hw: 0.74 }, 'halus'], [B.land + 0.1, { at: [0.02, 0.84, 0.45], hw: 0.92, hh: 1.36, yaw: -0.02, pitch: 0.1, mm: 37 }, 'datang'], [B.horn, { at: [-0.06, 0.98, 0.3], hw: 0.8, hh: 1.2, yaw: -0.08, pitch: 0.06 }, 'halus']],
        L: [[B.find, { at: [0.4, 0.5, 0.8], hw: 1.5, hh: 1.5, yaw: -0.16, pitch: 0.62, mm: 30 }], [B.find + 1.5, { at: [0.4, 0.8, 0.7], hw: 1.2, hh: 1.12, yaw: 0.02, pitch: 0.1, mm: 37 }, 'lembut'], [B.ask, { hh: 1.08 }, 'halus'], [B.win, { hh: 1.06 }, 'lurus'], [B.win + 0.95, { at: [-0.1, 0.98, 0.5], hw: 1.1, hh: 1.1, yaw: -0.36, pitch: -0.03, mm: 28 }, 'lembut'], [B.banana, { at: [0, 0.96, 0.5], hh: 1.08, yaw: 0.22, pitch: 0, mm: 28 }, 'lurus'], [B.stick - 0.2, { at: [0.06, 1.2, 0.3], hh: 0.92, yaw: 0.16, pitch: 0.03, mm: 40 }, 'lembut'], [B.slip, { at: [0.02, 1.42, 0.3], hh: 0.72, yaw: 0.06, pitch: 0.02, mm: 50 }, 'halus'], [B.slip + 0.55, { at: [0.04, 1.3, 0.3], hh: 0.76 }, 'halus'], [B.land + 0.1, { at: [0.14, 0.86, 0.45], hh: 1.06, yaw: -0.02, pitch: 0.08, mm: 37 }, 'datang'], [B.horn, { at: [0.02, 1.0, 0.3], hh: 0.94, yaw: -0.08, pitch: 0.05 }, 'halus']] },
      // 8. rendah dan lebar mengitari, bergetar selama tenaga terkumpul, terlempar saat ZZZT-CLING
      { t: B.horn, alat: 'bahu', guncang: [[B.seat, 0.016, 0.3], [B.cling, 0.06, 0.7]], getar: true, P: [[B.horn, { at: [-0.42, 1.02, -0.2], hw: 1.06, hh: 1.66, yaw: 0.3, pitch: -0.03, mm: 26 }], [B.seat + 0.1, { at: [-0.46, 1.08, -0.25], hw: 1.14, hh: 1.74, yaw: 0.02, pitch: -0.05, mm: 26 }, 'lembut'], [B.cling - 0.1, { at: [-0.34, 1.12, -0.1], hw: 0.88, hh: 1.3, yaw: -0.12, pitch: -0.07, mm: 30 }, 'pergi'], [B.cling + 0.1, { at: [-0.4, 1.26, -0.2], hw: 1.16, hh: 1.86, yaw: 0.0, pitch: -0.05, mm: 22 }, 'sentak'], [B.share, { hw: 1.08, hh: 1.74, yaw: -0.14 }, 'halus']],
        L: [[B.horn, { at: [-0.24, 1.14, -0.2], hw: 1.3, hh: 1.26, yaw: 0.3, pitch: -0.03, mm: 26 }], [B.seat + 0.1, { at: [-0.3, 1.34, -0.25], hh: 1.36, yaw: 0.02, pitch: -0.05, mm: 26 }, 'lembut'], [B.cling - 0.1, { at: [-0.02, 1.5, -0.1], hh: 1.06, yaw: -0.12, pitch: -0.07, mm: 30 }, 'pergi'], [B.cling + 0.1, { at: [0.42, 1.42, -0.2], hh: 1.46, yaw: 0, pitch: -0.05, mm: 22 }, 'sentak'], [B.share, { hh: 1.36, yaw: -0.14 }, 'halus']] },
      // 9. dua tokoh di satu meja, merapat ke suapan, lalu mundur dan naik
      { t: B.share, alat: 'dolly', P: [[B.share, { at: [0.0, 1.06, 0.3], hw: 0.9, hh: 1.42, yaw: -0.3, pitch: 0.06, mm: 30 }], [B.give + 0.55, { at: [0.14, 1.1, 0.3], hw: 0.7, hh: 1.08, yaw: 0.26, pitch: 0.06, mm: 42 }, 'lembut'], [B.eat + 0.1, { at: [0.18, 1.1, 0.3], hw: 0.64, hh: 1.0, yaw: 0.32 }, 'halus'], [B.wave, { hw: 0.66, hh: 1.02, yaw: 0.3 }, 'lurus'], [B.wave + 1.3, { at: [-0.24, 0.98, 0.2], hw: 0.98, hh: 1.5, yaw: 0.02, pitch: 0.06, mm: 32 }, 'lembut'], [B.end, { at: [-0.1, 0.98, 0.1], hw: 1.14, hh: 1.76, yaw: -0.08, pitch: 0.16, mm: 30 }, 'halus']],
        L: [[B.share, { at: [0.1, 1.08, 0.3], hw: 1.1, hh: 1.04, yaw: -0.3, pitch: 0.06, mm: 30 }], [B.give + 0.55, { at: [0.2, 1.16, 0.3], hh: 0.76, yaw: 0.26, pitch: 0.06, mm: 42 }, 'lembut'], [B.eat + 0.1, { at: [0.24, 1.16, 0.3], hh: 0.72, yaw: 0.32 }, 'halus'], [B.wave, { hh: 0.74, yaw: 0.3 }, 'lurus'], [B.wave + 1.3, { at: [0.1, 0.98, 0.2], hw: 1.2, hh: 1.04, yaw: 0.02, pitch: 0.06, mm: 32 }, 'lembut'], [B.end, { at: [0.34, 0.94, 0.1], hh: 1.24, yaw: -0.08, pitch: 0.14, mm: 30 }, 'halus']] },
      // 10. serendah Tik-Tik
      { t: B.end, alat: 'dolly', P: [[B.end, { at: [1.26, 0.2, -1.7], hw: 0.62, hh: 0.98, yaw: 0.44, pitch: 0.03, mm: 28 }], [99, {}, 'lurus'], [B.end + 2.7, { at: [1.22, 0.17, -1.7], hw: 0.46, hh: 0.74, yaw: 0.1, pitch: 0.05, mm: 40 }, 'lembut']], L: [[B.end, { at: [1.18, 0.36, -1.7], hw: 0.8, hh: 0.62, yaw: 0.46, pitch: 0.03, mm: 28 }], [B.end + 2.7, { at: [0.98, 0.34, -1.7], hh: 0.46, yaw: 0.12, pitch: 0.05, mm: 40 }, 'lembut']] }
    ];
    RANGKAI.forEach((r) => { r.P = r.P.filter((q) => q[0] < 90); });
    const TRANSISI = [[B.melt, 'leleh'], [B.run, 'cambuk'], [B.close, 'bilah'], [B.find, 'sarang'], [B.horn, 'tempurung'], [B.share, 'es'], [B.end, 'mur']];
    const ikutX = (t, a, b) => { let s = 0; for (let i = 0; i < 6; i++) s += bantu.tik(klem(t - 0.05 * i, a, b - 0.001)).x; return s / 6; };
    function bidikan(t, r) {
      let i = 0; while (i < RANGKAI.length - 1 && t >= RANGKAI[i + 1].t) i++; const q = RANGKAI[i], akhir = i + 1 < RANGKAI.length ? RANGKAI[i + 1].t : 1e3, c = K.main(r === '9:16' ? q.P : q.L, t);
      if (q.ikut) c.at[0] += ikutX(t, q.t, akhir) * q.ikut; let kuat = 1; if (q.tenang) kuat = 1 - halus(antara(t, q.tenang[0] - 0.4, q.tenang[0])) * (1 - halus(antara(t, q.tenang[1], q.tenang[1] + 0.5))); K.rig(c, t, q.alat, kuat);
      if (q.getar) { const k = cas(t); c.at[0] += sin(t * 71) * 0.006 * k; c.at[1] += sin(t * 83) * 0.006 * k; } if (q.guncang) K.guncang(c, t, q.guncang); return c;
    }
    const kamera = (t, r) => K.hitung(bidikan(t, r), r === '9:16' ? 9 / 16 : 16 / 9);
    return { akar, badan, suara, wajah, wajahTik, bidikan, kamera, TRANSISI, POTONG, set rasio(r) { rasio = r; }, sikap: (n) => G.sikap(n), LEWAT: RANGKAI.map((r) => r.t) };
  };
})();
