// Pemeriksa sidecar dan .glb
const Check = (() => {
  const CLANS = ['SPK','GBX','DOC','MLD','PXL','NVA','FLR','TRB'];
  const MAT = {SPK:'IH_MAT_CHITIN_CYBER_SPARKY', GBX:'IH_MAT_ALLOY_GEARBOX', DOC:'IH_MAT_CERAMIC_DOC', MLD:'IH_MAT_RESONATOR_MELODY', PXL:'IH_MAT_PRISM_PIXEL', NVA:'IH_MAT_PHOSPHOR_NOVA', FLR:'IH_MAT_BIOFIBRE_FLORA', TRB:'IH_MAT_AERO_TURBO'};
  const ALLOW = {HD:['B-BALL','H-HEX','R-RAIL'], NK:['B-BALL','X-AXLE'], SH:['X-AXLE','R-RAIL','B-BALL'], WG:['X-AXLE','R-RAIL','H-HEX'], TR:['H-HEX','D-DORM','X-AXLE'], LM:['B-BALL','X-AXLE','R-RAIL']};
  const CONN = ['X-AXLE','B-BALL','R-RAIL','H-HEX','D-DORM'], LODS = ['LOD0_CLAY','LOD1_HERO'];
  const KEYS = ['schema_version','bundle_id','asset_id','staging_group','lod_mode','material_profile','gltf_extras_mapping','dormant_fallback'];
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const say = v => v === undefined ? 'kosong' : typeof v === 'string' ? v : JSON.stringify(v);
  const bundle = (clan, gen) => 'BND-' + String((+gen[1] - 1) * 8 + CLANS.indexOf(clan) + 1).padStart(2, '0') + '-' + clan + '-' + gen;
  const make = o => {
    const id = ['IH', o.clan, o.gen, o.sex, o.slot + o.no, o.conn.replace('-', '')].join('-');
    return {schema_version:'IH-SIDECAR-V2', bundle_id:bundle(o.clan, o.gen), asset_id:id, staging_group:'STAGING_GLB', lod_mode:o.lod, material_profile:MAT[o.clan],
      gltf_extras_mapping:{ih_part_id:id, clan:o.clan, generation:o.gen, gender:o.sex, slot:o.slot, connector:o.conn, accepts:[...ALLOW[o.slot]], state:'active', preserve_pivot_on_export:true},
      dormant_fallback:{connector:'D-DORM', policy:'preserve_D_DORM', notes:'Arsip soket warisan tidak dihapus saat swap lintas-klan'}, swap_candidates:[]};
  };
  const sidecar = d => {
    const e = [], x = obj(d.gltf_extras_mapping), miss = KEYS.filter(k => !(k in d));
    if (miss.length) e.push('Kolom wajib belum ada: ' + miss.join(', '));
    const want = (name, got, exp) => { if (got !== exp) e.push(name + ' berisi ' + say(got) + ', seharusnya ' + exp); };
    if ('schema_version' in d) want('schema_version', d.schema_version, 'IH-SIDECAR-V2');
    if ('staging_group' in d) want('staging_group', d.staging_group, 'STAGING_GLB');
    if ('lod_mode' in d && !LODS.includes(d.lod_mode)) e.push('lod_mode berisi ' + say(d.lod_mode) + ', pilihannya LOD0_CLAY atau LOD1_HERO');
    const m = /^IH-([A-Z]{3})-(G[1-4])-([MF])-(HD|NK|SH|WG|TR|LM)(\d{2})-(XAXLE|BBALL|RRAIL|HHEX|DDORM)$/.exec(d.asset_id);
    if (!m || !CLANS.includes(m[1])) { if ('asset_id' in d) e.push('asset_id ' + say(d.asset_id) + ' tidak mengikuti pola IH-SPK-G3-M-WG01-XAXLE'); }
    else {
      want('bundle_id', d.bundle_id, bundle(m[1], m[2])); want('material_profile', d.material_profile, MAT[m[1]]);
      if ('gltf_extras_mapping' in d) { want('ih_part_id', x.ih_part_id, d.asset_id); want('clan', x.clan, m[1]); want('generation', x.generation, m[2]); want('gender', x.gender, m[3]); want('slot', x.slot, m[4]); want('connector', x.connector, CONN.find(c => c.replace('-', '') === m[6])); }
    }
    if ('gltf_extras_mapping' in d) {
      const al = Object.hasOwn(ALLOW, x.slot) ? ALLOW[x.slot] : null;
      if (!CONN.includes(x.connector)) e.push('Konektor ' + say(x.connector) + ' tidak dikenal');
      else if (al && !al.includes(x.connector)) e.push('Konektor ' + x.connector + ' tidak diizinkan di slot ' + x.slot + ' (' + al.join(', ') + ')');
      if (!Array.isArray(x.accepts)) e.push('Daftar accepts belum ada');
      else if (al) { const bad = x.accepts.filter(c => !al.includes(c)); if (bad.length) e.push('accepts memuat ' + bad.map(say).join(', ') + ' yang tidak diizinkan di slot ' + x.slot); }
      if (!['active','dormant_fallback'].includes(x.state)) e.push('state berisi ' + say(x.state) + ', pilihannya active atau dormant_fallback');
      if (x.preserve_pivot_on_export !== true) e.push('preserve_pivot_on_export harus true');
    }
    if ('dormant_fallback' in d) { const f = obj(d.dormant_fallback); want('dormant_fallback.connector', f.connector, 'D-DORM'); want('dormant_fallback.policy', f.policy, 'preserve_D_DORM'); }
    return e;
  };
  const glb = (buf, id) => {
    const e = [], n = [], v = new DataView(buf);
    if (buf.byteLength < 20 || v.getUint32(0, true) !== 0x46546c67) return {e:['Isi berkas bukan format .glb'], n};
    if (v.getUint32(4, true) !== 2) e.push('Versi glTF bukan 2.0');
    if (v.getUint32(8, true) !== buf.byteLength) e.push('Berkas .glb terpotong atau ukurannya tidak sesuai');
    const len = v.getUint32(12, true); let g;
    try { if (v.getUint32(16, true) !== 0x4e4f534a || 20 + len > buf.byteLength) throw 0; g = obj(JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, len)))); }
    catch (x) { e.push('Bagian JSON di dalam .glb rusak'); return {e, n}; }
    const arr = k => Array.isArray(g[k]) ? g[k].map(obj) : [], acc = arr('accessors'), nodes = arr('nodes');
    let tri = 0; const meshes = arr('meshes');
    meshes.forEach(m => (Array.isArray(m.primitives) ? m.primitives : []).map(obj).forEach(p => {
      const c = +obj(acc[p.indices ?? obj(p.attributes).POSITION]).count || 0, mode = p.mode ?? 4;
      tri += mode === 4 ? Math.floor(c / 3) : mode === 5 || mode === 6 ? Math.max(0, c - 2) : 0;
    }));
    if (!meshes.length) e.push('Tidak ada mesh di dalam .glb'); else n.push(tri.toLocaleString('id-ID') + ' segitiga, ' + meshes.length + ' mesh');
    const ext = (Array.isArray(g.extensionsRequired) ? g.extensionsRequired : []).filter(x => /draco|meshopt|basisu/i.test(x));
    if (ext.length) e.push('Memakai kompresi ' + ext.join(', ') + ' yang tidak bisa dibuka simulator');
    if ([...arr('buffers'), ...arr('images')].some(b => typeof b.uri === 'string' && !b.uri.startsWith('data:'))) e.push('Ada data atau tekstur di berkas terpisah, ekspor ulang sebagai satu .glb');
    const tags = [...nodes, ...meshes].map(o => obj(o.extras).ihSchema).filter(Boolean);
    if (!tags.length) n.push('Metadata ihSchema belum tertanam di .glb, data soket hanya ada di sidecar');
    else if (id && tags.some(t => obj(t).id !== id)) e.push('ihSchema.id di dalam .glb berbeda dari asset_id');
    return {e, n};
  };
  const run = async files => {
    const base = f => f.name.replace(/(\.sidecar)?\.(json|glb)$/i, ''), G = new Map(), list = [], other = [], dup = [];
    const js = []; for (const f of files) { if (/\.glb$/i.test(f.name)) { G.has(base(f)) ? dup.push(f.name) : G.set(base(f), f); } else if (/\.sidecar\.json$/i.test(f.name)) js.push(f); else if (!/_golden_manifest\.json$/i.test(f.name)) other.push(f.name); }
    const used = new Set();
    for (const f of js) {
      const r = {asset_id:null, bundle_id:null, lod_mode:null, connector:null, status:'', errors:[], sidecar:f.name, notes:[]}; list.push(r); let d = null;
      try { d = JSON.parse((await f.text()).replace(/^\uFEFF/, '')); if (!d || typeof d !== 'object' || Array.isArray(d)) throw 0; } catch (x) { d = null; r.errors.push('Isi sidecar bukan JSON yang sah'); }
      if (d) { r.asset_id = d.asset_id ?? null; r.bundle_id = d.bundle_id ?? null; r.lod_mode = d.lod_mode ?? null; r.connector = obj(d.gltf_extras_mapping).connector ?? null; r.errors.push(...sidecar(d)); }
      const g = G.get(base(f));
      if (!g) r.errors.push('Pasangan ' + base(f) + '.glb tidak ada');
      else { used.add(base(f)); const q = glb(await g.arrayBuffer(), r.asset_id); r.errors.push(...q.e); r.notes.push(...q.n); }
    }
    for (const r of list) if (r.asset_id && LODS.includes(r.lod_mode)) {
      const same = list.filter(o => o.asset_id === r.asset_id), want = LODS.find(l => l !== r.lod_mode);
      if (!same.some(o => o.lod_mode === want)) r.errors.push('Pasangan ' + want + ' untuk aset ini belum ada');
      if (same.filter(o => o.lod_mode === r.lod_mode).length > 1) r.errors.push(r.lod_mode + ' untuk aset ini ada lebih dari satu');
    }
    for (const [b, f] of G) if (!used.has(b)) list.push({asset_id:null, bundle_id:null, lod_mode:null, connector:null, status:'', errors:['Pasangan ' + b + '.sidecar.json tidak ada'], sidecar:null, notes:[], glb:f.name});
    list.forEach(r => { r.status = r.errors.length ? 'FAIL' : 'PASS'; });
    return {list, other, dup};
  };
  // Buka .zip hasil ekspor simulator (dan .zip biasa) langsung di browser
  const unzip = async file => {
    const b = await file.arrayBuffer(), v = new DataView(b), out = []; let e = b.byteLength - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('zip');
    let p = v.getUint32(e + 16, true);
    for (let i = v.getUint16(e + 10, true); i > 0; i--) {
      if (v.getUint32(p, true) !== 0x02014b50) throw new Error('zip');
      const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true);
      const name = new TextDecoder().decode(new Uint8Array(b, p + 46, nl)).split('/').pop();
      const from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true);
      p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
      if (!/\.(glb|json)$/i.test(name) || name.startsWith('._')) continue;
      let d = new Blob([new Uint8Array(b, from, size)]);
      if (how === 8) d = await new Response(d.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob(); else if (how) throw new Error('zip');
      out.push(new File([d], name));
    }
    return out;
  };
  const expand = async files => (await Promise.all(files.map(async f => { if (!/\.zip$/i.test(f.name)) return [f]; try { return await unzip(f); } catch (e) { return [f]; } }))).flat();
  const manifest = list => ({schema:'IH-MANIFEST-SYNC-V2', total:list.length, entries:list.map(({notes, ...r}) => r)});
  const sampleGlb = id => {
    let j = JSON.stringify({asset:{version:'2.0'}, scenes:[{nodes:[0]}], nodes:[{mesh:0, extras:{ihSchema:{id}}}], meshes:[{primitives:[{attributes:{POSITION:0}}]}], accessors:[{bufferView:0, componentType:5126, count:3, type:'VEC3', min:[0,0,0], max:[1,1,0]}], bufferViews:[{buffer:0, byteLength:36}], buffers:[{byteLength:36}]});
    while (j.length % 4) j += ' ';
    const b = new ArrayBuffer(28 + j.length + 36), v = new DataView(b), t = new TextEncoder().encode(j);
    [0x46546c67, 2, b.byteLength, j.length, 0x4e4f534a].forEach((x, i) => v.setUint32(i * 4, x, true)); new Uint8Array(b, 20).set(t);
    const o = 20 + j.length; v.setUint32(o, 36, true); v.setUint32(o + 4, 0x004e4942, true); [0,0,0,1,0,0,0,1,0].forEach((x, i) => v.setFloat32(o + 8 + i * 4, x, true));
    return b;
  };
  return {CLANS, ALLOW, LODS, make, expand, run, manifest, sampleGlb};
})();
