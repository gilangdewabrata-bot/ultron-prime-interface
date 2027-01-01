// Halaman Cerita: sepuluh tempat, tujuh hukum dunia, dan Peta 120 Ruang. Isi dari data/semesta.json dan data/rumah.json.
// Peta digambar hanya saat ada perubahan, jadi tidak memakai daya saat didiamkan.
(function () {
  'use strict';
  const IH = window.IH;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const calm = () => window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const make = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

  // ---------- Tempat ----------
  // Delapan rumah klan memakai gambar, teks, dan model dari artefak anatomi (data/rumah.json). Hub dan Ruang Makan memakai gambar vektor.
  const pics = {};
  const pic = (t) => t.gambar || pics[t.id] || (pics[t.id] = 'data:image/svg+xml,' + encodeURIComponent(t.svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" ')));
  const who = (t) => (/^(Semua|Lokasi)/.test(t.klan) ? t.klan : 'Rumah klan ' + t.klan);
  const ID_PINTU = ['inti', 'penyembuh', 'bengkel', 'gema', 'arsip', 'bintang', 'pohon', 'navigasi'];   // urutan Pintu 1 sampai 8
  let dataRumah = null;
  IH.dataRumah = () => { if (!dataRumah) { dataRumah = fetch('data/rumah.json').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); dataRumah.catch(() => { dataRumah = null; }); } return dataRumah; };
  const lipat = (id, judul, isi) => `<details class="lipat" data-l="${id}"><summary>${esc(judul)}</summary><div class="l-isi">${isi}</div></details>`;
  function rumah(r) {
    const m = r.mesin;
    return lipat('ukuran', 'Empat generasi di rumah ini', `<p class="sub">1 B adalah tinggi satu Baby tanpa antena.</p><ul class="gen">${r.ukuran.map((u) => `<li><b>${esc(u[0])}, ${esc(u[1])}</b><span>${esc(u[2])}</span><span class="sub">Cahaya ${esc(u[3])}</span></li>`).join('')}</ul>`)
      + lipat('mesin', 'Mesin klan: ' + m.nama.toLowerCase(), `<p class="gagasan">${esc(m.inti)}</p><dl><dt>Yang dirasakan lebih dulu</dt><dd>${esc(m.rasa)}</dd><dt>Dari serangga</dt><dd>${esc(m.serangga)}</dd><dt>Cara mesinnya bekerja</dt><dd>${esc(m.kerja)}</dd><dt>Batasnya</dt><dd>${esc(m.batas)}</dd></dl>`)
      + lipat('bahan', 'Meja bahan', `<ul class="meja">${r.bahan.map((b, i) => `<li><i style="background-image:url(img/rumah/bahan-${r.id}.webp);background-position:${r.bahan.length > 1 ? (i / (r.bahan.length - 1) * 100).toFixed(2) : 0}% 0;background-size:${r.bahan.length * 100}% 100%"></i><div><b>${esc(b[1])}</b><span>${esc(b[2])}</span></div></li>`).join('')}</ul>`)
      + lipat('coba', 'Coba sendiri', '<div data-coba></div>')
      + lipat('sumber', 'Sumber', r.sumber.map((x) => `<p class="sub">${x}</p>`).join(''));
  }
  function tempat(D) {
    const root = make(`<div class="tempat"><div class="t-pick" role="group" aria-label="Pilih tempat">${D.tempat.map((t) => `<button type="button" data-t="${t.id}"><img src="${pic(t)}" alt="" width="128" height="72" loading="lazy"><span>${esc(t.nama)}</span></button>`).join('')}</div><div class="t-3d"></div><div class="t-isi" aria-live="polite"></div><div class="t-lebih"></div></div>`);
    const isi = root.querySelector('.t-isi'), lebih = root.querySelector('.t-lebih'), model = root.querySelector('.t-3d');
    let kini = null;
    const show = (id) => {
      const t = D.tempat.find((x) => x.id === id); if (!t) return;
      if (IH.balai) IH.balai.tutup();
      kini = id;
      root.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === id)));
      const pintu = ID_PINTU.indexOf(id);
      isi.innerHTML = `<img src="${pic(t)}" alt="Gambar ${esc(t.nama)}" width="800" height="450"><div><h3>${esc(t.nama)}</h3><p class="sub">${esc(who(t))}</p><p class="gagasan">${esc(t.gagasan)}</p>${t.rumah ? `<div class="row"><button class="btn pri" type="button" data-3d>Buka dalam 3D</button><button class="btn" type="button" data-panggung="${pintu}">Lihat di panggung</button></div>` : ''}<dl><dt>Alam</dt><dd>${esc(t.alam)}</dd>${t.rumah ? `<dt>Bentuk</dt><dd>${esc(t.bentuk)}</dd>` : ''}<dt>Perabot</dt><dd>${esc(t.perabot)}</dd><dt>Cahaya</dt><dd>${esc(t.cahaya)}</dd><dt>Suara</dt><dd>${esc(t.suara)}</dd></dl><ul class="bahan" aria-label="Material">${t.material.map((m) => `<li><i style="background:${esc(m.hex)}"></i>${esc(m.nama)}</li>`).join('')}</ul></div>`;
      lebih.textContent = '';
      if (t.rumah) IH.dataRumah().then((R) => { const r = R.rumah.find((x) => x.id === id); if (kini === id && r) lebih.innerHTML = rumah(r); }).catch((e) => console.warn('[IH] data rumah', e));
    };
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-t]'), p = e.target.closest('[data-panggung]');
      if (b) show(b.dataset.t); else if (p) IH.openStage(+p.dataset.panggung, 2, 'A'); else if (e.target.closest('[data-3d]')) buka3D(root, kini);
    });
    // Percobaan kecil dibuat saat bagiannya dibuka
    lebih.addEventListener('toggle', (e) => {
      const d = e.target, w = d.open && d.dataset.l === 'coba' && d.querySelector('[data-coba]'); if (!w || w.shadowRoot) return;
      const id = kini; w.textContent = 'Memuat.';
      Promise.all([skrip('js/balai/coba.js'), { arsip: 1, bintang: 1 }[id] ? skrip(`js/balai/${id}.js`) : 0]).then(() => { w.textContent = ''; if (w.isConnected) IH.coba[id].pasang(w); }).catch((x) => { console.warn('[IH] percobaan', x); w.textContent = 'Gagal dimuat. Tutup lalu buka lagi.'; });
    }, true);
    show(D.tempat[0].id);
    root.pilih = show; root.buka3D = (id) => { show(id); return buka3D(root, id); };
    return root;
  }

  // Model 3D dimuat hanya saat diminta, supaya halaman tetap ringan
  const muat = {};
  const skrip = (src) => muat[src] || (muat[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete muat[src]; s.remove(); no(new Error(src)); }; document.head.append(s); }));
  function buka3D(root, id) {
    const isi = root.querySelector('.t-isi'), b = isi.querySelector('[data-3d]'); if (!b) return Promise.resolve();
    b.disabled = true; b.textContent = 'Memuat model 3D';
    const pulih = (teks) => { b.disabled = false; b.textContent = teks; };
    return Promise.all([IH.dataRumah(), IH.muatThree(), skrip('js/balai/alat.js'), skrip('js/balai/suara.js'), skrip('js/balai.js'), id === 'bintang' ? skrip('js/balai/langit.js') : 0]).then(([R]) => skrip(`js/balai/${id}.js`).then(() => {
      if (!b.isConnected) return;
      const gambar = isi.querySelector('img'); gambar.hidden = true; pulih('Model 3D terbuka'); b.disabled = true;
      IH.balai.pasang(root.querySelector('.t-3d'), R.rumah.find((x) => x.id === id), () => { gambar.hidden = false; pulih('Buka dalam 3D'); if (b.isConnected) b.focus({ preventScroll: true }); });
    })).catch((e) => { console.warn('[IH] model balai', e); pulih('Gagal dimuat. Coba lagi'); });
  }

  // ---------- Peta 120 Ruang ----------
  // Tiap ruang adalah satu kuaternion satuan. Ruang terpilih diputar ke pusat bola, lalu jarak dari pusat
  // menunjukkan jauhnya: tetangga di lapisan terdalam, ruang terjauh di tepi.
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]];
  const conj = (q) => [q[0], -q[1], -q[2], -q[3]];
  function slerp(a, b, k) {
    const c = Math.max(-1, Math.min(1, a.reduce((s, v, i) => s + v * b[i], 0))), w = Math.acos(c);
    if (w < 1e-4) return b.slice();
    if (Math.PI - w < 1e-3) { const o = [-a[1], a[0], -a[3], a[2]]; return a.map((v, i) => v * Math.cos(Math.PI * k) + o[i] * Math.sin(Math.PI * k)); }   // tepat berseberangan: lewat satu jalur tetap
    return a.map((v, i) => (v * Math.sin((1 - k) * w) + b[i] * Math.sin(k * w)) / Math.sin(w));
  }
  function langkah(ruang, dari) {
    const d = { [dari]: 0 }, q = [dari];
    for (const n of q) ruang[n - 1].tetangga.forEach((m) => { if (d[m] === undefined) { d[m] = d[n] + 1; q.push(m); } });
    return d;
  }
  function peta120(D) {
    const R = D.ruang, clan = {}; D.klan.forEach((k) => { clan[k.kode] = Object.assign({ hex: DOORS[k.pintu - 1].hex }, k); });
    const root = make(`<div class="p120"><div class="bola"><canvas role="img" aria-label="Bola berisi 120 ruang. Pilih ruang lewat kolom nomor atau tombol tetangga."></canvas><p class="gema-teks" role="status"></p></div><div class="p-isi"><form class="cari"><label for="p120-no">Nomor ruang</label><input id="p120-no" type="number" inputmode="numeric" min="1" max="120" required><button class="btn" type="submit">Lihat</button></form><div class="info" aria-live="polite"></div><button class="btn pri" type="button" data-gema>Kirim gema</button></div><ul class="legenda" aria-label="Warna klan">${D.klan.map((k) => `<li><i style="background:${clan[k.kode].hex}"></i>${esc(k.nama)}</li>`).join('')}</ul></div>`);
    const cv = root.querySelector('canvas'), g = cv.getContext('2d'), info = root.querySelector('.info'), teks = root.querySelector('.gema-teks'), no = root.querySelector('input'), kirim = root.querySelector('[data-gema]');
    let at = 1, center = R[0].xyzw, yaw = 0.5, pitch = 0.35, spots = [], move = null, wave = null, raf = 0;

    function draw() {
      raf = 0;
      const w = cv.clientWidth, css = getComputedStyle(root);
      if (!w) return;
      const px = Math.min(2, window.devicePixelRatio || 1), size = Math.round(w * px);
      if (cv.width !== size) cv.width = cv.height = size;
      const now = performance.now();
      if (move) { const k = Math.min(1, (now - move.t0) / 650), e = k * k * (3 - 2 * k); center = slerp(move.a, move.b, e); if (k === 1) move = null; }
      const inv = conj(center), rad = w * 0.44, ink = css.color, bg = css.getPropertyValue('--bg').trim() || '#fff';
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const step = wave ? Math.min(5, Math.floor((now - wave.t0) / wave.ms)) : -1;
      spots = R.map((r) => {
        const q = mul(inv, r.xyzw), v = Math.hypot(q[1], q[2], q[3]), a = Math.pow(Math.atan2(v, q[0]) / Math.PI, 0.7);   // pangkat 0,7: lapisan dalam lebih renggang
        const u = v < 1e-3 ? [0, a > 0.5 ? 1 : 0, 0] : [q[1] / v, q[2] / v, q[3] / v];
        const x = u[0] * a, y = u[1] * a, z = u[2] * a, x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y * cp - z1 * sp, z2 = z1 * cp + y * sp;
        const f = 1 / (1 - z2 * 0.28);
        return { n: r.no, k: r.klan, x: w / 2 + x1 * rad * f, y: w / 2 + y1 * rad * f, z: z2, f };
      });
      g.setTransform(px, 0, 0, px, 0, 0); g.clearRect(0, 0, w, w);
      const me = R[at - 1], near = new Set(me.tetangga), hub = spots[at - 1];
      const line = (n, width, dash, alpha, color) => { const s = spots[n - 1]; g.globalAlpha = alpha; g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash); g.beginPath(); g.moveTo(hub.x, hub.y); g.lineTo(s.x, s.y); g.stroke(); };
      if (step < 0) me.tetangga.forEach((n) => { if (n !== me.pintu_kuning && n !== me.pintu_hijau) line(n, 1.5, [], 0.35, ink); });
      if (step < 0) { line(me.pintu_kuning, 5, [], 1, '#d99a00'); line(me.pintu_hijau, 5, [9, 6], 1, '#2f8f4e'); }
      g.setLineDash([]);
      spots.slice().sort((a, b) => a.z - b.z).forEach((s) => {
        const self = s.n === at, close = near.has(s.n), door = s.n === me.pintu_kuning || s.n === me.pintu_hijau;
        const hit = step >= 0 ? wave.d[s.n] === step : false, done = step >= 0 && wave.d[s.n] < step;
        let r = (self ? 15 : door ? 13 : close ? 8.5 : 5.5) * s.f * Math.min(1, w / 380 + 0.1);
        if (step >= 0) r = (hit ? 10 : 5.5) * s.f;
        g.globalAlpha = step >= 0 ? (hit ? 1 : done ? 0.55 : 0.16) : self || close ? 1 : 0.3 + 0.35 * (s.z + 1) / 2;
        g.beginPath(); g.arc(s.x, s.y, r, 0, 7); g.fillStyle = clan[s.k].hex; g.fill();
        g.lineWidth = self || hit ? 3 : 1.5; g.strokeStyle = self || hit ? ink : bg; g.stroke();
        if (step < 0 && (self || door) && !move) { g.fillStyle = '#21183d'; g.font = `700 ${Math.max(13, r)}px ${css.fontFamily}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.strokeStyle = '#fff'; g.lineJoin = 'round'; g.strokeText(s.n, s.x, s.y + 0.5); g.fillText(s.n, s.x, s.y + 0.5); }
      });
      g.globalAlpha = 1;
      if (wave) {
        if (wave.last !== step) { wave.last = step; const n = D.gelombang_gema[step]; teks.textContent = step ? `Langkah ${step}: ${n} ruang` : `Gema mulai dari Ruang ${at}`; }
        if (now - wave.t0 > wave.ms * 6) { wave = null; kirim.disabled = false; teks.textContent = `Dalam ${D.gelombang_gema.length - 1} langkah, gema sampai ke semua ${R.length} ruang.`; ask(); }
        else if (step >= 0) { clearTimeout(wave.t); wave.t = setTimeout(ask, Math.max(16, wave.ms - ((now - wave.t0) % wave.ms) + 4)); }
      }
      if (move) ask();
    }
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    function pick(n, focus) {
      const r = R[n - 1], c = clan[r.klan], sebrang = clan[c.klan_seberang];
      if (n !== at) { if (calm()) center = r.xyzw; else move = { a: center, b: r.xyzw, t0: performance.now() }; }
      if (wave) { clearTimeout(wave.t); wave = null; kirim.disabled = false; }
      teks.textContent = ''; at = n; no.value = n;
      const b = (m, cls, label) => `<button type="button" data-r="${m}" class="${cls}" style="--clan:${clan[R[m - 1].klan].hex}" aria-label="${label ? label + ', ' : ''}Ruang ${m}, klan ${esc(clan[R[m - 1].klan].nama)}">${label ? `<small>${label}</small>` : ''}${m}</button>`;
      info.innerHTML = `<h3 tabindex="-1">Ruang ${n}</h3><p class="judul">${r.judul ? `Episode ${n}: ${esc(r.judul)}` : 'Belum tayang'}</p><p>Klan ${esc(c.nama)} dari ${esc(c.balai)}, rasi ke-${r.rasi}. Klan seberangnya ${esc(sebrang.nama)}.</p><div class="dua">${b(r.pintu_kuning, 'kuning', 'Pintu Kuning')}${b(r.pintu_hijau, 'hijau', 'Pintu Hijau')}</div><p class="sub">Sepuluh tetangga lain</p><div class="tet">${r.tetangga.filter((m) => m !== r.pintu_kuning && m !== r.pintu_hijau).map((m) => b(m, '', '')).join('')}</div>`;
      if (focus) info.firstChild.focus({ preventScroll: true });
      ask();
    }
    info.addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (b) pick(+b.dataset.r, true); });
    root.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const n = Math.round(+no.value); if (n >= 1 && n <= R.length) pick(n); });
    kirim.addEventListener('click', () => { move = null; center = R[at - 1].xyzw; wave = { d: langkah(R, at), t0: performance.now(), ms: 800, last: -1 }; kirim.disabled = true; ask(); });
    let drag = null;
    cv.addEventListener('pointerdown', (e) => { if (e.isPrimary) drag = { x: e.clientX, y: e.clientY, yaw, pitch, far: 0 }; });
    window.addEventListener('pointermove', (e) => {
      if (!drag || !e.isPrimary) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.far = Math.max(drag.far, Math.hypot(dx, dy));
      if (drag.far > 6) { yaw = drag.yaw + dx * 0.01; pitch = Math.max(-1.4, Math.min(1.4, drag.pitch + dy * 0.01)); ask(); }
    });
    window.addEventListener('pointercancel', () => { drag = null; });
    window.addEventListener('pointerup', (e) => {
      if (!drag) return;
      const tap = drag.far <= 6; drag = null;
      if (!tap || wave) return;
      const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      const s = spots.map((p) => ({ p, d: Math.hypot(p.x - x, p.y - y) - p.z * 4 })).sort((a, c) => a.d - c.d)[0];
      if (s && s.d < 24) pick(s.p.n);
    });
    new ResizeObserver(ask).observe(cv);
    window.matchMedia('(prefers-color-scheme:dark)').addEventListener('change', ask);
    new MutationObserver(ask).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    pick(1);
    root.peta = { get at() { return at; }, get spots() { return spots; }, get center() { return center; }, pick, langkah: (n) => langkah(R, n), get diam() { return !raf && !move && !wave; } };
    return root;
  }

  // Bagian dibuat sekali, lalu dipasang lagi tiap kali halaman Cerita digambar ulang
  const kept = {};
  function mount(slot, name, build) {
    if (kept[name]) { slot.replaceChildren(kept[name]); return; }
    slot.innerHTML = '<p class="sub">Memuat data semesta.</p>';
    IH.dataSemesta().then((D) => { kept[name] = kept[name] || build(D); slot.replaceChildren(kept[name]); }).catch((e) => {
      console.warn('[IH] data cerita', e);
      slot.innerHTML = '<p>Data gagal dimuat. Periksa koneksi, lalu coba lagi.</p><button class="btn" type="button">Coba lagi</button>';
      slot.querySelector('button').addEventListener('click', () => mount(slot, name, build));
    });
  }
  const hukum = (D) => make(`<ul class="list">${D.hukum.map((h) => `<li><h3>${esc(h.nama)}</h3><p>${esc(h.makna)}</p><p class="sub">${esc(h.matematika)}</p></li>`).join('')}</ul>`);
  // Buka satu rumah dari mana saja: id tempat atau nomor pintu mulai 0
  function rumahKe(id, tiga) {
    const slot = document.querySelector('#c-tempat'); if (!slot) return;
    const jalan = () => { const k = kept.tempat; if (!k) return false; tiga ? k.buka3D(id) : k.pilih(id); slot.closest('.sec').scrollIntoView({ block: 'start' }); return true; };
    if (!jalan()) IH.dataSemesta().then(() => setTimeout(jalan, 0), () => {});
  }
  IH.cerita = { rumahKe, idPintu: (i) => ID_PINTU[i], pasang(page) { mount(page.querySelector('#c-tempat'), 'tempat', tempat); mount(page.querySelector('#c-ruang'), 'peta', peta120); mount(page.querySelector('#c-hukum'), 'hukum', hukum); }, get tempat() { return kept.tempat; }, get peta() { return kept.peta && kept.peta.peta; } };
})();
