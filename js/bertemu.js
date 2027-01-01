// =========================================================================
// BERTEMU (v13.1.0): satu karakter berkunjung ke balai karakter lain.
// Keadaannya disimpan di `tamu` (js/sim.js) dan ikut di tautan: #pintu-1-fase-1-opsi-A-tamu-7-1b
// Salamnya meniru cara tiap serangga berkomunikasi. Semua kalimat berdiri sendiri, tanpa alur episode.
// =========================================================================
(function () {
  'use strict';
  const IH = window.IH, { el, btn } = IH.ui, PI = Math.PI, sin = Math.sin;
  const FASE = SEMESTA.FASE, NAMA = (p) => DOORS[p].name, BALAI = (p) => SEMESTA.KLAN[p][5];

  // ---------- salam khas: [label, durasi, nada, gerak] ----------
  const SALAM = {
    sparky: ['mengangguk dengan tanduknya', 2.0, ['C5', 'G5'], (p, L) => { const e = tahan(p), n = Math.max(0, sin(p * PI * 4)); L.kX = e * (n * 0.34 - 0.06); L.pitch = e * n * 0.07; L.y = e * (1 - n) * 0.05; }],
    docbot: ['berayun seperti daun', 2.6, ['E5', 'C5'], (p, L) => { const e = tahan(p, 0.25, 0.7); L.roll = e * sin(p * PI * 5) * 0.10; L.kZ = e * sin(p * PI * 5 - 0.6) * 0.20; L.kaZ = e * 0.45; L.kaX = -e * 0.5; }],
    gearbox: ['mengetuk antena', 2.1, ['G4', 'G4', 'C5'], (p, L) => { const e = tahan(p, 0.2, 0.8), k = Math.max(0, sin(p * PI * 9)); L.pitch = e * 0.11; L.kX = e * (0.10 + k * 0.14); L.kZ = e * sin(p * PI * 4.5) * 0.08; }],
    melody: ['menggetarkan sayap', 2.2, ['A5', 'E5', 'A5'], (p, L) => { const e = tahan(p); L.sayap = e * sin(p * PI * 22) * 0.20; L.kZ = e * sin(p * PI * 4) * 0.14; L.y = e * 0.08; L.kaZ = L.kiZ = e * 0.35; }],
    pixel: ['menari kecil seperti lebah', 2.4, ['E5', 'B5', 'E6'], (p, L) => { const e = tahan(p); L.yaw = e * sin(p * PI * 6) * 0.30; L.roll = e * sin(p * PI * 12) * 0.05; L.y = e * (0.08 + sin(p * PI * 12) * 0.03); L.sayap = e * 0.18; }],
    nova: ['berkedip dua kali', 2.4, ['G5', 'D6'], (p, L) => { const e = tahan(p); L.y = e * 0.14; L.kX = -e * 0.10; L.kaZ = L.kiZ = e * 0.50; L.denyut = bukit((p - 0.16) / 0.22) + bukit((p - 0.52) / 0.26); }],
    flora: ['membuka sayap pelan', 2.8, ['C5', 'E5', 'G5'], (p, L) => { const e = tahan(p, 0.4, 0.7); L.sayap = e * 0.42; L.kaZ = L.kiZ = e * 0.70; L.kZ = e * 0.12; L.kX = e * 0.08; }],
    turbo: ['memiringkan sayap', 1.9, ['D5', 'A5'], (p, L) => { const e = tahan(p, 0.15, 0.8); L.roll = e * sin(p * PI * 3) * 0.20; L.y = e * 0.18; L.pitch = e * 0.05; L.sayap = e * sin(p * PI * 10) * 0.10; }]
  };

  // ---------- percakapan empat giliran: datang, sambut, tunjuk, tawar. {k} = teman bicara, {b} = nama balai ----------
  const KATA = {
    sparky: { datang: ['Halo, {k}! Aku datang sambil menyala sedikit. Boleh masuk?', 'Permisi, {k}. Tandukku muat lewat pintu, sudah kuukur.'], sambut: ['{k}! Masuk, masuk. Lampunya kunyalakan satu lagi buat kamu.', 'Selamat datang di {b}, {k}. Di sini selalu ada colokan kosong.'], tunjuk: ['Lihat tiang di tengah itu? Hangatnya dibagi ke semua ruangan.', 'Pegang dinding ini. Hangat, kan? Itu daya yang sedang jalan-jalan.'], tawar: ['Kalau ada lampu yang redup, panggil aku. Kita nyalakan berdua.', 'Aku bawa daya cadangan. Kita bagi dua, ya.'] },
    docbot: { datang: ['Halo, {k}. Aku bawa plester bintang, untuk jaga-jaga.', 'Permisi, {k}. Aku jalan pelan, supaya tidak mengagetkan siapa pun.'], sambut: ['{k}, senang kamu datang. Duduk dulu, tarik napas.', 'Selamat datang di {b}, {k}. Daunnya sudah menunggumu.'], tunjuk: ['Yang itu baru bertunas kemarin. Kita lihat dari dekat, pelan-pelan.', 'Di sini semua boleh istirahat, termasuk yang tidak sakit.'], tawar: ['Kalau ada yang pegal, bilang saja. Aku bertanya dulu sebelum membantu.', 'Boleh aku titip satu pot kecil di sini?'] },
    gearbox: { datang: ['Halo, {k}! Aku bawa kotak perkakas dan satu baut kesayangan.', 'Permisi, {k}. Engsel pintumu bagus. Boleh kulihat?'], sambut: ['{k}! Hati-hati, lantainya baru disapu dari serbuk.', 'Selamat datang di {b}, {k}. Kursinya buatan sendiri, kuat kok.'], tunjuk: ['Roda yang kecil itu ikut memutar yang besar. Coba dengarkan.', 'Rak ini isinya benda retak yang masih berguna.'], tawar: ['Ada yang longgar? Kita kencangkan bersama.', 'Nanti kubuatkan gantungan untuk barang-barangmu.'] },
    melody: { datang: ['Halo, {k}! Langkahmu punya irama. Aku ikut, ya?', 'Permisi, {k}. Aku bawa lagu pendek. Tring!'], sambut: ['{k}! Dengar, ruangan ini ikut menyapamu.', 'Selamat datang di {b}, {k}. Pilih tempat duduk yang gemanya kamu suka.'], tunjuk: ['Coba tepuk sekali. Nah, gemanya kembali lebih lembut.', 'Sudut itu sengaja sunyi. Sunyi juga bagian dari lagu.'], tawar: ['Kita buat lagu berdua. Kamu mulai, aku menyusul.', 'Nada pertamanya untukmu, {k}.'] },
    pixel: { datang: ['Halo, {k}! Aku sudah di sini dari tadi. Kelihatan tidak?', 'Permisi, {k}. Warnaku berubah, tandanya aku senang.'], sambut: ['{k}! Kamu menemukan pintunya. Tidak semua orang bisa.', 'Selamat datang di {b}, {k}. Bicaranya boleh pelan, boleh juga tidak.'], tunjuk: ['Tiap sel di dinding itu menyimpan satu cerita. Pilih satu.', 'Kalau cahayanya miring, warnanya jadi enam. Coba hitung.'], tawar: ['Kita main petak umpet. Aku janji tidak menghilang lama.', 'Kalau kamu lupa jalan pulang, petanya ada padaku.'] },
    nova: { datang: ['Halo, {k}. Aku mengikuti lampumu dari jauh.', 'Permisi, {k}. Aku berkedip dua kali, artinya halo.'], sambut: ['{k}! Langit malam ini cerah. Pas sekali kamu datang.', 'Selamat datang di {b}, {k}. Lampunya kupelankan, supaya bintangnya kelihatan.'], tunjuk: ['Lihat titik kecil itu? Cahayanya berangkat jauh sebelum kita lahir.', 'Lewat lensa ini, yang jauh terasa dekat.'], tawar: ['Kalau jalanmu gelap, pinjam cahayaku dulu.', 'Kita beri nama satu bintang, {k}. Kamu yang pilih.'] },
    flora: { datang: ['Halo, {k}. Aku bawa benih. Belum tahu jadi apa.', 'Permisi, {k}. Aku terbang pelan, sambil mencium bunga.'], sambut: ['{k}! Duduk di akar yang itu, paling empuk.', 'Selamat datang di {b}, {k}. Pohonnya ikut melambai.'], tunjuk: ['Dulu ini biji sebesar kuku. Sekarang jadi rumah.', 'Dengar? Itu suara air naik ke daun.'], tawar: ['Kita tanam satu di sini, {k}. Besok kita siram lagi.', 'Kalau kamu lelah, tumbuhnya pelan saja. Tidak apa-apa.'] },
    turbo: { datang: ['Halo, {k}! Aku sampai duluan, lalu menunggumu di pintu.', 'Permisi, {k}. Remku sudah kupakai sejak belokan tadi.'], sambut: ['{k}! Jalurnya sudah kosong, silakan mendarat.', 'Selamat datang di {b}, {k}. Anginnya sedang ramah.'], tunjuk: ['Panah itu berputar mengikuti angin. Kita tinggal percaya.', 'Dari atas sini semua balai kelihatan. Itu punyamu!'], tawar: ['Mau berkeliling? Kita pakai kecepatan kamu saja.', 'Kalau ada yang tertinggal, kita kembali menjemputnya.'] }
  };
  const putar = {};   // kalimat bergantian, tidak acak, supaya tidak berulang
  const kalimat = (p, jenis, teman, balai) => { const id = DOORS[p].id, k = id + jenis, a = KATA[id][jenis]; putar[k] = ((putar[k] === undefined ? Math.floor(Math.random() * a.length) : putar[k]) + 1) % a.length; return a[putar[k]].replace(/\{k\}/g, NAMA(teman)).replace(/\{b\}/g, BALAI(balai)); };

  // ---------- adegan ----------
  let jam = [], lari = 0;
  const henti = () => { jam.forEach(clearTimeout); jam = []; lari = 0; IH.kata && IH.kata.tahan(false); };
  function gerak(i) {
    const rig = activeRigs[i]; if (!rig) return;
    const s = SALAM[rig.cfg.id]; mulaiSalam(i, { id: 'salam', label: s[0], durasi: s[1], elder: 0.75, nada: s[2], gerak: s[3] });
  }
  function adegan(jeda) {
    henti(); if (!tamuAktif()) return;
    const t = tamu, h = currentDoorIdx, no = lari = performance.now(), fase = getShownPhaseIdx();
    const giliran = [[1, 'datang', t.p, h], [0, 'sambut', h, t.p], [0, 'tunjuk', h, t.p], [1, 'tawar', t.p, h]];
    if (IH.kata) IH.kata.tahan(true);
    if (IH.klan && IH.klan.on) jam.push(setTimeout(() => { try { IH.klan.tema([DOORS[h].id, DOORS[t.p].id], { phase: Math.min(fase, t.f) }); } catch (e) {} }, jeda || 0));
    let w = jeda || 0;
    giliran.forEach(([i, jenis, p, k], n) => {
      const teks = kalimat(p, jenis, k, h);
      jam.push(setTimeout(() => {
        if (lari !== no || tamu !== t || !tamuAktif() || IH.directorActive) { henti(); return; }
        if (n !== 2) gerak(i);
        if (IH.kata) IH.kata.tampil({ who: NAMA(p), t: teks, lama: 2400 + teks.length * 46 });
      }, w));
      w += 2500 + teks.length * 46;
    });
    jam.push(setTimeout(() => { if (lari === no) henti(); }, w));
  }

  // ---------- pilihan ----------
  let pilih = null;   // {p, f, v} di panel, belum tentu sudah masuk
  const tuanRumah = () => (currentDoorIdx < 8 ? currentDoorIdx : 0);
  const sama = (a, h) => a.p === h && a.f === (currentDoorIdx === h ? currentPhaseIdx : a.f) && a.v === currentVariant;
  function ajak(p, f, v) {
    const h = tuanRumah(); isMasterTour = false; isEvolving = false; isLineupMode = false; disposeCustomGLB();
    if (currentDoorIdx !== h) currentDoorIdx = h;
    tamu = { tuan: h, p, f, v }; if (sama(tamu, h)) tamu.v = v === 'A' ? 'B' : 'A';   // kembar persis: pakai desain satunya
    pilih = { p, f, v: tamu.v };
    rebuildStage(); spawnBurst(DOORS[p].hex, 20); adegan(700);
  }
  function pulang() { const t = tamu; henti(); tamu = null; rebuildStage(); IH.ui.refresh('bertemu'); if (t) IH.ui.toast(`${NAMA(t.p)} pulang. Sampai jumpa lagi.`); }

  function bangun(box) {
    const h = tuanRumah(), ada = tamuAktif();
    if (ada) pilih = { p: tamu.p, f: tamu.f, v: tamu.v };
    if (!pilih) pilih = { p: (h + 1) % 8, f: Math.min(3, currentPhaseIdx), v: currentVariant };
    box.append(el('p', 'ih-note', `Tuan rumah: ${NAMA(h)}, di ${BALAI(h)}. Pilih siapa yang berkunjung.`));
    const grid = el('div', 'temu-grid'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Pilih tamu');
    DOORS.slice(0, 8).forEach((d, i) => {
      const b = el('button', 'temu'); b.type = 'button'; b.style.setProperty('--clan', d.hex); b.setAttribute('aria-pressed', String(pilih.p === i));
      const im = el('img'); im.src = `img/i-${IH.ART[i]}-${pilih.f + 1}${pilih.v}.webp`; im.alt = ''; im.width = im.height = 48;
      b.append(im, el('span', '', d.name)); b.addEventListener('click', () => { pilih.p = i; ubah(); }); grid.append(b);
    });
    box.append(grid);
    const baris = el('div', 'pick temu-pick');
    const seg = (label, isi, kini, set) => { const s = el('div', 'seg'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', label); isi.forEach(([n, v]) => { const b = el('button', '', n); b.type = 'button'; b.setAttribute('aria-pressed', String(v === kini)); b.addEventListener('click', () => { set(v); ubah(); }); s.append(b); }); return s; };
    baris.append(seg('Fase tamu', FASE.map((n, i) => [n, i]), pilih.f, (v) => { pilih.f = v; }), seg('Opsi tamu', [['A', 'A'], ['B', 'B']], pilih.v, (v) => { pilih.v = v; }));
    box.append(baris);
    const aksi = el('div', 'ih-row temu-aksi');
    if (ada) aksi.append(btn('Sapa lagi', 'big gold', () => { IH.ui.close(); adegan(300); }), btn('Pulang', 'big', pulang), btn('Gabungkan', 'big', () => { const t = tamu, h = currentDoorIdx, v = currentVariant; henti(); IH.bukaGabung({ a: h, b: t.p, v, w: t.v }); }));
    else aksi.append(btn(`Ajak ${NAMA(pilih.p)} masuk`, 'big gold', () => { const q = Object.assign({}, pilih); IH.ui.close(); ajak(q.p, q.f, q.v); }));
    box.append(aksi, el('p', 'ih-note', `${NAMA(pilih.p)} menyapa dengan ${SALAM[DOORS[pilih.p].id][0]}. Tautan halaman ini ikut menyimpan pertemuannya.`));
  }
  // Saat tamu sudah di panggung, pilihan baru langsung mengganti tamunya
  function ubah() { if (tamuAktif()) { const q = Object.assign({}, pilih); ajak(q.p, q.f, q.v); } IH.ui.refresh('bertemu'); }

  const gaya = document.createElement('style');
  gaya.textContent = '.temu-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}.temu{display:grid;justify-items:center;gap:2px;padding:6px 2px 7px;border:2px solid transparent;border-radius:14px;background:color-mix(in srgb,var(--clan) 34%,var(--bg));color:var(--ink);font:600 12.5px/1.2 inherit;font-family:inherit;cursor:pointer;min-width:0}.temu[aria-pressed=true]{border-color:var(--ink)}.temu img{width:100%;max-width:60px;height:auto;aspect-ratio:1;object-fit:contain}.temu-pick{margin-bottom:12px}.temu-aksi{position:sticky;bottom:0;z-index:1;padding:8px 0;margin:0;background:var(--bg)}#btn-tamu[hidden]{display:none}';
  document.head.append(gaya);
  // Tombol kecil di panggung, hanya saat ada tamu
  const pil = el('button', 'on-stage'); pil.type = 'button'; pil.id = 'btn-tamu'; pil.hidden = true; pil.addEventListener('click', () => IH.ui.toggle('bertemu'));
  document.getElementById('stage-side').append(pil);

  IH.on('hud', () => {
    const on = tamuAktif(); pil.hidden = !on; IH.ui.setDockState('bertemu', on);
    if (!on) { if (lari) henti(); return; }
    pil.textContent = 'Tamu: ' + NAMA(tamu.p);
    document.getElementById('dos-role').textContent = `Bertemu ${NAMA(tamu.p)}, ${FASE[tamu.f]} Opsi ${tamu.v}`;
  });
  IH.ui.register({ id: 'bertemu', label: 'Bertemu', title: 'Ajak teman berkunjung', build: bangun });
  const hr = SEMESTA.hariIni();
  IH.ui.register({ id: 'hariini', label: 'Karakter hari ini', title: `${NAMA(hr.p)}, ${FASE[hr.f]} ${hr.v}`, action: () => { const q = SEMESTA.hariIni(); IH.openStage(q.p, q.f, q.v); IH.ui.toast(`Hari ini giliran ${NAMA(q.p)}, ${FASE[q.f]} Opsi ${q.v}.`); } });
  IH.bertemu = { ajak, pulang, adegan, SALAM, KATA, get jalan() { return !!lari; } };
  // Datang dari tautan atau dari halaman balai
  let dariTautan = null;
  IH.on('stage', () => { if (tamuAktif() && tamu.tautan && tamu !== dariTautan) { dariTautan = tamu; adegan(1600); } });
})();
