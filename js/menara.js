/* Menara Inti: model bangunan yang bisa dibuka, diurai per lapisan, dan diubah dari siang ke malam.
   Three.js r128. Satuan: 1 = 1 B (tinggi satu Baby). Depan bangunan = +z.
   Pakai: const m = buatMenaraInti(THREE, { gambar: 'img/' }); scene.add(m.grup); m.atur({ buka, urai, malam }); */
window.buatMenaraInti = function (T, opsi = {}) {
  const PI = Math.PI, TAU = PI * 2, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lp = (a, b, t) => a + (b - a) * t, ss = t => t * t * (3 - 2 * t);
  const C = h => new T.Color(h).convertSRGBToLinear();
  const grup = new T.Group(), L = {}, malamMat = [], semua = [];

  /* ---------- material: tekstur dihitung dari koordinat benda, jadi tetap tajam dari dekat ---------- */
  const SER = { polos: 0, papan: 1, sikat: 2, bilah: 3, ubin: 4, tanah: 5, batu: 6 };
  const VS = 'attribute vec3 aP;varying vec3 vPb;', FS = `varying vec3 vPb;
float a1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float a2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a1(i),a1(i+vec2(1,0)),f.x),mix(a1(i+vec2(0,1)),a1(i+vec2(1,1)),f.x),f.y);}
float gar(float v,float w){float d=abs(fract(v)-.5)*2.;float e=fwidth(v)*2.;return smoothstep(1.-w-e,1.-w*.4,d)*(1.-smoothstep(.25,.9,fwidth(v)));}`;
  const BD = { 1: `{float a=atan(vPb.z,vPb.x),r=length(vPb.xz);float pl=vPb.y/.62;float t=a1(vec2(floor(pl),3.));float g=a2(vec2(a*r*1.1,vPb.y*16.+floor(pl)*7.));float blot=a2(vec2(a*r*.35,vPb.y*.5));diffuseColor.rgb*=(.90+.13*t)*(.93+.12*g)*(.88+.2*blot);diffuseColor.rgb*=1.-.42*gar(pl,.05);roughnessFactor=clamp(roughnessFactor+.1*g-.05,.2,1.);}`,
    2: `{float a=atan(vPb.z,vPb.x);float g=a2(vec2(a*3.,vPb.y*46.))*.6+a2(vec2(vPb.x*38.,vPb.z*38.))*.4;diffuseColor.rgb*=.86+.24*g;roughnessFactor=clamp(roughnessFactor+.26*(g-.5),.12,1.);}`,
    3: `{float a=atan(vPb.z,vPb.x),r=length(vPb.xz);float s=a*r/.42;float t=a1(vec2(floor(s),11.));float g=a2(vec2(s*9.,vPb.y*.9+t*20.));diffuseColor.rgb*=(.72+.5*t)*(.80+.34*g);diffuseColor.rgb*=1.-.6*gar(s,.09);roughnessFactor=clamp(roughnessFactor+.14*(g-.5),.2,1.);}`,
    4: `{float a=atan(vPb.z,vPb.x),r=length(vPb.xz);float k=floor(r/1.55);float n=max(8.,floor(k*4.+4.));float s=a/6.28318*n+k*.5;float t=a1(vec2(floor(s),k));diffuseColor.rgb*=.86+.2*t+.08*a2(vPb.xz*3.);diffuseColor.rgb*=1.-.4*max(gar(r/1.55,.035),gar(s,.035*n/max(r*4.,1.)));roughnessFactor=clamp(roughnessFactor-.16*t,.18,1.);}`,
    5: `{float a=atan(vPb.z,vPb.x),r=length(vPb.xz);float w=vPb.y*1.5+.35*a2(vec2(a*r*.4,vPb.y*.6));float t=a1(vec2(floor(w),5.));float g=a2(vec2(a*r*3.,vPb.y*9.));diffuseColor.rgb*=(.74+.46*t)*(.84+.3*g);diffuseColor.rgb*=1.-.2*gar(w,.08);}`,
    6: `{float g=a2(vPb.xy*vec2(1.1,5.)+vPb.z)*.6+a2(vPb.zy*vec2(1.3,7.))*.4;diffuseColor.rgb*=.88+.2*g;}` };
  /* tiap lapisan punya salinan material sendiri, supaya bisa memudar ke warna latar saat bagian lain disorot */
  const U = { latar: { value: new T.Color('#dcb878') } }, pudar = {};
  const kait = (m, k, s) => { const u = pudar[k] || (pudar[k] = { value: 0, ke: 0 }); m.onBeforeCompile = h => { h.uniforms.uPudar = u; h.uniforms.uLatar = U.latar;
      if (s) { h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\n' + VS).replace('#include <begin_vertex>', '#include <begin_vertex>\nvPb=aP;'); h.fragmentShader = h.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + BD[s]); }
      h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uPudar;uniform vec3 uLatar;\n' + (s ? FS : '')).replace('#include <encodings_fragment>', '#include <encodings_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,uLatar,uPudar*.84);'); };
    m.customProgramCacheKey = () => 'balai' + s; return m; };
  const mat = (warna, o = {}) => ({ warna, o, s: SER[o.s || 'polos'], tembus: !!o.op }), lampu = (warna, siang, malam) => ({ warna, siang, malam, terang: 1 });
  const simpan = new Map(), jadi = (d, k) => { let a = simpan.get(d); if (!a) simpan.set(d, a = {}); if (a[k]) return a[k]; let m; const o = d.o;
    if (d.bayang) m = new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: .26, depthWrite: false }); else if (d.terang) { m = new T.MeshBasicMaterial({ color: C(d.warna) }); m.userData = { c: C(d.warna), siang: d.siang, malam: d.malam }; malamMat.push(m); }
    else { m = new T.MeshStandardMaterial({ color: C(d.warna), roughness: o.r ?? .7, metalness: o.m ?? 0, side: o.dua ? T.DoubleSide : T.FrontSide, transparent: !!o.op, opacity: o.op ?? 1 }); if (o.op) m.depthWrite = false; m.userData.env = o.env ?? 1; semua.push(m); }
    return a[k] = kait(m, k, d.s || 0); };
  const X = {
    beton: mat('#54809c', { s: 'papan', r: .78 }), betonTua: mat('#2f4d63', { s: 'papan', r: .74 }), lantai: mat('#cfc6b6', { s: 'ubin', r: .52 }), batu: mat('#b9b0a1', { s: 'batu', r: .8 }), plaza: mat('#a9a296', { s: 'ubin', r: .82 }),
    kayu: mat('#6b4a31', { s: 'bilah', r: .56 }), kayuMuda: mat('#8f6a45', { s: 'bilah', r: .6 }), tanah: mat('#84664a', { s: 'tanah', r: .95 }), emas: mat('#c4934a', { s: 'sikat', r: .32, m: 1 }), iris: mat('#c99a4e', { r: .5, m: .55 }), galian: mat('#6b4f38', { s: 'tanah', r: .95 }), tembaga: mat('#a4643c', { s: 'sikat', r: .36, m: 1 }),
    tinta: mat('#141f33', { r: .24, env: 1.2 }), kain: mat('#dccfb8', { r: .95 }), kainBiru: mat('#33566d', { r: .95 }), kaca: mat('#6f8a97', { r: .08, op: .2, env: 1.6, dua: 1 }),
    hangat: lampu('#ffdca0', .9, 1.25), inti: lampu('#ffd98a', 1, 1.5), jalur: lampu('#ffcf7a', .75, 1.3), busur: lampu('#bfeaff', 1, 1.3) };

  /* ---------- alat bentuk ---------- */
  const W = .98;                                   // setengah lebar irisan depan, radian
  const A0 = -PI / 2 + W, A1 = -PI / 2 + TAU - W;
  const taruh = (g, m, p, x = 0, y = 0, z = 0, o = {}) => { const q = new T.Mesh(g); q.userData.d = m; q.position.set(x, y, z); if (o.ry) q.rotation.y = o.ry; if (o.rx) q.rotation.x = o.rx; if (o.rz) q.rotation.z = o.rz; q.castShadow = o.b !== 0 && !m.tembus && !m.terang; q.receiveShadow = !m.terang && m !== X.iris && m !== X.galian; p.add(q); return q; };
  const geoSektor = (r0, r1, h, a, b) => { const s = new T.Shape(), penuh = b - a > TAU - .001, n = Math.max(6, Math.ceil((b - a) * 14));
    if (penuh) { s.absarc(0, 0, r1, 0, TAU, false); if (r0 > 0) { const l = new T.Path(); l.absarc(0, 0, r0, 0, TAU, true); s.holes.push(l); } }
    else { s.absarc(0, 0, r1, a, b, false); if (r0 > 0) s.absarc(0, 0, r0, b, a, true); else s.lineTo(0, 0); }
    const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: n }); g.rotateX(-PI / 2); return g; };
  /* dinding atau pelat melengkung. Bidang yang teriris dilapis kuningan, seperti maket arsitek */
  const sektor = (p, m, r0, r1, y, h, a = A0, b = A1, iris = true) => { taruh(geoSektor(r0, r1, h, a, b), m, p, 0, y, 0); if (iris && b - a < TAU - .01) for (const [t, s] of [[a, 1], [b, -1]]) { const gp = new T.PlaneGeometry(r1 - r0, h), po = gp.attributes.position.clone(); for (let i = 0; i < 4; i++) po.setXYZ(i, r0 + .1 + po.getX(i) + (r1 - r0) / 2, y + po.getY(i), 0); gp.setAttribute('pola', po); const q = taruh(gp, iris === true ? X.iris : iris, p, Math.cos(t) * (r0 + r1) / 2, y + h / 2, -Math.sin(t) * (r0 + r1) / 2, { b: 0 }); q.rotation.y = t + (s > 0 ? 0 : PI); q.translateZ(.015); } };
  const banyak = (g, m, p, daftar) => { g.setAttribute('aP', g.attributes.position); const q = new T.InstancedMesh(g, undefined, daftar.length), d = new T.Object3D(); daftar.forEach((v, i) => { d.position.set(v[0], v[1], v[2]); d.rotation.set(0, v[3] || 0, 0); d.scale.setScalar(1); if (v[4]) d.scale.set(...v[4]); d.updateMatrix(); q.setMatrixAt(i, d.matrix); }); q.userData.d = m; q.castShadow = q.receiveShadow = !m.terang; p.add(q); return q; };
  const keliling = (n, r, y, a = A0, b = A1, tepi = .5) => [...Array(n)].map((_, i) => { const t = lp(a, b, (i + tepi) / (n - 1 + 2 * tepi)); return [Math.cos(t) * r, y, -Math.sin(t) * r, t]; });
  const pipa = (kurva, jari, m, p, n = 60, k = 16) => { const fr = kurva.computeFrenetFrames(n, false), v = [], ix = []; for (let i = 0; i <= n; i++) { const P = kurva.getPointAt(i / n), r = jari(i / n); for (let j = 0; j <= k; j++) { const a = j / k * TAU, N = fr.normals[i], Bn = fr.binormals[i]; v.push(P.x + (Math.cos(a) * N.x + Math.sin(a) * Bn.x) * r, P.y + (Math.cos(a) * N.y + Math.sin(a) * Bn.y) * r, P.z + (Math.cos(a) * N.z + Math.sin(a) * Bn.z) * r); if (i < n && j < k) { const q = i * (k + 1) + j; ix.push(q, q + 1, q + k + 1, q + 1, q + k + 2, q + k + 1); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return taruh(g, m, p); };
  const lapis = n => { const g = new T.Group(); g.name = g.userData.k = n; grup.add(g); L[n] = g; return g; };
  const bagian = (p, k) => { const g = new T.Group(); g.userData.k = k; g.userData.gerak = 1; p.add(g); return g; };

  /* ---------- tokoh: gambar asli dari simulator, berdiri dalam skala ---------- */
  const muat = new T.TextureLoader(), tokoh = [], tex = {};
  const orang = (p, berkas, tinggi, x, y, z, layang = 0) => { const t = tex[berkas] || (tex[berkas] = muat.load((opsi.gambar || 'img/') + berkas, () => { ubah = true; opsi.siap && opsi.siap(); })); t.encoding = T.sRGBEncoding; let k = p; while (!k.userData.k) k = k.parent; const m = kait(new T.SpriteMaterial({ map: t, alphaTest: .4, toneMapped: false }), k.userData.k, 0), s = new T.Sprite(m); m.customProgramCacheKey = () => 'balaitokoh'; const [w, h] = ({ 'SPK-1A.webp': [398, 511], 'SPK-2A.webp': [435, 483], 'SPK-3A.webp': [435, 515], 'SPK-4A.webp': [449, 456], 'SPK-4B.webp': [442, 446] })[berkas]; s.center.set(.5, 0); s.scale.set(tinggi * w / h, tinggi, 1); s.position.set(x, y + layang, z); p.add(s); tokoh.push([s, y + layang, layang]);
    const b = taruh(new T.CircleGeometry(tinggi * .22, 24), bayang, p, x, y + .03, z, { rx: -PI / 2, b: 0 }); b.receiveShadow = false; return s; };
  const bayang = { warna: '#000', bayang: 1, tembus: 1, terang: 1 };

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
  { const g = lapis('adult'); const y = 5.4, B = -.32;                             // B = arah jembatan
    sektor(g, X.beton, 12.2, 13.2, y, 7.6, B + .3, A1); sektor(g, X.beton, 12.2, 13.2, y + 5.2, 2.4, A0, B + .3);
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
    const m = taruh(new T.CylinderGeometry(.9, 1.1, .7, 40), X.batu, g, 0, y + .55, -6); taruh(new T.SphereGeometry(.42, 32, 20), X.inti, g, 0, y + 1.6, -6);
    orang(g, 'SPK-4A.webp', 3.4, -3.8, y + .2, -2.6, 1); orang(g, 'SPK-4B.webp', 3.3, 4.2, y + .2, -2.2, 1); }

  L.muka = [-1, 1].map(s => { const p = bagian(L.elder, 'elder'), y = 21, a = s < 0 ? -PI / 2 - W : -PI / 2, b = s < 0 ? -PI / 2 : -PI / 2 + W; for (const [q, h] of [[y + .2, .9], [y + 8.1, .8]]) sektor(p, X.beton, 8.9, 9.5, q, h, a, b, false); banyak(new T.BoxGeometry(.9, 7, .16), X.betonTua, p, keliling(13, 9.2, y + 4.6, a, b).map(v => [v[0], v[1], v[2], v[3] + .5])); return { p, s }; });

  /* menara pelayan: tangga dan lift untuk semua lantai, di luar ruang tinggal */
  { const g = lapis('pelayan'), a = 2.15, x = Math.cos(a) * 15.2, z = -Math.sin(a) * 15.2; const p = new T.Group(); p.position.set(x, 0, z); p.rotation.y = a; g.add(p);
    taruh(new T.CylinderGeometry(1.95, 2.15, 24.4, 40), X.betonTua, p, 0, 12.2, 0); taruh(new T.CylinderGeometry(2.1, 2.1, .4, 40), X.emas, p, 0, 24.5, 0); for (let i = 0; i < 11; i++) for (const s of [-1, 1]) taruh(new T.BoxGeometry(.5, 1.1, .22), X.hangat, p, .1, 2.4 + i * 2, s * 2.02);
    for (const [y, r] of [[5, 13], [13, 11.2], [21, 9]]) taruh(new T.BoxGeometry(15.2 - r, .4, 2), X.betonTua, p, -(15.2 - r) / 2, y + .2, 0); }

  /* ================= 6. Mahkota ================= */
  { const g = lapis('mahkota'); const y = 34.6; taruh(new T.TorusGeometry(6.6, .42, 20, 120), X.emas, g, 0, y, 0, { rx: PI / 2 }); taruh(new T.TorusGeometry(6.6, .12, 12, 120), X.jalur, g, 0, y - .46, 0, { rx: PI / 2 }); taruh(new T.TorusGeometry(5.3, .1, 10, 100), X.emas, g, 0, y, 0, { rx: PI / 2 }); for (let i = 0; i < 24; i++) { const t = i / 24 * TAU; const q = taruh(new T.BoxGeometry(1.3, .07, .07), X.emas, g, Math.cos(t) * 5.95, y, Math.sin(t) * 5.95); q.rotation.y = -t; } }

  /* ================= 7. Cangkang gerbang dan tanduk ================= */
  L.sayap = [-1, 1].map(s => { const luar = bagian(grup, 'tanduk'), putar = bagian(luar, 'gerbang'); const a = s < 0 ? -PI / 2 - W - .04 : -PI / 2 + .035, b = s < 0 ? -PI / 2 - .035 : -PI / 2 + W + .04;
    taruh(geoSektor(14.1, 14.7, 21, a, b), X.beton, putar, 0, 0, 0); banyak(new T.BoxGeometry(.7, 21, .2), X.betonTua, putar, keliling(13, 14.95, 10.5, a, b)); taruh(geoSektor(14, 15.1, .5, a, b), X.emas, putar, 0, 21, 0);
    const t = s < 0 ? b : a; for (const y of [3, 6, 9, 12, 15, 18]) taruh(new T.BoxGeometry(.9, .16, .5), X.emas, putar, Math.cos(t + s * .035) * 14.6, y, -Math.sin(t + s * .035) * 14.6).rotation.y = t;
    const K = new T.CatmullRomCurve3([[13.6, -.3, -7], [16.8, 8, -7.4], [18.6, 18, -6.2], [17.4, 28, -4.2], [12.8, 35.5, -2], [7.6, 39.6, -.6], [4.4, 39.4, 0]].map(p => new T.Vector3(p[0] * s, p[1], p[2])));
    pipa(K, u => lp(1.75, .34, Math.pow(u, .8)), X.tinta, luar, 90, 22); for (const u of [.12, .3, .5, .7]) { const P = K.getPointAt(u), q = taruh(new T.TorusGeometry(lp(1.75, .34, Math.pow(u, .8)) + .06, .12, 12, 44), X.emas, luar, P.x, P.y, P.z); q.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), K.getTangentAt(u)); }
    const C2 = new T.CatmullRomCurve3([[17.2, 25.6, -4.8], [14.4, 27.6, -4.4], [11.6, 27.4, -4], [9.4, 29, -3.6]].map(p => new T.Vector3(p[0] * s, p[1], p[2]))); pipa(C2, u => lp(.75, .12, u), X.tinta, luar, 30, 14);
    return { luar, putar, s }; });
  { const p = []; for (let i = 0; i <= 26; i++) { const u = i / 26; p.push(new T.Vector3(lp(-4.4, 4.4, u), 39.4 + (i % 2 ? .42 : -.42) * Math.sin(u * PI), 0)); } L.busur = bagian(grup, 'tanduk'); pipa(new T.CatmullRomCurve3(p), () => .1, X.busur, L.busur, 120, 8); }

  /* poros cahaya: dari lubang atap sampai lantai aula */
  const poros = new T.Mesh(new T.CylinderGeometry(2.3, 2.3, 30, 40, 1, true), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: .2 } }, vertexShader: 'varying vec3 n,v;varying float y;void main(){y=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;varying float y;uniform float k;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(1.,.86,.6)*k*f*(.35+.65*y),1.);}' })); poros.position.y = 15; poros.renderOrder = 5; grup.add(poros);

  /* ---------- gabungkan benda yang diam: satu gambar per material per bagian ---------- */
  const rapikan = g => { const k = g.userData.k, per = new Map(), buang = [], inv = new T.Matrix4(), M = new T.Matrix4(); g.updateMatrixWorld(true); inv.copy(g.matrixWorld).invert();
    (function jelajah(o) { for (const c of o.children) { if (c.userData.gerak) { rapikan(c); continue; } if (c.isInstancedMesh) c.material = jadi(c.userData.d, k); else if (c.isMesh && c.userData.d) { let e = per.get(c.userData.d); if (!e) per.set(c.userData.d, e = {}); const q = c.castShadow ? 'b' : 'p'; (e[q] || (e[q] = [])).push(c); buang.push(c); } jelajah(c); } })(g);
    for (const [d, e] of per) for (const q in e) { const d3 = e[q].map(c => { const s = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry; return [s, M.clone().multiplyMatrices(inv, c.matrixWorld)]; }), n = d3.reduce((a, [s]) => a + s.attributes.position.count, 0), P = new Float32Array(n * 3), N = new Float32Array(n * 3), A = d.s ? new Float32Array(n * 3) : null; let i = 0; const v = new T.Vector3(), nm = new T.Matrix3();
        for (const [s, mm] of d3) { nm.getNormalMatrix(mm); const p = s.attributes.position, w = s.attributes.normal, o = s.attributes.pola || p; for (let j = 0; j < p.count; j++, i += 3) { if (A) v.fromBufferAttribute(o, j).toArray(A, i); v.fromBufferAttribute(p, j).applyMatrix4(mm).toArray(P, i); v.fromBufferAttribute(w, j).applyMatrix3(nm).normalize().toArray(N, i); } }
        const G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(P, 3)); G.setAttribute('normal', new T.BufferAttribute(N, 3)); if (A) G.setAttribute('aP', new T.BufferAttribute(A, 3)); const r = new T.Mesh(G, jadi(d, k)); r.castShadow = q === 'b'; r.receiveShadow = e[q][0].receiveShadow; g.add(r); }
    buang.forEach(c => { c.parent.remove(c); c.geometry.dispose(); }); };
  for (const c of [...grup.children]) if (c.userData.k) rapikan(c);

  /* ---------- lampu ruang ---------- */
  const titik = [['baby', '#ffb45e', 0, -3.4, 1.5, 15, .7, 1.5], ['teen', '#ffcf94', 0, 3.8, 1, 20, .25, 1.0], ['dewan', '#ffc873', 0, 16.4, 2.4, 22, .45, 1.6], ['elder', '#ffd49a', 0, 25, -1, 20, .15, 1.0]].map(([n, w, x, y, z, d, s, m]) => { const q = new T.PointLight(C(w), 1, d, 1.6); q.position.set(x, y, z); L[n].add(q); return [q, s, m]; });

  /* ---------- keadaan ---------- */
  const NAIK = { baby: -5, teen: 2, adult: 8.5, dewan: 15.5, elder: 22, mahkota: 24 }, URUT = { mahkota: 0, elder: .08, dewan: .18, adult: .28, teen: .38, baby: .3 };
  const st = { buka: 0, urai: 0, malam: 0 }; let ubah = true;
  const lepas = (k, u) => { const x = cl((u - URUT[k]) / .6); return ss(x); };
  function atur(o) { for (const k in o) if (st[k] !== o[k]) { st[k] = o[k]; ubah = true; } if (!ubah) return false; ubah = false; const e = ss(cl(st.buka)), n = st.malam;
    for (const k in NAIK) L[k].position.y = NAIK[k] * lepas(k, st.urai);
    L.depan.scale.y = Math.max(.001, 1 - e); L.depan.visible = e < .995;
    for (const w of L.sayap) { w.putar.rotation.y = -w.s * -1 * -1 * (W + .1) * e * -1; w.luar.position.x = w.s * 13 * ss(cl(st.urai / .5)); }
    L.busur.visible = st.urai < .02;
    for (const w of L.muka) w.p.rotation.y = w.s * (W + .02) * e;
    poros.visible = st.urai < .02; poros.material.uniforms.k.value = lp(.10, .24, n) * e;
    for (const m of malamMat) m.color.copy(m.userData.c).multiplyScalar(lp(m.userData.siang, m.userData.malam, n));
    for (const [q, a, b] of titik) q.intensity = lp(a, b, n) * 2.2; for (const m of semua) m.envMapIntensity = m.userData.env * lp(1, .2, n);
    for (const [s] of tokoh) s.material.color.setScalar(lp(1, .74, n)); return true; }
  /* sorot: bagian yang ditunjuk tetap terang, sisanya kembali ke warna kertas */
  const ANAK = { dewan: ['reaktor', 'meja'], adult: ['jembatan'], elder: ['dermaga'], tanduk: ['gerbang'] }; let kini = null;
  const sorot = k => { kini = k; for (const q in pudar) pudar[q].ke = !k || q === k || (ANAK[k] || []).includes(q) ? 0 : 1; };
  const langkah = dt => { let g = false; const a = 1 - Math.exp(-dt * 9); for (const q in pudar) { const p = pudar[q]; if (p.value === p.ke) continue; p.value += (p.ke - p.value) * a; if (Math.abs(p.ke - p.value) < .004) p.value = p.ke; g = true; } return g; };
  atur({});
  return { grup, lapis: L, atur, sorot, langkah, st, latar: U.latar.value, tinggiLapis: NAIK, segitiga() { let n = 0, m = 0; grup.traverse(o => { if (o.isMesh) { m++; const g = o.geometry; n += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); } }); return [Math.round(n), m]; } };
};
