// Menara Inti dalam 3D untuk halaman Cerita. Model: js/menara.js.
// Hanya menggambar saat ada perubahan. Dibuang sepenuhnya saat ditutup.
(function () {
  'use strict';
  const IH = window.IH, PI = Math.PI;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lp = (a, b, t) => a + (b - a) * t, ss = (t) => t * t * (3 - 2 * t);
  // l dan t: lebar dan tinggi yang harus masuk gambar, dalam B (tinggi satu Baby)
  const BAB = [
    { judul: 'Rumah klan Sparky', isi: 'Dibangun para Elder, dihuni empat generasi. Tekan Lanjut untuk membukanya, geser gambarnya untuk memutar.', az: 0.34, el: 0.1, l: 43, t: 47, ty: 18.2, buka: 0 },
    { judul: 'Gerbang dari cangkang kumbang', isi: 'Kumbang menyimpan sayapnya di balik dua cangkang keras. Gerbang ini meniru itu: dua dinding beton biru bergeser ke samping, dan seluruh isi rumah terlihat. Di luar, dua tanduk setinggi 40 B menangkap petir.', az: 0.02, el: 0.1, l: 43, t: 47, ty: 18.2, buka: 0.72, tanda: [['Tanduk', 'tanduk', [-18.2, 21, -5.6], [15, 12]], ['Gerbang', 'tanduk', [13.6, 12, 5.4], [84, 74]]] },
    { judul: 'Baby tidur paling dalam', isi: 'Larva kumbang rusa tumbuh di dalam tanah selama <a href="https://belgianjournalofzoology.eu/BJZ/article/download/95/140/239" target="_blank" rel="noopener">dua sampai tiga tahun</a>. Maka ruang Baby ada di bawah aula: dinding kayu tua, lima sarang empuk, dan satu tungku cahaya di tengah.', az: 0.12, el: 0.2, l: 17.5, t: 9, ty: -3.7, buka: 1, tanda: [['Tungku cahaya', 'baby', [0, -4.4, 0], [50, 12]], ['Sarang', 'baby', [-4.4, -5, 2.1], [18, 88]]] },
    { judul: 'Teen punya pintu sendiri', isi: 'Delapan bilik mengelilingi aula. Isinya ranjang, meja, dan pintu kaca. Pintu dibuka, ia langsung di tengah keluarga. Pintu ditutup, ia boleh sendirian.', az: -0.3, el: 0.2, l: 26, t: 12, ty: 2.6, buka: 1, tanda: [['Bilik Teen', 'teen', [-6.6, 2.2, -6.6], [22, 12]], ['Aula', 'teen', [1.8, 0, 3.4], [52, 90]]] },
    { judul: 'Adult bekerja di atas aula', isi: 'Enam meja menghadap panel daya di lantai kerja. Dari pagarnya, aula di bawah tetap terlihat. Jembatan membawa mereka ke Menara Pembangkit setiap hari.', az: -0.36, el: 0.13, l: 36, t: 13, tx: 3.6, ty: 8.6, buka: 1, tanda: [['Panel daya', 'adult', [-2.4, 8.7, -11], [24, 12]], ['Jembatan', 'adult', [15.4, 6.6, 5.1], [84, 14]]] },
    { judul: 'Meja tanpa kepala', isi: 'Meja Dewan berbentuk cincin. Delapan tanda warna untuk delapan klan, semuanya sama jauh dari Reaktor Teras. Undakan di belakang disediakan untuk Baby dan Teen.', az: 0.16, el: 0.13, l: 22, t: 12, ty: 16.9, buka: 1, tanda: [['Reaktor Teras', 'dewan', [0, 17.8, 0.8], [50, 10]], ['Undakan', 'dewan', [-9.4, 14.2, -3.4], [18, 90]]] },
    { judul: 'Elder paling atas, tanpa tangga', isi: 'Elder mengambang, jadi galeri ini tidak butuh tangga atau kursi. Dua cincin emas menjadi dermaga tempat mereka berhenti. Sirip beton menyaring matahari.', az: -0.16, el: 0.03, l: 20, t: 13, ty: 25.2, buka: 1, tanda: [['Dermaga Elder', 'elder', [-3.8, 22.9, -2.4], [26, 91]], ['Sirip cahaya', 'elder', [-6.3, 26.4, -5.4], [20, 10]]] },
    { judul: 'Enam lapisan, satu poros cahaya', isi: 'Bagian tengah semua lantai terbuka, tepat segaris, supaya cahaya turun sampai ke aula. Tangga dan lift dipisah ke menara pelayan di belakang.', az: 0.55, el: 0.2, l: 45, t: 82, ty: 26, buka: 1, urai: 1, tanda: [['Mahkota', 'mahkota', [6.6, 34.6, 0], [82, 6]], ['Elder', 'elder', [8.8, 25, 0], [82, 21]], ['Dewan', 'dewan', [11.4, 17, 0], [84, 36]], ['Adult', 'adult', [-13, 9.5, -2], [14, 50]], ['Teen', 'teen', [-13, 3, -2], [13, 66]], ['Baby', 'baby', [-1, -4, 6], [22, 95]]] },
    { judul: 'Malam, cahaya mengumpul', isi: 'Menjelang tidur, terang tinggal di tungku Baby dan Reaktor Teras. Para peneliti menyarankan <a href="https://doi.org/10.1371/journal.pbio.3001571" target="_blank" rel="noopener">paling banyak 10 lux melanopik</a> dalam tiga jam sebelum tidur.', az: -0.24, el: 0.09, l: 43, t: 52, ty: 15.6, buka: 1, malam: 1 }
  ];
  let kini = null;

  function pasang(isi) {
    tutup();
    const T = window.THREE;
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.createElement('div'); root.className = 'balai';
    root.innerHTML = `<div class="layar" tabindex="0" role="img" aria-label="Model 3D Menara Inti. Panah kiri dan kanan untuk memutar."><canvas></canvas><div class="tanda" aria-hidden="true"></div></div><div class="bab" aria-live="polite"><h3></h3><p></p></div><div class="kendali"><button type="button" class="lain" data-k="-1">Kembali</button><button type="button" data-k="1">Lanjut</button><span></span><button type="button" class="lain" data-hari>Lihat malam</button><button type="button" class="lain" data-tutup>Tutup 3D</button></div>`;
    const $ = (s) => root.querySelector(s), layar = $('.layar'), cv = $('canvas'), tanda = $('.tanda');
    const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    const simpan = [...isi.children]; simpan.forEach((e) => { e.hidden = true; e.style.display = 'none'; }); isi.append(root);
    R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.setClearColor(0, 0);
    const S = new T.Scene(), K = new T.PerspectiveCamera(24, 1, 5, 700), warna = (h) => new T.Color(h).convertSRGBToLinear();
    // Studio kecil: bidang cahaya hangat dan dingin yang dipantulkan kuningan
    const E = new T.Scene(), bidang = (c, i, x, y, z, w, h) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: warna(c).multiplyScalar(i), side: T.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); E.add(q); };
    E.add(new T.Mesh(new T.SphereGeometry(50, 16, 12), new T.MeshBasicMaterial({ color: warna('#a9a48f'), side: T.BackSide })));
    bidang('#fff1d6', 7, -14, 14, 16, 16, 12); bidang('#cfe4f0', 3, 18, 6, 8, 8, 18); bidang('#ffffff', 2, 0, 20, -4, 20, 8); bidang('#7a5a35', 0.8, 0, -18, 0, 60, 60);
    const pm = new T.PMREMGenerator(R), env = pm.fromScene(E, 0.03); pm.dispose(); S.environment = env.texture;
    const langit = new T.HemisphereLight(0xdfeaf2, 0x8a7355, 0.75), surya = new T.DirectionalLight(0xfff0d8, 2.2), peta = Math.min(innerWidth, innerHeight) < 600 ? 1024 : 2048;
    surya.position.set(-28, 50, 40); surya.castShadow = true; surya.shadow.mapSize.set(peta, peta); Object.assign(surya.shadow.camera, { left: -44, right: 44, top: 66, bottom: -40, near: 1, far: 170 }); surya.shadow.bias = -0.0006; surya.shadow.normalBias = 0.06; S.add(langit, surya, surya.target);

    let raf = 0, mati = false, tampil = true, W = 1, H = 1, bab = 0, p = 0, dari = 0, t0 = 0, malam = 0, tujuMalam = 0, yaw = 0, peg = null, tarik = 0, label = [], lalu = 0;
    const minta = () => { if (!raf && !mati && tampil) raf = requestAnimationFrame(gambar); };
    const M = window.buatMenaraInti(T, { gambar: 'img/menara/', siap: minta }); S.add(M.grup);
    const NS = 'http://www.w3.org/2000/svg';
    function tulis() {
      const b = BAB[bab];
      $('.bab h3').textContent = b.judul; $('.bab p').innerHTML = b.isi; $('.kendali span').textContent = `${bab + 1} dari ${BAB.length}`;
      $('[data-k="-1"]').disabled = bab === 0; $('[data-k="1"]').disabled = bab === BAB.length - 1;
      tanda.replaceChildren(); const svg = document.createElementNS(NS, 'svg'); tanda.append(svg);
      label = (b.tanda || []).map(([teks, lap, q, l]) => { const li = document.createElementNS(NS, 'line'), c = document.createElementNS(NS, 'circle'), s = document.createElement('span'); c.setAttribute('r', 3.5); svg.append(li, c); s.textContent = teks; tanda.append(s); return { li, c, s, lap, q, l, w: s.offsetWidth, h: s.offsetHeight }; });
    }
    function hari(n) { tujuMalam = n; root.classList.toggle('malam', !!n); $('[data-hari]').textContent = n ? 'Lihat siang' : 'Lihat malam'; if (tenang) malam = n; minta(); }
    function ke(n) { bab = cl(n, 0, BAB.length - 1); dari = p; t0 = performance.now(); yaw = tarik = 0; tanda.style.opacity = 0; if (tenang) p = bab; tulis(); hari(BAB[bab].malam || 0); }
    const v = new T.Vector3();
    function tandai() {
      for (const e of label) {
        v.set(...e.q); const G = M.lapis[e.lap]; if (G) { G.updateMatrixWorld(); v.applyMatrix4(G.matrixWorld); } v.project(K);
        const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, a = cl(e.l[0] / 100 * W, e.w / 2 + 8, W - e.w / 2 - 8), b = cl(e.l[1] / 100 * H, e.h / 2 + 8, H - e.h / 2 - 8), dx = x - a, dy = y - b;
        const t = Math.min(1, (e.w / 2) / Math.max(0.01, Math.abs(dx)), (e.h / 2) / Math.max(0.01, Math.abs(dy)));
        e.s.style.transform = `translate(${a - e.w / 2}px,${b - e.h / 2}px)`;
        Object.entries({ x1: a + dx * t, y1: b + dy * t, x2: x, y2: y }).forEach(([k, n]) => e.li.setAttribute(k, n)); e.c.setAttribute('cx', x); e.c.setAttribute('cy', y);
      }
      tanda.style.opacity = Math.abs(yaw) < 0.25 ? 1 : 0;
    }
    function gambar(now) {
      raf = 0; if (mati) return;
      const dt = Math.min(0.05, (now - lalu) / 1000); lalu = now;
      let gerak = false;
      if (p !== bab) { const k = cl((now - t0) / 1100); p = k >= 1 ? bab : lp(dari, bab, ss(k)); gerak = p !== bab; }
      if (malam !== tujuMalam) { malam += Math.sign(tujuMalam - malam) * Math.min(Math.abs(tujuMalam - malam), dt * 1.6); gerak = true; }
      if (Math.abs(tarik - yaw) > 0.001) { yaw += (tarik - yaw) * (tenang ? 1 : 1 - Math.exp(-dt * 13)); gerak = true; }
      const i = Math.min(BAB.length - 2, Math.floor(p)), a = BAB[i], b = BAB[i + 1], t = p - i, isiN = (k) => lp(a[k] || 0, b[k] || 0, t);
      if (M.atur({ buka: isiN('buka'), urai: isiN('urai'), malam })) R.shadowMap.needsUpdate = true;
      const asp = W / H, u = 2 * Math.tan(12 * PI / 180), jar = (s) => Math.max(s.t / u, s.l / (u * asp)), r = Math.exp(lp(Math.log(jar(a)), Math.log(jar(b)), t)), az = isiN('az') + yaw, el = isiN('el'), tx = isiN('tx'), ty = isiN('ty');
      K.aspect = asp; K.position.set(tx + Math.sin(az) * Math.cos(el) * r, ty + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r); K.lookAt(tx, ty, 0); K.near = Math.max(2, r - 90); K.far = r + 160; K.updateProjectionMatrix(); K.updateMatrixWorld();
      langit.intensity = lp(0.75, 0.16, malam); surya.intensity = lp(2.2, 0.34, malam); surya.color.setRGB(1, lp(0.87, 0.93, malam), lp(0.69, 1.25, malam));
      R.render(S, K);
      if (p === bab) tandai();
      if (gerak) minta();
    }
    const ukur = () => { W = layar.clientWidth; H = layar.clientHeight; if (!W || !H) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.4e6 / (W * H)))); R.setSize(W, H, false); minta(); };
    const ro = new ResizeObserver(ukur); ro.observe(layar);
    const io = new IntersectionObserver((e) => { tampil = e[e.length - 1].isIntersecting; minta(); }); io.observe(layar);
    layar.addEventListener('pointerdown', (e) => { peg = [e.clientX, tarik]; layar.setPointerCapture(e.pointerId); });
    layar.addEventListener('pointermove', (e) => { if (!peg) return; tarik = peg[1] - (e.clientX - peg[0]) * 0.008; minta(); });
    ['pointerup', 'pointercancel'].forEach((n) => layar.addEventListener(n, () => { peg = null; }));
    layar.addEventListener('keydown', (e) => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { tarik += d * 0.2; e.preventDefault(); e.stopPropagation(); minta(); } });
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati) tutup(); });
    root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) ke(bab + +b.dataset.k); else if ('hari' in b.dataset) hari(tujuMalam ? 0 : 1); else { tutup(); const t = isi.querySelector('[data-3d]'); if (t) t.focus(); } });
    kini = { tutup() {
      mati = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      S.traverse((o) => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); }); }); env.dispose(); R.dispose(); R.forceContextLoss(); root.remove();
      simpan.forEach((e) => { e.hidden = false; e.style.display = ''; }); const t = isi.querySelector('[data-3d]'); if (t) { t.disabled = false; t.textContent = 'Buka dalam 3D'; }
    }, ke, get diam() { return !raf && p === bab; }, get bab() { return bab; }, segi: () => [M.segitiga(), R.info.render.calls] };
    R.shadowMap.needsUpdate = true; ukur(); ke(0);
    root.scrollIntoView({ block: 'nearest', behavior: tenang ? 'auto' : 'smooth' });
  }
  function tutup() { const k = kini; kini = null; if (k) k.tutup(); }
  IH.balai = { pasang, tutup, get kini() { return kini; } };
})();
