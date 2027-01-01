// =========================================================================
// TRANSISI (v13.10.0): peralihan antaradegan yang lahir dari dunia ceritanya sendiri: es krim meleleh, diafragma tembaga, sarang lebah, sayap kumbang, bunga es, dan mur.
//   IH.transisi.gambar(g, W, H, jalur, t, lama)
//     jalur : [[waktu potong, nama], ...]      lama(c) : kanvas bingkai terakhir sebelum potongan c (dipanggil hanya kalau perlu)
//   Dipanggil setelah gambar adegan disalin ke g dan sebelum teks. Setiap bingkai hanya bergantung pada t dan gambarnya, jadi rekaman selalu sama.
//   Tambah gerak baru: JENIS.nama = { dari: detik sebelum potongan, sampai: detik sesudahnya, lukis(g, W, H, k, a) }. k negatif sebelum potongan (-1..0), positif sesudahnya (0..1)
// =========================================================================
(function (G) {
  'use strict';
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min, klem = (x) => max(0, min(1, x)), lerp = (a, b, k) => a + (b - a) * k, halus = (k) => { k = klem(k); return k * k * (3 - 2 * k); }, keluar = (k, n = 3) => 1 - Math.pow(1 - klem(k), n), masuk = (k, n = 3) => Math.pow(klem(k), n), acak = (i) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let tampung = null; const salin = (g, W, H) => { if (!tampung) tampung = document.createElement('canvas'); if (tampung.width !== W || tampung.height !== H) { tampung.width = W; tampung.height = H; } const q = tampung.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(g.canvas, 0, 0, W, H, 0, 0, W, H); q.globalCompositeOperation = 'source-over'; return tampung; };
  const heks = (g, x, y, r, a = 0, sx = 1) => { for (let i = 0; i < 6; i++) { const q = a + i * PI / 3; g[i ? 'lineTo' : 'moveTo'](x + cos(q) * r * sx, y + sin(q) * r); } g.closePath(); };

  const JENIS = {
    // adegan lama melorot seperti es krim, tepinya berlapis krim melon
    leleh: { dari: 0, sampai: 0.95, perlu: true, lukis(g, W, H, k, a) {
      const n = 11, M = min(W, H), Y = (x) => { const u = x / W * n, i = Math.floor(u), f = halus(u - i), v = (j) => { const r = acak(j + 3), tunda = r * 0.3; return lerp(-0.16, 1.28, masuk((k - tunda) / (1 - 0.3), 1.7)) * H; }; return lerp(v(i), v(i + 1), f) + sin(x / W * 17 + k * 5) * M * 0.012; };
      const tepi = (d) => { g.beginPath(); g.moveTo(0, H + 9); for (let x = 0; x <= W; x += W / 66) g.lineTo(x, Y(x) + d); g.lineTo(W, H + 9); g.closePath(); }, lama = a.lama();
      const tb = M * 0.085 * (1 - 0.35 * k); g.save(); tepi(-tb); const cat = g.createLinearGradient(0, 0, 0, H); cat.addColorStop(0, '#d8f2a0'); cat.addColorStop(1, '#a5d76a'); g.fillStyle = cat; g.shadowColor = 'rgba(40,60,10,0.45)'; g.shadowBlur = M * 0.03; g.shadowOffsetY = -M * 0.008; g.fill(); g.restore();
      g.save(); tepi(0); g.clip(); g.drawImage(lama, 0, masuk(k, 2) * H * 0.16, W, H * (1 + 0.16 * k)); g.restore();
      // kilap krim di sepanjang tepi, lalu tetes yang mendahului
      g.save(); g.lineWidth = tb * 0.16; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); for (let x = 0; x <= W; x += W / 66) g[x ? 'lineTo' : 'moveTo'](x, Y(x) - tb * 0.68); g.stroke(); g.fillStyle = '#b4e07a';
      for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * W, y = Y(x) + M * (0.02 + 0.10 * acak(i + 20)) * (0.4 + k), r = M * (0.012 + 0.013 * acak(i + 40)); if (y < H + r) { g.beginPath(); g.ellipse(x, y, r, r * 1.35, 0, 0, PI * 2); g.fill(); } } g.restore();
    } },
    // kamera menyapu cepat ke samping, kedua adegan tersambung dalam satu sapuan
    cambuk: { dari: 0.12, sampai: 0.34, perlu: true, lukis(g, W, H, k, a) {
      const kini = salin(g, W, H); let x, cepat; if (k < 0) { const q = masuk(1 + k, 2.4); x = -W * 0.30 * q; cepat = q; } else { const q = keluar(k, 3.2); x = lerp(W * 0.70, 0, q); cepat = Math.pow(1 - k, 2.2); }
      const n = 14, geser = W * 0.16 * cepat, lama = k < 0 ? null : a.lama(); g.save();
      for (let i = 0; i < n; i++) { g.globalAlpha = 1 / (i + 1); const d = (i / (n - 1) - 0.5) * geser; if (k < 0) { g.drawImage(kini, x + d, 0, W, H); g.save(); g.translate(x + d + W * 2, 0); g.scale(-1, 1); g.drawImage(kini, 0, 0, W, H); g.restore(); } else { g.drawImage(lama, x + d - W, 0, W, H); g.drawImage(kini, x + d, 0, W, H); if (x + d < 0) { g.save(); g.translate(x + d + W * 2, 0); g.scale(-1, 1); g.drawImage(kini, 0, 0, W, H); g.restore(); } } }
      g.restore();
    } },
    // diafragma dua belas bilah tembaga, seperti lensa mesin
    bilah: { dari: 0.26, sampai: 0.42, lukis(g, W, H, k) {
      const n = 12, R = Math.hypot(W, H) * 0.54, buka = k < 0 ? 1 - masuk(1 + k, 1.6) : keluar(k, 2.4) * (1 - Math.pow(1 - klem(k * 6), 2)), r = R * buka * 1.04, putar = (1 - buka) * 1.15 + 0.2; g.save(); g.translate(W / 2, H * 0.44);
      for (let i = 0; i <= n; i++) { const a = i / n * PI * 2 + putar; g.save(); g.rotate(a); if (i === n) { g.beginPath(); g.rect(-R * 3, -R * 3, R * 6, R * 3); g.clip(); }   /* bilah pertama diulang separuh, supaya bilah terakhir masuk ke bawahnya */ g.beginPath(); g.moveTo(r, -r * 0.27 - 1); g.lineTo(r * 1.0, R * 1.5); g.lineTo(R * 2.4, R * 1.5); g.lineTo(R * 2.4, -R * 0.75); g.lineTo(r * 1.02 + R * 0.06, -R * 0.75); g.closePath(); const c = g.createLinearGradient(r, 0, r + R * 0.75, R * 0.35); c.addColorStop(0, i % 2 ? '#e39a5c' : '#d18548'); c.addColorStop(0.12, '#b56a36'); c.addColorStop(1, '#5b2f1c'); g.fillStyle = c; g.shadowColor = 'rgba(20,6,2,0.55)'; g.shadowBlur = R * 0.03; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = max(1, R * 0.006); g.strokeStyle = 'rgba(255,226,190,0.55)'; g.stroke(); g.fillStyle = '#f0c27e'; g.beginPath(); g.arc(r + R * 0.16, R * 0.10, R * 0.016, 0, PI * 2); g.fill(); g.restore(); }
      g.restore();
    } },
    // ubin sarang lebah yang berbalik satu per satu dari tengah
    sarang: { dari: 0, sampai: 0.9, perlu: true, lukis(g, W, H, k, a) {
      const kini = salin(g, W, H), lama = a.lama(), R = max(W, H) / 11, dx = R * Math.sqrt(3), dy = R * 1.5, D = Math.hypot(W, H) * 0.5; { const m = g.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, D * 1.1); m.addColorStop(0, '#f2b431'); m.addColorStop(1, '#a85a10'); g.fillStyle = m; } g.fillRect(0, 0, W, H);
      for (let j = -1; j * dy < H + R * 2; j++) for (let i = -1; i * dx < W + dx * 2; i++) {
        const x = (i + (j & 1 ? 0.5 : 0)) * dx, y = j * dy, d = Math.hypot(x - W / 2, y - H * 0.45) / D, f = klem((k - d * 0.5 - acak(i * 7 + j * 13) * 0.06) / 0.40), s = cos(halus(f) * PI), baru = s < 0, l = max(0.02, Math.abs(s)), naik = sin(f * PI);
        g.save(); g.translate(x, y - naik * R * 0.16); g.scale(l * (1 + naik * 0.06), 1 + naik * 0.06); g.beginPath(); heks(g, 0, 0, R * (1.012 - naik * 0.07), PI / 6); g.clip(); g.drawImage(baru ? kini : lama, -x, -y, W, H); if (naik > 0.01) { g.fillStyle = baru ? `rgba(255,214,110,${(0.45 * naik).toFixed(3)})` : `rgba(30,14,4,${(0.5 * naik).toFixed(3)})`; g.fillRect(-R * 1.2, -R * 1.2, R * 2.4, R * 2.4); } g.restore();
        if (naik > 0.02) { g.save(); g.translate(x, y - naik * R * 0.16); g.scale(l, 1); g.beginPath(); heks(g, 0, 0, R * 0.95, PI / 6); g.lineWidth = R * 0.05; g.strokeStyle = `rgba(255,200,80,${(0.85 * naik).toFixed(3)})`; g.stroke(); g.restore(); }
      }
    } },
    // dua tempurung kumbang menutup seperti tirai, lalu membuka
    tempurung: { dari: 0.30, sampai: 0.46, lukis(g, W, H, k) {
      const tutup = k < 0 ? keluar(1 + k, 2.6) : 1 - halus(klem((k - 0.10) / 0.90)); g.save();
      [-1, 1].forEach((s) => {
        g.save(); g.translate(W / 2 + s * W * 0.62 * (1 - tutup), H * 0.5 - H * 0.10 * (1 - tutup)); g.rotate(s * 0.30 * (1 - tutup)); g.scale(s, 1); const L = W * 0.66, T = H * 0.66;
        g.beginPath(); g.moveTo(-1, -T); g.lineTo(-1, T); g.bezierCurveTo(L * 0.7, T * 1.0, L * 1.15, T * 0.55, L * 1.12, -T * 0.1); g.bezierCurveTo(L * 1.1, -T * 0.85, L * 0.6, -T * 1.05, -1, -T); g.closePath(); const c = g.createRadialGradient(L * 0.34, -T * 0.42, T * 0.05, L * 0.45, 0, T * 1.15); c.addColorStop(0, '#6fb4ff'); c.addColorStop(0.16, '#2f6fd0'); c.addColorStop(0.6, '#173a86'); c.addColorStop(1, '#0b1a44'); g.fillStyle = c; g.shadowColor = 'rgba(4,8,24,0.6)'; g.shadowBlur = W * 0.05; g.fill(); g.shadowColor = 'transparent'; g.clip();
        g.lineWidth = W * 0.007; g.strokeStyle = 'rgba(160,205,255,0.30)'; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(L * 0.02 * i, -T); g.bezierCurveTo(L * 0.30 * i * 0.72, -T * 0.4, L * 0.30 * i * 0.72, T * 0.4, L * 0.02 * i, T); g.stroke(); }
        g.fillStyle = 'rgba(216,146,82,0.9)'; [[0.36, -0.30, 0.062], [0.56, 0.16, 0.05], [0.28, 0.44, 0.045]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(L * x, T * y, W * r, W * r * 1.25, 0.2, 0, PI * 2); g.fill(); });
        const q = g.createLinearGradient(0, 0, W * 0.03, 0); q.addColorStop(0, '#f0b878'); q.addColorStop(0.5, '#a85f30'); q.addColorStop(1, 'rgba(60,24,10,0)'); g.fillStyle = q; g.fillRect(-1, -T, W * 0.03, T * 2); g.restore();
      }); g.restore();
    } },
    // bunga es menjalar dari tepi, lalu pecah menjadi kepingan
    es: { dari: 0.34, sampai: 0.62, perlu: true, lukis(g, W, H, k, a) {
      const bunga = (q, kuat) => { q.save(); const M = max(W, H); const v = q.createRadialGradient(W / 2, H * 0.45, M * lerp(0.62, 0.02, kuat), W / 2, H * 0.45, M * lerp(0.95, 0.60, kuat)); v.addColorStop(0, 'rgba(206,240,255,0)'); v.addColorStop(1, `rgba(222,246,255,${(0.92 * klem(kuat * 1.6)).toFixed(3)})`); q.fillStyle = v; q.fillRect(0, 0, W, H); q.lineCap = 'round'; q.strokeStyle = 'rgba(255,255,255,0.55)';
        for (let i = 0; i < 20; i++) { const e = i / 20 * 4, s = Math.floor(e), f = e - s, x = s === 0 ? f * W : s === 1 ? W : s === 2 ? (1 - f) * W : 0, y = s === 0 ? 0 : s === 1 ? f * H : s === 2 ? H : (1 - f) * H, ke = Math.atan2(H * 0.45 - y, W / 2 - x) + (acak(i) - 0.5) * 0.9, L = M * (0.14 + 0.22 * acak(i + 9)) * kuat; if (L < 2) continue;
          q.lineWidth = max(1, M * 0.0035); q.beginPath(); q.moveTo(x, y); q.lineTo(x + cos(ke) * L, y + sin(ke) * L); q.stroke(); q.lineWidth = max(1, M * 0.002); for (let j = 1; j < 7; j++) { const d = j / 7, px = x + cos(ke) * L * d, py = y + sin(ke) * L * d, l = L * 0.34 * (1 - d); [-1, 1].forEach((m) => { q.beginPath(); q.moveTo(px, py); q.lineTo(px + cos(ke + m * 1.04) * l, py + sin(ke + m * 1.04) * l); q.stroke(); }); } } q.restore(); };
      if (k < 0) { bunga(g, halus(1 + k)); return; }
      const lama = a.lama(), nx = W > H ? 8 : 5, ny = W > H ? 5 : 8, P = (i, j) => [(i + (i > 0 && i < nx ? (acak(i * 5 + j * 11) - 0.5) * 0.62 : 0)) * W / nx, (j + (j > 0 && j < ny ? (acak(i * 13 + j * 3 + 2) - 0.5) * 0.62 : 0)) * H / ny];
      if (!a.es || a.es.dari !== lama) { const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'); q.drawImage(lama, 0, 0, W, H); bunga(q, 1); a.es = { c, dari: lama }; }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (let m = 0; m < 2; m++) { const id = (j * nx + i) * 2 + m, S = m ? [P(i, j), P(i + 1, j), P(i + 1, j + 1)] : [P(i, j), P(i + 1, j + 1), P(i, j + 1)], cx = (S[0][0] + S[1][0] + S[2][0]) / 3, cy = (S[0][1] + S[1][1] + S[2][1]) / 3, d = Math.hypot(cx - W / 2, cy - H * 0.45) / Math.hypot(W, H), f = klem((k - d * 0.35) / 0.62); if (f >= 1) continue; const e = masuk(f, 1.6), s = 1 - 0.7 * e;
        g.save(); g.globalAlpha = 1 - Math.pow(f, 3); g.translate(cx + (cx - W / 2) * 0.5 * e, cy + (cy - H * 0.45) * 0.35 * e + H * 0.5 * e * f); g.rotate((acak(id) - 0.5) * 2.4 * e); g.scale(s, s * (1 - 0.5 * e * acak(id + 4))); g.beginPath(); S.forEach(([x, y], q) => g[q ? 'lineTo' : 'moveTo'](x - cx, y - cy)); g.closePath(); g.save(); g.clip(); g.drawImage(a.es.c, -cx, -cy); g.restore(); if (f > 0.01) { g.lineWidth = max(1, W * 0.003); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.stroke(); } g.restore(); }
    } },
    // lubang mur segi enam berputar membesar
    mur: { dari: 0, sampai: 0.72, perlu: true, lukis(g, W, H, k, a) {
      const kini = salin(g, W, H), R = Math.hypot(W, H) * 0.62, q = k < 0.24 ? 0.16 * keluar(k / 0.24, 2.4) : lerp(0.16, 1.1, masuk((k - 0.24) / 0.76, 2.2)), r = R * q, t = M(W, H), b = (1 - q) * 2.6 + 0.12, cx = W * 0.5, cy = H * 0.46, tb = t * 0.11 + r * 0.16; g.drawImage(a.lama(), 0, 0, W, H); g.save(); g.fillStyle = `rgba(16,8,4,${(0.35 * klem(k * 5)).toFixed(3)})`; g.fillRect(0, 0, W, H);
      g.beginPath(); heks(g, cx, cy, r, b); g.save(); g.clip(); g.drawImage(kini, 0, 0, W, H); g.restore();
      const s = g.createLinearGradient(cx - r - tb, cy - r - tb, cx + r + tb, cy + r + tb); s.addColorStop(0, '#ffdca4'); s.addColorStop(0.3, '#f0a040'); s.addColorStop(0.55, '#b9671d'); s.addColorStop(0.8, '#f3b25a'); s.addColorStop(1, '#8a4512'); g.beginPath(); heks(g, cx, cy, r + tb, b + 0.0); heks(g, cx, cy, r, b); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = t * 0.05; g.fillStyle = s; g.fill('evenodd'); g.shadowColor = 'transparent'; g.lineWidth = max(1, tb * 0.07); g.strokeStyle = 'rgba(255,240,210,0.8)'; g.beginPath(); heks(g, cx, cy, r + tb * 0.16, b); g.stroke(); g.strokeStyle = 'rgba(90,40,8,0.55)'; g.beginPath(); heks(g, cx, cy, r + tb * 0.82, b); g.stroke(); g.restore();
    } }
  };
  function M(W, H) { return min(W, H); }

  const ingat = {};
  function gambar(g, W, H, jalur, t, lama) {
    for (const [c, nama] of jalur) { const J = JENIS[nama]; if (!J) continue; const d = t - c; if (d < -J.dari || d >= J.sampai) continue; const k = d < 0 ? d / J.dari : d / J.sampai; g.save(); ingat.lama = () => lama(c); J.lukis(g, W, H, k, ingat); g.restore(); return nama; }
    return '';
  }
  // potongan yang akan memerlukan bingkai lama, untuk disiapkan lebih dulu
  const perlu = (jalur, t) => { for (const [c, nama] of jalur) { const J = JENIS[nama]; if (J && J.perlu && t >= c && t < c + J.sampai) return c; } return null; };
  const api = { JENIS, gambar, perlu, buang() { tampung = null; delete ingat.es; } };
  G.IH = G.IH || {}; G.IH.transisi = api;
})(window);
