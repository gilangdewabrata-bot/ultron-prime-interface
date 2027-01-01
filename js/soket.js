// 18 soket: menyalakan soket Elder di panggung sesuai urutan tumbuhnya, 6 saat Baby sampai 18 saat Elder
(function () {
  'use strict';
  const IH = window.IH, { el, btn } = IH.ui;
  const TAHAP = [[6, 'Baby', 'Soket dasar untuk berdiri dan bergerak.'], [10, 'Teen', 'Punggung, lengan bawah, dan sensor mulai dipakai.'], [14, 'Adult', 'Lutut dan rel punggung menahan alat kerja. Port fusi menyambung ke klan lain.'], [18, 'Elder', 'Empat soket ini hanya ada di Elder. Ketuk satu untuk melihat letaknya.']];
  const NAMA = ['Kepala', 'Bahu kanan', 'Bahu kiri', 'Pinggang', 'Pinggul kanan', 'Pinggul kiri', 'Punggung', 'Lengan bawah kanan', 'Lengan bawah kiri', 'Rel sensor', 'Lutut kanan', 'Lutut kiri', 'Rel punggung', 'Port fusi', 'Mahkota 4D', 'Energi kanan', 'Energi kiri', 'Jangkar Combiner'];
  // Letak empat soket Elder di tiap badan, sesuai pahatan js/sesepuh.js: [mahkota, energi, jangkar]
  const ELDER = {
    sparkyA: ['Di puncak lengkung tanduk.', 'Di kedua sisi perut, dekat sayap bilah.', 'Di ujung perut.'],
    sparkyB: ['Di dahi, di depan mahkota emas.', 'Di kedua sisi cangkang.', 'Di bawah punggung, di atas bola matahari.'],
    docbotA: ['Di cincin halo di atas kepala.', 'Di kedua sisi pinggang.', 'Di bawah badan, tempat ia melayang.'],
    docbotB: ['Di puncak cincin belakang kepala.', 'Di atas kedua cakram bahu.', 'Di pangkal perut.'],
    gearboxA: ['Di puncak roda gigi besar.', 'Di kedua sisi punggung, di belakang roda gigi penggerak.', 'Di ujung belakang, di bawah kota.'],
    gearboxB: ['Di atas lampu madu.', 'Di kedua sisi lengkung perut.', 'Di lengkung perut paling belakang.'],
    melodyA: ['Di bola nada tertinggi.', 'Di pinggang, di antara dua pasang piringan suara.', 'Di belakang gaun lonceng.'],
    melodyB: ['Di atas kiri bulan sabit.', 'Di kedua sisi kepompong.', 'Di dasar bulan sabit.'],
    pixelA: ['Di puncak bingkai segi enam.', 'Di kedua sisi sarang, di bawah bahu.', 'Di punggung perut kristal.'],
    pixelB: ['Di puncak angka delapan.', 'Di kedua sisi lingkar atas.', 'Di dasar angka delapan.'],
    novaA: ['Di atas matahari fusi.', 'Di kedua sisi meja penyangga.', 'Di belakang lentera perut.'],
    novaB: ['Di puncak cincin bintang.', 'Di kedua sisi lingkar ekor.', 'Di tepi depan galaksi.'],
    floraA: ['Di pucuk kanopi.', 'Di kedua sisi batang.', 'Di pangkal batang bagian belakang.'],
    floraB: ['Di tepi depan payung daun.', 'Di kedua sisi rok bunga.', 'Di belakang rok bunga.'],
    turboA: ['Di poros gelang besar.', 'Di kedua sisi ekor.', 'Di pemberat emas ujung ekor.'],
    turboB: ['Di puncak bingkai layang-layang.', 'Di pangkal ekor.', 'Di kelok ekor paling bawah.']
  };
  let tahap = 3, pilih = 0, main = -1, tanda = null, terakhir = '';
  const kunci = () => [currentDoorIdx, getShownPhaseIdx(), currentVariant].join();
  const rigElder = () => activeRigs.find((r) => r.soket && r.soket.length === 18 && r.phaseIdx === 3);

  // ---------- penanda di panggung ----------
  function cakram(n, hex) {
    const c = document.createElement('canvas'); c.width = c.height = 96;
    const x = c.getContext('2d'); x.lineWidth = 7; x.strokeStyle = '#21183d'; x.fillStyle = hex; x.beginPath(); x.arc(48, 48, 41, 0, 7); x.fill(); x.stroke();
    x.fillStyle = '#21183d'; x.font = '800 50px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 48, 51);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }
  function hapus() {
    if (!tanda) return;
    tanda.isi.forEach((q) => { if (q.s.parent) q.s.parent.remove(q.s); q.s.material.map.dispose(); q.s.material.dispose(); });
    tanda = null;
  }
  function pasang() {
    hapus();
    const rig = rigElder(); if (!rig) return;
    rig.root.updateMatrixWorld(true);
    const v = new THREE.Vector3();
    tanda = { rig, mulai: null, isi: rig.soket.map((k) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cakram(k.n, k.n > 14 ? '#ffd24a' : '#ffffff'), depthTest: false, depthWrite: false, transparent: true, toneMapped: false, fog: false }));
      s.renderOrder = 50; s.position.set(k.p[0], k.p[1], k.p[2]); k.induk.add(s); k.induk.getWorldScale(v); s.userData.abaikanEkspor = true;
      return { s, k, b: 1 / (v.x || 1), u: 0 };
    }) };
  }
  function frame(f) {
    if (IH.ui.openId !== 'soket') return;
    if (kunci() !== terakhir && !isEvolving) { IH.ui.refresh('soket'); return; }
    if (!tanda || tanda.rig !== rigElder()) pasang();
    if (!tanda) return;
    const t = f.t; if (main >= 0) { if (tanda.mulai === null) tanda.mulai = t; const k = Math.min(3, Math.floor((t - tanda.mulai) / 1.5)); if (k !== tahap) { tahap = k; pilih = 0; IH.ui.refresh('soket'); } if (t - tanda.mulai > 6) { main = -1; IH.ui.refresh('soket'); } }
    const N = TAHAP[tahap][0], L = tahap ? TAHAP[tahap - 1][0] : 0, dekat = Math.min(1, 9 / Math.max(6, orb.dist));
    tanda.isi.forEach((q) => {
      const n = q.k.n, baru = n > L && n <= N, mau = n > N ? 0 : pilih ? (n === pilih ? 1.5 : 0.42) : baru ? 1 : 0.42;
      q.u += (mau - q.u) * 0.18; q.s.visible = q.u > 0.02;
      const w = 0.36 * q.u * q.b * (1.25 - 0.25 * dekat) * (n === pilih ? 1 + 0.06 * Math.sin(t * 4) : 1); q.s.scale.set(w, w, 1); q.s.material.opacity = pilih && n !== pilih ? 0.65 : 1; q.s.renderOrder = n === pilih ? 60 : baru ? 55 : 50;
    });
  }
  // Kamera berputar ke sisi soket yang dipilih
  function hadapkan(n) {
    const rig = rigElder(); if (!rig) return;
    const k = rig.soket[n - 1], q = new THREE.Quaternion(); k.induk.getWorldQuaternion(q);
    const d = k.arah.clone().applyQuaternion(q), yaw = Math.abs(d.y) > 0.85 ? 0.3 : Math.atan2(d.x, d.z) * 0.9, p = Math.PI * 2;
    orb.goalYaw = yaw + Math.round((orb.yaw - yaw) / p) * p;
  }

  // ---------- panel ----------
  function build(box) {
    terakhir = kunci();
    const d = DOORS[currentDoorIdx];
    if (currentDoorIdx > 7) {
      box.append(el('p', 'ih-note', 'Pintu 9 sampai 12 berisi gabungan robot. Pilih satu klan untuk melihat soketnya.'));
      const r = el('div', 'ih-row'); DOORS.slice(0, 8).forEach((x, i) => r.append(btn(x.name, '', () => IH.openStage(i, 3, currentVariant)))); box.append(r); return;
    }
    if (!rigElder()) {
      box.append(el('p', 'ih-note', `${d.name} ${TAHAP[getShownPhaseIdx()][1]} memakai ${TAHAP[getShownPhaseIdx()][0]} soket. Letak lengkapnya ada di badan Elder.`));
      const r = el('div', 'ih-row'); r.append(btn(`Buka ${d.name} Elder`, 'gold', () => IH.openStage(currentDoorIdx, 3, currentVariant))); r.firstChild.id = 'ih-soket-buka'; box.append(r); return;
    }
    const baris = el('div', 'ih-tahap'); baris.setAttribute('role', 'group'); baris.setAttribute('aria-label', 'Tahap tumbuh');
    TAHAP.forEach(([n, nama], i) => { const b = el('button'); b.type = 'button'; b.id = 'ih-soket-t' + i; b.setAttribute('aria-pressed', String(i === tahap)); b.append(el('b', '', String(n)), el('span', '', nama)); b.addEventListener('click', () => { tahap = i; pilih = 0; main = -1; IH.ui.refresh('soket'); }); baris.append(b); });
    const E = ELDER[d.id + currentVariant], teks = el('p', 'ih-note', pilih > 14 && E ? `${NAMA[pilih - 1]}: ${E[[0, 1, 1, 2][pilih - 15]].replace(/^D/, 'd')}` : TAHAP[tahap][2]); teks.setAttribute('role', 'status');
    box.append(baris, teks);
    const awal = tahap ? TAHAP[tahap - 1][0] : 0, grid = el('div', 'ih-soket');
    for (let n = awal + 1; n <= TAHAP[tahap][0]; n++) {
      const b = el('button', n > 14 ? 'emas' : ''); b.type = 'button'; b.id = 'ih-soket-' + n; b.setAttribute('aria-pressed', String(n === pilih)); b.append(el('i', '', String(n)), el('span', '', NAMA[n - 1]));
      b.addEventListener('click', () => { main = -1; pilih = pilih === n ? 0 : n; if (pilih) hadapkan(n); IH.ui.refresh('soket'); }); grid.append(b);
    }
    box.append(grid);
    const r = el('div', 'ih-row'), b = btn(main >= 0 ? 'Sedang menyala' : 'Nyalakan berurutan', 'gold', () => { if (tanda) tanda.mulai = null; main = 0; tahap = 0; pilih = 0; orb.goalYaw = 0.3; IH.ui.refresh('soket'); }); b.id = 'ih-soket-main'; r.append(b); box.append(r);
  }
  IH.on('frame', frame);
  IH.on('stage', () => { if (IH.ui.openId === 'soket') hapus(); });
  IH.ui.register({ id: 'soket', label: '18 soket', title: 'Nyala sesuai urutan tumbuh', build, onClose: () => { hapus(); pilih = 0; main = -1; tahap = 3; } });
  IH.soket = { NAMA, TAHAP, ELDER, get tanda() { return tanda ? tanda.isi.filter((q) => q.s.visible).length : 0; } };
})();
