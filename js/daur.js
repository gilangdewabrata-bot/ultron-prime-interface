// Daur hidup: empat fase tiap klan, tahap serangga aslinya, dan apa yang diberikan klan itu ke klan berikutnya
(function () {
  'use strict';
  const IH = window.IH, { el, btn } = IH.ui;
  const FASE = ['Baby', 'Teen', 'Adult', 'Elder'];
  // Bentuk fase Teen, sesuai pahatan js/nimfa.js: [tahap serangga, wajah, sayap, badan]
  const TEEN = {
    sparkyA: ['Kumbang rusa yang baru keluar dari pupa', 'Kepala pipih dan lebar. Tanduk muda tumbuh dari dahi.', 'Cangkang baru setengah punggung, jadi belum menutup.', 'Condong ke depan dan bertumpu di ujung kaki, seperti pelari.'],
    sparkyB: ['Kepik yang baru keluar dari pupa', 'Kepala kecil, setengah masuk ke kerah.', 'Kubah cangkang bertotol sudah besar. Sayap tipisnya masih mengintip.', 'Badan ramping yang menggendong kubah seperti ransel.'],
    docbotA: ['Nimfa belalang sembah', 'Kepala segitiga dengan mata besar di kedua sudut.', 'Masih berupa empat tunas di punggung.', 'Empat kaki jangkung. Perutnya melingkar ke atas.'],
    docbotB: ['Nimfa belalang anggrek', 'Mata lonjong dan jambul kelopak di dahi.', 'Masih berupa empat tunas merah muda.', 'Kakinya melebar seperti kelopak, untuk menyamar di bunga.'],
    gearboxA: ['Semut pekerja muda', 'Kepala lebar di bawah helm, rahangnya tumpul.', 'Tidak ada. Semut pekerja memang tidak bersayap.', 'Empat kaki berpiston menopang, dua tangan mengangkat.'],
    gearboxB: ['Tawon muda bertubuh ramping', 'Kepala lonjong, mata besar di samping.', 'Masih berupa empat tunas.', 'Kaki jangkung dan pinggang sangat ramping.'],
    melodyA: ['Nimfa tonggeret', 'Dahi menggembung bergaris, dengan tiga mata kecil.', 'Sayap tipis baru keluar dari bantalannya.', 'Bungkuk. Tangan penggalinya menjadi pengeras suara.'],
    melodyB: ['Ngengat sutra yang keluar dari kepompong', 'Pipi berbulu dan antena seperti sisir.', 'Masih pendek dan lemas, menunggu mengembang.', 'Separuh badannya masih di dalam kepompong.'],
    pixelA: ['Tawon kristal muda', 'Mata majemuk dari banyak bidang.', 'Empat sayap prisma yang masih pendek.', 'Melayang miring. Perutnya melengkung ke bawah.'],
    pixelB: ['Calon ratu lebah di sel sarang', 'Dagu ramping dan mahkota kristal yang mulai tumbuh.', 'Empat sayap kecil.', 'Perutnya masih di dalam sel segi enam.'],
    novaA: ['Larva kunang-kunang', 'Berlindung di bawah tudung lebar.', 'Baru dua tunas kecil.', 'Sepuluh perisai pipih di punggung, lentera di ekor.'],
    novaB: ['Kunang-kunang yang baru bisa terbang', 'Tudungnya menjuntai seperti ekor komet.', 'Empat sayap ramping.', 'Melayang. Perut lenteranya melengkung ke depan.'],
    floraA: ['Nimfa serangga daun', 'Kepala lonjong dengan telinga daun.', 'Dua kelopak kecil.', 'Perutnya selembar daun lebar, kakinya bercuping daun.'],
    floraB: ['Kupu-kupu yang baru keluar dari krisalis', 'Mata bulat besar dan belalai yang tergulung.', 'Sudah lebar, berdiri tegak supaya cepat kering.', 'Badan langsing di atas empat kaki tipis.'],
    turboA: ['Nimfa capung di dalam air', 'Mata raksasa. Rahang topengnya terlipat di bawah dagu.', 'Empat rotor kecil bergelang pelindung.', 'Rendah dan lebar, dengan tiga pendorong di ekor.'],
    turboB: ['Nimfa capung jarum di dalam air', 'Kepala palu, mata di kedua ujungnya.', 'Empat rotor kecil di tangkai panjang.', 'Badan jarum yang melayang, tiga insang daun di ekor.']
  };
  // Bentuk fase Elder, sesuai pahatan js/sesepuh.js. Serangga asli tidak punya tahap ini.
  const ELDER = {
    sparkyA: ['Raja Cahaya bertubuh kumbang Hercules', 'Mahkota tanduk bertemu tanduk dada, membentuk lengkung petir.', 'Enam sayap bilah emas dan cangkang emas halus.', 'Mendatar di atas empat kaki, seperti takhta yang bisa berjalan.'],
    sparkyB: ['Raja Cahaya di atas bola matahari', 'Mahkota emas di kepala yang kecil.', 'Enam sayap pelangi, terbuka seperti kipas.', 'Skarab yang duduk di bola matahari anyaman emas.'],
    docbotA: ['Tabib Agung, belalang daun yang melayang', 'Antena panjang dan cincin halo tipis.', 'Empat sayap pengikat dan perisai zamrud.', 'Duduk bersila di udara, jadi pasien kecil tidak perlu mendongak.'],
    docbotB: ['Tabib Agung, belalang biola', 'Jambul tegak di dalam cincin halo.', 'Sayap kristal yang jatuh seperti gaun.', 'Tinggi dan sangat ramping, dengan dua cakram di bahu.'],
    gearboxA: ['Kepala Tukang Agung, semut kura-kura', 'Helm tembaga berlampu, dengan roda gigi besar di belakangnya.', 'Tidak ada. Punggungnya dipakai untuk kota kecil.', 'Bengkel berjalan di atas empat kaki tiang.'],
    gearboxB: ['Kepala Tukang Agung, semut akrobat', 'Kepala lonjong di bawah cahaya lampu madu.', 'Empat sayap tipis yang terlipat ke belakang.', 'Perutnya melengkung lewat atas kepala dan menjadi lampu.'],
    melodyA: ['Penyanyi Agung, tonggeret', 'Batang pohon kecil di kepala, berisi lima bola nada.', 'Empat piringan suara.', 'Bergaun lonceng. Bandulnya menyala di dalam.'],
    melodyB: ['Penyanyi Agung, ngengat sutra', 'Mahkota emas dan antena bulu.', 'Empat sayap pelangi bertotol.', 'Duduk di kepompong yang tergantung di kecapi bulan sabit.'],
    pixelA: ['Penjaga Arsip Rahasia, sarang kristal', 'Kubus di dalam kubus berputar di atas kepala.', 'Empat sayap kristal besar.', 'Badannya susunan laci segi enam. Sebagian laci melayang lepas.'],
    pixelB: ['Penjaga Arsip Rahasia, ratu lebah', 'Tujuh prisma menjadi mahkota.', 'Empat sayap kristal panjang.', 'Ekornya untaian kristal berbentuk angka delapan, tanpa awal dan akhir.'],
    novaA: ['Pembaca Bintang, observatorium kunang-kunang', 'Topi lebar di bawah teropong besar.', 'Dua sayap nebula.', 'Kubah di punggung, lentera di perut, dan kaki tiga penyangga.'],
    novaB: ['Pembaca Bintang, cacing cahaya', 'Mahkota bulan sabit dengan satu bintang.', 'Empat sayap nebula.', 'Ekor panjangnya melingkar menjadi galaksi tempat ia bersila.'],
    floraA: ['Pohon Bijak, belalang daun', 'Helm kulit kayu dengan janggut lumut.', 'Empat sayap daun di bawah kanopi bertingkat.', 'Batang redwood berpintu, berjendela, dan berjalan dengan akar.'],
    floraB: ['Ratu Kanopi, bunga lonceng terbalik', 'Mahkota kelopak di bawah payung daun.', 'Empat sayap kelopak bercahaya.', 'Melayang. Gaunnya bunga, dengan benang sari yang menyala.'],
    turboA: ['Penata Rute Agung, capung raksasa', 'Mata besar dan kacamata penerbang emas.', 'Delapan sayap sebagai delapan arah mata angin.', 'Giroskop hidup. Ekornya lurus seperti unting-unting.'],
    turboB: ['Penata Rute Agung, capung helikopter', 'Kacamata emas, tanduk lembut, dan kumis naga.', 'Delapan sayap, makin kecil ke arah ekor.', 'Layang-layang naga dengan ekor panjang berkelok.']
  };
  const LAIN = {
    0: ['Baru menetas', 'Kepala besar dan mata bulat.', 'Baru tunas, atau tertutup cangkang bayi.', 'Pendek dan montok. Bentuknya sudah mengikuti serangganya.'],
    2: ['Serangga dewasa', 'Mata menyipit dan kepala lebih kecil dibanding badan.', 'Sayap dan cangkang mencapai ukuran penuh.', 'Tegak dan kuat, membawa alat kerja klannya.']
  };
  // ke: klan penerima. Rantai ini kembali ke Sparky.
  const ALAM = {
    sparky: { ke: 'gearbox', fakta: 'Larva kumbang rusa hidup bertahun-tahun di kayu lapuk.', beri: 'Kayu lapuk berubah menjadi tanah gembur yang mudah digali semut.' },
    gearbox: { ke: 'flora', fakta: 'Lorong semut membawa udara dan air ke dalam tanah.', beri: 'Biji ikut terbawa semut, lalu tumbuh menjadi tanaman baru untuk ulat dan kupu-kupu.' },
    flora: { ke: 'pixel', fakta: 'Kupu-kupu memompa cairan ke sayapnya supaya mengembang.', beri: 'Serbuk sari berpindah saat ia minum nektar, jadi bunga untuk lebah terus ada.' },
    pixel: { ke: 'melody', fakta: 'Larva lebah tumbuh di sel lilin segi enam.', beri: 'Bunga yang diserbuki menjadi biji, lalu pohon tempat tonggeret tinggal.' },
    melody: { ke: 'nova', fakta: 'Nimfa tonggeret bisa bertahun-tahun di bawah tanah, minum cairan akar.', beri: 'Lubang keluarnya membuat air hujan meresap. Larva kunang-kunang suka tanah lembap.' },
    nova: { ke: 'turbo', fakta: 'Larva kunang-kunang sudah bisa menyala sebelum bisa terbang.', beri: 'Kunang-kunang pergi dari tempat yang kotor. Cahayanya menandai air yang baik untuk nimfa capung.' },
    turbo: { ke: 'docbot', fakta: 'Nimfa capung melesat dengan menyemburkan air dari ekornya.', beri: 'Nimfa capung memakan jentik. Nyamuk berkurang, jadi klinik Doc-Bot lebih tenang.' },
    docbot: { ke: 'sparky', fakta: 'Belalang sembah berganti kulit beberapa kali sebelum bersayap.', beri: 'Ia menjaga jumlah pemakan daun, jadi pohon bisa tumbuh tua dan kelak menjadi rumah kumbang.' }
  };
  // Tekstur khas spesies, sama dengan yang dipahat js/kulit.js
  const kulit = (k, f) => { const K = IH.kulit.KULIT[k]; return k.startsWith('sparky') && !f ? 'Masih polos. Motifnya baru muncul setelah remaja.' : `${K.nama}. ${K.cerita}`; };
  const klan = (id) => DOORS.findIndex((d) => d.id === id);
  const kunci = () => [currentDoorIdx, getShownPhaseIdx(), currentVariant].join();
  let terakhir = '';

  function build(box) {
    terakhir = kunci();
    const di = currentDoorIdx, d = DOORS[di], A = ALAM[d.id];
    if (!A) {
      box.append(el('p', 'ih-note', 'Pintu 9 sampai 12 berisi gabungan robot, jadi tidak punya daur hidup sendiri. Pilih satu klan.'));
      const r = el('div', 'ih-row'); DOORS.slice(0, 8).forEach((x, i) => r.append(btn(x.name, '', () => IH.openStage(i, 1, currentVariant)))); box.append(r); return;
    }
    const f = getShownPhaseIdx(), T = (f === 1 ? TEEN : f === 3 ? ELDER : 0)[d.id + currentVariant] || LAIN[f];
    const baris = el('div', 'ih-daur'); baris.setAttribute('role', 'group'); baris.setAttribute('aria-label', 'Fase ' + d.name);
    FASE.forEach((n, i) => {
      const b = el('button'); b.type = 'button'; b.id = 'ih-daur-' + i; b.setAttribute('aria-pressed', String(i === f));
      const g = el('img'); g.src = `img/${IH.ART[di]}-${i + 1}${currentVariant}.webp`; g.alt = ''; b.append(g, el('span', '', n));
      b.addEventListener('click', () => { if (!isEvolving) document.querySelector(`.phase-btn[data-phase="${i}"]`).click(); });
      baris.append(b);
    });
    box.append(baris, el('div', 'ih-label', T[0]));
    const dl = el('dl', 'ih-ubah'); [['Wajah', T[1]], ['Sayap', T[2]], ['Badan', T[3]], ['Kulit', kulit(d.id + currentVariant, f)]].forEach(([k, v]) => dl.append(el('dt', '', k), el('dd', '', v))); box.append(dl);
    if (f === 3) box.append(el('p', 'ih-note', 'Elder adalah tahap khusus Hub. Serangga asli berhenti di tahap dewasa.'));
    box.append(el('div', 'ih-label', 'Di alam'), el('p', 'ih-note', A.fakta));
    const k = klan(A.ke), dari = Object.keys(ALAM).find((x) => ALAM[x].ke === d.id), j = klan(dari);
    box.append(el('div', 'ih-label', `${d.name} memberi ke ${DOORS[k].name}`), el('p', 'ih-note', A.beri));
    box.append(el('div', 'ih-label', `${d.name} menerima dari ${DOORS[j].name}`), el('p', 'ih-note', ALAM[dari].beri));
    const r = el('div', 'ih-row');
    r.append(btn('Buka ' + DOORS[k].name, 'gold', () => IH.openStage(k, f, currentVariant)), btn('Buka ' + DOORS[j].name, '', () => IH.openStage(j, f, currentVariant)));
    r.children[0].id = 'ih-daur-ke'; r.children[1].id = 'ih-daur-dari';
    box.append(r);
  }
  IH.on('frame', () => { if (IH.ui.openId === 'daur' && !isEvolving && kunci() !== terakhir) IH.ui.refresh('daur'); });
  IH.ui.register({ id: 'daur', label: 'Daur hidup', title: 'Empat fase dan lingkarannya', build });
  IH.daur = { ALAM, TEEN, ELDER };
})();
