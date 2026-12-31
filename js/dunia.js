// Fase 4: peta Dunia D 1/6 pada sel {5,3,3} dan audit Pintu 5 dan 6. Matematika murni, tanpa Three.js.
(() => {
  const P = (1 + Math.sqrt(5)) / 2, EDGE = 3 - Math.sqrt(5);
  let cell = null;

  // 600 simpul dan 1200 rusuk politop {5,3,3}, plus satu sel dodekahedron yang 12 mukanya menjadi 12 Pintu
  function sel() {
    if (cell) return cell;
    const seen = new Map(), add = (v) => { const k = v.map((x) => Math.round(x * 1e4) + 0).join(); if (!seen.has(k)) seen.set(k, v.slice()); };
    const perms = [], swap = (a, n, even) => { if (n === 4) { perms.push([a.slice(), even]); return; } for (let i = n; i < 4; i++) { [a[n], a[i]] = [a[i], a[n]]; swap(a, n + 1, i === n ? even : !even); [a[n], a[i]] = [a[i], a[n]]; } };
    swap([0, 1, 2, 3], 0, true);
    const make = (base, evenOnly) => perms.forEach(([p, even]) => {
      if (evenOnly && !even) return;
      for (let s = 0; s < 16; s++) { const v = [0, 0, 0, 0]; p.forEach((to, i) => { v[to] = base[i] * (s >> i & 1 ? -1 : 1); }); add(v); }
    });
    const a = 1 / P, b = 1 / (P * P), c = P * P, r5 = Math.sqrt(5);
    make([0, 0, 2, 2]); make([1, 1, 1, r5]); make([b, P, P, P]); make([a, a, a, c]);
    make([0, b, 1, c], true); make([0, a, P, r5], true); make([a, 1, P, 2], true);
    const vert = [...seen.values()].sort((x, y) => y[3] - x[3]), edges = [];
    for (let i = 0; i < vert.length; i++) for (let j = i + 1; j < vert.length; j++) {
      let d = 0; for (let k = 0; k < 4; k++) d += (vert[i][k] - vert[j][k]) ** 2;
      if (Math.abs(d - EDGE * EDGE) < 1e-3) edges.push([i, j]);
    }
    edges.sort((x, y) => (vert[y[0]][3] + vert[y[1]][3]) - (vert[x[0]][3] + vert[x[1]][3]));
    // Sel terdekat: 20 simpul dengan w terbesar. Arah muka = simpul ikosahedron.
    const top = vert.slice(0, 20).map((v, i) => ({ i, v })), dot = (m, n) => m[0] * n[0] + m[1] * n[1] + m[2] * n[2], dirs = [];
    [[0, 1, P], [0, P, 1]].forEach((q) => [0, 1, 2].forEach((r) => [1, -1].forEach((s) => [1, -1].forEach((t) => {
      const n = [0, 0, 0]; n[r] = 0; n[(r + 1) % 3] = q[1] * s; n[(r + 2) % 3] = q[2] * t;
      const l = Math.hypot(...n), u = n.map((x) => x / l), max = Math.max(...top.map((o) => dot(o.v, u)));
      const on = top.filter((o) => max - dot(o.v, u) < 1e-3); if (on.length === 5) dirs.push({ n: u, on: on.map((o) => o.i) });
    }))));
    // Poros D1 = muka Pintu 1 dan lawannya Pintu 2. Pintu ganjil mengelilingi Pintu 1, lawannya selalu pintu genap berikutnya.
    const north = dirs.reduce((m, d) => (d.n[1] > m.n[1] ? d : m)), opp = (d) => dirs.find((x) => dot(x.n, d.n) < -0.99);
    const e1 = [1, 0, 0].map((x, k) => x - north.n[0] * north.n[k]), l1 = Math.hypot(...e1), u1 = e1.map((x) => x / l1);
    const u2 = [north.n[1] * u1[2] - north.n[2] * u1[1], north.n[2] * u1[0] - north.n[0] * u1[2], north.n[0] * u1[1] - north.n[1] * u1[0]];
    const ring = dirs.filter((d) => dot(d.n, north.n) > 0.1 && d !== north).sort((x, y) => Math.atan2(dot(x.n, u2), dot(x.n, u1)) - Math.atan2(dot(y.n, u2), dot(y.n, u1)));
    const order = [north, opp(north), ...ring.flatMap((d) => [d, opp(d)])];
    const faces = order.map((d, k) => {
      const c0 = d.on.reduce((m, i) => m.map((x, q) => x + vert[i][q] / 5), [0, 0, 0]), ax = vert[d.on[0]].slice(0, 3).map((x, q) => x - c0[q]);
      const ay = [d.n[1] * ax[2] - d.n[2] * ax[1], d.n[2] * ax[0] - d.n[0] * ax[2], d.n[0] * ax[1] - d.n[1] * ax[0]];
      const ang = (i) => { const w = vert[i].slice(0, 3).map((x, q) => x - c0[q]); return Math.atan2(dot(w, ay), dot(w, ax)); };
      return { door: k + 1, n: d.n, loop: d.on.slice().sort((x, y) => ang(x) - ang(y)) };
    });
    faces.forEach((f) => {
      f.opposite = faces.find((g) => dot(f.n, g.n) < -0.99).door;
      f.neighbors = faces.filter((g) => g !== f && f.loop.filter((i) => g.loop.includes(i)).length === 2).map((g) => g.door);
    });
    // H-HEX di pusat muka Pintu 1 dan 2, R-RAIL = rusuk terpendek yang menyambung keduanya
    const near = edges.filter((e) => e[0] < 20 && e[1] < 20), back = new Map(faces[0].loop.map((i) => [i, -1])), queue = [...faces[0].loop];
    let end = -1;
    while (queue.length) { const i = queue.shift(); if (faces[1].loop.includes(i)) { end = i; break; } near.forEach((e) => { const j = e[0] === i ? e[1] : e[1] === i ? e[0] : -1; if (j >= 0 && !back.has(j)) { back.set(j, i); queue.push(j); } }); }
    const rail = []; for (let i = end; i >= 0; i = back.get(i)) rail.unshift(i);
    const hex = [0, 1].map((k) => {
      const mid = faces[k].loop.reduce((m, i) => m.map((x, q) => x + vert[i][q] / 5), [0, 0, 0, 0]), a0 = vert[faces[k].loop[0]].map((x, q) => x - mid[q]), n = faces[k].n;
      const l0 = Math.hypot(a0[0], a0[1], a0[2]), ax = a0.slice(0, 3).map((x) => x / l0), ay = [n[1] * ax[2] - n[2] * ax[1], n[2] * ax[0] - n[0] * ax[2], n[0] * ax[1] - n[1] * ax[0]];
      return { door: k + 1, mid, ring: Array.from({ length: 6 }, (_, q) => { const t = q * Math.PI / 3; return [0, 1, 2].map((x) => mid[x] + (ax[x] * Math.cos(t) + ay[x] * Math.sin(t)) * l0 * 0.42).concat(mid[3]); }) };
    });
    // Peta datar: Pintu 1 di tengah, Pintu 2 menjadi bidang luar
    const flat = faces.map((f) => f.loop.map((i) => { const v = vert[i], up = dot(v, north.n), l = Math.hypot(v[0], v[1], v[2]), w = 1 / (1.22 + up / l); return [dot(v, u1) / l * w, -dot(v, u2) / l * w]; }));
    cell = { vert, edges, faces, rail, hex, flat };
    return cell;
  }

  // Peta jalan Fase Dunia, dikunci 29 November 2026
  const WORLDS = [
    { id: 'D1', doors: [1, 2], name: 'Menara Inti dan Taman Penyembuh', done: true }, { id: 'D2', doors: [3, 4], name: 'Benteng Bengkel dan Panggung Gema' },
    { id: 'D3', doors: [5, 6], name: 'Perpustakaan Tersembunyi dan Observatorium Antariksa' }, { id: 'D4', doors: [7, 8], name: 'Taman Botani dan Menara Navigasi' },
    { id: 'D5', doors: [9, 10, 11], name: 'Tiga duet' }, { id: 'D6', doors: [12], name: 'Mega-Baby Titan' }];

  const worldOf = (door) => WORLDS.find((w) => w.doors.includes(door)), r3 = (v) => v.map((x) => +x.toFixed(4) + 0);
  const RES = { 1: 'PASS', 0: 'NOT_AVAILABLE', x: 'BLOCKED' }, SLOTS = ['SH', 'WG', 'LM'];

  // Hasil uji masuk: satu huruf per opsi dan fase, urut A Baby..Elder lalu B Baby..Elder
  const entry = (host, donor) => Object.fromEntries(SLOTS.map((s) => [s, IH.dunia.masuk[host][donor][s]]));
  function portalManifest(CODE) {
    const c = sel();
    return {
      schema: 'IH-PORTAL-FACE-V1', simulator: 'v' + IH.VERSION, world: 'D1', share: '1/6', status: 'usulan', projection: '{5,3,3}', polytope: { vertices: 600, edges: 1200, faces: 720, cells: 120 },
      note: 'Penempatan Pintu ke muka sel adalah usulan dan belum menjadi kanon. Shader berat ditunda ke tahap lookdev.',
      faces: c.faces.map((f) => ({ door: f.door, world: worldOf(f.door).id, state: worldOf(f.door).done ? 'active' : 'dormant', normal: r3(f.n), vertices: f.loop.map((i) => r3(c.vert[i])), opposite_door: f.opposite, neighbor_doors: f.neighbors })),
      anchors: [...c.hex.map((h) => ({ id: `D1-P${String(h.door).padStart(2, '0')}-HHEX`, connector: 'H-HEX', role: 'sinkronisasi inti', door: h.door, position: r3(h.mid) })),
        { id: 'D1-RRAIL', connector: 'R-RAIL', role: 'transit', from_door: 1, to_door: 2, path: c.rail.map((i) => r3(c.vert[i])) }],
      dormant: [{ id: 'D1-DDORM', connector: 'D-DORM', state: 'inactive', content: 'Latar Pintu 1 dan 2 dari versi 11.1, disimpan untuk rujukan cerita.' }],
      entry: { base: 'IH-SPK', policy: 'allowlist_first', combiner_requires_hex_anchor: true,
        checks: CODE.flatMap((d, k) => (k ? SLOTS.flatMap((slot) => [...entry(0, k)[slot]].map((x, q) => ({ donor: `IH-${d}-G${q % 4 + 1}-${q < 4 ? 'M' : 'F'}`, slot, result: RES[x] }))) : [])) }
    };
  }
  function auditManifest() {
    return {
      schema: 'IH-ASSET-AUDIT-V1', simulator: 'v' + IH.VERSION, doors: [5, 6], reference: 'IH-SPK', unit: 'satuan model', status: 'draf',
      note: 'pivot_diff adalah posisi soket dikurangi soket Sparky dengan generasi dan gender yang sama. fallback_proposed hanya usulan untuk part yang tidak ada di fase Baby.',
      characters: IH.dunia.audit.map((c) => ({
        id: c.id, door: c.door, height: c.h, socket_budget: c.budget, sockets_mapped: c.sock.length, sockets_unmapped: c.budget - c.sock.length, sockets_without_mesh: c.sock.filter((s) => !s[1]).map((s) => s[0]),
        parts: c.parts.map(([id, organ, pos, diff, dist, ref, back, idea, tri]) => ({ id, organ, lod: ['LOD0_CLAY', 'LOD1_HERO'], triangles: tri, position: pos, reference: ref, pivot_diff: diff, pivot_distance: dist, dormant_fallback: back, fallback_proposed: idea }))
      }))
    };
  }
  IH.dunia = { sel, WORLDS, worldOf, SLOTS, entry, portalManifest, auditManifest };
})();
