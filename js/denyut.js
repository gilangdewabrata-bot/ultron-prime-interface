// Denyut (v13.4.0): ingatan bersama semua halaman. Dimuat otomatis oleh js/semesta.js.
// Yang sering dibuka dan disentuh menebal, yang dibiarkan menipis separuh tiap 14 hari, seperti jalur jamur lendir.
// Hasilnya dipakai balik: urutan antrean benda, kartu pola di tiap balai, dan jaring di Buku Pola.
// Catatan tinggal di browser. Di artefak claude.ai juga disalin ke ruang pribadi pengguna (data/users/<id>/denyut).
(function () {
  'use strict';
  if (window.DENYUT) return;
  const D = document, S = window.SEMESTA, LS = 'ih-denyut', PARUH = 14 * 864e5, pendengar = [];
  const tempat = S.folder === null ? 'panggung' : S.folder === '' ? 'kota' : S.folder;
  const sah = (o) => { const h = {}; if (o && typeof o === 'object') for (const k of Object.keys(o).slice(0, 400)) { const e = o[k]; if (e && isFinite(e.n) && isFinite(e.t) && e.n > 0) h[k] = { n: Math.min(999, +e.n), t: Math.min(Date.now(), +e.t), ...(typeof e.j === 'string' ? { j: e.j.slice(0, 60), u: String(e.u || '').slice(0, 40) } : {}) }; } return h; };
  const lokal = () => { try { return sah(JSON.parse(localStorage.getItem(LS))); } catch (e) { return {}; } };
  let data = lokal(), dok = null, tunda = 0, sibuk = false, kotor = false, akun = false;
  const luruh = (e, kini) => e ? e.n * Math.pow(2, -(kini - e.t) / PARUH) : 0;
  const nilai = (k) => luruh(data[k], Date.now());
  const kabar = () => pendengar.forEach((f) => { try { f(); } catch (e) {} });
  const gabung = (a, b) => { const kini = Date.now(), h = Object.assign({}, a); for (const k in b) if (luruh(b[k], kini) > luruh(h[k], kini)) h[k] = b[k]; return h; };

  async function kirim() {
    if (!dok || sibuk) { kotor = true; return; }
    sibuk = true; kotor = false;
    try { await dok.set({ v: data, t: Date.now() }); } catch (e) {}
    sibuk = false; if (kotor) jadwal();
  }
  const jadwal = () => { clearTimeout(tunda); tunda = setTimeout(kirim, 2500); };
  const simpan = () => { data = gabung(data, lokal()); try { localStorage.setItem(LS, JSON.stringify(data)); } catch (e) {} jadwal(); kabar(); };
  const akhir = {};
  // bobot: berkunjung 1, menyentuh pola 1, memilih benda 5. jeda mencegah satu usapan terhitung puluhan kali
  function catat(k, bobot = 1, o = {}) {
    const kini = Date.now(), jeda = o.jeda === undefined ? 15000 : o.jeda; if (akhir[k] && kini - akhir[k] < jeda) return false; akhir[k] = kini;
    data = gabung(data, lokal()); data[k] = Object.assign({ n: luruh(data[k], kini) + bobot, t: kini }, o.j ? { j: o.j, u: o.u } : {}); simpan(); return true;
  }
  function lupakan(k) { if (k) { delete data[k]; try { const l = lokal(); delete l[k]; localStorage.setItem(LS, JSON.stringify(l)); } catch (e) {} delete akhir[k]; } else { data = {}; for (const q in akhir) delete akhir[q]; try { localStorage.removeItem(LS); } catch (e) {} } jadwal(); kabar(); }
  const jalur = (a, b) => 'jalur:' + [a, b].sort().join('|');

  // Antrean: tiap putaran semua balai mendapat satu benda. Di dalam putaran, yang paling berdenyut lebih dulu.
  const skor = (a) => 4 * nilai('benda:' + a.id) + (a.pola ? nilai('pola:' + a.pola) : 0) + .5 * nilai('balai:' + a.folder);
  function urut() {
    const semua = (window.ANTREAN || []).slice(); for (const k in data) if (k.startsWith('benda:ide-') && data[k].j && nilai(k) > .5) semua.push({ id: k.slice(6), nama: data[k].j, folder: data[k].u, untuk: (S.KLAN.find((x) => x[4] === data[k].u) || S.HUB)[5], status: 'antre', ide: true });
    const jatah = {}, hasil = semua.filter((a) => a.status === 'selesai'), sisa = semua.filter((a) => a.status !== 'selesai').map((a, i) => ({ a, i, s: skor(a) })); hasil.forEach((a) => { jatah[a.folder] = (jatah[a.folder] || 0) + 1; });
    const antre = []; while (sisa.length) { const m = Math.min(...sisa.map((x) => jatah[x.a.folder] || 0)); let p = -1; sisa.forEach((x, i) => { if ((jatah[x.a.folder] || 0) === m && (p < 0 || x.s > sisa[p].s + .01)) p = i; }); const [x] = sisa.splice(p, 1); jatah[x.a.folder] = m + 1; antre.push(Object.assign({}, x.a, { skor: x.s })); }
    return { antre, selesai: hasil };
  }

  const API = window.DENYUT = { catat, nilai, lupakan, jalur, urut, tempat, semua: () => Object.keys(data), dengar: (f) => { pendengar.push(f); }, akun: () => akun };

  // ---------- Kunjungan dan jalur antartempat ----------
  try { const dari = sessionStorage.getItem('ih-asal'); sessionStorage.setItem('ih-asal', tempat); if (dari !== tempat) { catat('balai:' + tempat); if (dari) catat(jalur(dari, tempat)); } } catch (e) { catat('balai:' + tempat); }
  // Memilih klan di panggung ikut menebalkan jalur ke balainya
  if (S.folder === null) { const asli = S.simpan; let p0 = S.baca().p; S.simpan = (o) => { const r = asli(o); if (r.p !== p0) { p0 = r.p; const f = (S.KLAN[p0] || (p0 === 11 ? S.HUB : null)); if (f) { catat('balai:' + f[4], .4); catat(jalur('panggung', f[4]), .4); } } return r; }; }
  addEventListener('storage', (e) => { if (e.key === LS) { data = gabung(data, lokal()); kabar(); } });

  // ---------- Salinan di akun (hanya sebagai artefak) ----------
  (async () => {
    if (!(window.claude && window.claude.use)) return;
    try {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]), id = db && user ? await user.id() : null; if (!id) return;
      const d = db.doc('data/users/' + id + '/denyut'), s = await d.get(); if (s.metadata && s.metadata.fromCache) return;
      if (s.exists) data = gabung(data, sah(s.data().v)); dok = d; akun = true; simpan();
    } catch (e) {}
  })();

  // ---------- Kartu pola di tiap balai ----------
  function kartu() {
    const ling = D.querySelector('.lingkar'), k = S.KLAN.find((x) => x[4] === S.folder); if (!ling || !k) return;
    const a = (window.ANTREAN || []).find((x) => x.folder === S.folder && x.pola); if (!a) return;
    const h = D.createElement('div'), r = h.attachShadow({ mode: 'open' }); h.id = 'denyut-pola';
    r.innerHTML = `<style>*{box-sizing:border-box;margin:0}:host{display:block;background:#1d1233;color:#f3ecff;font:400 17px/1.5 Figtree,system-ui,sans-serif;padding:clamp(44px,7vw,88px) max(4vw,20px)}.d{max-width:1160px;margin-inline:auto;display:grid;gap:12px;justify-items:start}h2{font:400 clamp(28px,4.6vw,44px)/1.15 Marcellus,Georgia,serif;text-wrap:balance}p{max-width:60ch}.b{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}a,button{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border:1.5px solid #ffd21f;border-radius:14px;background:none;color:#ffd21f;font:700 15px Figtree,system-ui,sans-serif;text-decoration:none;cursor:pointer}a{background:#ffd21f;color:#1d1233}button:disabled{opacity:.75;cursor:default}:focus-visible{outline:3px solid #fff;outline-offset:3px}</style><div class="d"><h2></h2><p class="g"></p><p class="u" aria-live="polite"></p><div class="b"><a></a><button type="button"></button></div></div>`;
    const q = (s) => r.querySelector(s); q('h2').textContent = 'Berikutnya: ' + a.nama; q('.g').textContent = a.guna; const t = q('a'); t.textContent = 'Sentuh polanya'; t.href = '../buku-pola/index.html#pola-' + a.pola;
    const b = q('button'), isi = () => { const v = nilai('benda:' + a.id) > 2.5, u = urut(), i = u.antre.findIndex((x) => x.id === a.id); q('.u').textContent = i < 0 ? 'Sudah selesai dibuat.' : `Urutan ke-${i + 1} dari ${u.antre.length} di antrean.`; b.hidden = i < 0; b.textContent = v ? 'Batal dahulukan' : 'Dahulukan benda ini'; b.setAttribute('aria-pressed', v); };
    b.onclick = () => { if (nilai('benda:' + a.id) > 2.5) lupakan('benda:' + a.id); else catat('benda:' + a.id, 5, { jeda: 0 }); }; isi(); API.dengar(isi); ling.before(h);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', kartu); else kartu();
})();
