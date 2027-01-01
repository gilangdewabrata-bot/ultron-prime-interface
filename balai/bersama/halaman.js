/* Halaman anatomi balai: gulir memimpin, model mengikuti. Dipakai bersama semua balai.
   mulaiHalaman({ buat, latar: [siang, malam], SIKAP, TANDA, surya, langkah }) */
window.mulaiHalaman = function ({ buat, latar, SIKAP, TANDA, surya: kuat = 2.2, langit: kuatLangit = .75, bola = '#a9a48f', lensa = null }) {
  const T = window.THREE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lp = (a, b, t) => a + (b - a) * t, ss = t => t * t * (3 - 2 * t);
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches, pang = $('#panggung'), bab = [$('.judul'), ...$$('.bab')], N = SIKAP.length - 1;
  /* tautan langsung dari Tablet Hub: #bab-4 membuka bagian ke-4, #alat-tuas membuka alat coba bernama tuas */
  const keBab = () => { const h = location.hash.slice(1), n = /^bab-(\d+)$/.exec(h), e = n ? bab[+n[1]] : /^alat-[a-z]+$/.test(h) ? $('section.' + h.slice(5)) : null; if (e) e.scrollIntoView({ block: n ? 'center' : 'start' }); }; addEventListener("hashchange", keBab); if (location.hash) { document.readyState === "complete" ? setTimeout(keBab, 60) : addEventListener("load", () => setTimeout(keBab, 60)); }
  let R, M; const cv = document.createElement('canvas');
  try { if (!T || !buat) throw 0; R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { R = null; }
  if (!R) { $('#hari').hidden = true; $$('.bagian').forEach(b => b.disabled = true); return; }

  /* kanvas diberi nama dari judul halaman untuk pembaca layar, dan kata yang bisa disentuh diberi bidang sentuh setinggi jari tanpa menggeser barisnya */
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Model 3D ' + ($('h1') || { textContent: document.title }).textContent.trim());
  { const g = document.createElement('style'); g.textContent = '.bagian{position:relative}.bagian::after{content:"";position:absolute;inset:-9px -5px}'; document.head.append(g); }
  $('#diam').after(cv); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.setClearColor(0, 0);
  const S = new T.Scene(), K = new T.PerspectiveCamera(24, 1, 5, 700), warna = h => new T.Color(h).convertSRGBToLinear();
  /* studio kecil: bidang cahaya hangat dan dingin yang dipantulkan logam */
  { const E = new T.Scene(), b = (c, i, x, y, z, w, h) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: warna(c).multiplyScalar(i), side: T.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); E.add(q); };
    E.add(new T.Mesh(new T.SphereGeometry(50, 16, 12), new T.MeshBasicMaterial({ color: warna(bola), side: T.BackSide }))); b('#fff1d6', 7, -14, 14, 16, 16, 12); b('#cfe4f0', 3, 18, 6, 8, 8, 18); b('#ffffff', 2, 0, 20, -4, 20, 8); b('#7a5a35', .8, 0, -18, 0, 60, 60);
    const g = new T.PMREMGenerator(R); S.environment = g.fromScene(E, .03).texture; g.dispose(); }
  const langit = new T.HemisphereLight(0xdfeaf2, 0x8a7355, kuatLangit), surya = new T.DirectionalLight(0xfff0d8, kuat), kecil = Math.min(innerWidth, innerHeight) < 600;
  surya.position.set(-28, 50, 40); surya.castShadow = true; surya.shadow.mapSize.set(kecil ? 1024 : 2048, kecil ? 1024 : 2048); Object.assign(surya.shadow.camera, { left: -44, right: 44, top: 66, bottom: -40, near: 1, far: 170 }); surya.shadow.bias = -.0006; surya.shadow.normalBias = .06; S.add(langit, surya, surya.target);
  let kotor = true; M = buat(T, { gambar: '../../img/', latar: latar[0], siap: () => { kotor = true; } }); S.add(M.grup);
  /* lensa dari js/sinema.js: celah gelap dan fokus. Dilepas lebih dulu kalau ponselnya berat, sebelum ketajaman diturunkan */
  let lens = lensa && window.LENSA ? window.LENSA(T, R) : null, tataan = new T.Vector2(); if (lens) lens.tandai(M.grup, true);

  /* ---------- ukuran ---------- */
  let W = 1, H = 1, q = 1; const ukur = () => { W = pang.clientWidth; H = pang.clientHeight; const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.7e6 / (W * H))) * q; R.setPixelRatio(d); R.setSize(W, H, false); kotor = true; tata(); };

  /* ---------- tanda ---------- */
  const NS = 'http://www.w3.org/2000/svg', wadah = $('#tanda'), kelompok = {};
  for (const i in TANDA) { const g = document.createElement('div'), v = document.createElementNS(NS, 'svg'); g.append(v); wadah.append(g); g.dataset.i = i; g.style.opacity = 0; kelompok[i] = { g, isi: TANDA[i].map(([teks, lap, p, l]) => { const li = document.createElementNS(NS, 'line'), c = document.createElementNS(NS, 'circle'), s = document.createElement('span'); c.setAttribute('r', 3.5); v.append(li, c); s.textContent = teks; g.append(s); return { li, c, s, lap, p, l, w: 0, h: 0 }; }) }; }
  const tata = () => { for (const i in kelompok) for (const o of kelompok[i].isi) { o.w = o.s.offsetWidth; o.h = o.s.offsetHeight; } };
  const v = new T.Vector3(), tandai = (i, nyata) => { for (const k in kelompok) { const { g, isi } = kelompok[k], o = +k === i ? nyata : 0; if (g._o !== o) g.style.opacity = g._o = o; if (!o) continue;
      for (const e of isi) { v.set(...e.p); const G = M.lapis[e.lap]; if (G) { G.updateMatrixWorld(); v.applyMatrix4(G.matrixWorld); } v.project(K); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, a = cl(e.l[0] / 100 * W, e.w / 2 + 8, W - e.w / 2 - 8), b = cl(e.l[1] / 100 * H, e.h / 2 + 8, H - e.h / 2 - 8);
        const dx = x - a, dy = y - b, t = Math.min(1, (e.w / 2) / Math.max(.01, Math.abs(dx)), (e.h / 2) / Math.max(.01, Math.abs(dy))); e.s.style.transform = `translate(${a - e.w / 2}px,${b - e.h / 2}px)`; e.li.setAttribute('x1', a + dx * t); e.li.setAttribute('y1', b + dy * t); e.li.setAttribute('x2', x); e.li.setAttribute('y2', y); e.c.setAttribute('cx', x); e.c.setAttribute('cy', y); } } };

  /* ---------- gulir ---------- */
  let tuju = 0, p = 0, jangkar = []; const lebar = () => innerWidth >= 900;
  const jangkarkan = () => { const y = scrollY; jangkar = bab.map((b, i) => { const r = b.getBoundingClientRect(), m = b.dataset.akhir ? r.height - innerHeight * (lebar() ? 1 : .42) : 0; return lebar() ? r.top + y + (m ? m : r.height / 2 - innerHeight / 2) : i ? r.top + y - pang.clientHeight + m - innerHeight * (i === 1 ? -.05 : m ? 0 : .05) : 0; }); jangkar[0] = Math.min(jangkar[0], 0); };
  const gulir = () => { const y = scrollY; let i = 0; while (i < jangkar.length - 2 && y >= jangkar[i + 1]) i++; const f = cl((y - jangkar[i]) / (jangkar[i + 1] - jangkar[i])); tuju = i + (SIKAP[i + 1].maket ? cl((f - .12) / .84) : cl((f - .2) / .6)); };

  /* ---------- memutar dengan jari ---------- */
  const st = { yaw: 0, ty: 0, pit: 0, tp: 0 }; let peg = null;
  /* Jeda Napas: tahan jari di bangunan. Selama tiga detik lampunya meredup dan semuanya melambat, lalu bernapas lagi bersama */
  let napas = -1, tahan = 0; { const g = document.createElement('style'); g.textContent = '.panggung{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.panggung canvas{transition:opacity .9s}.panggung.napas canvas{opacity:.34}body .panggung.napas::before{transform:translate(-50%,-50%) scale(.62);transition:background-color .7s,transform 1.5s ease-in-out}#aba{position:absolute;left:0;right:0;top:44%;text-align:center;font:400 30px/1.1 Marcellus,Georgia,serif;opacity:0;transition:opacity .7s;pointer-events:none}.napas #aba{opacity:1}'; document.head.append(g); }
  const aba = document.createElement('div'); aba.id = 'aba'; aba.setAttribute('role', 'status'); pang.append(aba); pang.addEventListener('contextmenu', e => e.preventDefault());
  const mulaiNapas = () => { if (napas >= 0) return; napas = 0; peg = null; kotor = true; pang.classList.add('napas'); aba.textContent = 'Tarik napas'; setTimeout(() => { aba.textContent = 'Lepaskan'; }, 1600); if (window.BUNYI && window.BUNYI.napas) window.BUNYI.napas(); };
  pang.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; peg = [e.clientX, e.clientY, st.ty, st.tp, performance.now()]; pang.setPointerCapture(e.pointerId); clearTimeout(tahan); tahan = setTimeout(() => { if (peg) mulaiNapas(); }, 620); });
  pang.addEventListener('pointermove', e => { if (!peg) return; if (Math.hypot(e.clientX - peg[0], e.clientY - peg[1]) > 8) clearTimeout(tahan); st.ty = peg[2] - (e.clientX - peg[0]) * .008; if (e.pointerType === 'mouse') st.tp = cl(peg[3] + (e.clientY - peg[1]) * .004, -.2, .8); });
  /* ketukan singkat = menyentuh bangunan; bangunannya menjawab, dan kalau bunyi menyala jawabannya terdengar */
  const ketuk = (u, v) => { if (larut) return; kotor = true; if (M.ketuk) M.ketuk(u, v, K); if (window.BUNYI) window.BUNYI.ketuk(u, v); };
  pang.addEventListener('pointerup', e => { clearTimeout(tahan); if (peg && Math.hypot(e.clientX - peg[0], e.clientY - peg[1]) < 8 && performance.now() - peg[4] < 380) { const r = pang.getBoundingClientRect(); ketuk(cl((e.clientX - r.left) / r.width), cl((e.clientY - r.top) / r.height)); } peg = null; });
  pang.addEventListener('pointercancel', () => { clearTimeout(tahan); peg = null; });
  pang.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { st.ty += d * .2; e.preventDefault(); } if (e.target === pang && (e.key === 'Enter' || e.key === ' ')) { ketuk(.5, .5); e.preventDefault(); } });

  /* ---------- siang dan malam ---------- */
  let malam = 0, paksa = null, gelap = null; const tmb = $('#hari'), dasar = () => SIKAP[Math.round(p)].malam || 0;
  tmb.addEventListener('click', () => { paksa = (paksa ?? dasar()) ? 0 : 1; });
  const A = new T.Color(latar[0]), B = new T.Color(latar[1]);

  /* ---------- bagian yang disorot ---------- */
  let pilih = null; const sorot = b => { pilih = b; M.sorot(b); $$('.bagian').forEach(e => e.setAttribute('aria-pressed', e.dataset.b === b)); };
  $$('.bagian').forEach(e => { e.type = 'button'; e.setAttribute('aria-pressed', false); e.addEventListener('click', () => sorot(pilih === e.dataset.b ? null : e.dataset.b)); });

  /* ---------- kamera ---------- */
  const u = 2 * Math.tan(12 * Math.PI / 180), KEADAAN = ['buka', 'urai', 'gali', 'hujan', 'redam', 'jam', 'tumbuh'];
  const sikap = (s, asp) => { if (s.maket && M.maket) { const o = sikap(SIKAP[0], asp), k = M.maket.userData.skala, m = M.maket.position; return { az: o.az, el: o.el, r: o.r * k, x: m.x + o.x * k, y: m.y + o.y * k, z: m.z + o.z * k }; } return { az: s.az || 0, el: s.el || 0, r: Math.max(s.t / u, s.l / (u * asp)), x: s.tx || 0, y: s.ty || 0, z: s.tz || 0 }; };
  const SR = new T.Vector3(); let akhir = 0, babKini = -1, lama = 0, hit = 0, tampil = true, pertama = true, larut = false;
  /* balai di dalam balai: dunia besar larut ke warna kertas, maketnya menjadi dunia berikutnya */
  const larutkan = f => { if (!M.maket) return false; const pakai = f > 0; if (!pakai && !larut) { M.maket.visible = p > N - 1.02 || Math.abs(p - SIKAP.findIndex(s => s.lihatMaket)) < .7; return false; } larut = pakai; const w = cl((f - .5) / .36) * 1.25, tiba = f > .996; for (const k in M.pudar) if (k !== 'maket') M.pudar[k].value = M.pudar[k].ke = tiba ? 0 : w; for (const c of M.grup.children) if (c.userData.tanpaMaket) c.visible = c.visible && f < (M.hilang || .88); else c.visible = c === M.maket ? !tiba : tiba || f < (M.hilang || .88); if (tiba || !pakai) R.shadowMap.needsUpdate = true; return tiba; };
  const gambar = dt => { const i = Math.min(N - 1, Math.floor(p)), a = SIKAP[i], b = SIKAP[i + 1], f = p - i, t = ss(f), asp = W / H, keMaket = !!b.maket;
    const o = { malam }; const tiba = larutkan(keMaket ? f : 0); for (const k of KEADAAN) o[k] = tiba ? SIKAP[0][k] || 0 : lp(a[k] || 0, b[k] || 0, keMaket && (k === 'buka' || k === 'gali') && (b[k] || 0) > (a[k] || 0) ? ss(cl(f * 3)) : t); if (M.atur(o) || M.segar) { R.shadowMap.needsUpdate = true; M.segar = 0; }
    /* matahari ikut berjalan: balai yang punya arah sendiri memakainya, yang lain bergeser pelan dari pagi ke sore, jadi bayangannya hidup */
    { const q = SR; if (M.arahSurya) q.copy(M.arahSurya).multiplyScalar(72); else { const g = tiba ? 0 : cl(p / N), a = lp(-.24, .62, g); q.set(-28 * Math.cos(a) + 40 * Math.sin(a), 50 - 9 * Math.abs(g - .4), 28 * Math.sin(a) + 40 * Math.cos(a)); } if (surya.position.distanceToSquared(q) > .06) { surya.position.copy(q); R.shadowMap.needsUpdate = true; } }
    const P = sikap(a, asp), Q = tiba ? sikap(SIKAP[0], asp) : sikap(b, asp), e = tiba ? 1 : keMaket ? lp(f, t, .6) : t;
    const r = Math.exp(lp(Math.log(P.r), Math.log(Q.r), e)) * (keMaket ? 1 : 1 + .1 * Math.sin(Math.PI * f)), w = keMaket && !tiba ? 1 - (r - Q.r) / (P.r - Q.r) : e, az = lp(P.az, Q.az, e) + st.yaw, el = cl(lp(P.el, Q.el, e) + st.pit, .01, 1.2), x = lp(P.x, Q.x, w), y = lp(P.y, Q.y, w), z = lp(P.z, Q.z, w);
    K.aspect = asp; K.position.set(x + Math.sin(az) * Math.cos(el) * r, y + Math.sin(el) * r, z + Math.cos(az) * Math.cos(el) * r); K.lookAt(x, y, z); K.near = Math.max(r * .22, r - 90); K.far = r + 170; K.updateProjectionMatrix(); K.updateMatrixWorld();
    langit.intensity = lp(kuatLangit, .16, malam) + (tenang ? 0 : (M.kilat || 0) * 1.1); surya.intensity = lp(kuat, .34, malam); surya.color.setRGB(1, lp(.87, .93, malam), lp(.69, 1.25, malam)); if (M.rendah) { surya.color.g *= 1 - .20 * M.rendah * (1 - malam); surya.color.b *= 1 - .46 * M.rendah * (1 - malam); } M.latar.copy(A).lerp(B, malam);
    if (M.lihat) M.lihat(st.yaw, az, K); if (lens && !larut) { R.getDrawingBufferSize(tataan); lens.gambar(S, K, tataan.x, tataan.y, { fokus: r, near: Math.max(.5, r - 14), far: r + 22, tepi: 0, ...lensa }); } else R.render(S, K); const dekat = Math.round(p); tandai(dekat, pilih || napas >= 0 ? 0 : cl(1 - Math.abs(p - dekat) * 7) * cl(1.7 - Math.abs(st.yaw) * 2.2 - Math.abs(st.pit) * 2)); };
  /* Film Balai (film-balai.js) meminjam kanvas ini: selama dipinjam, gulir dan jari tidak menggerakkan kamera */
  let peminjam = null; const lukis = r => { if (lens) { R.getDrawingBufferSize(tataan); lens.gambar(S, K, tataan.x, tataan.y, { fokus: r, near: Math.max(.3, r * .1), far: r + 40, tepi: 0, ...lensa }); } else R.render(S, K); };
  const putaran = w => { requestAnimationFrame(putaran); if (peminjam) { const d = Math.min(.05, (w - akhir) / 1000); if (w - akhir < 15) return; akhir = w; if (!document.hidden) peminjam(d); return; } if (!tampil || document.hidden) { akhir = w; return; } const mentah = w - akhir, dt = Math.min(.05, mentah / 1000);
    let gerak = kotor; const s0 = p; p += (tuju - p) * (tenang ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(tuju - p) < .0005) p = tuju; const jalan = Math.abs(p - s0); if (jalan) { gerak = true; const e = Math.exp(-jalan * 6); st.ty *= e; st.tp *= e; }
    const d = Math.round(p); if (d !== babKini) { babKini = d; paksa = null; if (pilih) sorot(null); }
    const tm = paksa ?? dasar(); if (malam !== tm) { malam += Math.sign(tm - malam) * Math.min(Math.abs(tm - malam), tenang ? 1 : dt * 1.4); gerak = true; } const g = tm > .5; if (g !== gelap) { gelap = g; document.body.classList.toggle('malam', g); tmb.textContent = g ? 'Lihat siang' : 'Lihat malam'; }
    if (napas >= 0) { gerak = true; napas += dt; if (napas > 3.1) { napas = -1; pang.classList.remove('napas'); } } const lambat = napas < 0 ? 1 : Math.max(.05, 1 - napas * 1.4);
    const k = 1 - Math.exp(-dt * 13); for (const [x, y] of [['yaw', 'ty'], ['pit', 'tp']]) { const e = st[y] - st[x]; if (Math.abs(e) > .0004) { st[x] += e * k; gerak = true; } else st[x] = st[y]; }
    if (!gerak && tenang && !M.langkah(9, true)) return; if (!gerak && !tenang && mentah < 32) return; if (!tenang || gerak) M.langkah(tenang ? 9 : Math.min(.05, mentah / 1000) * lambat, tenang);
    akhir = w; kotor = false; gambar(dt); if (pertama) { pertama = false; $('#diam').style.opacity = 0; }
    /* ponsel yang berat: turunkan ketajaman sedikit demi sedikit, bukan kelancarannya */
    if (gerak && mentah < 250) { lama += mentah; if (++hit === 24) { if (lama / 24 > 42 && lens) { lens.buang(); lens = null; } else if (lama / 24 > 42 && q > .68) { q *= .84; ukur(); } lama = hit = 0; } } };
  new IntersectionObserver(e => { tampil = e[0].isIntersecting; }).observe(pang);
  const pengukur = new ResizeObserver(() => { ukur(); jangkarkan(); gulir(); }); pengukur.observe(pang); pengukur.observe($('#teks'));
  addEventListener('scroll', gulir, { passive: true }); document.fonts && document.fonts.ready.then(() => { tata(); jangkarkan(); gulir(); kotor = true; });
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); $('#diam').style.opacity = 1; }); cv.addEventListener('webglcontextrestored', () => { R.shadowMap.needsUpdate = true; kotor = true; $('#diam').style.opacity = 0; });
  ukur(); jangkarkan(); gulir(); p = tuju; R.shadowMap.needsUpdate = true;
  /* Pemanasan: tiap jenis bahan digambar sekali ke satu titik sudut kanvas, satu per satu, dan di antaranya halaman sempat bergerak. Selama itu gambar diam tetap tampil, jadi teksnya langsung bisa digulir.
     Setelah gambar pertama muncul, bahan yang masih tersembunyi (isi ruang yang baru terbuka saat digulir) disusun saat halaman diam, jadi guliran pertamanya tidak tersendat. */
  { M.atur({ ...Object.fromEntries(KEADAAN.map(k => [k, SIKAP[Math.round(p)][k] || 0])), malam }); R.debug.checkShaderErrors = /[?&]periksa/.test(location.search);
    const LAPIS = 30, ada = new Set(), teduh = new Set(), depan = [], nanti = [], jelajah = (o, tampak) => { tampak = tampak && o.visible; if (o.isLight) o.layers.enable(LAPIS); if (o.material && o.geometry) { const m = [].concat(o.material), k = m.map(x => x.uuid).join() + (o.isInstancedMesh ? 'i' : '') + (o.geometry.attributes.color ? 'w' : ''); if (!ada.has(k)) { ada.add(k); (tampak ? depan : nanti).push(o); } } o.children.forEach(c => jelajah(c, tampak)); };
    jelajah(S, true); let n = 0; const lapis = K.layers.mask;
    const satu = o => { const d = (o.customDepthMaterial || 0).uuid + (o.isInstancedMesh ? 'i' : ''), potong = o.frustumCulled, l = o.layers.mask; R.shadowMap.needsUpdate = !!o.castShadow && !teduh.has(d); teduh.add(d); o.frustumCulled = false; o.layers.enable(LAPIS); K.layers.set(LAPIS);
      try { R.setScissorTest(true); R.setScissor(0, 0, 1, 1); R.render(S, K); } finally { o.frustumCulled = potong; o.layers.mask = l; K.layers.mask = lapis; R.setScissorTest(false); } };
    const wakil = Object.create(S); wakil.traverse = f => f(wakil.kini);
    /* Lampu ruang ikut hilang dan muncul bersama ruangnya, dan jumlah lampu mengubah program semua bahan. Jadi keadaan tiap bagian dicoba lebih dulu, bagian terdekat duluan, lalu dikembalikan sebelum sempat tergambar. */
    const kunci = o => [].concat(o.material).map(x => x.uuid).join() + (o.isInstancedMesh ? 'i' : '') + (o.geometry.attributes.color ? 'w' : '') + (o.isMesh && o.receiveShadow ? 'b' : ''), sudah = new Set(), isi = i => ({ ...Object.fromEntries(KEADAAN.map(k => [k, SIKAP[i][k] || 0])), malam });
    const tampakDi = i => { let n = 0; const A = []; M.atur(isi(i)); S.traverseVisible(o => { if (o.isPointLight) n++; else if (o.material && o.geometry) A.push(o); }); return A.filter(o => { const k = n + kunci(o); return !sudah.has(k) && sudah.add(k); }); };
    const kini = Math.round(p), antre = [...SIKAP.keys()].filter(i => !SIKAP[i].maket).sort((a, b) => Math.abs(a - kini) - Math.abs(b - kini)); let bagian = -1, L = [];
    const sisa = () => { if (kotor || p !== tuju || !tampil || document.hidden || larut) return setTimeout(sisa, 200); const st = { ...M.st }, nada = M.saatNada; let q = 0; M.saatNada = null;
      const t = performance.now(), ada0 = R.info.programs.length;
      /* satu giliran: paling banyak satu program baru, atau 8 milidetik bahan yang programnya sudah ada */
      try { do { if (!L.length && antre.length) { bagian = antre.shift(); L = tampakDi(bagian); if (bagian === kini) L = []; } else if (L.length) { M.atur(isi(bagian)); wakil.kini = L.shift(); R.compile(wakil, K); } else if (nanti.length) { wakil.kini = nanti.shift(); R.compile(wakil, K); } else q = 1; } while (!q && R.info.programs.length === ada0 && performance.now() - t < 8); } catch (e) { q = 1; }
      M.atur(st); M.saatNada = nada; if (!q) setTimeout(sisa, L.length ? 40 : 90); };
    const susun = () => { const t = performance.now(); try { while (n < depan.length && performance.now() - t < 14) satu(depan[n++]); } catch (e) { n = depan.length; } if (n < depan.length) return setTimeout(susun); R.shadowMap.needsUpdate = kotor = true; requestAnimationFrame(putaran); setTimeout(sisa, 700); }; setTimeout(susun); }
  const pinjam = f => { peminjam = f; if (!f) { ukur(); jangkarkan(); gulir(); p = tuju; babKini = -1; M.latar.copy(A).lerp(B, malam); R.shadowMap.needsUpdate = true; kotor = true; } else ukur(); };
  { const b = document.createElement('button'), w = $('.tombol'); b.type = 'button'; b.id = 'film'; b.textContent = 'Putar film'; if (w) w.prepend(b); let F = null; const jl = i => i ? (bab[i].querySelector('h2') || { textContent: '' }).textContent.trim() : $('h1').textContent.trim();
    const siap = () => new Promise((ya, tidak) => { if (F) return ya(F); const jadi = () => { F = window.FILM_BALAI({ T, S, K, R, M, langit, surya, kuat, hemi: kuatLangit, latar, SIKAP, judul: jl, pang, cv, lukis }); ya(F); }; if (window.FILM_BALAI) return jadi(); const q = document.createElement('script'); q.src = '../bersama/film-balai.js'; q.onload = jadi; q.onerror = tidak; document.head.append(q); });
    b.addEventListener('click', () => { b.disabled = true; siap().then(f => f.mulai(pinjam)).catch(() => { b.textContent = 'Film gagal dimuat'; }).finally(() => { b.disabled = false; }); }); window.BALAI_FILM = siap; }
  window.BALAI = { pinjam, get lensa() { return !!lens; }, M, st, R, S, K, gambarUlang: () => { kotor = true; }, jangkar: () => jangkar, p: () => p, segi: () => [M.segitiga(), R.info.render.calls, R.info.render.triangles, q] };
};
