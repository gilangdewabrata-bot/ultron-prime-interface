// Perekam mulus: setiap gambar digambar sampai selesai, disandikan, lalu disusun menjadi MP4. HP yang lambat hanya lebih lama, tidak patah-patah.
// Memakai WebCodecs bawaan browser dan penyusun MP4 di berkas ini. Tidak ada data yang dikirim ke mana pun.
//   IH.rekam.siap({ W, H, fps, suara }) → setelan, atau null kalau browsernya belum mampu
//   IH.rekam.buat({ kanvas, gambar(t, i), fps, lama, suara, setelan, maju(p, sisaDetik), batal() }) → Blob video/mp4, atau null kalau dibatalkan
(function (G) {
  'use strict';
  // ---------- penyusun MP4 ----------
  const te = (s) => Array.from(s, (c) => c.charCodeAt(0)), u16 = (n) => [n >> 8 & 255, n & 255], u32 = (n) => [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255];
  const gabung = (L) => { let n = 0; L = L.map((x) => (x instanceof Uint8Array ? x : Uint8Array.from(x))); L.forEach((x) => { n += x.length; }); const o = new Uint8Array(n); n = 0; L.forEach((x) => { o.set(x, n); n += x.length; }); return o; };
  const kotak = (nama, ...isi) => { const d = gabung(isi); return gabung([u32(d.length + 8), te(nama), d]); }, penuh = (nama, v, f, ...isi) => kotak(nama, [v, f >> 16 & 255, f >> 8 & 255, f & 255], ...isi);
  const tabel = (L, f) => { const o = new Uint8Array(L.length * 4), d = new DataView(o.buffer); L.forEach((x, i) => d.setUint32(i * 4, f ? f(x) : x)); return o; }, MATRIKS = [].concat(u32(65536), u32(0), u32(0), u32(0), u32(65536), u32(0), u32(0), u32(0), u32(0x40000000));
  // deskriptor MPEG-4 untuk AAC
  const des = (tag, ...isi) => { const d = gabung(isi); return gabung([[tag, 0x80, 0x80, 0x80, d.length], d]); };
  function contohVideo(v) {
    const isi = [[0, 0, 0, 0, 0, 0], u16(1), new Uint8Array(16), u16(v.W), u16(v.H), u32(0x480000), u32(0x480000), u32(0), u16(1), new Uint8Array(32), u16(24), [255, 255]], warna = kotak('colr', te('nclx'), u16(1), u16(1), u16(1), [v.lebar ? 128 : 0]);
    return v.codec.startsWith('avc1') ? kotak('avc1', ...isi, kotak('avcC', v.desk), warna) : kotak('vp09', ...isi, penuh('vpcC', 1, 0, [0, 40, 0x82 | (v.lebar ? 1 : 0), 1, 1, 1, 0, 0]), warna);
  }
  function contohSuara(a) {
    const isi = [[0, 0, 0, 0, 0, 0], u16(1), new Uint8Array(8), u16(a.kanal), u16(16), u32(0), u32(a.hz * 65536)];
    if (a.codec !== 'opus') return kotak('mp4a', ...isi, penuh('esds', 0, 0, des(3, u16(2), [0], des(4, [0x40, 0x15, 0, 0, 0], u32(a.laju), u32(a.laju), des(5, a.desk)), des(6, [2]))));
    const skip = a.desk && a.desk.length > 11 ? a.desk[10] | a.desk[11] << 8 : 312;
    return kotak('Opus', ...isi, kotak('dOps', [0, a.kanal], u16(skip), u32(48000), u16(0), [0]));
  }
  // jalur: { jenis, skala, contoh, bagian: [{ data, lama, kunci }] }. Videonya dan suaranya berselang-seling tiap setengah detik supaya lancar diputar
  function susunMp4(jalur) {
    const ftyp = kotak('ftyp', te('isom'), u32(512), te('isomiso2avc1mp41')), potong = [];
    jalur.forEach((j, n) => { let t = 0, k = null; j.total = 0; j.potong = []; j.bagian.forEach((b) => { const q = Math.floor(t / j.skala * 2); if (!k || k.q !== q) { k = { q, n, isi: [], byte: 0 }; potong.push(k); j.potong.push(k); } k.isi.push(b.data); k.byte += b.data.length; t += b.lama; }); j.total = t; });
    potong.sort((a, b) => a.q - b.q || a.n - b.n);
    const moov = (awal) => { let p = awal; potong.forEach((k) => { k.letak = p; p += k.byte; }); const MS = 1000, lama = Math.max(...jalur.map((j) => j.total / j.skala)) * MS;
      return kotak('moov', penuh('mvhd', 0, 0, u32(0), u32(0), u32(MS), u32(Math.round(lama)), u32(65536), u16(256), new Uint8Array(10), MATRIKS, new Uint8Array(24), u32(jalur.length + 1)), ...jalur.map((j, n) => {
        const V = j.jenis === 'video', stts = [], stsc = []; j.bagian.forEach((b) => { const l = stts[stts.length - 1]; if (l && l[1] === b.lama) l[0]++; else stts.push([1, b.lama]); }); j.potong.forEach((k, i) => { const l = stsc[stsc.length - 1]; if (!l || l[1] !== k.isi.length) stsc.push([i + 1, k.isi.length]); });
        const kunci = V ? [penuh('stss', 0, 0, (() => { const L = []; j.bagian.forEach((b, i) => b.kunci && L.push(i + 1)); return gabung([u32(L.length), tabel(L)]); })())] : [];
        return kotak('trak', penuh('tkhd', 0, 3, u32(0), u32(0), u32(n + 1), u32(0), u32(Math.round(j.total / j.skala * MS)), new Uint8Array(8), u16(0), u16(0), u16(V ? 0 : 256), u16(0), MATRIKS, u32(V ? j.W * 65536 : 0), u32(V ? j.H * 65536 : 0)),
          kotak('mdia', penuh('mdhd', 0, 0, u32(0), u32(0), u32(j.skala), u32(j.total), u16(0x55c4), u16(0)), penuh('hdlr', 0, 0, u32(0), te(V ? 'vide' : 'soun'), new Uint8Array(12), te(V ? 'Gambar' : 'Suara'), [0]),
            kotak('minf', V ? penuh('vmhd', 0, 1, new Uint8Array(8)) : penuh('smhd', 0, 0, u32(0)), kotak('dinf', penuh('dref', 0, 0, u32(1), penuh('url ', 0, 1))),
              kotak('stbl', penuh('stsd', 0, 0, u32(1), j.contoh), penuh('stts', 0, 0, u32(stts.length), tabel(stts.flat())), ...kunci, penuh('stsc', 0, 0, u32(stsc.length), tabel(stsc.map((x) => [x[0], x[1], 1]).flat())), penuh('stsz', 0, 0, u32(0), u32(j.bagian.length), tabel(j.bagian, (b) => b.data.length)), penuh('stco', 0, 0, u32(j.potong.length), tabel(j.potong, (k) => k.letak))))));
      })); };
    const besar = moov(0).length, kepala = moov(ftyp.length + besar + 8); let n = 8; potong.forEach((k) => { n += k.byte; });
    return [ftyp, kepala, gabung([u32(n), te('mdat')])].concat(potong.flatMap((k) => k.isi));   // indeks di depan: video bisa langsung diputar saat diunggah
  }

  // ---------- perekam ----------
  const tunggu = () => new Promise((y) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); y(); }; c.port2.postMessage(0); });
  const napas = () => new Promise((y) => setTimeout(y, 4)), bytes = (b) => (!b ? null : b instanceof ArrayBuffer ? new Uint8Array(b.slice(0)) : new Uint8Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)));
  async function siap({ W, H, fps = 30, suara = true, laju }) {
    if (!G.VideoEncoder || !G.VideoFrame || (suara && !G.AudioEncoder)) return null;
    const bit = laju || Math.round(W * H * fps * 0.26), bisa = async (K, c) => { try { return (await K.isConfigSupported(c)).supported; } catch (e) { return false; } }; let video = null, audio = null;
    for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'vp09.00.40.08']) { const c = { codec, width: W, height: H, bitrate: bit, framerate: fps, latencyMode: 'quality' }; if (codec[0] === 'a') c.avc = { format: 'avc' }; if (await bisa(G.VideoEncoder, c)) { video = c; break; } }
    if (suara) for (const codec of ['mp4a.40.2', 'opus']) { const c = { codec, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 }; if (await bisa(G.AudioEncoder, c)) { audio = c; break; } }
    return video && (audio || !suara) ? { video, audio, fps } : null;
  }
  async function buat({ kanvas, gambar, lama, suara, setelan, maju, batal }) {
    const { video, audio, fps } = setelan, n = Math.round(lama * fps), V = [], A = []; let salah = null, desk = null, adesk = null, lebar = false, akhir = -1, kunci = null, V1 = null, A1 = null;
    try { if (navigator.wakeLock) kunci = await navigator.wakeLock.request('screen'); } catch (e) { kunci = null; }
    try {
      V1 = new G.VideoEncoder({ error: (e) => { salah = e; }, output: (c, m) => { const d = m && m.decoderConfig; if (d) { if (d.description) desk = bytes(d.description); if (d.colorSpace) lebar = !!d.colorSpace.fullRange; } if (c.timestamp <= akhir) salah = new Error('Urutan gambar berubah'); akhir = c.timestamp; const b = new Uint8Array(c.byteLength); c.copyTo(b); V.push({ data: b, lama: 1, kunci: c.type === 'key' }); } });
      V1.configure(video);
      if (suara && audio) {
        A1 = new G.AudioEncoder({ error: (e) => { salah = e; }, output: (c, m) => { const d = m && m.decoderConfig; if (d && d.description) adesk = bytes(d.description); const b = new Uint8Array(c.byteLength); c.copyTo(b); A.push({ data: b, lama: audio.codec === 'opus' ? Math.round((c.duration || 20000) * 0.048) : 1024, kunci: true }); } });
        A1.configure(audio); const L = suara.getChannelData(0), R = suara.numberOfChannels > 1 ? suara.getChannelData(1) : L, N = Math.min(L.length, Math.round(lama * 48000)), K = 4800;
        for (let i = 0; i < N; i += K) { const q = Math.min(K, N - i), d = new Float32Array(q * 2); d.set(L.subarray(i, i + q), 0); d.set(R.subarray(i, i + q), q); const f = new G.AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: q, numberOfChannels: 2, timestamp: Math.round(i / 0.048), data: d }); A1.encode(f); f.close(); }
      }
      const t0 = performance.now(); let lapor = 0;
      for (let i = 0; i < n; i++) {
        if (salah) throw salah; if (batal && batal()) return null;
        gambar(i / fps, i); const f = new G.VideoFrame(kanvas, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) }); V1.encode(f, { keyFrame: i % fps === 0 }); f.close();
        while (V1.encodeQueueSize > 3 && !salah) { await napas(); if (batal && batal()) return null; }
        const k = performance.now(); if (k - lapor > 250) { lapor = k; if (maju) maju((i + 1) / n, (k - t0) / (i + 1) * (n - i - 1) / 1000); await napas(); } else await tunggu();
      }
      await V1.flush(); if (A1) await A1.flush(); if (salah) throw salah; if (V.length !== n) throw new Error('Ada gambar yang hilang');
      const jalur = [{ jenis: 'video', skala: fps, W: video.width, H: video.height, bagian: V, contoh: contohVideo({ codec: video.codec, W: video.width, H: video.height, desk, lebar }) }];
      if (A.length) jalur.push({ jenis: 'suara', skala: 48000, bagian: A, contoh: contohSuara({ codec: audio.codec, kanal: 2, hz: 48000, laju: audio.bitrate, desk: adesk }) });
      return new Blob(susunMp4(jalur), { type: 'video/mp4' });
    } finally { [V1, A1].forEach((e) => { try { if (e && e.state !== 'closed') e.close(); } catch (x) {} }); if (kunci) kunci.release().catch(() => {}); }
  }
  const api = { siap, buat, susunMp4, contohVideo, contohSuara };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (G.IH = G.IH || {}).rekam = api;
})(typeof window === 'undefined' ? globalThis : window);
