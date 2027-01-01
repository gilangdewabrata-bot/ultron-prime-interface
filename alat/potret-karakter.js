// Memotret karakter di panggung dengan pose dan ukuran yang sama, lalu membandingkannya dengan gambar di img/.
// Pakai: node alat/potret-karakter.js <pintu dari> <sampai> [--tulis]   contoh: 12 12 --tulis
// --ambang=0.3: ganti juga gambar yang selisihnya kecil, untuk part kecil yang baru.
// Tanpa --tulis: hanya melaporkan selisihnya. Dengan --tulis: gambar yang selisihnya lebih dari 1,2 diganti, beserta ikonnya.
// --tanpa-browser: memotret lewat alat/tanpa-browser.js, tanpa playwright. --pintu=SPK-4A,NVA-4A: hanya gambar yang disebut.
// Perlu playwright. THREE_JS=/jalur/three.min.js bila CDN tidak bisa dijangkau. Setelah selesai: node alat/cocok-gambar.js --catat
const http = require('http'), fs = require('fs'), path = require('path'), sendiri = process.argv.includes('--tanpa-browser'), pilih = ((/--pintu=([\w,-]+)/.exec(process.argv.join(' ')) || [])[1] || '').split(',').filter(Boolean), akar = path.join(__dirname, '..'), [dari, sampai] = [+process.argv[2] || 1, +process.argv[3] || 12], tulis = process.argv.includes('--tulis'), ambang = +((/--ambang=([\d.]+)/.exec(process.argv.join(' ')) || [])[1] || 1.2);
const JENIS = { html: 'text/html', js: 'text/javascript', json: 'application/json', webp: 'image/webp', css: 'text/css' }, KODE = ['SPK', 'DOC', 'GBX', 'MLD', 'PXL', 'NVA', 'FLR', 'TRB', 'D9', 'D10', 'D11', 'D12'];
const ALAT = String.raw`window.ikon = async (u) => { const im = new Image(); im.src = u; await im.decode(); const N = 144, q = document.createElement('canvas'); q.width = q.height = N; const g = q.getContext('2d'), k = (N - 12) / Math.max(im.width, im.height), w = im.width * k, h = im.height * k, x = (N - w) / 2, y = (N - h) / 2; g.imageSmoothingQuality = 'high';
  const s = document.createElement('canvas'); s.width = s.height = N; const e = s.getContext('2d'); e.imageSmoothingQuality = 'high'; e.drawImage(im, x, y, w, h); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#0b1226'; e.fillRect(0, 0, N, N);
  for (let i = 0; i < 16; i++) g.drawImage(s, Math.cos(i / 16 * 6.283) * 2.4, Math.sin(i / 16 * 6.283) * 2.4); g.drawImage(im, x, y, w, h); return q.toDataURL('image/webp', .86); };
// beda: selisih rata-rata dua gambar di kanvas 96 piksel, 0 = sama persis, 100 = berlawanan
window.beda = async (a, b) => { const d = []; for (const u of [a, b]) { const im = new Image(); im.src = u; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#8899aa'; x.fillRect(0, 0, 96, 96); x.drawImage(im, 0, 0, 96, 96); d.push(x.getImageData(0, 0, 96, 96).data); } let n = 0; for (let i = 0; i < d[0].length; i++) n += Math.abs(d[0][i] - d[1][i]); return n / d[0].length / 255 * 133.3; };
window.potret=(d,ph,v,W,H,pad,yaw)=>{currentDoorIdx=d;currentPhaseIdx=ph;currentVariant=v;isLineupMode=false;rebuildStage();
  const box=new THREE.Box3(),t=new THREE.Box3();characterGroup.updateMatrixWorld(true);
  const hid=[];characterGroup.traverse(o=>{if(activeRigs.some(r=>o===r.pedestal||o===r.pedRim)){hid.push(o);o.visible=false;return}if(o.userData&&(o.userData.isAura||o.userData.isGroundShadow)){if(o.visible){hid.push(o);o.visible=false}return}if(o.isSprite&&o.visible){hid.push(o);o.visible=false;return}
   if(o.isMesh&&o.geometry&&o.visible){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();t.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);box.union(t)}});
  const all=[cosmicGroup,doorsRingGroup,workplaceGroup,floorGroup,energyBeamMesh,particleGroup,actionFxGroup,vortexMesh].filter(Boolean),vis=all.map(o=>o.visible);all.forEach(o=>o.visible=false);
  const bg=scene.background;scene.background=null;
  const sz=box.getSize(new THREE.Vector3()),c=box.getCenter(new THREE.Vector3());
  const cam=new THREE.PerspectiveCamera(24,W/H,.1,200),tan=Math.tan(THREE.MathUtils.degToRad(12));
  const dist=Math.max(sz.y*pad/(2*tan),sz.x*pad/(2*tan*cam.aspect))+sz.z*.5;
  cam.position.set(c.x+Math.sin(yaw)*dist,c.y+.06*dist,c.z+Math.cos(yaw)*dist);cam.lookAt(c);
  const rt=window.__rt||2;renderer.setPixelRatio(rt);renderer.setSize(W,H,false);renderer.setClearColor(0,0);renderer.render(scene,cam);
  const o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(renderer.domElement,0,0,W,H);
  scene.background=bg;all.forEach((x,i)=>x.visible=vis[i]);hid.forEach(x=>x.visible=true);
  // trim to bottom-centre content
  const im=g.getImageData(0,0,W,H).data;let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y+=1)for(let x=0;x<W;x+=1)if(im[(y*W+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const q=document.createElement('canvas');q.width=x1-x0+1;q.height=y1-y0+1;q.getContext('2d').drawImage(o,-x0,-y0);
  return {u:q.toDataURL('image/webp',.84),w:q.width,h:q.height,wy:sz.y,wx:sz.x}}`;
