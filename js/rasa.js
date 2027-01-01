// ---- RASA v11.6: Arah A "Rumah yang Sedikit Retak"
// Bank Kata per karakter dan momen, Jeda Napas 3 Detik, Tik-Tik mengintip di pojok Panggung, dan kebiasaan diam.
// Dimuat sesudah fitur.js. Setiap bagian dibungkus try supaya fitur lain tetap jalan bila satu bagian gagal.
(function () {
  'use strict';
  const IH = window.IH;
  if (!IH || !IH.ui || typeof THREE === 'undefined') return;
  const el = IH.ui.el, btn = IH.ui.btn;
  const calm = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const rand = (a, b) => a + Math.random() * (b - a);
  const PH = ['baby', 'teen', 'adult', 'elder'];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // ---------- gaya ----------
  const css = document.createElement('style');
  css.textContent = [
    '#ih-kata{position:fixed;z-index:13;left:16px;right:16px;margin-inline:auto;width:fit-content;max-width:min(420px,calc(100vw - 32px));top:calc(172px + var(--st));padding:10px 16px;border-radius:16px;background:rgba(43,26,52,.88);color:#fff7ec;font-size:15px;line-height:1.38;box-shadow:0 6px 24px rgba(10,6,20,.35);opacity:0;transform:translateY(-6px);transition:opacity .5s,transform .5s;pointer-events:none;cursor:pointer}',
    '#ih-kata.on{opacity:1;transform:none;pointer-events:auto}',
    '#ih-kata b{display:block;font-size:12px;letter-spacing:.04em;color:#ffcf8a;margin-bottom:2px}',
    '#ih-kata small{display:block;font-size:12px;opacity:.8;margin-top:4px}',
    'body:not([data-view=panggung]) #ih-kata,body.ih-immersive #ih-kata{display:none}',
    '@media(min-width:900px){#ih-kata{left:380px;top:auto;bottom:28px}}@media(min-width:900px) and (max-width:1100px){#ih-kata{left:330px}}',
    '#ih-jeda{position:fixed;inset:0;z-index:40;display:grid;place-items:center;align-content:center;gap:16px;padding:24px;background:rgba(34,18,12,.64);color:#fff3e4;text-align:center;opacity:0;transition:opacity .6s}',
    '#ih-jeda[hidden]{display:none}#ih-jeda.on{opacity:1}',
    '#ih-jeda .lingkar{width:128px;height:128px;border-radius:50%;display:grid;place-items:center;font-size:40px;font-weight:800;color:#ffe2b8;background:radial-gradient(circle,rgba(255,196,120,.5),rgba(255,160,80,.1) 70%);border:2px solid rgba(255,210,150,.6);transform:scale(.72);transition:transform 3s ease-in-out}',
    '#ih-jeda.napas .lingkar{transform:scale(1.12)}',
    '#ih-jeda p{margin:0;font-size:21px;font-weight:700;max-width:340px}#ih-jeda small{font-size:15px;opacity:.88;max-width:340px}',
    '.ih-kata-kini{padding:12px 14px;border-radius:14px;background:var(--soft);font-size:17px;line-height:1.4}.ih-kata-kini b{display:block;font-size:13px;color:var(--mute)}.ih-kata-kini small{display:block;font-size:13px;color:var(--mute);margin-top:4px}'
  ].join('\n');
  document.head.append(css);

  // =========================================================================
  // BANK KATA
  // =========================================================================
  const K = { data: null, p: null, bags: {}, recent: [], on: store.get('ih-kata', 'nyala') !== 'mati', last: null, lastAt: -1e9, greetAt: -1e9, timer: 0, hideTimer: 0 };
  try { K.recent = JSON.parse(store.get('ih-kata-baru', '[]')) || []; } catch (e) { K.recent = []; }
  function load() {
    if (!K.p) {
      K.p = fetch('data/kutipan.json').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then((d) => { K.data = d; IH.ui.refresh('kata'); return d; })
        .catch((e) => { console.warn('[IH] bank kata', e); K.p = null; return null; });
    }
    return K.p;
  }
  const cfgNow = () => DOORS[currentDoorIdx];
  const strip = (s) => String(s || '').replace(/^["“]|["”]$/g, '').trim();
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Kolam kata: daftar { t, s, a } (teks, sumber, arti)
  function poolOf(name) {
    const d = K.data; if (!d) return [];
    if (name === 'peribahasa') return (d.peribahasa || []).map((x) => ({ t: x.teks, s: x.sumber, a: x.arti }));
    if (name.startsWith('kanon.')) {
      // kalimat kanon fase yang sedang tampil, dibaca apa adanya dari data karakter
      const [, id, ph] = name.split('.'), cfg = DOORS.find((c) => c.id === id), p = cfg && cfg.phases ? cfg.phases[Math.min(+ph || 0, cfg.phases.length - 1)] : null;
      return p && strip(p.voice) ? [{ t: strip(p.voice), kanon: true }] : [];
    }
    const [a, b] = name.split('.');
    let list = null;
    if (a === 'duet') list = d.momen && d.momen.duet ? d.momen.duet[b] : null;
    else if (a === 'momen') list = d.momen ? d.momen[b] : null;
    else list = d.karakter && d.karakter[a] ? d.karakter[a][b] : null;
    return (list || []).map((t) => ({ t }));
  }
  // Ambil dari kantong acak: semua kata keluar dulu sebelum ada yang diulang, dan kata yang baru tampil dilewati
  function draw(name, force) {
    const pool = poolOf(name); if (!pool.length) return null;
    let bag = K.bags[name], last = null;
    for (let tries = 0; tries < pool.length; tries++) {
      if (!bag || !bag.length) bag = K.bags[name] = shuffle(pool.map((_, i) => i));
      const it = pool[bag.pop()];
      if (!it) continue;
      last = it;
      if (K.recent.indexOf(it.t) < 0) return it;
    }
    return force ? last : null;   // semua kata di kolam ini baru tampil: biar momen memilih kolam lain
  }
  function weighted(src) {
    const live = src.filter(([n]) => poolOf(n).length);
    let sum = live.reduce((s, x) => s + x[1], 0), r = Math.random() * sum;
    for (const [n, w] of live) { if ((r -= w) <= 0) return n; }
    return live.length ? live[0][0] : null;
  }
  // Sumber kata menurut momen
  function sources(kind, cfg) {
    const id = cfg.id, p = getShownPhaseIdx();
    if (kind === 'karakter') {
      if (cfg.isDuet) return [['duet.' + id, 5]].concat((cfg.pair || []).map((i) => [DOORS[i].id + '.umum', 1.5]), [['peribahasa', 0.5]]);
      if (id === 'megababy') return [['megababy.umum', 5], ['peribahasa', 0.6]];
      const ph = PH[p] === 'baby' || PH[p] === 'adult' ? [[id + '.' + PH[p], 3]] : [];
      return ph.concat([[id + '.umum', 4], ['kanon.' + id + '.' + p, 0.6], ['peribahasa', 0.6]]);
    }
    if (kind === 'aksi') {
      if (cfg.isDuet) return [['duet.' + id, 1]];
      if (id === 'megababy') return [['megababy.umum', 1]];
      return [[id + '.aksi', 5], [id + '.umum', 1]];
    }
    if (kind === 'jeda') return [['momen.jeda', 5], ['peribahasa', 1]];
    if (kind === 'penutup') return [['momen.penutup', 5], ['peribahasa', 1]];
    if (kind === 'evolusi') return [['momen.evolusi', 1]];
    if (kind === 'lineup') return [['momen.lineup', 1]];
    if (kind === 'tiktik') return [['tiktik.umum', 1]];
    return [];
  }
  const WHO = { jeda: 'Jeda Napas', penutup: 'Penutup episode', lineup: 'Lineup 4 fase', tiktik: 'Tik-Tik' };
  function pick(kind) {
    if (!K.data) return null;
    const cfg = cfgNow(), src = sources(kind, cfg);
    let name = null, it = null;
    for (let i = 0; i < 6 && !it; i++) { name = weighted(src); if (!name) return null; it = draw(name, i === 5); }
    if (!it) return null;
    const peri = name === 'peribahasa';
    const who = peri ? 'Kata lama' : WHO[kind] || IH.namaTampil(cfg);
    const text = it.t.replace(/\{nama\}/g, IH.namaTampil(cfg));
    return { t: text, who, s: peri ? it.s + (it.a ? '. Artinya: ' + it.a : '') : null, kind, raw: it.t };
  }
  function remember(item) {
    K.recent.push(item.raw); if (K.recent.length > 80) K.recent.splice(0, K.recent.length - 80);
    store.set('ih-kata-baru', JSON.stringify(K.recent));
  }
  let box = null;
  function bubble() {
    if (box) return box;
    box = el('div'); box.id = 'ih-kata'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    box.addEventListener('click', hideKata);
    document.body.append(box);
    return box;
  }
  function hideKata() { if (box) box.classList.remove('on'); clearTimeout(K.hideTimer); }
  function canSay() {
    return K.on && IH.view === 'panggung' && !IH.directorActive && !IH.immersive && !IH.testing && !J.active && !document.hidden && !document.body.classList.contains('profil-on');
  }
  function show(item) {
    if (!item) return;
    K.last = item; K.lastAt = performance.now(); remember(item);
    IH.ui.refresh('kata');
    if (!canSay() || K.tahan) return;
    gambar(item);
  }
  function gambar(item) {
    const b = bubble();
    b.textContent = '';
    b.append(el('b', '', item.who), el('span', '', item.t));
    if (item.s) b.append(el('small', '', item.s));
    // v12.1.0: di layar tegak, kata duduk tepat di atas panel supaya wajah karakter tidak tertutup
    const pn = document.getElementById('panel'), tegak = innerWidth < 900 && innerHeight > innerWidth && pn;
    b.style.top = tegak ? 'auto' : ''; b.style.bottom = tegak ? Math.max(8, innerHeight - pn.getBoundingClientRect().top + 10) + 'px' : '';
    b.classList.add('on');
    clearTimeout(K.hideTimer);
    K.hideTimer = setTimeout(hideKata, item.lama || Math.min(9000, 4200 + item.t.length * 45));
  }
  function say(kind, delay) {
    clearTimeout(K.timer);
    K.timer = setTimeout(() => { load().then(() => { if (canSay() || kind === 'manual') show(pick(kind === 'manual' ? 'karakter' : kind)); }); }, delay || 0);
  }
  // Percakapan Bertemu: giliran bicara yang sudah ditentukan. Kata acak menunggu sampai percakapan selesai
  const tampil = (item) => { if (IH.view === 'panggung' && !IH.directorActive && !IH.immersive && !J.active && !document.hidden) gambar(item); };
  const tahan = (on) => { if (K.tahan && !on) hideKata(); K.tahan = !!on; };
  IH.kata = { pick, say, load, tampil, tahan, next(kind) { const it = pick(kind); if (it) remember(it); return it; }, get on() { return K.on; } };

  function buildKata(box2) {
    load();
    const now = el('div', 'ih-kata-kini');
    if (!K.data) now.append(el('span', '', 'Memuat bank kata...'));
    else {
      const it = K.last || pick('karakter');
      if (it && !K.last) { K.last = it; remember(it); }
      if (it) { now.append(el('b', '', it.who), el('span', '', it.t)); if (it.s) now.append(el('small', '', it.s)); }
    }
    box2.append(now);
    const row = el('div', 'ih-row');
    row.append(btn('Kata lain', 'big gold', () => { load().then(() => { const it = pick('karakter'); if (it) { K.last = it; remember(it); IH.ui.refresh('kata'); } }); }));
    const tg = btn(K.on ? 'Muncul di panggung: Nyala' : 'Muncul di panggung: Mati', '', () => { K.on = !K.on; store.set('ih-kata', K.on ? 'nyala' : 'mati'); if (!K.on) hideKata(); IH.ui.refresh('kata'); });
    tg.setAttribute('aria-pressed', String(K.on));
    row.append(tg);
    box2.append(row);
    const n = K.data ? K.data.jumlah || 0 : 0;
    box2.append(el('p', 'ih-note', (n ? `Bank berisi ${n} kalimat asli, ditambah kalimat kanon tiap fase. ` : '') +
      'Kata muncul saat pintu dibuka, sesudah aksi, evolusi, Lineup, Jeda Napas, dan film selesai. Kata yang baru tampil tidak diulang sampai banyak kata lain keluar. Peribahasa selalu disertai sumbernya.'));
  }
  IH.ui.register({ id: 'kata', label: 'Kata', title: 'Bank kata tiap momen', build: buildKata });

  // momen dari simulator
  IH.on('momen', (m) => {
    if (!m) return;
    if (m.kind === 'aksi') say('aksi', 1500);
    else if (m.kind === 'evolusi') say('evolusi', 600);
    else if (m.kind === 'lineup') say('lineup', 2600);
  });
  let seenDoor = null, seenPhase = null;
  IH.on('hud', () => {
    try {
      const d = currentDoorIdx, p = getShownPhaseIdx();
      if (d === seenDoor && p === seenPhase) return;
      const first = seenDoor === null;
      seenDoor = d; seenPhase = p;
      if (isEvolving || isMasterTour) return;
      const t = performance.now();
      if (!first && t - K.greetAt < 20000) return;
      K.greetAt = t;
      say('karakter', first ? 4500 : 1700);
    } catch (e) {}
  });
  // Film selesai: Mode Sutradara ditutup
  let wasDir = false;
  setInterval(() => {
    if (IH.directorActive) { wasDir = true; hideKata(); return; }
    if (wasDir) { wasDir = false; say('penutup', 900); }
  }, 500);
  load();

  // =========================================================================
  // JEDA NAPAS 3 DETIK
  // =========================================================================
  const J = { active: false, ov: null, timers: [], mood: null, paused: false };
  function overlay() {
    if (J.ov) return J.ov;
    const ov = el('div'); ov.id = 'ih-jeda'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Jeda Napas 3 Detik');
    const ring = el('div', 'lingkar', ''); ring.setAttribute('aria-live', 'polite');
    const title = el('p', '', 'Kita diam sebentar, sama-sama.');
    const hint = el('small', '', 'Tarik napas pelan... lalu hembuskan.');
    const done = btn('Selesai', '', () => finish(true));
    ov.append(ring, title, hint, done);
    ov.addEventListener('click', (e) => { if (e.target === ov) finish(true); });
    document.addEventListener('keydown', (e) => { if (J.active && e.key === 'Escape') finish(true); });
    document.body.append(ov);
    J.ov = ov; J.ring = ring; J.done = done;
    return ov;
  }
  function later(fn, ms) { J.timers.push(setTimeout(fn, ms)); }
  function startJeda() {
    if (J.active) return;
    if (IH.directorActive) { IH.ui.toast('Tutup Mode Sutradara dulu, lalu coba Jeda Napas lagi.'); return; }
    if (IH.view !== 'panggung') return;
    J.active = true; hideKata();
    if (IH.klan) IH.klan.stop();   // v11.7: jeda dimulai dari sunyi
    const ov = overlay();
    J.ring.textContent = '';
    ov.hidden = false;
    requestAnimationFrame(() => ov.classList.add('on'));
    try { J.done.focus({ preventScroll: true }); } catch (e) {}
    const sc = IH.score;
    J.mood = null;
    if (sc && sc.enabled && typeof sc.setMood === 'function' && sc.mood !== 'rehat') { J.mood = sc.mood; sc.setMood('rehat'); }
    later(() => {
      if (IH.view === 'panggung' && !IH.paused) { IH.paused = true; J.paused = true; }
      ov.classList.add('napas');
      J.ring.textContent = '3';
    }, 600);
    later(() => { J.ring.textContent = '2'; }, 1600);
    later(() => { J.ring.textContent = '1'; }, 2600);
    later(() => finish(false), 3600);
  }
  function finish(early) {
    if (!J.active) return;
    J.timers.forEach(clearTimeout); J.timers = [];
    J.active = false;
    if (J.paused) { J.paused = false; if (IH.view === 'panggung') IH.paused = false; }
    const ov = J.ov;
    ov.classList.remove('napas', 'on');
    setTimeout(() => { if (!J.active) ov.hidden = true; }, 650);
    if (J.mood) {
      const m = J.mood; J.mood = null;
      setTimeout(() => { if (!J.active && IH.score && IH.score.mood === 'rehat') IH.score.setMood(m); }, early ? 600 : 5000);
    }
    try { IH.focusBack('btn-alat'); } catch (e) {}
    if (!early) say('jeda', 800);
  }
  IH.ui.register({ id: 'jeda', label: 'Jeda Napas', title: '3 detik bersama', action: () => startJeda() });
  IH.jeda = { start: startJeda, get active() { return J.active; } };

  // =========================================================================
  // TIK-TIK MENGINTIP DI POJOK PANGGUNG
  // =========================================================================
  function makeTikTik() {
    const g = new THREE.Group();
    const std = (c, mt, ro) => new THREE.MeshStandardMaterial({ color: c, metalness: mt === undefined ? 0.6 : mt, roughness: ro === undefined ? 0.32 : ro });
    const steel = std(0xb9c6da, 0.7, 0.3), nut = std(0xff9a3c, 0.25, 0.36), dark = new THREE.MeshBasicMaterial({ color: 0x14213d }), white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const add = (p, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); p.add(m); return m; };
    const ribs = [];
    for (let i = 0; i <= 36; i++) { const k = i / 36, e = Math.min(1, Math.sin(Math.PI * k) * 5); ribs.push(new THREE.Vector2(Math.max(0.001, (0.09 + 0.017 * Math.pow(Math.sin(k * Math.PI * 4), 2)) * Math.sqrt(e)), 0.115 + 0.21 * k)); }
    add(g, new THREE.LatheGeometry(ribs, 32), steel, 0, 0, 0);
    const hd = new THREE.Group(); hd.position.set(0, 0.385, 0); g.add(hd);
    const hex = new THREE.Shape(), cr6 = 0.045, R6 = 0.158;
    for (let i = 0; i < 6; i++) {
      const at = (k) => { const a = k * Math.PI / 3; return [Math.cos(a) * R6, Math.sin(a) * R6]; };
      const [px, py] = at(i - 1), [x, y] = at(i), [nx, ny] = at(i + 1), u = cr6 / R6;
      const ax = x + (px - x) * u, ay = y + (py - y) * u, bx = x + (nx - x) * u, by = y + (ny - y) * u;
      if (i) hex.lineTo(ax, ay); else hex.moveTo(ax, ay);
      hex.quadraticCurveTo(x, y, bx, by);
    }
    const hg = new THREE.ExtrudeGeometry(hex, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 5, curveSegments: 7 });
    hg.translate(0, 0, -0.035); hg.rotateX(-Math.PI / 2);
    add(hd, hg, nut, 0, 0, 0);
    const pupils = [-0.065, 0.065].map((x) => { const w = add(hd, new THREE.SphereGeometry(0.05, 18, 14), white, x, 0.012, 0.135); return add(w, new THREE.SphereGeometry(0.026, 12, 10), dark, 0, 0, 0.034); });
    const grin = add(hd, new THREE.TorusGeometry(0.034, 0.008, 8, 20, Math.PI), dark, 0, -0.032, 0.158); grin.rotation.z = Math.PI;
    add(hd, new THREE.CylinderGeometry(0.008, 0.008, 0.12, 10), steel, 0, 0.115, 0);
    add(hd, new THREE.SphereGeometry(0.028, 14, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), 0, 0.185, 0);
    const legs = [[-0.065, 0.05], [0.065, 0.05], [-0.065, -0.05], [0.065, -0.05]].map(([x, z]) => {
      const leg = new THREE.Group(); leg.position.set(x, 0.13, z); g.add(leg);
      add(leg, new THREE.CylinderGeometry(0.02, 0.02, 0.11, 10), steel, 0, -0.05, 0);
      add(leg, new THREE.SphereGeometry(0.034, 12, 10), std(0x334155, 0.4, 0.5), 0, -0.1, 0.012).scale.set(1, 0.85, 1.25);
      return leg;
    });
    const arms = [-1, 1].map((side) => {
      const a = new THREE.Group(); a.position.set(side * 0.1, 0.27, 0.02); g.add(a);
      add(a, new THREE.CylinderGeometry(0.016, 0.016, 0.16, 10), steel, 0, -0.07, 0);
      add(a, new THREE.SphereGeometry(0.03, 12, 10), nut, 0, -0.15, 0);
      a.userData.side = side; return a;
    });
    const hit = add(g, new THREE.SphereGeometry(0.42, 10, 8), new THREE.MeshBasicMaterial({ visible: false }), 0, 0.3, 0);
    g.traverse((o) => { o.userData.isTikTik = true; });
    return { g, hd, pupils, legs, arms, hit };
  }
  function makeHole() {
    const g = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.26, 32), new THREE.MeshBasicMaterial({ color: 0x0b0a14 }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.004;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 8, 32), new THREE.MeshStandardMaterial({ color: 0x9a8a6a, metalness: 0.5, roughness: 0.45 }));
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.012;
    g.add(disc, rim);
    return g;
  }
  const T = { st: 'off', next: rand(28, 42), idle: 0, k: 0, obj: null, hole: null, from: null, to: null, a: null, b: null, scale: 1.55 };
  const FLOOR_Y = -0.075;
  const bunyi = (w) => { try { return !!(IH.klan && IH.klan.tiktik(w)); } catch (e) { return false; } };   // v11.7: motif pulang
  function stageQuiet() {
    try {
      return IH.view === 'panggung' && !IH.paused && !IH.directorActive && !IH.testing && !J.active && !document.hidden &&
        !isSilhouette && lightModeIdx !== 2 && !isEvolving && !isMasterTour && !isLineupActive() && actionTimer === 0 && !customGLBModel && !!floorGroup;
    } catch (e) { return false; }
  }
  function disposeObj(o) {
    if (!o) return;
    if (o.parent) o.parent.remove(o);
    o.traverse((n) => { if (n.geometry) n.geometry.dispose(); if (n.material) n.material.dispose(); });
  }
  function tikOff() {
    if (T.st !== 'lubang' && T.st !== 'pergi') bunyi('berhenti');   // pergi biasa: biarkan motifnya selesai
    disposeObj(T.obj && T.obj.g); disposeObj(T.hole);
    T.obj = null; T.hole = null; T.st = 'off'; T.k = 0; T.next = rand(60, 110);
  }
  function tikOn() {
    const box = new THREE.Box3().setFromObject(characterGroup);
    if (box.isEmpty()) return false;
    const ax = Math.max(-6.2, box.min.x - 0.95), az = Math.min(3.2, Math.max(1.2, box.max.z + 0.35));
    T.a = new THREE.Vector3(ax, FLOOR_Y, az);
    T.from = new THREE.Vector3(ax - 0.9, FLOOR_Y, az - 0.4);
    T.b = new THREE.Vector3(ax + 1.15, FLOOR_Y, Math.min(3.6, az + 0.75));
    T.obj = makeTikTik();
    T.obj.g.scale.setScalar(T.scale * 0.01);
    T.obj.g.position.copy(T.from);
    floorGroup.add(T.obj.g);
    T.st = 'masuk'; T.k = 0; bunyi('datang');
    return true;
  }
  function faceTo(g, target, k) {
    const dx = target.x - g.position.x, dz = target.z - g.position.z;
    const want = Math.atan2(dx, dz);
    let d = want - g.rotation.y; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
    g.rotation.y += d * Math.min(1, k);
  }
  function walkPose(o, t, speed) {
    o.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * speed + (i % 2 ? Math.PI : 0)) * 0.55; });
    o.arms.forEach((a) => { a.rotation.x = Math.sin(t * speed + (a.userData.side > 0 ? 0 : Math.PI)) * 0.5; a.rotation.z = 0; });
    o.g.position.y = FLOOR_Y + Math.abs(Math.sin(t * speed)) * 0.05;
  }
  function stillPose(o) { o.legs.forEach((l) => { l.rotation.x *= 0.8; }); o.arms.forEach((a) => { a.rotation.x *= 0.8; }); o.g.position.y = FLOOR_Y; }
  function tikTap() {
    if (T.st !== 'intip') return;
    T.st = 'lari'; T.k = 0;
    T.hole = makeHole(); T.hole.position.set(T.b.x, FLOOR_Y + 0.002, T.b.z); T.hole.scale.setScalar(0.01); floorGroup.add(T.hole);
    if (!bunyi('lari')) try { if (IH.score && IH.score.enabled && IH.score.tone) IH.score.tone('E6', '32n'); } catch (e) {}
    say('tiktik', 200);
  }
  function tikFrame(f) {
    const t = f.t, dt = f.dt;
    if (T.st === 'off') {
      if (!stageQuiet()) return;
      T.idle += dt;
      if (T.idle >= T.next) { T.idle = 0; if (!tikOn()) T.next = rand(20, 40); }
      return;
    }
    if (!stageQuiet() && T.st !== 'lubang') { tikOff(); return; }
    const o = T.obj, g = o.g, cam = camera.position;
    T.k += dt;
    if (T.st === 'masuk') {
      const k = Math.min(1, T.k / 1.1), e = k * k * (3 - 2 * k);
      g.position.lerpVectors(T.from, T.a, e); g.position.y = FLOOR_Y;
      g.scale.setScalar(T.scale * Math.max(0.01, Math.min(1, k * 1.6)));
      faceTo(g, T.a.clone().add(new THREE.Vector3(1, 0, 0.3)), 0.2);
      walkPose(o, t, 13);
      if (k >= 1) { T.st = 'intip'; T.k = 0; bunyi('intip'); }
    } else if (T.st === 'intip') {
      stillPose(o);
      faceTo(g, cam, dt * 3);
      o.hd.rotation.y = Math.sin(t * 1.3) * 0.45;
      o.hd.rotation.z = Math.sin(t * 0.9) * 0.08;
      const blink = (t % 3.1) < 0.12 ? 0.15 : 1;
      o.pupils.forEach((p) => { p.parent.scale.y = blink; });
      if (T.k > 7.5) { T.st = 'pergi'; T.k = 0; }
    } else if (T.st === 'lari') {
      const dist = T.a.distanceTo(T.b), dur = Math.max(0.6, dist / 2.3), k = Math.min(1, T.k / dur);
      g.position.lerpVectors(T.a, T.b, k);
      faceTo(g, T.b, dt * 12);
      walkPose(o, t, 22);
      o.hd.rotation.y *= 0.85;
      if (T.hole) T.hole.scale.setScalar(Math.min(1, 0.01 + T.k * 3.5));
      if (k >= 1) { T.st = 'jeda'; T.k = 0; }
    } else if (T.st === 'jeda') {
      // berhenti 0,6 detik, menoleh, dan melambai
      stillPose(o);
      faceTo(g, cam, dt * 8);
      const w = o.arms.find((a) => a.userData.side > 0);
      if (w) { w.rotation.z = -1.9; w.rotation.x = Math.sin(T.k * 18) * 0.3; }
      if (T.k >= 0.6) { T.st = 'lubang'; T.k = 0; bunyi('lubang'); }
    } else if (T.st === 'lubang') {
      const k = Math.min(1, T.k / 0.55);
      g.position.y = FLOOR_Y - k * 0.55 * T.scale;
      g.scale.setScalar(T.scale * Math.max(0.01, 1 - k * 0.7));
      if (k >= 1) {
        g.visible = false;
        if (T.hole) T.hole.scale.setScalar(Math.max(0.01, 1 - (T.k - 0.55) * 2.5));
        if (T.k > 0.95) tikOff();
      }
    } else if (T.st === 'pergi') {
      const k = Math.min(1, T.k / 1.0);
      g.position.lerpVectors(T.a, T.from, k); g.position.y = FLOOR_Y;
      g.scale.setScalar(T.scale * Math.max(0.01, 1 - k));
      faceTo(g, T.from, dt * 10);
      walkPose(o, t, 13);
      if (k >= 1) tikOff();
    }
  }
  // Ketukan di kanvas: cari Tik-Tik dengan sinar dari kamera
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let downAt = null;
  function wireTap() {
    const c = renderer && renderer.domElement;
    if (!c || c.dataset.ihTik) return;
    c.dataset.ihTik = '1';
    c.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
    c.addEventListener('pointerup', (e) => {
      if (!downAt || T.st !== 'intip' || !T.obj) return;
      const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y), quick = performance.now() - downAt.t < 600;
      downAt = null;
      if (moved > 12 || !quick) return;
      const r = c.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (ray.intersectObject(T.obj.g, true).length) tikTap();
    }, { passive: true });
  }

  // =========================================================================
  // KEBIASAAN DIAM (idle) per karakter
  // =========================================================================
  const HABIT = {
    // Gearbox membetulkan kacamata
    gearbox(rig, w) {
      rig.arms.forEach((a) => { if (a.side > 0) { a.mesh.rotation.x += -1.75 * w; a.mesh.rotation.z += -0.3 * w; } });
      rig.body.rotation.x += 0.05 * w;
    },
    // Pixel mengintip dari balik sayap
    pixel(rig, w) {
      rig.body.rotation.y += 0.5 * w;
      rig.wings.forEach((wg) => { wg.mesh.rotation.y += 0.45 * w * (wg.baseRot < 0 ? -1 : 1); });
    },
    // Nova menoleh ke arah lorong
    nova(rig, w) { rig.body.rotation.y += -0.65 * w; },
    // Flora menyentuh daun
    flora(rig, w) {
      rig.arms.forEach((a) => { if (a.side < 0) { a.mesh.rotation.x += -0.85 * w; a.mesh.rotation.z += 0.3 * w; } });
      rig.body.rotation.x += 0.06 * w;
    },
    // Turbo menoleh ke belakang, memastikan tidak ada yang tertinggal
    turbo(rig, w) { rig.body.rotation.y += 1.1 * w; }
  };
  const habits = new WeakMap();
  const env = (k) => { const s = (x) => x * x * (3 - 2 * x); return k < 0.3 ? s(k / 0.3) : k > 0.7 ? s((1 - k) / 0.3) : 1; };
  function habitFrame(f) {
    if (calm() || !stageQuiet()) return;
    activeRigs.forEach((rig) => {
      const fn = HABIT[rig.cfg && rig.cfg.id];
      if (!fn) return;
      let h = habits.get(rig);
      if (!h) { h = { next: f.t + rand(6, 12), start: -1 }; habits.set(rig, h); }
      if (h.start < 0 && f.t >= h.next && !reaksi) h.start = f.t;
      if (h.start >= 0) {
        const k = (f.t - h.start) / 2.4;
        if (k >= 1) { h.start = -1; h.next = f.t + rand(12, 22); return; }
        try { fn(rig, env(k)); } catch (e) {}
      }
    });
  }

  IH.on('frame', (f) => {
    try { tikFrame(f); } catch (e) { console.warn('[IH] tik-tik', e); try { tikOff(); } catch (er) {} }
    try { habitFrame(f); } catch (e) {}
  });
  IH.on('boot', wireTap);
  try { wireTap(); } catch (e) {}
  IH.tiktik = { show: () => { if (T.st === 'off' && stageQuiet()) tikOn(); }, tap: tikTap, get state() { return T.st; } };
})();
