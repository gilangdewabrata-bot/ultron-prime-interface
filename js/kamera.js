// =========================================================================
// KAMERA (v13.10.0): satu rig kamera untuk film dan semua balai. Bidikan ditulis seperti catatan juru kamera, bukan titik letak kamera.
//   Bidikan = { at: [x, y, z], hw, hh, yaw, pitch, mm, roll }
//     at      : pusat gambar di dunia           hw, hh  : setengah lebar dan tinggi dunia yang harus muat
//     yaw     : mengitari dari kiri atau kanan   pitch   : dari atas (+) atau dari bawah (-)
//     mm      : panjang lensa. 24 = lebar dan dekat, 37 = biasa, 70 = jauh dan rata. Mengganti mm saja memberi efek dolly zoom
//     roll    : miring
//   IH.kamera.main(K, t)        jalur kunci [[waktu, bidikan, laju], ...]. Angka yang tidak ditulis ikut kunci sebelumnya
//   IH.kamera.rig(c, t, jenis)  gerak halus khas alatnya: tangan, bahu, dolly, kran, diam
//   IH.kamera.hitung(c, aspek)  -> { dari, tuju, fov, roll, jarak }
//   IH.kamera.pasang(kamera, h) memasang hasilnya ke kamera three.js
// Semuanya fungsi murni dari waktu, jadi film dan rekaman selalu sama.
// =========================================================================
(function (G) {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min, klem = (x, a, b) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  // laju: rasa berangkat dan mendaratnya kamera
  const LAJU = {
    lurus: (k) => k,
    halus: (k) => k * k * (3 - 2 * k),
    lembut: (k) => k * k * k * (k * (k * 6 - 15) + 10),
    berat: (k) => (k < 0.5 ? 8 * k * k * k * k : 1 - Math.pow(-2 * k + 2, 4) / 2),
    datang: (k) => 1 - Math.pow(1 - k, 3),                    // berangkat cepat, mendarat pelan
    pergi: (k) => k * k * k,
    sentak: (k) => { const q = 1 - Math.pow(1 - min(1, k * 1.25), 4); return q + 0.06 * sin(min(1, k) * PI) * (1 - k); },   // crash zoom dengan lewat sedikit
    kran: (k) => { const q = k * k * (3 - 2 * k); return lerp(q, k * k * k * (k * (k * 6 - 15) + 10), 0.5); }
  };
  const ANGKA = ['hw', 'hh', 'yaw', 'pitch', 'mm', 'roll', 'lunak', 'mulai', 'panjang'], BAWAAN = { hw: 1, hh: 1, yaw: 0, pitch: 0, mm: 37, roll: 0, lunak: 1, mulai: 0.9, panjang: 0 };
  const isi = (K) => { if (K.rapi) return K; let a = Object.assign({ at: [0, 1, 0] }, BAWAAN); K.forEach((q) => { a = q[3] = Object.assign({}, a, q[1]); }); Object.defineProperty(K, 'rapi', { value: true }); return K; };
  function main(K, t) {
    isi(K); let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++;
    const a = K[i][3], b = K[i + 1] && K[i + 1][3]; if (!b || t <= K[i][0]) return Object.assign({}, a, { at: a.at.slice() });
    const k = (LAJU[K[i + 1][2]] || LAJU.lembut)(klem((t - K[i][0]) / (K[i + 1][0] - K[i][0]), 0, 1)), o = {}; for (const n of ANGKA) o[n] = lerp(a[n], b[n], k);
    // ukuran bingkai diperbesar dan diperkecil secara perkalian, supaya lajunya terasa rata di layar
    o.hw = a.hw * Math.pow(b.hw / a.hw, k); o.hh = a.hh * Math.pow(b.hh / a.hh, k); o.at = a.at.map((v, j) => lerp(v, b.at[j], k)); return o;
  }
  const campur = (a, b, k) => { const o = {}; for (const n of ANGKA) o[n] = lerp(a[n], b[n], k); o.at = a.at.map((v, j) => lerp(v, b.at[j], k)); return o; };

  // getaran alat: jumlah gelombang yang tidak pernah berulang bersamaan. Besarnya mengikuti ukuran bingkai, jadi terasa sama di bidikan dekat dan jauh
  const RIG = { diam: [0, 1], dolly: [0.0035, 0.55], kran: [0.0045, 0.4], bahu: [0.0085, 0.9], tangan: [0.015, 1.15] };
  const goyang = (t, s) => 0.5 * sin(t * 1.13 + s) + 0.3 * sin(t * 2.37 + s * 2.1) + 0.2 * sin(t * 4.91 + s * 3.7);
  function rig(c, t, jenis = 'dolly', kuat = 1) { const [b, f] = RIG[jenis] || RIG.dolly, a = b * kuat * c.hh; if (!a) return c; c.at[0] += a * goyang(t * f, 1); c.at[1] += a * 0.8 * goyang(t * f, 5); c.yaw += b * kuat * 0.9 * goyang(t * f, 9); c.pitch += b * kuat * 0.6 * goyang(t * f, 13); c.roll += b * kuat * 0.5 * goyang(t * f, 17); return c; }
  // guncangan sesaat: [waktu, kuat, lama]
  function guncang(c, t, D) { D.forEach(([dari, kuat, lama = 0.45]) => { const a = t - dari; if (a <= 0 || a >= lama) return; const d = kuat * Math.pow(1 - a / lama, 2); c.at[0] += sin(a * 46) * d; c.at[1] += sin(a * 37 + 1) * d * 0.8; c.roll += sin(a * 31) * d * 0.35; }); return c; }

  const fovDari = (mm) => 2 * Math.atan(12 / mm);
  function hitung(c, aspek) {
    const fov = fovDari(c.mm), tan = Math.tan(fov / 2), jarak = max(c.hw / (tan * aspek), c.hh / tan), cp = cos(c.pitch), dari = [c.at[0] + sin(c.yaw) * cp * jarak, max(c.lantai === undefined ? 0.06 : c.lantai, c.at[1] + sin(c.pitch) * jarak), c.at[2] + cos(c.yaw) * cp * jarak];
    return { dari, tuju: c.at, fov: fov * 180 / PI, roll: c.roll, jarak };
  }
  function pasang(kam, h, aspek) { kam.fov = h.fov; if (aspek) kam.aspect = aspek; kam.position.set(...h.dari); kam.up.set(0, 1, 0); kam.lookAt(...h.tuju); if (h.roll) kam.rotateZ(h.roll); kam.updateProjectionMatrix(); kam.updateMatrixWorld(); }

  const api = { LAJU, RIG, main, campur, rig, guncang, hitung, pasang, goyang };
  G.KAMERA = api; if (G.IH || typeof G.IH === 'object') G.IH.kamera = api; else { G.IH = G.IH || {}; G.IH.kamera = api; }
})(window);
