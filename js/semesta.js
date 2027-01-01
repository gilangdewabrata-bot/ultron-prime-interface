// Penghubung semesta (v13.9.0). Dimuat oleh aplikasi dan oleh semua halaman di folder balai/.
// Isinya tiga: satu daftar tempat, satu bilah navigasi, dan satu ingatan karakter yang sedang dipilih.
// Halaman balai cukup memuat satu baris skrip ini di <head>; pasang ulang dengan: node alat/sambung-balai.js
(function () {
  'use strict';
  const D = document;
  // [id klan, nama, kode gambar, warna, folder balai, nama balai, id tempat di data/semesta.json]; urutan Pintu 1 sampai 8
  const KLAN = [
    ['sparky', 'Sparky', 'SPK', '#facc15', 'menara-inti', 'Menara Inti', 'inti'],
    ['docbot', 'Doc-Bot', 'DOC', '#38bdf8', 'taman-penyembuh', 'Taman Penyembuh', 'penyembuh'],
    ['gearbox', 'Gearbox', 'GBX', '#22c55e', 'benteng-bengkel', 'Benteng Bengkel', 'bengkel'],
    ['melody', 'Melody', 'MLD', '#f472b6', 'panggung-gema', 'Panggung Gema', 'gema'],
    ['pixel', 'Pixel', 'PXL', '#06b6d4', 'perpustakaan-tersembunyi', 'Perpustakaan Tersembunyi', 'arsip'],
    ['nova', 'Nova', 'NVA', '#818cf8', 'observatorium-antariksa', 'Observatorium Antariksa', 'bintang'],
    ['flora', 'Flora', 'FLR', '#10b981', 'pohon-besar', 'Pohon Besar', 'pohon'],
    ['turbo', 'Turbo', 'TRB', '#f97316', 'menara-navigasi', 'Menara Navigasi', 'navigasi']
  ];
  const HUB = ['megababy', 'Gabungan 4 Robot', 'D12', '#fbbf24', 'central-hub', 'Central Hub', 'hub'];
  const FASE = ['Baby', 'Teen', 'Adult', 'Elder'];

  // ---------- Alamat ----------
  const di = decodeURIComponent(location.pathname).split('/').filter(Boolean), iB = di.lastIndexOf('balai');
  const folder = iB < 0 ? null : (di[iB + 1] && !/\.html$/.test(di[iB + 1]) ? di[iB + 1] : '');   // null: aplikasi, '': kota
  const akar = folder === null ? '' : folder ? '../../' : '../';
  const app = (hash) => `${akar}index.html#${hash}`;
  const balai = (id) => { const k = KLAN.concat([HUB]).find((x) => x[0] === id || x[6] === id); return `${akar}balai/${k ? k[4] + '/' : id === 'makan' ? 'ruang-makan/' : ''}index.html`; };

  // ---------- Ingatan pilihan: pintu (0-11), fase (0-3), opsi. Hanya selama tab ini terbuka ----------
  const LS = 'ih-jejak';
  let kini = { p: 0, f: 0, v: 'A' };
  const baca = () => { try { const j = JSON.parse(sessionStorage.getItem(LS)); if (j && j.p >= 0 && j.p < 12 && j.f >= 0 && j.f < 4 && /^[AB]$/.test(j.v)) kini = { p: j.p | 0, f: j.f | 0, v: j.v, t: j.t && j.t.p >= 0 && j.t.p < 8 && j.t.f >= 0 && j.t.f < 4 && /^[AB]$/.test(j.t.v) ? { p: j.t.p | 0, f: j.t.f | 0, v: j.t.v } : null, ada: true }; } catch (e) {} return kini; };
  const simpan = (o) => { kini = Object.assign({}, baca(), o, { ada: true }); try { sessionStorage.setItem(LS, JSON.stringify(kini)); } catch (e) {} return kini; };
  const tautan = (p, f, v) => `pintu-${p + 1}-fase-${f + 1}-opsi-${v}`;

  // Karakter hari ini: putaran 64 hari, sama persis dengan widget Android (widget-pintu)
  const URUT = [0, 7, 6, 1, 2, 3, 4, 5];
  const hariIni = (d = new Date()) => { const n = ((Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2027, 0, 1)) / 864e5) % 64) + 64) % 64, t = n >> 3; return { p: URUT[n % 8], f: t >> 1, v: t % 2 ? 'B' : 'A' }; };

  // ---------- Bilah navigasi ----------
  const IKON = {
    panggung: '<path d="M4 9.5 12 5l8 4.5v7L12 21l-8-4.5z"/><path d="M4 9.5 12 14l8-4.5M12 14v7"/>',
    karakter: '<rect x="5" y="8" width="14" height="11" rx="5"/><path d="M9 8 7 3.5M15 8l2-4.500M9.500 13v1M14.500 13v1"/>',
    kota: '<path d="M4 20h16M5.500 20v-6a6.500 6.500 0 0 1 13 0v6"/><path d="M12 7.500V4M10 20v-3.500a2 2 0 0 1 4 0V20"/>',
    cerita: '<path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13"/>',
    produksi: '<rect x="3.500" y="9" width="17" height="11" rx="2.500"/><path d="M3.500 9 19 4.500l1 3.500L4.500 12M8.500 7.500l2.500 2.700M13.500 6l2.500 2.700"/>',
    aset: '<path d="M6 3.500h8l4.500 4.500v12.500H6z"/><path d="m9.500 14 2 2 3.500-4"/>'
  };
  const NAMA = { panggung: 'Panggung', karakter: 'Karakter', kota: 'Kota', cerita: 'Cerita', produksi: 'Produksi', aset: 'Aset' };
  const isiBilah = (luar) => `<a class="brand" href="${luar ? app('panggung') : '#panggung'}"${luar ? ' data-ke="panggung"' : ''}>Infinite Hub Universe</a><ul>` + Object.keys(NAMA).map((v) => {
    const a = v === 'kota' ? `href="${luar && !folder ? '#' : akar + 'balai/index.html'}"${luar ? ' aria-current="page"' : ''}` : luar ? `href="${app(v)}" data-ke="${v}"` : `href="#${v}" data-view="${v}"`;
    return `<li><a ${a}><svg viewBox="0 0 24 24" aria-hidden="true">${IKON[v]}</svg>${NAMA[v]}</a></li>`;
  }).join('') + '</ul>';
  // Dipanggil index.html tepat setelah <nav id="nav">
  const bilah = (nav) => { nav.innerHTML = isiBilah(false); };

  window.SEMESTA = { KLAN, HUB, FASE, folder, balai, app, baca, simpan, tautan, bilah, hariIni };
  // Denyut: antrean benda dan ingatan bersama. Halaman yang membutuhkannya menunggu SEMESTA.denyut
  const muat = (src) => new Promise((ya) => { const s = D.createElement('script'); s.src = akar + src; s.onload = s.onerror = ya; D.head.append(s); });
  window.SEMESTA.denyut = muat('balai/bersama/antrean.js').then(() => muat('js/denyut.js')).then(() => window.DENYUT || null);

  // ================= Rasa yang sama di semua halaman (v13.10.0) =================
  // Tiap ketukan dijawab: tombolnya mengecil sedikit lalu memantul, dan HP bergetar halus. Memakai sifat `scale`, jadi tidak mengganggu letak tombol.
  // Bilah menu diam di tempat sementara isi halaman berganti, dan halaman yang hampir dibuka sudah diunduh lebih dulu.
  { const g = D.createElement('style'); g.textContent = '@media(prefers-reduced-motion:no-preference){:where(button,a[href],summary,[role=button]){transition:scale .22s cubic-bezier(.3,1.8,.5,1)}:where(button,summary,[role=button],li>a[href],.btn):active{scale:.955}}#nav,#semesta-bilah{view-transition-name:bilah}::view-transition-old(root),::view-transition-new(root){animation-duration:.2s}::view-transition-group(bilah){animation:none;z-index:9}'; D.head.append(g);
    if (navigator.vibrate) D.addEventListener('click', (e) => { if (!e.isTrusted) return; const q = e.composedPath().find((x) => x.matches && x.matches('button,a[href],summary,[role=button]')); if (q && !q.disabled) try { navigator.vibrate(6); } catch (x) {} }, { capture: true, passive: true });
    if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) { const q = D.createElement('script'); q.type = 'speculationrules'; q.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { selector_matches: '[download],[target=_blank]' } }] }, eagerness: 'moderate' }] }); D.head.append(q); } }
  if (folder === null) return;

  // ================= Di halaman balai =================
  const gaya = D.createElement('style');
  gaya.textContent = '@view-transition{navigation:auto}@media(max-width:899px){body{padding-bottom:calc(58px + env(safe-area-inset-bottom,0px))!important}}';
  D.head.append(gaya);
  const bayangan = (css, html) => { const h = D.createElement('div'), s = h.attachShadow({ mode: 'open' }); s.innerHTML = `<style>*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}ul,h2,p{margin:0;padding:0;list-style:none}${css}</style>${html}`; return h; };
  const HURUF = '"Figtree",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

  function pasangBilah() {
    const h = bayangan(`:host{color-scheme:light dark;--bg:light-dark(#fff,#1a1430);--ink:light-dark(#21183d,#f6f1ff);--mute:light-dark(#5c5375,#c0b6d8);--line:light-dark(#ddd6ec,#443964);--soft:light-dark(#f4f1fa,#251c43);display:block;position:fixed;z-index:60;left:0;right:0;bottom:0;background:var(--bg);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom,0px);font:600 12.5px/1.5 ${HURUF}}
      .brand{display:none}ul{display:grid;grid-template-columns:repeat(6,1fr);height:58px}li a{display:grid;justify-items:center;align-content:center;gap:2px;height:100%;color:var(--mute);text-decoration:none}
      svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}a[aria-current]{color:var(--ink);font-weight:700}a[aria-current] svg{fill:#ffc62e;stroke:light-dark(#21183d,#f6f1ff)}a:focus-visible{outline:3px solid light-dark(#5429c9,#cbb6ff);outline-offset:-4px}
      @media(min-width:900px){:host{position:relative;border:0;border-bottom:1px solid var(--line);padding:0 24px;font-size:16px}nav{display:flex;align-items:center;justify-content:space-between;height:64px}.brand{display:block;font:800 22px/1 "Baloo 2",${HURUF};color:var(--ink);text-decoration:none}ul{display:flex;gap:6px;height:auto}li a{display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;border-radius:12px}a[aria-current]{background:var(--soft)}svg{width:21px;height:21px}}`,
      `<nav aria-label="Bagian aplikasi">${isiBilah(true)}</nav>`);
    h.id = 'semesta-bilah';
    // Kembali ke aplikasi membuka karakter terakhir yang dipilih
    h.shadowRoot.addEventListener('click', (e) => {
      const a = e.target.closest('[data-ke]'); if (!a) return; const j = baca();
      if (a.dataset.ke === 'panggung') a.href = app(tautan(j.p, j.f, j.v));
    });
    D.body.prepend(h);
  }

  // Penghuni: karakter yang tinggal di sini, langsung menuju panggung
  function pasangPenghuni() {
    const i = KLAN.findIndex((k) => k[4] === folder), ling = D.querySelector('.lingkar, .antre'); if (!ling) return;
    const hub = folder === HUB[4], makan = folder === 'ruang-makan', katalog = folder === 'katalog-aset'; if (i < 0 && !hub && !makan && !katalog) return;
    const warna = i >= 0 ? KLAN[i][3] : HUB[3];
    const kartu = (href, kode, f, nama) => `<li><a href="${href}"><img src="${akar}img/${kode}-${f + 1}${kini.v}.webp" alt="" loading="lazy" width="150" height="150"><span>${nama}</span></a></li>`;
    const isi = () => {
      baca();
      if (i >= 0) return ['Penghuni balai ini', `Empat fase ${KLAN[i][1]}. Ketuk satu untuk bertemu di panggung 3D.`, FASE.map((n, f) => kartu(app(tautan(i, f, kini.v)), KLAN[i][2], f, n)).join(''), (kini.t && kini.t.p !== i ? [[app(`${tautan(i, kini.t.f, kini.v)}-tamu-${kini.t.p + 1}-${kini.t.f + 1}${kini.t.v}`), `Ajak ${KLAN[kini.t.p][1]} berkunjung ke sini`]] : []).concat([[app('cerita-' + KLAN[i][0]), 'Baca cerita ' + KLAN[i][1]]]), true];
      if (hub) return ['Mereka bertemu di sini', 'Tiga duet dan satu gabungan. Ketuk satu untuk melihatnya di panggung 3D.', [['D9', 'Sparky dan Doc-Bot'], ['D10', 'Gearbox dan Melody'], ['D11', 'Pixel dan Turbo'], ['D12', HUB[1]]].map(([k, n], x) => kartu(app(tautan(8 + x, 3, kini.v)), k, 3, n)).join(''), [[app('cerita'), 'Buka peta 12 Pintu']], true];
      if (katalog) return ['Dari benda ke berkas', 'Semua benda di sini dibuat dari kode. Kalau Anda punya model sendiri, periksa berkasnya di halaman Aset.', '', [[app('aset'), 'Periksa berkas aset'], [app(tautan(baca().p, baca().f, baca().v)), 'Kembali ke panggung']], false];
      return ['Dari ruang ini ke film', 'Episode 1 terjadi di sini. Filmnya bisa diputar di aplikasi.', '', [[app('produksi-pintu1'), 'Buka film Episode 1']], false];
    };
    const h = bayangan(`:host{display:block;background:color-mix(in oklab,${warna} 34%,#fff8ea);color:#21183d;font:400 17px/1.5 ${HURUF};padding:clamp(44px,7vw,88px) max(4vw,20px)}
      .d{max-width:1160px;margin-inline:auto}h2{font:400 clamp(28px,4.6vw,44px)/1.15 Marcellus,Georgia,serif;text-wrap:balance}p{margin-top:10px;max-width:60ch}
      ul{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:20px}li a{display:grid;justify-items:center;gap:6px;height:100%;padding:12px 8px 14px;border-radius:20px;background:#fffdf7;color:inherit;text-decoration:none;font-weight:700;text-align:center;line-height:1.25}img{width:100%;max-width:190px;height:auto;aspect-ratio:1;object-fit:contain}
      .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.b a,.b button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 18px;border:1.5px solid #21183d;border-radius:14px;background:none;color:#21183d;font:700 15px ${HURUF};text-decoration:none;cursor:pointer}.b a{background:#21183d;color:#fffdf7}
      a:focus-visible,button:focus-visible{outline:3px solid #21183d;outline-offset:3px}@media(min-width:700px){ul{grid-template-columns:repeat(4,1fr)}}`, '<div class="d"></div>');
    h.id = 'semesta-penghuni';
    const d = h.shadowRoot.querySelector('.d');
    const gambar = () => { const [j, t, k, ln, ubah] = isi(); d.innerHTML = `<h2>${j}</h2><p>${t}</p>${k ? `<ul>${k}</ul>` : ''}<div class="b">${ln.map((x) => `<a href="${x[0]}">${x[1]}</a>`).join('')}${ubah ? `<button type="button">Lihat Opsi ${kini.v === 'A' ? 'B' : 'A'}</button>` : ''}</div>`; };
    d.addEventListener('click', (e) => { if (!e.target.closest('button')) return; simpan({ v: kini.v === 'A' ? 'B' : 'A' }); gambar(); d.querySelector('button').focus(); });
    gambar(); if (katalog) ling.after(h); else ling.before(h);
  }

  D.addEventListener('DOMContentLoaded', () => {
    const i = KLAN.findIndex((k) => k[4] === folder);
    // Karakter yang terakhir dipilih disimpan supaya bisa diajak berkunjung
    const j = baca(); if (i >= 0 && j.p !== i) simpan(j.ada && j.p < 8 ? { p: i, t: { p: j.p, f: j.f, v: j.v } } : { p: i }); else if (folder === HUB[4]) simpan({ p: 11, f: 3 });
    pasangBilah(); pasangPenghuni();
    // Kota berputar ke balai klan yang terakhir dipilih
    if (folder === '') { const k = KLAN[baca().p], b = k && [...D.querySelectorAll('#kota button')].find((x) => (x.getAttribute('aria-label') || '').endsWith('balai ' + k[1])); if (b) b.click(); }
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) { const h = D.getElementById('semesta-penghuni'); if (h) { h.remove(); pasangPenghuni(); } } });
})();
