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
    const midis = notes.map((n) => quantize(midiOf(n), key));
    if (IH.klan && IH.klan.tap(midis, t, len)) return;   // v11.7: alat musik klan
    midis.forEach((m, i) => bell(m, t + i * 0.035, len, 0.1 / Math.sqrt(notes.length)));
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
    if (changed && S.enabled && !S.track && !IH.directorActive && !(IH.klan && IH.klan.on)) playMotif(motifKeys());   // v11.7: tema akustik ada di klan.js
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
    ensure: ensureCtx, pinjam(oc, fn) { const c = ctx; ctx = oc; try { return fn(); } finally { ctx = c; } },   // efek bunyi dirender ke konteks lain, misalnya luring untuk video
    buffer: (file) => cueBuffer(file), toggle: () => setEnabled(!S.enabled), setEnabled,
    tone, sfx: SFX, bell, playMotif, stopMotifs, duck, applyMix, beat, levels, cueSheet, playTrack, stopTrack,
    stopAll() { if (IH.klan) IH.klan.stop(); if (ctx) stopVoice(ctx.currentTime, 0.3); S.wanted = null; stopMotifs(); if (S.track) { pauseTracks(); S.track = null; } },
    resume: sync,
    // v11.6: suasana bisa dipindah dari luar (Jeda Napas memakai Rehat lalu kembali)
    get mood() { return S.mood; },
    setMood(id) {
      if (!MOODS.some((m) => m[0] === id) || S.mood === id) return;
      S.mood = id; if (S.track) stopTrack();
      if (S.enabled) sync();
      setTimeout(() => IH.ui.refresh('score'), 250);
    }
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

  const S = { tier: 14000, shape: 'LOGO', manual: null, mode: 'auto', ada: 0, nebula: true, ripple: true, mix: 1, dur: 2.4, pulse: 0, lastBeat: -1, fpsAcc: 0, fpsN: 0, lowWindows: 0, ready: false, timer: 0 };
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
  function schedule(ms) { clearTimeout(S.timer); S.timer = setTimeout(() => { if (tampak() || S.ada) morphTo(wanted()); else setColors(wanted()); }, ms === undefined ? 350 : ms); }   // tersembunyi: cukup ganti warna langit

  function setTier(n, quiet) {
    n = Math.round(n);
    if (!S.ready || !okTier(n) || n === S.tier) return;
    S.tier = n;
    cache.clear();
    const shape = build(S.shape, n);
    swapGeometry(shape, shape, 1, 1);
    if (!quiet) { IH.ui.refresh('semesta'); IH.ui.refresh('batas'); }
  }

  // v12.1.0: bawaan "Ikut musik". Rasi partikel baru muncul saat Musik menyala atau di Imersif (tema klan yang singkat tidak menghitung), supaya karakter dan rumahnya terlihat jelas dan HP tetap ringan.
  const MODE = [['auto', 'Ikut musik'], ['on', 'Selalu'], ['off', 'Mati']];
  try { const m = localStorage.getItem('ih-partikel'); if (MODE.some((x) => x[0] === m)) S.mode = m; } catch (e) {}
  const berbunyi = () => !!(IH.score && (IH.score.enabled || IH.score.current));
  const tampak = () => IH.testing || S.mode === 'on' || (S.mode === 'auto' && (IH.immersive || berbunyi()));
  function setMode(m) { S.mode = m; try { localStorage.setItem('ih-partikel', m); } catch (e) {} schedule(0); IH.ui.refresh('semesta'); }

  function defaultTier() {
    try {
      const saved = JSON.parse(localStorage.getItem('ih-batas') || 'null');
      if (saved && okTier(saved.tier)) return Math.round(saved.tier);
    } catch (e) {}
    return window.innerWidth < 768 ? 6000 : 14000;   // HP mulai dari yang teringan; Uji Batas boleh menaikkannya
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
    schedule(3600);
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
    const mau = live && tampak();
    if (mau && !S.ada && S.shape !== wanted()) morphTo(wanted(), 1.6);
    S.ada = IH.testing ? 1 : clamp(S.ada + (mau ? dt / 1.4 : -dt / 0.9), 0, 1);
    points.visible = live && S.ada > 0;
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
    u.uOpacity.value = ((IH.immersive ? 0.95 : 0.3) + (lv ? Math.min(0.15, lv.low * 0.2) : 0)) * S.ada;   // softer behind the character while the UI is up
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
    if (!IH.testing && points.visible) {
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
    const pilih = el('div', 'ih-row');
    MODE.forEach(([id, label]) => { const b = btn(label, '', () => setMode(id)); b.setAttribute('aria-pressed', String(S.mode === id)); pilih.append(b); });
    box.append(el('div', 'ih-label', 'Partikel tampil'), pilih, el('p', 'ih-note', 'Ikut musik: partikel mati saat sunyi, lalu muncul saat musik menyala atau di Imersif. Karakternya lebih jelas dan HP lebih ringan.'));
    row.append(flag('Nebula', 'nebula'), flag('Riak lantai', 'ripple'));
    box.append(el('div', 'ih-label', 'Langit dan lantai'), row);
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
    get mode() { return S.mode; }, setMode, get tampak() { return S.ada > 0; },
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
    g.fillText(`${IH.namaTampil(cfg)}, Fase ${PHASES[getShownPhaseIdx()]}, Opsi ${currentVariant}`, W / 2, 1210);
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
// SUTRADARA: Episode 1 "Sparky dan Es Krim yang Meleleh", film 45 detik yang dibuat di dalam simulator.
// Setiap bingkai adalah fungsi murni dari t, jadi geseran waktu, putar ulang, thumbnail, dan rekaman selalu sama.
(function () {
  'use strict';
  const IH = window.IH;
  const DUR = 45, TAIL = 0.7, FOV = 36, THUMB_T = 8.6;

  // ---------- naskah ----------
  // Teks, waktu dialog, batas shot, jeda, dan judul YouTube datang dari film_ep1 di data/semesta.json.
  let CAPTIONS = [], TALK = [], YT_TITLE = '', YT_DESC = '';
  // B berisi semua ketukan film, dihitung dari batas shot, jeda tunjuk, dan ketukan musik di data itu.
  let B = {}, BIG = [], SFX_AT = [], CUTS = [], SHOTS = [];
  function setScript(F) {
    CAPTIONS = F.dialog.map(([a, b, who, text]) => [a, b, text, who]);
    YT_TITLE = F.youtube.judul; YT_DESC = F.youtube.deskripsi;
    TALK = [];
    CAPTIONS.forEach(([a, b]) => { const l = TALK[TALK.length - 1]; if (l && a - l[1] < 0.6) l[1] = Math.max(l[1], b); else TALK.push([a, b]); });
    const [, melt, run, sneeze, find, win, banana, horn, share, wave, end] = F.shot.map((x) => x[0]), cling = F.kena_musik['ZZZT-CLING'];
    B = {
      melt, run, find, win, banana, horn, share, wave, end, ask: F.jeda_tunjuk[0], answer: F.jeda_tunjuk[1], cling,
      pull: 0.32, off: 0.92,
      stop: run + 1.15, go: run + 1.75, hid: sneeze - 0.05,          // Tik-Tik berhenti 0,6 detik di tengah lari
      close: sneeze, ha: sneeze + 1.15, sn: sneeze + 2.65, fix: find - 0.95,
      dings: [find + 1.2, find + 6.1],
      stick: banana + 1.35, slip: banana + 2.95, land: banana + 3.95,
      fly: horn + 0.25, seat: horn + 1.5, horns: horn + 0.7, charge: horn + 2.4,
      give: share + 0.9, eat: share + 2.15
    };
    BIG = [      // [mulai, selesai, teks, tinggi di layar tegak, x dan y di layar lebar]
      [find + 5, B.answer, 'TUNJUK DI SINI!', 0.105, 0.755, 0.15],
      [horn + 0.4, B.charge + 0.2, 'TANDUK SIAP…', 0.17, 0.76, 0.3],
      [B.cling - 0.15, B.cling + 0.9, 'ZZZT-CLING!', 0.17, 0.76, 0.3]
    ];
    // [waktu, efek, nomor baris]. Efek yang meniru suara tokoh dilewati kalau baris itu sudah punya rekaman
    SFX_AT = [
      [B.pull + 0.12, 'pop'], [B.off, 'tick'], [melt + 0.35, 'pop'], [melt + 1.35, 'pop'], [melt + 2.3, 'pop'], [B.go - 0.05, 'giggle', 2],
      [B.sn - 0.62, 'sneeze', 3], [B.sn + 0.13, 'pop'], [B.sn + 0.36, 'pop'], [B.fix + 0.42, 'tick'], [B.dings[0], 'ding'], [B.dings[1], 'ding'],
      [win + 0.2, 'fanfare'], [win + 1.3, 'shimmer'], [B.stick, 'pop'], [B.slip, 'whoosh'], [B.land, 'pop'], [B.land + 0.35, 'giggle', 8],
      [B.fly, 'whoosh'], [B.seat, 'tick'], [B.cling - 0.7, 'zzzt'], [B.cling, 'cling'], [B.cling + 0.6, 'shimmer'], [B.eat, 'pop'], [B.eat + 0.05, 'giggle', 11]
    ];
    for (let x = run + 0.1; x < B.hid; x += 0.17) if (x < B.stop || x > B.go) SFX_AT.push([x, 'step']);
    for (let x = wave + 0.35; x < end - 0.35; x += 0.24) SFX_AT.push([x, 'step']);
    // pose dihaluskan di batas ini. Batas lain adalah potongan gambar, jadi tidak perlu dihaluskan
    CUTS = [sneeze, win, banana, horn, wave];
    SHOTS = makeShots();
  }
  const loadScript = () => IH.dataSemesta().then((d) => setScript(d.film_ep1));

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

  // Tampilan baru adalah bawaan. Yang lama disimpan: buka dengan ?film=lama, dan tombol gantinya muncul lagi
  const LAMA = new URLSearchParams(location.search).get('film') === 'lama';
  const S = {
    open: false, t: 0, playing: false, dirty: true, ratio: '9:16', hi: false,
    music: true, sfx: true, text: true, bed: true, narr: false, mic: false,
    thumb: false, clock: null, audio: null, buf: null, rec: null, lastCap: -1,
    voice: {}, take: null, peek: null, gaya: LAMA ? 'lama' : 'baru'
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

    // ruang, dinding, dan perabot klan ada di js/kamar.js
    const baru = S.gaya === 'baru', { papan, dahan } = IH.kamar[baru ? 'pola' : 'sparky']({ root, std, basic, texOf, add });   // tampilan baru: js/kamar-pola.js

    // ---------- mini glass fridge ----------
    const fr = new T.Group(); fr.position.set(-0.98, 0, -1.0); root.add(fr);
    const W = 1.06, H = 2.2, D = 0.7, shell = std(baru ? '#a83226' : '#e4604a', { roughness: 0.3, metalness: 0.08 });
    // satu cangkang bersudut bulat, seperti punggung kumbang
    add(fr, papan(W, H - 0.06, D, 0.17, [W - 0.17, H - 0.36, 0.09]), shell, 0, H / 2 + 0.03, 0);
    add(fr, papan(W - 0.1, H - 0.2, 0.05, 0.12), shell, 0, H / 2 + 0.03, -D / 2 + 0.03);
    [-0.36, 0.36].forEach((x) => add(fr, cyl(0.055, 0.045, 0.09, 16), std('#22304a'), x, 0.035, 0.2));
    s.inner = add(fr, new T.PlaneGeometry(W - 0.18, H - 0.4), basic('#f4fbff'), 0, H / 2 + 0.04, -D / 2 + 0.035);
    s.panel = add(fr, box(W - 0.3, 0.05, 0.3), glow('#dff6ff', 1.0), 0, H - 0.13, 0);
    [0.86, 1.46].forEach((y) => add(fr, box(W - 0.18, 0.035, D - 0.12), std('#cfeefc', { transparent: true, opacity: 0.55, roughness: 0.1 }), 0, y, -0.02));
    add(fr, cyl(0.09, 0.1, 0.3, 14), std('#ffffff'), -0.27, 1.03, -0.05);
    add(fr, cyl(0.045, 0.05, 0.08, 12), std('#3b82f6'), -0.27, 1.22, -0.05);
    add(fr, sph(0.11), std('#ef4444', { roughness: 0.35 }), 0.02, 0.99, -0.02);
    add(fr, sph(0.1), std('#fb923c', { roughness: 0.4 }), 0.24, 0.98, -0.08);
    add(fr, box(0.17, 0.26, 0.16), std('#38a3a5'), 0.24, 1.61, -0.06);
    add(fr, cyl(0.1, 0.08, 0.19, 14), std('#f9a8d4'), -0.2, 1.57, -0.04);
    add(fr, sph(0.12), std('#a3e635', { roughness: 0.45 }), -0.18, 0.4, -0.05);
    add(fr, sph(0.12), std('#c084fc', { roughness: 0.45 }), 0.12, 0.4, -0.05);
    const frame = std('#e9fffb', { roughness: 0.2, metalness: 0.35 });
    add(fr, papan(W - 0.10, H - 0.26, 0.05, 0.12, [W - 0.23, H - 0.40, 0.07]), frame, 0, H / 2 + 0.03, D / 2 + 0.02);
    add(fr, box(W - 0.16, H - 0.44, 0.015), new T.MeshStandardMaterial({ color: lin('#bfe9ff'), transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.3, depthWrite: false }), 0, H / 2 + 0.06, D / 2 + 0.02);
    add(fr, cyl(0.022, 0.022, 0.6, 10), std('#f8fafc', { metalness: 0.7, roughness: 0.2 }), W / 2 - 0.15, 1.25, D / 2 + 0.08);
    s.fridgeLight = new T.PointLight(0xcdefff, 1.2, 3.2, 2); s.fridgeLight.position.set(0, 1.75, 0.08); fr.add(s.fridgeLight);
    // dudukan baterai di atas kulkas
    if (!baru) add(fr, cyl(0.21, 0.25, 0.08, 24), std('#1f2a44', { metalness: 0.6, roughness: 0.3 }), 0, H + 0.1, D / 2 - 0.12);
    s.socketRing = add(fr, new T.TorusGeometry(0.17, 0.028, 10, 32), glow('#ffd23f', 0.2), 0, H + 0.145, D / 2 - 0.12);
    s.socketRing.rotation.x = Math.PI / 2;
    s.socket = new T.Vector3(-0.98, H + 0.3, -1.0 + D / 2 - 0.12);

    // ---------- table with the melon ice cream (one group, so the thumbnail can move it) ----------
    const table = new T.Group(); root.add(table); s.table = table;
    // meja dari irisan batang pohon, tiga kaki lengkung
    add(table, new T.LatheGeometry([[0.001, 0.655], [0.50, 0.655], [0.55, 0.668], [0.565, 0.69], [0.55, 0.716], [0.535, 0.725], [0.001, 0.725]].map(([a, b]) => new T.Vector2(a, b)), 64), std('#7a4a2a', { roughness: 0.6 }), 0, 0, 0);
    const ringTex = texOf(256, 256, (x) => {
      x.fillStyle = '#ecd2a4'; x.fillRect(0, 0, 256, 256);
      for (let i = 1; i < 11; i++) { x.strokeStyle = `rgba(150,96,48,${0.20 + 0.18 * (i % 3 === 0)})`; x.lineWidth = i % 3 ? 2 : 3.5; x.beginPath(); x.ellipse(124 - i * 0.4, 130 + i * 0.3, i * 12, i * 11.6, 0.4, 0, 7); x.stroke(); }
    });
    const top = add(table, new T.CircleGeometry(0.535, 64), new T.MeshStandardMaterial({ map: ringTex, roughness: 0.7 }), 0, 0.727, 0);
    top.rotation.x = -Math.PI / 2;
    [0.5, 2.6, 4.7].forEach((r) => { const kaki = add(table, dahan([[0.08, 0.66, 0], [0.20, 0.42, 0], [0.16, 0.20, 0], [0.34, 0.025, 0]], 0.055, 0.036, 22, 12), std('#7a4a2a', { roughness: 0.55 }), 0, 0, 0); kaki.rotation.y = r; });

    const bowlGeo = () => new T.LatheGeometry([[0.001, 0], [0.13, 0.01], [0.21, 0.06], [0.255, 0.165]].map(([a, b]) => new T.Vector2(a, b)), 48);
    const makeBowl = (scoopHex, rimHex) => {
      const b = new T.Group();
      add(b, bowlGeo(), std('#f8fbff', { side: T.DoubleSide, roughness: 0.22 }), 0, 0, 0);
      const rim = add(b, new T.TorusGeometry(0.255, 0.016, 8, 36), std(rimHex), 0, 0.165, 0);
      rim.rotation.x = Math.PI / 2;
      b.userData.scoops = [[-0.09, 0.16, 0.03], [0.095, 0.165, 0.0], [0.0, 0.275, -0.03]].map(([x, y, z]) => {
        const sc = add(b, sph(0.125, 34, 26), std(scoopHex, { roughness: 0.55 }), x, y, z);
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
    s.drops = [0, 1, 2, 3].map(() => add(table, sph(0.024, 14, 12), std('#9fd455', { roughness: 0.2 }), 0, 0, 0));
    table.position.set(0.82, 0, -0.2);

    // ---------- balok mainan ----------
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
    s.batSpot = new T.Vector3(-0.08, 0.2, 1.42);   // kiri
    s.banSpot = new T.Vector3(0.98, 0.2, 1.4);     // kanan, sama tinggi dan sama jauh dari kamera

    // ---------- Tik-Tik, si baut kecil ----------
    const tik = new T.Group(); root.add(tik); s.tik = tik;
    const steel = std('#b9c6da', { metalness: 0.7, roughness: 0.3 }), nut = std('#ff9a3c', { metalness: 0.25, roughness: 0.36 });
    // badan pegas: satu putaran halus dengan tiga gelang
    const ribs = [];
    for (let i = 0; i <= 44; i++) { const k = i / 44, e = Math.min(1, Math.sin(Math.PI * k) * 5); ribs.push(new T.Vector2(Math.max(0.001, (0.09 + 0.017 * Math.pow(Math.sin(k * Math.PI * 4), 2)) * Math.sqrt(e)), 0.115 + 0.21 * k)); }
    add(tik, new T.LatheGeometry(ribs, 48), steel, 0, 0, 0);
    // kepala mur segi enam bersudut bulat
    const hd = new T.Group(); hd.position.set(0, 0.385, 0); tik.add(hd); s.tikHead = hd;
    const hex = new T.Shape(), cr6 = 0.045, R6 = 0.158;
    for (let i = 0; i < 6; i++) {
      const at = (k) => { const a = k * Math.PI / 3; return [Math.cos(a) * R6, Math.sin(a) * R6]; };
      const [px, py] = at(i - 1), [x, y] = at(i), [nx, ny] = at(i + 1), u = cr6 / R6;
      const ax = x + (px - x) * u, ay = y + (py - y) * u, bx = x + (nx - x) * u, by = y + (ny - y) * u;
      if (i) hex.lineTo(ax, ay); else hex.moveTo(ax, ay);
      hex.quadraticCurveTo(x, y, bx, by);
    }
    const hg = new T.ExtrudeGeometry(hex, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.032, bevelSize: 0.022, bevelSegments: 7, curveSegments: 9 });
    hg.translate(0, 0, -0.035); hg.rotateX(-Math.PI / 2);
    add(hd, hg, nut, 0, 0, 0);
    s.pupils = [-0.065, 0.065].map((x) => {
      const w = add(hd, sph(0.05, 24, 20), basic('#ffffff'), x, 0.012, 0.135);
      return add(w, sph(0.026, 16, 14), basic('#14213d'), 0, 0, 0.034);
    });
    const grin = add(hd, new T.TorusGeometry(0.034, 0.008, 10, 28, Math.PI), basic('#14213d'), 0, -0.032, 0.158);
    grin.rotation.z = Math.PI;
    add(hd, cyl(0.008, 0.008, 0.12, 12), steel, 0, 0.115, 0);
    add(hd, sph(0.028, 18, 14), glow('#38bdf8', 0.9), 0, 0.185, 0);
    s.legs = [[-0.065, 0.05], [0.065, 0.05], [-0.065, -0.05], [0.065, -0.05]].map(([x, z]) => {
      const leg = new T.Group(); leg.position.set(x, 0.13, z); tik.add(leg);
      add(leg, cyl(0.02, 0.02, 0.11, 14), steel, 0, -0.05, 0);
      add(leg, sph(0.034, 18, 14), std('#334155'), 0, -0.1, 0.012).scale.set(1, 0.85, 1.25);
      return leg;
    });
    s.tikArms = [-1, 1].map((side) => {
      const a = new T.Group(); a.position.set(side * 0.1, 0.27, 0.02); tik.add(a);
      add(a, cyl(0.016, 0.016, 0.16, 14), steel, 0, -0.07, 0);
      add(a, sph(0.03, 18, 14), nut, 0, -0.15, 0);
      a.userData.side = side;
      return a;
    });
    const curve = (pts) => new T.CatmullRomCurve3(pts.map(([x, y, z]) => new T.Vector3(x, y, z)));
    s.pathRun = curve([[-1.0, 0, 1.0], [-0.45, 0, 1.45], [0.3, 0, 1.68], [1.0, 0, 1.45], [1.16, 0, 1.08], [1.08, 0, 0.8]]);
    s.pathHide = curve([[1.08, 0, 0.8], [0.9, 0, 0.68], [0.62, 0, 0.72]]);
    s.pathOff = curve([[1.18, 0, 0.62], [1.5, 0, 0.4], [1.68, 0, -0.3], [1.55, 0, -1.2], [1.3, 0, -1.72]]);

    // ---------- dua benda kuning: baterai dan pisang mainan, bahan dan kedipnya sama ----------
    const yellow = () => glow('#ffc928', 0.3, { metalness: 0.05, roughness: 0.34 });
    const cr = new T.Group(); root.add(cr); s.bat = cr; cr.name = 'baterai';
    s.batMat = yellow();
    const cell = [[0.001, -0.15], [0.07, -0.15], [0.084, -0.138], [0.086, -0.12], [0.086, 0.09], [0.084, 0.096]].map(([a, b]) => new T.Vector2(a, b));
    add(cr, new T.LatheGeometry(cell, 44), s.batMat, 0, 0, 0);
    const copper = std('#c8743c', { metalness: 0.6, roughness: 0.3 });
    add(cr, new T.LatheGeometry([[0.088, 0.088], [0.09, 0.094], [0.09, 0.122], [0.08, 0.134], [0.04, 0.136], [0.038, 0.16], [0.032, 0.167], [0.001, 0.168]].map(([a, b]) => new T.Vector2(a, b)), 44), copper, 0, 0, 0);
    [0, Math.PI].forEach((r) => {
      const pl = new T.Group(); pl.rotation.y = r; cr.add(pl);
      const ink = std('#1f2a44', { roughness: 0.5 });
      add(pl, box(0.074, 0.024, 0.02), ink, 0, -0.03, 0.078); add(pl, box(0.024, 0.074, 0.02), ink, 0, -0.03, 0.078);
    });
    const ban = new T.Group(); root.add(ban); s.ban = ban; ban.name = 'pisang'; ban.scale.setScalar(0.94);
    s.banMat = yellow();
    const arc = new T.CatmullRomCurve3([-1, -0.6, -0.2, 0.2, 0.6, 1].map((k) => new T.Vector3(k * 0.155, 0.105 * k * k - 0.045, 0)));
    const bg = new T.TubeGeometry(arc, 40, 0.06, 18, false), bp = bg.attributes.position, mid = new T.Vector3();
    for (let i = 0; i <= 40; i++) {
      arc.getPointAt(i / 40, mid);
      const e = Math.abs(i / 40 - 0.5) * 2, r = 0.3 + 0.7 * Math.sqrt(Math.max(0, 1 - Math.pow(e, 3.2)));
      for (let j = 0; j <= 18; j++) { const q = i * 19 + j; bp.setXYZ(q, mid.x + (bp.getX(q) - mid.x) * r, mid.y + (bp.getY(q) - mid.y) * r, mid.z + (bp.getZ(q) - mid.z) * r); }
    }
    bg.computeVertexNormals();
    add(ban, bg, s.banMat, 0, 0, 0);
    const tip = std('#7a4a21', { roughness: 0.7 });
    add(ban, sph(0.021, 16, 12), tip, -0.156, 0.061, 0);
    const stem = add(ban, cyl(0.014, 0.02, 0.05, 14), tip, 0.17, 0.078, 0); stem.rotation.z = -0.85;

    // sendok kecil
    const sp = new T.Group(); root.add(sp); s.spoon = sp;
    const cut6 = std('#dfe7f1', { metalness: 0.6, roughness: 0.25 });
    const hnd = add(sp, cyl(0.017, 0.022, 0.34, 16), cut6, 0, 0, 0.11); hnd.rotation.x = Math.PI / 2;
    add(sp, sph(0.082, 24, 16), cut6, 0, 0, 0.3).scale.set(0.85, 0.34, 1.1);
    s.bite = add(sp, sph(0.06, 24, 18), std('#a9dd5f', { roughness: 0.5 }), 0, 0.04, 0.3);

    const glowTex = texOf(128, 128, (x) => {
      const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    });
    const sprite = (hex, o) => new T.Sprite(new T.SpriteMaterial(Object.assign({ map: glowTex, color: new T.Color(hex), transparent: true, depthWrite: false, blending: T.AdditiveBlending }, o || {})));
    const halo = () => { const h = sprite('#ffd23f', { opacity: 0.3 }); root.add(h); return h; };
    s.batHalo = halo(); s.banHalo = halo();

    // ---------- particle pools ----------
    const pool = (name, n, make) => { s.pools[name] = []; for (let i = 0; i < n; i++) { const o = make(i); o.visible = false; root.add(o); s.pools[name].push(o); } };
    pool('spark', 30, () => sprite('#ffe680'));
    const starTex = texOf(64, 64, (x) => { x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 13 : 30, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(32 + r * Math.cos(a), 32 + r * Math.sin(a)); } x.fill(); });
    const burstHex = ['#ff7a3d', '#ffc81f', '#1fa8ff', '#37c768', '#ff5fa8'];
    pool('burst', 34, (i) => new T.Sprite(new T.SpriteMaterial({ map: i % 3 ? glowTex : starTex, color: lin(burstHex[i % 5]), toneMapped: false, transparent: true, depthWrite: false })));
    pool('puff', 8, () => new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, depthWrite: false })));
    pool('steam', 9, () => new T.Sprite(new T.SpriteMaterial({ map: glowTex, color: 0xeaf8ff, transparent: true, depthWrite: false })));
    const confettiHex = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#fde047'];
    const confettiGeo = new T.PlaneGeometry(0.055, 0.085);
    pool('confetti', 80, (i) => new T.Mesh(confettiGeo, basic(confettiHex[i % confettiHex.length], { side: T.DoubleSide })));
    const ringGeo = new T.TorusGeometry(0.3, 0.012, 6, 40);
    pool('ring', 8, () => new T.Mesh(ringGeo, basic('#ffe066', { transparent: true, opacity: 0.8, depthWrite: false })));

    if (baru) IH.kamar.isiPola(s, { root, std, glow, basic, texOf, add }, fr, W, H, D, papan);
    buildSparky(s);
    return s;
  }

  // Penghalus khusus film: tiap segitiga dibagi n x n mengikuti lengkung normalnya (segitiga PN).
  // Model di panggung tidak ikut berubah. Tepi yang memang tajam tetap lurus supaya tidak retak.
  function smoothGeo(src) {
    const P = src.attributes.position, N = src.attributes.normal, U = src.attributes.uv, I = src.index;
    if (!P || !N) return src;
    const count = I ? I.count : P.count, id = (k) => (I ? I.getX(k) : k);
    const seen = new Map(), hard = new Set(), keys = [];
    for (let i = 0; i < P.count; i++) {
      const key = `${Math.round(P.getX(i) * 2e4)},${Math.round(P.getY(i) * 2e4)},${Math.round(P.getZ(i) * 2e4)}`; keys.push(key);
      const q = seen.get(key);
      if (!q) seen.set(key, [N.getX(i), N.getY(i), N.getZ(i)]);
      else if (q[0] * N.getX(i) + q[1] * N.getY(i) + q[2] * N.getZ(i) < 0.96) hard.add(key);
    }
    let len = 0;
    const V = (a, i) => [a.getX(i), a.getY(i), a.getZ(i)];
    for (let k = 0; k < count; k += 3) { const a = V(P, id(k)), b = V(P, id(k + 1)); len += Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
    const n = Math.max(1, Math.min(5, Math.ceil(len / (count / 3) / 0.036)));
    if (n === 1) return src;
    const pos = [], nor = [], uv = [], idx = [];
    for (let k = 0; k < count; k += 3) {
      const v = [id(k), id(k + 1), id(k + 2)], p = v.map((i) => V(P, i)), m = v.map((i) => V(N, i)), h = v.map((i) => hard.has(keys[i]));
      const w = (i, j) => (h[i] ? 0 : (p[j][0] - p[i][0]) * m[i][0] + (p[j][1] - p[i][1]) * m[i][1] + (p[j][2] - p[i][2]) * m[i][2]);
      const b = (i, j) => { const q = w(i, j); return [0, 1, 2].map((c) => (2 * p[i][c] + p[j][c] - q * m[i][c]) / 3); };
      const b01 = b(0, 1), b10 = b(1, 0), b12 = b(1, 2), b21 = b(2, 1), b20 = b(2, 0), b02 = b(0, 2);
      const mid = [0, 1, 2].map((c) => { const e = (b01[c] + b10[c] + b12[c] + b21[c] + b20[c] + b02[c]) / 6, f = (p[0][c] + p[1][c] + p[2][c]) / 3; return e + (e - f) / 2; });
      const base = pos.length / 3;
      for (let r = 0; r <= n; r++) for (let q = 0; q <= n - r; q++) {
        const y = q / n, z = r / n, x = 1 - y - z;
        for (let c = 0; c < 3; c++) pos.push(p[0][c] * x * x * x + p[1][c] * y * y * y + p[2][c] * z * z * z + 3 * (b01[c] * x * x * y + b10[c] * x * y * y + b12[c] * y * y * z + b21[c] * y * z * z + b20[c] * z * z * x + b02[c] * z * x * x) + 6 * mid[c] * x * y * z);
        const g3 = [0, 1, 2].map((c) => m[0][c] * x + m[1][c] * y + m[2][c] * z), l = Math.hypot(...g3) || 1;
        nor.push(g3[0] / l, g3[1] / l, g3[2] / l);
        if (U) uv.push(U.getX(v[0]) * x + U.getX(v[1]) * y + U.getX(v[2]) * z, U.getY(v[0]) * x + U.getY(v[1]) * y + U.getY(v[2]) * z);
      }
      const row = (r) => base + r * (n + 1) - r * (r - 1) / 2;
      for (let r = 0; r < n; r++) for (let q = 0; q < n - r; q++) {
        idx.push(row(r) + q, row(r) + q + 1, row(r + 1) + q);
        if (q < n - r - 1) idx.push(row(r) + q + 1, row(r + 1) + q + 1, row(r + 1) + q);
      }
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    if (U) out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    out.setIndex(idx);
    return out;
  }

  // Baby Sparky from the simulator's own sculpt, with three faces, a head pivot and horns
  function buildSparky(s) {
    const keep = { isSilhouette, isLineupMode, isSuperGear, currentVariant, exprIdx };
    let rig;
    try {
      isSilhouette = false; isLineupMode = false; isSuperGear = false; currentVariant = 'A'; exprIdx = 1;
      rig = buildCharacterInstance(DOORS[0], 0);
      const body = rig.body.children[0];
      [rig.pedestal, rig.pedRim].forEach((o) => { if (o) rig.root.remove(o); });
      const head = body.children.find((c) => c.name === 'IH_HD');
      const bolts = head.children.filter((c) => c.isMesh && c.geometry.type === 'ExtrudeGeometry');
      const pivot = new THREE.Group(); pivot.position.set(0, 1.08, 0.04); body.add(pivot);
      body.remove(head); head.position.sub(pivot.position); pivot.add(head);
      const faces = [];
      {
        const { grup: first, kaca, di } = head.userData.wajah;
        const eye = { core: first.children[0].material, visor: kaca, warmWhite: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
        head.remove(first);
        first.children.forEach((c) => c.geometry.dispose());
        [0, 1, 2].forEach((i) => { exprIdx = i; addExpressionFace(head, ...di, eye); faces[i] = head.children[head.children.length - 1]; });
      }
      const hornMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#ffcf3f').convertSRGBToLinear(), emissive: new THREE.Color('#ffb703').convertSRGBToLinear(), emissiveIntensity: 0.5, metalness: 0.45, roughness: 0.25 });
      const horns = new THREE.Group(); head.add(horns);
      [-1, 1].forEach((side) => {
        // tanduk rusa tumbuh dari dudukan di pelipis, bercabang satu, ujung tumpul
        const o = [side * 0.46, 0.112, 0.066], at = (x, y, z) => [side * x - o[0], y - o[1], z - o[2]];
        const h = new THREE.Group(); h.position.set(...o); horns.add(h);
        const put = (g, p) => { const q = new THREE.Mesh(g, hornMat); if (p) q.position.set(...p); h.add(q); };
        put(makeCurvedHorn([at(0.46, 0.112, 0.066), at(0.62, 0.18, 0.09), at(0.74, 0.35, 0.12), at(0.72, 0.56, 0.14), at(0.57, 0.73, 0.16)], 0.108, 0.040, 26, 16));
        put(new THREE.SphereGeometry(0.044, 14, 10), at(0.57, 0.73, 0.16));
        put(makeCurvedHorn([at(0.74, 0.35, 0.12), at(0.65, 0.385, 0.17), at(0.58, 0.46, 0.20)], 0.054, 0.032, 12, 12));
        put(new THREE.SphereGeometry(0.035, 12, 9), at(0.58, 0.46, 0.20));
      });
      // simulator materials use raw sRGB values; decode the bright ones so ACES does not wash them to cream
      const done = new Map();
      rig.root.traverse((o) => {
        if (!o.material || Array.isArray(o.material) || o.material === hornMat) return;
        let m = done.get(o.material);
        if (!m) {
          m = o.material.clone();
          [m.color, m.emissive].forEach((c) => { if (c && c.r + c.g + c.b > 0.75) { const asli = c.clone(); c.convertSRGBToLinear(); if (m.metalness > 0.5) c.lerp(asli, 0.45); } });
          done.set(o.material, m);
        }
        o.material = m;
      });
      const inFace = (o) => { for (; o; o = o.parent) if (faces.includes(o)) return true; return false; };
      rig.root.traverse((o) => {
        if (!o.isMesh || o.geometry.type === 'ExtrudeGeometry' || o.material.isMeshBasicMaterial || inFace(o)) return;
        const g2 = smoothGeo(o.geometry);
        if (g2 !== o.geometry) { o.geometry.dispose(); o.geometry = g2; }
      });
      const bolt = bolts.reduce((a, b) => (b.position.x > a.position.x ? b : a));   // antena di sisi kanan layar
      s.sparky = { rig, body, pivot, faces, horns, hornMat, bolt };
      s.root.add(rig.root);
    } finally {
      ({ isSilhouette, isLineupMode, isSuperGear, currentVariant, exprIdx } = keep);
    }
  }

  // =========================================================================
  // POSE: everything on stage as a function of t
  // =========================================================================
  const lightAt = (t) => {
    if (t < B.off) return t > 0.5 && (t < 0.58 || (t > 0.7 && t < 0.8)) ? 0.12 : 1;
    if (t < B.cling) return 0;
    return t < B.cling + 0.12 || t > B.cling + 0.24 ? 1 : 0.3;
  };
  const meltAt = (t) => {
    if (t < B.melt) return 0.12;
    if (t < B.run) return 0.25 + 0.35 * seg(t, B.melt, B.run);
    if (t < B.cling + 0.15) return Math.min(1, 0.6 + 0.4 * seg(t, B.run, B.find));
    return 1 - smooth(seg(t, B.cling + 0.15, B.cling + 0.85));
  };
  const chargeAt = (t) => smooth(seg(t, B.charge, B.cling - 0.2)) * (1 - seg(t, B.cling + 0.35, B.cling + 0.88));
  // satu kedip untuk kedua benda, supaya tidak ada yang lebih menonjol
  const blinkAt = (t) => (t > B.find && t < B.answer ? 0.5 + 0.5 * Math.pow(Math.max(0, Math.sin((t - B.find) * 3.1)), 4) + 0.35 * (bell(t, B.dings[0], B.dings[0] + 1) + bell(t, B.dings[1], B.dings[1] + 1)) : 0);

  const TABLE_Y = 0.727;
  // run: langkah kaki, hug: memeluk baterai, look: kepala menoleh, wave: melambai
  function tikAt(t) {
    const p = { x: -1.9, y: 0, z: 0.3, yaw: 0.6, run: 0, hug: 0, up: 0, look: 0, wave: 0, squash: 1, lean: 0 };
    const along = (path, u) => {
      const at = path.getPointAt(u), dir = path.getTangentAt(Math.min(0.999, Math.max(0.001, u)));
      p.x = at.x; p.z = at.z; p.yaw = Math.atan2(dir.x, dir.z);
    };
    if (t < B.melt) {
      const k = smooth(seg(t, B.pull, B.pull + 0.38));
      p.x = -0.56 + 0.04 * k; p.y = 2.29 + bell(t, B.pull + 0.3, B.pull + 0.6) * 0.1; p.z = -0.78; p.yaw = lerp(-1.25, 0.35, k); p.hug = 1; p.lean = -0.16 * bell(t, 0, B.pull + 0.2);
    } else if (t < B.run) { p.hug = 1; }
    else if (t < B.close) {
      p.hug = 1;
      if (t < B.stop) { along(set.pathRun, smooth(seg(t, B.run - 0.35, B.stop)) ); p.run = 1; }
      else if (t < B.go) {
        const k = smooth(seg(t, B.stop, B.stop + 0.16));
        along(set.pathRun, 1); p.yaw = lerp(Math.PI, 2.35, k); p.look = -0.62 * smooth(seg(t, B.stop - 0.05, B.stop + 0.14));
      } else { along(set.pathHide, smooth(seg(t, B.go, B.hid))); p.run = t < B.hid ? 1 : 0; if (t < B.go + 0.14) p.yaw = lerp(2.35 - Math.PI * 2, p.yaw, seg(t, B.go, B.go + 0.14)); }
      p.y = p.run * Math.abs(Math.sin(t * 17)) * 0.05;
    } else if (t < B.win + 0.15) { p.x = 0.62; p.z = 0.72; p.yaw = 0.15; p.squash = 0.82; }
    else if (t < B.horn) {
      const k = smooth(seg(t, B.win + 0.15, B.win + 0.95)), laugh = smooth(seg(t, B.slip + 0.2, B.slip + 0.6)) * (1 - seg(t, B.horn - 0.5, B.horn));
      p.x = lerp(0.62, 1.08, k); p.z = lerp(0.72, 0.8, k); p.yaw = lerp(0.15, -0.55, k);
      p.y = Math.sin(Math.PI * k) * 0.3 + laugh * Math.abs(Math.sin(t * 8)) * 0.07; p.wave = laugh * 0.6;
    } else if (t < B.share) {
      const k = smooth(seg(t, B.horn, B.horn + 1.3));
      p.x = lerp(1.08, 1.3, k); p.z = lerp(0.8, 0.42, k); p.yaw = lerp(-0.55, -0.85, k); p.run = k > 0 && k < 1 ? 1 : 0;
    } else if (t < B.wave) {
      const near = smooth(seg(t, B.give + 0.1, B.give + 0.6)), yum = seg(t, B.eat, B.eat + 0.12);   // di atas meja, di samping mangkuk
      p.x = lerp(0.68, 0.6, near); p.y = TABLE_Y; p.z = lerp(0.2, 0.24, near); p.yaw = lerp(-0.5, -0.85, near); p.run = near > 0 && near < 1 ? 0.6 : 0;
      p.y += yum * Math.abs(Math.sin((t - B.eat) * 9)) * 0.1; p.wave = yum; p.lean = 0.1 * near * (1 - yum);
    } else if (t < B.end) {                                  // turun dari meja lalu berjalan pergi
      const hop = seg(t, B.wave + 0.3, B.wave + 0.75), u = smooth(seg(t, B.wave + 0.7, B.end - 0.1));
      along(set.pathOff, u);
      if (u <= 0) { p.x = lerp(0.6, p.x, hop); p.z = lerp(0.24, p.z, hop); }
      p.y = TABLE_Y * (1 - hop * hop) + 0.24 * Math.sin(Math.PI * hop) + (u > 0 ? Math.abs(Math.sin(t * 13)) * 0.035 : 0);
      p.yaw = u > 0 ? p.yaw : lerp(-0.85, 1.1, smooth(seg(t, B.wave + 0.05, B.wave + 0.5)));
      p.run = u > 0 && u < 1 ? 0.8 : 0; p.up = hop > 0 && hop < 1 ? 1 : 0;
    } else { p.x = 1.3; p.z = -1.72; p.yaw = 1.95; p.look = -0.32; }
    return p;
  }

  // Sparky's performance. face: 0 senang, 1 kaget, 2 bintang
  function sparkyRaw(t) {
    const p = {
      x: -0.15, y: Math.sin(t * 2.2) * 0.022, z: 0.12, ry: 0, rx: 0, tilt: 0, hy: 0, hx: 0, face: 1,
      lx: -Math.sin(t * 1.8) * 0.08, lz: -0.1, rxa: -Math.sin(t * 1.8) * 0.08, rz: 0.1, horn: 0
    };
    if (t < B.melt) { p.face = 0; p.x = 0.78; p.z = -1.0; p.ry = 0.1; p.hy = 0.3; }
    else if (t < B.run) {                                   // di balik meja, kaget melihat es krimnya
      const k = smooth(seg(t, B.melt, B.melt + 0.45));
      p.x = 0.2; p.z = -1.0; p.ry = 0.42; p.hy = 0.22; p.hx = 0.1 + 0.12 * k + Math.sin(t * 3) * 0.02;
      p.y += bell(t, B.melt + 0.05, B.melt + 0.5) * 0.08;
      p.lx = p.rxa = -1.5 * k; p.lz = 0.1 * k; p.rz = -0.1 * k;
    } else if (t < B.close) {
      const k = seg(t, B.run, B.stop);
      p.hy = lerp(-0.5, 0.62, smooth(k)); p.ry = p.hy * 0.4;
      p.y += bell(t, B.run, B.run + 0.4) * 0.1;
      p.lx = p.rxa = -0.4; p.lz = -0.75; p.rz = 0.75;
    } else if (t < B.find) {
      const say = 1 - smooth(seg(t, B.ha - 0.25, B.ha));    // "Baterai kulkasnya!"
      const h1 = smooth(seg(t, B.ha, B.ha + 0.3)) * (1 - 0.35 * smooth(seg(t, B.ha + 0.42, B.ha + 0.62)));
      const h2 = smooth(seg(t, B.ha + 0.7, B.sn - 0.12));
      const back = Math.max(h1 * 0.6, h2) * (1 - seg(t, B.sn - 0.04, B.sn + 0.06));
      const snap = t > B.sn ? Math.exp(-(t - B.sn) * 5.5) * Math.sin(Math.min(1, (t - B.sn) * 7) * Math.PI / 2) : 0;
      const fix = smooth(seg(t, B.fix, B.fix + 0.35)), done = smooth(seg(t, B.fix + 0.62, B.fix + 0.92));
      p.hy = -0.5 * say * smooth(seg(t, B.close, B.close + 0.25)); p.ry = p.hy * 0.5;
      p.rx = -0.24 * back + 0.34 * snap; p.hx = -0.2 * back + 0.16 * snap; p.y += 0.09 * back;
      p.lx = p.rxa = -0.35 * say - 1.1 * back + 0.5 * snap; p.lz = -0.3 - 0.9 * snap - 0.9 * say; p.rz = 0.3 + 0.9 * snap + 0.25 * say;
      p.tilt = 0.36 * smooth(seg(t, B.sn + 0.1, B.sn + 0.45)) * (1 - outBack(seg(t, B.fix + 0.36, B.fix + 0.62)));
      p.tilt += 0.03 * Math.sin(t * 5) * seg(t, B.sn + 0.5, B.sn + 0.8) * (1 - fix);
      const hold = fix * (1 - done);
      p.lx = lerp(p.lx, -2.15, hold); p.rxa = lerp(p.rxa, -2.15, hold); p.lz = lerp(p.lz, 0.35, hold); p.rz = lerp(p.rz, -0.35, hold);
      if (t > B.fix + 0.5) p.face = 0;
    } else if (t < B.win) {
      p.face = 0;
      const ask = smooth(seg(t, B.find + 4.8, B.find + 5.3)), wait = smooth(seg(t, B.ask, B.ask + 0.4));
      p.hy = Math.sin((t - B.find) * 1.5) * 0.4 * (1 - 0.55 * ask); p.ry = p.hy * 0.3; p.hx = 0.1 * (1 - ask);
      const think = smooth(seg(t, B.find + 1.4, B.find + 1.9)) * (1 - ask);
      p.rxa = lerp(p.rxa, -2.15, think); p.rz = lerp(p.rz, -0.6, think); p.tilt = -0.13 * think;
      const point = ask * (1 - wait);                       // menunjuk lurus ke penonton, bukan ke salah satu benda
      p.rxa = lerp(p.rxa, -1.5 + Math.sin(t * 9) * 0.12, point); p.rz = lerp(p.rz, -0.1, point);
      p.y += wait * Math.abs(Math.sin((t - B.ask) * Math.PI)) * 0.07;
      p.lx = lerp(p.lx, -0.5, wait); p.rxa = lerp(p.rxa, -0.5, wait); p.lz = lerp(p.lz, -0.7, wait); p.rz = lerp(p.rz, 0.7, wait);
    } else if (t < B.banana) {
      p.face = 2;
      const k = smooth(seg(t, B.win, B.win + 0.4));
      p.y += Math.abs(Math.sin((t - B.win) * 5.4)) * 0.22 * (1 - 0.6 * seg(t, B.win + 1.4, B.banana));
      p.lx = -0.35; p.lz = -0.1 - 1.75 * k; p.rxa = -0.25; p.rz = 0.1 + (2.1 + 0.25 * Math.sin(t * 10)) * k;
      p.ry = -0.16 * k; p.hy = -0.32 * k;
    } else if (t < B.horn) {
      p.face = 0;
      const reach = smooth(seg(t, B.banana + 0.1, B.stick - 0.15)) * (1 - smooth(seg(t, B.stick + 0.2, B.stick + 0.65)));
      const up = smooth(seg(t, B.stick + 0.4, B.stick + 0.9)) * (1 - smooth(seg(t, B.slip + 0.4, B.slip + 0.9)));
      const giggle = smooth(seg(t, B.land - 0.1, B.land + 0.25));
      p.lx = -1.25; p.lz = -0.7; p.ry = 0.1;
      p.rxa = lerp(-0.4, -0.25, reach); p.rz = lerp(0.35, 2.62, reach);
      p.tilt = -0.42 * reach + 0.07 * giggle * Math.sin(t * 13); p.hx = -0.2 * up + 0.2 * giggle; p.hy = 0.25 * up + 0.12 * giggle;
      if (t > B.slip && t < B.land) p.face = 1;
      if (giggle > 0) { p.face = 2; p.y += Math.abs(Math.sin(t * 13)) * 0.03 * giggle; p.rxa = lerp(p.rxa, -1.6, giggle * 0.8); p.rz = lerp(p.rz, -0.25, giggle * 0.8); }
    } else if (t < B.share) {
      p.face = 0;
      const up = smooth(seg(t, B.horns - 0.15, B.horns + 0.35)), look = 1 - smooth(seg(t, B.seat - 0.1, B.seat + 0.3));
      p.ry = -0.16 - 0.24 * look; p.hy = -0.28 * look; p.hx = -0.18 * look;
      p.lx = lerp(-0.75, -0.5, up); p.rxa = -0.5 * up; p.lz = -0.6 - 2.0 * up; p.rz = 0.1 + 2.5 * up;
      p.horn = outBack(seg(t, B.horns, B.horns + 0.6));
      const c = chargeAt(t);
      p.x += Math.sin(t * 55) * 0.008 * c; p.y -= 0.05 * c; p.hx += 0.08 * c;
      if (t > B.cling) { p.face = 2; p.y += Math.abs(Math.sin((t - B.cling) * 5)) * 0.1; }
    } else if (t < B.wave) {                                // sesendok es krim untuk Tik-Tik
      const give = smooth(seg(t, B.give, B.give + 0.6)), yum = seg(t, B.eat, B.eat + 0.2);
      p.x = -0.42; p.z = 0.36; p.ry = 0.5 + 0.14 * give; p.hy = 0.14 * give; p.hx = 0.1 * give;
      p.face = give > 0.2 ? 0 : 2;
      p.y += (1 - give) * Math.abs(Math.sin((t - B.share) * 5)) * 0.1 + yum * Math.abs(Math.sin((t - B.eat) * 9)) * 0.03;
      p.lx = -0.3; p.lz = lerp(-1.9, -0.45, give);
      p.rxa = lerp(-1.75, -1.45, give); p.rz = lerp(0.35, 0.05, give);
    } else {
      p.face = 0; p.x = -0.42; p.z = 0.36;
      const k = smooth(seg(t, B.wave, B.wave + 0.35));
      p.ry = 0.64 * (1 - k); p.lx = -0.3; p.lz = -(0.45 + (2.12 + 0.34 * Math.sin(t * 9)) * k);
      p.rxa = lerp(-1.45, -0.7, k); p.rz = 0.3; p.tilt = Math.sin(t * 2.6) * 0.07 * k;
    }
    return p;
  }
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

  // Titik di dunia untuk tangan dan antena, dibaca setelah pose Sparky dipasang
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const hand = (side, drop) => { const a = set.sparky.rig.arms.find((q) => q.side === side); a.mesh.updateWorldMatrix(true, false); return a.mesh.localToWorld(V3(side * 0.07, drop - 0.12, 0.2)); };
  const onBolt = (y) => { const b = set.sparky.bolt; b.updateWorldMatrix(true, false); return b.localToWorld(V3(0, y * 0.68, 0.03)); };
  const inHug = (tk) => V3(tk.x + Math.sin(tk.yaw) * 0.19, tk.y + 0.23, tk.z + Math.cos(tk.yaw) * 0.19);
  const bend = (a, m, b, k) => a.multiplyScalar((1 - k) * (1 - k)).addScaledVector(m, 2 * (1 - k) * k).addScaledVector(b, k * k);

  // Baterai: kulkas, pelukan Tik-Tik, teka-teki, tangan Sparky, lalu kembali ke kulkas
  function batteryAt(t, tk) {
    const o = { p: set.socket.clone(), ry: 0.25, rz: 0, show: true, halo: 0.25 };
    if (t < B.close) {
      const k = smooth(seg(t, B.pull, B.pull + 0.38));
      if (k > 0) { o.p.y += 0.16 * Math.sin(Math.PI * k); o.p.lerp(inHug(tk), k); o.ry = lerp(0.25, tk.yaw, k); o.rz = 0.14 * k; }
      o.halo = t < B.melt ? 0.4 : 0.3;
    } else if (t < B.find) o.show = false;
    else if (t < B.win) { o.p.copy(set.batSpot); o.ry = 0.12; o.rz = 0.1; }
    else if (t < B.fly) {
      const k = smooth(seg(t, B.win + 0.1, B.win + 1.05)), held = hand(-1, -0.42); held.y += 0.2; held.z += 0.06;
      const show = V3(-0.86, 1.62, 0.8), up = smooth(seg(t, B.win + 1.9, B.banana + 0.3));
      o.p.copy(bend(set.batSpot.clone(), V3(-0.72, 0.8, 1.35), show, k)).lerp(held, up);
      o.p.y += Math.sin((t - B.win) * 3) * 0.03 * k * (1 - up);
      o.ry = 0.12 + (1 - up) * smooth(seg(t, B.win + 0.1, B.win + 1.6)) * Math.PI * 2; o.rz = 0.1 * (1 - k); o.halo = 0.25 + 0.75 * bell(t, B.win, B.win + 3);
    } else if (t < B.seat) {
      const k = smooth(seg(t, B.fly, B.seat)), held = hand(-1, -0.42); held.y += 0.2; held.z += 0.06;
      o.p.copy(bend(held, V3(-0.55, 3.0, 0.3), set.socket, k)); o.ry = k * Math.PI * 2 + 0.25; o.halo = 0.4;
    } else o.halo = 0.28 + 0.35 * chargeAt(t) + 0.4 * bell(t, B.cling, B.cling + 1.1);
    return o;
  }
  // Pisang mainan: teka-teki, menempel di antena, melorot, lalu mendarat di karpet
  function bananaAt(t) {
    const rest = V3(0.02, 0.07, 1.28);
    if (t < B.find) return { p: set.banSpot.clone(), rz: 1.15, ry: 0, show: false, halo: 0 };
    if (t < B.banana) return { p: set.banSpot.clone(), rz: 1.15, ry: -0.12, show: true, halo: t < B.win ? 0.25 : 0 };
    const held = hand(1, -0.5), top = onBolt(0.27);
    if (t < B.slip) {
      const k = smooth(seg(t, B.banana, B.banana + 0.5)), j = smooth(seg(t, B.stick - 0.25, B.stick + 0.05));
      const p = bend(set.banSpot.clone(), V3(1.1, 1.0, 1.1), held, k).lerp(top, j);
      return { p, rz: lerp(lerp(1.15, 1.9, k), Math.PI, j) + 0.12 * Math.sin((t - B.stick) * 11) * Math.exp(-Math.max(0, t - B.stick) * 3) * j, ry: 0, show: true, halo: 0 };
    }
    const a = smooth(seg(t, B.slip, B.slip + 0.55)), f = seg(t, B.slip + 0.55, B.land), low = onBolt(-0.16); low.x += 0.16; low.z += 0.2;
    const p = top.lerp(low, a);
    if (f > 0) { p.lerp(rest, f); p.z += 0.5 * f * (1 - f); p.y += 1.1 * f * (1 - f); }
    if (t > B.land) { const q = t - B.land; p.copy(rest); p.y += 0.14 * Math.abs(Math.sin(q * 9)) * Math.exp(-q * 5); }
    return { p, rz: lerp(Math.PI, Math.PI + 0.9, a) + 2.2 * f + (t > B.land ? 0.02 : 0), ry: 0, show: true, halo: 0 };
  }

  function thumbPose(portrait) {
    const sparky = { x: portrait ? -0.04 : -0.98, y: 0, z: portrait ? 0.2 : 0.4, ry: portrait ? 0.05 : 0.22, rx: 0.06, tilt: 0.3, hy: 0, hx: 0, face: 1, lx: -2.1, lz: 0.55, rxa: -2.1, rz: -0.55, horn: 0 };
    const tik = Object.assign({ yaw: -0.3, run: 1, hug: 0, up: 1, look: 0, wave: 0, squash: 1, lean: 0 }, portrait ? { x: 0.76, y: 0.82, z: 0.35 } : { x: 1.24, y: 0.02, z: 0.85 });
    return { sparky, tik, table: portrait ? [0.04, -0.26, 1.15] : [0.1, -0.2, 0.95], tableScale: portrait ? 0.95 : 1.05 };
  }

  function pose(t) {
    const s = set, portrait = S.ratio === '9:16';
    const th = S.thumb ? thumbPose(portrait) : null;
    if (th) t = THUMB_T;
    const L = th ? 0 : lightAt(t);
    s.fridgeLight.intensity = 1.25 * L;
    s.panel.material.emissiveIntensity = 0.04 + 1.15 * L;
    s.inner.material.color.setRGB(lerp(0.13, 0.86, L), lerp(0.19, 0.93, L), lerp(0.3, 1, L));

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
      const fall = S.thumb ? 0.4 : ((t * 0.7 + i * 0.37) % 1) * (t < B.find || t > B.cling ? 1 : 0.35);
      d.scale.set(k, k * (1.3 + fall), k);
      d.position.y = 0.158 - 0.085 * k * fall;
    });
    const pr = 0.02 + 0.38 * smooth(m);
    s.puddle.visible = m > 0.05;
    s.puddle.scale.set(pr * 1.15, 1, pr * 0.9);
    // tetes es krim yang jatuh dari bibir mangkuk
    s.drops.forEach((d, i) => {
      const ph = (t * 0.95 + i * 0.27) % 1, on = !th && m > 0.2 && t < B.cling, a = -0.1 + i * 0.95;
      d.visible = on && ph > 0.15;
      const f = seg(ph, 0.15, 0.62);
      d.position.set(Math.cos(a) * 0.285, 0.885 - 0.15 * f * f, 0.02 + Math.sin(a) * 0.285);
      const flat = smooth(seg(ph, 0.62, 0.74));
      d.scale.set(1 + 0.7 * flat, 1.25 - 1.05 * flat, 1 + 0.7 * flat);
      if (ph > 0.9) d.scale.multiplyScalar(1 - seg(ph, 0.9, 1));
    });

    // Tik-Tik
    const tk = th ? th.tik : tikAt(t);
    s.tik.position.set(tk.x, tk.y, tk.z);
    s.tik.rotation.set(tk.run * 0.12 + tk.lean, tk.yaw, tk.run * Math.sin(t * 17) * 0.09);
    s.tik.scale.set(1, tk.squash, 1);
    s.tik.scale.multiplyScalar(th ? 1.35 : 1.12);
    s.tikHead.rotation.y = tk.look;
    s.pupils.forEach((q) => { q.position.x = tk.look * 0.045; });
    s.legs.forEach((leg, i) => { leg.rotation.x = tk.run * Math.sin(t * 17 + (i === 1 || i === 2 ? Math.PI : 0)) * 0.9; });
    s.tikArms.forEach((a) => {
      const side = a.userData.side;
      a.rotation.x = -1.3 * tk.hug;
      a.rotation.z = tk.up ? side * 2.75 : tk.hug ? side * -0.12 : (tk.wave && side > 0 ? side * (0.35 + (1.95 + Math.sin(t * 9) * 0.4) * tk.wave) : side * 0.35);
    });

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
    k.horns.children.forEach((h) => h.scale.setScalar(Math.max(0.001, sp.horn)));
    k.hornMat.emissiveIntensity = 0.45 + 2.1 * chargeAt(t);
    k.rig.arms.forEach((a) => {
      a.mesh.rotation.x = a.side > 0 ? sp.rxa : sp.lx;
      a.mesh.rotation.z = a.side > 0 ? sp.rz : sp.lz;
    });
    k.rig.wings.forEach((w) => { w.mesh.rotation.y = w.baseRot + Math.sin(t * w.speed) * w.amp; });
    k.rig.corePulseMeshes.forEach((c) => c.scale.setScalar(1 + Math.sin(t * 3.8) * 0.08 + 0.18 * chargeAt(t)));

    // dua benda kuning
    const glowK = th ? 0 : blinkAt(t);
    const bt = th ? { p: V3(tk.x, tk.y + 0.99, tk.z), ry: 0.25, rz: -0.16, show: true, halo: 0.5 } : batteryAt(t, tk);
    const bn = th ? { p: V3(0, 0, 0), rz: 0, ry: 0, show: false, halo: 0 } : bananaAt(t);
    s.bat.visible = bt.show; s.bat.position.copy(bt.p); s.bat.rotation.set(0, bt.ry, bt.rz); s.bat.scale.setScalar(th ? 1.45 : 1.04);   // disamakan dengan pisang (0.94) di layar
    s.ban.visible = bn.show; s.ban.position.copy(bn.p); s.ban.rotation.set(0, bn.ry, bn.rz);
    [[s.batHalo, s.batMat, bt], [s.banHalo, s.banMat, bn]].forEach(([h, mat, o]) => {
      const a = glowK + o.halo;
      mat.emissiveIntensity = 0.24 + 0.34 * glowK + 0.2 * o.halo;
      h.visible = o.show && a > 0.02;
      h.position.set(o.p.x, o.p.y, o.p.z - 0.12);
      h.scale.setScalar((th ? 1.1 : 0.46) + 0.2 * a); h.material.opacity = Math.min(0.62, 0.42 * a);
    });
    if (s.gerak) { const w = s.gerak(t, B, th, bt); if (!th) s.bat.position.y += s.angkat(t, B) * (1 - smooth(seg(t, B.pull + 0.1, B.pull + 0.38))); s.mesin = w; }
    s.socketRing.material.emissiveIntensity = t > B.seat ? 0.8 + 1.2 * chargeAt(t) : (t < B.pull ? 1 : 0.18);

    // sendok es krim
    const spoonOn = !th && t >= B.share && t < B.end;
    s.spoon.visible = spoonOn;
    if (spoonOn) {
      const h = hand(1, -0.4), give = smooth(seg(t, B.give, B.give + 0.6)) * (1 - smooth(seg(t, B.wave, B.wave + 0.3)));
      const mouth = V3(tk.x + Math.sin(tk.yaw) * 0.23, TABLE_Y + 0.4, tk.z + Math.cos(tk.yaw) * 0.23);
      const tip = h.clone().add(V3(0.1, 0.28, 0.12)).lerp(mouth, give);
      s.spoon.position.copy(h);
      s.spoon.lookAt(tip);
      s.spoon.position.lerp(tip.clone().sub(tip.clone().sub(h).normalize().multiplyScalar(0.3)), give);
      s.bite.visible = t < B.eat;
    }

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
    // bersin kembang api kecil: bintang dan titik warna yang mekar lalu pudar
    if (t > B.sn && t < B.sn + 1.25) {
      const k = seg(t, B.sn, B.sn + 1.08);
      P.puff.forEach((o, i) => {
        const a = (i / P.puff.length) * Math.PI * 2;
        show(o, sp.x + Math.cos(a) * 0.5 * k, 1.08 + Math.sin(a) * 0.2 * k, sp.z + 0.65 + k * 0.4 + rnd(i + 7) * 0.15, 0.12 + 0.3 * k, 0.4 * (1 - k));
      });
      P.burst.forEach((o, i) => {
        const late = i < 20 ? 0 : 0.16, q = t - B.sn - late;
        if (q <= 0) return;
        const cx = sp.x + (i < 20 ? -0.1 : 0.34), cy = i < 20 ? 1.2 : 1.42, a = (i * 2.399) % (Math.PI * 2), v = (i < 20 ? 0.95 : 0.62) * (0.55 + 0.45 * rnd(i));
        const e = 1 - Math.exp(-q * 4.2), life = 1 - seg(q, 0.45, 1.05);
        show(o, cx + Math.cos(a) * v * e, cy + Math.sin(a) * v * e - 0.32 * q * q, sp.z + 0.85 + 0.2 * rnd(i + 4), (i % 3 ? 0.13 : 0.17) * (0.55 + 0.45 * life), Math.min(1, life * 1.4));
        o.material.rotation = a + q * 2;
      });
    }
    let n = 0;
    const spark = (x, y, z, size, alpha) => { const o = P.spark[n++]; if (o) show(o, x, y, z, size, alpha); };
    // kilau yang sama persis di kedua benda kuning
    if (t > B.find + 0.2 && t < B.answer) {
      [set.batSpot, set.banSpot].forEach((q) => {
        for (let i = 0; i < 4; i++) {
          const ph = (t * 0.8 + rnd(i)) % 1;
          spark(q.x + (rnd(i + 3) - 0.5) * 0.26, q.y + (rnd(i + 9) - 0.4) * 0.34, q.z + 0.14, 0.08 + 0.05 * Math.sin(Math.PI * ph), Math.pow(Math.sin(Math.PI * ph), 4) * 0.8);
        }
      });
    }
    // charge stream from the horns to the socket
    const c = chargeAt(t);
    if (c > 0.02) {
      const to = set.socket;
      for (let i = 0; i < 26; i++) {
        const side = i % 2 ? 1 : -1;
        const u = (t * 1.5 + i / 26) % 1;
        const from = tmpA().set(sp.x + side * 0.56, 2.08, sp.z + 0.28);
        const mid = tmpA().set((from.x + to.x) / 2 + side * 0.2, 2.95 + side * 0.08, (from.z + to.z) / 2 + 0.3);
        const x = (1 - u) * (1 - u) * from.x + 2 * (1 - u) * u * mid.x + u * u * to.x;
        const y = (1 - u) * (1 - u) * from.y + 2 * (1 - u) * u * mid.y + u * u * to.y;
        const z = (1 - u) * (1 - u) * from.z + 2 * (1 - u) * u * mid.z + u * u * to.z;
        spark(x, y + Math.sin(t * 19 + i) * 0.025, z, 0.07 + 0.11 * c, c * (0.45 + 0.55 * Math.sin(Math.PI * u)));
      }
    }
    // frost sparkles on the refrozen ice cream
    if (t > B.cling + 0.5 && t < B.end) {
      for (let i = 0; i < 9; i++) {
        const ph = (t * 0.9 + rnd(i + 11)) % 1;
        spark(0.82 + (rnd(i) - 0.5) * 0.75, 0.86 + rnd(i + 5) * 0.5, -0.02 + (rnd(i + 8) - 0.5) * 0.3, 0.13 * Math.sin(Math.PI * ph), Math.sin(Math.PI * ph));
      }
      P.steam.forEach((o, i) => {
        const ph = (t * 0.42 + i / P.steam.length) % 1;
        show(o, 0.82 + Math.sin(i * 2.1 + t) * 0.12, 0.98 + ph * 0.62, -0.18 + (rnd(i) - 0.5) * 0.14, 0.16 + ph * 0.3, 0.4 * Math.sin(Math.PI * ph) * seg(t, B.cling + 0.5, B.cling + 1.3));
      });
    }
    // gentle confetti
    if (t > B.win + 0.2 && t < B.win + 4.6) {
      const age = t - B.win - 0.2;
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
    // cincin bunyi, muncul bersamaan di kedua benda
    let r = 0;
    B.dings.forEach((from) => [0, 0.28].forEach((lag) => [set.batSpot, set.banSpot].forEach((q) => {
      const a = (t - from - lag) / 1.0, o = P.ring[r++];
      if (!o || a <= 0 || a >= 1) return;
      show(o, q.x, q.y, q.z + 0.12);
      o.scale.setScalar(0.35 + a * 1.1); o.material.opacity = 0.8 * (1 - a);
    })));
  }

  // =========================================================================
  // CAMERA
  // =========================================================================
  // hw/hh = half width / half height (world units) that must fit, so both 9:16 and 16:9 frame well
  // P = tegak 9:16, L = lebar 16:9. blend 0 = potongan gambar, selain itu kamera bergeser dari shot sebelumnya.
  // Kotak teks berada di 60% (tegak) atau 85% (lebar) tinggi layar, jadi wajah dan benda penting diletakkan di luarnya.
  function makeShots() {
    return [
      { t: 0, blend: 0, P: { at: [-0.72, 2.08, -0.6], hw: 0.7, hh: 1.2, yaw: 0.14, pitch: 0.06, push: 0.04 }, L: { at: [-0.3, 1.78, -0.6], hw: 1.1, hh: 1.24, yaw: 0.12, pitch: 0.06, push: 0.04 } },
      { t: B.melt, blend: 0, P: { at: [0.62, 0.8, -0.2], hw: 0.64, hh: 0.9, yaw: -0.1, pitch: 0.2, push: 0.08 }, L: { at: [0.62, 0.98, -0.2], hw: 0.8, hh: 0.66, yaw: -0.1, pitch: 0.18, push: 0.08 } },
      { t: B.run, blend: 0, follow: true, P: { fx: 0.82, x0: 0.4, y: 0.04, hw: 0.84, hh: 1.4, yaw: 0.02, pitch: 0.12 }, L: { fx: 0.3, x0: 0.62, y: 0.4, hw: 1.2, hh: 1.2, yaw: 0.02, pitch: 0.11 } },
      { t: B.close, blend: 0, P: { at: [-0.15, 0.88, 0.1], hw: 0.86, hh: 1.24, yaw: -0.02, pitch: 0.05, push: 0.06 }, L: { at: [-0.15, 1.02, 0.1], hw: 0.82, hh: 1.26, yaw: -0.02, pitch: 0.05, push: 0.06 } },
      { t: B.find, blend: 0, P: { at: [0.4, 0.9, 0.7], hw: 1.12, hh: 1.74, yaw: 0.02, pitch: 0.13, push: 0.05 }, L: { at: [0.4, 0.5, 0.7], hw: 1.12, hh: 1.4, yaw: 0.02, pitch: 0.1, push: 0.05 } },
      { t: B.win, blend: 0.55, P: { at: [0, 0.92, 0.5], hw: 1.16, hh: 1.7, yaw: 0.02, pitch: 0.1, push: 0.04 }, L: { at: [0, 0.86, 0.5], hw: 1.1, hh: 1.4, yaw: 0.02, pitch: 0.08, push: 0.05 } },
      { t: B.banana, blend: 0.6, P: { at: [0.12, 0.9, 0.3], hw: 1.14, hh: 1.62, yaw: 0.04, pitch: 0.1, push: 0.03 }, L: { at: [0.2, 0.6, 0.3], hw: 1.1, hh: 1.4, yaw: 0.04, pitch: 0.08, push: 0.05 } },
      { t: B.horn, blend: 0.65, P: { at: [-0.44, 0.9, -0.25], hw: 1.32, hh: 1.94, yaw: 0.2, pitch: 0.08, push: 0.07 }, L: { at: [0.1, 1.2, -0.25], hw: 1.16, hh: 1.74, yaw: 0.2, pitch: 0.08, push: 0.07 } },
      { t: B.share, blend: 0, P: { at: [0.04, 0.94, 0.3], hw: 0.86, hh: 1.4, yaw: 0.02, pitch: 0.12, push: 0.05 }, L: { at: [0.2, 1.06, 0.3], hw: 0.9, hh: 1.06, yaw: 0.02, pitch: 0.1, push: 0.05 } },
      { t: B.wave, blend: 0.6, P: { at: [-0.36, 0.84, 0.2], hw: 1.16, hh: 1.8, yaw: 0.02, pitch: 0.11, push: 0.03 }, L: { at: [0.4, 0.84, 0.2], hw: 1.2, hh: 1.4, yaw: 0.02, pitch: 0.1, push: 0.03 } },
      { t: B.end, blend: 0, P: { at: [1.52, 0.03, -1.7], hw: 0.62, hh: 1.0, yaw: 0.16, pitch: 0.1, push: 0.05 }, L: { at: [1.6, 0.26, -1.7], hw: 0.7, hh: 0.66, yaw: 0.24, pitch: 0.08, push: 0.05 } }
    ];
  }
  function shotState(i, t) {
    const shot = SHOTS[i], a = S.ratio === '9:16' ? shot.P : shot.L, end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR + TAIL;
    const k = seg(t, shot.t, end);
    let at = a.at;
    if (shot.follow) at = [a.x0 + a.fx * tikAt(Math.max(shot.t, Math.min(end - 0.001, t))).x, a.y, 0];
    const z = 1 - (a.push || 0) * k;
    return { x: at[0], y: at[1], z: at[2], hw: a.hw * z, hh: a.hh * z, yaw: a.yaw, pitch: a.pitch };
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
    S.fokus = dist;
    let sx = 0, sy = 0;
    const shake = (from, amp) => { const a = t - from; if (!S.thumb && a > 0 && a < 0.45) { const d = amp * (1 - a / 0.45); sx += Math.sin(a * 24) * d; sy += Math.sin(a * 19) * d * 0.8; } };
    shake(B.sn, 0.032); shake(B.cling, 0.024);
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
    const maxW = W * (portrait ? 0.8 : 0.84);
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
    BIG.forEach(([a, b, text, fy, lx = 0.5, ly = fy * 0.82]) => {
      if (t < a || t >= b) return;
      const portrait = H > W, k = seg(t, a, a + 0.32);
      g.save();
      g.globalAlpha = Math.min(1, k * 2, (b - t) / 0.14);
      g.translate(W * (portrait ? 0.5 : lx), H * (portrait ? fy : ly));
      g.rotate(Math.sin((t - a) * 11) * 0.035 * Math.exp(-(t - a) * 1.4) - 0.025);
      const s = 0.5 + 0.5 * outBack(k);
      g.scale(s, s);
      outlined(text, 0, 0, Math.round(portrait ? W * 0.12 : H * 0.14), '#ffd23f', W * (portrait || lx === 0.5 ? 0.88 : 0.44));
      g.restore();
    });
  }
  function drawCountdown(t, W, H) {
    if (t < B.ask || t >= B.answer) return;
    const one = (B.answer - B.ask) / 3, u = (t - B.ask) / one, n = 3 - Math.floor(u), f = u % 1, portrait = H > W;
    const r = portrait ? W * 0.14 : H * 0.13, x = portrait ? W / 2 : W * 0.2, y = H * (portrait ? 0.215 : 0.36);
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
    if (t < B.win || t >= B.win + 2.4) return;
    const v = set.bat.position.clone().project(camera);
    const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, base = Math.min(W, H) * 0.11;
    g.save();
    g.lineWidth = base * 0.12; g.strokeStyle = '#ffd640';
    for (let i = 0; i < 2; i++) {
      const k = ((t - B.win) * 1.1 + i * 0.5) % 1;
      g.globalAlpha = (1 - k) * (1 - seg(t, B.win + 1.8, B.win + 2.4));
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
    const flash = bell(t, B.cling - 0.05, B.cling + 0.3);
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
    pose(t); if (set.jahit) set.jahit.perbarui();
    placeCamera(S.thumb ? THUMB_T : t, W / H);
    if (S.gaya === 'baru' && IH.sinema.aktif) IH.sinema.gambar(scene, camera, W, H, { fokus: S.fokus });
    else renderer.render(scene, camera);
    g.drawImage(renderer.domElement, 0, 0, W, H);
    drawFrameOverlays(t, W, H);
  }

  // =========================================================================
  // AUDIO: its own bus into the speakers and into the recorder
  // =========================================================================
  async function loadAudio() {
    if (S.buf || !IH.score || !IH.score.ensure()) return !!S.buf;
    try {
      S.buf = { music: await IH.score.buffer('cue/REMIX_EP1.mp3') };       // remix lagu asli per adegan, dibuat oleh alat/remix_ep1.py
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
  function startAudio(t0, luring) {
    if (!luring) stopAudio();
    const ctx = luring || (IH.score && IH.score.ensure());
    if (!ctx) return null;
    const N = luring ? {} : IH.score.nodes;
    const gain = (v, to) => { const n = ctx.createGain(); n.gain.value = v; if (to) n.connect(to); return n; };
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -5; comp.knee.value = 4; comp.ratio.value = 10; comp.attack.value = 0.003; comp.release.value = 0.2;
    comp.connect(ctx.destination);
    if (N.rec) comp.connect(N.rec);
    const out = gain(0.7, comp);
    const duck = gain(1, out), sfxBus = gain(SFX_LV, out);
    const now = ctx.currentTime + (luring ? 0 : 0.12);
    const at = (t) => now + Math.max(0, t - t0);
    const a = { ctx, now, out, comp, sources: [] };
    // remix sudah berisi perpindahan adegan, hening, dan mereda di akhir, jadi cukup diputar dari detik film yang sama
    if (S.music && S.buf && t0 < S.buf.music.duration) {
      const src = ctx.createBufferSource(), off = Math.max(0, t0);
      src.buffer = S.buf.music; src.connect(gain(db(S.bed ? -2 : 4), duck)); src.start(at(off), off);
      a.sources.push(src);
    }
    if (S.sfx) SFX_AT.forEach(([st, name, line]) => { if (st >= t0 - 0.02 && !(line && S.voice[line])) IH.score.sfx[name](at(st), sfxBus); });
    // musik dan efek menepi: sedikit saat teks dialog tampil, lebih dalam saat ada rekaman suara
    const dip = (bus, spans, low) => {
      bus.gain.setValueAtTime(bus.gain.value * (spans.some(([x, y]) => t0 >= x && t0 < y) ? low : 1), now);
      const base = bus === sfxBus ? SFX_LV : 1;
      spans.forEach(([x, y]) => {
        if (x > t0) bus.gain.setTargetAtTime(base * low, at(x), 0.06);
        if (y > t0) bus.gain.setTargetAtTime(base, at(y), 0.18);
      });
    };
    const said = voiceSpans();
    if (said.length) { dip(duck, said, db(-9)); dip(sfxBus, said, db(-5)); }
    else if (S.bed) dip(duck, TALK, db(-4));
    playVoices(ctx, out, t0, at, a.sources);
    if (luring) return a;
    S.audio = a;
    return a;
  }

  // ---------- suara per baris ----------
  // Tiap baris dialog punya satu slot. Isinya rekaman pengguna (disimpan di perangkat) atau berkas yang
  // didaftarkan di data/suara_ep1.json. Slot kosong tidak mengubah apa pun: barisnya tetap tampil sebagai teks.
  const spoken = (n) => CAPTIONS[n - 1][2].replace(/\*/g, '');
  const SFX_LV = 0.8;
  const vStart = (n) => Math.max(0, CAPTIONS[n - 1][0] + S.voice[n].at);
  const vEnd = (n) => vStart(n) + S.voice[n].to - S.voice[n].from;
  const filled = () => Object.keys(S.voice).map(Number);
  function voiceSpans() {
    const out = [];
    // berkas bawaan mencatat bagian yang diucapkan, jadi musik naik lagi di jeda dalam satu baris
    const spans = (n) => (S.voice[n].said || [[S.voice[n].from, S.voice[n].to]]).map(([x, y]) => [vStart(n) + x - S.voice[n].from - 0.05, vStart(n) + y - S.voice[n].from]);
    filled().flatMap(spans).sort((x, y) => x[0] - y[0]).forEach(([x, y]) => {
      const l = out[out.length - 1];
      if (l && x - l[1] < 0.1) l[1] = Math.max(l[1], y); else out.push([x, y]);
    });
    return out;
  }
  function playVoices(ctx, dest, t0, at, sources) {
    filled().forEach((n) => {
      const v = S.voice[n], a = vStart(n), b = Math.min(vEnd(n) + (v.tail || 0), DUR + TAIL), skip = Math.max(0, t0 - a), len = b - a - skip;
      if (len <= 0.03) return;
      const src = ctx.createBufferSource(), gn = ctx.createGain(), w = at(Math.max(a, t0));
      src.buffer = v.buf;
      gn.gain.setValueAtTime(0.0001, w);
      gn.gain.linearRampToValueAtTime(v.gain, w + 0.012);
      gn.gain.setValueAtTime(v.gain, w + Math.max(0.012, len - 0.04));
      gn.gain.linearRampToValueAtTime(0.0001, w + len);
      src.connect(gn); gn.connect(dest); src.start(w, v.from + skip, len);
      if (sources) sources.push(src);
    });
  }
  // cari awal dan akhir ucapan, lalu samakan kerasnya dengan baris lain
  function measure(buf) {
    const hop = Math.round(buf.sampleRate * 0.01), n = Math.floor(buf.length / hop), rms = new Float32Array(n);
    let top = 0, peak = 0;
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < n; i++) {
        let q = 0;
        for (let j = i * hop; j < (i + 1) * hop; j++) { q += d[j] * d[j]; if (d[j] > peak) peak = d[j]; else if (-d[j] > peak) peak = -d[j]; }
        rms[i] = Math.max(rms[i], Math.sqrt(q / hop));
        if (rms[i] > top) top = rms[i];
      }
    }
    if (top < 0.003) return null;
    const gate = Math.max(top * 0.07, 0.002);
    let a = 0, b = n - 1, sum = 0, cnt = 0;
    while (a < b && rms[a] < gate) a++;
    while (b > a && rms[b] < gate) b--;
    for (let i = a; i <= b; i++) if (rms[i] >= gate) { sum += rms[i] * rms[i]; cnt++; }
    const level = Math.sqrt(sum / cnt);
    return { from: Math.max(0, a * 0.01 - 0.03), to: Math.min(buf.duration, (b + 1) * 0.01 + 0.1), gain: Math.min(12, 0.15 / level, 0.9 / peak) };
  }
  const vault = {
    db: null,
    open() {
      if (!vault.db) {
        vault.db = new Promise((res, rej) => {
          const q = window.indexedDB.open('ih-suara', 1);
          q.onupgradeneeded = () => q.result.createObjectStore('ep1');
          q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); q.onblocked = () => rej(new Error('blocked'));
        });
        vault.db.catch(() => { vault.db = null; });
      }
      return vault.db;
    },
    async run(mode, fn) {
      const d = await vault.open();
      return new Promise((res, rej) => { const tx = d.transaction('ep1', mode), q = fn(tx.objectStore('ep1')); tx.oncomplete = () => res(q && q.result); tx.onerror = tx.onabort = () => rej(tx.error); });
    }
  };
  const toBuf = (ctx, bytes) => new Promise((res, rej) => { const p = ctx.decodeAudioData(bytes, res, rej); if (p && p.catch) p.catch(rej); });
  async function putVoice(n, bytes, o) {
    const ctx = IH.score && IH.score.ensure();
    if (!ctx) throw new Error('audio');
    const buf = await toBuf(ctx, bytes.slice(0)), m = o.mix ? readyMix(buf, o.mix, n) : measure(buf);
    if (!m) return null;
    const v = Object.assign({ buf, own: !!o.own, at: 0 }, m);
    if (o.at !== undefined) v.at = o.at;                                    // geseran yang tersimpan
    else if (o.began !== undefined) v.at = Math.max(-0.5, Math.min(2, o.began + m.from - CAPTIONS[n - 1][0]));   // direkam sambil melihat film
    S.voice[n] = v;
    return v;
  }
  // berkas bawaan dari alat/remix_ep1.py: volume, gema, dan posisinya sudah jadi. Ekor gemanya boleh menimpa baris berikutnya
  function readyMix(buf, m, n) {
    const said = m.bicara.map(([a, b]) => [a - m.mulai, Math.min(buf.duration, b - m.mulai)]), to = said[said.length - 1][1];
    return { from: 0, to, tail: buf.duration - to, gain: 1, said, at: m.mulai - CAPTIONS[n - 1][0] };
  }
  const loadVoices = () => (S.voicesReady = S.voicesReady || readVoices());
  // Putar dan rekam menunggu semua dialog siap, supaya tidak ada baris yang hilang. Saat memutar, paling lama 8 detik
  async function voicesFor(limit) {
    const slow = setTimeout(() => { if (S.open) IH.ui.toast('Menyiapkan suara dialog…'); }, 700);
    try { await (limit ? Promise.race([loadVoices(), new Promise((res) => setTimeout(res, limit))]) : loadVoices()); }
    finally { clearTimeout(slow); }
  }
  async function readVoices() {
    try {
      const list = (await (await fetch('data/suara_ep1.json')).json()).berkas || {};
      S.siteVoice = list;
      await Promise.all(Object.keys(list).map((n) => (CAPTIONS[n - 1] ? siteVoice(+n) : null)));
    } catch (e) { S.siteVoice = S.siteVoice || {}; }
    try {
      const all = await vault.run('readonly', (st) => st.getAll());
      for (const r of all) if (r && CAPTIONS[r.n - 1]) await putVoice(r.n, r.bytes, { own: true, at: r.at }).catch(() => {});
    } catch (e) {}
    refresh(); if (ui.vo && !ui.vo.hidden) paintVoices();
  }
  async function siteVoice(n) {
    const it = S.siteVoice && S.siteVoice[n], mix = it && it.bicara ? it : null, path = mix ? it.file : it;
    if (!path) return;
    try { const r = await fetch(path); if (r.ok) await putVoice(n, await r.arrayBuffer(), { mix }); } catch (e) {}
  }
  async function keepVoice(n, bytes) {
    try { await vault.run('readwrite', (st) => st.put({ n, bytes, at: S.voice[n].at }, n)); S.voice[n].kept = true; }
    catch (e) { S.voice[n].kept = false; IH.ui.toast('Suara terpasang, tapi browser ini tidak mau menyimpannya. Simpan jalur suaranya sebelum menutup halaman.'); }
  }
  async function addVoice(n, blob, began) {
    let v = null;
    try {
      const bytes = await blob.arrayBuffer();
      v = await putVoice(n, bytes, { own: true, began });
      if (!v) { IH.ui.toast('Tidak ada suara yang terdengar. Coba lagi lebih dekat ke mikrofon.'); return; }
      v.bytes = bytes;
      await keepVoice(n, bytes);
    } catch (e) { IH.ui.toast('File ini tidak bisa dibaca sebagai suara. Coba MP3, M4A, atau WAV.'); }
    finally { S.dirty = true; refresh(); paintVoices(n); }
  }
  async function dropVoice(n) {
    stopPeek();
    delete S.voice[n];
    try { await vault.run('readwrite', (st) => st.delete(n)); } catch (e) {}
    await siteVoice(n);
    refresh(); paintVoices(n);
  }
  async function shiftVoice(n, d) {
    const v = S.voice[n]; if (!v) return;
    v.at = Math.round(Math.max(-0.5, Math.min(2, v.at + d)) * 100) / 100;
    paintVoices(n);
    if (v.own) try { await vault.run('readwrite', (st) => { const q = st.get(n); q.onsuccess = () => { if (q.result) st.put(Object.assign(q.result, { at: v.at }), n); }; return q; }); } catch (e) {}
  }
  function stopPeek() { if (S.peek) { const p = S.peek; S.peek = null; try { p.stop(); } catch (e) {} } }
  function peekVoice(n) {
    const v = S.voice[n], ctx = IH.score && IH.score.ensure();
    stopPeek();
    if (!v || !ctx) return;
    const src = ctx.createBufferSource(), gn = ctx.createGain();
    src.buffer = v.buf; gn.gain.value = v.gain; src.connect(gn); gn.connect(ctx.destination);
    src.start(0, v.from, v.to - v.from); S.peek = src;
  }
  // Rekam satu baris sambil melihat adegannya. Film diputar tanpa suara supaya tidak ikut terekam.
  const canTake = () => !IH.ARTIFACT && !!window.MediaRecorder && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  async function takeVoice(n) {
    if (S.rec || S.take) return;
    pause(); stopPeek();
    let mic;
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); }
    catch (e) { IH.ui.toast('Mikrofon belum diizinkan. Izinkan di pengaturan browser, atau pilih file suara.'); return; }
    if (!S.open) { mic.getTracks().forEach((x) => x.stop()); return; }
    let mr;
    try { mr = new MediaRecorder(mic); } catch (e) { mic.getTracks().forEach((x) => x.stop()); IH.ui.toast('Browser ini belum bisa merekam suara. Pilih file suara saja.'); return; }
    const chunks = [], tk = { n, mr, mic, keep: true, began: null, until: Math.min(DUR + TAIL, CAPTIONS[n - 1][1] + 0.6) };
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstart = () => { tk.began = now(); };
    mr.onstop = () => {
      mic.getTracks().forEach((x) => x.stop());
      if (tk.keep && chunks.length) addVoice(n, new Blob(chunks, { type: mr.mimeType || 'audio/webm' }), tk.began === null ? undefined : tk.began);
    };
    S.take = tk;
    showVoices(false);
    const from = CAPTIONS[n - 1][0] - 2.2;
    S.clock = { t0: from, perf: performance.now(), ctx: null, now: 0 };
    S.t = from; S.playing = true; S.dirty = true;
    mr.start();
    refresh();
  }
  function endTake(keep) {
    const tk = S.take;
    if (!tk) return;
    S.take = null; tk.keep = keep;
    S.playing = false; S.t = Math.max(0, CAPTIONS[tk.n - 1][0]); S.dirty = true;
    try { if (tk.mr.state !== 'inactive') tk.mr.stop(); } catch (e) {}
    note(NOTE);
    refresh();
    if (S.open) showVoices(true, tk.n);
  }
  function takeLabel() {
    const n = S.take.n, left = CAPTIONS[n - 1][0] - S.t;
    note(left > 0.05 ? `Baris ${n}: bersiap, ${Math.ceil(left)}` : `Baris ${n}, bicara sekarang: ${spoken(n)}`);
  }
  // Semua suara di posisinya masing-masing, satu file WAV sepanjang film
  async function saveVoices() {
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, rate = 48000;
    const oc = new OC(1, Math.round((DUR + TAIL) * rate), rate);
    playVoices(oc, oc.destination, 0, (t) => t);
    const d = (await oc.startRendering()).getChannelData(0), b = new DataView(new ArrayBuffer(44 + d.length * 2));
    const w = (o, x) => { for (let i = 0; i < x.length; i++) b.setUint8(o + i, x.charCodeAt(i)); };
    w(0, 'RIFF'); b.setUint32(4, 36 + d.length * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, d.length * 2, true);
    for (let i = 0; i < d.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true);
    IH.save('suara-sparky-ep1.wav', new Blob([b.buffer], { type: 'audio/wav' }), 'audio/wav');
  }

  // ---------- transport ----------
  function now() {
    const c = S.clock;
    if (c.ctx && c.ctx.state === 'running') return c.t0 + Math.max(0, c.ctx.currentTime - c.now);
    return c.t0 + (performance.now() - c.perf) / 1000;
  }
  async function play(from) {
    if (!S.open || S.take) return;
    const start = from !== undefined ? from : (S.t >= DUR - 0.05 ? 0 : S.t), turn = S.turn = (S.turn || 0) + 1;
    await Promise.all([loadAudio(), voicesFor(8000)]);
    if (!S.open || S.take || S.turn !== turn) return;
    const a = startAudio(start);
    S.clock = { t0: start, perf: performance.now() + 120, ctx: a ? a.ctx : null, now: a ? a.now : 0 };
    S.t = start; S.playing = true; S.lastCap = -1; S.dirty = true;
    refresh();
  }
  function pause() {
    if (S.take) { endTake(false); return; }
    if (!S.playing) return;
    S.t = Math.min(DUR, now());
    S.playing = false;
    stopAudio(); stopSpeech();
    S.dirty = true;
    refresh();
  }
  function seek(t) {
    if (S.rec || S.take) return;
    const was = S.playing;
    pause();
    S.t = Math.max(0, Math.min(DUR, t)); S.dirty = true;
    if (was) play(S.t); else refresh();
  }

  // ---------- recording ----------
  const MIMES = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const canRecord = () => !!(window.MediaRecorder && canvas && canvas.captureStream);
  async function record() {
    if (S.rec || S.take || S.recWait) return;
    S.recWait = true;
    try { await startRecording(); } finally { S.recWait = false; }
  }
  // v13.7.0: perekam mulus (js/rekam.js). Gambarnya dibuat satu per satu, jadi hasilnya selalu 30 gambar per detik di HP mana pun
  async function rekamMulus() {
    if (!IH.muatRekam) return false;
    try { await IH.muatRekam(); } catch (e) { return false; }
    const [W, H] = size(), setelan = await IH.rekam.siap({ W, H, fps: 30 }); if (!setelan) return false;
    await Promise.all([loadAudio(), voicesFor(30000)]); if (!S.open || S.take) return true;
    const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, oc = new OC(2, Math.round((DUR + TAIL) * 48000), 48000); IH.score.pinjam(oc, () => startAudio(0, oc)); const suara = await oc.startRendering();
    const r = S.rec = { mulus: true, batal: false, p: 0 }, nama = `sparky-pintu1-${S.ratio.replace(':', 'x')}.mp4`; S.lastFile = null; refresh(); let blob = null, gagal = false;
    try { if (IH.sinema) IH.sinema.mutu = 2; blob = await IH.rekam.buat({ kanvas: canvas, lama: DUR + TAIL, suara, setelan, batal: () => r.batal || !S.open, gambar: (t) => { S.t = t; drawFrame(Math.min(t, DUR + TAIL - 0.001)); }, maju: (p, sisa) => { r.p = p; refresh(); clockLabel(); note(p < 0.02 ? 'Membuat video mulus. Biarkan layar ini terbuka.' : `Membuat video mulus, sisa sekitar ${sisa > 90 ? Math.round(sisa / 60) + ' menit' : Math.max(5, Math.round(sisa / 5) * 5) + ' detik'}. Biarkan layar ini terbuka.`); } }); }
    catch (e) { console.warn('[IH] rekam mulus', e); gagal = true; }
    if (S.rec === r) S.rec = null;
    S.t = 0; S.dirty = true;
    if (gagal && !r.batal && S.open) { IH.ui.toast('Perekam mulus berhenti di perangkat ini. Memakai perekam biasa.'); refresh(); return false; }
    if (blob) { S.lastFile = { blob, name: nama, type: 'video/mp4' }; note(`Video jadi: ${nama} (${(blob.size / 1048576).toFixed(1)} MB), 30 gambar per detik.`); IH.save(nama, blob, 'video/mp4'); }
    refresh(); return true;
  }
  async function startRecording() {
    if (!(S.mic && !IH.ARTIFACT)) { pause(); if (await rekamMulus()) return; }
    if (!S.open) return;
    if (!canRecord()) { IH.ui.toast('Browser ini belum bisa merekam video. Coba Chrome terbaru, atau pakai perekam layar.'); return; }
    pause();
    let mic = null;
    if (S.mic && !IH.ARTIFACT) {
      try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
      catch (e) { IH.ui.toast('Mikrofon tidak diizinkan. Merekam tanpa suara narator.'); }
    }
    await Promise.all([loadAudio(), voicesFor(30000)]);
    if (!S.open || S.take) { if (mic) mic.getTracks().forEach((x) => x.stop()); return; }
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
    if (r.mulus) { r.batal = true; refresh(); return; }
    S.rec = null;
    r.keep = keep;
    try { if (r.mr.state !== 'inactive') r.mr.stop(); } catch (e) {}
    refresh();
  }
  function stopAll() {
    stopPeek();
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
    if (!S.narr || !S.playing || S.rec || S.take) return;
    const i = CAPTIONS.findIndex(([a, b]) => t >= a && t < b);
    if (i < 0 || i === S.lastCap) return;
    S.lastCap = i;
    if (S.voice[i + 1]) return;                    // baris ini sudah punya suara asli
    speak(CAPTIONS[i][2].replace(/\*/g, ''));
  }

  async function thumbnail(ratio) {
    if (S.rec || S.take) return;
    pause();
    const prev = S.ratio;
    try { await document.fonts.load(`800 80px ${FONT}`); } catch (e) {}
    if (!S.open) return;
    S.ratio = ratio; S.thumb = true; applySize();
    drawFrame(THUMB_T);
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    S.thumb = false; S.ratio = prev; applySize();
    if (blob) IH.save(`thumbnail-sparky-${ratio.replace(':', 'x')}.png`, blob, 'image/png');
  }

  // ---------- the frame loop (replaces the simulator's while the director is open) ----------
  function takeover(clock) {
    clock.getDelta();
    if (!set) return false;
    if (S.rec && S.rec.mulus) return true;   // perekam mulus menggambar sendiri
    if (S.playing) {
      const t = now();
      if (S.take && t >= S.take.until) endTake(true);
      else if (!S.take && t >= DUR + (S.rec ? TAIL : 0)) {
        S.t = S.rec ? DUR + TAIL : DUR; S.playing = false; stopAudio(); stopSpeech();
        if (S.rec) stopRecording(true);
        refresh();
      } else S.t = t;
      S.dirty = true;
    }
    if (S.dirty) {
      S.dirty = false;
      // pemutaran langsung yang tersendat: celah dan fokus diistirahatkan, bayangan tetap ada
      if (IH.sinema && IH.sinema.aktif) { const kini = performance.now(), d = kini - (S.lalu || kini); S.lalu = kini; if (S.playing && d < 500) { S.rata = (S.rata || 30) * 0.94 + d * 0.06; if (S.rata > 46) { IH.sinema.mutu = 1; S.rata = 30; } } else if (!S.playing) { IH.sinema.mutu = 2; S.rata = 30; } }
      try { drawFrame(Math.max(0, Math.min(S.t, DUR + TAIL - 0.001))); if (S.rec) S.rec.frames++; }
      catch (e) { console.warn('[IH] sutradara frame', e); }
      clockLabel();
      if (S.take) takeLabel();
      narrate(S.t);
    }
    return true;
  }

  // =========================================================================
  // UI
  // =========================================================================
  const fmt = (t) => `0:${String(Math.floor(t)).padStart(2, '0')}.${Math.floor((t % 1) * 10)}`;
  function clockLabel() {
    const t = Math.max(0, Math.min(DUR, S.t));
    ui.time.textContent = `${fmt(t)} / 0:45`;
    if (document.activeElement !== ui.scrub || S.playing) ui.scrub.value = String(Math.round(t * 100));
  }
  const NOTE = 'Episode 1, naskah 3.0. Saat merekam, biarkan layar tetap menyala dan jangan pindah aplikasi.';
  function note(msg) { if (ui.note) ui.note.textContent = msg; }
  function refresh() {
    if (!ov) return;
    const busy = !!(S.rec || S.take);
    ui.play.textContent = S.playing ? 'Jeda' : 'Putar';
    ui.play.disabled = busy;
    ui.rec.textContent = '';
    if (S.rec) { const d = IH.ui.el('span', 'ih-rec-dot'); ui.rec.append(d, document.createTextNode(S.rec.mulus ? `Batalkan, ${Math.round(S.rec.p * 100)}%` : 'Batalkan rekaman')); }
    else if (S.take) { const d = IH.ui.el('span', 'ih-rec-dot'); ui.rec.append(d, document.createTextNode('Batalkan suara')); }
    else ui.rec.textContent = 'Rekam 45 dtk';
    ui.scrub.disabled = busy;
    ui.toggles.forEach(([b, key]) => { b.setAttribute('aria-pressed', String(!!S[key])); b.disabled = busy; });
    ui.ratios.forEach(([b, r]) => { b.setAttribute('aria-pressed', String(S.ratio === r)); b.disabled = busy; });
    ui.gaya.textContent = S.gaya === 'baru' ? 'Tampilan baru' : 'Tampilan lama'; ui.gaya.setAttribute('aria-pressed', String(S.gaya === 'baru')); ui.gaya.disabled = busy;
    ui.res.textContent = S.hi ? '1080p' : '720p';
    ui.res.disabled = busy;
    ui.voices.textContent = `Suara ${filled().length}/${CAPTIONS.length}`;
    ui.voices.disabled = busy;
    ui.stills.forEach((b) => { b.disabled = busy; });
    ui.share.hidden = !(S.lastFile && !IH.ARTIFACT && navigator.canShare);
    clockLabel();
  }
  function build() {
    const { el, btn } = IH.ui;
    ov = el('div'); ov.id = 'ih-dir'; ov.hidden = true;
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Mode Sutradara');
    const stage = el('div'); stage.id = 'ih-dir-stage';
    canvas = el('canvas'); canvas.id = 'ih-dir-canvas';
    canvas.addEventListener('click', () => { if (!S.rec && !S.take) (S.playing ? pause() : play()); });
    stage.append(canvas);
    g = canvas.getContext('2d');
    const bar = el('div'); bar.id = 'ih-dir-bar';
    const row = () => { const r = el('div', 'ih-row'); bar.append(r); return r; };

    const r1 = row();
    ui.play = btn('Putar', 'big gold', () => (S.playing ? pause() : play()));
    ui.rec = btn('Rekam 45 dtk', 'big rose', () => { if (S.take) endTake(false); else if (S.rec) { stopRecording(false); pause(); note('Rekaman dibatalkan.'); } else record(); });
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
    ui.gaya = btn('Tampilan lama', '', () => { ui.gaya.disabled = true; setTimeout(() => gantiGaya(S.gaya === 'baru' ? 'lama' : 'baru'), 30); }, 'Ganti tampilan film: lama atau baru'); if (LAMA) r3.append(ui.gaya);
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
    ui.voices = btn('Suara', '', () => { pause(); showVoices(true); }, 'Rekam atau pilih suara untuk tiap baris dialog');
    r4.append(ui.voices);
    extra.forEach((x) => { ui.toggles.push(x); r4.append(x[0]); });

    const r5 = row();
    ui.share = btn('Bagikan', '', async () => {
      const f = S.lastFile;
      if (!f) return;
      try { await navigator.share({ files: [new File([f.blob], f.name, { type: f.type })], title: YT_TITLE }); }
      catch (e) { if (e && e.name !== 'AbortError') IH.ui.toast('Bagikan belum didukung; file sudah diunduh.'); }
    });
    ui.stills = ['16:9', '9:16'].map((r) => btn(`Thumbnail ${r}`, '', () => thumbnail(r)));
    r5.append(
      ...ui.stills,
      btn('Judul & deskripsi', '', () => copyTextSafe(`${YT_TITLE}\n\n${YT_DESC}`, 'Judul dan deskripsi disalin.')),
      ui.share
    );
    ui.note = el('p', 'ih-note', NOTE);
    ui.note.style.textAlign = 'center';
    bar.append(ui.note);
    ov.append(stage, bar, buildVoices());
    ['pointerdown', 'wheel', 'touchstart'].forEach((n) => ov.addEventListener(n, (e) => e.stopPropagation(), { passive: true }));
    document.body.appendChild(ov);
  }

  // ---------- panel suara: 13 baris bernomor ----------
  function buildVoices() {
    const { el, btn } = IH.ui;
    const vo = el('div'); vo.id = 'ih-vo'; vo.hidden = true;
    vo.setAttribute('role', 'dialog'); vo.setAttribute('aria-modal', 'true'); vo.setAttribute('aria-labelledby', 'ih-vo-t');
    const head = el('div', 'hd'), h = el('h2', '', 'Suara per baris'); h.id = 'ih-vo-t';
    ui.voDone = btn('Selesai', 'gold', () => showVoices(false));
    head.append(h, ui.voDone);
    const how = canTake()
      ? 'Ketuk Rekam, lihat adegannya, lalu bicara saat teksnya muncul. Bisa juga memilih file dari HP. Baris tanpa suara tetap tampil sebagai teks.'
      : 'Pilih file suara untuk tiap baris. Baris tanpa suara tetap tampil sebagai teks.';
    ui.voList = el('ol'); ui.voRows = [];
    ui.voSave = btn('Simpan jalur suara (WAV)', '', () => saveVoices().catch(() => IH.ui.toast('Jalur suara gagal dibuat di perangkat ini.')));
    ui.voFile = el('input'); ui.voFile.type = 'file'; ui.voFile.accept = 'audio/*,.mp3,.m4a,.wav,.ogg,.webm'; ui.voFile.hidden = true;
    ui.voFile.addEventListener('change', () => { const f = ui.voFile.files[0], n = ui.voFor; ui.voFile.value = ''; if (f && n) addVoice(n, f); });
    vo.append(head, el('p', 'ih-note', how + ' Rekaman hanya disimpan di perangkat ini.'), ui.voList, ui.voSave, ui.voFile);
    ui.vo = vo;
    return vo;
  }
  function voiceState(n) {
    const v = S.voice[n];
    if (!v) return ['Belum ada suara', ''];
    const len = v.to - v.from, next = filled().filter((k) => k > n && k !== n).sort((x, y) => x - y)[0];
    const room = Math.min(next ? vStart(next) : DUR + TAIL, CAPTIONS[n - 1][1] + 0.4), over = vEnd(n) - room;
    const sec = (x) => x.toFixed(1).replace('.', ',');
    const shift = Math.abs(v.at) >= 0.05 ? `, mulai ${sec(Math.abs(v.at))} dtk ${v.at < 0 ? 'lebih awal' : 'setelah teks'}` : '';
    return [`${v.own ? 'Rekaman Anda' : 'Suara bawaan'}, ${sec(len)} dtk${shift}`, over > 0.05 ? `Kepanjangan ${sec(over)} dtk. Ucapkan lebih cepat atau geser lebih awal.` : ''];
  }
  function paintVoices(only) {
    if (!ui.vo) return;
    const { el, btn } = IH.ui;
    if (ui.voRows.length !== CAPTIONS.length) {
      ui.voList.textContent = '';
      ui.voRows = CAPTIONS.map(([a, b, , who], i) => {
        const n = i + 1, li = el('li'), sec = (x) => x.toFixed(1).replace('.', ',');
        const st = el('p', 'st'), warn = el('p', 'warn'), row = el('div', 'ih-row');
        li.append(el('p', 'mt', `${n}. ${who}, detik ${sec(a)} sampai ${sec(b)}`), el('p', 'say', spoken(n)), st, warn, row);
        ui.voList.append(li);
        return { li, st, warn, row };
      });
      only = 0;
    }
    ui.voRows.forEach((r, i) => {
      const n = i + 1;
      if (only && only !== n && !S.voice[n]) return;
      const [state, warn] = voiceState(n), v = S.voice[n];
      r.st.textContent = state; r.warn.textContent = warn; r.warn.hidden = !warn;
      if (only && only !== n) return;
      const had = r.row.contains(document.activeElement) ? document.activeElement.dataset.k : null;
      const b = (k, label, fn, aria) => { const x = btn(label, '', fn); x.dataset.k = k; x.setAttribute('aria-label', `${aria || label}, baris ${n}`); return x; };
      r.row.textContent = '';
      if (canTake()) r.row.append(b('rekam', v && v.own ? 'Rekam ulang' : 'Rekam', () => takeVoice(n)));
      r.row.append(b('file', 'Pilih file', () => { ui.voFor = n; ui.voFile.click(); }));
      if (v) r.row.append(b('putar', 'Putar', () => peekVoice(n)), b('awal', '−0,1 dtk', () => shiftVoice(n, -0.1), 'Geser lebih awal 0,1 detik'), b('akhir', '+0,1 dtk', () => shiftVoice(n, 0.1), 'Geser lebih akhir 0,1 detik'));
      if (v && v.own) r.row.append(b('hapus', 'Hapus', () => dropVoice(n)));
      if (had) { const f = r.row.querySelector(`[data-k="${had}"]`) || r.row.firstChild; if (f) f.focus({ preventScroll: true }); }
    });
    ui.voSave.hidden = !filled().length;
  }
  function showVoices(on, n) {
    if (!ui.vo) return;
    if (!on) stopPeek();
    const was = !ui.vo.hidden;
    if (on) paintVoices();
    ui.vo.hidden = !on;
    if (on) {
      const r = n && ui.voRows[n - 1];
      if (r) r.li.scrollIntoView({ block: 'center' });
      try { (r ? r.row.firstChild : ui.voDone).focus({ preventScroll: true }); } catch (e) {}
    } else if (was && !S.take) try { ui.voices.focus({ preventScroll: true }); } catch (e) {}
  }

  // Tampilan lama memakai cahaya rata. Tampilan baru memakai lampu yang sama, tetapi lebih terarah dan berbayang (js/sinema.js)
  function pasangLampu() {
    const lamp = (l, c, i, x, y, z) => { l.color.set(c); l.intensity = i; l.position.set(x, y, z); };
    if (IH.sinema) IH.sinema.selesai();
    if (S.gaya === 'baru') {
      lamp(ambLight, 0xeef0ff, 0.29, 0, 0, 0); lamp(dirLight, 0xffedd0, 1.75, 3.2, 6.4, 5.2); lamp(fillLight, 0x9cc4ff, 0.34, -6, 3, 5); lamp(rimLight, 0xffb964, 0.55, 1, 5, -1);
      set.root.traverse((o) => { const m = o.material; if (m && m.isMeshStandardMaterial) m.envMapIntensity = m.metalness > 0.5 ? 0.85 : 0.42; });
      jahitSet();
      IH.sinema.mulai(set.root, { pusat: [0, 0.8, 0], dari: [3.0, 5.6, 5.4], lebar: 3.7 });
    } else { lamp(ambLight, 0xfff1dc, 0.52, 0, 0, 0); lamp(dirLight, 0xfff4e2, 0.88, 3.5, 7, 6); lamp(fillLight, 0xbcd8ff, 0.28, -6, 3, 5); lamp(rimLight, 0xffc46b, 0.45, 1, 5, -1); }
  }
  // Tampilan baru: ratusan potongan set dijahit jadi beberapa jala (js/jahit.js). Pose tetap menggerakkan benda aslinya
  function jahitSet() {
    if (set.jahit || !IH.jahit) return; const k = set.sparky, s = set;
    try { set.jahit = IH.jahit(s.root, { petak: 1.6, gerak: IH.jahit.kumpul([s, k.horns.children]), nyala: new Set([s.panel.material, s.socketRing.material, s.batMat, s.banMat, k.hornMat]), rombongan: [[k.rig.root], [s.table], [s.tik, s.bat, s.ban, s.spoon], s.pools.confetti] }); }
    catch (e) { console.warn('[IH] jahit', e); }
  }
  const buangSet = () => { if (set.jahit) set.jahit.buang(); scene.remove(set.root); const holder = new THREE.Group(); holder.add(set.root); disposeHierarchy(holder); set = null; };
  function gantiGaya(x) {
    if (!S.open || S.rec || x === S.gaya) return; pause(); const lama = S.gaya; S.gaya = x; buangSet();
    try { set = buildSet(); } catch (e) { console.warn('[IH] tampilan film', e); S.gaya = lama; set = buildSet(); IH.ui.toast('Tampilan baru gagal dibangun di perangkat ini.'); }
    scene.add(set.root); pasangLampu(); S.dirty = true; refresh();
  }

  // ---------- enter / leave ----------
  async function open() {
    if (S.open || S.opening) return;
    if (typeof THREE === 'undefined' || !renderer || !scene) { IH.ui.toast('Panggung 3D belum siap.'); return; }
    IH.ui.close();
    if (IH.imersif) IH.imersif.exit();
    if (IH.score) { IH.score.ensure(); IH.score.stopAll(); }
    S.opening = true;
    try { await loadScript(); }
    catch (e) { console.warn('[IH] naskah film', e); IH.ui.toast('Naskah film gagal dimuat. Periksa koneksi, lalu coba lagi.'); if (IH.score) IH.score.resume(); return; }
    finally { S.opening = false; }
    if (!ov) build();
    IH.directorActive = true;
    const lights = [ambLight, dirLight, fillLight, rimLight];
    saved = {
      bg: scene.background, exposure: renderer.toneMappingExposure, fov: camera.fov, focus: document.activeElement,
      lights: lights.map((l) => [l, l.color.clone(), l.intensity, l.position.clone()])
    };
    // perangkat yang tidak bisa membangun tampilan baru tetap mendapat film lama
    try { try { set = buildSet(); } catch (e) { if (S.gaya === 'lama') throw e; console.warn('[IH] tampilan film', e); S.gaya = 'lama'; set = buildSet(); } }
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
    pasangLampu();
    ov.hidden = false;
    S.open = true; S.t = 0; S.playing = false; S.thumb = false;
    applySize();
    IH.takeover = takeover;
    IH.ui.setDockState('sutradara', true);
    refresh();
    loadAudio();
    loadVoices();
    if (document.fonts && document.fonts.load) document.fonts.load(`800 48px ${FONT}`).then(() => { S.dirty = true; }).catch(() => {});
    setTimeout(() => { try { ui.play.focus({ preventScroll: true }); } catch (e) {} }, 50);
  }
  function close() {
    if (!S.open) return;
    S.open = false;
    stopAll();
    showVoices(false);
    IH.takeover = null;
    IH.directorActive = false;
    ov.hidden = true;
    if (IH.sinema) IH.sinema.selesai();
    if (set) buangSet();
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
    if (e.key === 'Escape') { e.preventDefault(); if (S.take) endTake(false); else if (ui.vo && !ui.vo.hidden) showVoices(false); else close(); }
    else if (ui.vo && !ui.vo.hidden) return true;
    else if (e.key === ' ' && tag !== 'BUTTON' && !S.rec) { e.preventDefault(); if (S.playing) pause(); else play(); }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && tag !== 'INPUT') { e.preventDefault(); seek(S.t + (e.key === 'ArrowLeft' ? -2 : 2)); }
    return true;
  };
  document.addEventListener('visibilitychange', () => {
    if (!S.open || !document.hidden) return;
    if (S.rec) { stopRecording(false); note('Rekaman dibatalkan karena layar disembunyikan. Rekam ulang dengan layar tetap terbuka.'); }
    pause(); stopPeek();
  });

  IH.ui.register({ id: 'sutradara', label: 'Sutradara', title: 'Mode Sutradara: video Pintu 1', action: () => open() });

  IH.sutradara = { gaya: gantiGaya, rasio(r) { pause(); S.ratio = r; applySize(); refresh(); }, open, close, play, pause, seek, record, thumbnail, DUR, get CAPTIONS() { return CAPTIONS; }, get beats() { return Object.assign({ shot: SHOTS.map((x) => x.t), sfx: SFX_AT.map((x) => x.slice()) }, B); }, get state() { return { open: S.open, t: S.t, playing: S.playing, recording: !!S.rec, maju: S.rec ? S.rec.p : 0, hasil: S.lastFile, ratio: S.ratio, voices: filled().sort((x, y) => x - y).map((n) => ({ n, at: S.voice[n].at, from: S.voice[n].from, to: S.voice[n].to, gain: S.voice[n].gain, own: S.voice[n].own })) }; }, addVoice, frame(t) { if (!S.open) return; pause(); S.t = t; drawFrame(Math.max(0, Math.min(t, DUR + TAIL - 0.001))); clockLabel(); S.dirty = false; } };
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
