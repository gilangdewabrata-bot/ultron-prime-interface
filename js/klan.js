// ---- BUNYI KLAN v11.7: satu alat musik akustik untuk tiap klan, dan motif empat nada "pulang" milik Tik-Tik
// Arah A: "tiap klan punya satu bunyi akustik; suara elektronik hanya untuk sihir".
// Nadanya sama dengan leitmotif klan di audio/motif, jadi temanya tetap dikenali. Yang baru adalah alat musiknya.
// Semua bunyi dihitung di HP (tanpa unduhan), lalu disimpan sebagai potongan pendek. Film Episode 1 tidak memakai berkas ini.
(function () {
  'use strict';
  const IH = window.IH;
  if (!IH || !IH.ui || !IH.score) return;
  const { el, btn } = IH.ui;
  const RATE = 32000, STEP = 4, MAX_BUF = 44;      // potongan 32 kHz mono, satu potongan tiap 4 semiton
  const TAU = Math.PI * 2;
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  // =========================================================================
  // ALAT MUSIK: tiap fungsi mengisi satu potongan bunyi (Float32Array) untuk satu nada
  // =========================================================================
  function noise(seed) { let s = seed || 4321; return () => { s = (s * 16807) % 2147483647; return s / 1073741823.5 - 1; }; }
  // Benda dipukul: jumlah getaran yang mereda. modes = [kelipatan nada, kuat, lama mereda (detik)]
  function strike(out, f, modes, at, level, attack) {
    const i0 = Math.round((at || 0) * RATE), atk = Math.max(1, Math.round((attack || 0.001) * RATE));
    modes.forEach(([ratio, amp, t60]) => {
      const w = TAU * f * ratio / RATE;
      if (w > 2.7) return;                          // di atas batas potongan
      const c = 2 * Math.cos(w), d = Math.pow(0.001, 1 / (t60 * RATE));
      let y1 = 0, y2 = -Math.sin(w), e = amp * (level || 1);
      for (let i = i0; i < out.length && e > 1e-5; i++) {
        const y = c * y1 - y2; y2 = y1; y1 = y;
        const k = i - i0;
        out[i] += y * e * (k < atk ? k / atk : 1);
        e *= d;
      }
    });
  }
  // Ketukan pendek (pemukul, kuku, bambu beradu): derau yang disaring
  function knock(out, at, len, bright, level, seed) {
    const r = noise(seed), i0 = Math.round(at * RATE), n = Math.round(len * RATE);
    let lp = 0;
    for (let i = 0; i < n && i0 + i < out.length; i++) { lp += (r() - lp) * bright; out[i0 + i] += lp * level * Math.pow(1 - i / n, 2); }
  }
  // Senar dipetik (Karplus-Strong). soft = kelembutan petikan, t60 = lama berdering
  function string(out, f, t60, soft, at, level, seed) {
    const d = RATE / f - 0.5, N = Math.floor(d - 0.1), fr = d - N, ap = (1 - fr) / (1 + fr);
    const line = new Float32Array(N), r = noise(seed), g = Math.pow(0.001, 1 / (f * t60));
    let lp = 0, mean = 0;
    for (let i = 0; i < N; i++) { lp += (r() - lp) * soft; line[i] = lp; mean += lp; }
    mean /= N;
    const pick = Math.max(1, Math.round(N * 0.18)), ex = line.map((v, i) => v - mean - (i >= pick ? line[i - pick] - mean : 0) * 0.9);
    line.set(ex);
    let p = 0, last = 0, x1 = 0, y1 = 0;
    const i0 = Math.round((at || 0) * RATE);
    for (let i = i0; i < out.length; i++) {
      const v = line[p], avg = (v + last) * 0.5; last = v;
      const y = ap * avg + x1 - ap * y1; x1 = avg; y1 = y;       // penala pecahan
      line[p] = y * g; out[i] += v * level;
      if (++p >= N) p = 0;
    }
  }
  const INST = {
    // Sparky: bonang mungil. Logam hangat, dengan pukulan kecil yang terburu-buru sebelum nada utama
    bonang: { len: 1.15, make(o, f) {
      const m = [[1, 1, 0.9], [1.006, 0.5, 0.8], [1.52, 0.42, 0.42], [2.01, 0.6, 0.55], [2.74, 0.46, 0.34], [3.76, 0.32, 0.2], [5.1, 0.18, 0.11]];
      strike(o, f, m, 0, 0.34, 0.002); strike(o, f, m, 0.072, 1, 0.002); knock(o, 0.072, 0.012, 0.35, 0.3, 91);
    } },
    // Doc-Bot: lonceng kaca. Bening, masuknya lembut, hilangnya pelan
    kaca: { len: 2.1, make(o, f) { strike(o, f, [[1, 1, 2.1], [1.0025, 0.5, 1.9], [2.32, 0.5, 1.4], [4.25, 0.34, 0.9], [6.63, 0.16, 0.5]], 0, 1, 0.007); } },
    // Gearbox: marimba kayu
    marimba: { len: 1.0, make(o, f) { strike(o, f, [[1, 1, 0.5], [3.93, 0.55, 0.13], [9.4, 0.22, 0.045]], 0, 1, 0.0015); knock(o, 0, 0.022, 0.14, 1.5, 17); } },
    // Melody: suling bambu. Satu-satunya yang ditiup, jadi nadanya mengalun
    suling: { len: 1.35, wind: true, make(o, f) {
      const r = noise(77), n = o.length, bw = 0.985, w = TAU * f / RATE, c = 2 * bw * Math.cos(w); let ph = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < n; i++) {
        const t = i / RATE, vib = Math.min(1, Math.max(0, (t - 0.28) / 0.35));
        ph += w * (1 + 0.0065 * vib * Math.sin(TAU * 5.1 * t) - 0.022 * Math.exp(-t * 34));
        const a = Math.min(1, t / 0.055) * (t > 0.95 ? Math.max(0, 1 - (t - 0.95) / 0.38) : 1);
        const b = r() + c * b1 - bw * bw * b2; b2 = b1; b1 = b;    // napas di sekitar nada
        o[i] = a * ((Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.4) + 0.13 * Math.sin(3 * ph) + 0.04 * Math.sin(4 * ph)) * (1 + 0.07 * vib * Math.sin(TAU * 5.1 * t)) + b * 0.016 + r() * 0.018 * (1 + 4 * Math.exp(-t * 40)));
      }
    } },
    // Pixel: petikan kecil. Pendek dan jinjit, seperti orang mengendap-endap
    petik: { len: 0.5, make(o, f) { string(o, f, 0.42, 0.34, 0, 1, 5); } },
    // Nova: kalimba. Lidah logam di kotak kayu, bulat dan sendiri
    kalimba: { len: 1.7, make(o, f) { strike(o, f, [[1, 1, 1.5], [2.0, 0.3, 0.9], [3.0, 0.08, 0.5], [5.42, 0.42, 0.22], [8.7, 0.2, 0.09]], 0, 1, 0.0012); knock(o, 0, 0.018, 0.08, 1.8, 31); } },
    // Flora: angklung. Bambu digoyang, dua tabung berjarak satu oktaf
    angklung: { len: 0.95, make(o, f) {
      const hit = [1, 0.62, 0.9, 0.55, 0.82, 0.5, 0.62, 0.36, 0.3, 0.16];
      hit.forEach((v, i) => { const at = Math.round((i * 0.068 + (i % 3) * 0.004) * f) / f; strike(o, f, [[1, 1, 0.2], [2, 0.85, 0.15], [4.9, 0.25, 0.03]], at, v, 0.002); knock(o, at, 0.01, 0.5, 0.5 * v, 41 + i); });
    } },
    // Turbo: ukulele. Digenjreng cepat turun-naik
    ukulele: { len: 1.1, make(o, f) { string(o, f, 0.95, 0.4, 0, 0.8, 7); string(o, f * 1.4983, 0.7, 0.4, 0.016, 0.42, 8); string(o, f * 2, 0.6, 0.45, 0.032, 0.42, 9); string(o, f * 2, 0.45, 0.5, 0.15, 0.3, 10); string(o, f, 0.8, 0.5, 0.17, 0.42, 11); } },
    // Tik-Tik: kotak musik kecil, gigi logam yang mungil
    kotak: { len: 1.5, make(o, f) { strike(o, f, [[1, 1, 1.35], [1.003, 0.3, 1.1], [2.0, 0.07, 0.6], [6.27, 0.2, 0.12]], 0, 1, 0.001); knock(o, 0, 0.004, 0.8, 0.25, 53); } },
    // Konektor robot: "klik" penjepit dan "dok" saat part mendarat di slotnya
    klik: { len: 0.14, make(o, f) { strike(o, f, [[1, 0.8, 0.05], [2.4, 1, 0.035], [5.3, 0.6, 0.02]], 0, 1, 0.0005); knock(o, 0.028, 0.008, 0.6, 0.9, 71); } },
    dok: { len: 0.7, make(o, f) { strike(o, f, [[1, 1, 0.42], [1.5, 0.5, 0.3], [2.6, 0.4, 0.16], [4.4, 0.25, 0.07]], 0, 1, 0.002); knock(o, 0, 0.05, 0.12, 1.6, 23); knock(o, 0.09, 0.012, 0.5, 0.5, 24); } },
    // Langkah Tik-Tik: "tik" kayu, tanpa nada
    tik: { len: 0.09, make(o, f) { strike(o, f, [[1, 1, 0.045], [2.7, 0.5, 0.02]], 0, 1, 0.0006); knock(o, 0, 0.004, 0.7, 0.5, 61); } }
  };
  function render(name, midi) {
    const d = INST[name], o = new Float32Array(Math.ceil(d.len * RATE));
    d.make(o, hz(midi));
    // ruangan kecil: tiga pantulan awal, supaya terdengar di dalam rumah
    const dry = o.slice();
    [[0.019, 0.15], [0.031, 0.1], [0.047, 0.07]].forEach(([s, g]) => { const k = Math.round(s * RATE); for (let i = k; i < o.length; i++) o[i] += dry[i - k] * g; });
    // samakan kerasnya antar alat musik
    let sum = 0; const n = Math.min(o.length, Math.round(0.16 * RATE)), tail = Math.round(0.03 * RATE);
    for (let i = 0; i < n; i++) sum += o[i] * o[i];
    const low = Math.min(1.6, Math.max(1, Math.sqrt(620 / hz(midi))));            // nada rendah dikuatkan sedikit untuk speaker HP
    const g = 0.3 * low / (Math.sqrt(sum / n) || 1);
    for (let i = 0; i < o.length; i++) o[i] = 0.92 * Math.tanh(o[i] * g) * Math.min(1, (o.length - i) / tail);   // puncak dibulatkan, tidak pernah pecah
    return o;
  }

  // ---------- simpanan potongan ----------
  const bufs = new Map();
  const anchor = (m) => Math.round(m / STEP) * STEP;
  function buf(name, midi) {
    const k = name + anchor(midi);
    let b = bufs.get(k);
    if (b) { bufs.delete(k); bufs.set(k, b); return b; }
    const x = render(name, anchor(midi));
    b = IH.score.ctx.createBuffer(1, x.length, RATE); b.getChannelData(0).set(x);
    bufs.set(k, b);
    while (bufs.size > MAX_BUF) bufs.delete(bufs.keys().next().value);
    return b;
  }

  // =========================================================================
  // MOTIF: [langkah seperdelapan, nada, panjang]. Nada diambil dari leitmotif klan yang sudah ada
  // =========================================================================
  const KLAN = {
    sparky: { inst: 'bonang', bpm: 76, name: 'Sparky', alat: 'Bonang mungil', rasa: 'Hangat, terburu-buru', n: [[0, 64], [1, 67], [3, 72], [4, 69], [6, 76]] },
    docbot: { inst: 'kaca', bpm: 64, name: 'Doc-Bot', alat: 'Lonceng kaca', rasa: 'Bening, hati-hati', n: [[0, 72], [2, 76], [4, 79], [6, 76]] },
    gearbox: { inst: 'marimba', bpm: 72, name: 'Gearbox', alat: 'Marimba kayu', rasa: 'Kokoh dan sabar', n: [[0, 60], [2, 67], [4, 62], [6, 69]] },
    melody: { inst: 'suling', bpm: 68, name: 'Melody', alat: 'Suling bambu', rasa: 'Ditiup, mengalun', n: [[0, 72, 1.9], [2, 76, 1.9], [4, 79, 1], [5, 84, 3]] },
    pixel: { inst: 'petik', bpm: 78, name: 'Pixel', alat: 'Petikan kecil', rasa: 'Pendek, berjinjit', n: [[0, 72], [1, 74], [2.5, 76], [4, 69], [6, 72]] },
    nova: { inst: 'kalimba', bpm: 60, name: 'Nova', alat: 'Kalimba', rasa: 'Bulat, banyak ruang', n: [[0, 69], [3, 64], [4, 76]] },
    flora: { inst: 'angklung', bpm: 66, name: 'Flora', alat: 'Angklung', rasa: 'Bergetar seperti daun', n: [[0, 62], [2, 67], [4, 69], [6, 74]] },
    turbo: { inst: 'ukulele', bpm: 80, name: 'Turbo', alat: 'Ukulele', rasa: 'Cepat dan ringan', n: [[0, 72], [1, 76], [3, 74], [4, 67], [5, 72], [7, 76]] }
  };
  const SET = { duet9: ['sparky', 'docbot'], duet10: ['gearbox', 'melody'], duet11: ['pixel', 'turbo'], megababy: ['sparky', 'docbot', 'gearbox', 'turbo'] };
  const PHASE_TEMPO = [1.12, 1.04, 1, 0.84];                       // Baby lebih lincah, Elder lebih tenang
  // Motif "pulang": saat mengintip, nada terakhir menggantung. Saat masuk ke lubangnya, nada terakhir sampai di rumah
  const PULANG = { gantung: [88, 93, 91, 86], sampai: [88, 93, 91, 84], beat: 0.44 };

  const S = { on: store.get('ih-klan', 'nyala') !== 'mati', group: null, groupAt: -9, tik: null, lastTap: null, lastTapAt: -9, door: null, job: 0, duckT: 0, log: [] };
  const PC = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  // Motif ditulis dalam C mayor pentatonik. Geser utuh ke nada dasar musik yang sedang main, supaya bentuk lagunya tetap
  // Oktafnya dipilih supaya tiap alat musik tetap di wilayah yang jelas terdengar dari speaker HP
  function shift(notes, mid) {
    const c = IH.score.enabled && IH.score.current, key = c && c.key ? String(c.key).split(' ') : null;
    if (!key || PC[key[0]] === undefined) return 0;
    const s = (PC[key[0]] + (key[1] === 'minor' ? 3 : 0)) % 12, mean = notes.reduce((a, m) => a + m, 0) / notes.length;
    return Math.abs(mean + s - mid) <= Math.abs(mean + s - 12 - mid) ? s : s - 12;
  }
  const musicOn = () => !!(IH.score.enabled && IH.score.current);
  const doorId = () => DOORS[currentDoorIdx].id;
  const cast = (id) => Array.isArray(id) ? id : SET[id] || [KLAN[id] ? id : 'sparky'];
  const now = () => IH.score.ctx.currentTime;

  function group(level) {
    const g = IH.score.ctx.createGain(); g.gain.value = level; g.connect(IH.score.nodes.motifIn);
    return { g, src: [], end: 0 };
  }
  function hush(G, fade) {
    if (!G) return;
    const t = now(), f = fade || 0.08;
    try { G.g.gain.cancelScheduledValues(t); G.g.gain.setValueAtTime(G.g.gain.value, t); G.g.gain.linearRampToValueAtTime(0, t + f); } catch (e) {}
    G.src.forEach((s) => { try { s.stop(t + f + 0.02); } catch (e) {} });
  }
  function note(G, inst, midi, at, level, len) {
    const ctx = IH.score.ctx, b = buf(inst, midi), src = ctx.createBufferSource(), g = ctx.createGain();
    const rate = Math.pow(2, (midi - anchor(midi)) / 12), dur = b.duration / rate;
    src.buffer = b; src.playbackRate.value = rate; g.gain.value = level;
    let stop = at + dur;
    if (len && INST[inst].wind && len < dur) { g.gain.setValueAtTime(level, at + len); g.gain.linearRampToValueAtTime(0, at + len + 0.09); stop = at + len + 0.1; }
    src.connect(g); g.connect(G.g); src.start(at); src.stop(stop);
    G.src.push(src); G.end = Math.max(G.end, stop);
    S.log.push({ inst, midi, at: +at.toFixed(3) }); if (S.log.length > 60) S.log.shift();
  }
  // Hitung potongan satu per satu di sela gambar, supaya panggung tidak tersendat
  function prepare(list, done) {
    const job = ++S.job, need = [];
    list.forEach(([i, m]) => { const k = i + anchor(m); if (!bufs.has(k) && !need.some((x) => x[0] + anchor(x[1]) === k)) need.push([i, m]); });
    const next = () => { if (job !== S.job) return; const x = need.shift(); if (!x) { done(); return; } buf(x[0], x[1]); setTimeout(next, 0); };
    next();
  }

  // ---------- tema klan satu birama ----------
  function plan(id, phase) {
    const who = cast(id), geser = (k) => shift(k.n.map((x) => x[1]), 71), tempo = PHASE_TEMPO[phase === undefined ? 2 : phase] || 1, out = [];
    if (who.length === 1) {
      const k = KLAN[who[0]], e = 30 / (k.bpm * tempo), sh = geser(k);
      k.n.forEach(([s, m, l]) => out.push([k.inst, m + sh, s * e, 1, (l || 0) * e]));
    } else if (who.length === 2) {                                  // duet: bersahutan, lalu bertemu
      const a = KLAN[who[0]], b = KLAN[who[1]], e = 30 / ((a.bpm + b.bpm) / 2 * tempo), sa = geser(a), sb = geser(b);
      a.n.filter((x) => x[0] < 4).forEach(([s, m, l]) => out.push([a.inst, m + sa, s * e, 1, (l || 0) * e]));
      b.n.filter((x) => x[0] < 4).forEach(([s, m, l]) => out.push([b.inst, m + sb, (4 + s) * e, 1, (l || 0) * e]));
      const sh = shift([72, 76], 72); out.push([a.inst, 72 + sh, 8 * e, 0.8, 0], [b.inst, 76 + sh, 8 * e, 0.8, 3 * e]);
    } else {                                                        // Pintu 12: empat klan masuk satu per satu menjadi satu akor
      const sh = shift([60, 67, 72, 76], 69);
      [60, 67, 72, 76].forEach((m, i) => { const k = KLAN[who[[2, 0, 3, 1][i]]]; out.push([k.inst, m + sh, i * 0.42, 0.9, 0], [k.inst, m + sh, 2.0, 0.6, 0]); });
    }
    return out;
  }
  function tema(id, opts) {
    opts = opts || {};
    if (!IH.score.ensure()) return false;
    const notes = plan(id, opts.phase), born = now();
    // ketukan tombol yang baru saja berbunyi memberi jalan
    if (S.lastTap && born - S.lastTapAt < 0.7) { hush(S.lastTap, 0.06); S.lastTap = null; }
    hush(S.group); S.group = null; S.groupAt = born;
    prepare(notes, () => {
      const loud = musicOn(), G = S.group = group(loud ? 0.62 : 0.4), t = now() + 0.06;
      S.groupAt = t;
      notes.forEach(([i, m, at, lv, len]) => note(G, i, m, t + at, lv, len));
      if (loud) { IH.score.duck('klan', -5, false); clearTimeout(S.duckT); S.duckT = setTimeout(() => IH.score.duck('klan', 0), (G.end - t) * 1000 - 300); }
    });
    return true;
  }
  function stop() {
    S.job++;
    if (!IH.score.ctx) return;
    hush(S.group); hush(S.tik); hush(S.lastTap); S.group = S.tik = S.lastTap = null; S.groupAt = -9;
    if (S.duckT) { clearTimeout(S.duckT); S.duckT = 0; IH.score.duck('klan', 0); }
  }

  // ---------- ketukan tombol dan aksi: memakai alat musik klan yang sedang tampil ----------
  // Metamorfosis tetap memakai bunyi elektronik lama, karena itu momen sihir
  function tap(midis, at, len) {
    if (!S.on || IH.directorActive || isEvolving || !IH.score.ctx) return false;
    if (at - S.groupAt < 0.35 && S.groupAt > 0) return true;        // tema klan baru mulai: cukup satu bunyi
    const who = cast(doorId()), G = group(0.34 / Math.sqrt(midis.length));
    const roll = midis.length > 1 ? 0.075 : 0;
    midis.forEach((m, i) => { const k = KLAN[who[i % who.length]]; note(G, k.inst, m, at + i * roll, 1, INST[k.inst].wind ? Math.max(0.3, len * 1.6) : 0); });
    S.lastTap = G; S.lastTapAt = at;
    return true;
  }

  // ---------- satu ketukan untuk Belajar serempak (js/serempak.js) ----------
  function ketuk(id, midi, level) {
    if (!S.on || !IH.score.ctx || !KLAN[id] || !bufs.has(KLAN[id].inst + anchor(midi))) return false;   // belum dihitung: lewati, jangan tersendat
    const G = group(level), t = now() + 0.02;
    note(G, KLAN[id].inst, midi, t, 1, 0.5);
    return true;
  }
  const siapkan = (list, done) => prepare(list.map(([id, m]) => [KLAN[id].inst, m]), done || (() => {}));

  // ---------- bunyi mekanis untuk Bongkar pasang (js/bongkar.js) ----------
  function mesin(inst, midi, level) {
    if (!S.on || !IH.score.ctx || !INST[inst]) return false;
    note(group(level), inst, midi, now() + 0.01, 1); return true;
  }

  // ---------- Tik-Tik ----------
  function tiktik(what) {
    if (what === 'berhenti') { if (S.tik && IH.score.ctx) hush(S.tik, 0.25); S.tik = null; return true; }
    if (!S.on) return false;
    if (IH.directorActive || !IH.score.ensure()) return true;
    const sh = shift(PULANG.gantung, 89), lv = musicOn() ? 0.42 : 0.24, t = now() + 0.03;
    if (what === 'datang') {                                         // "tik... tik" dari pojok
      hush(S.tik); const G = S.tik = group(lv * 0.8);
      [0.15, 0.62].forEach((s, i) => note(G, 'tik', 96 - i * 2, t + s, 0.8));
    } else if (what === 'lari') {
      hush(S.tik); const G = S.tik = group(lv * 0.7);
      for (let i = 0; i < 6; i++) note(G, 'tik', i % 2 ? 94 : 96, t + i * 0.1, 0.6);
    } else {                                                         // 'intip' = menggantung, 'lubang' = sampai
      hush(S.tik); const G = S.tik = group(lv), b = PULANG.beat;
      (what === 'lubang' ? PULANG.sampai : PULANG.gantung).forEach((m, i) => note(G, 'kotak', m + sh, t + 0.1 + i * b + (i === 3 ? 0.08 : 0), i === 3 ? 0.9 : 0.75));
    }
    return true;
  }

  // ---------- kapan tema berbunyi: setiap pintu berganti di Panggung ----------
  IH.on('boot', () => {
    S.door = currentDoorIdx;
  });
  IH.on('frame', () => {
    if (S.door === currentDoorIdx || IH.view !== 'panggung' || IH.directorActive) return;
    const first = S.door === null; S.door = currentDoorIdx;
    if (first || !S.on || isEvolving || (IH.jeda && IH.jeda.active)) return;
    let ph; try { ph = getShownPhaseIdx(); } catch (e) {}
    tema(doorId(), { phase: ph });
  });
  window.addEventListener('hashchange', () => { if (IH.view !== 'panggung') stop(); });

  // ---------- panel ----------
  function setOn(v) { S.on = v; store.set('ih-klan', v ? 'nyala' : 'mati'); if (!v) stop(); IH.ui.refresh('klan'); }
  function build(box) {
    const row = el('div', 'ih-row');
    const tg = btn('Bunyi klan: ' + (S.on ? 'Nyala' : 'Mati'), 'big gold', () => setOn(!S.on)); tg.id = 'ih-klan-on';
    tg.setAttribute('aria-pressed', String(S.on)); row.append(tg); box.append(row);
    box.append(el('div', 'ih-label', 'Dengarkan satu per satu'));
    const list = el('div', 'ih-tracks');
    Object.keys(KLAN).forEach((id) => {
      const k = KLAN[id], b = btn(k.name + ', ' + k.alat.toLowerCase(), 'ih-track', () => tema(id)); b.id = 'ih-klan-' + id;
      b.append(el('small', '', k.rasa)); list.append(b);
    });
    box.append(list);
    box.append(el('div', 'ih-label', 'Motif pulang Tik-Tik'));
    const t = el('div', 'ih-tracks');
    [['intip', 'Saat mengintip', 'Nada terakhir menggantung'], ['lubang', 'Saat masuk lubang', 'Nada terakhir sampai rumah']].forEach(([w, name, sub]) => {
      const b = btn(name, 'ih-track', () => { const was = S.on; S.on = true; tiktik(w); S.on = was; }); b.id = 'ih-tik-' + w;
      b.append(el('small', '', sub)); t.append(b);
    });
    box.append(t);
    box.append(el('p', 'ih-note', 'Tema klan terdengar satu birama saat pintu dibuka, dan alat musiknya dipakai untuk tombol dan aksi. Tik-Tik berbunyi saat muncul di pojok panggung. Metamorfosis tetap memakai bunyi elektronik, karena itu momen sihir. Bila Bunyi klan dimatikan, bunyinya kembali seperti v11.6.0.'));
  }
  IH.ui.register({ id: 'klan', label: 'Bunyi klan', title: 'Bunyi khas tiap klan', build });
  IH.klan = { mesin, ketuk, siapkan, tap, tema, tiktik, stop, setOn, plan, render, KLAN, PULANG, INST, RATE, get on() { return S.on; }, get log() { return S.log; }, get size() { return bufs.size; }, get playing() { return !!(S.group && IH.score.ctx && now() < S.group.end); } };
})();
