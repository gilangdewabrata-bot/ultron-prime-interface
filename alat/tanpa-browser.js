// Membuka halaman aplikasi di dalam Node, tanpa browser: DOM tiruan (jsdom), kanvas 2D (@napi-rs/canvas), dan WebGL sungguhan (gl).
// Dipakai alat uji dan alat pembuat data, jadi pemeriksaan bentuk, gambar, dan beban tidak perlu membuka browser.
// Tata letak CSS tidak dihitung di sini: lebar 360, 390, dan 1280 tetap diperiksa di browser.
//
//   const { buka } = require('./tanpa-browser'); const w = await buka('index.html#pintu-1', { W: 390, H: 844 });
//   Perlu: npm i three@0.128.0 jsdom @napi-rs/canvas gl, lalu NODE_PATH ke node_modules-nya. Di Linux tanpa layar: xvfb-run -a node ...
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), akar = process.env.APPDIR || path.join(__dirname, '..');
const { JSDOM, VirtualConsole, ResourceLoader } = require('jsdom'), K2 = require('@napi-rs/canvas'), buatGL = require('gl');
const JENIS = { html: 'text/html', js: 'text/javascript', json: 'application/json', webp: 'image/webp', css: 'text/css' };
const tiga = () => process.env.THREE_JS || path.join(path.dirname(require.resolve('three/package.json')), 'build/three.min.js');

// WebGL hanya menerima piksel mentah, jadi kanvas dan gambar diuraikan dulu
function bungkusGL(g, cv) {
  const px = (s, balik) => { const k = s && (s.__k2 || (s.data && s.width ? s : null)); if (!k) return null; const w = k.width, h = k.height, d = s.__k2 ? k.getContext('2d').getImageData(0, 0, w, h).data : k.data || k.getContext('2d').getImageData(0, 0, w, h).data, o = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) o.set(d.subarray(y * w * 4, (y + 1) * w * 4), (balik ? h - 1 - y : y) * w * 4); return [w, h, o]; };
  // larik dari jendela tiruan punya kelas sendiri, jadi dilihat ulang sebagai larik Node pada memori yang sama
  const JL = { Float32Array, Uint8Array, Uint16Array, Uint32Array, Int8Array, Int16Array, Int32Array, Uint8ClampedArray }, sama = (v) => { if (!v || typeof v !== 'object') return v; const C = ArrayBuffer.isView(v) && JL[v.constructor.name]; return C && !(v instanceof C) ? new C(v.buffer, v.byteOffset, v.length) : Object.prototype.toString.call(v) === '[object ArrayBuffer]' && !(v instanceof ArrayBuffer) ? new Uint8Array(v) : v; };
  for (const k in g) if (typeof g[k] === 'function' && /^(bufferData|bufferSubData|texImage2D|texSubImage2D|readPixels|uniform.*v|vertexAttrib.*v)$/.test(k)) { const f = g[k]; g[k] = (...a) => f.apply(g, a.map(sama)); }
  let balik = false; const pix = g.pixelStorei.bind(g), tex = g.texImage2D.bind(g), sub = g.texSubImage2D.bind(g);
  g.pixelStorei = (n, v) => { if (n === 37440) { balik = !!v; return; } if (n === 37443) return; pix(n, v); };
  g.texImage2D = (...a) => { if (a.length === 6) { const q = px(a[5], balik) || [1, 1, new Uint8Array([128, 128, 128, 255])]; return tex(a[0], a[1], g.RGBA, q[0], q[1], 0, g.RGBA, g.UNSIGNED_BYTE, q[2]); } return tex(...a); };
  g.texSubImage2D = (...a) => { if (a.length === 7) { const q = px(a[6], balik); return q && sub(a[0], a[1], a[2], a[3], q[0], q[1], g.RGBA, g.UNSIGNED_BYTE, q[2]); } return sub(...a); };
  const aw = g.getContextAttributes.bind(g); g.getContextAttributes = () => Object.assign({}, aw()); g.canvas = cv; return g;
}

