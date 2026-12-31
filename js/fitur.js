// ---- 1
// SKOR: original soundtrack engine. Cue map follows "Matriks Pemetaan Nada & Dialog — Original Score (V1)".
(function () {
  'use strict';
  const IH = window.IH;
  const M = JSON.parse(document.getElementById('ih-manifest').textContent);
  const CUE = {}; M.cues.forEach((c) => (CUE[c.id] = c));
  const TRACK = {}; M.tracks.forEach((t) => (TRACK[t.id] = t));
  const MOTIF_OF = { sparky: 'SPK', docbot: 'DOC', gearbox: 'GBX', melody: 'MLD', pixel: 'PXL', nova: 'NVA', flora: 'FLR', turbo: 'TRB' };
  const MOTIF_SET = { duet9: ['SPK', 'DOC'], duet10: ['GBX', 'MLD'], duet11: ['PXL', 'TRB'], megababy: ['SPK', 'DOC', 'GBX', 'TRB'] };
  const MOTIF_NAME = { SPK: 'Sparky', DOC: 'Doc-Bot', GBX: 'Gearbox', MLD: 'Melody', PXL: 'Pixel', NVA: 'Nova', FLR: 'Flora', TRB: 'Turbo' };
  // Score EQ: constant trim per phase, extra HPF/scoop only while dialogue plays (Matriks rules)
  const EQ = {
    'G1': { hpfTalk: 120 }, 'G2': { hpfTalk: 110, talkScoop: -3 }, 'G3': { hpfTalk: 120 },
    'G4': { hpfTalk: 120, warm: -1.5 }, 'FI': { hpfTalk: 125, talkScoop: -2 }, 'ME': { hpfTalk: 120 }, 'RE': { hpfTalk: 110 }
  };
  const BEAT_SHIFT = 0.09;   // the loop file starts ~90 ms after its first downbeat
  const MOODS = [['auto', 'Ceria'], ['tenang', 'Tenang'], ['mesin', 'Mesin'], ['rehat', 'Rehat']];

  const S = {
    enabled: false, mood: 'auto', vol: 0.85, sfxOn: true, talkSim: false,
    voice: null, wanted: null, lastDoor: null, debounce: 0, track: null,
    audioEls: {}, motifNodes: [], noise: null, ducks: {}
  };
  let ctx = null, N = null;
  const bufs = new Map();   // path -> Promise<AudioBuffer> (decoded cues are big: keep a few)
  const freq = new Uint8Array(256);

  const db = (x) => Math.pow(10, x / 20);
  const gestureOk = () => { try { return !navigator.userActivation || navigator.userActivation.hasBeenActive; } catch (e) { return true; } };

  function ensureCtx() {
    if (ctx) { if (ctx.state === 'suspended' && !document.hidden) ctx.resume().catch(() => {}); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !gestureOk()) return null;
    try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { try { ctx = new AC(); } catch (err) { return null; } }
    const g = (v) => { const n = ctx.createGain(); n.gain.value = v; return n; };
    const bq = (type, f, q, gain) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.gain.value = gain || 0; return n; };
    N = {
      musicIn: g(1), hpf: bq('highpass', 20, 0.7), warm: bq('peaking', 300, 1.1, 0), scoop: bq('peaking', 480, 0.9, 0),
      carve: bq('peaking', 1200, 0.6, 0), duck: g(1), musicVol: g(1), motifIn: g(1), sfxIn: g(1), master: g(S.vol),
      comp: ctx.createDynamicsCompressor(), post: g(0.86), analyser: ctx.createAnalyser(), rec: null
    };
    N.comp.threshold.value = -3; N.comp.knee.value = 0; N.comp.ratio.value = 20;
    N.comp.attack.value = 0.003; N.comp.release.value = 0.18;
    N.analyser.fftSize = 512; N.analyser.smoothingTimeConstant = 0.72;
    N.musicIn.connect(N.hpf); N.hpf.connect(N.warm); N.warm.connect(N.scoop); N.scoop.connect(N.carve);
    N.carve.connect(N.duck); N.duck.connect(N.musicVol); N.musicVol.connect(N.master);
    N.motifIn.connect(N.master); N.sfxIn.connect(N.master);
    N.master.connect(N.comp); N.comp.connect(N.post); N.post.connect(N.analyser); N.post.connect(ctx.destination);
    if (ctx.createMediaStreamDestination) { N.rec = ctx.createMediaStreamDestination(); N.post.connect(N.rec); }
    ctx.resume().catch(() => {});
    return ctx;
  }

  // ---------- assets (embedded base64 in the standalone file, sibling files in the artifact) ----------
  function b64ToArrayBuffer(s) {
    const bin = atob(s.replace(/\s+/g, ''));
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u.buffer;
  }
  function assetBytes(path) {
    const node = document.getElementById('asset:' + path);
    if (node) return Promise.resolve().then(() => b64ToArrayBuffer(node.textContent));
    return fetch(path).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); });
  }
  function decode(ab) {
    return new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.catch) p.catch(rej); });
  }
  function buffer(path) {
    if (bufs.has(path)) { const p = bufs.get(path); bufs.delete(path); bufs.set(path, p); return p; }
    const p = assetBytes(path).then(decode);
    bufs.set(path, p);
    p.catch(() => bufs.delete(path));
    // keep at most 4 decoded cue loops in memory (about 10 MB each)
    const cueKeys = [...bufs.keys()].filter((k) => k.indexOf('cue/') >= 0);
    while (cueKeys.length > 4) {
      const k = cueKeys.shift();
      if (S.voice && k.endsWith(S.voice.c.file)) continue;
      bufs.delete(k);
    }
    return p;
  }
  const AUDIO_BASE = 'audio/';
  const cueBuffer = (file) => buffer(AUDIO_BASE + file);

  // ---------- cue playback ----------
  function nextBeatTime(v) {
    const el = ctx.currentTime - v.t0 + BEAT_SHIFT;
    if (el < 0) return null;
    const base = Math.floor(el / v.L) * v.L, tl = el - base;
    const next = v.c.beats.find((b) => b > tl + 0.02);
    return v.t0 - BEAT_SHIFT + base + (next !== undefined ? next : v.L);
  }

  function stopVoice(at, fade) {
    const v = S.voice;
    if (!v) return;
    S.voice = null;
    const g = v.g.gain;
    g.cancelScheduledValues(at);
    g.setValueAtTime(Math.max(0.0001, g.value), at);
    g.linearRampToValueAtTime(0.0001, at + fade);
    try { v.src.stop(at + fade + 0.05); } catch (e) {}
  }

  async function playCue(id) {
    const c = CUE[id];
    if (!c || !ensureCtx()) return;
    S.wanted = id;
    let buf;
    try { buf = await cueBuffer(c.file); } catch (e) { IH.ui.toast('Potongan lagu gagal dimuat.'); return; }
    if (S.wanted !== id || !S.enabled || S.track || IH.directorActive) return;
    if (S.voice && S.voice.id === id) return;
    const fade = 1.6;
    const now = ctx.currentTime;
    let at = now + 0.05;
    if (S.voice) { const nb = nextBeatTime(S.voice); if (nb && nb - now < 0.95) at = Math.max(at, nb); }  // change on the beat
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true; src.loopStart = c.loopStart; src.loopEnd = Math.min(c.loopEnd, buf.duration - 0.001);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(db(c.gain), at + fade);
    src.connect(g); g.connect(N.musicIn);
    src.start(at, c.loopStart);
    stopVoice(at, fade);
    S.voice = { id, c, src, g, t0: at, L: src.loopEnd - src.loopStart };
    applyMix();
    IH.emit('cue', c);
  }

  // ---------- state -> cue ----------
  function phaseNow() {
    return getShownPhaseIdx();   // v9.0.4: satu sumber untuk fase yang tampil (Pintu 12 = Fase 4, Lineup = yang disorot)
  }
  function cueForState() {
    const cfg = DOORS[currentDoorIdx];
    const calm = S.mood === 'tenang';
    if (S.mood === 'mesin') return 'MESIN';
    if (S.mood === 'rehat') return 'REHAT';
    if (cfg.id === 'megababy') return 'FINAL';
    if (cfg.id === 'gearbox') return calm ? 'REHAT' : 'MESIN';   // Matriks: baris Mekanis / Clockwork
    return 'G' + (phaseNow() + 1) + (calm ? '-TENANG' : '-CERIA');
  }
  function sync() {
    if (!S.enabled || S.track || IH.directorActive) return;
    if (isEvolving) return;                    // hold the music during the 4-phase evolution run
    const id = cueForState();
    if (S.voice && S.voice.id === id) { S.wanted = id; return; }
    playCue(id);
  }
  function requestSync(ms) { clearTimeout(S.debounce); S.debounce = setTimeout(sync, ms === undefined ? 600 : ms); }

  // ---------- leitmotifs ----------
  function stopMotifs() {
    S.motifNodes.forEach((n) => { try { n.stop(); } catch (e) {} });
    S.motifNodes = [];
  }
  async function playMotif(keys, opts) {
    opts = opts || {};
    if (!ensureCtx()) return 0;
    const each = keys.length > 2 ? 2.0 : (keys.length === 2 ? 3.0 : null);
    const list = await Promise.all(keys.map((k) => buffer(AUDIO_BASE + M.motifs[k].file).catch(() => null)));
    if (!opts.keep) stopMotifs();
    let at = (opts.at !== undefined ? opts.at : ctx.currentTime) + 0.03;
    const start = at;
    keys.forEach((k, i) => {
      const b = list[i];
      if (!b) return;
      const dur = each ? Math.min(each, b.duration) : b.duration;
      const src = ctx.createBufferSource(); src.buffer = b;
      const g = ctx.createGain(); const v = db(M.motifs[k].gain) * (opts.level || 0.85);
      const off = Math.max(0, opts.offset || 0);
      g.gain.setValueAtTime(v, at);
      g.gain.setValueAtTime(v, at + Math.max(0, dur - off - 0.4));
      g.gain.linearRampToValueAtTime(0.0001, at + Math.max(0.05, dur - off));
      src.connect(g); g.connect(opts.dest || N.motifIn);
      src.start(at, off); src.stop(at + Math.max(0.05, dur - off) + 0.02);
      S.motifNodes.push(src);
      at += dur - off - (each ? 0.15 : 0);
    });
    const total = at - start;
    if (!opts.noDuck) { duck('motif', -4, false); clearTimeout(S.motifDuckT); S.motifDuckT = setTimeout(() => duck('motif', 0), total * 1000); }
    return total;
  }
  const motifKeys = () => { const id = DOORS[currentDoorIdx].id; return MOTIF_SET[id] || [MOTIF_OF[id] || 'SPK']; };

  // ---------- ducking / dialogue carve ----------
  function duck(key, gainDb, talk) {
    if (!gainDb) delete S.ducks[key]; else S.ducks[key] = { db: gainDb, talk: !!talk };
    applyMix();
  }
  function applyMix() {
    if (!ctx) return;
    let gainDb = 0, talk = false;
    Object.values(S.ducks).forEach((r) => { gainDb = Math.min(gainDb, r.db); talk = talk || r.talk; });
    const t = ctx.currentTime;
    const e = (S.voice && EQ[S.voice.id.slice(0, 2)]) || {};
    N.duck.gain.setTargetAtTime(db(gainDb), t, gainDb < 0 ? 0.05 : 0.3);
    N.hpf.frequency.setTargetAtTime(talk ? (e.hpfTalk || 120) : 20, t, 0.08);
    N.warm.gain.setTargetAtTime(e.warm || 0, t, 0.2);
    N.scoop.gain.setTargetAtTime(talk ? (e.talkScoop || -1.5) : 0, t, 0.08);
    N.carve.gain.setTargetAtTime(talk ? -3.5 : 0, t, 0.08);
  }

  // ---------- UI tones (tuned to the key of the current cue) and synth effects ----------
  const PC = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  function midiOf(n) { const m = /^([A-G][#b]?)(-?\d)$/.exec(String(n)); return m ? 12 * (+m[2] + 1) + PC[m[1]] : 72; }
  function quantize(midi, key) {
    if (!key) return midi;
    const p = key.split(' '), root = PC[p[0]];
    if (root === undefined) return midi;
    const scale = (p[1] === 'minor' ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9]).map((s) => (root + s) % 12);
    for (let d = 0; d < 7; d++) for (const s of [-d, d]) if (scale.includes((((midi + s) % 12) + 12) % 12)) return midi + s;
    return midi;
  }
  const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
  function bell(midi, at, len, gain, dest) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len + 0.3);
    g.connect(dest || N.sfxIn);
    [[1, 'triangle', 1], [2, 'sine', 0.22], [3.01, 'sine', 0.07]].forEach(([mult, type, lvl]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = type; o.frequency.value = hz(midi) * mult; og.gain.value = lvl;
      o.connect(og); og.connect(g); o.start(at); o.stop(at + len + 0.35);
    });
  }
  function tone(note, dur) {
    if (!S.sfxOn || IH.directorActive || !ensureCtx()) return;
    const notes = Array.isArray(note) ? note : [note];
    const len = { '16n': 0.1, '8n': 0.2, '4n': 0.4, '2n': 0.8 }[dur] || 0.14;
    const key = S.voice ? S.voice.c.key : (S.track ? S.track.key : null);
    const t = ctx.currentTime + 0.005;
    notes.forEach((n, i) => bell(quantize(midiOf(n), key), t + i * 0.035, len, 0.1 / Math.sqrt(notes.length)));
  }
  function noiseBuf() {
    if (!S.noise) {
      const n = ctx.sampleRate * 2;
      S.noise = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = S.noise.getChannelData(0);
      let s = 4321;
      for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823.5 - 1; }
    }
    return S.noise;
  }
  function hiss(at, len, type, f0, f1, q, gain, dest) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf(); src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, at); if (f1) f.frequency.exponentialRampToValueAtTime(f1, at + len);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + Math.min(0.025, len / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    src.connect(f); f.connect(g); g.connect(dest); src.start(at); src.stop(at + len + 0.02);
  }
  function glide(at, len, type, f0, f1, gain, dest, vibHz, vibDepth) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len);
    if (vibHz) {
      const l = ctx.createOscillator(), lg = ctx.createGain();
      l.frequency.value = vibHz; lg.gain.value = vibDepth; l.connect(lg); lg.connect(o.frequency);
      l.start(at); l.stop(at + len + 0.02);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + Math.min(0.03, len / 4));
    g.gain.setValueAtTime(gain, at + len * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g); g.connect(dest); o.start(at); o.stop(at + len + 0.02);
  }
  // All effects are synthesised here: nothing downloaded, nothing loud or startling.
  const SFX = {
    ding(at, d) { bell(88, at, 0.35, 0.16, d); bell(84, at + 0.2, 0.35, 0.15, d); bell(91, at + 0.42, 0.8, 0.14, d); },
    sneeze(at, d) {                                   // "ha... hatsyi!" + boing
      glide(at, 0.26, 'sawtooth', 240, 330, 0.05, d, 6, 8);
      glide(at + 0.34, 0.22, 'sawtooth', 300, 430, 0.06, d, 7, 10);
      hiss(at + 0.62, 0.32, 'bandpass', 5200, 2600, 1.2, 0.22, d);
      glide(at + 0.72, 0.55, 'sine', 620, 170, 0.14, d, 14, 60);
    },
    pop(at, d) { hiss(at, 0.07, 'bandpass', 1600, 800, 1.5, 0.2, d); glide(at, 0.1, 'sine', 900, 220, 0.12, d); },
    giggle(at, d) { [96, 93, 96, 98].forEach((m, i) => glide(at + i * 0.11, 0.07, 'square', hz(m), hz(m - 1), 0.025, d)); },
    step(at, d) { hiss(at, 0.05, 'highpass', 2500, 0, 0.8, 0.05, d); },
    whoosh(at, d) { hiss(at, 0.55, 'bandpass', 350, 3200, 1.1, 0.1, d); },
    fanfare(at, d) { [72, 76, 79, 84, 88].forEach((m, i) => bell(m, at + i * 0.09, 0.45, 0.12, d)); },
    zzzt(at, d) {
      for (let i = 0; i < 9; i++) glide(at + i * 0.075, 0.05, 'sawtooth', 110 + i * 26, 90 + i * 30, 0.06, d);
      hiss(at, 0.7, 'highpass', 3200, 6000, 0.9, 0.04, d);
    },
    cling(at, d) { [84, 88, 91, 96].forEach((m, i) => bell(m, at + i * 0.045, 1.1, 0.1, d)); },
    shimmer(at, d) { let s = 9; for (let i = 0; i < 18; i++) { s = (s * 16807) % 2147483647; bell(96 + [0, 2, 4, 7, 9][s % 5], at + i * 0.065, 0.12, 0.035, d); } },
    tick(at, d) { bell(84, at, 0.08, 0.14, d); }
  };

  // ---------- jukebox (full tracks, only when served online) ----------
  const hasFullTracks = () => IH.ARTIFACT || /^https?:$/.test(location.protocol);
  function pauseTracks() { Object.values(S.audioEls).forEach((x) => { try { x.a.pause(); } catch (e) {} }); }
  function playTrack(id) {
    const t = TRACK[id];
    if (!t || !ensureCtx()) return;
    S.enabled = true;
    stopVoice(ctx.currentTime, 0.8); S.wanted = null;
    pauseTracks();
    if (!S.audioEls[id]) {
      const a = new Audio();
      a.preload = 'auto'; a.src = AUDIO_BASE + t.file;
      const node = ctx.createMediaElementSource(a);
      const g = ctx.createGain(); g.gain.value = db(t.gain);
      node.connect(g); g.connect(N.musicIn);
      a.addEventListener('ended', () => stopTrack());
      a.addEventListener('error', () => IH.ui.toast('Lagu ini belum bisa diputar di sini.'));
      S.audioEls[id] = { a };
    }
    S.track = t;
    const a = S.audioEls[id].a;
    try { a.currentTime = 0; } catch (e) {}
    a.play().catch(() => IH.ui.toast('Ketuk sekali lagi untuk memutar lagu.'));
    applyMix();
    IH.emit('cue', { id: t.id, sc: t.sc, title: t.title, full: true });
    updateButtons();
    IH.ui.refresh('score');
  }
  function stopTrack() {
    if (!S.track) return;
    pauseTracks(); S.track = null;
    sync(); IH.ui.refresh('score');
  }

  // ---------- levels & beat for the visuals ----------
  function levels() {
    if (!ctx || !N || ctx.state !== 'running') return null;
    N.analyser.getByteFrequencyData(freq);
    const band = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += freq[i]; return s / (b - a) / 255; };
    return { low: band(1, 6), mid: band(6, 40), high: band(40, 140) };
  }
  function beat() {
    if (!ctx || ctx.state !== 'running') return null;
    let beats, tl, n = 0, loopLen = 0;
    if (S.track) {
      const x = S.audioEls[S.track.id];
      if (!x || x.a.paused) return null;
      beats = S.track.beats; tl = x.a.currentTime;
    } else if (S.voice) {
      const el = ctx.currentTime - S.voice.t0 + BEAT_SHIFT;
      if (el < 0) return null;
      beats = S.voice.c.beats; loopLen = S.voice.L; tl = el % loopLen; n = Math.floor(el / loopLen) * beats.length;
    } else return null;
    if (!beats.length || tl < beats[0]) return { phase: 0, index: 0, down: false, count: n };
    let lo = 0, hi = beats.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (beats[mid] <= tl) lo = mid; else hi = mid - 1; }
    const next = lo + 1 < beats.length ? beats[lo + 1] : (loopLen ? loopLen + beats[0] : beats[lo] + 0.8);
    return { phase: Math.min(1, (tl - beats[lo]) / Math.max(0.05, next - beats[lo])), index: lo, down: lo % 4 === 0, count: n + lo };
  }

  // ---------- on/off ----------
  function setEnabled(on) {
    if (on) {
      if (!ensureCtx()) { IH.ui.toast('Audio belum didukung di browser ini.'); return; }
      S.enabled = true; S.lastDoor = currentDoorIdx;
      sync();
    } else {
      S.enabled = false; S.wanted = null;
      if (S.track) { pauseTracks(); S.track = null; }
      if (ctx) stopVoice(ctx.currentTime, 0.5);
      stopMotifs(); delete S.ducks.motif;
      IH.emit('cue', null);
    }
    updateButtons();
    IH.ui.refresh('score');
  }
  function updateButtons() {
    setTool('btn-music', S.enabled ? 'Aktif' : 'Mati', S.enabled);
    IH.ui.setDockState('score', S.enabled);
  }

  // ---------- cue sheet export (schema from "Sistem Cue & Katalog Sampel Musik") ----------
  function cueSheet() {
    const row = (cue_id, key, character_phase, emotion, duckDb, hp, slot, note) => {
      const c = CUE[key];
      return Object.assign({
        cue_id, character_phase, emotion, source_file: c.track + '.mp4', scene: c.sc,
        start_sec: c.from, end_sec: c.to, bars: c.bars, bpm: c.bpm, key_estimate: c.key,
        ducking_db_under_dialog: duckDb, hp_filter_hz: hp, matrix_slot: slot
      }, note ? { note } : {});
    };
    const proposal = 'Usulan Claude: Matriks V1 belum punya baris Adult.';
    return {
      universe: 'Infinite Hub Universe',
      generated: '2026-12-30',
      note: 'start_sec/end_sec = titik loop yang dirapatkan ke ketukan dan birama. BPM dan nada dasar hasil estimasi otomatis, cek dengan telinga.',
      dialog_sync_policy: { mode: 'generated_dialogue_ducking', ducking_db_range: [-5, -2], target_freq_carve_hz: [200, 4000], anchor_on_downbeat: true },
      audio_master_target: { format: 'WAV', integrated_lufs: -14, true_peak_dbtp_max: -1, coppa_vocal_quarantine: ['where_old_worlds_meet.mp4'] },
      cues: [
        row('CUE-BABY-HAPPY-01', 'G1-CERIA', 'G1_BABY', 'HAPPY', -3, 120, '00:00-00:25'),
        row('CUE-BABY-CALM-01', 'G1-TENANG', 'G1_BABY', 'CALM', -3, 120, '00:00-00:30'),
        row('CUE-TEEN-HAPPY-01', 'G2-CERIA', 'G2_TEEN', 'HAPPY', -4, 110, '00:15-00:45'),
        row('CUE-TEEN-SAD-01', 'G2-TENANG', 'G2_TEEN', 'SAD', -4, 110, '00:00-00:35'),
        row('CUE-ADULT-HAPPY-01', 'G3-CERIA', 'G3_ADULT', 'HAPPY', -3.5, 120, 'usulan', proposal),
        row('CUE-ADULT-CALM-01', 'G3-TENANG', 'G3_ADULT', 'CALM', -3.5, 120, 'usulan', proposal),
        row('CUE-ELDER-HAPPY-01', 'G4-CERIA', 'G4_ELDER', 'HAPPY', -3.5, 120, '00:10-00:40'),
        row('CUE-ELDER-SAD-01', 'G4-TENANG', 'G4_ELDER', 'SAD', -3.5, 120, '00:00-00:45'),
        row('CUE-MECH-ACTIVE-01', 'MESIN', 'MECHANICAL', 'ACTIVE', -4, 120, '00:00-00:35', 'Simulator: otomatis untuk Gearbox.'),
        row('CUE-MECH-COOLDOWN-01', 'REHAT', 'MECHANICAL', 'COOLDOWN', -3, 110, '00:00-00:30', 'Cocok untuk penutup.'),
        row('CUE-FINALE-01', 'FINAL', 'FINALE', 'PEAK', -4, 125, '00:00-00:60+', 'Simulator: otomatis untuk Pintu 12.')
      ],
      hold: [{ source_file: 'where_old_worlds_meet.mp4', scene: 'SC-08', status: 'Karantina vokal: jangan jadi latar dialog.' }],
      leitmotifs: Object.keys(MOTIF_OF).map((id) => ({ character: id, file: MOTIF_OF[id] })),
      licence: 'Belum diketahui: cek syarat generator 10 lagu sebelum video dimonetisasi.'
    };
  }

  // ---------- panel ----------
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let dot = null;
  function buildPanel(box) {
    const { el, btn } = IH.ui;
    const now = el('div', 'ih-card ih-now');
    dot = el('div', 'ih-beat');
    const info = el('div');
    const c = S.track || (S.voice ? S.voice.c : CUE[cueForState()]);
    info.append(el('b', '', c.title));
    info.append(el('span', '', S.track
      ? `${S.track.sc}, lagu penuh ${mmss(S.track.dur)}, ~${Math.round(S.track.bpm)} BPM`
      : `${c.sc}, loop ${mmss(c.from)}–${mmss(c.to)}, ~${Math.round(c.bpm)} BPM${c.proposed ? ', usulan untuk Adult' : ''}`));
    now.append(dot, info);
    box.append(now);

    const row1 = el('div', 'ih-row');
    const power = btn(S.enabled ? 'Matikan skor' : 'Nyalakan skor', 'big gold', () => setEnabled(!S.enabled));
    power.id = 'ih-score-power';
    row1.append(power, btn('Tema ' + motifKeys().map((k) => MOTIF_NAME[k]).join(' + '), '', () => { playMotif(motifKeys()); }));
    box.append(row1);

    box.append(el('div', 'ih-label', 'Suasana (Otomatis ikut pintu dan fase)'));
    const moods = el('div', 'ih-row');
    MOODS.forEach(([id, label]) => {
      const b = btn(label, '', () => { S.mood = id; if (S.track) stopTrack(); if (!S.enabled) setEnabled(true); else sync(); setTimeout(() => IH.ui.refresh('score'), 250); });
      b.setAttribute('aria-pressed', String(S.mood === id));
      moods.append(b);
    });
    box.append(moods);

    const vol = el('input', 'ih-range'); vol.type = 'range'; vol.min = '0'; vol.max = '100'; vol.value = String(Math.round(S.vol * 100)); vol.id = 'ih-vol';
    vol.setAttribute('aria-label', 'Volume');
    vol.addEventListener('input', () => { S.vol = vol.value / 100; if (ctx) N.master.gain.setTargetAtTime(S.vol, ctx.currentTime, 0.05); });
    box.append(el('div', 'ih-label', 'Volume'), vol);

    const row2 = el('div', 'ih-row');
    const talk = btn('Coba ducking dialog', '', () => {
      if (!S.enabled) setEnabled(true);
      S.talkSim = !S.talkSim; duck('talk', S.talkSim ? -4 : 0, true);
      talk.setAttribute('aria-pressed', String(S.talkSim));
    });
    talk.setAttribute('aria-pressed', String(S.talkSim));
    const sfx = btn('Bunyi ketuk: ' + (S.sfxOn ? 'aktif' : 'mati'), '', () => { S.sfxOn = !S.sfxOn; sfx.textContent = 'Bunyi ketuk: ' + (S.sfxOn ? 'aktif' : 'mati'); });
    row2.append(talk, sfx);
    box.append(row2);

    box.append(el('div', 'ih-label', 'Sepuluh lagu asli'));
    if (hasFullTracks()) {
      const list = el('div', 'ih-tracks');
      M.tracks.forEach((t) => {
        const playing = S.track && S.track.id === t.id;
        const b = btn((playing ? '' : '') + t.title, 'ih-track', () => (playing ? stopTrack() : playTrack(t.id)));
        b.setAttribute('aria-pressed', String(!!playing));
        b.append(el('small', '', t.vocal ? `vokal, karantina, ${mmss(t.dur)}` : `${t.sc}, ${mmss(t.dur)}`));
        list.append(b);
      });
      box.append(list);
    } else {
      box.append(el('p', 'ih-note', 'File ini membawa potongan loop dari 9 lagu (lagu bervokal tidak ikut). Lagu penuh ada di versi online.'));
    }

    const row3 = el('div', 'ih-row');
    row3.append(
      btn('Unduh cue sheet', '', () => IH.save('infinite_hub_cue_sheet.json', JSON.stringify(cueSheet(), null, 2), 'application/json')),
      btn('Salin cue sheet', '', () => copyTextSafe(JSON.stringify(cueSheet(), null, 2), 'Cue sheet disalin.'))
    );
    box.append(row3);
    box.append(el('p', 'ih-note', 'Vokal Where Old Worlds Meet tidak pernah dipakai otomatis. Musik asli Infinite Hub, dibuat dengan AI Gemini.'));
  }

  // ---------- wiring ----------
  IH.ui.register({ id: 'score', label: 'Skor', title: 'Skor asli Infinite Hub', build: buildPanel });
  IH.on('hud', () => {
    const changed = S.lastDoor !== null && S.lastDoor !== currentDoorIdx;
    S.lastDoor = currentDoorIdx;
    if (changed && S.enabled && !S.track && !IH.directorActive) playMotif(motifKeys());
    requestSync();
  });
  IH.on('cue', () => IH.ui.refresh('score'));
  IH.on('frame', () => {
    if (!dot || IH.ui.openId !== 'score') return;
    const b = beat();
    const s = b ? 1 - b.phase : 0;
    dot.style.transform = 'scale(' + (0.65 + s * (b && b.down ? 0.7 : 0.4)).toFixed(2) + ')';
    dot.style.background = b && b.down ? '#ffc62e' : '#8f7bd0';
  });
  IH.on('boot', () => { S.lastDoor = currentDoorIdx; updateButtons(); });
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) { pauseTracks(); ctx.suspend().catch(() => {}); }
    else { ctx.resume().catch(() => {}); if (S.track) S.audioEls[S.track.id].a.play().catch(() => {}); }
  });

  IH.score = {
    get ctx() { return ctx; },
    get nodes() { return N; },
    get enabled() { return S.enabled; },
    get current() { return S.track ? { sc: S.track.sc, title: S.track.title } : (S.voice ? S.voice.c : null); },
    suggested: () => (S.track ? { sc: S.track.sc, title: S.track.title } : CUE[cueForState()]),
    manifest: M, cue: (id) => CUE[id],
    ensure: ensureCtx, buffer: (file) => cueBuffer(file), toggle: () => setEnabled(!S.enabled), setEnabled,
    tone, sfx: SFX, bell, playMotif, stopMotifs, duck, applyMix, beat, levels, cueSheet, playTrack, stopTrack,
    stopAll() { if (ctx) stopVoice(ctx.currentTime, 0.3); S.wanted = null; stopMotifs(); if (S.track) { pauseTracks(); S.track = null; } },
    resume: sync
  };
})();

