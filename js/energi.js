// =========================================================================
// ENERGI (v13.10.0): satu bahasa cahaya untuk robot, perabot, dan listrik.
//   IH.energi.warna(k)              kuat tenaga 0..1 menjadi warna spektrum: 650 nm (merah, paling lemah) sampai 410 nm (ungu, paling kuat).
//                                   Urutannya mengikuti fisika: makin pendek gelombangnya, makin besar tenaga tiap butir cahayanya.
//   IH.energi.bangun(set, alat)     memasang garis LED, aliran listrik, butir cahaya, dan cahaya jendela ke adegan film
//     .atur(t, o)                   o = { B, isi, suara, nyala, tanduk, gambar } ; semuanya fungsi murni dari t
// Semua garis LED satu jala: nomor bagian di tiap titik memilih matriks sendinya. Hitungan: 2 perintah gambar untuk semua garis, 2 untuk listrik dan butir.
// Tanpa lampu baru. Listriknya meliuk, tidak berkedip, supaya nyaman untuk mata anak.
// Warna garis tidak pernah kuning, supaya baterai tetap benda yang paling kuning.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {}, { PI, sin, cos, max, min, abs, floor, hypot, pow, exp } = Math, TAU = PI * 2, klem = (x, a = 0, b = 1) => max(a, min(b, x)), halus = (x) => { x = klem(x); return x * x * (3 - 2 * x); };
  const acak = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - floor(x); };

  // panjang gelombang (nm) ke warna layar, tiap ruas lurus
  function gelombang(n) { const r = n < 440 ? (440 - n) / 60 : n < 510 ? 0 : n < 580 ? (n - 510) / 70 : 1, g = n < 440 ? 0 : n < 490 ? (n - 440) / 50 : n < 580 ? 1 : n < 645 ? (645 - n) / 65 : 0, b = n < 490 ? 1 : n < 510 ? (510 - n) / 20 : 0; return [klem(r), klem(g), klem(b)]; }
  const warna = (k) => gelombang(650 - 240 * klem(k));
  const KABUR = `vec3 spektrum(float k){ float n = 650.0 - 240.0 * clamp(k, 0.0, 1.0); return clamp(vec3(n < 440.0 ? (440.0 - n) / 60.0 : (n - 510.0) / 70.0, n < 490.0 ? (n - 440.0) / 50.0 : (645.0 - n) / 65.0, (510.0 - n) / 20.0), 0.0, 1.0); }`;
  const LIN = (h) => { const c = new THREE.Color(h).convertSRGBToLinear(); return [c.r, c.g, c.b]; };

  // ---------- garis LED ----------
  // N bagian bergerak. aB nomor bagian, aS jarak sepanjang garis (meter), aC warna diam, aT tinggi di badan 0..1 atau -1 untuk perabot
  const MAKS = 8;
  const VS_LED = `attribute float aB, aS, aT; attribute vec3 aC; uniform mat4 uM[${MAKS}]; uniform float uTebal; varying vec3 vC, vW, vN, vP; varying float vS, vT;
    void main(){ mat4 m = uM[int(aB + 0.5)]; vec4 w = m * vec4(position + normal * uTebal, 1.0); vW = w.xyz; vC = aC; vS = aS; vT = aT; vec4 v = viewMatrix * w; vP = v.xyz; vN = normalize((viewMatrix * m * vec4(normal, 0.0)).xyz); gl_Position = projectionMatrix * v; }`;
  const FS_LED = `uniform float uW, uIsi, uSuara, uRobot, uRuang, uRiak, uSelubung; uniform vec3 uAsal; varying vec3 vC, vW, vN, vP; varying float vS, vT; ${KABUR}
    void main(){
      vec3 c; float k;
      if (vT >= 0.0) {                                                      // badan robot: tenaga naik dari kaki ke kepala
        float naik = pow(0.5 + 0.5 * cos(vT * 7.0 - uW * (1.6 + 5.0 * uIsi)), 6.0), butir = 0.88 + 0.12 * cos(vS * 420.0);
        k = (0.44 + 0.40 * naik + 0.75 * uSuara) * uRobot * butir; c = mix(vC, mix(spektrum(uIsi - 0.16 * (1.0 - vT)), vec3(1.0), 0.18), smoothstep(0.0, 0.12, uIsi)); k *= 1.0 + 1.1 * uIsi;
      } else {                                                              // perabot: menunggu, lalu riak dari dudukan baterai
        float d = distance(vW, uAsal), lalu = smoothstep(0.0, 0.25, uRiak * 3.4 - d), muka = exp(-pow((uRiak * 3.4 - d) / 0.42, 2.0)) * step(0.0001, uRiak), jalan = pow(0.5 + 0.5 * cos(vS * 2.2 - uW * 1.3), 10.0);
        k = uRuang * (0.62 + 0.45 * jalan) + lalu * step(0.0001, uRiak) * 0.16 + muka * 1.5; c = mix(vC, mix(spektrum(1.0 - d * 0.20), vec3(1.0), 0.15), min(1.0, muka * 1.2));
      }
      if (uSelubung > 0.5) { float f = max(0.0, dot(normalize(vN), normalize(-vP))); gl_FragColor = vec4(c * k * pow(f, 3.0) * 0.34, 1.0); }
      else gl_FragColor = vec4(mix(c, vec3(1.0), 0.28 * min(1.0, k)) * k * 1.5, 1.0);
      #include <tonemapping_fragment>
      #include <encodings_fragment>
    }`;
  function jalinan() {
    const A = { position: [], normal: [], aB: [], aS: [], aT: [], aC: [] }, I = [];
    // P = titik-titik [x,y,z] di ruang bagiannya. tutup = melingkar
    function garis(P, o) {
      const n = P.length, tutup = !!o.tutup, K = 6, r = o.r || 0.007, V = P.map((p) => new THREE.Vector3(...p)), T = V.map((_, i) => V[tutup ? (i + 1) % n : min(n - 1, i + 1)].clone().sub(V[tutup ? (i + n - 1) % n : max(0, i - 1)]).normalize()), c = LIN(o.warna), dasar = A.position.length / 3; let s = 0, N = new THREE.Vector3(0, 0, 1); if (abs(T[0].z) > 0.9) N.set(0, 1, 0);
      const M = tutup ? n + 1 : n; for (let j = 0; j < M; j++) { const i = j % n, t = T[i]; if (j) s += V[i].distanceTo(V[(j - 1) % n]); N.addScaledVector(t, -N.dot(t)).normalize(); const Bn = new THREE.Vector3().crossVectors(t, N), ujung = tutup ? 1 : klem(min(j, M - 1 - j) / 1.5 + 0.25);
        for (let k = 0; k < K; k++) { const a = k / K * TAU, d = N.clone().multiplyScalar(cos(a)).addScaledVector(Bn, sin(a)); A.position.push(V[i].x + d.x * r * ujung, V[i].y + d.y * r * ujung, V[i].z + d.z * r * ujung); A.normal.push(d.x, d.y, d.z); A.aB.push(o.bagian || 0); A.aS.push(s); A.aT.push(o.badan === undefined ? -1 : o.badan); A.aC.push(...c); } }
      for (let j = 0; j < M - 1; j++) for (let k = 0; k < K; k++) { const a = dasar + j * K + k, b = dasar + j * K + (k + 1) % K; I.push(a, b, a + K, b, b + K, a + K); }
    }
    return { garis, jadi() { const g = new THREE.BufferGeometry(), U = { position: 3, normal: 3, aB: 1, aS: 1, aT: 1, aC: 3 }; for (const k in U) g.setAttribute(k, new THREE.Float32BufferAttribute(A[k], U[k])); g.setIndex(I); return g; } };
  }
  // lingkar yang menempel di badan: sinar ditembakkan dari luar ke sumbu, lalu jaraknya dihaluskan
  function lilit(grup, jala, o) {
    grup.updateWorldMatrix(true, true); const R = new THREE.Raycaster(), n = o.n || 56, a0 = o.dari === undefined ? 0 : o.dari, a1 = o.sampai === undefined ? TAU : o.sampai, penuh = a1 - a0 > TAU - 1e-3, D = [], p = new THREE.Vector3(), q = new THREE.Vector3(), [cx, cy, cz] = o.pusat;
    for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / (penuh ? n : n - 1); p.set(cx + sin(a) * 2, cy, cz + cos(a) * 2); q.set(cx, cy, cz); grup.localToWorld(p); grup.localToWorld(q); R.set(p, q.clone().sub(p).normalize()); const H = R.intersectObjects(jala, false); D.push([a, H.length ? hypot(...grup.worldToLocal(H[0].point.clone()).sub(new THREE.Vector3(cx, cy, cz)).toArray()) : 0]); }
    for (let i = 0; i < n; i++) if (!D[i][1]) { let d = 1; while (d < n && !(D[(i + d) % n][1] || D[(i - d + n) % n][1])) d++; D[i][1] = D[(i + d) % n][1] || D[(i - d + n) % n][1] || 0.1; }
    for (let k = 0; k < 3; k++) { const E = D.map((x) => x[1]); for (let i = 0; i < n; i++) { const a = penuh ? E[(i + n - 1) % n] : E[max(0, i - 1)], b = penuh ? E[(i + 1) % n] : E[min(n - 1, i + 1)]; D[i][1] = max(E[i], (a + E[i] * 2 + b) / 4); } }
    return D.map(([a, r]) => [cx + sin(a) * (r + 0.006), cy + (o.gelombang ? o.gelombang(a) : 0), cz + cos(a) * (r + 0.006)]);
  }
  // tepi kaca wajah: titik terjauh di tiap arah
  function tepi(jala, grup, n = 72, kecil = 1) {
    const P = jala.geometry.attributes.position, v = new THREE.Vector3(), M = new THREE.Matrix4(); grup.updateWorldMatrix(true, true); M.copy(grup.matrixWorld).invert().multiply(jala.matrixWorld); jala.geometry.computeBoundingBox(); const c = jala.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(M), s = jala.geometry.boundingBox.getSize(new THREE.Vector3()), B = Array(n).fill(null);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); const x = (v.x - c.x) / s.x, y = (v.y - c.y) / s.y, k = floor(((Math.atan2(y, x) / TAU) % 1 + 1) % 1 * n), r = hypot(x, y); if (!B[k] || r > B[k][0]) B[k] = [r, v.x, v.y, v.z]; }
    const L = B.filter(Boolean).map((b) => [c.x + (b[1] - c.x) * kecil, c.y + (b[2] - c.y) * kecil, b[3]]), m = L.length; for (let k = 0; k < 2; k++) { const E = L.map((x) => x.slice()); L.forEach((x, i) => { for (let j = 0; j < 3; j++) x[j] = (E[(i + m - 1) % m][j] + 2 * E[i][j] + E[(i + 1) % m][j]) / 4; }); } return L;
  }

  // ---------- listrik: jalan berliku yang bercabang, selalu menghadap kamera ----------
  const VS_PETIR = `attribute vec3 aArah; attribute vec2 aSisi; varying float vV, vK; uniform float uTebal; void main(){ vec4 v = viewMatrix * vec4(position, 1.0); vec3 d = (viewMatrix * vec4(aArah, 0.0)).xyz; vec2 n = normalize(vec2(-d.y, d.x) + 1e-5); v.xy += n * aSisi.x * uTebal * (0.35 + 0.65 * aSisi.y); vV = aSisi.x; vK = aSisi.y; gl_Position = projectionMatrix * v; }`;
  const FS_PETIR = `uniform vec3 uC; uniform float uK; varying float vV, vK; void main(){ float d = vV * vV, inti = exp(-d * 90.0), sinar = exp(-d * 7.0) * (1.0 - d); gl_FragColor = vec4((mix(uC, vec3(1.0), 0.75) * inti * 1.5 + uC * sinar * 0.75) * uK * vK, 1.0);
      #include <encodings_fragment>
    }`;
  const RUAS = 30, CABANG = 6, RC = 9, TITIK = RUAS + 1 + CABANG * (RC + 1);
  function petir(banyak) {
    const n = banyak * TITIK, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 6), ar = new Float32Array(n * 6), si = new Float32Array(n * 4), I = []; let o = 0;
    for (let b = 0; b < banyak; b++) { const ruas = (m) => { for (let i = 0; i < m; i++) { const a = (o + i) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } o += m + 1; }; ruas(RUAS); for (let c = 0; c < CABANG; c++) ruas(RC); }
    [['position', pos, 3], ['aArah', ar, 3], ['aSisi', si, 2]].forEach(([k, a, s]) => g.setAttribute(k, new THREE.BufferAttribute(a, s).setUsage(THREE.DynamicDrawUsage))); g.setIndex(I);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: VS_PETIR, fragmentShader: FS_PETIR, uniforms: { uC: { value: new THREE.Color() }, uK: { value: 1 }, uTebal: { value: 0.085 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false })); m.frustumCulled = false; m.visible = false; m.userData.tanpaBayangan = true;
    // bentuk pada satu ketukan: perpindahan titik tengah, besar lalu makin kecil
    const bentuk = (n2, bibit) => { const d = new Float32Array((n2 + 1) * 2); let L = n2, kuat = 1; const isi = [[0, n2]]; while (isi.length) { const [a, b] = isi.shift(); if (b - a < 2) continue; const c = (a + b) >> 1, s = (b - a) / n2; for (let k = 0; k < 2; k++) d[c * 2 + k] = (d[a * 2 + k] + d[b * 2 + k]) / 2 + (acak(bibit + c * 7.3 + k * 31) - 0.5) * pow(s, 0.85); isi.push([a, c], [c, b]); } void L; void kuat; return d; };
    const A = new THREE.Vector3(), Bq = new THREE.Vector3(), U = new THREE.Vector3(), W = new THREE.Vector3();
    // D = [{ dari, ke, naik, besar }], t, maju 0..1 (ujung yang sudah sampai), jalannya berganti halus tiap 0,11 detik
    function atur(D, t, maju, c, k) {
      m.visible = k > 0.01; if (!m.visible) return; m.material.uniforms.uC.value.setRGB(...c); m.material.uniforms.uK.value = k; let o2 = 0; const f = t / 0.11, i0 = floor(f), u = halus(f - i0);
      const tulis = (P, tebal) => { const q = P.length; for (let i = 0; i < q; i++) { const a = P[max(0, i - 1)], b = P[min(q - 1, i + 1)], w = tebal(i / (q - 1)); for (let s = 0; s < 2; s++) { const j = (o2 + i) * 2 + s; pos[j * 3] = P[i][0]; pos[j * 3 + 1] = P[i][1]; pos[j * 3 + 2] = P[i][2]; ar[j * 3] = b[0] - a[0]; ar[j * 3 + 1] = b[1] - a[1]; ar[j * 3 + 2] = b[2] - a[2]; si[j * 2] = s ? 1 : -1; si[j * 2 + 1] = w; } } o2 += q; };
      D.forEach((d, bi) => {
        A.copy(d.dari); Bq.copy(d.ke); const jauh = A.distanceTo(Bq); U.subVectors(Bq, A).normalize(); W.set(0, 0, 1).cross(U).normalize(); const Z = new THREE.Vector3().crossVectors(U, W), a = bentuk(RUAS, bi * 91 + i0 * 13.7), b = bentuk(RUAS, bi * 91 + (i0 + 1) * 13.7), P = [];
        for (let i = 0; i <= RUAS; i++) { const v = i / RUAS, e = [0, 1].map((q) => (a[i * 2 + q] * (1 - u) + b[i * 2 + q] * u) * jauh * d.besar), l = d.naik * 4 * v * (1 - v); P.push([A.x + (Bq.x - A.x) * v + W.x * e[0] + Z.x * e[1], A.y + (Bq.y - A.y) * v + W.y * e[0] + Z.y * e[1] + l, A.z + (Bq.z - A.z) * v + W.z * e[0] + Z.z * e[1]]); }
        tulis(P, (v) => klem((maju - v) * 9 + 0.0) * (0.75 + 0.25 * sin(v * 9 - t * 14)));
        for (let c2 = 0; c2 < CABANG; c2++) { const at = floor((0.10 + 0.78 * (c2 + 0.5 * acak(bi + c2)) / CABANG) * RUAS), p = P[at], r = acak(bi * 17 + c2 * 5 + 3), sd = c2 % 2 ? 1 : -1, pj = jauh * (0.10 + 0.12 * r), ba = bentuk(RC, c2 * 41 + bi * 7 + i0 * 5.1), bb = bentuk(RC, c2 * 41 + bi * 7 + (i0 + 1) * 5.1), Q = []; for (let i = 0; i <= RC; i++) { const v = i / RC, e = (ba[i * 2] * (1 - u) + bb[i * 2] * u) * pj * 0.9, e2 = (ba[i * 2 + 1] * (1 - u) + bb[i * 2 + 1] * u) * pj; Q.push([p[0] + (U.x * 0.75 + W.x * sd * 0.66) * pj * v + W.x * e + Z.x * e2, p[1] + (U.y * 0.75 + W.y * sd * 0.66) * pj * v + W.y * e, p[2] + (U.z * 0.75 + W.z * sd * 0.66) * pj * v + Z.z * e2]); } const hidup = klem((maju - at / RUAS) * 9); tulis(Q, (v) => hidup * 0.62 * (1 - v)); }
      });
      for (const k2 of ['position', 'aArah', 'aSisi']) g.attributes[k2].needsUpdate = true;
    }
    return { jala: m, atur };
  }

  // ---------- butir cahaya: kemenangan, dan debu di cahaya jendela. Letaknya dihitung di kode gambar ----------
  function butir(n) {
    const g = new THREE.BufferGeometry(), a = new Float32Array(n * 16), u = new Float32Array(n * 8), I = []; for (let i = 0; i < n; i++) { for (let q = 0; q < 4; q++) { for (let k = 0; k < 4; k++) a[i * 16 + q * 4 + k] = acak(i * 5.48 + k * 1.37 + 5); u[i * 8 + q * 2] = q & 1 ? 1 : -1; u[i * 8 + q * 2 + 1] = q & 2 ? 1 : -1; } const o = i * 4; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 12), 3)); g.setAttribute('aR', new THREE.BufferAttribute(a, 4)); g.setAttribute('aU', new THREE.BufferAttribute(u, 2)); g.setIndex(I);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, uniforms: { uUmur: { value: -1 }, uAsal: { value: new THREE.Vector3() } },
      vertexShader: `attribute vec4 aR; attribute vec2 aU; uniform float uUmur; uniform vec3 uAsal; varying vec2 vQ; varying float vA, vK, vP; void main(){ float a = uUmur - aR.y * 0.5, h = 0.9 + 1.5 * aR.z; vec3 p = uAsal + vec3((aR.x - 0.5) * 3.2 * (1.0 - exp(-a * 1.4)) + 0.05 * sin(a * 4.0 + aR.w * 40.0), h * a - 0.80 * a * a, (aR.w - 0.5) * 1.5 * a * 0.6); vQ = aU; vec4 v = viewMatrix * vec4(p, 1.0); v.xy += aU * (0.020 + 0.026 * aR.w); gl_Position = projectionMatrix * v; vA = a < 0.0 || p.y < 0.03 ? 0.0 : smoothstep(0.0, 0.12, a) * (1.0 - smoothstep(2.6, 3.8, a)); vK = aR.x; vP = a * 3.0 + aR.w * 6.0; if (vA <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      // segi enam kecil bercahaya: tepi terang, tengah putih, berputar pelan
      fragmentShader: `varying vec2 vQ; varying float vA, vK, vP; ${KABUR} void main(){ vec2 q = vQ; float c = cos(vP), s = sin(vP); q = mat2(c, s, -s, c) * q; q.x /= max(0.3, abs(cos(vP * 0.7))); q = abs(q); float d = max(q.x * 0.866 + q.y * 0.5, q.y); if (d > 0.98) discard; vec3 w = mix(spektrum(vK), vec3(1.0), 0.12 + 0.75 * smoothstep(0.42, 0.10, d)); gl_FragColor = vec4(w, vA * (d < 0.62 ? 1.0 : 1.0 - (d - 0.62) / 0.36)); }` })); m.frustumCulled = false; m.visible = false; return m;
  }
  // cahaya jendela: pita-pita lembut yang jatuh miring, dengan debu yang melayang di dalamnya
  function jendela(dari, ke, lebar) {
    const g = new THREE.BufferGeometry(), A = new THREE.Vector3(...dari), B = new THREE.Vector3(...ke), d = B.clone().sub(A), P = [], U = [], I = []; for (let k = 0; k < 3; k++) { const a = (k / 3) * PI + 0.25, s = new THREE.Vector3(cos(a), sin(a) * 0.9, sin(a) * 0.2), o = P.length / 3; [[0, -1, 0.8], [0, 1, 0.8], [1, -1, 1.5], [1, 1, 1.5]].forEach(([v, u, l]) => { const p = A.clone().addScaledVector(d, v).addScaledVector(s, u * lebar * l); P.push(p.x, p.y, p.z); U.push(u, v); }); I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uW: { value: 0 }, uK: { value: 1 } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vU; uniform float uW, uK; void main(){ float x = vU.x, pita = 0.62 + 0.20 * sin(x * 13.0 + uW * 0.23) + 0.18 * sin(x * 29.0 - uW * 0.31 + 1.7), a = exp(-x * x * 3.2) * (1.0 - x * x) * smoothstep(0.0, 0.10, vU.y) * pow(1.0 - vU.y, 1.3); gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * a * pita * uK * 0.15, 1.0); }' })); m.frustumCulled = false; return m;
  }

  // ---------- pemasangan di film ----------
  function bangun(s, alat) {
    const T = THREE, k = s.sparky, J = k.sendi, G = jalinan(), jala = (g) => g.children.filter((c) => c.isMesh && c.name !== 'IH_EKSPRESI'), CYAN = '#58d3ff', AQUA = '#54e3d2', LEMBAYUNG = '#9a8cff', MINT = '#7af0b0';
    s.root.updateMatrixWorld(true); const bagian = [s.root, k.head, J.dada, J.kiri.telapak, J.kanan.telapak, J.A.sepatu, J.B.sepatu, s.table];
    // Sparky
    const kaca = k.head.children.find((c) => c.isMesh && c.material && c.material.color && c.geometry.attributes.position.count > 20 && (c.geometry.computeBoundingBox(), c.geometry.boundingBox.min.z > 0.2) && c.name !== 'IH_EKSPRESI');
    if (kaca) G.garis(tepi(kaca, k.head, 80, 1.0).map(([x, y, z]) => [x, y, z + 0.016]), { tutup: 1, r: 0.0055, bagian: 1, badan: 0.86, warna: CYAN });
    [[0.10, 0.42], [0.30, 0.52]].forEach(([y, b]) => G.garis(lilit(J.dada, jala(J.dada), { pusat: [0, y, 0], dari: -1.9, sampai: 1.9, n: 54, gelombang: (a) => -0.035 * cos(a) }), { r: 0.0055, bagian: 2, badan: b, warna: CYAN }));
    { const P = []; for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; P.push([0.118 * cos(a), 0.465 + 0.118 * sin(a), 0]); } const R = new T.Raycaster(), v = new T.Vector3(), q = new T.Vector3(), L = jala(J.dada); P.forEach((p) => { v.set(p[0], p[1], 2); q.set(p[0], p[1], 0); J.dada.localToWorld(v); J.dada.localToWorld(q); R.set(v, q.sub(v).normalize()); const h = R.intersectObjects(L, false)[0]; p[2] = h ? J.dada.worldToLocal(h.point.clone()).z + 0.008 : 0.42; }); G.garis(P, { tutup: 1, r: 0.0055, bagian: 2, badan: 0.62, warna: CYAN }); }
    [[3, J.kiri.telapak, -1], [4, J.kanan.telapak, 1]].forEach(([b, g, sd]) => G.garis(lilit(g, jala(g), { pusat: [sd * 0.08, -0.375, 0.12], n: 26 }), { tutup: 1, r: 0.006, bagian: b, badan: 0.45, warna: CYAN }));
    [[5, J.A.sepatu, -1], [6, J.B.sepatu, 1]].forEach(([b, g, sd]) => { const q = g.children[0] && !g.children[0].isMesh ? g.children[0] : g, L = []; q.traverse((c) => { if (c.isMesh) L.push(c); }); const bb = new T.Box3(), M = new T.Matrix4().copy(g.matrixWorld).invert(); L.forEach((c) => { c.geometry.computeBoundingBox(); bb.union(c.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(M, c.matrixWorld))); }); const c = bb.getCenter(new T.Vector3()); void sd; G.garis(lilit(g, L, { pusat: [c.x, bb.min.y + (bb.max.y - bb.min.y) * 0.24, c.z], n: 36 }), { tutup: 1, r: 0.0065, bagian: b, badan: 0.04, warna: CYAN }); });
    // perabot: tepi rak, jendela, kulkas, meja, tikar, dan rel dinding. Lubang di dinding tidak diberi garis
    const lurus = (x0, x1, y, z, w, n = 14) => G.garis(Array.from({ length: n }, (_, i) => [x0 + (x1 - x0) * i / (n - 1), y, z]), { r: 0.0075, warna: w }), lingkar = (f, w, b = 0, r = 0.0075, n = 64) => G.garis(Array.from({ length: n }, (_, i) => f(i / n * TAU)), { tutup: 1, r, bagian: b, warna: w });
    lurus(0.74, 1.90, 1.590, -1.912, AQUA); [2.17, 2.53].forEach((y) => lurus(-3.50, -2.42, y, -1.930, LEMBAYUNG)); lurus(0.28, 1.62, 2.056, -1.972, MINT);
    lingkar((a) => [0.95 + 0.498 * cos(a), 2.8 + 0.498 * sin(a), -2.20], AQUA); lingkar((a) => [-0.98 + sin(a) * 1.085 * 0.62, 0.155, -0.80 + cos(a) * 1.085 * 0.46], AQUA); lingkar((a) => [-0.98 + sin(a) * 0.935 * 0.62, 1.868, -0.80 + cos(a) * 0.935 * 0.46], AQUA);
    lingkar((a) => [0.545 * sin(a), 0.648, 0.545 * cos(a)], MINT, 7); lingkar((a) => [-0.15 + 1.108 * sin(a), 0.020, 0.18 + 1.108 * cos(a)], AQUA, 0, 0.007, 80);
    const U = { uM: { value: bagian.map(() => new T.Matrix4()) }, uW: { value: 0 }, uIsi: { value: 0 }, uSuara: { value: 0 }, uRobot: { value: 1 }, uRuang: { value: 1 }, uRiak: { value: 0 }, uAsal: { value: s.socket.clone() } }, geo = G.jadi();
    const bahan = (selubung, o) => new T.ShaderMaterial(Object.assign({ vertexShader: VS_LED, fragmentShader: FS_LED, uniforms: Object.assign({}, U, { uTebal: { value: selubung ? 0.026 : 0 }, uSelubung: { value: selubung } }) }, o));
    const inti = new T.Mesh(geo, bahan(0, { transparent: true })), sinar = new T.Mesh(geo, bahan(1, { transparent: true, depthWrite: false, blending: T.AdditiveBlending })); [inti, sinar].forEach((m) => { m.frustumCulled = false; m.userData.tanpaBayangan = true; s.root.add(m); });
    // listrik dari dua tanduk, butir kemenangan, cahaya jendela, dan kolam cahaya di lantai dan dinding
    const kilat = petir(2), menang = butir(90), sorot = jendela([0.95, 2.78, -2.1], [-0.35, 0.05, 0.75], 0.42); s.root.add(kilat.jala, menang, sorot);
    const kolam = () => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: alat.glowTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); m.userData.tanpaBayangan = true; s.root.add(m); return m; }, lantai = kolam(), dinding = kolam(); lantai.rotation.x = -PI / 2; dinding.position.set(s.socket.x, s.socket.y + 0.25, -2.16);
    const DIAM = LIN('#ffb703'), EMAS = LIN('#ffcf3f'), mulai = new T.Vector3(), tuju = [0, 1].map(() => [new T.Vector3(), new T.Vector3()]);
    function atur(t, o) {
      const B = o.B, isi = klem(o.isi), c = warna(isi), riak = t > B.cling ? t - B.cling : 0, suara = klem(o.suara || 0), habis = t > B.cling - 0.02 ? 1 - halus((t - B.cling) / 0.7) : 1;
      bagian.forEach((g, i) => { if (i) { g.updateWorldMatrix(true, false); U.uM.value[i].copy(g.matrixWorld); } });
      U.uW.value = t; U.uIsi.value = isi * habis; U.uSuara.value = suara; U.uRobot.value = o.robot === undefined ? 1 : o.robot; U.uRuang.value = o.nyala; U.uRiak.value = o.diam ? 0 : riak;
      // tanduk dan cincin dudukan memakai warna tenaga yang sama
      const e = isi * habis, campur = (m, kuat) => { m.emissive.setRGB(...DIAM.map((x, i) => x + (c[i] - x) * halus(e * 4))); void kuat; }; campur(k.hornMat); campur(s.socketRing.material); k.hornMat.color.setRGB(...EMAS.map((x, i) => x + (c[i] * 0.9 - x) * halus(e * 4)));
      const ada = e > 0.03 && o.tanduk > 0.6; if (ada) { const p = [alat.diKepala(k.head, -0.57, 0.76, 0.16), alat.diKepala(k.head, 0.57, 0.76, 0.16)]; p.forEach((q, i) => { tuju[i][0].copy(q); tuju[i][1].copy(s.socket); tuju[i][1].y += 0.06; }); mulai.copy(p[0]); }
      kilat.atur(ada ? tuju.map(([a, b], i) => ({ dari: a, ke: b, naik: 0.02 + i * 0.10, besar: 0.17 })) : [], t, ada ? klem((t - B.charge - 0.25) / 0.55) * 1.2 : 0, c, ada ? 0.35 + 0.85 * e : 0);
      const g = k.rig.root.position; lantai.visible = dinding.visible = e > 0.02; lantai.position.set(g.x, 0.045, g.z + 0.05); lantai.scale.setScalar(1.9 + 0.7 * e + 0.05 * sin(t * 9)); lantai.material.color.setRGB(...c.map((x) => x * 0.55 * e)); dinding.scale.setScalar(1.5 + 1.1 * e + 0.06 * sin(t * 11)); dinding.material.color.setRGB(...c.map((x) => x * 0.62 * e));
      const u = t - B.win - 0.2; menang.visible = !o.diam && u > 0 && u < 4.3; menang.material.uniforms.uUmur.value = u; menang.material.uniforms.uAsal.value.set(0.1, 1.45, -0.55);
      sorot.material.uniforms.uW.value = t; sorot.material.uniforms.uK.value = 0.85 + 0.15 * sin(t * 0.4);
    }
    return { atur };
  }

  // ruangan meredup sedikit saat listrik padam, lebih redup saat tenaga dikumpulkan, lalu terang lagi. Ini yang membuat cahaya energinya terbaca
  const redup = (t, B) => { const kumpul = halus((t - B.charge + 0.3) / 1.2), padam = halus((t - B.off) / 0.5) * 0.10; return t > B.cling ? 1 + 0.10 * exp(-(t - B.cling) * 3) - 0.62 * (1 - halus((t - B.cling) / 0.18)) : 1 - padam - (0.62 - padam) * kumpul; };

  IH.energi = { redup, warna, gelombang, garis: jalinan, lilit, petir, butir, jendela, bangun };
})();
