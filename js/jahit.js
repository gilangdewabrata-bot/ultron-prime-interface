// =========================================================================
// JAHIT (v13.9.0): satu adegan berisi ratusan potongan kecil digambar dengan beberapa perintah saja. Rupa dan geraknya tidak berubah.
//   diam     : potongan yang tidak pernah bergerak dijahit per petak ruang, supaya petak di luar bidikan tetap bisa dilewati.
//   bergerak : potongan satu rombongan (kulkas, Sparky, meja) dijahit jadi satu jala. Tiap titik mencatat nomor bagiannya,
//              dan letak semua bagian dikirim sebagai satu daftar angka per bingkai. Sendi, putaran, dan gepengnya tetap sendiri-sendiri.
//   warna    : warna, kasar, logam, pijar, dan kuat pantulan dicatat di titik, jadi satu bahan palet menggambar semuanya.
// Kaca, sprite, bahan bertekstur yang berdiri sendiri, dan titik berwarna tidak dijahit.
// Pemakaian: const J = IH.jahit(akar, { gerak, nyala, rombongan, petak }); lalu J.perbarui() setelah pose dipasang, sebelum menggambar.
//   akar      : Group di titik nol dunia.                 gerak : Set benda yang letak, ukuran, atau tampaknya berubah.
//   nyala     : Set bahan yang emissiveIntensity-nya berubah. rombongan : [[benda, ...], ...] yang dijahit bersama.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {};
  const PIJAR = 8, KECIL = 2500, MUAT = 40;      // MUAT: bagian bergerak per jala. 40 x 4 vec4 aman untuk HP dengan 256 angka uniform
  const PETA = ['normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'bumpMap', 'alphaMap', 'envMap', 'aoMap', 'lightMap', 'displacementMap', 'clearcoatMap', 'clearcoatNormalMap', 'clearcoatRoughnessMap', 'transmissionMap', 'specularMap'];
  const klem = (x) => Math.max(0, Math.min(1, x)), U16 = (x) => Math.round(klem(x) * 65535);

  // ---------- kode gambar ----------
  const LETAK = `attribute vec4 aBagian; uniform vec4 uBagian[${MUAT * 4}];
    vec3 letakBagian(vec3 p){ int j = int(aBagian.x + 0.5) * 4; vec4 q = vec4(p, 1.0); return vec3(dot(uBagian[j], q), dot(uBagian[j + 1], q), dot(uBagian[j + 2], q)); }
    vec3 arahBagian(vec3 n){ int j = int(aBagian.x + 0.5) * 4; vec3 a = uBagian[j].xyz, b = uBagian[j + 1].xyz, c = uBagian[j + 2].xyz, x = vec3(a.x, b.x, c.x), y = vec3(a.y, b.y, c.y), z = vec3(a.z, b.z, c.z), k = cross(y, z); return (k * n.x + cross(z, x) * n.y + cross(x, y) * n.z) * sign(dot(x, k)); }\n`;
  const pasangLetak = (h, U, arah) => { h.uniforms.uBagian = U; h.vertexShader = LETAK + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = letakBagian(transformed);'); if (arah) h.vertexShader = h.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = arahBagian(objectNormal);'); };
  function palet(a, U) {
    const o = { side: a.side === THREE.DoubleSide ? THREE.DoubleSide : THREE.FrontSide, toneMapped: a.toneMapped, fog: a.fog, depthTest: a.depthTest, depthWrite: a.depthWrite, map: a.map || null, color: 0xffffff };
    if (a.isMeshBasicMaterial) {
      const m = new THREE.MeshBasicMaterial(o); m.onBeforeCompile = (h) => { pasangLetak(h, U, false); h.vertexShader = 'attribute vec4 aWarna; varying vec4 vWarna;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWarna = aWarna;'); h.fragmentShader = 'varying vec4 vWarna;\n' + h.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vWarna.rgb;'); };
      m.customProgramCacheKey = () => 'ih-jahit-polos'; return m;
    }
    Object.assign(o, { roughness: 1, metalness: 1, envMapIntensity: 1 });
    const m = a.isMeshPhysicalMaterial ? new THREE.MeshPhysicalMaterial(Object.assign(o, { clearcoat: a.clearcoat, clearcoatRoughness: a.clearcoatRoughness, reflectivity: a.reflectivity })) : new THREE.MeshStandardMaterial(o);
    m.onBeforeCompile = (h) => {
      pasangLetak(h, U, true);
      h.vertexShader = `attribute vec4 aWarna, aPijar; varying vec4 vWarna, vPijar; varying float vPantul;\n` + h.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nvWarna = aWarna; vPijar = vec4(aPijar.rgb * uBagian[int(aBagian.x + 0.5) * 4 + 3].x, aPijar.a); vPantul = aBagian.y * 0.01;`);
      h.fragmentShader = 'varying vec4 vWarna, vPijar; varying float vPantul;\n' + h.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vWarna.rgb;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= vWarna.a;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= vPijar.a;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vPijar.rgb;')
        .replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replace(/\* envMapIntensity/g, '* envMapIntensity * vPantul'));
    };
    m.customProgramCacheKey = () => 'ih-jahit'; return m;
  }
  // kedalaman: dipakai untuk bayangan (js/sinema.js memakainya juga untuk celah dan fokus)
  function bahanDalam(U) { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); m.blending = THREE.NoBlending; m.onBeforeCompile = (h) => pasangLetak(h, U, false); m.customProgramCacheKey = () => 'ih-jahit-dalam'; return m; }

  // ---------- pilih ----------
  function kunci(m) {   // kosong = tidak bisa dijahit
    if (!m || Array.isArray(m) || m.transparent || m.opacity < 1 || !(m.isMeshStandardMaterial || m.isMeshBasicMaterial) || m.vertexColors || m.flatShading || m.wireframe || m.alphaTest || !m.visible || m.transmission || m.sheen || m.polygonOffset || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile || PETA.some((k) => m[k])) return '';
    const c = m.color, e = m.emissive; if (Math.max(c.r, c.g, c.b) > 1 || (e && Math.max(e.r, e.g, e.b) * m.emissiveIntensity > PIJAR) || (m.envMapIntensity || 0) > 2.55) return '';
    return [m.type, m.side === THREE.DoubleSide ? 2 : 0, m.toneMapped, m.fog, m.depthTest, m.depthWrite, m.clearcoat || 0, m.clearcoat ? m.clearcoatRoughness : 0, m.isMeshPhysicalMaterial ? m.reflectivity : 0, m.map ? m.map.uuid : ''].join('|');
  }
  const bisa = (o) => { const q = o.geometry; return o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && q.attributes.position && !q.attributes.position.isInterleavedBufferAttribute && !q.morphAttributes.position && q.drawRange.count === Infinity && o.onBeforeRender === THREE.Object3D.prototype.onBeforeRender && (o.material.isMeshBasicMaterial || q.attributes.normal); };

  // ---------- susun satu jala dari daftar [benda, matriks, nomor bagian, nyala] ----------
  function susun(daftar) {
    let nv = 0, ni = 0; daftar.forEach(([o]) => { const q = o.geometry, c = q.attributes.position.count; nv += c; ni += q.index ? q.index.count : c; });
    const a0 = daftar[0][0].material, polos = a0.isMeshBasicMaterial, P = new Float32Array(nv * 3), W = new Uint16Array(nv * 4), G = new Uint8Array(nv * 4), N = polos ? null : new Float32Array(nv * 3), E = polos ? null : new Uint16Array(nv * 4), T = a0.map ? new Float32Array(nv * 2) : null, I = new Uint32Array(ni), Nm = new THREE.Matrix3(); let v = 0, w = 0;
    daftar.forEach(([o, M, nomor, nyala]) => {
      const q = o.geometry, a = q.attributes.position.array, c = q.attributes.position.count, m = o.material, e = M.elements, terbalik = m.side === THREE.BackSide, kali = terbalik ? -1 : 1;
      const warna = [U16(m.color.r), U16(m.color.g), U16(m.color.b), polos ? 65535 : U16(m.roughness)], pantul = polos ? 0 : Math.round(m.envMapIntensity * 100);
      for (let i = 0; i < c; i++) { const r = i * 3, t = (v + i) * 3, x = a[r], y = a[r + 1], z = a[r + 2]; P[t] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[t + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[t + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; const k = (v + i) * 4; W[k] = warna[0]; W[k + 1] = warna[1]; W[k + 2] = warna[2]; W[k + 3] = warna[3]; G[k] = nomor; G[k + 1] = pantul; }
      if (!polos) { const b = q.attributes.normal.array, f = Nm.getNormalMatrix(M).elements, n = nyala ? 1 : m.emissiveIntensity / PIJAR, pijar = [U16(m.emissive.r * n), U16(m.emissive.g * n), U16(m.emissive.b * n), U16(m.metalness)];
        for (let i = 0; i < c; i++) { const r = i * 3, t = (v + i) * 3, X = b[r], Y = b[r + 1], Z = b[r + 2], A = f[0] * X + f[3] * Y + f[6] * Z, B = f[1] * X + f[4] * Y + f[7] * Z, C = f[2] * X + f[5] * Y + f[8] * Z, l = kali * (Math.sqrt(A * A + B * B + C * C) || 1); N[t] = A / l; N[t + 1] = B / l; N[t + 2] = C / l; const k = (v + i) * 4; E[k] = pijar[0]; E[k + 1] = pijar[1]; E[k + 2] = pijar[2]; E[k + 3] = pijar[3]; } }
      if (T && q.attributes.uv) T.set(q.attributes.uv.array, v * 2);
      const ix = q.index && q.index.array, mm = ix ? ix.length : c, balik = (M.determinant() < 0) !== terbalik; for (let i = 0; i < mm; i += 3) { const x = ix ? ix[i] : i, y = ix ? ix[i + 1] : i + 1, z = ix ? ix[i + 2] : i + 2; I[w++] = v + x; I[w++] = v + (balik ? z : y); I[w++] = v + (balik ? y : z); } v += c;
    });
    return { P, N, W, E, G, T, I, nv };
  }
  const larik = (q, I) => { const g = new THREE.BufferGeometry(), A = (n, a, k, norma) => a && g.setAttribute(n, new THREE.BufferAttribute(a, k, norma)); A('position', q.P, 3); A('normal', q.N, 3); A('uv', q.T, 2); A('aWarna', q.W, 4, true); A('aPijar', q.E, 4, true); A('aBagian', q.G, 4); g.setIndex(new THREE.BufferAttribute(q.nv > 65535 ? I : new Uint16Array(I), 1)); return g; };
  // Jala diam dipotong per petak menurut titik tengah segitiganya. Tiap petak hanya membawa titik yang dipakainya
  function petakkan(q, s) {
    const K = new Map(), { P, I } = q; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, k = (Math.floor((P[a] + P[b] + P[c]) / 3 / s) + 500) * 1000 + Math.floor((P[a + 1] + P[b + 1] + P[c + 1]) / 3 / s) + 500; let L = K.get(k); if (!L) K.set(k, L = []); L.push(I[i], I[i + 1], I[i + 2]); }
    // petak yang terlalu kecil ikut petak besar terdekat, supaya tidak menambah perintah gambar
    const D = [...K].map(([k, L]) => ({ k: [Math.floor(k / 1000), k % 1000], L })), besar = D.filter((d) => d.L.length >= KECIL * 3); if (besar.length) D.forEach((d) => { if (besar.includes(d)) return; const t = besar.reduce((a, b) => (Math.hypot(a.k[0] - d.k[0], a.k[1] - d.k[1]) <= Math.hypot(b.k[0] - d.k[0], b.k[1] - d.k[1]) ? a : b)); for (const v of d.L) t.L.push(v); });
    const baru = new Int32Array(q.nv), ambil = (a, k, L) => { if (!a) return null; const o = new a.constructor(L.length * k); L.forEach((v, i) => { for (let j = 0; j < k; j++) o[i * k + j] = a[v * k + j]; }); return o; };
    return (besar.length ? besar : D).map(({ L }) => { baru.fill(-1); const V = [], J = new Uint32Array(L.length); L.forEach((v, i) => { if (baru[v] < 0) { baru[v] = V.length; V.push(v); } J[i] = baru[v]; }); return { P: ambil(q.P, 3, V), N: ambil(q.N, 3, V), W: ambil(q.W, 4, V), E: ambil(q.E, 4, V), G: ambil(q.G, 4, V), T: ambil(q.T, 2, V), I: J, nv: V.length }; });
  }

  IH.jahit = function (akar, o) {
    const gerak = o.gerak || new Set(), nyala = o.nyala || new Set(), R = o.rombongan || [], petak = o.petak || 2, L = [], milik = (a) => { let i = R.findIndex((g) => g.includes(a)); return i < 0 ? R.length : i; };
    if (renderer.capabilities.maxVertexUniforms < MUAT * 4 + 64) return null;   // perangkat sangat lama: biarkan seperti semula
    akar.updateMatrixWorld(true);
    // 1. cari bagian. induk = benda bergerak terdekat di atasnya, M = letak terhadap induk itu
    const jalan = (b, induk, M, akarnya) => { const g = gerak.has(b); if (!b.visible && !g) return; if (b !== akar) { b.updateMatrix(); M = g ? new THREE.Matrix4() : M.clone().multiply(b.matrix); if (g) induk = b; }
      if (b !== akar && b.isMesh && bisa(b)) { const k = kunci(b.material); if (k) L.push({ b, induk, M, k: k + '|' + b.renderOrder + (b.userData.tanpaBayangan ? 'x' : ''), nyala: nyala.has(b.material) ? b.material : null, r: milik(akarnya || b) }); }
      b.children.forEach((c) => jalan(c, induk, M, akarnya || (b === akar ? null : b))); };
    jalan(akar, null, new THREE.Matrix4(), null);
    // 2. kelompokkan. Bahan bertekstur yang hanya dipakai satu benda tidak perlu dijahit
    const diam = new Map(), hidup = [], dorong = (m, k, v) => { if (!m.has(k)) m.set(k, []); m.get(k).push(v); };
    L.forEach((x) => { if (!x.induk && !x.nyala) dorong(diam, x.k, x); });
    const tiap = new Map(); L.forEach((x) => { if (x.induk || x.nyala) dorong(tiap, x.r, x); });
    tiap.forEach((D) => { let kini = null; D.forEach((x) => { const id = (x.induk ? x.induk.uuid : '') + (x.nyala ? x.nyala.uuid : ''); let t = kini && kini.nomor.get(id); if (t === undefined || t === null) { if (!kini || kini.slot.length >= MUAT) { kini = { slot: [], nomor: new Map(), isi: new Map() }; hidup.push(kini); } t = kini.slot.length; kini.nomor.set(id, t); kini.slot.push({ induk: x.induk, nyala: x.nyala, titik: null, jari: 0 }); } x.t = t; dorong(kini.isi, x.k, x); }); });
    const jala = [], lepas = new Set(), sendiri = (D) => D.length < 2 && (D[0].b.material.map || D[0].b.material.side === THREE.DoubleSide);
    const pasang = (g, m, D) => { const q = new THREE.Mesh(g, m); q.renderOrder = D[0].b.renderOrder; q.name = 'ih-jahit'; if (D[0].b.userData.tanpaBayangan) q.userData.tanpaBayangan = true; akar.add(q); jala.push(q); return q; };
    // 3. jala diam: satu bagian yang tidak pernah pindah, jadi memakai kode gambar yang sama dengan jala bergerak
    const DIAM = { value: new Float32Array(MUAT * 16) }; [0, 5, 10].forEach((i) => { DIAM.value[i] = 1; }); DIAM.value[12] = PIJAR;
    diam.forEach((D) => { if (sendiri(D)) return; const q = susun(D.map((x) => [x.b, x.M, 0, null])), m = palet(D[0].b.material, DIAM); (D[0].b.material.side === THREE.DoubleSide ? [q] : petakkan(q, petak)).forEach((e) => pasang(larik(e, e.I), m, D)); D.forEach((x) => lepas.add(x)); });
    // 4. jala bergerak
    const kotak = new THREE.Box3(), c = new THREE.Vector3(), p = new THREE.Vector3();
    hidup.forEach((H) => {
      H.angka = new Float32Array(MUAT * 16); H.U = { value: H.angka }; H.jala = []; H.dalam = bahanDalam(H.U); H.bola = new THREE.Sphere();
      H.isi.forEach((D) => { const q = susun(D.map((x) => [x.b, x.M, x.t, x.nyala])), g = larik(q, q.I), m = palet(D[0].b.material, H.U), e = pasang(g, m, D); g.boundingSphere = H.bola; e.customDepthMaterial = H.dalam; e.userData.dalam = H.dalam; H.jala.push(e); D.forEach((x) => lepas.add(x)); });
      const B = H.slot.map(() => new THREE.Box3()); H.isi.forEach((D) => D.forEach((x) => { x.b.geometry.computeBoundingBox(); B[x.t].union(kotak.copy(x.b.geometry.boundingBox).applyMatrix4(x.M)); }));
      H.slot.forEach((s, i) => { s.titik = B[i].getCenter(new THREE.Vector3()); s.jari = B[i].getSize(c).length() / 2; });
    });
    // 5. potongan asli: yang bergerak tetap ada sebagai sendi tanpa digambar, yang lain dilepas
    const kosong = new THREE.BufferGeometry(); lepas.forEach(({ b }) => { b.geometry.dispose(); if (gerak.has(b) || b.children.length) { b.layers.disableAll(); b.geometry = kosong; } else b.parent.remove(b); });

    const tampak = (b) => { for (; b && b !== akar; b = b.parent) if (!b.visible) return false; return true; };
    function perbarui() {
      akar.updateMatrixWorld();
      hidup.forEach((H) => {
        const A = H.angka; let ada = false; kotak.makeEmpty();
        H.slot.forEach((s, i) => {
          const j = i * 16; s.ada = tampak(s.induk); if (!s.ada) { A.fill(0, j, j + 16); return; } ada = true;
          const e = (s.induk || akar).matrixWorld.elements; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) A[j + r * 4 + k] = e[k * 4 + r]; A[j + 12] = s.nyala ? s.nyala.emissiveIntensity : PIJAR;
          s.p = (s.p || new THREE.Vector3()).copy(s.titik).applyMatrix4((s.induk || akar).matrixWorld); s.j = s.jari * (s.induk || akar).matrixWorld.getMaxScaleOnAxis(); kotak.expandByPoint(p.copy(s.p).addScalar(s.j)); kotak.expandByPoint(p.copy(s.p).addScalar(-s.j));
        });
        H.jala.forEach((m) => { m.visible = ada; }); if (!ada) return;
        kotak.getCenter(H.bola.center); H.bola.radius = 0; H.slot.forEach((s) => { if (s.ada) H.bola.radius = Math.max(H.bola.radius, s.p.distanceTo(H.bola.center) + s.j); });
      });
    }
    return { perbarui, jala, hidup, buang() { hidup.forEach((H) => H.dalam.dispose()); } };
  };
  // Semua Object3D yang disebut di dalam satu catatan (larik, objek, dan userData). Dipakai untuk mengumpulkan benda yang digerakkan pose
  IH.jahit.kumpul = function (isi, S = new Set(), lewat = new Set()) { const lihat = (x) => { if (!x || typeof x !== 'object' || lewat.has(x)) return; lewat.add(x); if (x.isObject3D) { S.add(x); Object.values(x.userData).forEach((u) => { if (Array.isArray(u)) u.forEach(lihat); }); return; } if (Array.isArray(x)) x.forEach(lihat); else if (Object.getPrototypeOf(x) === Object.prototype) Object.values(x).forEach(lihat); }; lihat(isi); return S; };
})();