// ---- 2
// SEMESTA: particle sky that takes the shape of each soundtrack scene, plus nebula and floor ripples.
(function () {
  'use strict';
  const IH = window.IH;
  const TIERS = [6000, 14000, 30000, 60000, 120000];          // automatic steps
  const MIN_N = 3000, MAX_N = 1000000;                         // Uji Batas may go anywhere in between
  const baseSize = (n) => 0.034 * Math.pow(6000 / n, 0.43);    // smaller points as the sky gets denser
  const okTier = (n) => Number.isFinite(n) && n >= MIN_N && n <= MAX_N;
  const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const WHITE = [1, 1, 1];
  const clamp = (v, a, b) => (v < a ? a : (v > b ? b : v));

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const gauss = (R) => { const u = 1 - R(), v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v); };

  // ---------- geometry helpers (shapes live in the XY plane, radius about 1) ----------
  function polyline(pts, closed) {
    const p = closed ? pts.concat([pts[0]]) : pts;
    const len = [0];
    for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const total = len[len.length - 1] || 1;
    return (t) => {
      const d = t * total;
      let i = 1;
      while (i < len.length - 1 && len[i] < d) i++;
      const k = (d - len[i - 1]) / ((len[i] - len[i - 1]) || 1);
      return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k];
    };
  }
  function catmull(pts, steps) {
    const out = [], n = pts.length;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      for (let s = 0; s < steps; s++) {
        const t = s / steps, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
      }
    }
    return out;
  }
  function inside(pts, x, y) {
    let c = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      if ((pts[i][1] > y) !== (pts[j][1] > y) && x < ((pts[j][0] - pts[i][0]) * (y - pts[i][1])) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c;
    }
    return c;
  }
  function fillPoly(pts) {
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    pts.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    return (R) => {
      for (let k = 0; k < 24; k++) {
        const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0);
        if (inside(pts, x, y)) return [x, y];
      }
      return pts[0];
    };
  }
  const dot = (R, x, y, color, size, spread) => [x + gauss(R) * (spread || 0.005), y + gauss(R) * (spread || 0.005), gauss(R) * 0.02, color, size === undefined ? 0.7 + R() * 0.6 : size];
  const gearPath = (cx, cy, r, teeth, depth) => {
    const pts = [];
    for (let i = 0; i < teeth * 4; i++) {
      const a = (i / (teeth * 4)) * Math.PI * 2;
      const rr = r * (i % 4 < 2 ? 1 + depth : 1 - depth * 0.3);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return polyline(pts, true);
  };
  const circleAt = (R, cx, cy, r, color, size, spread) => { const a = R() * Math.PI * 2; return dot(R, cx + Math.cos(a) * r, cy + Math.sin(a) * r, color, size, spread); };
  const stars = (color, size) => (R) => {
    const a = R() * Math.PI * 2, r = 0.45 + Math.sqrt(R()) * 0.95;
    return [Math.cos(a) * r, Math.sin(a) * r * 0.85, gauss(R) * 0.1, color, size || 0.5 + R() * 0.9];
  };

  // ---------- the eleven shapes: [weight, sampler(R, j, count)] ----------
  const SHAPES = {
    LOGO: {
      name: 'Logo Hub', colors: ['#22d3ee', '#f59e0b'],
      parts(c1, c2) {
        const grad = (x, y) => mix(c1, c2, clamp((x - y * 0.4 + 0.9) / 1.8, 0, 1));
        const pent = polyline([0, 1, 2, 3, 4].map((i) => [Math.cos(Math.PI / 2 + i * 1.25664) * 0.4, Math.sin(Math.PI / 2 + i * 1.25664) * 0.4]), true);
        const hues = (typeof DOORS !== 'undefined' ? DOORS.slice(0, 8).map((d) => hex(d.hex)) : [c1, c2]);
        return [
          [16, (R) => { const [x, y] = pent(R()); return dot(R, x, y, grad(x, y), 1.25, 0.006); }],
          [8, (R) => { const x = gauss(R) * 0.055, y = gauss(R) * 0.055; return [x, y, 0, mix(c2, WHITE, 0.55), 0.9 + R()]; }],
          [24, (R, j) => { const ring = j % 4, r = 0.54 + ring * 0.11; return circleAt(R, 0, 0, r, mix(c1, c2, ring / 3), 0.55 + R() * 0.5, 0.004); }],
          [26, (R, j) => {
            const k = j % 8, a = Math.PI / 2 - k * Math.PI / 4, t = R();
            const r = 0.1 + t * 0.4, w = (1 - t) * 0.03 * gauss(R);
            return [Math.cos(a) * r - Math.sin(a) * w, Math.sin(a) * r + Math.cos(a) * w, 0.02, hues[k % hues.length], 0.8 + R() * 0.5];
          }],
          [18, (R, j) => {
            const k = j % 8, a = Math.PI / 2 - k * Math.PI / 4;
            const cx = Math.cos(a) * 1.02, cy = Math.sin(a) * 1.02, s = 0.075;
            const u = R() * 2 - 1, v = (R() < 0.6 ? Math.sign(R() - 0.5) * (1 - Math.abs(u)) : (R() * 2 - 1) * (1 - Math.abs(u)));
            const tx = Math.cos(a) * u * s * 1.5 - Math.sin(a) * v * s, ty = Math.sin(a) * u * s * 1.5 + Math.cos(a) * v * s;
            return [cx + tx, cy + ty, 0, hues[k % hues.length], 0.9 + R() * 0.5];
          }],
          [8, stars(mix(c1, WHITE, 0.5), 0.55)]
        ];
      }
    },
    'SC-01': {
      name: 'Cakrawala Kaca', colors: ['#bfe3ff', '#ffcf8a'],
      parts(cold, warm) {
        const S = rng(101);
        const shards = [];
        for (let i = 0; i < 30; i++) {
          const cx = -1.08 + (i / 29) * 2.16 + (S() - 0.5) * 0.08, cy = (S() - 0.5) * 0.14 - 0.24;
          const a = S() * Math.PI, len = 0.07 + S() * 0.16, wid = 0.02 + S() * 0.05;
          const dx = Math.cos(a) * len, dy = Math.sin(a) * len * 0.8, nx = -Math.sin(a) * wid, ny = Math.cos(a) * wid;
          shards.push([[cx + dx, cy + dy], [cx - dx + nx, cy - dy + ny], [cx - dx * 0.6 - nx, cy - dy * 0.6 - ny]]);
        }
        const edge = shards.map((s) => polyline(s, true)), fill = shards.map((s) => fillPoly(s));
        const col = (x) => mix(cold, warm, clamp((x + 0.9) / 1.8, 0, 1));
        return [
          [34, (R, j) => { const [x, y] = edge[j % 30](R()); return dot(R, x, y, col(x), 0.8 + R() * 0.6, 0.004); }],
          [12, (R, j) => { const [x, y] = fill[j % 30](R); return [x, y, gauss(R) * 0.03, mix(col(x), WHITE, 0.25), 0.45 + R() * 0.4]; }],
          [28, (R, j) => { const ring = j % 3, r = 0.38 + ring * 0.22, a = R() * Math.PI; return dot(R, Math.cos(a) * r, Math.sin(a) * r - 0.18, mix(warm, cold, ring / 2), 1.0 - ring * 0.18, 0.004); }],
          [8, (R) => { const a = R() * Math.PI, r = Math.sqrt(R()) * 0.2; return [Math.cos(a) * r, Math.sin(a) * r - 0.18, 0.02, mix(warm, WHITE, 0.55), 0.8 + R()]; }],
          [12, (R) => { const x = (R() * 2 - 1) * 1.3; return [x, gauss(R) * 0.11 - 0.3, gauss(R) * 0.06, mix(col(x), [0.1, 0.15, 0.3], 0.45), 0.4 + R() * 0.4]; }],
          [6, stars(mix(cold, WHITE, 0.5), 0.55)]
        ];
      }
    },
    'SC-02': {
      name: 'Bagian Paling Sunyi', colors: ['#6f87b8', '#ffd9a0'],
      parts(deep, sun) {
        const ang = 0.45, ca = Math.cos(ang), sa = Math.sin(ang);
        return [
          [44, (R) => {
            const u = R() * 2 - 1, th = R() * Math.PI * 2, q = Math.sqrt(1 - u * u);
            const x = q * Math.cos(th) * 0.56, y = u * 0.56 - 0.08, z = Math.abs(q * Math.sin(th)) * 0.56;
            const lit = clamp(u * 0.9 + 0.15, 0, 1);
            return [x, y, z * 0.25, mix(mix(deep, [0, 0, 0.1], 0.45), sun, lit * lit), 0.5 + lit * 0.9];
          }],
          [9, (R) => { const a = R() * Math.PI * 2; const lit = clamp(Math.sin(a), 0, 1); return dot(R, Math.cos(a) * 0.57, Math.sin(a) * 0.57 - 0.08, mix(deep, sun, lit), 0.7 + lit, 0.004); }],
          [15, (R) => [gauss(R) * 0.13, 0.66 + gauss(R) * 0.075, 0, mix(sun, WHITE, R() * 0.4), 0.4 + R() * 1.1]],
          [26, (R) => {
            let x = 0, y = 0;
            for (let k = 0; k < 8; k++) {
              const t = (R() * 2 - 1) * 1.3, off = gauss(R) * 0.085 * (1 - Math.abs(t) * 0.45);
              x = ca * t - sa * off; y = sa * t + ca * off - 0.08;
              if (Math.hypot(x, y + 0.08) > 0.6) break;
            }
            return [x, y, -0.05, mix(deep, sun, R() * 0.6), 0.35 + R() * 0.8];
          }],
          [6, stars(mix(deep, WHITE, 0.6), 0.6)]
        ];
      }
    },
    'SC-03': {
      name: 'Meridian Ambar', colors: ['#ff9a2e', '#3b6bff'],
      parts(amber, blue) {
        const HZ = -0.06;   // a calm sun over still water
        return [
          [16, (R) => { const a = R() * Math.PI; return dot(R, Math.cos(a) * 0.62, Math.sin(a) * 0.62 + HZ, mix(amber, WHITE, 0.3), 1.05, 0.004); }],
          [14, (R) => { const a = R() * Math.PI, r = Math.sqrt(R()) * 0.58; return [Math.cos(a) * r, Math.sin(a) * r + HZ, gauss(R) * 0.02, mix(amber, [1, 0.86, 0.55], 1 - r / 0.58), 0.3 + R() * 0.45]; }],
          [16, (R, j) => { const k = [0.34, 0.68][j % 2], a = R() * Math.PI; return dot(R, Math.cos(a) * 0.62 * k, Math.sin(a) * 0.62 + HZ, mix(amber, WHITE, 0.5), 0.65, 0.003); }],
          [8, (R) => { const a = R() * Math.PI; return dot(R, Math.cos(a) * 0.86, Math.sin(a) * 0.86 + HZ, mix(amber, blue, 0.5), 0.55, 0.004); }],
          [14, (R) => { const x = (R() * 2 - 1) * 1.25; return dot(R, x, HZ, mix(amber, WHITE, 0.45), 0.85, 0.005); }],
          [26, (R, j) => {
            const k = j % 6, y = HZ - 0.11 - k * 0.095, half = 0.98 - k * 0.11, seg = Math.floor(R() * 5);
            const x = -half + (seg + 0.12 + R() * 0.62 + (k % 2) * 0.18) * (half * 2 / 5);
            return dot(R, x, y, mix(blue, amber, clamp(0.6 - Math.abs(x) * 1.3, 0, 0.8)), 0.9 - k * 0.07, 0.005);
          }],
          [6, stars(mix(amber, WHITE, 0.4), 0.55)]
        ];
      }
    },
    'SC-04': {
      name: 'Tujuh Langkah', colors: ['#9fd6ff', '#3c5a80'],
      parts(ice, shade) {
        const crystal = [[0, 0.88], [0.2, 0.62], [0.2, -0.08], [0, -0.32], [-0.2, -0.08], [-0.2, 0.62]];
        const outline = polyline(crystal, true), body = fillPoly(crystal);
        const facets = [polyline([[0, 0.88], [0, -0.32]], false), polyline([[-0.2, 0.62], [0, 0.48], [0.2, 0.62]], false), polyline([[-0.2, -0.08], [0, 0.07], [0.2, -0.08]], false)];
        return [
          [20, (R) => { const [x, y] = outline(R()); return dot(R, x, y, mix(shade, ice, clamp((y + 0.32) / 1.2, 0, 1)), 1.1, 0.004); }],
          [10, (R) => { const [x, y] = body(R); return [x, y, gauss(R) * 0.03, mix(ice, shade, 0.55), 0.4 + R() * 0.45]; }],
          [12, (R, j) => { const [x, y] = facets[j % 3](R()); return dot(R, x, y, mix(ice, WHITE, 0.4), 0.7, 0.003); }],
          [10, (R) => circleAt(R, 0, 0.3, 0.52, mix(ice, shade, 0.3), 0.55, 0.01)],
          [8, (R) => [gauss(R) * 0.05, 0.3 + gauss(R) * 0.1, 0.03, mix(ice, WHITE, 0.7), 0.6 + R() * 1.1]],
          [34, (R, j) => {
            const k = j % 7, y = -0.4 - k * 0.088, half = 0.3 + k * 0.125;
            const riser = R() < 0.14, x = riser ? Math.sign(R() - 0.5) * half : (R() * 2 - 1) * half;
            return dot(R, x, riser ? y - R() * 0.06 : y, mix(ice, shade, k / 6), 1.05 - k * 0.06, 0.004);
          }],
          [6, stars(shade, 0.6)]
        ];
      }
    },
    'SC-05': {
      name: 'Ngengat Emas', colors: ['#f4e3b2', '#c79a55'],
      parts(pale, gold) {
        const fore = catmull([[0.04, 0.12], [0.3, 0.46], [0.66, 0.68], [1.02, 0.7], [0.94, 0.4], [0.68, 0.16], [0.34, 0.04], [0.06, 0.0]], 8);
        const hind = catmull([[0.05, -0.02], [0.42, -0.05], [0.72, -0.22], [0.72, -0.48], [0.5, -0.68], [0.3, -0.58], [0.14, -0.34], [0.04, -0.14]], 8);
        const eF = polyline(fore, true), eH = polyline(hind, true), fF = fillPoly(fore), fH = fillPoly(hind);
        const side = (j) => (j % 2 ? 1 : -1);
        const tone = (x, y) => mix(gold, pale, clamp(Math.hypot(x, y) * 1.05, 0, 1));
        return [
          [32, (R, j) => { const e = R() < 0.6 ? eF : eH; const [x, y] = e(R()); return dot(R, x * side(j), y, mix(pale, WHITE, 0.2), 1.0 + R() * 0.4, 0.004); }],
          [28, (R, j) => { const f = R() < 0.6 ? fF : fH; let [x, y] = f(R); if (R() < 0.4) { x *= 0.55; y *= 0.6; } return [x * side(j), y, gauss(R) * 0.025, tone(x, y), 0.4 + R() * 0.55]; }],
          [16, (R, j) => {
            const k = Math.floor(R() * 11), src = k < 7 ? fore : hind, p = src[Math.floor((k < 7 ? k / 7 : (k - 7) / 4) * (src.length * 0.62) + src.length * 0.1)];
            const t = R(), bend = Math.sin(t * Math.PI) * 0.03;
            return dot(R, (0.03 + (p[0] - 0.03) * t * 0.96) * side(j), 0.0 + p[1] * t * 0.96 + bend, mix(gold, pale, t), 0.6, 0.003);
          }],
          [8, (R, j) => { const spot = j % 4 < 2 ? [0.66, 0.46, 0.075] : [0.45, -0.37, 0.058]; const a = R() * Math.PI * 2, rr = R() < 0.65 ? spot[2] : Math.sqrt(R()) * spot[2] * 0.4; return dot(R, (spot[0] + Math.cos(a) * rr) * side(j), spot[1] + Math.sin(a) * rr, mix(pale, WHITE, 0.6), 0.9, 0.003); }],
          [9, (R) => { const a = R() * Math.PI * 2, r = Math.sqrt(R()); return [Math.cos(a) * r * 0.05, -0.09 + Math.sin(a) * r * 0.32, 0.03, gold, 0.8 + R() * 0.6]; }],
          [5, (R, j) => { const t = R(); return dot(R, (0.02 + 0.2 * t + 0.06 * t * t) * side(j), 0.2 + 0.5 * t - 0.08 * t * t * t, pale, t > 0.92 ? 1.6 : 0.6, 0.004); }],
          [2, stars(pale, 0.5)]
        ];
      }
    },
    'SC-06': {
      name: 'Mahkota Uap', colors: ['#b08a5a', '#bfefff'],
      parts(bronze, ice) {
        const gears = [[0, -0.3, 0.38, 14], [-0.68, -0.4, 0.25, 10], [0.68, -0.4, 0.25, 10]];
        const paths = gears.map((g) => gearPath(g[0], g[1], g[2], g[3], 0.1));
        const spikes = [[-0.64, 0.42], [-0.32, 0.58], [0, 0.78], [0.32, 0.58], [0.64, 0.42]];
        const gemShape = spikes.map(([x, h]) => [[x, 0.1], [x + 0.085, 0.2], [x + 0.06, h - 0.08], [x, h + 0.06], [x - 0.06, h - 0.08], [x - 0.085, 0.2]]);
        const gemEdge = gemShape.map((s) => polyline(s, true)), gemFill = gemShape.map((s) => fillPoly(s));
        return [
          [28, (R) => { const i = R() < 0.5 ? 0 : (R() < 0.5 ? 1 : 2); const [x, y] = paths[i](R()); return dot(R, x, y, bronze, 1.05, 0.004); }],
          [14, (R) => { const g = gears[R() < 0.5 ? 0 : (R() < 0.5 ? 1 : 2)]; if (R() < 0.5) return circleAt(R, g[0], g[1], g[2] * (R() < 0.6 ? 0.62 : 0.2), mix(bronze, WHITE, 0.15), 0.7, 0.004); const a = Math.floor(R() * 6) * Math.PI / 3, t = 0.2 + R() * 0.42; return dot(R, g[0] + Math.cos(a) * g[2] * t, g[1] + Math.sin(a) * g[2] * t, bronze, 0.65, 0.004); }],
          [8, (R) => { const x = (R() * 2 - 1) * 0.82; return dot(R, x, 0.1 - x * x * 0.09, mix(bronze, WHITE, 0.3), 1.0, 0.006); }],
          [24, (R, j) => { const k = j % 5; if (R() < 0.66) { const [x, y] = gemEdge[k](R()); return dot(R, x, y, mix(ice, WHITE, 0.25), 1.05, 0.003); } const [x, y] = gemFill[k](R); return [x, y, 0, mix(ice, [0.2, 0.45, 0.7], 0.4), 0.55]; }],
          [22, (R, j) => { const k = j % 5, s = R(); const x0 = -0.56 + k * 0.28; return [x0 + 0.09 * Math.sin(s * 7 + k * 1.7) + gauss(R) * 0.025 * (1 + s * 2), 0.6 + s * 0.62, gauss(R) * 0.05, mix(ice, [0.55, 0.62, 0.72], s), (1 - s) * 0.8 + 0.25]; }],
          [4, stars(ice, 0.55)]
        ];
      }
    },
    'SC-07': {
      name: 'Medali Jam', colors: ['#c9a15a', '#ffb45a'],
      parts(brass, glow) {
        const rim = gearPath(0, 0, 0.9, 40, 0.035);
        const g1 = gearPath(-0.34, 0.14, 0.13, 9, 0.14), g2 = gearPath(0.3, -0.28, 0.17, 11, 0.12);
        const seg = (R, a, r0, r1, color, size, wid) => { const t = r0 + R() * (r1 - r0), w = gauss(R) * (wid || 0.004); return [Math.cos(a) * t - Math.sin(a) * w, Math.sin(a) * t + Math.cos(a) * w, 0, color, size]; };
        return [
          [22, (R) => { const [x, y] = rim(R()); return dot(R, x, y, brass, 0.9, 0.004); }],
          [20, (R, j) => { const k = j % 6; const r = [0.8, 0.8, 0.62, 0.62, 0.32, 0.075][k]; return circleAt(R, 0, 0, r, mix(brass, glow, 1 - r), 0.75, 0.003); }],
          [14, (R, j) => seg(R, (j % 12) * Math.PI / 6, j % 36 < 12 ? 0.62 : 0.66, 0.78, mix(brass, WHITE, 0.35), 0.95)],
          [10, (R, j) => seg(R, (j % 8) * Math.PI / 4 + 0.39, 0.1, 0.3, brass, 0.65)],
          [12, (R, j) => (j % 5 < 2 ? seg(R, Math.PI * 0.83, 0, 0.42, mix(glow, WHITE, 0.45), 1.15, 0.012) : seg(R, Math.PI * 0.17, 0, 0.6, mix(glow, WHITE, 0.45), 1.0, 0.008))],
          [12, (R) => { const [x, y] = (R() < 0.45 ? g1 : g2)(R()); return dot(R, x, y, mix(brass, glow, 0.4), 0.7, 0.003); }],
          [10, (R) => [gauss(R) * 0.06, gauss(R) * 0.06, 0.02, mix(glow, WHITE, R() * 0.5), 0.6 + R() * 1.1]]
        ];
      }
    },
    'SC-08': {
      name: 'Cincin Dua Dunia', colors: ['#8b6cff', '#35d0ff'],
      parts(stone, tech) {
        const S = rng(808);
        const lumps = [];
        for (let i = 0; i < 16; i++) { const a = Math.PI * 0.56 + (i / 15) * Math.PI * 0.88; lumps.push({ a, r: 0.76 + (S() - 0.5) * 0.09, s: 0.045 + S() * 0.05 }); }
        const bits = [];
        for (let i = 0; i < 14; i++) { const top = i < 7; bits.push({ x: (S() - 0.5) * 0.34, y: (top ? 1 : -1) * (0.7 + S() * 0.34), s: 0.012 + S() * 0.03, left: S() < 0.5 }); }
        return [
          [36, (R, j) => { const l = lumps[j % 16], a = R() * Math.PI * 2, r = Math.sqrt(R()) * l.s; return [Math.cos(l.a) * l.r + Math.cos(a) * r * 1.3, Math.sin(l.a) * l.r + Math.sin(a) * r, gauss(R) * 0.04, mix(stone, [0.18, 0.12, 0.3], R() * 0.55), 0.55 + R() * 0.8]; }],
          [8, (R) => { const a = Math.PI * 0.56 + R() * Math.PI * 0.88; return dot(R, Math.cos(a) * 0.86, Math.sin(a) * 0.86, mix(stone, WHITE, 0.3), 0.8, 0.012); }],
          [30, (R, j) => {
            const ring = j % 3, r = 0.68 + ring * 0.1; let t = R();
            if (ring === 1) t = (Math.floor(t * 9) + 0.14 + R() * 0.72) / 9;
            const a = -Math.PI * 0.43 + t * Math.PI * 0.86;
            return dot(R, Math.cos(a) * r, Math.sin(a) * r, mix(tech, WHITE, ring === 2 ? 0.25 : 0), ring === 1 ? 1.1 : 0.75, 0.0035);
          }],
          [12, (R, j) => { const a = -Math.PI * 0.4 + (j % 11) * Math.PI * 0.08, r = 0.68 + R() * 0.2; return [Math.cos(a) * r, Math.sin(a) * r, 0, tech, 0.55]; }],
          [10, (R, j) => { const b = bits[j % 14]; return [b.x + (R() - 0.5) * b.s * 2, b.y + (R() - 0.5) * b.s * 2, 0, b.left ? stone : tech, 0.8]; }],
          [4, stars(mix(stone, tech, 0.5), 0.55)]
        ];
      }
    },
    'SC-09': {
      name: 'Gerbang Udara Tipis', colors: ['#9fe8ff', '#fff1c9'],
      parts(ice, cream) {
        const gate = [[-0.62, -0.72], [-0.62, 0.36], [-0.37, 0.74], [0, 1.02], [0.37, 0.74], [0.62, 0.36], [0.62, -0.72]];
        const g0 = polyline(gate, false), g1 = polyline(gate.map(([x, y]) => [x * 0.86, (y + 0.72) * 0.9 - 0.72]), false);
        return [
          [30, (R, j) => { const [x, y] = (j % 3 === 0 ? g1 : g0)(R()); return dot(R, x, y, mix(ice, cream, clamp(y * 0.5 + 0.2, 0, 1)), j % 3 === 0 ? 0.65 : 1.1, 0.004); }],
          [40, (R, j) => {
            const arm = j % 3, r = Math.pow(R(), 0.8) * 0.45, a = arm * 2.0944 + r * 9.5 + gauss(R) * (0.12 + r * 0.5);
            return [Math.cos(a) * r, 0.08 + Math.sin(a) * r * 0.92, gauss(R) * 0.03, mix(cream, ice, clamp(r / 0.42, 0, 1)), (0.46 - r) * 2.2 + 0.35];
          }],
          [8, (R) => [gauss(R) * 0.04, 0.08 + gauss(R) * 0.04, 0.02, mix(cream, WHITE, 0.6), 0.8 + R()]],
          [6, (R) => dot(R, (R() * 2 - 1) * 0.74, -0.73, ice, 0.8, 0.006)],
          [12, (R) => { const x = (R() * 2 - 1) * 1.22; return [x, -0.76 - Math.abs(gauss(R)) * 0.07 + Math.sin(x * 5) * 0.03, gauss(R) * 0.08, mix(ice, [0.25, 0.4, 0.55], 0.45), 0.5 + R() * 0.6]; }],
          [4, stars(cream, 0.6)]
        ];
      }
    },
    'SC-10': {
      name: 'Bintang Mahkota', colors: ['#e8e2d0', '#e9c98f'],
      parts(silver, gold) {
        const cells = [];
        for (let ix = -9; ix <= 9; ix++) for (let iy = -9; iy <= 9; iy++) {
          const x = ix / 9.4, y = iy / 9.4;
          if (Math.pow(Math.abs(x), 2 / 3) + Math.pow(Math.abs(y), 2 / 3) <= 1.02) cells.push([x * 1.08, y * 1.08]);
        }
        const tone = (x, y) => mix(gold, silver, clamp(Math.hypot(x, y) * 1.2, 0, 1));
        return [
          [46, (R, j) => { const c = cells[j % cells.length]; const near = 1 - clamp(Math.hypot(c[0], c[1]), 0, 1); return [c[0] + gauss(R) * 0.007, c[1] + gauss(R) * 0.007, 0, tone(c[0], c[1]), 0.6 + near * 0.9]; }],
          [28, (R) => { const t = R() * Math.PI * 2, x = Math.pow(Math.cos(t), 3) * 1.16, y = Math.pow(Math.sin(t), 3) * 1.16; return dot(R, x, y, mix(silver, WHITE, 0.3), 1.0, 0.004); }],
          [12, (R) => circleAt(R, 0, 0, 0.6, gold, 0.6, 0.003)],
          [10, (R) => [gauss(R) * 0.055, gauss(R) * 0.055, 0.03, mix(gold, WHITE, R() * 0.6), 0.6 + R() * 1.2]],
          [4, stars(silver, 0.55)]
        ];
      }
    }
  };

  const cache = new Map();
  function build(id, n) {
    const key = id + '|' + n;
    if (cache.has(key)) return cache.get(key);
    const def = SHAPES[id] || SHAPES.LOGO;
    const parts = def.parts(hex(def.colors[0]), hex(def.colors[1]));
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    const total = parts.reduce((a, p) => a + p[0], 0);
    const R = rng(7 + id.length * 131 + id.charCodeAt(id.length - 1));
    const counts = parts.map((p) => Math.floor((n * p[0]) / total));
    counts[0] += n - counts.reduce((a, c) => a + c, 0);
    let i = 0;
    parts.forEach((p, k) => {
      for (let j = 0; j < counts[k]; j++, i++) {
        const o = p[1](R, j, counts[k]);
        pos[i * 3] = o[0]; pos[i * 3 + 1] = o[1]; pos[i * 3 + 2] = o[2];
        col[i * 3] = o[3][0]; col[i * 3 + 1] = o[3][1]; col[i * 3 + 2] = o[3][2];
        size[i] = o[4];
      }
    });
    // shuffle so that a morph moves particles from everywhere to everywhere
    const S = rng(99);
    for (let a = n - 1; a > 0; a--) {
      const b = Math.floor(S() * (a + 1));
      for (let k = 0; k < 3; k++) {
        let t = pos[a * 3 + k]; pos[a * 3 + k] = pos[b * 3 + k]; pos[b * 3 + k] = t;
        t = col[a * 3 + k]; col[a * 3 + k] = col[b * 3 + k]; col[b * 3 + k] = t;
      }
      const t = size[a]; size[a] = size[b]; size[b] = t;
    }
    const out = { pos, col, size };
    cache.set(key, out);
    while (cache.size > 6) cache.delete(cache.keys().next().value);
    return out;
  }

  // ---------- three.js objects ----------
  const POINT_VERT = `
    attribute vec3 aTo; attribute vec3 cFrom; attribute vec3 cTo; attribute float aSeed; attribute float aSize; attribute float sTo;
    uniform float uMix, uTime, uBeat, uPix;
    varying vec3 vColor; varying float vFade;
    void main() {
      float t = clamp((uMix - aSeed * 0.35) / 0.65, 0.0, 1.0);
      t = t * t * (3.0 - 2.0 * t);
      vec3 p = mix(position, aTo, t);
      float sw = sin(t * 3.14159265);
      float ang = sw * (aSeed - 0.5) * 2.4;
      p.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * p.xz;
      p += sw * 0.3 * vec3(sin(aSeed * 91.0 + uTime), cos(aSeed * 57.0 + uTime * 1.3), sin(aSeed * 33.0 + uTime * 0.7));
      p.xy += 0.006 * vec2(sin(uTime * 0.9 + aSeed * 40.0), cos(uTime * 0.7 + aSeed * 23.0));
      p *= 1.0 + 0.012 * sin(uTime * 1.1) + uBeat * 0.035;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      float s = mix(aSize, sTo, t);
      float tw = 0.82 + 0.18 * sin(uTime * (1.3 + aSeed * 2.0) + aSeed * 61.0);
      gl_PointSize = min(48.0, s * uPix * (1.0 + uBeat * 0.35) / max(1.0, -mv.z));
      vColor = mix(cFrom, cTo, t) * (tw + uBeat * 0.3);
      vFade = 1.0 - sw * 0.25;
    }`;
  const POINT_FRAG = `
    uniform float uOpacity;
    varying vec3 vColor; varying float vFade;
    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float d = dot(c, c);
      if (d > 0.25) discard;
      float a = smoothstep(0.25, 0.02, d);
      gl_FragColor = vec4(vColor, a * uOpacity * vFade);
    }`;
  const SKY_VERT = `
    uniform vec3 cA, cB, cBase; uniform float uTime, uBeat;
    varying vec3 vColor;
    float h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
    float noise(vec3 p) {
      vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    void main() {
      vec3 d = normalize(position);
      float n = noise(d * 2.3 + vec3(0.0, uTime * 0.012, 0.0)) * 0.62 + noise(d * 5.1 - vec3(uTime * 0.01)) * 0.38;
      float m = noise(d * 1.6 + vec3(4.0, 1.0, uTime * 0.008));
      float cloud = smoothstep(0.46, 0.82, n);
      float up = smoothstep(-0.15, 0.85, d.y);
      vColor = cBase + cA * cloud * (0.1 + uBeat * 0.035) + cB * smoothstep(0.5, 0.85, m) * 0.085 + mix(cA, cB, up) * up * 0.028;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;
  const SKY_FRAG = 'varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.0); }';
  const AURA_FRAG = `
    uniform vec3 uColor; uniform float uAlpha; varying vec2 vUv;
    void main() { float d = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), 2.2); gl_FragColor = vec4(uColor, a * uAlpha); }`;
  const UV_VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';

  const S = { tier: 14000, shape: 'LOGO', manual: null, on: true, nebula: true, ripple: true, mix: 1, dur: 2.4, pulse: 0, lastBeat: -1, fpsAcc: 0, fpsN: 0, lowWindows: 0, ready: false, timer: 0 };
  let root = null, points = null, sky = null, aura = null, rings = [], ringIdx = 0;
  const skyTarget = { a: null, b: null };
  const UNI = () => ({ uMix: { value: 1 }, uTime: { value: 0 }, uBeat: { value: 0 }, uPix: { value: 600 }, uOpacity: { value: 0.85 } });

  function makeGeometry(n, from, to) {
    const g = new THREE.BufferGeometry();
    const seed = new Float32Array(n), R = rng(5);
    for (let i = 0; i < n; i++) seed[i] = R();
    const base = baseSize(n);
    const sFrom = new Float32Array(n), sTo = new Float32Array(n);
    for (let i = 0; i < n; i++) { sFrom[i] = from.size[i] * base; sTo[i] = to.size[i] * base; }
    g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(from.pos), 3));
    g.setAttribute('aTo', new THREE.BufferAttribute(Float32Array.from(to.pos), 3));
    g.setAttribute('cFrom', new THREE.BufferAttribute(Float32Array.from(from.col), 3));
    g.setAttribute('cTo', new THREE.BufferAttribute(Float32Array.from(to.col), 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(sFrom, 1));
    g.setAttribute('sTo', new THREE.BufferAttribute(sTo, 1));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    return g;
  }
  function cloud(n) {
    const R = rng(1234), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const u = R() * 2 - 1, th = R() * Math.PI * 2, q = Math.sqrt(1 - u * u), r = 0.6 + Math.pow(R(), 0.5) * 2.2;
      pos[i * 3] = q * Math.cos(th) * r; pos[i * 3 + 1] = u * r * 0.7; pos[i * 3 + 2] = q * Math.sin(th) * r * 0.5;
      col[i * 3] = 0.45; col[i * 3 + 1] = 0.65; col[i * 3 + 2] = 0.95;
      size[i] = 0.4 + R() * 0.7;
    }
    return { pos, col, size };
  }
  // where the particles are right now (so a new morph starts from the current picture)
  function snapshot() {
    const g = points.geometry, n = S.tier;
    const a = g.attributes, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    const base = baseSize(n);
    for (let i = 0; i < n; i++) {
      let t = clamp((S.mix - a.aSeed.array[i] * 0.35) / 0.65, 0, 1);
      t = t * t * (3 - 2 * t);
      for (let k = 0; k < 3; k++) {
        pos[i * 3 + k] = a.position.array[i * 3 + k] + (a.aTo.array[i * 3 + k] - a.position.array[i * 3 + k]) * t;
        col[i * 3 + k] = a.cFrom.array[i * 3 + k] + (a.cTo.array[i * 3 + k] - a.cFrom.array[i * 3 + k]) * t;
      }
      size[i] = (a.aSize.array[i] + (a.sTo.array[i] - a.aSize.array[i]) * t) / base;
    }
    return { pos, col, size };
  }
  function swapGeometry(from, to, mixValue, duration) {
    const old = points.geometry;
    points.geometry = makeGeometry(S.tier, from, to);
    old.dispose();
    S.mix = mixValue; S.dur = duration || 2.4;
    points.material.uniforms.uMix.value = mixValue;
  }

  function setColors(id) {
    const def = SHAPES[id] || SHAPES.LOGO;
    skyTarget.a = new THREE.Color(def.colors[0]); skyTarget.b = new THREE.Color(def.colors[1]);
  }
  function morphTo(id, duration) {
    if (!S.ready || !SHAPES[id]) return;
    if (id === S.shape) return;
    const from = snapshot();
    S.shape = id;
    swapGeometry(from, build(id, S.tier), 0, duration);
    setColors(id);
    IH.ui.refresh('semesta');
  }
  function wanted() {
    if (S.manual) return S.manual;
    const c = IH.score && IH.score.suggested();
    return c && SHAPES[c.sc] ? c.sc : 'LOGO';
  }
  function schedule(ms) { clearTimeout(S.timer); S.timer = setTimeout(() => morphTo(wanted()), ms === undefined ? 350 : ms); }

  function setTier(n, quiet) {
    n = Math.round(n);
    if (!S.ready || !okTier(n) || n === S.tier) return;
    S.tier = n;
    cache.clear();
    const shape = build(S.shape, n);
    swapGeometry(shape, shape, 1, 1);
    if (!quiet) { IH.ui.refresh('semesta'); IH.ui.refresh('batas'); }
  }

  function defaultTier() {
    try {
      const saved = JSON.parse(localStorage.getItem('ih-batas') || 'null');
      if (saved && okTier(saved.tier)) return Math.round(saved.tier);
    } catch (e) {}
    return window.innerWidth < 768 ? 14000 : 30000;
  }

  function init() {
    S.tier = defaultTier();
    root = new THREE.Group();
    const material = new THREE.ShaderMaterial({ uniforms: UNI(), vertexShader: POINT_VERT, fragmentShader: POINT_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    points = new THREE.Points(makeGeometry(S.tier, cloud(S.tier), build('LOGO', S.tier)), material);
    points.frustumCulled = false;
    root.add(points);
    root.position.set(0, 3, -22);
    cosmicGroup.add(root);
    S.mix = 0; S.dur = 2.8; material.uniforms.uMix.value = 0;

    sky = new THREE.Mesh(new THREE.SphereGeometry(90, 48, 32), new THREE.ShaderMaterial({
      uniforms: { cA: { value: new THREE.Color('#22d3ee') }, cB: { value: new THREE.Color('#f59e0b') }, cBase: { value: new THREE.Color(0x040712) }, uTime: { value: 0 }, uBeat: { value: 0 } },
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false
    }));
    sky.renderOrder = -10; sky.frustumCulled = false;
    cosmicGroup.add(sky);

    aura = new THREE.Mesh(new THREE.CircleGeometry(4.6, 48), new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color('#22d3ee') }, uAlpha: { value: 0.16 } },
      vertexShader: UV_VERT, fragmentShader: AURA_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    aura.rotation.x = -Math.PI / 2; aura.position.y = -0.074;
    floorGroup.add(aura);
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.975, 1.0, 72), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = -0.07; ring.visible = false;
      floorGroup.add(ring);
      rings.push(ring);
    }
    setColors('LOGO');
    S.shape = 'LOGO';
    S.ready = true;
    S.timer = setTimeout(() => morphTo(wanted(), 2.6), 3600);
  }

  function ripple() {
    if (!S.ripple) return;
    const r = rings[ringIdx++ % rings.length];
    r.visible = true; r.scale.setScalar(1.1);
    r.material.color.copy(skyTarget.a); r.material.opacity = 0.5;
  }

  const ndc = new THREE.Vector3(), dir = new THREE.Vector3(), target = new THREE.Vector3(), q = new THREE.Quaternion();
  let scaleNow = 5;
  const baseTo = new THREE.Color();
  function frame(f) {
    if (!S.ready) return;
    const dt = f.dt, t = f.t;
    const live = !IH.directorActive;
    points.visible = S.on && live;
    sky.visible = S.nebula && live && lightModeIdx === 0;
    aura.visible = S.ripple && live;

    // beat pulse from the soundtrack
    const b = IH.score && IH.score.beat();
    if (b) {
      if (b.count !== S.lastBeat) { S.lastBeat = b.count; S.pulse = b.down ? 1 : 0.45; if (b.down) ripple(); }
    }
    S.pulse *= Math.exp(-dt * 4.5);
    const lv = IH.score && IH.score.levels();

    const u = points.material.uniforms;
    if (S.mix < 1) { S.mix = Math.min(1, S.mix + dt / S.dur); u.uMix.value = S.mix; }
    u.uTime.value = t; u.uBeat.value = S.pulse;
    u.uOpacity.value = (IH.immersive ? 0.95 : 0.3) + (lv ? Math.min(0.15, lv.low * 0.2) : 0);   // softer behind the character while the UI is up
    const bufH = renderer.domElement.height;
    u.uPix.value = bufH / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));

    const su = sky.material.uniforms;
    su.uTime.value = t; su.uBeat.value = S.pulse;
    const k = Math.min(1, dt * 1.6);
    su.cA.value.lerp(skyTarget.a, k); su.cB.value.lerp(skyTarget.b, k);
    if (IH.stageBase) su.cBase.value.lerp(baseTo.setRGB(...IH.stageBase), Math.min(1, dt * 3));
    aura.material.uniforms.uColor.value.lerp(skyTarget.a, k);
    aura.material.uniforms.uAlpha.value = 0.13 + S.pulse * 0.1 + (lv ? lv.mid * 0.12 : 0);
    rings.forEach((r) => {
      if (!r.visible) return;
      r.scale.addScalar(dt * 4.2);
      r.material.opacity -= dt * 0.34;
      if (r.material.opacity <= 0.01) r.visible = false;
    });

    // hang the constellation behind the characters, inside the free part of the screen
    const band = getFreeBand(), H = window.innerHeight;
    const py = band.top + band.height * (IH.immersive ? 0.34 : 0.3);
    camera.updateMatrixWorld();
    ndc.set((band.left + band.right) / window.innerWidth - 1, 1 - (2 * py) / H, 0.5).unproject(camera);
    dir.copy(ndc).sub(camera.position).normalize();
    const dist = orb.dist + 22;
    target.copy(camera.position).addScaledVector(dir, dist);
    cosmicGroup.updateMatrixWorld();
    cosmicGroup.worldToLocal(target);
    root.position.lerp(target, Math.min(1, dt * 5));
    cosmicGroup.getWorldQuaternion(q).invert();
    root.quaternion.copy(q).multiply(camera.quaternion);
    const halfH = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const want = Math.min(halfH * camera.aspect * (band.width / window.innerWidth) * 0.86, halfH * 0.55) * (IH.immersive ? 1.08 : 1);
    scaleNow += (want - scaleNow) * Math.min(1, dt * 3);
    root.scale.setScalar(scaleNow);
    u.uPix.value *= scaleNow;

    // step back one tier when the device cannot keep up even at reduced resolution
    if (!IH.testing && live && S.on) {
      S.fpsAcc += f.raw || dt; S.fpsN++;
      if (S.fpsAcc >= 4) {
        const fps = S.fpsN / S.fpsAcc; S.fpsAcc = 0; S.fpsN = 0;
        S.lowWindows = (fps < 24 && qualityScale <= 0.75) ? S.lowWindows + 1 : 0;
        const lower = TIERS.filter((n) => n < S.tier).pop();
        if (S.lowWindows >= 2 && lower) { S.lowWindows = 0; setTier(lower); IH.ui.toast('Partikel dikurangi agar tetap mulus.'); }
      }
    }
  }

  function buildPanel(box) {
    const { el, btn } = IH.ui;
    box.append(el('p', 'ih-note', 'Langit partikel berubah bentuk mengikuti adegan lagu yang sedang cocok dengan pintu dan fase.'));
    const grid = el('div', 'ih-row');
    const chip = (id, label) => {
      const b = btn(label, '', () => { S.manual = id; morphTo(wanted()); setTimeout(() => IH.ui.refresh('semesta'), 60); });
      b.setAttribute('aria-pressed', String(S.manual === id));
      return b;
    };
    grid.append(chip(null, 'Otomatis'));
    Object.entries(SHAPES).forEach(([id, d]) => grid.append(chip(id, d.name)));
    box.append(el('div', 'ih-label', 'Bentuk langit'), grid);
    const row = el('div', 'ih-row');
    const flag = (label, key) => {
      const b = btn(`${label}: ${S[key] ? 'aktif' : 'mati'}`, '', () => { S[key] = !S[key]; IH.ui.refresh('semesta'); });
      b.setAttribute('aria-pressed', String(S[key]));
      return b;
    };
    row.append(flag('Partikel', 'on'), flag('Nebula', 'nebula'), flag('Riak lantai', 'ripple'));
    box.append(row);
    box.append(el('p', 'ih-note', `${S.tier.toLocaleString('id-ID')} partikel. Batas perangkat ini bisa diukur di Uji Batas.`));
  }

  IH.ui.register({ id: 'semesta', label: 'Semesta', title: 'Semesta partikel', build: buildPanel });
  IH.on('boot', init);
  IH.on('frame', frame);
  IH.on('hud', () => { if (S.ready) schedule(); });
  IH.on('cue', () => { if (S.ready) schedule(120); });
  IH.on('stage', () => { if (S.ready) schedule(); });

  IH.semesta = {
    TIERS, SHAPES: Object.keys(SHAPES),
    get tier() { return S.tier; },
    get shape() { return S.shape; },
    setTier, morphTo, ripple,
    setShape(id) { S.manual = id; morphTo(wanted()); },
    setVisible(v) { S.on = v; },
    build
  };
})();

// ---- 3
// IMERSIF: hide the interface, glide the camera, let the stage and the score breathe.
(function () {
  'use strict';
  const IH = window.IH;
  let card = null, hint = null, st = null, lock = null, down = null, timers = [], scoreByUs = false;

  function build() {
    const { el } = IH.ui;
    card = el('div'); card.id = 'ih-title-card';
    card.append(el('div', 'k'), el('div', 't'), el('div', 's'));
    hint = el('div', '', 'Ketuk layar untuk kembali'); hint.id = 'ih-hint';
    document.body.append(card, hint);
  }

  function info() {
    const cfg = DOORS[currentDoorIdx];
    const phase = getShownPhaseIdx();
    const data = cfg.phases[Math.min(phase, cfg.phases.length - 1)];
    const cue = IH.score && IH.score.suggested();
    return {
      k: `Pintu ${cfg.door}, ${cfg.name}`,
      t: data ? data.title.replace(/^FASE \d (\w)(\w*)/, (x, a, b) => `Fase ${phase + 1} ${a}${b.toLowerCase()}`).replace(' • ', ', ') : cfg.name,
      s: IH.score && IH.score.enabled && cue ? `${cue.title}` : ''
    };
  }
  function showCard() {
    if (!card || !IH.immersive) return;
    const d = info();
    card.querySelector('.k').textContent = d.k;
    card.querySelector('.t').textContent = d.t;
    card.querySelector('.s').textContent = d.s;
    card.classList.add('show');
    clearTimeout(timers[0]);
    timers[0] = setTimeout(() => card.classList.remove('show'), 6000);
  }

  async function wakeLock(on) {
    try {
      if (on && navigator.wakeLock && !lock) lock = await navigator.wakeLock.request('screen');
      else if (!on && lock) { await lock.release(); lock = null; }
    } catch (e) { lock = null; }
  }

  function enter() {
    if (IH.immersive || IH.directorActive) return;
    IH.ui.close();
    IH.immersive = true;
    document.body.classList.add('ih-immersive');
    st = { t: 0, yaw: null, pitch: null, dist: null, offY: 0, offP: 0, offD: 0, fit: null, beats: 0, lastBeat: -1, since: 0, fitAt: 0 };
    camPresetIdx = 0;
    requestAnimationFrame(() => { try { adjustCameraForMode(); st.fit = { dist: orb.goalDist, y: orb.goalY }; } catch (e) {} });
    // the score joins the immersive view; if this view switched it on, leaving switches it off again
    scoreByUs = false;
    if (IH.score && !IH.score.enabled) { IH.score.setEnabled(true); scoreByUs = IH.score.enabled; }
    showCard();
    hint.classList.add('show');
    clearTimeout(timers[1]);
    timers[1] = setTimeout(() => hint.classList.remove('show'), 3500);
    wakeLock(true);
    IH.ui.setDockState('imersif', true);
  }
  function exit() {
    if (!IH.immersive) return;
    IH.immersive = false;
    document.body.classList.remove('ih-immersive');
    card.classList.remove('show'); hint.classList.remove('show');
    wakeLock(false);
    if (scoreByUs) { scoreByUs = false; IH.score.setEnabled(false); }
    IH.ui.setDockState('imersif', false);
    requestAnimationFrame(() => { try { adjustCameraForMode(); } catch (e) {} });
  }
  const toggle = () => (IH.immersive ? exit() : enter());

  function frame(f) {
    if (!IH.immersive || !st || !st.fit) return;
    st.t += f.dt; st.since += f.dt;
    // keep whatever the viewer dragged or pinched on top of the automatic glide
    if (st.yaw !== null) { st.offY += orb.goalYaw - st.yaw; st.offP += orb.goalPitch - st.pitch; st.offD += orb.goalDist - st.dist; }
    st.offY *= 1 - Math.min(1, f.dt * 0.04);
    if (st.t - st.fitAt > 1.2) {
      st.fitAt = st.t;
      const fit = computeStageFit();
      if (fit) st.fit = { dist: fit.dist, y: fit.y };
      applyViewOffset();
    }
    st.yaw = 0.18 + 0.75 * Math.sin(st.t * 0.085) + st.offY;
    st.pitch = Math.max(-0.1, Math.min(0.9, 0.12 + 0.07 * Math.sin(st.t * 0.12 + 1.4) + st.offP));
    st.dist = Math.max(2.8, Math.min(32, st.fit.dist * (1.0 + 0.07 * Math.sin(st.t * 0.06 + 0.6)) + st.offD));
    orb.goalYaw = st.yaw; orb.goalPitch = st.pitch; orb.goalDist = st.dist; orb.goalY = st.fit.y;

    // a signature action about every 16 beats (every 12 s when the music is off)
    const b = IH.score && IH.score.beat();
    if (b) { if (b.count !== st.lastBeat) { st.lastBeat = b.count; st.beats++; } }
    if (st.beats >= 16 || (!b && st.since > 12)) { st.beats = 0; st.since = 0; triggerProfessionAction(); }
  }

  function wire() {
    build();
    window.addEventListener('pointerdown', (e) => { if (IH.immersive) down = { x: e.clientX, y: e.clientY, at: performance.now() }; }, true);
    window.addEventListener('pointerup', (e) => {
      if (!IH.immersive || !down) return;
      const tap = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 9 && performance.now() - down.at < 600 && !orb.isPinching;
      down = null;
      if (tap) { orb.moved = true; exit(); }   // "moved" stops the stage from also treating this as a tap on a character
    }, true);
  }

  IH.ui.register({ id: 'imersif', label: 'Imersif', title: 'Mode Imersif (tombol I)', action: () => toggle() });
  IH.on('boot', wire);
  IH.on('frame', frame);
  IH.on('cue', () => { if (IH.immersive) showCard(); });
  IH.on('hud', () => { if (IH.immersive) { if (st) st.fitAt = st.t - 1.0; showCard(); } });

  IH.imersif = { enter, exit, toggle };
})();

// ---- 4
// BENGKEL: free creations on top of the canon (colors, pet, halo, nickname). Canon data is never edited.
(function () {
  'use strict';
  const IH = window.IH;
  const PAINTS = [
    ['Klasik', '#2f6bff', '#9aa3b5', '#ff4632'], ['Damkar', '#e8322a', '#c9ced8', '#ffd23f'],
    ['Kebun', '#1fbf75', '#3b3f4a', '#ffd23f'], ['Senja', '#ff8a1f', '#5b6270', '#36d6ff'],
    ['Anggur', '#9b5cff', '#c9ced8', '#ff5ca8'], ['Panda', '#f2f4f7', '#2b2f38', '#ff4632'],
    ['Mint', '#00b3a4', '#f2f2f2', '#ff7a00'], ['Permen', '#ff7ab6', '#ffd6ea', '#7ad7ff'],
    ['Malam', '#3b3f4a', '#1d2230', '#36ff9b'], ['Emas', '#f2c230', '#8a6d1f', '#ff4632'],
    ['Laut', '#1677c9', '#7fd3ff', '#ffe066'], ['Jingga', '#2b2e36', '#ff5a1f', '#ffd23f']
  ];
  const PETS = [['none', 'Tanpa'], ['tiktik', 'Tik-Tik'], ['kupu', 'Kupu'], ['bintang', 'Bintang']];
  const PHASES = ['Baby', 'Teen', 'Adult', 'Elder'];
  const KEYS = ['primary', 'secondary', 'core', 'wing'];
  const KEY_LABEL = { primary: 'Utama', secondary: 'Aksen', core: 'Inti', wing: 'Sayap' };

  const DRAFT = 'ih-kreasi', SHELF = 'ih-rak';
  const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const isHex = (s) => typeof s === 'string' && /^#[0-9a-fA-F]{6}$/.test(s);
  const toHex = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0').slice(-6);
  const toInt = (h) => parseInt(h.slice(1), 16);
  const lighten = (h, t) => '#' + [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16); return Math.round(v + (255 - v) * t).toString(16).padStart(2, '0'); }).join('');
  const cleanNick = (s) => String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16);

  let overrides = readJSON(DRAFT, {});
  const history = [];
  let pets = [], pick = 0, shelf = [], shelfState = 'local', col = null, sampler = null, askState = { busy: false, reply: '' }, applyTimer = 0, delArmed = null;

  // ---------- which character are we painting ----------
  function targets() {
    const cfg = DOORS[currentDoorIdx];
    return cfg.isDuet ? [DOORS[cfg.pair[0]], DOORS[cfg.pair[1]]] : [cfg];
  }
  const target = () => targets()[Math.min(pick, targets().length - 1)];
  const current = () => overrides[target().id] || {};
  const canon = (cfg) => { const p = currentVariant === 'A' ? cfg.palA : cfg.palB; const o = {}; KEYS.forEach((k) => (o[k] = toHex((p && p[k]) !== undefined ? p[k] : 0x38bdf8))); return o; };

  function sanitize(o) {
    const out = {};
    if (o && o.palette) {
      const pal = {};
      KEYS.forEach((k) => { if (isHex(o.palette[k])) pal[k] = o.palette[k].toLowerCase(); });
      if (Object.keys(pal).length) out.palette = pal;
    }
    if (o && PETS.some((p) => p[0] === o.pet) && o.pet !== 'none') out.pet = o.pet;
    if (o && o.halo === true) out.halo = true;
    const nick = cleanNick(o && o.nick);
    if (nick) out.nick = nick;
    return out;
  }
  function set(patch, opts) {
    const id = target().id;
    const before = overrides[id] ? JSON.parse(JSON.stringify(overrides[id])) : null;
    const next = sanitize(Object.assign({}, overrides[id] || {}, patch));
    if (Object.keys(next).length) overrides[id] = next; else delete overrides[id];
    const last = history[history.length - 1];
    if (!(opts && opts.merge && last && last.id === id)) { history.push({ id, before }); if (history.length > 40) history.shift(); }
    writeJSON(DRAFT, overrides);
    apply(opts && opts.delay);
  }
  function apply(delay) {
    clearTimeout(applyTimer);
    applyTimer = setTimeout(() => {
      const keep = { yaw: orb.goalYaw, pitch: orb.goalPitch };
      rebuildStage();
      orb.goalYaw = keep.yaw; orb.goalPitch = keep.pitch;
      IH.ui.refresh('bengkel');
    }, delay || 0);
  }
  function undo() {
    const h = history.pop();
    if (!h) { IH.ui.toast('Belum ada yang bisa diurungkan.'); return; }
    if (h.before) overrides[h.id] = h.before; else delete overrides[h.id];
    writeJSON(DRAFT, overrides);
    apply(0);
  }

  // palette hook used by the simulator's material factory
  IH.paletteFor = function (id) {
    if (IH.directorActive) return null;
    const o = overrides[id];
    if (!o || !o.palette) return null;
    const base = canon(DOORS.find((d) => d.id === id) || DOORS[0]);
    const out = {};
    KEYS.forEach((k) => (out[k] = toInt(o.palette[k] || base[k])));
    return out;
  };

  // ---------- pet, halo, nickname ----------
  function tag(obj) { obj.traverse((o) => { o.userData.isAura = true; }); return obj; }
  function makePet(kind) {
    const g = new THREE.Group();
    const std = (color, emissive, k) => new THREE.MeshStandardMaterial({ color, emissive: emissive || 0x000000, emissiveIntensity: k || 0, metalness: 0.55, roughness: 0.3 });
    if (kind === 'tiktik') {
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 6), std(0xcbd5e1, 0x334155, 0.3));
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.2, 10), std(0x94a3b8));
      shaft.position.y = -0.14;
      g.add(head, shaft);
      for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 16), std(0x64748b)); t.rotation.x = Math.PI / 2; t.position.y = -0.08 - i * 0.06; g.add(t); }
      [-1, 1].forEach((s) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
        eye.position.set(s * 0.07, 0.015, 0.14); g.add(eye);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 6), std(0x475569));
        leg.position.set(s * 0.06, -0.28, 0); leg.userData.leg = s; g.add(leg);
      });
    } else if (kind === 'kupu') {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), std(0x7c2d12));
      body.scale.set(0.8, 2.2, 0.8); g.add(body);
      [-1, 1].forEach((s) => {
        const sh = new THREE.Shape();
        sh.moveTo(0, 0.04); sh.bezierCurveTo(0.14, 0.22, 0.3, 0.16, 0.25, 0.02); sh.bezierCurveTo(0.29, -0.14, 0.12, -0.18, 0, -0.04);
        const wing = new THREE.Mesh(new THREE.ShapeGeometry(sh, 10), new THREE.MeshStandardMaterial({ color: 0xf9a8d4, emissive: 0xdb2777, emissiveIntensity: 0.35, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
        const pivot = new THREE.Group(); pivot.scale.x = s; pivot.add(wing); pivot.userData.wing = s; g.add(pivot);
      });
    } else {
      const sh = new THREE.Shape();
      for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.085 : 0.19; if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      const star = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), std(0xfde047, 0xf59e0b, 0.7));
      star.position.z = -0.025; g.add(star);
    }
    return tag(g);
  }
  function boxOf(obj) {
    const box = new THREE.Box3(), tmp = new THREE.Box3();
    obj.updateMatrixWorld(true);
    obj.traverse((o) => {
      if (o.userData && o.userData.isAura) return;
      if (o.isMesh && o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); box.union(tmp); }
    });
    return box;
  }
  function decorate() {
    pets = [];
    if (IH.directorActive || isSilhouette) return;
    let added = false;
    activeRigs.forEach((rig) => {
      const o = overrides[rig.cfg.id];
      if (!o || !(o.pet || o.halo || o.nick)) return;
      const box = boxOf(rig.body);
      if (box.isEmpty()) return;
      const inv = new THREE.Matrix4().copy(rig.body.matrixWorld).invert();
      box.applyMatrix4(inv);
      const h = box.max.y - box.min.y;
      let top = box.max.y;
      if (o.halo) {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(Math.max(0.28, h * 0.13), 0.028, 10, 40), new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.92 }));
        halo.rotation.x = Math.PI / 2.15;
        halo.position.set(0, top + 0.18, 0);
        rig.body.add(halo);
        top += 0.3; added = true;
      }
      if (o.nick && typeof makeLabelSprite === 'function') {
        const sp = makeLabelSprite(o.nick, rig.cfg.hex);
        sp.scale.multiplyScalar(0.72);
        sp.position.set(0, top + 0.3, 0);
        rig.body.add(sp);
        added = true;
      }
      if (o.pet) {
        const pet = makePet(o.pet);
        const size = Math.min(1.5, 0.75 + h * 0.14);
        pet.scale.setScalar(size);
        rig.root.add(pet);
        pets.push({ obj: pet, kind: o.pet, r: Math.max(0.75, (box.max.x - box.min.x) * 0.55), y: box.min.y + h * (o.pet === 'tiktik' ? 0.16 : 0.72), a: rig.phaseIdx * 1.7, ground: o.pet === 'tiktik' });
      }
    });
    if (added) refitStageNow();
  }
  function frame(f) {
    pets.forEach((p) => {
      p.a += f.dt * (p.kind === 'tiktik' ? 0.9 : 0.6);
      const x = Math.cos(p.a) * p.r, z = Math.sin(p.a) * p.r * 0.75;
      const hop = p.ground ? Math.abs(Math.sin(f.t * 5.2)) * 0.09 : Math.sin(f.t * 2.1 + p.a) * 0.14;
      p.obj.position.set(x, p.y + hop, z);
      if (p.kind === 'bintang') p.obj.rotation.y = f.t * 1.4;
      else p.obj.rotation.y = Math.atan2(-Math.sin(p.a), Math.cos(p.a) * 0.75);
      p.obj.children.forEach((c) => {
        if (c.userData.wing) c.rotation.y = c.userData.wing * (0.25 + Math.sin(f.t * 11) * 0.75);
        if (c.userData.leg) c.rotation.x = Math.sin(f.t * 10.4 + (c.userData.leg > 0 ? Math.PI : 0)) * 0.55;
      });
    });
  }

  // ---------- creation card (PNG 1080x1350) ----------
  function cardBlob() {
    const cfg = target(), o = overrides[cfg.id] || {};
    const W = 1080, H = 1350;
    const out = document.createElement('canvas'); out.width = W; out.height = H;
    const g = out.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#2b2047'); bg.addColorStop(0.62, '#1b1430'); bg.addColorStop(1, '#130d22');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const glow = g.createRadialGradient(W / 2, H * 0.47, 40, W / 2, H * 0.47, 620);
    const pal = Object.assign(canon(cfg), o.palette || {});
    glow.addColorStop(0, pal.core + '55'); glow.addColorStop(1, pal.core + '00');
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    let s = 7;
    for (let i = 0; i < 220; i++) { s = (s * 16807) % 2147483647; const x = s % W; s = (s * 16807) % 2147483647; const y = s % H; g.fillStyle = `rgba(224,242,254,${0.15 + (s % 60) / 120})`; g.fillRect(x, y, 2, 2); }

    // render the character alone with its own camera
    const prev = { bg: scene.background, vis: [cosmicGroup.visible, doorsRingGroup.visible, workplaceGroup.visible, floorGroup.visible, energyBeamMesh && energyBeamMesh.visible, particleGroup.visible, actionFxGroup.visible] };
    const size = renderer.getSize(new THREE.Vector2()), ratio = renderer.getPixelRatio();
    scene.background = null;
    [cosmicGroup, doorsRingGroup, workplaceGroup, floorGroup, energyBeamMesh, particleGroup, actionFxGroup].forEach((x) => { if (x) x.visible = false; });
    const auras = [];
    characterGroup.traverse((x) => { if (x.userData && x.userData.isAura && x.visible && x.isMesh && !x.parent.userData.isAura) { auras.push(x); x.visible = false; } });
    const RW = 1000, RH = 940;
    const cam = new THREE.PerspectiveCamera(36, RW / RH, 0.1, 120);
    const box = boxOf(characterGroup), sz = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const dist = Math.max((sz.y * 1.12) / (2 * tan), (sz.x * 1.1) / (2 * tan * cam.aspect)) + sz.z * 0.5;
    cam.position.set(c.x + Math.sin(0.28) * dist, c.y + 0.1 * dist, c.z + Math.cos(0.28) * dist);
    cam.lookAt(c);
    renderer.setPixelRatio(1); renderer.setSize(RW, RH, false); renderer.setClearColor(0x000000, 0);
    renderer.render(scene, cam);
    g.drawImage(renderer.domElement, (W - RW) / 2, 205, RW, RH);
    scene.background = prev.bg;
    [cosmicGroup, doorsRingGroup, workplaceGroup, floorGroup, energyBeamMesh, particleGroup, actionFxGroup].forEach((x, i) => { if (x) x.visible = prev.vis[i]; });
    auras.forEach((x) => (x.visible = true));
    renderer.setPixelRatio(ratio); renderer.setSize(size.x, size.y, false);
    applyViewOffset();

    g.textAlign = 'center';
    g.fillStyle = '#fcd34d'; g.font = '800 30px system-ui, sans-serif';
    g.fillText(`Infinite Hub Universe, Pintu ${cfg.door}`, W / 2, 78);
    g.fillStyle = '#ffffff'; g.font = '900 76px system-ui, sans-serif';
    g.fillText(o.nick || cfg.name, W / 2, 162);
    g.fillStyle = '#cbd5e1'; g.font = '600 32px system-ui, sans-serif';
    g.fillText(`${cfg.name}, Fase ${PHASES[getShownPhaseIdx()]}, Opsi ${currentVariant}`, W / 2, 1210);
    KEYS.forEach((k, i) => { g.fillStyle = pal[k]; g.beginPath(); g.arc(W / 2 - 120 + i * 80, 1255, 24, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.stroke(); });
    g.fillStyle = '#94a3b8'; g.font = '600 24px system-ui, sans-serif';
    g.fillText('Kreasi bebas, tidak mengubah kanon', W / 2, 1318);
    return new Promise((res) => out.toBlob(res, 'image/png'));
  }
  async function saveCard() {
    try {
      const blob = await cardBlob();
      if (blob) await IH.save(`kreasi_${target().id}.png`, blob, 'image/png');
    } catch (e) { IH.ui.toast('Kartu belum bisa dibuat di browser ini.'); }
  }

  // ---------- shelf: private database in the artifact, browser storage in the file ----------
  async function initStore() {
    shelf = readJSON(SHELF, []);
    if (!IH.ARTIFACT) return;
    shelfState = 'loading';
    const [db, user] = await Promise.all([IH.cap('db'), IH.cap('user')]);
    const id = db && user ? await user.id().catch(() => null) : null;
    if (!db || !id) { shelfState = 'local'; IH.ui.refresh('bengkel'); return; }
    col = db.doc('data/users/' + id + '/bengkel').collection('kreasi');
    const timer = setTimeout(() => { shelfState = 'slow'; IH.ui.refresh('bengkel'); }, 10000);
    col.onSnapshot((snap) => {
      clearTimeout(timer); shelfState = 'cloud';
      shelf = snap.docs.map((d) => Object.assign({ key: d.id }, d.data())).sort((a, b) => (b.at || 0) - (a.at || 0));
      IH.ui.refresh('bengkel');
    }, () => { clearTimeout(timer); shelfState = 'local'; col = null; shelf = readJSON(SHELF, []); IH.ui.refresh('bengkel'); });
  }
  async function saveToShelf() {
    const cfg = target(), o = overrides[cfg.id];
    if (!o) { IH.ui.toast('Ubah warna, teman, halo, atau nama dulu.'); return; }
    if (shelf.length >= 40) { IH.ui.toast('Rak penuh (40). Hapus satu kreasi dulu.'); return; }
    const item = { door: cfg.id, phase: getShownPhaseIdx(), variant: currentVariant, look: o, name: o.nick || `${cfg.name} ${PHASES[currentPhaseIdx]}`, at: Date.now() };
    try {
      if (col) await col.add(item);
      else { shelf.unshift(Object.assign({ key: 'l' + item.at }, item)); writeJSON(SHELF, shelf); IH.ui.refresh('bengkel'); }
      IH.ui.toast('Kreasi disimpan ke rak.');
    } catch (e) { IH.ui.toast('Belum bisa menyimpan ke rak.'); }
  }
  async function removeItem(item) {
    try {
      if (col) await col.doc(item.key).delete();
      else { shelf = shelf.filter((x) => x.key !== item.key); writeJSON(SHELF, shelf); IH.ui.refresh('bengkel'); }
    } catch (e) { IH.ui.toast('Belum bisa menghapus.'); }
  }
  function useItem(item) {
    const idx = DOORS.findIndex((d) => d.id === item.door);
    if (idx < 0) return;
    currentDoorIdx = idx; pick = 0;
    currentPhaseIdx = Math.max(0, Math.min(3, item.phase | 0)); lineupHighlightIdx = currentPhaseIdx;
    currentVariant = item.variant === 'B' ? 'B' : 'A';
    isLineupMode = false; isEvolving = false; isMasterTour = false;
    overrides[item.door] = sanitize(item.look);
    writeJSON(DRAFT, overrides);
    apply(0);
  }

  // ---------- ask Claude (artifact only) ----------
  async function ask(text) {
    if (!sampler || askState.busy || !text.trim()) return;
    askState = { busy: true, reply: 'Claude sedang berpikir…', text };
    IH.ui.refresh('bengkel');
    const cfg = target();
    const prompt = `Kamu membantu orang dewasa berkreasi di simulator anak "Infinite Hub Universe" (penonton usia 4 sampai 7 tahun): 8 robot serangga ramah dalam 4 fase.
