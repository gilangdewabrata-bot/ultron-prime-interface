// Penampil 3D delapan rumah klan untuk halaman Cerita. Data: data/rumah.json. Model: js/balai/<id>.js.
// Bentuk, kamera, dan tanda berasal dari artefak anatomi tiap balai. Dibuang sepenuhnya saat ditutup.
(function () {
  'use strict';
  const IH = window.IH;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lp = (a, b, t) => a + (b - a) * t, ss = (t) => t * t * (3 - 2 * t);
  const KEADAAN = ['buka', 'urai', 'gali', 'hujan', 'redam', 'jam', 'tumbuh'], U = 2 * Math.tan(12 * Math.PI / 180), MASUK = 0.42;
  let kini = null;

  function pasang(wadah, D, saatTutup) {
    tutup();
    const T = window.THREE, SIKAP = D.sikap, N = SIKAP.length - 1, akhirBab = D.bab.length;
    const BAB = [{ judul: 'Rumah klan ' + D.klan, isi: 'Dibangun para Elder, dihuni empat generasi. Tekan Lanjut untuk menyusurinya dan geser untuk memutar. ' + D.jawab + ' Tahan sebentar untuk jeda napas.' }, ...D.bab];
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.createElement('div'); root.className = 'balai';
    root.style.setProperty('--p0', D.latar[0]); root.style.setProperty('--p1', D.latar[1]);
    root.innerHTML = `<div class="layar" tabindex="0" role="img" aria-label="Model 3D ${D.nama}. Panah kiri dan kanan untuk memutar, Enter untuk menyentuh."><canvas></canvas><div class="tanda" aria-hidden="true"></div><p class="aba" role="status"></p></div><div class="bab" aria-live="polite"><h3></h3><p></p></div><div class="kendali"><button type="button" class="lain" data-k="-1">Kembali</button><button type="button" data-k="1">Lanjut</button><span></span><button type="button" class="lain" data-hari>Lihat malam</button><button type="button" class="lain" data-bunyi aria-pressed="false" aria-label="Nyalakan bunyi">Bunyi</button><button type="button" class="lain" data-tutup>Tutup 3D</button></div>`;
    const $ = (s) => root.querySelector(s), layar = $('.layar'), cv = $('canvas'), tanda = $('.tanda'), aba = $('.aba');
    const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    wadah.append(root);
    R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.setClearColor(0, 0);
    const S = new T.Scene(), K = new T.PerspectiveCamera(24, 1, 5, 700), warna = (h) => new T.Color(h).convertSRGBToLinear();
    // Studio kecil: bidang cahaya hangat dan dingin yang dipantulkan logam
    const E = new T.Scene(), bidang = (c, i, x, y, z, w, h) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: warna(c).multiplyScalar(i), side: T.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); E.add(q); };
    E.add(new T.Mesh(new T.SphereGeometry(50, 16, 12), new T.MeshBasicMaterial({ color: warna(D.bola), side: T.BackSide })));
    bidang('#fff1d6', 7, -14, 14, 16, 16, 12); bidang('#cfe4f0', 3, 18, 6, 8, 8, 18); bidang('#ffffff', 2, 0, 20, -4, 20, 8); bidang('#7a5a35', 0.8, 0, -18, 0, 60, 60);
    const pm = new T.PMREMGenerator(R), env = pm.fromScene(E, 0.03); pm.dispose(); E.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); S.environment = env.texture;
    const langit = new T.HemisphereLight(0xdfeaf2, 0x8a7355, D.langit), surya = new T.DirectionalLight(0xfff0d8, D.surya), peta = Math.min(innerWidth, innerHeight) < 600 ? 1024 : 2048;
    surya.position.set(-28, 50, 40); surya.castShadow = true; surya.shadow.mapSize.set(peta, peta); Object.assign(surya.shadow.camera, { left: -44, right: 44, top: 66, bottom: -40, near: 1, far: 170 }); surya.shadow.bias = -0.0006; surya.shadow.normalBias = 0.06; S.add(langit, surya, surya.target);

    let raf = 0, mati = false, tampil = true, kotor = true, W = 1, H = 1, q = 1, bab = 0, p = 0, dari = 0, tuju = 0, t0 = 0, lama = 1100, malam = 0, paksa = null, gelap = null, yaw = 0, tarik = 0, peg = null, label = [], akhir = 0, napas = -1, tahan = 0, larut = false, pilih = null, hit = 0, jumlah = 0, bunyiMati = null;
    const M = window[D.buat](T, { gambar: 'img/', latar: D.latar[0], siap: () => { kotor = true; minta(); } }); S.add(M.grup);
    const minta = () => { if (!raf && !mati && tampil && !document.hidden) { raf = requestAnimationFrame(putar); } };
    const A = new T.Color(D.latar[0]), B = new T.Color(D.latar[1]), NS = 'http://www.w3.org/2000/svg', v = new T.Vector3(), SR = new T.Vector3();
    const jam = (x) => { const m = Math.round(x * 6) * 10; return `Jam ${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`; };
    if (M.arahSurya && M.bayangan) M.saatJam = (x) => { const e = label.find((o) => o.s.textContent.startsWith('Jam')); if (e) { e.s.textContent = jam(x); e.q = M.bayangan.toArray(); } };

    function sorot(b) { pilih = b; M.sorot(b); root.querySelectorAll('.bagian').forEach((e) => e.setAttribute('aria-pressed', String(e.dataset.b === b))); kotor = true; minta(); }
    function tulis() {
      const b = BAB[bab];
      $('.bab h3').textContent = b.judul; $('.bab p').innerHTML = b.isi;
      const h = $('[data-hitung]'); if (h) h.textContent = M.hitung ? `dari ${M.hitung[5] + M.hitung[6] + M.hitung[7]} sel, ${M.hitung[5]} bersisi lima dan ${M.hitung[7]} bersisi tujuh.` : M.bintang ? `Ada ${M.bintang} bintang di atas cakrawala.` : '';
      root.querySelectorAll('.bagian').forEach((e) => e.setAttribute('aria-pressed', 'false'));
      $('.kendali span').textContent = `${bab + 1} dari ${BAB.length}`;
      $('[data-k="-1"]').disabled = bab === 0; $('[data-k="1"]').textContent = bab === akhirBab ? 'Masuk' : 'Lanjut';
      tanda.replaceChildren(); const svg = document.createElementNS(NS, 'svg'); tanda.append(svg);
      label = (D.tanda[bab] || []).map(([teks, lap, titik, l]) => {
        const li = document.createElementNS(NS, 'line'), c = document.createElementNS(NS, 'circle'), s = document.createElement('span'); c.setAttribute('r', 3.5); svg.append(li, c);
        let pos = titik; if (teks === 'Bintang' && M.terang) { teks = M.terang.nama; pos = M.terang.p; } if (teks.startsWith('Jam') && M.bayangan) { teks = jam(M.st.jam || 8); pos = M.bayangan.toArray(); }
        s.textContent = teks; tanda.append(s); return { li, c, s, lap, q: pos, l, w: s.offsetWidth, h: s.offsetHeight };
      });
    }
    const dasar = () => SIKAP[Math.min(N, Math.round(p))].malam || 0;
    function ke(n, lompat) {
      if (n > akhirBab) { dari = p; tuju = N; t0 = performance.now(); lama = 2600; tanda.style.opacity = 0; if (tenang) { p = tuju; } minta(); return; }   // masuk ke maket, lalu mulai lagi
      bab = cl(n, 0, akhirBab); dari = p; tuju = bab === akhirBab ? N - 1 + MASUK : bab; if (lompat || tenang) p = tuju; t0 = performance.now(); lama = bab === akhirBab ? 1900 : 1100;
      paksa = null; if (pilih) sorot(null); tarik = 0; tanda.style.opacity = 0; tulis(); kotor = true; minta();
    }
    function tandai() {
      const tampak = p === tuju && !pilih && napas < 0 && bab < akhirBab ? cl(1.7 - Math.abs(yaw) * 2.4) : 0; tanda.style.opacity = tampak; if (!tampak) return;
      for (const e of label) {
        v.set(...e.q); const G = M.lapis[e.lap]; if (G) { G.updateMatrixWorld(); v.applyMatrix4(G.matrixWorld); } v.project(K);
        const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, a = cl(e.l[0] / 100 * W, e.w / 2 + 8, W - e.w / 2 - 8), b = cl(e.l[1] / 100 * H, e.h / 2 + 8, H - e.h / 2 - 8), dx = x - a, dy = y - b;
        const t = Math.min(1, (e.w / 2) / Math.max(0.01, Math.abs(dx)), (e.h / 2) / Math.max(0.01, Math.abs(dy)));
        e.s.style.transform = `translate(${a - e.w / 2}px,${b - e.h / 2}px)`;
        e.li.setAttribute('x1', a + dx * t); e.li.setAttribute('y1', b + dy * t); e.li.setAttribute('x2', x); e.li.setAttribute('y2', y); e.c.setAttribute('cx', x); e.c.setAttribute('cy', y);
      }
    }
    const sikap = (s, asp) => { if (s.maket && M.maket) { const o = sikap(SIKAP[0], asp), k = M.maket.userData.skala, m = M.maket.position; return { az: o.az, el: o.el, r: o.r * k, x: m.x + o.x * k, y: m.y + o.y * k, z: m.z + o.z * k }; } return { az: s.az || 0, el: s.el || 0, r: Math.max(s.t / U, s.l / (U * asp)), x: s.tx || 0, y: s.ty || 0, z: s.tz || 0 }; };
    // Balai di dalam balai: dunia besar larut ke warna latar, maketnya menjadi dunia berikutnya
    function larutkan(f) {
      if (!M.maket) return false;
      const pakai = f > 0; if (!pakai && !larut) { M.maket.visible = p > N - 1.02 || Math.abs(p - SIKAP.findIndex((s) => s.lihatMaket)) < 0.7; return false; }
      larut = pakai; const w = cl((f - 0.5) / 0.36) * 1.25, tiba = f > 0.996, batas = M.hilang || 0.88;
      for (const k in M.pudar) if (k !== 'maket') M.pudar[k].value = M.pudar[k].ke = tiba ? 0 : w;
      for (const c of M.grup.children) if (c.userData.tanpaMaket) c.visible = c.visible && f < batas; else c.visible = c === M.maket ? !tiba : tiba || f < batas;
      if (tiba || !pakai) R.shadowMap.needsUpdate = true;
      return tiba;
    }
    function gambar() {
      const i = Math.min(N - 1, Math.floor(p)), a = SIKAP[i], b = SIKAP[i + 1], f = p - i, t = ss(f), asp = W / H, keMaket = !!b.maket, o = { malam };
      const tiba = larutkan(keMaket ? f : 0);
      for (const k of KEADAAN) o[k] = tiba ? SIKAP[0][k] || 0 : lp(a[k] || 0, b[k] || 0, keMaket && (k === 'buka' || k === 'gali') && (b[k] || 0) > (a[k] || 0) ? ss(cl(f * 3)) : t);
      if (M.atur(o) || M.segar) { R.shadowMap.needsUpdate = true; M.segar = 0; }
      if (M.arahSurya) SR.copy(M.arahSurya).multiplyScalar(72); else { const g = tiba ? 0 : cl(p / N), e = lp(-0.24, 0.62, g); SR.set(-28 * Math.cos(e) + 40 * Math.sin(e), 50 - 9 * Math.abs(g - 0.4), 28 * Math.sin(e) + 40 * Math.cos(e)); }
      if (surya.position.distanceToSquared(SR) > 0.06) { surya.position.copy(SR); R.shadowMap.needsUpdate = true; }
      const P = sikap(a, asp), Q = tiba ? sikap(SIKAP[0], asp) : sikap(b, asp), e = tiba ? 1 : keMaket ? lp(f, t, 0.6) : t;
      const r = Math.exp(lp(Math.log(P.r), Math.log(Q.r), e)) * (keMaket ? 1 : 1 + 0.1 * Math.sin(Math.PI * f)), w = keMaket && !tiba ? 1 - (r - Q.r) / (P.r - Q.r) : e, az = lp(P.az, Q.az, e) + yaw, el = cl(lp(P.el, Q.el, e), 0.01, 1.2), x = lp(P.x, Q.x, w), y = lp(P.y, Q.y, w), z = lp(P.z, Q.z, w);
      K.aspect = asp; K.position.set(x + Math.sin(az) * Math.cos(el) * r, y + Math.sin(el) * r, z + Math.cos(az) * Math.cos(el) * r); K.lookAt(x, y, z); K.near = Math.max(r * 0.22, r - 90); K.far = r + 170; K.updateProjectionMatrix(); K.updateMatrixWorld();
      langit.intensity = lp(D.langit, 0.16, malam) + (tenang ? 0 : (M.kilat || 0) * 1.1); surya.intensity = lp(D.surya, 0.34, malam); surya.color.setRGB(1, lp(0.87, 0.93, malam), lp(0.69, 1.25, malam));
      if (M.rendah) { surya.color.g *= 1 - 0.20 * M.rendah * (1 - malam); surya.color.b *= 1 - 0.46 * M.rendah * (1 - malam); }
      M.latar.copy(A).lerp(B, malam); if (M.lihat) M.lihat(yaw, az, K);
      R.render(S, K); tandai();
    }
    function putar(now) {
      raf = 0; if (mati) return;
      const mentah = now - akhir, dt = Math.min(0.05, mentah / 1000); let gerak = kotor;
      if (p !== tuju) { const k = cl((now - t0) / lama); p = k >= 1 ? tuju : lp(dari, tuju, tuju > N - 1 ? k : ss(k)); gerak = true; if (p >= N) { gambar(); p = tuju = 0; ke(0, true); } }
      const tm = paksa === null ? dasar() : paksa;
      if (malam !== tm) { malam += Math.sign(tm - malam) * Math.min(Math.abs(tm - malam), tenang ? 1 : dt * 1.6); gerak = true; }
      const g = tm > 0.5; if (g !== gelap) { gelap = g; root.classList.toggle('malam', g); $('[data-hari]').textContent = g ? 'Lihat siang' : 'Lihat malam'; }
      if (napas >= 0) { gerak = true; napas += dt; if (napas > 3.1) { napas = -1; layar.classList.remove('napas'); } }
      if (Math.abs(tarik - yaw) > 0.0004) { yaw += (tarik - yaw) * (tenang ? 1 : 1 - Math.exp(-dt * 13)); gerak = true; } else yaw = tarik;
      // Bangunannya hidup: 30 gambar per detik saat didiamkan, penuh saat disentuh. Mode gerak tenang hanya menggambar perubahan.
      if (!gerak && !tenang && mentah < 32) { minta(); return; }
      const sisa = M.langkah(tenang ? 9 : dt * (napas < 0 ? 1 : Math.max(0.05, 1 - napas * 1.4)), tenang);
      if (gerak || sisa || !tenang) { akhir = now; kotor = false; gambar(); }
      if (gerak && mentah < 250) { jumlah += mentah; if (++hit === 24) { if (jumlah / 24 > 42 && q > 0.6) { q *= 0.84; ukur(); } jumlah = hit = 0; } }   // HP berat: turunkan ketajaman, bukan kelancaran
      if (!tenang || p !== tuju || malam !== tm || yaw !== tarik || sisa) minta();
    }
    const ukur = () => { W = layar.clientWidth; H = layar.clientHeight; if (!W || !H) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.3e6 / (W * H))) * q); R.setSize(W, H, false); for (const e of label) { e.w = e.s.offsetWidth; e.h = e.s.offsetHeight; } kotor = true; minta(); };
    const ro = new ResizeObserver(ukur); ro.observe(layar);
    const io = new IntersectionObserver((e) => { tampil = e[e.length - 1].isIntersecting; akhir = performance.now(); minta(); }); io.observe(layar);
    const bangun = () => { akhir = performance.now(); minta(); }; document.addEventListener('visibilitychange', bangun);
    const mulaiNapas = () => { if (napas >= 0) return; napas = 0; peg = null; layar.classList.add('napas'); aba.textContent = 'Tarik napas'; setTimeout(() => { aba.textContent = 'Lepaskan'; }, 1600); if (window.BUNYI) window.BUNYI.napas(); minta(); };
    const ketuk = (x, y) => { if (larut) return; kotor = true; if (M.ketuk) M.ketuk(x, y, K); if (window.BUNYI) window.BUNYI.ketuk(x, y); minta(); };
    layar.addEventListener('pointerdown', (e) => { peg = [e.clientX, e.clientY, tarik, performance.now()]; layar.setPointerCapture(e.pointerId); clearTimeout(tahan); tahan = setTimeout(() => { if (peg) mulaiNapas(); }, 620); });
    layar.addEventListener('pointermove', (e) => { if (!peg) return; if (Math.hypot(e.clientX - peg[0], e.clientY - peg[1]) > 8) clearTimeout(tahan); tarik = peg[2] - (e.clientX - peg[0]) * 0.008; minta(); });
    layar.addEventListener('pointerup', (e) => { clearTimeout(tahan); if (peg && Math.hypot(e.clientX - peg[0], e.clientY - peg[1]) < 8 && performance.now() - peg[3] < 380) { const b = layar.getBoundingClientRect(); ketuk(cl((e.clientX - b.left) / b.width), cl((e.clientY - b.top) / b.height)); } peg = null; });
    layar.addEventListener('pointercancel', () => { clearTimeout(tahan); peg = null; });
    layar.addEventListener('contextmenu', (e) => e.preventDefault());
    layar.addEventListener('keydown', (e) => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { tarik += d * 0.2; minta(); } else if (e.key === 'Enter' || e.key === ' ') ketuk(0.5, 0.5); else return; e.preventDefault(); e.stopPropagation(); });
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati) tutup(); });
    const kelas = window.pasangSuara, tmb = $('[data-bunyi]');
    window.BALAI = { M };
    if (kelas) bunyiMati = kelas({ motif: `audio/motif/${D.kode}.mp3`, suasana: D.suasana, tombol: tmb }); else tmb.hidden = true;
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) ke(bab + +b.dataset.k); else if ('hari' in b.dataset) { paksa = (paksa === null ? dasar() : paksa) ? 0 : 1; minta(); } else if (b.dataset.b) sorot(pilih === b.dataset.b ? null : b.dataset.b); else if ('tutup' in b.dataset) tutup();
    });
    kini = { id: D.id, tutup() {
      mati = true; cancelAnimationFrame(raf); clearTimeout(tahan); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', bangun); if (bunyiMati) bunyiMati();
      const sudah = new Set(), buang = (x) => { if (x && x.dispose && !sudah.has(x)) { sudah.add(x); x.dispose(); } };
      S.traverse((o) => { buang(o.geometry); [].concat(o.material || []).forEach((m) => { buang(m.map); buang(m); }); if (o.shadow && o.shadow.map) buang(o.shadow.map); });
      env.dispose(); R.dispose(); R.forceContextLoss(); if (window.BALAI && window.BALAI.M === M) window.BALAI = null; root.remove(); if (saatTutup) saatTutup();
    }, ke, get diam() { return p === tuju && malam === (paksa === null ? dasar() : paksa) && Math.abs(yaw - tarik) < 0.001; }, get bab() { return bab; }, get p() { return p; }, M, segi: () => [M.segitiga(), R.info.render.calls, R.info.render.triangles, q] };
    R.shadowMap.needsUpdate = true; ukur(); ke(0, true);
    root.scrollIntoView({ block: 'nearest', behavior: tenang ? 'auto' : 'smooth' });
  }
  function tutup() { const k = kini; kini = null; if (k) k.tutup(); }
  IH.balai = { pasang, tutup, get kini() { return kini; } };
})();
