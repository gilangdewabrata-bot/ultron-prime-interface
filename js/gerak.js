// =========================================================================
// GERAK (v13.10.0): tubuh yang luwes. Pinggul, dada, kepala, bahu, siku, pergelangan, dan kaki bergerak sendiri-sendiri, lalu dihaluskan pegas.
//   IH.gerak.rakit(buat)            membangun robot dengan sendi tambahan, lalu memisah dada dari kaki. Bentuknya tidak berubah
//   IH.gerak.POSE                   daftar sikap bernama. Angka yang tidak ditulis mengikuti sikap santai
//   IH.gerak.main(jalur, t)         jalur sikap [[waktu, nama atau angka, lama], ...]
//   IH.gerak.TARI                   gerak tari per ketukan musik. IH.gerak.tari(urutan, ketuk) menggabungkannya
//   IH.gerak.pegas(dasar, potong)   setiap sendi mengejar sikapnya seperti pegas: badan dulu, lengan menyusul, tangan terakhir
//   IH.gerak.pasang(k, p)           memasang angka ke robot. Telapak kaki tetap menapak walau pinggulnya bergoyang
// Semuanya fungsi murni dari waktu. Keadaan pegas dihitung ulang dari jendela pendek sebelum t, bukan diingat dari bingkai sebelumnya.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {}, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min;
  const klem = (x, a, b) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k, halus = (k) => { k = klem(k, 0, 1); return k * k * (3 - 2 * k); };

  // ---------- saluran ----------
  // p = pinggul (x, y, z, condong, toleh, miring)   d = dada   k = kepala   sq = gepeng (+) atau memanjang (-)   hw = arah hadap seluruh badan
  // L = lengan kiri layar, R = kanan: f ke depan, s ke samping, r putar ke dalam, e siku, w pergelangan
  // A = kaki kiri layar, B = kanan: x, y, z, toleh, jinjit   ant = ayun antena   sy = kepak sayap
  const SAL = ['px', 'py', 'pz', 'pp', 'pw', 'pr', 'dp', 'dw', 'dr', 'kp', 'kw', 'kr', 'sq', 'hw', 'Lf', 'Ls', 'Lr', 'Le', 'Lw', 'Rf', 'Rs', 'Rr', 'Re', 'Rw', 'Ax', 'Ay', 'Az', 'Aw', 'Ap', 'Bx', 'By', 'Bz', 'Bw', 'Bp', 'ant', 'sy'], N = SAL.length, NO = {}; SAL.forEach((s, i) => { NO[s] = i; });
  // batas sendi, supaya gerak sebesar apa pun tetap masuk akal untuk badan robotnya
  const BATAS = { px: [-0.3, 0.3], py: [-0.17, 0.9], pz: [-0.25, 0.25], pp: [-0.35, 0.35], pw: [-0.6, 0.6], pr: [-0.3, 0.3], dp: [-0.42, 0.5], dw: [-0.7, 0.7], dr: [-0.36, 0.36], kp: [-0.5, 0.5], kw: [-0.8, 0.8], kr: [-0.45, 0.45], sq: [-0.16, 0.16], Le: [-0.45, 2.0], Re: [-0.45, 2.0], Lw: [-0.9, 0.9], Rw: [-0.9, 0.9], Lf: [-0.9, 3.1], Rf: [-0.9, 3.1], Ls: [-0.5, 2.75], Rs: [-0.5, 2.75], Lr: [-1.5, 1.5], Rr: [-1.5, 1.5], Ap: [-0.7, 0.9], Bp: [-0.7, 0.9] };
  const bat = SAL.map((s) => BATAS[s] || null);
  // pegas tiap sendi: [getar per detik, redam, tunda]. Redam kecil = ayunan susulan lebih panjang
  const PG = (s) => { const a = s[0]; if (a === 'A' || a === 'B') return [6.5, 0.95, 0]; if (s === 'hw') return [2.6, 0.9, 0]; if (s === 'ant') return [4.6, 0.20, 0]; if (s === 'sq') return [4.2, 0.42, 0]; if (a === 'p') return [3.4, 0.66, 0]; if (a === 'd') return [3.0, 0.56, 0.02]; if (a === 'k') return [3.3, 0.58, 0.045]; if (s[1] === 'e') return [3.5, 0.48, 0.055]; if (s[1] === 'w') return [3.6, 0.36, 0.095]; return [3.2, 0.56, 0.025]; };
  const peg = SAL.map(PG);

  const SANTAI = { Ls: 0.24, Rs: 0.24, Le: 0.42, Re: 0.42, Lr: 0.25, Rr: 0.25 };
  const cermin = (o) => { const q = {}; for (const k in o) { const v = o[k], a = k[0]; if (a === 'L') q['R' + k.slice(1)] = v; else if (a === 'R') q['L' + k.slice(1)] = v; else if (a === 'A' || a === 'B') q[(a === 'A' ? 'B' : 'A') + k.slice(1)] = k[1] === 'x' || k[1] === 'w' ? -v : v; else q[k] = /^(px|pw|pr|dw|dr|kw|kr|hw)$/.test(k) ? -v : v; } return q; };
  const dua = (o) => { const q = {}; for (const k in o) { q['L' + k] = o[k]; q['R' + k] = o[k]; } return q; };
  const POSE = {
    santai: {},
    siaga: { dp: 0.05, py: -0.02, ...dua({ s: 0.42, e: 0.9, r: 0.4 }) },
    pinggang: { dp: -0.05, kp: -0.03, ...dua({ s: 0.78, r: 1.2, e: 1.42, f: -0.05 }) },
    kaget: { py: 0.05, dp: -0.2, kp: -0.1, sq: -0.1, ...dua({ s: 1.18, f: 0.75, e: 1.25, r: 0.2, w: -0.3 }), Ap: 0.3, Bp: 0.3 },
    ciut: { py: -0.06, dp: 0.14, kp: 0.08, sq: 0.06, ...dua({ s: 0.1, f: 1.15, e: 1.7, r: 0.7, w: 0.2 }) },
    pipi: { py: -0.02, dp: 0.06, kp: -0.04, ...dua({ s: 0.34, f: 1.6, e: 1.75, r: 0.55, w: -0.2 }) },
    lesu: { py: -0.05, dp: 0.24, kp: 0.2, sq: 0.05, ...dua({ s: 0.08, f: 0.25, e: 0.15, r: 0.1 }) },
    bingung: { px: 0.05, pr: -0.05, dr: 0.12, kr: 0.14, Lf: 0.5, Ls: 0.85, Lr: -0.7, Le: 1.35, Lw: -0.4, Rf: 0.5, Rs: 0.85, Rr: -0.7, Re: 1.35, Rw: -0.4 },
    tarik: { py: 0.05, pz: 0.05, dp: -0.32, kp: -0.26, sq: -0.08, ...dua({ s: 0.75, f: 0.95, e: 1.75, r: 0.35, w: 0.3 }), Ap: 0.35, Bp: 0.35 },
    lontar: { py: -0.11, pz: -0.07, dp: 0.46, kp: 0.24, sq: 0.12, ...dua({ s: 0.95, f: -0.75, e: 0.1, r: 0, w: -0.5 }), Ax: -0.05, Bx: 0.05 },
    pegangHelm: { dp: -0.02, ...dua({ s: -0.05, f: 2.35, e: 1.25, r: 0.5, w: 0.1 }) },
    mikir: { px: -0.05, pr: 0.05, dw: 0.1, dr: -0.07, kr: -0.12, kp: 0.04, Rf: 1.3, Rs: -0.15, Rr: 0.7, Re: 1.7, Rw: 0.25, Lf: 0.55, Ls: 0.1, Lr: 1.1, Le: 1.5 },
    tunjukDepan: { px: 0.03, pz: 0.05, dp: 0.1, dw: -0.22, Rf: 1.5, Rs: 0.12, Re: 0.05, Rw: -0.1, Ls: 0.75, Lr: 1.2, Le: 1.4, Bz: 0.06 },
    ajak: { py: -0.03, dp: 0.1, kp: -0.04, ...dua({ f: 0.95, s: 0.55, e: 0.7, r: -0.5, w: -0.3 }) },
    dengar: { dp: 0.17, kp: -0.06, kr: 0.1, px: 0.05, Rf: 1.5, Rs: 0.9, Re: 1.85, Rr: 0.1, Ls: 0.75, Lr: 1.2, Le: 1.4 },
    horeKiri: { py: 0.02, px: -0.06, pr: 0.07, dr: -0.12, dw: -0.16, kw: -0.1, kr: 0.1, Lf: 0.1, Ls: 1.95, Le: 0.3, Rf: 0.3, Rs: 2.25, Re: 0.55, Rr: -0.3 },
    hore: { py: 0.05, dp: -0.12, kp: -0.14, sq: -0.05, ...dua({ s: 2.45, f: 0.2, e: 0.35, r: 0 }) },
    jangkauAtas: { px: -0.07, pr: 0.09, dr: -0.2, kr: -0.2, kp: -0.1, py: 0.03, Rf: 0.25, Rs: 2.62, Re: 0.15, Rw: 0.2, Lf: 1.0, Ls: 0.6, Le: 1.0, Lr: 0.4, Bp: 0.45 },
    tawa: { py: -0.05, dp: 0.16, kp: -0.12, ...dua({ s: 0.35, f: 0.9, e: 1.75, r: 1.15, w: 0.2 }) },
    kudaKuda: { py: -0.1, dp: 0.06, sq: 0.05, ...dua({ s: 0.95, f: 0.35, e: 1.7, r: 0.3, w: 0.3 }), Ax: -0.1, Bx: 0.1, Aw: -0.25, Bw: 0.25 },
    tenagaNaik: { py: -0.03, dp: -0.12, kp: -0.1, ...dua({ s: 2.1, f: 0.25, e: 0.95, r: 0.1 }), Ax: -0.1, Bx: 0.1, Aw: -0.25, Bw: 0.25 },
    tenagaAtas: { py: 0.0, dp: -0.18, kp: -0.16, sq: -0.05, ...dua({ s: 2.66, f: 0.15, e: 0.1, r: 0 }), Ax: -0.1, Bx: 0.1, Aw: -0.25, Bw: 0.25 },
    suapi: { px: 0.05, dp: 0.16, dw: 0.14, kp: 0.1, Rf: 1.45, Rs: 0.05, Re: 0.25, Rw: -0.1, Lf: 0.55, Ls: 0.3, Le: 1.35, Lr: 0.85 },
    lambai: { px: 0.05, pr: -0.06, dr: 0.13, kr: -0.1, Lf: 0.15, Ls: 2.5, Le: 0.35, Lr: -0.2, Rf: 0.35, Rs: 0.4, Re: 1.0, Rr: 0.6 },
    intip: { px: -0.1, pr: 0.08, dr: -0.24, kr: -0.2, dp: 0.08, ...dua({ s: 0.25, e: 1.1, f: 0.5, r: 0.5 }) }
  };
  const padat = (o) => { const a = new Float64Array(N); for (const k in SANTAI) a[NO[k]] = SANTAI[k]; for (const k in o) if (k in NO) a[NO[k]] = o[k]; return a; }, hemat = {}; Object.keys(POSE).forEach((n) => { hemat[n] = padat(POSE[n]); });
  const ambil = (q) => (typeof q === 'string' ? hemat[q] || hemat.santai : q.padat || Object.defineProperty(q, 'padat', { value: padat(Object.assign({}, q.dari ? POSE[q.dari] : {}, q)) }).padat);

  // Jalur sikap. Peralihan memakai lengkung yang berangkat cepat lalu mendarat halus, pegas menambahkan ayunannya
  const laju = (k) => { k = klem(k, 0, 1); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
  function main(J, t, o = new Float64Array(N)) {
    let i = 0; while (i < J.length - 1 && t >= J[i + 1][0]) i++;
    const b = ambil(J[i][1]); if (!i) { o.set(b); return o; } const a = ambil(J[i - 1][1]), k = laju((t - J[i][0]) / (J[i][2] || 0.32)); for (let c = 0; c < N; c++) o[c] = a[c] + (b[c] - a[c]) * k; return o;
  }
  const tambah = (o, isi, k = 1) => { for (const s in isi) { const i = NO[s]; if (i !== undefined) o[i] += isi[s] * k; } return o; };

  // ---------- tari ----------
  // b = ketukan (1 = satu ketuk). Setiap gerak mengembalikan tambahan di atas sikap santai
  const turun = (b) => 0.5 + 0.5 * cos(b * PI * 2), S = (b) => sin(b * PI), C = (b) => cos(b * PI), hop = (x) => max(0, sin(x * PI)), petik = (x, n = 7) => { const f = x - Math.floor(x); return Math.floor(x) + 1 - Math.pow(1 - min(1, f * 1.7), n * 0.5); };
  const TARI = {
    ayun: (b) => ({ px: 0.075 * S(b), py: -0.045 * turun(b), pr: -0.11 * S(b), pw: 0.12 * S(b), dr: 0.19 * S(b - 0.1), dw: -0.2 * S(b - 0.08), kr: -0.15 * S(b - 0.2), kw: 0.14 * S(b - 0.16), sq: 0.045 * turun(b), Lf: 0.55 * S(b) + 0.25, Rf: -0.55 * S(b) + 0.25, Le: 0.55 + 0.3 * S(b - 0.2), Re: 0.55 - 0.3 * S(b - 0.2), Ap: 0.28 * max(0, S(b)), Bp: 0.28 * max(0, -S(b)), ant: 0.3 * S(b) }),
    hentak: (b) => ({ py: -0.085 * turun(b), sq: 0.075 * turun(b), dp: 0.1 * turun(b), kp: 0.2 * turun(b - 0.06) - 0.06, Lf: 0.5 + 0.4 * turun(b), Rf: 0.5 + 0.4 * turun(b), Le: 1.05 - 0.35 * turun(b), Re: 1.05 - 0.35 * turun(b), Ls: 0.25, Rs: 0.25, Ax: -0.06, Bx: 0.06, ant: 0.35 * turun(b) }),
    gelombang: (b) => { const g = (i) => sin(PI * (b * 0.5 - i * 0.24)); return { px: 0.05 * g(2.5), pr: -0.07 * g(2.5), dr: 0.17 * g(2.5), kr: -0.12 * g(2.5), py: -0.03 * turun(b), Rs: 1.28 + 0.34 * g(1.6), Re: 0.02 + 0.62 * max(0, g(0.9)) - 0.15, Rw: 0.72 * g(0), Rr: 0.05, Ls: 1.28 - 0.34 * g(3.4), Le: 0.02 + 0.62 * max(0, -g(4.1)) - 0.15, Lw: -0.72 * g(5), Lr: 0.05, ant: 0.25 * g(2.5) }; },
    pinggul: (b) => ({ px: 0.085 * C(b), pz: 0.06 * S(b), py: -0.035 - 0.02 * turun(b), pr: -0.14 * C(b), pp: 0.10 * S(b), dr: 0.2 * C(b), dp: -0.10 * S(b), kr: -0.1 * C(b - 0.15), Ls: 2.05 + 0.22 * C(b), Rs: 2.05 - 0.22 * C(b), Le: -0.1, Re: -0.1, Lr: -0.25, Rr: -0.25, Lw: 0.3 * S(b * 2), Rw: 0.3 * S(b * 2), Ax: -0.05, Bx: 0.05 }),
    // maju ke kanan, rapat, ke kiri, rapat, sambil bertepuk tiap ketuk kedua
    samping: (b) => { const u = ((b % 4) + 4) % 4, tepuk = Math.pow(max(0, cos((b - 1) * PI)), 3), ke = (m) => halus(u - m) * 2 - 1, bx = u < 1 ? ke(0) : u < 3 ? 1 : -ke(3), ax = u < 1 ? -1 : u < 2 ? ke(1) : u < 3 ? -ke(2) : -1, x = (ax + bx) / 2; return { px: 0.09 * x, py: -0.045 * turun(b), dr: -0.13 * x, pr: 0.06 * (bx - ax) * (u < 2 ? 1 : -1), dw: 0.12 * x, kr: 0.12 * x, sq: 0.04 * turun(b), Bx: 0.07 * bx, By: 0.07 * (u < 1 ? hop(u) : u >= 3 ? hop(u - 3) : 0), Ax: 0.07 * ax, Ay: 0.07 * (u >= 1 && u < 3 ? hop(u % 1) : 0), Lf: 1.1, Rf: 1.1, Ls: 0.45 - 0.5 * tepuk, Rs: 0.45 - 0.5 * tepuk, Le: 0.75, Re: 0.75, Lr: 0.25 + 0.5 * tepuk, Rr: 0.25 + 0.5 * tepuk, ant: 0.25 * x }; },
    putar: (b) => { const u = (((b % 4) + 4) % 4) / 2, k = u < 1 ? halus(u) : 1, j = hop(min(1, u * 2)) * (u < 0.5 ? 1 : 0) + hop(min(1, max(0, u - 0.5) * 2)) * (u >= 0.5 && u < 1 ? 1 : 0); return { hw: PI * 2 * (Math.floor(b / 4) + k), py: 0.09 * j - 0.05 * (1 - j) * (u < 1 ? 1 : turun(b)), Ay: 0.09 * j, By: 0.09 * j, Ls: 1.15 * (u < 1 ? 1 : 0.5), Rs: 1.15 * (u < 1 ? 1 : 0.5), Le: 0.2, Re: 0.2, dr: 0.1 * sin(u * PI), kr: -0.08, sq: -0.05 * j }; },
    // patah-patah khas robot: tiap setengah ketuk pindah sikap dengan cepat lalu diam
    robot: (b) => { const q = petik(b * 2), i = Math.floor(b * 2), f = q - i, P = [[0.5, 1.35, 0.35, 0.2, 0.12], [1.35, 0.5, 0.35, 1.25, -0.12], [1.35, 1.35, 1.2, 1.2, 0], [0.4, 0.4, 1.35, 0.3, 0.16], [1.35, 0.4, 0.25, 1.35, -0.16], [0.9, 0.9, 0.9, 0.9, 0]], a = P[((i % 6) + 6) % 6], c = P[(((i + 1) % 6) + 6) % 6], m = (n) => lerp(a[n], c[n], klem(f, 0, 1)); return { Lf: m(0), Rf: m(1), Le: m(2), Re: m(3), dw: m(4) * 2.2, kw: -m(4) * 2.4, dr: m(4) * 0.8, px: m(4) * 0.4, py: -0.03 * turun(b * 1), Ls: 0.15, Rs: 0.15, ant: m(4) * 2 }; },
    gulung: (b) => ({ py: -0.06 * turun(b), px: 0.05 * S(b * 0.5), dr: 0.1 * S(b * 0.5), dp: 0.08, Lf: 1.0 + 0.3 * sin(b * PI * 2), Rf: 1.0 - 0.3 * sin(b * PI * 2), Le: 1.15 + 0.35 * cos(b * PI * 2), Re: 1.15 - 0.35 * cos(b * PI * 2), Lr: 0.95, Rr: 0.95, kr: -0.1 * S(b * 0.5), sq: 0.04 * turun(b) }),
    disko: (b) => { const u = ((b % 2) + 2) % 2, k = halus(u < 1 ? u * 2.2 : 1 - (u - 1) * 2.2); return { px: lerp(-0.07, 0.07, k), pr: lerp(0.1, -0.1, k), dr: lerp(-0.16, 0.14, k), dw: lerp(0.25, -0.2, k), kw: lerp(-0.12, 0.2, k), kp: lerp(0.08, -0.14, k), Rf: lerp(0.9, 0.2, k), Rs: lerp(-0.35, 2.4, k), Re: lerp(0.35, 0.0, k) - 0.3, Ls: 0.5, Lr: 0.95, Le: 1.0, py: -0.05 * turun(b), Ap: lerp(0.3, 0, k), Bp: lerp(0, 0.3, k), Bx: 0.05, Ax: -0.05 }; },
    kepak: (b) => ({ py: 0.02 - 0.06 * turun(b), Ls: 0.95 + 0.65 * cos(b * PI * 2), Rs: 0.95 + 0.65 * cos(b * PI * 2), Le: 0.35, Re: 0.35, Lw: -0.5 * sin(b * PI * 2), Rw: -0.5 * sin(b * PI * 2), dp: 0.12, kp: -0.1 - 0.06 * turun(b), px: 0.05 * S(b * 0.5), dr: 0.08 * S(b * 0.5), sy: 1, Ap: 0.3 * (1 - turun(b)), Bp: 0.3 * (1 - turun(b)), sq: 0.05 * turun(b) })
  };
  // urutan: [[ketuk mulai, nama, kuat], ...]. Peralihan antar gerak setengah ketuk
  function tari(U, b, o, kuat = 1) {
    let i = 0; while (i < U.length - 1 && b >= U[i + 1][0]) i++; if (b < U[0][0]) return o;
    const isi = (q) => (TARI[q[1]] ? TARI[q[1]](b - (q[3] || 0)) : {}), k = i ? halus((b - U[i][0]) / 0.5) : 1; if (k < 1) tambah(o, isi(U[i - 1]), (1 - k) * kuat * (U[i - 1][2] || 1)); return tambah(o, isi(U[i]), k * kuat * (U[i][2] || 1));
  }

  // ---------- pegas ----------
  // dasar(t) -> larik sikap. potong: waktu potongan gambar. Pegas tidak pernah melihat melewati potongan, jadi adegan baru langsung pada sikapnya
  const KISI = 48, JENDELA = 44;
  function pegas(dasar, potong = []) {
    const simpan = new Map(), nilai = (i, awal) => { const id = i + '|' + awal; let v = simpan.get(id); if (!v) { if (simpan.size > 400) simpan.clear(); simpan.set(id, v = Float64Array.from(dasar(max(awal, i / KISI)))); } return v; };
    const x = new Float64Array(N), v = new Float64Array(N), a = new Float64Array(N), b = new Float64Array(N);
    return (t) => {
      let awal = 0; for (const c of potong) if (t >= c) awal = max(awal, c);
      const i1 = Math.floor(t * KISI), i0 = max(Math.floor(awal * KISI), i1 - JENDELA); x.set(nilai(i0, awal)); v.fill(0);
      const maju = (i, h, ke) => { const W = ke || nilai(i, awal); for (let c = 0; c < N; c++) { const g = peg[c], w = g[0] * PI * 2, tunda = g[2]; let tuju = W[c]; if (tunda) { const q = tunda * KISI, j = Math.floor(q), f = q - j, p = nilai(max(i0, i - j), awal)[c], r = nilai(max(i0, i - j - 1), awal)[c]; tuju = lerp(p, r, f); } const A = w * w * (tuju - x[c]) - 2 * g[1] * w * v[c]; v[c] += A * h; x[c] += v[c] * h; } };
      for (let i = i0 + 1; i <= i1; i++) { maju(i, 0.5 / KISI); maju(i, 0.5 / KISI); }
      const sisa = t - i1 / KISI; a.set(x); if (sisa > 1e-6) maju(i1, sisa); for (let c = 0; c < N; c++) { b[c] = x[c]; if (bat[c]) b[c] = klem(b[c], bat[c][0], bat[c][1]); } return b;
    };
  }

  // ---------- robot ----------
  function rakit(buat) {
    IH.sendi = { lengan: [], kaki: [] }; let rig, sendi; try { rig = buat(); } finally { sendi = IH.sendi; IH.sendi = null; }
    if (sendi.lengan.length < 2 || sendi.kaki.length < 2) return { rig, sendi: null };
    const T = THREE, body = rig.body.children[0], dada = new T.Group(), P = [0, sendi.kaki[0].pangkal.position.y, 0]; dada.name = 'IH_DADA'; dada.position.set(...P); body.add(dada);
    body.children.slice().forEach((c) => { if (c === dada || c.name === 'IH_LEG') return; body.remove(c); c.position.y -= P[1]; dada.add(c); });
    const L = (s, D) => D.find((q) => q.side === s); sendi.kaki.forEach((q) => { q.asal = q.pangkal.position.clone(); q.v0 = new T.Vector3(...q.mata); }); sendi.lengan.forEach((q) => { q.bahu.rotation.order = 'XZY'; });
    Object.assign(sendi, { body, dada, pusat: P[1], kiri: L(-1, sendi.lengan), kanan: L(1, sendi.lengan), A: L(-1, sendi.kaki), B: L(1, sendi.kaki) }); return { rig, sendi };
  }
  let e1, q1, q2, v1, v2, v3;
  function pasang(k, p) {
    const T = THREE, J = k.sendi, g = (s) => p[NO[s]]; if (!e1) { e1 = new T.Euler(); q1 = new T.Quaternion(); q2 = new T.Quaternion(); v1 = new T.Vector3(); v2 = new T.Vector3(); v3 = new T.Vector3(); }
    const sq = g('sq'), P = J.pusat; q1.setFromEuler(e1.set(g('pp'), g('pw'), g('pr'))); q2.setFromEuler(e1.set(g('dp'), g('dw'), g('dr')));
    J.dada.position.set(g('px'), P + g('py'), g('pz')); J.dada.quaternion.copy(q1).multiply(q2); J.dada.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
    [['kiri', 'L', -1], ['kanan', 'R', 1]].forEach(([n, h, s]) => { const a = J[n]; a.bahu.rotation.set(-g(h + 'f'), -s * g(h + 'r'), s * g(h + 's')); a.siku.rotation.set(-g(h + 'e'), 0, 0); a.tangan.rotation.set(-g(h + 'w'), 0, 0); });
    [['A', J.A], ['B', J.B]].forEach(([n, f]) => {
      // pinggul membawa pangkal kaki, telapak tinggal di lantai, betis meregang di antaranya
      const h = f.pangkal; v1.copy(f.asal); v1.y -= P; v1.applyQuaternion(q1); h.position.set(v1.x + g('px'), v1.y + P + g('py'), v1.z + g('pz'));
      const jin = g(n + 'p'); v2.copy(f.asal).add(f.v0); v2.x += g(n + 'x'); v2.y += max(0, g(n + 'y')) + max(0, jin) * 0.10; v2.z += g(n + 'z') + max(0, jin) * 0.03; v2.sub(h.position);
      const L0 = f.v0.length(), l = v2.length(), lm = klem(l, L0 * 0.5, L0 * 1.5); if (l > lm) v2.multiplyScalar(lm / l); f.sepatu.position.copy(v2); f.sepatu.rotation.set(jin, g(n + 'w'), 0);
      v3.copy(f.v0).normalize(); f.betis.quaternion.setFromUnitVectors(v3, v2.clone().normalize()); const r = v2.length() / L0; f.betis.scale.set(1 + (1 - r) * 0.18, r, 1 + (1 - r) * 0.18);
    });
  }
  const jadi = (o) => { const a = new Float64Array(N); for (const k in o) if (k in NO) a[NO[k]] = o[k]; return a; };
  IH.gerak = { SAL, NO, POSE, TARI, cermin, main, tari, tambah, pegas, rakit, pasang, jadi, sikap: (n) => Float64Array.from(ambil(n)) };
})();
