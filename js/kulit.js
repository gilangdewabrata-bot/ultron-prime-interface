// =========================================================================
// KULIT (v13.0.0): relief permukaan khas tiap spesies, diambil dari kulit serangga aslinya.
// 1. tekstur : peta tinggi buatan kode, diubah menjadi arah cahaya (normal) dan bayangan lekuk. Tidak ada berkas gambar.
// 2. kilau   : cara tiap spesies memantulkan cahaya (lapisan tipis, bulu halus, beludru, tembus cahaya).
// 3. ukiran  : relief sungguhan dari segitiga, menempel di pelat dada, punggung, dan kepala. Ikut tercetak 3D.
// Hanya pelat zirah yang cukup besar yang bertekstur. Bagian polos membuat teksturnya terbaca.
// =========================================================================
(function () {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, N = 256, sim = new Map();
  const jepit = (x, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a || 0, x)), halus = (a, b, x) => { const t = jepit((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const pecah = (x) => x - Math.floor(x), acak = (i) => pecah(Math.sin(i * 127.1 + 311.7) * 43758.5453);
  const dekat = (d) => d - Math.round(d);   // jarak di ubin yang menyambung

  // ---------- pola dasar, semuanya menyambung di tepi ubin ----------
  // Dua titik terdekat dari daftar titik: [jarak 1, jarak 2, nomor]
  function sel(P, sx, sy) {
    return (x, y) => {
      let a = 9, b = 9, k = 0;
      for (let i = 0; i < P.length; i++) { const dx = dekat(x - P[i][0]) * sx, dy = dekat(y - P[i][1]) * sy, d = dx * dx + dy * dy; if (d < a) { b = a; a = d; k = i; } else if (d < b) b = d; }
      return [Math.sqrt(a), Math.sqrt(b), k];
    };
  }
  const sarang = (nx, ny) => { const P = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) P.push([(i + (j % 2) * 0.5 + 0.25) / nx, (j + 0.5) / ny]); return P; };
  const goyang = (nx, ny, q) => { const P = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i; P.push([(i + (j % 2) * 0.5 + 0.25 + (acak(k) - 0.5) * q) / nx, (j + 0.5 + (acak(k + 77) - 0.5) * q) / ny]); } return P; };
  // Sisik bertindih seperti genting. nx kolom, ny baris; tajam = bentuk ujung sisik
  const sisik = (nx, ny, tajam, rusuk) => (x, y) => {
    const Y = y * ny;
    for (let r = 0; r < 2; r++) { // baris atas menindih baris di bawahnya; ujung sisik membulat ke bawah
      const j = Math.floor(Y) - r, u = pecah(x * nx + (((j % 2) + 2) % 2) * 0.5) * 2 - 1, v = Y - j - 0.92 * Math.pow(Math.abs(u), tajam);
      if (v >= 0 || r) { const q = jepit(v / 1.9); return 1 - 0.72 * q - 0.10 * u * u + (rusuk ? 0.06 * Math.cos(u * PI * rusuk) : 0); }
    }
    return 0;
  };
  const punuk = (d, r) => { const t = jepit(1 - d / r); return Math.sqrt(t * (2 - t)); };

  // ---------- kulit tiap spesies ----------
  // ubin = lebar satu ubin dalam satuan dunia, kuat = dalamnya relief, lekuk = gelapnya celah
  // kilau: [tebal lapisan nm, kuat Teen, Adult, Elder]; bulu: [warna, kuat]; tembus: [warna, kuat]
  const KULIT = {
    sparkyA: { nama: 'Alur dan titik sayap kumbang', ubin: 0.42, kuat: 1.1, lekuk: 0.30, luas: 0.34,
      cerita: 'Cangkang kumbang punya alur lurus dengan deretan titik kecil. Alur ini membuatnya kaku tetapi tetap ringan.',
      h: () => (x, y) => { const g = Math.abs(pecah(x * 6) - 0.5) * 2, p = Math.hypot(dekat(pecah(x * 6) - 1 + 0.0) / 6, dekat(pecah(y * 9 + Math.floor(x * 6) * 0.5) - 0.5) / 9); return 0.95 - 0.38 * halus(0.72, 1, g) - 0.5 * punuk(p, 0.030); } },
    sparkyB: { nama: 'Bidang segi enam kumbang permata', ubin: 0.40, kuat: 0.9, lekuk: 0.22, luas: 0.34,
      cerita: 'Kumbang permata tersusun dari bidang segi enam sangat kecil. Bidang itu yang membuat warnanya berubah saat dilihat dari samping.',
      h: () => { const S = sel(sarang(6, 7), 6, 6.1); return (x, y) => { const q = S(x, y); return 0.45 + 0.5 * (1 - q[0] * q[0] * 1.6) * halus(0, 0.16, q[1] - q[0]); }; } },
    docbotA: { nama: 'Urat sayap depan belalang sembah', ubin: 0.40, kuat: 1.0, lekuk: 0.16, luas: 0.050,
      cerita: 'Sayap depan belalang sembah beralur seperti daun, supaya ia tidak terlihat di antara ranting.',
      h: () => { const S = sel(goyang(7, 9, 0.5), 7, 9); return (x, y) => { const w = x + 0.018 * Math.sin(TAU * y), g = Math.abs(pecah(w * 4) - 0.5) * 2, q = S(x, y); return 0.35 + 0.55 * halus(0.74, 0.96, g) + 0.20 * (1 - halus(0.03, 0.22, q[1] - q[0])); }; } },
    docbotB: { nama: 'Kelopak bergelembung belalang anggrek', ubin: 0.40, kuat: 1.3, lekuk: 0.20, luas: 0.050,
      cerita: 'Permukaan belalang anggrek bergelembung sangat halus seperti kelopak bunga, jadi cahayanya lembut dan tidak silau.',
      h: () => { const S = sel(sarang(8, 9), 8, 7.8); return (x, y) => 0.20 + 0.44 * punuk(S(x, y)[0], 0.60) + 0.34 * (0.5 + 0.5 * Math.cos(TAU * (x * 3 + 0.05 * Math.sin(TAU * y)))); } },
    gearboxA: { nama: 'Sidik jari semut', ubin: 0.34, kuat: 1.25, lekuk: 0.34, luas: 0.050,
      cerita: 'Kepala dan dada semut pemanen beralur bergelombang seperti sidik jari. Di robot, alur itu menjadi pegangan yang tidak licin.',
      h: () => (x, y) => { const s = Math.sin(TAU * (8 * x + 0.62 * Math.sin(TAU * y) + 0.30 * Math.sin(TAU * (y + x) + 1.3))); return 0.5 + 0.5 * Math.sign(s) * Math.pow(Math.abs(s), 0.62); } },
    gearboxB: { nama: 'Jaring dada semut akrobat', ubin: 0.38, kuat: 1.15, lekuk: 0.30, luas: 0.045,
      cerita: 'Dada semut dan tawon berjaring rapat. Jaring membuat kulit tipis menjadi kuat, seperti rangka jembatan.',
      h: () => { const S = sel(goyang(7, 8, 0.42), 7, 8); return (x, y) => { const q = S(x, y); return 0.92 - 0.62 * halus(0.04, 0.30, q[1] - q[0]) + 0.18 * punuk(q[0], 0.20); }; } },
    melodyA: { nama: 'Rusuk tymbal tonggeret', ubin: 0.44, kuat: 1.25, lekuk: 0.34, luas: 0.055,
      cerita: 'Tonggeret bernyanyi dengan tymbal, selaput berusuk yang melenting masuk dan keluar ratusan kali tiap detik.',
      h: () => (x, y) => { const k = y * 6 + 0.35 * Math.cos(TAU * x), j = Math.floor(k), v = (pecah(k) - 0.5) * 2, lebar = ((j % 2) + 2) % 2 ? 0.58 : 0.94, u = Math.abs(x - 0.5) * 2 / lebar, b = u < 1 ? Math.sqrt(jepit(1 - v * v * 1.25 / Math.max(0.05, 1 - u * u * u))) : 0; return 0.15 + 0.80 * b + (b < 0.05 ? 0.14 * punuk(Math.hypot(dekat(x * 12 - 0.5), dekat(y * 12 - 0.5)), 0.32) : 0); } },
    melodyB: { nama: 'Sisik sayap ngengat sutra', ubin: 0.34, kuat: 1.15, lekuk: 0.20, luas: 0.045,
      cerita: 'Badan ngengat tertutup sisik halus yang bertindih seperti genting. Sisik itu meredam suara.', h: () => sisik(5, 6, 2.2, 3) },
    pixelA: { nama: 'Lekuk kristal tawon zamrud', ubin: 0.40, kuat: 1.3, lekuk: 0.36, luas: 0.040, garis: 0.55,
      cerita: 'Tawon zamrud berlekuk-lekuk seperti bola golf. Lekuknya memantulkan warna ke banyak arah sekaligus.',
      h: () => { const S = sel(sarang(6, 7), 6, 6.1); return (x, y) => { const q = S(x, y); return 1 - halus(0.03, 0.20, q[1] - q[0]) * (0.95 - 0.55 * q[0] * q[0]); }; } },
    pixelB: { nama: 'Sel sarang lebah', ubin: 0.46, kuat: 1.2, lekuk: 0.28, luas: 0.040,
      cerita: 'Lebah membangun sel segi enam karena bentuk itu paling hemat lilin dan tetap kuat.',
      h: () => { const S = sel(sarang(4, 4), 4, 3.5), T = [0.55, 0.9, 0.7, 1, 0.6, 0.82]; return (x, y) => { const q = S(x, y); return T[(q[2] * 5) % 6] * halus(0.05, 0.26, q[1] - q[0]); }; } },
    novaA: { nama: 'Sisik lentera kunang-kunang', ubin: 0.38, kuat: 1.1, lekuk: 0.24, luas: 0.045, bintang: 1,
      cerita: 'Kulit lentera kunang-kunang bersisik miring. Kemiringan itu membantu cahaya keluar, dan ditiru untuk lampu LED.',
      h: () => (x, y) => { const k = y * 7 + 0.10 * Math.sin(TAU * x * 3), v = pecah(k); return 0.25 + 0.6 * v * (1 - halus(0.90, 1, v)) + 0.10 * Math.cos(TAU * x * 8 + Math.floor(k) * PI); } },
    novaB: { nama: 'Gelang halus cacing cahaya', ubin: 0.38, kuat: 1.0, lekuk: 0.22, luas: 0.045, bintang: 1,
      cerita: 'Badan cacing cahaya bergelang halus, jadi bisa memanjang dan menekuk sambil tetap menyala.',
      h: () => (x, y) => { const s = Math.sin(TAU * (8 * y + 0.22 * Math.sin(TAU * x) + 0.08 * Math.sin(TAU * 3 * x))); return 0.5 + 0.42 * s * (0.75 + 0.25 * Math.cos(TAU * 2 * x)); } },
    floraA: { nama: 'Tulang daun belalang daun', ubin: 0.34, kuat: 1.35, lekuk: 0.22, luas: 0.045, pas: true,
      cerita: 'Belalang daun punya tulang tengah dan cabang persis seperti daun sungguhan, sampai bentuk uratnya.',
      h: () => { const S = sel(goyang(7, 7, 0.7), 7, 7); return (x, y) => { const d = Math.abs(x - 0.5), t = halus(0.030, 0.004, d), g = Math.abs(pecah(y * 4 - d * 2.1 + 0.5) - 0.5), c = halus(0.085 - 0.07 * d, 0.01, g), q = S(x, y); return 0.30 + 0.66 * Math.max(t, c * 0.82) + 0.16 * (1 - halus(0.03, 0.20, q[1] - q[0])) + 0.14 * Math.sin(PI * jepit(g * 2)); }; } },
    floraB: { nama: 'Sisik sayap kupu-kupu', ubin: 0.34, kuat: 1.1, lekuk: 0.18, luas: 0.045,
      cerita: 'Sayap kupu-kupu tersusun dari ribuan sisik sempit. Tiap sisik hanya satu warna, seperti satu titik di layar.', h: () => sisik(7, 4, 3.4, 5) },
    turboA: { nama: 'Jaring sayap capung', ubin: 0.44, kuat: 1.25, lekuk: 0.30, luas: 0.045,
      cerita: 'Sayap capung terbagi menjadi ratusan petak kecil. Kalau satu petak sobek, sobekannya berhenti di tepi petak itu.',
      h: () => { const S = sel(goyang(5, 6, 0.75), 5, 6); return (x, y) => { const q = S(x, y), e = q[1] - q[0]; return 0.25 + 0.70 * (1 - halus(0.05, 0.17, e)) + 0.12 * punuk(q[0], 0.5); }; } },
    turboB: { nama: 'Petak sayap capung jarum', ubin: 0.40, kuat: 1.15, lekuk: 0.26, luas: 0.045,
      cerita: 'Petak sayap capung jarum berbentuk tangga panjang, ringan dan lurus seperti rangka pesawat.',
      h: () => (x, y) => { const i = Math.floor(x * 5), g = Math.abs(pecah(x * 5) - 0.5) * 2, v = Math.abs(pecah(y * 3 + (i % 2) * 0.5 + (pecah(x * 5) - 0.5) * (i % 2 ? 0.16 : -0.16)) - 0.5) * 2; const s = Math.max(halus(0.78, 0.96, g), halus(0.90, 0.98, v) * 0.72); return 0.25 + 0.70 * s + 0.10 * (1 - g * g) * (1 - v * v); } }
  };

  // ---------- peta tinggi menjadi tekstur ----------
  function buat(kunci) {
    if (sim.has(kunci)) return sim.get(kunci);
    const K = KULIT[kunci]; if (!K) return null;
    const f = K.h(), H = new Float32Array(N * N), A = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = f((i + 0.5) / N, (j + 0.5) / N);
    // rata-rata sekitar, untuk mencari celah
    const W = (i) => (i + N) % N, R = 5, B = new Float32Array(N * N);
    for (let j = 0; j < N; j++) { let s = 0; for (let i = -R; i <= R; i++) s += H[j * N + W(i)]; for (let i = 0; i < N; i++) { B[j * N + i] = s / (2 * R + 1); s += H[j * N + W(i + R + 1)] - H[j * N + W(i - R)]; } }
    for (let i = 0; i < N; i++) { let s = 0; for (let j = -R; j <= R; j++) s += B[W(j) * N + i]; for (let j = 0; j < N; j++) { A[j * N + i] = s / (2 * R + 1); s += B[W(j + R + 1) * N + i] - B[W(j - R) * N + i]; } }
    const kanvas = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; }, cn = kanvas(), ct = kanvas(), xn = cn.getContext('2d'), xt = ct.getContext('2d'), dn = xn.createImageData(N, N), dt = xt.createImageData(N, N);
    const k = 9 * K.kuat * (N / 256);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const r = (N - 1 - j) * N + i, q = (j * N + i) * 4;   // kanvas terbalik terhadap v
      let gx = (H[(N - 1 - j) * N + W(i - 1)] - H[(N - 1 - j) * N + W(i + 1)]) * k * 0.5, gy = (H[W(N - 2 - j) * N + i] - H[W(N - j) * N + i]) * k * 0.5;
      const pojok = (i < 2 || i > N - 3) && (j < 2 || j > N - 3); if (pojok) gx = gy = 0;   // titik polos untuk bagian tanpa tekstur
      const l = 1 / Math.sqrt(gx * gx + gy * gy + 1), c = pojok ? 1 : 1 - K.lekuk * jepit((A[r] - H[r]) * 2.2 + 0.28);
      dn.data[q] = 127.5 + 127.5 * gx * l; dn.data[q + 1] = 127.5 + 127.5 * gy * l; dn.data[q + 2] = 127.5 + 127.5 * l; dn.data[q + 3] = 255;
      dt.data[q] = dt.data[q + 1] = dt.data[q + 2] = 255 * jepit(c); dt.data[q + 3] = 255;
    }
    xn.putImageData(dn, 0, 0); xt.putImageData(dt, 0, 0);
    const jadi = (c) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; sharedTextures.add(t); return t; };
    const o = { kunci, K, normal: jadi(cn), warna: jadi(ct), nyala: null };
    if (K.bintang) { // bintik cahaya kecil, menyala dari dalam
      const ce = kanvas(), x = ce.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, N, N);
      for (let i = 0; i < 11; i++) { const px = 20 + acak(i + 3) * (N - 40), py = 20 + acak(i + 41) * (N - 40), r = 3.5 + acak(i + 9) * 5; x.fillStyle = '#fff'; x.beginPath(); for (let s = 0; s < 8; s++) { const a = s / 8 * TAU, q = s % 2 ? r * 0.34 : r; x.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q); } x.fill(); }
      o.nyala = jadi(ce);
    }
    sim.set(kunci, o); return o;
  }

  // ---------- uv: ukuran relief sama di semua pelat ----------
  function uv(geo, K) {
    const U = geo.attributes.uv, P = geo.attributes.position, p = geo.userData.plat; if (!U) return;
    let Lu = 0, Lv = 0;
    if (p) {
      const jarak = (a, b) => Math.hypot(P.getX(a) - P.getX(b), P.getY(a) - P.getY(b), P.getZ(a) - P.getZ(b)), m = Math.floor(p[1] / 2) * p[0], c = Math.floor(p[0] / 2);
      for (let i = 0; i < p[0] - 1; i++) Lu += jarak(m + i, m + i + 1);
      for (let j = 0; j < p[1] - 1; j++) Lv += jarak(j * p[0] + c, (j + 1) * p[0] + c);
    }
    if (!p || Lu * Lv < K.luas || Math.min(Lu, Lv) < 0.11) { for (let i = 0; i < U.count; i++) U.setXY(i, 0, 0); return; }
    const nu = K.pas ? Math.max(1, Math.round(Lu / (K.ubin * 1.5))) : Lu / K.ubin, nv = K.pas ? nu * Lv / Lu : Lv / K.ubin;
    for (let i = 0; i < U.count; i++) U.setXY(i, K.pas ? U.getX(i) * nu : (U.getX(i) - 0.5) * nu + 0.5, (U.getY(i) - 0.5) * nv + 0.5);
  }

  // ---------- kilau: cara tiap spesies memantulkan cahaya ----------
  // lapis = lapisan tipis [tebal nm, kuat]; bulu = cahaya di tepi dari bulu atau sisik halus [warna, kuat, lebar]; dalam = tembus cahaya [warna, kuat]
  const KILAU = {
    docbotA: { lapis: [505, 0.34], bulu: [0xbdeaff, 0.20, 2.6] }, docbotB: { lapis: [455, 0.30], bulu: [0xffd3e4, 0.34, 1.9], dalam: [0xffb7d0, 0.05] },
    gearboxA: { lapis: [300, 0.26], bulu: [0xffe2b8, 0.16, 3.0] }, gearboxB: { lapis: [285, 0.42], bulu: [0x9fd8ff, 0.18, 2.6] },
    melodyA: { lapis: [395, 0.62], bulu: [0xffc8f4, 0.10, 3.0] }, melodyB: { bulu: [0xffdcf0, 0.46, 1.5], dalam: [0xff8cc6, 0.05] },
    pixelA: { lapis: [300, 0.72], bulu: [0x8ff4ff, 0.10, 3.0] }, pixelB: { lapis: [420, 0.72], bulu: [0xd4c6ff, 0.16, 2.4] },
    novaA: { lapis: [262, 0.34], dalam: [0x3a2bff, 0.10], bulu: [0x8c9cff, 0.10, 2.8] }, novaB: { lapis: [440, 0.50], dalam: [0x8a4dff, 0.10], bulu: [0xd9b8ff, 0.20, 2.2] },
    floraA: { lapis: [345, 0.30], dalam: [0x6fdc5a, 0.09], bulu: [0xd8ff9a, 0.20, 2.2] }, floraB: { lapis: [350, 0.60], bulu: [0xffb8e6, 0.20, 2.2] },
    turboA: { lapis: [360, 0.50], bulu: [0xffd2a0, 0.14, 2.8] }, turboB: { lapis: [310, 0.66], bulu: [0xa8e8ff, 0.16, 2.6] }
  };
  const TUMBUH = [0.35, 0.75, 1, 0.9];   // kulit bayi belum mengilap, lalu kilaunya tumbuh di tiap fase
  const linear = (hex) => new THREE.Color(hex);
  function kilau(mat, k, fase) {
    const q = KILAU[k]; if (!q) return;
    const g = TUMBUH[fase], u = { uLapis: { value: new THREE.Vector2(q.lapis ? q.lapis[0] : 0, q.lapis ? q.lapis[1] * g : 0) }, uBulu: { value: linear(q.bulu ? q.bulu[0] : 0) }, uBuluK: { value: new THREE.Vector2(q.bulu ? q.bulu[1] * g : 0, q.bulu ? q.bulu[2] : 2) }, uDalam: { value: linear(q.dalam ? q.dalam[0] : 0).multiplyScalar(q.dalam ? q.dalam[1] : 0) } };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, u);
      sh.fragmentShader = 'uniform vec2 uLapis;\nuniform vec3 uBulu;\nuniform vec2 uBuluK;\nuniform vec3 uDalam;\n' + sh.fragmentShader.replace(
        'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
        `float nvS = clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 );
        float dalamS = sqrt( 1.0 - ( 1.0 - nvS * nvS ) / 2.4336 );
        vec3 filmS = sin( 9.8018 * uLapis.x * ( 1.0 + 0.55 * ( 1.0 - nvS ) ) * dalamS / vec3( 650.0, 532.0, 450.0 ) );
        filmS *= filmS;
        float tepiS = uLapis.y * smoothstep( 0.26, 0.86, 1.0 - nvS );   // kilau hanya di tepi, supaya warna kanon tetap terbaca
        outgoingLight = mix( outgoingLight, outgoingLight * ( 0.30 + filmS ) + filmS * 0.26, tepiS );
        outgoingLight += uBulu * uBuluK.x * pow( 1.0 - nvS, uBuluK.y );
        outgoingLight += uDalam * ( 0.35 + 0.65 * nvS );
        gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);
    };
  }

  const kunciDari = (id, v) => id + (v === 'B' ? 'B' : 'A');
  // Pasang tekstur ke bahan zirah. Kumbang Baby dan barisan karakter di HP tetap polos.
  function pasang(m, id, varian, fase, ringan) {
    const k = kunciDari(id, varian); if (!KULIT[k] || ringan || (id === 'sparky' && fase === 0)) return m;
    const T = buat(k), K = T.K, zirah = id === 'sparky' && fase === 3 ? [m.gold] : [m.armor, m.secondary];
    zirah.forEach((mat, i) => {
      const s = (i ? 0.7 : 1) * (fase === 0 ? 0.8 : 1);
      mat.normalMap = T.normal; mat.normalScale = new THREE.Vector2(s, s); mat.map = T.warna; Object.defineProperty(mat.userData, 'kulit', { value: { uv: (g) => uv(g, K) }, enumerable: false });   // tidak ikut ke berkas GLB
      if (!i) kilau(mat, k, fase);
      if (T.nyala && !i && !mat.emissiveMap) { mat.emissiveMap = T.nyala; mat.emissive = new THREE.Color(0xffe9a8); mat.emissiveIntensity = 0.85; }
    });
    return m;
  }

  window.IH = window.IH || {};
  IH.kulit = { KULIT, KILAU, buat, pasang, uv, kunci: kunciDari };
})();
