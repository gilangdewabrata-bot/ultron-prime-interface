// ---- BONGKAR PASANG v11.9: robot dibuka lewat engsel, cincin kunci, dan slotnya, lalu dipasang kembali
// Satu rancangan konektor untuk semua part: penjepit berengsel membuka, cincin berputar, colokan keluar dari rel pemandu.
// Seluruh pose adalah fungsi murni dari satu angka waktu T, jadi memasang = memutar urutan yang sama ke belakang.
(function () {
  'use strict';
  const IH = window.IH;
  if (!IH || !IH.ui) return;
  const { el, btn } = IH.ui, TAU = Math.PI * 2, UP = new THREE.Vector3(0, 1, 0);
  const TENANG = matchMedia('(prefers-reduced-motion: reduce)');
  const klem = (x) => Math.max(0, Math.min(1, x));
  const S01 = (a, b, t) => { const x = klem((t - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); };
  const D = 6.9;                                        // detik dari utuh sampai terbuka penuh
  // Kepala: naik sedikit, berhenti sebentar, lalu keluar menyusuri rel. Dibalik: meluncur turun, mengerem, masuk slot, terkunci
  const jalurKepala = (t) => 0.17 * S01(1.55, 2.0, t) + 0.83 * S01(2.25, 3.4, t);
  const KATA = {
    kepala: ['Kepala', 'Kepala duduk di slot leher. Empat penjepit membuka, cincin berputar, lalu kepala naik lewat rel.'],
    lengan: ['Lengan', 'Lengan memakai sambungan bola di bahu. Tiga penjepit menahannya supaya tidak lepas saat bekerja.'],
    sayap: ['Sayap', 'Sayap memakai poros kecil, supaya bisa mengepak dan mudah diganti.'],
    cangkang: ['Cangkang', 'Cangkang berengsel di pangkalnya, seperti kumbang asli. Di bawahnya tersimpan sayap dan mesin kecil.'],
    kaki: ['Kaki', 'Badan terangkat dari kakinya. Tiap kaki punya slot sendiri di pinggul.']
  };

  // =========================================================================
  // KONEKTOR: arah +y lokal = arah part keluar. Ukuran memakai jari-jari R
  // =========================================================================
  const lathe = (pts, n) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n || 28);
  function bahan(hex) {
    return {
      rangka: new THREE.MeshStandardMaterial({ color: 0x2b3042, metalness: 0.75, roughness: 0.42, side: THREE.DoubleSide }),
      baja: new THREE.MeshStandardMaterial({ color: 0xb9c0cf, metalness: 0.85, roughness: 0.28 }),
      emas: new THREE.MeshStandardMaterial({ color: 0xe0a02c, metalness: 0.85, roughness: 0.26 }),
      klan: new THREE.MeshStandardMaterial({ color: hex, metalness: 0.35, roughness: 0.32 })
    };
  }
  function konektor(R, M, hex, jepit) {
    const K = { R, soket: new THREE.Group(), colok: new THREE.Group(), jepit: [], cahaya: new THREE.MeshBasicMaterial({ color: hex }), kilat: 0 };
    K.warna = new THREE.Color(hex);
    const b = ihBin(), s = (v) => v.map((x) => x * R);
    // slot: cawan berdinding tebal, tiga rel pemandu, lima pin kontak
    b.add(lathe([[0, -0.16], [0.86, -0.16], [1.02, -0.06], [1.02, 0.10], [0.94, 0.16], [0.94, 0.56], [0.88, 0.64], [0.78, 0.64], [0.73, 0.57], [0.73, 0.03], [0, 0.03]].map(([r, y]) => [r * R, y * R])), M.rangka);
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + 0.5; b.add(ihBone([[0, 0.062 * R], [0.5, 0.062 * R], [1, 0.044 * R]], s([Math.cos(a) * 0.70, 0.05, Math.sin(a) * 0.70]), s([Math.cos(a) * 0.70, 0.61, Math.sin(a) * 0.70]), 8, 2), M.emas); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; b.add(new THREE.CylinderGeometry(0.055 * R, 0.055 * R, 0.10 * R, 8), M.emas, s([i ? Math.cos(a) * 0.26 : 0, 0.07, i ? Math.sin(a) * 0.26 : 0])); }
    // cincin kunci bergerigi tumpul, berputar saat membuka
    const cincin = new THREE.Group(), c = ihBin();
    c.add(lathe([[0.95, 0.20], [1.05, 0.21], [1.08, 0.27], [1.05, 0.35], [0.95, 0.36], [0.95, 0.20]].map(([r, y]) => [r * R, y * R])), M.klan);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.add(ihBall(0.085 * R, 8, 6), M.baja, s([Math.cos(a) * 1.05, 0.28, Math.sin(a) * 1.05]), [0, 0, 0], [1, 1.1, 1]); }
    c.into(cincin); K.cincin = cincin; K.soket.add(cincin);
    // penjepit: dudukan engsel dengan poros, lalu jari melengkung yang mengait bibir slot
    for (let i = 0; i < jepit; i++) {
      const a = (i + 0.5) / jepit * TAU, g = new THREE.Group(), j = new THREE.Group(), q = ihBin();
      [-1, 1].forEach((z) => b.add(ihBone([[0, 0.085 * R], [1, 0.105 * R]], s([1.0 * Math.cos(a) - z * 0.17 * Math.sin(a), -0.02, 1.0 * Math.sin(a) + z * 0.17 * Math.cos(a)]), s([1.20 * Math.cos(a) - z * 0.17 * Math.sin(a), 0.06, 1.20 * Math.sin(a) + z * 0.17 * Math.cos(a)]), 8, 2), M.rangka));
      g.rotation.y = -a; j.position.set(1.20 * R, 0.06 * R, 0);
      const poros = new THREE.CylinderGeometry(0.075 * R, 0.075 * R, 0.52 * R, 10); poros.rotateX(Math.PI / 2); q.add(poros, M.emas);
      q.add(ihBone([[0, 0.11 * R, 0.10 * R], [0.5, 0.125 * R, 0.095 * R], [1, 0.10 * R, 0.08 * R]], [0, 0, 0], s([0.03, 0.46, 0]), 10, 4), M.klan);
      q.add(ihBone([[0, 0.10 * R, 0.08 * R], [0.7, 0.09 * R, 0.07 * R], [1, 0.05 * R]], s([0.03, 0.44, 0]), s([-0.24, 0.70, 0]), 10, 4), M.baja);
      q.into(j); if (jepit > 3) j.scale.set(1.3, 1.35, 1.7); g.add(j); K.soket.add(g); K.jepit.push(j);
    }
    b.into(K.soket);
    const nyala = new THREE.Mesh(new THREE.TorusGeometry(0.56 * R, 0.05 * R, 8, 28), K.cahaya); nyala.rotation.x = Math.PI / 2; nyala.position.y = 0.06 * R; K.soket.add(nyala);
    // colokan di sisi part: poros bertingkat dengan alur pas dengan relnya
    const p = ihBin();
    p.add(lathe([[0, 0.10], [0.34, 0.10], [0.42, 0.16], [0.42, 0.24], [0.60, 0.30], [0.60, 0.56], [0.70, 0.60], [0.92, 0.66], [0.92, 0.78], [0.70, 0.86], [0, 0.86]].map(([r, y]) => [r * R, y * R])), M.baja);
    for (let i = 0; i < 3; i++) [-1, 1].forEach((z) => { const a = i / 3 * TAU + 0.5 + z * 0.17; p.add(ihBone([[0, 0.035 * R], [1, 0.035 * R]], s([Math.cos(a) * 0.61, 0.31, Math.sin(a) * 0.61]), s([Math.cos(a) * 0.61, 0.56, Math.sin(a) * 0.61]), 8, 1), M.emas); });
    p.add(new THREE.TorusGeometry(0.92 * R, 0.045 * R, 8, 28), M.klan, s([0, 0.72, 0]), [Math.PI / 2, 0, 0]);
    p.into(K.colok);
    const ujung = new THREE.Mesh(new THREE.TorusGeometry(0.36 * R, 0.05 * R, 8, 24), K.cahaya); ujung.rotation.x = Math.PI / 2; ujung.position.y = 0.14 * R; K.colok.add(ujung);
    // garis pemandu dari slot ke colokan
    K.garisM = new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const gg = new THREE.CylinderGeometry(0.07 * R, 0.07 * R, 1, 8, 1, true); gg.translate(0, 0.5, 0);
    K.garis = new THREE.Mesh(gg, K.garisM); K.garis.position.y = 0.1 * R; K.soket.add(K.garis);
    return K;
  }

  // =========================================================================
  // MENYUSUN ROBOT: ukur, pasang konektor, catat jalan keluar tiap part
  // =========================================================================
  const S = { open: false };
  let ui = null, A = null;
  const kotakDari = (list) => { const b = new THREE.Box3(); list.forEach((o) => b.expandByObject(o)); return b; };

  function ukurLeher(kepala, badan, H) {
    const P = kepala.getWorldPosition(new THREE.Vector3()), kb = new THREE.Box3().setFromObject(kepala), bb = kotakDari(badan), v = new THREE.Vector3();
    const d = kb.getCenter(new THREE.Vector3()).sub(bb.getCenter(new THREE.Vector3()));
    // semut dan lalat kepalanya di depan badan, jadi keluarnya miring ke depan
    // badan yang beratap di atas kepala (kanopi, lampu, teropong) menyebut sendiri jalan keluarnya
    const arah = A.rig.keluar ? new THREE.Vector3(...A.rig.keluar.arah).normalize() : P.z > 0.07 * H && d.z > 0.45 * Math.max(0.01, d.y) ? new THREE.Vector3(0, Math.max(d.y, 0.55 * d.z), d.z).normalize() : UP.clone();
    const lebar = Math.min(kb.max.x - kb.min.x, 0.36 * H) / 2, titik = (list) => {
      const out = [];
      list.forEach((o) => o.traverse((m) => {
        if (!m.isMesh || !m.geometry.attributes.position) return;
        const a = m.geometry.attributes.position;
        for (let i = 0; i < a.count; i += 2) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).sub(P); const t = v.dot(arah), r = Math.sqrt(Math.max(0, v.lengthSq() - t * t)); if (r < lebar * 0.75) out.push([t, r]); }
      }));
      return out;
    };
    const k = titik([kepala]).map((x) => x[0]).sort((a, b) => a - b), b = titik(badan).filter((x) => x[0] < (kb.max.y - P.y) * 0.4);
    const bawah = k.length ? k[Math.floor(k.length * 0.01)] : -0.1 * H, atasBadan = b.reduce((m, x) => Math.max(m, x[0]), -9);
    const t0 = Math.min(bawah, atasBadan), dekat = b.filter((x) => Math.abs(x[0] - t0) < 0.03 * H).map((x) => x[1]).sort((a, c) => a - c);
    const r = dekat.length ? dekat[Math.floor(dekat.length * 0.6)] : 0.07 * H;
    let R = Math.max(0.055 * H, Math.min(0.088 * H, r * 1.05));
    // slot tidak boleh lebih lebar dari pangkal tengkoraknya
    const rahang = titik([kepala]).filter((x) => x[0] > bawah + 0.3 * R && x[0] < bawah + 0.95 * R).map((x) => x[1]).sort((a, c) => a - c);
    if (rahang.length) R = Math.max(0.045 * H, Math.min(R, rahang[Math.floor(rahang.length * 0.8)] * 0.98));
    return { di: P.clone().addScaledVector(arah, t0 - (A.rig.phaseIdx ? 0.45 : 0.10) * R), arah, R, tinggi: kb.max.y - kb.min.y, kotak: kb };
  }

  // Kosongkan isi leher di dalam slot, supaya slotnya benar-benar berongga.
  // Segitiga yang seluruhnya di dalam slot dibuang; yang terpotong ditarik rapat ke dinding luar slot
  function lubangi(badan, K) {
    const M0 = new THREE.Matrix4().compose(K.di, new THREE.Quaternion().setFromUnitVectors(UP, K.arah), new THREE.Vector3(1, 1, 1)), inv = M0.clone().invert(), v = new THREE.Vector3(), R = K.R, miring = K.arah.z > 0.3 && !A.rig.keluar, atap = A.rig.keluar ? A.rig.body.localToWorld(new THREE.Vector3(0, A.rig.keluar.atap, 0)).y : Infinity;
    badan.forEach((o) => o.traverse((m) => {
      if (!m.isMesh || m.geometry.groups.length > 1 || !m.geometry.attributes.position) return;
      const a = m.geometry.attributes.position, ix = m.geometry.index, n = ix ? ix.count : a.count, ke = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), dalam = new Uint8Array(a.count), geser = new Uint8Array(a.count), sisa = []; let kena = false;
      for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); if (v.y > atap) continue; v.applyMatrix4(inv); if (v.y > 0.05 * R && v.y < 7 * R && v.x * v.x + v.z * v.z < (miring && v.y > 0.5 * R ? 6.5 : 1.6) * R * R) { dalam[i] = 1; kena = true; } }
      if (!kena) return;
      // hiasan kecil yang tersentuh slot (bulu, kancing) dibuang utuh, tidak ditarik
      const akar = new Int32Array(a.count).map((_, i) => i), cari = (i) => { while (akar[i] !== i) i = akar[i] = akar[akar[i]]; return i; }, peta = new Map();
      for (let i = 0; i < a.count; i++) { const k = `${Math.round(a.getX(i) * 5e3)},${Math.round(a.getY(i) * 5e3)},${Math.round(a.getZ(i) * 5e3)}`; if (peta.has(k)) akar[cari(i)] = cari(peta.get(k)); else peta.set(k, i); }
      for (let i = 0; i < n; i += 3) { const t = [0, 1, 2].map((k) => cari(ix ? ix.getX(i + k) : i + k)); akar[t[1]] = t[0]; akar[cari(t[2])] = cari(t[0]); }
      const pulau = new Map();
      for (let i = 0; i < a.count; i++) { const k = cari(i); if (!pulau.has(k)) pulau.set(k, { b: new THREE.Box3(), kena: false }); const q = pulau.get(k); q.b.expandByPoint(v.fromBufferAttribute(a, i)); if (dalam[i]) q.kena = true; }
      pulau.forEach((q) => { q.buang = q.kena && q.b.getSize(v).length() < 2.6 * R; });
      for (let i = 0; i < a.count; i++) if (pulau.get(cari(i)).buang) dalam[i] = 1;
      for (let i = 0; i < n; i += 3) {
        const t = [0, 1, 2].map((k) => (ix ? ix.getX(i + k) : i + k)), k = dalam[t[0]] + dalam[t[1]] + dalam[t[2]];
        if (k < 3) { sisa.push(t[0], t[1], t[2]); if (k) t.forEach((q) => { geser[q] = dalam[q]; }); }
      }
      if (sisa.length === n) return;
      const lama = m.geometry, g = lama.clone(), b = g.attributes.position, balik = ke.clone().invert(); lama.dispose(); m.geometry = g; g.setIndex(sisa);
      for (let i = 0; i < b.count; i++) if (geser[i]) { v.fromBufferAttribute(b, i).applyMatrix4(ke); const r = Math.max(1e-4, Math.hypot(v.x, v.z)); v.set(v.x / r * 0.98 * R, Math.min(v.y, 0.16 * R), v.z / r * 0.98 * R).applyMatrix4(balik); b.setXYZ(i, v.x, v.y, v.z); }
      b.needsUpdate = true;
    }));
  }

  function mesinKecil(M, hex, z) {
    const g = new THREE.Group(), b = ihBin(), inti = new THREE.MeshBasicMaterial({ color: hex });
    b.add(ihBone([[0, 0.17, 0.05], [0.12, 0.20, 0.07], [0.88, 0.20, 0.07], [1, 0.17, 0.05]], [0, -0.21, 0], [0, 0.21, 0], 20, 6), M.rangka);
    [-0.13, 0.13].forEach((y) => b.add(new THREE.TorusGeometry(0.075, 0.020, 8, 24), M.emas, [0, y, -0.065]));
    [-1, 1].forEach((s) => b.add(ihBone([[0, 0.016], [1, 0.016]], [s * 0.135, -0.17, -0.062], [s * 0.135, 0.17, -0.062], 8, 4), M.baja));
    b.into(g);
    const roda = [-0.13, 0.13].map((y, i) => {
      const r = new THREE.Group(), q = ihBin();
      q.add(ihBall(0.050, 12, 8), inti, [0, 0, 0], [0, 0, 0], [1, 1, 0.5]);
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; q.add(ihBall(0.017, 8, 6), M.baja, [Math.cos(a) * 0.076, Math.sin(a) * 0.076, 0]); }
      q.into(r); r.position.set(0, y, -0.082); r.userData.arah = i ? -1 : 1; g.add(r); return r;
    });
    g.position.set(0, 0.68, z); return { g, roda, inti };
  }

  function susun() {
    const cfg = DOORS[currentDoorIdx], fase = getShownPhaseIdx(), hex = new THREE.Color(cfg.hex).getHex(), gelap = isSilhouette, baris = isLineupMode;
    let rig;
    isSilhouette = false; isLineupMode = false;
    try { rig = buildCharacterInstance(cfg, fase, 0, null); applyPartSwaps(rig); } finally { isSilhouette = gelap; isLineupMode = baris; }
    pasangSendiKepala(rig);
    A.rig = rig; A.root.add(rig.root); rig.root.updateMatrixWorld(true);
    // mahkota yang di panggung berputar sendiri (kanopi Flora) di sini ikut kepala
    const pk = rig.kepala.getWorldPosition(new THREE.Vector3());
    rig.spinners.forEach(({ mesh }) => { if (mesh.parent !== rig.kepala.parent) return; const b = new THREE.Box3().setFromObject(mesh), c = b.getCenter(new THREE.Vector3()); if (b.min.y > pk.y + 0.05 && Math.abs(c.x) < 0.36 && Math.abs(c.z) < 0.5) rig.kepala.attach(mesh); });
    const kaki = []; rig.body.traverse((o) => { if (o.name === 'IH_LEG') kaki.push(o); });
    const lepas = new Set([rig.kepala, ...kaki, ...rig.arms.map((a) => a.mesh), ...rig.wings.map((w) => w.mesh)]);
    const badan = []; const cari = (g) => g.children.forEach((o) => { if (lepas.has(o)) return; if (o.isMesh) { if (!(o.material.transparent && o.material.opacity < 0.5)) badan.push(o); } else cari(o); }); cari(rig.body);
    const semua = new THREE.Box3().setFromObject(rig.body), H = semua.max.y, M = bahan(hex);
    A.H = H; A.konek = []; A.M = M;
    const pasang = (jenis, mesh, di, arah, R, jarak, mulai, jepit) => {
      const K = konektor(R, M, hex, jepit), q = new THREE.Quaternion().setFromUnitVectors(UP, arah);
      [K.soket, K.colok].forEach((g) => { g.position.copy(di); g.quaternion.copy(q); });
      rig.body.add(K.soket); rig.body.add(K.colok); rig.root.updateMatrixWorld(true); mesh.attach(K.colok);
      Object.assign(K, { jenis, mesh, arah, jarak, mulai, asal: mesh.position.clone(), di: di.clone() });
      K.arahInduk = arah.clone().transformDirection(new THREE.Matrix4().copy(mesh.parent.matrixWorld).invert());
      K.asalColok = K.colok.position.clone(); K.arahColok = arah.clone().transformDirection(new THREE.Matrix4().copy(mesh.matrixWorld).invert()); K.skala = mesh.getWorldScale(new THREE.Vector3()).x || 1;
      A.konek.push(K); return K;
    };
    const L = ukurLeher(rig.kepala, badan, H); A.leher = L;
    A.kepala = pasang('kepala', rig.kepala, L.di, L.arah, L.R, (L.arah.z > 0.3 ? 0.42 : 0.30) * H, 0.45, 4);
    if (fase) A.kepala.asalColok.addScaledVector(A.kepala.arahColok, (A.kepala.maju = 0.45 * L.R) / A.kepala.skala); // slot dewasa lebih rendah, colokannya tetap menempel di dagu
    lubangi(badan, A.kepala);
    // Letak slot diukur di permukaan badan, letak ujung colokan di permukaan partnya, supaya keduanya terlihat saat terbuka
    const sinar = new THREE.Raycaster(), kena = (list, dari, arah) => { sinar.set(dari, arah); const h = sinar.intersectObjects(list, true).find((x) => x.object.isMesh); return h ? h.point : null; };
    const sendi = (jenis, mesh, pusat, n, R, jarak, mulai) => {
      const balik = n.clone().negate(), b = kena(badan, pusat.clone().addScaledVector(n, 0.30 * H), balik), a = kena([mesh], pusat.clone().addScaledVector(n, -0.30 * H), n);
      const batas = (p, lain) => { const t = p ? p.clone().sub(pusat).dot(n) : lain; return Math.abs(t) < 3.5 * R ? t : lain; }, tb = batas(b, -0.35 * R), ta = batas(a, -1.0 * R);
      const di = Math.min(tb - 0.50 * R, ta + 0.4 * R), K = pasang(jenis, mesh, pusat.clone().addScaledVector(n, di), n, R, jarak, mulai, 3);
      const maju = Math.max(0, ta - di - 0.75 * R);
      K.maju = maju; K.asalColok.addScaledVector(K.arahColok, maju / K.skala);
      K.julur = Math.max(0.3 * R, Math.min(2.6 * R, di + maju + 0.1 * R - (ta - 0.62 * R)));
    };
    const v = new THREE.Vector3();
    rig.arms.forEach((a, i) => { a.mesh.getWorldPosition(v); const s = a.side || Math.sign(v.x) || 1, n = new THREE.Vector3(s, 0.12, 0).normalize(), R = 0.036 * H; sendi('lengan', a.mesh, v.clone(), n, R, 0.17 * H, 3.15 + i * 0.13); });
    rig.wings.forEach((w, i) => { w.mesh.getWorldPosition(v); const s = w.side || Math.sign(v.x) || 1, n = new THREE.Vector3(s * 0.78, 0.30, -0.55).normalize(), R = 0.021 * H; sendi('sayap', w.mesh, v.clone(), n, R, 0.15 * H, 3.75 + i * 0.09); });
    kaki.forEach((o, i) => { o.getWorldPosition(v); const n = new THREE.Vector3(0, -1, 0), R = (kaki.length > 2 ? 0.026 : 0.036) * H; sendi('kaki', o, v.clone(), n, R, 0.16 * H, 5.0 + i * 0.05); });
    A.kaki = kaki.length > 0;
    // cangkang berengsel: hanya karakter yang memang punya elytra
    A.engsel = rig.engsel || [];
    if (A.engsel.length) { A.mesin = mesinKecil(M, hex, cfg.id === 'nova' ? -0.29 : -0.41); if (rig.mesinDi) { A.mesin.g.position.set(...rig.mesinDi[0]); A.mesin.g.rotation.x = rig.mesinDi[1]; } rig.body.add(A.mesin.g); }
    // cincin lorong: jalan masuk kepala, menyala saat kepala lewat
    const lebar = Math.max(L.kotak.max.x - L.kotak.min.x, L.kotak.max.z - L.kotak.min.z) * 0.60;
    A.lorong = [0.16, 0.42, 0.68, 0.94].map((k) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(lebar, 0.0045 * H, 6, 72), new THREE.MeshBasicMaterial({ color: 0xffc65a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), L.arah); m.position.copy(L.di).addScaledVector(L.arah, 0.10 * H + k * 0.55 * H); m.userData.k = k; rig.body.add(m); return m;
    });
    // mata meredup saat kepala dilepas: bahan wajah dipisahkan supaya part lain tetap menyala
    A.mata = []; const salin = new Map();
    rig.kepala.traverse((o) => { if (!o.isMesh || !o.material || !o.material.emissive || A.konek[0].colok.getObjectById(o.id)) return; const e = o.material; if (e.emissive.getHex() === 0 || e.emissiveIntensity < 0.3) return; if (!salin.has(e)) { const c = e.clone(); salin.set(e, c); A.mata.push([c, c.emissiveIntensity, c.color.clone()]); } o.material = salin.get(e); });
    // peristiwa untuk bunyi dan kilatan: [waktu, konektor, jenis]
    A.kejadian = [];
    A.konek.forEach((K) => { const t = K.mulai, k = K.jenis === 'kepala'; A.kejadian.push([t + 0.15, K, 'klik'], [t + (k ? 0.85 : 0.35), K, 'klik'], [k ? 1.6 : t + 0.5, K, 'dok']); });
    if (A.engsel.length) A.kejadian.push([4.75, null, 'klik']);
    const isi = [...badan, ...A.konek.map((K) => K.mesh), ...A.engsel.map((e) => e.mesh)];
    pose(0); A.kotakUtuh = kotakDari(isi); pose(D); rig.root.updateMatrixWorld(true); A.kotakBuka = kotakDari(isi);
    A.kotakBuka.min.y = 0; pose(0);
  }

  // Pose murni dari T
  function pose(T) {
    const rig = A.rig;
    const naik = A.kaki ? S01(5.35, 6.5, T) : 0;
    A.konek.forEach((K) => {
      const kep = K.jenis === 'kepala', kaki = K.jenis === 'kaki', m = K.mulai;
      const buka = kep ? null : S01(m, m + 0.45, T), putar = kep ? S01(1.05, 1.6, T) : S01(m + 0.12, m + 0.5, T);
      const geser = kep ? jalurKepala(T) : kaki ? naik : S01(m + 0.42, m + 1.15, T);
      K.jepit.forEach((j, i) => { j.rotation.z = -1.55 * (kep ? S01(m + i * 0.11, m + 0.42 + i * 0.11, T) : buka); });
      K.cincin.rotation.y = putar * 0.9;
      K.mesh.position.copy(K.asal).addScaledVector(K.arahInduk, K.jarak * geser);
      // colokan menjulur dari dalam part: diam di slot dulu, baru ikut terangkat
      K.colok.position.copy(K.asalColok).addScaledVector(K.arahColok, -Math.min(K.julur || 0.60 * K.R, K.jarak * geser) / K.skala);
      K.garis.scale.y = Math.max(0.001, K.jarak * geser + (K.maju || 0) - (K.julur || 0.60 * K.R) + 0.05 * K.R); K.garis.visible = K.jarak * geser > 0.7 * K.R; K.garisM.opacity = 0.55 * klem(geser * 4);
      K.geser = geser; K.buka = kep ? S01(m, m + 0.8, T) : buka;
    });
    rig.body.position.y = 0.16 * A.H * naik;
    A.engsel.forEach((e) => { const k = S01(4.6, 5.5, T) , r = e.mesh.rotation; r.order = 'YXZ'; const a = e.awal || [0, 0, 0]; r.set(a[0] + (0.62 - a[0]) * k, a[1] + (-e.side * 0.42 - a[1]) * k, a[2] + (e.side * 0.78 - a[2]) * k); });
    const muncul = S01(1.3, 2.2, T), g = A.kepala.geser;
    A.lorong.forEach((m) => { m.material.opacity = muncul * (1 - 0.8 * S01(3.6, 4.6, T)) * (0.08 + 0.42 * Math.exp(-Math.pow((g * 0.30 + 0.12 - (0.10 + m.userData.k * 0.55)) * 7, 2))); m.scale.setScalar(1.25 - 0.25 * muncul); });
    const redup = S01(0.05, 0.5, T);
    A.mata.forEach(([m, e, c]) => { m.emissiveIntensity = e * (1 - 0.86 * redup); m.color.copy(c).multiplyScalar(1 - 0.55 * redup); });
  }

  // =========================================================================
  // ADEGAN, KAMERA, PUTARAN WAKTU
  // =========================================================================
  function bangun() {
    const sc = new THREE.Scene(), c = document.createElement('canvas'); c.width = 8; c.height = 256;
    const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); [[0, '#2a3a63'], [0.55, '#4a6394'], [1, '#6f86b0']].forEach(([k, w]) => g.addColorStop(k, w)); x.fillStyle = g; x.fillRect(0, 0, 8, 256);
    const latar = new THREE.CanvasTexture(c); latar.encoding = THREE.sRGBEncoding; sc.background = latar; sc.environment = scene.environment;
    const hemi = new THREE.HemisphereLight(0xeaf0ff, 0x4a5670, 0.7), a = new THREE.DirectionalLight(0xfff2e0, 1.45), b = new THREE.DirectionalLight(0x9fc4ff, 0.6), d = new THREE.DirectionalLight(0xffc890, 1.1);
    a.position.set(3.5, 7, 6); b.position.set(-6, 3, 5); d.position.set(0, 5, -8); sc.add(hemi, a, b, d);
    A = { sc, root: new THREE.Group(), kam: new THREE.PerspectiveCamera(28, 1, 0.05, 120), T: 0, arah: 0, t: 0, yaw: 0.42, pitch: 0.12, putar: 0, guncang: 0, fokus: null, wF: 0, lampu: a };
    sc.add(A.root);
    susun();
    A.target = new THREE.Vector3(0, A.H / 2, 0); A.jauh = 0;
  }
  function pita() {
    const W = window.innerWidth, H = window.innerHeight, pendek = H < 500 && W > H, a = ui.atas.getBoundingClientRect(), b = ui.bawah.getBoundingClientRect();
    return pendek ? { W, H, atas: 0, bawah: H, w: W - (a.width + b.width + 60), geser: (a.width - b.width) / 2 } : { W, H, atas: a.bottom + 6, bawah: b.top - 6, w: W, geser: 0 };
  }
  function ukuran() {
    const p = pita(), k = A.kam; A.pita = p; k.aspect = p.W / p.H;
    k.setViewOffset(p.W, p.H, -p.geser, -((p.atas + p.bawah) / 2 - p.H / 2), p.W, p.H); k.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.W < 900 ? 1.75 : 2)); renderer.setSize(p.W, p.H);
  }
  function kamera(dt) {
    const T = A.T, p = A.pita, h = Math.max(80, p.bawah - p.atas), tan = Math.tan(A.kam.fov * Math.PI / 360), H = A.H;
    const muat = (tinggi, lebar) => Math.max(tinggi / 2 / tan * (p.H / h), lebar / 2 / tan * (p.H / p.w));
    const buka = S01(2.9, 4.6, T), kb = (q) => [q.max.y, Math.max(q.max.x - q.min.x, q.max.z - q.min.z)], u = kb(A.kotakUtuh), v = kb(A.kotakBuka);
    const tinggi = u[0] + (v[0] - u[0]) * buka, lebar = u[1] + (v[1] - u[1]) * buka;
    const tuju = new THREE.Vector3(0, tinggi * 0.49, 0); let jauh = muat(tinggi * 1.10, lebar * 1.04) + lebar * 0.35;
    // dekat ke leher saat kepala masuk atau keluar slot
    const w = A.fokus ? 0 : S01(0.15, 0.85, T) * (1 - S01(2.6, 3.7, T)), L = A.leher;
    if (w > 0) { tuju.lerp(L.di.clone().addScaledVector(L.arah, L.R * 1.9 + (L.arah.z > 0.3 ? 0.5 * A.kepala.jarak * A.kepala.geser : 0)), w); jauh += (muat(L.R * (8 + 3 * S01(2.2, 3.4, T)), L.R * 7) - jauh) * w; }
    A.wF += ((A.fokus ? 1 : 0) - A.wF) * Math.min(1, dt * 5);
    let yawF = 0;
    if (A.fokus) A.fk = A.fokus;
    if (A.fk && A.wF > 0.003) {
      const f = A.fk; let q, s;
      if (f === 'cangkang') { q = new THREE.Vector3(0, 0.75 + A.rig.body.position.y, -0.35); s = 1.75; yawF = Math.PI - 0.5; }
      else { const K = A.konek.find((k) => k.jenis === f && (f === 'kepala' || k.di.x > 0)) || A.konek.find((k) => k.jenis === f); q = K.soket.getWorldPosition(new THREE.Vector3()).addScaledVector(K.arah, K.jarak * K.geser * 0.5); s = K.jarak * K.geser + K.R * (f === 'kepala' ? 7 : 9); yawF = f === 'sayap' ? Math.PI - 0.9 : f === 'lengan' ? -0.1 : 0; }
      tuju.lerp(q, A.wF); jauh += (muat(s, s) - jauh) * A.wF;
    }
    const miring = 1.05 * w * klem((L.arah.z - 0.2) * 3);
    const intip = A.engsel.length && !A.fokus ? S01(3.9, 4.8, T) * (1 - S01(5.5, 6.6, T)) * 2.5 : 0;
    const yaw = A.yaw + A.putar + miring + intip + yawF * A.wF, rendah = !!A.rig.keluar, pitch = A.pitch + (-0.16 + (rendah ? 0.10 : 0.52) * S01(1.7, 2.7, T)) * w + ({ kepala: rendah ? -0.10 : 0.30, sayap: 0.75, kaki: -0.02 }[A.fk] || 0.05) * A.wF;
    const j = dt > 0 ? Math.min(1, dt * 7) : 1; A.target.lerp(tuju, j); A.jauh += (jauh - A.jauh) * (A.jauh ? j : 1);
    const g = TENANG.matches ? 0 : A.guncang * 0.010 * H * Math.sin(A.t * 46);
    A.kam.position.set(A.target.x + Math.sin(yaw) * Math.cos(pitch) * A.jauh, A.target.y + Math.sin(pitch) * A.jauh + g, A.target.z + Math.cos(yaw) * Math.cos(pitch) * A.jauh);
    A.kam.lookAt(A.target.x, A.target.y + g, A.target.z);
    A.lampu.position.set(Math.sin(yaw + 0.6) * 7, 7, Math.cos(yaw + 0.6) * 7);
  }
  function peristiwa(dari, ke) {
    const maju = ke > dari;
    A.kejadian.forEach(([t, K, jenis]) => {
      if (!((maju && dari < t && ke >= t) || (!maju && dari > t && ke <= t))) return;
      if (K) K.kilat = 1;
      const kep = K && K.jenis === 'kepala';
      if (jenis === 'dok' && !maju && kep) A.guncang = 1;
      if (IH.klan) IH.klan.mesin(jenis, jenis === 'klik' ? (kep ? 84 : 91) : maju ? (kep ? 55 : 64) : (kep ? 43 : 57), jenis === 'klik' ? 0.10 : kep ? 0.42 : 0.16);
    });
    if (!maju && dari > 0 && ke <= 0) { A.bangun = 1; if (IH.klan && IH.klan.on) IH.klan.tema(A.rig.cfg.id, { phase: A.rig.phaseIdx }); }
  }
  function ke(T) { const d = A.T; A.T = Math.max(0, Math.min(D, T)); if (A.T !== d) peristiwa(d, A.T); pose(A.T); }
  function maju(dt) {
    A.t += dt;
    if (A.arah) {
      ke(A.T + A.arah * dt * (A.arah < 0 ? 1.12 : 1));
      if ((A.arah > 0 && A.T >= D) || (A.arah < 0 && A.T <= 0)) { A.arah = 0; teks(); }
      ui.geser.value = String(Math.round(A.T / D * 100));
    }
    A.guncang *= Math.exp(-dt * 7); A.bangun = Math.max(0, (A.bangun || 0) - dt * 1.4);
    const b = A.rig.body, pantul = TENANG.matches ? 0 : A.guncang * Math.cos(A.t * 24) * 0.022;
    b.scale.set(1 + pantul * 0.6, 1 - pantul, 1 + pantul * 0.6);
    A.rig.kepala.rotation.z = Math.sin(A.bangun * Math.PI) * 0.07;
    A.konek.forEach((K) => { K.kilat *= Math.exp(-dt * 4.5); K.cahaya.color.copy(K.warna).multiplyScalar(0.45 + 0.35 * (K.buka || 0) + 0.9 * K.kilat + 0.12 * Math.sin(A.t * 3)); });
    if (A.mesin) { A.mesin.roda.forEach((r) => { r.rotation.z += dt * 1.6 * r.userData.arah; }); }
    A.rig.floaters.forEach((q) => { q.mesh.position.y = q.baseY + Math.sin(A.t * q.speed) * q.amp; });
    nyalakanLentera(A.rig, A.t);
    if (!A.seret && !A.fokus && !TENANG.matches && !A.arah) A.putar += dt * 0.10;
    kamera(dt);
  }
  function ambilAlih(clock) {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!S.open) return false;
    try { maju(dt); renderer.render(A.sc, A.kam); }
    catch (e) { console.warn('[IH] bongkar', e); IH.ui.toast('Bongkar pasang berhenti karena kendala gambar.'); close(); }
    return true;
  }

  // =========================================================================
  // TOMBOL DAN TEKS
  // =========================================================================
  function teks() {
    const buka = A.T > D * 0.5;
    ui.isi.textContent = A.fokus ? KATA[A.fokus][1]
      : A.arah > 0 ? 'Penjepit membuka, cincin berputar, lalu tiap part keluar dari slotnya.'
        : A.arah < 0 ? 'Tiap part kembali ke slotnya. Kepala masuk paling akhir.'
          : buka ? 'Semua part terbuka. Pilih satu untuk melihat slotnya dari dekat.' : 'Ketuk Bongkar. Geser gambar untuk memutar robotnya.';
    const mau = A.arah ? A.arah < 0 : buka;
    ui.utama.textContent = mau && !A.arah ? 'Pasang' : A.arah > 0 ? 'Pasang' : A.arah < 0 ? 'Bongkar' : 'Bongkar';
    ui.part.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.j === A.fokus)));
  }
  function utama() {
    A.fokus = null;
    A.arah = A.arah ? -A.arah : A.T > D * 0.5 ? -1 : 1;
    if (A.arah) { A.putar = ((A.putar + Math.PI) % TAU + TAU) % TAU - Math.PI; }
    teks();
  }
  function pilih(j) {
    A.fokus = A.fokus === j ? null : j; if (A.fokus) { A.putar = 0; A.yaw = 0.42; if (A.T < D) A.arah = 1; }
    teks();
  }
  function buatUI() {
    const root = el('div'); root.id = 'ih-bongkar'; root.className = 'ih-adegan bongkar'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Bongkar pasang');
    const atas = el('div', 'atas'), judul = el('h2', '', ''), isi = el('p'); isi.setAttribute('aria-live', 'polite'); atas.append(judul, isi);
    const bawah = el('div', 'bawah kendali'), baris1 = el('div', 'ih-row'), baris2 = el('div', 'ih-row');
    const geser = el('input'); geser.type = 'range'; geser.min = '0'; geser.max = '100'; geser.value = '0'; geser.setAttribute('aria-label', 'Seberapa terbuka');
    geser.addEventListener('input', () => { A.arah = 0; ke(+geser.value / 100 * D); teks(); });
    const tUtama = btn('Bongkar', 'big gold', utama), tutup = btn('Tutup', 'big', () => close());
    baris2.append(tUtama, tutup); bawah.append(baris1, geser, baris2); root.append(atas, bawah); document.body.append(root);
    ui = { root, atas, judul, isi, bawah, geser, utama: tUtama, tutup, baris1, part: [] };
    let p0 = null;
    root.addEventListener('pointerdown', (e) => { if (e.target !== root || !A) return; p0 = [e.clientX, e.clientY]; A.seret = true; try { root.setPointerCapture(e.pointerId); } catch (x) {} });
    root.addEventListener('pointermove', (e) => { if (!p0 || !A) return; A.yaw -= (e.clientX - p0[0]) * 0.010; A.pitch = Math.max(-0.05, Math.min(0.9, A.pitch + (e.clientY - p0[1]) * 0.006)); p0 = [e.clientX, e.clientY]; });
    ['pointerup', 'pointercancel'].forEach((n) => root.addEventListener(n, () => { p0 = null; if (A) A.seret = false; }));
    window.addEventListener('resize', () => { if (S.open) ukuran(); });
  }
  function open() {
    if (S.open) return;
    if (typeof THREE === 'undefined' || !renderer || !scene) { IH.ui.toast('Panggung 3D belum siap.'); return; }
    if (IH.directorActive) { IH.ui.toast('Tutup Mode Sutradara dulu.'); return; }
    const cfg = DOORS[currentDoorIdx];
    if (customGLBModel || cfg.isDuet || cfg.id === 'megababy') { IH.ui.toast('Bongkar pasang tersedia di Pintu 1 sampai 8.'); return; }
    IH.ui.close(); if (IH.imersif) IH.imersif.exit();
    if (IH.score) { IH.score.ensure(); IH.score.stopAll(); }
    if (!ui) buatUI();
    IH.directorActive = true; S.open = true; document.body.classList.add('ih-adegan-on'); ui.root.hidden = false; ui.geser.value = '0';
    ui.judul.textContent = `Bongkar pasang ${cfg.name}`; ui.isi.textContent = 'Menyiapkan part';
    try {
      bangun();
      const ada = ['kepala', 'lengan', 'sayap', 'cangkang', 'kaki'].filter((j) => (j === 'cangkang' ? A.engsel.length : j === 'sayap' && A.engsel.length ? false : A.konek.some((k) => k.jenis === j)));
      ui.baris1.textContent = ''; ui.part = ada.map((j) => { const b = btn(KATA[j][0], 'part', () => pilih(j)); b.dataset.j = j; ui.baris1.append(b); return b; });
      teks(); ukuran(); kamera(0);
    } catch (e) { console.warn('[IH] bongkar', e); IH.ui.toast('Robot ini gagal dibongkar di perangkat ini.'); close(); return; }
    IH.takeover = ambilAlih;
    try { ui.utama.focus({ preventScroll: true }); } catch (e) {}
  }
  function lepas() {
    if (!A) return;
    A.engsel.forEach((e) => e.mesh.rotation.set(0, 0, 0));
    const h = new THREE.Group(); h.add(A.root); disposeHierarchy(h); if (A.sc.background) A.sc.background.dispose(); A.sc.environment = null; A = null;
  }
  function close() {
    if (!S.open) return;
    S.open = false; IH.takeover = null; IH.directorActive = false;
    if (IH.klan) IH.klan.stop();
    try { lepas(); } catch (e) { A = null; }
    ui.root.hidden = true; document.body.classList.remove('ih-adegan-on');
    camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix();
    updateAdaptivePixelRatio(); renderer.setSize(window.innerWidth, window.innerHeight);
    try { adjustCameraForMode(); refitStageNow(); } catch (e) {}
    if (IH.score) IH.score.resume();
    IH.focusBack('btn-alat');
  }
  const sebelum = IH.blockKeys;
  IH.blockKeys = (e) => {
    if (!S.open) return sebelum ? sebelum(e) : false;
    if (e.ctrlKey || e.metaKey || e.altKey) return true;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target !== ui.geser) { e.preventDefault(); A.yaw += e.key === 'ArrowLeft' ? -0.2 : 0.2; }
    return true;
  };
  window.addEventListener('hashchange', () => { if (S.open) close(); });
  IH.ui.register({ id: 'bongkar', label: 'Bongkar pasang', title: 'Buka engsel dan slotnya', action: () => open() });
  IH.bongkar = { open, close, utama, pilih, ke: (T) => { A.arah = 0; ke(T); }, D, get aktif() { return S.open; }, get adegan() { return A; } };
})();
