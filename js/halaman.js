// Halaman Karakter, Cerita, Produksi, dan Aset
(function () {
  'use strict';
  const IH = window.IH, $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const PH = ['Baby', 'Teen', 'Adult', 'Elder'];
  const pic = (code, p, v) => `img/${code}-${p + 1}${v}.webp`;
  const quote = (d, p) => d.phases[Math.min(p, d.phases.length - 1)].voice.replace(/^"|"$/g, '');
  const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  let variant = 'A';
  const seg = (name, items, on) => `<div class="seg" role="group" aria-label="${name}">${items.map(([k, t]) => `<button type="button" data-seg="${k}" aria-pressed="${k === on}">${t}</button>`).join('')}</div>`;

  // Urutan sama dengan DOORS 0-7
  const CLAN = [
    { k: 'SPK', sp: 'Kumbang Listrik', org: 'Tanduk koil, bahu kapasitor, sayap elytra konduktif.', c: ['B-BALL', 'X-AXLE'], mat: 'IH_MAT_CHITIN_CYBER_SPARKY',
      t: ['Ceria, berani mencoba duluan, dan hangat pada semua sahabat.', 'Dash-Zap', 'Reaktor dada bersinar, antena petir kuning, tanduk muda, sayap elytra neon'], e: ['Tenang, bijak, dan hangat; penutur kisah awal Hub.', 'Radiate'] },
    { k: 'DOC', sp: 'Belalang Medis', org: 'Optik pembesar, lengan instrumen, sayap steril lipat.', c: ['B-BALL', 'H-HEX'], mat: 'IH_MAT_CERAMIC_DOC',
      t: ['Tenang, teliti, dan selalu membuat orang merasa aman.', 'Scan', 'Visor biru holografik, lambang plus di dada, pemindai mungil yang tidak menakutkan'], e: ['Sangat lembut dan sabar; penasihat kesehatan seluruh Hub.', 'Soothe'] },
    { k: 'GBX', sp: 'Semut Pekerja', org: 'Mandibula torsi, lengan kunci atau derek, punggung rak-gear.', c: ['X-AXLE', 'R-RAIL'], mat: 'IH_MAT_ALLOY_GEARBOX',
      t: ['Tekun, jujur, dan paling senang membangun bersama.', 'Hoist', 'Roda gigi di dada, lengan penopang hidrolik muda, helm proyek'], e: ['Teguh, sabar, dan bangga pada karya yang dibangun bersama.', 'Blueprint'] },
    { k: 'MLD', sp: 'Tonggeret Akustik', org: 'Resonator dada, sayap membran, antena garpu tala.', c: ['R-RAIL', 'B-BALL'], mat: 'IH_MAT_RESONATOR_MELODY',
      t: ['Ekspresif, ramah, dan peka terhadap suasana hati teman.', 'Glide', 'Sayap tipis dengan cakram suara pink melayang'], e: ['Penuh kasih; menjaga lagu dan ritme seluruh Hub.', 'Resonate'] },
    { k: 'PXL', sp: 'Lebah Kristal', org: 'Inti heksagon, faset mata matriks, sayap fraktal.', c: ['H-HEX', 'R-RAIL'], mat: 'IH_MAT_PRISM_PIXEL',
      t: ['Usil, penasaran, dan suka muncul tiba-tiba membawa kejutan.', 'Shimmer-Split', 'Tubuh kristal heksagonal cyan dengan titik cahaya yang bisa berpecah'], e: ['Pendiam tapi jenaka; menyimpan semua Easter Egg dan jalur rahasia.', 'Dissolve'] },
    { k: 'NVA', sp: 'Kunang-Kunang Kosmik', org: 'Lentera abdomen, kubah star-visor, sirip navigasi.', c: ['B-BALL', 'H-HEX'], mat: 'IH_MAT_PHOSPHOR_NOVA',
      t: ['Pemimpi yang lembut dan penuh rasa ingin tahu pada langit malam.', 'Hover-Gaze', 'Teleskop mini, kacamata optik bintang, lentera foton hangat'], e: ['Anggun dan penuh wawasan; pembuat peta bintang Hub.', 'Stargaze'] },
    { k: 'FLR', sp: 'Kupu-Kupu Botani', org: 'Sayap venasi daun, lengan mist atau hidro, antena sulur.', c: ['R-RAIL', 'B-BALL'], mat: 'IH_MAT_BIOFIBRE_FLORA',
      t: ['Sabar, lembut, dan riang merawat apa pun yang tumbuh.', 'Bloom', 'Sayap kelopak, teko siram berbentuk daun, antena kuncup bunga'], e: ['Teduh dan penyayang; pelindung seluruh kehidupan taman.', 'Take-Root'] },
    { k: 'TRB', sp: 'Capung Supersonik', org: 'Rotor tandem, kaki jet-skate, hidung aerodinamis.', c: ['X-AXLE', 'R-RAIL'], mat: 'IH_MAT_AERO_TURBO',
      t: ['Lincah, suka tantangan, dan setia pada teman.', 'Dart', 'Kacamata aviator besar dan empat sayap rotor'], e: ['Tenang dan presisi tapi tetap hangat; memetakan jalur seluruh kota.', 'Glide-Trace'] }
  ];
  const GEN = [[6, 'Kepala, dua bahu, pinggang, dan dua kaki atau sayap dasar.'], [10, 'Tambahan soket dorsal atau sayap, pod lengan bawah, dan rel sensor ringan.'],
    [14, 'Tambahan titik paha dan lutut, rel ganda punggung, dan port fusi antar-klan.'], [18, 'Tambahan halo atau mahkota 4D, sub-port energi, dan jangkar Combiner.']];
  const ALLOW = Check.ALLOW;
  const SLOT = { HD: 'Kepala dan optik', NK: 'Leher', SH: 'Bahu', WG: 'Sayap dan dorsal', TR: 'Torso dan inti', LM: 'Lengan dan kaki' };
  const idOf = (i, p, v) => `IH-${CLAN[i].k}-G${p + 1}-${v === 'A' ? 'M' : 'F'}`;
  const nameOf = (i, p, v) => `${DOORS[i].name} ${PH[p]} Opsi ${v}`;

  // ================= Karakter =================
  const kar = $('v-karakter');
  function buildKarakter() {
    kar.innerHTML = `<div class="in head"><h1>Karakter</h1><p class="sub">Delapan spesies, empat fase, dan dua opsi desain: 64 karakter dengan 768 soket. Ketuk gambar untuk membuka kartunya.</p>
      <div class="bar"><div id="kar-var">${seg('Opsi desain', [['A', 'Opsi A'], ['B', 'Opsi B']], variant)}</div><label><span class="sr">Saring konektor</span><select id="kar-con"><option value="">Semua konektor</option>${['X-AXLE', 'B-BALL', 'R-RAIL', 'H-HEX'].map((c) => `<option>${c}</option>`).join('')}</select></label></div></div>
      <div id="kar-list">${CLAN.map((c, i) => `<section class="band clan" data-i="${i}" style="--clan:${DOORS[i].hex}"><div class="in"><div><h2>${DOORS[i].name}</h2><p>${c.sp}</p></div><div class="line">${PH.map((n, p) => `<button class="fig" type="button" data-p="${p}"><img alt="" loading="${i < 2 ? 'eager' : 'lazy'}"><span>${n}</span></button>`).join('')}</div></div></section>`).join('')}</div>
      <section class="sec in"><h2>Uji cocok konektor</h2><p class="sub">Pilih dua karakter untuk melihat slot mana yang bisa saling bertukar part.</p>
      <div class="cmp"><label>Karakter pertama<select id="cmp-a"></select></label><label>Karakter kedua<select id="cmp-b"></select></label></div><ul class="res" id="cmp-res" aria-live="polite"></ul></section>
      <section class="sec in foot"><h2>Enam slot tubuh</h2><p class="sub">Konektor yang diizinkan di tiap slot.</p><ul class="res">${Object.keys(SLOT).map((s) => `<li><span><b>${s}</b> ${SLOT[s]}</span><span class="un">${ALLOW[s].join(', ')}</span></li>`).join('')}</ul></section>`;
    const opts = CLAN.flatMap((c, i) => PH.flatMap((n, p) => ['A', 'B'].map((v) => `<option value="${i}-${p}-${v}">${nameOf(i, p, v)}</option>`))).join('');
    $('cmp-a').innerHTML = opts; $('cmp-b').innerHTML = opts; $('cmp-b').value = '2-2-B';
    paintFigs(); compare();
    kar.addEventListener('click', (e) => {
      const s = e.target.closest('[data-seg]'); if (s) { setVariant(s.dataset.seg); return; }
      const f = e.target.closest('.fig'); if (f) card(+f.closest('.clan').dataset.i, +f.dataset.p, variant);
    });
    $('kar-con').addEventListener('change', () => { const v = $('kar-con').value; kar.querySelectorAll('.clan').forEach((s) => { s.hidden = !!v && !CLAN[s.dataset.i].c.includes(v); }); });
    ['cmp-a', 'cmp-b'].forEach((x) => $(x).addEventListener('change', compare));
  }
  function paintFigs() {
    kar.querySelectorAll('.fig').forEach((b) => { const i = +b.closest('.clan').dataset.i, p = +b.dataset.p; b.firstChild.src = pic(CLAN[i].k, p, variant); b.setAttribute('aria-label', nameOf(i, p, variant)); });
    document.querySelectorAll('[data-seg="A"],[data-seg="B"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.seg === variant)));
  }
  function setVariant(v) { variant = v; SEMESTA.simpan({ v }); if (built.karakter) paintFigs(); if (built.cerita) buildCerita(story); }
  function compare() {
    const a = $('cmp-a').value.split('-'), b = $('cmp-b').value.split('-');
    $('cmp-res').innerHTML = CLAN[a[0]].c.flatMap((x) => CLAN[b[0]].c.map((y) => {
      const s = Object.keys(ALLOW).filter((k) => ALLOW[k].includes(x) && ALLOW[k].includes(y));
      return `<li><span>${x} ke ${y}</span><span class="${s.length ? 'ok">Cocok di ' + s.map((k) => SLOT[k].split(' dan ')[0].toLowerCase()).join(', ') : 'un">Tidak ada slot yang cocok'}</span></li>`;
    })).join('');
  }
  const dlg = $('kartu');
  let cur = null;
  function card(i, p, v) {
    cur = [i, p, v];
    const c = CLAN[i], d = DOORS[i], id = idOf(i, p, v), n = GEN[p][0];
    dlg.style.setProperty('--clan', d.hex);
    dlg.innerHTML = `<div class="card"><div class="band"><img src="${pic(c.k, p, v)}" alt="${nameOf(i, p, v)}"></div><div class="txt"><div class="top"><div><h2>${d.name} ${PH[p]}</h2><p class="sub">${c.sp}, Opsi ${v}</p></div><button class="x" type="button" data-do="close">Tutup</button></div>
      <blockquote>${esc(quote(d, p))}</blockquote>
      <dl class="facts"><div><dt>Organ</dt><dd>${c.org}</dd></div><div><dt>Konektor</dt><dd>${c.c[0]} utama, ${c.c[1]} kedua</dd></div><div><dt>Material</dt><dd><code>${c.mat}</code></dd></div><div><dt>ID</dt><dd><code>${id}</code></dd></div>${IH.kulit ? `<div><dt>Kulit</dt><dd>${esc(IH.kulit.KULIT[d.id + v].nama)}</dd></div>` : ''}</dl>
      <h3 style="font-size:17px;margin-top:16px">${n} dari 18 soket terbuka</h3><div class="dots" aria-hidden="true">${Array.from({ length: 18 }, (_, k) => `<i${k < n ? '' : ' class="no"'}></i>`).join('')}</div><p class="sub" style="font-size:15px">${GEN[p][1]}</p>
      <div class="row"><button class="btn clan" type="button" data-do="stage">Buka di panggung</button><button class="btn" type="button" data-do="flip">Lihat Opsi ${v === 'A' ? 'B' : 'A'}</button><a class="btn" href="${IH.alamatBalai(d.id)}">Kunjungi balai</a><button class="btn" type="button" data-do="copy">Salin ID</button></div></div></div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) { dlg.close(); return; }
    const b = e.target.closest('[data-do]'); if (!b) return;
    const [i, p, v] = cur, k = b.dataset.do;
    if (k === 'close') dlg.close();
    else if (k === 'stage') { dlg.close(); IH.openStage(i, p, v); }
    else if (k === 'flip') { card(i, p, v === 'A' ? 'B' : 'A'); dlg.querySelector('[data-do="flip"]').focus(); }
    else if (k === 'copy') copyTextSafe(idOf(i, p, v), 'ID disalin.');
  });

  // ================= Cerita =================
  const cer = $('v-cerita');
  let story = 0;
  const phaseName = (d, p) => { const m = /•\s*(.+)$/.exec(d.phases[p].title); return p === 2 && m ? `Adult, ${m[1]}` : PH[p]; };
  // Peta datar sel {5,3,3}: Pintu 1 di tengah, Pintu 2 menjadi bidang luar
  let face = 1;
  function peta() {
    const c = IH.dunia.sel(), k = 150 / Math.max(...c.flat[1].map((p) => Math.hypot(...p))), at = (p) => `${(p[0] * k).toFixed(1)},${(p[1] * k).toFixed(1)}`;
    const mid = (l) => l.reduce((m, p) => [m[0] + p[0] * k / 5, m[1] + p[1] * k / 5], [0, 0]);
    const one = (f, shape, xy) => `<g role="button" tabindex="0" data-face="${f.door}" aria-pressed="${f.door === face}" aria-label="Pintu ${f.door}, ${esc(DOORS[f.door - 1].name)}" style="--clan:${DOORS[f.door - 1].hex}">${shape}<text x="${xy[0].toFixed(1)}" y="${xy[1].toFixed(1)}">${f.door}</text></g>`;
    const out = c.faces[1], low = Math.max(...c.flat[1].map((p) => p[1])) * k;
    return `<svg viewBox="-190 -190 380 380" role="group" aria-label="Peta 12 Pintu">${one(out, '<circle r="184"/>', [0, (low + 184) / 2])}${c.faces.filter((f) => f.door !== 2).map((f) => one(f, `<polygon points="${c.flat[f.door - 1].map(at).join(' ')}"/>`, mid(c.flat[f.door - 1]))).join('')}</svg>`;
  }
  function petaInfo(n) {
    const f = IH.dunia.sel().faces[n - 1], w = IH.dunia.worldOf(n), d = DOORS[n - 1], and = (l) => l.slice(0, -1).join(', ') + ' dan ' + l[l.length - 1];
    return `<h3>Pintu ${n}, ${esc(d.name)}</h3><p>Dunia ${w.id}, ${esc(w.name)}. ${w.done ? 'Portal dan halaman lengkapnya sudah tampil di panggung.' : 'Rumah klannya sudah tampil di panggung.'}</p><p>Berhadapan dengan Pintu ${f.opposite}. Bersebelahan dengan Pintu ${and(f.neighbors)}.</p><div class="row"><button class="btn" type="button" data-door="${n - 1}">Buka di panggung</button>${n <= 8 ? `<a class="btn" href="${IH.alamatBalai(d.id)}">Kunjungi balai</a>` : n === 12 ? `<a class="btn" href="${IH.alamatBalai('hub')}">Kunjungi Central Hub</a>` : ''}</div>`;
  }
  function pickFace(n) {
    face = n; cer.querySelectorAll('[data-face]').forEach((g) => g.setAttribute('aria-pressed', String(+g.dataset.face === n))); $('peta-info').innerHTML = petaInfo(n);
  }
  function buildCerita(i) {
    story = i;
    const d = DOORS[i], c = CLAN[i], keep = cer.scrollTop;
    const extra = (p) => (p === 1 ? `<p>${c.t[0]} Gerakan khasnya ${c.t[1]}. ${c.t[2]}.</p>` : p === 3 ? `<p>${c.e[0]} Gerakan khasnya ${c.e[1]}. Aksesori: ${d.elder.accessory}.</p>` : '');
    cer.innerHTML = `<article class="band story" style="--clan:${d.hex}"><div class="in"><div class="picks" role="group" aria-label="Pilih karakter">${CLAN.map((x, k) => `<button class="door-btn" type="button" data-s="${k}" style="--clan:${DOORS[k].hex}" aria-pressed="${k === i}" aria-label="${DOORS[k].name}"><img src="img/i-${x.k}-1${variant}.webp" alt="" width="48" height="48"></button>`).join('')}</div>
      <h1 style="margin-top:22px">${d.name}</h1><p class="lead">${c.sp} dari ${esc(d.elder.location.replace(/ \(.*$/, ''))}</p>
      <div class="row">${seg('Opsi desain', [['A', 'Opsi A'], ['B', 'Opsi B']], variant).replace('class="seg"', 'class="seg" style="flex:0 1 220px;color:var(--ink)"')}<a class="btn" href="${IH.alamatBalai(d.id)}">Kunjungi balai</a></div>
      <div style="margin-top:22px">${PH.map((n, p) => `<section class="fase"><img src="${pic(c.k, p, variant)}" alt="${nameOf(i, p, variant)}" loading="${p < 2 ? 'eager' : 'lazy'}"><div><h2>${esc(phaseName(d, p))}</h2><blockquote>${esc(quote(d, p))}</blockquote><p>${esc(d.phases[p].desc.replace(/`/g, ''))}</p>${extra(p)}<div class="row"><button class="btn" type="button" data-open="${p}">Buka di panggung</button></div></div></section>`).join('')}</div></div></article>
      <section class="sec in"><h2>Dewan Sesepuh</h2><p class="sub">Gelar dan wilayah delapan Elder.</p><ul class="sesepuh cols">${CLAN.map((x, k) => `<li style="--clan:${DOORS[k].hex}"><span class="ic"><img src="img/i-${x.k}-4${variant}.webp" alt=""></span><div><h3>${esc(DOORS[k].elder.title)}</h3><p class="sub">${DOORS[k].name}, ${esc(DOORS[k].elder.location)}</p></div></li>`).join('')}</ul></section>
      <section class="sec in"><h2>Tempat</h2><p class="sub">Delapan klan punya balai yang bisa dikunjungi dalam 3D. Dua tempat lain dipakai bersama.</p><div class="row" style="margin-bottom:16px"><a class="btn pri" href="balai/index.html">Delapan balai</a></div><div id="c-tempat"></div></section>
      <section class="sec in"><h2>Peta 120 Ruang</h2><p class="sub">Ruang yang dipilih ada di pusat bola. Makin jauh dari pusat, makin banyak langkahnya. Ketuk titik untuk pindah, geser untuk memutar.</p><div id="c-ruang"></div></section>
      <section class="sec in"><h2>Tujuh hukum dunia</h2><p class="sub">Bentuk 120 ruang ini bisa dihitung ulang. Maknanya usulan untuk cerita.</p><div id="c-hukum"></div></section>
      <section class="sec in"><h2>Peta 12 Pintu</h2><p class="sub">Denah Central Hub: dua belas Pintu menempati dua belas muka satu sel {5,3,3}. Ketuk satu muka untuk melihat letaknya. "Berhadapan" di sini soal letak pintu, berbeda dari klan seberang di Peta 120 Ruang. Penempatan ini usulan dan belum menjadi kanon.</p><div class="peta">${peta()}<div id="peta-info" aria-live="polite">${petaInfo(face)}</div></div></section>
      <section class="sec in"><h2>Pintu gabungan</h2><p class="sub">Tiga duet, lalu Pintu 12 tempat empat robot menjadi satu.</p><div class="duet">${[8, 9, 10, 11].map((k) => { const x = DOORS[k], code = IH.ART[k], p = 3; return `<article class="band" style="--clan:${x.hex}"><div class="pic"><img src="${pic(code, p, variant)}" alt="${esc(x.name)}" loading="lazy"></div><div class="txt"><h3>Pintu ${x.door}, ${esc(x.name)}</h3><p style="margin:8px 0 14px">${esc(quote(x, 3))}</p><button class="btn" type="button" data-door="${k}">Buka di panggung</button></div></article>`; }).join('')}</div></section>
      <section class="sec in foot"><h2>Aturan kanon</h2><ul class="list">
      <li><h3>Teen cerah dan ramah</h3><p>Aksennya neon. Warna klannya tetap, badannya mengikuti masa muda serangganya.</p></li>
      <li><h3>Elder paling berkembang, tidak menua</h3><p>Tenang, bijak, dan bercahaya hangat. Usianya terlihat dari kebijaksanaan, tanpa karat atau goresan.</p></li>
      <li><h3>Elder tidak mati</h3><p>Mereka beristirahat menjadi Cahaya Inti yang menyalakan Hub.</p></li>
      <li><h3>Ramah anak</h3><p>Tanpa senjata besar, api, atau duri tajam. Video untuk anak wajib ditandai "dibuat untuk anak".</p></li>
      <li><h3>Gelar itu fiksi</h3><p>Gelar Dewan Sesepuh tidak merujuk tokoh politik nyata.</p></li></ul></section>`;
    IH.cerita.pasang(cer);
    cer.scrollTop = keep;
  }
  cer.addEventListener('keydown', (e) => { const g = e.target.closest('[data-face]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pickFace(+g.dataset.face); } });
  cer.addEventListener('click', (e) => {
    const g = e.target.closest('[data-face]'); if (g) { pickFace(+g.dataset.face); return; }
    const s = e.target.closest('[data-s]'), o = e.target.closest('[data-open]'), d = e.target.closest('[data-door]'), v = e.target.closest('[data-seg]');
    if (s) { buildCerita(+s.dataset.s); SEMESTA.simpan({ p: story }); cer.scrollTop = 0; const b = cer.querySelector(`[data-s="${s.dataset.s}"]`); b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.clientWidth / 2 + 26; b.focus({ preventScroll: true }); }
    else if (o) IH.openStage(story, +o.dataset.open, variant);
    else if (d) IH.openStage(+d.dataset.door, 3, variant);
    else if (v) { setVariant(v.dataset.seg); cer.querySelector(`[data-seg="${variant}"]`).focus({ preventScroll: true }); }
  });

  // ================= Penyimpanan tanda produksi =================
  // Satu dokumen per tanda di ruang pribadi pengguna; tanpa akun, disimpan di browser ini.
  const LS = 'ih-produksi-v1';
  const Store = (() => {
    let data = {}, col = null, mode = 'wait', pending = {}, started = false, subs = [];
    const tell = () => subs.forEach((f) => f());
    const local = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } };
    const keep = () => { try { localStorage.setItem(LS, JSON.stringify(data)); return true; } catch (e) { return false; } };
    const chain = {};
    const push = (k, v) => { chain[k] = (chain[k] || Promise.resolve()).then(() => col.doc(k).set({ v })).catch(() => { showToast('Tanda terakhir belum tersimpan. Coba ketuk lagi.'); }); };
    const toLocal = () => { if (mode === 'akun') return; mode = 'lokal'; data = Object.assign(local(), pending); pending = {}; if (!keep()) mode = 'tanpa'; tell(); };
    async function start() {
      if (started) return; started = true;
      const timer = setTimeout(toLocal, 10000);
      try {
        const [db, user] = await Promise.all([IH.cap('db'), IH.cap('user')]);
        const id = db && user ? await user.id() : null;
        if (!id) { clearTimeout(timer); toLocal(); return; }
        const c = db.doc('data/users/' + id + '/produksi').collection('tanda');
        c.onSnapshot((snap) => {
          if (mode !== 'akun' && snap.metadata && snap.metadata.fromCache) return;
          clearTimeout(timer);
          const got = {}; snap.docs.forEach((d) => { got[d.id] = d.data().v; });
          const first = mode !== 'akun'; col = c; mode = 'akun';
          data = Object.assign(got, pending);
          if (first) { const p = pending; pending = {}; Object.keys(p).forEach((k) => push(k, p[k])); }
          tell();
        }, () => { clearTimeout(timer); if (mode === 'wait') toLocal(); });
      } catch (e) { clearTimeout(timer); toLocal(); }
    }
    return {
      start, onChange(f) { subs.push(f); }, get: (k, d) => (data[k] === undefined ? d : data[k]),
      set(k, v) { data[k] = v; if (mode === 'akun') push(k, v); else if (mode === 'wait') pending[k] = v; else if (!keep()) mode = 'tanpa'; tell(); },
      status: () => ({ wait: 'Menyambungkan penyimpanan', akun: 'Tersimpan di akun Anda', lokal: 'Tersimpan di browser ini saja', tanpa: 'Browser ini tidak mengizinkan penyimpanan. Tanda hilang saat halaman ditutup.' }[mode])
    };
  })();
  IH.store = Store;

  // ================= Produksi =================
  const pro = $('v-produksi');
  const TABS = [['episode', 'Episode'], ['pintu1', 'Pintu 1'], ['uji', 'Uji HP'], ['prompt', 'Prompt gambar'], ['riwayat', 'Riwayat']];
  const STEPS = [['naskah', 'Naskah'], ['suara', 'Suara'], ['visual', 'Visual'], ['edit', 'Edit'], ['tayang', 'Tayang']];
  const SUBT = IH.SPECIES;
  let tab = 'episode';
  const chk = (list) => `<ul class="chk">${list.map(([k, t, s]) => `<li><label><input type="checkbox" data-k="${k}"${Store.get(k) ? ' checked' : ''}><span>${t}${s ? `<small>${s}</small>` : ''}</span></label></li>`).join('')}</ul>`;

  // Naskah, waktu, dan teks YouTube Episode 1 dibaca dari data/semesta.json (film_ep1)
  const P1 = {
    siap: [['p1-tonton', 'Tonton filmnya sekali sampai habis', 'Di Mode Sutradara, dengan musik dan teks'], ['p1-sunyi', 'Siapkan ruangan sunyi dan HP atau mikrofon'], ['p1-latih', 'Baca semua baris dua kali sebelum merekam']],
    pasca: [['p1-pas', 'Putar ulang dan cek suara pas dengan gerakannya', 'Geser 0,1 detik kalau perlu'], ['p1-tegak', 'Rekam film 9:16'], ['p1-lebar', 'Rekam film 16:9'], ['p1-mini', 'Simpan dua thumbnail']],
    unggah: [['p1-judul', 'Tempel judul dan deskripsi'], ['p1-n4', 'Centang "Yes, it\'s made for kids"', 'Tanpa logo dan iklan'], ['p1-cek', 'Tonton sekali lagi di HP sebelum tayang']]
  };
  const dtk = (x) => x.toFixed(1).replace('.', ',');
  function fillScript() {
    IH.dataSemesta().then(({ film_ep1: F }) => {
      const box = $('p1-isi'); if (!box) return;
      const [a, b] = F.jeda_tunjuk;
      box.innerHTML = `<h3>Naskah ${esc(F.versi_naskah)} dan daftar rekam</h3><p class="sub">Centang baris yang suaranya sudah direkam. Detik ${a} sampai ${b} sengaja kosong supaya anak sempat menunjuk.</p>
        ${chk(F.dialog.map(([x, y, who, t], n) => [`p1-v${n + 1}`, `${n + 1}. ${esc(t.replace(/\*/g, ''))}`, `${esc(who)}, detik ${dtk(x)} sampai ${dtk(y)}`]))}
        <h3 style="margin-top:28px">Teks YouTube</h3><p><b>${esc(F.youtube.judul)}</b></p><p class="sub">${esc(F.youtube.deskripsi)}</p><div class="row"><button class="btn" type="button" data-yt>Salin judul dan deskripsi</button></div>`;
      box.querySelector('[data-yt]').addEventListener('click', () => copyTextSafe(`${F.youtube.judul}\n\n${F.youtube.deskripsi}`, 'Judul dan deskripsi disalin.'));
      sync();
    }).catch(() => { const box = $('p1-isi'); if (box) box.innerHTML = '<p class="sub">Naskah gagal dimuat. Periksa koneksi, lalu muat ulang halaman.</p>'; });
  }
  const QA = [['qa-lineup', 'Lineup empat fase terlihat utuh', 'Termasuk sayap Elder'], ['qa-lancar', 'Pintu 12 Opsi B dan Pintu 10 Elder Opsi B lancar'], ['qa-audio', 'Musik dan nada tombol terdengar', 'Setelah ketukan pertama'], ['qa-gestur', 'Cubit untuk mendekat terasa responsif'],
    ['qa-rekam', 'Rekam klip dan film 45 detik tersimpan dengan suara'], ['qa-suara', 'Satu baris suara bisa direkam dan terdengar di film', 'Mode Sutradara, tombol Suara'], ['qa-semesta', 'Semesta partikel tetap mulus', 'Kalau tersendat, jalankan Uji Batas dari menu Alat'], ['qa-warna', 'Warna Turbo Elder A dan Pintu 12 terbaca di layar sempit', 'Coba juga saat HP dalam mode gelap'], ['qa-png', 'Gambar PNG latar bening tersimpan'], ['qa-glb', 'Ekspor sayap lalu buka lagi berhasil', 'Alat, Ekspor .GLB, lalu Buka .GLB']];
  const HOLD = [['Skrip validator di Drive masih salah', 'Skrip lama mencari A.sidecar.glb, bukan A.glb. Pakai halaman Aset sebagai gantinya.'],
    ['Where Old Worlds Meet mengandung vokal', 'Jangan dipakai di konten anak sebelum vokalnya dipisahkan.'],
    ['28 soket Pixel dan Nova belum punya bentuk', 'Di fase Elder, 18 soketnya sudah terpasang semua. Sisanya ada di fase Teen dan Adult, seperti pod lengan bawah, rel punggung, serta lutut.'],
    ['Waktu di cue sheet masih perkiraan', 'BPM dan nada dasar 10 lagu perlu dicek dengan telinga.']];
  const FASE = [['Jembatan .GLB', 'Impor dan ekspor .GLB beserta data soketnya.', 'Satu part bolak-balik tanpa kehilangan pivot atau soket.', 1], ['Integrasi Katalog V2', 'Menyatukan registri 768 soket dan anggaran per generasi.', 'Pencegah tabrakan part antar-klan aktif.', 1], ['Pintu 1, Sparky', 'Enam slot inti Sparky dan satu uji tukar silang.', 'Satu clay, satu hero, dan satu manifest JSON valid.', 1],
    ['Dunia D 1/6 dan Pintu 5/6', 'Pemetaan muka portal dan audit aset Pintu 5 dan 6.', 'Daftar selisih dan cadangan siap digabung ke 12 Pintu.', 1], ['Desain suara dan serah-terima', 'Leitmotif delapan klan dan cue konektor.', 'Paket serah-terima siap dipakai.', 0]];
  const STAT = ['Belum mulai', 'Berjalan', 'Selesai'];
  const STYLE = `Character concept sheet panel, "Elder" life phase of a bio-mecha insect robot for a family-friendly animated universe. Keep the species silhouette, main color palette and the one signature trait from the reference sheet. The Elder is the most evolved phase: the most advanced and cyber, calm, wise, dignified, glowing with warm light. Age is shown through wisdom and light, never through damage. Warm gold, soft cyan or emerald glow with gentle emissive panels, clean polished armor, open friendly hands, serene upright posture, gently floating. Soft holographic accessories. Clean blueprint-style presentation like the reference sheet, panel labeled "4. Elder". Child-safe design.

NEGATIVE: rust, scratches, cracks, lava, fire, flames, explosions, sharp spikes, claws, heavy weapons, cannons, rail guns, angry or menacing expression, dark horror mood, blood.`;
  const PROMPT = [
    ['Sparky A, Raja Cahaya', 'Siluet kumbang rusa, tanduk petir bercabang, warna kuning-emas, enam sayap bilah.', 'Armor hitam berduri menjadi emas halus yang bercahaya, tanduk menjadi mahkota, ekspresi tenang.', 'Tongkat sirkuit, jubah cahaya, reaktor dada emas hangat.', 'Duri tajam, cakar, kesan agresif.',
      'Sparky Elder, "Raja Cahaya" (King of Light, Keeper of the Core Light), stag beetle bio-mecha, option A male. Polished warm gold armor with softly glowing seams, crown-like branched lightning antlers glowing gently, exactly six golden blade wings folded calmly behind, a circuit staff with a glowing orb in the right hand, a flowing translucent cloak of light, a warm golden reactor in the chest, calm wise face with a gentle smile, open left hand. Soft glow of a Core Tower in the background.'],
    ['Gearbox A, Kepala Tukang Agung', 'Bor spiral kembar sebagai simbol, tubuh lebar kokoh, roda gigi dada, hijau dan oranye.', 'Batu retak dan lava menjadi tembaga mengilap, dengan cahaya amber lembut di sendi.', 'Peta bangunan holografik, roda gigi dada bercahaya, lengan tembaga.', 'Retakan lava, api, duri batu.',
      'Gearbox Elder, "Kepala Tukang Agung" (Grand Master Builder), carpenter ant bio-mecha, option A male. Broad sturdy body in polished copper with green and orange armor, soft amber glow at the joints, a glowing gear emblem on the chest, twin spiral drill pieces worn as decorative shoulder emblems, a floating holographic building blueprint above one open hand, calm proud expression. Soft glow of a forge citadel in the background.'],
    ['Turbo A, Penata Rute Agung', 'Palet oranye dan abu, delapan sayap capung.', 'Postur melayang tenang, thruster berapi menjadi pita angin dan cahaya lembut.', 'Kompas rute holografik besar, kacamata aviator emas, sayap giroskopik bercahaya.', 'Meriam panjang, ledakan api, cincin sonic boom yang agresif.',
      'Turbo Elder, "Penata Rute Agung" (Grand Route Planner), dragonfly bio-mecha, option A male. Orange and warm gray polished armor, eight translucent dragonfly wings with softly glowing gyroscopic edges, hovering calmly with gentle ribbons of wind-light instead of exhaust fire, a large floating holographic route compass in front, golden aviator goggles on the head, serene confident expression. Soft glow of a navigation tower in the background.'],
    ['Pixel A, Penjaga Arsip Rahasia', 'Pola heksagonal, empat sayap kristal cyan, siluet lebah-tawon.', 'Armor gelap bersenjata menjadi tubuh dengan inti dada yang terang dan hangat, tangan terbuka.', 'Kisi kristal arsip melayang, titik cahaya cyan yang mengorbit.', 'Rail-gauntlet dan meriam balok ganda.',
      'Pixel Elder, "Penjaga Arsip Rahasia" (Keeper of the Secret Archive), crystal bee bio-mecha, option A male. Hexagon-patterned armor in cyan and soft white with a bright warm glowing chest core, four large translucent cyan crystal wings, open friendly hands, a floating crystalline archive lattice of hexagonal cubes beside it, tiny cyan light dots orbiting slowly, gentle smile on a pixel-style face, calm wise posture. Soft glow of a hidden library in the background.']];
  const PCHK = [['pr-siluet', 'Siluet dan warna utama sama dengan lembar asli'], ['pr-bersih', 'Tidak ada karat, retakan, lava, api, atau duri tajam'], ['pr-senjata', 'Tidak ada senjata besar'], ['pr-aksesori', 'Aksesori kunci terlihat jelas dan tidak tertutup'], ['pr-wajah', 'Wajah tenang dan tangan terbuka'], ['pr-label', 'Label panel "4. Elder" terbaca']];
  const VERS = [['v13.9.0', 'Film Episode 1 kini memakai ruang makan baru, dan jauh lebih ringan: adegan terberatnya kini digambar dengan 97 perintah, dulu 712.'], ['v13.8.0', 'Lebih ringan. Halaman balai bisa digulir selagi model 3D-nya disiapkan, dan guliran ke ruang berikutnya tidak tersendat. Mode Gabungkan menggambar sepertiga dari sebelumnya dengan bentuk yang sama. Sembilan konektor Elder yang dulu tertutup part lain kini terbuka. Tautan yang dibagikan menampilkan gambar halamannya.'], ['v13.7.0', 'Tablet Hub: 286 fungsi dari semua balai dalam satu layar ikon, lengkap dengan tempat lain yang memakai cara kerja yang sama. Hub Roda berputar dari kubus menjadi bintang. Tujuh konsep Sketsa Hidup menggambar bangunannya sendiri dengan garis putih. Film kini direkam gambar demi gambar, jadi selalu 30 gambar per detik di HP mana pun. Roda gigi semua robot dibentuk ulang, dan roda di dada Gearbox bertaut dengan pasangannya.'], ['v13.6.0', 'Mode Gabungkan: dua robot terbuka seperti isi jam, lalu partnya menyusun satu makhluk. Ada lima siluet dinosaurus dan empat bentuk lain. Titan Opsi A kini bersiluet dinosaurus dan dibuat dari part asli empat robotnya. Film punya pilihan tampilan baru dengan bayangan dan kedalaman, dan Ruang Makan memakai tekstur serta Kulkas Kepompong yang sama.'], ['v13.5.0', 'Titan berganti wujud: makhluk beruas dengan banyak kaki dan mata, bercangkang hidup di atas badan mesin. Tombol Acak bentuk melahirkan bentuk lain dari satu nomor, dan resepnya bisa disimpan sebagai data 3D.'], ['v13.4.0', 'Buku Pola: delapan pola dari alam, empat fusi, dan mesin 28 ide benda. Denyut mengingat tempat dan pola yang sering dibuka, lalu menyusun antrean benda berikutnya.'], ['v13.3.0', 'Cangkang serangga sekarang benar-benar menutupi sesuatu: tubuh mesin dengan anyaman segitiga, simpul menyala, dan roda gigi berputar terlihat di celah tiap klan. Konektor Elder yang tertindih diberi leher sendiri.'], ['v13.2.0', 'Gabungan 4 Robot kini punya empat wujud: Mega-Baby, Mega-Teen, Mega-Adult, dan Mega-Elder Titan. Rangka dadanya dihitung dari bangun ruang, dengan piston, roda gigi, dan zirah yang membuka dan menutup.'], ['v13.1.0', 'Karakter kini bisa saling berkunjung. Pilih tuan rumah, ajak tamu dari klan mana pun, lalu mereka saling menyapa dengan cara khas serangganya dan mengobrol sebentar. Central Hub yang asli kini berdiri di belakang Gabungan 4 Robot.'], ['v13.0.0', 'Infinite Hub kini satu aplikasi. Panggung, kota, sepuluh tempat 3D, cerita, dan produksi memakai satu bilah yang sama, dan karakter yang Anda pilih ikut ke mana pun Anda pergi. Tujuh klan selain Sparky mendapat lapisan badan kedua: pelat dada, motif klan, ruas, dan lubang napas. Enam belas spesies punya kulit bertekstur sendiri, dari sisik sayap sampai sel sarang lebah.'], ['v12.3.0', 'Enam belas badan Elder dipahat ulang. Tiap Elder menjadi tempat bagi klannya: pohon berpintu, bengkel berjalan, observatorium, sampai kecapi bulan sabit. Semua 18 soketnya terpasang dan bisa dinyalakan lewat menu Alat. Di tiap balai kini ada meja Langsung coba yang digerakkan dengan jari.'], ['v12.2.0', 'Delapan balai kini punya halaman 3D sendiri, dengan satu kota sebagai pintu masuk. Semua balai saling terhubung lewat Lingkar Delapan. Tombol Kunjungi balai ada di Panggung, Karakter, Cerita, dan Peta 12 Pintu. Penampil 3D kecil di halaman Cerita digantikan oleh halaman ini.'], ['v12.1.0', 'Semua artefak Infinite Hub bersatu di satu aplikasi. Enam belas badan Adult dipahat ulang mengikuti serangga dewasanya, dari belalang sembah berkaki empat sampai capung berekor panjang. Delapan rumah klan bisa dibuka dalam 3D di halaman Cerita, lengkap dengan bab, bahan, mesin klan, ukuran empat generasi, dan percobaan kecil. Rumah yang sama berdiri di panggung untuk 12 Pintu. Gambar dan ikon dibuat ulang. Partikel semesta mati saat sunyi dan menyala saat musik atau Imersif.'], ['v12.0.0', 'Enam belas badan Teen baru. Tiap spesies memakai bentuk masa mudanya sendiri: nimfa, larva, atau yang baru keluar dari kepompong. Daur hidup di menu Alat menjelaskan perubahan tiap fase dan apa yang diberikan satu klan ke klan berikutnya.'], ['v11.9.0', 'Bongkar pasang: penjepit membuka, cincin berputar, lalu kepala, lengan, sayap, dan kaki keluar dari slotnya. Saat dipasang kembali, kepala meluncur turun dan terkunci di leher. Tersedia untuk 64 karakter lewat Alat. Cangkang Sparky Baby dan Nova Baby A kini berengsel.'], ['v11.8.0', 'Belajar serempak: delapan Baby dengan iramanya sendiri. Ketuk satu bayi, lalu ia dan tetangganya saling mendengarkan sampai semuanya menyatu, lengkap dengan alat musik klannya. Buka dari Alat. Perut Nova Baby kini lentera beruas dengan bingkai logam, dan cahayanya mengalir dari pangkal ke ujung.'], ['v11.7.0', 'Bunyi klan: tiap klan punya satu alat musik akustik (bonang, lonceng kaca, marimba, suling, petikan, kalimba, angklung, ukulele) untuk tema, tombol, dan aksi, serta motif empat nada pulang milik Tik-Tik. Dengarkan di Alat, Bunyi klan. Cangkang Sparky juga berkilau seperti kumbang asli saat diputar.'], ['v11.6.1', 'Karakter punya empat reaksi, kepala yang bisa menoleh, pilihan kecepatan gerak, dan tautan panggung tanpa tombol.'], ['v11.6.0', 'Rasa Rumah yang Sedikit Retak: cahaya Senja Hub, Jeda Napas 3 Detik, ekspresi Ragu, Malu, dan Lega, Tik-Tik mengintip di pojok panggung, kebiasaan diam lima karakter, jejak Luka Hub di Menara Inti dan Taman Penyembuh, bank kata tiap karakter dan momen, serta sebelas kalimat Adult baru.'], ['v11.5.2', 'Film Episode 1 berlatar kamar Sparky yang baru, dan delapan bayi Opsi B dipahat ulang.'], ['v11.5.1', 'Bayi delapan klan dipahat ulang sesuai serangganya, dan Menara Inti bisa dibuka dalam 3D di halaman Cerita.'], ['v11.5', 'Halaman Cerita punya sepuluh tempat dan Peta 120 Ruang dengan Pintu Kuning, Pintu Hijau, dan gema.'], ['v11.4.1', 'Musik film Episode 1 menjadi remix lagu asli yang mengikuti suasana tiap adegan, dan slot suara mengenal emosi serta gema.'], ['v11.4', 'Film Episode 1 memakai naskah 3.0: teka-teki baterai dan pisang, ruang makan baru, sendok es krim untuk Tik-Tik, tokoh yang lebih halus, dan 13 slot suara.'], ['v11.3', 'Film Sparky: kamera terpisah untuk layar tegak dan lebar, teks tidak lagi menutupi wajah atau Tik-Tik, dan musik adegan es krim meleleh tidak lagi senyap.'], ['v11.2', 'Dunia D 1/6: Menara Inti Sparky dan Taman Penyembuh Doc-Bot yang tumbuh di tiap fase, portal {5,3,3}, peta 12 Pintu, serta audit Pintu 5 dan 6.'], ['v11.1', 'Enam slot inti (kepala, leher, bahu, sayap, torso, lengan) terpisah di semua 64 karakter dan bisa diekspor per slot.'], ['v11.0', 'Semua halaman Infinite Hub menyatu dalam satu aplikasi dengan tampilan baru.'], ['v10.0', 'Skor asli, semesta partikel, mode imersif, Bengkel, Mode Sutradara, dan Uji Batas.'], ['v9.5.0', 'Bentuk karakter baru untuk semua klan: kepala, sendi, dan jumlah organ disesuaikan dengan gambar konsep.'], ['v9.4.0', 'Sparky dipecah menjadi enam slot acuan.'], ['v9.3.0', 'Tukar part antar-klan.'], ['v9.2.0', 'Ekspor .GLB beserta data soket.'], ['v9.1.0', 'Cahaya, bahan, dan panggung dipoles.'],
    ['v9.0.1 sampai v9.0.4', 'Kanon final, impor .GLB, warna Turbo A dan Pintu 12, serta perbaikan stabilitas.'], ['v9.0', 'Turbo dan Pintu 12.'], ['v8.3 sampai v8.9', 'Sparky B, Doc-Bot, Gearbox, Melody, Pixel, Nova, dan Flora.'], ['v8.2.2', 'Penyatuan versi terpisah.'], ['v7.0', 'Tampilan HP, aura Cahaya Inti, dan stabilitas.']];
  const LINKS = [];

  const VIEW = {
    episode: () => `<div class="prog"><b id="ep-pct">0%</b><div><p id="ep-sum"></p><div class="meter" style="margin-top:8px"><i id="ep-bar"></i></div></div></div>
      <ul class="ep" style="margin-top:18px">${DOORS.map((d, i) => `<li style="--clan:${d.hex}"><span class="ic"><img src="img/i-${IH.ART[i]}-${i === 11 ? 4 : 1}A.webp" alt=""></span><div class="who"><h3>Pintu ${d.door}, ${esc(d.name)}</h3><p>${SUBT[i]}</p></div><div class="steps" role="group" aria-label="Pintu ${d.door}">${STEPS.map(([k, t]) => `<button type="button" data-t="ep-${d.door}-${k}" aria-pressed="false">${t}</button>`).join('')}</div></li>`).join('')}</ul>
      <p class="sub">Centang Tayang setelah pemeriksaan ramah anak selesai. Keputusan menayangkan selalu di tangan Anda.</p>`,
    pintu1: () => `<h2>Sparky dan Es Krim yang Meleleh</h2><p class="sub">Episode 1, 45 detik. Filmnya sudah jadi di Mode Sutradara. Tinggal suara tokohnya.</p><div class="row" style="margin-bottom:24px"><button class="btn pri" type="button" data-film>Buka Mode Sutradara</button></div>
      <h3>Sebelum merekam</h3>${chk(P1.siap)}
      <div id="p1-isi" style="margin-top:28px"><p class="sub">Memuat naskah</p></div>
      <div class="cols" style="margin-top:28px"><div><h3>Setelah suara terpasang</h3>${chk(P1.pasca)}</div><div><h3>Saat mengunggah</h3>${chk(P1.unggah)}</div></div>`,
    uji: () => `<h2>Uji di HP</h2><p id="qa-sum" class="sub"></p>${chk(QA)}<div class="row"><button class="btn pri" type="button" data-report>Salin laporan</button></div>
      <h2 style="margin-top:36px">Masih tertahan</h2><ul class="list">${HOLD.map((h) => `<li><h3>${h[0]}</h3><p>${h[1]}</p></li>`).join('')}</ul>
      <h2 style="margin-top:28px">Rencana lima fase</h2><ul class="plan">${FASE.map((f, i) => `<li><div><h3>${i + 1}. ${f[0]}</h3><p class="sub">${f[1]} Selesai jika: ${f[2].charAt(0).toLowerCase() + f[2].slice(1)}</p></div><select data-s="fase-${i + 1}" aria-label="Status ${f[0]}">${STAT.map((s, j) => `<option value="${j}"${Store.get('fase-' + (i + 1), f[3]) === j ? ' selected' : ''}>${s}</option>`).join('')}</select></li>`).join('')}</ul>`,
    prompt: () => `<h2>Prompt revisi Elder</h2><p class="sub">Unggah lembar konsep asli sebagai acuan, tempel blok gaya, lalu prompt karakternya. Minta hanya panel Elder Opsi A yang dibuat ulang.</p>
      <h3 style="margin-top:22px">Blok gaya bersama</h3><pre>${esc(STYLE)}</pre><div class="row" style="margin:0 0 24px"><button class="btn pri" type="button" data-copy="style">Salin blok gaya</button></div>
      ${PROMPT.map((p, i) => `<details><summary>${p[0]}</summary><div><ul class="keep"><li><b>Pertahankan:</b> ${p[1]}</li><li><b>Ubah:</b> ${p[2]}</li><li><b>Wajib tampak:</b> ${p[3]}</li><li><b>Hapus:</b> ${p[4]}</li></ul><pre>${esc(p[5])}</pre><div class="row" style="margin-top:0"><button class="btn pri" type="button" data-copy="${i}">Salin gaya dan prompt</button></div></div></details>`).join('')}
      <h3 style="margin-top:28px">Sebelum menyetujui gambar</h3>${chk(PCHK)}`,
    riwayat: () => `<h2>Riwayat versi</h2><ul class="list">${VERS.map((v) => `<li><h3>${v[0]}</h3><p>${v[1]}</p></li>`).join('')}</ul>${IH.ARTIFACT ? `<h2 style="margin-top:28px">Dokumen</h2><ul class="links">${LINKS.map((l) => `<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a></li>`).join('')}</ul>` : ''}`
  };
  function buildProduksi() {
    pro.innerHTML = `<div class="in head"><h1>Produksi</h1><p class="sub" id="pro-status" role="status"></p></div><div class="tabs"><div class="in" role="tablist" aria-label="Bagian produksi">${TABS.map(([k, t]) => `<button type="button" role="tab" id="tab-${k}" data-tab="${k}" aria-controls="pro-body">${t}</button>`).join('')}</div></div><div class="in sec foot" id="pro-body" role="tabpanel"></div>`;
    pro.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      const d = t.dataset;
      if (d.tab) { history.replaceState(null, '', '#produksi-' + d.tab); setTab(d.tab); }
      else if (d.t) Store.set(d.t, Store.get(d.t) ? 0 : 1);
      else if ('film' in d) IH.film();
      else if ('report' in d) copyTextSafe(report(), 'Laporan disalin.');
      else if (d.copy) copyTextSafe(d.copy === 'style' ? STYLE : STYLE + '\n\n' + PROMPT[+d.copy][5], 'Prompt disalin.');
    });
    pro.querySelector('[role=tablist]').addEventListener('keydown', (e) => {
      const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return;
      const i = (TABS.findIndex((x) => x[0] === tab) + n + TABS.length) % TABS.length; $('tab-' + TABS[i][0]).click(); $('tab-' + TABS[i][0]).focus();
    });
    pro.addEventListener('change', (e) => { const d = e.target.dataset; if (d.k) Store.set(d.k, e.target.checked ? 1 : 0); else if (d.s) Store.set(d.s, +e.target.value); });
    Store.onChange(sync); Store.start();
  }
  function setTab(k) {
    tab = TABS.some((t) => t[0] === k) ? k : 'episode';
    $('pro-body').innerHTML = VIEW[tab](); if (tab === 'pintu1') fillScript(); $('pro-body').setAttribute('aria-labelledby', 'tab-' + tab);
    TABS.forEach(([x]) => { const b = $('tab-' + x); b.setAttribute('aria-selected', String(x === tab)); b.tabIndex = x === tab ? 0 : -1; });
    const b = $('tab-' + tab); b.parentNode.scrollTo({ left: b.offsetLeft - 24, behavior: reduce() ? 'auto' : 'smooth' });
    const top = pro.querySelector('.head').offsetHeight; if (pro.scrollTop > top) pro.scrollTop = top;
    sync();
  }
  // Perbarui di tempat, tanpa membangun ulang daftar yang sedang dipakai
  function sync() {
    $('pro-status').textContent = Store.status();
    pro.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(!!Store.get(b.dataset.t))));
    pro.querySelectorAll('[data-k]').forEach((b) => { b.checked = !!Store.get(b.dataset.k); });
    pro.querySelectorAll('select[data-s]').forEach((b) => { if (b !== document.activeElement) b.value = String(Store.get(b.dataset.s, FASE[+b.dataset.s.slice(5) - 1][3])); });
    if ($('ep-pct')) {
      let n = 0, live = 0; DOORS.forEach((d) => { STEPS.forEach(([k]) => { if (Store.get(`ep-${d.door}-${k}`)) n++; }); if (Store.get(`ep-${d.door}-tayang`)) live++; });
      $('ep-pct').textContent = Math.round(n / 60 * 100) + '%'; $('ep-bar').style.width = n / 60 * 100 + '%'; $('ep-sum').textContent = `${n} dari 60 langkah selesai, ${live} dari 12 episode tayang`;
    }
    if ($('qa-sum')) $('qa-sum').textContent = `${QA.filter((q) => Store.get(q[0])).length} dari ${QA.length} butir lulus`;
  }
  const report = () => ['Status Infinite Hub, ' + new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 'Aplikasi: v' + IH.VERSION, '', 'Uji HP:', ...QA.map((q) => (Store.get(q[0]) ? '[x] ' : '[ ] ') + q[1]), '', 'Fase:', ...FASE.map((f, i) => `${i + 1}. ${f[0]}: ${STAT[Store.get('fase-' + (i + 1), f[3])]}`), '', 'Tertahan:', ...HOLD.map((h) => '- ' + h[0])].join('\n');

  // ================= Aset =================
  const ast = $('v-aset');
  function auditView() {
    const A = IH.dunia.audit, sum = (f) => A.reduce((n, c) => n + f(c), 0), num = (x) => String(x).replace('.', ','), ORG = { HD: 'kepala', NK: 'leher', SH: 'bahu', WG: 'sayap', TR: 'torso', lengan: 'lengan', kaki: 'kaki' };
    const parts = sum((c) => c.parts.length), mapped = sum((c) => c.sock.length), budget = sum((c) => c.budget);
    const row = (c) => {
      const far = {}; c.parts.forEach((p) => { if (p[4] !== null) far[p[1]] = Math.max(far[p[1]] || 0, p[4]); });
      const top = Object.entries(far).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${ORG[k]} ${num(v.toFixed(2))}`).join(', '), empty = c.sock.filter((s) => !s[1]).map((s) => s[0]), fresh = c.ph ? c.parts.filter((p) => !p[6]) : [], extra = c.parts.filter((p) => p[4] === null).length;
      return `<li><h3>${esc(nameOf(c.door - 1, c.ph, c.v))}</h3><p>${c.parts.length} part, ${c.sock.length} dari ${c.budget} soket terpetakan. Selisih pivot terbesar: ${top}.${empty.length ? ` Soket tanpa bentuk: ${empty.join(', ')}.` : ''}${fresh.length ? ` Tidak ada di fase Baby: ${fresh.map((p) => p[0].split('-')[4]).join(', ')}.` : ''}${extra ? ` ${extra} part tidak punya pasangan di Sparky.` : ''}</p></li>`;
    };
    return `<p class="sub">Enam belas karakter Pixel dan Nova, diperiksa dari hasil ekspor simulator dan dibandingkan dengan Sparky.</p>
      <ul class="res"><li><span>Nama part sesuai pola</span><b>${parts} dari ${parts}</b></li><li><span>Pasangan LOD0_CLAY dan LOD1_HERO</span><b>${parts} dari ${parts}</b></li><li><span>Soket terpetakan</span><b>${mapped} dari ${budget}</b></li><li><span>Status aset</span><b>Semua masih draf</b></li></ul>
      <details><summary>Rincian per karakter</summary><div><p class="sub">Selisih pivot memakai satuan model. Tinggi karakter antara ${num(Math.min(...A.map((c) => c.h)))} dan ${num(Math.max(...A.map((c) => c.h)))} satuan.</p><ul class="list">${A.map(row).join('')}</ul></div></details>
      <div class="row"><button class="btn" id="as-audit" type="button">Unduh daftar selisih dan cadangan</button></div>`;
  }
  function buildAset() {
    const N = Object.fromEntries(CLAN.map((c, i) => [c.k, DOORS[i].name])), S = { HD: 'Kepala', NK: 'Leher', SH: 'Bahu', WG: 'Sayap', TR: 'Torso', LM: 'Lengan atau kaki' };
    const opt = (a, f) => a.map((v) => `<option value="${v}">${f ? f(v) : v}</option>`).join('');
    const F = [['clan', 'Klan', opt(CLAN.map((c) => c.k), (v) => N[v])], ['gen', 'Fase', opt(['G1', 'G2', 'G3', 'G4'], (v) => PH[v[1] - 1])], ['sex', 'Opsi', opt(['M', 'F'], (v) => (v === 'M' ? 'Opsi A (M)' : 'Opsi B (F)'))], ['slot', 'Slot', opt(Object.keys(S), (v) => S[v])], ['no', 'Nomor', opt(Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0')))], ['conn', 'Konektor', ''], ['lod', 'Tingkat detail', opt(Check.LODS)]];
    ast.innerHTML = `<div class="in head"><h1>Aset 3D</h1><p class="sub">Periksa berkas .glb dan pasangan .sidecar.json sebelum masuk ke pipeline. Semua diperiksa di perangkat Anda, tidak ada yang diunggah.</p></div>
      <div class="in"><input class="sr" type="file" id="as-files" multiple><label class="drop" for="as-files" id="as-drop"><b>Pilih berkas</b><span>Satu .zip dari menu Ekspor, atau semua .glb dan .sidecar.json sekaligus</span></label>
      <div class="row"><button class="btn" id="as-demo" type="button">Coba dengan contoh</button><button class="btn pri" id="as-dl" type="button" hidden>Unduh manifest_sync.json</button></div><p id="as-sum" role="status" style="margin:16px 0;font-weight:700"></p><div id="as-out"></div></div>
      <section class="sec in"><h2>Tablet Hub</h2><p class="sub">Semua fungsi dari semua balai dalam satu layar ikon. Ketuk satu untuk melihat cara kerjanya dan tempat lain yang memakainya.</p><div class="row"><a class="btn pri" href="balai/tablet/index.html">Buka Tablet Hub</a></div></section>
      <section class="sec in"><h2>Katalog benda</h2><p class="sub">Kursi, lampu, kulkas, dan perabot lain milik semua balai, bisa diputar dalam 3D lengkap dengan ukuran dan bahannya.</p><div class="row"><a class="btn pri" href="balai/katalog-aset/index.html">Buka Katalog Aset</a><a class="btn" href="balai/ruang-makan/index.html">Lihat terpasang di Ruang Makan</a></div></section>
      <section class="sec in"><h2>Audit Pintu 5 dan 6</h2>${auditView()}</section>
      <section class="sec in"><h2>Portal Dunia D 1/6</h2><p class="sub">Klan lain masuk lewat Sparky. Angka menunjukkan berapa dari 8 kombinasi fase dan opsi yang lolos tukar part.</p>
      <ul class="res">${CLAN.map((c, k) => (DOORS[k].id === 'sparky' ? '' : `<li><b>${DOORS[k].name}</b><span class="un">${Object.entries(IH.dunia.entry(0, k)).map(([s, t]) => `${{ SH: 'bahu', WG: 'sayap', LM: 'lengan' }[s]} ${[...t].filter((x) => x === '1').length}`).join(', ')}</span></li>`)).join('')}</ul>
      <p class="sub" style="margin-top:12px">Sisanya hampir selalu karena fase itu belum punya part yang terpisah. Hanya satu yang ditolak karena menembus tubuh: sayap Flora di Adult Opsi A.</p><div class="row"><button class="btn" id="as-portal" type="button">Unduh manifest portal</button></div></section>
      <section class="sec in"><h2>Buat sidecar</h2><p class="sub">Simpan di folder yang sama dengan berkas .glb yang namanya sama.</p><div class="form" id="as-form">${F.map((f) => `<label>${f[1]}<select id="s-${f[0]}">${f[2]}</select></label>`).join('')}</div><code id="as-name"></code><div class="row"><button class="btn pri" id="as-save" type="button">Unduh sidecar</button></div></section>
      <section class="sec in foot"><h2>Yang diperiksa</h2><p class="sub">Pasangan nama berkas, kolom wajib, kecocokan kode dengan katalog, konektor per slot, segel D-DORM, pasangan LOD0_CLAY dan LOD1_HERO, serta keutuhan berkas .glb. Bentuk, posisi pivot, dan tabrakan part tetap perlu dilihat langsung di panggung.</p></section>`;
    let last = null, turn = 0;
    const save = (name, data) => IH.save(name, JSON.stringify(data, null, 2), 'application/json');
    const check = async (files, demo) => {
      const me = ++turn; $('as-sum').textContent = `Memeriksa ${files.length} berkas`; $('as-out').innerHTML = ''; $('as-dl').hidden = true; last = null;
      let r; try { r = await Check.run(await Check.expand(files)); } catch (e) { if (me === turn) $('as-sum').textContent = 'Berkas gagal dibaca. Coba pilih ulang.'; return; }
      if (me !== turn) return;
      const ok = r.list.filter((x) => x.status === 'PASS').length;
      $('as-sum').textContent = (demo ? 'Contoh: ' : '') + (r.list.length ? `${ok} dari ${r.list.length} aset lolos` : 'Tidak ada berkas .glb atau .sidecar.json yang dipilih');
      $('as-out').innerHTML = r.list.map((x) => `<article class="item"><header><span class="tag${x.status === 'PASS' ? '">Lolos' : ' bad">Gagal'}</span><h3>${esc(x.sidecar || x.glb)}</h3></header><ul>${x.errors.map((e) => `<li>${esc(e)}</li>`).join('')}${x.notes.map((e) => `<li class="un">${esc(e)}</li>`).join('')}</ul></article>`).join('')
        + (r.dup.length ? `<p class="sub">Nama .glb ganda, hanya yang pertama diperiksa: ${esc(r.dup.join(', '))}</p>` : '') + (r.other.length ? `<p class="sub">Dilewati: ${esc(r.other.join(', '))}</p>` : '');
      if (r.list.length) { last = Check.manifest(r.list); $('as-dl').hidden = !!demo; }
    };
    $('as-files').addEventListener('change', (e) => { const f = [...e.target.files]; e.target.value = ''; if (f.length) check(f); });
    ['dragover', 'dragleave', 'drop'].forEach((t) => $('as-drop').addEventListener(t, (e) => { e.preventDefault(); $('as-drop').classList.toggle('on', t === 'dragover'); if (t === 'drop' && e.dataTransfer.files.length) check([...e.dataTransfer.files]); }));
    $('as-audit').addEventListener('click', () => save('IH-AUDIT_P05-P06.json', IH.dunia.auditManifest()));
    $('as-portal').addEventListener('click', () => save('IH-D1_portal_manifest.json', IH.dunia.portalManifest(CLAN.map((c) => c.k))));
    $('as-dl').addEventListener('click', () => last && save('manifest_sync.json', last));
    $('as-demo').addEventListener('click', () => {
      const f = (n, d) => new File([d], n), o = { clan: 'SPK', gen: 'G3', sex: 'M', slot: 'WG', no: '01', conn: 'X-AXLE' }, fs = [];
      Check.LODS.forEach((lod) => { const s = Check.make({ ...o, lod }), n = s.asset_id + '_' + lod; fs.push(f(n + '.sidecar.json', JSON.stringify(s)), f(n + '.glb', Check.sampleGlb(s.asset_id))); });
      const bad = Check.make({ clan: 'PXL', gen: 'G2', sex: 'F', slot: 'NK', no: '01', conn: 'H-HEX', lod: 'LOD0_CLAY' }); fs.push(f(bad.asset_id + '_LOD0_CLAY.sidecar.json', JSON.stringify(bad)));
      check(fs, true);
    });
    const conns = () => { $('s-conn').innerHTML = opt(ALLOW[$('s-slot').value]); };
    const now = () => Check.make(Object.fromEntries(F.map((f) => [f[0], $('s-' + f[0]).value]))), file = (s) => `${s.asset_id}_${s.lod_mode}.sidecar.json`;
    const name = () => { $('as-name').textContent = file(now()); };
    $('as-form').addEventListener('change', (e) => { if (e.target.id === 's-slot') conns(); name(); });
    $('as-save').addEventListener('click', () => { const s = now(); save(file(s), s); });
    conns(); name();
  }

  // ================= Pintu masuk halaman =================
  const built = {};
  IH.page = (v, sub) => {
    const first = !built[v]; built[v] = true;
    // Opsi dan klan mengikuti pilihan terakhir di panggung atau di halaman balai
    const j = SEMESTA.baca(), ganti = j.v !== variant, pindah = j.p < 8 && j.p !== story; variant = j.v;
    if (v === 'karakter') {
      if (first) buildKarakter(); else if (ganti) paintFigs();
      const m = /^ih-([a-z]{3})-g([1-4])-([mf])$/.exec(sub), i = m ? CLAN.findIndex((c) => c.k.toLowerCase() === m[1]) : -1;
      if (i >= 0) card(i, +m[2] - 1, m[3] === 'm' ? 'A' : 'B');
    } else if (v === 'cerita') {
      const i = DOORS.findIndex((d, k) => k < 8 && d.id === sub);
      if (first || i >= 0 || ganti || pindah) { buildCerita(i >= 0 ? i : pindah ? j.p : story); if (i >= 0) SEMESTA.simpan({ p: i }); }
      const r = /^rumah-([a-z]+)(-3d)?$/.exec(sub || ''); if (r) IH.cerita.rumahKe(r[1], !!r[2]);
    } else if (v === 'produksi') { if (first) buildProduksi(); if (first || sub) setTab(sub || tab); }
    else if (v === 'aset' && first) buildAset();
  };
  IH.start();
})();
