// Habitat tiap klan di panggung (v12.1.0). Rumah di belakang karakter adalah bangunan yang sama dengan anatomi balai:
// bentuknya disederhanakan dari model aslinya dan cahayanya sudah dipanggang, jadi ringan di HP. Data: data/rumah/<nama>.json.
// Batas per habitat: 9 ribu segitiga di HP, tanpa lampu baru. Semua benda memakai habPiece, jadi menghilang bila menghalangi kamera.
(function () {
  'use strict';
  const IH = window.IH, T = THREE, PI = Math.PI;
  const kecil = () => Math.min(window.innerWidth, window.innerHeight) < 768;
  const tenang = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = (hex) => new T.Color(hex).convertSRGBToLinear();

  // ---------- bangunan yang dipanggang ----------
  const simpan = {};
  const baca = (s, C) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new C(u.buffer); };
  function muat(nama) {
    if (simpan[nama]) return simpan[nama];
    const j = fetch(`data/rumah/${nama}.json`).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((J) => {
      const g = (o) => {
        if (!o) return null;
        const p = baca(o.p, Uint16Array), c = baca(o.c, Uint8Array), n = p.length / 3, P = new Float32Array(n * 3), S = new Uint8Array(n * 3), M = new Uint8Array(n * 3);
        for (let i = 0; i < n * 3; i++) P[i] = J.min[i % 3] + p[i] / 65535 * (J.max[i % 3] - J.min[i % 3]);
        for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { S[i * 3 + k] = c[i * 6 + k]; M[i * 3 + k] = c[i * 6 + 3 + k]; }
        return { P, S, M, i: o.i.map((s) => baca(s, Uint16Array)) };
      };
      return { min: J.min, max: J.max, opak: g(J.opak), kaca: g(J.kaca) };
    });
    simpan[nama] = j; j.catch(() => { delete simpan[nama]; });
    return j;
  }
  const VS = 'attribute vec3 siang, malam; uniform float uM; varying vec3 vC; void main() { vC = mix(siang, malam, uM); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const FS = 'uniform float uA, uK; varying vec3 vC; void main() { gl_FragColor = vec4(vC * uK, uA); }';
  // opsi: besar (satuan panggung), ry, malam 0..1, lod 0 atau 1, y
  function rumah(nama, x, z, o) {
    const potong = habPiece(x, z, o.y || 0), isi = new T.Group(), milik = habitat; potong.add(isi); isi.rotation.y = o.ry || 0;
    muat(nama).then((D) => {
      if (habitat !== milik || !potong.parent) return;   // pintu sudah berganti
      const s = o.besar / Math.max(D.max[1] - D.min[1], (D.max[0] - D.min[0]) * 0.85);
      [['opak', 1], ['kaca', 0.26]].forEach(([k, a]) => {
        const d = D[k]; if (!d) return;
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(d.P, 3)); g.setAttribute('siang', new T.BufferAttribute(d.S, 3, true)); g.setAttribute('malam', new T.BufferAttribute(d.M, 3, true));
        g.setIndex(new T.BufferAttribute(d.i[Math.min(d.i.length - 1, o.lod === undefined ? (kecil() ? 1 : 0) : o.lod)], 1));
        const m = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { uM: { value: o.malam }, uA: { value: a }, uK: { value: 0.9 } }, side: T.DoubleSide, transparent: a < 1, depthWrite: a === 1 }));
        m.scale.setScalar(s); m.position.set(-(D.max[0] + D.min[0]) / 2 * s * (o.tengah === false ? 0 : 1), -D.min[1] * s, 0); m.userData.rumah = nama; isi.add(m);
      });
      if (!tenang()) { isi.scale.setScalar(0.001); milik.tumbuh = (milik.tumbuh || []).concat({ g: isi, t: 0 }); }
      if (window.IH) IH.emit('rumah', nama);
    }).catch((e) => console.warn('[IH] rumah', nama, e));
    return potong;
  }
  // Bangunan muncul pelan setelah datanya tiba
  function tick(dt) {
    const a = habitat && habitat.tumbuh; if (!a || !a.length) return;
    for (let i = a.length - 1; i >= 0; i--) { const e = a[i]; e.t = Math.min(1, e.t + dt * 1.6); const k = 1 - Math.pow(1 - e.t, 3); e.g.scale.setScalar(Math.max(0.001, k)); if (e.t === 1) a.splice(i, 1); }
  }

  // ---------- benda kecil di sekitar rumah, satu bahasa bentuk per klan ----------
  const matte = () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.08, envMapIntensity: 0.35 });
  const nyala = () => new T.MeshBasicMaterial({ vertexColors: true });
  const lathe = (pts, seg = 14) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), seg);
  let gigi = null;
  const roda = () => { if (gigi) return gigi; const n = 12, s = new T.Shape(); for (let i = 0; i < n; i++) { const c = i * 2 * PI / n, p = PI / n; [[0.82, -0.62], [1, -0.32], [1, 0.32], [0.82, 0.62]].forEach(([r, k], j) => { const x = Math.cos(c + k * p) * r, y = Math.sin(c + k * p) * r; i + j ? s.lineTo(x, y) : s.moveTo(x, y); }); } const h = new T.Path(); h.absarc(0, 0, 0.3, 0, PI * 2, true); s.holes.push(h); gigi = new T.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1, curveSegments: 8 }); return gigi; };
  // Tiap fungsi mengisi b (bahan biasa) dan g (menyala). i = urutan benda, h = tinggi yang disarankan
  const BENDA = {
    // Gearbox: balok tanah padat bernomor dan roda gigi tembaga
    bengkel(b, g, i, h) {
      const tanah = [0x9a5f2c, 0xb5793f, 0x8a5228];
      const n = 2 + (i % 2); let y = 0;
      for (let k = 0; k < n; k++) { const w = 0.95 - k * 0.16, t = h / n * 0.92; b.add(new T.BoxGeometry(w * 1.1, t * 0.94, w * 0.9), L(tanah[(i + k) % 3]), [0.05 * (k % 2), y + t / 2, 0], [0, k * 0.16 + i, 0]); b.add(new T.CylinderGeometry(0.05, 0.05, w * 0.94, 8), L(0xd3a24c), [0.05 * (k % 2), y + t / 2, 0], [PI / 2, 0, -(k * 0.16 + i)]); y += t; }
      b.add(roda(), L(0xb0532c), [0, y + 0.42, 0], [0, i * 0.7, 0], 0.42);
      g.add(new T.SphereGeometry(0.09, 8, 6), L(0xffc46b), [0, y + 0.42, 0.06]);
    },
    // Melody: guci satu oktaf, makin besar makin rendah nadanya
    gema(b, g, i, h) {
      const r = 0.62 * Math.pow(2, -(i % 5) * 0.16), w = [0x6b2a55, 0x8c3a6b, 0xa94c7c, 0xc0628d, 0xcf7a9c][i % 5], t = h * 0.8 * Math.pow(2, -(i % 5) * 0.1);
      b.add(lathe([[0, 0], [r * 0.62, 0], [r, t * 0.36], [r * 0.96, t * 0.6], [r * 0.5, t * 0.86], [r * 0.46, t * 0.92], [r * 0.62, t], [r * 0.5, t], [r * 0.38, t * 0.9]], 18), L(w));
      b.add(new T.TorusGeometry(r * 0.97, 0.03, 5, 24), L(0xd9a53c), [0, t * 0.48, 0], [PI / 2, 0, 0]);
      g.add(new T.CircleGeometry(r * 0.4, 16), L(0xffc7de), [0, t * 0.91, 0], [-PI / 2, 0, 0]);
      g.add(new T.TorusGeometry(r * 1.25, 0.018, 4, 28), L(0xe57fae), [0, t + 0.24, 0], [PI / 2, 0, 0]);
    },
    // Pixel: kolom basal segi enam dengan kristal dan satu jendela madu
    arsip(b, g, i, h) {
      const w = [0x4a4488, 0x5a4fa0, 0x3c3874, 0x6a5cb4], r = 0.36;
      [[0, 0], [1, 0], [0.5, 0.87], [-0.5, 0.87], [-1, 0], [-0.5, -0.87], [0.5, -0.87]].forEach(([x, z], k) => { const t = h * (0.42 + ((k * 0.37 + i * 0.21) % 1) * 0.6); b.add(new T.CylinderGeometry(r, r, t, 6), L(w[(k + i) % 4]), [x * r * 1.75, t / 2, z * r * 1.75], [0, PI / 6, 0]); if (k % 3 === i % 3) b.add(new T.OctahedronGeometry(0.16), L(k % 2 ? 0x55c6dd : 0xa35cf0), [x * r * 1.75, t + 0.22, z * r * 1.75], [0.2, k, 0.25], [0.8, 2.1, 0.8]); if (k === 2) { g.add(new T.CylinderGeometry(0.17, 0.17, 0.03, 6), L(0xffc25a), [x * r * 1.75, t * 0.62, z * r * 1.75 + r * 0.88], [PI / 2, PI / 6, 0]); } });
    },
    // Nova: lentera di tangkai. Satu padam, tetangganya condong berbagi cahaya
    bintang(b, g, i, h) {
      const n = 3; for (let k = 0; k < n; k++) { const a = k * 2.1 + i, x = Math.cos(a) * 0.42, z = Math.sin(a) * 0.42, t = h * (0.7 + k * 0.22), mati = i === 2 && k === 1, c = i === 2 ? 0.34 : 0.14; b.add(habTube([[x, 0, z], [x * 1.1, t * 0.6, z * 1.1], [x * (1 - c), t, z * (1 - c)], [x * (0.9 - c), t * 0.93, z * (0.9 - c)]], 0.035, 7), L(0x2f3f9a)); (mati ? b : g).add(new T.SphereGeometry(0.15, 12, 8), L(mati ? 0x5a6296 : k % 2 ? 0xffe08a : 0xfff0c0), [x * (0.9 - c), t * 0.93 - 0.2, z * (0.9 - c)], [0, 0, 0], [1, 1.25, 1]); b.add(new T.CylinderGeometry(0.09, 0.05, 0.07, 10), L(0xd3a24c), [x * (0.9 - c), t * 0.93 - 0.02, z * (0.9 - c)]); }
      b.add(new T.SphereGeometry(0.6, 14, 4, 0, PI * 2, 0, PI / 2), L(0x1e2a6e), [0, 0, 0], [0, 0, 0], [1, 0.22, 1]);
    },
    // Flora: daun teras dengan tepi bergigit dan satu kepompong yang menggantung
    pohon(b, g, i, h) {
      const daun = (x, z, ry, k, c) => { const s = new T.SphereGeometry(0.5, 10, 5, 0, PI * 2, 0, PI / 2.6); b.add(s, L(c), [x, h * 0.18 * k, z], [0.25, ry, 0], [0.62 * k, 0.22, 1.25 * k]); g.add(new T.CylinderGeometry(0.012, 0.02, 1.1 * k, 4), L(0xa8e07a), [x, h * 0.18 * k + 0.12, z], [PI / 2 + 0.25, 0, -ry]); };
      for (let k = 0; k < 4; k++) { const a = i + k * 2.399; daun(Math.cos(a) * 0.55, Math.sin(a) * 0.55, -a + PI / 2, 0.8 + (k % 2) * 0.25, [0x2f7d46, 0x4f9a4a, 0x256a48][k % 3]); }
      b.add(habTube([[0, 0, 0], [0.12, h * 0.6, 0], [0.42, h * 1.05, 0.05], [0.62, h * 0.95, 0.08]], 0.05, 8), L(0x7a4327));
      const c = i % 2 ? 0x8f4a5e : 0x2f8f58; b.add(lathe([[0, 0], [0.12, 0.1], [0.24, 0.36], [0.2, 0.62], [0.06, 0.8], [0, 0.82]], 10), L(c), [0.62, h * 0.95 - 0.84, 0.08]);
      g.add(new T.SphereGeometry(0.07, 8, 6), L(0xffd98a), [0.62, h * 0.95 - 0.45, 0.28]);
    },
    // Turbo: buluh, kulit nimfa yang ditinggal, dan riak air
    navigasi(b, g, i, h) {
      for (let k = 0; k < 5; k++) { const a = k * 2.399 + i, r = 0.16 + k * 0.1, x = Math.cos(a) * r, z = Math.sin(a) * r, t = h * (0.75 + ((k * 0.41) % 1) * 0.55); b.add(habTube([[x, 0, z], [x * 1.15, t * 0.5, z * 1.15], [x * 1.5, t, z * 1.5]], 0.026, 4), L(k % 2 ? 0x5f8f3a : 0x7aa84a)); if (k % 2 === 0) b.add(new T.CylinderGeometry(0.06, 0.06, 0.3, 8), L(0x6b3f22), [x * 1.5, t, z * 1.5]); }
      b.add(new T.SphereGeometry(0.3, 12, 8, 0.7, PI * 2 - 1.4), L(0xc98f4c), [0.1, h * 0.55, 0.26], [0, 0, 0.18], [0.75, 1.7, 0.7]);
      g.add(new T.SphereGeometry(0.1, 8, 6), L(0xffdf9a), [0.1, h * 0.48, 0.24]);
      [0.55, 0.85].forEach((r) => g.add(new T.RingGeometry(r, r + 0.03, 32), L(0x4fc3cf), [0, 0.02, 0], [-PI / 2, 0, 0]));
    }
  };
  // Lantai: pola kecil yang hanya dimiliki klannya
  const LANTAI = {
    bengkel(g) { for (let i = 0; i < 24; i++) { const a = i * PI / 12; g.add(new T.PlaneGeometry(0.34, 0.3), L(i % 2 ? 0xd9803c : 0x8f5a2c), [Math.cos(a) * 3.95, -0.05, Math.sin(a) * 3.95], [-PI / 2, 0, -a + PI / 2]); } g.add(new T.RingGeometry(3.68, 3.76, 72), L(0xd9803c), [0, -0.05, 0], [-PI / 2, 0, 0]); },
    gema(g) { for (let i = 0; i < 5; i++) { const r = 4.7 * Math.pow(2, -i / 12); g.add(new T.RingGeometry(r, r + 0.05 - i * 0.006, 72), L([0x8c3a6b, 0xa94c7c, 0xc0628d, 0xd98fab, 0xf0b9cf][i]), [0, -0.05, 0], [-PI / 2, 0, 0]); } },
    arsip(g) { [[4.4, 0.07, 0x7a4fd0], [3.9, 0.035, 0x35b6d6]].forEach(([r, w, c]) => g.add(new T.RingGeometry(r, r + w, 6), L(c), [0, -0.05, 0], [-PI / 2, 0, PI / 6])); for (let i = 0; i < 18; i++) { const a = i * PI / 9; g.add(new T.CircleGeometry(0.17, 6), L(i % 3 ? 0x5a45b0 : 0xe8a53c), [Math.cos(a) * 4.95, -0.05, Math.sin(a) * 4.95], [-PI / 2, 0, 0]); } },
    bintang(g) { g.add(new T.RingGeometry(3.9, 3.95, 72), L(0xe6bd5a), [0, -0.05, 0], [-PI / 2, 0, 0]); for (let i = 0; i < 24; i++) { const a = i * PI / 12, p = i % 6 === 0 ? 0.62 : i % 2 ? 0.2 : 0.36; g.add(new T.PlaneGeometry(p, 0.05), L(i % 6 ? 0x6f86e0 : 0xffd98a), [Math.cos(a) * (4.05 + p / 2), -0.05, Math.sin(a) * (4.05 + p / 2)], [-PI / 2, 0, -a]); } },
    pohon(g) { for (let i = 0; i < 21; i++) { const a = i * 2.39996, r = 3.75 + (i / 21) * 1.3; g.add(new T.CircleGeometry(0.26, 8), L([0x3f9a53, 0x7fbf5c, 0xe5789a][i % 3]), [Math.cos(a) * r, -0.05 + i * 0.0004, Math.sin(a) * r], [-PI / 2, 0, -a], [1, 0.45, 1]); } g.add(new T.RingGeometry(3.6, 3.66, 72), L(0xd9a53c), [0, -0.05, 0], [-PI / 2, 0, 0]); },
    navigasi(g) { [3.7, 4.15, 4.75].forEach((r, i) => g.add(new T.RingGeometry(r, r + 0.045, 72), L([0xf28a3c, 0x3fb3bd, 0x2a7f8f][i]), [0, -0.05, 0], [-PI / 2, 0, 0])); for (let i = 0; i < 8; i++) { const a = i * PI / 4; g.add(new T.CircleGeometry(0.2, 3), L(i ? 0x3fb3bd : 0xffb15c), [Math.cos(a) * 4.45, -0.05, Math.sin(a) * 4.45], [-PI / 2, 0, -a]); } }
  };
  const DEBU = { bengkel: 0xffc88a, gema: 0xffc7de, arsip: 0x9ee9f7, bintang: 0xffe9a6, pohon: 0xd9f2a0, navigasi: 0xbfeef0, inti: 0xfff0b8, penyembuh: 0xc6f6ea };

  // Ukuran terpanjang bangunan (tinggi, atau lebar kali 0,85), supaya delapan rumah terasa setara dan muat di layar tegak
  const BESAR = [3.7, 4.7, 5.7, 6.3];
  const NAMA = { inti: 'inti', penyembuh: 'taman', bengkel: 'bengkel', gema: 'gema', arsip: 'pustaka', bintang: 'nova', pohon: 'flora', navigasi: 'turbo' };
  const PUTAR = { penyembuh: -0.55, navigasi: 0.18, bengkel: 0.12 };
  const MALAM = [0.12, 0.34, 0.6, 0.85];   // makin dewasa fasenya, makin larut harinya
  const TEMPAT = { sparky: ['inti'], docbot: ['penyembuh'], gearbox: ['bengkel'], melody: ['gema'], pixel: ['arsip'], nova: ['bintang'], flora: ['pohon'], turbo: ['navigasi'], duet9: ['inti', 'penyembuh'], duet10: ['bengkel', 'gema'], duet11: ['arsip', 'navigasi'], megababy: ['hub'] };
  const fase = (id) => (id === 'megababy' ? 3 : currentPhaseIdx);

  // Bangunan klan di belakang karakter; dipakai juga oleh habitat D1 di sim.js
  function pasangRumah(id, x, z, k = 1, o = {}) { const p = fase(o.target); return rumah(NAMA[id], x, z, Object.assign({ besar: BESAR[p] * k, malam: MALAM[p], ry: PUTAR[id] || 0 }, o)); }

  function bangun(target) {
    const ids = TEMPAT[target], p = fase(target), duo = ids.length > 1;
    if (target === 'megababy') { hub(); return; }
    ids.forEach((id, n) => {
      const sisi = duo ? (n ? 1 : -1) : 0;
      pasangRumah(id, duo ? sisi * [2.0, 2.4, 2.8, 3.0][p] : -0.7, duo ? -7.2 : -8.4, duo ? 0.72 : 1, { target, ry: (PUTAR[id] || 0) - sisi * 0.3, lod: duo ? 1 : undefined });
      // Benda kecil: dua di Baby, enam di Elder
      const letak = duo ? [[sisi * 5.6, -3.4], [sisi * 3.4, 4.7], [sisi * 6.1, 0.6]] : [[-4.3, -4.5], [4.4, -4.3], [-5.9, -1.9], [5.8, -2.2], [-3.6, 4.7], [3.6, 4.7]];
      const h = [1.0, 1.4, 1.8, 2.1][p];
      letak.slice(0, duo ? [1, 2, 3, 3][p] : [2, 4, 6, 6][p]).forEach(([x, z], i) => { const f = habPiece(x, z), b = habBag(), g = habBag(); BENDA[id](b, g, i, h * (i > 1 ? 0.78 : 1)); f.add(b.mesh(matte()), g.mesh(nyala())); f.rotation.y = i * 0.9; });
      if (!n) { const l = habBag(); LANTAI[id](l); workplaceGroup.add(l.mesh(nyala())); }
      const debu = habPiece(sisi * 3.3, -6.6); habMotes(debu, Math.round([12, 18, 26, 34][p] / ids.length), 1.4, 3.4, BESAR[p] * 0.8, DEBU[id], p === 3 ? 0.18 : 0.14);
    });
  }

  // Pintu 12: halaman Central Hub. Dinding rendah berpintu dua belas warna, kolam jam matahari, tanpa singgasana
  function hub() {
    const batu = habBag(), cat = habBag(), krem = L(0xd9bf92), R = 8.1;
    for (let i = 0; i < 12; i++) {
      const a = -PI * 0.92 + i * (PI * 0.84 / 11) , x = Math.cos(a) * R, z = Math.sin(a) * R, f = habPiece(x, z), b = habBag(), g = habBag(), w = L(DOORS[i].hex);
      b.add(new T.BoxGeometry(1.92, 2.5, 0.5), krem, [0, 1.25, 0]).add(new T.CylinderGeometry(0.3, 0.3, 1.98, 10), L(0xf0dfb8), [0, 2.52, 0], [0, 0, PI / 2]);
      b.add(new T.TorusGeometry(0.56, 0.08, 6, 24), L(0xb9824a), [0, 1.05, 0.27]);
      g.add(new T.CircleGeometry(0.52, 24), w, [0, 1.05, 0.28]).add(new T.SphereGeometry(0.12, 10, 8), w, [0, 2.8, 0]);
      f.add(b.mesh(matte()), g.mesh(nyala())); f.rotation.y = -a - PI / 2;
    }
    const lantai = habBag(); for (let i = 0; i < 8; i++) lantai.add(new T.RingGeometry(3.75, 4.25, 12, 1, i * PI / 4 + 0.03, PI / 4 - 0.06), L(DOORS[i].hex), [0, -0.05, 0], [-PI / 2, 0, 0]);
    lantai.add(new T.RingGeometry(4.36, 4.42, 72), L(0xf0c668), [0, -0.05, 0], [-PI / 2, 0, 0]); for (let i = 0; i < 12; i++) { const a = i * PI / 6; lantai.add(new T.PlaneGeometry(0.4, 0.06), L(0xffe2a0), [Math.cos(a) * 4.75, -0.05, Math.sin(a) * 4.75], [-PI / 2, 0, -a]); }
    workplaceGroup.add(lantai.mesh(nyala()));
    const debu = habPiece(0, -5.5); habMotes(debu, 40, 2, 4.4, 6, 0xffe2a0, 0.17);
  }

  IH.habitat = { bangun, pasangRumah, tick, muat, tempat: (id) => TEMPAT[id], nama: NAMA };
})();