Balas HANYA JSON satu objek: {"reply": "maksimal 2 kalimat Bahasa Indonesia yang ramah", "palette": {"primary":"#rrggbb","secondary":"#rrggbb","core":"#rrggbb","wing":"#rrggbb"}, "pet": "none|tiktik|kupu|bintang", "halo": true, "nick": "maks 16 huruf", "door": 1, "phase": 1}
Isi hanya kunci yang diminta atau yang jelas membantu; "reply" selalu ada.
Aturan: tidak ada hal menakutkan, senjata, api, atau klaim kesehatan dan kecerdasan. Jangan meminta data pribadi anak.
Pintu: ${DOORS.map((d) => d.door + ' ' + d.name).join(', ')}. Fase: 1 Baby, 2 Teen, 3 Adult, 4 Elder.
Sekarang: pintu ${cfg.door} (${cfg.name}), fase ${getShownPhaseIdx() + 1}, warna ${JSON.stringify(Object.assign(canon(cfg), current().palette || {}))}.
Permintaan: ${text.slice(0, 400)}`;
    try {
      const data = await sampler.json(prompt, { cache: false });
      const d = data && typeof data === 'object' ? data : {};
      askState = { busy: false, reply: String(d.reply || 'Sudah saya coba.').slice(0, 300), text: '' };
      if (Number.isInteger(d.door) && d.door >= 1 && d.door <= 12 && d.door !== DOORS[currentDoorIdx].door) { currentDoorIdx = d.door - 1; pick = 0; isLineupMode = false; }
      if (Number.isInteger(d.phase) && d.phase >= 1 && d.phase <= 4) { currentPhaseIdx = d.phase - 1; lineupHighlightIdx = currentPhaseIdx; isLineupMode = false; }
      const patch = {};
      if (d.palette && typeof d.palette === 'object') patch.palette = Object.assign({}, current().palette || canon(target()), sanitize({ palette: d.palette }).palette || {});
      if (typeof d.pet === 'string') patch.pet = d.pet;
      if (typeof d.halo === 'boolean') patch.halo = d.halo;
      if (typeof d.nick === 'string') patch.nick = d.nick;
      set(patch);
    } catch (e) {
      const code = e && e.code;
      if (code === 'not_granted') sampler = null;
      askState = { busy: false, reply: code === 'rate_limited' ? 'Terlalu cepat. Tunggu sebentar lalu coba lagi.' : (code === 'not_granted' ? 'Izin memakai Claude tidak diberikan.' : 'Belum berhasil. Coba kalimat lain.'), text };
      IH.ui.refresh('bengkel');
    }
  }

  // ---------- panel ----------
  function buildPanel(box) {
    const { el, btn } = IH.ui;
    const cfg = target(), o = current();
    const pal = Object.assign(canon(cfg), o.palette || {});
    box.append(el('p', 'ih-note', `Kreasi bebas untuk ${cfg.name}. Kanon tidak berubah.`));
    if (targets().length > 1) {
      const row = el('div', 'ih-row');
      targets().forEach((t, i) => { const b = btn(t.name, '', () => { pick = i; IH.ui.refresh('bengkel'); }); b.setAttribute('aria-pressed', String(i === pick)); row.append(b); });
      box.append(row);
    }
    const paints = el('div', 'ih-row');
    const asli = btn('Asli (kanon)', '', () => set({ palette: null }));
    asli.setAttribute('aria-pressed', String(!o.palette));
    paints.append(asli);
    PAINTS.forEach(([name, p, s2, a]) => {
      const next = { primary: p, secondary: s2, core: a, wing: lighten(a, 0.35) };
      const b = btn('', '', () => set({ palette: next }));
      const sw = el('span', 'ih-sw');
      [p, s2, a].forEach((c) => { const i = el('i'); i.style.background = c; sw.append(i); });
      b.append(sw, document.createTextNode(name));
      b.setAttribute('aria-pressed', String(!!o.palette && o.palette.primary === p && o.palette.secondary === s2));
      paints.append(b);
    });
    box.append(el('div', 'ih-label', 'Set cat'), paints);

    const colors = el('div', 'ih-colors');
    KEYS.forEach((k) => {
      const lab = el('label', '', KEY_LABEL[k]);
      const inp = el('input'); inp.type = 'color'; inp.value = pal[k]; inp.id = 'ih-col-' + k;
      inp.addEventListener('change', () => set({ palette: Object.assign({}, pal, { [k]: inp.value }) }));
      lab.append(inp); colors.append(lab);
    });
    box.append(colors);

    const petRow = el('div', 'ih-row');
    PETS.forEach(([id, label]) => { const b = btn(label, '', () => set({ pet: id })); b.setAttribute('aria-pressed', String((o.pet || 'none') === id)); petRow.append(b); });
    const halo = btn('Halo: ' + (o.halo ? 'aktif' : 'mati'), '', () => set({ halo: !o.halo }));
    halo.setAttribute('aria-pressed', String(!!o.halo));
    petRow.append(halo);
    box.append(el('div', 'ih-label', 'Teman kecil'), petRow);

    const nick = el('input', 'ih-input'); nick.id = 'ih-nick'; nick.maxLength = 16; nick.placeholder = 'Nama panggilan (maks 16)'; nick.value = o.nick || '';
    nick.setAttribute('aria-label', 'Nama panggilan');
    nick.addEventListener('change', () => set({ nick: nick.value }));
    box.append(nick);

    const act = el('div', 'ih-row');
    act.append(
      btn('Acak', '', () => { const p = PAINTS[Math.floor(Math.random() * PAINTS.length)], q = PAINTS[Math.floor(Math.random() * PAINTS.length)]; set({ palette: { primary: p[1], secondary: q[2], core: q[3], wing: lighten(p[3], 0.35) }, pet: PETS[Math.floor(Math.random() * PETS.length)][0], halo: Math.random() < 0.5 }); }),
      btn('Urungkan', '', undo),
      btn('Kembali ke Kanon', 'rose', () => set({ palette: null, pet: 'none', halo: false, nick: '' })),
      btn('Bunyi', '', () => IH.score && IH.score.playMotif(IH.score.enabled ? [{ sparky: 'SPK', docbot: 'DOC', gearbox: 'GBX', melody: 'MLD', pixel: 'PXL', nova: 'NVA', flora: 'FLR', turbo: 'TRB' }[cfg.id] || 'SPK'] : [{ sparky: 'SPK', docbot: 'DOC', gearbox: 'GBX', melody: 'MLD', pixel: 'PXL', nova: 'NVA', flora: 'FLR', turbo: 'TRB' }[cfg.id] || 'SPK'])),
      btn('Simpan ke rak', 'gold', saveToShelf),
      btn('Kartu PNG', 'gold', saveCard)
    );
    box.append(act);

    if (sampler) {
      box.append(el('div', 'ih-label', 'Tanya Claude'));
      const ta = el('textarea', 'ih-textarea'); ta.id = 'ih-ask'; ta.maxLength = 400; ta.placeholder = 'Contoh: bikin Sparky versi malam yang lembut, pakai teman kupu'; ta.value = askState.text || '';
      ta.addEventListener('input', () => (askState.text = ta.value));
      const go = btn(askState.busy ? 'Menunggu…' : 'Minta ide', '', () => ask(ta.value));
      go.disabled = askState.busy;
      box.append(ta, go);
      if (askState.reply) box.append(el('p', 'ih-note', askState.reply));
    }

    box.append(el('div', 'ih-label', shelfState === 'cloud' ? 'Rak pribadi (akunmu)' : 'Rak di perangkat ini'));
    if (shelfState === 'loading') box.append(el('p', 'ih-note', 'Memuat rak…'));
    if (shelfState === 'slow') box.append(el('p', 'ih-note', 'Rak online belum terjangkau. Coba buka lagi nanti.'));
    if (!shelf.length && shelfState !== 'loading') box.append(el('p', 'ih-note', 'Belum ada kreasi. Tekan "Simpan ke rak" setelah mengubah sesuatu.'));
    const list = el('div', 'ih-tracks');
    shelf.slice(0, 40).forEach((item) => {
      const row = el('div', 'ih-row');
      const use = btn('', 'ih-track', () => useItem(item));
      use.style.flex = '1 1 0';
      const sw = el('span', 'ih-sw');
      const look = sanitize(item.look);
      KEYS.slice(0, 3).forEach((k) => { if (look.palette && look.palette[k]) { const i = el('i'); i.style.background = look.palette[k]; sw.append(i); } });
      const d = DOORS.find((x) => x.id === item.door);
      use.append(sw, document.createTextNode(cleanNick(item.name) || 'Kreasi'), el('small', '', d ? `${d.name}, ${PHASES[item.phase | 0] || ''}` : ''));
      const armed = delArmed === item.key;
      const del = btn(armed ? 'Yakin hapus' : 'Hapus', armed ? 'rose' : '', () => { if (delArmed === item.key) { delArmed = null; removeItem(item); } else { delArmed = item.key; IH.ui.refresh('bengkel'); } }, 'Hapus kreasi ini');
      row.append(use, del);
      list.append(row);
    });
    box.append(list);
  }

  IH.ui.register({ id: 'bengkel', label: 'Bengkel', title: 'Bengkel Kreasi', build: buildPanel, onClose: () => { delArmed = null; } });
  IH.on('stage', decorate);
  IH.on('frame', frame);
  let lastDoor = -1;
  IH.on('hud', () => { if (currentDoorIdx !== lastDoor) { lastDoor = currentDoorIdx; pick = 0; delArmed = null; askState.reply = ''; } IH.ui.refresh('bengkel'); });
  IH.on('boot', () => {
    initStore();
    if (IH.ARTIFACT) IH.cap('sample').then((s) => { sampler = s; IH.ui.refresh('bengkel'); });
  });

  IH.bengkel = { set, undo, saveCard, cardBlob, get overrides() { return overrides; } };
})();

// ---- 5
// SUTRADARA: Pintu 1 "Sparky dan Es Krim yang Meleleh" as a 45 s film made inside the simulator.
// Every frame is a pure function of t, so the scrubber, replay, thumbnail and recording always match.
(function () {
  'use strict';
  const IH = window.IH;
  const DUR = 45, TAIL = 0.7, FOV = 36, MUSIC_AT = 3.3;

  // ---------- script (Naskah Pilot v2.0, adapted to the channel rules) ----------
  // [start, end, text]  *word* = highlighted keyword
  const CAPTIONS = [
    [0.6, 4.8, 'Aduh, gawat! *Lampu kulkas* mati…'],
    [4.8, 7.2, 'Ha… *hatsyi!*'],
    [7.2, 9.4, '*Es krim melon* Sparky meleleh!'],
    [9.4, 12.0, 'Si Tik-Tik membawa kabur *kristalnya!*'],
    [12.2, 15.2, 'Kita harus selamatkan *es krimnya!*'],
    [15.2, 18.6, 'Hmm… kamu dengar suara *ting-tong?*'],
    [18.6, 21.6, 'Di mana *kristal kuningnya* sembunyi?'],
    [21.6, 23.2, 'Ayo *tunjuk* dengan jarimu!'],
    [26.2, 28.8, 'Yeeay! Tepat di *pojok bawah!*'],
    [28.8, 31.8, 'Kamu *pahlawan es krim!*'],
    [32.2, 34.0, 'Ayo pasang *tandukmu!*'],
    [34.0, 38.0, 'Tanduk siap… Cas tenaga… *ZZZT-CLING!*'],
    [38.0, 41.0, 'Horeee! Es krimnya *dingin lagi!*'],
    [41.0, 43.0, 'Besok mau *cokelat* atau *stroberi?*'],
    [43.0, 45.0, 'Bisikkan ke *Ayah atau Ibu* ya! Dadah!']
  ];
  const BIG = [
    [7.35, 9.3, 'ES KRIM MELELEH!', 0.2],
    [34.3, 36.7, 'TANDUK SIAP…', 0.17],
    [36.95, 38.15, 'ZZZT-CLING!', 0.17]
  ];
  const SFX_AT = [[4.8, 'sneeze'], [5.55, 'pop'], [5.78, 'pop'], [9.45, 'giggle'], [13.0, 'ding'], [19.5, 'ding'], [26.2, 'fanfare'], [32.2, 'whoosh'], [33.6, 'tick'], [36.4, 'zzzt'], [37.1, 'cling'], [38.1, 'shimmer'], [41.25, 'pop'], [41.55, 'pop'], [44.2, 'cling']];
  for (let i = 0; i < 14; i++) SFX_AT.push([9.55 + i * 0.17, 'step']);
  const MOTIF_AT = [[0, 'SPK', 0.85], [23.2, 'CD3', 0.95]];
  const TALK = [];
  CAPTIONS.forEach(([a, b]) => { const l = TALK[TALK.length - 1]; if (l && a - l[1] < 0.6) l[1] = Math.max(l[1], b); else TALK.push([a, b]); });

  const YT_TITLE = 'Sparky dan Es Krim yang Meleleh! Cari Baterai Kuning | Robot Anak Pintar';
  const YT_DESC = 'Aduh, lampu kulkas Sparky mati dan es krim melonnya meleleh! Bantu Sparky mencari kristal kuning yang dibawa kabur Tik-Tik. Tunjuk dengan jarimu, hitung 3, 2, 1, lalu pasang tandukmu bersama Sparky.\n\nInfinite Hub Universe, Pintu 1: Sparky.\nUntuk ditonton bersama Ayah dan Ibu.\n\n#InfiniteHubUniverse #Sparky #VideoAnak';

  // ---------- helpers ----------
  const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (k) => { k = clamp01(k); return k * k * (3 - 2 * k); };
  const seg = (t, a, b) => clamp01((t - a) / (b - a));
  const outBack = (k) => { k = clamp01(k) - 1; return 1 + 2.70158 * k * k * k + 1.70158 * k * k; };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const bell = (t, a, b) => (t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a)));
  const db = (x) => Math.pow(10, x / 20);
  const FONT = '"Baloo 2", "Nunito", "Arial Rounded MT Bold", ui-rounded, system-ui, sans-serif';

  const S = {
    open: false, t: 0, playing: false, dirty: true, ratio: '9:16', hi: false,
    music: true, sfx: true, text: true, bed: true, narr: false, mic: false,
    thumb: false, clock: null, audio: null, buf: null, rec: null, lastCap: -1
  };
  let ov = null, canvas = null, g = null, ui = {};
  let set = null, saved = null;

  // =========================================================================
  // THE SET: a warm little dining room built from primitives and canvas textures
  // =========================================================================
  function buildSet() {
    const T = THREE;
    const root = new T.Group();
    root.name = 'ih-director-set';
    const lin = (hex) => new T.Color(hex).convertSRGBToLinear();
    const std = (hex, o) => new T.MeshStandardMaterial(Object.assign({ color: lin(hex), roughness: 0.62, metalness: 0.04 }, o || {}));
    const glow = (hex, k, o) => std(hex, Object.assign({ emissive: lin(hex), emissiveIntensity: k }, o || {}));
    const basic = (hex, o) => new T.MeshBasicMaterial(Object.assign({ color: lin(hex) }, o || {}));
    const add = (parent, geo, mat, x, y, z) => { const m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); parent.add(m); return m; };
    const box = (w, h, d) => new T.BoxGeometry(w, h, d);
    const cyl = (rt, rb, h, n) => new T.CylinderGeometry(rt, rb, h, n || 20);
    const sph = (r, a, b) => new T.SphereGeometry(r, a || 18, b || 14);
    const texOf = (w, h, draw, rx, ry) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      draw(c.getContext('2d'), w, h);
      const tx = new T.CanvasTexture(c);
      tx.encoding = T.sRGBEncoding;
      if (rx) { tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(rx, ry || rx); }
      return tx;
    };
    const s = { root, pools: {} };

    // floor planks
    const planks = texOf(256, 256, (x, w, h) => {
      x.fillStyle = '#b97e4c'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) {
        x.fillStyle = `rgba(${i % 2 ? '255,230,200' : '90,50,20'},0.10)`; x.fillRect(0, i * 32, w, 32);
        x.fillStyle = 'rgba(70,35,12,0.45)'; x.fillRect(0, i * 32, w, 2);
        x.fillRect((i * 97) % w, i * 32, 2, 32);
      }
    }, 5, 4);
    const floor = add(root, new T.PlaneGeometry(20, 14), new T.MeshStandardMaterial({ map: planks, roughness: 0.55 }), 0, -0.002, 3.6);
    floor.rotation.x = -Math.PI / 2;
    // wallpaper, tiles, chair rail
    const paper = texOf(128, 128, (x, w, h) => {
      x.fillStyle = '#f2cf9f'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#eabd83';
      [[20, 24], [84, 88]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); });
      x.fillStyle = '#fbe3bd'; x.beginPath(); x.arc(88, 30, 3, 0, 7); x.fill(); x.beginPath(); x.arc(30, 92, 3, 0, 7); x.fill();
    }, 16, 8);
    add(root, new T.PlaneGeometry(20, 10), new T.MeshStandardMaterial({ map: paper, roughness: 0.9 }), 0, 5, -2.3);
    const tiles = texOf(128, 64, (x, w, h) => {
      x.fillStyle = '#e8fbf7'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#3fb3a6';
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.fillRect(i * 64 + 3 + (j ? 32 : 0), j * 32 + 3, 58, 26);
      x.fillRect(-29, 35, 58, 26);
    }, 22, 1.5);
    add(root, new T.PlaneGeometry(20, 1.25), new T.MeshStandardMaterial({ map: tiles, roughness: 0.3 }), 0, 0.62, -2.28);
    add(root, box(20, 0.09, 0.07), std('#8a5a33'), 0, 1.28, -2.27);
    // rug under Sparky
    const rug = add(root, new T.CircleGeometry(1.05, 40), std('#2f9e97', { roughness: 0.95 }), -0.15, 0.004, 0.18);
    rug.rotation.x = -Math.PI / 2;
    const rugRing = add(root, new T.RingGeometry(0.82, 0.9, 40), std('#ffd166', { roughness: 0.95 }), -0.15, 0.007, 0.18);
    rugRing.rotation.x = -Math.PI / 2;

    // window with sky (fills the right side in 16:9)
    const sky = texOf(256, 256, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6cc4ff'); gr.addColorStop(1, '#d9f2ff');
      x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffffff';
      [[70, 90], [170, 150]].forEach(([a, b]) => { [[0, 0, 26], [26, 6, 20], [-26, 8, 18], [8, -12, 20]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(a + dx, b + dy, r, 0, 7); x.fill(); }); });
      x.fillStyle = '#ffe07a'; x.beginPath(); x.arc(200, 52, 28, 0, 7); x.fill();
    });
    add(root, new T.PlaneGeometry(1.7, 1.55), new T.MeshBasicMaterial({ map: sky }), 2.55, 2.75, -2.26);
    [[2.55, 3.56, 1.86, 0.1], [2.55, 1.94, 1.86, 0.1], [1.66, 2.75, 0.1, 1.72], [3.44, 2.75, 0.1, 1.72], [2.55, 2.75, 0.06, 1.6], [2.55, 2.75, 1.72, 0.06]]
      .forEach(([x, y, w, h]) => add(root, box(w, h, 0.09), std('#fff6e8'), x, y, -2.23));
    [1.52, 3.58].forEach((x, i) => { const c = add(root, cyl(0.17, 0.24, 1.85, 10), std('#ef8a7a', { roughness: 0.9 }), x, 2.72, -2.14); c.scale.z = 0.45; c.rotation.z = i ? -0.04 : 0.04; });
    // shelf with jars (left)
    add(root, box(1.5, 0.08, 0.34), std('#8a5a33'), -2.75, 2.5, -2.13);
    [['#f472b6', -3.2], ['#60a5fa', -2.75], ['#4ade80', -2.3]].forEach(([c, x]) => {
      add(root, cyl(0.16, 0.16, 0.36, 18), std(c, { transparent: true, opacity: 0.85, roughness: 0.2 }), x, 2.72, -2.13);
      add(root, cyl(0.175, 0.175, 0.06, 18), std('#f59e0b'), x, 2.93, -2.13);
    });
    // wall clock
    add(root, new T.CircleGeometry(0.3, 32), basic('#fffaf0'), 0.72, 3.42, -2.27);
    add(root, new T.TorusGeometry(0.3, 0.045, 10, 36), std('#ef476f'), 0.72, 3.42, -2.25);
    s.hand = add(root, box(0.028, 0.2, 0.01), basic('#22223b'), 0.72, 3.42, -2.23);
    s.hand.geometry.translate(0, 0.09, 0);
    s.hand2 = add(root, box(0.036, 0.13, 0.01), basic('#22223b'), 0.72, 3.42, -2.235);
    s.hand2.geometry.translate(0, 0.055, 0);
    // plant (right)
    add(root, cyl(0.24, 0.18, 0.4, 16), std('#d9772f'), 2.25, 0.2, -1.55);
    for (let i = 0; i < 9; i++) {
      const leaf = add(root, sph(0.2, 10, 8), std(i % 2 ? '#2e9e57' : '#3fbf6a'), 2.25 + (rnd(i) - 0.5) * 0.5, 0.56 + rnd(i + 20) * 0.45, -1.55 + (rnd(i + 40) - 0.5) * 0.3);
      leaf.scale.set(0.55, 1.15, 0.35); leaf.rotation.z = (rnd(i + 60) - 0.5) * 1.4;
    }

    // ---------- mini glass fridge ----------
    const fr = new T.Group(); fr.position.set(-0.98, 0, -1.0); root.add(fr);
    const W = 1.06, H = 2.2, D = 0.7, shell = std('#57cdbd', { roughness: 0.28, metalness: 0.18 });
    add(fr, box(W, H - 0.12, 0.06), shell, 0, H / 2 + 0.06, -D / 2);
    add(fr, box(0.09, H - 0.12, D), shell, -W / 2 + 0.045, H / 2 + 0.06, 0);
    add(fr, box(0.09, H - 0.12, D), shell, W / 2 - 0.045, H / 2 + 0.06, 0);
    add(fr, box(W + 0.02, 0.16, D + 0.02), shell, 0, H - 0.02, 0);
    add(fr, box(W + 0.02, 0.2, D + 0.02), shell, 0, 0.14, 0);
    [-0.4, 0.4].forEach((x) => add(fr, cyl(0.05, 0.05, 0.08, 10), std('#1f2937'), x, 0.02, 0.22));
    s.inner = add(fr, new T.PlaneGeometry(W - 0.18, H - 0.4), basic('#f4fbff'), 0, H / 2 + 0.04, -D / 2 + 0.035);
    s.panel = add(fr, box(W - 0.3, 0.05, 0.3), glow('#dff6ff', 1.0), 0, H - 0.13, 0);
    [0.86, 1.46].forEach((y) => add(fr, box(W - 0.18, 0.035, D - 0.12), std('#cfeefc', { transparent: true, opacity: 0.55, roughness: 0.1 }), 0, y, -0.02));
    add(fr, cyl(0.09, 0.1, 0.3, 14), std('#ffffff'), -0.27, 1.03, -0.05);
    add(fr, cyl(0.045, 0.05, 0.08, 12), std('#3b82f6'), -0.27, 1.22, -0.05);
    add(fr, sph(0.11), std('#ef4444', { roughness: 0.35 }), 0.02, 0.99, -0.02);
    add(fr, sph(0.1), std('#fb923c', { roughness: 0.4 }), 0.24, 0.98, -0.08);
    add(fr, box(0.17, 0.26, 0.16), std('#facc15'), 0.24, 1.61, -0.06);
    add(fr, cyl(0.1, 0.08, 0.19, 14), std('#f9a8d4'), -0.2, 1.57, -0.04);
    add(fr, sph(0.12), std('#a3e635', { roughness: 0.45 }), -0.18, 0.4, -0.05);
    add(fr, sph(0.12), std('#c084fc', { roughness: 0.45 }), 0.12, 0.4, -0.05);
    const frame = std('#e9fffb', { roughness: 0.2, metalness: 0.35 });
    add(fr, box(W - 0.06, 0.07, 0.05), frame, 0, H - 0.16, D / 2 + 0.02);
    add(fr, box(W - 0.06, 0.07, 0.05), frame, 0, 0.28, D / 2 + 0.02);
    add(fr, box(0.07, H - 0.38, 0.05), frame, -W / 2 + 0.065, H / 2 + 0.06, D / 2 + 0.02);
    add(fr, box(0.07, H - 0.38, 0.05), frame, W / 2 - 0.065, H / 2 + 0.06, D / 2 + 0.02);
    add(fr, box(W - 0.16, H - 0.44, 0.015), new T.MeshStandardMaterial({ color: lin('#bfe9ff'), transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.3, depthWrite: false }), 0, H / 2 + 0.06, D / 2 + 0.02);
    add(fr, cyl(0.022, 0.022, 0.6, 10), std('#f8fafc', { metalness: 0.7, roughness: 0.2 }), W / 2 - 0.15, 1.25, D / 2 + 0.08);
    s.fridgeLight = new T.PointLight(0xcdefff, 1.2, 3.2, 2); s.fridgeLight.position.set(0, 1.75, 0.08); fr.add(s.fridgeLight);
    // crystal socket on top
    add(fr, cyl(0.21, 0.25, 0.08, 24), std('#1f2a44', { metalness: 0.6, roughness: 0.3 }), 0, H + 0.1, D / 2 - 0.12);
    s.socketRing = add(fr, new T.TorusGeometry(0.17, 0.028, 10, 32), glow('#ffd23f', 0.2), 0, H + 0.145, D / 2 - 0.12);
    s.socketRing.rotation.x = Math.PI / 2;
    s.socket = new T.Vector3(-0.98, H + 0.3, -1.0 + D / 2 - 0.12);

    // ---------- table with the melon ice cream (one group, so the thumbnail can move it) ----------
    const table = new T.Group(); root.add(table); s.table = table;
    add(table, cyl(0.56, 0.56, 0.07, 40), std('#c98d55'), 0, 0.69, 0);
    add(table, cyl(0.07, 0.09, 0.66, 14), std('#8a5a33'), 0, 0.34, 0);
    add(table, cyl(0.3, 0.34, 0.05, 24), std('#8a5a33'), 0, 0.025, 0);
    const cloth = texOf(128, 128, (x, w) => {
      x.fillStyle = '#fff4ea'; x.fillRect(0, 0, w, w);
      x.fillStyle = 'rgba(239,120,104,0.55)';
      for (let i = 0; i < 8; i += 2) { x.fillRect(i * 16, 0, 16, w); x.fillRect(0, i * 16, w, 16); }
    });
    const top = add(table, new T.CircleGeometry(0.55, 40), new T.MeshStandardMaterial({ map: cloth, roughness: 0.85 }), 0, 0.727, 0);
    top.rotation.x = -Math.PI / 2;

    const bowlGeo = () => new T.LatheGeometry([[0.001, 0], [0.13, 0.01], [0.21, 0.06], [0.255, 0.165]].map(([a, b]) => new T.Vector2(a, b)), 30);
    const makeBowl = (scoopHex, rimHex) => {
      const b = new T.Group();
      add(b, bowlGeo(), std('#f8fbff', { side: T.DoubleSide, roughness: 0.22 }), 0, 0, 0);
      const rim = add(b, new T.TorusGeometry(0.255, 0.016, 8, 36), std(rimHex), 0, 0.165, 0);
      rim.rotation.x = Math.PI / 2;
      b.userData.scoops = [[-0.09, 0.16, 0.03], [0.095, 0.165, 0.0], [0.0, 0.275, -0.03]].map(([x, y, z]) => {
        const sc = add(b, sph(0.125, 22, 18), std(scoopHex, { roughness: 0.55 }), x, y, z);
        sc.userData.y = y;
        return sc;
      });
      return b;
    };
    s.melon = makeBowl('#a9dd5f', '#2b8fd6'); s.melon.position.set(0, 0.73, 0.02); table.add(s.melon);
    s.wafer = add(s.melon, cyl(0.022, 0.022, 0.3, 10), std('#d99a4e'), 0.13, 0.33, -0.06);
    s.wafer.rotation.set(0.25, 0, -0.55);
    s.drips = [];
    for (let i = 0; i < 6; i++) {
      const a = -0.2 + i * 0.66;
      const d = add(s.melon, sph(0.032, 10, 8), std('#9fd455', { roughness: 0.25 }), Math.cos(a) * 0.262, 0.14, Math.sin(a) * 0.262);
      s.drips.push(d);
    }
    s.puddle = add(table, cyl(1, 1, 0.008, 36), std('#a9dd5f', { roughness: 0.15, transparent: true, opacity: 0.9 }), 0.03, 0.732, 0.08);
    s.choco = makeBowl('#7b4a2b', '#a16207'); s.choco.position.set(-0.36, 0.73, 0.14); table.add(s.choco);
    s.berry = makeBowl('#f48fb1', '#db2777'); s.berry.position.set(0.36, 0.73, 0.14); table.add(s.berry);
    table.position.set(0.82, 0, -0.2);

    // ---------- toy blocks (bottom-right corner: where the crystal hides) ----------
    const face = (bg, shape) => texOf(128, 128, (x, w) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, w);
      x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 10; x.strokeRect(10, 10, w - 20, w - 20);
      x.fillStyle = '#ffffff'; x.beginPath();
      if (shape === 'circle') x.arc(64, 64, 28, 0, 7);
      else if (shape === 'square') x.rect(40, 40, 48, 48);
      else if (shape === 'triangle') { x.moveTo(64, 32); x.lineTo(96, 90); x.lineTo(32, 90); }
      else if (shape === 'heart') { x.moveTo(64, 96); x.bezierCurveTo(12, 60, 34, 24, 64, 48); x.bezierCurveTo(94, 24, 116, 60, 64, 96); }
      else for (let i = 0; i < 10; i++) { const r = i % 2 ? 15 : 36, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(64 + r * Math.cos(a), 66 + r * Math.sin(a)); }
      x.fill();
    });
    s.blocks = new T.Group(); s.blocks.position.set(0.52, 0, 1.12); root.add(s.blocks);
    [[-0.28, 0.13, '#ef4444', 'circle', 0.08], [0.0, 0.13, '#3b82f6', 'star', -0.05], [0.28, 0.13, '#22c55e', 'triangle', 0.12],
      [-0.14, 0.39, '#a855f7', 'heart', -0.1], [0.14, 0.39, '#f97316', 'square', 0.06]].forEach(([x, y, c, sh, ry]) => {
      const b = add(s.blocks, box(0.255, 0.255, 0.255), new T.MeshStandardMaterial({ map: face(c, sh), roughness: 0.42 }), x, y, 0);
      b.rotation.y = ry;
    });
    s.hide = new T.Vector3(0.66, 0.2, 1.4);   // below the caption band, so a child can really find it

    // ---------- Tik-Tik, the little bolt ----------
    const tik = new T.Group(); root.add(tik); s.tik = tik;
    const steel = std('#b9c6da', { metalness: 0.75, roughness: 0.28 });
    add(tik, cyl(0.095, 0.095, 0.2, 18), steel, 0, 0.22, 0);
    [0.16, 0.21, 0.26].forEach((y) => { const r = add(tik, new T.TorusGeometry(0.097, 0.011, 6, 24), steel, 0, y, 0); r.rotation.x = Math.PI / 2; });
    add(tik, cyl(0.17, 0.17, 0.13, 6), std('#ff9a3c', { metalness: 0.3, roughness: 0.35 }), 0, 0.385, 0);
    [-0.065, 0.065].forEach((x) => {
      add(tik, sph(0.05, 14, 12), basic('#ffffff'), x, 0.4, 0.14);
      add(tik, sph(0.025, 10, 8), basic('#14213d'), x, 0.4, 0.186);
    });
    const grin = add(tik, new T.TorusGeometry(0.035, 0.008, 6, 14, Math.PI), basic('#14213d'), 0, 0.352, 0.165);
    grin.rotation.z = Math.PI;
    add(tik, cyl(0.008, 0.008, 0.12, 6), steel, 0, 0.5, 0);
    add(tik, sph(0.028, 10, 8), glow('#38bdf8', 0.9), 0, 0.57, 0);
    s.legs = [[-0.065, 0.05], [0.065, 0.05], [-0.065, -0.05], [0.065, -0.05]].map(([x, z]) => {
      const leg = new T.Group(); leg.position.set(x, 0.13, z); tik.add(leg);
      add(leg, cyl(0.02, 0.02, 0.11, 8), steel, 0, -0.05, 0);
      add(leg, sph(0.033, 10, 8), std('#334155'), 0, -0.1, 0.012);
      return leg;
    });
    s.tikArms = [-1, 1].map((side) => {
      const a = new T.Group(); a.position.set(side * 0.1, 0.27, 0.02); tik.add(a);
      add(a, cyl(0.016, 0.016, 0.16, 8), steel, 0, -0.07, 0);
      add(a, sph(0.028, 8, 8), std('#ff9a3c'), 0, -0.15, 0);
      a.userData.side = side;
      return a;
    });
    s.path = new T.CatmullRomCurve3([[-1.66, 0, -0.42], [-1.1, 0, 0.45], [-0.45, 0, 1.2], [0.25, 0, 1.6], [1.08, 0, 1.42], [1.08, 0, 0.8], [0.62, 0, 0.72]].map(([x, y, z]) => new T.Vector3(x, y, z)));

    // ---------- the yellow crystal ----------
    const glowTex = texOf(128, 128, (x) => {
      const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    });
    const sprite = (hex, o) => new T.Sprite(new T.SpriteMaterial(Object.assign({ map: glowTex, color: new T.Color(hex), transparent: true, depthWrite: false, blending: T.AdditiveBlending }, o || {})));
    const cr = new T.Group(); root.add(cr); s.crystal = cr;
    s.gem = add(cr, new T.OctahedronGeometry(0.12, 0), glow('#ffd23f', 0.85, { metalness: 0.2, roughness: 0.15, flatShading: true }), 0, 0, 0);
    s.gem.scale.y = 1.45;
    add(cr, new T.OctahedronGeometry(0.05, 0), basic('#fff7cf'), 0, 0, 0).scale.y = 1.4;
    s.halo = sprite('#ffd23f', { opacity: 0.8 }); s.halo.scale.set(0.75, 0.75, 1); cr.add(s.halo);

    // ---------- particle pools ----------
    const pool = (name, n, make) => { s.pools[name] = []; for (let i = 0; i < n; i++) { const o = make(i); o.visible = false; root.add(o); s.pools[name].push(o); } };
    pool('spark', 30, () => sprite('#ffe680'));
    pool('puff', 8, () => new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, depthWrite: false })));
    pool('steam', 9, () => new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xeaf8ff, transparent: true, depthWrite: false })));
    const confettiHex = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#fde047'];
    const confettiGeo = new T.PlaneGeometry(0.055, 0.085);
    pool('confetti', 80, (i) => new T.Mesh(confettiGeo, basic(confettiHex[i % confettiHex.length], { side: T.DoubleSide })));
    const ringGeo = new T.TorusGeometry(0.3, 0.012, 6, 40);
    pool('ring', 4, () => new T.Mesh(ringGeo, basic('#ffe066', { transparent: true, opacity: 0.8, depthWrite: false })));

    buildSparky(s);
    return s;
  }

  // Baby Sparky from the simulator's own sculpt, with three faces, a head pivot, horns and a thumb
  function buildSparky(s) {
    const keep = { isSilhouette, isLineupMode, isSuperGear, currentVariant, exprIdx };
    let rig;
    try {
      isSilhouette = false; isLineupMode = false; isSuperGear = false; currentVariant = 'A'; exprIdx = 1;
      rig = buildCharacterInstance(DOORS[0], 0);
      const body = rig.body.children[0];
      [rig.pedestal, rig.pedRim].forEach((o) => { if (o) rig.root.remove(o); });
      const head = body.children.find((c) => c.type === 'Group' && Math.abs(c.position.y - 1.2) < 0.02 && c.children.length > 3);
      const bolts = body.children.filter((c) => c.isMesh && Math.abs(c.position.y - 1.54) < 0.02);
      const pivot = new THREE.Group(); pivot.position.set(0, 1.0, 0.05); body.add(pivot);
      [head, ...bolts].forEach((o) => { if (!o) return; body.remove(o); o.position.sub(pivot.position); pivot.add(o); });
      const faces = [];
      if (head) {
        const first = head.children[head.children.length - 1];
        const eye = { core: first.children[0].material, visor: head.children[1].material, warmWhite: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
        head.remove(first);
        first.children.forEach((c) => c.geometry.dispose());
        [0, 1, 2].forEach((i) => { exprIdx = i; addExpressionFace(head, -0.02, 0.49, 1.08, eye); faces[i] = head.children[head.children.length - 1]; });
      }
      const hornMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#ffcf3f').convertSRGBToLinear(), emissive: new THREE.Color('#ffb703').convertSRGBToLinear(), emissiveIntensity: 0.5, metalness: 0.45, roughness: 0.25 });
      const horns = new THREE.Group(); pivot.add(horns);
      [-1, 1].forEach((side) => {
        const h = new THREE.Group(); h.position.set(side * 0.36, 0.47, 0.14); h.rotation.z = -side * 0.55; horns.add(h);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.34, 16), hornMat); cone.position.y = 0.14; h.add(cone);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), hornMat); tip.position.y = 0.33; h.add(tip);
      });
      const armR = rig.arms.find((a) => a.side > 0);
      const thumb = new THREE.Group(); thumb.position.set(0, -0.38, 0.04);
      const tm = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.45, roughness: 0.5 });
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.045, 0.14, 12), tm); stem.rotation.x = Math.PI / 2; stem.position.z = 0.15; thumb.add(stem);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.043, 12, 10), tm); cap.position.z = 0.22; thumb.add(cap);
      if (armR) armR.mesh.add(thumb);
      // simulator materials use raw sRGB values; decode the bright ones so ACES does not wash them to cream
      const done = new Map();
      rig.root.traverse((o) => {
        if (!o.material || Array.isArray(o.material) || o.material === hornMat) return;
        let m = done.get(o.material);
        if (!m) {
          m = o.material.clone();
          [m.color, m.emissive].forEach((c) => { if (c && c.r + c.g + c.b > 0.75) c.convertSRGBToLinear(); });
          done.set(o.material, m);
        }
        o.material = m;
      });
      s.sparky = { rig, body, pivot, faces, horns, hornMat, thumb };
      s.root.add(rig.root);
    } finally {
      ({ isSilhouette, isLineupMode, isSuperGear, currentVariant, exprIdx } = keep);
    }
  }

  // =========================================================================
  // POSE: everything on stage as a function of t
  // =========================================================================
  const lightAt = (t) => {
    if (t < 1.1) return 1;
    if (t < 2.4) return Math.sin(t * 41) + Math.sin(t * 23) > 0.35 ? 0.8 : 0.08;
    if (t < 37.1) return 0;
    if (t < 37.8) return Math.sin(t * 38) > -0.2 ? 1 : 0.15;
    return 1;
  };
  const meltAt = (t) => {
    if (t < 2.4) return 0;
    if (t < 7.2) return 0.3 * seg(t, 2.4, 7.2);
    if (t < 9.4) return 0.3 + 0.5 * smooth(seg(t, 7.2, 9.4));
    if (t < 37.6) return Math.min(1, 0.8 + 0.2 * seg(t, 9.4, 12));
    return 1 - smooth(seg(t, 37.6, 40.0));
  };
  const chargeAt = (t) => smooth(seg(t, 34.6, 36.9)) * (1 - seg(t, 37.6, 38.6));

  function tikAt(t) {
    const p = { x: -1.66, y: 0, z: -0.42, yaw: 0.6, run: 0, carry: false, wave: 0, squash: 1 };
    if (t < 1.1) { p.x = -0.6; p.y = 2.29; p.z = -0.78; p.yaw = -1.25; p.carry = t > 0.55; p.x += Math.sin(t * 26) * 0.012 * (t < 0.6 ? 1 : 0); }
    else if (t < 1.8) {
      const k = smooth(seg(t, 1.1, 1.8));
      p.x = lerp(-0.6, -1.66, k); p.y = lerp(2.29, 0, k) + Math.sin(Math.PI * k) * 0.35; p.z = lerp(-0.78, -0.42, k); p.yaw = lerp(-1.25, 0.6, k); p.carry = true;
    } else if (t < 9.4) { p.x += Math.max(0, Math.sin(t * 1.7)) * 0.12; p.yaw = 0.55 + Math.sin(t * 2.3) * 0.25; p.carry = true; }
    else if (t < 12) {
      const u = seg(t, 9.45, 11.85);
      const at = set.path.getPointAt(u), dir = set.path.getTangentAt(Math.min(0.999, u));
      p.x = at.x; p.z = at.z; p.y = Math.abs(Math.sin(t * 17)) * 0.055 * (u < 1 ? 1 : 0); p.yaw = Math.atan2(dir.x, dir.z); p.run = u < 1 ? 1 : 0; p.carry = t < 11.85;
    } else if (t < 26.2) { p.x = 0.62; p.z = 0.72; p.yaw = 0.15; p.squash = 0.82; }
    else if (t < 32) {
      const k = smooth(seg(t, 26.3, 27.1));
      p.x = lerp(0.62, 1.12, k); p.z = lerp(0.72, 1.02, k); p.y = Math.sin(Math.PI * k) * 0.3 + (k >= 1 ? Math.abs(Math.sin(t * 7)) * 0.07 : 0); p.yaw = lerp(0.15, -0.3, k); p.wave = k;
    } else if (t < 40.4) {
      const k = smooth(seg(t, 32.0, 33.4));
      p.x = lerp(1.12, 1.36, k); p.z = lerp(1.02, 0.42, k); p.yaw = lerp(-0.3, -0.85, k); p.run = k > 0 && k < 1 ? 1 : 0;
      if (t >= 38) { p.y = Math.abs(Math.sin(t * 6)) * 0.08; p.wave = 1; }
    } else {
      const k = smooth(seg(t, 40.4, 41.1));
      p.x = lerp(1.36, 1.16, k); p.z = lerp(0.42, 0.92, k); p.y = Math.abs(Math.sin(t * 6)) * 0.08; p.yaw = lerp(-0.85, -0.35, k); p.wave = 1;
    }
    return p;
  }

  function crystalAt(t, tik, out) {
    const top = out.set(tik.x, tik.y + 0.7, tik.z);
    if (t < 0.55) return top.copy(set.socket);
    if (t < 1.1) return top.copy(set.socket).lerp(new THREE.Vector3(tik.x, tik.y + 0.7, tik.z), smooth(seg(t, 0.55, 1.1)));
    if (t < 11.85) return top;
    if (t < 26.2) return top.set(tik.x, tik.y + 0.7, tik.z).lerp(set.hide, smooth(seg(t, 11.85, 12.25)));
    const rise = new THREE.Vector3(0.52, 1.42, 1.05);
    if (t < 32.2) { top.copy(set.hide).lerp(rise, smooth(seg(t, 27.1, 28.3))); top.y += Math.sin((t - 28.3) * 3) * 0.05 * seg(t, 28.3, 28.9); return top; }
    if (t < 33.6) {
      const k = smooth(seg(t, 32.2, 33.6)), mid = new THREE.Vector3(-0.15, 3.05, 0.25);
      return top.set(0, 0, 0).addScaledVector(rise, (1 - k) * (1 - k)).addScaledVector(mid, 2 * (1 - k) * k).addScaledVector(set.socket, k * k);
    }
    return top.copy(set.socket);
  }

  // Sparky's performance. face: 0 senang, 1 kaget, 2 bintang
  function sparkyRaw(t) {
    const p = {
      x: -0.15, y: Math.sin(t * 2.2) * 0.022, z: 0.12, ry: 0, rx: 0, tilt: 0, hy: 0, hx: 0, face: 1,
      lx: -Math.sin(t * 1.8) * 0.08, lz: -0.1, rxa: -Math.sin(t * 1.8) * 0.08, rz: 0.1, horn: 0, thumb: 0
    };
    if (t < 4.8) {
      const k = smooth(seg(t, 1.1, 1.6));
      p.lx = p.rxa = -0.35 * k; p.lz = -0.1 - 0.55 * k; p.rz = 0.1 + 0.55 * k;
      p.y += bell(t, 1.15, 1.55) * 0.12;
      p.hy = -0.55 * smooth(seg(t, 1.6, 2.2)) * (1 - smooth(seg(t, 3.4, 4.0))); p.ry = p.hy * 0.45;
    } else if (t < 6.4) {
      const back = smooth(seg(t, 4.85, 5.38)) * (1 - seg(t, 5.38, 5.48));
      const snap = t > 5.42 ? Math.exp(-(t - 5.42) * 5.5) * Math.sin(Math.min(1, (t - 5.42) * 7) * Math.PI / 2) : 0;
      p.rx = -0.24 * back + 0.34 * snap; p.hx = -0.18 * back + 0.16 * snap; p.y += 0.09 * back;
      p.lx = p.rxa = -1.1 * back + 0.5 * snap; p.lz = -0.3 - 0.9 * snap; p.rz = 0.3 + 0.9 * snap;
      p.tilt = 0.3 * smooth(seg(t, 5.55, 5.95));
    } else if (t < 12) {
      p.tilt = 0.3 * (1 - outBack(seg(t, 7.9, 8.5)));
      p.hy = 0.6 * smooth(seg(t, 7.2, 7.7)) * (1 - smooth(seg(t, 9.3, 9.7))) - 0.55 * smooth(seg(t, 9.5, 10)) * (1 - smooth(seg(t, 10.6, 11.6))) + 0.45 * smooth(seg(t, 11.0, 11.8));
      p.ry = p.hy * 0.5;
      p.lx = p.rxa = -0.55; p.lz = -0.6; p.rz = 0.6;
    } else if (t < 26.2) {
      p.face = 0;
      p.hy = Math.sin(t * 1.25) * 0.22 + 0.34 * smooth(seg(t, 18.6, 19.4)); p.ry = p.hy * 0.35;
      const think = smooth(seg(t, 15.4, 15.9)) * (1 - smooth(seg(t, 21.3, 21.7)));
      p.rxa = lerp(p.rxa, -2.15, think); p.rz = lerp(p.rz, -0.6, think); p.tilt = -0.13 * think;
      const point = smooth(seg(t, 21.7, 22.1)) * (1 - smooth(seg(t, 23.0, 23.4)));
      p.rxa = lerp(p.rxa, -1.45 + Math.sin(t * 9) * 0.12, point); p.rz = lerp(p.rz, 0.18, point);
      if (t >= 23.2) { p.y += Math.abs(Math.sin((t - 23.2) * Math.PI)) * 0.07; p.lx = p.rxa = -0.5; p.lz = -0.7; p.rz = 0.7; p.ry = 0.2; p.hy = 0.3; }
    } else if (t < 32) {
      p.face = 2;
      const k = seg(t, 26.2, 26.7);
      p.y += Math.abs(Math.sin((t - 26.2) * 5.4)) * 0.3 * (1 - 0.55 * seg(t, 28.5, 31.5));
      p.lx = p.rxa = -0.25; p.lz = -(2.25 + 0.25 * Math.sin(t * 10)) * k - 0.1; p.rz = (2.25 + 0.25 * Math.sin(t * 10 + 1.2)) * k + 0.1;
      p.ry = Math.sin((t - 26.2) * 2.4) * 0.22;
    } else if (t < 34.2) {
      p.face = 0; p.ry = -0.42; p.hy = -0.3; p.hx = -0.2;
      p.lx = p.rxa = -0.7; p.lz = -0.5; p.rz = 0.5;
    } else if (t < 38) {
      p.face = 0; p.ry = -0.16;
      const up = smooth(seg(t, 34.2, 34.7));
      p.lx = p.rxa = -0.5 * up; p.lz = -0.1 - 2.5 * up; p.rz = 0.1 + 2.5 * up;
      p.horn = outBack(seg(t, 34.35, 34.95));
      const c = chargeAt(t);
      p.x += Math.sin(t * 55) * 0.008 * c; p.y -= 0.05 * c; p.hx = 0.08 * c;
    } else if (t < 41) {
      p.face = 2; p.x = -0.46;
      p.y += Math.abs(Math.sin((t - 38) * 4.6)) * 0.16;
      p.lx = p.rxa = -0.3; p.lz = -1.9; p.rz = 1.9;
      p.horn = 1 - smooth(seg(t, 38.4, 39.2));
    } else {
      p.face = 0; p.thumb = 1; p.x = -0.36;
      p.lx = -0.2; p.lz = -(2.15 + 0.36 * Math.sin(t * 9));
      p.rxa = -1.32; p.rz = 0.42;
      p.tilt = Math.sin(t * 2.6) * 0.07;
    }
    return p;
  }
  const CUTS = [4.8, 6.4, 12, 26.2, 32, 34.2, 38, 41];
  function sparkyAt(t) {
    const p = sparkyRaw(t);
    let c = null;
    for (let i = CUTS.length - 1; i >= 0; i--) if (t >= CUTS[i]) { c = CUTS[i]; break; }
    if (c !== null && t - c < 0.28) {
      const q = sparkyRaw(c - 0.001), k = smooth((t - c) / 0.28);
      Object.keys(p).forEach((key) => { if (key !== 'face') p[key] = lerp(q[key], p[key], k); });
    }
    return p;
  }

  function thumbPose(portrait) {
    const sparky = { x: portrait ? -0.04 : -0.98, y: 0, z: portrait ? 0.2 : 0.4, ry: portrait ? 0.05 : 0.22, rx: 0.06, tilt: 0.3, hy: 0, hx: 0, face: 1, lx: -2.1, lz: 0.55, rxa: -2.1, rz: -0.55, horn: 0, thumb: 0 };
    const tik = portrait ? { x: 0.76, y: 0.82, z: 0.35, yaw: -0.3, run: 1, carry: true, wave: 0, squash: 1 }
      : { x: 1.24, y: 0.02, z: 0.85, yaw: -0.35, run: 1, carry: true, wave: 0, squash: 1 };
    return { sparky, tik, table: portrait ? [0.04, -0.26, 1.15] : [0.1, -0.2, 0.95], tableScale: portrait ? 0.95 : 1.05 };
  }

  function pose(t) {
    const s = set, portrait = S.ratio === '9:16';
    const th = S.thumb ? thumbPose(portrait) : null;
    if (th) t = 8.6;
    const L = th ? 0 : lightAt(t);
    s.fridgeLight.intensity = 1.25 * L;
    s.panel.material.emissiveIntensity = 0.04 + 1.15 * L;
    s.inner.material.color.setRGB(lerp(0.13, 0.86, L), lerp(0.19, 0.93, L), lerp(0.3, 1, L));
    s.hand.rotation.z = -t * 0.55; s.hand2.rotation.z = -t * 0.046 - 2.1;

    // table, ice cream
    s.table.position.set(...(th ? th.table : [0.82, 0, -0.2]));
    s.table.scale.setScalar(th ? th.tableScale : 1);
    const m = th ? 0.82 : meltAt(t);
    s.melon.userData.scoops.forEach((sc, i) => {
      sc.scale.set(1 + 0.22 * m, 1 - 0.46 * m, 1 + 0.22 * m);
      sc.position.y = sc.userData.y - (i === 2 ? 0.14 : 0.062) * m;
    });
    s.wafer.rotation.z = -0.55 - 0.45 * m; s.wafer.position.y = 0.33 - 0.09 * m;
    s.drips.forEach((d, i) => {
      const k = clamp01(m * 1.7 - i * 0.12);
      d.visible = k > 0.02;
      const fall = S.thumb ? 0.4 : ((t * 0.7 + i * 0.37) % 1) * (t < 12 || t > 37.6 ? 1 : 0.35);
      d.scale.set(k, k * (1.3 + fall), k);
      d.position.y = 0.158 - 0.085 * k * fall;
    });
    const pr = 0.02 + 0.38 * smooth(m);
    s.puddle.visible = m > 0.05;
    s.puddle.scale.set(pr * 1.15, 1, pr * 0.9);
    const bowls = th ? 0 : outBack(seg(t, 41.2, 41.75));
    [s.choco, s.berry].forEach((b, i) => {
      const k = i ? (th ? 0 : outBack(seg(t, 41.5, 42.05))) : bowls;
      b.visible = k > 0.01; b.scale.setScalar(0.8 * k);
    });

    // Tik-Tik
    const tk = th ? th.tik : tikAt(t);
    s.tik.position.set(tk.x, tk.y, tk.z);
    s.tik.rotation.set(tk.run * 0.12, tk.yaw, tk.run * Math.sin(t * 17) * 0.09);
    s.tik.scale.set(1, tk.squash, 1);
    s.tik.scale.multiplyScalar(th ? 1.35 : 1.12);
    s.legs.forEach((leg, i) => { leg.rotation.x = tk.run * Math.sin(t * 17 + (i === 1 || i === 2 ? Math.PI : 0)) * 0.9; });
    s.tikArms.forEach((a) => {
      const side = a.userData.side;
      a.rotation.z = tk.carry ? side * 2.75 : (tk.wave && side > 0 ? side * (2.3 + Math.sin(t * 9) * 0.4) * tk.wave : side * 0.35);
    });

    // crystal
    const cp = new THREE.Vector3();
    if (th) cp.set(tk.x, tk.y + 0.93, tk.z); else crystalAt(t, tk, cp);
    s.crystal.position.copy(cp);
    s.crystal.rotation.y = t * 2.2;
    const hidden = t >= 12.25 && t < 26.2;
    const tw = hidden ? 0.5 + 0.5 * Math.pow(Math.max(0, Math.sin(t * 3.1)), 6) : 1;
    const ding = bell(t, 13.0, 14.0) + bell(t, 19.5, 20.5);
    const big = th ? 1.35 : 1 + 0.25 * bell(t, 26.2, 27.8) + 0.3 * ding;
    s.crystal.scale.setScalar(big);
    s.halo.material.opacity = 0.35 + 0.5 * tw + 0.3 * ding;
    s.halo.scale.setScalar(0.55 + 0.3 * tw + 0.35 * ding + 0.5 * bell(t, 33.5, 34.3) + 0.45 * bell(t, 37.0, 38.2));
    s.socketRing.material.emissiveIntensity = t > 33.6 ? 0.8 + 1.2 * chargeAt(t) : (t < 0.55 ? 1 : 0.18);

    // Sparky
    const sp = th ? th.sparky : sparkyAt(t);
    const k = s.sparky;
    k.rig.root.position.set(sp.x, 0, sp.z);
    k.rig.body.position.y = sp.y;
    k.rig.body.rotation.set(sp.rx, sp.ry, 0);
    k.pivot.rotation.set(sp.hx, sp.hy * 0.55, sp.tilt);
    k.faces.forEach((f, i) => { f.visible = i === sp.face; });
    const blink = !th && sp.face === 0 && ((t + 0.6) % 3.4) < 0.11 ? 0.18 : 1;
    k.faces.forEach((f) => { f.scale.y = blink; });
    k.horns.visible = sp.horn > 0.02;
    k.horns.scale.setScalar(Math.max(0.001, sp.horn));
    k.hornMat.emissiveIntensity = 0.45 + 2.1 * chargeAt(t);
    k.thumb.visible = sp.thumb > 0.5;
    k.rig.arms.forEach((a) => {
      a.mesh.rotation.x = a.side > 0 ? sp.rxa : sp.lx;
      a.mesh.rotation.z = a.side > 0 ? sp.rz : sp.lz;
    });
    k.rig.wings.forEach((w) => { w.mesh.rotation.y = w.baseRot + Math.sin(t * w.speed * (t > 26.2 && t < 32 ? 2.1 : 1)) * w.amp; });
    k.rig.corePulseMeshes.forEach((c) => c.scale.setScalar(1 + Math.sin(t * 3.8) * 0.08 + 0.18 * chargeAt(t)));

    effects(th ? -1 : t, sp);
  }

  const tmpA = () => new THREE.Vector3();
  function effects(t, sp) {
    const P = set.pools;
    Object.values(P).forEach((list) => list.forEach((o) => { o.visible = false; }));
    if (t < 0) return;
    const show = (o, x, y, z, size, alpha) => {
      o.visible = true; o.position.set(x, y, z);
      if (o.isSprite) o.scale.set(size, size, 1);
      if (alpha !== undefined) { o.material.opacity = clamp01(alpha); }
    };
    // sneeze puffs
    if (t > 5.42 && t < 6.5) {
      const k = seg(t, 5.42, 6.5);
      P.puff.forEach((o, i) => {
        const a = (i / P.puff.length) * Math.PI * 2;
        show(o, sp.x + Math.cos(a) * 0.55 * k + (rnd(i) - 0.5) * 0.15, 1.05 + Math.sin(a) * 0.22 * k, sp.z + 0.65 + k * 0.5 + rnd(i + 7) * 0.15, 0.14 + 0.36 * k, 0.55 * (1 - k));
      });
    }
    let n = 0;
    const spark = (x, y, z, size, alpha) => { const o = P.spark[n++]; if (o) show(o, x, y, z, size, alpha); };
    // twinkles where the crystal hides
    if (t > 12.25 && t < 26.2) {
      for (let i = 0; i < 5; i++) {
        const ph = (t * 0.8 + rnd(i)) % 1;
        spark(set.hide.x + (rnd(i + 3) - 0.5) * 0.6, set.hide.y + (rnd(i + 9) - 0.3) * 0.45, set.hide.z + 0.3, 0.1 + 0.08 * Math.sin(Math.PI * ph), Math.pow(Math.sin(Math.PI * ph), 4));
      }
    }
    // charge stream from the horns to the socket
    const c = chargeAt(t);
    if (c > 0.02) {
      const to = set.socket;
      for (let i = 0; i < 26; i++) {
        const side = i % 2 ? 1 : -1;
        const u = (t * 1.5 + i / 26) % 1;
        const from = tmpA().set(sp.x + side * 0.56, 1.88, sp.z + 0.15);
        const mid = tmpA().set((from.x + to.x) / 2 + side * 0.2, 2.95 + side * 0.08, (from.z + to.z) / 2 + 0.3);
        const x = (1 - u) * (1 - u) * from.x + 2 * (1 - u) * u * mid.x + u * u * to.x;
        const y = (1 - u) * (1 - u) * from.y + 2 * (1 - u) * u * mid.y + u * u * to.y;
        const z = (1 - u) * (1 - u) * from.z + 2 * (1 - u) * u * mid.z + u * u * to.z;
        spark(x, y + Math.sin(t * 19 + i) * 0.025, z, 0.07 + 0.11 * c, c * (0.45 + 0.55 * Math.sin(Math.PI * u)));
      }
    }
    // frost sparkles on the refrozen ice cream
    if (t > 38.1) {
      for (let i = 0; i < 9; i++) {
        const ph = (t * 0.9 + rnd(i + 11)) % 1;
        spark(0.82 + (rnd(i) - 0.5) * 0.75, 0.86 + rnd(i + 5) * 0.5, -0.02 + (rnd(i + 8) - 0.5) * 0.3, 0.13 * Math.sin(Math.PI * ph), Math.sin(Math.PI * ph));
      }
      P.steam.forEach((o, i) => {
        const ph = (t * 0.42 + i / P.steam.length) % 1;
        show(o, 0.82 + Math.sin(i * 2.1 + t) * 0.12, 0.98 + ph * 0.62, -0.18 + (rnd(i) - 0.5) * 0.14, 0.16 + ph * 0.3, 0.4 * Math.sin(Math.PI * ph) * seg(t, 38.1, 39));
      });
    }
    // gentle confetti
    if (t > 26.25 && t < 31.6) {
      const age = t - 26.25;
      P.confetti.forEach((o, i) => {
        const delay = rnd(i + 2) * 0.5, a = age - delay;
        if (a < 0) return;
        const vx = (rnd(i) - 0.5) * 1.6, vy = 1.6 + rnd(i + 1) * 1.6, vz = (rnd(i + 4) - 0.5) * 0.9;
        const y = 1.55 + vy * a - 0.95 * a * a;
        if (y < 0.03) return;
        show(o, 0.25 + vx * a + Math.sin(a * 5 + i) * 0.05, y, 0.7 + vz * a);
        o.rotation.set(a * (3 + rnd(i) * 5), a * (2 + rnd(i + 3) * 4), rnd(i) * 6);
      });
    }
    // ting-tong rings
    let r = 0;
    [13.0, 19.5].forEach((at) => [0, 0.28].forEach((lag) => {
      const a = (t - at - lag) / 1.0;
      const o = P.ring[r++];
      if (!o || a <= 0 || a >= 1) return;
      show(o, set.hide.x, set.hide.y, set.hide.z + 0.34);
      o.scale.setScalar(0.35 + a * 1.5); o.material.opacity = 0.85 * (1 - a);
    }));
  }

  // =========================================================================
  // CAMERA
  // =========================================================================
  // hw/hh = half width / half height (world units) that must fit, so both 9:16 and 16:9 frame well
  // P = tegak 9:16, L = lebar 16:9. Kotak teks jatuh di kaki Sparky, dan kristal selalu di luar kotak teks.
  const SHOTS = [
    { t: 0, blend: 0, P: { at: [-0.5, 1.0, -0.3], hw: 1.27, hh: 1.8, yaw: 0.12, pitch: 0.1, push: 0.02 }, L: { at: [-0.4, 1.22, -0.3], hw: 1.14, hh: 1.98, yaw: 0.12, pitch: 0.08, push: 0.02 } },
    { t: 1.15, blend: 0.8, P: { at: [-0.72, 0.5, -0.2], hw: 1.28, hh: 1.8, yaw: 0.1, pitch: 0.1, push: 0.06 }, L: { at: [-0.45, 0.92, -0.2], hw: 1.2, hh: 1.6, yaw: 0.1, pitch: 0.09, push: 0.07 } },
    { t: 4.8, blend: 0.45, P: { at: [-0.15, 0.88, 0.1], hw: 0.84, hh: 1.22, yaw: -0.02, pitch: 0.05, push: 0.07 }, L: { at: [-0.15, 1.02, 0.1], hw: 0.82, hh: 1.26, yaw: -0.02, pitch: 0.05, push: 0.07 } },
    { t: 7.2, blend: 0.5, P: { at: [0.46, 0.7, 0], hw: 1.02, hh: 1.2, yaw: -0.22, pitch: 0.16, push: 0.07 }, L: { at: [0.42, 0.92, 0], hw: 0.9, hh: 1.2, yaw: -0.2, pitch: 0.16, push: 0.07 } },
    { t: 9.4, blend: 0.45, follow: true, P: { fx: 0.55, y: 0.2, hw: 1.24, hh: 1.7, yaw: 0.1, pitch: 0.18, push: 0.02 }, L: { fx: 0.45, y: 0.82, hw: 1.12, hh: 1.52, yaw: 0.1, pitch: 0.16, push: 0.02 } },
    { t: 12, blend: 0.75, P: { at: [0.2, 0.62, 0.15], hw: 1.04, hh: 1.7, yaw: 0.03, pitch: 0.15, push: 0.04 }, L: { at: [0.05, 0.86, 0.15], hw: 1.2, hh: 1.86, yaw: 0.03, pitch: 0.06, push: 0.04 } },
    { t: 21.6, blend: 0.9, P: { at: [0.3, 0.72, 0.7], hw: 0.98, hh: 1.66, yaw: 0.1, pitch: 0.2, push: 0.06 }, L: { at: [0.2, 0.86, 0.7], hw: 1.0, hh: 1.56, yaw: 0.1, pitch: 0.12, push: 0.06 } },
    { t: 26.2, blend: 0.55, P: { at: [0.34, 0.76, 0.5], hw: 1.32, hh: 2.0, yaw: -0.12, pitch: 0.12, orbit: 0.24 }, L: { at: [0.3, 0.95, 0.5], hw: 1.26, hh: 1.72, yaw: -0.12, pitch: 0.1, orbit: 0.24 } },
    { t: 32, blend: 0.65, P: { at: [-0.5, 0.86, -0.25], hw: 1.16, hh: 1.82, yaw: 0.2, pitch: 0.08, push: 0.07 }, L: { at: [-0.4, 1.0, -0.25], hw: 1.16, hh: 1.82, yaw: 0.2, pitch: 0.08, push: 0.07 } },
    { t: 38, blend: 0.65, P: { at: [0.18, 0.72, -0.35], hw: 1.48, hh: 1.9, yaw: -0.08, pitch: 0.13, push: 0.04 }, L: { at: [0.1, 1.04, -0.35], hw: 1.38, hh: 1.82, yaw: -0.08, pitch: 0.1, push: 0.04 } },
    { t: 41, blend: 0.6, P: { at: [0.22, 0.7, 0], hw: 1.32, hh: 1.82, yaw: 0.03, pitch: 0.14, push: 0.04 }, L: { at: [0.2, 0.92, 0], hw: 1.32, hh: 1.86, yaw: 0.03, pitch: 0.07, push: 0.04 } }
  ];
  function shotState(i, t) {
    const shot = SHOTS[i], a = S.ratio === '9:16' ? shot.P : shot.L, end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR + TAIL;
    const k = seg(t, shot.t, end);
    let at = a.at;
    if (shot.follow) { const p = tikAt(Math.max(9.4, Math.min(11.9, t))); at = [p.x * a.fx, a.y, p.z * 0.6]; }
    const z = 1 - (a.push || 0) * k;
    return { x: at[0], y: at[1], z: at[2], hw: a.hw * z, hh: a.hh * z, yaw: a.yaw + (a.orbit || 0) * k, pitch: a.pitch };
  }
  function placeCamera(t, aspect) {
    let c;
    if (S.thumb) {
      c = S.ratio === '9:16' ? { x: 0.05, y: 1.12, z: 0.4, hw: 1.06, hh: 1.9, yaw: 0.04, pitch: 0.12 } : { x: 0.1, y: 1.05, z: 0.5, hw: 1.7, hh: 1.22, yaw: 0.02, pitch: 0.12 };
    } else {
      let i = 0;
      for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t) i = k;
      c = shotState(i, t);
      const b = SHOTS[i].blend;
      if (i > 0 && b && t - SHOTS[i].t < b) {
        const q = shotState(i - 1, SHOTS[i].t), m = smooth((t - SHOTS[i].t) / b);
        Object.keys(c).forEach((key) => { c[key] = lerp(q[key], c[key], m); });
      }
    }
    const tanV = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const dist = Math.max(c.hw / (tanV * aspect), c.hh / tanV);
    let sx = 0, sy = 0;
    const shake = (from, amp) => { const a = t - from; if (!S.thumb && a > 0 && a < 0.45) { const d = amp * (1 - a / 0.45); sx += Math.sin(a * 24) * d; sy += Math.sin(a * 19) * d * 0.8; } };
    shake(5.42, 0.032); shake(37.1, 0.024);
    camera.fov = FOV; camera.aspect = aspect;
    camera.position.set(c.x + Math.sin(c.yaw) * Math.cos(c.pitch) * dist + sx, c.y + Math.sin(c.pitch) * dist + sy, c.z + Math.cos(c.yaw) * Math.cos(c.pitch) * dist);
    camera.lookAt(c.x + sx, c.y + sy, c.z);
    camera.updateProjectionMatrix();
  }

  // =========================================================================
  // 2D LAYER: captions (55-65% height on 9:16), pop words, countdown, find ring
  // =========================================================================
  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function layout(text, size, maxW) {
    g.font = `800 ${size}px ${FONT}`;
    let hot = false;
    const words = text.split(' ').map((raw) => {
      if (raw.startsWith('*')) hot = true;
      const w = { s: raw.replace(/\*/g, ''), hot };
      if (raw.endsWith('*')) hot = false;
      w.w = g.measureText(w.s).width;
      return w;
    });
    const space = g.measureText(' ').width;
    const lines = [[]];
    let cur = 0;
    words.forEach((w) => {
      if (lines[lines.length - 1].length && cur + space + w.w > maxW) { lines.push([]); cur = 0; }
      cur += (lines[lines.length - 1].length ? space : 0) + w.w;
      lines[lines.length - 1].push(w);
    });
    return { lines, space };
  }
  function drawCaption(t, W, H) {
    t = Math.min(t, DUR - 0.001);
    const c = CAPTIONS.find(([a, b]) => t >= a && t < b);
    if (!c) return;
    const [a, b, text] = c, portrait = H > W;
    let size = Math.round(portrait ? W * 0.068 : H * 0.066);
    const maxW = W * (portrait ? 0.8 : 0.68);
    let L = layout(text, size, maxW);
    while (L.lines.length > 2 && size > 20) { size = Math.round(size * 0.93); L = layout(text, size, maxW); }
    // balance two lines so a single word never dangles
    if (L.lines.length === 2) {
      let w = maxW;
      for (let i = 0; i < 6; i++) { const M = layout(text, size, w * 0.92); if (M.lines.length > 2) break; L = M; w *= 0.92; }
    }
    const lh = size * 1.2, padX = size * 0.62, padY = size * 0.3;
    const widths = L.lines.map((ln) => ln.reduce((s, w, i) => s + w.w + (i ? L.space : 0), 0));
    const bw = Math.max(...widths) + padX * 2, bh = L.lines.length * lh + padY * 2;
    const cy = H * (portrait ? 0.6 : 0.85);
    const k = seg(t, a, a + 0.26);
    g.save();
    g.globalAlpha = Math.min(1, k * 2.2, (b - t) / 0.1 + (b >= DUR ? 1 : 0));
    g.translate(W / 2, cy);
    g.scale(0.84 + 0.16 * outBack(k), 0.84 + 0.16 * outBack(k));
    g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = size * 0.5; g.shadowOffsetY = size * 0.12;
    g.fillStyle = 'rgba(17,24,48,0.82)'; roundRect(-bw / 2, -bh / 2, bw, bh, size * 0.55); g.fill();
    g.shadowColor = 'transparent';
    g.lineWidth = Math.max(2, size * 0.06); g.strokeStyle = 'rgba(255,214,64,0.6)'; g.stroke();
    g.textBaseline = 'middle'; g.textAlign = 'left';
    L.lines.forEach((ln, i) => {
      let x = -widths[i] / 2;
      const y = -bh / 2 + padY + lh * (i + 0.5) + size * 0.04;
      ln.forEach((w) => { g.fillStyle = w.hot ? '#ffd640' : '#ffffff'; g.fillText(w.s, x, y); x += w.w + L.space; });
    });
    g.restore();
  }
  function outlined(text, x, y, size, fill, maxW) {
    g.font = `800 ${size}px ${FONT}`;
    const w = g.measureText(text).width;
    if (w > maxW) { size = Math.floor(size * maxW / w); g.font = `800 ${size}px ${FONT}`; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = size * 0.24; g.strokeStyle = '#1b1f4a'; g.strokeText(text, x, y);
    g.lineWidth = size * 0.09; g.strokeStyle = '#ffffff'; g.strokeText(text, x, y);
    g.fillStyle = fill; g.fillText(text, x, y);
  }
  function drawBig(t, W, H) {
    BIG.forEach(([a, b, text, fy]) => {
      if (t < a || t >= b) return;
      const portrait = H > W, k = seg(t, a, a + 0.32);
      g.save();
      g.globalAlpha = Math.min(1, k * 2, (b - t) / 0.14);
      g.translate(W / 2, H * (portrait ? fy : fy * 0.82));
      g.rotate(Math.sin((t - a) * 11) * 0.035 * Math.exp(-(t - a) * 1.4) - 0.025);
      const s = 0.5 + 0.5 * outBack(k);
      g.scale(s, s);
      outlined(text, 0, 0, Math.round(portrait ? W * 0.12 : H * 0.14), '#ffd23f', W * 0.88);
      g.restore();
    });
  }
  function drawCountdown(t, W, H) {
    if (t < 23.2 || t >= 26.2) return;
    const n = 3 - Math.floor(t - 23.2), f = (t - 23.2) % 1, portrait = H > W;
    const r = portrait ? W * 0.14 : H * 0.13, x = portrait ? W / 2 : W * 0.2, y = H * (portrait ? 0.125 : 0.3);
    g.save();
    g.translate(x, y);
    const s = 0.7 + 0.3 * outBack(seg(f, 0, 0.35));
    g.scale(s, s);
    g.fillStyle = 'rgba(17,24,48,0.75)'; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
    g.lineWidth = r * 0.14; g.lineCap = 'round';
    g.strokeStyle = 'rgba(255,255,255,0.2)'; g.beginPath(); g.arc(0, 0, r * 0.86, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#ffd640'; g.beginPath(); g.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - f)); g.stroke();
    outlined(String(n), 0, r * 0.06, Math.round(r * 1.25), '#ffd23f', r * 1.4);
    g.restore();
  }
  function drawFindRing(t, W, H) {
    if (t < 26.2 || t >= 28.6) return;
    const v = set.crystal.position.clone().project(camera);
    const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, base = Math.min(W, H) * 0.11;
    g.save();
    g.lineWidth = base * 0.12; g.strokeStyle = '#ffd640';
    for (let i = 0; i < 2; i++) {
      const k = ((t - 26.2) * 1.1 + i * 0.5) % 1;
      g.globalAlpha = (1 - k) * (1 - seg(t, 28.0, 28.6));
      g.beginPath(); g.arc(x, y, base * (0.7 + k * 1.1), 0, Math.PI * 2); g.stroke();
    }
    g.restore();
  }
  function drawFrameOverlays(t, W, H) {
    const vg = g.createRadialGradient(W / 2, H * 0.46, Math.min(W, H) * 0.42, W / 2, H * 0.5, Math.max(W, H) * 0.72);
    vg.addColorStop(0, 'rgba(40,16,4,0)'); vg.addColorStop(1, 'rgba(40,16,4,0.34)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    if (S.thumb) {
      const portrait = H > W;
      const fs = Math.round(portrait ? W * 0.17 : H * 0.165), maxW = W * (portrait ? 0.92 : 0.54);
      g.save(); g.translate(W * (portrait ? 0.5 : 0.69), H * (portrait ? 0.11 : 0.17)); g.rotate(-0.035);
      outlined('ES KRIM', 0, 0, fs, '#ffd23f', maxW);
      outlined('MELELEH?!', 0, fs * 1.08, fs, '#ff7a59', maxW);
      g.restore();
      return;
    }
    const flash = bell(t, 37.05, 37.4);
    if (flash > 0) { g.fillStyle = `rgba(255,244,200,${(flash * 0.32).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    drawFindRing(t, W, H);
    drawBig(t, W, H);
    drawCountdown(t, W, H);
    if (S.text) drawCaption(t, W, H);
  }

  // ---------- rendering ----------
  const size = () => (S.ratio === '9:16' ? (S.hi ? [1080, 1920] : [720, 1280]) : (S.hi ? [1920, 1080] : [1280, 720]));
  function applySize() {
    const [W, H] = size();
    canvas.width = W; canvas.height = H;
    renderer.setPixelRatio(1);
    renderer.setSize(W, H, false);
    camera.clearViewOffset();
    S.dirty = true;
  }
  function drawFrame(t) {
    const [W, H] = size();
    pose(t);
    placeCamera(S.thumb ? 8.6 : t, W / H);
    renderer.render(scene, camera);
    g.drawImage(renderer.domElement, 0, 0, W, H);
    drawFrameOverlays(t, W, H);
  }

  // =========================================================================
  // AUDIO: its own bus into the speakers and into the recorder
  // =========================================================================
  async function loadAudio() {
    if (S.buf || !IH.score || !IH.score.ensure()) return !!S.buf;
    const M = IH.score.manifest;
    try {
      const [music, SPK, CD3] = await Promise.all([IH.score.buffer('cue/DIRECTOR.mp3'), IH.score.buffer(M.motifs.SPK.file), IH.score.buffer(M.motifs.CD3.file)]);
      S.buf = { music, SPK, CD3 };
    } catch (e) { IH.ui.toast('Musik sutradara gagal dimuat. Video tetap jalan dengan efek suara.'); }
    return !!S.buf;
  }
  function stopAudio() {
    const a = S.audio;
    if (!a) return;
    S.audio = null;
    a.sources.forEach((n) => { try { n.stop(); } catch (e) {} });
    try { a.out.disconnect(); a.comp.disconnect(); } catch (e) {}
  }
  function startAudio(t0) {
    stopAudio();
    const ctx = IH.score && IH.score.ensure();
    if (!ctx) return null;
    const N = IH.score.nodes;
    const gain = (v, to) => { const n = ctx.createGain(); n.gain.value = v; if (to) n.connect(to); return n; };
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -5; comp.knee.value = 4; comp.ratio.value = 10; comp.attack.value = 0.003; comp.release.value = 0.2;
    comp.connect(ctx.destination);
    if (N.rec) comp.connect(N.rec);
    const out = gain(0.95, comp);
    const duck = gain(1, out), sfxBus = gain(0.9, out);
    const now = ctx.currentTime + 0.12;
    const at = (t) => now + Math.max(0, t - t0);
    const a = { ctx, now, out, comp, sources: [] };
    const play = (buf, when, offset, level, shape) => {
      if (!buf || offset >= buf.duration) return;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const gn = gain(level, duck);
      if (shape) shape(gn.gain);
      src.connect(gn); src.start(when, offset);
      a.sources.push(src);
    };
    if (S.music && S.buf) {
      const level = db(-1.6) * db(S.bed ? -8 : -2);
      const start = Math.max(t0, MUSIC_AT);
      const lift = (t) => 1 + 1.5 * (1 - seg(t, 9.9, 10.45));
      const env = (t) => Math.max(0.0001, level * lift(t) * clamp01((t - MUSIC_AT) / 2) * clamp01((45.5 - t) / 1.9));
      if (start < 45.4) {
        play(S.buf.music, at(start), start - MUSIC_AT, env(start), (p) => {
          p.setValueAtTime(env(start), at(start));
          [5.3, 9.9, 10.45, 43.6, 45.45].forEach((k) => { if (k > start) p.linearRampToValueAtTime(env(k), at(k)); });
        });
      }
      const M = IH.score.manifest;
      MOTIF_AT.forEach(([mt, key, lv]) => {
        const buf = S.buf[key];
        if (buf && mt + buf.duration > t0) play(buf, at(mt), Math.max(0, t0 - mt), db(M.motifs[key].gain) * lv * db(S.bed ? -3 : 0));
      });
    }
    if (S.sfx) SFX_AT.forEach(([st, name]) => { if (st >= t0 - 0.02) IH.score.sfx[name](at(st), sfxBus); });
    if (S.bed) {
      const low = db(-4);
      duck.gain.setValueAtTime(TALK.some(([x, y]) => t0 >= x && t0 < y) ? low : 1, now);
      TALK.forEach(([x, y]) => {
        if (x > t0) duck.gain.setTargetAtTime(low, at(x), 0.06);
        if (y > t0) duck.gain.setTargetAtTime(1, at(y), 0.18);
      });
    }
    S.audio = a;
    return a;
  }

  // ---------- transport ----------
  function now() {
    const c = S.clock;
    if (c.ctx && c.ctx.state === 'running') return c.t0 + Math.max(0, c.ctx.currentTime - c.now);
    return c.t0 + (performance.now() - c.perf) / 1000;
  }
  async function play(from) {
    if (!S.open) return;
    const start = from !== undefined ? from : (S.t >= DUR - 0.05 ? 0 : S.t);
    await loadAudio();
    if (!S.open) return;
    const a = startAudio(start);
    S.clock = { t0: start, perf: performance.now() + 120, ctx: a ? a.ctx : null, now: a ? a.now : 0 };
    S.t = start; S.playing = true; S.lastCap = -1; S.dirty = true;
    refresh();
  }
  function pause() {
    if (!S.playing) return;
    S.t = Math.min(DUR, now());
    S.playing = false;
    stopAudio(); stopSpeech();
    S.dirty = true;
    refresh();
  }
  function seek(t) {
    if (S.rec) return;
    const was = S.playing;
    pause();
    S.t = Math.max(0, Math.min(DUR, t)); S.dirty = true;
    if (was) play(S.t); else refresh();
  }

  // ---------- recording ----------
  const MIMES = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const canRecord = () => !!(window.MediaRecorder && canvas && canvas.captureStream);
  async function record() {
    if (S.rec) return;
    if (!canRecord()) { IH.ui.toast('Browser ini belum bisa merekam video. Coba Chrome terbaru, atau pakai perekam layar.'); return; }
    pause();
    let mic = null;
    if (S.mic && !IH.ARTIFACT) {
      try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
      catch (e) { IH.ui.toast('Mikrofon tidak diizinkan. Merekam tanpa suara narator.'); }
    }
    await loadAudio();
    if (!S.open) { if (mic) mic.getTracks().forEach((x) => x.stop()); return; }
    S.t = 0; drawFrame(0);
    const ctx = IH.score && IH.score.ensure();
    const stream = canvas.captureStream(30);
    const audioTrack = ctx && IH.score.nodes.rec && IH.score.nodes.rec.stream.getAudioTracks()[0];
    if (audioTrack) stream.addTrack(audioTrack);
    let micNode = null;
    if (mic && ctx && IH.score.nodes.rec) { micNode = ctx.createMediaStreamSource(mic); micNode.connect(IH.score.nodes.rec); }  // into the file only, never the speakers
    const mime = MIMES.find((m) => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } });
    let mr;
    try { mr = new MediaRecorder(stream, Object.assign({ videoBitsPerSecond: S.hi ? 12e6 : 8e6, audioBitsPerSecond: 192000 }, mime ? { mimeType: mime } : {})); }
    catch (e) { IH.ui.toast('Perekam gagal dibuka di perangkat ini.'); if (mic) mic.getTracks().forEach((x) => x.stop()); return; }
    const chunks = [];
    const rec = { mr, chunks, keep: true, stream, mic, micNode, frames: 0 };
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => {
      stream.getVideoTracks().forEach((x) => x.stop());
      if (audioTrack) stream.removeTrack(audioTrack);
      if (micNode) try { micNode.disconnect(); } catch (e) {}
      if (mic) mic.getTracks().forEach((x) => x.stop());
      if (!rec.keep || !chunks.length) return;
      const type = (mr.mimeType || mime || 'video/webm').split(';')[0];
      const ext = type.indexOf('mp4') >= 0 ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type });
      const name = `sparky-pintu1-${S.ratio.replace(':', 'x')}.${ext}`;
      S.lastFile = { blob, name, type };
      // honest smoothness report: a slow phone drops frames (sound and timing stay in sync)
      const fps = Math.min(30, Math.round(rec.frames / DUR));
      const smoothNote = fps >= 24 ? 'gerakannya mulus' : 'agak patah-patah: tutup aplikasi lain lalu rekam ulang, atau pakai perekam layar';
      note(`Rekaman jadi: ${name} (${(blob.size / 1048576).toFixed(1)} MB), sekitar ${fps} gambar/detik, ${smoothNote}.`);
      if (fps < 24) IH.ui.toast(`Rekaman hanya sekitar ${fps} gambar/detik di perangkat ini.`);
      IH.save(name, blob, type);
      refresh();
    };
    mr.onerror = () => { IH.ui.toast('Perekaman terhenti karena kesalahan.'); stopRecording(false); };
    S.rec = rec;
    mr.start(1000);
    await play(0);
    refresh();
  }
  function stopRecording(keep) {
    const r = S.rec;
    if (!r) return;
    S.rec = null;
    r.keep = keep;
    try { if (r.mr.state !== 'inactive') r.mr.stop(); } catch (e) {}
    refresh();
  }
  function stopAll() {
    if (S.rec) stopRecording(false);
    pause();
  }

  // ---------- preview narration (never recorded) ----------
  async function speak(text) {
    if (IH.ARTIFACT) {
      const tts = await IH.cap('tts');
      if (tts) tts.speak(text, { language: 'id' }).catch(() => {});
      return;
    }
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'id-ID'; u.rate = 1.04; u.pitch = 1.15;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (IH.ARTIFACT && S.narr) IH.cap('tts').then((t) => { if (t) t.stop(); });
  }
  function narrate(t) {
    if (!S.narr || !S.playing || S.rec) return;
    const i = CAPTIONS.findIndex(([a, b]) => t >= a && t < b);
    if (i < 0 || i === S.lastCap) return;
    S.lastCap = i;
    speak(CAPTIONS[i][2].replace(/\*/g, ''));
  }

  async function thumbnail(ratio) {
    if (S.rec) return;
    pause();
    const prev = S.ratio;
    try { await document.fonts.load(`800 80px ${FONT}`); } catch (e) {}
    if (!S.open) return;
    S.ratio = ratio; S.thumb = true; applySize();
    drawFrame(8.6);
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    S.thumb = false; S.ratio = prev; applySize();
    if (blob) IH.save(`thumbnail-sparky-${ratio.replace(':', 'x')}.png`, blob, 'image/png');
  }

  // ---------- the frame loop (replaces the simulator's while the director is open) ----------
  function takeover(clock) {
    clock.getDelta();
    if (!set) return false;
    if (S.playing) {
      const t = now();
      if (t >= DUR + (S.rec ? TAIL : 0)) {
        S.t = S.rec ? DUR + TAIL : DUR; S.playing = false; stopAudio(); stopSpeech();
        if (S.rec) stopRecording(true);
        refresh();
      } else S.t = t;
      S.dirty = true;
    }
    if (S.dirty) {
      S.dirty = false;
      try { drawFrame(Math.max(0, Math.min(S.t, DUR + TAIL - 0.001))); if (S.rec) S.rec.frames++; }
      catch (e) { console.warn('[IH] sutradara frame', e); }
      clockLabel();
      narrate(S.t);
    }
    return true;
  }

  // =========================================================================
  // UI
  // =========================================================================
  const fmt = (t) => `0:${String(Math.floor(t)).padStart(2, '0')}.${Math.floor((t % 1) * 10)}`;
  function clockLabel() {
    const t = Math.min(DUR, S.t);
    ui.time.textContent = `${fmt(t)} / 0:45`;
    if (document.activeElement !== ui.scrub || S.playing) ui.scrub.value = String(Math.round(t * 100));
  }
  function note(msg) { if (ui.note) ui.note.textContent = msg; }
  function refresh() {
    if (!ov) return;
    ui.play.textContent = S.playing ? 'Jeda' : 'Putar';
    ui.play.disabled = !!S.rec;
    ui.rec.textContent = '';
    if (S.rec) { const d = IH.ui.el('span', 'ih-rec-dot'); ui.rec.append(d, document.createTextNode('Batalkan rekaman')); }
    else ui.rec.textContent = 'Rekam 45 dtk';
    ui.scrub.disabled = !!S.rec;
    ui.toggles.forEach(([b, key]) => { b.setAttribute('aria-pressed', String(!!S[key])); b.disabled = !!S.rec; });
    ui.ratios.forEach(([b, r]) => { b.setAttribute('aria-pressed', String(S.ratio === r)); b.disabled = !!S.rec; });
    ui.res.textContent = S.hi ? '1080p' : '720p';
    ui.res.disabled = !!S.rec;
    ui.share.hidden = !(S.lastFile && !IH.ARTIFACT && navigator.canShare);
    clockLabel();
  }
  function build() {
    const { el, btn } = IH.ui;
    ov = el('div'); ov.id = 'ih-dir'; ov.hidden = true;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Mode Sutradara');
    const stage = el('div'); stage.id = 'ih-dir-stage';
    canvas = el('canvas'); canvas.id = 'ih-dir-canvas';
    canvas.addEventListener('click', () => { if (!S.rec) (S.playing ? pause() : play()); });
    stage.append(canvas);
    g = canvas.getContext('2d');
    const bar = el('div'); bar.id = 'ih-dir-bar';
    const row = () => { const r = el('div', 'ih-row'); bar.append(r); return r; };

    const r1 = row();
    ui.play = btn('Putar', 'big gold', () => (S.playing ? pause() : play()));
    ui.rec = btn('Rekam 45 dtk', 'big rose', () => { if (S.rec) { stopRecording(false); pause(); note('Rekaman dibatalkan.'); } else record(); });
    const back = btn('Keluar', 'big', () => close());
    r1.append(ui.play, ui.rec, back);

    const r2 = row();
    ui.scrub = el('input'); ui.scrub.id = 'ih-dir-scrub'; ui.scrub.type = 'range'; ui.scrub.min = '0'; ui.scrub.max = String(DUR * 100); ui.scrub.value = '0';
    ui.scrub.setAttribute('aria-label', 'Geser waktu video');
    ui.scrub.addEventListener('input', () => seek(ui.scrub.value / 100));
    ui.time = el('span', '', '0:00.0 / 0:45'); ui.time.id = 'ih-dir-time';
    r2.append(ui.scrub, ui.time);

    const r3 = row();
    ui.ratios = ['9:16', '16:9'].map((r) => { const b = btn(r, '', () => { pause(); S.ratio = r; applySize(); refresh(); }); r3.append(b); return [b, r]; });
    ui.res = btn('720p', '', () => { pause(); S.hi = !S.hi; applySize(); refresh(); }, 'Resolusi rekaman');
    r3.append(ui.res);
    const toggle = (label, key, title) => {
      const b = btn(label, '', () => {
        S[key] = !S[key];
        if (key === 'narr' && !S.narr) stopSpeech();
        if (S.playing && (key === 'music' || key === 'sfx' || key === 'bed')) play(now()); else S.dirty = true;
        refresh();
      }, title);
      return [b, key];
    };
    ui.toggles = [toggle('Musik', 'music'), toggle('Efek', 'sfx'), toggle('Teks', 'text')];
    ui.toggles.forEach(([b]) => r3.append(b));

    const r4 = row();
    const extra = [toggle('Ruang narator', 'bed', 'Musik dipelankan supaya suaramu jelas'), toggle('Contoh narasi', 'narr', 'Dibacakan saat pratinjau, tidak ikut direkam')];
    if (!IH.ARTIFACT && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) extra.push(toggle('Rekam suaraku', 'mic', 'Suara dari mikrofon ikut masuk ke video'));
    extra.forEach((x) => { ui.toggles.push(x); r4.append(x[0]); });

    const r5 = row();
    ui.share = btn('Bagikan', '', async () => {
      const f = S.lastFile;
      if (!f) return;
      try { await navigator.share({ files: [new File([f.blob], f.name, { type: f.type })], title: YT_TITLE }); }
      catch (e) { if (e && e.name !== 'AbortError') IH.ui.toast('Bagikan belum didukung; file sudah diunduh.'); }
    });
    r5.append(
      btn('Thumbnail 16:9', '', () => thumbnail('16:9')),
      btn('Thumbnail 9:16', '', () => thumbnail('9:16')),
      btn('Judul & deskripsi', '', () => copyTextSafe(`${YT_TITLE}\n\n${YT_DESC}`, 'Judul dan deskripsi disalin.')),
      ui.share
    );
    ui.note = el('p', 'ih-note', 'Pintu 1 dari naskah pilot. Saat merekam, biarkan layar tetap menyala dan jangan pindah aplikasi.');
    ui.note.style.textAlign = 'center';
    bar.append(ui.note);
    ov.append(stage, bar);
    ['pointerdown', 'wheel', 'touchstart'].forEach((n) => ov.addEventListener(n, (e) => e.stopPropagation(), { passive: true }));
    document.body.appendChild(ov);
  }

  // ---------- enter / leave ----------
  function open() {
    if (S.open) return;
    if (typeof THREE === 'undefined' || !renderer || !scene) { IH.ui.toast('Panggung 3D belum siap.'); return; }
    IH.ui.close();
    if (IH.imersif) IH.imersif.exit();
    if (IH.score) { IH.score.ensure(); IH.score.stopAll(); }
    if (!ov) build();
    IH.directorActive = true;
    const lights = [ambLight, dirLight, fillLight, rimLight];
    saved = {
      bg: scene.background, exposure: renderer.toneMappingExposure, fov: camera.fov, focus: document.activeElement,
      lights: lights.map((l) => [l, l.color.clone(), l.intensity, l.position.clone()])
    };
    try { set = buildSet(); }
    catch (e) {
      console.warn('[IH] sutradara set', e);
      IH.directorActive = false; saved = null; set = null;
      IH.ui.toast('Set sutradara gagal dibangun di perangkat ini.');
      return;
    }
    mainStageGroup.visible = false;
    scene.add(set.root);
    scene.background = new THREE.Color(0x2a1b12);
    renderer.toneMappingExposure = 1.0;
    const lamp = (l, c, i, x, y, z) => { l.color.set(c); l.intensity = i; l.position.set(x, y, z); };
    lamp(ambLight, 0xfff1dc, 0.52, 0, 0, 0);
    lamp(dirLight, 0xfff4e2, 0.88, 3.5, 7, 6);
    lamp(fillLight, 0xbcd8ff, 0.28, -6, 3, 5);
    lamp(rimLight, 0xffc46b, 0.45, 1, 5, -1);
    ov.hidden = false;
    S.open = true; S.t = 0; S.playing = false; S.thumb = false;
    applySize();
    IH.takeover = takeover;
    IH.ui.setDockState('sutradara', true);
    refresh();
    loadAudio();
    if (document.fonts && document.fonts.load) document.fonts.load(`800 48px ${FONT}`).then(() => { S.dirty = true; }).catch(() => {});
    setTimeout(() => { try { ui.play.focus({ preventScroll: true }); } catch (e) {} }, 50);
  }
  function close() {
    if (!S.open) return;
    stopAll();
    S.open = false;
    IH.takeover = null;
    IH.directorActive = false;
    ov.hidden = true;
    if (set) {
      scene.remove(set.root);
      const holder = new THREE.Group(); holder.add(set.root);
      disposeHierarchy(holder);
      set = null;
    }
    if (saved) {
      scene.background = saved.bg;
      renderer.toneMappingExposure = saved.exposure;
      camera.fov = saved.fov;
      saved.lights.forEach(([l, c, i, p]) => { l.color.copy(c); l.intensity = i; l.position.copy(p); });
    }
    mainStageGroup.visible = true;
    camera.clearViewOffset();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    updateAdaptivePixelRatio();
    renderer.setSize(window.innerWidth, window.innerHeight);
    try { applyLightingMode(); adjustCameraForMode(); } catch (e) {}
    IH.ui.setDockState('sutradara', false);
    if (IH.score) IH.score.resume();
    saved = null;
  }

  // keyboard while the director is open
  IH.blockKeys = (e) => {
    if (!S.open) return false;
    if (e.ctrlKey || e.metaKey || e.altKey) return true;
    const tag = e.target && e.target.tagName;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === ' ' && tag !== 'BUTTON' && !S.rec) { e.preventDefault(); if (S.playing) pause(); else play(); }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && tag !== 'INPUT') { e.preventDefault(); seek(S.t + (e.key === 'ArrowLeft' ? -2 : 2)); }
    return true;
  };
  document.addEventListener('visibilitychange', () => {
    if (!S.open || !document.hidden) return;
    if (S.rec) { stopRecording(false); note('Rekaman dibatalkan karena layar disembunyikan. Rekam ulang dengan layar tetap terbuka.'); }
    pause();
  });

  IH.ui.register({ id: 'sutradara', label: 'Sutradara', title: 'Mode Sutradara: video Pintu 1', action: () => open() });

  IH.sutradara = { open, close, play, pause, seek, record, thumbnail, DUR, CAPTIONS, get state() { return { open: S.open, t: S.t, playing: S.playing, recording: !!S.rec, ratio: S.ratio }; }, frame(t) { if (!S.open) return; pause(); S.t = t; drawFrame(Math.max(0, Math.min(t, DUR + TAIL - 0.001))); clockLabel(); S.dirty = false; } };
})();

