// Kerangka aplikasi: perpindahan halaman, lembar Alat, dan pemuatan panggung 3D
(function () {
  'use strict';
  const IH = window.IH, $ = (id) => document.getElementById(id);
  const VIEWS = ['panggung', 'karakter', 'cerita', 'produksi', 'aset'];
  const wide = () => window.innerWidth >= 900;
  IH.ART = ['SPK', 'DOC', 'GBX', 'MLD', 'PXL', 'NVA', 'FLR', 'TRB', 'D9', 'D10', 'D11', 'D12'];
  IH.SPECIES = ['Kumbang Listrik', 'Belalang Medis', 'Semut Pekerja', 'Tonggeret Akustik', 'Lebah Kristal', 'Kunang-Kunang Kosmik', 'Kupu-Kupu Botani', 'Capung Supersonik', 'Sparky dan Doc-Bot', 'Gearbox dan Melody', 'Pixel dan Turbo', 'Gabungan 4 Robot'];

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = String(text);
    return e;
  }
  function btn(label, cls, onClick, title) {
    const b = el('button', 'ih-btn' + (cls ? ' ' + cls : ''), label);
    b.type = 'button';
    if (title) { b.title = title; if (!label || !title.startsWith(label)) b.setAttribute('aria-label', label ? label + '. ' + title : title); }
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }

  // ---------- lembar Alat dan panel fitur ----------
  const TEXT = {
    sutradara: ['Mode Sutradara', 'Film Pintu 1'], bengkel: ['Bengkel kreasi', 'Warna, teman, halo'],
    score: ['Skor asli', 'Suasana dan 10 lagu'], semesta: ['Semesta partikel', 'Bentuk dan kerapatan'],
    imersif: ['Imersif', 'Layar penuh cerita'], batas: ['Uji Batas', 'Ukur kekuatan HP'],
    klan: ['Bunyi klan', '8 alat musik dan Tik-Tik'],
    bertemu: ['Bertemu', 'Ajak teman berkunjung'],
    bongkar: ['Bongkar pasang', 'Buka engsel dan slotnya'],
    gabung: ['Gabungkan', 'Dua robot jadi dinosaurus'],
    daur: ['Daur hidup', '4 fase dan lingkarannya'],
    soket: ['18 soket', 'Tumbuh dari 6 ke 18'],
    serempak: ['Belajar serempak', '8 bayi, satu irama'],
    jeda: ['Jeda Napas', '3 detik bersama'], kata: ['Kata', 'Bank kata tiap momen']
  };
  const panels = [], tiles = {};
  const alat = $('alat'), store = $('alat-store'), sheet = $('ih-sheet'), body = sheet.querySelector('.ih-sheet-body');
  let openId = null, opener = null;
  panels.push({ id: 'alat', title: 'Alat', build: (box) => box.append(alat), onClose: () => store.append(alat) });
  const refit = () => requestAnimationFrame(() => { try { refitStageNow(); } catch (e) {} });

  function register(p) {
    panels.push(p);
    const [name, sub] = TEXT[p.id] || [p.label, p.title];
    const t = el('button', 'tool'); t.type = 'button';
    t.append(el('span', 'tl', name), el('span', 'ts', sub));
    t.addEventListener('click', () => (p.action ? (close(), p.action()) : open(p.id)));
    tiles[p.id] = t;
    const slot = [...alat.querySelectorAll('[data-panels]')].find((s) => s.dataset.panels.split(',').includes(p.id));
    if (!slot) return;
    p.id === 'sutradara' ? slot.prepend(t) : slot.append(t);
  }
  function open(id) {
    const p = panels.find((x) => x.id === id);
    if (!p) return;
    if (!openId) opener = document.activeElement;
    profil(false);
    if (openId && openId !== id) close(true);
    openId = id;
    $('sheet-title').textContent = p.id === 'alat' ? 'Alat' : (TEXT[id] ? TEXT[id][0] : p.title);
    $('sheet-back').hidden = id === 'alat';
    body.textContent = '';
    p.build(body);
    sheet.hidden = false; body.scrollTop = 0;
    document.body.classList.add('sheet-on');
    IH.panel = sheet;
    $('sheet-x').focus({ preventScroll: true });
    refit();
  }
  function close(silent) {
    if (document.body.classList.contains('profil-on')) profil(false);
    if (!openId) return;
    const p = panels.find((x) => x.id === openId);
    openId = null;
    if (p.onClose) { try { p.onClose(); } catch (e) {} }
    body.textContent = '';
    if (silent) return;
    sheet.hidden = true; IH.panel = null;
    document.body.classList.remove('sheet-on');
    IH.focusBack(opener && opener.id);
    refit();
  }
  function refresh(id) {
    if (openId !== id || id === 'alat') return;
    const p = panels.find((x) => x.id === id), top = body.scrollTop, a = document.activeElement;
    // jangan bangun ulang saat pengguna sedang mengetik
    if (a && body.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && /^(text|search|)$/.test(a.type === 'textarea' ? '' : a.type || '')) return;
    const keep = a && body.contains(a) ? [a.id, [...body.querySelectorAll('button,input')].indexOf(a)] : null;
    body.textContent = '';
    p.build(body);
    body.scrollTop = top;
    if (keep) { const n = (keep[0] && $(keep[0])) || body.querySelectorAll('button,input')[keep[1]]; if (n) n.focus({ preventScroll: true }); }
  }
  function profil(on) {
    if (document.body.classList.contains('profil-on') === on) return;
    if (on && openId) close();
    document.body.classList.toggle('profil-on', on);
    if (on) $('profil').scrollTop = 0;
    (on ? $('btn-profil-x') : $('btn-profil')).focus({ preventScroll: true });
    refit();
  }
  IH.focusBack = (id) => { const e = id && $(id), t = e && e.offsetParent !== null ? e : $('btn-alat'); if (t) t.focus({ preventScroll: true }); };
  IH.ui = {
    el, btn, register, open, close, refresh,
    toggle: (id) => (openId === id ? close() : open(id)),
    get openId() { return openId || (document.body.classList.contains('profil-on') ? 'profil' : null); },
    setDockState(id, on) {
      const t = tiles[id]; if (!t) return;
      t.setAttribute('aria-pressed', String(!!on));
      t.querySelector('.ts').textContent = on ? 'Aktif' : TEXT[id][1];
    },
    toast(m) { try { showToast(m); } catch (e) {} }
  };
  ['pointerdown', 'wheel', 'touchstart', 'touchmove'].forEach((t) => [sheet, $('panel')].forEach((s) => s.addEventListener(t, (e) => e.stopPropagation(), { passive: true })));
  $('btn-alat').addEventListener('click', () => IH.ui.toggle('alat'));
  $('sheet-back').addEventListener('click', () => open('alat'));
  $('sheet-x').addEventListener('click', () => close());
  $('btn-profil').addEventListener('click', () => profil(true));
  $('btn-profil-x').addEventListener('click', () => profil(false));
  // alat yang membuka jendela sendiri atau butuh seluruh panggung
  ['btn-swap', 'btn-export', 'btn-tour', 'btn-rec'].forEach((id) => $(id).addEventListener('click', () => { if (openId) close(); }, true));
  $('btn-film').addEventListener('click', () => IH.film());

  // ---------- pemuatan panggung ----------
  const step = (pct, text) => { const b = document.querySelector('#boot-bar i'); if (b) b.style.width = pct + '%'; const t = $('boot-text'); if (t && text) t.textContent = text; };
  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });
  let three = null;   // dipakai bersama oleh panggung dan model balai, dimuat sekali
  IH.muatThree = () => three || (three = script('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js')
    .catch(() => script('https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'))
    .catch((e) => { three = null; throw e; }));
  let ready = null;
  function stage() {
    if (ready) return ready;
    $('panel').inert = true;
    readDeepLinkFromURL(); buildDoorButtons(); updateDossierAndHUD();
    step(12, 'Memuat mesin 3D');
    // v13.1.0: semua berkas panggung diunduh bersamaan, lalu dijalankan berurutan. Dulu satu per satu, jadi lama di jaringan HP
    ['kulit', 'kit', 'nimfa', 'dewasa', 'sesepuh', 'mesin', 'titan', 'habitat', 'kamar', 'kamar-pola', 'jahit', 'sinema', 'ekspresi', 'gerak', 'kamera', 'transisi', 'energi', 'arahan-ep1', 'fitur', 'klan', 'tari-panggung', 'daur', 'soket', 'rasa', 'bertemu', 'serempak', 'bongkar'].forEach((n) => { const l = el('link'); l.rel = 'preload'; l.as = 'script'; l.href = `js/${n}.js`; document.head.append(l); });
    ready = IH.muatThree()
      .then(() => { step(55, 'Menyiapkan musik dan semesta'); return script('js/kulit.js').then(() => script('js/kit.js')).then(() => script('js/nimfa.js')).then(() => script('js/dewasa.js')).then(() => script('js/sesepuh.js')).then(() => script('js/mesin.js')).then(() => script('js/titan.js')).then(() => script('js/habitat.js')).then(() => script('js/kamar.js')).then(() => script('js/kamar-pola.js')).then(() => script('js/jahit.js')).then(() => script('js/sinema.js')).then(() => script('js/ekspresi.js')).then(() => script('js/gerak.js')).then(() => script('js/kamera.js')).then(() => script('js/transisi.js')).then(() => script('js/energi.js')).then(() => script('js/arahan-ep1.js')).then(() => script('js/fitur.js')).then(() => script('js/klan.js').catch((e) => console.warn('[IH] klan', e))).then(() => script('js/tari-panggung.js').catch((e) => console.warn('[IH] tari', e))).then(() => script('js/daur.js').catch((e) => console.warn('[IH] daur', e))).then(() => script('js/soket.js').catch((e) => console.warn('[IH] soket', e))).then(() => script('js/rasa.js').catch((e) => console.warn('[IH] rasa', e))).then(() => script('js/bertemu.js').catch((e) => console.warn('[IH] bertemu', e))).then(() => script('js/serempak.js').catch((e) => console.warn('[IH] serempak', e))).then(() => script('js/bongkar.js').catch((e) => console.warn('[IH] bongkar', e))); })
      .then(() => { let rk = null; IH.muatRekam = () => rk || (rk = script('js/rekam.js').catch((e) => { rk = null; throw e; })); })   // perekam mulus, diunduh saat pertama merekam
      .then(() => { let muat = null; IH.bukaGabung = (o) => (muat || (muat = script('js/gabung.js').catch((e) => { muat = null; throw e; }))).then(() => IH.gabung.open(o), () => IH.ui.toast('Mode gabung belum terunduh. Periksa koneksi.')); IH.ui.register({ id: 'gabung', label: 'Gabungkan', title: 'Dua robot jadi dinosaurus', action: () => IH.bukaGabung() }); })   // diunduh saat dibuka
      .then(() => { step(78, 'Membangun ' + DOORS[currentDoorIdx].name); return new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30))); })
      .then(() => { IHStartStage(); step(100, 'Siap'); $('panel').inert = false; })
      .catch((e) => { showBootError('Mesin 3D gagal dimuat. Periksa koneksi lalu muat ulang. Halaman lain tetap bisa dibuka.'); throw e; });
    ready.catch(() => {});
    return ready;
  }

  // ---------- halaman ----------
  const parse = () => {
    const h = location.hash.slice(1).toLowerCase(), v = VIEWS.find((x) => h === x || h.startsWith(x + '-'));
    return v ? [v, h.slice(v.length + 1)] : ['panggung', ''];
  };
  // v13.7.0: #panggung-alat-<id> membuka satu alat, dan #panggung-alat-gabung-sparky-gearbox-baby-tirano membuka gabungannya. Dipakai Tablet Hub
  const sandi = (q) => { const k = (x) => SEMESTA.KLAN.findIndex((z) => z[0] === x), a = k(q[0]), b = k(q[1]), n = ['tirano', 'brakio', 'stego', 'trisera', 'ptera', 'penunggang', 'menara', 'perangkak', 'peluncur'].indexOf(q[3]) + 1; return a < 0 || b < 0 ? undefined : { a, b, fase: Math.max(0, ['baby', 'teen', 'adult', 'elder'].indexOf(q[2])), pola: n, benih: 0 }; };
  const scroll = {}, JUDUL = document.title;
  function show(v, sub) {
    if (IH.view && IH.view !== 'panggung') scroll[IH.view] = $('v-' + IH.view).scrollTop;
    const changed = IH.view !== v;
    IH.view = v; document.body.dataset.view = v;
    { const q = document.querySelector(`#nav [data-view="${v}"]`); document.title = v === 'panggung' || !q ? JUDUL : q.textContent.trim() + ' | Infinite Hub Universe'; }   // riwayat browser menyebut bagian yang dibuka
    IH.paused = v !== 'panggung';
    VIEWS.forEach((x) => { $('v-' + x).hidden = x !== v; });
    document.querySelectorAll('#nav [data-view]').forEach((a) => (a.dataset.view === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    if ($('kartu').open) $('kartu').close();
    // Tombol Panggung mengikuti karakter yang baru dipilih di halaman lain
    if (v === 'panggung') { stage().then(() => { const j = SEMESTA.baca(); if (location.hash === '#panggung' && changed && (j.p !== currentDoorIdx || j.v !== currentVariant)) IHShow(j.p, j.f, j.v); refit(); if (sub.startsWith('alat-')) { const q = sub.slice(5).split('-'), t = tiles[q[0]]; if (q[0] === 'gabung') IH.bukaGabung(sandi(q.slice(1))); else if (q[0] === 'sutradara') IH.film(); else if (t) t.click(); } }, () => {}); return; }
    IH.page(v, sub);
    if (changed) $('v-' + v).scrollTop = sub ? 0 : scroll[v] || 0;
  }
  IH.go = (hash) => { if (location.hash === '#' + hash) show(...parse()); else location.hash = hash; };
  // Buka karakter di panggung (door mulai 0, phase mulai 0)
  IH.openStage = (door, phase, variant) => { IHShow(door, phase, variant); IH.go(`pintu-${door + 1}-fase-${phase + 1}-opsi-${variant}`); };
  IH.film = () => { if (IH.view !== 'panggung') IH.go('panggung'); stage().then(() => requestAnimationFrame(() => { close(); IH.sutradara.open(); }), () => {}); };
  window.addEventListener('hashchange', () => { if (IH.sutradara && IH.directorActive) IH.sutradara.close(); const ke = parse();
    // berganti bagian: isi lama memudar ke isi baru, bilah menu tetap diam (gayanya di js/semesta.js)
    if (IH.view && IH.view !== ke[0] && document.startViewTransition && !document.hidden && !matchMedia('(prefers-reduced-motion:reduce)').matches) { try { document.startViewTransition(() => show(...ke)).finished.catch(() => {}); return; } catch (e) {} } show(...ke); });
  IH.start = () => show(...parse());
})();
