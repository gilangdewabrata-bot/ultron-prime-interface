// =========================================================================
// TITAN (v13.6.0): badan Pintu 12, Gabungan 4 Robot. Bukan manusia: makhluk beruas yang disusun dari part asli empat robotnya.
//   1. Panen  : keempat robot dibangun seperti di Pintunya sendiri, lalu dilepas: kepala, badan, lengan, kaki, sayap.
//   2. Peran  : part boleh berganti tugas. Lengan menjadi paha, kaki menjadi tanduk, sayap menjadi layar. Tidak ada yang tersisa.
//   3. Mesin  : sangkar segitiga memegang keempat badan. Semua pertemuan part memakai sendi bola yang sama.
//   4. Cangkang: zirah hidup yang bertindih dari kepala ke ekor. Celahnya memperlihatkan keempat robot di dalam.
//   5. Gerak  : kaki dan sirip bergerak berurutan seperti gelombang, cara jalan makhluk berkaki banyak.
// Bentuknya lahir dari satu nomor benih, jadi bentuk yang sama selalu bisa dipanggil lagi. Perkakas: js/mesin.js dan IH.pahat.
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
    menara: { garis: [[-0.46, 0.50], [-0.30, 0.86], [-0.06, 1.20], [0.10, 1.56], [0.14, 1.96]], kaki: [0.02, 0.44] },
    // Siluet dinosaurus. profil: lebar badan [letak, kali]. tebal: tinggi badan dibanding lebarnya. kolom: kaki lurus di bawah badan. sapu: jarak langkah. kepala: [lebar, tinggi, panjang]
    tirano: { dino: 1, garis: [[-1.20, 0.98], [-0.72, 0.84], [-0.24, 0.80], [0.16, 0.92], [0.46, 1.22], [0.62, 1.52]], kaki: [0.40, 0.56], profil: [[0, 0.30], [0.25, 0.60], [0.48, 1.12], [0.68, 1.10], [0.86, 0.84], [1, 0.74]], tebal: 0.98, kolom: 0.30, sapu: 0.62, gemuk: 1.55, kepala: [1.02, 1.80, 1.46], alis: 1, lengan: 0.74 },
    brakio: { dino: 1, garis: [[-1.20, 0.56], [-0.72, 0.82], [-0.26, 0.92], [0.22, 0.94], [0.48, 1.20], [0.60, 1.62], [0.78, 2.02]], kaki: [0.26, 0.58], profil: [[0, 0.30], [0.22, 0.70], [0.42, 1.20], [0.58, 1.10], [0.72, 0.62], [0.88, 0.42], [1, 0.40]], tebal: 0.96, kolom: 0.28, sapu: 0.62, gemuk: 1.40, kepala: [1.02, 1.40, 1.24], jambul: 1 },
    stego: { dino: 1, garis: [[-1.15, 0.66], [-0.70, 0.78], [-0.22, 1.00], [0.24, 0.92], [0.62, 0.66], [0.92, 0.48]], kaki: [0.27, 0.76], profil: [[0, 0.30], [0.22, 0.66], [0.46, 1.24], [0.68, 1.04], [0.88, 0.58], [1, 0.52]], tebal: 1.02, kolom: 0.34, sapu: 0.66, gemuk: 1.30, kepala: [0.90, 1.34, 1.34], lempeng: 1.55 },
    trisera: { dino: 1, garis: [[-1.05, 0.50], [-0.62, 0.66], [-0.16, 0.80], [0.30, 0.78], [0.66, 0.70], [0.94, 0.66]], kaki: [0.24, 0.80], profil: [[0, 0.34], [0.22, 0.76], [0.48, 1.22], [0.72, 1.10], [0.90, 0.78], [1, 0.70]], tebal: 0.96, kolom: 0.34, sapu: 0.70, gemuk: 1.40, kepala: [1.22, 1.62, 1.48], tanduk: 1, lengan: 0.80 }
  };
  const DEPAN = ['gulung', 'sabit', 'kipas'], EKOR = ['kipas', 'lentera', 'cambuk', 'bulat'], PUNGGUNG = ['polos', 'layar', 'tangkai', 'gerbang'];
  const NAMA = { tulang: { rendah: 'rendah dan lebar', tegak: 'separuh badannya berdiri', busur: 'melengkung seperti jembatan', kobra: 'ekor dan lehernya sama-sama naik', renang: 'melayang', menara: 'tegak dengan kaki di bawah', tirano: 'siluetnya Tiranosaurus, berat di dua pasang kaki belakang', brakio: 'siluetnya Brakiosaurus berleher panjang', stego: 'siluetnya Stegosaurus dengan lempeng di punggung', trisera: 'siluetnya Triseratops bertanduk tumpul' }, depan: { gulung: 'lengan depan yang menggulung', sabit: 'lengan depan yang melipat', kipas: 'tangan kipas dari sayap' } };
  // fase: [tinggi dunia, ruas, pasang kaki, mata]
  const FASE = [[1.62, [6, 7], [3, 4], [3, 5]], [2.05, [8, 9], [4, 5], [5, 5]], [2.30, [9, 11], [4, 6], [5, 8]], [2.52, [12, 14], [6, 7], [8, 12]]];
  // Delapan bentuk awal: Opsi A bersiluet dinosaurus, Opsi B makhluk beruas. Sisanya lahir dari benih
  const AWAL = [
    [{ tulang: 'trisera', lebar: 1.16, ruas: 7, kaki: 3, mata: 3, depan: 'gulung', ekor: 'bulat', punggung: 'polos', perisai: 1.20 }, { tulang: 'busur', lebar: 0.96, ruas: 7, kaki: 4, mata: 3, depan: 'kipas', ekor: 'lentera', punggung: 'tangkai', perisai: 0.95 }],
    [{ tulang: 'tirano', lebar: 1.02, ruas: 9, kaki: 2, mata: 5, depan: 'sabit', ekor: 'cambuk', punggung: 'polos', perisai: 1.20 }, { tulang: 'kobra', lebar: 0.92, ruas: 9, kaki: 4, mata: 5, depan: 'sabit', ekor: 'lentera', punggung: 'polos', perisai: 1.10 }],
    [{ tulang: 'stego', lebar: 1.06, ruas: 11, kaki: 4, mata: 5, depan: 'gulung', ekor: 'cambuk', punggung: 'layar', perisai: 1.15 }, { tulang: 'busur', lebar: 1.12, ruas: 11, kaki: 6, mata: 8, depan: 'gulung', ekor: 'cambuk', punggung: 'tangkai', perisai: 1.20 }],
    [{ tulang: 'brakio', lebar: 1.10, ruas: 14, kaki: 4, mata: 8, depan: 'sabit', ekor: 'cambuk', punggung: 'gerbang', perisai: 1.45 }, { tulang: 'menara', lebar: 1.18, ruas: 12, kaki: 6, mata: 12, depan: 'kipas', ekor: 'lentera', punggung: 'gerbang', perisai: 1.30 }]];
  const HADAP = -0.62;   // sedikit menyamping supaya panjang badannya terbaca dari depan
  function gen(fase, v, nomor) {
    if (nomor === undefined) nomor = IH.benihTitan || 0;
    if (!nomor) return Object.assign({ benih: fase * 2 + (v === 'B' ? 1 : 0) + 101 }, AWAL[fase][v === 'B' ? 1 : 0]);
    const r = acakDari(nomor * 16 + fase * 2 + (v === 'B' ? 1 : 0)), p = (L) => L[Math.floor(r() * L.length)], n = (L) => L[0] + Math.floor(r() * (L[1] - L[0] + 1)), F = FASE[fase]; for (let i = 0; i < 6; i++) r();
    const calon = () => { const tulang = p(Object.keys(TULANG));
      return { benih: nomor, tulang, lebar: (tulang === 'rendah' ? 1.15 : 0.90) + r() * 0.32, ruas: n(F[1]), kaki: TULANG[tulang].kaki ? (tulang === 'tirano' ? 2 : TULANG[tulang].dino ? min(4, n(F[2])) : n(F[2])) : 0, mata: p([3, 5, 8, 12].filter((x) => x >= F[3][0] && x <= F[3][1])), depan: p(DEPAN), ekor: p(EKOR), punggung: fase === 3 ? 'gerbang' : tulang === 'stego' ? 'layar' : p(PUNGGUNG.slice(0, 3)), perisai: 0.95 + r() * 0.45 }; };
    let G = calon(); for (let i = 0; i < 40 && periksa(G, fase).length; i++) G = calon();   // benih yang sama selalu berhenti di bentuk yang sama
    return G;
  }

  // ---------- anatomi: data murni, tanpa bahan dan tanpa layar ----------
  // Semua yang perlu diketahui dunia tentang makhluk ini: ruas, tapak, konektor, titik berat, dan batas berdirinya.
  const di = (q, x, y, z) => [q.p[0] + x, q.p[1] + q.d[1] * y + q.t[1] * (z || 0), q.p[2] + q.d[2] * y + q.t[2] * (z || 0)];
  const sela = (C, i, f) => { const a = C[i], c = C[min(C.length - 1, i + 1)]; return { u: a.u + (c.u - a.u) * f, p: campur(a.p, c.p, f), t: a.t, d: campur(a.d, c.d, f), w: a.w + (c.w - a.w) * f, h: a.h + (c.h - a.h) * f }; };
  const SOKET = [8, 12, 16, 24], lerengan = (P, u) => { let i = 0; while (i < P.length - 2 && u > P[i + 1][0]) i++; const k = halus((u - P[i][0]) / (P[i + 1][0] - P[i][0])); return P[i][1] + (P[i + 1][1] - P[i][1]) * k; };
  function anatomi(G, fase) {
    const K = FASE[fase][0], D = TULANG[G.tulang], n = G.ruas, X = new THREE.Vector3(1, 0, 0), C = [], kaki = [], soket = [];
    const kurva = new THREE.CatmullRomCurve3(D.garis.map((q) => new THREE.Vector3(0, q[1] * K, q[0] * K)), false, 'centripetal'), L = kurva.getLength() / n;
    for (let i = 0; i <= n; i++) {
      const u = i / n, p = kurva.getPointAt(u), t = kurva.getTangentAt(u), d = new THREE.Vector3().crossVectors(t, X).normalize();
      const w = K * 0.215 * G.lebar * (D.profil ? lerengan(D.profil, u) : (0.46 + 0.54 * Math.pow(sin(PI * min(1, 0.16 + u * 0.72)), 0.9)) * (1 + 0.10 * sin(u * 9 + G.benih))); C.push({ u, p: p.toArray(), t: t.toArray(), d: d.toArray(), w, h: w * (D.tebal || (G.tulang === 'rendah' ? 0.52 : 0.74)) });
    }
    for (let k = 0; k < G.kaki; k++) {   // sisi kanan saja, sisi kiri adalah cerminnya
      const v = G.kaki > 1 ? k / (G.kaki - 1) : 0.5, u = D.kaki[0] + (D.kaki[1] - D.kaki[0]) * v, q = sela(C, Math.floor(u * n), u * n % 1), p = di(q, q.w * 0.60, -q.h * 0.42), sapu = (v - 0.48) * (D.sapu || 0.86) * K, kl = D.kolom || 1, jauh = q.w * (kl < 1 ? 0.86 : 1) + K * (0.40 + 0.07 * sin(k * 2.1 + G.benih)) * kl;
      kaki.push({ v, q, pangkal: p, lutut: kl < 1 ? [q.w * 0.94 + K * 0.07, p[1] * 0.60 + K * 0.06, p[2] + sapu * 0.5 + K * 0.10] : [q.w + K * 0.24, max(p[1] + K * 0.20, K * 0.50), p[2] + sapu * 0.45], pergelangan: [jauh * 1.03, K * (kl < 1 ? 0.17 : 0.21), p[2] + sapu * 0.86 - (kl < 1 ? K * 0.05 : 0)], tapak: [jauh, K * 0.030, p[2] + sapu], tebal: K * (0.058 + 0.026 * sin(PI * (0.25 + 0.6 * v))) * (4.6 / (3.4 + G.kaki * 0.3)) * (D.gemuk || 1) });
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

  // ---------- persediaan part: [pasang lengan, pasang kaki, pasang sayap] tiap robot ----------
  const ROBOT = [0, 1, 2, 7], SEBUT = ['Sparky', 'Doc-Bot', 'Gearbox', 'Turbo'];
  const STOK = { A: [[[1, 1, 1], [1, 2, 1], [0, 3, 0], [1, 1, 2]], [[2, 1, 1], [1, 2, 2], [1, 2, 0], [1, 2, 2]], [[2, 1, 1], [1, 2, 2], [2, 1, 0], [2, 1, 2]], [[1, 2, 3], [2, 2, 2], [1, 2, 0], [1, 1, 4]]],
    B: [[[1, 1, 1], [1, 2, 0], [0, 3, 0], [1, 1, 2]], [[2, 1, 1], [1, 2, 2], [1, 2, 2], [1, 2, 2]], [[2, 1, 2], [1, 2, 2], [2, 1, 2], [2, 1, 2]], [[1, 2, 3], [2, 2, 2], [2, 1, 2], [1, 1, 4]]] };
  const jumlah = (fase, v) => { const S = STOK[v][fase], n = (i) => S.reduce((a, x) => a + x[i] * 2, 0); return { robot: 4, badan: 4, kepala: 4, lengan: n(0), kaki: n(1), sayap: n(2) }; };
  // Membagi peran. Data murni: tiap part muncul tepat satu kali, jadi tidak ada part yang hilang atau dipakai dua kali
  function bagi(G, fase, v) {
    const r = acakDari(G.benih * 31 + 17), kocok = (L) => { const o = L.slice(); if (G.benih > 108) for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    for (let i = 0; i < 5; i++) r();
    const S = STOK[v][fase], ambil = (jenis, k) => { const o = []; S.forEach((x, robot) => { for (let i = 0; i < x[k]; i++) o.push({ robot, jenis, nomor: i }); }); return kocok(o); };
    const lengan = ambil('lengan', 0), kaki = ambil('kaki', 1), sayap = ambil('sayap', 2), urut = kocok([0, 1, 2, 3]), isi = [], beri = (p, peran, ke) => { if (p) isi.push(Object.assign({ peran, ke }, p)); return !!p; };
    urut.forEach((robot, i) => beri({ robot, jenis: 'kepala', nomor: 0 }, ['kepala depan', 'kepala sisi', 'kepala sisi', 'kepala ekor'][i], i === 2 ? 1 : 0));
    [urut[1], urut[2], urut[3], urut[0]].forEach((robot, i) => beri({ robot, jenis: 'badan', nomor: 0 }, 'ruas badan', i));
    beri(lengan.shift(), 'pangkal depan', 0); beri(lengan.length > 1 ? lengan.shift() : kaki.pop(), 'ujung depan', 0);
    if (G.kaki) { for (let i = 0; i < G.kaki; i++) beri(kaki.length ? kaki.shift() : lengan.pop(), 'betis', i); for (let i = 0; i < G.kaki; i++) beri(lengan.length ? lengan.shift() : kaki.length > 1 ? kaki.pop() : null, 'paha', i); }
    const sisa = lengan.concat(kaki); if (G.ekor !== 'kipas') beri(sisa.pop(), 'penjepit ekor', 0); sisa.forEach((p, i) => beri(p, G.kaki ? 'tanduk punggung' : 'dayung', i));
    if (G.depan === 'kipas') beri(sayap.shift(), 'kipas tangan', 0); if (G.ekor === 'kipas') [0, 1].forEach((i) => beri(sayap.shift(), 'kipas ekor', i)); sayap.forEach((p, i) => beri(p, G.kaki ? 'layar' : 'sirip', i));
    return isi;
  }

  // ---------- panen: robot asli dibangun lalu dilepas ----------
  // Meringankan jala: titik yang berdekatan dalam satu kotak disatukan, segitiga yang menjadi garis dibuang. Tepi tetap rapat karena letaknya dihitung per kotak.
  function padat(geo, sel) {
    const P = geo.attributes.position, N = geo.attributes.normal; if (!P || !N || geo.groups.length > 1 || (geo.index ? geo.index.count : P.count) < 180) return geo;
    // kotak dan arah dicatat sebagai satu angka (bukan kalimat), jadi pencariannya jauh lebih cepat. Urutan dan hasilnya sama
    const kotak = new Map(), nt = P.count, ke = new Int32Array(nt), wakil = [], milik = [], ix = geo.index && geo.index.array, n = ix ? ix.length : nt, pa = P.array, na = N.array, B = (x) => Math.round(x) + 65536;
    for (let i = 0; i < nt; i++) {
      const a = i * 3, x = pa[a], y = pa[a + 1], z = pa[a + 2], k = (B(x / sel) * 131072 + B(y / sel)) * 131072 + B(z / sel), h = Math.round(na[a] * 1.4) * 9 + Math.round(na[a + 1] * 1.4) * 3 + Math.round(na[a + 2] * 1.4) + 13;
      let c = kotak.get(k); if (!c) kotak.set(k, c = [0, 0, 0, 0, kotak.size, null]); c[0] += x; c[1] += y; c[2] += z; c[3]++;
      const t = c[5] || (c[5] = new Int32Array(27).fill(-1)); let w = t[h]; if (w < 0) { w = t[h] = wakil.length; wakil.push(i); milik.push(c); } ke[i] = w;
    }
    const I = []; for (let i = 0; i < n; i += 3) { const a = ke[ix ? ix[i] : i], b = ke[ix ? ix[i + 1] : i + 1], c = ke[ix ? ix[i + 2] : i + 2], A = milik[a][4], C = milik[b][4], E = milik[c][4]; if (A !== C && C !== E && A !== E) I.push(a, b, c); }
    const o = new THREE.BufferGeometry(); Object.keys(geo.attributes).forEach((nama) => { const a = geo.attributes[nama], u = a.itemSize, d = new a.array.constructor(wakil.length * u); wakil.forEach((i, j) => { for (let k = 0; k < u; k++) d[j * u + k] = nama === 'position' ? milik[j][k] / milik[j][3] : a.array[i * u + k]; }); o.setAttribute(nama, new THREE.BufferAttribute(d, u, a.normalized)); });
    o.setIndex(I); geo.dispose(); return o;
  }
  const jala = (g, f) => g.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.attributes.position) f(o); });
  function panen(fase, v) {
    const lama = ihBuild, ringan = ihRingan, opsi = currentVariant, barisan = isLineupActive();
    const hasil = ROBOT.map((d) => {
      let R; ihRingan = true; currentVariant = v; try { R = buildCharacterInstance(DOORS[d], fase, 0, null); } finally { ihRingan = ringan; currentVariant = opsi; ihBuild = lama; }
      const akar = R.body.children.length === 1 ? R.body.children[0] : R.body, lengan = R.arms.map((a) => a.mesh), sayap = R.wings.map((a) => a.mesh), kaki = [], lain = []; let kepala = null;
      akar.children.slice().forEach((c) => { if (c.name === 'IH_HD') kepala = c; else if (c.name === 'IH_LEG') kaki.push(c); else if (!lengan.includes(c) && !sayap.includes(c)) lain.push(c); });
      // badan: semua yang menyatu, ditambah benda yang menempel di dalam batasnya. Aura lantai dan bola melayang ditinggal
      const B = new THREE.Box3(), pusat = new THREE.Vector3(), tubuh = new THREE.Group(); akar.updateMatrixWorld(true); const balik = akar.matrixWorld.clone().invert(), kotak = (o) => new THREE.Box3().setFromObject(o).applyMatrix4(balik);
      const inti = lain.filter((c) => c.name !== 'IH_NK' && ((c.isMesh && c.position.lengthSq() < 1e-8) || (fase === 0 && !c.isMesh && Math.abs(c.position.x) < 0.02))); inti.forEach((c) => B.union(kotak(c)));
      lain.filter((c) => { if (inti.includes(c)) return true; const k = kotak(c), s = k.getSize(new THREE.Vector3()); return !k.isEmpty() && c.name !== 'IH_NK' && s.x < (B.max.x - B.min.x) * 1.1 && B.clone().expandByScalar(0.06).containsPoint(k.getCenter(pusat)); }).forEach((c) => tubuh.add(c));
      // batas yang dipakai untuk mengukur: 4% titik terluar tidak dihitung, supaya halo dan antena tidak mengecilkan badannya
      const sumbu = [[], [], []]; inti.forEach((c) => jala(c, (o) => { const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i += 3) { pusat.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(balik); sumbu[0].push(pusat.x); sumbu[1].push(pusat.y); sumbu[2].push(pusat.z); } }));
      if (sumbu[0].length) { sumbu.forEach((a) => a.sort((x, y) => x - y)); const ke = (f) => new THREE.Vector3(...sumbu.map((a) => a[Math.floor((a.length - 1) * f)])); B.min.copy(ke(0.04)); B.max.copy(ke(0.96)); }
      const T = B.max.y - B.min.y, sel = (barisan ? 0.024 : hp() ? 0.0200 : 0.0095) * max(1, 0.90 + fase * 0.17), pasangan = (L) => { const x = new Map(L.map((o) => [o, kotak(o).getCenter(pusat).x])), U = L.slice().sort((a, b) => x.get(b) - x.get(a)), kn = L.filter((o) => U.indexOf(o) < L.length / 2), kr = L.filter((o) => !kn.includes(o)); return kn.map((o) => { let j = 0, t = 1e9; kr.forEach((x, i) => { const e = Math.hypot(x.position.x + o.position.x, x.position.y - o.position.y, x.position.z - o.position.z); if (e < t) { t = e; j = i; } }); return [o, kr.splice(j, 1)[0]]; }); };
      const ambil = { kepala: kepala && [kepala], badan: [tubuh], lengan: pasangan(lengan), kaki: pasangan(kaki), sayap: pasangan(sayap) };
      [kepala].concat(lengan, kaki, sayap, [tubuh]).forEach((o) => { if (!o) return; o.userData.tinggi = T; if (!isSilhouette) jala(o, (x) => { x.geometry = padat(x.geometry, sel * T * (o === kepala ? (hp() ? 0.5 : 0.62) : 1)); }); });
      const buang = [kepala].concat(lengan, kaki, sayap); buang.forEach((o) => o && o.parent && o.parent.remove(o)); disposeHierarchy(R.root);
      return { ambil, spin: R.spinners, B };
    });
    return hasil;
  }
  // Bingkai satu part: pangkal di titik nol, ujung di titik terjauh. Dipakai untuk memasang part ke dua titik mana pun
  const vv = (p) => new THREE.Vector3(p[0], p[1], p[2]);
  function bingkai(o) {
    if (o.userData.bingkai) return o.userData.bingkai;
    o.position.set(0, 0, 0); o.updateMatrixWorld(true); const V = [], p = new THREE.Vector3(); let jauh = 0;
    jala(o, (m) => { const a = m.geometry.attributes.position, st = max(1, Math.floor(a.count / 700)); for (let i = 0; i < a.count; i += st) { p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); V.push(p.clone()); jauh = max(jauh, p.length()); } });
    const u = new THREE.Vector3(); let n = 0; V.forEach((q) => { if (q.length() > jauh * 0.90) { u.add(q); n++; } }); u.divideScalar(n || 1);
    // tebal: jarak dari sumbu pangkal ke ujung, 88% titik ada di dalamnya
    const d = u.clone().normalize(), jari = V.map((q) => Math.sqrt(max(0, q.lengthSq() - Math.pow(q.dot(d), 2)))).sort((a, b) => a - b);
    return (o.userData.bingkai = { ujung: u.toArray(), L: u.length(), R: jari[Math.floor(jari.length * 0.88)] || 0.01 });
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
    return A ? { kulit, baja: k(0x8d97aa, 0.92, 0.30, 0.03), gelap: k(0x1f2634, 0.80, 0.44, 0.05), cu: k(0xb8682f, 0.80, 0.34, 0.10), gading: k(0xeadfc4, 0.06, 0.46, 0.02), lensa: k(0x0b1220, 0.60, 0.10, 0.02) }
      : { kulit, baja: k(0xa79cb6, 0.92, 0.26, 0.04), gelap: k(0x2c2642, 0.78, 0.42, 0.06), cu: k(0xb06c5c, 0.84, 0.30, 0.08), gading: k(0xefe3e6, 0.06, 0.46, 0.02), lensa: k(0x120c22, 0.60, 0.10, 0.02) };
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

    // ---------- persediaan: part asli dan perannya ----------
    const ada = panen(fase, A ? 'A' : 'B'), peran = bagi(G, fase, A ? 'A' : 'B'), cari = (nama) => peran.filter((x) => x.peran === nama).sort((x, y) => x.ke - y.ke);
    const punya = (x, s) => { const a = ada[x.robot].ambil[x.jenis]; x.terpakai = (x.terpakai || 0) + 1; return x.jenis === 'kepala' || x.jenis === 'badan' ? a[0] : a[x.nomor][s > 0 ? 0 : 1]; };
    // memasang part dari titik P ke titik Q. Skalanya sama ke semua arah, jadi bentuk aslinya tidak pernah gepeng
    const sendi = (q, p, R) => { q.add(ihBall(R, 12, 9), B.baja, p); q.add(new THREE.TorusGeometry(R * 1.02, R * 0.26, 7, 16).rotateY(PI / 2), B.cu, p); };
    const pasangPart = (g, o, P, Q, luar, ref, tebal, tiang) => {
      const f = bingkai(o), D = vv(P).distanceTo(vv(Q)), k = min(D / f.L, tebal ? tebal / f.R : 9);
      if (k * f.L < D * 0.97) { const A1 = campur(P, Q, 1 - k * f.L / D), R = min(f.R * k * 0.34, K * 0.030); if (tiang) { const Mx = acuan(P, A1, luar), lx = vv(P).distanceTo(vv(A1)); tiang.add(ihBone([[0, R * 1.3], [0.14, R * 0.8], [0.86, R * 0.8], [1, R * 1.5]], P, A1, 10, 4), B.gelap); [1, -1].forEach((e) => piston(tiang, titik(Mx, [e * R * 1.25, lx * 0.06, 0]), titik(Mx, [e * R * 1.25, lx * 0.98, 0]), R * 0.42, B.gelap, B.baja)); tiang.add(ihBall(R * 1.7, 11, 8), B.cu, A1); } P = A1; }
      const M = acuan(P, Q, luar).multiply(new THREE.Matrix4().makeScale(k, k, k)).multiply(acuan([0, 0, 0], f.ujung, ref || [0, 0, 1]).invert()), w = new THREE.Group();
      M.decompose(w.position, w.quaternion, w.scale); w.add(o); g.add(w); return w;
    };
    const rendahnya = (g) => { g.updateMatrixWorld(true); const p = new THREE.Vector3(); let y = 9; jala(g, (m) => { const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) { p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); y = min(y, p.y); } }); return y; };
    ada.forEach((R) => R.spin.forEach((s) => { let o = s.mesh; while (o.parent && !o.userData.tinggi) o = o.parent; if (o.userData.tinggi) rig.spinners.push(s); }));

    // ---------- 2. mesin di dalam ----------
    // keempat badan berbaris di sepanjang tulang punggung. Badan yang tegak direbahkan dengan punggung ke atas, badan panjang tetap seperti berjalan
    cari('ruas badan').forEach((x, i) => {
      const o = punya(x), R = ada[x.robot], sz = R.B.getSize(new THREE.Vector3()), c = R.B.getCenter(new THREE.Vector3()), u = 1 - (i + 0.5) / 4, q = sela(C, Math.floor(u * n), u * n % 1), panjang = sz.z > sz.y * 0.9, pj = panjang ? sz.z : sz.y, tb = panjang ? sz.y : sz.z;
      const k = min(n * L / 4 * 1.45 / pj, q.w * 2.35 / sz.x, q.h * 3.0 / tb), X = new THREE.Vector3(1, 0, 0), t = vv(q.t), d = vv(q.d), g = new THREE.Group(), M = new THREE.Matrix4();
      if (panjang) M.makeBasis(X, d, t); else M.makeBasis(X, t, d.clone().negate());
      M.scale(new THREE.Vector3(k, k, k)).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z)); M.setPosition(new THREE.Vector3().setFromMatrixPosition(M).add(vv(q.p)));
      M.decompose(g.position, g.quaternion, g.scale); g.add(o); body.add(g);
    });
    const cincin = C.map((q, i) => Array.from({ length: 6 }, (_, j) => { const a = (j + (i % 2) * 0.5) / 6 * PI * 2; return di(q, sin(a) * q.w * 0.97, cos(a) * q.h * 0.97); })), rb = K * 0.0085;
    for (let i = 0; i <= n; i++) for (let j = 0; j < 6; j++) {
      batang(b, cincin[i][j], cincin[i][(j + 1) % 6], rb, B.baja); b.add(new THREE.IcosahedronGeometry(rb * 2.3, 0), (i + j) % 3 ? B.gelap : B.cu, cincin[i][j]);
      if (i < n) { const k = i % 2 ? 1 : 5; batang(b, cincin[i][j], cincin[i + 1][j], rb, B.baja); batang(b, cincin[i][j], cincin[i + 1][(j + k) % 6], rb, B.gelap); }
    }
    for (let i = 0; i < n; i++) {
      const a = C[i], c = C[i + 1];
      b.add(ihBone([[0, a.w * 0.15], [0.22, a.w * 0.21], [0.5, a.w * 0.14], [0.78, c.w * 0.21], [1, c.w * 0.15]], a.p, c.p, 10, 6), B.gelap);
      [1, -1].forEach((s) => { piston(b, di(a, s * a.w * 0.34, -a.h * 0.44), di(c, s * c.w * 0.34, -c.h * 0.44), K * 0.0105, B.gelap, B.baja); selang(b, [di(a, s * a.w * 0.24, a.h * 0.30), di(antara(i, 0.5), s * a.w * 0.44, a.h * 0.36), di(c, s * c.w * 0.24, c.h * 0.30)], K * 0.0075, B.cu, 7); });
      if (i % 2 && a.w > K * 0.13) [1, -1].forEach((s) => {   // roda gigi di sisi perut, terlihat dari celah cangkang
        const g = new THREE.Group(), o = new THREE.Group(), q = ihBin(), y = makeGearGeo(a.h * 0.40, a.h * 0.32, 12, K * 0.016); y.center(); q.add(y, B.baja); q.add(segi(6, a.h * 0.20, K * 0.026).translate(0, 0, -K * 0.006), B.cu); q.into(g); o.add(g);
        o.position.set(...di(antara(i, 0.5), s * a.w * 0.66, -a.h * 0.16)); o.rotation.y = s * PI / 2; body.add(o); rig.spinners.push({ mesh: g, dir: s * (i % 4 > 1 ? 1 : -1) * 0.8, zSpin: true });
      });
    }
    // ---------- 3. cangkang punggung: bertindih dari kepala ke ekor ----------
    const buka = new THREE.Group(), cang = tas(B), pusat = C[Math.floor(n / 2)].p, lebarA = G.tulang === 'menara' ? 1.05 : TULANG[G.tulang].dino ? 1.66 : 1.22, taju = 0.20 + r() * 0.20, rusuk = 2 + Math.floor(r() * 3), lunas = 0.05 + r() * 0.09;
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

    // ---------- 4. kaki: paha dari satu robot, betis dari robot lain, lutut tinggi ----------
    const betis = cari('betis'), paha = cari('paha');
    AN.kaki.forEach((k, i) => {
      const { v, q, tebal } = k;
      [1, -1].forEach((s) => {
        const [p, lutut, tapak] = [k.pangkal, k.lutut, k.tapak].map((x) => [s * x[0], x[1], x[2]]), g = new THREE.Group(), z = ihBin(), t = tas(B), rel = (x) => [x[0] - p[0], x[1] - p[1], x[2] - p[2]], c = cat(0.72 + 0.28 * v), luar = [s, 0.5, 0];
        b.add(ihBone([[0, tebal * 0.9], [0.5, tebal * 1.15], [1, tebal * 0.85]], di(q, s * q.w * 0.30, -q.h * 0.34), p, 10, 3), B.baja); g.position.set(...p); body.add(g);
        if (paha[i]) { pasangPart(g, punya(paha[i], s), [0, 0, 0], rel(lutut), [0, 1, 0], [s, 0, 0], tebal * 1.75, z); sendi(z, [0, 0, 0], tebal * 0.62); } else ruasBadan(z, t, [0, 0, 0], rel(lutut), tebal * 0.95, tebal, [0, 1, 0], c);
        // telapak harus tepat menyentuh lantai: dipasang, diukur, lalu dikoreksi
        const o = punya(betis[i], s); let arah = tapak.slice(), w; for (let u = 0, beda = 1; u < 9 && abs(beda) > K * 0.003; u++) { if (w) g.remove(w); w = pasangPart(g, o, rel(lutut), rel(arah), luar, [0, 0, 1], tebal * 2.15); g.updateMatrixWorld(true); const lantai = body.getWorldPosition(new THREE.Vector3()).y; beda = rendahnya(w) - lantai - K * 0.004; if (abs(beda) > K * 0.003) arah[1] -= beda; }
        g.remove(w); w = pasangPart(g, o, rel(lutut), rel(arah), luar, [0, 0, 1], tebal * 2.15, z); { const sisa = rendahnya(w) - body.getWorldPosition(new THREE.Vector3()).y - K * 0.004; if (abs(sisa) > K * 0.003) w.position.y -= sisa; }
        sendi(z, rel(lutut), tebal * 0.80); nyala(T, g, ihBall(tebal * 0.34, 10, 8), geser(rel(lutut), [s * 0.5, 0.8, 0], tebal * 0.74));
        // pelindung paha: satu lembar cangkang hidup di atas part aslinya
        { const M = acuan([0, 0, 0], rel(lutut), [0, 1, 0]), Lx = vv(rel(lutut)).length(); if (paha[i]) t.lembar((y, a, sisi) => { const R = tebal * (1.25 + 0.35 * sin(PI * (0.15 + 0.8 * y))) * (sisi ? 0.90 : 1), A0 = a * 1.15; return titik(M, [sin(A0) * R, Lx * (0.10 + 0.74 * y - 0.06 * a * a * y), cos(A0) * R]); }, 9, 5, c, [tebal * 3 / 0.4, Lx / 0.4]); }
        z.into(g); t.ke(g); rig.ombak.push({ mesh: g, sumbu: 'x', amp: 0.045, fasa: v * PI * 1.7 + (s > 0 ? 0 : PI), cepat: 2.0 });
      });
    });
    // part di sisi badan: dayung dan sirip untuk yang melayang, tanduk dan layar untuk yang berjalan
    const deret = (daftar, u0, u1, jalan) => daftar.forEach((x, i) => { const f = daftar.length > 1 ? i / (daftar.length - 1) : 0.5, u = u0 + (u1 - u0) * f, q = sela(C, Math.floor(u * n), u * n % 1); [1, -1].forEach((s) => { const g = new THREE.Group(), z = ihBin(), r = jalan(x, q, s, f, i, g, z); g.position.set(...r.p); z.into(g); body.add(g); rig.ombak.push(Object.assign({ mesh: g, sisi: s, fasa: u * PI * 2.2, cepat: 1.7 }, r.gerak)); }); });
    deret(cari('tanduk punggung'), 0.30, 0.80, (x, q, s, f, i, g, z) => { const S = K * (0.30 + 0.10 * sin(PI * f)), e = geser(geser([0, 0, 0], [s * 0.62, q.d[1], q.d[2]], S), q.t, -S * 0.55); pasangPart(g, punya(x, s), [0, 0, 0], e, [s, 0, 0], [s, 0, 0], K * 0.075, z); sendi(z, [0, 0, 0], K * 0.034); return { p: di(q, s * q.w * 0.66, q.h * 0.86), gerak: { sumbu: 'z', amp: 0.05 } }; });
    deret(cari('dayung'), 0.12, 0.80, (x, q, s, f, i, g, z) => { const S = K * (0.40 + 0.14 * sin(PI * (0.2 + 0.7 * f))), e = [s * S * 0.86, -S * 0.34, -S * 0.52]; pasangPart(g, punya(x, s), [0, 0, 0], e, [0, 1, 0], [0, 0, 1], K * 0.105, z); sendi(z, [0, 0, 0], K * 0.036); return { p: di(q, s * q.w * 0.92, -q.h * 0.18), gerak: { sumbu: 'z', amp: 0.20, cepat: 2.4 } }; });
    deret(cari('layar'), 0.22, 0.86, (x, q, s, f, i, g, z) => { const S = K * (0.40 + 0.16 * sin(PI * f)), e = geser(geser([0, 0, 0], [s * (0.55 + 0.35 * (i % 2)), q.d[1], q.d[2]], S * 0.86), q.t, -S * 0.60); pasangPart(g, punya(x, s), [0, 0, 0], e, q.t, [0, 0, 1]); sendi(z, [0, 0, 0], K * 0.022); return { p: di(q, s * q.w * 0.40, q.h * 1.04), gerak: { sumbu: 'z', amp: 0.09, cepat: 2.2 } }; });
    deret(cari('sirip'), 0.16, 0.84, (x, q, s, f, i, g, z) => { const S = K * (0.50 + 0.14 * sin(PI * f)), e = [s * S * 0.90, S * 0.36, -S * 0.42]; pasangPart(g, punya(x, s), [0, 0, 0], e, [0, 1, 0], [0, 0, 1]); sendi(z, [0, 0, 0], K * 0.022); return { p: di(q, s * q.w * 0.86, q.h * 0.40), gerak: { sumbu: 'z', amp: 0.22, cepat: 2.6 } }; });
    // ---------- 5. kepala: perisai lebar dengan banyak mata ----------
    const ujung = C[n], H = new THREE.Group(), hb = ihBin(), ht = tas(B), Dn = TULANG[G.tulang], Kp = Dn.kepala || [1, 1, 1], hw0 = Dn.dino ? K * 0.235 * G.perisai : ujung.w * 1.5 * G.perisai, hw = hw0 * Kp[0], hh = hw0 * 0.56 * Kp[1], hl = hw0 * 0.92 * Kp[2], tunduk = G.tulang === 'rendah' ? 0.16 : 0.10; H.name = 'IH_HD';
    { const a = ujung.p, c = geser(ujung.p, ujung.t, L * 0.55), g = new THREE.Group(), z = ihBin(); g.name = 'IH_NK'; for (let i = 0; i < 4; i++) z.add(ihBone([[0, ujung.w * 0.40], [0.5, ujung.w * 0.50], [1, ujung.w * 0.40]], campur(a, c, i * 0.25), campur(a, c, i * 0.25 + 0.20), 14, 3), i % 2 ? B.baja : B.gelap); z.into(g); body.add(g); H.position.set(c[0], c[1] + hh * 0.10, c[2] + hl * 0.30); H.rotation.x = tunduk; }
    const pr = (s, a, sisi) => {   // perisai: kubah yang melebar ke belakang, dua taju tumpul di sudutnya
      const A0 = a * 1.50, k = Math.pow(sin(PI * 0.5 * min(1, 0.16 + s * 0.98)), 0.62), e = Math.pow(abs(a), 4) * halus((s - 0.45) / 0.55) * (Dn.dino ? 0.12 : 1), t = sisi ? 0.93 : 1; return [sin(A0) * hw * k * (1 + 0.20 * e) * t, cos(A0) * hh * k * t + hh * (0.05 * cos(a * PI * 4) * k * (sisi ? 0 : 1)) - hh * 0.10, hl * (0.86 - (Dn.dino ? 1.16 : 1.50) * s) - e * hl * 0.62 - (1 - abs(a)) * s * hl * 0.05 + (sisi ? -hl * 0.02 : 0)]; };
    ht.lembar(pr, 30, 12, cat(0.02, 0.5), [hw * 3 / 0.4, hl * 1.7 / 0.4]);
    ht.lembar((s, a, sisi) => { const q = pr(0.34 + s * 0.50, a * 0.40, 0); return [q[0], q[1] + hh * ((sisi ? 0.01 : 0.10) * (1 - a * a * 0.7)), q[2]]; }, 12, 6, cat(0.30, 0.8), [hw / 0.4, hl / 0.4]);
    // empat wajah asli: satu memimpin di bawah perisai, dua menjaga sisi, satu menjaga belakang
    hb.add(ihLoft([[-hl * 0.50, hw * 0.30, hh * 0.40, hh * 0.30], [0, hw * 0.60, hh * 0.46, hh * 0.40], [hl * 0.40, hw * 0.44, hh * 0.32, hh * 0.34]], 18, 5).rotateX(PI / 2), B.gelap, [0, hh * 0.05, 0]);
    const wajah = (g, x, lebar, p, putar, nama) => { const o = punya(x), w = new THREE.Group(), k = new THREE.Box3(); o.position.set(0, 0, 0); o.updateMatrixWorld(true); jala(o, (m) => { if (m.visible) k.union(new THREE.Box3().setFromObject(m)); }); const s = k.getSize(new THREE.Vector3()), c = k.getCenter(new THREE.Vector3()), f = lebar / Math.cbrt(s.x * s.y * s.z); o.name = nama; o.position.copy(c).negate(); w.add(o); w.scale.setScalar(f); w.position.set(...p); w.rotation.set(putar[0], putar[1], 0, 'YXZ'); g.add(w); return w; };
    wajah(H, cari('kepala depan')[0], hw * 1.06, [0, -hh * 0.02, hl * 0.66], [0.05, 0], 'IH_WAJAH');
    cari('kepala sisi').forEach((x, i) => { const s = i ? -1 : 1; wajah(H, x, hw * 0.66, [s * hw * 0.86, -hh * 0.10, hl * 0.12], [0.04, s * 0.92], 'IH_WAJAH'); sendi(hb, [s * hw * 0.52, -hh * 0.06, hl * 0.02], hw * 0.13); });
    // mata: satu besar di tengah, sisanya berpasangan mengecil ke samping. Semua membulat, memandang ke depan
    const mata = (x, y, z, R, d) => { const q = new THREE.Vector3(...d).normalize().toArray(), p = [x, y, z]; hb.add(ihBone([[0, R * 1.02], [0.55, R * 1.22], [1, R * 1.08]], geser(p, q, -R * 0.80), geser(p, q, R * 0.22), 18, 4), B.baja); hb.add(ihBall(R, 20, 14), B.lensa, p); hb.add(ihBall(R * 0.70, 18, 12), IH.pahat.bahanMata(), geser(p, q, R * 0.42)); hb.add(ihBall(R * 0.34, 12, 9), B.lensa, geser(p, q, R * 0.86)); if (!isSilhouette) hb.add(ihBall(R * 0.15, 8, 6), T.m.warmWhite || B.baja, [p[0] + q[0] * R * 1.08 + R * 0.20, p[1] + q[1] * R * 1.08 + R * 0.30, p[2] + q[2] * R * 1.08]); };
    const ganjil = G.mata % 2, bar = (G.mata - ganjil) / 2; if (ganjil) mata(0, hh * 1.02, hl * 0.28, hw * 0.105, [0, 0.62, 1]);
    for (let i = 0; i < bar; i++) { const a = (ganjil ? 0.34 : 0.17) + i * (ganjil ? 0.30 : 0.27), R = hw * (0.088 - 0.006 * i); [1, -1].forEach((s) => mata(s * sin(a) * hw * 0.93, hh * (0.98 * cos(a) + 0.02), hl * (0.26 - 0.10 * i), R, [s * sin(a) * 0.9, 0.55, 0.9])); }
    // sepasang peraba: dua lengkung panjang yang berakhir pada bola lunak
    if (!Dn.dino) [1, -1].forEach((s) => { const P = [[s * hw * 0.50, hh * 0.62, hl * 0.20], [s * hw * 0.74, hh * 1.25, hl * 0.38], [s * hw * 1.04, hh * 1.72, hl * 0.06], [s * hw * 1.30, hh * 1.80, -hl * 0.50]]; hb.add(IH.pahat.selang(P, (t) => hw * 0.045 * (1.25 - 0.75 * t), 14, 7), B.cu); [0.3, 0.6].forEach((t) => hb.add(ihBall(hw * 0.055, 8, 6), B.baja, campur(P[1], P[2], t))); nyala(T, H, ihBall(hw * 0.072, 10, 8), P[3]); });
    // ciri dinosaurus di kepala: tanduk, kerah, alis, atau jambul. Semuanya tumpul dan berpangkal cincin tembaga
    const tanduk = (a, e, R) => { const m = campur(a, e, 0.55); m[1] -= R * 0.5; hb.add(ihBone([[0, R * 1.20], [0.3, R * 1.02], [1, R * 0.84]], a, m, 16, 5), B.gading); hb.add(ihBone([[0, R * 0.84], [0.6, R * 0.62], [1, R * 0.50]], m, e, 16, 5), B.gading); hb.add(new THREE.TorusGeometry(R * 1.20, R * 0.24, 8, 22).applyMatrix4(acuan(a, m, [0, 0, 1]).multiply(new THREE.Matrix4().makeRotationX(PI / 2))), B.cu); };
    if (Dn.tanduk) {
      [1, -1].forEach((s) => tanduk([s * hw * 0.42, hh * 0.74, hl * 0.34], [s * hw * 0.62, hh * 1.34, hl * 1.30], hw * 0.105)); tanduk([0, hh * 0.52, hl * 0.84], [0, hh * 0.98, hl * 1.28], hw * 0.085);
      const R = hw * 1.50, kr = (v, a, sisi) => { const x = a * 2.0, r = R * v * (1 + (v > 0.9 ? 0.055 * cos(a * PI * 9) : 0)); return [sin(x) * r, cos(x) * r * 0.94 + hh * 0.10, -hl * 0.46 - v * v * hl * 0.34 + (sisi ? -hw * 0.05 : 0)]; }; ht.lembar(kr, 40, 10, cat(0.55, 1), [R * 3 / 0.4, R / 0.4]);
      for (let i = 0; i < 9; i++) { const a = (i - 4) / 4 * 0.90; hb.add(ihBall(hw * 0.062, 10, 8), B.cu, kr(0.86, a, 0).map((x, k) => x + (k === 2 ? hw * 0.02 : 0))); hb.add(ihBone([[0, hw * 0.034], [1, hw * 0.022]], kr(0.32, a, 0), kr(0.80, a, 0), 8, 2), B.baja); }
    }
    if (Dn.alis) [1, -1].forEach((s) => tanduk([s * hw * 0.52, hh * 0.66, hl * 0.30], [s * hw * 0.70, hh * 1.16, hl * 0.22], hw * 0.085));
    if (Dn.jambul) for (let i = 0; i < 3; i++) { const z = hl * (0.36 - 0.34 * i), y = hh * (0.90 + 0.04 * i); tanduk([0, y, z], [0, y + hh * (0.34 + 0.16 * i), z - hl * 0.24], hw * 0.075); }
    hb.into(H); ht.ke(H); body.add(H);

    // ---------- 6. anggota depan: lengan asli disambung lengan atau kaki dari robot lain ----------
    const pangkal = antara(n - 2, 0.6), D0 = cari('pangkal depan')[0], D1 = cari('ujung depan')[0], D2 = cari('kipas tangan')[0];
    [1, -1].forEach((s) => {
      const g = new THREE.Group(), z = ihBin(), t = tas(B), p = di(pangkal, s * pangkal.w * 0.86, -pangkal.h * 0.40), R = K * 0.046, c = cat(0.20, 0.7), dasar = (x) => [x[0], max(x[1], K * 0.10 - p[1]), x[2]]; g.position.set(...p); g.scale.setScalar(Dn.lengan || 1); b.add(ihBone([[0, R * 1.2], [0.5, R * 1.5], [1, R * 1.1]], di(pangkal, s * pangkal.w * 0.3, -pangkal.h * 0.3), p, 10, 3), B.baja);
      const P = { gulung: [[s * K * 0.20, -K * 0.06, K * 0.20], [s * K * 0.10, -K * 0.20, K * 0.48]], sabit: [[s * K * 0.20, K * 0.16, K * 0.20], [s * K * 0.15, -K * 0.22, K * 0.42]], kipas: [[s * K * 0.24, 0, K * 0.14], [s * K * 0.30, K * 0.12, K * 0.42]] }[G.depan], A1 = dasar(P[0]), A2 = dasar(P[1]);
      pasangPart(g, punya(D0, s), [0, 0, 0], A1, [0, 1, 0], [s, 0, 0], K * 0.10, z); pasangPart(g, punya(D1, s), A1, A2, [s, 0.3, 0], [0, 0, 1], K * 0.105, z); sendi(z, [0, 0, 0], R * 0.9); sendi(z, A1, R);
      if (G.depan === 'gulung') { let x = A2, a = -0.2; for (let i = 0; i < 5 + fase; i++) { const k = 1 - i / (7 + fase), y = geser(x, [s * -0.15, sin(a), cos(a)], K * 0.060 * k); y[1] = max(y[1], K * 0.05 - p[1]); z.add(ihBone([[0, R * 0.60 * k], [0.5, R * 0.78 * k], [1, R * 0.52 * k]], x, y, 9, 3), i % 2 ? B.cu : B.gelap); x = y; a += 0.55; } nyala(T, g, ihBall(R * 0.42, 10, 8), x); }
      if (D2) { pasangPart(g, punya(D2, s), A2, geser(A2, [s * 0.55, 0.62, 0.35], K * 0.36), [0, 0, 1], [0, 0, 1]); sendi(z, A2, R * 0.7); }
      if (G.depan === 'sabit') { const M = acuan([0, 0, 0], A1, [0, 1, 0]), Lx = vv(A1).length(); t.lembar((y, a, sisi) => { const Q = R * (1.9 - 0.3 * y) * (sisi ? 0.9 : 1), A0 = a * 1.1; return titik(M, [sin(A0) * Q, Lx * (0.05 + 0.85 * y), cos(A0) * Q]); }, 9, 5, c, [0.5, Lx / 0.4]); }
      z.into(g); t.ke(g); body.add(g); rig.arms.push({ mesh: g, side: s });
    });

    // ---------- 7. ekor ----------
    const q0 = C[0], mundur = [0, -q0.t[1], -q0.t[2]], E = (x, y, z) => di(q0, x, y, -z), et = tas(B);
    let ujungEkor = geser(q0.p, mundur, q0.w * 0.7), arahEkor = mundur.slice();
    if (G.ekor === 'kipas') { cari('kipas ekor').forEach((x, i) => [1, -1].forEach((s) => { const g = new THREE.Group(), S = K * (0.52 - 0.06 * i), a = 0.34 + i * 0.62, e = di({ p: [0, 0, 0], d: q0.d, t: q0.t }, s * sin(a) * S, S * (0.30 - 0.16 * i), -cos(a) * S); pasangPart(g, punya(x, s), [0, 0, 0], e, q0.d, [0, 0, 1]); g.position.set(...E(s * q0.w * 0.45, 0, 0)); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'x', amp: 0.08, fasa: i * 0.7, cepat: 1.6 }); })); b.add(ihBall(q0.w * 0.62, 14, 10), B.gelap, q0.p); }
    else if (G.ekor === 'bulat') { const R = q0.w * 1.02, c = geser(q0.p, mundur, R * 0.62); nyala(T, body, new THREE.IcosahedronGeometry(R * 0.46, 1), c); const N = bangun('ikosa', new THREE.Matrix4().compose(new THREE.Vector3(...c), new THREE.Quaternion(), new THREE.Vector3(R, R * 0.86, R * 1.1))); N.E.forEach(([x, y]) => batang(b, N.P[x], N.P[y], K * 0.010, B.baja)); N.P.forEach((p) => b.add(ihBall(K * 0.021, 8, 6), B.cu, p)); ujungEkor = geser(c, mundur, R * 1.25); et.lembar((v, a, sisi) => { const A0 = a * 1.45, f = PI * (0.16 + v * 0.66), k = (sisi ? 1.06 : 1.13) + (sisi ? 0 : 0.05 * Math.exp(-a * a * 40)); return geser(geser([sin(A0) * sin(f) * R * k + c[0], c[1], c[2]], q0.d, cos(A0) * sin(f) * R * 0.90 * k), mundur, -cos(f) * R * 1.14 * k); }, 20, 9, cat(0.95), [R * 3 / 0.4, R * 2 / 0.4]); }
    else {   // cambuk dan lentera: rantai ruas kecil yang naik melengkung
      const N = G.ekor === 'cambuk' ? 9 : 5; const lurus = Dn.dino; let x = q0.p, d = mundur.slice(), R = q0.w * (lurus ? 1.02 : 0.62); for (let i = 0; i < N; i++) { const len = K * 0.115 * (1 - i * 0.05), y = geser(x, d, len); y[1] = max(y[1], K * 0.14); b.add(ihBone([[0, R * 0.46], [0.5, R * 0.62], [1, R * 0.40]], x, y, 10, 4), B.gelap); ruasBadan(b, et, x, y, R, R * 0.86, geser([0, 0, 0], [0, -d[2], d[1]], -1), cat(0.90 + i * 0.01), { sudut: 1.8 }); x = y; R *= lurus ? 0.84 : 0.87; const a = lurus ? (i < 4 ? 0.03 : 0.13) : 0.30, c = cos(a), e = sin(a); d = [0, d[1] * c - d[2] * e, d[2] * c + d[1] * e]; }
      const S = G.ekor === 'lentera' ? K * 0.10 : K * 0.055; nyala(T, body, ihBall(S * 0.80, 16, 12), geser(x, d, S * 0.9)); for (let i = 0; i < 5; i++) { const M = acuan(x, geser(x, d, 1), [1, 0, 0]), a = i / 5 * PI * 2, t = (v, k) => titik(M, [sin(a) * S * k, v * S, cos(a) * S * k]); b.add(IH.pahat.selang([t(-0.05, 0.35), t(0.45, 1.05), t(1.20, 1.10), t(1.95, 0.42)], () => S * 0.10, 10, 6), B.cu); } b.add(ihBall(S * 0.34, 10, 8), B.baja, geser(x, d, S * 1.95)); ujungEkor = geser(x, d, S * 2.1); arahEkor = d;
    }
    et.ke(body);
    // wajah keempat memandang ke belakang, dan sepasang part sisa menjadi penjepit di bawahnya
    { const S = K * 0.24, p = geser(geser(ujungEkor, arahEkor, S * 0.42), [0, 1, 0], G.ekor === 'kipas' ? S * 0.30 : 0), sudut = Math.atan2(-arahEkor[1], abs(arahEkor[2])) * 0.5; wajah(body, cari('kepala ekor')[0], S, p, [sudut, PI], 'IH_WAJAH'); sendi(b, geser(ujungEkor, arahEkor, S * 0.04), K * 0.045);
      cari('penjepit ekor').forEach((x) => [1, -1].forEach((s) => { const g = new THREE.Group(), z = ihBin(), e = [s * K * 0.13, -K * 0.05, -K * 0.34], o = di(q0, s * q0.w * 0.85, -q0.h * 0.10); e[1] = max(e[1], K * 0.14 - o[1]); pasangPart(g, punya(x, s), [0, 0, 0], e, [s, 0, 0], [s, 0, 0], K * 0.070, z); sendi(z, [0, 0, 0], K * 0.036); z.into(g); g.position.set(...o); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'y', amp: 0.09, fasa: 1, cepat: 1.5, sisi: s }); })); }

    // ---------- 8. punggung ----------
    if (G.punggung === 'layar' || G.punggung === 'tangkai') for (let i = 1; i < n; i++) {
      const q = C[i], p = di(q, 0, q.h * 1.08), k = sin(PI * (0.10 + 0.84 * i / n)); if (G.punggung === 'layar') { const g = new THREE.Group(), t = tas(B), S = K * (0.10 + 0.24 * k) * (TULANG[G.tulang].lempeng || 1), M = acuan([0, 0, 0], geser(q.d, q.t, -0.55), [1, 0, 0]); t.lembar((v, a, sisi) => titik(M, [-a * L * 0.52 * Math.pow(sin(PI * min(1, 0.30 + v * 0.58)), 0.8), v * S, (sisi ? -1 : 1) * K * 0.011 * (1.2 - v) * (1 + 0.5 * cos(a * 9))]), 10, 7, cat(1 - q.u, 0.9), [0.5, S / 0.4]); t.ke(g); g.position.set(...p); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'z', amp: 0.06, fasa: q.u * 6, cepat: 1.5 }); }
      else if (i % 2) [1, -1].forEach((s) => { const a = di(q, s * q.w * 0.42, q.h * 0.95), S = K * (0.16 + 0.20 * k), c = geser(geser(a, [s * 0.30, q.d[1], q.d[2]], S * 0.6), q.t, -S * 0.10), e = geser(geser(a, [s * 0.52, q.d[1], q.d[2]], S), q.t, -S * 0.34); b.add(IH.pahat.selang([a, c, e], (t) => K * (0.034 - 0.017 * t), 9, 8), B.baja); [0.25, 0.55].forEach((t) => b.add(ihBall(K * (0.040 - 0.012 * t), 10, 7), B.gelap, campur(a, c, t * 1.4))); b.add(ihBall(K * 0.034, 12, 8), B.cu, e); nyala(T, body, ihBall(K * 0.032, 12, 8), geser(e, [s * 0.4, q.d[1], q.d[2]], K * 0.022)); });
    }
    if (G.punggung === 'gerbang') {   // busur dua belas lampu yang tumbuh dari punggung, satu untuk tiap Pintu
      const q = antara(Math.floor(n * 0.72), 0.5), c = geser(q.p, q.d, q.h * 1.0), R = K * 0.52, g = new THREE.Group(), t = tas(B), z = ihBin(), y = habBag();
      for (let i = 0; i < 12; i++) { const a = -0.62 + i / 11 * (PI + 1.24), e = (PI + 1.24) / 11 * 0.44, S = K * (0.13 + 0.06 * sin(i / 11 * PI)), P = (x, k) => [cos(x) * k, sin(x) * k]; t.lembar((v, x, sisi) => { const k = R + v * S * (1 - 0.16 * x * x), u = P(a - x * e * (1 - 0.25 * v), k); return [u[0], u[1], (sisi ? -1 : 1) * K * 0.013 + K * 0.040 * v * v * -1]; }, 8, 6, cat(i / 11, 0.9), [0.5, 0.5]); const u = P(a, R - K * 0.005), o = P(a, R + S * 0.52); z.add(ihBall(K * 0.026, 10, 7), B.baja, [u[0], u[1], 0]); z.add(segi(6, K * 0.034, K * 0.022), B.gelap, [o[0], o[1], K * 0.006]); if (!isSilhouette) y.add(new THREE.SphereGeometry(K * 0.023, 12, 8), new THREE.Color(DOORS[i].hex), [o[0], o[1], K * 0.034]); if (i < 11) { const v = P(a + (PI + 1.24) / 11, R - K * 0.005); z.add(ihBone([[0, K * 0.012], [1, K * 0.012]], [u[0], u[1], 0], [v[0], v[1], 0], 7, 1), B.cu); } if (i % 3 === 1) z.add(ihBone([[0, K * 0.020], [1, K * 0.011]], [0, 0, K * 0.02], [u[0], u[1], 0], 8, 1), B.baja); }
      z.into(g); t.ke(g); if (!isSilhouette) g.add(y.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }))); g.position.set(...c); body.add(g); rig.ombak.push({ mesh: g, sumbu: 'z', amp: 0.05, fasa: 0, cepat: 0.8 });
    }
    if (!isSilhouette) body.add(w.mesh(new THREE.MeshBasicMaterial({ vertexColors: true })));
    b.into(body);
    // tidak ada part yang menembus lantai: yang terlalu rendah diputar naik di sendinya, kepala diangkat lurus
    { rig.root.updateMatrixWorld(true); const y0 = body.getWorldPosition(new THREE.Vector3()).y + K * 0.022, p = new THREE.Vector3(), o = new THREE.Vector3(), kakiG = rig.ombak.slice(0, AN.kaki.length * 2).map((x) => x.mesh);
      const terendah = (g) => { g.updateMatrixWorld(true); let y = 9, l = null; jala(g, (m) => { const a = m.geometry.attributes.position; for (let i = 0; i < a.count; i++) { p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); if (p.y < y) { y = p.y; l = p.clone(); } } }); return [y, l]; };
      const akar = new THREE.Quaternion(), kawan = rig.ombak.map((x) => x.mesh).concat(rig.arms.map((x) => x.mesh)).filter((x) => !kakiG.includes(x) && x !== H);
      kawan.forEach((g) => { let [y, l] = terendah(g); if (y >= y0) return; const w = new THREE.Group(); g.children.slice().forEach((x) => w.add(x)); g.add(w); for (let i = 0; i < 7 && y < y0; i++) { g.getWorldPosition(o); l.sub(o); const as = new THREE.Vector3(l.x, 0, l.z), d = max(0.05, as.length()); as.set(-l.z, 0, l.x).normalize(); g.getWorldQuaternion(akar).invert(); w.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(as.applyQuaternion(akar), min(0.5, (y0 - y) * 1.15 / d + 0.01))); [y, l] = terendah(g); } if (y < y0) g.position.y += y0 - y; });
      body.children.filter((x) => x.type === 'Group' && !kakiG.includes(x) && !kawan.includes(x) && x !== H || x.children[0] && x.children[0].name === 'IH_WAJAH').concat(H).forEach((g) => { const y = terendah(g)[0]; if (y < y0) g.position.y += y0 - y; }); }
    rig.bagian = peran;   // dipakai pemeriksaan: tiap part terpakai tepat satu pasang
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
    return { skema: 'infinite-hub/makhluk@2', benih: nomor === undefined ? IH.benihTitan || 0 : nomor, fase: ['Baby', 'Teen', 'Adult', 'Elder'][fase], opsi: v, bentuk: { tulang: G.tulang, lebar: bulat(G.lebar), ruas: G.ruas, pasangKaki: G.kaki, mata: G.mata, depan: G.depan, ekor: G.ekor, punggung: G.punggung, perisai: bulat(G.perisai) },
      tinggi: A.K, putaranModel: HADAP, ruas: A.C.map((q) => ({ pusat: bulat(q.p), maju: bulat(q.t), atas: bulat(q.d), setengahLebar: bulat(q.w), setengahTinggi: bulat(q.h) })),
      tapak: A.kaki.reduce((o, k) => o.concat([bulat(k.tapak), bulat(cermin(k.tapak))]), []), bagian: { jumlah: jumlah(fase, v), peran: bagi(G, fase, v).map((x) => ({ robot: SEBUT[x.robot], part: x.jenis, pasang: x.jenis === 'kepala' || x.jenis === 'badan' ? null : x.nomor + 1, peran: x.peran, urutan: x.ke + 1 })) },
      soket: A.soket.map((k) => ({ nomor: k.nomor, jenis: k.jenis, letak: bulat(k.letak), arah: bulat(k.arah) })),
      titikBerat: bulat(A.berat), cadanganImbang: A.batas ? bulat(A.sisa) : null, periksa: periksa(G, fase) };
  };
  IH.titan.panen = panen;   // dipakai juga oleh mode gabung, js/gabung.js
  IH.titan.bagian = (fase, v, nomor) => ({ jumlah: jumlah(fase, v), peran: bagi(gen(fase, v, nomor), fase, v) });
  IH.titan.cerita = (fase, v) => { const G = gen(fase, v), J = jumlah(fase, v); return `${IH.benihTitan ? `Benih ${IH.benihTitan}. ` : ''}Disusun dari part asli empat robot: ${J.badan} badan, ${J.kepala} kepala, ${J.lengan} lengan, ${J.kaki} kaki, dan ${J.sayap} sayap. Semuanya terpakai, tetapi perannya boleh berganti. Badannya ${G.ruas} ruas, ${NAMA.tulang[G.tulang]}, ${G.kaki ? 'berjalan dengan ' + G.kaki * 2 + ' kaki' : 'bergerak dengan dayung dan sirip'}, dan punya ${NAMA.depan[G.depan]}. Ada ${SOKET[fase]} konektor di punggungnya.`; };
})();