// ---- 6
// UJI BATAS: push the particle sky until the device breaks, then settle a little below that point.
(function () {
  'use strict';
  const IH = window.IH;
  const KEY = 'ih-batas';
  const RAMP = [6000, 14000, 30000, 60000, 120000, 240000, 480000, 960000];
  const MIN_FPS = 30, MAX_BUILD_MS = 1500, SETTLE = 0.72;
  const id = (n) => Math.round(n).toLocaleString('id-ID');
  const state = { running: false, abort: false, status: '', rows: [], verdict: '', stress: '' };
  let probe = null;

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const frames = (k) => new Promise((res) => { let i = 0; const step = () => (++i >= k ? res() : requestAnimationFrame(step)); requestAnimationFrame(step); });
  const paint = () => { IH.ui.refresh('batas'); return frames(2); };

  IH.on('frame', (f) => { if (probe) probe.push(f.raw); });

  // average fps and the slow tail over about 1.4 s (longer on slow devices, so at least 10 frames count)
  async function measure() {
    await sleep(450);
    probe = [];
    const t0 = performance.now();
    while (performance.now() - t0 < 1400 || (probe.length < 10 && performance.now() - t0 < 5000)) {
      if (state.abort || document.hidden) break;
      await sleep(80);
    }
    const a = probe.slice().sort((x, y) => x - y);
    probe = null;
    if (!a.length) return { fps: 0, p95: 999 };
    const sum = a.reduce((s, x) => s + x, 0);
    return { fps: a.length / sum, p95: a[Math.min(a.length - 1, Math.floor(a.length * 0.95))] * 1000 };
  }

  async function step(n) {
    state.status = `Membangun ${id(n)} partikel…`;
    await paint();
    const t0 = performance.now();
    IH.semesta.setTier(n, true);
    const build = performance.now() - t0;
    state.status = `Mengukur ${id(n)} partikel…`;
    await paint();
    const m = await measure();
    const lost = webglContextLost;
    const why = lost ? 'WebGL putus' : m.fps < MIN_FPS ? 'fps rendah' : build > MAX_BUILD_MS ? 'jeda terlalu lama' : '';
    const row = { n, fps: m.fps, p95: m.p95, build, pass: !why, why };
    state.rows.push(row);
    return row;
  }

  function guard() {
    if (state.abort) throw new Error('stop');
    if (document.hidden) throw new Error('hidden');
    if (IH.directorActive) throw new Error('director');
  }

  async function run() {
    if (state.running) return;
    state.running = true; state.abort = false; state.rows = []; state.verdict = ''; state.stress = '';
    const before = { tier: IH.semesta.tier, q: qualityScale, cap: IH.dprCap };
    IH.testing = true;
    IH.semesta.setVisible(true);
    qualityScale = 1; updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight);
    try {
      let pass = 0, fail = 0;
      for (const n of RAMP) {
        guard();
        const r = await step(n);
        guard();
        if (r.pass) pass = n; else { fail = n; break; }
      }
      for (let k = 0; k < 2 && pass && fail; k++) {        // narrow down the breaking point
        const mid = Math.round(Math.sqrt(pass * fail) / 1000) * 1000;
        if (mid <= pass || mid >= fail || webglContextLost) break;
        const r = await step(mid);
        guard();
        if (r.pass) pass = mid; else fail = mid;
      }
      const tier = pass ? Math.max(6000, Math.min(480000, Math.round((pass * SETTLE) / 1000) * 1000)) : 6000;
      IH.semesta.setTier(tier, true);

      // resolution: only raise it if there is real headroom at the chosen tier
      let cap = null;
      const dpr = window.devicePixelRatio || 1;
      const baseCap = window.innerWidth < 768 ? 1.5 : 2.0;
      if (pass >= 30000) {
        for (const c of [2, 2.5, 3]) {
          if (c <= baseCap || c > dpr + 0.01) continue;
          guard();
          state.status = `Mengukur resolusi ${String(c).replace('.', ',')}×…`;
          IH.dprCap = c; updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight);
          await paint();
          const m = await measure();
          if (m.fps >= 45) cap = c; else break;
        }
      }
      IH.dprCap = cap;

      const broke = fail ? `, jebol di ${id(fail)}` : ', belum jebol di batas uji';
      state.verdict = pass
        ? `Lolos sampai ${id(pass)}${broke}. Disetel ke ${id(tier)} partikel${cap ? `, resolusi ${String(cap).replace('.', ',')}×` : ''}.`
        : `Sudah tersendat di ${id(fail)} partikel, tingkat paling kecil. Disetel ke ${id(tier)}; matikan partikel di menu Semesta bila masih tersendat.`;
      save({ tier, pass, fail, dprCap: cap, at: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) });
    } catch (e) {
      IH.dprCap = before.cap;
      IH.semesta.setTier(before.tier, true);
      const why = e.message === 'hidden' ? 'layar disembunyikan' : e.message === 'stop' ? 'dihentikan' : e.message === 'director' ? 'Mode Sutradara dibuka' : 'ada kesalahan';
      state.verdict = `Uji batal (${why}). Setelan lama dipakai lagi.`;
      if (e.message !== 'hidden' && e.message !== 'stop' && e.message !== 'director') console.warn('[IH] uji batas', e);
    } finally {
      probe = null;
      IH.testing = false; state.running = false; state.status = '';
      qualityScale = before.q; updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight);
      IH.ui.refresh('batas'); IH.ui.refresh('semesta');
      if (IH.ui.openId !== 'batas') IH.ui.toast(state.verdict);
    }
  }

  // switch through every door and phase quickly; geometry and texture counts must return to where they started
  async function stress() {
    if (state.running) return;
    state.running = true; state.abort = false; state.stress = '';
    const keep = { d: currentDoorIdx, p: currentPhaseIdx, l: isLineupMode, h: lineupHighlightIdx };
    let failed = 0, done = 0, errors = 0;
    const onErr = () => { errors++; };
    window.addEventListener('error', onErr);
    IH.testing = true;
    try {
      isMasterTour = false; isEvolving = false; isLineupMode = false;
      rebuildStage(); await frames(3);
      const mem0 = { g: renderer.info.memory.geometries, t: renderer.info.memory.textures };
      const t0 = performance.now();
      for (let d = 0; d < DOORS.length; d++) {
        for (let p = 0; p < 4; p++) {
          guard();
          currentDoorIdx = d; currentPhaseIdx = p;
          rebuildStage(); done++;
          if (!activeRigs.length) failed++;
          if (p === 0) { state.status = `Ganti pintu ${d + 1}/${DOORS.length}…`; await paint(); }
          else await frames(1);
        }
      }
      const secs = (performance.now() - t0) / 1000;
      currentDoorIdx = keep.d; currentPhaseIdx = keep.p;
      rebuildStage(); await frames(3);
      const mem1 = { g: renderer.info.memory.geometries, t: renderer.info.memory.textures };
      const leak = mem1.g > mem0.g * 1.15 + 20 || mem1.t > mem0.t + 12;
      state.stress = `${done} pergantian dalam ${secs.toFixed(0)} dtk, ${failed + errors} gagal. Geometri ${mem0.g} → ${mem1.g}, tekstur ${mem0.t} → ${mem1.t}: ${leak ? 'ADA KEBOCORAN MEMORI' : 'memori stabil'}.`;
    } catch (e) {
      state.stress = 'Uji ganti pintu dihentikan.';
    } finally {
      window.removeEventListener('error', onErr);
      currentDoorIdx = keep.d; currentPhaseIdx = keep.p; isLineupMode = keep.l; lineupHighlightIdx = keep.h;
      rebuildStage();
      IH.testing = false; state.running = false; state.status = '';
      IH.ui.refresh('batas');
    }
  }

  function panel(box) {
    const { el, btn } = IH.ui;
    box.append(el('p', 'ih-note', 'Beban dinaikkan sampai jebol, lalu disetel sedikit di bawah titik itu. Biarkan layar menyala dan jangan pindah aplikasi. Sekitar 1 menit.'));
    const row = el('div', 'ih-row');
    if (state.running) row.append(btn('Hentikan uji', 'big rose', () => { state.abort = true; }));
    else row.append(btn('Mulai uji sampai jebol', 'big gold', run), btn('Ganti pintu 48×', 'big', stress));
    box.append(row);
    if (state.status) box.append(el('p', 'ih-note', state.status));
    if (state.verdict) { const c = el('div', 'ih-card'); c.append(el('b', '', state.verdict)); box.append(c); }
    if (state.rows.length) {
      const wrap = el('div', 'ih-scroll-x'), tb = el('table', 'ih-table');
      const tr = (cells, tag) => { const r = el('tr'); cells.forEach((c) => r.append(el(tag || 'td', '', c))); tb.append(r); };
      tr(['Partikel', 'FPS', 'Frame lambat', 'Jeda', 'Hasil'], 'th');
      state.rows.forEach((r) => tr([id(r.n), r.fps.toFixed(0), `${r.p95.toFixed(0)} ms`, `${r.build.toFixed(0)} ms`, r.pass ? 'lolos' : `jebol: ${r.why}`]));
      wrap.append(tb); box.append(wrap);
    }
    if (state.stress) { const c = el('div', 'ih-card'); c.append(el('span', '', state.stress)); box.append(c); }
    if (!state.running) {
      const chips = el('div', 'ih-row');
      RAMP.slice(0, 7).forEach((n) => {
        const b = btn(n >= 1000 ? `${n / 1000} rb` : String(n), '', () => { IH.semesta.setTier(n); save(Object.assign(load() || {}, { tier: n, manual: true })); });
        b.setAttribute('aria-pressed', String(IH.semesta.tier === n));
        chips.append(b);
      });
      box.append(el('div', 'ih-label', 'Atur partikel sendiri'), chips);
      const last = load();
      box.append(el('p', 'ih-note', `Sekarang ${id(IH.semesta.tier)} partikel, resolusi ${renderer.getPixelRatio().toFixed(2).replace('.', ',')}×.`
        + (last && last.at ? ` Uji terakhir ${last.at}: lolos ${id(last.pass || 0)}${last.fail ? `, jebol ${id(last.fail)}` : ''}.` : '')));
    }
  }

  IH.on('boot', () => {
    const last = load();
    if (last && last.dprCap) { IH.dprCap = last.dprCap; updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight); }
  });
  IH.ui.register({ id: 'batas', label: 'Uji Batas', title: 'Uji Batas perangkat', build: panel });
  IH.batas = { run, stress, state, stop() { state.abort = true; } };
})();
