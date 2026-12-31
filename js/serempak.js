// ---- BELAJAR SEREMPAK v11.8: delapan Baby dengan iramanya sendiri, lalu perlahan menyatu
// Polanya model Kuramoto: tiap bayi hanya mengikuti tetangga yang ia dengarkan, tanpa pemimpin dan tanpa aba-aba.
// Seluruh gerak dihitung dari satu angka fase per bayi. Panggung utama, film, dan urutan pintu tidak disentuh.
(function () {
  'use strict';
  const IH = window.IH;
  if (!IH || !IH.ui) return;
  const { el, btn } = IH.ui, TAU = Math.PI * 2;
  const TENANG = matchMedia('(prefers-reduced-motion: reduce)');
  // Urutan tempat duduk: baris depan ke belakang. Tegak 3-2-3, mendatar 4-4
  const SUSUN = {
    tegak: { baris: [['melody', 'sparky', 'gearbox'], ['nova', 'turbo'], ['docbot', 'pixel', 'flora']], jarak: 1.95, naik: 2.1, sisi: '01 12 03 13 14 24 34 35 36 46 47 56 67' },
    datar: { baris: [['melody', 'sparky', 'turbo', 'gearbox'], ['docbot', 'nova', 'pixel', 'flora']], jarak: 2.15, naik: 1.62, sisi: '01 12 23 04 14 15 25 26 36 37 45 56 67' }
  };
  const TURUN = 1.75;                                   // jarak mundur tiap undakan; tingginya ada di SUSUN
  // Satu akor C, F, G, C. Sebelum serempak tiap bayi hanya memakai nada pertamanya
  const NADA = { gearbox: [60, 60, 59, 60], flora: [67, 65, 67, 67], turbo: [64, 69, 67, 64], sparky: [72, 72, 71, 72], nova: [76, 77, 74, 76], melody: [79, 77, 79, 79], docbot: [84, 84, 83, 84], pixel: [72, 69, 74, 72] };

  // =========================================================================
  // IRAMA: angka saja, tanpa gambar, supaya bisa diuji terpisah
  // =========================================================================
  function buatIrama(tetangga, acak) {
    const n = tetangga.length, sisi = [];
    tetangga.forEach((l, i) => l.forEach((j) => { if (j > i) sisi.push({ i, j, kuat: 0, mau: 0 }); }));
    const urut = [...Array(n).keys()].sort(() => acak() - 0.5);
    const I = { n, sisi, dengar: Array(n).fill(false), kenal: Array(n).fill(false), fase: [], laju: [], r: 0, tenang: 0, serempak: false, detak: [] };
    urut.forEach((u, k) => { I.fase[u] = TAU * (k + 0.5 * acak()) / n; I.laju[u] = TAU * (0.54 + 0.30 * (k + 0.6 * (acak() - 0.5)) / (n - 1)); });
    I.ketuk = (i) => {
      if (I.dengar[i]) return false;
      I.dengar[i] = true;
      sisi.forEach((s) => { if (s.i === i || s.j === i) { s.mau = 1; I.kenal[s.i] = I.kenal[s.j] = true; } });
      // setelah semua terhubung ke seseorang, sisanya ikut mendengarkan
      if (I.terhubung() === n) sisi.forEach((s) => { s.mau = 1; });
      return true;
    };
    I.terhubung = () => I.kenal.filter(Boolean).length;
    I.maju = (dt) => {
      const d = I.laju.slice(), g = Array(n).fill(0), derajat = Array(n).fill(0);
      sisi.forEach((s) => { s.kuat += (s.mau - s.kuat) * Math.min(1, dt * 1.2); derajat[s.i] += s.kuat; derajat[s.j] += s.kuat; });
      sisi.forEach((s) => {
        const b = Math.sin(I.fase[s.j] - I.fase[s.i]), a = 1.5 * s.kuat;
        d[s.i] += a * b / Math.max(1, derajat[s.i]); d[s.j] -= a * b / Math.max(1, derajat[s.j]);
        const w = (I.laju[s.j] - I.laju[s.i]) * s.kuat * 0.22 * dt;      // yang saling dengar juga menyamakan tempo
        g[s.i] += w; g[s.j] -= w;
      });
      I.detak.length = 0;
      let x = 0, y = 0;
      for (let i = 0; i < n; i++) {
        I.laju[i] += g[i]; I.fase[i] += Math.max(0.4, d[i]) * dt;
        if (I.fase[i] >= TAU) { I.fase[i] -= TAU; I.detak.push(i); }
        x += Math.cos(I.fase[i]); y += Math.sin(I.fase[i]);
      }
      I.r = Math.hypot(x, y) / n; I.arah = Math.atan2(y, x);
      I.tenang = I.r > 0.985 && I.terhubung() === n ? I.tenang + dt : 0;
      const baru = !I.serempak && I.tenang > 1.6;
      if (baru) I.serempak = true;
      return baru;
    };
    return I;
  }
  const kilat = (f) => { const p = ((f / TAU) % 1 + 1) % 1; return p < 0.09 ? p / 0.09 : Math.exp(-(p - 0.09) * 3.6); };
  const lompat = (f) => { const p = ((f / TAU) % 1 + 1) % 1; return p < 0.46 ? Math.sin(Math.PI * p / 0.46) : 0; };

  // =========================================================================
  // ADEGAN
  // =========================================================================
  const S = { open: false, bangun: 0 };
  let ui = null, A = null;

  function langit() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 512;
    const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
    [[0, '#0b0e2c'], [0.12, '#1b1a4c'], [0.24, '#5a3468'], [0.33, '#c06a58'], [0.42, '#eda56a'], [1, '#eda56a']].forEach(([k, w]) => g.addColorStop(k, w));
    x.fillStyle = g; x.fillRect(0, 0, 64, 512);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }
  function susun() {
    const p = SUSUN[window.innerWidth > window.innerHeight * 1.05 ? 'datar' : 'tegak'], pos = {};
    p.baris.forEach((b, k) => b.forEach((id, i) => { pos[id] = [(i - (b.length - 1) / 2) * p.jarak, k * p.naik, -k * TURUN]; }));
    if (p === SUSUN.datar) Object.keys(pos).forEach((id) => { pos[id][0] += pos[id][1] ? 0.45 : -0.45; });
    return { p, pos };
  }
  const tetanggaDari = (sisi) => { const T = [...Array(8)].map(() => []); sisi.split(' ').forEach(([a, b]) => { T[a].push(+b); T[b].push(+a); }); return T; };
  function bangunAdegan() {
    const L = susun(), scene2 = new THREE.Scene(), root = new THREE.Group();
    scene2.background = langit(); scene2.environment = scene.environment; scene2.add(root);
    const hemi = new THREE.HemisphereLight(0xe6e4ff, 0x54407c, 0.62), kunci = new THREE.DirectionalLight(0xfff0dc, 1.35), isi = new THREE.DirectionalLight(0x9cb8ff, 0.5), tepi = new THREE.DirectionalLight(0xffb27a, 1.2);
    kunci.position.set(3.5, 7, 7); isi.position.set(-6, 3, 5); tepi.position.set(0, 5, -8);
    scene2.add(hemi, kunci, isi, tepi);
    A = { scene2, root, L, bayi: [], urut: [].concat(...L.p.baris), kam: new THREE.PerspectiveCamera(30, 1, 0.1, 80), t: 0, akor: 0, semarak: 0, harmoni: 0, siap: false };
    // undakan melengkung, seperti teater kecil
    const NAIK = L.p.naik, n = L.p.baris.length, lebar = Math.max(...L.p.baris.map((b) => b.length)) * L.p.jarak / 2 + 2.6, R = lebar * Math.max(1.9, window.innerWidth / window.innerHeight * 2.1), bibir = new THREE.MeshStandardMaterial({ color: 0xb9803a, metalness: 0.7, roughness: 0.35 });
    for (let k = 0; k < n; k++) {
      const depan = -k * TURUN + 1.0, y = k * NAIK - 0.09, tinggi = k ? NAIK : 3;
      const lantai = new THREE.Mesh(new THREE.CylinderGeometry(R, R, tinggi, 72), new THREE.MeshStandardMaterial({ color: [0x17123a, 0x1d1745, 0x241c50][k], roughness: 0.9, metalness: 0, envMapIntensity: 0.35 }));
      lantai.position.set(0, y - tinggi / 2, depan - R); root.add(lantai);
      const tepian = new THREE.Mesh(new THREE.TorusGeometry(R, 0.035, 6, 96), bibir);
      tepian.rotation.x = Math.PI / 2; tepian.position.set(0, y - 0.02, depan - R); root.add(tepian);
    }
    // kunang-kunang kecil di langit, ikut serempak pelan-pelan
    const N = 80, P = new Float32Array(N * 3), C = new Float32Array(N * 3); A.kk = [];
    for (let i = 0; i < N; i++) { P[i * 3] = (Math.random() - 0.5) * 24; P[i * 3 + 1] = (n - 1) * NAIK + 0.8 + Math.random() * 9; P[i * 3 + 2] = -n * TURUN - 2 - Math.random() * 5; A.kk.push(Math.random() * TAU); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); pg.setAttribute('color', new THREE.BufferAttribute(C, 3));
    A.titik = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.34, map: getSoftTexture('glow'), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    root.add(A.titik);
  }
  function tambahBayi(id) {
    const cfg = DOORS.find((d) => d.id === id), gelap = isSilhouette;
    let rig;
    ihRingan = true; isSilhouette = false;
    try { rig = buildCharacterInstance(cfg, 0, 0, null); } finally { ihRingan = false; isSilhouette = gelap; }
    pasangSendiKepala(rig);
    rig.root.position.set(...A.L.pos[id]);
    [rig.pedestal, rig.pedRim].forEach((m) => { m.scale.x *= 0.76; m.scale[m === rig.pedRim ? 'y' : 'z'] *= 0.76; });
    // cincin alas punya bahan sendiri: warna klan, menyala saat berdetak
    const cincin = new THREE.MeshBasicMaterial({ color: cfg.hex }); rig.pedRim.material = cincin;
    const sinar = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 3.5), new THREE.MeshBasicMaterial({ map: getSoftTexture('glow'), color: cfg.hex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    sinar.rotation.x = -Math.PI / 2; sinar.position.y = 0.03; sinar.renderOrder = -1; rig.root.add(sinar);
    const inti = new Set(); rig.corePulseMeshes.forEach((m) => { if (m.material && m.material.emissive) inti.add(m.material); });
    rig.root.traverse((o) => { o.userData.bayi = A.bayi.length; });
    A.bayi.push({ id, rig, cincin, sinar: sinar.material, warna: new THREE.Color(cfg.hex), inti: [...inti].map((m) => [m, m.emissiveIntensity]), sapa: 0, muncul: 0 });
    A.root.add(rig.root);
  }
  function rangkai() {
    const pos = A.urut.map((id) => A.L.pos[id]);
    A.pos = pos;
    A.tetangga = tetanggaDari(A.L.p.sisi);
    // benang cahaya di lantai antara tetangga
    A.benang = [];
    A.tetangga.forEach((l, i) => l.forEach((j) => {
      if (j < i) return;
      const a = new THREE.Vector3(...pos[i]), b = new THREE.Vector3(...pos[j]), d = b.clone().sub(a), u = new THREE.Vector3(d.x, 0, d.z).normalize().multiplyScalar(0.86);
      a.add(u); b.sub(u); a.y += 0.06; b.y += 0.06;
      const m = a.clone().lerp(b, 0.5); if (d.y) { m.y = b.y + 0.12; m.z = Math.max(a.z, b.z) - 0.32; } else m.y += 0.05;
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 14, d.y ? 0.018 : 0.03, 6), new THREE.MeshBasicMaterial({ color: 0xffb53d, transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending }));
      mesh.renderOrder = -1; A.root.add(mesh); A.benang.push(mesh);
    }));
  }
  function mulai() {
    A.irama = buatIrama(A.tetangga, Math.random);
    A.akor = 0; A.semarak = 0; A.harmoni = 0;
    status();
  }

  function bingkai() {
    const W = window.innerWidth, H = window.innerHeight, k = A.kam, pendek = H < 500 && W > H;   // HP mendatar: teks di kiri, tombol di kanan
    const atas = pendek ? 0 : ui.atas.getBoundingClientRect().bottom + 8, bawah = pendek ? H : ui.bawah.getBoundingClientRect().top - 8, w = pendek ? W - 390 : W, h = Math.max(120, bawah - atas);
    const pos = Object.values(A.L.pos), xs = pos.map((p) => p[0]), ys = pos.map((p) => p[1]);
    const lebar = Math.max(...xs) - Math.min(...xs) + 2.15, tinggi = Math.max(...ys) + 3.1;
    const tan = Math.tan(k.fov * Math.PI / 360), dist = Math.max(tinggi / 2 / tan * (H / h), lebar / 2 / tan * (H / w)) + 1.4;
    k.aspect = W / H;
    A.arahY = tinggi / 2 - 0.55; A.jauh = dist;
    k.setViewOffset(W, H, 0, -((atas + bawah) / 2 - H / 2), W, H);
    k.updateProjectionMatrix();
    renderer.setPixelRatio(A.ringan ? 1 : Math.min(window.devicePixelRatio || 1, W < 900 ? 1.5 : 1.75));
    renderer.setSize(W, H);
  }

  // Satu bayi pada fase tertentu
  function gerak(b, i, t) {
    const f = A.irama.fase[i], kuat = TENANG.matches ? 0.3 : 1, l = lompat(f) * kuat, g = kilat(f), R = b.rig, s = A.semarak;
    const p = ((f / TAU) % 1), darat = p > 0.46 && p < 0.66 ? Math.sin((p - 0.46) / 0.2 * Math.PI) * kuat : 0;
    b.sapa *= 0.94;
    R.body.position.y = l * (0.20 + 0.10 * s) + b.sapa * 0.12;
    R.body.scale.set(1 + 0.035 * darat, 1 - 0.05 * darat + 0.02 * l, 1 + 0.035 * darat);
    R.body.rotation.z = Math.sin(f) * 0.05 * kuat;
    R.arms.forEach((a) => { a.mesh.rotation.x = -(0.10 + l * (0.55 + 1.25 * s)); a.mesh.rotation.z = a.side * (0.08 + l * (0.30 + 0.25 * s)); });
    R.wings.forEach((w) => { w.mesh.rotation.y = w.baseRot + Math.sin(t * w.speed) * w.amp * (0.35 + g); });
    if (R.kepala && R.kepalaAwal) {
      // menoleh ke tetangga yang didengarkan
      let x = 0; if (!A.irama.serempak) A.irama.sisi.forEach((q) => { if (q.i === i || q.j === i) x += q.kuat * Math.sign(A.pos[q.i === i ? q.j : q.i][0] - A.pos[i][0]); });
      b.toleh = (b.toleh || 0) + (Math.max(-1, Math.min(1, x)) * 0.32 - (b.toleh || 0)) * 0.05;
      R.kepala.rotation.y = R.kepalaAwal.y + b.toleh; R.kepala.rotation.x = R.kepalaAwal.x + 0.10 * darat - 0.06 * l;
    }
    R.spinners.forEach((q) => { q.mesh.rotation[q.zSpin ? 'z' : 'y'] += 0.012 * q.dir; });
    R.floaters.forEach((q) => { q.mesh.position.y = q.baseY + Math.sin(t * q.speed) * q.amp; });
    R.orbiters.forEach((o) => { const a = o.angle + t * o.speed * 0.5; o.mesh.position.set(Math.cos(a) * o.radius, o.baseY, Math.sin(a) * o.radius * 0.78); });
    b.inti.forEach(([m, e]) => { m.emissiveIntensity = e * (0.55 + 0.75 * g); });
    nyalakanLentera(R, t, g);
    b.cincin.color.copy(b.warna).multiplyScalar(0.26 + (0.45 + 0.5 * (b.kenal || 0)) * g);
    b.kenal = (b.kenal || 0) + ((A.irama.kenal[i] ? 1 : 0) - (b.kenal || 0)) * 0.06;      // yang belum tersambung lebih redup
    b.sinar.opacity = (0.12 + 0.68 * b.kenal) * g;
    R.pedRim.scale.z = 1 + g * 0.8;
    if (b.muncul < 1) { b.muncul = Math.min(1, b.muncul + 0.05); const m = 1 - Math.pow(1 - b.muncul, 3); R.root.scale.setScalar(0.6 + 0.4 * m); }
  }
  function bunyi(list) {
    if (!IH.klan || !IH.klan.on || S.bisu) return;
    list.forEach((i) => { const id = A.bayi[i].id; IH.klan.ketuk(id, NADA[id][A.irama.serempak ? A.akor % 4 : 0], A.irama.serempak ? 0.11 : 0.17); });
  }
  function maju(dt) {
    A.t += dt;
    if (!A.siap) {                                       // satu bayi per bingkai, supaya layar tidak membeku
      if (A.bayi.length < 8) { tambahBayi(A.urut[A.bayi.length]); ui.isi.textContent = `Memanggil bayi ${A.bayi.length} dari 8`; }
      else { rangkai(); mulai(); A.siap = true; ui.root.classList.add('siap'); }
    } else {
      const I = A.irama, selesai = I.maju(dt);
      if (I.serempak && I.detak.includes(1)) A.akor++;
      bunyi(I.detak);
      if (selesai) status();
      A.semarak += ((I.serempak ? 1 : 0) - A.semarak) * Math.min(1, dt * 1.5);
      A.harmoni += (Math.pow(I.r, 3) * (I.terhubung() / I.n) - A.harmoni) * Math.min(1, dt * 0.8);
      A.bayi.forEach((b, i) => gerak(b, i, A.t));
      I.sisi.forEach((s, k) => { A.benang[k].material.opacity = 0.05 + s.kuat * (0.38 + 0.6 * Math.max(kilat(I.fase[s.i]), kilat(I.fase[s.j]))); });
      const C = A.titik.geometry.attributes.color, h = A.harmoni;
      A.kk.forEach((o, i) => { const g = kilat(I.arah + o * (1 - h) + A.t * 0.6 * Math.sin(o * 7) * (1 - h)) * (0.35 + 0.65 * h); C.setXYZ(i, g, g * 0.78, g * 0.36); });
      C.needsUpdate = true;
    }
    const goyang = TENANG.matches ? 0 : Math.sin(A.t * 0.22) * 0.07, naik = 0.16;
    A.kam.position.set(Math.sin(goyang) * A.jauh, A.arahY + Math.sin(naik) * A.jauh, Math.cos(goyang) * Math.cos(naik) * A.jauh - TURUN);
    A.kam.lookAt(0, A.arahY, -TURUN);
  }
  function ambilAlih(clock) {
    const mentah = clock.getDelta(), dt = Math.min(mentah, 0.05);
    if (!S.open) return false;
    // HP yang tersendat: turunkan ketajaman sekali, geraknya tetap mulus
    if (A && A.siap && !A.ringan && mentah < 0.4) { A.hitung = (A.hitung || 0) + 1; A.lama = (A.lama || 0) + mentah; if (A.hitung === 60) { if (A.lama > 2.2) { A.ringan = true; renderer.setPixelRatio(1); } A.hitung = A.lama = 0; } }
    try { maju(dt); renderer.render(A.scene2, A.kam); }
    catch (e) { console.warn('[IH] serempak', e); IH.ui.toast('Belajar serempak berhenti karena kendala gambar.'); close(); }
    return true;
  }

  // =========================================================================
  // SENTUHAN, TEKS, BUKA DAN TUTUP
  // =========================================================================
  function ketuk(i) {
    if (!A || !A.siap) return;
    const b = A.bayi[i], baru = A.irama.ketuk(i);
    b.sapa = 1;
    if (baru) status(); else if (IH.klan && IH.klan.on) IH.klan.ketuk(b.id, NADA[b.id][0] + (b.id === 'docbot' ? 0 : 12), 0.12);
  }
  function status() {
    const I = A.irama, n = I.terhubung();
    ui.isi.textContent = I.serempak ? 'Mereka serempak. Tidak ada yang memimpin, semua saling mendengarkan.'
      : n === 0 ? 'Delapan bayi, delapan irama. Ketuk satu bayi supaya ia dan tetangganya saling mendengarkan.'
        : n < 8 ? `${n} dari 8 bayi sudah saling mendengarkan. Ketuk bayi lain yang belum tersambung.`
          : 'Semua sudah saling mendengarkan. Tunggu sebentar, iramanya sedang menyatu.';
    ui.ulang.disabled = n === 0;
    ui.tombol.forEach((b, i) => b.setAttribute('aria-pressed', String(I.dengar[i])));
  }
  const labelSuara = () => { const on = !!(IH.klan && IH.klan.on); ui.suara.textContent = on ? 'Bunyi: Nyala' : 'Bunyi: Mati'; ui.suara.setAttribute('aria-pressed', String(on)); };
  function buatUI() {
    const root = el('div'); root.id = 'ih-serempak'; root.className = 'ih-adegan'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Belajar serempak');
    const atas = el('div', 'atas'), isi = el('p'); isi.setAttribute('aria-live', 'polite');
    atas.append(el('h2', '', 'Belajar serempak'), isi);
    const bawah = el('div', 'bawah ih-row');
    const ulang = btn('Acak lagi', 'big', () => { mulai(); });
    const suara = btn('', 'big', () => { if (IH.klan) { IH.klan.setOn(!IH.klan.on); if (IH.klan.on) siapkanBunyi(); } labelSuara(); });
    const tutup = btn('Tutup', 'big gold', () => close());
    const daftar = el('div', 'pilih'); daftar.setAttribute('role', 'group'); daftar.setAttribute('aria-label', 'Pilih bayi');
    bawah.append(ulang, suara, tutup); root.append(atas, daftar, bawah); document.body.append(root);
    ui = { root, atas, isi, bawah, ulang, suara, tutup, daftar, tombol: [] };
    let turun = null;
    const ray = new THREE.Raycaster(), v = new THREE.Vector2();
    root.addEventListener('pointerdown', (e) => { turun = e.target === root ? [e.clientX, e.clientY] : null; });
    root.addEventListener('pointerup', (e) => {
      if (!turun || !A || !A.siap || Math.hypot(e.clientX - turun[0], e.clientY - turun[1]) > 24) return;
      turun = null;
      v.set(e.clientX / window.innerWidth * 2 - 1, 1 - e.clientY / window.innerHeight * 2);
      ray.setFromCamera(v, A.kam);
      // kotak sederhana per bayi: ramah jari kecil, dan jauh lebih ringan daripada mengukur setiap segitiga
      let best = -1, dekat = 1e9; const kotak = new THREE.Box3(), kena = new THREE.Vector3();
      A.pos.forEach((p, i) => { kotak.min.set(p[0] - 0.9, p[1] - 0.1, p[2] - 0.6); kotak.max.set(p[0] + 0.9, p[1] + 2.15, p[2] + 0.6); if (ray.ray.intersectBox(kotak, kena)) { const d = kena.distanceTo(A.kam.position); if (d < dekat) { dekat = d; best = i; } } });
      if (best >= 0) ketuk(best);
    });
    window.addEventListener('resize', () => { if (S.open) ukurUlang(); });
  }
  function ukurUlang() {
    const lain = susun();
    if (lain.p !== A.L.p) { lepas(); siap(); }   // layar diputar: susunan duduk baru
    bingkai();
  }
  function siapkanBunyi() {
    if (!IH.klan || !IH.klan.on || !IH.score || !IH.score.ensure()) return;
    const l = []; [0, 1, 2].forEach((k) => A.urut.forEach((id) => l.push([id, NADA[id][k]])));
    IH.klan.siapkan(l);
  }
  function siap() {
    bangunAdegan();
    ui.root.classList.remove('siap');
    ui.daftar.textContent = '';
    ui.tombol = A.urut.map((id, i) => { const b = btn(DOORS.find((d) => d.id === id).name, '', () => ketuk(i)); b.setAttribute('aria-pressed', 'false'); ui.daftar.append(b); return b; });
    siapkanBunyi();
  }
  function lepas() {
    if (!A) return;
    const h = new THREE.Group(); h.add(A.root); disposeHierarchy(h);
    if (A.scene2.background && A.scene2.background.dispose) A.scene2.background.dispose();
    A.scene2.environment = null; A = null;
  }
  function open() {
    if (S.open) return;
    if (typeof THREE === 'undefined' || !renderer || !scene) { IH.ui.toast('Panggung 3D belum siap.'); return; }
    if (IH.directorActive) { IH.ui.toast('Tutup Mode Sutradara dulu.'); return; }
    IH.ui.close();
    if (IH.imersif) IH.imersif.exit();
    if (IH.score) { IH.score.ensure(); IH.score.stopAll(); }
    if (!ui) buatUI();
    IH.directorActive = true;                            // panggung, musik, dan kata berhenti sementara
    S.open = true; document.body.classList.add('ih-adegan-on');
    ui.root.hidden = false; ui.isi.textContent = 'Memanggil delapan bayi';
    try { siap(); bingkai(); }
    catch (e) { console.warn('[IH] serempak', e); IH.ui.toast('Adegan gagal dibangun di perangkat ini.'); close(); return; }
    labelSuara();
    IH.takeover = ambilAlih;
    try { ui.tutup.focus({ preventScroll: true }); } catch (e) {}
  }
  function close() {
    if (!S.open) return;
    S.open = false; IH.takeover = null; IH.directorActive = false;
    if (IH.klan) IH.klan.stop();
    lepas();
    ui.root.hidden = true; document.body.classList.remove('ih-adegan-on');
    camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
    updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight);
    try { adjustCameraForMode(); refitStageNow(); } catch (e) {}
    if (IH.score) IH.score.resume();
    IH.focusBack('btn-alat');
  }
  const sebelum = IH.blockKeys;
  IH.blockKeys = (e) => {
    if (!S.open) return sebelum ? sebelum(e) : false;
    if (e.ctrlKey || e.metaKey || e.altKey) return true;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (/^[1-8]$/.test(e.key)) ketuk(+e.key - 1);
    return true;
  };
  window.addEventListener('hashchange', () => { if (S.open) close(); });
  IH.ui.register({ id: 'serempak', label: 'Belajar serempak', title: 'Delapan bayi, satu irama', action: () => open() });
  IH.serempak = { open, close, ketuk, buatIrama, tetanggaDari, SUSUN, get aktif() { return S.open; }, get adegan() { return A; } };
})();