// Tanpa browser: gambar dirender empat kali lebih besar lalu dikecilkan, karena WebGL di Node tidak menghaluskan tepi
async function bukaNode() {
  const { buka } = require('./tanpa-browser'), K = require('@napi-rs/canvas'), w = await buka('index.html#pintu-1-fase-1-opsi-A', { W: 300, H: 300 }); await w.__tunggu((w) => w.eval("window.IH && IH.bukaGabung && typeof rebuildStage === 'function' && activeRigs.length"));
  w.requestAnimationFrame = () => 0; w.__rt = 4; w.eval("webglContextLost = true; isWorkplaceOn = false;"); w.eval(ALAT.slice(ALAT.indexOf('window.potret=')));
  const isi = (u) => K.loadImage(Buffer.from(u.split(',')[1], 'base64'));
  return { potret: (a) => w.potret(...a), tutup() { w.__tutup(); },
    async beda(a, b) { const d = []; for (const u of [a, b]) { const c = K.createCanvas(96, 96), x = c.getContext('2d'); x.fillStyle = '#8899aa'; x.fillRect(0, 0, 96, 96); x.imageSmoothingQuality = 'high'; x.drawImage(await isi(u), 0, 0, 96, 96); d.push(x.getImageData(0, 0, 96, 96).data); } let n = 0; for (let i = 0; i < d[0].length; i++) n += Math.abs(d[0][i] - d[1][i]); return n / d[0].length / 255 * 133.3; },
    async ikon(u) { const im = await isi(u), N = 144, q = K.createCanvas(N, N), g = q.getContext('2d'), k = (N - 12) / Math.max(im.width, im.height), w2 = im.width * k, h = im.height * k, x = (N - w2) / 2, y = (N - h) / 2, s = K.createCanvas(N, N), e = s.getContext('2d'); g.imageSmoothingQuality = e.imageSmoothingQuality = 'high'; e.drawImage(im, x, y, w2, h); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#0b1226'; e.fillRect(0, 0, N, N); for (let i = 0; i < 16; i++) g.drawImage(s, Math.cos(i / 16 * 6.283) * 2.4, Math.sin(i / 16 * 6.283) * 2.4); g.drawImage(im, x, y, w2, h); return 'data:image/webp;base64,' + q.toBuffer('image/webp', 86).toString('base64'); } };
}
async function bukaBrowser() {
  const { chromium } = require('playwright'); const s = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split(/[?#]/)[0]); if (f.endsWith('/')) f += 'index.html'; fs.readFile(path.join(akar, f), (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': JENIS[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1'); await new Promise((ya) => s.once('listening', ya));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), c = await b.newContext({ viewport: { width: 300, height: 300 } }); if (process.env.THREE_JS) await c.route('**/three.min.js', (q) => q.fulfill({ path: process.env.THREE_JS, contentType: 'text/javascript' }));
  const p = await c.newPage(); await p.goto(`http://127.0.0.1:${s.address().port}/#pintu-1-fase-1-opsi-A`, { waitUntil: 'load' }); await p.waitForFunction(() => window.IH && IH.bukaGabung && typeof rebuildStage === 'function' && activeRigs.length, null, { timeout: 40000 });
  await p.evaluate((f) => { window.requestAnimationFrame = () => 0; webglContextLost = true; isWorkplaceOn = false; (0, eval)(f); }, ALAT);
  return { potret: (a) => p.evaluate((x) => potret(...x), a), beda: (x, y) => p.evaluate((a) => beda(...a), [x, y]), ikon: (u) => p.evaluate((x) => ikon(x), u), tutup: () => b.close() };
}
(async () => {
  const p = await (sendiri ? bukaNode() : bukaBrowser());
  const url = (f) => 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64'), simpan = (f, u) => fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64')); let n = 0, ganti = 0;
  for (let d = dari - 1; d < sampai; d++) for (let f = 0; f < 4; f++) for (const v of 'AB') {
    const nama = `${KODE[d]}-${f + 1}${v}.webp`; if (pilih.length && !pilih.includes(nama.slice(0, -5))) continue; const lama = path.join(akar, 'img', nama), r = await p.potret([d, f, v, 560, 640, d === 11 ? 1.34 : 1.04, .42]   /* badan panjang Pintu 12 butuh ruang lebih */), q = fs.existsSync(lama) ? await p.beda(url(lama), r.u) : 99; n++;
    if (q > ambang) { ganti++; console.log(nama, 'berbeda', q.toFixed(1)); if (tulis) { simpan(lama, r.u); simpan(path.join(akar, 'img', 'i-' + nama), await p.ikon(r.u)); } }
  }
  console.log(`pintu ${dari} sampai ${sampai}: ${n} diperiksa, ${ganti} ${tulis ? 'diganti' : 'berbeda'}`); await p.tutup(); process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
