// =========================================================================
// GABUNG (v13.6.0): dua robot terurai seperti isi jam, lalu part aslinya menyatu menjadi satu makhluk.
//   1. Panen  : kedua robot dibangun seperti biasa, lalu dilepas: kepala, badan, lengan, kaki, sayap. Tidak ada part pengganti.
//   2. Jam    : semua part duduk di dua cincin yang berdetak. Tiga roda gigi di belakangnya ikut berputar per detak.
//   3. Pola   : lima siluet dinosaurus dan empat bentuk bebas. Dipilih sendiri atau lahir dari nomor benih, lalu diperiksa sebelum tampil.
//               Sayap bisa menjadi lempeng punggung atau kerah, leher dan ekornya ruas mekanis yang keluar dari dalam badan.
//   4. Rangka : tiang, piston, dan cincin kunci baru tumbuh di antara part, jadi tiap pertemuan punya sambungan.
// IH.gabung.buat() tidak memakai layar: hasilnya { root, pose(T), resep, kotak, buang }. Pose adalah fungsi murni dari T, jadi siap dipakai film.
// Berkas ini baru diunduh saat dibuka.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH, PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max } = Math, { el, btn } = IH.ui, { campur, acuan, titik, piston, batang } = IH.mesin;
  const V3 = THREE.Vector3, vv = (a) => new V3(a[0], a[1], a[2]), klem = (x) => max(0, min(1, x));
  const S01 = (a, b, t) => { const x = klem((t - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); };
  const pegas = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.5 * x) * cos(x * 11) * (1 - x));   // mendarat dengan sedikit pantulan
  const acakDari = (n) => { let s = (n * 2654435761 >>> 0) || 1; const f = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; for (let i = 0; i < 6; i++) f(); return f; };
  const D = 13, BUKA = 1.3, JAM = 4.7, RAKIT = 6.7, KUNCI = 10.9;   // detik
  const DINO = ['tirano', 'brakio', 'stego', 'trisera', 'ptera'], POLA = DINO.concat(['penunggang', 'menara', 'perangkak', 'peluncur']), UDARA = ['ptera', 'peluncur'];
  const NAMA = { tirano: 'Tiranosaurus', brakio: 'Brakiosaurus', stego: 'Stegosaurus', trisera: 'Triseratops', ptera: 'Pteranodon', penunggang: 'Penunggang', menara: 'Menara', perangkak: 'Perangkak', peluncur: 'Peluncur' };
  const KATA = { tirano: 'kepala besar, lengan kecil, dan ekor penyeimbang', brakio: 'leher panjang yang tinggi dan kaki seperti tiang', stego: 'lempeng berdiri di sepanjang punggung', trisera: 'tiga tanduk tumpul dan kerah lebar', ptera: 'sayap lebar dan jambul di kepala',  penunggang: 'satu badan berjalan, satu badan berdiri di punggungnya', menara: 'kedua badan bertumpuk di atas kaki panjang', perangkak: 'memanjang dan rendah, kaki menapak lebar', peluncur: 'melayang, semua sayapnya terbuka' };
  const hp = () => window.innerWidth < 768;

  // ---------- 1. panen ----------
  // Meringankan gambar: semua jala diam di dalam satu kelompok dijahit menjadi satu, walaupun bahannya berbeda. Warna, kasar, logam, dan pijar tiap bahan dicatat di titiknya
  // (data, bukan kode), jadi satu bahan palet menggambar semuanya. Roda yang berputar, kaca, dan bahan bertekstur tetap sendiri. Bentuk dan warnanya tidak berubah.
  const PIJAR = 8, dicat = (q) => { q.onBeforeCompile = (h) => {
    h.vertexShader = 'attribute vec4 aWarna, aPijar; varying vec4 vWarna, vPijar;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWarna = aWarna; vPijar = aPijar;');
    h.fragmentShader = 'varying vec4 vWarna, vPijar;\n' + h.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vWarna.rgb;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= vWarna.a;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= vPijar.a;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += vPijar.rgb * ${PIJAR.toFixed(1)};`);
  }; q.customProgramCacheKey = () => 'ih-palet'; return q; };
  const PETA = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'bumpMap', 'alphaMap', 'envMap', 'aoMap', 'lightMap', 'displacementMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'transmissionMap'];
  function kunciPalet(m) {   // kosong = bahan ini tidak bisa masuk palet
    if (!m || Array.isArray(m) || m.transparent || !m.isMeshStandardMaterial || m.vertexColors || m.flatShading || m.wireframe || m.alphaTest || !m.visible || m.transmission || m.sheen || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile || PETA.some((k) => m[k])) return '';
    const c = m.color, e = m.emissive, n = m.emissiveIntensity; if (max(c.r, c.g, c.b) > 1 || max(e.r, e.g, e.b) * n > PIJAR) return '';
    return [m.type, m.side, m.envMapIntensity, m.toneMapped, m.fog, m.depthTest, m.depthWrite, m.clearcoat || 0, m.clearcoat ? m.clearcoatRoughness : 0, m.isMeshPhysicalMaterial ? m.reflectivity : 0].join('|');
  }
  function padatkan(g, putar, palet) {
    const Nm = new THREE.Matrix3(), L = new Map();
    const jalan = (o, induk) => { if ((putar && putar.has(o)) || !o.visible) return; const q = o.geometry; let M = induk; if (o !== g) { o.updateMatrix(); M = induk.clone().multiply(o.matrix); }   // letak dihitung terhadap g saja, jadi tidak bergantung pose
      if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && q.attributes.position && q.attributes.normal && !q.attributes.position.isInterleavedBufferAttribute && !q.morphAttributes.position && !q.groups.length && q.drawRange.count === Infinity && o.onBeforeRender === THREE.Object3D.prototype.onBeforeRender) { const b = kunciPalet(o.material), k = b && b + '#' + o.renderOrder; if (k) { if (!L.has(k)) L.set(k, []); L.get(k).push([o, M]); } }
      o.children.forEach((c) => jalan(c, M)); };
    jalan(g, new THREE.Matrix4());
    L.forEach((daftar, k) => {
      if (daftar.length < 2) return; let nv = 0, ni = 0; daftar.forEach(([o]) => { const q = o.geometry, c = q.attributes.position.count; nv += c; ni += q.index ? q.index.count : c; });
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), W = new Uint16Array(nv * 4), E = new Uint16Array(nv * 4), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v = 0, w = 0;
      daftar.forEach(([o, M]) => {
        const q = o.geometry, a = q.attributes.position.array, b = q.attributes.normal.array, c = q.attributes.position.count, m = o.material, e = M.elements, f = Nm.getNormalMatrix(M).elements, U = (x) => Math.round(klem(x) * 65535), n = m.emissiveIntensity / PIJAR, cw = [U(m.color.r), U(m.color.g), U(m.color.b), U(m.roughness)], ce = [U(m.emissive.r * n), U(m.emissive.g * n), U(m.emissive.b * n), U(m.metalness)];
        for (let i = 0; i < c; i++) { const r = i * 3, t = (v + i) * 3, x = a[r], y = a[r + 1], z = a[r + 2], X = b[r], Y = b[r + 1], Z = b[r + 2]; P[t] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[t + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[t + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
          const A1 = f[0] * X + f[3] * Y + f[6] * Z, B1 = f[1] * X + f[4] * Y + f[7] * Z, C1 = f[2] * X + f[5] * Y + f[8] * Z, l = Math.sqrt(A1 * A1 + B1 * B1 + C1 * C1) || 1; N[t] = A1 / l; N[t + 1] = B1 / l; N[t + 2] = C1 / l; W.set(cw, (v + i) * 4); E.set(ce, (v + i) * 4); }
        const ix = q.index && q.index.array, mm = ix ? ix.length : c, balikSisi = M.determinant() < 0; for (let i = 0; i < mm; i += 3) { const x = ix ? ix[i] : i, y = ix ? ix[i + 1] : i + 1, z = ix ? ix[i + 2] : i + 2; I[w++] = v + x; I[w++] = v + (balikSisi ? z : y); I[w++] = v + (balikSisi ? y : z); } v += c;
      });
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.BufferAttribute(N, 3)); q.setAttribute('aWarna', new THREE.BufferAttribute(W, 4, true)); q.setAttribute('aPijar', new THREE.BufferAttribute(E, 4, true)); q.setIndex(new THREE.BufferAttribute(I, 1));
      const k2 = k.slice(0, k.lastIndexOf('#')); if (!palet.has(k2)) { const a = daftar[0][0].material, b = { color: 0xffffff, roughness: 1, metalness: 1, side: a.side, envMapIntensity: a.envMapIntensity, toneMapped: a.toneMapped, fog: a.fog, depthTest: a.depthTest, depthWrite: a.depthWrite }; palet.set(k2, dicat(a.isMeshPhysicalMaterial ? new THREE.MeshPhysicalMaterial(Object.assign(b, { clearcoat: a.clearcoat, clearcoatRoughness: a.clearcoatRoughness, reflectivity: a.reflectivity })) : new THREE.MeshStandardMaterial(b))); }
      const baru = new THREE.Mesh(q, palet.get(k2)); baru.renderOrder = daftar[0][0].renderOrder; g.add(baru);
      daftar.forEach(([o]) => { o.geometry.dispose(); if (o.children.length) { const k = new THREE.Group(); k.name = o.name; k.position.copy(o.position); k.quaternion.copy(o.quaternion); k.scale.copy(o.scale); k.visible = o.visible; o.parent.add(k); o.children.slice().forEach((c) => k.add(c)); } o.parent.remove(o); });
    });
  }
  function ambil(d, f, v) {
    const opsi = currentVariant, lama = ihBuild, ringan = ihRingan, bayang = isSilhouette; let R;
    currentVariant = v; ihRingan = hp(); isSilhouette = false;
    try { R = buildCharacterInstance(DOORS[d], f, 0, null); } finally { currentVariant = opsi; ihBuild = lama; ihRingan = ringan; isSilhouette = bayang; }
    R.root.updateMatrixWorld(true);
    const akar = R.body.children.length === 1 ? R.body.children[0] : R.body, L = R.arms.map((a) => a.mesh), W = R.wings.map((a) => a.mesh), K = [], lain = [], p = new V3(); let H = null;
    akar.children.slice().forEach((c) => { if (c.name === 'IH_HD') H = c; else if (c.name === 'IH_LEG') K.push(c); else if (!L.includes(c) && !W.includes(c)) lain.push(c); });
    const titikDari = (o, st) => { const t = []; o.traverse((m) => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const a = m.geometry.attributes.position, n = max(1, Math.floor(a.count / (st || 400))); for (let i = 0; i < a.count; i += n) t.push(p.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).toArray()); }); return t; };
    // batas badan: 4% titik terluar tidak dihitung, supaya antena dan hiasan tidak mengubah ukurannya
    const batas = (T, q) => { const n = T.length - 1, k = [0, 1, 2].map((i) => { const a = new Float64Array(n + 1); for (let j = 0; j <= n; j++) a[j] = T[j][i]; return a.sort(); }); return n < 0 ? null : { min: k.map((a) => a[Math.floor(n * q)]), max: k.map((a) => a[Math.floor(n * (1 - q))]) }; };
    const inti = lain.filter((c) => !(c.userData && (c.userData.isAura || c.userData.isGroundShadow)) && !c.isSprite), pusatnya = inti.filter((c) => abs(c.position.x) < 0.02), B = batas([].concat(...(pusatnya.length ? pusatnya : inti).map((c) => titikDari(c))), 0.04);
    const c = B.min.map((x, i) => (x + B.max[i]) / 2), s = B.max.map((x, i) => x - B.min[i]), root = new THREE.Group(), bagian = [];
    const lepas = (jenis, L2, pusat) => {
      const g = new THREE.Group(), T = [].concat(...L2.map((o) => titikDari(o, { kaki: 2600, lengan: 2600, badan: 1200 }[jenis] || 700))); if (!T.length) return null;
      const b = batas(T, 0.004), pivot = pusat || L2[0].getWorldPosition(new V3()).toArray(); g.position.set(...pivot); root.add(g); g.updateMatrixWorld(true); L2.forEach((o) => g.attach(o));
      const x = { jenis, robot: d, g, pivot, b, tengah: b.min.map((q, i) => (q + b.max[i]) / 2 - pivot[i]), ukur: b.max.map((q, i) => q - b.min[i]), titik: T.filter((_, i) => jenis === 'kaki' || jenis === 'badan' || jenis === 'lengan' || i % 3 === 0).map((t) => [t[0] - pivot[0], t[1] - pivot[1], t[2] - pivot[2]]), sisi: 0 }; x.sisi = Math.sign(pivot[0] + x.tengah[0]) || 1; bagian.push(x); return x;
    };
    // hiasan yang melayang di luar badan (bola, lingkaran cahaya) mengecil dulu, lalu ikut badan
    const luar = lain.filter((o) => { if (!inti.includes(o)) return true; const q = new THREE.Box3().setFromObject(o); if (q.isEmpty()) return true; const w = q.getCenter(new V3()).toArray(), z = q.getSize(new V3()); return z.x > s[0] * 1.7 || w.some((x, i) => x < B.min[i] - 0.07 || x > B.max[i] + 0.07); });
    const hias = new THREE.Group(); hias.position.set(...c); root.add(hias); hias.updateMatrixWorld(true); luar.forEach((o) => hias.attach(o));
    const badan = lepas('badan', lain.filter((o) => !luar.includes(o)), c), kepala = H && lepas('kepala', [H]), urut = (A2) => A2.sort((x, y) => x.pivot[2] - y.pivot[2] || x.pivot[1] - y.pivot[1]);
    const lengan = L.map((o) => lepas('lengan', [o])).filter(Boolean), kaki = K.map((o) => lepas('kaki', [o])).filter(Boolean), sayap = W.map((o) => lepas('sayap', [o])).filter(Boolean);
    R.root.remove(R.body); const sisa = new THREE.Group(); sisa.add(R.root, R.body); disposeHierarchy(sisa);   // alas dan kerangka kosongnya
    const semua = bagian.reduce((a, x) => ({ lo: min(a.lo, x.b.min[1]), hi: max(a.hi, x.b.max[1]), kiri: min(a.kiri, x.b.min[0]), kanan: max(a.kanan, x.b.max[0]) }), { lo: 9, hi: -9, kiri: 9, kanan: -9 });
    return { d, f, v, root, bagian, hias, badan, kepala, lengan: urut(lengan), kaki: urut(kaki), sayap: urut(sayap), c, s, spin: R.spinners, lantai: semua.lo, tinggi: semua.hi - semua.lo, lebar: max(-semua.kiri, semua.kanan) * 2, hex: new THREE.Color(DOORS[d].hex) };
  }

  // ---------- 3. pola: semua letak akhir sebagai data ----------
  // tuju = { p: letak pangkal, e: putaran tambahan [x, y, z], k: skala }
  const QE = (e) => new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2], 'YXZ'));
  // putaran sebuah letak dipakai untuk ribuan titik, jadi dihitung sekali selama sudutnya sama
  const putarDari = (o) => { if (o.q) return o.q; const e = o.e, c = o._q; if (c && c.x0 === e[0] && c.y0 === e[1] && c.z0 === e[2]) return c.q; const q = QE(e); Object.defineProperty(o, '_q', { value: { x0: e[0], y0: e[1], z0: e[2], q }, enumerable: false, writable: true, configurable: true }); return q; };
  // Siluet dinosaurus. Kepala robot pertama jadi kepala dino, kepala robot kedua duduk di punggungnya, jadi kedua wajah tetap terlihat.
  function susunDino(A, B, pola, lega) {
    const W = (A.s[0] + B.s[0]) / 2, kA = max(0.85, min(1.18, W / A.s[0])), kB = max(0.85, min(1.18, W / B.s[0])), hA = A.s[1] * kA, hB = B.s[1] * kB, dA = A.s[2] * kA, dB = B.s[2] * kB, U = (hA + hB) / 2, Dm = (dA + dB) / 2, T = new Map(), tiang = [], kunci = [], rantai = [], hiasan = [];
    const taruh = (x, p, e, k, q) => { const o = { p, e: e || [0, 0, 0], k: k || 1 }; if (q) { o.q = q; const r = new THREE.Euler().setFromQuaternion(q, 'YXZ'); o.e = [r.x, r.y, r.z]; } T.set(x, o); return o; }, putar = (o, t) => vv(t).multiplyScalar(o.k).applyQuaternion(putarDari(o)).toArray();
    const keTengah = (x, c, e, k) => { const o = taruh(x, [0, 0, 0], e, k), m = putar(o, x.tengah); o.p = c.map((q, i) => q - m[i]); return o; }, tapak = (x, X, Z, e, k) => { const o = taruh(x, [X, 0, Z], e, k); let y = 9; x.titik.forEach((t) => { y = min(y, putar(o, t)[1]); }); o.p[1] = -y; return o; };
    // mengarahkan sayap: ujungnya ke arah d, mukanya ke arah n
    const arahkan = (x, p, d, n, panjang, kMaks) => { const t = vv(x.tengah).normalize(), u = x.ukur, tipis = u[0] <= u[1] && u[0] <= u[2] ? [1, 0, 0] : u[1] <= u[2] ? [0, 1, 0] : [0, 0, 1], dasar = (a, b) => { const y = vv(a).normalize(), z = vv(b); z.addScaledVector(y, -z.dot(y)); if (z.length() < 0.05) z.set(0.3, 0.2, 1).addScaledVector(y, -y.dot(new V3(0.3, 0.2, 1))); z.normalize(); return new THREE.Matrix4().makeBasis(new V3().crossVectors(y, z), y, z); }; return taruh(x, p, null, max(0.6, min(kMaks || 2, panjang / max(0.05, 2 * vv(x.tengah).length()))), new THREE.Quaternion().setFromRotationMatrix(dasar(d, n).multiply(dasar(t.toArray(), tipis).invert()))); };
    // kakinya kurang dari empat: lengan terpanjang turun menjadi kaki depan, seperti mainan rakit yang partnya bebas berganti tugas
    let kakiA = A.kaki, kakiB = B.kaki, lenganA = A.lengan, lenganB = B.lengan; if (!['tirano', 'ptera'].includes(pola) && kakiA.length + kakiB.length < 4) { const pinjam = (R, L) => [1, -1].map((s) => L.filter((x) => x.sisi === s).sort((a, b) => b.ukur[1] - a.ukur[1])[0]).filter(Boolean); if (kakiA.length < 2) { const q = pinjam(A, lenganA); kakiA = kakiA.concat(q); lenganA = lenganA.filter((x) => !q.includes(x)); } if (kakiA.length + kakiB.length < 4) { const q = pinjam(B, lenganB); kakiB = kakiB.concat(q); lenganB = lenganB.filter((x) => !q.includes(x)); } }
    const H = A.kepala, h = B.kepala, semuaKaki = kakiA.concat(kakiB), kakiT = semuaKaki.length ? max(...semuaKaki.map((x) => x.ukur[1])) : 0.3, sayap = A.sayap.concat(B.sayap), darat = pola !== 'ptera';
    const tinggiKaki = darat ? max(kakiT * { tirano: 1.35, brakio: 1.45, stego: 1.0, trisera: 1.05 }[pola], U * { tirano: 0.85, brakio: 0.95, stego: 0.55, trisera: 0.60 }[pola]) : 0;
    let pA, pB, eA = [0, 0, 0], eB = [0, 0, 0], kH = kA, cH, leher, ekor;
    const y0 = tinggiKaki + U * 0.34;
    if (pola === 'tirano') { eA = [0.30, 0, 0]; eB = [0.75, 0, 0]; pB = [0, y0, -Dm * 0.30]; pA = [0, y0 + U * 0.52, Dm * 0.42]; kH = kA * 1.18; cH = [0, pA[1] + hA * 0.50 + H.ukur[1] * kH * 0.34, pA[2] + dA * 0.50 + H.ukur[2] * kH * 0.22]; ekor = [pB, [0, pB[1] - U * 0.02, pB[2] - Dm * 0.8], [0, pB[1] + U * 0.02, pB[2] - Dm * 1.7], [0, pB[1] + U * 0.38, pB[2] - Dm * 2.5]]; }
    else if (pola === 'brakio') { eA = [0.10, 0, 0]; eB = [-0.10, 0, 0]; pB = [0, y0, -Dm * 0.58]; pA = [0, y0 + U * 0.16, Dm * 0.50]; cH = [0, pA[1] + U * 2.15 + H.ukur[1] * kA * 0.3, pA[2] + Dm * 1.25]; ekor = [pB, [0, pB[1] + U * 0.04, pB[2] - Dm * 0.9], [0, pB[1] - U * 0.22, pB[2] - Dm * 1.7], [0, pB[1] - U * 0.30, pB[2] - Dm * 2.6]]; }
    else if (pola === 'stego') { eA = [0.30, 0, 0]; eB = [-0.22, 0, 0]; pB = [0, y0 + U * 0.16, -Dm * 0.56]; pA = [0, y0, Dm * 0.52]; cH = [0, pA[1] + H.ukur[1] * kA * 0.16, pA[2] + dA * 0.5 + H.ukur[2] * kA * 0.52]; ekor = [pB, [0, pB[1] - U * 0.02, pB[2] - Dm * 0.8], [0, pB[1] - U * 0.20, pB[2] - Dm * 1.5], [0, pB[1] + U * 0.16, pB[2] - Dm * 2.15]]; }
    else if (pola === 'trisera') { eA = [0.12, 0, 0]; eB = [-0.16, 0, 0]; pB = [0, y0 + U * 0.06, -Dm * 0.56]; pA = [0, y0 + U * 0.02, Dm * 0.50]; kH = kA * 1.08; cH = [0, pA[1] + H.ukur[1] * kH * 0.26, pA[2] + dA * 0.5 + H.ukur[2] * kH * 0.56]; ekor = [pB, [0, pB[1] - U * 0.06, pB[2] - Dm * 0.7], [0, pB[1] - U * 0.20, pB[2] - Dm * 1.2], [0, pB[1] - U * 0.18, pB[2] - Dm * 1.75]]; }
    else { const y = 0.75 + U * 1.1; eA = [0.60, 0, 0]; eB = [1.05, 0, 0]; pA = [0, y + U * 0.18, Dm * 0.30]; pB = [0, y, -Dm * 0.52]; cH = [0, pA[1] + U * 0.62 + H.ukur[1] * kA * 0.16, pA[2] + Dm * 1.00 + H.ukur[2] * kA * 0.2]; ekor = [pB, [0, pB[1] - U * 0.05, pB[2] - Dm * 0.6], [0, pB[1] - U * 0.10, pB[2] - Dm * 1.1], [0, pB[1] - U * 0.05, pB[2] - Dm * 1.5]]; }
    keTengah(A.badan, pA, eA, kA); keTengah(B.badan, pB, eB, kB); const oH = keTengah(H, cH, [pola === 'brakio' ? 0.10 : 0, 0, 0], kH), pangkal = oH.p;
    // leher: dari dada ke pangkal tengkorak, melengkung seperti huruf S
    leher = pola === 'brakio' ? [pA, [0, pA[1] + U * 0.45, pA[2] + Dm * 0.50], [0, pA[1] + U * 1.15, pA[2] + Dm * 0.72], [0, pA[1] + U * 1.75, pA[2] + Dm * 0.92], [0, cH[1] - H.ukur[1] * kH * 0.26, cH[2] - H.ukur[2] * kH * 0.16]] : [pA, campur(pA, [pangkal[0], pangkal[1], pangkal[2]], 0.5), [0, cH[1] - H.ukur[1] * kH * 0.18, cH[2] - H.ukur[2] * kH * 0.20]];
    const g = { tirano: [0.24, 0.17, 4, 0.36, 0.05, 11, 0.16], brakio: [0.27, 0.13, 9, 0.30, 0.04, 11, 0], stego: [0.20, 0.17, 3, 0.30, 0.07, 9, 0.44], trisera: [0.26, 0.22, 3, 0.28, 0.06, 7, 0.10], ptera: [0.19, 0.12, 5, 0.20, 0.05, 6, 0] }[pola];
    rantai.push({ nama: 'leher', P: leher, r0: g[0] * W, r1: g[1] * W, n: g[2], sirip: pola === 'stego' ? 0.20 * W : g[6] * W * 0.6, t: 1.9 }, { nama: 'punggung', P: [pA, [0, (pA[1] + pB[1]) / 2 + U * 0.10, (pA[2] + pB[2]) / 2], pB], r0: 0.31 * W, r1: 0.33 * W, n: 4, sirip: 0, t: 0.8 }, { nama: 'ekor', P: ekor, r0: g[3] * W, r1: g[4] * W, n: g[5], sirip: g[6] * W, t: 1.5, kibas: 1 });
    // tinggi punggung sebenarnya di letak x dan z, diukur dari titik kedua badan dan tebal ruas punggungnya
    const puncak = (x, z) => { let y = campur(pA, pB, max(0, min(1, (pA[2] - z) / (pA[2] - pB[2]))))[1] + W * 0.22; [A.badan, B.badan].forEach((b) => { const o = T.get(b); b.titik.forEach((t) => { const w = putar(o, t); if (abs(w[0] + o.p[0] - x) < W * 0.12 && abs(w[2] + o.p[2] - z) < Dm * 0.12) y = max(y, w[1] + o.p[1]); }); }); return y; };
    // kepala kedua menunggang di punggung, menghadap depan
    if (h) { const k = kB * 0.74, z = pB[2] - (pola === 'tirano' ? Dm * 0.16 : 0), oB = T.get(B.badan), c = pB; let y = pB[1] + U * 0.20; B.badan.titik.forEach((t) => { const w = putar(oB, t); if (abs(w[0]) < W * 0.22 && abs(w[2] + oB.p[2] - z) < Dm * 0.16) y = max(y, w[1] + oB.p[1]); }); const ch = [0, y + h.ukur[1] * k * 0.44, z]; keTengah(h, ch, [0, 0, 0], k); kunci.push([c.slice(), [0, ch[1] - h.ukur[1] * k * 0.20, ch[2]], W * 0.18]); }
    // sayap
    const nS = sayap.length, kiriKanan = [1, -1].map((s) => sayap.filter((x) => x.sisi === s || (s < 0 && x.sisi !== 1)));
    if (pola === 'stego') kiriKanan.forEach((L, j) => L.forEach((x, i) => { const s = j ? -1 : 1, u = (i + 0.5 + j * 0.5) / (L.length + 0.5), z = pA[2] + Dm * (0.20 - 0.62 * u), y = puncak(s * W * 0.05, z) - 0.03; arahkan(x, [s * W * 0.05, y, z], [s * 0.16, 1, -0.30], [1, 0, 0], U * (0.80 + 0.30 * sin(u * PI)), 2.2); }));
    else if (pola === 'trisera') kiriKanan.forEach((L, j) => L.forEach((x, i) => { const s = j ? -1 : 1, a = 0.42 + (i + 0.5) / L.length * 1.5, r = H.ukur[0] * kH * 0.20; arahkan(x, [s * sin(a) * r, cH[1] + cos(a) * r, cH[2] - H.ukur[2] * kH * 0.46], [s * sin(a), cos(a), -0.28], [0, 0.1, 1], H.ukur[0] * kH * 0.92, 2.2); }));
    else if (pola === 'ptera') kiriKanan.forEach((L, j) => L.forEach((x, i) => { const s = j ? -1 : 1, u = L.length > 1 ? i / (L.length - 1) : 0; const z = campur(pA, pB, u * 0.9)[2] + 0.02; arahkan(x, [s * W * 0.22, puncak(s * W * 0.22, z) - 0.05, z], [s, 0.24 - 0.10 * u, 0.10 - 0.62 * u], [0, 1, 0.25], W * (2.6 - 0.7 * u), 3.4); }));
    else kiriKanan.forEach((L, j) => L.forEach((x, i) => { const s = j ? -1 : 1, u = (i + 0.5) / L.length; const z = pA[2] - dA * (0.10 + 0.34 * u); arahkan(x, [s * W * 0.16, puncak(s * W * 0.16, z) - 0.04, z], [s * 0.66, 0.62 - 0.5 * u, -0.85], [s * 0.6, 0.6, 0.2], U * 1.0, 1.5); }));
    // lengan: kecil di dada, sisanya jadi pegangan di pinggul
    lenganA.forEach((x, i) => { const s = x.sisi, k = kA * (pola === 'tirano' ? 0.82 : 0.9), p = [s * W * 0.46, pA[1] + hA * 0.04, pA[2] + dA * (pola === 'tirano' ? 0.30 : 0.18) - 0.06 * Math.floor(i / 2)]; taruh(x, p, [pola === 'ptera' ? 0.9 : -0.55, s * 0.15, s * 0.10], k); tiang.push([[s * W * 0.22, p[1], p[2] - 0.03], p, 0.020]); });
    lenganB.forEach((x, i) => { const s = x.sisi, p = [s * W * 0.50, pB[1] + hB * 0.16, pB[2] - dB * 0.06 * Math.floor(i / 2)]; taruh(x, p, [pola === 'ptera' ? 1.3 : 0.62, 0, s * 0.30], kB * 0.85); tiang.push([[s * W * 0.20, p[1], p[2]], p, 0.020]); });
    // titik berat: badan, kepala, leher, dan ekor. Kaki ditaruh tepat di bawahnya
    let m = 0, mz = 0; const isi = (v, z) => { m += v; mz += v * z; }; [[A.badan, 1], [B.badan, 1], [H, 0.6], [h, 0.6]].forEach(([x, q]) => { if (!x) return; const o = T.get(x); isi(x.ukur[0] * x.ukur[1] * x.ukur[2] * o.k * o.k * o.k * q, o.p[2] + putar(o, x.tengah)[2]); });
    rantai.forEach((q) => { for (let i = 0; i < q.n; i++) { const u = (i + 0.5) / q.n, r = q.r0 + (q.r1 - q.r0) * u, a = campur(q.P[0], q.P[q.P.length - 1], u); isi(PI * r * r * 0.18 * 0.5, a[2]); } });
    const berat = mz / m, pasang = []; [kakiA, kakiB].forEach((L) => { const a = L.filter((x) => x.sisi > 0), c = L.filter((x) => x.sisi <= 0); for (let i = 0; i < max(a.length, c.length); i++) pasang.push([a[i], c[i]]); }); const np = pasang.length, tp = [], Z = [];
    pasang.sort((a, b) => (b[0] || b[1]).ukur[1] - (a[0] || a[1]).ukur[1]);
    pasang.forEach((q, i) => q.forEach((x, j) => {
      if (!x) return; const s = j ? -1 : 1, k = min(2.3, max(0.9, tinggiKaki / x.ukur[1]));
      if (!darat) { const o = taruh(x, [s * W * (0.16 + 0.12 * (i % 2)), pB[1] - hB * 0.10, pB[2] - dB * (0.40 + 0.16 * Math.floor(i / 2))], [1.25 + 0.08 * i, 0, s * 0.12], 1); tiang.push([pB, o.p, 0.022]); return; }
      const u = np > 1 ? i / (np - 1) : 0.5, z = pola === 'tirano' ? berat + (np > 1 ? (0.5 - u) * W * 0.34 * lega * min(2, np - 1) : 0) + 0.02 : berat + (0.5 - u) * Dm * 1.70 * lega, X = W * (pola === 'tirano' ? 0.44 + 0.05 * (i % 2) : 0.48), o = tapak(x, s * X, z, [0, s * (pola === 'tirano' ? 0.12 : 0.22), 0], k), dekat = abs(z - pA[2]) < abs(z - pB[2]) && pola !== 'tirano' ? pA : pB; let lo = 9, hi = -9; x.titik.forEach((t) => { const w = putar(o, t); if (w[1] + o.p[1] < 0.05) { lo = min(lo, w[2] + o.p[2]); hi = max(hi, w[2] + o.p[2]); } });
      o.kaki = 1; tp.push(o.p); Z.push(lo, hi); tiang.push([[s * W * 0.22, dekat[1] - U * 0.06, dekat[2] + (z - dekat[2]) * 0.45], o.p, pola === 'tirano' ? 0.046 : 0.040]);
    }));
    // tanduk, kerah, dan jambul: bagian khas siluetnya, semuanya berujung tumpul
    const hw = H.ukur[0] * kH, hh = H.ukur[1] * kH, hd = H.ukur[2] * kH;
    if (pola === 'trisera') { hiasan.push({ bentuk: 'kerah', p: [0, cH[1] + hh * 0.10, cH[2] - hd * 0.50], r: hw * 0.86 }); [1, -1].forEach((s) => hiasan.push({ bentuk: 'tanduk', dari: [s * hw * 0.26, cH[1] + hh * 0.34, cH[2] + hd * 0.20], ke: [s * hw * 0.34, cH[1] + hh * 0.74, cH[2] + hd * 0.86], r: hw * 0.085 })); hiasan.push({ bentuk: 'tanduk', dari: [0, cH[1] - hh * 0.30, cH[2] + hd * 0.40], ke: [0, cH[1] - hh * 0.12, cH[2] + hd * 0.72], r: hw * 0.065 }); }
    if (pola === 'ptera') hiasan.push({ bentuk: 'tanduk', dari: [0, cH[1] + hh * 0.26, cH[2] - hd * 0.20], ke: [0, cH[1] + hh * 0.66, cH[2] - hd * 1.25], r: hw * 0.11 });
    if (pola === 'stego') [1, -1].forEach((s) => [0, 1].forEach((i) => { const e = ekor[3]; hiasan.push({ bentuk: 'tanduk', dari: [0, e[1] - 0.01, e[2] + 0.10 * (i + 0.6)], ke: [s * W * 0.34, e[1] + W * 0.22, e[2] - 0.05 + 0.10 * i], r: W * 0.050, ekor: 1 }); }));
    // telapaknya digeser bersama supaya titik berat jatuh tepat di tengah
    if (Z.length) { const d = berat - (min(...Z) + max(...Z)) / 2; tp.forEach((q) => { q[2] += d; }); Z.forEach((q, i) => { Z[i] = q + d; }); }
    const sisa = Z.length ? min(berat - min(...Z), max(...Z) - berat) / W : 0;
    // badan, lengan, kepala, dan sayap tidak boleh menyentuh lantai: semuanya naik bersama, kakinya tetap menapak
    if (darat) { let y = 9; const kaki = new Set(kakiA.concat(kakiB)); T.forEach((o, x) => { if (!kaki.has(x)) x.titik.forEach((t) => { y = min(y, putar(o, t)[1] + o.p[1]); }); }); if (y < 0.03) { const n = 0.03 - y, beda = new Set(), tetap = new Set(tp); T.forEach((o) => beda.add(o.p)); tiang.concat(kunci).forEach((q) => { beda.add(q[0]); beda.add(q[1]); }); rantai.forEach((c) => c.P.forEach((q) => beda.add(q))); hiasan.forEach((c) => [c.p, c.dari, c.ke].forEach((q) => q && beda.add(q))); beda.add(pA); beda.add(pB); beda.forEach((q) => { if (!tetap.has(q)) q[1] += n; }); } }
    return { T, tiang, kunci, rantai, hiasan, W, pA, pB, hA, hB, kA, kB, tapak: tp, berat, sisa, pola };
  }
  function susun(A, B, pola, r) {
    if (DINO.includes(pola)) { let q; for (const n of [1, 1.3, 1.6, 2]) { q = susunDino(A, B, pola, n); if (!periksa(q).length) break; } return q; }   // kakinya direnggangkan sampai imbang
    const W = (A.s[0] + B.s[0]) / 2, kA = klem(W / A.s[0] - 0.85) * 1 + 0.85 > 1.18 ? 1.18 : max(0.85, W / A.s[0]), kB = max(0.85, min(1.18, W / B.s[0])), hA = A.s[1] * kA, hB = B.s[1] * kB, dA = A.s[2] * kA, dB = B.s[2] * kB, T = new Map(), tiang = [], kunci = [];
    const taruh = (x, p, e, k) => { const o = { p, e: e || [0, 0, 0], k: k || 1 }; T.set(x, o); return o; }, putar = (o, t) => vv(t).multiplyScalar(o.k).applyQuaternion(putarDari(o)).toArray();
    const keTengah = (x, c, e, k) => { const o = taruh(x, [0, 0, 0], e, k), m = putar(o, x.tengah); o.p = c.map((q, i) => q - m[i]); return o; };
    const tapak = (x, X, Z, e, k) => { const o = taruh(x, [X, 0, Z], e, k); let y = 9; x.titik.forEach((t) => { y = min(y, putar(o, t)[1]); }); o.p[1] = -y; return o; };   // titik terendah kaki selalu di lantai
    const ikut = (x, R, pusat, k, e) => { const o = taruh(x, [0, 0, 0], e, k); o.p = pusat.map((q, i) => q + (x.pivot[i] - R.c[i]) * k); return o; };   // letak asli terhadap badannya sendiri
    const kaki = [A.kaki, B.kaki].map((L) => [L.filter((x) => x.sisi > 0), L.filter((x) => x.sisi <= 0)]), pasang = []; kaki.forEach((q) => { for (let i = 0; i < max(q[0].length, q[1].length); i++) pasang.push([q[0][i], q[1][i]]); });
    const kakiB = B.kaki.length ? B.kaki : A.kaki, pinggul = kakiB.length ? kakiB.reduce((a, x) => a + x.ukur[1], 0) / kakiB.length : 0.2;
    let pA, pB, eA = [0, 0, 0], eB = [0, 0, 0];
    if (pola === 'menara') { pB = [0, pinggul + hB * 0.50 + 0.52 * hB, 0]; pA = [0, pB[1] + hB * 0.5 + hA * 0.5 + 0.03, -0.02]; }
    else if (pola === 'penunggang') { pB = [0, pinggul * 0.72 + hB * 0.50, 0.10 * dB]; pA = [0, pB[1] + hB * 0.46 + hA * 0.46, -0.20 * dB]; }
    else if (pola === 'perangkak') { const y = pinggul * 0.66 + max(hA, hB) * 0.5; eA = [0.16, 0, 0]; eB = [-0.20, 0, 0]; pA = [0, y * 0.98, dA * 0.56]; pB = [0, y * 1.06, -dB * 0.56]; }
    else { const y = 0.62 + max(hA, hB) * 0.9; eA = [0.34, 0, 0]; eB = [0.95, 0, 0]; pA = [0, y + hA * 0.28, dA * 0.34]; pB = [0, y - hB * 0.12, -dB * 0.58]; }
    keTengah(A.badan, pA, eA, kA); keTengah(B.badan, pB, eB, kB);
    // kepala: keduanya selalu menghadap depan dan tetap terlihat
    const H = A.kepala, h = B.kepala;
    if (H) { const o = ikut(H, A, pA, kA); if (pola === 'perangkak') o.p = [o.p[0], o.p[1] - 0.06 * hA, o.p[2] + 0.12 * dA]; if (pola === 'peluncur') o.p[2] += 0.16 * dA; kunci.push([campur(pA, o.p, 0.86), o.p, W * 0.20]); }
    if (h) {
      const k = kB * 0.78, hz = h.ukur[2] * k / 2, c = pola === 'penunggang' ? [0, pB[1] + hB * 0.04, pB[2] + dB * 0.5 + hz * 0.62] : pola === 'menara' ? [0, pB[1] - hB * 0.02, dB * 0.5 + hz * 0.45] : pola === 'perangkak' ? [0, max(pB[1] + hB * 0.62 + h.ukur[1] * k * 0.44, H ? T.get(H).p[1] + putar(T.get(H), H.tengah)[1] + (H.ukur[1] * kA + h.ukur[1] * k) * 0.30 : 0), -dB * 0.42] : [0, pB[1] + hB * 0.52 + h.ukur[1] * k * 0.40, pB[2] - dB * 0.12];
      keTengah(h, c, pola === 'menara' || pola === 'penunggang' ? [0.06, 0, 0] : [0, 0, 0], k); kunci.push([pB, campur(pB, c, pola === 'perangkak' || pola === 'peluncur' ? 0.90 : 0.62), W * 0.17]);
    }
    // kaki: pasangan depan dan belakang membentuk tapak yang lebih lebar dari badannya
    const np = pasang.length, lebarK = { penunggang: 0.60, menara: 0.52, perangkak: 0.82, peluncur: 0.40 }[pola] * W, zDepan = { penunggang: 0.44, menara: 0.40, perangkak: 0.86, peluncur: 0 }[pola] * (dA + dB) / 2, zBelakang = { penunggang: -0.52, menara: -0.46, perangkak: -1.02, peluncur: 0 }[pola] * (dA + dB) / 2;
    pasang.forEach((q, i) => q.forEach((x, j) => {
      if (!x) return; const s = j ? -1 : 1, u = np > 1 ? i / (np - 1) : 0.5, k = x.robot === A.d && A.kaki.includes(x) ? kA : kB;
      if (pola === 'peluncur') { const o = taruh(x, [s * W * (0.20 + 0.13 * (i % 2)), pB[1] - hB * (0.10 + 0.16 * (i % 2)), pB[2] - dB * (0.42 + 0.20 * Math.floor(i / 2))], [1.18 + 0.12 * i, 0, s * 0.10], k); tiang.push([campur(pB, o.p, 0.35), o.p, 0.022]); return; }
      const z = zDepan + (zBelakang - zDepan) * u, o = tapak(x, s * lebarK * (1 + 0.10 * sin(u * PI)), z, [0, s * (0.30 + 0.75 * u), 0], k), dekat = pola === 'perangkak' && u < 0.5 ? pA : pB, badan = dekat === pA ? hA : hB, atas = [s * W * 0.30, dekat[1] - badan * 0.20, dekat[2] + (z - dekat[2]) * 0.42];
      tiang.push([atas, [o.p[0], max(o.p[1], o.p[1] + x.tengah[1] * k * 0.2), o.p[2]], 0.030]);
    }));
    // lengan: milik badan atas tetap jadi lengan, yang lain berganti tugas
    const bahuA = (x, e, geser) => { const o = ikut(x, A, pA, kA, e); if (geser) o.p = o.p.map((q, i) => q + geser[i]); return o; };
    A.lengan.forEach((x) => { const s = x.sisi; if (pola === 'perangkak') bahuA(x, [-0.75, s * 0.20, 0], [0, -hA * 0.06, dA * 0.10]); else if (pola === 'peluncur') bahuA(x, [-0.95, 0, s * 0.20], [0, 0, dA * 0.10]); else bahuA(x, [0, 0, s * 0.12]); });
    B.lengan.forEach((x, i) => {
      const s = x.sisi, g = Math.floor(i / 2);
      if (pola === 'penunggang') { const o = ikut(x, A, pA, kB, [-0.25, 0, s * 2.35]); o.p = [s * A.s[0] * kA * 0.40, pA[1] + hA * (0.40 - 0.1 * g), pA[2] - dA * 0.24]; tiang.push([[s * W * 0.16, pA[1] + hA * 0.16, pA[2] - dA * 0.16], o.p, 0.020]); }
      else if (pola === 'perangkak') { const o = taruh(x, [s * W * 0.16, pB[1] + hB * 0.06, pB[2] - dB * (0.50 + 0.1 * g)], [0.9, 0, s * 2.5], kB); tiang.push([pB, o.p, 0.024]); }
      else if (pola === 'peluncur') { const o = taruh(x, [s * W * 0.42, pB[1] + hB * 0.10, pB[2]], [1.05, 0, s * 0.55], kB); tiang.push([pB, o.p, 0.020]); }
      else ikut(x, B, pB, kB, [0, 0, s * 0.34]);
    });
    // sayap: yang atas milik badan atas, yang bawah mengisi celah di bawahnya seperti capung
    const sayap = (L, k, lapis, R, p) => L.forEach((x, i) => {
      const s = x.sisi, g = Math.floor(i / 2), o = ikut(x, R, pola === 'perangkak' || pola === 'peluncur' ? p : pA, k); if (lapis && pola !== 'perangkak' && pola !== 'peluncur') { o.p = [s * abs(o.p[0]), pA[1] - hA * (0.16 + 0.12 * g), pA[2] - dA * 0.44]; o.e = [0, 0, -s * 0.62]; }
      if (pola === 'peluncur') { o.k = k * 1.65; o.p = [s * W * 0.34, p[1] + (lapis ? hB : hA) * (0.34 - 0.10 * g), p[2] - 0.06]; o.e = [lapis ? 0.30 : -0.05, 0, s * (lapis ? -0.16 : 0.14)]; }
      if (pola === 'perangkak') { o.p = [s * abs(o.p[0]), p[1] + (lapis ? hB : hA) * 0.34, p[2] - (lapis ? dB : dA) * 0.20]; o.e = [-0.62, 0, 0]; }
      tiang.push([[s * W * 0.06, o.p[1] - 0.02, o.p[2] + 0.06], o.p, 0.018]);
    });
    sayap(A.sayap, kA, 0, A, pA); sayap(B.sayap, kB, 1, B, pB);
    kunci.unshift([pB.slice(), pA.slice(), W * 0.34]);
    // perut, lengan, dan sayap tidak boleh menyentuh lantai: kalau perlu seluruh badan dinaikkan, kakinya tetap menapak
    let rendah = 9; T.forEach((o, x) => { if (x.jenis !== 'kaki') x.titik.forEach((t) => { rendah = min(rendah, putar(o, t)[1] + o.p[1]); }); });
    if (rendah < 0.03) { const n = 0.03 - rendah, kakiP = new Set(); T.forEach((o, x) => { if (x.jenis === 'kaki') kakiP.add(o.p); else o.p = [o.p[0], o.p[1] + n, o.p[2]]; }); tiang.forEach((q) => { const keKaki = [...kakiP].some((a) => abs(a[0] - q[1][0]) < 1e-9 && abs(a[2] - q[1][2]) < 1e-9); q[0] = [q[0][0], q[0][1] + n, q[0][2]]; if (!keKaki) q[1] = [q[1][0], q[1][1] + n, q[1][2]]; }); kunci.forEach((q) => { q[0] = [q[0][0], q[0][1] + n, q[0][2]]; q[1] = [q[1][0], q[1][1] + n, q[1][2]]; }); }
    // titik berat dari isi kedua badan dan kepala, dibandingkan dengan bidang tapaknya
    let m = 0, mz = 0; [[A.badan, 1], [B.badan, 1], [H, 0.6], [h, 0.6]].forEach(([x, q]) => { if (!x) return; const o = T.get(x), v = x.ukur[0] * x.ukur[1] * x.ukur[2] * o.k * o.k * o.k * q; m += v; mz += v * (o.p[2] + putar(o, x.tengah)[2]); });
    const tp = pola === 'peluncur' ? [] : pasang.reduce((a, q) => a.concat(q.filter(Boolean).map((x) => T.get(x).p)), []), Z = tp.map((q) => q[2]), sisa = tp.length ? min(mz / m - min(...Z), max(...Z) - mz / m) / W : 0;
    if (pola === 'peluncur') { let y = 9; T.forEach((o, x) => x.titik.forEach((t) => { y = min(y, putar(o, t)[1] + o.p[1]); })); if (y < 0.25) { const beda = new Set(); T.forEach((o) => beda.add(o.p)); tiang.concat(kunci).forEach((q) => { beda.add(q[0]); beda.add(q[1]); }); beda.forEach((q) => { q[1] += 0.25 - y; }); } }   // tidak pernah menyentuh lantai
    return { T, tiang, kunci, W, pA, pB, hA, hB, kA, kB, tapak: tp, berat: mz / m, sisa, pola };
  }
  function periksa(Q) {
    const salah = [];
    if (!UDARA.includes(Q.pola)) { if (Q.tapak.length < (Q.pola === 'tirano' ? 2 : 4)) salah.push('kakinya kurang'); else if (Q.sisa < (Q.pola === 'tirano' ? 0.04 : 0.10)) salah.push('titik berat terlalu dekat ke tepi tapak'); }
    for (let i = 0; i < Q.tapak.length; i++) for (let j = i + 1; j < Q.tapak.length; j++) if (Math.hypot(Q.tapak[i][0] - Q.tapak[j][0], Q.tapak[i][2] - Q.tapak[j][2]) < Q.W * (Q.pola === 'tirano' ? 0.08 : 0.16)) { salah.push('dua tapak berebut tempat'); i = 99; break; }
    return salah;
  }

  // ---------- 4. rangka dan jam ----------
  const logam = (c, m, r) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), metalness: m, roughness: r });
  const cincinKunci = (b, P, Q, R, M) => {   // dua cawan bergerigi tumpul yang saling mengunci
    const m = campur(P, Q, 0.5), F = acuan(P, Q, [0, 0, 1]); F.setPosition(...m); const lat = (pts) => { const g = new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(q[0] * R, q[1] * R)), hp() ? 28 : 44); g.applyMatrix4(F); return g; };
    b.add(lat([[0.55, -0.34], [0.92, -0.34], [1.0, -0.24], [1.0, -0.05], [0.90, 0.0], [0.90, 0.05], [1.0, 0.09], [1.0, 0.24], [0.92, 0.34], [0.55, 0.34], [0.55, -0.34]]), M.gelap); b.add(lat([[0.94, -0.045], [1.07, -0.03], [1.07, 0.03], [0.94, 0.045], [0.94, -0.045]]), M.emas);
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; b.add(ihBall(R * 0.075, 8, 6), i % 2 ? M.baja : M.emas, titik(F, [cos(a) * R * 1.02, (i % 2 ? 0.165 : -0.165) * R, sin(a) * R * 1.02])); }
    b.add(ihBone([[0, R * 0.50], [0.5, R * 0.42], [1, R * 0.50]], P, Q, hp() ? 12 : 18, 4), M.baja);
  };
  const roda = (R, gigi, tb, jari, M1, M2) => {
    const g = new THREE.Group(), b = ihBin(), s = new THREE.Shape(), n = gigi * 4, L = new THREE.Path(); for (let i = 0; i < n; i++) { const a = i / n * TAU, q = i % 4 < 2 ? R : R * 0.935; s[i ? 'lineTo' : 'moveTo'](cos(a) * q, sin(a) * q); } s.closePath(); L.absarc(0, 0, R * 0.84, 0, TAU, true); s.holes.push(L);
    b.add(new THREE.ExtrudeGeometry(s, { depth: tb, bevelEnabled: true, bevelSize: tb * 0.25, bevelThickness: tb * 0.25, bevelSegments: 1, curveSegments: 40 }), M1);
    for (let i = 0; i < jari; i++) { const a = i / jari * TAU; b.add(ihBone([[0, R * 0.035, tb * 0.4], [0.5, R * 0.022, tb * 0.4], [1, R * 0.040, tb * 0.4]], [cos(a) * R * 0.16, sin(a) * R * 0.16, tb / 2], [cos(a) * R * 0.86, sin(a) * R * 0.86, tb / 2], 10, 4), M1); }
    b.add(new THREE.TorusGeometry(R * 0.16, R * 0.035, 8, 30), M2, [0, 0, tb / 2]); b.into(g); return g;
  };

  // ---------- pembangun: tanpa layar, tanpa tombol ----------
  const FASE = ['Baby', 'Teen', 'Adult', 'Elder'];
  function buat(a, b, o) {
    o = o || {}; const fase = o.fase || 0, v = o.opsi || 'A', w = o.opsiB || v, nomor = o.benih || 0;
    let A = ambil(a, fase, v), B = ambil(b, fase, w);
    let pola, Q; const nb = nomor, mula = o.pola ? POLA.indexOf(o.pola) : (((a * 3 + b * 5 + fase) % 5) + nomor) % POLA.length; for (let i = 0; i < POLA.length; i++) { pola = POLA[(mula + i) % POLA.length]; Q = susun(A, B, pola, acakDari(nb + a * 64 + b * 8 + 1)); if (!periksa(Q).length) break; }   // benih yang sama selalu berhenti di bentuk yang sama
    const root = new THREE.Group(), makhluk = new THREE.Group(), M = { gelap: logam('#2b3042', 0.75, 0.42), baja: logam('#b9c0cf', 0.85, 0.28), emas: logam('#d49a32', 0.85, 0.26), tembaga: logam('#b8683a', 0.8, 0.32) }; root.add(makhluk);
    const tinggi = max(A.tinggi, B.tinggi), jarak = (A.lebar + B.lebar) / 4 + 0.10;
    const P = A.bagian.concat(B.bagian); P.forEach((x) => makhluk.add(x.g));
    // letak awal: dua robot berdiri berdampingan dan saling menoleh
    const awal = [[A, -jarak, 0.34], [B, jarak, -0.34]], tegak = (R) => awal[R === A ? 0 : 1];
    P.forEach((x) => { const R = A.bagian.includes(x) ? A : B, [, dx, ya] = tegak(R), q = QE([0, ya, 0]); x.R = R; x.p0 = vv([x.pivot[0], x.pivot[1] - R.lantai, x.pivot[2]]).applyQuaternion(q).add(vv([dx, 0, 0])); x.q0 = q; const t = Q.T.get(x); x.p2 = vv(t.p); x.q2 = t.q || QE(t.e); x.k2 = t.k; });
    [A, B].forEach((R) => { const [, dx, ya] = tegak(R); R.h0 = vv([R.hias.position.x, R.hias.position.y - R.lantai, R.hias.position.z]).applyQuaternion(QE([0, ya, 0])).add(vv([dx, 0, 0])); R.hias.quaternion.copy(QE([0, ya, 0])); makhluk.add(R.hias); });
    // jam: badan dan kepala di cincin dalam, anggota badan di cincin luar, kiri milik robot pertama dan kanan milik robot kedua
    const besar = P.filter((x) => x.jenis === 'badan' || x.jenis === 'kepala'), kecil = P.filter((x) => !besar.includes(x)), RX = max(0.95, tinggi * 0.74), inti = RX * 0.56, pusatJam = [0, RX * 1.34 + 0.06, 0];
    [A, B].forEach((R, i) => { let n = 0; const L = kecil.filter((x) => x.R === R).sort((x, y) => x.sisi - y.sisi || x.pivot[1] - y.pivot[1]); L.forEach((x) => { x.sudut = (i ? 0 : PI) + PI / 2 * (i ? -1 : 1) + (i ? 1 : -1) * (n++ + 0.5) / L.length * PI; x.r = RX; }); });
    besar.forEach((x) => { x.sudut = (x.R === A ? PI : 0) + (x.jenis === 'kepala' ? 1 : -1) * (x.R === A ? -1 : 1) * PI / 4; x.r = inti; });
    const urutBuka = (x) => ({ kepala: 0, sayap: 0.35, lengan: 0.75, kaki: 1.15, badan: 1.55 }[x.jenis]), urutPasang = { badan: 0, kaki: 0.95, lengan: 1.75, sayap: 2.35, kepala: 3.0 }, ke = {};
    P.forEach((x) => { const k = ke[x.jenis + (x.R === B)] = (ke[x.jenis + (x.R === B)] || 0) + 1; x.t1 = BUKA + urutBuka(x) + 0.05 * k + (x.R === B ? 0.07 : 0); x.t2 = RAKIT + urutPasang[x.jenis] + 0.09 * k + (x.R === B ? 0.05 : 0.16) * (x.jenis === 'badan' ? 2 : 1); x.lama = 0.95; x.kJam = (x.jenis === 'badan' ? inti * 0.92 / max(x.ukur[0], x.ukur[1]) : x.jenis === 'kepala' ? inti * 0.92 / max(x.ukur[0], x.ukur[1]) : RX * 0.46 / max(x.ukur[0], x.ukur[1])); { const n = kecil.filter((y) => y.R === x.R).length, batas = x.jenis === 'badan' || x.jenis === 'kepala' ? 1.15 : 1.55, sela = x.r === RX ? RX * PI / n * 1.05 / max(x.ukur[0], min(x.ukur[1], x.ukur[2]), 0.05) : 9; x.kJam = min(x.kJam, batas, sela); } });
    const jam = new THREE.Group(); jam.position.set(pusatJam[0], pusatJam[1], -0.62); root.add(jam);
    const gigi = [[RX * 1.20, 60, 0.05, 0, 1], [RX * 0.74, 40, 0.06, 6, -1.5], [RX * 0.36, 20, 0.07, 5, 3]].map(([R, n, tb, j, arah], i) => { const g = roda(R, n, tb, j, [M.emas, M.tembaga, M.emas][i], M.baja); g.position.z = -i * 0.10; g.userData.arah = arah; jam.add(g); return g; });
    { const b2 = ihBin(), ny = new THREE.MeshBasicMaterial({ color: 0xfff1cf }); for (let i = 0; i < 12; i++) { const a2 = i / 12 * TAU; b2.add(ihBall(RX * (i % 3 ? 0.030 : 0.045), 12, 9), i % 3 ? M.baja : ny, [sin(a2) * RX * 1.02, cos(a2) * RX * 1.02, 0.10]); } b2.into(gigi[0]); }
    // baut dan roda kecil yang ikut terlepas dari dalam kedua badan
    const rb = acakDari(nb + 7), nBaut = hp() ? 44 : 72, hexG = new THREE.CylinderGeometry(0.020, 0.020, 0.016, 6), baut = new THREE.InstancedMesh(hexG, M.emas, nBaut), bt = Array.from({ length: nBaut }, (_, i) => ({ a: rb() * TAU, r: RX * (0.25 + 1.0 * rb()), z: -0.35 + rb() * 0.75, k: 0.6 + rb() * 1.1, s: rb() * 6, dari: i % 2 ? A : B, mulai: BUKA + 1.0 + rb() * 1.3, pulang: RAKIT + 0.2 + rb() * 3.4 })); baut.frustumCulled = false; root.add(baut);
    // rangka penghubung. Tiap batang tumbuh dari badannya tepat sebelum part-nya tiba
    const rangka = []; const tumbuh = (P0, P1, t, isi) => { const g = new THREE.Group(), q = ihBin(); isi(q, [0, 0, 0], [P1[0] - P0[0], P1[1] - P0[1], P1[2] - P0[2]]); q.into(g); g.position.set(...P0); makhluk.add(g); rangka.push([g, t]); };
    Q.tiang.forEach(([p, q, r]) => { const R = r * Q.W / 0.62; if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.02) return; tumbuh(p, q, RAKIT + 1.15, (z, a1, a2) => { const F = acuan(a1, a2, [0, 0, 1]), L = vv(a1).distanceTo(vv(a2)); z.add(ihBone([[0, R * 1.5], [0.16, R], [0.84, R], [1, R * 1.4]], a1, a2, 12, 4), M.gelap); [1, -1].forEach((s) => piston(z, titik(F, [s * R * 1.5, L * 0.08, 0]), titik(F, [s * R * 1.4, L * 0.94, 0]), R * 0.46, M.tembaga, M.baja)); z.add(ihBall(R * 2.0, 14, 10), M.baja, a2); z.add(new THREE.TorusGeometry(R * 2.05, R * 0.42, 8, 22).rotateY(PI / 2), M.emas, a2); }); });
    Q.kunci.forEach(([p, q, R], i) => tumbuh(p, q, i ? RAKIT + 2.7 : RAKIT + 0.55, (z, a1, a2) => cincinKunci(z, a1, a2, R, M)));
    // leher, punggung, dan ekor: ruas mekanis bercangkang warna kedua klan, keluar satu per satu dari dalam badan
    const klan = [A, B].map((R) => { const m = new THREE.MeshPhysicalMaterial({ color: R.hex.clone().convertSRGBToLinear().multiplyScalar(0.92), metalness: 0.35, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2 }); return m; }), gading = logam('#efe3c4', 0.05, 0.42), kibas = [], V1 = new V3();
    const lempeng = (q, p, r, mt, miring) => { const sh = new THREE.Shape(); sh.moveTo(-r * 0.34, 0); sh.quadraticCurveTo(-r * 0.66, r * 0.50, -r * 0.16, r * 0.94); sh.quadraticCurveTo(0, r * 1.06, r * 0.14, r * 0.92); sh.quadraticCurveTo(r * 0.58, r * 0.46, r * 0.34, 0); sh.closePath(); const ge = new THREE.ExtrudeGeometry(sh, { depth: r * 0.10, bevelEnabled: true, bevelSize: r * 0.05, bevelThickness: r * 0.05, bevelSegments: 2, curveSegments: 10 }); ge.translate(0, 0, -r * 0.05); ge.rotateY(PI / 2); ge.rotateX(miring || 0); q.add(ge, mt, p); };
    (Q.rantai || []).forEach((c) => {
      const kv = new THREE.CatmullRomCurve3(c.P.map(vv)); for (let i = 0; i < c.n; i++) {
        const u0 = i / c.n, u1 = (i + 1) / c.n, a0 = kv.getPointAt(u0), a1 = kv.getPointAt(u1), r = c.r0 + (c.r1 - c.r0) * Math.pow((i + 0.5) / c.n, 0.8), g = new THREE.Group(), q = ihBin(), e = a1.clone().sub(a0), L = e.length(), z = e.clone().multiplyScalar(1.16).toArray(), F = acuan([0, 0, 0], z, [0, 1, 0]), at = V1.set(0, L * 0.42, 1).applyMatrix4(F).sub(new V3(0, L * 0.42, 0).applyMatrix4(F)).toArray(), sg = hp() ? 14 : 22;
        q.add(ihBone([[0, r * 0.66], [0.10, r * 0.90], [0.40, r], [0.74, r * 0.94], [0.86, r * 0.80], [0.90, r * 0.60]], [0, 0, 0], z, sg, 8), klan[c.nama === 'leher' ? (i % 3 === 1 ? 1 : 0) : (i % 3 === 1 ? 0 : 1)]); q.add(ihBone([[0, r * 0.62], [1, r * 0.58]], [0, 0, 0], z, sg, 1), M.gelap); q.add(new THREE.TorusGeometry(r * 0.80, r * 0.060, 7, sg * 2).applyMatrix4(acuan(e.clone().multiplyScalar(0.99).toArray(), e.clone().multiplyScalar(1.2).toArray(), [0, 1, 0]).multiply(new THREE.Matrix4().makeRotationX(PI / 2))), M.emas);
        [1, -1].forEach((s) => q.add(ihBall(r * 0.13, 9, 7), M.baja, titik(F, [s * r * 0.96, L * 0.46, 0])));   // pasak sendi di kedua sisi
        if (c.sirip) { const ru = c.sirip * (c.nama === 'ekor' ? sin(PI * (0.38 + 0.56 * (i + 0.5) / c.n)) : 0.8); if (ru > 0.03) lempeng(q, at.map((w, j) => w * r * 0.84 + e.getComponent(j) * 0.42), ru, klan[i % 2], -0.28); } else q.add(ihBall(r * 0.22, 10, 7), M.emas, titik(F, [0, L * 0.45, r * 0.94]));
        q.into(g); g.position.copy(a0); makhluk.add(g); const w = { g, a: a0.clone(), u: (i + 0.5) / c.n, n: i }; rangka.push([g, RAKIT + c.t + i * 0.11 - (rangka.length % 5) * 0.10]); if (c.kibas) kibas.push(w);
      }
    });
    (Q.hiasan || []).forEach((c, i) => {
      const g = new THREE.Group(), q = ihBin(), p0 = c.dari || c.p; if (c.bentuk === 'tanduk') { const z = c.ke.map((w, j) => w - c.dari[j]), L = vv(z).length(), m = [z[0] * 0.55, z[1] * 0.55 - L * 0.05, z[2] * 0.55]; q.add(ihBone([[0, c.r * 1.25], [0.25, c.r * 1.05], [1, c.r * 0.82]], [0, 0, 0], m, 14, 5), gading); q.add(ihBone([[0, c.r * 0.82], [0.6, c.r * 0.60], [1, c.r * 0.46]], m, z, 14, 5), gading); q.add(new THREE.TorusGeometry(c.r * 1.22, c.r * 0.26, 8, 24).applyMatrix4(acuan([0, 0, 0], m, [0, 0, 1]).multiply(new THREE.Matrix4().makeRotationX(PI / 2))), M.emas); }
      else { const sh = new THREE.Shape(), n = 9; for (let j = 0; j <= n * 8; j++) { const f = j / (n * 8), a2 = -2.05 + f * 4.10, r2 = c.r * (0.90 + 0.10 * abs(sin(f * n * PI))); sh[j ? 'lineTo' : 'moveTo'](sin(a2) * r2, cos(a2) * r2); } sh.closePath(); const ge = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 2 }); ge.rotateX(-0.24); q.add(ge, klan[1]); for (let j = 0; j < 9; j++) { const a2 = -1.84 + j / 8 * 3.68; q.add(ihBall(c.r * 0.055, 10, 8), M.emas, [sin(a2) * c.r * 0.82, cos(a2) * c.r * 0.80, 0.05 + cos(a2) * -0.0]); q.add(ihBone([[0, c.r * 0.030], [1, c.r * 0.018]], [sin(a2) * c.r * 0.30, cos(a2) * c.r * 0.30, 0.03], [sin(a2) * c.r * 0.74, cos(a2) * c.r * 0.74, 0.045 - cos(a2) * c.r * 0.18], 8, 2), M.baja); } }
      q.into(g); g.position.set(...p0); makhluk.add(g); rangka.push([g, KUNCI - 0.9 + i * 0.08 - (rangka.length % 5) * 0.10]); if (c.ekor) kibas.push({ g, a: vv(p0), u: 1, n: 9 });
    });
    // kilat kunci: cincin cahaya di tiap titik temu
    const kilat = P.map((x) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 6, 30), new THREE.MeshBasicMaterial({ color: x.R.hex.clone().lerp(new THREE.Color(0xffffff), 0.45), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); m.visible = false; makhluk.add(m); return m; });
    const riak = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.90, 1, 72), new THREE.MeshBasicMaterial({ color: 0xffe3a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -PI / 2; m.position.y = 0.012; root.add(m); return m; });

    const detak = (T) => { const n = max(0, (T - BUKA) * 2), i = Math.floor(n); return i + S01(0.0, 0.42, n - i); };   // dua detak tiap detik, seperti jarum jam
    const X1 = new V3(), X3 = new V3(), qJ = new THREE.Quaternion(), Mi = new THREE.Matrix4(), Ei = new THREE.Euler(), Qi = new THREE.Quaternion(), dp = new V3();
    function pose(T, t) {
      t = t === undefined ? T : t; const dt1 = detak(min(T, KUNCI)), putarC = dt1 * TAU / 48, temu = S01(0.15, 1.0, T) * (1 - S01(BUKA, BUKA + 0.6, T));
      P.forEach((x, i) => {
        const buka = S01(x.t1, x.t1 + 1.25, T), u = klem((T - x.t2) / x.lama), masuk = S01(0, 1, u), s = x.sudut + putarC * (x.r === inti ? -0.5 : 1);
        X1.set(sin(s) * x.r, cos(s) * x.r, x.r === inti ? 0.14 : 0.06).add(vv(pusatJam)); X1.sub(dp.set(...x.tengah).multiplyScalar(x.kJam));
        x.g.position.lerpVectors(x.p0, X1, buka); x.g.position.z += sin(buka * PI) * 0.45; x.g.position.y += temu * 0.02 * sin(T * 9 + i);
        qJ.setFromEuler(Ei.set(0, 0.30 * sin(s * 2 + i), 0)); x.g.quaternion.copy(x.q0).slerp(qJ, buka); let k = 1 + (x.kJam - 1) * buka;
        if (u > 0) { X3.copy(x.g.position); x.g.position.lerp(x.p2, masuk); const l = sin(masuk * PI); x.g.position.z += l * 0.40; x.g.quaternion.slerp(x.q2, masuk); k += (x.k2 - k) * masuk; const e = klem((T - x.t2 - x.lama) / 0.5); if (u >= 1 && e < 1) k *= 1 + 0.07 * sin(e * PI * 3) * (1 - e); }
        x.g.scale.setScalar(k); const f = klem((T - x.t2 - x.lama * 0.92) / 0.45), m = kilat[i]; m.visible = f > 0 && f < 1; if (m.visible) { m.position.copy(x.p2); m.scale.setScalar(0.6 + 2.2 * f); m.material.opacity = (1 - f) * 0.9; }
      });
      [A, B].forEach((R) => { const k = 1 - S01(BUKA - 0.5, BUKA + 0.1, T); R.hias.visible = k > 0.01; R.hias.position.copy(R.h0); R.hias.scale.setScalar(max(0.001, k)); });
      rangka.forEach(([g, w0], i) => { const k = pegas(klem((T - w0 - (i % 5) * 0.10) / 0.9)); g.visible = k > 0.001; g.scale.setScalar(max(0.001, k)); });
      const j = S01(BUKA + 0.5, JAM - 0.9, T) * (1 - S01(RAKIT + 2.4, KUNCI - 0.3, T)); jam.visible = j > 0.002; jam.scale.setScalar(max(0.001, 0.35 + 0.65 * j) * (j > 0.002 ? 1 : 0.001)); jam.position.z = -0.62 - (1 - j) * 1.6; jam.position.y = pusatJam[1] - (1 - j) * tinggi * 0.5; gigi.forEach((g) => { g.rotation.z = -putarC * 1.5 * g.userData.arah; });
      bt.forEach((q, i) => { const k = S01(q.mulai, q.mulai + 0.9, T) * (1 - S01(q.pulang, q.pulang + 0.7, T)), a2 = q.a + putarC * 2 * (i % 2 ? 1 : -1), dr = T < RAKIT ? q.dari.h0 : vv(Q.pB); dp.set(pusatJam[0] + sin(a2) * q.r, pusatJam[1] + cos(a2) * q.r, q.z); X3.copy(dr).lerp(dp, k); Qi.setFromEuler(Ei.set(q.s + T * 1.7, q.s * 2 + T * 1.1, 0)); Mi.compose(X3, Qi, dp.setScalar(max(0.0001, k * q.k))); baut.setMatrixAt(i, Mi); }); baut.instanceMatrix.needsUpdate = true; baut.visible = T > BUKA && T < KUNCI + 1;
      const jadi = S01(KUNCI, KUNCI + 0.25, T), hentak = jadi * (1 - S01(KUNCI + 0.25, KUNCI + 0.9, T)), hidup = S01(KUNCI + 0.9, D, T);
      makhluk.position.y = -0.035 * hentak * (UDARA.includes(pola) ? 0 : 1) + (UDARA.includes(pola) ? hidup * 0.05 * sin(t * 1.6) : 0); makhluk.scale.set(1 + 0.035 * hentak, 1 - 0.05 * hentak, 1 + 0.035 * hentak);
      if (hidup > 0) P.forEach((x, i) => { const n = x.jenis === 'kepala' ? 0.05 * sin(t * 1.3 + i) : x.jenis === 'lengan' && !Q.T.get(x).kaki ? 0.07 * sin(t * 1.6 + x.sisi) : x.jenis === 'sayap' ? 0.09 * sin(t * 3.4 + (x.R === B ? 0.9 : 0)) * x.sisi : 0; if (n) x.g.quaternion.multiply(Qi.setFromEuler(x.jenis === 'kepala' ? Ei.set(0, n * hidup, n * 0.5 * hidup) : x.jenis === 'lengan' ? Ei.set(n * hidup, 0, 0) : Ei.set(0, n * hidup, 0))); });
      kibas.forEach((w) => { const am = Q.W * 0.42 * Math.pow(w.u, 1.7) * hidup, f = sin(t * 1.5 - w.n * 0.34) * am, df = cos(t * 1.5 - w.n * 0.34) * am; w.g.position.set(w.a.x + f, w.a.y, w.a.z); w.g.rotation.y = -df * 0.42; });
      riak.forEach((m, i) => { const f = klem((T - KUNCI - i * 0.18) / 1.0); m.visible = f > 0 && f < 1; m.scale.setScalar(0.3 + 2.0 * f); m.material.opacity = 0.7 * (1 - f); });
      [A, B].forEach((R) => R.spin.forEach((q) => { if (q.zSpin) q.mesh.rotation.z = t * q.dir * 2; else q.mesh.rotation.y = t * q.dir * 2; }));
    }
    // kotak tiga babak untuk kamera
    const ukurKotak = (T) => { pose(T); makhluk.updateMatrixWorld(true); const q = new THREE.Box3(); P.forEach((x) => q.expandByObject(x.g)); if (T >= D) rangka.forEach((x) => q.expandByObject(x[0])); return { min: q.min.toArray(), max: q.max.toArray() }; };
    const kotak = { awal: ukurKotak(0), jam: { min: [-RX * 1.22, pusatJam[1] - RX * 1.28, -0.5], max: [RX * 1.22, pusatJam[1] + RX * 1.28, 0.5] }, akhir: ukurKotak(D) };
    { const palet = new Map(), putar = new Set(A.spin.concat(B.spin).map((q) => q.mesh)); P.forEach((x) => padatkan(x.g, putar, palet)); rangka.forEach(([g]) => padatkan(g, null, palet)); gigi.forEach((g) => padatkan(g, null, palet)); }
    // kaki tidak boleh menembus lantai dan makhluk darat harus menyentuhnya
    const bulat = (x) => (Array.isArray(x) ? x.map(bulat) : Math.round(x * 1e4) / 1e4), hitung = (j) => P.filter((x) => x.jenis === j).length;
    const resep = { skema: 'infinite-hub/gabung@1', robot: [A, B].map((R) => ({ nama: DOORS[R.d].name, pintu: R.d + 1, fase: FASE[fase], opsi: R.v })), benih: nomor, pola, jumlah: { badan: 2, kepala: hitung('kepala'), lengan: P.filter((x) => x.jenis === 'lengan' && !Q.T.get(x).kaki).length, kaki: P.filter((x) => x.jenis === 'kaki' || Q.T.get(x).kaki).length, sayap: hitung('sayap') }, bagian: P.map((x) => { const t = Q.T.get(x); return { robot: DOORS[x.R.d].name, part: x.jenis, letak: bulat(t.p), putaran: bulat(t.e), skala: bulat(t.k) }; }), ruas: (Q.rantai || []).map((c) => ({ nama: c.nama, titik: bulat(c.P), jariAwal: bulat(c.r0), jariAkhir: bulat(c.r1), jumlah: c.n, sirip: bulat(c.sirip) })), hiasan: (Q.hiasan || []).map((c) => Object.assign({}, c, c.p ? { p: bulat(c.p) } : { dari: bulat(c.dari), ke: bulat(c.ke) }, { r: bulat(c.r) })), sambungan: Q.tiang.concat(Q.kunci).map((q) => ({ dari: bulat(q[0]), ke: bulat(q[1]), jari: bulat(q[2]) })), tapak: bulat(Q.tapak), titikBerat: bulat(Q.berat), cadanganImbang: bulat(Q.sisa), lantai: bulat(kotak.akhir.min[1]), periksa: periksa(Q) };
    const kejadian = P.map((x) => [x.t2 + x.lama, x.jenis === 'badan' || x.jenis === 'kepala' ? 'dok' : 'klik']).concat(P.map((x) => [x.t1, 'lepas']), [[KUNCI, 'dok']]);
    for (let T = BUKA + 0.5; T < KUNCI; T += 0.5) kejadian.push([T, 'detak']);
    pose(0);
    return { root, makhluk, jam, pose, D, kotak, resep, kejadian, pusatJam, buang() { const g = new THREE.Group(); g.add(root); disposeHierarchy(g); } };
  }

  // =========================================================================
  // ADEGAN, KAMERA, TOMBOL
  // =========================================================================
  const S = { open: false, a: 0, b: 6, fase: 0, v: 'A', w: 'A', benih: 0, pola: 0 }; let A = null, ui = null, bayang = null, lensa = null, lambat = 0;
  const TENANG = matchMedia('(prefers-reduced-motion: reduce)');
  function bangun() {
    const sc = new THREE.Scene(), c = document.createElement('canvas'); c.width = 8; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); [[0, '#16213f'], [0.5, '#35508a'], [0.72, '#6f8ec0'], [1, '#3c5484']].forEach(([k, w]) => g.addColorStop(k, w)); x.fillStyle = g; x.fillRect(0, 0, 8, 256);
    const latar = new THREE.CanvasTexture(c); latar.encoding = THREE.sRGBEncoding; sc.background = latar; sc.environment = scene.environment;
    const hemi = new THREE.HemisphereLight(0xeaf0ff, 0x4a5670, 0.55), a = new THREE.DirectionalLight(0xfff0dc, 1.55), b = new THREE.DirectionalLight(0x9fc4ff, 0.5), d = new THREE.DirectionalLight(0xffc890, 1.0); a.position.set(2.8, 6.2, 4.6); b.position.set(-6, 3, 5); d.position.set(0, 5, -8); sc.add(hemi, a, a.target, b, d);
    a.castShadow = true; const n = hp() ? 1024 : 2048; a.shadow.mapSize.set(n, n); a.shadow.radius = 3; a.shadow.bias = -0.0006; a.shadow.normalBias = 0.02; Object.assign(a.shadow.camera, { left: -2.6, right: 2.6, top: 3.4, bottom: -2.2, near: 0.5, far: 18 }); a.shadow.camera.updateProjectionMatrix(); a.target.position.set(0, 1, 0);
    // lantai bengkel: piring jam dengan dua belas tanda
    const lt = ihBin(), m1 = logam('#48608f', 0.25, 0.55), m2 = logam('#33476f', 0.3, 0.5), em = logam('#d49a32', 0.8, 0.3), piring = new THREE.Group(); lt.add(new THREE.CylinderGeometry(2.15, 2.22, 0.10, 80), m2, [0, -0.055, 0]); lt.add(new THREE.CylinderGeometry(1.92, 1.92, 0.012, 80), m1, [0, -0.006, 0]); lt.add(new THREE.TorusGeometry(1.93, 0.016, 8, 96).rotateX(PI / 2), em, [0, 0, 0]);
    for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; lt.add(ihBone([[0, 0.020, 0.008], [1, 0.020, 0.008]], [sin(q) * 1.66, 0.002, cos(q) * 1.66], [sin(q) * (i % 3 ? 1.80 : 1.50), 0.002, cos(q) * (i % 3 ? 1.80 : 1.50)], 8, 1), em); } lt.into(piring); sc.add(piring);
    A = { sc, lampu: a, kam: new THREE.PerspectiveCamera(28, 1, 0.05, 60), T: 0, arah: 0, t: 0, yaw: 0, pitch: 0.10, putar: 0, guncang: 0, piring };
    bayang = { on: renderer.shadowMap.enabled, tipe: renderer.shadowMap.type }; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; lensa = window.LENSA ? window.LENSA(THREE, renderer) : null; lambat = 0;
    pasang();
  }
  function pasang() {
    if (A.G) { A.sc.remove(A.G.root); A.G.buang(); A.G = null; }
    A.G = buat(S.a, S.b, { fase: S.fase, opsi: S.v, opsiB: S.w, benih: S.benih, pola: S.pola ? POLA[S.pola - 1] : '' }); A.sc.add(A.G.root); if (S.pola) { S.pola = POLA.indexOf(A.G.resep.pola) + 1; ui.pilih[3].segar(); }
    A.sc.traverse((m) => { if (!m.isMesh) return; const q = Array.isArray(m.material) ? m.material[0] : m.material, tembus = q.transparent || q.isMeshBasicMaterial; m.castShadow = !tembus && !A.piring.getObjectById(m.id); m.receiveShadow = !tembus; }); if (lensa) lensa.tandai(A.sc);
    // piring lantai dan bayangannya mengikuti lebar tapak, jadi makhluk besar tetap berdiri di dalamnya
    const K = A.G.kotak, R = max(1.9, ...[K.awal, K.akhir].map((q) => max(abs(q.min[0]), q.max[0], abs(q.min[2]), q.max[2]) + 0.15)), tg = max(K.jam.max[1], K.akhir.max[1]), c = A.lampu.shadow.camera; A.piring.scale.set(R / 1.9, 1, R / 1.9); const L = max(2.6, R * 1.15, tg * 0.62);
    Object.assign(c, { left: -L, right: L, top: L * 1.1, bottom: -L, near: 0.5, far: 10 + L * 3 }); c.updateProjectionMatrix(); A.lampu.target.position.set(0, tg * 0.42, 0); A.lampu.position.set(L * 1.05, tg * 0.42 + L * 2, L * 1.7);
    A.T = 0; A.arah = 0; A.putar = 0; A.G.pose(0);
  }
  function ukuran() {
    const W = window.innerWidth, H = window.innerHeight, pendek = H < 500 && W > H, a = ui.atas.getBoundingClientRect(), b = ui.bawah.getBoundingClientRect(), p = pendek ? { W, H, atas: 0, bawah: H, w: W - (a.width + b.width + 60), geser: (a.width - b.width) / 2 } : { W, H, atas: a.bottom + 4, bawah: b.top - 4, w: W, geser: 0 }, k = A.kam;
    A.pita = p; k.aspect = W / H; k.setViewOffset(W, H, -p.geser, -((p.atas + p.bawah) / 2 - H / 2), W, H); k.updateProjectionMatrix(); renderer.setPixelRatio(min(window.devicePixelRatio || 1, W < 900 ? 1.5 : 2)); renderer.setSize(W, H);
  }
  // Kamera: fungsi dari T dan sudut yang dipilih jari. Bagian akhir berjalan mengelilingi makhluk barunya
  function kamera() {
    const T = A.T, p = A.pita, K = A.G.kotak, tan = Math.tan(A.kam.fov * PI / 360), h = max(80, p.bawah - p.atas), sisiAkhir = DINO.includes(A.G.resep.pola) ? -0.80 : -0.52, muat = (q, y) => { const dx = q.max[0] - q.min[0], dz = q.max[2] - q.min[2], sy = abs(sin(y)), cy = cos(y), w = (dx * cy + dz * sy) * 0.94, t = q.max[1] - q.min[1]; return [[0, (q.max[1] + q.min[1]) / 2, (q.max[2] + q.min[2]) / 2], max(t * 1.10 / 2 / tan * (p.H / h), w * 1.10 / 2 / tan * (p.H / p.w)) + (dz * cy + dx * sy) * 0.32]; };
    const a = muat(K.awal, 0), b = muat(K.jam, 0), c = muat(K.akhir, sisiAkhir), u = S01(BUKA, BUKA + 2.4, T), v = S01(RAKIT + 2.2, KUNCI + 0.8, T), L = (x, y, k) => x + (y - x) * k, tuju = [0, 1, 2].map((i) => L(L(a[0][i], b[0][i], u), c[0][i], v)), jauh = L(L(a[1], b[1], u), c[1], v);
    const yaw = A.yaw + A.putar + L(L(0, -0.16 + 0.05 * (T - JAM), u), sisiAkhir, v) + (A.arah > 0 ? -0.9 * (1 - S01(KUNCI - 2.2, D, T)) * v : 0), pitch = A.pitch + 0.06 * v, g = TENANG.matches ? 0 : A.guncang * 0.012 * sin(A.t * 46);
    A.kam.position.set(tuju[0] + sin(yaw) * cos(pitch) * jauh, tuju[1] + sin(pitch) * jauh + g, tuju[2] + cos(yaw) * cos(pitch) * jauh); A.kam.lookAt(tuju[0], tuju[1] + g, tuju[2]); A.jauh = jauh;
  }
  function peristiwa(dari, sampai) {
    const maju = sampai > dari, lo = min(dari, sampai), hi = max(dari, sampai); let n = 0;
    A.G.kejadian.forEach(([t, j]) => { if (t <= lo || t > hi || n > 2) return; n++; if (j === 'dok' && maju) A.guncang = t === KUNCI ? 1.6 : 0.5; if (!IH.klan || !IH.klan.mesin) return; if (j === 'detak') IH.klan.mesin('klik', 79, 0.05); else IH.klan.mesin(j === 'lepas' ? 'klik' : j, j === 'dok' ? (maju ? 43 : 52) : j === 'klik' ? 88 : 72, j === 'dok' ? 0.36 : 0.09); });
    if (maju && sampai >= D && IH.klan && IH.klan.on) { try { IH.klan.tema([DOORS[S.a].id, DOORS[S.b].id], { phase: S.fase }); } catch (e) {} }
  }
  function ke(T) { const d = A.T; A.T = max(0, min(D, T)); if (A.T !== d) peristiwa(d, A.T); }
  function gambarBingkai() {
    A.G.pose(A.T, A.T >= D ? D + (A.t - (A.mulaiHidup || A.t)) : A.T); kamera();
    if (lensa) { const z = renderer.getPixelRatio(); lensa.gambar(A.sc, A.kam, Math.floor(window.innerWidth * z), Math.floor(window.innerHeight * z), { fokus: A.jauh, near: max(0.3, A.jauh - 4), far: A.jauh + 9, jari: 0.20, mulai: 1.1, panjang: 4.5, lunak: 0.8, kontras: 0.16, jenuh: 1.06, tepi: 0.20, gelap: 0.8, penuh: lambat < 40 }); } else renderer.render(A.sc, A.kam);
  }
  function maju(dt) {
    A.t += dt; lambat = lambat >= 40 ? 40 : max(0, lambat + (dt > 0.042 ? 1 : -2));   // HP yang berat melepas lensa dulu, bayangannya tetap
    if (A.arah) { ke(A.T + A.arah * dt * (A.arah < 0 ? 1.5 : 1)); if ((A.arah > 0 && A.T >= D) || (A.arah < 0 && A.T <= 0)) { A.arah = 0; A.mulaiHidup = A.t; teks(); } ui.geser.value = String(Math.round(A.T / D * 200)); }
    A.guncang *= Math.exp(-dt * 6); if (!A.seret && !A.arah && A.T >= D && !TENANG.matches) A.putar = 0.34 * sin((A.t - (A.mulaiHidup || A.t)) * 0.32); gambarBingkai();
  }
  function ambilAlih(clock) {
    const dt = min(clock.getDelta(), 0.05); if (!S.open) return false;
    try { maju(dt); } catch (e) { console.warn('[IH] gabung', e); IH.ui.toast('Mode gabung berhenti karena kendala gambar.'); close(); }
    return true;
  }
  const nama = (i) => DOORS[i].name;
  function teks() {
    const R = A.G.resep, J = R.jumlah, n = [[J.kaki, 'kaki'], [J.lengan, 'lengan'], [J.sayap, 'sayap']].filter((q) => q[0]).map((q) => q.join(' ')).join(', ');
    ui.judul.textContent = `${nama(S.a)} + ${nama(S.b)}`;
    ui.isi.textContent = A.arah > 0 ? 'Semua part terurai seperti isi jam, lalu mencari tempat barunya.' : A.arah < 0 ? 'Tiap part pulang ke pemiliknya.' : A.T >= D * 0.95 ? `${NAMA[R.pola]}: ${KATA[R.pola]}. ${n}.` : 'Pilih dua robot, lalu ketuk Gabungkan.';
    ui.utama.textContent = A.arah > 0 || (!A.arah && A.T > D * 0.5) ? 'Pisahkan' : 'Gabungkan';
  }
  function utama() { A.arah = A.arah ? -A.arah : A.T > D * 0.5 ? -1 : 1; A.putar = 0; teks(); }
  function ganti(jalan) {   // bangun ulang di bingkai berikutnya supaya tulisannya sempat muncul
    ui.isi.textContent = 'Menyiapkan part'; const no = (S.no = (S.no || 0) + 1);
    setTimeout(() => { if (!S.open || S.no !== no) return; try { pasang(); if (jalan) { A.T = jalan; A.arah = 1; } ui.geser.value = String(Math.round(A.T / D * 200)); teks(); } catch (e) { console.warn('[IH] gabung', e); IH.ui.toast('Pasangan ini gagal dibangun di perangkat ini.'); close(); } }, 40);
  }
  function buatUI() {
    const root = el('div'); root.id = 'ih-gabung'; root.className = 'ih-adegan bongkar gabung'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Gabungkan dua robot');
    const atas = el('div', 'atas'), judul = el('h2', '', ''), isi = el('p'); isi.setAttribute('aria-live', 'polite'); atas.append(judul, isi);
    const bawah = el('div', 'bawah kendali'), b1 = el('div', 'ih-row'), b2 = el('div', 'ih-row'), pilih = (label, L, kini, set) => { const s = el('select'); s.setAttribute('aria-label', label); L.forEach((n, i) => { const o = el('option', '', n); o.value = String(i); s.append(o); }); s.value = String(kini()); s.addEventListener('change', () => { set(+s.value); ganti(); }); s.segar = () => { s.value = String(kini()); }; b1.append(s); return s; };
    const N = DOORS.slice(0, 8).map((d) => d.name), tukar = (k, x) => { const y = k === 'a' ? 'b' : 'a'; if (S[y] === x) S[y] = S[k]; S[k] = x; S.w = S.v; ui.pilih.forEach((q) => q.segar()); };   // memilih robot yang sama berarti bertukar tempat
    const pl = [pilih('Robot atas', N, () => S.a, (x) => tukar('a', x)), pilih('Robot bawah', N, () => S.b, (x) => tukar('b', x)), pilih('Fase', FASE, () => S.fase, (x) => { S.fase = x; }), pilih('Bentuk', ['Kejutan'].concat(POLA.map((q) => NAMA[q])), () => S.pola, (x) => { S.pola = x; S.benih = 0; })];
    const geser = el('input'); geser.type = 'range'; geser.min = '0'; geser.max = '200'; geser.value = '0'; geser.setAttribute('aria-label', 'Jalannya penggabungan'); geser.addEventListener('input', () => { A.arah = 0; ke(+geser.value / 200 * D); A.mulaiHidup = A.t; teks(); });
    const tU = btn('Gabungkan', 'big gold', utama), tB = btn('Bentuk lain', 'big', () => { const i = POLA.indexOf(A.G.resep.pola); S.pola = (i + 1) % POLA.length + 1; ui.pilih[3].segar(); ganti(RAKIT - 0.3); }), tT = btn('Tutup', 'big', () => close()); b2.append(tU, tB, tT); bawah.append(b1, geser, b2); root.append(atas, bawah); document.body.append(root);
    const gaya = el('style'); gaya.textContent = '.gabung .kendali .ih-row:first-child{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(100%,420px);gap:6px}@media(max-height:499px) and (orientation:landscape){.ih-adegan.gabung{background:none;text-shadow:0 1px 6px #10204a}.ih-adegan.gabung .bawah{width:256px;gap:6px}.gabung .kendali .ih-row{flex-wrap:wrap}}.gabung .kendali select{min-height:44px;width:100%;min-width:0;padding:0 6px;border:0;border-radius:12px;background:#fff;color:#21183d;font:600 15px/1 inherit;font-family:inherit}.gabung .kendali .ih-btn{min-height:44px;padding-inline:14px}'; document.head.append(gaya);
    ui = { root, atas, judul, isi, bawah, geser, utama: tU, pilih: pl }; let p0 = null;
    root.addEventListener('pointerdown', (e) => { if (e.target !== root || !A) return; p0 = [e.clientX, e.clientY]; A.seret = true; try { root.setPointerCapture(e.pointerId); } catch (x) {} });
    root.addEventListener('pointermove', (e) => { if (!p0 || !A) return; A.yaw -= (e.clientX - p0[0]) * 0.010; A.pitch = max(-0.02, min(0.9, A.pitch + (e.clientY - p0[1]) * 0.006)); p0 = [e.clientX, e.clientY]; });
    ['pointerup', 'pointercancel'].forEach((n) => root.addEventListener(n, () => { p0 = null; if (A) A.seret = false; })); window.addEventListener('resize', () => { if (S.open) ukuran(); });
  }
  function open(o) {
    if (S.open) return; if (typeof THREE === 'undefined' || !renderer || !scene) { IH.ui.toast('Panggung 3D belum siap.'); return; }
    if (IH.directorActive) { IH.ui.toast('Tutup Mode Sutradara dulu.'); return; }
    const h = currentDoorIdx < 8 ? currentDoorIdx : 0; S.a = h; if (S.b === h) S.b = (h + 6) % 8; S.fase = min(3, currentPhaseIdx); S.v = S.w = currentVariant; Object.assign(S, o || {}); if (S.a === S.b) S.b = (S.a + 1) % 8;
    IH.ui.close(); if (IH.imersif) IH.imersif.exit(); if (IH.score) { IH.score.ensure(); IH.score.stopAll(); } if (!ui) buatUI(); ui.pilih.forEach((q) => q.segar());
    IH.directorActive = true; S.open = true; document.body.classList.add('ih-adegan-on'); ui.root.hidden = false; ui.geser.value = '0'; ui.judul.textContent = `${nama(S.a)} + ${nama(S.b)}`; ui.isi.textContent = 'Menyiapkan part';
    try { bangun(); teks(); ukuran(); kamera(); } catch (e) { console.warn('[IH] gabung', e); IH.ui.toast('Mode gabung gagal dibuka di perangkat ini.'); close(); return; }
    IH.takeover = ambilAlih; try { ui.utama.focus({ preventScroll: true }); } catch (e) {}
  }
  function close() {
    if (!S.open) return; S.open = false; IH.takeover = null; IH.directorActive = false; if (IH.klan) IH.klan.stop();
    try { if (A) { const l = A.lampu; if (l && l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; } if (A.G) { A.sc.remove(A.G.root); A.G.buang(); } const g = new THREE.Group(); g.add(A.piring); disposeHierarchy(g); if (A.sc.background) A.sc.background.dispose(); A.sc.environment = null; } } catch (e) { console.warn('[IH] gabung', e); }
    if (lensa) lensa.buang(); lensa = null; A = null; if (bayang) { renderer.shadowMap.enabled = bayang.on; renderer.shadowMap.type = bayang.tipe; }
    ui.root.hidden = true; document.body.classList.remove('ih-adegan-on'); camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight);
    try { adjustCameraForMode(); refitStageNow(); } catch (e) {} if (IH.score) IH.score.resume(); IH.focusBack('btn-alat');
  }
  const sebelum = IH.blockKeys;
  IH.blockKeys = (e) => { if (!S.open) return sebelum ? sebelum(e) : false; if (e.ctrlKey || e.metaKey || e.altKey) return true; if (e.key === 'Escape') { e.preventDefault(); close(); } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target === ui.root) { e.preventDefault(); A.yaw += e.key === 'ArrowLeft' ? -0.2 : 0.2; } return true; };
  window.addEventListener('hashchange', () => { if (S.open) close(); });
  IH.gabung = { open, close, utama, buat, periksa, POLA, D, ke: (T) => { A.arah = 0; ke(T); A.mulaiHidup = A.t; ui.geser.value = String(Math.round(A.T / D * 200)); teks(); gambarBingkai(); }, set: (o) => { Object.assign(S, o); pasang(); teks(); }, get aktif() { return S.open; }, get adegan() { return A; }, get resep() { return A && A.G.resep; } };
})();