async function buka(alamat, o = {}) {
  const W = o.W || 390, H = o.H || 844, galat = [], catat = [];
  const s = await new Promise((ya) => { const q = http.createServer((m, r) => { let f = decodeURIComponent(m.url.split(/[?#]/)[0]); if (f.endsWith('/')) f += 'index.html'; const ganti = (o.ganti || {})[f.slice(1)]; fs.readFile(ganti || path.join(akar, f), (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': JENIS[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1', () => ya(q)); });
  const url = `http://127.0.0.1:${s.address().port}/`;
  const vc = new VirtualConsole(); vc.on('jsdomError', (e) => { const m = String((e.detail && e.detail.stack) || e.message); if (!/Could not load|Not implemented|Could not parse CSS/.test(m)) galat.push(m.slice(0, 500)); }); vc.on('error', (...a) => galat.push(a.map(String).join(' ').slice(0, 500))); vc.on('warn', (...a) => catat.push(a.map(String).join(' ').slice(0, 200))); vc.on('log', (...a) => catat.push(a.map(String).join(' ').slice(0, 200)));
  const muat = (u) => { if (/three(\.min)?\.js/.test(u)) return Promise.resolve(fs.readFileSync(tiga())); if (!u.startsWith(url)) return null; const f = decodeURIComponent(u.slice(url.length).split(/[?#]/)[0]), g = (o.ganti || {})[f]; try { return Promise.resolve(fs.readFileSync(g || path.join(akar, f))); } catch (e) { return Promise.reject(e); } };
  const pilihan = { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, beforeParse(w) { pasang(w, { W, H, o, url, galat }); } };
  if (ResourceLoader) pilihan.resources = new (class extends ResourceLoader { fetch(u, q) { if (q && q.element && q.element.tagName === 'LINK') return null; if (q && q.element && q.element.tagName === 'IMG') return null; return muat(u); } })();
  else { const { requestInterceptor } = require('jsdom'); pilihan.resources = { interceptors: [requestInterceptor(async (q) => { const t = (q.headers.get('accept') || ''); void t; const b = await Promise.resolve(muat(q.url)).catch(() => null); return new Response(b || '', { status: b ? 200 : 404 }); })] }; }
  const dom = await JSDOM.fromURL(url + alamat, pilihan); const w = dom.window; w.__galat = galat; w.__catat = catat;
  w.__tutup = () => { s.close(); s.closeAllConnections && s.closeAllConnections(); w.close(); };
  w.__tunggu = async (f, ms = 60000) => { const t = Date.now(); for (;;) { let r; try { r = f(w); } catch (e) { r = 0; } if (r) return r; if (Date.now() - t > ms) throw new Error('waktu habis: ' + f + '\n' + galat.slice(0, 5).join('\n')); await new Promise((y) => setTimeout(y, 20)); } };
  return w;
}

function pasang(w, { W, H, o, url }) {
  const def = (k, v) => Object.defineProperty(w, k, { configurable: true, writable: true, value: v });
  def('innerWidth', W); def('innerHeight', H); def('devicePixelRatio', o.dpr || 1);
  def('matchMedia', (q) => { const m = /max-width:\s*(\d+)/.exec(q), n = /min-width:\s*(\d+)/.exec(q); return { matches: m ? W <= +m[1] : n ? W >= +n[1] : /reduced-motion/.test(q) ? !!o.tenang : false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }; });
  ['ResizeObserver', 'IntersectionObserver', 'PerformanceObserver'].forEach((k) => def(k, class { observe() {} unobserve() {} disconnect() {} }));
  def('scrollTo', () => {}); w.Element.prototype.scrollIntoView = () => {}; w.Element.prototype.scrollTo = () => {}; w.HTMLMediaElement.prototype.play = () => Promise.resolve(); w.HTMLMediaElement.prototype.pause = () => {}; w.HTMLMediaElement.prototype.load = () => {};
  Object.defineProperty(w.document, 'fonts', { configurable: true, value: { ready: Promise.resolve(), load: () => Promise.resolve([]), add() {}, check: () => true } });
  def('fetch', async (u) => { const f = String(new URL(String(u), w.location.href)); if (!f.startsWith(url)) throw new Error('luar jaringan'); const q = decodeURIComponent(f.slice(url.length).split(/[?#]/)[0]); let b; try { b = fs.readFileSync((o.ganti || {})[q] || path.join(akar, q)); } catch (e) { return { ok: false, status: 404, json: async () => { throw e; }, text: async () => '' }; } return { ok: true, status: 200, json: async () => w.JSON.parse(b.toString()), text: async () => b.toString(), arrayBuffer: async () => { const a = new w.ArrayBuffer(b.length); new w.Uint8Array(a).set(b); return a; }, blob: async () => new w.Blob([b]) }; });
  Object.defineProperty(w.HTMLElement.prototype, 'clientWidth', { configurable: true, get() { return W; } }); Object.defineProperty(w.HTMLElement.prototype, 'clientHeight', { configurable: true, get() { return H; } });
  // Browser menyerahkan penyangga kedalaman dalam keadaan bersih (1). headless-gl menyerahkannya kosong (0), jadi peta cahaya PMREM selalu hitam
  const kedalamanBersih = (g) => { const pasang = g.framebufferRenderbuffer.bind(g); g.framebufferRenderbuffer = (t, a, rt, rb) => { pasang(t, a, rt, rb); if (rb && (a === g.DEPTH_ATTACHMENT || a === g.DEPTH_STENCIL_ATTACHMENT)) { const c = g.getParameter(g.DEPTH_CLEAR_VALUE), m = g.getParameter(g.DEPTH_WRITEMASK), s = g.isEnabled(g.SCISSOR_TEST); g.disable(g.SCISSOR_TEST); g.depthMask(true); g.clearDepth(1); g.clear(g.DEPTH_BUFFER_BIT); g.clearDepth(c); g.depthMask(m); if (s) g.enable(g.SCISSOR_TEST); } }; };
  const P = w.HTMLCanvasElement.prototype, daftar = []; w.__gl = daftar;
  P.getContext = function (j, a) {
    if (/webgl|experimental/.test(j)) { if (j === 'webgl2') return null; if (!this.__gl) { const g = buatGL(this.width || W, this.height || H, { preserveDrawingBuffer: true, antialias: false, alpha: true, stencil: true }); if (!g) return null; kedalamanBersih(g); this.__gl = bungkusGL(g, this); daftar.push(this.__gl); } void a; return this.__gl; }
    if (j !== '2d') return null; if (!this.__k2) { this.__k2 = K2.createCanvas(this.width || 1, this.height || 1); const g = this.__k2.getContext('2d'); this.__c2 = new Proxy(g, { get: (t, k) => { if (k === 'canvas') return this; const v = t[k]; if (k === 'drawImage') return (s, ...r) => { const q = s.__k2 || (s.__gl ? dariGL(s) : null); if (q) t.drawImage(q, ...r); }; return typeof v === 'function' ? v.bind(t) : v; }, set: (t, k, v) => { t[k] = v; return true; } }); } return this.__c2;
  };
  const ukur = (k) => { const d = Object.getOwnPropertyDescriptor(P, k); Object.defineProperty(P, k, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); if (this.__k2) { this.__k2[k] = this[k]; } if (this.__gl && this.width && this.height) { const e = this.__gl.getExtension('STACKGL_resize_drawingbuffer'); if (e) e.resize(this.width, this.height); } } }); }; ukur('width'); ukur('height');
  P.toDataURL = function (j, m) { if (!this.__k2) return 'data:,'; const t = /webp|jpeg/.test(j || '') ? j : 'image/png', b = t === 'image/png' ? this.__k2.toBuffer(t) : this.__k2.toBuffer(t, Math.round((m === undefined ? 0.9 : m) * 100)); return `data:${t};base64,` + b.toString('base64'); }; P.toBlob = function (f) { f(new w.Blob([this.__k2 ? this.__k2.toBuffer('image/png') : '']), 'image/png'); };
  if (o.sebelum) o.sebelum(w);
}
// Isi kanvas WebGL sebagai kanvas 2D
function dariGL(cv) { const g = cv.__gl, a = g.drawingBufferWidth, b = g.drawingBufferHeight, p = new Uint8Array(a * b * 4); g.readPixels(0, 0, a, b, g.RGBA, g.UNSIGNED_BYTE, p); for (let i = 3; i < p.length; i += 4) { const f = p[i]; if (f && f < 255) for (let j = 1; j < 4; j++) p[i - j] = Math.min(255, Math.round(p[i - j] * 255 / f)); }   // WebGL menyimpan warna yang sudah dikali beningnya
  const k = K2.createCanvas(a, b), c = k.getContext('2d'), im = c.createImageData(a, b); for (let y = 0; y < b; y++) im.data.set(p.subarray((b - 1 - y) * a * 4, (b - y) * a * 4), y * a * 4); c.putImageData(im, 0, 0); return k; }
module.exports = { buka, dariGL, akar };
