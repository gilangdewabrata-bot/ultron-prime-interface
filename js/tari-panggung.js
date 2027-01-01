// =========================================================================
// PANGGUNG HIDUP (v13.10.0): semua karakter di panggung berkedip, melirik, dan bisa menari.
//   IH.tari.saklar()            mulai atau berhenti menari. Lagunya tema klan yang sedang tampil (js/klan.js)
//   IH.tari.lapis(rig, i, t)    dipanggil panggung tiap gambar, sesudah pose santai dan reaksi
// Gerak tarinya dari js/gerak.js. Baby yang punya siku dan lutut dibangun dengan sendi penuh; yang lain memakai dada, kepala, lengan, dan kaki.
// Bentuk karakternya tidak berubah. Berhenti menari membangun ulang panggung seperti semula.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH, G = IH.gerak, NO = G.NO, sin = Math.sin, max = Math.max, min = Math.min, klem = (x, a, b) => max(a, min(b, x)), halus = (k) => { k = klem(k, 0, 1); return k * k * (3 - 2 * k); };
  // susunan per klan, 16 ketuk lalu berulang: [ketuk mulai, nama gerak, kuat]
  const SUSUN = {
    sparky: [[0, 'hentak', 1], [4, 'kepak', 1], [8, 'disko', 1], [12, 'hentak', 1]], docbot: [[0, 'ayun', 1], [8, 'pinggul', 0.9], [12, 'ayun', 1]],
    gearbox: [[0, 'robot', 1], [6, 'hentak', 1], [10, 'robot', 1]], melody: [[0, 'gelombang', 1], [8, 'ayun', 1], [12, 'gelombang', 1]],
    pixel: [[0, 'samping', 1], [8, 'robot', 1], [14, 'hentak', 1]], nova: [[0, 'gelombang', 1], [8, 'putar', 1], [12, 'pinggul', 0.9]],
    flora: [[0, 'pinggul', 1], [8, 'gelombang', 1]], turbo: [[0, 'samping', 1], [8, 'putar', 1], [12, 'gulung', 1]]
  };
  const KUAT = [1, 0.95, 0.85, 0.5], LAJU = [1.12, 1.04, 1, 0.84];
  const S = { nyala: false, t0: 0, birama: -1, k: 0 };
  const tuan = () => { const d = DOORS[currentDoorIdx]; return d.isDuet ? DOORS[d.pair[0]].id : d.id; };
  const ketukPerDetik = () => { const k = IH.klan && IH.klan.KLAN[tuan()]; return (k ? k.bpm : 72) * (LAJU[currentPhaseIdx] || 1) / 60; };
  const jam = () => performance.now() / 1000;
  const MENARI = () => !(customGLBModel || isEvolving || isSilhouette || DOORS[currentDoorIdx].id === 'megababy');

  // ---------- mata dan mulut ----------
  // wajah bawaan sudah memisah mata (IH_MATA) dan mulut (IH_MULUT), jadi kedipannya tidak menyentuh bentuk
  function wajah(rig, i, t, b) {
    const w = rig.wajahHidup || (rig.wajahHidup = (() => { const o = { mata: [], mulut: [] }; rig.body.traverse((q) => { if (q.name === 'IH_MATA') o.mata.push(q); else if (q.name === 'IH_MULUT') o.mulut.push(q); }); return o; })()); if (!w.mata.length) return;
    const kd = G && IH.ekspresi ? IH.ekspresi.kedip(t, i * 7 + rig.phaseIdx * 3 + currentDoorIdx) : 1, lirik = halus(klem(sin(t * 0.43 + i * 2.1) * 3, 0, 1)) - halus(klem(-sin(t * 0.43 + i * 2.1) * 3, 0, 1)), ria = S.k * (0.5 + 0.5 * Math.cos(b * Math.PI * 2));
    for (const m of w.mata) { m.scale.y = max(0.06, kd) * (1 + 0.05 * ria); m.position.x = lirik * 0.011; }
    for (const m of w.mulut) m.scale.set(1 + 0.10 * ria, 1 + 0.55 * ria, 1);
  }

  // ---------- tubuh ----------
  // dada dipisah dari kaki hanya selama menari, supaya telapak tetap di lantai
  function siapkan(rig) {
    const badan = rig.body.children[0], o = { x: new Float64Array(G.SAL.length), v: new Float64Array(G.SAL.length), dada: null, kaki: [], arah: rig.body.rotation.y }; rig.penari = o;
    if (rig.sendi) return o;
    if (badan) { const kaki = badan.children.filter((c) => c.name === 'IH_LEG'), T = THREE, d = new T.Group(); let y = 0.45; if (kaki.length) { const k = new T.Box3().setFromObject(kaki[0]), p = badan.worldToLocal(k.getCenter(new T.Vector3())); y = p.y + (k.max.y - k.min.y) * 0.4; } d.name = 'IH_DADA'; d.position.y = y; badan.children.slice().forEach((c) => { if (c.name === 'IH_LEG') return; badan.remove(c); c.position.y -= y; d.add(c); }); badan.add(d); o.dada = d; o.y = y; o.kaki = kaki.map((q) => [q, q.position.y, q.position.x >= 0 ? 1 : -1]); if (kaki.length > 1 && new Set(o.kaki.map((q) => q[2])).size < 2) { const T2 = new T.Box3(); o.kaki.forEach((q) => { q[2] = badan.worldToLocal(T2.setFromObject(q[0]).getCenter(new T.Vector3())).x >= 0 ? 1 : -1; }); } }
    return o;
  }
  function lapis(rig, i, t, dt) {
    const b = (jam() - S.t0) * ketukPerDetik() - i * 0.25; wajah(rig, i, t, b);
    if (!S.nyala && S.k <= 0) return; if (i === 0) S.k = klem(S.k + (S.nyala ? dt : -dt) * 2.2, 0, 1);
    const o = rig.penari || siapkan(rig), id = SUSUN[rig.cfg.id] ? rig.cfg.id : 'sparky', p = G.sikap('santai'), kt = ((b % 16) + 16) % 16, ku = KUAT[rig.phaseIdx] * S.k;
    G.tari(SUSUN[id], b < 0 ? 0 : kt, p, ku);
    // pegas ringan: tiap saluran mengejar tujuannya, lengan sedikit terlambat dari badan
    const h = min(dt, 0.04) / 2; for (let n = 0; n < 2; n++) for (let c = 0; c < p.length; c++) { if (c === NO.hw) { o.x[c] = p[c]; continue; } const w = (c >= NO.Lf && c <= NO.Rw ? 17 : 24), a = w * w * (p[c] - o.x[c]) - 1.5 * w * o.v[c]; o.v[c] += a * h; o.x[c] += o.v[c] * h; }
    const q = (s) => o.x[NO[s]], k = S.k;
    rig.body.rotation.y += q('hw') * (rig.phaseIdx === 3 ? 0 : 1);
    if (rig.sendi) G.pasang({ sendi: rig.sendi }, o.x);
    else if (o.dada) {
      o.dada.position.set(q('px') * k, o.y + (q('py') * 0.8) * k, q('pz') * k); o.dada.rotation.set((q('pp') + q('dp')) * 0.8 * k, (q('pw') + q('dw')) * 0.9 * k, (q('pr') + q('dr')) * 0.9 * k); const sq = q('sq') * k; o.dada.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
      o.kaki.forEach(([g, y, s]) => { const n = s > 0 ? 'B' : 'A'; g.position.y = y + (max(0, q(n + 'y')) + max(0, q(n + 'p')) * 0.12) * k; });
      const ss = [0, 0]; rig.arms.forEach((a) => { const kanan = a.side > 0, n = kanan ? 'R' : 'L', ke = ss[kanan ? 1 : 0]++, u = ke ? 0.55 : 1; a.mesh.rotation.x += -(q(n + 'f') + q(n + 'e') * 0.35) * u * k; a.mesh.rotation.z += a.side * (q(n + 's') - 0.2) * 0.85 * u * k; });
    }
    if (rig.kepala) { rig.kepala.rotation.x += q('kp') * k; rig.kepala.rotation.y += q('kw') * k; rig.kepala.rotation.z += q('kr') * k; }
    const f = b - Math.floor(b), d = Math.pow(1 - f, 3) * k; if (rig.led) rig.led.forEach(([m, a]) => { m.emissiveIntensity = a + d * 1.1; });
    if (i === 0 && S.nyala) { const n = Math.floor(b / 4); if (n !== S.birama) { S.birama = n; if (IH.klan && IH.klan.on && IH.score && IH.score.ctx) IH.klan.tema(tuan(), { phase: currentPhaseIdx }); } }
  }
  // garis LED: bahan pinggiran yang memang sudah ada ikut berdenyut mengikuti ketukan
  const led = (rig) => { const s = new Set(), L = []; rig.root.traverse((o) => { const m = o.material; if (!m || !m.emissive || s.has(m)) return; s.add(m); if (m.emissive.r + m.emissive.g + m.emissive.b > 0.05 && m.emissiveIntensity > 0) L.push([m, m.emissiveIntensity]); }); rig.led = L; };
  const tombol = () => { const b = document.getElementById('btn-tari'); if (!b) return; b.setAttribute('aria-pressed', String(S.nyala)); b.querySelector('.tl').textContent = S.nyala ? 'Berhenti menari' : 'Menari'; };
  function saklar(v) {
    const ke = v === undefined ? !S.nyala : v; if (ke === S.nyala) return; if (ke && !MENARI()) { showToast('Pilih satu karakter dulu, lalu ajak menari.'); return; }
    S.nyala = ke; IH.mauSendi = ke; if (ke) { S.t0 = jam() + 0.35; S.birama = -1; S.k = 0; if (IH.score) IH.score.ensure && IH.score.ensure(); rebuildStage(); } else { IH.klan && IH.klan.stop(); setTimeout(() => { if (!S.nyala) { S.k = 0; rebuildStage(); } }, 480); } tombol();
  }
  IH.on('stage', () => { if (S.nyala && !MENARI()) { S.nyala = false; S.k = 0; IH.mauSendi = false; IH.klan && IH.klan.stop(); tombol(); } if (S.nyala) activeRigs.forEach(led); });
  { const grid = document.getElementById('reaksi-grid'); if (grid) { const b = document.createElement('button'), l = document.createElement('span'); b.type = 'button'; b.className = 'tool'; b.id = 'btn-tari'; b.setAttribute('aria-pressed', 'false'); l.className = 'tl'; l.textContent = 'Menari'; b.append(l); b.addEventListener('click', () => saklar()); grid.prepend(b); } }
  IH.tari = { saklar, lapis, S, SUSUN };
})();
