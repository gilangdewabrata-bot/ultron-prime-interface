// =========================================================================
// SINEMA (v13.6.0): kedalaman gambar untuk film dan adegan. Satu pintu untuk semua: IH.sinema.
//   bayangan : lampu utama yang sudah ada melempar bayangan lembut. Tidak ada lampu baru.
//   celah    : sudut, kolong, dan sambungan part digelapkan dari jarak antarpermukaannya.
//   fokus    : benda yang jauh dari titik pandang melunak seperti lewat lensa.
//   rona     : kontras, warna, dan tepi gelap tipis.
// Hasilnya hanya bergantung pada adegan dan kamera, jadi bingkai film tetap fungsi murni dari t.
// Kalau pemutaran langsung berat di HP, celah dan fokus diistirahatkan dulu. Rekaman dan gambar diam memakai mutu yang sedang dipilih.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH = window.IH || {};
  const S = { aktif: false, mutu: 2, W: 0, H: 0 };
  let dalam = null, celah = null, warna = null, matDalam = null, matCelah = null, matAkhir = null, bidang = null, kamera = null, layar = null, lampu = null, lama = null, sembunyi = [];

  const VS = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const BACA = `
    #include <packing>
    uniform sampler2D tD; uniform float near, far; uniform vec2 px; varying vec2 v;
    float jauh(vec2 p){ return -perspectiveDepthToViewZ(unpackRGBAToDepth(texture2D(tD, p)), near, far); }`;
  // celah: 14 titik dalam pilin, arahnya diputar per piksel dengan pola 4 x 4 yang tetap, lalu dihapus di langkah akhir
  const FS_CELAH = BACA + `
    uniform vec2 skala; uniform float R;
    vec3 letak(vec2 p){ float z = jauh(p); return vec3((p * 2.0 - 1.0) * skala * z, -z); }
    void main(){
      vec3 P = letak(v); if (-P.z > far * 0.96) { gl_FragColor = vec4(1.0); return; }
      vec3 a = letak(v + vec2(px.x, 0.0)) - P, b = P - letak(v - vec2(px.x, 0.0)), c = letak(v + vec2(0.0, px.y)) - P, d = P - letak(v - vec2(0.0, px.y));
      vec3 N = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d));
      vec2 g = mod(floor(gl_FragCoord.xy), 4.0); float mula = (g.x + g.y * 4.0) / 16.0 * 6.2831853, o = 0.0;
      float r = R / (-P.z * skala.y);
      for (int i = 0; i < 14; i++) {
        float k = (float(i) + 0.5) / 14.0, t = mula + float(i) * 2.399963; vec2 q = v + vec2(cos(t) * skala.y / skala.x, sin(t)) * r * k * 0.5;
        vec3 e = letak(q) - P; float l = length(e); o += max(0.0, dot(N, e) / (l + 1e-4) - 0.10) * smoothstep(R * 1.5, R * 0.25, l);
      }
      gl_FragColor = vec4(vec3(clamp(1.0 - o / 14.0 * 2.3, 0.0, 1.0)), 1.0);
    }`;
  const FS_AKHIR = BACA + `
    uniform sampler2D tC, tA; uniform vec2 qx; uniform float fokus, lunak, gelap, tepi, kontras, jenuh;
    void main(){
      float z = jauh(v), k = clamp((z - fokus - 0.9) / (fokus * 0.85), 0.0, 1.0) * lunak; vec3 c = texture2D(tC, v).rgb;
      if (k > 0.02) { float n = 1.0; for (int i = 0; i < 18; i++) { float f = sqrt((float(i) + 0.5) / 18.0), t = float(i) * 2.399963; vec2 p = v + vec2(cos(t), sin(t)) * qx * f * k; float w = smoothstep(-0.25, 0.10, jauh(p) - z + 0.25) ; c += texture2D(tC, p).rgb * w; n += w; } c /= n; }
      float a = 0.0; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) a += texture2D(tA, v + (vec2(float(i), float(j)) - 1.5) * px).r; a /= 16.0;
      c *= mix(vec3(1.0), mix(vec3(0.34, 0.22, 0.30), vec3(1.0), a), gelap);
      float y = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(y), c, jenuh); c = mix(c, c * c * (3.0 - 2.0 * c), kontras);
      vec2 q = v - 0.5; c *= 1.0 - tepi * smoothstep(0.18, 0.62, dot(q, q) * 1.5);
      gl_FragColor = vec4(c, 1.0);
    }`;

  function siapkan(W, H) {
    if (!bidang) {
      const U = (o) => Object.assign({ tD: { value: null }, near: { value: 0.1 }, far: { value: 30 }, px: { value: new THREE.Vector2() } }, o), pass = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false });
      matDalam = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); matDalam.blending = THREE.NoBlending;
      matCelah = pass(FS_CELAH, U({ skala: { value: new THREE.Vector2() }, R: { value: 0.34 } }));
      matAkhir = pass(FS_AKHIR, U({ tC: { value: null }, tA: { value: null }, qx: { value: new THREE.Vector2() }, fokus: { value: 4 }, lunak: { value: 1 }, gelap: { value: 1 }, tepi: { value: 0.26 }, kontras: { value: 0.24 }, jenuh: { value: 1.10 } }));
      bidang = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), matAkhir); bidang.frustumCulled = false; kamera = new THREE.Camera(); layar = new THREE.Scene(); layar.add(bidang);
    }
    if (S.W === W && S.H === H) return;
    buangSasaran(); S.W = W; S.H = H;
    const w = Math.ceil(W / 2), h = Math.ceil(H / 2), o = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
    dalam = new THREE.WebGLRenderTarget(w, h, o); celah = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    warna = new THREE.DataTexture(new Uint8Array(W * H * 4), W, H, THREE.RGBAFormat); warna.minFilter = warna.magFilter = THREE.LinearFilter; warna.generateMipmaps = false; warna.needsUpdate = true;
  }
  function buangSasaran() { [dalam, celah, warna].forEach((x) => x && x.dispose()); dalam = celah = warna = null; S.W = S.H = 0; }

  // Bayangan: memakai lampu utama yang sudah ada. o = { dari, pusat, lebar }
  function mulai(akar, o) {
    if (S.aktif) selesai();
    o = o || {}; lampu = dirLight; S.aktif = true; S.mutu = 2;
    lama = { on: renderer.shadowMap.enabled, tipe: renderer.shadowMap.type, pos: lampu.position.clone(), tuju: lampu.target.position.clone() };
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const p = o.pusat || [0, 0.8, 0], d = o.dari || [3.2, 6.4, 5.2], L = o.lebar || 3.6, c = lampu.shadow;
    lampu.target.position.set(...p); lampu.target.updateMatrixWorld(); lampu.position.set(p[0] + d[0], p[1] + d[1], p[2] + d[2]);
    const n = (window.innerWidth < 768 ? 1536 : 2048); c.mapSize.set(n, n); c.radius = 3.2; c.bias = -0.0005; c.normalBias = 0.022;
    Object.assign(c.camera, { left: -L, right: L, top: L, bottom: -L, near: 0.5, far: 20 }); c.camera.updateProjectionMatrix();
    lampu.castShadow = true; tandai(akar);
  }
  function tandai(akar) {
    sembunyi = [];
    akar.traverse((m) => {
      if (m.isSprite) { sembunyi.push(m); return; } if (!m.isMesh) return;
      const a = Array.isArray(m.material) ? m.material[0] : m.material, tembus = a.transparent || a.isMeshBasicMaterial;
      m.castShadow = !a.transparent && !a.isMeshBasicMaterial && !m.userData.tanpaBayangan; m.receiveShadow = !tembus; if (a.transparent) sembunyi.push(m);
    });
  }
  function selesai() {
    if (!S.aktif) return; S.aktif = false; lampu.castShadow = false; if (lampu.shadow.map) { lampu.shadow.map.dispose(); lampu.shadow.map = null; }
    renderer.shadowMap.enabled = lama.on; renderer.shadowMap.type = lama.tipe; lampu.position.copy(lama.pos); lampu.target.position.copy(lama.tuju); lampu.target.updateMatrixWorld(); buangSasaran(); sembunyi = [];
  }
  // Menggambar satu bingkai. fokus = jarak kamera ke benda utama
  function gambar(adegan, kam, W, H, o) {
    o = o || {}; renderer.render(adegan, kam); if (!S.aktif) return;
    siapkan(W, H); const u = matAkhir.uniforms, c = matCelah.uniforms, penuh = S.mutu > 1;
    renderer.copyFramebufferToTexture(new THREE.Vector2(0, 0), warna);
    const near = 0.3, far = 24, kn = kam.near, kf = kam.far, latar = adegan.background, otomatis = renderer.shadowMap.autoUpdate;
    if (penuh) {
      kam.near = near; kam.far = far; kam.updateProjectionMatrix(); const tampak = sembunyi.filter((x) => x.visible); tampak.forEach((x) => { x.visible = false; });
      adegan.overrideMaterial = matDalam; adegan.background = null; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(dalam); renderer.setClearColor(0xffffff, 1); renderer.clear(); renderer.render(adegan, kam);
      adegan.overrideMaterial = null; adegan.background = latar; renderer.shadowMap.autoUpdate = otomatis; tampak.forEach((x) => { x.visible = true; }); kam.near = kn; kam.far = kf; kam.updateProjectionMatrix();
      const t = Math.tan(THREE.MathUtils.degToRad(kam.fov / 2)); c.skala.value.set(t * kam.aspect, t); c.tD.value = dalam.texture; c.near.value = near; c.far.value = far; c.px.value.set(1 / dalam.width, 1 / dalam.height); bidang.material = matCelah; renderer.setRenderTarget(celah); renderer.render(layar, kamera); renderer.setClearColor(0x000000, 0);
    }
    u.tC.value = warna; u.tA.value = penuh ? celah.texture : null; u.tD.value = penuh ? dalam.texture : null; u.near.value = near; u.far.value = far; u.px.value.set(2 / W, 2 / H); u.qx.value.set(H * 0.0042 / W, 0.0042);
    u.fokus.value = o.fokus || 4; u.lunak.value = penuh ? (o.lunak === undefined ? 1 : o.lunak) : 0; u.gelap.value = penuh ? 0.9 : 0; if (o.tepi !== undefined) u.tepi.value = o.tepi;
    bidang.material = matAkhir; renderer.setRenderTarget(null); const bersih = renderer.autoClear; renderer.autoClear = false; renderer.render(layar, kamera); renderer.autoClear = bersih;
  }
  IH.sinema = { mulai, selesai, gambar, tandai, get aktif() { return S.aktif; }, get mutu() { return S.mutu; }, set mutu(x) { S.mutu = x; } };
})();
