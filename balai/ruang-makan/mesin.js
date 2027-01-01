/* Mesin Ruang Makan (v13.6.0): mangkuk yang bisa disajikan. Dudukan baterai dan napas kulkas ada di aset.js, supaya katalog dan ruangannya selalu sama.
   Bentuk dasar dan letak bendanya tetap mengikuti KANON-BENTUK.md. Semua gerak dihitung dari satu angka, jadi bisa diputar maju dan mundur.
   MESIN_MAKAN(alat, A) -> { mangkuk(rak), sajikan(i, ya), sajian, tiap(dt, t) } */
window.MESIN_MAKAN = function (alat, A) {
  const { T, PI, TAU, lp, ss, cl, L, taruh, bagian } = alat, { X } = A, S01 = (a, b, t) => ss(cl((t - a) / (b - a)));
  let lihat = 0;
  /* ---------- sajikan: tiap mangkuk terbang ke daun meja berwarna klannya ---------- */
  const DAUN = [1, 2, 3, 5, 6, 7, 9, 10], terpakai = { 1: 1, 7: 1, 10: 1 }, sajian = Array(8).fill(0), tuju = Array(8).fill(0), M = []; let rak = null;
  const mangkuk = q => { rak = q; q.children.filter(c => c.isGroup).slice(0, 8).forEach((c, i) => { c.userData.k = 'rak'; c.userData.gerak = 1; const e = bagian(c, 'rak'); taruh(new T.SphereGeometry(.13, 20, 12), [X.melon, X.jingga, X.merahMuda, X.melon, X.melonTua, X.merahMuda, X.melon, X.porselen][i], e, 0, .155, 0); e.visible = false; M.push({ c, e, p: c.position.clone() }); }); };
  const a = new T.Vector3(), b = new T.Vector3(); const letak = () => { M.forEach((m, i) => { const f = sajian[i], [x, y, z, s] = L.dMeja.daun[DAUN[i]], geser = terpakai[DAUN[i]] ? .24 : 0; b.set(2.1 + x + Math.sin(s + .9) * geser, y, -.75 + z + Math.cos(s + .9) * geser + L.meja.position.z - L.rak.position.z); b.sub(rak.position).divideScalar(rak.scale.x); const t = ss(f); a.lerpVectors(m.p, b, t); a.y += Math.sin(PI * t) * (.55 + .05 * i); a.z += Math.sin(PI * t) * .9; m.c.position.copy(a); m.c.rotation.set(0, t * TAU, Math.sin(PI * t) * .22); const isi = S01(.55, .95, f); m.e.visible = isi > .01; m.e.scale.setScalar(Math.max(.01, isi)); }); };
  return { mangkuk, sajian: tuju, sajikan(i, ya) { tuju[i] = ya ? 1 : 0; },
    tiap(dt, t) { L.dKulkas.mesin.tiap(t); let ubah = false; { const K = window.SIKAP_RAK, k = tuju.some(Boolean) ? 1 : 0; lihat += (k - lihat) * (1 - Math.exp(-dt * 3.2)); if (K) for (const q of ['az', 'el', 'l', 't', 'tx', 'ty', 'tz']) K[0][q] = lp(K[1][q], K[2][q], lihat); } sajian.forEach((f, i) => { if (f === tuju[i]) return; const d = tuju[i] - f; sajian[i] = f + Math.sign(d) * Math.min(Math.abs(d), dt * .8); ubah = true; }); if (ubah || !this._m || L.meja.position.z !== this._m.z) { letak(); this._m = { z: L.meja.position.z }; } return ubah; } };
};
