    // =========================================================================
    // INFINITE HUB UNIVERSE v11.9.0 (Bongkar pasang di atas v11.8.0): gabungan v10.0 (skor, semesta, sutradara, bengkel, uji batas) dan v9.5.0 (pahatan baru, ekspor .GLB, tukar part)
    // Dasar: v9.0.4 (PART 9/9 FINAL: SPARKY–TURBO A+B + PINTU 12 MEGA-BABY TITAN SCULPTED + CINEMATIC FRAMING + STABILITAS dari v7.0)
    // Organic Sculpted Geometry Engine + Sparky Opsi A (Baby/Teen/Adult/Elder)
    // =========================================================================

    const DOORS = [
      {
        id: 'sparky', door: 1, name: 'Sparky', species: 'Electric Stag Beetle',
        hex: '#facc15',
        palA: { primary: 0xfacc15, secondary: 0x0284c7, core: 0x38bdf8, wing: 0xfde047 },
        palB: { primary: 0xeaa30c, secondary: 0xec4899, core: 0xfef08a, wing: 0x93c5fd },
        workplace: 'Menara Pembangkit Inti (Core Power Hub)',
        titleA: 'Option A: Stag Beetle Titan (Male/Dynamo)',
        titleB: 'Option B: Jewel Beetle Valkyrie (Female/Speed)',
        elder: {
          title: 'Raja Cahaya (Penjaga Cahaya Inti), ketua Dewan',
          location: 'Menara Inti (Core Tower)',
          accessory: 'Tongkat sirkuit, jubah cahaya, reaktor dada emas hangat'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Bzzzt-hihi! Percikan kecil siap nyalain lampu!"', desc: 'Bayi kumbang rusa kuning gemoy berantena petir imut, mata biru LED ramah, dan cangkang mengilap bulat.', tags: ['Kumbang Rusa', 'Antena Petir', 'Ramah Anak'] },
          { title: 'FASE 2 TEEN', voice: '"Colokin semangatnya, ZAP, kita mulai!"', desc: 'Remaja ceria dan berani mencoba duluan dengan reaktor dada bersinar, tanduk muda, dan sayap elytra neon.', tags: ['Dash-Zap', 'Reaktor Dada', 'Elytra Neon'] },
          { title: 'FASE 3 ADULT • Insinyur Daya Utama', voice: '"Tunggu, aku tanya dulu. Kamu butuh lampu, atau butuh ditemani?"', desc: 'Opsi A: Stag Beetle Titan ber-rahang tanduk listrik konduktor & koil Tesla bahu. Opsi B: Noble Valkyrie ramping bersayap prisma dan bilah energi.', tags: ['Tanduk Konduktor', 'Koil Tesla', 'Bilah Valkyrie'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Setiap cahaya besar bermula dari satu percikan kecil."', desc: 'Penjaga Cahaya Inti berzirah emas halus bercahaya yang ramah dan tenang, mahkota tanduk petir, reaktor dada emas hangat, tepat 6 sayap bilah emas (Opsi A) atau 6 sayap pelangi prismatik (Opsi B), tongkat sirkuit, dan jubah cahaya.', tags: ['Ketua Dewan', '6 Sayap Kalibrasi', 'Menara Inti'] }
        ]
      },
      {
        id: 'docbot', door: 2, name: 'Doc-Bot', species: 'Medical Bio-Mantis',
        hex: '#38bdf8',
        palA: { primary: 0xdbe5f0, secondary: 0x06b6d4, core: 0x22d3ee, wing: 0x34d399 },
        palB: { primary: 0xe4ecf5, secondary: 0xd4af37, core: 0x67e8f9, wing: 0xa5f3fc },
        workplace: 'Klinik Bio-Sains Steril (Healing Lab)',
        titleA: 'Option A: Tactical Neural Guardian (Male/Defender)',
        titleB: 'Option B: Ethereal Seraphic Healer (Female/Surgeon)',
        elder: {
          title: 'Tabib Agung',
          location: 'Taman Penyembuh (Healing Sanctuary)',
          accessory: 'Visor biru cyber, buku catatan kesehatan Hub holografik melayang'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Sini periksa senyumnya — empuk, lembut sekali!"', desc: 'Bayi belalang medis putih-cyan dengan senyum LED bercahaya, sarung tangan busa pelindung empuk, dan perut belalang bulat.', tags: ['Foam Mitts', 'Glowing Smile', 'Ramah Anak'] },
          { title: 'FASE 2 TEEN', voice: '"Senyum lebar, gigi sehat, hati senang!"', desc: 'Remaja tenang dan teliti dengan visor biru holografik, lambang plus di dada, dan pemindai mungil yang bersahabat.', tags: ['Scan', 'Visor Holografik', 'Lambang Plus'] },
          { title: 'FASE 3 ADULT • Dokter Bedah Steril', voice: '"Aku tutup dulu, ya. Nanti kita buka sama-sama."', desc: 'Opsi A: Tactical Surgeon berzirah putih-teal dengan pilon bahu penyaring HEPA & modul bedah lipat. Opsi B: Seraphic Healer ekstra ramping bertanduk V + salib medis `+` melayang & cincin sanitasi sonik.', tags: ['Salib Medis +', 'Sonic Rings', 'Bedah Steril'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Tarik napas pelan, semuanya akan baik-baik saja."', desc: 'Tabib Agung bervisor biru cyber lembut, membawa buku catatan kesehatan Hub holografik melayang di dekat tangan kiri, 4 sayap pengikat & perisai energi zamrud raksasa (Opsi A), atau sayap kristal halus (Opsi B).', tags: ['Tabib Agung', '4 Sayap Pengikat', 'Taman Penyembuh'] }
        ]
      },
      {
        id: 'gearbox', door: 3, name: 'Gearbox', species: 'Builder Ant Mecha',
        hex: '#22c55e',
        palA: { primary: 0x4d7c0f, secondary: 0xb4692a, core: 0xfbbf24, wing: 0x84cc16 },
        palB: { primary: 0x78553a, secondary: 0x1f93b3, core: 0x14b8a6, wing: 0x5eead4 },
        workplace: 'Bengkel Konstruksi & Galangan Baja (Forge Workshop)',
        titleA: 'Option A: Heavy Industrial Forge (Male/Builder)',
        titleB: 'Option B: Sleek Precision Scout (Female/Worker)',
        elder: {
          title: 'Kepala Tukang Agung',
          location: 'Benteng Bengkel (Forge Citadel)',
          accessory: 'Peta bangunan holografik, roda gigi dada bercahaya, lengan tembaga mengilap'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Tumpuk-tumpuk balok! Ayo bangun jembatan mainan!"', desc: 'Bayi semut pekerja kokoh memakai helm proyek mainan, mata bulat cerah, dan perut semut hijau-tembaga.', tags: ['Helm Proyek', 'Semut Pekerja', 'Kokoh Imut'] },
          { title: 'FASE 2 TEEN', voice: '"Satu balok, satu langkah, pasti jadi!"', desc: 'Remaja tekun dan jujur dengan roda gigi di dada, lengan penopang hidrolik muda, dan helm proyek cerah.', tags: ['Hoist', 'Roda Gigi Dada', 'Hidrolik Muda'] },
          { title: 'FASE 3 ADULT • Kepala Konstruksi Berat', voice: '"Kalau retak, kita betulkan bareng. Jangan dirobohkan."', desc: 'Opsi A: Heavy Forge 4 lengan dengan capit hidrolik kokoh, derek bahu, dan roda gigi dada. Opsi B: Scout Semut-Tawon 4 lengan gesit bersayap presisi.', tags: ['4 Lengan Hidrolik', 'Derek Bahu', 'Forge Workshop'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Bangunan yang baik berdiri untuk generasi berikutnya."', desc: 'Kepala Tukang Agung berlengan tembaga mengilap hangat dengan sendi cahaya amber lembut, bor spiral simbolik yang berputar tenang, roda gigi dada bercahaya, dan peta bangunan holografik melayang.', tags: ['Kepala Tukang Agung', 'Tembaga Hangat', 'Benteng Bengkel'] }
        ]
      },
      {
        id: 'melody', door: 4, name: 'Melody', species: 'Resonance Cicada & Silk Moth',
        hex: '#f472b6',
        palA: { primary: 0x8b3fb0, secondary: 0xa86a30, core: 0xf59e0b, wing: 0xd97706 },
        palB: { primary: 0xe8609f, secondary: 0xdbd3e8, core: 0xe879f9, wing: 0x8b5cf6 },
        workplace: 'Amfiteater Gema (Echo Stage)',
        titleA: 'Option A: Cicada Sonic Bass (Male/Resonator)',
        titleB: 'Option B: Silk Moth Cymatic Harmony (Female/Diva)',
        elder: {
          title: 'Penyanyi Agung',
          location: 'Panggung Gema (Echo Amphitheater)',
          accessory: 'Halo cakram suara, jubah sutra bio-fiber bercahaya'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"La-la-la! Dengar gelembung nadanya meletup!"', desc: 'Opsi A: Speaker-Bot bulat menggemaskan bergagang atas. Opsi B: Peri ngengat sutra pink berbulu lembut bersayap gelembung bening.', tags: ['Speaker-Bot', 'Ngengat Sutra', 'Gelembung Nada'] },
          { title: 'FASE 2 TEEN', voice: '"Dengar iramanya? Ayo ikut bernyanyi!"', desc: 'Remaja ekspresif dan ramah dengan sayap tipis berkilau serta empat cakram suara pink yang melayang harmonis.', tags: ['Glide', 'Cakram Suara', 'Peka Irama'] },
          { title: 'FASE 3 ADULT • Konduktor Gelombang Sonik', voice: '"Sebentar, kita diam dulu. Sunyi juga bagian dari lagu."', desc: 'Opsi A: Cicada Resonator bermembran dada tymbal berdenyut & subwoofer lengan. Opsi B: Celestial Silk Moth berantena bulu lembut & cincin gelombang cymatic.', tags: ['Membran Tymbal', 'Cincin Cymatic', 'Echo Stage'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Tidurlah, Hub, nadanya akan menjagamu."', desc: 'Penyanyi Agung penuh kasih penjaga lagu seluruh Hub, berhias halo cakram suara bercahaya, jubah sutra bio-fiber lembut, sayap cakram suara raksasa (Opsi A) atau mahkota emas & sayap pelangi (Opsi B).', tags: ['Penyanyi Agung', 'Jubah Sutra', 'Panggung Gema'] }
        ]
      },
      {
        id: 'pixel', door: 5, name: 'Pixel', species: 'Crystal Bee 4D',
        hex: '#06b6d4',
        palA: { primary: 0x0590ae, secondary: 0x7e22ce, core: 0xffffff, wing: 0x38d0ea },
        palB: { primary: 0x0e9fbf, secondary: 0x8b5cf6, core: 0xf5b8fb, wing: 0x4fd1ea },
        workplace: 'Labirin Kristal 4D (Prism Vault)',
        titleA: 'Option A: Cyber-Hornet Explorer (Male/Archive)',
        titleB: 'Option B: Crystal Queen Swarm (Female/Matrix)',
        elder: {
          title: 'Penjaga Arsip Rahasia',
          location: 'Perpustakaan Tersembunyi (Hidden Archive)',
          accessory: 'Kisi kristal arsip melayang, titik cahaya cyan mengorbit'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Bip-bip... CILUKBA! Lampu pantatku ketahuan lagi!"', desc: 'Bayi lebah kristal 60% cyan transparan, 30% ungu, 10% LED putih dengan Bola Cilukba & Lampu Pantat Heksagon (Opsi A) atau Lampu Hati Kristal (Opsi B).', tags: ['Lampu Heksagon', 'Bola Cilukba', 'Rasio 60/30/10'] },
          { title: 'FASE 2 TEEN', voice: '"Cilukba! Ada rahasia di sini!"', desc: 'Remaja usil dan penuh rasa ingin tahu bertubuh kristal heksagonal cyan dengan pelat kristal melayang dan titik cahaya yang bisa berpecah.', tags: ['Shimmer-Split', 'Pelat Heksagon', 'Nano-Swarm'] },
          { title: 'FASE 3 ADULT • Spesialis Nano-Reparasi 4D', voice: '"Rahasia boleh kusimpan. Yang bahaya, kuceritakan."', desc: 'Opsi A: Cyber-Hornet berkisi heksagonal, perisai nano-binder lengan, & 4 sayap prisma. Opsi B: Crystal Queen bermahkota paku kristal & rok pecahan cahaya.', tags: ['Nano-Binder', 'Tiara Kristal', 'Prism Vault'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Rahasia terbaik menunggu yang sabar mencari."', desc: 'Penjaga Arsip Rahasia bertangan terbuka bersahabat dengan inti dada cyan-putih bercahaya hangat, 4 sayap kristal besar, kisi kristal arsip melayang, dan titik cahaya cyan mengorbit di kedua opsi.', tags: ['Penjaga Arsip', 'Inti Cyan Hangat', 'Perpustakaan Tersembunyi'] }
        ]
      },
      {
        id: 'nova', door: 6, name: 'Nova', species: 'Cosmic Space Firefly',
        hex: '#818cf8',
        palA: { primary: 0x4a48b8, secondary: 0xc97b06, core: 0xfacc15, wing: 0x60a5fa },
        palB: { primary: 0x6a58d6, secondary: 0x8b3fd9, core: 0xfde047, wing: 0x818cf8 },
        workplace: 'Observatorium Antariksa (Space-Lab Dome)',
        titleA: 'Option A: Stellar Graviton Guardian (Male/Astronomer)',
        titleB: 'Option B: Celestial Aurora Beacon (Female/Starry Night)',
        elder: {
          title: 'Pembaca Bintang',
          location: 'Observatorium Antariksa (Space-Lab)',
          accessory: 'Peta bintang holografik, teleskop orbital, lentera foton hangat'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Bintang kecil kelap-kelip... ayo tidur nyenyak!"', desc: 'Bayi kunang-kunang antariksa berbentuk pir lembut dengan perut lentera cahaya bintang hangat yang menenangkan.', tags: ['Lentera Bintang', 'Kunang-Kunang', 'Hangat Lembut'] },
          { title: 'FASE 2 TEEN', voice: '"Lihat bintang itu? Aku tahu jalan ke sana!"', desc: 'Pemimpi lembut penuh rasa ingin tahu pada langit malam, membawa teleskop mini, kacamata optik bintang, dan lentera foton hangat.', tags: ['Hover-Gaze', 'Teleskop Mini', 'Lentera Foton'] },
          { title: 'FASE 3 ADULT • Astronom & Pengendali Gravitasi', voice: '"Ini cahaya pinjaman. Besok kukembalikan, dan aku bilang terima kasih."', desc: 'Opsi A: Graviton Guardian berteleskop orbital kembar di bahu & reaktor foton dada. Opsi B: Aurora Beacon berjubah sayap nebula berbintang & halo konstelasi.', tags: ['Teleskop Orbital', 'Jubah Nebula', 'Space-Lab'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Setiap bintang punya cerita, mari kubacakan."', desc: 'Pembaca Bintang anggun pembuat peta bintang Hub, membawa peta bintang holografik melayang, teleskop orbital, lentera foton hangat di sabuk, matahari fusi raksasa (Opsi A) atau 3 galaksi spiral (Opsi B).', tags: ['Pembaca Bintang', 'Peta Bintang', 'Observatorium'] }
        ]
      },
      {
        id: 'flora', door: 7, name: 'Flora', species: 'Botanical Leaf-Insect & Butterfly',
        hex: '#10b981',
        palA: { primary: 0x1f9150, secondary: 0x6f9a24, core: 0x10b981, wing: 0x16a34a },
        palB: { primary: 0x12a077, secondary: 0xd94f8c, core: 0x34d399, wing: 0xe879a9 },
        workplace: 'Rumah Kaca Kanopi (Eco-Garden Dome)',
        titleA: 'Option A: Verdant Canopy Guardian (Male/Leaf-Insect)',
        titleB: 'Option B: Solar Flora Regenerator (Female/Butterfly)',
        elder: {
          title: 'Pohon Bijak',
          location: 'Pohon Besar di Taman Botani (Eco-Garden)',
          accessory: 'Mahkota kanopi daun bercahaya, sayap kelopak bio-luminesen'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Siram-siram tunasnya, hihi — mekarlah bunga!"', desc: 'Opsi A: Ulat botani hijau gemoy dengan tunas kepala & teko siram daun. Opsi B: Peri kupu-kupu taman bermahkota bunga pastel.', tags: ['Teko Siram Daun', 'Tunas Hijau', 'Peri Taman'] },
          { title: 'FASE 2 TEEN', voice: '"Sabar ya, tunas, kamu pasti mekar!"', desc: 'Remaja sabar, lembut, dan riang merawat apa pun yang tumbuh dengan sayap kelopak, teko siram daun, dan antena kuncup bunga.', tags: ['Bloom', 'Sayap Kelopak', 'Antena Kuncup'] },
          { title: 'FASE 3 ADULT • Penjaga Ekosistem Bioma', voice: '"Bilang kalau kamu haus, ya. Aku juga akan bilang."', desc: 'Opsi A: Serangga Daun berpanel surya bahu & 2 perisai daun botani raksasa. Opsi B: Ratu Kupu-Kupu bersayap kelopak kaca patri & antena ujung bunga.', tags: ['Panel Surya', 'Sayap Kaca Patri', 'Eco-Garden'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Akar yang dalam tak takut badai."', desc: 'Pohon Bijak teduh pelindung seluruh kehidupan taman: Titan Pohon Redwood bertubuh batang kayu & kanopi daun raksasa bercahaya (Opsi A), atau Ratu Kanopi bersayap kelopak bio-luminesen & aura flora (Opsi B).', tags: ['Pohon Bijak', 'Kanopi Bercahaya', 'Taman Botani'] }
        ]
      },
      {
        id: 'turbo', door: 8, name: 'Turbo', species: 'Supersonic Dragonfly',
        hex: '#f97316',
        palA: { primary: 0xf0701a, secondary: 0x475569, core: 0x0284c7, wing: 0xfb923c },
        palB: { primary: 0x1696b4, secondary: 0xe86a76, core: 0x0891b2, wing: 0x38bdf8 },
        workplace: 'Menara Koridor Langit (Smart-City Skyport)',
        titleA: 'Option A: Supersonic Vector Interceptor (Male/Racer)',
        titleB: 'Option B: Aero-Glide Navigator (Female/Courier)',
        elder: {
          title: 'Penata Rute Agung',
          location: 'Menara Navigasi (Smart City)',
          accessory: 'Kompas rute holografik, kacamata aviator elder, sayap giroskopik'
        },
        phases: [
          { title: 'FASE 1 BABY', voice: '"Wuuush! Paket senyum tiba tepat waktu!"', desc: 'Opsi A: Drone capung bersepatu roda dengan bendera `"TURBO"`. Opsi B: Bayi capung jarum toska berkacamata aviator besar.', tags: ['Sepatu Roda', 'Bendera TURBO', 'Aviator Imut'] },
          { title: 'FASE 2 TEEN', voice: '"Siap meluncur, jalur tercepat milikku!"', desc: 'Remaja lincah, setia pada teman, dan suka tantangan dengan kacamata aviator besar serta empat sayap rotor.', tags: ['Dart', 'Kacamata Aviator', '4 Sayap Rotor'] },
          { title: 'FASE 3 ADULT • Kepala Logistik Udara', voice: '"Rem dulu. Teman di belakang belum sampai."', desc: 'Opsi A: Interceptor oranye-abu dengan 2 pod pendorong vektor bahu & 4 sayap serbu. Opsi B: Navigator ramping toska-koral dengan 2 Kompas Rute Hologram melayang.', tags: ['Vector Thrusters', 'Kompas Rute', 'Skyport'] },
          { title: 'FASE 4 ELDER • Dewan Sesepuh', voice: '"Jalan terbaik bukan yang tercepat, tapi yang membawa semua pulang."', desc: 'Penata Rute Agung dalam postur melayang tenang dan presisi, memakai kacamata aviator emas elder, kompas rute holografik besar, 8 sayap capung giroskopik, dan pita angin cahaya lembut.', tags: ['Penata Rute Agung', 'Pita Angin Tenang', 'Menara Navigasi'] }
        ]
      },
      {
        id: 'duet9', door: 9, name: 'Sparky + Doc', species: 'Duet Energi & Steril',
        isDuet: true, pair: [0, 1], hex: '#38bdf8',
        palA: { primary: 0xfacc15, secondary: 0x06b6d4, core: 0x38bdf8, wing: 0x67e8f9 },
        palB: { primary: 0xfde047, secondary: 0xd4af37, core: 0x67e8f9, wing: 0xa5f3fc },
        workplace: 'Jembatan Daya & Klinik (Hub Sector A)',
        titleA: 'Panggung Duet Pintu 9 — Opsi A', titleB: 'Panggung Duet Pintu 9 — Opsi B',
        phases: [
          { title: 'DUET BABY', voice: '"ZAP + Senyum Sehat! Duet pembuka siap bermain!"', desc: 'Sparky dan Doc-Bot tampil berdampingan dengan jembatan cahaya biru-emas untuk membandingkan siluet kumbang bulat vs belalang ramping.', tags: ['Pintu 9 Duet', 'Energi + Medis', 'Kontras Siluet'] },
          { title: 'DUET TEEN', voice: '"Semangat menyala, hati selalu aman!"', desc: 'Kolaborasi remaja penuh semangat antara penggerak energi dan penjaga kesehatan.', tags: ['Duet Teen', 'Dash-Zap + Scan'] },
          { title: 'DUET ADULT', voice: '"Kamu yang menyalakan, aku yang menjaga."', desc: 'Perbandingan langsung postur gagah Stag Beetle vs keanggunan presisi Bio-Mantis.', tags: ['Duet Adult', 'Core + Clinic'] },
          { title: 'DUET ELDER', voice: '"Cahaya dan ketenangan menjaga seluruh Hub."', desc: 'Raja Cahaya dan Tabib Agung berdiri berdampingan memancarkan keteduhan Dewan Sesepuh.', tags: ['Dewan Sesepuh', 'Raja Cahaya + Tabib'] }
        ]
      },
      {
        id: 'duet10', door: 10, name: 'Gear + Melo', species: 'Duet Struktur & Harmoni',
        isDuet: true, pair: [2, 3], hex: '#e879f9',
        palA: { primary: 0x4d7c0f, secondary: 0xa855f7, core: 0xf472b6, wing: 0xfdba74 },
        palB: { primary: 0x78553a, secondary: 0xf9a8d4, core: 0xe879f9, wing: 0xc4b5fd },
        workplace: 'Galangan Akustik (Hub Sector B)',
        titleA: 'Panggung Duet Pintu 10 — Opsi A', titleB: 'Panggung Duet Pintu 10 — Opsi B',
        phases: [
          { title: 'DUET BABY', voice: '"Bangun panggung sambil bernyanyi bersama!"', desc: 'Gearbox membangun panggung sementara Melody mengisi udara dengan gelembung nada ceria.', tags: ['Pintu 10 Duet', 'Struktur + Musik'] },
          { title: 'DUET TEEN', voice: '"Satu balok, satu nada, jadi mahakarya!"', desc: 'Harmoni kerja keras dan irama ceria generasi remaja Infinite Hub.', tags: ['Duet Teen', 'Hoist + Glide'] },
          { title: 'DUET ADULT', voice: '"Kamu membangun, aku mengisinya dengan lagu."', desc: 'Empat lengan hidrolik Gearbox bersanding dengan sayap resonator Melody.', tags: ['Duet Adult', 'Forge + Echo'] },
          { title: 'DUET ELDER', voice: '"Karya abadi selalu punya irama yang menjaganya."', desc: 'Kepala Tukang Agung dan Penyanyi Agung dari Dewan Sesepuh.', tags: ['Dewan Sesepuh', 'Tembaga + Sutra'] }
        ]
      },
      {
        id: 'duet11', door: 11, name: 'Pixel + Turbo', species: 'Duet Dimensi & Rute',
        isDuet: true, pair: [4, 7], hex: '#22d3ee',
        palA: { primary: 0x06b6d4, secondary: 0xf97316, core: 0x67e8f9, wing: 0xfdba74 },
        palB: { primary: 0x67e8f9, secondary: 0x14b8a6, core: 0xf5d0fe, wing: 0xa5f3fc },
        workplace: 'Koridor Portal Langit (Hub Sector C)',
        titleA: 'Panggung Duet Pintu 11 — Opsi A', titleB: 'Panggung Duet Pintu 11 — Opsi B',
        phases: [
          { title: 'DUET BABY', voice: '"Cilukba di ujung lintasan — wuuush!"', desc: 'Pixel mencari celah rahasia sementara Turbo meluncur lincah membawa bendera ceria.', tags: ['Pintu 11 Duet', '4D + Kecepatan'] },
          { title: 'DUET TEEN', voice: '"Temukan jalur rahasia, meluncur bersama!"', desc: 'Duet penjelajah paling gesit yang menguasai ruang dan rute.', tags: ['Duet Teen', 'Shimmer + Dart'] },
          { title: 'DUET ADULT', voice: '"Aku tahu jalan rahasianya, kamu tahu kapan mengerem."', desc: 'Kolaborasi reparasi nano 4D dengan navigasi udara presisi.', tags: ['Duet Adult', 'Prism + Skyport'] },
          { title: 'DUET ELDER', voice: '"Rahasia terdalam selalu mengantar semua pulang dengan selamat."', desc: 'Penjaga Arsip Rahasia dan Penata Rute Agung dalam harmoni cahaya cyan-emas.', tags: ['Dewan Sesepuh', 'Arsip + Kompas'] }
        ]
      },
      {
        id: 'megababy', door: 12, name: 'Mega-Baby Titan', species: '4-Robot Fusion Titan (Kanon Pintu 12)',
        hex: '#fbbf24',
        palA: { primary: 0xd9930d, secondary: 0x0891b2, core: 0xffffff, wing: 0x10b981 },
        palB: { primary: 0xdba014, secondary: 0xc046d4, core: 0x22d3ee, wing: 0xf472b6 },
        workplace: 'Jantung Central Hub — Pintu 12 (Gabungan 4 Robot)',
        titleA: 'Pintu 12: Mega-Baby Titan (Opsi A)',
        titleB: 'Pintu 12: Celestial Mega-Baby Titan (Opsi B)',
        elder: {
          title: 'Mega-Baby Titan (Gabungan 4 Robot)',
          location: 'Jantung Central Hub (Core Sanctuary)',
          accessory: 'Mahkota Cahaya Inti, Roda Gigi Penggerak, Inti Heksagonal Putih & 6 Sayap Prismatik'
        },
        phases: [
          { title: 'PINTU 12 • MEGA-BABY TITAN', voice: '"Empat sahabat bersatu — Cahaya Inti menjaga seluruh Hub!"', desc: 'Kanon Pintu 12: wujud gabungan 4 robot bersatu yang menjaga Cahaya Inti. Memadukan mahkota cahaya hangat, roda gigi penggerak, inti heksagonal putih, dan 6 sayap prismatik ramah keluarga.', tags: ['Pintu 12 Kanon', '4 Robot Bersatu', 'Cahaya Inti'] }
        ]
      }
    ];

    const PROFESSION_ACTIONS = {
      sparky: { label: 'Lonjakan Tesla', chord: ['C5', 'G5', 'C6'] },
      docbot: { label: 'Pindai Steril', chord: ['E5', 'B5', 'E6'] },
      gearbox: { label: 'Angkat Hidrolik', chord: ['G4', 'C5', 'G5'] },
      melody: { label: 'Resonansi Sonik', chord: ['C5', 'E5', 'G5', 'B5'] },
      pixel: { label: 'Pecah Nano 4D', chord: ['D5', 'A5', 'F#5'] },
      nova: { label: 'Orbit Gravitasi', chord: ['A4', 'E5', 'B5'] },
      flora: { label: 'Mekar Spora', chord: ['F4', 'A4', 'C5', 'E5'] },
      turbo: { label: 'Jalur Cahaya', chord: ['G5', 'D6', 'A5'] },
      duet9: { label: 'Sinergi Duet', chord: ['C5', 'E5', 'B5'] },
      duet10: { label: 'Harmoni Duet', chord: ['G4', 'B4', 'D5', 'G5'] },
      duet11: { label: 'Portal Cepat', chord: ['D5', 'F#5', 'A5'] },
      megababy: { label: 'Cahaya 12 Pintu', chord: ['C4', 'G4', 'C5', 'E5', 'G5'] }
    };

    const EXPRESSIONS = ['Senang', 'Kaget', 'Bintang', 'Cilukba', 'Ragu', 'Malu', 'Lega'];   // v11.6: Ragu, Malu, Lega (Arah A)
    const CAM_PRESETS = ['Depan', 'Samping', 'Belakang', 'Close-Up'];
    const LIGHT_MODES = ['Cosmic', 'Studio', 'Green', 'Senja'];   // v11.6: Senja Hub (Arah A)
    const LIGHT_CYCLE = [1, 2, 3, 0];   // tombol Cahaya: Otomatis > Studio > Layar hijau > Senja Hub > Kosmik > Otomatis

    // --- APP STATE ---
    let currentDoorIdx = 0;       // Default: 1. Sparky (Patch A1 Sculpted Showcase)
    let currentPhaseIdx = 3;      // Default: 4. Elder (Raja Cahaya)
    let lineupHighlightIdx = 3;
    let isLineupMode = false;
    let isWorkplaceOn = true;
    let isSuperGear = false;
    let isSilhouette = false;
    let currentVariant = 'A';
    let exprIdx = 0;
    let camPresetIdx = 0;
    let lightModeIdx = 0;
    let lightAuto = true;          // v11.6: Senja Hub untuk Baby dan Teen, Kosmik untuk Adult, Elder, evolusi, dan Lineup
    let baseLights = null;
    let isMusicOn = false;
    let isEvolving = false;
    let isMasterTour = false;
    let tourTimer = 0;
    let evolveTimer = 0;
    let evolveStep = 0;
    let actionTimer = 0;
    const ACTION_DURATION = 1.85;
    let activeActionId = 'flora';
    let customGLBModel = null;
    let customGLBMixer = null;
    let customGLBName = '';
    let partSwap = { door: -1, WG: null, SH: null, LM: null }; // Fase 2: indeks pintu donor per slot
    let toastTimeout = null;

    // --- THREE.JS & SCENE HANDLES ---
    let scene, camera, renderer, clock;
    let mainStageGroup, characterGroup, workplaceGroup, doorsRingGroup, cosmicGroup, floorGroup, particleGroup, actionFxGroup;
    let vortexMesh, energyBeamMesh;
    let activeRigs = [], workplaceSpinners = [], doorNodes = [], particles = [];
    let tex = {};
    let sharedTextures = new Set();
    let sharedParticleGeo = null;
    let dirLight, fillLight, rimLight, ambLight;
    let webglContextLost = false;
    // Adaptive quality governor + first-frame flag
    let qualityScale = 1;
    let perfAcc = 0, perfFrames = 0, perfGrace = 3.0, perfGoodWindows = 0, perfNotified = false;
    let firstFrameDone = false;

    // Lightweight Orbit + Touch Controller State
    let orb = {
      yaw: 0.22, pitch: 0.14, dist: 8.2, targetY: 1.95,
      goalYaw: 0.22, goalPitch: 0.14, goalDist: 8.2, goalY: 1.95,
      dragging: false, moved: false, startX: 0, startY: 0, lastX: 0, lastY: 0,
      pinchDist: 0, isPinching: false
    };

    // Suara UI dan skor ditangani IH.score (Web Audio asli, tanpa Tone.js)
    let mediaRecorder = null;

    // =========================================================================
    // DEEP LINK URL & SHAREABLE LORE CARD (COPPA-SAFE)
    // =========================================================================
    // v9.0.4: Lineup hanya berlaku di Pintu 1-8 (duet dan Pintu 12 punya panggung sendiri)
    function isLineupActive() {
      const cfg = DOORS[currentDoorIdx];
      return isLineupMode && !cfg.isDuet && cfg.id !== 'megababy';
    }

    // v9.0.4: fase yang benar-benar tampil; Pintu 12 selalu Fase 4
    function getShownPhaseIdx() {
      if (DOORS[currentDoorIdx].id === 'megababy') return 3;
      return isLineupActive() ? lineupHighlightIdx : currentPhaseIdx;
    }

    // Halaman artefak: penanda lokasi lewat hash (#pintu-7-fase-4-opsi-A-lineup), bukan query string.
    // -------------------------------------------------------------------------
    // TAUTAN PANGGUNG: #pintu-1-fase-1-opsi-B&noUI=1&bg=transparent&yaw=30&pitch=8&dist=9
    // Bentuk ?door=sparky&phase=baby&variant=B&noUI=1 diteruskan ke sini oleh index.html.
    // Pola parameter URL (noUI, yaw, pitch, distance) diadaptasi dari glTF-Sample-Viewer,
    // https://github.com/KhronosGroup/glTF-Sample-Viewer
    // The Khronos Group Inc. dan kontributor, Apache License 2.0
    // (http://www.apache.org/licenses/LICENSE-2.0). Ditulis ulang untuk simulator ini.
    // -------------------------------------------------------------------------
    const PANGGUNG = { noUI: false, bening: false, yaw: null, pitch: null, dist: null };

    function bacaTautanPanggung() {
      const h = window.location.hash || '', i = h.indexOf('&'), q = new URLSearchParams(i < 0 ? '' : h.slice(i + 1));
      const angka = (k, min, max) => { const v = parseFloat(q.get(k)); return isFinite(v) ? Math.max(min, Math.min(max, v)) : null; };
      PANGGUNG.noUI = q.has('noUI') && !/^(0|false)$/i.test(q.get('noUI'));
      PANGGUNG.bening = /^transparent$/i.test(q.get('bg') || '');
      PANGGUNG.yaw = angka('yaw', -360, 360);     // derajat, 0 = depan
      PANGGUNG.pitch = angka('pitch', -10, 60);
      PANGGUNG.dist = angka('dist', 2.6, 40);
      document.body.classList.toggle('tanpa-ui', PANGGUNG.noUI);
      document.body.classList.toggle('latar-bening', PANGGUNG.bening);
    }

    function kueriPanggung() {
      let q = '';
      if (PANGGUNG.noUI) q += '&noUI=1';
      if (PANGGUNG.bening) q += '&bg=transparent';
      ['yaw', 'pitch', 'dist'].forEach((k) => { if (PANGGUNG[k] !== null) q += `&${k}=${PANGGUNG[k]}`; });
      return q;
    }

    // Dipanggil setelah framing otomatis; hanya menimpa nilai yang ada di tautan
    function terapkanKameraTautan() {
      if (window.IH && IH.directorActive) return;
      if (PANGGUNG.yaw !== null) orb.goalYaw = PANGGUNG.yaw * Math.PI / 180;
      if (PANGGUNG.pitch !== null) orb.goalPitch = PANGGUNG.pitch * Math.PI / 180;
      if (PANGGUNG.dist !== null) orb.goalDist = PANGGUNG.dist;
    }

    // Tangkapan layar: kamera langsung di posisi akhir, tanpa meluncur
    function langsungKePosisi() {
      if (!PANGGUNG.noUI && PANGGUNG.yaw === null && PANGGUNG.pitch === null && PANGGUNG.dist === null) return;
      orb.yaw = orb.goalYaw; orb.pitch = orb.goalPitch; orb.dist = orb.goalDist; orb.targetY = orb.goalY;
    }

    function terapkanLatarBening() {
      if (!PANGGUNG.bening) return;
      scene.background = null;
      cosmicGroup.visible = doorsRingGroup.visible = floorGroup.visible = workplaceGroup.visible = false;
      // sama seperti ekspor PNG: aura dan bayangan lantai tidak ikut
      characterGroup.traverse((o) => { if (o.userData && o.userData.isAura) o.visible = false; });
    }

    function hashToParams() {
      const p = new URLSearchParams();
      const h = (window.location.hash || '').replace(/^#/, '').split('&')[0].toLowerCase();
      ['sayap', 'bahu', 'lengan'].forEach((k) => { const r2 = new RegExp(k + '-([a-z]{3})').exec(h); if (r2) p.set(k, r2[1]); });
      let r;
      if ((r = /pintu-(\d+)/.exec(h))) p.set('pintu', r[1]);
      if ((r = /fase-(\d)/.exec(h))) p.set('fase', r[1]);
      if ((r = /opsi-([ab])/.exec(h))) p.set('opsi', r[1]);
      if (/lineup/.test(h)) p.set('lineup', '1');
      return p;
    }

    function readDeepLinkFromURL() {
      try {
        const params = hashToParams();
        bacaTautanPanggung();
        const p = parseInt(params.get('pintu'), 10);
        if (!isNaN(p) && p >= 1 && p <= DOORS.length) currentDoorIdx = p - 1;

        const f = parseInt(params.get('fase'), 10);
        if (!isNaN(f) && f >= 1 && f <= 4) {
          currentPhaseIdx = f - 1;
          lineupHighlightIdx = f - 1;
        }

        const o = (params.get('opsi') || '').toUpperCase();
        if (o === 'A' || o === 'B') currentVariant = o;

        const ln = params.get('lineup');
        if (ln === '1' || ln === 'true') isLineupMode = true;

        const donor = (k) => DOORS.findIndex((d) => IH_CODE[d.id] && IH_CODE[d.id] === (params.get(k) || '').toUpperCase());
const pick = (k) => { const d = donor(k); return d >= 0 && d !== currentDoorIdx ? d : null; };
        partSwap = { door: currentDoorIdx, WG: pick('sayap'), SH: pick('bahu'), LM: pick('lengan') };
      } catch (e) {}
    }

    function buildDeepLinkQuery() {
      const pintu = currentDoorIdx + 1;
      const fase = getShownPhaseIdx() + 1;
      let q = `#pintu-${pintu}-fase-${fase}-opsi-${currentVariant}`;
      if (isLineupActive()) q += '-lineup';
      else if (isSwapDoor()) {
        if (partSwap.WG !== null) q += `-sayap-${IH_CODE[DOORS[partSwap.WG].id]}`;
        if (partSwap.SH !== null) q += `-bahu-${IH_CODE[DOORS[partSwap.SH].id]}`;
        if (partSwap.LM !== null) q += `-lengan-${IH_CODE[DOORS[partSwap.LM].id]}`;
      }
      return q;
    }

    function syncURLWithState() {
      try { window.history.replaceState(null, '', buildDeepLinkQuery() + kueriPanggung()); } catch (e) {}
    }

    function getShareableLink() {
      return (IH.ARTIFACT ? '' : location.href.split(/[?#]/)[0]) + buildDeepLinkQuery();
    }

    function copyTextSafe(text, successMsg) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(() => {
            showToast(successMsg);
          }).catch(() => fallbackCopyText(text, successMsg));
        } else {
          fallbackCopyText(text, successMsg);
        }
      } catch (e) {
        fallbackCopyText(text, successMsg);
      }
    }

    function fallbackCopyText(text, successMsg) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(successMsg);
      } catch (e) {
        showToast('Gagal menyalin otomatis — salin dari panel Profil.');
      }
    }

    function copyLoreCardToClipboard() {
      try {
        const cfg = DOORS[currentDoorIdx];
        const dPhase = getShownPhaseIdx();
        const pData = cfg.phases[Math.min(dPhase, cfg.phases.length - 1)];
        const isElder = (dPhase === 3 || cfg.id === 'megababy') && Boolean(cfg.elder);
        const phaseLabel = ['Fase 1: Baby', 'Fase 2: Teen', 'Fase 3: Adult', 'Fase 4: Elder'][dPhase] || 'Fase 4: Elder';

        const lines = [
          `Kartu lore Infinite Hub (v11.9.0)`,
          `Pintu ${cfg.door}: ${cfg.name} (${cfg.species}) Opsi ${currentVariant}`,
          `Tahap: ${phaseLabel}`,
          isElder ? `Gelar Dewan Sesepuh: ${cfg.elder.title}` : `Varian: ${currentVariant === 'A' ? cfg.titleA : cfg.titleB}`,
          isElder ? `Wilayah: ${cfg.elder.location}` : `Ruang Kerja: ${cfg.workplace}`,
          `Suara Khas: ${pData.voice}`,
          `Deskripsi: ${pData.desc}`,
          isElder ? `Aksesori Kunci: ${cfg.elder.accessory}` : `Tag: ${pData.tags.join(', ')}`,
          `Link Langsung: ${getShareableLink()}`
        ];
        copyTextSafe(lines.join('\n'), `Kartu Lore ${cfg.name} disalin!`);
        playTone('A5', '16n');
      } catch (e) {}
    }

    // =========================================================================
    // UTILITIES, CDN FALLBACK & WEBGL MEMORY SAFETY
    // =========================================================================
    function showCdnFallback(reason) {
      try {
        if (typeof showBootError === 'function') { showBootError(reason || 'Pustaka 3D gagal dimuat. Periksa koneksi lalu muat ulang.'); return; }
        const scr = document.getElementById('cdn-fallback-screen');
        const msg = document.getElementById('cdn-fallback-msg');
        if (msg && reason) msg.textContent = reason;
        if (scr) scr.classList.remove('hidden');
      } catch (e) {}
    }

    function showToast(msg) {
      try {
        const box = document.getElementById('toast-box');
        const txt = document.getElementById('toast-text');
        if (!box || !txt) return;
        txt.textContent = msg;
        box.style.opacity = '1';
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => { box.style.opacity = '0'; }, 2400);
      } catch (e) {}
    }

    function playTone(note, dur = '16n') {
      try { if (window.IH && IH.score) IH.score.tone(note, dur); } catch (e) {}
    }

    function toggleAmbientMusic() {
      try { if (window.IH && IH.score) IH.score.toggle(); } catch (e) {}
    }

    function disposeMaterialSafe(mat) {
      if (!mat) return;
      const list = Array.isArray(mat) ? mat : [mat];
      list.forEach((m) => {
        if (!m) return;
        ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap'].forEach((k) => {
          if (m[k] && !sharedTextures.has(m[k]) && typeof m[k].dispose === 'function') {
            m[k].dispose();
          }
        });
        if (typeof m.dispose === 'function') m.dispose();
      });
    }

    function disposeHierarchy(container, skipObj = null) {
      if (!container) return;
      try {
        const toRemove = [];
        container.children.forEach((ch) => {
          if (skipObj && ch === skipObj) return;
          toRemove.push(ch);
        });
        toRemove.forEach((child) => {
          child.traverse((node) => {
            if (skipObj && node === skipObj) return;
            if (node.geometry && node.geometry !== sharedParticleGeo && typeof node.geometry.dispose === 'function') {
              node.geometry.dispose();
            }
            if (node.material) disposeMaterialSafe(node.material);
          });
          container.remove(child);
        });
      } catch (e) {}
    }

    function updateAdaptivePixelRatio() {
      if (!renderer) return;
      try {
        const dpr = window.devicePixelRatio || 1;
        const isMobile = window.innerWidth < 768;
        const base = isLineupActive() ? (isMobile ? 1.25 : 1.75) : (isMobile ? 1.75 : 2.0);
        const cap = (!isLineupActive() && window.IH && IH.dprCap) ? IH.dprCap : base;   // hasil Uji Batas
        renderer.setPixelRatio(Math.max(0.6, Math.min(dpr, cap) * qualityScale));
      } catch (e) {}
    }

    // =========================================================================
    // PROCEDURAL STUDIO ENV MAP & MICRO TEXTURES
    // =========================================================================
    // v9.1.0: Three r128 menganggap warna hex sudah linear, sehingga palet kanon tampak pucat.
    // Hex kini dikonversi dari sRGB agar warna di layar sama dengan palet kanon.
    function installColorManagement() {
      const P = THREE.Color.prototype;
      if (P.ihManaged) return;
      const setHex = P.setHex, getHex = P.getHex;
      P.setHex = function (hex) { return setHex.call(this, hex).convertSRGBToLinear(); };
      P.getHex = function () { return getHex.call(new THREE.Color().copy(this).convertLinearToSRGB()); };
      P.ihManaged = true;
    }

    // Warna latar polos ditulis langsung ke layar oleh r128, jadi tidak boleh dikonversi
    function rawColor(hex) {
      return new THREE.Color((hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255);
    }

    let backdropTex = null, backdropKey = '';
    function getBackdropTexture(hex, mode) {
      const key = `${hex}|${mode}`;
      if (backdropTex && backdropKey === key) return backdropTex;
      const c = backdropTex ? backdropTex.image : document.createElement('canvas');
      c.width = 256; c.height = 512;
      const ctx = c.getContext('2d'), studio = mode === 'Studio', senja = mode === 'Senja';
      const g = ctx.createLinearGradient(0, 0, 0, 512);
      if (studio) { g.addColorStop(0, '#27364f'); g.addColorStop(0.62, '#5b6f8f'); g.addColorStop(1, '#1b2638'); }
      else if (senja) { g.addColorStop(0, '#2b1a34'); g.addColorStop(0.42, '#6e3a3a'); g.addColorStop(0.7, '#b0602a'); g.addColorStop(1, '#2a1812'); }
      else { g.addColorStop(0, '#120c20'); g.addColorStop(0.5, '#211838'); g.addColorStop(1, '#120c20'); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 512);
      ctx.save(); ctx.translate(128, 235); ctx.scale(1, 1.35);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 190);
      glow.addColorStop(0, hex); glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = studio ? 0.26 : senja ? 0.22 : 0.34; ctx.fillStyle = glow; ctx.fillRect(-128, -235, 256, 512); ctx.restore();
      if (!backdropTex) { backdropTex = new THREE.CanvasTexture(c); backdropTex.encoding = THREE.sRGBEncoding; sharedTextures.add(backdropTex); }
      backdropTex.needsUpdate = true; backdropKey = key;
      return backdropTex;
    }

    const softTex = {};
    function getSoftTexture(kind) {
      if (softTex[kind]) return softTex[kind];
      const c = document.createElement('canvas'); c.width = kind === 'fade' ? 4 : 256; c.height = 256;
      const ctx = c.getContext('2d');
      if (kind === 'fade') {
        const g = ctx.createLinearGradient(0, 256, 0, 0);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#6b6b6b'); g.addColorStop(1, '#000000');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 4, 256);
      } else if (kind === 'floor') {
        const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
        g.addColorStop(0, '#d6d2e2'); g.addColorStop(0.3, '#8b859e'); g.addColorStop(0.72, '#4a455c'); g.addColorStop(1, '#2b2738');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
      } else {
        const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
        const rgb = kind === 'shadow' ? '3,5,18' : '255,255,255';
        g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(0.45, `rgba(${rgb},0.72)`); g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
      }
      const t = new THREE.CanvasTexture(c);
      if (kind !== 'fade') t.encoding = THREE.sRGBEncoding;
      sharedTextures.add(t); softTex[kind] = t;
      return t;
    }

    function createStudioEnvMap(rend) {
      try {
        const pmrem = new THREE.PMREMGenerator(rend);
        pmrem.compileEquirectangularShader();
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x4a5a86);

        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 3.3, 3.5), side: THREE.DoubleSide }));
        p1.position.set(0, 7, 4); p1.rotation.x = Math.PI / 2.6;
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.1, 1.7), side: THREE.DoubleSide }));
        p2.position.set(8, 2, -2); p2.rotation.y = -Math.PI / 2;
        const p3 = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.8, 1.3, 2.0), side: THREE.DoubleSide }));
        p3.position.set(-8, 2, -2); p3.rotation.y = Math.PI / 2;
        envScene.add(p1, p2, p3);

        const rt = pmrem.fromScene(envScene, 0.04);
        pmrem.dispose();
        p1.geometry.dispose(); p1.material.dispose();
        p2.geometry.dispose(); p2.material.dispose();
        p3.geometry.dispose(); p3.material.dispose();
        return rt.texture;
      } catch (e) { return null; }
    }

    function makeCanvasTex(size, drawFn) {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      const ctx = c.getContext('2d');
      drawFn(ctx, size);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.encoding = THREE.sRGBEncoding;
      return t;
    }

    function makeHexTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        ctx.fillStyle = '#8fdcee'; ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)'; ctx.lineWidth = 2;
        const r = 16;
        for (let y = 0; y < s + r; y += r * 1.5) {
          for (let x = 0; x < s + r; x += r * 1.73) {
            const ox = (Math.round(y / (r * 1.5)) % 2) * (r * 0.865);
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
              const a = Math.PI / 3 * i + Math.PI / 6;
              const px = x + ox + r * 0.88 * Math.cos(a);
              const py = y + r * 0.88 * Math.sin(a);
              if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.stroke();
          }
        }
      });
    }

    function makeCarbonTexture() {
      return makeCanvasTex(64, (ctx, s) => {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#1e293b';
        for (let y = 0; y < s; y += 8) {
          for (let x = 0; x < s; x += 8) {
            if (((x + y) / 8) % 2 === 0) ctx.fillRect(x, y, 6, 6);
          }
        }
      });
    }

    function makeSolarTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        ctx.fillStyle = '#0c4a6e'; ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        for (let i = 0; i <= s; i += 16) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
        }
      });
    }

    function makeStainedGlassTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        const g = ctx.createLinearGradient(0, 0, s, s);
        g.addColorStop(0, '#10b981'); g.addColorStop(0.5, '#fde047'); g.addColorStop(1, '#f472b6');
        ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3;
        for (let i = 16; i < s; i += 24) {
          ctx.beginPath(); ctx.arc(s / 2, s / 2, i, 0, Math.PI * 2); ctx.stroke();
        }
      });
    }

    function makePrismaticRainbowTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        const g = ctx.createLinearGradient(0, 0, s, s);
        g.addColorStop(0, '#fde047'); g.addColorStop(0.3, '#34d399'); g.addColorStop(0.6, '#38bdf8'); g.addColorStop(1, '#f472b6');
        ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
        for (let i = 0; i < s; i += 18) {
          ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i + 20); ctx.stroke();
        }
      });
    }

    function makeSoundDiscTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        ctx.fillStyle = '#3b0764'; ctx.fillRect(0, 0, s, s);
        for (let r = 10; r < s / 2; r += 9) {
          ctx.strokeStyle = r % 18 === 0 ? '#f472b6' : '#fbbf24';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(s / 2, s / 2, r, 0, Math.PI * 2); ctx.stroke();
        }
      });
    }

    function makeBarkTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        ctx.fillStyle = '#5c3a21'; ctx.fillRect(0, 0, s, s);
        for (let i = 0; i < 40; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#452714' : '#784c2b';
          ctx.fillRect(Math.random() * s, 0, 3 + Math.random() * 6, s);
        }
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(s * 0.3, 0); ctx.lineTo(s * 0.35, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(s * 0.72, 0); ctx.lineTo(s * 0.68, s); ctx.stroke();
      });
    }

    function makeStarNebulaTexture() {
      return makeCanvasTex(128, (ctx, s) => {
        const g = ctx.createRadialGradient(s / 2, s / 2, 8, s / 2, s / 2, s / 2);
        g.addColorStop(0, '#c084fc'); g.addColorStop(0.5, '#312e81'); g.addColorStop(1, '#090d16');
        ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
        ctx.fillStyle = '#fef08a';
        for (let i = 0; i < 42; i++) {
          ctx.beginPath(); ctx.arc(Math.random() * s, Math.random() * s, 0.9 + Math.random() * 1.6, 0, Math.PI * 2); ctx.fill();
        }
      });
    }

    function makeTextFlagTexture(label, bg, fg) {
      const c = document.createElement('canvas'); c.width = 160; c.height = 80;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 160, 80);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, 152, 72);
      ctx.fillStyle = fg; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, 80, 42);
      const t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      return t;
    }

    function makeLabelSprite(text, colorHex = '#38bdf8') {
      const c = document.createElement('canvas'); c.width = 320; c.height = 68;
      const ctx = c.getContext('2d');
      ctx.fillStyle = 'rgba(9, 15, 31, 0.85)';
      ctx.strokeStyle = colorHex; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(6, 6, 308, 56, 16) : ctx.rect(6, 6, 308, 56);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, 160, 35);
      const t = new THREE.CanvasTexture(c);
      t.encoding = THREE.sRGBEncoding;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
      sp.scale.set(2.35, 0.50, 1);
      return sp;
    }

    // =========================================================================
    // PALETTE MATERIAL FACTORY (CANON 6 NOV + MOBILE 30FPS OPTIMIZED)
    // =========================================================================
    // KILAU CANGKANG v11.7 (Sparky): warna struktural seperti kumbang asli. Rona berasal dari tebal lapisan tipis
    // dan arah pandang, bukan dari cat, jadi berubah saat robot diputar. Tanpa segitiga dan lampu baru.
    // Kumbang yang baru menetas belum mengilap, maka Baby = 0 dan kilaunya tumbuh di tiap fase.
    const KILAU_CANGKANG = [0, 0.6, 1, 0.55], TEBAL_LAPIS = [0, 330, 370, 320];   // kuat, dan tebal dalam nanometer
    function kilauCangkang(mat, phaseIdx) {
      const kuat = KILAU_CANGKANG[phaseIdx] || 0;
      if (!kuat) return mat;
      const u = { uKilau: { value: kuat }, uTebal: { value: TEBAL_LAPIS[phaseIdx] } };
      mat.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, u);
        sh.fragmentShader = 'uniform float uKilau;\nuniform float uTebal;\n' + sh.fragmentShader.replace(
          'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
          `float nvK = clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 );
          float dalamK = sqrt( 1.0 - ( 1.0 - nvK * nvK ) / 2.4336 );   // indeks bias kitin 1,56; lapisan menebal ke tepi cangkang
          vec3 filmK = sin( 9.8018 * uTebal * ( 1.0 + 0.55 * ( 1.0 - nvK ) ) * dalamK / vec3( 650.0, 532.0, 450.0 ) );
          filmK *= filmK;
          float tepiK = uKilau * smoothstep( 0.02, 0.45, 1.0 - nvK );
          outgoingLight = mix( outgoingLight, outgoingLight * ( 0.25 + filmK ) + filmK * 0.34, tepiK );
          gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);
      };
      return mat;
    }

    function createPaletteMaterials(cfg, phaseIdx) {
      if (isSilhouette) {
        const b = new THREE.MeshBasicMaterial({ color: 0x050507 });
        return {
          armor: b, secondary: b, core: b, wing: b, joint: b, visor: b, holo: b, gold: b,
          warmWhite: b, warmCopper: b, silkCloak: b, goldCloak: b, bark: b, solar: b, glassWing: b,
          nebula: b, prismaticWing: b, soundDisc: b, frame: b, trim: b
        };
      }
      const ov = (window.IH && IH.paletteFor) ? IH.paletteFor(cfg.id) : null;   // Bengkel Kreasi (non-kanon)
      const pal = ov || (currentVariant === 'A' ? cfg.palA : cfg.palB);
      const isPixelB = cfg.id === 'pixel' && currentVariant === 'B';
      const isPixelA = cfg.id === 'pixel' && currentVariant === 'A';
      const isBaby = phaseIdx === 0;
      const isElder = phaseIdx === 3;
      // Preserve full clearcoat metallic polish on single-view flagship phones; use lightweight material only in 4-rig mobile Lineup
      const isLite = (ihRingan || isLineupActive()) && (window.innerWidth < 768);

      const armorColor = ov ? pal.primary : (isPixelA && isElder)
        ? 0x0e7490
        : (cfg.id === 'sparky' && currentVariant === 'A' && isElder ? 0xfbbf24 : pal.primary);

      const armorMat = isLite
        ? new THREE.MeshStandardMaterial({
            color: armorColor,
            metalness: isPixelB ? 0.25 : (isBaby ? 0.16 : 0.68),
            roughness: isPixelB ? 0.14 : (isBaby ? 0.30 : (isElder ? 0.18 : 0.26)),
            transparent: isPixelB, opacity: isPixelB ? 0.82 : 1.0,
            map: isPixelA ? tex.hex : null,
            emissive: isElder ? (isPixelA ? 0x22d3ee : pal.primary) : 0x000000,
            emissiveIntensity: isElder ? (isPixelA ? 0.42 : 0.22) : 0.03
          })
        : new THREE.MeshPhysicalMaterial({
            color: armorColor,
            metalness: isPixelB ? 0.25 : (isBaby ? 0.16 : 0.68),
            roughness: isPixelB ? 0.10 : (isBaby ? 0.28 : (isElder ? 0.16 : 0.24)),
            clearcoat: 0.6, clearcoatRoughness: 0.16,
            transparent: isPixelB, opacity: isPixelB ? 0.82 : 1.0,
            map: isPixelA ? tex.hex : null,
            emissive: isElder ? (isPixelA ? 0x22d3ee : pal.primary) : 0x000000,
            emissiveIntensity: isElder ? (isPixelA ? 0.42 : 0.22) : 0.03
          });

      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.40, metalness: 0.86, roughness: 0.18 });
      if (cfg.id === 'sparky') kilauCangkang(isElder ? goldMat : armorMat, phaseIdx);   // zirah Elder memakai bahan emas
      return {
        armor: armorMat,
        secondary: new THREE.MeshStandardMaterial({
          color: (!ov && cfg.id === 'sparky' && currentVariant === 'A' && isElder) ? 0xeab308 : pal.secondary,
          metalness: isBaby ? 0.18 : 0.70, roughness: isElder ? 0.20 : 0.28,
          emissive: isElder && currentVariant === 'B' ? pal.secondary : 0x000000,
          emissiveIntensity: isElder && currentVariant === 'B' ? 0.24 : 0.04
        }),
        core: new THREE.MeshStandardMaterial({
          color: pal.core, emissive: pal.core,
          emissiveIntensity: isSuperGear ? 1.85 : (isElder ? 1.48 : 1.05), roughness: 0.14
        }),
        wing: new THREE.MeshStandardMaterial({
          color: pal.wing, emissive: pal.wing, emissiveIntensity: isSuperGear ? 0.95 : 0.56,
          transparent: true, opacity: 0.68, roughness: 0.12, metalness: 0.15, side: THREE.DoubleSide
        }),
        prismaticWing: new THREE.MeshStandardMaterial({
          map: tex.prismatic, emissive: 0x93c5fd, emissiveIntensity: 0.44,
          transparent: true, opacity: 0.86, roughness: 0.12, metalness: 0.22, side: THREE.DoubleSide
        }),
        soundDisc: new THREE.MeshStandardMaterial({
          map: tex.soundDisc, emissive: 0xf97316, emissiveIntensity: 0.38,
          transparent: true, opacity: 0.88, roughness: 0.16, metalness: 0.3, side: THREE.DoubleSide
        }),
        joint: new THREE.MeshStandardMaterial({ color: 0xc3cde0, map: tex.carbon, metalness: 0.3, roughness: 0.58 }),
        visor: new THREE.MeshPhysicalMaterial({ color: 0x0a0f1c, metalness: 0.35, roughness: 0.10, clearcoat: 1.0, clearcoatRoughness: 0.06 }),
        // v9.5.0: rangka sendi gelap dan pelat lapis kedua (rona zirah yang lebih dalam)
        frame: new THREE.MeshStandardMaterial({ color: 0x343d52, metalness: 0.72, roughness: 0.40 }),
        trim: new THREE.MeshStandardMaterial({ color: new THREE.Color(armorColor).multiplyScalar(isBaby ? 0.72 : 0.42).lerp(new THREE.Color(0x2a3246), 0.22), metalness: isBaby ? 0.2 : 0.66, roughness: 0.34 }),
        holo: new THREE.MeshBasicMaterial({ color: pal.core, wireframe: true, transparent: true, opacity: 0.82 }),
        gold: goldMat,
        warmWhite: new THREE.MeshStandardMaterial({
          color: 0xfefce8, emissive: 0xfef08a, emissiveIntensity: isElder ? 0.18 : 0.05,
          metalness: 0.35, roughness: 0.22
        }),
        warmCopper: new THREE.MeshStandardMaterial({
          color: 0xd98a3c, emissive: 0xb45309, emissiveIntensity: 0.26,
          metalness: 0.84, roughness: 0.20
        }),
        goldCloak: new THREE.MeshStandardMaterial({
          color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.48,
          transparent: true, opacity: 0.46, roughness: 0.15, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false
        }),
        silkCloak: new THREE.MeshStandardMaterial({
          color: currentVariant === 'A' ? 0xfdba74 : 0xfbcfe8,
          emissive: currentVariant === 'A' ? 0xec4899 : 0x38bdf8,
          emissiveIntensity: 0.44, transparent: true, opacity: 0.46, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false
        }),
        bark: new THREE.MeshStandardMaterial({ map: tex.bark, color: 0xd9b48f, roughness: 0.78, metalness: 0.08 }),
        solar: new THREE.MeshStandardMaterial({ map: tex.solar, metalness: 0.72, roughness: 0.18 }),
        glassWing: new THREE.MeshStandardMaterial({
          map: tex.stained, emissive: 0x10b981, emissiveIntensity: 0.34,
          transparent: true, opacity: 0.84, roughness: 0.14, side: THREE.DoubleSide
        }),
        nebula: new THREE.MeshStandardMaterial({
          map: tex.nebula, emissive: 0x6366f1, emissiveIntensity: 0.45,
          transparent: true, opacity: 0.82, roughness: 0.18, side: THREE.DoubleSide
        })
      };
    }

    // =========================================================================
    // GOLDEN STANDARD SCULPTING ENGINE (BEVELED PLATES, LATHE LIMBS, ORGANIC HORNS)
    // =========================================================================
    function makeBeveledExtrude(shapeOrPts, depth, bevelSize = 0.032, bevelThick = 0.032, curveSegs = 8) {
      let shape;
      if (shapeOrPts instanceof THREE.Shape) {
        shape = shapeOrPts;
      } else {
        shape = new THREE.Shape();
        shapeOrPts.forEach((p, idx) => {
          if (idx === 0) shape.moveTo(p[0], p[1]);
          else shape.lineTo(p[0], p[1]);
        });
        shape.closePath();
      }
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize,
        bevelThickness: bevelThick,
        curveSegments: curveSegs
      });
      geo.translate(0, 0, -depth * 0.5);
      geo.computeVertexNormals();
      return geo;
    }

    function makeLatheProfile(pairs, segments = 18, phiStart = 0, phiLength = Math.PI * 2) {
      const pts = pairs.map((p) => new THREE.Vector2(Math.max(0.001, p[0]), p[1]));
      const geo = new THREE.LatheGeometry(pts, segments, phiStart, phiLength);
      geo.computeVertexNormals();
      return geo;
    }

    // Tapered organic 3D tube along CatmullRomCurve3 (zero rigid pipes)
    function makeCurvedHorn(ptsArr, rStart, rEnd, tubularSegs = 18, radialSegs = 10) {
      const vecs = ptsArr.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
      const curve = new THREE.CatmullRomCurve3(vecs);
      const frames = curve.computeFrenetFrames(tubularSegs, false);
      const positions = [];
      const indices = [];
      const stride = radialSegs + 1;

      for (let i = 0; i <= tubularSegs; i++) {
        const u = i / tubularSegs;
        const pt = curve.getPointAt(u);
        const N = frames.normals[i];
        const B = frames.binormals[i];
        const r = Math.max(0.005, rStart * Math.pow(1 - u, 0.85) + rEnd * u);
        for (let j = 0; j <= radialSegs; j++) {
          const theta = (j / radialSegs) * Math.PI * 2;
          const sin = Math.sin(theta);
          const cos = -Math.cos(theta);
          positions.push(
            pt.x + r * (cos * N.x + sin * B.x),
            pt.y + r * (cos * N.y + sin * B.y),
            pt.z + r * (cos * N.z + sin * B.z)
          );
        }
      }
      for (let i = 0; i < tubularSegs; i++) {
        for (let j = 0; j < radialSegs; j++) {
          const a = i * stride + j;
          const b = (i + 1) * stride + j;
          const c = (i + 1) * stride + (j + 1);
          const d = i * stride + (j + 1);
          indices.push(a, b, d, b, c, d);
        }
      }
      // tutup kedua ujung supaya tabung benar-benar padat
      [0, tubularSegs].forEach((i) => {
        const p = curve.getPointAt(i / tubularSegs), k = positions.length / 3;
        positions.push(p.x, p.y, p.z);
        for (let j = 0; j < radialSegs; j++) { const q = i * stride + j; if (i) indices.push(k, q + 1, q); else indices.push(k, q, q + 1); }
      });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    }

    // Aerodynamic beveled beetle blade-wing (root at x=0, sweeps toward +X)
    function makeSculptedWingBlade(length, width, thickness = 0.028) {
      const s = new THREE.Shape();
      s.moveTo(0, 0.02);
      s.quadraticCurveTo(length * 0.36, width * 0.65, length, width * 0.16);
      s.quadraticCurveTo(length * 0.86, -width * 0.10, length * 0.56, -width * 0.28);
      s.quadraticCurveTo(length * 0.24, -width * 0.42, 0, -width * 0.10);
      s.closePath();
      return makeBeveledExtrude(s, thickness, 0.014, 0.014, 10);
    }

    // Billowing draped cloak surface (replaces flat rigid planes)
    function makeCurvedCloak(topW, botW, height, archDepth = 0.34) {
      const geo = new THREE.PlaneGeometry(1, 1, 14, 16);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i);
        const v = pos.getY(i);
        const t = 0.5 - v; // 0 top, 1 bottom
        const w = topW + (botW - topW) * Math.pow(t, 0.82);
        const x = u * w;
        const y = (0.5 - t) * height;
        const arch = -Math.cos(u * Math.PI) * archDepth * (0.42 + 0.58 * t);
        const wave = Math.sin(u * Math.PI * 4) * 0.045 * t;
        const flare = -t * t * 0.35;
        pos.setXYZ(i, x, y, arch + wave + flare);
      }
      geo.computeVertexNormals();
      return geo;
    }

    function makeLightningBoltGeo(scale = 1.0, depth = 0.045) {
      const pts = [
        [0.0, 0.0],
        [0.09 * scale, 0.22 * scale],
        [0.01 * scale, 0.24 * scale],
        [0.14 * scale, 0.52 * scale],
        [-0.04 * scale, 0.30 * scale],
        [0.03 * scale, 0.27 * scale],
        [-0.07 * scale, 0.0]
      ];
      return makeBeveledExtrude(pts, depth, 0.012, 0.012, 6);
    }

    // Helper: mounts sculpted wing cleanly inside flapping pivot (symmetrical left/right)
    function mountSculptedWing(parent, rig, s, pos, length, width, tiltZ, outerMat, innerMat, speed = 5.2, baseSweep = 0.32) {
      const wingPivot = new THREE.Group();
      wingPivot.position.set(s * pos[0], pos[1], pos[2]);

      const wingTilt = new THREE.Group();
      wingTilt.rotation.z = s * tiltZ;
      wingPivot.add(wingTilt);

      const outer = new THREE.Mesh(makeSculptedWingBlade(length, width, 0.032), outerMat);
      if (s < 0) outer.rotation.y = Math.PI;
      wingTilt.add(outer);

      if (innerMat) {
        const inner = new THREE.Mesh(makeSculptedWingBlade(length * 0.78, width * 0.58, 0.046), innerMat);
        if (s < 0) inner.rotation.y = Math.PI;
        inner.position.set(s * (length * 0.12), width * 0.02, 0.008);
        wingTilt.add(inner);
      }

      parent.add(wingPivot);
      rig.wings.push({ mesh: wingPivot, side: s, baseRot: s * baseSweep, amp: 0.14, speed });
    }

    // Helper: sculpted heroic V-taper mecha chest carapace (no boxes!)
    // ========================================================================
    // v9.5.0 PAHATAN ORGANIK: permukaan loft + pelat zirah yang mengikuti lekuk badan
    // (acuan: 12 lembar konsep klan di Drive). Satu mesh per bahan, supaya ringan di HP.
    // ========================================================================
    let ihBuild = { id: 'sparky', variant: 'A', phase: 1 };

    // Penampang: [y, lebarX, zDepan, zBelakang, geserZ = 0, geserX = 0, p = 2] ; p > 2 lebih kotak
    function ihAt(S, u) {
      const n = S.length - 1;
      const i = Math.min(n - 1, Math.max(0, Math.floor(u)));
      const t = Math.min(1, Math.max(0, u - i));
      const g = (r, k) => { const v = S[Math.min(n, Math.max(0, r))][k]; return v === undefined ? (k === 6 ? 2 : 0) : v; };
      const out = [];
      for (let k = 0; k < 7; k++) {
        const a = g(i - 1, k), b = g(i, k), c = g(i + 1, k), d = g(i + 2, k);
        let m1 = (c - a) * 0.5, m2 = (d - b) * 0.5;
        const dl = c - b;
        if ((b - a) * dl <= 0) m1 = 0;
        if ((d - c) * dl <= 0) m2 = 0;
        const t2 = t * t, t3 = t2 * t;
        out.push((2 * t3 - 3 * t2 + 1) * b + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * c + (t3 - t2) * m2);
      }
      return out;
    }
    // sudut 0 = depan (+z), +PI/2 = sisi +x
    function ihPoint(S, u, th, off = 0) {
      const q = ihAt(S, u), e = 2 / q[6], s = Math.sin(th), c = Math.cos(th);
      const px = Math.sign(s) * Math.pow(Math.abs(s), e), pz = Math.sign(c) * Math.pow(Math.abs(c), e);
      return [q[5] + (Math.max(0, q[1]) + off) * px, q[0], q[4] + (Math.max(0, c >= 0 ? q[2] : q[3]) + off) * pz];
    }
    function ihGrid(pos, uv, idx) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    }
    // Mesin fokus: satu karakter = detail penuh, barisan karakter = lebih ringan
    let ihRingan = false;   // Belajar serempak: delapan Baby sekaligus, jadi detailnya ikut ringan
    const ihFokus = (n, min) => (n > min && (ihRingan || isLineupActive()) ? Math.max(min, Math.round(n * 0.66)) : n);
    function ihLoft(S, seg = 14, rows = 8, capped = true) {
      seg = ihFokus(seg, 8); rows = ihFokus(rows, 3);
      const pos = [], uv = [], idx = [], W = seg + 1, n = S.length - 1;
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= seg; i++) {
          const p = ihPoint(S, (j / rows) * n, -Math.PI + (i / seg) * Math.PI * 2);
          pos.push(p[0], p[1], p[2]); uv.push(i / seg, j / rows);
        }
      }
      for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) {
        const a = j * W + i;
        idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W);
      }
      if (capped) {
        [0, rows].forEach((j) => {
          const q = ihAt(S, (j / rows) * n), base = pos.length / 3;
          if (q[1] < 0.004) return;
          pos.push(q[5], q[0], q[4]); uv.push(0.5, 0.5);
          for (let i = 0; i <= seg; i++) { const k = (j * W + i) * 3; pos.push(pos[k], pos[k + 1], pos[k + 2]); uv.push(0.5, 0.5); }
          for (let i = 0; i < seg; i++) { if (j === 0) idx.push(base, base + 2 + i, base + 1 + i); else idx.push(base, base + 1 + i, base + 2 + i); }
        });
      }
      const geo = ihGrid(pos, uv, idx), N = geo.attributes.normal;
      for (let j = 0; j <= rows; j++) { // sambung jahitan belakang
        const a = j * W, b = a + seg, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize();
        N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z);
      }
      return geo;
    }
    // Pelat zirah: potongan permukaan S yang menonjol, tepinya miring dan masuk ke badan.
    // o: { a:[a0,a1], u:[u0,u1], t, n, k, round, sink, back } ; a/u boleh fungsi (v|c dalam 0..1)
    function ihPlate(S, o) {
      const f = (x, v) => (typeof x === 'function' ? x(v) : x);
      const n = ihFokus(o.n || 8, 4), k = ihFokus(o.k || 4, 2), t = o.t || 0.03, rd = o.round || 0, sink = o.sink === undefined ? 0.35 : o.sink;
      const deep = 0.022 * S.reduce((q, r) => Math.max(q, r[1]), 0); // tepi pelat selalu tertanam, supaya batasnya rapi
      const cols = [0, 0.05], rws = [0, 0.09];
      for (let i = 1; i < n; i++) cols.push(0.05 + 0.90 * (i / n));
      cols.push(0.95, 1);
      for (let j = 1; j < k; j++) rws.push(0.09 + 0.82 * (j / k));
      rws.push(0.91, 1);
      const pos = [], uv = [], idx = [], W = cols.length, H = rws.length;
      const lay = (inner) => {
        const base = pos.length / 3;
        rws.forEach((v0, j) => cols.forEach((c0, i) => {
          const cc = c0 * 2 - 1, vv = v0 * 2 - 1;
          const c = 0.5 + 0.5 * cc * (1 - rd * vv * vv * vv * vv), v = 0.5 + 0.5 * vv * (1 - rd * cc * cc * cc * cc);
          const a0 = f(o.a[0], v), a1 = f(o.a[1], v), u0 = f(o.u[0], c), u1 = f(o.u[1], c);
          const edge = i === 0 || j === 0 || i === W - 1 || j === H - 1;
          const crown = 0.80 + 0.20 * Math.sin(Math.PI * c0) * Math.sin(Math.PI * v0);
          const off = edge ? -t * sink - deep : (inner ? 0 : t * crown);
          const p = ihPoint(S, u0 + (u1 - u0) * v, a0 + (a1 - a0) * c, off + (o.lift || 0));
          pos.push(p[0], p[1], p[2]); uv.push(c0, v0);
        }));
        for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) {
          const a = base + j * W + i;
          if (inner) idx.push(a, a + W, a + 1, a + 1, a + W, a + W + 1);
          else idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W);
        }
      };
      lay(false);
      if (o.back) lay(true);
      return ihGrid(pos, uv, idx);
    }
    // Bilah daun melengkung sepanjang +x (daun, tanduk pipih, kelopak bahu, bulu antena)
    // o: { arch: naik di tengah, droop: turun di ujung, cup: cekung melintang, peak: letak lebar maksimum, saw: gerigi bulu }
    function ihLeaf(len, w, th, o = {}) {
      const n = o.n || 10, k = 6, W = k + 1, pos = [], uv = [], idx = [], pk = o.peak || 0.4, ex = Math.log(0.5) / Math.log(pk);
      [1, -1].forEach((side) => {
        const base = pos.length / 3;
        for (let j = 0; j <= n; j++) {
          const t = j / n, root = (o.root || 0) * (1 - t);
          let ww = w * Math.max(root, Math.pow(Math.sin(Math.PI * Math.pow(Math.min(0.9999, Math.max(0.0001, t)), ex)), o.pow || 0.8));
          if (o.saw) ww *= (j % 2 ? 1 : 1 - o.saw);
          for (let i = 0; i <= k; i++) {
            const v = (i / k) * 2 - 1;
            const y = (o.arch || 0) * Math.sin(Math.PI * t) + (o.rise || 0) * t * t - (o.cup || 0) * v * v * ww / w + side * th * 0.5 * (1 - v * v) * Math.sqrt(ww / w + 0.0001);
            pos.push(t * len, y, v * ww); uv.push(t, i / k);
          }
        }
        for (let j = 0; j < n; j++) for (let i = 0; i < k; i++) {
          const a = base + j * W + i;
          if (side > 0) idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); else idx.push(a, a + W, a + 1, a + 1, a + W, a + W + 1);
        }
      });
      return ihGrid(pos, uv, idx);
    }
    // Keranjang geometri: semua bentuk berbahan sama digabung menjadi satu mesh. mirror = -1 untuk sisi kiri.
    function ihBin() {
      const by = new Map();
      const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
      return {
        add(geo, mat, p = [0, 0, 0], r = [0, 0, 0], sc = [1, 1, 1]) {
          if (typeof sc === 'number') sc = [sc, sc, sc];
          M.compose(new THREE.Vector3(p[0], p[1], p[2]), Q.setFromEuler(E.set(r[0], r[1], r[2])), new THREE.Vector3(sc[0], sc[1], sc[2]));
          geo.applyMatrix4(M);
          if (!by.has(mat)) by.set(mat, []);
          by.get(mat).push({ geo, flip: sc[0] * sc[1] * sc[2] < 0 });
          return this;
        },
        geo(list, mirror) {
          let nv = 0, ni = 0;
          list.forEach((e) => { nv += e.geo.attributes.position.count; ni += e.geo.index ? e.geo.index.count : e.geo.attributes.position.count; });
          const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
          let v = 0, q = 0;
          list.forEach((e) => {
            const g = e.geo, c = g.attributes.position.count, uvA = g.attributes.uv;
            P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3);
            if (uvA) U.set(uvA.array, v * 2);
            const m = g.index ? g.index.count : c, flip = e.flip !== (mirror < 0);
            for (let i = 0; i < m; i += 3) {
              const a = g.index ? g.index.getX(i) : i, b = g.index ? g.index.getX(i + 1) : i + 1, d = g.index ? g.index.getX(i + 2) : i + 2;
              I[q++] = v + a; I[q++] = v + (flip ? d : b); I[q++] = v + (flip ? b : d);
            }
            v += c; g.dispose();
          });
          if (mirror < 0) for (let i = 0; i < nv; i++) { P[i * 3] *= -1; N[i * 3] *= -1; }
          const out = new THREE.BufferGeometry();
          out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); out.setAttribute('uv', new THREE.BufferAttribute(U, 2));
          out.setIndex(new THREE.BufferAttribute(I, 1));
          return out;
        },
        into(group, mirror = 1) {
          by.forEach((list, mat) => group.add(new THREE.Mesh(this.geo(list, mirror), mat)));
          by.clear();
          return group;
        },
        one(mirror = 1) { const all = []; by.forEach((l) => all.push(...l)); by.clear(); return this.geo(all, mirror); }
      };
    }
    const ihBall = (r, a = 10, b = 8) => new THREE.SphereGeometry(r, a, b);
    const ihAxle = (r, len, seg = 14) => { const g = new THREE.CylinderGeometry(r, r, len, seg); g.rotateZ(Math.PI / 2); return g; };
    const ihDisc = (r, len, seg = 14) => ihLoftX([[0, r * 0.98], [len * 0.55, r], [len * 0.9, r * 0.86], [len, r * 0.70]], seg);
    // Loft yang sumbunya +x (cakram sendi, corong, lensa)
    function ihLoftX(prof, seg = 14) { const g = ihLoft(prof.map((p) => [p[0], p[1], p[1], p[1]]), seg, prof.length - 1); g.rotateZ(-Math.PI / 2); return g; }
    const ihFrame = (m) => m.frame || m.joint;

    // --- Pinggul -------------------------------------------------------------
    function ihPelvisGeo(W, top, bot, D) {
      const b = ihBin(), k = 'x', h = top - bot;
      const S = [[bot, W * 0.20, D * 0.24, D * 0.24], [bot + h * 0.22, W * 0.46, D * 0.42, D * 0.44], [bot + h * 0.55, W * 0.90, D * 0.52, D * 0.58], [bot + h * 0.86, W * 0.98, D * 0.54, D * 0.56], [top + h * 0.10, W * 0.70, D * 0.44, D * 0.46]].map((q) => q.concat([0, 0, 2.3]));
      b.add(ihLoft(S, 18, 8), k);
      b.add(ihPlate(S, { a: [(v) => -0.10 - 0.62 * v, (v) => 0.10 + 0.62 * v], u: [0.15, (c) => 3.75 - 0.5 * Math.abs(c * 2 - 1)], t: D * 0.10, n: 6, k: 4 }), k);
      [1, -1].forEach((s) => b.add(ihPlate(S, { a: [0.95, 2.15], u: [(c) => 1.55 + Math.pow(Math.abs(c * 2 - 1), 2) * 0.7, 3.8], t: D * 0.12, n: 6, k: 4 }), k, [0, 0, 0], [0, 0, 0], [s, 1, 1]));
      return b.one();
    }

    // --- Badan ---------------------------------------------------------------
    function createSculptedChestGroup(m, wScale = 1.0, hScale = 1.0, isElder = false) {
      const grp = new THREE.Group();
      grp.name = 'IH_TR';
      const w = wScale, h = hScale, fem = ihBuild.variant === 'B', id = ihBuild.id;
      const D = 0.105 + 0.185 * w, arm = isElder ? m.gold : m.armor, tr = isElder ? m.warmWhite : (m.trim || m.secondary), fr = ihFrame(m);
      const px = id === 'gearbox' && !fem ? 3.2 : (id === 'pixel' ? 2.8 : 2.35), wx = fem ? 0.78 : 1;
      const b = ihBin();

      // Rangka dalam: pinggang ramping, rusuk, leher
      const F = [[-0.02, 0.20 * w * wx, D * 0.50, D * 0.52], [0.18 * h, 0.185 * w * wx, D * 0.48, D * 0.50], [0.40 * h, 0.25 * w * wx, D * 0.62, D * 0.62], [0.66 * h, 0.38 * w, D * 0.80, D * 0.78], [0.90 * h, 0.36 * w, D * 0.66, D * 0.74], [1.02 * h, 0.17 * w, D * 0.40, D * 0.46], [1.16 * h, 0.13 * w, D * 0.34, D * 0.36]];
      b.add(ihLoft(F, 18, 14), fr);

      // Cangkang dada utama
      const S = [[0.36 * h, 0.17 * w, D * 0.58, D * 0.56], [0.47 * h, 0.32 * w, D * 0.84, D * 0.74], [0.62 * h, 0.455 * w, D * 0.97, D * 0.86], [0.78 * h, 0.52 * w, D * 0.96, D * 0.90], [0.92 * h, 0.45 * w, D * 0.78, D * 0.82], [1.02 * h, 0.27 * w, D * 0.50, D * 0.60]].map((q) => q.concat([0, 0, px]));
      b.add(ihLoft(S, 22, 12), tr);
      [1, -1].forEach((s) => {
        const mir = [s, 1, 1];
        // Pelat dada kiri dan kanan, tepi bawah melengkung ke tengah
        b.add(ihPlate(S, { a: [(v) => 0.13 + 0.10 * (1 - v), (v) => 1.30 - 0.16 * v], u: [(c) => (fem ? 0.75 : 0.45) + 1.25 * c * c, (c) => 4.55 - 0.55 * c], t: 0.045 * w + 0.012, n: 9, k: 6 }), arm, [0, 0, 0], [0, 0, 0], mir);
        // Pelat sisi rusuk dan belikat
        b.add(ihPlate(S, { a: [1.48, 2.10], u: [(c) => 0.7 + 0.5 * c, 3.4], t: 0.03 * w + 0.008, n: 4, k: 4 }), arm, [0, 0, 0], [0, 0, 0], mir);
        b.add(ihPlate(S, { a: [2.24, 3.02], u: [(c) => 1.7 - 1.2 * c, 4.6], t: 0.04 * w + 0.010, n: 5, k: 5 }), arm, [0, 0, 0], [0, 0, 0], mir);
        // Celah energi miring di dada
        if (id !== 'melody' || fem) b.add(ihPlate(S, { a: [0.62, 1.10], u: [(c) => 2.72 + 0.42 * c, (c) => 2.98 + 0.42 * c], t: 0.012, lift: 0.045 * w + 0.010, n: 4, k: 2, sink: 0.9 }), m.core, [0, 0, 0], [0, 0, 0], mir);
        // Rusuk samping perut
        for (let i = 0; i < 3; i++) b.add(ihPlate(F, { a: [1.02, 1.95], u: [0.30 + i * 0.56, 0.74 + i * 0.56], t: 0.020 * w + 0.006, n: 4, k: 2 }), tr, [0, 0, 0], [0, 0, 0], mir);
      });
      // Ruas perut serangga: empat ruas yang makin menyempit
      for (let i = 0; i < 4; i++) {
        const u0 = 0.10 + i * 0.47;
        b.add(ihPlate(F, { a: [(v) => -0.62 - 0.08 * i - 0.14 * v, (v) => 0.62 + 0.08 * i + 0.14 * v], u: [(c) => u0 + 0.16 * Math.abs(c * 2 - 1), (c) => u0 + 0.42 + 0.16 * Math.abs(c * 2 - 1)], t: 0.030 * w + 0.010, n: 6, k: 2 }), arm);
      }
      // Tulang punggung
      for (let i = 0; i < 5; i++) { const q = ihAt(F, 0.35 + i * 0.75); b.add(ihBall(0.045 * w + 0.012, 8, 6), i % 2 ? tr : arm, [0, q[0], -(q[3] + 0.028 * w)], [0, 0, 0], [1.1, 0.75, 0.9]); }
      b.into(grp);

      // Kerah leher (slot NK)
      const C = [[0.93 * h, 0.34 * w, D * 0.66, D * 0.76], [1.02 * h, 0.285 * w, D * 0.56, D * 0.66], [1.10 * h, 0.255 * w, D * 0.52, D * 0.62]];
      const collar = new THREE.Mesh(ihPlate(C, { a: [0.42, Math.PI * 2 - 0.42], u: [0, (c) => 1.5 + 0.5 * Math.sin(Math.PI * c)], t: 0.030 * w + 0.012, n: 20, k: 3, back: true }), isElder ? m.warmWhite : m.armor);
      collar.name = 'IH_NK';
      grp.add(collar);
      return grp;
    }

    // --- Kaki ----------------------------------------------------------------
    function createSculptedMechaLeg(m, s, legLen, thick = 1.0, isElder = false) {
      const leg = new THREE.Group();
      leg.name = 'IH_LEG';
      const T = thick, L = legLen, th = L * 0.47, yA = -L + 0.18 * T, sh = -th - yA, fem = ihBuild.variant === 'B', boxy = ihBuild.id === 'gearbox' && !fem ? 3.0 : 2.15;
      const arm = isElder ? m.gold : m.armor, tr = isElder ? m.warmWhite : (m.trim || m.secondary), ac = isElder ? m.warmWhite : m.secondary, fr = ihFrame(m);
      const b = ihBin(), k = fem ? 0.90 : 1;

      // Sendi pinggul + cakram
      b.add(ihBall(0.135 * T, 12, 9), fr);
      b.add(ihDisc(0.10 * T, 0.05 * T), ac, [0.135 * T, -0.01, 0]);
      // Paha
      const S1 = [[-th + 0.02 * T, 0.085 * T, 0.09 * T, 0.085 * T], [-th * 0.80, 0.125 * T, 0.13 * T, 0.115 * T], [-th * 0.50, 0.165 * T, 0.175 * T, 0.155 * T], [-th * 0.22, 0.185 * T, 0.180 * T, 0.185 * T], [-0.02, 0.150 * T, 0.135 * T, 0.160 * T], [0.05 * T, 0.09 * T, 0.08 * T, 0.10 * T]].map((q) => [q[0], q[1] * k, q[2], q[3], 0, 0, boxy]);
      b.add(ihLoft(S1, 16, 10), arm);
      b.add(ihPlate(S1, { a: [0.70, 2.25], u: [(c) => 1.35 + 1.1 * Math.pow(Math.abs(c * 2 - 1), 2), (c) => 4.1 - 0.5 * Math.abs(c * 2 - 1)], t: 0.030 * T, n: 7, k: 5 }), tr);
      b.add(ihPlate(S1, { a: [-0.55, 0.50], u: [(c) => 0.7 + 0.5 * Math.abs(c * 2 - 1), (c) => 2.5 + 0.6 * Math.sin(Math.PI * c)], t: 0.022 * T, n: 6, k: 4 }), arm);
      // Lutut: poros, cakram, tempurung berujung
      b.add(ihAxle(0.092 * T, 0.225 * T * k), fr, [0, -th, 0]);
      [1, -1].forEach((q) => b.add(ihDisc(0.072 * T, 0.03 * T, 12), ac, [q * 0.11 * T * k, -th, 0], [0, 0, 0], [q, 1, 1]));
      const K = [[-th - 0.17 * T, 0.09 * T, 0.125 * T, 0.05], [-th - 0.06 * T, 0.125 * T, 0.175 * T, 0.05], [-th + 0.05 * T, 0.125 * T, 0.185 * T, 0.05], [-th + 0.17 * T, 0.09 * T, 0.140 * T, 0.05]];
      b.add(ihPlate(K, { a: [-1.15, 1.15], u: [(c) => 0.95 * Math.pow(Math.abs(c * 2 - 1), 1.4), (c) => 3 - 0.95 * Math.pow(Math.abs(c * 2 - 1), 1.4)], t: 0.034 * T, n: 8, k: 4, back: true }), arm);
      b.add(ihBall(0.034 * T, 8, 6), m.core, [0, -th, 0.215 * T], [0, 0, 0], [1.2, 0.8, 0.6]);
      // Betis: menonjol di belakang, menyempit di pergelangan
      const S2 = [[yA, 0.080 * T, 0.082 * T, 0.082 * T], [yA + sh * 0.18, 0.098 * T, 0.105 * T, 0.105 * T], [yA + sh * 0.48, 0.138 * T, 0.140 * T, 0.165 * T], [yA + sh * 0.74, 0.152 * T, 0.145 * T, 0.180 * T], [yA + sh * 0.92, 0.120 * T, 0.115 * T, 0.130 * T]].map((q) => [q[0], q[1] * k, q[2], q[3], 0, 0, boxy]);
      b.add(ihLoft(S2, 16, 10), arm);
      b.add(ihPlate(S2, { a: [-0.80, 0.80], u: [(c) => 0.35 + 0.35 * Math.abs(c * 2 - 1), (c) => 3.25 + 0.5 * Math.sin(Math.PI * c)], t: 0.030 * T, n: 7, k: 6 }), tr);
      [1, -1].forEach((q) => b.add(ihPlate(S2, { a: [0.95, 1.18], u: [1.6, 3.0], t: 0.014 * T, n: 2, k: 3 }), m.core, [0, 0, 0], [0, 0, 0], [q, 1, 1]));
      b.add(ihPlate(S2, { a: [2.05, Math.PI * 2 - 2.05], u: [(c) => 1.5 + 0.6 * Math.abs(c * 2 - 1), 3.7], t: 0.026 * T, n: 7, k: 4 }), tr);
      // Pergelangan + manset
      b.add(ihBall(0.088 * T, 10, 8), fr, [0, yA, 0]);
      const A = [[yA - 0.02 * T, 0.150 * T, 0.155 * T, 0.140 * T], [yA + 0.10 * T, 0.115 * T, 0.120 * T, 0.115 * T]];
      b.add(ihPlate(A, { a: [-2.3, 2.3], u: [0, 1], t: 0.026 * T, n: 12, k: 2, back: true }), arm);
      // Telapak: tumit, punggung kaki, dua cakar tarsal membulat seperti kaki serangga
      const fz = fem ? 0.24 : 0.23, fw = fem ? 0.82 : 1;
      const S3 = [[-L, 0.115 * T * fw, fz * T, 0.14 * T], [-L + 0.035 * T, 0.132 * T * fw, (fz + 0.02) * T, 0.155 * T], [-L + 0.09 * T, 0.120 * T * fw, (fz - 0.03) * T, 0.140 * T], [-L + 0.15 * T, 0.092 * T * fw, 0.115 * T, 0.105 * T], [-L + 0.20 * T, 0.066 * T * fw, 0.066 * T, 0.066 * T]];
      b.add(ihLoft(S3, 16, 8), fr);
      b.add(ihPlate(S3, { a: [-1.35, 1.35], u: [1.55, 3.7], t: 0.026 * T, n: 8, k: 4 }), arm);
      b.add(ihPlate(S3, { a: [2.2, Math.PI * 2 - 2.2], u: [0.5, 3.0], t: 0.026 * T, n: 6, k: 3 }), arm);
      const toe = () => { const g = ihBall(1, 10, 8); g.applyMatrix4(new THREE.Matrix4().makeScale((fem ? 0.056 : 0.070) * T, 0.060 * T, (fem ? 0.155 : 0.135) * T)); return g; };
      [1, -1].forEach((q) => b.add(toe(), q > 0 ? arm : arm, [q * (fem ? 0.046 : 0.070) * T, -L + 0.060 * T, (fz + 0.035) * T], [0.10, q * 0.16, 0]));
      return b.into(leg, s);
    }

    // --- Bahu per klan (slot SH) ---------------------------------------------
    function ihPauldron(m, s, T, isElder) {
      const g = new THREE.Group(), b = ihBin(), id = ihBuild.id, fem = ihBuild.variant === 'B';
      const arm = isElder ? m.gold : m.armor, tr = isElder ? m.warmWhite : (m.trim || m.secondary), ac = isElder ? m.warmWhite : m.secondary;
      const cx = 0.10 * T;
      if (fem) {
        // Opsi B: kelopak zirah berlapis yang menyapu ke luar dan ke atas
        const up = id === 'flora' || id === 'docbot' || id === 'pixel' ? 1.12 : 1;
        [[0.50, 0.170, 0.30, -0.02, arm], [0.42, 0.150, 0.02, -0.03, tr], [0.34, 0.130, -0.30, -0.04, arm]].forEach((q, i) => {
          b.add(ihLeaf(q[0] * T * up, q[1] * T, 0.050 * T, { arch: 0.085 * T, cup: 0.10 * T, peak: 0.42, root: 0.75, n: 9 }), q[4], [-0.10 * T, (0.13 - i * 0.045) * T, q[3] * T], [0, 0, q[2]]);
        });
        b.add(ihBall(0.150 * T, 12, 9), arm, [0.03 * T, 0.045 * T, 0], [0, 0, 0], [1.05, 0.95, 1.08]);
        b.add(ihDisc(0.052 * T, 0.03 * T, 12), m.core, [0.13 * T, 0.03 * T, 0.10 * T], [0, -0.7, 0]);
        return b.into(g, s);
      }
      const p = id === 'gearbox' ? 3.4 : (id === 'pixel' || id === 'turbo' ? 2.8 : 2.2), big = id === 'gearbox' || id === 'nova' ? 1.10 : 1.0;
      const ring = (y0, y1, r0, r1, z0, z1) => [[y0 * T, r0 * T * big, z0 * T * big, z0 * T * big, 0, cx, p], [(y0 + y1) * 0.5 * T, (r0 * 0.45 + r1 * 0.55 + 0.012) * T * big, (z0 * 0.45 + z1 * 0.55 + 0.012) * T * big, (z0 * 0.45 + z1 * 0.55 + 0.012) * T * big, 0, cx, p], [y1 * T, r1 * T * big, z1 * T * big, z1 * T * big, 0, cx, p]];
      const out = [Math.PI * 0.5 - 1.75, Math.PI * 0.5 + 1.75];
      // Tiga lempeng bertumpuk seperti cangkang kumbang
      b.add(ihPlate(ring(-0.25, -0.02, 0.245, 0.240, 0.215, 0.215), { a: out, u: [(c) => 0.55 * Math.pow(Math.abs(c * 2 - 1), 2), 2], t: 0.026 * T, n: 12, k: 3, back: true }), tr);
      b.add(ihPlate(ring(-0.13, 0.11, 0.275, 0.235, 0.240, 0.215), { a: out, u: [(c) => 0.60 * Math.pow(Math.abs(c * 2 - 1), 2), 2], t: 0.030 * T, n: 12, k: 3, back: true }), arm);
      b.add(ihLoft([[0.00, 0.255, 0.235, 0.235], [0.12, 0.262, 0.240, 0.240], [0.23, 0.205, 0.190, 0.190], [0.30, 0.10, 0.095, 0.095], [0.315, 0.002, 0.002, 0.002]].map((q) => [q[0] * T, q[1] * T * big, q[2] * T * big, q[3] * T * big, 0, cx, p]), 18, 9), arm);
      const topS = [[0.02, 0.262, 0.240, 0.240], [0.12, 0.266, 0.244, 0.244], [0.23, 0.208, 0.193, 0.193], [0.30, 0.10, 0.095, 0.095]].map((q) => [q[0] * T, q[1] * T * big, q[2] * T * big, q[3] * T * big, 0, cx, p]);
      if (id === 'melody') {
        // Corong tymbal di sisi bahu
        b.add(ihLoftX([[0, 0.150 * T], [0.05 * T, 0.165 * T], [0.07 * T, 0.140 * T], [0.03 * T, 0.060 * T]], 18), ac, [0.33 * T, 0.06 * T, 0]);
        b.add(ihBall(0.060 * T, 10, 8), m.core, [0.37 * T, 0.06 * T, 0], [0, 0, 0], [0.5, 1, 1]);
      } else if (id === 'flora') {
        [0.35, 0.02, -0.32].forEach((r, i) => b.add(ihLeaf((0.44 - i * 0.05) * T, 0.150 * T, 0.045 * T, { arch: 0.07 * T, cup: 0.09 * T, peak: 0.42, root: 0.5 }), i === 1 ? ac : arm, [0.02 * T, (0.27 - i * 0.10) * T, 0], [0, 0, r]));
      } else if (id === 'turbo') {
        [0, 1].forEach((i) => b.add(ihLeaf((0.46 - i * 0.10) * T, 0.080 * T, 0.045 * T, { rise: 0.10 * T, peak: 0.35, root: 0.8 }), i ? ac : arm, [(0.20 - i * 0.10) * T, (0.22 + i * 0.05) * T, -0.05 * T], [0, 1.25, 0.45]));
        b.add(ihPlate(topS, { a: [0.75, 2.35], u: [0.35, 0.75], t: 0.014 * T, n: 6, k: 2 }), m.core);
      } else {
        // Punggung bahu bertulang + garis cahaya
        b.add(ihPlate(topS, { a: [(v) => 1.15 - 0.15 * v, (v) => 1.99 + 0.15 * v], u: [0.1, 2.8], t: 0.028 * T, n: 5, k: 5 }), id === 'nova' || id === 'sparky' ? ac : tr);
        [1, -1].forEach((q) => b.add(ihPlate(topS, { a: q > 0 ? [0.35, 0.95] : [2.19, 2.79], u: [0.45, 0.85], t: 0.012 * T, n: 3, k: 2 }), m.core));
        if (id === 'gearbox') [[0.2, 0.6], [1.0, 0.45], [2.1, 0.45], [2.9, 0.6]].forEach((r) => { const q = ihPoint(topS, r[1], r[0], 0.004); b.add(ihBall(0.022 * T, 6, 5), ac, q); });
        if (id === 'docbot') b.add(ihDisc(0.085 * T, 0.035 * T, 18), ac, [0.355 * T, -0.01 * T, 0]);
        if (id === 'nova') b.add(new THREE.OctahedronGeometry(0.055 * T, 0), m.core, [0.40 * T, 0.05 * T, 0], [0, 0, 0], [0.6, 1.2, 1]);
      }
      return b.into(g, s);
    }

    // --- Lengan ---------------------------------------------------------------
    function createSculptedMechaArm(m, s, armLen, thick = 1.0, isElder = false) {
      const arm = new THREE.Group();
      const T = thick, up = armLen * 0.45, fo = armLen * 0.48, yW = -up - fo, x0 = 0.05 * T, fem = ihBuild.variant === 'B', k = fem ? 0.88 : 1;
      const aM = isElder ? m.gold : m.armor, tr = isElder ? m.warmWhite : (m.trim || m.secondary), ac = isElder ? m.warmWhite : m.secondary, fr = ihFrame(m);
      const px = ihBuild.id === 'gearbox' && !fem ? 2.9 : 2.1, b = ihBin();
      b.add(ihBall(0.130 * T, 12, 9), fr);

      // Lengan atas: rangka gelap terlihat di bahu dan siku, bisep berzirah di tengah
      b.add(ihLoft([[-up, 0.070 * T, 0.070 * T, 0.070 * T, 0, x0], [-up * 0.5, 0.082 * T, 0.085 * T, 0.082 * T, 0, x0], [0, 0.085 * T, 0.085 * T, 0.085 * T, 0, x0]], 10, 4), fr);
      const U = [[-up * 0.86, 0.084 * T, 0.086 * T, 0.082 * T], [-up * 0.66, 0.112 * T, 0.120 * T, 0.108 * T], [-up * 0.44, 0.120 * T, 0.124 * T, 0.118 * T], [-up * 0.26, 0.100 * T, 0.100 * T, 0.100 * T]].map((q) => [q[0], q[1] * k, q[2] * k, q[3] * k, 0, x0, px]);
      b.add(ihLoft(U, 14, 6), aM);
      b.add(ihPlate(U, { a: [0.85, 2.30], u: [0.45, (c) => 2.5 - 0.4 * Math.abs(c * 2 - 1)], t: 0.022 * T, n: 6, k: 3 }), tr);

      // Siku: poros + cakram + pelindung
      b.add(ihAxle(0.080 * T, 0.185 * T * k, 12), fr, [x0, -up, 0.01]);
      [1, -1].forEach((q) => b.add(ihDisc(0.062 * T, 0.026 * T, 12), ac, [x0 + q * 0.09 * T * k, -up, 0.01], [0, 0, 0], [q, 1, 1]));
      const E = [[-up - 0.10 * T, 0.080 * T, 0.05 * T, 0.110 * T, 0, x0], [-up, 0.090 * T, 0.05 * T, 0.130 * T, 0, x0], [-up + 0.10 * T, 0.070 * T, 0.05 * T, 0.105 * T, 0, x0]];
      b.add(ihPlate(E, { a: [Math.PI - 1.0, Math.PI + 1.0], u: [(c) => 0.8 * Math.pow(Math.abs(c * 2 - 1), 1.5), (c) => 2 - 0.8 * Math.pow(Math.abs(c * 2 - 1), 1.5)], t: 0.026 * T, n: 6, k: 3, back: true }), aM);

      // Lengan bawah: melebar dekat siku, menyempit di pergelangan
      const z0 = 0.035, V = [[yW + 0.015 * T, 0.072 * T, 0.076 * T, 0.074 * T], [yW + fo * 0.22, 0.092 * T, 0.098 * T, 0.094 * T], [yW + fo * 0.55, 0.128 * T, 0.134 * T, 0.130 * T], [yW + fo * 0.80, 0.142 * T, 0.144 * T, 0.146 * T], [yW + fo * 0.95, 0.105 * T, 0.105 * T, 0.105 * T]].map((q) => [q[0], q[1] * k, q[2] * k, q[3] * k, z0 * q[1] / (0.14 * T), x0 + 0.01 * T, px]);
      b.add(ihLoft(V, 16, 9), aM);
      b.add(ihPlate(V, { a: [0.55, 2.55], u: [(c) => 0.45 + 0.7 * Math.pow(Math.abs(c * 2 - 1), 2), (c) => 3.55 + 0.35 * Math.sin(Math.PI * c)], t: 0.034 * T, n: 8, k: 6 }), tr);
      b.add(ihPlate(V, { a: [1.42, 1.68], u: [1.2, 3.1], t: 0.012 * T, lift: 0.030 * T, n: 2, k: 4, sink: 0.9 }), m.core);
      b.add(ihPlate(V, { a: [-1.35, 0.25], u: [(c) => 1.4 + 0.4 * c, 3.5], t: 0.018 * T, n: 6, k: 4 }), aM);
      b.add(new THREE.TorusGeometry(0.082 * T * k, 0.016 * T, 6, 16), isElder ? m.warmWhite : m.core, [x0 + 0.01 * T, yW + 0.025 * T, 0.03], [Math.PI / 2, 0, 0]);

      // Tangan: telapak, empat jari dua ruas, dan jempol; sedikit menekuk, ramah
      const hx = x0 + 0.01 * T, hz = 0.03;
      b.add(ihLoft([[yW - 0.105 * T, 0.028 * T, 0.066 * T, 0.066 * T], [yW - 0.055 * T, 0.040 * T, 0.074 * T, 0.070 * T], [yW + 0.01 * T, 0.044 * T, 0.054 * T, 0.054 * T]].map((q) => [q[0], q[1], q[2], q[3], hz, hx, 2.8]), 12, 4), fr);
      b.add(ihLoft([[yW - 0.092 * T, 0.012 * T, 0.050 * T, 0.050 * T], [yW - 0.045 * T, 0.020 * T, 0.060 * T, 0.056 * T], [yW - 0.002 * T, 0.012 * T, 0.040 * T, 0.040 * T]].map((q) => [q[0], q[1], q[2], q[3], hz, hx + 0.036 * T, 2.6]), 10, 4), aM);
      const seg = (r0, r1, len) => { const g = ihLoft([[-len, r1 * 0.55, r1 * 0.55, r1 * 0.55], [-len * 0.86, r1, r1, r1], [0, r0, r0, r0]], 6, 3); return g; };
      [-0.050, -0.017, 0.017, 0.050].forEach((z, i) => {
        const l1 = (i === 0 || i === 3 ? 0.056 : 0.066) * T, l2 = l1 * 0.86, a1 = -0.22, a2 = -0.70, y0 = yW - 0.098 * T;
        b.add(seg(0.0185 * T, 0.0165 * T, l1), fr, [hx, y0, hz + z * T], [0, 0, a1]);
        b.add(seg(0.0175 * T, 0.0120 * T, l2), aM, [hx + Math.sin(a1) * l1, y0 - Math.cos(a1) * l1, hz + z * T], [0, 0, a2]);
      });
      b.add(seg(0.021 * T, 0.018 * T, 0.058 * T), fr, [hx - 0.005 * T, yW - 0.040 * T, hz + 0.062 * T], [-0.75, 0, -0.15]);
      b.add(seg(0.019 * T, 0.013 * T, 0.050 * T), aM, [hx - 0.013 * T, yW - 0.082 * T, hz + 0.101 * T], [-0.20, 0, -0.35]);
      b.into(arm, s);

      const shoulder = ihPauldron(m, s, T, isElder);
      shoulder.name = 'IH_SH'; // slot bahu tetap terpisah untuk Tukar Part
      arm.add(shoulder);
      return arm;
    }

    // --- Wajah LED --------------------------------------------------------------
    function addExpressionFace(parent, yOff, zPos, scale, m) {
      if (isSilhouette) return;
      const face = new THREE.Group();
      face.position.set(0, yOff, zPos);
      const expr = EXPRESSIONS[exprIdx] || 'Senang', b = ihBin(), sc = scale, baby = ihBuild.phase === 0;
      const eyeMat = m.core, dark = m.visor || m.core, lite = m.warmWhite || m.core, dx = (baby ? 0.150 : 0.130) * sc;
      const round = (s, r) => {
        b.add(ihBall(r, 16, 10), eyeMat, [s * dx, 0.022 * sc, -0.018 * sc], [0, 0, 0], [0.92, 1.08, 0.30]);
        b.add(ihBall(r * 0.56, 12, 8), dark, [s * dx * 0.94, 0.016 * sc, r * 0.24 - 0.018 * sc], [0, 0, 0], [0.90, 1.08, 0.26]);
        b.add(ihBall(r * 0.23, 8, 6), lite, [s * dx * 0.94 + r * 0.24, 0.022 * sc + r * 0.36, r * 0.40 - 0.018 * sc], [0, 0, 0], [1, 1, 0.4]);
        b.add(ihBall(r * 0.12, 6, 5), lite, [s * dx * 0.94 - r * 0.22, 0.022 * sc - r * 0.24, r * 0.40 - 0.018 * sc], [0, 0, 0], [1, 1, 0.4]);
      };
      const wink = (s) => b.add(new THREE.TorusGeometry(0.054 * sc, 0.016 * sc, 8, 14, Math.PI), eyeMat, [s * dx, 0.012 * sc, 0]);
      let blushMat = null;
      const blush = () => blushMat || (blushMat = new THREE.MeshStandardMaterial({ color: 0xff9bb8, emissive: 0xff6f9c, emissiveIntensity: 0.3, roughness: 0.6 }));
      const almond = (s) => {
        const q = new THREE.Shape(), a = 0.085 * sc, h = 0.050 * sc;
        q.moveTo(-a, -h * 0.35); q.quadraticCurveTo(-a * 0.55, h * 1.25, a * 0.35, h * 1.20); q.quadraticCurveTo(a * 0.95, h * 0.95, a, h * 0.45);
        q.quadraticCurveTo(a * 0.40, -h * 0.75, -a * 0.30, -h * 0.80); q.quadraticCurveTo(-a * 0.80, -h * 0.75, -a, -h * 0.35);
        const g = new THREE.ExtrudeGeometry(q, { depth: 0.010 * sc, bevelEnabled: true, bevelSize: 0.005 * sc, bevelThickness: 0.006 * sc, bevelSegments: 2, curveSegments: 6 });
        b.add(g, eyeMat, [s * dx, 0.018 * sc, 0], [0, s * 0.18, 0], [s, 1, 1]);
        b.add(ihBall(0.014 * sc, 6, 5), lite, [s * dx + 0.022 * sc, 0.045 * sc, 0.020 * sc], [0, 0, 0], [1, 1, 0.4]);
      };
      [-1, 1].forEach((s) => {
        if (expr === 'Senang') { if (baby) round(s, 0.088 * sc); else almond(s); }
        else if (expr === 'Kaget') { if (baby) round(s, 0.100 * sc); else b.add(new THREE.TorusGeometry(0.056 * sc, 0.016 * sc, 8, 18), eyeMat, [s * dx, 0.024 * sc, 0]); }
        else if (expr === 'Bintang') {
          const q = new THREE.Shape(), R = 0.078 * sc;
          for (let i = 0; i < 10; i++) { const r = i % 2 ? R * 0.48 : R, a = Math.PI / 2 + i * Math.PI / 5; if (i) q.lineTo(Math.cos(a) * r, Math.sin(a) * r); else q.moveTo(0, r); }
          b.add(new THREE.ExtrudeGeometry(q, { depth: 0.012 * sc, bevelEnabled: true, bevelSize: 0.005 * sc, bevelThickness: 0.006 * sc, bevelSegments: 1 }), eyeMat, [s * dx, 0.022 * sc, 0]);
        } else if (expr === 'Ragu') {
          // v11.6 Ragu: satu mata menyipit dengan alis naik, satu mata biasa
          if (s > 0) {
            b.add(ihBall(0.072 * sc, 14, 8), eyeMat, [s * dx, 0.02 * sc, -0.01 * sc], [0, 0, 0.1], [1.12, 0.42, 0.3]);
            b.add(ihBall(0.05 * sc, 10, 6), eyeMat, [s * dx, 0.115 * sc, -0.01 * sc], [0, 0, 0.28], [1.45, 0.3, 0.3]);
          } else if (baby) round(s, 0.084 * sc); else almond(s);
        } else if (expr === 'Malu') {
          // v11.6 Malu: mata kecil melirik ke bawah dan pipi merona
          round(s, (baby ? 0.072 : 0.062) * sc);
          b.add(ihBall(0.046 * sc, 12, 8), blush(), [s * dx * 1.32, -0.05 * sc, 0.004 * sc], [0, 0, 0], [1.45, 0.7, 0.25]);
        } else if (expr === 'Lega') {
          // v11.6 Lega: dua mata terpejam lengkung, senyum lebar yang tenang
          b.add(new THREE.TorusGeometry(0.056 * sc, 0.016 * sc, 8, 14, Math.PI), eyeMat, [s * dx, 0.006 * sc, 0]);
        } else if (s > 0) wink(s); else if (baby) round(s, 0.088 * sc); else almond(s);
      });
      const mw = expr === 'Kaget' ? [0.55, 1.35, 1] : expr === 'Ragu' ? [0.62, 0.4, 1] : expr === 'Malu' ? [0.55, 0.6, 1] : expr === 'Lega' ? [1.22, 0.85, 1] : [1, 1, 1];
      const mz = Math.PI * 1.07 + (expr === 'Ragu' ? 0.32 : 0);
      b.add(new THREE.TorusGeometry((baby ? 0.062 : 0.052) * sc, 0.012 * sc, 8, 16, Math.PI * 0.86), eyeMat, [0, (baby ? -0.066 : -0.062) * sc, 0], [0, 0, mz], mw);
      b.into(face);
      parent.add(face);
    }

    // --- Kepala -----------------------------------------------------------------
    // Tengkorak loft + kaca depan yang mengikuti lekuk + alis, pipi, dan dagu berlapis
    function ihSkull(sc, o = {}) {
      const p = o.p || 2.1, w = o.w || 1, t = o.tall || 1, n = o.nape || 1;
      return [[-0.265, 0.095, 0.150, 0.110], [-0.195, 0.165, 0.225, 0.180], [-0.090, 0.222, 0.272, 0.242], [0.040, 0.252, 0.288, 0.285], [0.165, 0.232, 0.262, 0.290], [0.262, 0.162, 0.190, 0.232], [0.318, 0.075, 0.090, 0.130], [0.332, 0.002, 0.002, 0.002]]
        .map((q) => [(q[0] > 0 ? q[0] * t : q[0]) * sc, q[1] * w * sc, q[2] * sc, q[3] * n * sc, 0, 0, p]);
    }
    function ihHelmet(b, m, sc, o = {}) {
      const S = ihSkull(sc, o), arm = o.arm || m.armor, tr = o.trim || m.trim || m.secondary, ac = o.accent || m.secondary;
      b.add(ihLoft(S, 20, 14), arm);
      b.add(ihPlate(S, { a: [-1.16, 1.16], u: [1.30, 4.25], t: 0.020 * sc, n: 12, k: 7, round: 0.16 }), m.visor);
      // Alis V, pipi, dagu: tiga lapis di sekitar kaca
      const vee = o.vee === undefined ? 0.55 : o.vee;
      b.add(ihPlate(S, { a: [-1.34, 1.34], u: [(c) => 3.62 + vee * Math.pow(Math.abs(c * 2 - 1), 1.1), (c) => 4.72 + 0.35 * Math.abs(c * 2 - 1)], t: 0.040 * sc, n: 14, k: 3 }), o.brow || arm);
      [1, -1].forEach((s) => {
        b.add(ihPlate(S, { a: [(v) => 0.86 - 0.30 * (1 - v), 1.85], u: [(c) => 0.55 + 0.75 * c, (c) => 1.95 + 1.35 * Math.min(1, c * 1.6)], t: 0.036 * sc, n: 6, k: 5 }), o.cheek || tr, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
      });
      if (o.guard !== false) {
        b.add(ihPlate(S, { a: [(v) => -0.30 - 0.32 * v, (v) => 0.30 + 0.32 * v], u: [0.10, (c) => 1.42 - 0.22 * Math.cos((c * 2 - 1) * Math.PI * 0.5)], t: 0.046 * sc, n: 6, k: 3 }), o.chin || tr);
      }
      // Jambul tengah
      if (o.crest !== false) b.add(ihPlate(S, { a: [(v) => -0.16 + 0.04 * v, (v) => 0.16 - 0.04 * v], u: [4.0, 6.4], t: 0.050 * sc, n: 3, k: 6 }), o.crestMat || ac);
      // Cakram telinga
      if (o.ears !== false) [1, -1].forEach((s) => b.add(ihDisc(0.082 * sc, 0.050 * sc, 16), ac, [s * 0.235 * (o.w || 1) * sc, 0.015 * sc, -0.03 * sc], [0, 0, 0], [s, 1, 1]));
      return S;
    }
    // Kepala bayi: kubah bulat besar + kaca lebar yang rapi mengikuti lekuk
    function ihBabySkull(m, domeMat, r, faceZ, rimMat) {
      const k = r / 0.47, f = (faceZ - 0.020) / 0.47;
      const S = [[-0.335, 0.150, 0.150, 0.150], [-0.260, 0.320, 0.330, 0.310], [-0.120, 0.460, 0.452, 0.440], [0.040, 0.500, 0.470, 0.480], [0.200, 0.455, 0.420, 0.450], [0.325, 0.325, 0.300, 0.335], [0.400, 0.165, 0.155, 0.175], [0.418, 0.002, 0.002, 0.002]]
        .map((q) => [q[0] * k, q[1] * k, q[2] * f, q[3] * k, 0, 0, 2.1]);
      const b = ihBin(), dome = new THREE.Group();
      b.add(ihLoft(S, 30, 18), domeMat);
      b.add(ihPlate(S, { a: [-1.13, 1.13], u: [0.98, 4.18], t: 0.022, n: 14, k: 8, round: 0.17 }), rimMat || m.trim || m.secondary);
      b.into(dome);
      const visor = new THREE.Mesh(ihPlate(S, { a: [-1.03, 1.03], u: [1.12, 4.02], t: 0.020, lift: 0.014, n: 14, k: 8, round: 0.17 }), m.visor);
      return [dome, visor];
    }
    // Sarung tangan bayi: telapak bulat, tiga jari gembul, dan jempol
    function ihMittGeo(r) {
      const b = ihBin();
      b.add(ihBall(r * 0.86, 12, 9), 'x', [0, r * 0.12, 0], [0, 0, 0], [0.92, 0.95, 1]);
      [-0.50, 0, 0.50].forEach((z) => b.add(ihBall(r * 0.36, 8, 7), 'x', [0, -r * 0.66, z * r], [0, 0, 0], [0.95, 1.30, 0.92]));
      b.add(ihBall(r * 0.34, 8, 7), 'x', [0, -r * 0.12, r * 0.92], [-0.7, 0, 0], [0.9, 1.3, 0.9]);
      return b.one();
    }
    // Lengan bayi dengan lekuk siku
    const ihBabyArmGeo = (r, len) => makeLatheProfile([[r * 0.55, -len], [r * 0.92, -len * 0.90], [r * 1.04, -len * 0.74], [r * 0.92, -len * 0.58], [r * 0.66, -len * 0.52], [r * 0.90, -len * 0.45], [r * 1.02, -len * 0.28], [r * 0.86, -len * 0.08], [r * 0.60, 0]], 14);
    function ihToesGeo(r) {
      const b = ihBin();
      [-0.62, 0, 0.62].forEach((x) => b.add(ihBall(r * 0.44, 8, 7), 'x', [x * r, 0, r * (0.62 - Math.abs(x) * 0.18)], [0, 0, 0], [0.95, 1.05, 1.15]));
      return b.one();
    }
    // Kaki kecil menekuk untuk bayi yang terbang (serangga: tiga pasang anggota gerak)
    function ihDangleLegs(body, m, list, mat, padMat) {
      list.forEach((q) => [1, -1].forEach((s) => {
        const [x, y, z, l, r] = q, b = ihBin();
        b.add(makeCurvedHorn([[s * x, y, z], [s * (x + l * 0.42), y - l * 0.30, z + l * 0.14], [s * (x + l * 0.34), y - l * 0.78, z + l * 0.26]], r, r * 0.62, 8, 7), mat);
        b.add(ihBall(r * 1.35, 8, 7), padMat, [s * (x + l * 0.34), y - l * 0.82, z + l * 0.30], [0, 0, 0], [1, 0.85, 1.25]);
        b.into(ihHipGroup(body, [s * x, y, z]));
      }));
    }
    // Pasangan kaki tengah untuk bayi berdiri: dua lengan + empat kaki = enam anggota gerak serangga
    function ihMidLeg(leg, s, mat, padMat, toeMat) {
      const b = ihBin();
      b.add(ihBabyArmGeo(0.135, 0.20), mat, [s * 0.10, 0.02, -0.34], [0.10, 0, s * 0.16]);
      b.add(ihBall(0.135, 12, 9), padMat, [s * 0.145, -0.255, -0.31], [0, s * 0.35, 0], [1, 0.62, 1.25]);
      b.add(ihToesGeo(0.115), toeMat, [s * 0.165, -0.262, -0.245], [0, s * 0.35, 0], [1, 0.62, 1.05]);
      b.into(leg);
    }
    // Lengan kecil bayi terbang: tidak lagi hanya bola tangan yang melayang
    function ihFairyArm(arm, hand, mat, s) {
      const b = ihBin();
      b.add(ihBabyArmGeo(0.075, 0.20), mat, [0, 0.04, 0], [-0.35, 0, s * 0.35]);
      b.into(arm);
      hand.position.set(s * 0.085, -0.17, 0.085);
    }
    // Daun tegak: pangkal di titik asal, tumbuh ke +y, muka ke +z
    function ihLeafUp(len, w, th, o) { const g = ihLeaf(len, w, th, o); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); return g; }
    // --- Kepala per klan (v9.5.0, dicocokkan dengan lembar konsep) -------------
    function ihHeadGroup() { const h = new THREE.Group(); h.name = 'IH_HD'; h.userData.glows = []; return h; }
    function ihGlow(head, geo, mat, p, sc) {
      const g = new THREE.Mesh(geo, mat); g.position.set(p[0], p[1], p[2]); if (sc) g.scale.set(sc[0], sc[1], sc[2]);
      head.add(g); head.userData.glows.push(g); return g;
    }
    function ihHalo(b, m, sc, r) { b.add(new THREE.TorusGeometry(r * sc, 0.018 * sc, 8, 40), m.gold, [0, 0.09 * sc, -0.18 * sc]); }
    // Bilah tegak: ihLeaf (sepanjang +x) diputar ke atas; tilt > 0 condong ke luar, back > 0 condong ke belakang
    function ihBlade(b, mat, s, p, len, w, tilt, back, o = {}) {
      const g = ihLeaf(len, w, o.th || 0.05, Object.assign({ peak: 0.34, root: 0.55, cup: w * 0.35, rise: 0 }, o));
      g.rotateX(o.face === undefined ? Math.PI / 2 : o.face); g.rotateZ(Math.PI / 2 - tilt); g.rotateX(-back);
      b.add(g, mat, [s * p[0], p[1], p[2]], [0, 0, 0], [s, 1, 1]);
    }
    function createSculptedSparkyHead(m, scale = 1.0, isElder = false) {
      const head = ihHeadGroup(), sc = scale, b = ihBin();
      head.name = 'IH_HD';
      const arm = isElder ? m.gold : m.armor, ac = isElder ? m.warmWhite : m.gold;
      ihHelmet(b, m, sc, { arm, trim: isElder ? m.warmWhite : null, accent: ac, vee: 0.75, crestMat: ac });
      [-1, 1].forEach((s) => {
        ihBlade(b, arm, s, [0.10 * sc, 0.20 * sc, 0.24 * sc], 0.30 * sc, 0.055 * sc, 0.85, 0.25, { th: 0.035 * sc });
        ihBlade(b, isElder ? m.warmWhite : (m.trim || m.secondary), s, [0.24 * sc, -0.02 * sc, -0.04 * sc], 0.26 * sc, 0.060 * sc, 0.55, 0.75, { th: 0.04 * sc });
      });
      b.into(head);
      ihGlow(head, new THREE.OctahedronGeometry(0.055 * sc, 0), m.core, [0, 0.185 * sc, 0.315 * sc], [0.8, 1.25, 0.7]);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.80 * sc, m);
      return head;
    }
    function createValkyrieHead(m, scale = 1.0, tier = 'teen') {
      const sc = scale, isElder = tier === 'elder', head = ihHeadGroup(), b = ihBin();
      head.name = 'IH_HD';
      const arm = isElder ? m.gold : m.armor;
      ihHelmet(b, m, sc, { arm, trim: isElder ? m.warmWhite : null, accent: isElder ? m.warmWhite : m.secondary, w: 0.92, vee: 0.62, brow: isElder ? m.warmWhite : m.gold });
      // Mahkota kelopak: tiga pasang bilah menyapu ke atas
      [-1, 1].forEach((s) => {
        ihBlade(b, m.gold, s, [0.07 * sc, 0.21 * sc, 0.20 * sc], (isElder ? 0.44 : 0.34) * sc, 0.050 * sc, 0.32, 0.18, { th: 0.03 * sc });
        ihBlade(b, isElder ? m.warmWhite : m.secondary, s, [0.15 * sc, 0.19 * sc, 0.12 * sc], (isElder ? 0.38 : 0.28) * sc, 0.050 * sc, 0.62, 0.30, { th: 0.03 * sc });
        ihBlade(b, arm, s, [0.22 * sc, 0.0, -0.02 * sc], 0.30 * sc, 0.065 * sc, 0.70, 0.70, { th: 0.035 * sc });
      });
      const hp = { teen: [[0, 0.24, 0.24], [0, 0.40, 0.32], [0, 0.54, 0.31], [0, 0.64, 0.24]], adult: [[0, 0.24, 0.24], [0, 0.46, 0.33], [0, 0.72, 0.34], [0, 0.92, 0.26]], elder: [[0, 0.24, 0.24], [0, 0.50, 0.28], [0, 0.78, 0.26], [0, 0.98, 0.18]] }[tier].map((q) => q.map((v) => v * sc));
      b.add(makeCurvedHorn(hp, 0.055 * sc, 0.012 * sc, 16, 9), m.gold);
      if (!isElder) {
        const k = tier === 'adult' ? 1.0 : 0.72;
        [-1, 1].forEach((s) => {
          b.add(makeCurvedHorn([[s * 0.10, 0.27, 0.02], [s * 0.24, 0.46 * k, -0.02], [s * 0.36, 0.70 * k, -0.10], [s * 0.38, 0.92 * k, -0.20]].map((q) => q.map((v) => v * sc)), 0.020 * sc, 0.008 * sc, 14, 6), m.secondary);
          ihGlow(head, makeHeartGeo(0.085 * sc, 0.022 * sc), m.core, [s * 0.38 * sc, 0.95 * k * sc, -0.20 * sc]);
        });
      }
      b.into(head);
      ihGlow(head, new THREE.OctahedronGeometry(0.05 * sc, 0), m.core, [0, 0.185 * sc, 0.315 * sc], [0.8, 1.25, 0.7]);
      ihGlow(head, ihBall(0.030 * sc), m.core, hp[3]);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.74 * sc, m);
      return head;
    }
    function createMantisHeadA(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', ac = isElder ? m.gold : m.secondary;
      ihHelmet(b, m, sc, { p: 2.35, w: 1.08, vee: 0.30, accent: ac, chin: m.armor, cheek: m.armor, crestMat: m.armor });
      [-1, 1].forEach((s) => {
        // Kelopak telinga pemindai besar dan antena belalang yang menyapu ke belakang
        b.add(ihDisc(0.115 * sc, 0.055 * sc, 20), ac, [s * 0.250 * sc, 0.02 * sc, -0.02 * sc], [0, 0, 0], [s, 1, 1]);
        b.add(ihDisc(0.055 * sc, 0.020 * sc, 14), m.core, [s * 0.305 * sc, 0.02 * sc, -0.02 * sc], [0, 0, 0], [s, 1, 1]);
        const q = [[s * 0.12, 0.24, 0.04], [s * 0.20, 0.42, 0.00], [s * 0.27, 0.62, -0.10], [s * 0.26, 0.80, -0.24]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.026 * sc, 0.009 * sc, 14, 7), ac);
        ihGlow(head, ihBall(0.030 * sc), m.core, q[3]);
        if (tier !== 'teen') ihBlade(b, isElder ? m.gold : m.armor, s, [0.09 * sc, 0.21 * sc, 0.22 * sc], 0.34 * sc, 0.050 * sc, 0.60, 0.22, { th: 0.032 * sc });
      });
      if (isElder) ihHalo(b, m, sc, 0.46);
      b.into(head);
      ihGlow(head, makePlusGeo(0.12 * sc, 0.03 * sc), m.core, [0, 0.200 * sc, 0.318 * sc]);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.82 * sc, m);
      return head;
    }
    function createMantisHeadB(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', k = tier === 'teen' ? 0.80 : (tier === 'adult' ? 1.0 : 1.08);
      ihHelmet(b, m, sc, { w: 0.92, vee: 0.62, accent: m.gold, trim: m.armor, chin: m.armor, brow: m.armor, crestMat: m.gold });
      [-1, 1].forEach((s) => {
        // Dua mahkota telinga besar berbentuk V (ciri utama konsep Opsi B)
        ihBlade(b, isElder ? m.warmWhite : m.armor, s, [0.12 * sc, 0.16 * sc, 0.06 * sc], 0.86 * k * sc, 0.115 * sc, 0.42, 0.16, { th: 0.07 * sc, peak: 0.30, n: 14 });
        ihBlade(b, m.gold, s, [0.125 * sc, 0.18 * sc, 0.085 * sc], 0.62 * k * sc, 0.045 * sc, 0.42, 0.16, { th: 0.07 * sc, peak: 0.30, n: 10 });
        ihBlade(b, m.armor, s, [0.21 * sc, -0.02 * sc, 0.02 * sc], 0.30 * sc, 0.060 * sc, 1.00, 0.55, { th: 0.04 * sc });
        const L = 0.86 * k * sc, t = 0.42;
        ihGlow(head, ihBall(0.026 * sc), m.core, [s * (0.12 * sc + Math.sin(t) * L), 0.16 * sc + Math.cos(t) * L * Math.cos(0.16), 0.06 * sc - Math.cos(t) * L * Math.sin(0.16)]);
      });
      if (isElder) ihHalo(b, m, sc, 0.50);
      b.into(head);
      ihGlow(head, makePlusGeo(0.18 * sc, 0.035 * sc), m.core, [0, 0.50 * k * sc, 0.12 * sc]);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.74 * sc, m);
      return head;
    }
    // Rahang bawah serangga: dua gading melengkung yang bertemu di depan dagu, ujung membulat
    function ihJaws(b, mat, tip, sc, r = 1) {
      [-1, 1].forEach((s) => {
        const q = [[s * 0.15, -0.13, 0.19], [s * 0.225, -0.21, 0.29], [s * 0.185, -0.28, 0.40], [s * 0.065, -0.275, 0.44]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.056 * r * sc, 0.024 * r * sc, 14, 9), mat);
        b.add(ihBall(0.030 * r * sc, 8, 7), tip, q[3]);
        b.add(ihBall(0.066 * r * sc, 10, 8), mat, q[0]);
      });
    }
    function createGearboxHeadA(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', helmMat = isElder ? gearCopper(m) : m.secondary;
      ihHelmet(b, m, sc, { p: 2.6, w: 1.04, vee: 0.15, crest: false, accent: helmMat });
      ihJaws(b, helmMat, m.gold, sc, 1.1);
      [-1, 1].forEach((s) => {
        const q = [[s * 0.12, 0.46, -0.04], [s * 0.22, 0.62, -0.02], [s * 0.24, 0.72, 0.08]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.026 * sc, 0.014 * sc, 10, 7), ihFrame(m));
        ihGlow(head, ihBall(0.040 * sc), m.core, q[2]);
      });
      if (isElder) ihHalo(b, m, sc, 0.46);
      b.into(head);
      const helm = createToyHelmet(0.365 * sc, helmMat, m.gold, m.core);
      helm.position.set(0, 0.165 * sc, -0.03 * sc); helm.rotation.x = -0.14;
      head.add(helm); head.userData.glows.push(helm.userData.lamp);
      addExpressionFace(head, 0.0, 0.305 * sc, 0.80 * sc, m);
      return head;
    }
    function createGearboxHeadB(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder';
      ihHelmet(b, m, sc, { w: 0.94, tall: 1.08, nape: 1.18, vee: 0.60, ears: false, trim: m.armor, crestMat: m.armor });
      ihJaws(b, m.armor, m.secondary, sc, 0.85);
      addAntAntennae(head, sc, m.armor, m.core, [0.11, 0.24, 0.08], 1.0).forEach((g) => head.userData.glows.push(g));
      [-1, 1].forEach((s) => {
        // Mata majemuk besar dengan kelopak
        b.add(ihBall(0.128 * sc, 14, 10), ihFrame(m), [s * 0.215 * sc, 0.055 * sc, 0.06 * sc], [0, s * 0.5, s * -0.25], [0.55, 1.18, 1.02]);
        ihGlow(head, ihBall(0.112 * sc, 14, 10), m.core, [s * 0.236 * sc, 0.055 * sc, 0.075 * sc], [0.62, 1.12, 0.95]).rotation.set(0, s * 0.5, s * -0.25);
      });
      if (isElder) ihHalo(b, m, sc, 0.46);
      b.into(head);
      addExpressionFace(head, 0.0, 0.305 * sc, 0.68 * sc, m);
      return head;
    }
    function createMelodyHeadA(m, scale = 1.0, tier = 'adult') {
      const head = ihHeadGroup(), b = ihBin(), sc = scale * 1.02, isElder = tier === 'elder', tr = isElder ? m.gold : m.secondary;
      ihHelmet(b, m, sc, { p: 2.3, w: 1.04, vee: 0.70, accent: tr, brow: tr, ears: false });
      [-1, 1].forEach((s) => {
        // Telinga pengeras suara + sirip tonggeret
        b.add(ihLoftX([[0, 0.120 * sc], [0.055 * sc, 0.130 * sc], [0.080 * sc, 0.105 * sc], [0.045 * sc, 0.045 * sc]], 18), tr, [s * 0.235 * sc, 0, -0.02 * sc], [0, 0, 0], [s, 1, 1]);
        ihGlow(head, ihBall(0.044 * sc), m.core, [s * 0.295 * sc, 0, -0.02 * sc], [0.6, 1, 1]);
        ihBlade(b, m.armor, s, [0.20 * sc, 0.10 * sc, -0.04 * sc], 0.46 * sc, 0.085 * sc, 0.48, 0.30, { th: 0.05 * sc });
        ihBlade(b, tr, s, [0.09 * sc, 0.20 * sc, 0.21 * sc], 0.28 * sc, 0.045 * sc, 0.55, 0.20, { th: 0.03 * sc });
      });
      if (isElder) ihHalo(b, m, sc, 0.46);
      b.into(head);
      ihGlow(head, new THREE.OctahedronGeometry(0.052 * sc, 0), m.core, [0, 0.185 * sc, 0.315 * sc], [0.8, 1.2, 0.7]);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.80 * sc, m);
      return head;
    }
    function createMelodyHeadB(m, scale = 1.0, tier = 'adult') {
      const head = ihHeadGroup(), b = ihBin(), sc = scale * 0.98, isElder = tier === 'elder', pearl = isElder ? m.warmWhite : m.secondary;
      ihHelmet(b, m, sc, { w: 0.93, vee: 0.58, trim: pearl, brow: isElder ? m.gold : pearl, accent: isElder ? m.gold : m.secondary, crestMat: isElder ? m.gold : m.secondary });
      const k = isElder ? 1.18 : (tier === 'adult' ? 1.08 : 0.88);
      [-1, 1].forEach((s) => {
        // Antena ngengat sutra: bulu lebar bergerigi
        ihBlade(b, isElder ? m.gold : m.armor, s, [0.10 * sc, 0.22 * sc, 0.06 * sc], 0.68 * k * sc, 0.120 * sc, 0.46, 0.22, { th: 0.030 * sc, peak: 0.45, saw: 0.30, n: 26, root: 0.15, cup: 0.05 * sc });
        b.add(makeCurvedHorn([[s * 0.10, 0.22, 0.07], [s * (0.10 + 0.22 * k), 0.22 + 0.40 * k, 0.00], [s * (0.10 + 0.30 * k), 0.22 + 0.60 * k, -0.06]].map((v) => v.map((t) => t * sc)), 0.020 * sc, 0.008 * sc, 10, 6), pearl);
        ihGlow(head, ihBall(0.028 * sc), m.core, [s * (0.10 + 0.302 * k) * sc, (0.22 + 0.60 * k) * sc, -0.07 * sc]);
      });
      if (isElder) [-2, -1, 0, 1, 2].forEach((i) => ihBlade(b, m.gold, i < 0 ? -1 : 1, [Math.abs(i) * 0.075 * sc, (0.22 - Math.abs(i) * 0.012) * sc, (0.24 - Math.abs(i) * 0.045) * sc], (0.34 - Math.abs(i) * 0.07) * sc, 0.040 * sc, Math.abs(i) * 0.16, 0.05, { th: 0.03 * sc }));
      b.into(head);
      ihGlow(head, new THREE.OctahedronGeometry(0.050 * sc, 0), m.core, [0, 0.190 * sc, 0.315 * sc], [0.8, 1.25, 0.7]);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.76 * sc, m);
      return head;
    }
    function createPixelHeadA(m, sc, tier = 'teen') {
      if (tier === 'baby') return createPixelBabyHeadA(m, sc);
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder';
      ihHelmet(b, m, sc, { p: 2.9, w: 1.0, vee: 0.80, ears: false, brow: m.armor, crestMat: m.secondary });
      [-1, 1].forEach((s) => {
        b.add(pixelHexPlateGeo(0.115 * sc, 0.05 * sc, 0.26, 0.012 * sc), m.secondary, [s * 0.265 * sc, 0, -0.01 * sc], [0, Math.PI / 2, 0]);
        ihGlow(head, ihBall(0.036 * sc), m.core, [s * 0.305 * sc, 0, -0.01 * sc], [0.6, 1, 1]);
        ihBlade(b, m.secondary, s, [0.08 * sc, 0.21 * sc, 0.22 * sc], 0.36 * sc, 0.045 * sc, 0.52, 0.30, { th: 0.03 * sc });
        ihBlade(b, m.armor, s, [0.20 * sc, 0.10 * sc, -0.08 * sc], 0.34 * sc, 0.075 * sc, 0.50, 0.75, { th: 0.045 * sc });
      });
      addAntAntennae(head, sc, ihFrame(m), m.core, [0.13, 0.25, -0.02], 0.80).forEach((g) => head.userData.glows.push(g));
      b.into(head);
      const lamp = new THREE.CylinderGeometry(0.048 * sc, 0.048 * sc, 0.030 * sc, 6); lamp.rotateX(Math.PI / 2);
      ihGlow(head, lamp, m.core, [0, 0.200 * sc, 0.312 * sc]);
      if (isElder) { const halo = pixelHexRing(0.50 * sc, 0.018 * sc, m.core); halo.position.set(0, 0.02 * sc, -0.22 * sc); head.add(halo); }
      addExpressionFace(head, 0.0, 0.312 * sc, 0.80 * sc, m);
      return head;
    }
    function createPixelHeadB(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', baby = tier === 'baby';
      if (baby) { const [d, v] = ihBabySkull(m, m.armor, 0.30 * sc, 0.300 * sc); head.add(d, v); }
      else ihHelmet(b, m, sc, { w: 0.92, vee: 0.62, brow: m.secondary, ears: false });
      [-1, 1].forEach((s) => {
        b.add(new THREE.OctahedronGeometry(0.080 * sc, 0), m.secondary, [s * (baby ? 0.32 : 0.245) * sc, 0.03 * sc, 0.0], [0, 0, 0], [0.6, 1.35, 0.9]);
        if (!baby) ihBlade(b, m.secondary, s, [0.21 * sc, 0.06 * sc, -0.05 * sc], 0.32 * sc, 0.060 * sc, 0.62, 0.55, { th: 0.045 * sc });
      });
      b.into(head);
      const n = baby || tier === 'teen' ? 3 : 5, len = baby ? 0.24 : (tier === 'teen' ? 0.34 : (tier === 'adult' ? 0.46 : 0.50));
      addPixelCrown(head, m, sc, n, len, isElder).forEach((t) => head.userData.glows.push(t));
      addAntAntennae(head, sc, m.armor, m.core, [0.19, 0.20, 0.04], 0.70).forEach((t) => head.userData.glows.push(t));
      if (isElder) { const halo = pixelHexRing(0.52 * sc, 0.018 * sc, m.core); halo.position.set(0, 0.08 * sc, -0.20 * sc); head.add(halo); }
      addExpressionFace(head, 0.0, (baby ? 0.312 : 0.305) * sc, (baby ? 0.72 : 0.74) * sc, m);
      return head;
    }
    function createNovaHeadA(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', br = isElder ? m.gold : novaBrassMat(m);
      ihHelmet(b, m, sc, { p: 2.3, vee: 0.66, accent: br, brow: br, crestMat: br });
      [-1, 1].forEach((s) => {
        // Mahkota V kuningan navigator + antena kunang-kunang
        ihBlade(b, br, s, [0.06 * sc, 0.20 * sc, 0.25 * sc], 0.44 * sc, 0.052 * sc, 0.68, 0.14, { th: 0.032 * sc });
        ihBlade(b, m.armor, s, [0.22 * sc, 0.06 * sc, -0.08 * sc], 0.28 * sc, 0.070 * sc, 0.45, 0.60, { th: 0.045 * sc });
        const q = [[s * 0.11, 0.27, -0.02], [s * 0.20, 0.50, -0.02], [s * 0.26, 0.70, -0.10]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.022 * sc, 0.010 * sc, 12, 6), br);
        ihGlow(head, new THREE.OctahedronGeometry(0.046 * sc, 0), m.core, q[2]);
      });
      b.into(head);
      ihGlow(head, new THREE.OctahedronGeometry(0.052 * sc, 0), m.core, [0, 0.190 * sc, 0.322 * sc], [0.8, 1.25, 0.7]);
      if (isElder) { const halo = createNovaConstellationHalo(m, 0.52 * sc, 6, m.gold, m.core); halo.position.set(0, 0.10 * sc, -0.18 * sc); head.add(halo); }
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.80 * sc, m);
      return head;
    }
    function createNovaHeadB(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', br = isElder ? m.gold : novaBrassMat(m);
      ihHelmet(b, m, sc, { w: 0.92, vee: 0.62, accent: br, brow: m.armor, crestMat: br });
      ihBlade(b, br, 1, [0, 0.20 * sc, 0.25 * sc], 0.46 * sc, 0.045 * sc, 0, 0.18, { th: 0.03 * sc });
      [-1, 1].forEach((s) => {
        ihBlade(b, m.armor, s, [0.07 * sc, 0.21 * sc, 0.21 * sc], 0.42 * sc, 0.050 * sc, 0.38, 0.24, { th: 0.03 * sc });
        ihBlade(b, br, s, [0.15 * sc, 0.18 * sc, 0.12 * sc], 0.34 * sc, 0.045 * sc, 0.68, 0.34, { th: 0.03 * sc });
        const q = [[s * 0.10, 0.26, -0.02], [s * 0.26, 0.48, -0.08], [s * 0.38, 0.72, -0.20]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.018 * sc, 0.008 * sc, 12, 6), isElder ? m.gold : m.secondary);
        ihGlow(head, new THREE.OctahedronGeometry(0.042 * sc, 0), m.core, q[2]);
      });
      b.into(head);
      ihGlow(head, new THREE.OctahedronGeometry(0.052 * sc, 0), m.core, [0, 0.185 * sc, 0.325 * sc], [0.8, 1.3, 0.7]);
      const halo = createNovaConstellationHalo(m, (isElder ? 0.56 : 0.42) * sc, isElder ? 8 : 6, isElder ? m.gold : br, m.core);
      if (isElder) halo.position.set(0, 0.12 * sc, -0.18 * sc); else { halo.rotation.x = Math.PI / 2.25; halo.position.set(0, 0.60 * sc, -0.02 * sc); }
      head.add(halo);
      addExpressionFace(head, 0.005 * sc, 0.305 * sc, 0.74 * sc, m);
      return head;
    }
    function createFloraHeadA(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', moss = floraMossMat(m, 0x2d6a2e), arm = isElder ? floraWoodMat(m) : m.armor;
      ihHelmet(b, m, sc, { arm, brow: isElder ? arm : moss, trim: isElder ? arm : moss, accent: moss, crestMat: moss, vee: 0.72, ears: false });
      [-1, 1].forEach((s) => {
        // Mahkota daun berlapis dan tanduk ranting membulat
        ihBlade(b, isElder ? moss : m.armor, s, [0.10 * sc, 0.20 * sc, 0.18 * sc], 0.34 * sc, 0.085 * sc, 0.45, 0.25, { th: 0.03 * sc, cup: 0.04 * sc });
        ihBlade(b, isElder ? m.armor : m.secondary, s, [0.20 * sc, 0.08 * sc, 0.0], 0.38 * sc, 0.095 * sc, 0.85, 0.45, { th: 0.03 * sc, cup: 0.04 * sc });
        ihBlade(b, moss, s, [0.23 * sc, -0.08 * sc, 0.02 * sc], 0.26 * sc, 0.075 * sc, 1.45, 0.55, { th: 0.03 * sc, cup: 0.03 * sc });
        if (!isElder) {
          const q = [[s * 0.12, 0.27, -0.02], [s * 0.24, 0.46, 0.02], [s * 0.30, 0.66, -0.02]].map((v) => v.map((t) => t * sc));
          b.add(makeCurvedHorn(q, 0.030 * sc, 0.013 * sc, 12, 7), m.bark || moss);
          b.add(makeCurvedHorn([[s * 0.22, 0.43, 0.015], [s * 0.32, 0.50, 0.05], [s * 0.36, 0.58, 0.06]].map((v) => v.map((t) => t * sc)), 0.018 * sc, 0.009 * sc, 8, 6), m.bark || moss);
          ihGlow(head, ihLeaf(0.17 * sc, 0.052 * sc, 0.022 * sc, { cup: 0.02 * sc }), m.core, q[2]).rotation.set(0.6, s > 0 ? 0 : Math.PI, 0.7);
        }
      });
      b.into(head);
      const leaf = ihLeaf(0.17 * sc, 0.050 * sc, 0.030 * sc, { peak: 0.45 }); leaf.rotateX(Math.PI / 2); leaf.rotateZ(Math.PI / 2);
      ihGlow(head, leaf, m.core, [0, 0.130 * sc, 0.322 * sc]);
      addExpressionFace(head, 0.0, 0.305 * sc, 0.80 * sc, m);
      return head;
    }
    function createFloraHeadB(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', pet = isElder ? m.gold : m.secondary;
      ihHelmet(b, m, sc, { w: 0.92, vee: 0.60, accent: pet, crestMat: pet });
      [-1, 1].forEach((s) => {
        ihBlade(b, pet, s, [0.07 * sc, 0.21 * sc, 0.19 * sc], 0.30 * sc, 0.070 * sc, 0.35, 0.22, { th: 0.028 * sc, cup: 0.035 * sc });
        ihBlade(b, m.armor, s, [0.15 * sc, 0.18 * sc, 0.10 * sc], 0.34 * sc, 0.080 * sc, 0.72, 0.36, { th: 0.028 * sc, cup: 0.035 * sc });
        ihBlade(b, pet, s, [0.22 * sc, -0.01 * sc, 0.0], 0.27 * sc, 0.075 * sc, 1.10, 0.55, { th: 0.028 * sc, cup: 0.035 * sc });
        const q = [[s * 0.10, 0.26, 0.02], [s * 0.24, 0.52, -0.04], [s * 0.34, 0.76, -0.12]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.018 * sc, 0.009 * sc, 12, 6), isElder ? m.gold : (m.trim || m.secondary));
        const bud = createFloraFlowerBud(m, 0.85 * sc, m.secondary, m.core);
        bud.position.set(q[2][0], q[2][1], q[2][2]); bud.rotation.z = -s * 0.35;
        head.add(bud); head.userData.glows.push(bud.userData.core);
      });
      b.into(head);
      const tiara = createFloraFlowerBud(m, 0.95 * sc, pet, m.core);
      tiara.rotation.x = Math.PI / 2.6; tiara.position.set(0, 0.235 * sc, 0.262 * sc);
      head.add(tiara); head.userData.glows.push(tiara.userData.core);
      addExpressionFace(head, 0.0, 0.305 * sc, 0.74 * sc, m);
      return head;
    }
    function createTurboHeadA(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', slate = turboSlateMat(m), arm = isElder ? m.gold : m.armor;
      ihHelmet(b, m, sc, { arm, trim: slate, p: 2.35, nape: 1.12, vee: 0.40, accent: slate, crestMat: isElder ? m.warmWhite : slate });
      ihBlade(b, isElder ? m.warmWhite : m.armor, 1, [0, 0.24 * sc, 0.06 * sc], 0.40 * sc, 0.105 * sc, 0, 0.95, { th: 0.05 * sc, face: 0, cup: 0 });
      [-1, 1].forEach((s) => {
        ihBlade(b, isElder ? m.warmWhite : slate, s, [0.23 * sc, 0.02 * sc, -0.06 * sc], 0.38 * sc, 0.070 * sc, 0.42, 0.95, { th: 0.045 * sc });
        const q = [[s * 0.12, 0.26, -0.04], [s * 0.21, 0.44, -0.12], [s * 0.26, 0.60, -0.24]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.020 * sc, 0.009 * sc, 10, 6), isElder ? m.gold : slate);
        ihGlow(head, ihBall(0.032 * sc), m.core, q[2]);
      });
      if (isElder) ihHalo(b, m, sc, 0.46);
      b.into(head);
      const gog = createTurboGoggles(m, 1.05 * sc, isElder);
      gog.position.set(0, 0.200 * sc, 0.300 * sc); gog.rotation.x = -0.42;
      head.add(gog); gog.userData.glows.forEach((g) => head.userData.glows.push(g));
      addExpressionFace(head, -0.01 * sc, 0.305 * sc, 0.80 * sc, m);
      return head;
    }
    function createTurboHeadB(m, sc, tier = 'teen') {
      const head = ihHeadGroup(), b = ihBin(), isElder = tier === 'elder', arm = isElder ? m.warmWhite : m.armor, ac = isElder ? m.gold : m.secondary;
      ihHelmet(b, m, sc, { arm, w: 0.90, nape: 1.20, vee: 0.60, accent: ac, crestMat: ac });
      ihBlade(b, ac, 1, [0, 0.24 * sc, 0.04 * sc], 0.44 * sc, 0.080 * sc, 0, 1.0, { th: 0.045 * sc, face: 0, cup: 0 });
      [-1, 1].forEach((s) => {
        ihBlade(b, arm, s, [0.19 * sc, 0.08 * sc, -0.06 * sc], 0.46 * sc, 0.070 * sc, 0.34, 0.85, { th: 0.04 * sc });
        const q = [[s * 0.10, 0.26, 0.0], [s * 0.24, 0.48, -0.10], [s * 0.34, 0.68, -0.24]].map((v) => v.map((t) => t * sc));
        b.add(makeCurvedHorn(q, 0.018 * sc, 0.008 * sc, 10, 6), ac);
        ihGlow(head, ihBall(0.032 * sc), m.core, q[2]);
      });
      if (isElder) ihHalo(b, m, sc, 0.48);
      b.into(head);
      const gog = createTurboGoggles(m, 1.02 * sc, isElder);
      gog.position.set(0, 0.205 * sc, 0.290 * sc); gog.rotation.x = -0.45;
      head.add(gog); gog.userData.glows.forEach((g) => head.userData.glows.push(g));
      addExpressionFace(head, -0.01 * sc, 0.305 * sc, 0.74 * sc, m);
      return head;
    }

    // Helper: sculpted Gunpla/mecha leg with organic Lathe thigh/calf + beveled knee & boot

    // Helper: sculpted mecha arm with curved layered pauldron & tapered forearm gauntlet

    // Helper: expressive LED face overlay (Senang, Kaget, Bintang, Cilukba)

    // Helper: sculpted heroic stag-beetle mecha head (faceted curved dome, cheek guards, brow V-crest)

    // =========================================================================
    // PATCH A1: SPARKY OPSI A SCULPTED BUILDERS (BABY / TEEN / ADULT / ELDER)
    // =========================================================================
    // Cangkang sayap kumbang adalah part sendiri yang duduk di engsel pangkalnya, jadi bisa dibuka seperti serangga aslinya
    function cangkangBerengsel(rig, body, isi, s, engsel) {
      const g = new THREE.Group(); isi.into(g);
      g.children.forEach((c) => c.position.set(-engsel[0], -engsel[1], -engsel[2]));
      g.position.set(engsel[0], engsel[1], engsel[2]); body.add(g);
      (rig.engsel = rig.engsel || []).push({ mesh: g, side: s });
    }
    function buildSparkyBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, PI = Math.PI, b = ihBin();

      // Badan kumbang rusa: lebar dan padat, perut beruas di depan
      const S = [[0.24, 0.20, 0.19, 0.20], [0.33, 0.34, 0.31, 0.32], [0.50, 0.43, 0.37, 0.39], [0.68, 0.46, 0.38, 0.41], [0.84, 0.45, 0.37, 0.40], [0.97, 0.36, 0.31, 0.33], [1.05, 0.20, 0.18, 0.19]].map((q) => [...q, 0, 0, 2.4]);
      b.add(ihLoft(S, 24, 14), fr);
      b.add(ihPlate(S, { a: [-1.22, 1.22], u: [(c) => 3.02 - 0.35 * Math.sin(PI * c), 5.35], t: 0.054, n: 15, k: 5, round: 0.06, back: true }), arm);
      [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [-1.18 + 0.10 * (2 - i), 1.18 - 0.10 * (2 - i)], u: [(c) => 0.62 + i * 0.70 - 0.24 * Math.sin(PI * c), (c) => 1.20 + i * 0.70 - 0.24 * Math.sin(PI * c)], t: 0.040, n: 13, k: 2, back: true }), i === 1 ? m.gold : arm));
      b.add(ihLens(0.128, 0.060), fr, [0, 0.815, 0.375]);
      b.add(new THREE.TorusGeometry(0.108, 0.020, 8, 24), m.gold, [0, 0.815, 0.438]);
      const orb = new THREE.Mesh(ihBall(0.088, 16, 10), m.core); orb.scale.z = 0.55; orb.position.set(0, 0.815, 0.432); body.add(orb); rig.corePulseMeshes.push(orb);

      // Perisai tengkuk dan dua cangkang sayap, celah punggung lurus dan menyala
      const E = [[0.20, 0.24, 0.22, 0.27], [0.34, 0.42, 0.34, 0.47], [0.58, 0.52, 0.40, 0.58], [0.82, 0.52, 0.40, 0.56], [0.99, 0.42, 0.34, 0.45], [1.07, 0.24, 0.20, 0.26]].map((q) => [...q, 0, 0, 2.3]);
      [1, -1].forEach((s) => {
        const kc = ihBin();
        kc.add(ihPlate(E, { a: [1.66, 3.075], u: [(c) => 0.12 + 0.70 * Math.pow(1 - c, 1.6), 4.02], t: 0.056, n: 14, k: 10, round: 0.05, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        [2.02, 2.42, 2.80].forEach((a) => kc.add(ihPlate(E, { a: [a - 0.035, a + 0.035], u: [1.0, 3.75], t: 0.074, n: 2, k: 8, round: 0.3, back: true }), m.gold, [0, 0, 0], [0, 0, 0], [s, 1, 1]));
        cangkangBerengsel(rig, body, kc, s, [s * 0.30, 0.99, -0.30]);
        mountSculptedWing(body, rig, s, [0.36, 0.92, -0.36], 0.58, 0.24, 0.38, m.wing, null, 8.0, 0.42);
      });
      b.add(ihPlate(E, { a: [PI - 1.50, PI + 1.50], u: [(c) => 4.18 - 0.22 * Math.sin(PI * c), 5.0], t: 0.074, n: 18, k: 3, round: 0.08, back: true }), arm);
      const seam = new THREE.Mesh(ihPlate(E, { a: [PI - 0.045, PI + 0.045], u: [0.5, 3.9], t: 0.030, n: 2, k: 9, back: true }), m.core); body.add(seam); rig.corePulseMeshes.push(seam);
      b.add(ihBone([[0, 0.17], [0.5, 0.15], [1, 0.18]], [0, 0.99, 0.02], [0, 1.12, 0.05], 16, 3), fr);

      // Kepala: dahi lebar, dua tunas tanduk, dua antena petir
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.32, 0.10);
      const h = ihBin();
      const H = [[-0.315, 0.180, 0.200, 0.160], [-0.240, 0.330, 0.340, 0.290], [-0.100, 0.445, 0.425, 0.400], [0.050, 0.485, 0.440, 0.440], [0.190, 0.465, 0.395, 0.430], [0.290, 0.350, 0.290, 0.340], [0.355, 0.190, 0.155, 0.200], [0.370, 0.055, 0.045, 0.055]].map((q) => [...q, 0, 0, 2.35]);
      ihBabyHead(m, h, head, H, { u: [1.05, 4.10], w: 1.00, rim: m.gold });
      h.add(ihPlate(H, { a: [-0.30, 0.30], u: [4.42, 6.3], t: 0.046, n: 6, k: 5, round: 0.12, back: true }), m.gold);
      [1, -1].forEach((s) => {
        h.add(ihPlate(H, { a: [0.42, 1.55], u: [4.42, 6.1], t: 0.036, n: 9, k: 5, round: 0.12, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihPlate(H, { a: [1.72, 3.05], u: [1.4, 6.0], t: 0.036, n: 12, k: 8, round: 0.07, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        // tunas tanduk: Baby belum bertanduk, baru dudukan bercincin dan kuncup tumpul
        h.add(ihBone([[0, 0.118], [0.35, 0.126], [1, 0.100]], [s * 0.40, 0.092, 0.055], [s * 0.505, 0.130, 0.075], 18, 4), m.gold);
        h.add(ihBone([[0, 0.092], [0.45, 0.084], [0.80, 0.060], [0.95, 0.032], [1, 0.010]], [s * 0.47, 0.118, 0.068], [s * 0.655, 0.225, 0.095], 16, 7), fr);
        h.add(ihBone([[0, 0.052], [0.7, 0.048], [1, 0.034]], [s * 0.20, 0.30, 0.05], [s * 0.235, 0.41, 0.05], 12, 3), fr);
        const bolt = new THREE.Mesh(makeLightningBoltGeo(0.62, 0.05), m.core);
        bolt.position.set(s * 0.225, 0.40, 0.05); bolt.rotation.z = s * -0.20; if (s < 0) bolt.rotation.y = PI;
        head.add(bolt); rig.corePulseMeshes.push(bolt);
      });
      h.into(head); body.add(head);
      b.into(body);

      ihArmKit(rig, body, [0.525, 0.86, 0.05], 0.94, arm, m.gold, fr);
      ihBootLegs(body, 0.235, 0.35, 0.03, 1.05, arm, m.joint, fr);
    }

    function buildSparkyTeenA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);

      // Sculpted heroic legs (agile athletic proportion)
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.12, 0.78, false);
        leg.position.set(s * 0.23, 1.12, 0);
        body.add(leg);
      });

      // Pelvis armor skirt
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.28, 0.08, -0.16, 0.30),
        m.armor
      );
      pelvis.position.set(0, 1.14, 0.02);
      body.add(pelvis);

      // Sculpted V-taper chest
      const chest = createSculptedChestGroup(m, 0.78, 0.76, false);
      chest.position.set(0, 1.18, 0);
      body.add(chest);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), m.core);
      core.position.set(0, 1.66, 0.29);
      body.add(core);
      rig.corePulseMeshes.push(core);

      // Sculpted head + twin swept lightning horns
      const head = createSculptedSparkyHead(m, 0.88, false);
      head.position.set(0, 2.12, 0.04);
      body.add(head);

      [-1, 1].forEach((s) => {
        const bolt = new THREE.Mesh(makeLightningBoltGeo(1.05, 0.045), m.core);
        bolt.position.set(s * 0.18, 2.34, 0.04);
        bolt.rotation.set(-0.22, s < 0 ? Math.PI : 0, s * -0.42);
        body.add(bolt);

        const arm = createSculptedMechaArm(m, s, 0.96, 0.76, false);
        arm.position.set(s * 0.54, 1.80, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        // Sleek sculpted translucent neon blade wings
        mountSculptedWing(body, rig, s, [0.26, 1.78, -0.26], 1.25, 0.34, 0.44, m.armor, m.wing, 6.2, 0.36);
        // v9.5.0: pasangan sayap belakang (kumbang bersayap empat)
        mountSculptedWing(body, rig, s, [0.24, 1.50, -0.28], 0.98, 0.30, -0.16, m.wing, null, 6.2, 0.42);
      });
    }

    function buildSparkyAdultA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);

      // Heavy heroic sculpted legs
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.54, 1.12, false);
        leg.position.set(s * 0.38, 1.54, 0);
        body.add(leg);
      });

      // Armored sculpted pelvis & side hip tassets
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.42, 0.14, -0.26, 0.44),
        m.armor
      );
      pelvis.position.set(0, 1.58, 0.02);
      body.add(pelvis);

      // Broad V-taper Titan chest carapace
      const chest = createSculptedChestGroup(m, 1.18, 1.06, false);
      chest.position.set(0, 1.68, 0);
      body.add(chest);

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.20, 1), m.core);
      core.position.set(0, 2.36, 0.42);
      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.032, 8, 24), m.gold);
      coreRing.position.set(0, 2.36, 0.40);
      body.add(core, coreRing);
      rig.corePulseMeshes.push(core);
      rig.spinners.push({ mesh: coreRing, dir: 0.9, zSpin: true });

      // Sculpted Stag Beetle head
      const head = createSculptedSparkyHead(m, 1.06, false);
      head.position.set(0, 3.04, 0.06);
      body.add(head);

      // Organic branching 3D Stag-Beetle Conductor Horns (CatmullRom tapered tubes!)
      [-1, 1].forEach((s) => {
        const mainHorn = new THREE.Mesh(
          makeCurvedHorn([
            [s * 0.18, 3.22, 0.06],
            [s * 0.50, 3.44, 0.12],
            [s * 0.56, 3.74, 0.16],
            [s * 0.34, 3.92, 0.18]
          ], 0.075, 0.022, 20, 10),
          m.joint
        );
        const branchHorn = new THREE.Mesh(
          makeCurvedHorn([
            [s * 0.545, 3.58, 0.14],
            [s * 0.36, 3.68, 0.16],
            [s * 0.24, 3.72, 0.18]
          ], 0.048, 0.016, 12, 8),
          m.gold
        );
        const hornTip = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), m.core);
        hornTip.position.set(s * 0.34, 3.92, 0.18);
        body.add(mainHorn, branchHorn, hornTip);

        // Heavy sculpted arms with layered dynamo pauldrons
        const arm = createSculptedMechaArm(m, s, 1.38, 1.12, false);
        arm.position.set(s * 0.86, 2.66, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        // Twin angled Tesla Dynamo Turbines on upper back
        const turb = new THREE.Mesh(
          makeLatheProfile([[0.10, -0.45], [0.18, -0.15], [0.20, 0.28], [0.14, 0.45]], 14),
          m.joint
        );
        turb.position.set(s * 0.56, 2.74, -0.44);
        turb.rotation.set(-0.42, 0, s * -0.22);
        const turbGlow = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 8, 18), m.core);
        turbGlow.rotation.x = Math.PI / 2;
        turbGlow.position.set(0, 0.38, 0);
        turb.add(turbGlow);
        body.add(turb);

        // Sculpted folding elytra wings
        mountSculptedWing(body, rig, s, [0.42, 2.52, -0.42], 1.55, 0.40, 0.38, m.armor, m.wing, 5.5, 0.34);
        // v9.5.0: pasangan sayap belakang (kumbang bersayap empat)
        mountSculptedWing(body, rig, s, [0.38, 2.18, -0.44], 1.30, 0.38, -0.18, m.wing, null, 5.5, 0.40);
      });

      // Flowing electric conductor arc bridging the stag horns
      const electricArc = new THREE.Mesh(
        makeCurvedHorn([
          [-0.34, 3.92, 0.18], [-0.16, 4.04, 0.22], [0.0, 3.96, 0.20], [0.16, 4.06, 0.22], [0.34, 3.92, 0.18]
        ], 0.020, 0.020, 16, 8),
        m.core
      );
      body.add(electricArc);
      rig.corePulseMeshes.push(electricArc);
    }

    function buildSparkyElderA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);

      // Canon 6 Nov: Warm Cahaya Inti Mandala & Aura
      addElderCoreLightAura(rig, m);

      // Regal sculpted legs (polished luminous gold + warm ivory greaves)
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.62, 1.12, true);
        leg.position.set(s * 0.38, 1.62, 0);
        body.add(leg);
      });

      // Regal sculpted waist & layered tasset plates (smooth beveled, zero sharp spikes)
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.44, 0.14, -0.32, 0.44),
        m.gold
      );
      pelvis.position.set(0, 1.66, 0.03);
      const waistCrest = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), m.core);
      waistCrest.position.set(0, 1.64, 0.28);
      body.add(pelvis, waistCrest);

      // Radiant Royal V-Taper Chestplate
      const chest = createSculptedChestGroup(m, 1.22, 1.12, true);
      chest.position.set(0, 1.76, 0);
      body.add(chest);

      // Warm Golden Sun-Core Reactor (Canon Elder Key Feature)
      const sunCore = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), m.core);
      sunCore.position.set(0, 2.48, 0.44);
      const sunRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.032, 8, 28), m.gold);
      sunRing1.position.set(0, 2.48, 0.42);
      const sunRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.018, 6, 28), m.warmWhite);
      sunRing2.position.set(0, 2.48, 0.41);
      body.add(sunCore, sunRing1, sunRing2);
      rig.corePulseMeshes.push(sunCore);
      rig.spinners.push({ mesh: sunRing1, dir: 0.75, zSpin: true }, { mesh: sunRing2, dir: -0.5, zSpin: true });

      // Serene Noble Helmet
      const head = createSculptedSparkyHead(m, 1.08, true);
      head.position.set(0, 3.18, 0.06);
      body.add(head);

      // Regal Crown Stag-Beetle Horns (smooth luminous gold + warm white branches, serene cyan light arc)
      let rightArmMesh = null;
      [-1, 1].forEach((s) => {
        const crownMain = new THREE.Mesh(
          makeCurvedHorn([
            [s * 0.16, 3.38, 0.06],
            [s * 0.56, 3.64, 0.10],
            [s * 0.64, 3.98, 0.14],
            [s * 0.42, 4.18, 0.16]
          ], 0.072, 0.022, 22, 10),
          m.gold
        );
        const crownBranch = new THREE.Mesh(
          makeCurvedHorn([
            [s * 0.62, 3.80, 0.12],
            [s * 0.34, 3.90, 0.14],
            [s * 0.24, 4.02, 0.16]
          ], 0.044, 0.016, 14, 8),
          m.warmWhite
        );
        const tipGlow = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), m.core);
        tipGlow.position.set(s * 0.42, 4.18, 0.16);
        body.add(crownMain, crownBranch, tipGlow);

        // Regal sculpted arms
        const arm = createSculptedMechaArm(m, s, 1.44, 1.12, true);
        arm.position.set(s * 0.90, 2.78, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s > 0) rightArmMesh = arm;

        // Exactly 6 Sculpted Golden Blade-Wings (3 pairs fanning symmetrically)
        mountSculptedWing(body, rig, s, [0.38, 3.06, -0.40], 2.05, 0.46, 0.56, m.gold, m.wing, 4.4, 0.30);
        mountSculptedWing(body, rig, s, [0.42, 2.60, -0.42], 1.85, 0.40, 0.18, m.gold, m.wing, 4.4, 0.36);
        mountSculptedWing(body, rig, s, [0.36, 2.14, -0.44], 1.52, 0.34, -0.22, m.warmWhite, m.wing, 4.4, 0.42);
      });

      // Serene glowing arc between crown horns
      const crownArc = new THREE.Mesh(
        makeCurvedHorn([
          [-0.42, 4.18, 0.16], [-0.18, 4.26, 0.18], [0, 4.20, 0.18], [0.18, 4.26, 0.18], [0.42, 4.18, 0.16]
        ], 0.018, 0.018, 16, 8),
        m.core
      );
      body.add(crownArc);
      rig.corePulseMeshes.push(crownArc);

      // Canon Key Accessory 1: Flowing Draped Golden Light Cloak
      const cloak = new THREE.Mesh(makeCurvedCloak(1.18, 2.05, 2.55, 0.36), m.goldCloak);
      cloak.position.set(0, 1.72, -0.36);
      body.add(cloak);

      // Canon Key Accessory 2: Ornate Golden Circuit Staff (Right Hand)
      if (rightArmMesh) {
        const staffGrp = new THREE.Group();
        const shaft = new THREE.Mesh(
          makeLatheProfile([[0.032, -1.65], [0.042, 0], [0.048, 1.35], [0.09, 1.52], [0.05, 1.62]], 12),
          m.gold
        );
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), m.core);
        orb.position.y = 1.82;
        const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.026, 8, 24), m.gold);
        r1.position.y = 1.82;
        const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.018, 8, 20), m.warmWhite);
        r2.position.y = 1.82; r2.rotation.x = Math.PI / 2;
        staffGrp.add(shaft, orb, r1, r2);
        staffGrp.position.set(0.14, -1.05, 0.24);
        rightArmMesh.add(staffGrp);
        rig.corePulseMeshes.push(orb);
        rig.spinners.push({ mesh: r1, dir: 1.2 }, { mesh: r2, dir: -1.6, zSpin: true });
      }
    }

    // =========================================================================
    // PATCH A2 (PART 2/9): SPARKY OPSI B, VALKYRIE SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Rhinoceros & Jewel Beetle Valkyrie: slender gold armor, pink accents, iridescent wings
    // =========================================================================

    // Beveled extruded heart (centered, upright). size = overall scale, depth = thickness
    function makeHeartGeo(size = 0.14, depth = 0.05) {
      const s = new THREE.Shape();
      s.moveTo(0.25, 0.25);
      s.bezierCurveTo(0.25, 0.25, 0.20, 0, 0, 0);
      s.bezierCurveTo(-0.30, 0, -0.30, 0.35, -0.30, 0.35);
      s.bezierCurveTo(-0.30, 0.55, -0.10, 0.77, 0.25, 0.95);
      s.bezierCurveTo(0.60, 0.77, 0.80, 0.55, 0.80, 0.35);
      s.bezierCurveTo(0.80, 0.35, 0.80, 0, 0.50, 0);
      s.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
      const geo = makeBeveledExtrude(s, 0.55, 0.05, 0.05, 12);
      geo.scale(size, size, depth / 0.65);
      geo.translate(-0.25 * size, -0.475 * size, 0);
      geo.rotateZ(Math.PI); // lekuk di atas, ujung di bawah
      geo.computeVertexNormals();
      return geo;
    }

    // Soft petal plate hanging from the origin (for the Valkyrie skirt)
    function makePetalGeo(len, halfW) {
      const g = ihLeaf(len, halfW, 0.045, { arch: len * 0.10, cup: halfW * 0.42, peak: 0.55, root: 0.45, n: 10 });
      g.rotateX(Math.PI / 2); g.rotateZ(-Math.PI / 2);
      return g;
    }

    function addPetalSkirt(parent, y, radius, count, len, halfW, matA, matB, tilt = 0.30, phase = 0) {
      const geo = makePetalGeo(len, halfW);
      for (let i = 0; i < count; i++) {
        const g = new THREE.Group();
        g.rotation.y = ((i + phase) / count) * Math.PI * 2;
        g.position.y = y;
        const p = new THREE.Mesh(geo, i % 2 ? matB : matA);
        p.position.z = radius;
        p.rotation.x = -tilt;
        g.add(p);
        parent.add(g);
      }
    }

    // Rainbow iridescent wing membrane. u runs root -> tip: pink, violet, cyan, mint, gold
    let valkyrieWingTex = null;
    function getValkyrieWingTex() {
      if (!valkyrieWingTex) {
        valkyrieWingTex = makeCanvasTex(128, (ctx, s) => {
          const g = ctx.createLinearGradient(0, 0, s, 0);
          g.addColorStop(0.00, '#ec4899');
          g.addColorStop(0.28, '#a855f7');
          g.addColorStop(0.55, '#06b6d4');
          g.addColorStop(0.80, '#10b981');
          g.addColorStop(1.00, '#facc15');
          ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
          // soft glassy sheen band and fine fan veins
          const sheen = ctx.createLinearGradient(0, 0, 0, s);
          sheen.addColorStop(0.0, 'rgba(255,255,255,0)');
          sheen.addColorStop(0.45, 'rgba(255,255,255,0.22)');
          sheen.addColorStop(1.0, 'rgba(255,255,255,0)');
          ctx.fillStyle = sheen; ctx.fillRect(0, 0, s, s);
          ctx.strokeStyle = 'rgba(255,255,255,0.30)'; ctx.lineWidth = 1.5;
          for (let i = 1; i < 6; i++) {
            ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.lineTo(s, (i / 6) * s); ctx.stroke();
          }
        });
        try { sharedTextures.add(valkyrieWingTex); } catch (e) { /* ignore */ }
      }
      return valkyrieWingTex;
    }

    function makeValkyrieWingMat(m) {
      if (isSilhouette) return m.prismaticWing;
      const t = getValkyrieWingTex();
      return new THREE.MeshStandardMaterial({
        map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.40,
        transparent: true, opacity: 0.84, roughness: 0.40, metalness: 0.0, envMapIntensity: 0.30,
        side: THREE.DoubleSide, depthWrite: false
      });
    }

    // Wide iridescent insect wing: flat membrane with 0..1 UVs (prismatic texture) + golden leading-edge vein
    function makeIridescentWing(length, width) {
      const lead = new THREE.CubicBezierCurve(
        new THREE.Vector2(0, 0),
        new THREE.Vector2(length * 0.25, width * 0.75),
        new THREE.Vector2(length * 0.78, width * 0.62),
        new THREE.Vector2(length, width * 0.12)
      );
      const s = new THREE.Shape();
      s.moveTo(0, 0);
      s.bezierCurveTo(length * 0.25, width * 0.75, length * 0.78, width * 0.62, length, width * 0.12);
      s.bezierCurveTo(length * 0.80, -width * 0.10, length * 0.55, -width * 0.34, length * 0.18, -width * 0.30);
      s.bezierCurveTo(length * 0.06, -width * 0.22, 0, -width * 0.10, 0, 0);
      const geo = new THREE.ShapeGeometry(s, 14);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const u = Math.min(1, Math.max(0, pos.getX(i) / length));
        const v = Math.min(1, Math.max(0, (pos.getY(i) + width * 0.35) / (width * 1.1)));
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
      const veinPts = lead.getPoints(10).map((p) => [p.x, p.y, 0.012]);
      const vein = makeCurvedHorn(veinPts, Math.max(0.012, width * 0.045), 0.008, 14, 6);
      return { geo, vein };
    }

    function mountIridescentWing(parent, rig, s, pos, length, width, tiltZ, mat, veinMat, speed = 5.2, baseSweep = 0.32) {
      const pivot = new THREE.Group();
      pivot.position.set(s * pos[0], pos[1], pos[2]);
      const tilt = new THREE.Group();
      tilt.rotation.z = s * tiltZ;
      pivot.add(tilt);

      const w = makeIridescentWing(length, width);
      const membrane = new THREE.Mesh(w.geo, mat);
      if (s < 0) membrane.rotation.y = Math.PI;
      tilt.add(membrane);
      if (veinMat) {
        const vein = new THREE.Mesh(w.vein, veinMat);
        if (s < 0) vein.rotation.y = Math.PI;
        tilt.add(vein);
      }
      parent.add(pivot);
      rig.wings.push({ mesh: pivot, side: s, baseRot: s * baseSweep, amp: 0.14, speed });
    }

    // Valkyrie helm: slim cranium, pink brow tiara, cheek wing-fins, rhino-beetle crest horn, curved antennae
    // tier: 'teen' | 'adult' | 'elder'. Returns the head group; glow meshes are listed in head.userData.glows

    function buildSparkyBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, pink = m.secondary, PI = Math.PI, b = ihBin();

      // Kumbang koksi: badan pendek menumpu ke bawah, perut merah muda satu lempeng
      const S = [[0.20, 0.20, 0.19, 0.20], [0.29, 0.37, 0.33, 0.32], [0.46, 0.47, 0.40, 0.38], [0.64, 0.46, 0.38, 0.38], [0.82, 0.38, 0.32, 0.34], [0.95, 0.27, 0.24, 0.26], [1.02, 0.17, 0.16, 0.17]].map((q) => [...q, 0, 0, 2.3]);
      b.add(ihLoft(S, 24, 13), fr);
      b.add(ihPlate(S, { a: [-1.02, 1.02], u: [0.75, (c) => 4.85 - 0.30 * Math.pow(Math.abs(c * 2 - 1), 2)], t: 0.044, n: 16, k: 9, round: 0.16, back: true }), pink);
      [1, -1].forEach((s) => b.add(ihPlate(S, { a: [1.10, 1.62], u: [0.8, 4.9], t: 0.048, n: 6, k: 8, round: 0.08, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]));
      b.add(makeHeartGeo(0.25, 0.05), m.gold, [0, 0.665, 0.405], [-0.10, 0, 0]);
      const heart = new THREE.Mesh(makeHeartGeo(0.19, 0.05), m.core); heart.position.set(0, 0.668, 0.440); heart.rotation.x = -0.10; body.add(heart); rig.corePulseMeshes.push(heart);

      // Cangkang kubah lebar di punggung dengan totol merah muda
      const E = [[0.17, 0.26, 0.20, 0.30], [0.28, 0.46, 0.34, 0.56], [0.50, 0.60, 0.42, 0.72], [0.74, 0.60, 0.42, 0.72], [0.94, 0.48, 0.34, 0.56], [1.05, 0.28, 0.20, 0.32]].map((q) => [...q, 0, 0, 2.1]);
      [1, -1].forEach((s) => {
        const kc = ihBin();
        kc.add(ihPlate(E, { a: [1.66, 3.085], u: [(c) => 0.10 + 0.55 * Math.pow(1 - c, 1.7), 4.10], t: 0.058, n: 16, k: 12, round: 0.05, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        [[2.95, 2.72, 0.42, 0.17], [2.55, 2.05, 0.40, 0.17], [1.55, 2.66, 0.38, 0.18], [1.35, 2.02, 0.32, 0.14]].forEach((q) => kc.add(ihDot(E, q[0], q[1], q[2], q[3], 0.082), pink, [0, 0, 0], [0, 0, 0], [s, 1, 1]));
        cangkangBerengsel(rig, body, kc, s, [s * 0.34, 0.98, -0.34]);
        mountSculptedWing(body, rig, s, [0.36, 0.90, -0.40], 0.56, 0.25, 0.42, m.wing, null, 8.0, 0.42);
      });
      b.add(ihPlate(E, { a: [PI - 1.42, PI + 1.42], u: [(c) => 4.22 - 0.20 * Math.sin(PI * c), 5.0], t: 0.070, n: 16, k: 3, round: 0.08, back: true }), m.gold);
      const seam = new THREE.Mesh(ihPlate(E, { a: [PI - 0.070, PI + 0.070], u: [0.4, 4.0], t: 0.030, n: 2, k: 9, back: true }), m.core); body.add(seam); rig.corePulseMeshes.push(seam);
      b.add(ihBone([[0, 0.16], [0.5, 0.14], [1, 0.17]], [0, 0.96, 0.02], [0, 1.09, 0.06], 16, 3), fr);

      // Kepala koksi: rendah dan lebar, topi tengkuk emas, antena berujung hati
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.27, 0.12);
      const h = ihBin();
      const H = [[-0.290, 0.200, 0.205, 0.170], [-0.215, 0.365, 0.345, 0.300], [-0.080, 0.480, 0.425, 0.400], [0.070, 0.500, 0.435, 0.430], [0.200, 0.450, 0.375, 0.405], [0.290, 0.325, 0.265, 0.300], [0.345, 0.170, 0.135, 0.160], [0.358, 0.050, 0.040, 0.050]].map((q) => [...q, 0, 0, 2.2]);
      ihBabyHead(m, h, head, H, { u: [1.05, 4.10], w: 0.98, rim: pink });
      h.add(ihPlate(H, { a: [PI - 1.62, PI + 1.62], u: [(c) => 2.4 + 1.55 * Math.pow(Math.abs(c * 2 - 1), 2), 6.4], t: 0.038, n: 18, k: 8, round: 0.05, back: true }), arm);
      h.add(ihPlate(H, { a: [-0.52, 0.52], u: [4.44, 6.3], t: 0.036, n: 9, k: 5, round: 0.14, back: true }), m.gold);
      [1, -1].forEach((s) => {
        h.add(ihDot(H, 1.55, 1.32, 0.46, 0.20, 0.040), pink, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        ihAntenna(h, [s * 0.185, 0.285, 0.080], [s * 0.285, 0.490, 0.110], [s * 0.300, 0.640, 0.050], m.gold, fr);
        const hrt = new THREE.Mesh(makeHeartGeo(0.19, 0.075), pink); hrt.position.set(s * 0.305, 0.715, 0.030); hrt.rotation.z = s * -0.18; head.add(hrt); rig.corePulseMeshes.push(hrt);
      });
      h.into(head); body.add(head);
      b.into(body);

      ihArmKit(rig, body, [0.490, 0.82, 0.08], 0.88, arm, pink, fr);
      ihBootLegs(body, 0.225, 0.32, 0.03, 1.00, arm, pink, fr);
    }

    function buildSparkyTeenB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeValkyrieWingMat(m);

      // Long agile legs
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.16, 0.60, false);
        leg.position.set(s * 0.17, 1.16, 0);
        body.add(leg);

        // Pink hip petal tassets
        const tas = new THREE.Mesh(makePetalGeo(0.42, 0.10, 0.04), m.secondary);
        tas.position.set(s * 0.24, 1.22, 0.05);
        tas.rotation.set(-0.12, 0, s * -0.30);
        body.add(tas);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.22, 0.08, -0.16, 0.24),
        m.armor
      );
      pelvis.position.set(0, 1.18, 0.02);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, 0.64, 0.74, false);
      chest.position.set(0, 1.20, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20), m.secondary);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, 1.32, 0);
      body.add(waist);

      const heart = new THREE.Mesh(makeHeartGeo(0.19, 0.06), m.core);
      heart.position.set(0, 1.68, 0.29);
      body.add(heart);
      rig.corePulseMeshes.push(heart);

      const head = createValkyrieHead(m, 0.84, 'teen');
      head.position.set(0, 2.08, 0.04);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, 0.94, 0.58, false);
        arm.position.set(s * 0.45, 1.80, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        // Four iridescent wings (upper large pair, lower small pair)
        mountIridescentWing(body, rig, s, [0.20, 1.80, -0.24], 1.18, 0.46, 0.52, wingMat, m.gold, 7.0, 0.34);
        mountIridescentWing(body, rig, s, [0.18, 1.56, -0.26], 0.86, 0.34, -0.14, wingMat, m.gold, 7.0, 0.40);
      });
    }

    function buildSparkyAdultB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeValkyrieWingMat(m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.60, 0.82, false);
        leg.position.set(s * 0.28, 1.60, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.30, 0.12, -0.24, 0.34),
        m.armor
      );
      pelvis.position.set(0, 1.64, 0.02);
      body.add(pelvis);

      // Layered petal skirt (pink and gold)
      addPetalSkirt(body, 1.68, 0.33, 8, 0.64, 0.16, m.secondary, m.armor, 0.28, 0);

      const chest = createSculptedChestGroup(m, 0.92, 1.0, false);
      chest.position.set(0, 1.74, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.034, 8, 22), m.secondary);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, 1.78, 0);
      body.add(waist);

      const heart = new THREE.Mesh(makeHeartGeo(0.25, 0.07), m.core);
      heart.position.set(0, 2.32, 0.40);
      const heartRing = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.028, 8, 24), m.secondary);
      heartRing.position.set(0, 2.30, 0.38);
      body.add(heart, heartRing);
      rig.corePulseMeshes.push(heart);
      rig.spinners.push({ mesh: heartRing, dir: 0.8, zSpin: true });

      const head = createValkyrieHead(m, 1.0, 'adult');
      head.position.set(0, 3.02, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, 1.34, 0.84, false);
        arm.position.set(s * 0.68, 2.62, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        // Four large iridescent wings
        mountIridescentWing(body, rig, s, [0.38, 2.62, -0.40], 1.95, 0.64, 0.54, wingMat, m.gold, 5.2, 0.32);
        mountIridescentWing(body, rig, s, [0.34, 2.30, -0.42], 1.45, 0.48, -0.16, wingMat, m.gold, 5.2, 0.38);

        // Sepasang sayap ekor lembut yang menyapu ke bawah
        mountIridescentWing(body, rig, s, [0.28, 2.04, -0.46], 1.30, 0.40, -0.78, wingMat, m.gold, 4.6, 0.30);
      });
    }

    function buildSparkyElderB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeValkyrieWingMat(m);

      // Canon 6 Nov: warm Cahaya Inti mandala and aura
      addElderCoreLightAura(rig, m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.66, 0.86, true);
        leg.position.set(s * 0.30, 1.66, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.34, 0.12, -0.28, 0.36),
        m.gold
      );
      pelvis.position.set(0, 1.70, 0.03);
      body.add(pelvis);

      // Royal petal gown: solid inner layer + translucent outer layer
      addPetalSkirt(body, 1.76, 0.34, 8, 0.80, 0.17, m.gold, m.warmWhite, 0.30, 0);
      addPetalSkirt(body, 1.74, 0.41, 8, 0.96, 0.20, m.silkCloak, m.goldCloak, 0.42, 0.5);

      const chest = createSculptedChestGroup(m, 0.96, 1.06, true);
      chest.position.set(0, 1.80, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.034, 8, 22), m.warmWhite);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, 1.84, 0);
      body.add(waist);

      // Warm sun-core reactor with pink halo
      const sunCore = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 16), m.core);
      sunCore.position.set(0, 2.52, 0.43);
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.03, 8, 28), m.gold);
      ring1.position.set(0, 2.52, 0.41);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 6, 28), m.secondary);
      ring2.position.set(0, 2.52, 0.40);
      body.add(sunCore, ring1, ring2);
      rig.corePulseMeshes.push(sunCore);
      rig.spinners.push({ mesh: ring1, dir: 0.75, zSpin: true }, { mesh: ring2, dir: -0.5, zSpin: true });

      const head = createValkyrieHead(m, 1.08, 'elder');
      head.position.set(0, 3.20, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      let rightArm = null;
      [-1, 1].forEach((s) => {
        // Lightning crown horns (smooth, ceremonial)
        const crown = new THREE.Mesh(
          makeCurvedHorn([
            [s * 0.14, 3.40, 0.06],
            [s * 0.46, 3.66, 0.08],
            [s * 0.52, 3.98, 0.10],
            [s * 0.34, 4.20, 0.12]
          ], 0.050, 0.016, 20, 8),
          m.gold
        );
        const bolt = new THREE.Mesh(makeLightningBoltGeo(0.62, 0.04), m.core);
        bolt.position.set(s * 0.40, 4.00, 0.12);
        bolt.rotation.set(0, s < 0 ? Math.PI : 0, s * -0.30);
        body.add(crown, bolt);

        const arm = createSculptedMechaArm(m, s, 1.40, 0.92, true);
        arm.position.set(s * 0.78, 2.80, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s > 0) rightArm = arm;

        // Exactly 6 iridescent rainbow wings (3 pairs fanning out)
        mountIridescentWing(body, rig, s, [0.38, 3.08, -0.40], 2.10, 0.66, 0.58, wingMat, m.gold, 4.2, 0.30);
        mountIridescentWing(body, rig, s, [0.42, 2.62, -0.42], 1.90, 0.60, 0.16, wingMat, m.gold, 4.2, 0.36);
        mountIridescentWing(body, rig, s, [0.36, 2.16, -0.44], 1.55, 0.50, -0.26, wingMat, m.warmWhite, 4.2, 0.42);
      });

      const crownArc = new THREE.Mesh(
        makeCurvedHorn([[-0.34, 4.20, 0.12], [-0.16, 4.28, 0.14], [0, 4.22, 0.14], [0.16, 4.28, 0.14], [0.34, 4.20, 0.12]], 0.016, 0.016, 16, 8),
        m.core
      );
      body.add(crownArc);

      // Canon key accessory 1: flowing light cloak
      const cloak = new THREE.Mesh(makeCurvedCloak(1.0, 1.85, 2.45, 0.34), m.silkCloak);
      cloak.position.set(0, 1.76, -0.38);
      body.add(cloak);

      // Canon key accessory 2: circuit staff (right hand)
      if (rightArm) {
        const staffGrp = new THREE.Group();
        const shaft = new THREE.Mesh(
          makeLatheProfile([[0.030, -1.65], [0.040, 0], [0.046, 1.35], [0.085, 1.52], [0.05, 1.62]], 12),
          m.gold
        );
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 14), m.core);
        orb.position.y = 1.82;
        const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 8, 24), m.gold);
        r1.position.y = 1.82;
        const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.017, 8, 20), m.secondary);
        r2.position.y = 1.82; r2.rotation.x = Math.PI / 2;
        staffGrp.add(shaft, orb, r1, r2);
        staffGrp.position.set(0.14, -1.05, 0.24);
        rightArm.add(staffGrp);
        rig.corePulseMeshes.push(orb);
        rig.spinners.push({ mesh: r1, dir: 1.2 }, { mesh: r2, dir: -1.6, zSpin: true });
      }
    }

    // =========================================================================
    // PATCH A3 (PART 3/9): DOC-BOT OPSI A & B, SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Medical Bio-Mantis. A = Tactical Neural Guardian, B = Ethereal Seraphic Healer
    // Child-safe: foam mitts, rounded soft tips, ceremonial rings; no sharp blades.
    // =========================================================================

    // Beveled medical cross (centered, upright)
    function makePlusGeo(size = 0.2, depth = 0.05) {
      const a = size * 0.5, b = size * 0.16;
      const pts = [
        [-b, a], [b, a], [b, b], [a, b], [a, -b], [b, -b],
        [b, -a], [-b, -a], [-b, -b], [-a, -b], [-a, b], [-b, b]
      ];
      return makeBeveledExtrude(pts, depth, size * 0.04, size * 0.04, 4);
    }

    // Matte foam material for soft mitts (silhouette mode falls back to the flat black material)
    function docSolid(m, color, rough = 0.85) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.0, emissive: color, emissiveIntensity: 0.05 });
    }

    function docGlass(m, color, emissive, ei = 0.5, opacity = 0.34) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({
        color, emissive, emissiveIntensity: ei, transparent: true, opacity,
        roughness: 0.16, metalness: 0.05, side: THREE.DoubleSide, depthWrite: false
      });
    }

    // Pearl / pale-cyan dragonfly wing texture (root -> tip), fine cell veins
    let medWingTex = null;
    function getMedWingTex() {
      if (!medWingTex) {
        medWingTex = makeCanvasTex(128, (ctx, s) => {
          const g = ctx.createLinearGradient(0, 0, s, 0);
          g.addColorStop(0.00, '#e0fbff');
          g.addColorStop(0.35, '#38d5f0');
          g.addColorStop(0.72, '#9b87f5');
          g.addColorStop(1.00, '#34d3b0');
          ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
          ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.2;
          for (let i = 0; i <= 8; i++) {
            ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.lineTo(s, (i / 8) * s); ctx.stroke();
          }
          for (let j = 1; j < 6; j++) {
            ctx.beginPath(); ctx.moveTo((j * s) / 6, 0); ctx.lineTo((j * s) / 6, s); ctx.stroke();
          }
        });
        try { sharedTextures.add(medWingTex); } catch (e) { /* ignore */ }
      }
      return medWingTex;
    }

    function makeMedWingMat(m, strong = false) {
      if (isSilhouette) return m.armor;
      const t = getMedWingTex();
      return new THREE.MeshStandardMaterial({
        map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: strong ? 0.46 : 0.36,
        transparent: true, opacity: strong ? 0.86 : 0.74, roughness: 0.30, metalness: 0.0, envMapIntensity: 0.30,
        side: THREE.DoubleSide, depthWrite: false
      });
    }

    // Mantis abdomen: teardrop lathe along local +y with soft ring bands. Tip glow in userData.tip
    function createMantisAbdomen(m, len, rad, bandMat, mainMat, shape = 'round') {
      const g = new THREE.Group();
      const R = shape === 'teardrop'
        ? (t) => rad * Math.pow(Math.sin(Math.PI * Math.pow(Math.max(t, 0.0001), 0.62)), 0.85)
        : (t) => rad * Math.sqrt(Math.max(0.0, 1 - Math.pow(2 * t - 1, 2)));
      const prof = [];
      const N = 22;
      for (let i = 0; i <= N; i++) { const t = i / N; prof.push([R(t), t * len]); }
      g.add(new THREE.Mesh(makeLatheProfile(prof, 20), mainMat));
      (shape === 'teardrop' ? [0.20, 0.34, 0.48, 0.62] : [0.28, 0.42, 0.56, 0.70]).forEach((t) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(R(t) * 1.012, rad * 0.034, 6, 22), bandMat);
        ring.rotation.x = Math.PI / 2; ring.position.y = t * len;
        g.add(ring);
      });
      const tip = new THREE.Mesh(new THREE.SphereGeometry(rad * 0.16, 8, 8), m.core);
      tip.position.y = len * (shape === 'teardrop' ? 0.99 : 0.965);
      g.add(tip);
      g.userData.tip = tip;
      return g;
    }

    // Soft foam mitt: fluffy ball, teal/gold cuff and two tiny rounded claw nubs
    function addFoamMitt(parent, pos, r, m, foam, cuffMat) {
      const g = new THREE.Group();
      g.position.set(pos[0], pos[1], pos[2]);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), foam);
      ball.scale.set(1.0, 0.92, 1.05);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, r * 0.17, 8, 18), cuffMat);
      cuff.rotation.x = Math.PI / 2; cuff.position.y = r * 0.78;
      g.add(ball, cuff);
      [-1, 1].forEach((s) => {
        const nub = new THREE.Mesh(new THREE.SphereGeometry(r * 0.20, 8, 8), cuffMat);
        nub.scale.set(0.8, 0.8, 1.5);
        nub.position.set(s * r * 0.36, -r * 0.55, r * 0.66);
        g.add(nub);
      });
      parent.add(g);
      return g;
    }

    // Floating sonic sanitizer ring. Returns the spin group (rotation.y drives the bead orbit)
    function createSonicRing(r, tube, ringMat, beadMat, beads = 2) {
      const spin = new THREE.Group();
      const torus = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 28), ringMat);
      torus.rotation.x = Math.PI / 2;
      spin.add(torus);
      for (let i = 0; i < beads; i++) {
        const a = (i / beads) * Math.PI * 2;
        const b = new THREE.Mesh(new THREE.SphereGeometry(tube * 1.9, 8, 8), beadMat);
        b.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        spin.add(b);
      }
      return spin;
    }

    // Mounts a tilted sonic ring on a parent (arm, body...) and registers its spin
    function mountSonicRing(parent, rig, pos, tilt, r, tube, ringMat, beadMat, dir, beads = 2) {
      const holder = new THREE.Group();
      holder.position.set(pos[0], pos[1], pos[2]);
      holder.rotation.set(tilt[0], tilt[1], tilt[2]);
      const spin = createSonicRing(r, tube, ringMat, beadMat, beads);
      holder.add(spin);
      parent.add(holder);
      rig.spinners.push({ mesh: spin, dir });
      return holder;
    }

    // Slim soft-tipped manipulator fingers (rounded glowing bead tips)
    function addSoftManipulator(parent, s, y, matA, tipMat, scale = 1.0) {
      [-0.07, 0.0, 0.07].forEach((dx, i) => {
        const k = scale;
        const pts = [
          [s * 0.02 * k + dx * 0.4 * k, y, 0.06 * k],
          [s * 0.04 * k + dx * k, y - 0.14 * k, 0.14 * k],
          [s * 0.06 * k + dx * 1.6 * k, y - 0.30 * k, 0.18 * k],
          [s * 0.05 * k + dx * 1.8 * k, y - (0.42 + i * 0.02) * k, 0.16 * k]
        ];
        parent.add(new THREE.Mesh(makeCurvedHorn(pts, 0.022 * k, 0.012 * k, 10, 6), matA));
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.022 * k, 8, 8), tipMat);
        const last = pts[pts.length - 1];
        bead.position.set(last[0], last[1], last[2]);
        parent.add(bead);
      });
    }

    // Floating holographic Hub health notebook (canon Elder accessory). Pivot at the book centre
    function createHoloHealthBook(m, scale = 1.0) {
      const g = new THREE.Group();
      const fill = docGlass(m, 0x67e8f9, 0x22d3ee, 0.6, 0.30);
      const pw = 0.40 * scale, ph = 0.52 * scale;
      const pages = [];
      [-1, 1].forEach((s) => {
        const page = new THREE.Group();
        page.position.x = s * 0.215 * scale;
        page.rotation.y = -s * 0.32;
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), fill);
        const grid = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph, 4, 5), m.holo);
        grid.position.z = 0.004;
        page.add(pane, grid);
        g.add(page);
        pages.push(page);
      });
      // Left page: heartbeat line
      const ecg = [[-0.16, -0.02], [-0.09, -0.02], [-0.05, 0.11], [-0.01, -0.12], [0.03, 0.05], [0.07, -0.02], [0.16, -0.02]]
        .map((p) => [p[0] * scale, p[1] * scale, 0.014 * scale]);
      pages[0].add(new THREE.Mesh(makeCurvedHorn(ecg, 0.009 * scale, 0.009 * scale, 20, 5), m.core));
      // Right page: medical cross and text lines
      const plus = new THREE.Mesh(makePlusGeo(0.20 * scale, 0.03 * scale), m.core);
      plus.position.set(0, 0.07 * scale, 0.016 * scale);
      pages[1].add(plus);
      [-0.11, -0.17, -0.23].forEach((y, i) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry((0.26 - i * 0.04) * scale, 0.016 * scale, 0.006 * scale), m.core);
        bar.position.set(-i * 0.02 * scale, y * scale, 0.012 * scale);
        pages[1].add(bar);
      });
      const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * scale, 0.02 * scale, 0.54 * scale, 8), m.gold);
      g.add(spine);
      g.userData.plus = plus;
      return g;
    }

    // Mantis head A: inverted-triangle cranium, dark visor, scanner arc, antennae, soft cheek pads
    // tier: 'teen' | 'adult' | 'elder'

    // Mantis head B: slender seraphic head with V crest horns and a floating cross

    // =========================================================================
    // DOC-BOT OPSI A: TACTICAL NEURAL GUARDIAN (male / defender)
    // =========================================================================
    function buildDocBotBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, teal = m.secondary, foam = docSolid(m, 0xf8fafc), PI = Math.PI;

      // Dada depan belalang sembah: tegak, panjang, dan ramping
      const pro = new THREE.Group(), pb = ihBin(); pro.position.set(0, 0.56, -0.06); pro.rotation.x = 0.30;
      const P = [[-0.10, 0.12, 0.11, 0.11], [0.00, 0.215, 0.195, 0.20], [0.14, 0.215, 0.195, 0.20], [0.30, 0.175, 0.165, 0.165], [0.46, 0.215, 0.195, 0.19], [0.57, 0.235, 0.20, 0.20], [0.66, 0.13, 0.12, 0.12]].map((q) => [...q, 0, 0, 2.3]);
      pb.add(ihLoft(P, 18, 12), fr);
      pb.add(ihPlate(P, { a: [-1.05, 1.05], u: [2.15, (c) => 5.15 + 0.35 * Math.abs(c * 2 - 1)], t: 0.040, n: 12, k: 7, round: 0.06, back: true }), arm);
      pb.add(ihPlate(P, { a: [-1.05, 1.05], u: [0.70, 2.02], t: 0.036, n: 10, k: 4, back: true, round: 0.08 }), arm);
      pb.add(ihPlate(P, { a: [PI - 1.35, PI + 1.35], u: [0.7, 5.3], t: 0.040, n: 14, k: 8, round: 0.05, back: true }), arm);
      pb.add(ihPlate(P, { a: [PI - 0.24, PI + 0.24], u: [0.9, 5.1], t: 0.062, n: 4, k: 6, round: 0.15, back: true }), teal);
      const badge = new THREE.Mesh(makePlusGeo(0.155, 0.045), m.core); badge.position.set(0, 0.405, 0.215); pro.add(badge); rig.corePulseMeshes.push(badge);
      pb.into(pro); body.add(pro);

      // Perut panjang sedikit terangkat, lima ruas
      const G = [[0, 0.10, 0.10, 0.10], [0.08, 0.20, 0.17, 0.18], [0.26, 0.255, 0.20, 0.22], [0.48, 0.265, 0.205, 0.225], [0.70, 0.225, 0.175, 0.19], [0.90, 0.140, 0.115, 0.125], [1.00, 0.055, 0.050, 0.050]];
      const abd = ihTail(G, [[0.60, 1.52, arm], [1.63, 2.52, teal], [2.63, 3.50, arm], [3.61, 4.45, arm], [4.56, 5.62, arm]], fr, teal, { t: 0.040 });
      abd.position.set(0, 0.60, -0.08); abd.rotation.x = -1.18; body.add(abd);
      const tip = new THREE.Mesh(ihBall(0.070, 14, 10), m.core); tip.position.y = 0.985; abd.add(tip); rig.corePulseMeshes.push(tip);
      [-1, 1].forEach((s) => mountSculptedWing(body, rig, s, [0.15, 0.88, -0.22], 0.60, 0.22, 0.34, m.wing, null, 8.0, 0.42));

      // Kepala segitiga: lebar di atas, dagu kecil, mata kubah di kedua sudut
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.42, 0.20);
      const h = ihBin();
      h.add(ihBone([[0, 0.105], [0.5, 0.085], [1, 0.110]], [0, -0.32, -0.08], [0, -0.17, -0.02], 14, 3), fr);
      const H = [[-0.330, 0.085, 0.150, 0.100], [-0.250, 0.190, 0.275, 0.200], [-0.100, 0.345, 0.395, 0.330], [0.060, 0.470, 0.430, 0.405], [0.190, 0.505, 0.405, 0.410], [0.290, 0.430, 0.320, 0.350], [0.365, 0.250, 0.190, 0.220], [0.388, 0.060, 0.050, 0.055]].map((q) => [...q, 0, 0, 2.15]);
      ihBabyHead(m, h, head, H, { u: [1.25, 4.45], w: 0.98, rim: teal, dy: 0.015, face: 1.04 });
      h.add(ihPlate(H, { a: [-0.24, 0.24], u: [4.78, 6.4], t: 0.036, n: 5, k: 5, round: 0.15, back: true }), teal);
      [1, -1].forEach((s) => {
        h.add(ihBall(0.170, 18, 12), fr, [s * 0.440, 0.170, 0.030], [0, 0, -s * 0.45], [0.66, 1.02, 1.0]);
        h.add(ihBall(0.150, 18, 12), teal, [s * 0.480, 0.182, 0.038], [0, 0, -s * 0.45], [0.66, 1.02, 1.0]);
        h.add(ihLens(0.050, 0.024), arm, [s * 0.525, 0.195, 0.125], [0, s * 0.75, 0]);
        ihAntenna(h, [s * 0.150, 0.350, 0.060], [s * 0.235, 0.560, 0.060], [s * 0.215, 0.720, -0.030], teal, fr);
        const bulb = new THREE.Mesh(ihBone([[0, 0.020], [0.3, 0.050], [0.75, 0.050], [1, 0.014]], [s * 0.217, 0.705, -0.022], [s * 0.205, 0.820, -0.088], 12, 6), m.core);
        head.add(bulb); rig.corePulseMeshes.push(bulb);
      });
      h.into(head); body.add(head);

      // Lengan lipat khas belalang sembah, ujungnya bantalan busa
      [1, -1].forEach((s) => {
        const a = new THREE.Group(), b = ihBin(); a.position.set(s * 0.235, 1.00, 0.10);
        const e = [s * 0.200, -0.270, 0.085], k = [s * 0.155, 0.020, 0.360], w = [s * 0.130, -0.225, 0.420];
        b.add(ihBall(0.098, 14, 10), fr);
        b.add(ihBone([[0, 0.050], [0.25, 0.082], [0.8, 0.074], [1, 0.054]], [s * 0.01, 0.03, 0], e, 14, 6), arm);
        b.add(ihBall(0.072, 12, 8), fr, e);
        b.add(ihBone([[0, 0.052], [0.25, 0.088, 0.105], [0.7, 0.080, 0.095], [1, 0.052]], e, k, 14, 7), arm);
        [0.30, 0.50, 0.70].forEach((t) => b.add(ihBall(0.034, 10, 8), teal, e.map((v, i) => v + (k[i] - v) * t + (i === 2 ? 0.066 : i === 1 ? -0.050 : 0))));
        b.add(ihBone([[0, 0.052], [0.12, 0.060], [0.88, 0.060], [1, 0.052]], [k[0] - 0.060, k[1], k[2]], [k[0] + 0.060, k[1], k[2]], 14, 3), fr);
        b.add(ihBone([[0, 0.044], [0.3, 0.064], [0.8, 0.058], [1, 0.046]], k, w, 12, 6), teal);
        b.add(ihBone([[0, 0.052], [0.25, 0.094, 0.098], [0.72, 0.096, 0.100], [0.95, 0.056], [1, 0.024]], [w[0], w[1] + 0.03, w[2]], [w[0] - s * 0.01, w[1] - 0.175, w[2] + 0.025], 14, 8), foam);
        b.into(a); body.add(a); rig.arms.push({ mesh: a, side: s });
      });
      ihJointLegs(body, [0.17, 0.55, 0.06, 0.44, 0.56, 0.20, 0.50, 0.32], 0.92, arm, teal, fr);
      ihJointLegs(body, [0.17, 0.55, -0.14, 0.46, 0.60, -0.32, 0.56, -0.50], 0.92, arm, teal, fr);
    }

    // Slim jointed mantis leg as a tapered tube with knee joint and teal foot pad
    // Bungkus satu kaki jadi part sendiri; titik nolnya di sendi pinggul
    function ihHipGroup(parent, hip) {
      const leg = new THREE.Group(), inner = new THREE.Group();
      leg.name = 'IH_LEG'; leg.position.set(hip[0], hip[1], hip[2]); inner.position.set(-hip[0], -hip[1], -hip[2]);
      leg.add(inner); parent.add(leg);
      return inner;
    }

    function addMantisLeg(parent, m, hip, knee, foot, r0, r1) {
      const body = ihHipGroup(parent, hip);
      const mid = [
        (knee[0] + foot[0]) * 0.5 + (foot[0] - knee[0]) * 0.25,
        (knee[1] + foot[1]) * 0.5,
        (knee[2] + foot[2]) * 0.5
      ];
      body.add(new THREE.Mesh(makeCurvedHorn([hip, knee, mid, foot], r0, r1, 22, 8), m.armor));
      const hj = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.4, 10, 8), m.joint);
      hj.position.set(hip[0], hip[1], hip[2]);
      const kn = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.3, 10, 8), m.joint);
      kn.position.set(knee[0], knee[1], knee[2]);
      const pad = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), m.secondary);
      pad.scale.set(1.0, 0.38, 1.5);
      pad.position.set(foot[0], foot[1] + 0.03, foot[2] + 0.05);
      body.add(hj, kn, pad);
    }

    function buildDocBotTeenA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const foam = docSolid(m, 0xf8fafc);
      const blade = docGlass(m, 0x5eead4, 0x14b8a6, 0.7, 0.50);

      // Forward-leaning thorax with teal belly plate and cross emblem
      const thorax = new THREE.Group();
      thorax.position.set(0, 1.28, 0.02);
      thorax.rotation.x = 0.50;
      thorax.add(new THREE.Mesh(makeLatheProfile([[0.20, -0.62], [0.30, -0.34], [0.35, 0.04], [0.30, 0.40], [0.18, 0.62]], 20), m.armor));
      thorax.add(new THREE.Mesh(
        makeLatheProfile([[0.318, -0.30], [0.368, 0.04], [0.318, 0.38]], 14, -Math.PI * 0.30, Math.PI * 0.60),
        m.secondary
      ));
      const emblem = new THREE.Mesh(makePlusGeo(0.22, 0.05), m.core);
      emblem.position.set(0, 0.06, 0.375);
      thorax.add(emblem);
      rig.corePulseMeshes.push(emblem);
      body.add(thorax);

      // Neck joint and scanner head
      const neck = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), m.joint);
      neck.position.set(0, 1.86, 0.36);
      neck.name = 'IH_NK';
      body.add(neck);
      const head = createMantisHeadA(m, 0.86, 'teen');
      head.position.set(0, 2.02, 0.48);
      head.rotation.x = 0.26;
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Big teardrop abdomen rising behind
      const abd = createMantisAbdomen(m, 1.65, 0.44, m.secondary, m.armor);
      abd.position.set(0, 0.98, -0.28);
      abd.rotation.x = -1.10;
      body.add(abd);
      rig.corePulseMeshes.push(abd.userData.tip);

      // Four long mantis legs
      [-1, 1].forEach((s) => {
        addMantisLeg(body, m, [s * 0.22, 1.05, 0.10], [s * 0.66, 1.28, 0.30], [s * 0.80, 0.0, 0.64], 0.068, 0.032);
        addMantisLeg(body, m, [s * 0.24, 0.92, -0.26], [s * 0.74, 1.02, -0.52], [s * 0.92, 0.0, -0.98], 0.068, 0.032);
      });

      // Front arms: folded forearm, foam mitt, folded soft rescue blade
      [-1, 1].forEach((s) => {
        const arm = new THREE.Group();
        arm.position.set(s * 0.32, 1.62, 0.26);
        const pose = new THREE.Group();
        arm.add(pose);
        const sj = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), m.joint);
        pose.add(sj);
        pose.add(new THREE.Mesh(
          makeCurvedHorn([[0, 0, 0], [s * 0.10, -0.18, 0.10], [s * 0.16, -0.36, 0.24]], 0.075, 0.06, 14, 8),
          m.armor
        ));
        const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), m.joint);
        elbow.position.set(s * 0.16, -0.36, 0.24);
        pose.add(elbow);
        pose.add(new THREE.Mesh(
          makeCurvedHorn([[s * 0.16, -0.36, 0.24], [s * 0.15, -0.28, 0.42], [s * 0.12, -0.14, 0.58]], 0.062, 0.05, 14, 8),
          m.armor
        ));
        addFoamMitt(pose, [s * 0.12, -0.10, 0.64], 0.14, m, foam, m.secondary);

        const bl = new THREE.Group();
        bl.position.set(s * 0.21, -0.33, 0.28);
        bl.rotation.x = -0.22;
        const bm = new THREE.Mesh(makeSculptedWingBlade(0.72, 0.16, 0.02), blade);
        bm.rotation.y = -Math.PI / 2;
        bl.add(bm);
        pose.add(bl);

        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
      });
    }

    function buildDocBotAdultA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const foam = docSolid(m, 0xf8fafc);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.62, 0.84, false);
        leg.position.set(s * 0.28, 1.62, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.30, 0.12, -0.24, 0.34),
        m.armor
      );
      pelvis.position.set(0, 1.64, 0.02);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, 0.96, 1.02, false);
      chest.position.set(0, 1.74, 0);
      body.add(chest);

      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.034, 8, 22), m.secondary);
      belt.rotation.x = Math.PI / 2; belt.position.set(0, 1.78, 0);
      body.add(belt);

      // Cross emblem on the chest
      const emblem = new THREE.Mesh(makePlusGeo(0.26, 0.06), m.core);
      emblem.position.set(0, 2.30, 0.42);
      body.add(emblem);
      rig.corePulseMeshes.push(emblem);

      const head = createMantisHeadA(m, 1.0, 'adult');
      head.position.set(0, 3.02, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Surgical utility pack on the back
      const pack = new THREE.Mesh(
        ihPelvisGeo(0.30, 0.42, -0.38, 0.26),
        m.armor
      );
      pack.position.set(0, 2.30, -0.40);
      const packStripe = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.04), m.secondary);
      packStripe.position.set(0, 2.40, -0.57);
      body.add(pack, packStripe);

      // Small tail abdomen drooping behind
      const tail = createMantisAbdomen(m, 1.05, 0.26, m.secondary, m.armor, 'teardrop');
      tail.position.set(0, 1.95, -0.34);
      tail.rotation.x = -2.30;
      body.add(tail);
      rig.corePulseMeshes.push(tail.userData.tip);

      [-1, 1].forEach((s) => {
        // HEPA shoulder pylons
        const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.66, 16), m.armor);
        pylon.position.set(s * 0.82, 3.08, -0.06);
        body.add(pylon);
        [-0.20, 0.0, 0.20].forEach((dy) => {
          const r = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.016, 6, 18), m.secondary);
          r.rotation.x = Math.PI / 2; r.position.set(s * 0.82, 3.08 + dy, -0.06);
          body.add(r);
        });
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), m.core);
        cap.position.set(s * 0.82, 3.42, -0.06);
        body.add(cap);
        rig.corePulseMeshes.push(cap);

        // Arms with foam mitts
        const arm = createSculptedMechaArm(m, s, 1.40, 0.88, false);
        arm.position.set(s * 0.68, 2.62, 0);
        body.add(arm);
        addFoamMitt(arm, [s * 0.06, -1.36, 0.07], 0.16, m, foam, m.secondary);
        rig.arms.push({ mesh: arm, side: s });

        // Folded rescue blade-wings (translucent, soft)
        mountSculptedWing(body, rig, s, [0.30, 2.78, -0.50], 1.85, 0.42, -0.86, m.wing, null, 4.6, 0.20);
      });
    }

    function buildDocBotElderA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const shield = docGlass(m, 0x34d399, 0x10b981, 0.55, 0.26);

      addElderCoreLightAura(rig, m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.66, 0.86, false);
        leg.position.set(s * 0.30, 1.66, 0);
        body.add(leg);
        // Gold anklet trim
        const anklet = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 8, 18), m.gold);
        anklet.rotation.x = Math.PI / 2; anklet.position.set(s * 0.30, 0.30, 0.06);
        body.add(anklet);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.34, 0.12, -0.28, 0.36),
        m.armor
      );
      pelvis.position.set(0, 1.70, 0.03);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, 1.0, 1.06, false);
      chest.position.set(0, 1.80, 0);
      body.add(chest);

      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.036, 8, 22), m.gold);
      belt.rotation.x = Math.PI / 2; belt.position.set(0, 1.84, 0);
      body.add(belt);

      // Soft warm-gold core reactor with cross
      const core = new THREE.Mesh(makePlusGeo(0.30, 0.07), m.core);
      core.position.set(0, 2.44, 0.44);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.03, 8, 28), m.gold);
      r1.position.set(0, 2.44, 0.42);
      body.add(core, r1);
      rig.corePulseMeshes.push(core);
      rig.spinners.push({ mesh: r1, dir: 0.7, zSpin: true });

      const head = createMantisHeadA(m, 1.08, 'elder');
      head.position.set(0, 3.20, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      const pack = new THREE.Mesh(
        ihPelvisGeo(0.30, 0.42, -0.38, 0.26),
        m.armor
      );
      pack.position.set(0, 2.38, -0.40);
      body.add(pack);

      let leftArm = null;
      [-1, 1].forEach((s) => {
        const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.66, 16), m.armor);
        pylon.position.set(s * 0.88, 3.26, -0.06);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.02, 6, 18), m.gold);
        ring.rotation.x = Math.PI / 2; ring.position.set(s * 0.88, 3.26, -0.06);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), m.core);
        cap.position.set(s * 0.88, 3.60, -0.06);
        body.add(pylon, ring, cap);
        rig.corePulseMeshes.push(cap);

        const arm = createSculptedMechaArm(m, s, 1.40, 0.92, false);
        arm.position.set(s * 0.78, 2.80, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s < 0) leftArm = arm;

        // Four binding wings (two pairs, calm emerald)
        mountSculptedWing(body, rig, s, [0.34, 3.06, -0.46], 2.0, 0.30, 0.55, m.wing, m.warmWhite, 4.2, 0.30);
        mountSculptedWing(body, rig, s, [0.34, 2.64, -0.48], 1.7, 0.26, -0.18, m.wing, null, 4.2, 0.38);

        // Giant emerald energy shield, floating and angled outward
        const sg = new THREE.Group();
        sg.position.set(s * 1.28, 2.50, -0.58);
        sg.rotation.y = s * 0.55;
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.035, 6), shield);
        plate.rotation.x = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.034, 6, 6), m.core);
        rim.rotation.z = Math.PI / 6;
        const rim2 = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.018, 6, 6), m.gold);
        rim2.rotation.z = Math.PI / 6;
        sg.add(plate, rim, rim2);
        body.add(sg);
        rig.floaters.push({ mesh: sg, baseY: 2.50, amp: 0.08, speed: 1.7 + (s > 0 ? 0.3 : 0) });
      });

      // Canon key accessory: floating holographic health notebook near the left hand
      if (leftArm) {
        const book = createHoloHealthBook(m, 1.25);
        book.position.set(-1.32, 1.82, 0.66);
        book.rotation.y = 0.42;
        body.add(book);
        rig.floaters.push({ mesh: book, baseY: 1.82, amp: 0.10, speed: 2.2 });
        rig.corePulseMeshes.push(book.userData.plus);
      }
    }

    // =========================================================================
    // DOC-BOT OPSI B: ETHEREAL SERAPHIC HEALER (female / surgeon)
    // =========================================================================
    function buildDocBotBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, gold = m.secondary, foam = docSolid(m, 0xf8fafc), petal = docSolid(m, 0xf6bcd4), PI = Math.PI;

      // Belalang anggrek: dada tegak yang melebar di bahu seperti kelopak
      const pro = new THREE.Group(), pb = ihBin(); pro.position.set(0, 0.52, -0.04); pro.rotation.x = 0.16;
      const P = [[-0.10, 0.12, 0.11, 0.11], [0.00, 0.205, 0.185, 0.19], [0.16, 0.180, 0.170, 0.17], [0.32, 0.215, 0.185, 0.18], [0.47, 0.300, 0.215, 0.215], [0.58, 0.270, 0.205, 0.205], [0.66, 0.13, 0.12, 0.12]].map((q) => [...q, 0, 0, 2.2]);
      pb.add(ihLoft(P, 18, 12), fr);
      pb.add(ihPlate(P, { a: [(v) => -0.70 - 0.42 * v, (v) => 0.70 + 0.42 * v], u: [2.05, (c) => 5.25 + 0.25 * Math.abs(c * 2 - 1)], t: 0.040, n: 14, k: 8, round: 0.08, back: true }), arm);
      pb.add(ihPlate(P, { a: [-0.85, 0.85], u: [0.65, 1.92], t: 0.036, n: 10, k: 4, back: true, round: 0.10 }), petal);
      pb.add(ihPlate(P, { a: [PI - 1.45, PI + 1.45], u: [0.7, 5.35], t: 0.042, n: 14, k: 8, round: 0.06, back: true }), arm);
      pb.add(ihPlate(P, { a: [PI - 0.15, PI + 0.15], u: [0.9, 5.1], t: 0.060, n: 3, k: 6, round: 0.15, back: true }), gold);
      const badge = new THREE.Mesh(makePlusGeo(0.165, 0.045), m.core); badge.position.set(0, 0.440, 0.245); pro.add(badge); rig.corePulseMeshes.push(badge);
      pb.into(pro); body.add(pro);

      // Perut pendek melengkung naik, ditutup kelopak berlapis
      const G = [[0, 0.10, 0.10, 0.10], [0.08, 0.205, 0.17, 0.18], [0.24, 0.270, 0.21, 0.225], [0.42, 0.265, 0.205, 0.220], [0.58, 0.190, 0.150, 0.160], [0.70, 0.085, 0.070, 0.075], [0.73, 0.030, 0.028, 0.028]];
      const abd = ihTail(G, [[0.60, 1.75, arm], [1.88, 2.85, petal], [2.98, 3.90, arm], [4.02, 5.40, petal]], fr, gold, { t: 0.042 });
      abd.position.set(0, 0.56, -0.10); abd.rotation.x = -0.92; body.add(abd);
      const tip = new THREE.Mesh(ihBall(0.060, 14, 10), m.core); tip.position.y = 0.735; abd.add(tip); rig.corePulseMeshes.push(tip);
      const pt = ihBin();
      [[0.34, 0.46, 0.20, 0.55], [0.34, 0.40, 0.17, 1.15]].forEach((q, i) => [1, -1].forEach((s) => pt.add(ihLeaf(q[1], q[2], 0.040, { n: 9, peak: 0.55, cup: 0.03, arch: 0.05, rise: 0.05, root: 0.35 }), i ? petal : arm, [s * 0.13, 0.66 + i * 0.02, -0.30 + i * 0.12], [0, s > 0 ? q[3] : PI - q[3], s * 0.30])));
      pt.into(body);

      // Kepala segitiga dengan mahkota tiga kelopak dan antena melengkung
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.38, 0.16);
      const h = ihBin();
      h.add(ihBone([[0, 0.105], [0.5, 0.085], [1, 0.110]], [0, -0.32, -0.08], [0, -0.17, -0.02], 14, 3), fr);
      const H = [[-0.330, 0.090, 0.155, 0.105], [-0.250, 0.210, 0.285, 0.215], [-0.100, 0.370, 0.400, 0.345], [0.060, 0.470, 0.430, 0.415], [0.190, 0.475, 0.400, 0.415], [0.290, 0.390, 0.315, 0.350], [0.365, 0.225, 0.185, 0.215], [0.388, 0.055, 0.048, 0.055]].map((q) => [...q, 0, 0, 2.2]);
      ihBabyHead(m, h, head, H, { u: [1.25, 4.35], w: 0.98, rim: gold, dy: 0.015 });
      [[0, 0.30], [0.62, 0.27], [-0.62, 0.27]].forEach((q, i) => h.add(ihPlate(H, { a: [(v) => q[0] - q[1] * Math.sin(PI * Math.min(1, 0.22 + v * 0.74)), (v) => q[0] + q[1] * Math.sin(PI * Math.min(1, 0.22 + v * 0.74))], u: [4.62, 6.6], t: i ? 0.036 : 0.056, n: 7, k: 6, back: true }), i ? arm : petal));
      [1, -1].forEach((s) => {
        h.add(ihBall(0.150, 18, 12), fr, [s * 0.425, 0.120, 0.050], [0, 0, -s * 0.45], [0.62, 1.05, 1.0]);
        h.add(ihBall(0.130, 18, 12), petal, [s * 0.462, 0.130, 0.058], [0, 0, -s * 0.45], [0.62, 1.05, 1.0]);
        h.add(ihLeaf(0.30, 0.088, 0.036, { n: 8, peak: 0.45, arch: 0.05, rise: 0.09, root: 0.4 }), arm, [s * 0.410, 0.020, -0.060], [0, s > 0 ? 0.50 : PI - 0.50, s * 0.30]);
        ihAntenna(h, [s * 0.140, 0.345, 0.060], [s * 0.215, 0.545, 0.075], [s * 0.300, 0.700, 0.000], arm, fr);
        const bulb = new THREE.Mesh(ihBall(0.050, 14, 10), m.core); bulb.position.set(s * 0.306, 0.722, -0.008); head.add(bulb); rig.corePulseMeshes.push(bulb);
      });
      h.into(head);
      const plus = new THREE.Mesh(makePlusGeo(0.18, 0.05), m.core); plus.position.set(0, 0.640, 0.060); head.add(plus); rig.corePulseMeshes.push(plus);
      body.add(head);

      // Lengan lipat berkelopak, ujungnya bantalan busa dengan cincin steril
      [1, -1].forEach((s) => {
        const a = new THREE.Group(), b = ihBin(); a.position.set(s * 0.285, 0.98, 0.06);
        const e = [s * 0.190, -0.250, 0.085], k = [s * 0.150, 0.010, 0.345], w = [s * 0.120, -0.225, 0.410];
        b.add(ihBall(0.094, 14, 10), fr);
        b.add(ihBone([[0, 0.050], [0.25, 0.080], [0.8, 0.070], [1, 0.052]], [s * 0.01, 0.03, 0], e, 14, 6), arm);
        b.add(ihBall(0.068, 12, 8), fr, e);
        b.add(ihBone([[0, 0.050], [0.35, 0.074, 0.120], [0.7, 0.070, 0.100], [1, 0.050]], e, k, 14, 7), petal);
        b.add(ihBone([[0, 0.050], [0.12, 0.058], [0.88, 0.058], [1, 0.050]], [k[0] - 0.058, k[1], k[2]], [k[0] + 0.058, k[1], k[2]], 14, 3), gold);
        b.add(ihBone([[0, 0.044], [0.3, 0.060], [0.8, 0.054], [1, 0.044]], k, w, 12, 6), arm);
        b.add(ihBone([[0, 0.050], [0.25, 0.092, 0.096], [0.72, 0.094, 0.098], [0.95, 0.054], [1, 0.022]], [w[0], w[1] + 0.03, w[2]], [w[0] - s * 0.01, w[1] - 0.170, w[2] + 0.025], 14, 8), foam);
        b.into(a); body.add(a);
        mountSonicRing(a, rig, [w[0], w[1] - 0.07, w[2] + 0.01], [0.25, 0, s * 0.2], 0.165, 0.012, m.core, gold, s * 1.8, 2);
        rig.arms.push({ mesh: a, side: s });
      });
      // Empat kaki berjalan dengan kelopak anggrek di paha
      const lf = ihBin();
      [[0.17, 0.52, 0.06, 0.43, 0.54, 0.22, 0.49, 0.34], [0.17, 0.52, -0.14, 0.45, 0.57, -0.32, 0.54, -0.50]].forEach((q) => {
        ihJointLegs(body, q, 0.86, arm, petal, fr);
        [1, -1].forEach((s) => { const yaw = Math.atan2(-(q[5] - q[2]), q[3] - q[0]); lf.add(ihLeaf(0.27, 0.115, 0.034, { n: 8, peak: 0.55, arch: 0.05, cup: 0.02, root: 0.35 }), petal, [s * (q[0] + 0.03), q[1] + 0.075, q[2]], [0, s > 0 ? yaw : PI - yaw, 0]); });
      });
      lf.into(body);
    }

    function buildDocBotTeenB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeMedWingMat(m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.18, 0.52, false);
        leg.position.set(s * 0.15, 1.18, 0);
        body.add(leg);
        const tas = new THREE.Mesh(makePetalGeo(0.40, 0.09, 0.035), m.secondary);
        tas.position.set(s * 0.22, 1.24, 0.05);
        tas.rotation.set(-0.12, 0, s * -0.28);
        body.add(tas);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.19, 0.08, -0.16, 0.22),
        m.armor
      );
      pelvis.position.set(0, 1.20, 0.02);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, 0.58, 0.72, false);
      chest.position.set(0, 1.22, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.028, 8, 20), m.secondary);
      waist.rotation.x = Math.PI / 2; waist.position.set(0, 1.34, 0);
      body.add(waist);

      const emblem = new THREE.Mesh(makePlusGeo(0.17, 0.045), m.core);
      emblem.position.set(0, 1.70, 0.27);
      body.add(emblem);
      rig.corePulseMeshes.push(emblem);

      const head = createMantisHeadB(m, 0.84, 'teen');
      head.position.set(0, 2.08, 0.04);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Teardrop abdomen drooping behind like a train
      const abd = createMantisAbdomen(m, 1.50, 0.28, m.secondary, m.armor, 'teardrop');
      abd.position.set(0, 1.26, -0.22);
      abd.rotation.x = -2.35;
      body.add(abd);
      rig.corePulseMeshes.push(abd.userData.tip);

      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, 0.96, 0.50, false);
        arm.position.set(s * 0.40, 1.82, 0);
        body.add(arm);
        mountSonicRing(arm, rig, [s * 0.06, -0.78, 0.06], [0.30, 0, s * 0.25], 0.19, 0.012, m.core, m.secondary, s * 1.8, 2);
        rig.arms.push({ mesh: arm, side: s });

        mountIridescentWing(body, rig, s, [0.18, 1.82, -0.24], 1.18, 0.46, 0.52, wingMat, m.gold, 7.0, 0.34);
        mountIridescentWing(body, rig, s, [0.16, 1.58, -0.26], 0.86, 0.34, -0.14, wingMat, m.gold, 7.0, 0.40);
      });
    }

    function buildDocBotAdultB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeMedWingMat(m);
      const cloakMat = docGlass(m, 0xe0f2fe, 0x38bdf8, 0.40, 0.40);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.70, 0.66, false);
        leg.position.set(s * 0.24, 1.70, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.26, 0.12, -0.24, 0.30),
        m.armor
      );
      pelvis.position.set(0, 1.72, 0.02);
      body.add(pelvis);

      addPetalSkirt(body, 1.76, 0.28, 8, 0.60, 0.14, m.secondary, m.armor, 0.30, 0);

      const chest = createSculptedChestGroup(m, 0.80, 1.0, false);
      chest.position.set(0, 1.82, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.032, 8, 22), m.secondary);
      waist.rotation.x = Math.PI / 2; waist.position.set(0, 1.86, 0);
      body.add(waist);

      const emblem = new THREE.Mesh(makePlusGeo(0.24, 0.06), m.core);
      emblem.position.set(0, 2.38, 0.38);
      body.add(emblem);
      rig.corePulseMeshes.push(emblem);

      const head = createMantisHeadB(m, 1.0, 'adult');
      head.position.set(0, 3.10, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Translucent flowing cloak
      const cloak = new THREE.Mesh(makeCurvedCloak(0.9, 1.6, 2.2, 0.30), cloakMat);
      cloak.position.set(0, 1.90, -0.34);
      body.add(cloak);

      // Long teardrop abdomen
      const abd = createMantisAbdomen(m, 2.0, 0.32, m.secondary, m.armor, 'teardrop');
      abd.position.set(0, 1.74, -0.28);
      abd.rotation.x = -2.45;
      body.add(abd);
      rig.corePulseMeshes.push(abd.userData.tip);

      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, 1.50, 0.58, false);
        arm.position.set(s * 0.62, 2.72, 0);
        body.add(arm);
        addSoftManipulator(arm, s, -1.40, m.gold, m.core, 0.95);
        mountSonicRing(arm, rig, [s * 0.06, -1.30, 0.06], [0.35, 0, s * 0.25], 0.24, 0.014, m.core, m.secondary, s * 1.8, 2);
        mountSonicRing(arm, rig, [s * 0.06, -0.80, 0.06], [-0.30, 0, s * -0.20], 0.28, 0.012, m.core, m.secondary, s * -1.4, 2);
        rig.arms.push({ mesh: arm, side: s });

        mountIridescentWing(body, rig, s, [0.34, 2.72, -0.40], 1.95, 0.62, 0.54, wingMat, m.gold, 5.2, 0.32);
        mountIridescentWing(body, rig, s, [0.30, 2.40, -0.42], 1.45, 0.46, -0.16, wingMat, m.gold, 5.2, 0.38);
      });
    }

    function buildDocBotElderB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeMedWingMat(m, true);
      const cloakMat = docGlass(m, 0xe0f2fe, 0x22d3ee, 0.46, 0.38);
      const cloakGold = docGlass(m, 0xfde68a, 0xf59e0b, 0.40, 0.30);

      addElderCoreLightAura(rig, m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, 1.74, 0.70, false);
        leg.position.set(s * 0.25, 1.74, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(0.28, 0.12, -0.26, 0.32),
        m.armor
      );
      pelvis.position.set(0, 1.76, 0.02);
      body.add(pelvis);

      // Gown: solid inner petals + translucent outer petals
      addPetalSkirt(body, 1.80, 0.30, 8, 0.72, 0.15, m.armor, m.gold, 0.30, 0);
      addPetalSkirt(body, 1.78, 0.37, 8, 0.90, 0.18, cloakMat, cloakGold, 0.42, 0.5);

      const chest = createSculptedChestGroup(m, 0.84, 1.04, false);
      chest.position.set(0, 1.86, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.034, 8, 22), m.gold);
      waist.rotation.x = Math.PI / 2; waist.position.set(0, 1.90, 0);
      body.add(waist);

      // Warm core cross with a golden ring
      const core = new THREE.Mesh(makePlusGeo(0.28, 0.07), m.core);
      core.position.set(0, 2.46, 0.40);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.028, 8, 28), m.gold);
      r1.position.set(0, 2.46, 0.38);
      body.add(core, r1);
      rig.corePulseMeshes.push(core);
      rig.spinners.push({ mesh: r1, dir: 0.7, zSpin: true });

      const head = createMantisHeadB(m, 1.08, 'elder');
      head.position.set(0, 3.24, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      const cloak = new THREE.Mesh(makeCurvedCloak(1.0, 1.85, 2.45, 0.34), cloakMat);
      cloak.position.set(0, 1.94, -0.38);
      body.add(cloak);

      const abd = createMantisAbdomen(m, 2.1, 0.33, m.gold, m.armor, 'teardrop');
      abd.position.set(0, 1.78, -0.30);
      abd.rotation.x = -2.45;
      body.add(abd);
      rig.corePulseMeshes.push(abd.userData.tip);

      let leftArm = null;
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, 1.54, 0.60, false);
        arm.position.set(s * 0.66, 2.78, 0);
        body.add(arm);
        addSoftManipulator(arm, s, -1.44, m.gold, m.core, 0.95);
        mountSonicRing(arm, rig, [s * 0.06, -1.32, 0.06], [0.35, 0, s * 0.25], 0.25, 0.014, m.gold, m.core, s * 1.6, 2);
        mountSonicRing(arm, rig, [s * 0.06, -0.82, 0.06], [-0.30, 0, s * -0.20], 0.29, 0.012, m.core, m.gold, s * -1.3, 2);
        rig.arms.push({ mesh: arm, side: s });
        if (s < 0) leftArm = arm;

        // Fine crystal wings: 3 pairs
        mountIridescentWing(body, rig, s, [0.36, 3.04, -0.42], 2.10, 0.66, 0.58, wingMat, m.gold, 4.2, 0.30);
        mountIridescentWing(body, rig, s, [0.40, 2.62, -0.44], 1.90, 0.60, 0.16, wingMat, m.gold, 4.2, 0.36);
        mountIridescentWing(body, rig, s, [0.34, 2.20, -0.46], 1.55, 0.50, -0.26, wingMat, m.warmWhite, 4.2, 0.42);
      });

      // Canon key accessory: floating holographic health notebook near the left hand
      if (leftArm) {
        const book = createHoloHealthBook(m, 1.25);
        book.position.set(-1.30, 1.84, 0.66);
        book.rotation.y = 0.42;
        body.add(book);
        rig.floaters.push({ mesh: book, baseY: 1.84, amp: 0.10, speed: 2.2 });
        rig.corePulseMeshes.push(book.userData.plus);
      }
    }

    // =========================================================================
    // PATCH A4 (PART 4/9): GEARBOX OPSI A & B, SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Carpenter Ant Robot. A = Heavy Industrial Forge (male / bull), B = Sleek Precision Scout (female / worker)
    // Child-safe: toy helmet, soft rounded clamps with pads, toy crane with a foam block, no flames, no sharp tips.
    // =========================================================================

    // Beveled cog (square teeth) with a centre hole, lying in the XY plane
    function makeGearGeo(rOut, rIn, teeth, depth) {
      const s = new THREE.Shape();
      const n = teeth * 4;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const r = (i % 4 === 1 || i % 4 === 2) ? rOut : rIn;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
      }
      s.closePath();
      const hole = new THREE.Path();
      hole.absarc(0, 0, rIn * 0.42, 0, Math.PI * 2, true);
      s.holes.push(hole);
      return makeBeveledExtrude(s, depth, rOut * 0.03, rOut * 0.03, 6);
    }

    // Deeper, warmer copper for Gearbox Elder parts (shared warmCopper washes to beige under ACES)
    function gearCopper(m) {
      if (isSilhouette) return m.warmCopper;
      const c = m.warmCopper.clone();
      c.color.setHex(0xb8622a);
      c.emissive.setHex(0x9a3412);
      c.emissiveIntensity = 0.32;
      c.metalness = 0.66;
      c.roughness = 0.28;
      return c;
    }

    // Symbolic soft drill: rounded tip with a helical ridge. Hangs down from the origin (spin about its y axis)
    function createSoftDrill(len, rad, mat, ridgeMat) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(makeLatheProfile([[0.001, -len], [rad * 0.30, -len * 0.92], [rad * 0.62, -len * 0.55], [rad, 0]], 16), mat));
      const tip = new THREE.Mesh(new THREE.SphereGeometry(rad * 0.22, 10, 8), ridgeMat);
      tip.position.y = -len;
      g.add(tip);
      const pts = [];
      for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const a = t * Math.PI * 2 * 3.2;
        const r = rad * (1 - 0.9 * t) * 1.04;
        pts.push([Math.cos(a) * r, -t * len * 0.94, Math.sin(a) * r]);
      }
      g.add(new THREE.Mesh(makeCurvedHorn(pts, rad * 0.12, rad * 0.06, 40, 6), ridgeMat));
      return g;
    }

    // Toy hard-hat: dome with brim ring, three ribs and a small lamp on top
    function createToyHelmet(r, domeMat, ribMat, lampMat) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), domeMat));
      const brim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.985, r * 0.055, 8, 30), ribMat);
      brim.rotation.x = Math.PI / 2;
      brim.position.y = -r * 0.187;
      g.add(brim);
      [0, 0.62, -0.62].forEach((yaw) => {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(r * 1.004, r * 0.028, 6, 24, Math.PI), ribMat);
        rib.rotation.y = Math.PI / 2 + yaw;
        g.add(rib);
      });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(r * 0.12, 10, 8), lampMat);
      lamp.position.set(0, r * 1.01, r * 0.10);
      g.add(lamp);
      g.userData.lamp = lamp;
      return g;
    }

    // Short soft mandible tusks with round tips
    function addMandibles(parent, sc, mat, tipMat, y = -0.20, z = 0.26) {
      [-1, 1].forEach((s) => {
        const pts = [
          [s * 0.10 * sc, y * sc, z * sc],
          [s * 0.20 * sc, (y - 0.07) * sc, (z + 0.10) * sc],
          [s * 0.12 * sc, (y - 0.12) * sc, (z + 0.22) * sc]
        ];
        parent.add(new THREE.Mesh(makeCurvedHorn(pts, 0.045 * sc, 0.024 * sc, 10, 6), mat));
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03 * sc, 8, 8), tipMat);
        tip.position.set(pts[2][0], pts[2][1], pts[2][2]);
        parent.add(tip);
      });
    }

    // Ant antennae with an elbow and a glowing bulb tip. Returns the bulbs
    function addAntAntennae(parent, sc, mat, bulbMat, base = [0.12, 0.26, 0.10], k = 1) {
      const bulbs = [];
      [-1, 1].forEach((s) => {
        const pts = [
          [s * base[0] * sc, base[1] * sc, base[2] * sc],
          [s * (base[0] + 0.10) * sc, (base[1] + 0.34 * k) * sc, (base[2] + 0.12) * sc],
          [s * (base[0] + 0.02) * sc, (base[1] + 0.54 * k) * sc, (base[2] + 0.42) * sc]
        ];
        parent.add(new THREE.Mesh(makeCurvedHorn(pts, 0.024 * sc, 0.012 * sc, 14, 6), mat));
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034 * sc, 8, 8), bulbMat);
        bulb.position.set(pts[2][0], pts[2][1], pts[2][2]);
        parent.add(bulb);
        bulbs.push(bulb);
      });
      return bulbs;
    }

    // Generic jointed leg as a tapered tube with knee joint and a round foot pad
    function addJointedLeg(parent, m, hip, knee, foot, r0, r1, tubeMat, padMat) {
      const body = ihHipGroup(parent, hip);
      const mid = [
        (knee[0] + foot[0]) * 0.5 + (foot[0] - knee[0]) * 0.20,
        (knee[1] + foot[1]) * 0.5,
        (knee[2] + foot[2]) * 0.5
      ];
      body.add(new THREE.Mesh(makeCurvedHorn([hip, knee, mid, foot], r0, r1, 18, 8), tubeMat));
      const kn = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.3, 10, 8), m.joint);
      kn.position.set(knee[0], knee[1], knee[2]);
      const pad = new THREE.Mesh(new THREE.SphereGeometry(r0 * 1.6, 10, 8), padMat);
      pad.scale.set(1.0, 0.45, 1.4);
      pad.position.set(foot[0], foot[1] + 0.02, foot[2] + 0.03);
      body.add(kn, pad);
    }

    // Soft hydraulic clamp: piston with two rounded fingers and foam pads. Hangs down from the wrist origin
    function createSoftClamp(m, mat, padMat, k = 1) {
      const g = new THREE.Group();
      const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * k, 0.14 * k, 0.34 * k, 14), mat);
      piston.position.y = -0.17 * k;
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.13 * k, 0.028 * k, 8, 16), m.gold);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = -0.34 * k;
      g.add(piston, collar);
      [-1, 1].forEach((f) => {
        const pts = [
          [f * 0.08 * k, -0.34 * k, 0],
          [f * 0.20 * k, -0.52 * k, 0.02 * k],
          [f * 0.19 * k, -0.72 * k, 0.04 * k],
          [f * 0.05 * k, -0.84 * k, 0.05 * k]
        ];
        g.add(new THREE.Mesh(makeCurvedHorn(pts, 0.075 * k, 0.05 * k, 14, 8), mat));
        const pad = new THREE.Mesh(new THREE.SphereGeometry(0.058 * k, 10, 8), padMat);
        pad.position.set(pts[3][0], pts[3][1], pts[3][2]);
        g.add(pad);
      });
      return g;
    }

    // Toy crane: mast, curved boom, short counter-jib, cable, round hook and a foam toy block
    function createToyCrane(m, k = 1) {
      const g = new THREE.Group();
      const block = docSolid(m, 0x38bdf8);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * k, 0.08 * k, 1.0 * k, 10), m.joint);
      mast.position.y = 0.5 * k;
      const boom = new THREE.Mesh(
        makeCurvedHorn([[0, 1.0 * k, 0], [0, 1.36 * k, 0.55 * k], [0, 1.44 * k, 1.05 * k]], 0.06 * k, 0.04 * k, 16, 8),
        m.secondary
      );
      const jib = new THREE.Mesh(
        makeCurvedHorn([[0, 1.0 * k, 0], [0, 1.10 * k, -0.30 * k], [0, 1.08 * k, -0.52 * k]], 0.05 * k, 0.04 * k, 10, 6),
        m.secondary
      );
      const counter = new THREE.Mesh(new THREE.BoxGeometry(0.16 * k, 0.16 * k, 0.16 * k), m.joint);
      counter.position.set(0, 1.04 * k, -0.52 * k);
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.011 * k, 0.011 * k, 0.5 * k, 6), m.joint);
      cable.position.set(0, 1.19 * k, 1.05 * k);
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.07 * k, 0.017 * k, 8, 14, Math.PI * 1.35), m.gold);
      hook.position.set(0, 0.89 * k, 1.05 * k);
      hook.rotation.z = Math.PI * 0.82;
      const toy = new THREE.Mesh(new THREE.BoxGeometry(0.18 * k, 0.18 * k, 0.18 * k), block);
      toy.position.set(0, 0.78 * k, 1.05 * k);
      g.add(mast, boom, jib, counter, cable, hook, toy);
      return g;
    }

    // Floating holographic building map (canon Elder accessory)
    function createHoloBlueprint(m, scale, fillColor, fillEmissive) {
      const g = new THREE.Group();
      const fill = docGlass(m, fillColor, fillEmissive, 0.55, 0.30);
      const baseG = new THREE.BoxGeometry(0.96 * scale, 0.03 * scale, 0.70 * scale);
      g.add(new THREE.Mesh(baseG, fill));
      const grid = new THREE.Mesh(new THREE.PlaneGeometry(0.96 * scale, 0.70 * scale, 6, 4), m.holo);
      grid.rotation.x = -Math.PI / 2;
      grid.position.y = 0.02 * scale;
      g.add(grid);
      [[-0.28, 0.16, 0.42, 0.16], [-0.02, 0.20, 0.66, 0.20], [0.26, 0.16, 0.34, 0.16], [0.12, 0.12, 0.22, 0.12]].forEach((t, i) => {
        const bg = new THREE.BoxGeometry(t[1] * scale, t[2] * scale, t[3] * scale);
        const fillBox = new THREE.Mesh(bg, fill);
        const wire = new THREE.Mesh(bg, m.holo);
        const z = i === 3 ? 0.18 : (i === 2 ? -0.10 : 0.0);
        [fillBox, wire].forEach((b) => { b.position.set(t[0] * scale, (0.015 + t[2] * 0.5) * scale, z * scale); g.add(b); });
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58 * scale, 0.012 * scale, 6, 36), m.gold);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -0.02 * scale;
      g.add(ring);
      return g;
    }

    // Heroic ant-mecha head A: cranium, dark visor, toy helmet, soft tusks, stubby antennae

    // Sleek ant head B: slender cranium, big glowing side lenses, dark face plate, elbowed antennae

    // =========================================================================
    // GEARBOX OPSI A: HEAVY INDUSTRIAL FORGE
    // =========================================================================
    // Percobaan bagian siap cetak: setiap bagian di bawah ini adalah cangkang tertutup tanpa lubang,
    // dengan sambungan sungguhan: paha, engsel lutut, betis, pergelangan, telapak.
    // Ruas lurus dari A ke B. S: [t 0..1, lebar, tebalDepan, tebalBelakang, geserZ]
    function ihBone(S, A, B, seg = 14, rows = 10) {
      const a = new THREE.Vector3(A[0], A[1], A[2]), d = new THREE.Vector3(B[0], B[1], B[2]).sub(a), len = d.length();
      const g = ihLoft(S.map((r) => [r[0] * len, r[1], r[2] === undefined ? r[1] : r[2], r[3] === undefined ? (r[2] === undefined ? r[1] : r[2]) : r[3], r[4] || 0]), seg, rows);
      g.applyMatrix4(new THREE.Matrix4().compose(a, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)));
      return g;
    }
    // Rebahkan loft: sumbu tegak menjadi arah depan (+z), sisi belakang menjadi sisi atas
    const ihLay = (g) => { g.rotateX(Math.PI / 2); return g; };

    const ihFlat = (g) => { const f = g.toNonIndexed(); f.computeVertexNormals(); return f; };
    // Lensa bulat menghadap depan
    const ihLens = (r, d) => { const g = ihDisc(r, d, 18); g.rotateY(-Math.PI / 2); return g; };

    // Sepasang kaki: pangkal, paha berotot, engsel lutut berbaut, betis berpelindung, telapak karet
    // q: [pangkal x y z, lutut x y z, pergelangan x z], k: ketebalan
    function ihJointLegs(body, q, k, shell, foot, fr) {
      [1, -1].forEach((s) => {
        const hip = [s * q[0], q[1], q[2]], knee = [s * q[3], q[4], q[5]], ank = [s * q[6], 0.115 * k, q[7]], leg = ihBin();
        const out = new THREE.Vector3(knee[0] - hip[0], 0, knee[2] - hip[2]).normalize(), ax = new THREE.Vector3(-out.z, 0, out.x);
        const at = (o, d) => [o[0] + ax.x * d * k, o[1], o[2] + ax.z * d * k], mix = (A, B, t) => A.map((v, i) => v + (B[i] - v) * t);
        const K = (S) => S.map((e) => e.map((v, i) => (i ? v * k : v))), Y = (S) => S.map((e) => e.map((v) => v * k));
        leg.add(ihBall(0.092 * k, 12, 8), fr, hip);
        leg.add(ihBone(K([[0, 0.052], [0.22, 0.078, 0.084], [0.55, 0.082, 0.092], [0.86, 0.058, 0.064], [1, 0.046, 0.050]]), mix(hip, knee, 0.10), knee, 12, 6), shell);
        leg.add(ihBone(K([[0, 0.066], [0.10, 0.074], [0.90, 0.074], [1, 0.066]]), at(knee, -0.066), at(knee, 0.066), 14, 3), fr);
        [1, -1].forEach((e) => leg.add(ihBone(K([[0, 0.046], [0.7, 0.046], [1, 0.036]]), at(knee, e * 0.058), at(knee, e * 0.086), 6, 3), foot));
        leg.add(ihBone(K([[0, 0.046], [0.25, 0.058], [0.6, 0.046], [1, 0.036]]), knee, ank, 10, 5), fr);
        leg.add(ihBone(K([[0, 0.050], [0.10, 0.074, 0.078], [0.45, 0.076, 0.082], [0.88, 0.054, 0.058], [1, 0.044]]), mix(knee, ank, 0.16), mix(knee, ank, 0.80), 12, 6), shell);
        leg.add(ihBall(0.050 * k, 10, 6), fr, ank);
        const yaw = Math.atan2(out.x, out.z) * 0.45, ps = [ank[0], 0, ank[2] + 0.02 * k];
        leg.add(ihLoft(Y([[0.000, 0.088, 0.122, 0.080], [0.024, 0.098, 0.134, 0.088], [0.040, 0.094, 0.128, 0.084]]), 16, 2), fr, ps, [0, yaw, 0]);
        leg.add(ihLoft(Y([[0.036, 0.086, 0.118, 0.078], [0.070, 0.084, 0.108, 0.076], [0.112, 0.060, 0.062, 0.060], [0.132, 0.040, 0.040, 0.040]]), 16, 5), foot, ps, [0, yaw, 0]);
        leg.into(ihHipGroup(body, hip));
      });
    }

    // Lengan bayi: bola bahu bertutup, engsel siku, sarung tangan tiga jari dan jempol. Titik asal = bahu
    function ihArmKit(rig, body, pos, k, shell, glove, fr) {
      return [1, -1].map((s) => {
        const arm = new THREE.Group(), b = ihBin(), K = (S) => S.map((e) => e.map((v, i) => (i ? v * k : v))), P = (x, y, z) => [s * x * k, y * k, z * k];
        arm.position.set(s * pos[0], pos[1], pos[2]);
        const el = P(0.10, -0.20, 0.01), wr = P(0.085, -0.375, 0.115);
        b.add(ihBall(0.105 * k, 14, 10), fr);
        b.add(ihBone(K([[0, 0.045], [0.30, 0.125, 0.135], [0.75, 0.140, 0.150], [1, 0.110, 0.120]]), P(0.015, 0.140, 0), P(0.06, -0.075, 0), 16, 7), shell);
        b.add(ihBone(K([[0, 0.064], [1, 0.058]]), P(0.04, -0.05, 0), el, 12, 2), fr);
        b.add(ihBone(K([[0, 0.060], [0.12, 0.068], [0.88, 0.068], [1, 0.060]]), P(0.035, -0.20, 0.01), P(0.165, -0.20, 0.01), 14, 3), fr);
        b.add(ihBone(K([[0, 0.066], [0.25, 0.092, 0.096], [0.80, 0.100, 0.104], [1, 0.082]]), [el[0], el[1] - 0.03 * k, el[2] + 0.02 * k], wr, 14, 6), shell);
        b.add(ihBone(K([[0, 0.060], [1, 0.054]]), wr, P(0.082, -0.425, 0.145), 12, 2), fr);
        b.add(ihBone(K([[0, 0.052, 0.060], [0.35, 0.078, 0.092], [0.80, 0.074, 0.090], [1, 0.050, 0.070]]), P(0.082, -0.405, 0.135), P(0.074, -0.530, 0.200), 14, 6), glove);
        [-0.052, 0, 0.052].forEach((z) => b.add(ihBone(K([[0, 0.030], [0.55, 0.033], [0.90, 0.024], [1, 0.010]]), P(0.074, -0.505, 0.200 + z), P(0.050, -0.625, 0.235 + z * 1.15), 10, 5), glove));
        b.add(ihBone(K([[0, 0.028], [0.6, 0.032], [0.92, 0.022], [1, 0.010]]), P(0.050, -0.450, 0.215), P(0.012, -0.520, 0.285), 10, 5), glove);
        b.into(arm); body.add(arm); rig.arms.push({ mesh: arm, side: s });
        return arm;
      });
    }

    // Kaki pendek bersepatu: pinggul bola, betis, sepatu dengan sol dan pelindung jari
    function ihBootLegs(body, x, y, z, k, shell, boot, fr) {
      [1, -1].forEach((s) => {
        const leg = new THREE.Group(), b = ihBin(), dy = -y, Y = (S) => S.map((e) => e.map((v) => v * k)), at = [s * 0.02, dy, 0.03 * k], ry = [0, s * 0.16, 0];
        leg.name = 'IH_LEG'; leg.position.set(s * x, y, z);
        b.add(ihBall(0.115 * k, 14, 10), fr);
        b.add(ihBone([[0, 0.100 * k], [0.4, 0.148 * k, 0.155 * k], [0.85, 0.128 * k, 0.138 * k], [1, 0.100 * k]], [0, 0.02, 0], [s * 0.015, dy + 0.125 * k, 0.01], 16, 6), shell);
        b.add(ihLoft(Y([[0.000, 0.135, 0.215, 0.135], [0.030, 0.148, 0.232, 0.145], [0.052, 0.142, 0.224, 0.140]]), 18, 2), fr, at, ry);
        b.add(ihLoft(Y([[0.046, 0.132, 0.208, 0.130], [0.100, 0.130, 0.195, 0.128], [0.150, 0.115, 0.135, 0.115], [0.190, 0.098, 0.100, 0.098]]), 18, 6), boot, at, ry);
        const cap = Y([[0.046, 0.132, 0.208, 0.130], [0.100, 0.130, 0.195, 0.128], [0.150, 0.115, 0.135, 0.115]]);
        b.add(ihPlate(cap, { a: [-0.95, 0.95], u: [0.05, 1.45], t: 0.020 * k, n: 8, k: 3, back: true }), shell, at, ry);
        b.into(leg); body.add(leg);
      });
    }

    // Kepala bayi dari profil S: cangkang, bingkai, kaca, wajah. u: tinggi bawah dan atas kaca
    function ihBabyHead(m, h, head, S, o = {}) {
      const u = o.u || [1.15, 4.20], w = o.w || 1.03, pad = 0.13;
      h.add(ihLoft(S, 26, 14), o.shell || m.armor);
      h.add(ihPlate(S, { a: [-w - 0.10, w + 0.10], u: [u[0] - pad, u[1] + pad], t: 0.026, n: 14, k: 6, round: 0.14, back: true }), o.rim || m.trim || m.secondary);
      head.add(new THREE.Mesh(ihPlate(S, { a: [-w, w], u, t: 0.022, lift: 0.026, n: 18, k: 8, round: 0.14, back: true }), m.visor));
      const f = ihPoint(S, u[0] + (u[1] - u[0]) * 0.5, 0, 0.050);
      addExpressionFace(head, f[1] + (o.dy || 0), f[2], o.face || 1.04, o.eye || m);
      head.userData.wajah = { grup: head.children[head.children.length - 1], kaca: m.visor, di: [f[1] + (o.dy || 0), f[2], o.face || 1.04] };
    }

    // Perut beruas mengarah ke belakang. belt: [u0, u1, bahan]; perut bawah diberi pelat bahan under
    function ihTail(G, belts, fr, under, o = {}) {
      const g = new THREE.Group(), b = ihBin();
      b.add(ihLoft(G, 18, o.rows || 12), fr);
      belts.forEach((q, i) => {
        const bow = (c) => (o.bow === undefined ? 0.14 : o.bow) * Math.pow(Math.abs(c * 2 - 1), 2);
        b.add(ihPlate(G, { a: [-1.95, 1.95], u: [(c) => q[0] - bow(c), (c) => q[1] - bow(c)], t: (o.t || 0.045), n: 12, k: 3, back: true }), q[2]);
        if (under) b.add(ihPlate(G, { a: [Math.PI - 0.98, Math.PI + 0.98], u: [q[0] + 0.04, q[1] - 0.04], t: (o.t || 0.045) * 0.6, n: 6, k: 2, back: true }), under);
      });
      b.into(g);
      return g;
    }
    // Antena beruas dengan engsel; mengembalikan ujungnya
    function ihAntenna(h, p0, p1, p2, shell, fr, k = 1) {
      h.add(ihBall(0.050 * k, 10, 7), fr, p0);
      h.add(ihBone([[0, 0.030 * k], [0.15, 0.033 * k], [0.8, 0.024 * k], [1, 0.028 * k]], p0, p1, 10, 4), shell);
      h.add(ihBall(0.036 * k, 10, 7), fr, p1);
      h.add(ihBone([[0, 0.021 * k], [1, 0.018 * k]], p1, p2, 10, 2), fr);
    }

    // Kaki melayang bayi terbang: pinggul, paha, lutut berporos, betis, sepatu kecil. q: [x, y, z, lebar, panjang]
    function ihHoverLegs(body, q, k, shell, boot, fr) {
      [1, -1].forEach((s) => {
        const hip = [s * q[0], q[1], q[2]], kn = [s * (q[0] + q[3]), q[1] - q[4] * 0.42, q[2] + 0.10 * k], an = [s * (q[0] + q[3] * 0.85), q[1] - q[4], q[2] - 0.02], l = ihBin();
        const K = (S) => S.map((e) => e.map((v, i) => (i ? v * k : v)));
        l.add(ihBall(0.078 * k, 12, 8), fr, hip);
        l.add(ihBone(K([[0, 0.050], [0.3, 0.076, 0.082], [0.75, 0.070, 0.076], [1, 0.048]]), hip, kn, 12, 6), shell);
        l.add(ihBone(K([[0, 0.050], [0.12, 0.057], [0.88, 0.057], [1, 0.050]]), [kn[0] - 0.052 * k, kn[1], kn[2]], [kn[0] + 0.052 * k, kn[1], kn[2]], 12, 3), fr);
        l.add(ihBone(K([[0, 0.040], [0.25, 0.060, 0.064], [0.8, 0.052, 0.056], [1, 0.040]]), kn, an, 12, 6), shell);
        l.add(ihBone(K([[0, 0.040, 0.044], [0.25, 0.072, 0.064], [0.70, 0.080, 0.066], [0.94, 0.050, 0.044], [1, 0.022, 0.020]]), [an[0], an[1] + 0.02, an[2] - 0.045 * k], [an[0] + s * 0.012, an[1] - 0.045 * k, an[2] + 0.165 * k], 14, 7), boot);
        l.into(ihHipGroup(body, hip));
      });
    }
    // Tempelan bulat di permukaan loft: totol, pipi, kancing
    const ihDot = (S, u, a, du, da, t = 0.03) => ihPlate(S, { a: [a - da, a + da], u: [u - du, u + du], t, n: 6, k: 6, round: 0.42, back: true });

    function buildGearboxBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), cop = m.secondary, arm = m.armor, tr = m.trim || m.armor, UP = Math.PI;
      const eyeM = isSilhouette ? m : { visor: m.visor, warmWhite: m.warmWhite, core: new THREE.MeshStandardMaterial({ color: 0x2dd4bf, emissive: 0x14b8a6, emissiveIntensity: 1.1, roughness: 0.14 }) };
      const b = ihBin(), wrap = (a0, a1) => [UP - a0, UP + (a1 === undefined ? a0 : a1)];

      // Dada semut: rangka gelap dan tiga pelat punggung yang makin rendah ke belakang
      const T = [[-0.22, 0.09, 0.08, 0.08], [-0.13, 0.17, 0.15, 0.13], [0.00, 0.23, 0.20, 0.21], [0.09, 0.22, 0.21, 0.20], [0.22, 0.30, 0.24, 0.30], [0.34, 0.27, 0.23, 0.28], [0.44, 0.15, 0.15, 0.15]];
      const Ty = 0.70;
      b.add(ihLay(ihLoft(T, 16, 10)), fr, [0, Ty, 0]);
      b.add(ihLay(ihPlate(T, { a: wrap(1.55), u: [(c) => 3.35 + 0.35 * Math.pow(Math.abs(c * 2 - 1), 2), 5.35], t: 0.050, n: 12, k: 4, back: true, round: 0.05 })), arm, [0, Ty, 0]);
      b.add(ihLay(ihPlate(T, { a: wrap(1.35), u: [(c) => 1.95 + 0.25 * Math.pow(Math.abs(c * 2 - 1), 2), (c) => 3.12 + 0.35 * Math.pow(Math.abs(c * 2 - 1), 2)], t: 0.044, n: 10, k: 3, back: true })), cop, [0, Ty, 0]);
      b.add(ihLay(ihPlate(T, { a: wrap(1.30), u: [0.75, (c) => 1.72 + 0.25 * Math.pow(Math.abs(c * 2 - 1), 2)], t: 0.040, n: 10, k: 3, back: true })), arm, [0, Ty, 0]);
      b.add(ihLay(ihPlate(T, { a: [-0.85, 0.85], u: [2.9, 5.2], t: 0.030, n: 10, k: 4, back: true, round: 0.10 })), tr, [0, Ty, 0]);

      // Pinggang ramping dengan satu sisik tegak, ciri khas semut
      b.add(ihBone([[0, 0.085], [0.35, 0.060], [0.7, 0.070], [1, 0.110]], [0, 0.69, -0.18], [0, 0.72, -0.42], 12, 6), fr);
      b.add(ihBone([[0, 0.085, 0.060], [0.45, 0.105, 0.050], [0.82, 0.078, 0.034], [1, 0.030, 0.014]], [0, 0.68, -0.285], [0, 0.90, -0.325], 14, 8), cop);

      // Perut bentuk tetes: bahu lebar di depan, runcing tumpul di belakang, empat pelat bertumpuk
      const G = [[0, 0.085, 0.085, 0.085], [0.07, 0.235, 0.20, 0.22], [0.21, 0.365, 0.30, 0.34], [0.38, 0.385, 0.32, 0.36], [0.55, 0.325, 0.27, 0.31], [0.71, 0.215, 0.18, 0.21], [0.83, 0.105, 0.09, 0.105], [0.875, 0.045, 0.04, 0.045]];
      const gas = new THREE.Group(), gb = ihBin();
      gas.position.set(0, 0.72, -0.36); gas.rotation.x = -1.42;
      gb.add(ihLoft(G, 20, 12), fr);
      const belt = [[0.62, 1.95], [2.06, 3.22], [3.33, 4.42], [4.53, 5.70]];
      belt.forEach((u, i) => {
        const bow = (c) => 0.16 * Math.pow(Math.abs(c * 2 - 1), 2);
        // rotasi perut membuat sisi depan loft (+z) menghadap ke atas
        gb.add(ihPlate(G, { a: [-1.95, 1.95], u: [(c) => u[0] - bow(c), (c) => u[1] - bow(c)], t: 0.052 - i * 0.005, n: 16, k: 3, back: true }), i === 1 ? cop : arm);
        gb.add(ihPlate(G, { a: [UP - 0.98, UP + 0.98], u: [u[0] + 0.04, u[1] - 0.04], t: 0.030, n: 7, k: 2, back: true }), tr);
      });
      gb.into(gas);
      const lens = new THREE.Mesh(ihLoft([[0.83, 0.105, 0.105, 0.105], [0.875, 0.100, 0.100, 0.100], [0.915, 0.070, 0.070, 0.070], [0.932, 0.020, 0.020, 0.020]], 18, 8), m.core);
      gas.add(lens); body.add(gas);
      rig.corePulseMeshes.push(lens);

      // Leher
      b.add(ihBone([[0, 0.15], [0.3, 0.125], [0.7, 0.125], [1, 0.16]], [0, 0.72, 0.36], [0, 0.90, 0.56], 16, 6), fr);
      b.into(body);

      // Kepala: tengkorak semut, lebar di atas dan mengecil ke rahang
      const head = new THREE.Group(); head.name = 'IH_HD';
      head.position.set(0, 1.03, 0.62);
      const h = ihBin();
      const H = [[-0.325, 0.150, 0.190, 0.140], [-0.255, 0.275, 0.325, 0.255], [-0.120, 0.395, 0.420, 0.370], [0.040, 0.475, 0.440, 0.440], [0.180, 0.480, 0.415, 0.455], [0.290, 0.400, 0.330, 0.385], [0.365, 0.235, 0.190, 0.230], [0.385, 0.060, 0.050, 0.060]].map((q) => [...q, 0, 0, 2.35]);
      h.add(ihLoft(H, 26, 14), arm);
      h.add(ihPlate(H, { a: [-1.13, 1.13], u: [1.02, 4.45], t: 0.026, n: 14, k: 6, round: 0.13, back: true }), tr);
      const visor = new THREE.Mesh(ihPlate(H, { a: [-1.03, 1.03], u: [1.18, 4.30], t: 0.022, lift: 0.016, n: 14, k: 6, round: 0.13, back: true }), m.visor);
      head.add(visor);
      addExpressionFace(head, -0.035, 0.478, 1.04, eyeM);
      // Helm: cangkang tersendiri dengan bibir depan, jambul, ventilasi, dan lampu berumah
      const K = [[0.120, 0.505, 0.470, 0.485], [0.215, 0.512, 0.462, 0.495], [0.345, 0.460, 0.410, 0.450], [0.465, 0.335, 0.295, 0.330], [0.535, 0.175, 0.155, 0.175], [0.552, 0.050, 0.045, 0.050]].map((q) => [...q, -0.012, 0, 2.3]);
      h.add(ihLoft(K, 26, 10), cop);
      h.add(ihPlate(K, { a: [-Math.PI, Math.PI], u: [-0.02, 0.42], t: 0.030, n: 26, k: 1, back: true }), tr);
      h.add(ihPlate(K, { a: [-1.02, 1.02], u: [0.02, (c) => 0.50 + 0.42 * Math.sin(Math.PI * c)], t: 0.072, n: 16, k: 3, back: true, round: 0.08 }), cop);
      [0, UP].forEach((a) => h.add(ihPlate(K, { a: [a - 0.20, a + 0.20], u: [a ? 0.55 : 1.25, 4.55], t: 0.030, n: 4, k: 7, back: true, sink: 0.6 }), cop));
      [1, -1].forEach((s) => {
        [0, 1, 2].forEach((i) => h.add(ihPlate(K, { a: [0.78 + i * 0.30, 0.94 + i * 0.30], u: [1.35, 2.75], t: 0.016, n: 2, k: 3, back: true, round: 0.2 }), fr, [0, 0, 0], [0, 0, 0], [s, 1, 1]));
        // Poros telinga: rumah, cincin, baut
        h.add(ihDisc(0.118, 0.060, 18), fr, [s * 0.455, 0.030, -0.045], [0, 0, 0], [s, 1, 1]);
        h.add(ihDisc(0.092, 0.050, 18), cop, [s * 0.500, 0.030, -0.045], [0, 0, 0], [s, 1, 1]);
        h.add(ihDisc(0.036, 0.024, 6), fr, [s * 0.542, 0.030, -0.045], [0, 0, 0], [s, 1, 1]);
        // Rahang: pangkal di engsel pipi, melengkung ke dalam, ujung bulat
        h.add(ihBall(0.062, 12, 8), fr, [s * 0.250, -0.215, 0.285]);
        h.add(ihBone([[0, 0.034, 0.060], [0.4, 0.040, 0.066], [1, 0.030, 0.048]], [s * 0.250, -0.225, 0.285], [s * 0.262, -0.315, 0.430], 12, 5), cop);
        h.add(ihBone([[0, 0.030, 0.046], [0.5, 0.026, 0.038], [0.88, 0.019, 0.026], [1, 0.008, 0.012]], [s * 0.264, -0.308, 0.418], [s * 0.150, -0.372, 0.512], 12, 6), cop);
        // Antena bersiku: ruas pangkal, engsel, ruas ujung, gada cahaya
        const p0 = [s * 0.185, 0.440, 0.170], p1 = [s * 0.300, 0.725, 0.215], p2 = [s * 0.285, 0.830, 0.500];
        h.add(ihBall(0.054, 10, 7), fr, p0);
        h.add(ihBone([[0, 0.030], [0.15, 0.034], [0.8, 0.026], [1, 0.030]], p0, p1, 10, 4), cop);
        h.add(ihBall(0.042, 10, 7), fr, p1);
        h.add(ihBone([[0, 0.024], [0.5, 0.020], [1, 0.024]], p1, p2, 10, 2), fr);
        const tip = new THREE.Mesh(ihBone([[0, 0.022], [0.25, 0.044], [0.7, 0.050], [0.94, 0.030], [1, 0.010]], [s * 0.2855, 0.826, 0.485], [s * 0.270, 0.805, 0.655], 12, 7), m.core);
        head.add(tip); rig.corePulseMeshes.push(tip);
      });
      // Lampu kerja
      h.add(ihDisc(0.090, 0.080, 22), fr, [0, 0.335, 0.360], [0, -Math.PI / 2, 0.28]);
      const lamp = new THREE.Mesh(ihDisc(0.066, 0.050, 20), m.core);
      lamp.position.set(0, 0.347, 0.415); lamp.rotation.y = -Math.PI / 2; head.add(lamp);
      rig.corePulseMeshes.push(lamp);
      h.into(head); body.add(head);

      [[0.20, 0.60, 0.30, 0.50, 0.66, 0.46, 0.60, 0.62], [0.21, 0.60, 0.08, 0.58, 0.68, 0.06, 0.74, 0.05], [0.18, 0.61, -0.10, 0.52, 0.70, -0.34, 0.68, -0.56]].forEach((q) => ihJointLegs(body, q, 1, cop, arm, fr));
    }

    // Shared body for Opsi A Teen / Adult / Elder (heavy forge mecha with ant heritage)
    function buildGearboxMechaA(m, rig, tier) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isElder = tier === 'elder', isAdult = tier === 'adult';
      const cop = isElder ? gearCopper(m) : m.warmCopper;
      const P = {
        teen: { legLen: 1.22, legT: 0.76, legX: 0.24, legY: 1.22, pelW: 0.24, chY: 1.28, chW: 0.74, chH: 0.80, headS: 0.88, armLen: 1.02, armT: 0.74, armX: 0.54, hS: 1.0 },
        adult: { legLen: 1.62, legT: 1.10, legX: 0.36, legY: 1.62, pelW: 0.40, chY: 1.76, chW: 1.12, chH: 1.08, headS: 1.08, armLen: 1.52, armT: 1.18, armX: 0.96, hS: 1.0 },
        elder: { legLen: 1.66, legT: 1.00, legX: 0.34, legY: 1.66, pelW: 0.38, chY: 1.80, chW: 1.06, chH: 1.06, headS: 1.08, armLen: 1.52, armT: 1.04, armX: 0.92, hS: 1.0 }
      }[tier];
      const chTop = P.chY + 1.05 * P.chH;
      const armY = P.chY + 0.88 * P.chH;

      if (isElder) addElderCoreLightAura(rig, m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, false);
        leg.position.set(s * P.legX, P.legY, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(P.pelW, 0.12, -0.26, P.pelW * 0.9),
        m.armor
      );
      pelvis.position.set(0, P.legY + 0.04, 0.02);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, P.chW, P.chH, false);
      chest.position.set(0, P.chY, 0);
      body.add(chest);

      // Chest cog with glowing hub (canon: glowing chest gear)
      const gear = new THREE.Mesh(makeGearGeo(0.30 * P.chW, 0.22 * P.chW, 8, 0.06), isElder ? m.gold : m.secondary);
      gear.position.set(0, P.chY + 0.62 * P.chH, 0.06 + 0.19 * P.chW + 0.12);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.07 * P.chW + 0.02, 12, 10), m.core);
      hub.position.set(0, P.chY + 0.62 * P.chH, 0.06 + 0.19 * P.chW + 0.17);
      body.add(gear, hub);
      rig.spinners.push({ mesh: gear, dir: 1.0, zSpin: true });
      rig.corePulseMeshes.push(hub);

      const head = createGearboxHeadA(m, P.headS, tier);
      head.position.set(0, chTop + 0.28 * P.headS, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Gaster tank on the back (ant heritage)
      const gLen = isAdult ? 1.25 : (isElder ? 1.2 : 0.9);
      const gRad = isAdult ? 0.46 : (isElder ? 0.44 : 0.34);
      const gaster = createMantisAbdomen(m, gLen, gRad, isElder ? m.gold : m.secondary, m.armor, 'round');
      gaster.position.set(0, P.chY + 0.70 * P.chH, -0.28 * P.chW - 0.10);
      gaster.rotation.x = -2.0;
      body.add(gaster);
      rig.corePulseMeshes.push(gaster.userData.tip);

      // Exhaust pipes (cold, ornamental)
      if (isAdult || isElder) {
        [-1, 1].forEach((s) => {
          const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.72, 12), isElder ? cop : m.secondary);
          pipe.position.set(s * 0.34 * P.chW, chTop + 0.12, -0.34);
          pipe.rotation.x = -0.18;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.022, 8, 16), m.gold);
          ring.rotation.x = Math.PI / 2 - 0.18;
          ring.position.set(s * 0.34 * P.chW, chTop + 0.30, -0.37);
          body.add(pipe, ring);
        });
      }

      // Arms (Elder: polished copper)
      const armMat = isElder ? Object.assign({}, m, { armor: cop }) : m;
      let leftArm = null;
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(armMat, s, P.armLen, P.armT, false);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s < 0) leftArm = arm;
        const wristY = -P.armLen * 0.97;

        if (tier === 'teen') {
          const fist = new THREE.Mesh(new THREE.SphereGeometry(0.19 * P.armT + 0.05, 14, 12), m.secondary);
          fist.scale.set(1.0, 0.92, 1.05);
          fist.position.set(s * 0.06 * P.armT, wristY - 0.08, 0.08);
          arm.add(fist);
        } else if (isAdult && s < 0) {
          const clamp = createSoftClamp(m, m.secondary, m.gold, 1.25);
          clamp.position.set(s * 0.06 * P.armT, wristY + 0.04, 0.08);
          arm.add(clamp);
        } else if (isAdult) {
          const fist = new THREE.Mesh(new THREE.SphereGeometry(0.30, 14, 12), m.secondary);
          fist.scale.set(1.0, 0.92, 1.05);
          fist.position.set(s * 0.06 * P.armT, wristY - 0.10, 0.08);
          // Soft work-lamp nozzle (glowing bulb, no flame)
          const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.30, 12), m.joint);
          noz.rotation.x = Math.PI / 2;
          noz.position.set(s * 0.06 * P.armT, wristY - 0.10, 0.40);
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), m.core);
          bulb.position.set(s * 0.06 * P.armT, wristY - 0.10, 0.58);
          arm.add(fist, noz, bulb);
          rig.corePulseMeshes.push(bulb);
        }
      });

      // Shoulder toy crane (Teen and Adult)
      if (!isElder) {
        const crane = createToyCrane(m, isAdult ? 1.0 : 0.72);
        crane.position.set(P.armX * 0.86, chTop - 0.05, -0.12);
        crane.rotation.y = 0.30;
        body.add(crane);
      }

      // Adult: two small auxiliary arms (4-arm forge)
      if (isAdult) {
        [-1, 1].forEach((s) => {
          const holder = new THREE.Group();
          holder.position.set(s * 0.50, P.chY + 0.50 * P.chH, 0.10);
          holder.rotation.set(-0.45, 0, s * -0.30);
          const aux = createSculptedMechaArm(m, s, 0.80, 0.52, false);
          holder.add(aux);
          const pad = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), m.secondary);
          pad.position.set(s * 0.03, -0.80, 0.05);
          aux.add(pad);
          body.add(holder);
          rig.arms.push({ mesh: aux, side: s });
        });
      }

      // Elder: soft symbolic spinning drill on the right forearm and the holographic building map
      if (isElder) {
        const holder = new THREE.Group();
        holder.position.set(P.armX + 0.26, armY - P.armLen * 0.62, 0.18);
        holder.rotation.x = -Math.PI / 2;
        const spin = new THREE.Group();
        spin.add(createSoftDrill(0.62, 0.16, cop, m.gold));
        holder.add(spin);
        body.add(holder);
        rig.spinners.push({ mesh: spin, dir: 0.55 });

        if (leftArm) {
          const map = createHoloBlueprint(m, 1.15, 0xfbbf24, 0xf59e0b);
          map.position.set(-1.62, 1.95, 0.64);
          map.rotation.y = 0.40;
          body.add(map);
          rig.floaters.push({ mesh: map, baseY: 1.95, amp: 0.08, speed: 2.0 });
          rig.spinners.push({ mesh: map, dir: 0.30 });
        }
      }
    }

    function buildGearboxTeenA(m, rig) { buildGearboxMechaA(m, rig, 'teen'); }
    function buildGearboxAdultA(m, rig) { buildGearboxMechaA(m, rig, 'adult'); }
    function buildGearboxElderA(m, rig) { buildGearboxMechaA(m, rig, 'elder'); }

    // =========================================================================
    // GEARBOX OPSI B: SLEEK PRECISION SCOUT
    // =========================================================================
    function buildGearboxBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, cy = m.secondary, PI = Math.PI, b = ihBin();

      // Semut perak gurun: dada langsing dua bukit, kaki jenjang
      const T = [[-0.30, 0.07, 0.07, 0.07], [-0.20, 0.145, 0.13, 0.16], [-0.06, 0.165, 0.15, 0.175], [0.03, 0.140, 0.135, 0.130], [0.16, 0.215, 0.19, 0.235], [0.30, 0.200, 0.18, 0.205], [0.40, 0.115, 0.115, 0.115]];
      b.add(ihLay(ihLoft(T, 16, 12)), fr, [0, 0.74, 0]);
      b.add(ihLay(ihPlate(T, { a: [PI - 1.45, PI + 1.45], u: [3.25, 5.45], t: 0.042, n: 12, k: 5, back: true, round: 0.06 })), arm, [0, 0.74, 0]);
      b.add(ihLay(ihPlate(T, { a: [PI - 1.40, PI + 1.40], u: [0.75, 2.85], t: 0.038, n: 12, k: 5, back: true, round: 0.06 })), arm, [0, 0.74, 0]);
      b.add(ihLay(ihPlate(T, { a: [PI - 0.16, PI + 0.16], u: [0.9, 5.2], t: 0.056, n: 3, k: 8, back: true, round: 0.2 })), cy, [0, 0.74, 0]);
      b.add(ihLay(ihPlate(T, { a: [-0.85, 0.85], u: [3.3, 5.3], t: 0.026, n: 8, k: 4, back: true, round: 0.12 })), cy, [0, 0.74, 0]);
      // Dua simpul pinggang
      [[-0.31, 0.80, 0.075], [-0.42, 0.83, 0.090]].forEach((q) => b.add(ihBone([[0, 0.040, 0.034], [0.45, q[2], q[2] * 0.72], [0.85, q[2] * 0.7, q[2] * 0.5], [1, 0.016]], [0, 0.665, q[0]], [0, q[1] + 0.05, q[0] - 0.01], 14, 6), cy));
      b.add(ihBone([[0, 0.055], [0.5, 0.045], [1, 0.070]], [0, 0.72, -0.24], [0, 0.75, -0.54], 12, 4), fr);

      // Perut bulat telur bergelang cahaya
      const G = [[0, 0.080, 0.080, 0.080], [0.08, 0.235, 0.215, 0.225], [0.24, 0.345, 0.310, 0.325], [0.42, 0.345, 0.310, 0.325], [0.58, 0.245, 0.220, 0.230], [0.69, 0.115, 0.105, 0.110], [0.72, 0.040, 0.036, 0.036]];
      const gas = ihTail(G, [[0.62, 1.85, arm], [2.12, 2.95, arm], [3.22, 4.05, arm], [4.32, 5.50, arm]], fr, cy, { t: 0.046, bow: 0 });
      gas.position.set(0, 0.77, -0.48); gas.rotation.x = -1.22; body.add(gas);
      [1.985, 3.085, 4.185].forEach((u) => { const g = new THREE.Mesh(ihPlate(G, { a: [-PI, PI], u: [u - 0.075, u + 0.075], t: 0.030, n: 24, k: 1, back: true }), m.core); gas.add(g); rig.corePulseMeshes.push(g); });

      b.add(ihBone([[0, 0.115], [0.5, 0.095], [1, 0.125]], [0, 0.76, 0.32], [0, 0.92, 0.52], 14, 4), fr);
      b.into(body);

      // Kepala berbentuk hati: dua lobus atas, mata lensa besar menyatu di sisi
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.06, 0.60);
      const h = ihBin();
      const H = [[-0.330, 0.120, 0.165, 0.120], [-0.250, 0.240, 0.300, 0.235], [-0.110, 0.360, 0.395, 0.345], [0.050, 0.430, 0.415, 0.410], [0.190, 0.420, 0.375, 0.415], [0.300, 0.320, 0.275, 0.335], [0.365, 0.180, 0.150, 0.195], [0.380, 0.050, 0.042, 0.055]].map((q) => [...q, 0, 0, 2.2]);
      ihBabyHead(m, h, head, H, { u: [1.05, 3.95], w: 0.86, rim: cy, face: 0.92 });
      h.add(ihPlate(H, { a: [-0.16, 0.16], u: [4.25, 6.5], t: 0.040, n: 4, k: 6, round: 0.18, back: true }), cy);
      [1, -1].forEach((s) => {
        h.add(ihPlate(H, { a: [0.24, 1.45], u: [4.40, 6.35], t: 0.046, n: 10, k: 5, round: 0.14, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihPlate(H, { a: [1.95, 3.05], u: [1.5, 6.1], t: 0.036, n: 10, k: 8, round: 0.10, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihBall(0.172, 18, 12), fr, [s * 0.372, 0.075, 0.040], [0, s * 0.25, 0], [0.62, 1.10, 0.98]);
        const lens = new THREE.Mesh(ihBall(0.152, 20, 14), m.core); lens.scale.set(0.62, 1.10, 0.98); lens.position.set(s * 0.412, 0.075, 0.052); lens.rotation.y = s * 0.25; head.add(lens); rig.corePulseMeshes.push(lens);
        h.add(ihBall(0.056, 12, 8), fr, [s * 0.195, -0.235, 0.270]);
        h.add(ihBone([[0, 0.030, 0.052], [0.4, 0.036, 0.058], [1, 0.026, 0.040]], [s * 0.200, -0.240, 0.270], [s * 0.225, -0.330, 0.400], 12, 5), arm);
        h.add(ihBone([[0, 0.027, 0.040], [0.5, 0.023, 0.032], [0.88, 0.017, 0.022], [1, 0.008, 0.010]], [s * 0.226, -0.324, 0.390], [s * 0.120, -0.380, 0.475], 12, 6), cy);
        const p1 = [s * 0.330, 0.690, 0.190], p2 = [s * 0.390, 0.860, 0.470];
        ihAntenna(h, [s * 0.170, 0.335, 0.150], p1, p2, arm, fr, 0.95);
        const tip = new THREE.Mesh(ihBone([[0, 0.020], [0.25, 0.042], [0.7, 0.046], [0.94, 0.028], [1, 0.010]], [s * 0.388, 0.852, 0.455], [s * 0.402, 0.870, 0.610], 12, 7), m.core); head.add(tip); rig.corePulseMeshes.push(tip);
      });
      h.into(head); body.add(head);

      [[0.155, 0.66, 0.26, 0.52, 0.80, 0.50, 0.66, 0.72], [0.165, 0.66, 0.08, 0.60, 0.82, 0.08, 0.84, 0.06], [0.145, 0.67, -0.10, 0.54, 0.84, -0.42, 0.74, -0.74]].forEach((q) => ihJointLegs(body, q, 0.80, arm, cy, fr));
    }

    function buildGearboxScoutB(m, rig, tier) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isElder = tier === 'elder', isAdult = tier === 'adult';
      const cop = isElder ? gearCopper(m) : m.warmCopper;
      const P = {
        teen: { legLen: 1.26, legT: 0.50, legX: 0.16, legY: 1.26, pelW: 0.18, chY: 1.30, chW: 0.56, chH: 0.72, headS: 0.82, armLen: 1.0, armT: 0.50, armX: 0.40 },
        adult: { legLen: 1.74, legT: 0.60, legX: 0.22, legY: 1.74, pelW: 0.24, chY: 1.84, chW: 0.80, chH: 1.0, headS: 1.0, armLen: 1.56, armT: 0.60, armX: 0.58 },
        elder: { legLen: 1.78, legT: 0.62, legX: 0.23, legY: 1.78, pelW: 0.25, chY: 1.88, chW: 0.82, chH: 1.02, headS: 1.06, armLen: 1.58, armT: 0.62, armX: 0.60 }
      }[tier];
      const chTop = P.chY + 1.05 * P.chH;
      const armY = P.chY + 0.88 * P.chH;
      const wingMat = m.wing;

      if (isElder) addElderCoreLightAura(rig, m);

      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, false);
        leg.position.set(s * P.legX, P.legY, 0);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(
        ihPelvisGeo(P.pelW, 0.10, -0.22, P.pelW * 0.9),
        m.armor
      );
      pelvis.position.set(0, P.legY + 0.04, 0.02);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, P.chW, P.chH, false);
      chest.position.set(0, P.chY, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.15 + P.chW * 0.12, 0.028, 8, 22), isElder ? m.gold : m.secondary);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, P.chY + 0.06, 0);
      body.add(waist);

      // Chest cog with glowing hub
      const gear = new THREE.Mesh(makeGearGeo(0.27 * P.chW + 0.04, 0.20 * P.chW + 0.03, 8, 0.05), isElder ? m.gold : m.secondary);
      gear.position.set(0, P.chY + 0.62 * P.chH, 0.06 + 0.19 * P.chW + 0.10);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.06 * P.chW + 0.02, 12, 10), m.core);
      hub.position.set(0, P.chY + 0.62 * P.chH, 0.06 + 0.19 * P.chW + 0.15);
      body.add(gear, hub);
      rig.spinners.push({ mesh: gear, dir: -1.0, zSpin: true });
      rig.corePulseMeshes.push(hub);

      const head = createGearboxHeadB(m, P.headS, tier);
      head.position.set(0, chTop + 0.26 * P.headS, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Long gaster hanging behind with glowing cyan rings
      const gLen = tier === 'teen' ? 1.35 : 1.80;
      const gRad = tier === 'teen' ? 0.34 : 0.46;
      const gaster = createMantisAbdomen(m, gLen, gRad, m.core, m.armor, 'round');
      gaster.position.set(0, P.chY - 0.05, -0.30 * P.chW - 0.12);
      gaster.rotation.x = -2.35;
      body.add(gaster);
      rig.corePulseMeshes.push(gaster.userData.tip);

      // Arms (Elder: polished copper)
      const armMat = isElder ? Object.assign({}, m, { armor: cop }) : m;
      let leftArm = null, rightArm = null;
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(armMat, s, P.armLen, P.armT, false);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s < 0) leftArm = arm; else rightArm = arm;
        if (isAdult) {
          const clamp = createSoftClamp(m, m.armor, m.secondary, 0.72);
          clamp.position.set(s * 0.06 * P.armT, -P.armLen * 0.97 + 0.04, 0.07);
          arm.add(clamp);
        }
      });

      // Multi-arm system: slim auxiliary arms with soft pads
      if (isAdult || isElder) {
        [-1, 1].forEach((s) => {
          const holder = new THREE.Group();
          holder.position.set(s * (P.armX - 0.08), P.chY + 0.46 * P.chH, 0.08);
          holder.rotation.set(-0.40, 0, s * -0.34);
          const aux = createSculptedMechaArm(armMat, s, isAdult ? 1.10 : 1.02, 0.38, false);
          holder.add(aux);
          const pad = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), m.secondary);
          pad.position.set(s * 0.02, isAdult ? -1.10 : -1.02, 0.04);
          aux.add(pad);
          body.add(holder);
          rig.arms.push({ mesh: aux, side: s });
        });
      }

      // Translucent wings
      const veinMat = isElder ? m.gold : m.joint;
      [-1, 1].forEach((s) => {
        if (tier === 'teen') {
          mountIridescentWing(body, rig, s, [0.14, chTop - 0.10, -0.20], 1.30, 0.40, 0.52, wingMat, veinMat, 7.0, 0.34);
        } else {
          const L = isElder ? 2.30 : 2.10;
          mountIridescentWing(body, rig, s, [0.20, chTop - 0.12, -0.34], L, L * 0.30, 0.52, wingMat, veinMat, isElder ? 4.2 : 5.4, 0.30);
          mountIridescentWing(body, rig, s, [0.18, chTop - 0.46, -0.36], L * 0.74, L * 0.22, -0.10, wingMat, veinMat, isElder ? 4.2 : 5.4, 0.38);
        }
      });

      // Elder: soft spiral ornament in the right hand and the holographic building map
      if (isElder) {
        if (rightArm) {
          const holder = new THREE.Group();
          holder.position.set(0.06 * P.armT, -P.armLen * 0.97 - 0.02, 0.22);
          holder.rotation.x = -Math.PI / 2;
          const spin = new THREE.Group();
          spin.add(createSoftDrill(0.46, 0.12, cop, m.gold));
          holder.add(spin);
          rightArm.add(holder);
          rig.spinners.push({ mesh: spin, dir: 0.6 });
        }
        if (leftArm) {
          const map = createHoloBlueprint(m, 1.15, 0x67e8f9, 0x22d3ee);
          map.position.set(-1.55, 1.95, 0.64);
          map.rotation.y = 0.40;
          body.add(map);
          rig.floaters.push({ mesh: map, baseY: 1.95, amp: 0.08, speed: 2.0 });
          rig.spinners.push({ mesh: map, dir: 0.30 });
        }
      }
    }

    function buildGearboxTeenB(m, rig) { buildGearboxScoutB(m, rig, 'teen'); }
    function buildGearboxAdultB(m, rig) { buildGearboxScoutB(m, rig, 'adult'); }
    function buildGearboxElderB(m, rig) { buildGearboxScoutB(m, rig, 'elder'); }

    // =========================================================================
    // PART 5/9: MELODY OPSI A (CICADA SONIC BASS) & OPSI B (SILK MOTH CYMATIC)
    // =========================================================================
    let cicadaWingTex = null;
    function getCicadaWingTex() {
      if (!cicadaWingTex) {
        cicadaWingTex = makeCanvasTex(128, (ctx, s) => {
          const g = ctx.createLinearGradient(0, 0, s, s);
          g.addColorStop(0.00, '#7c2d12');
          g.addColorStop(0.35, '#d97706');
          g.addColorStop(0.70, '#f59e0b');
          g.addColorStop(1.00, '#a21caf');
          ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
          ctx.strokeStyle = 'rgba(254, 243, 199, 0.72)'; ctx.lineWidth = 1.6;
          for (let i = 0; i <= 7; i++) {
            ctx.beginPath(); ctx.moveTo(0, s * 0.45); ctx.lineTo(s, (i / 7) * s); ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)'; ctx.lineWidth = 1.2;
          for (let r = 1; r <= 4; r++) {
            ctx.beginPath(); ctx.arc(s * 0.15, s * 0.5, r * s * 0.22, -0.7, 0.7); ctx.stroke();
          }
        });
        try { sharedTextures.add(cicadaWingTex); } catch (e) { /* ignore */ }
      }
      return cicadaWingTex;
    }

    function makeCicadaWingMat(m, isElder = false) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({
        map: getCicadaWingTex(),
        emissive: isElder ? 0xf59e0b : 0xd97706,
        emissiveIntensity: isElder ? 0.65 : 0.42,
        transparent: true, opacity: isElder ? 0.88 : 0.76,
        roughness: 0.16, metalness: 0.24, side: THREE.DoubleSide
      });
    }

    let silkMothWingTex = null;
    function getSilkMothWingTex() {
      if (!silkMothWingTex) {
        silkMothWingTex = makeCanvasTex(128, (ctx, s) => {
          const g = ctx.createLinearGradient(0, 0, s, s);
          g.addColorStop(0.00, '#fdf2f8');
          g.addColorStop(0.35, '#f472b6');
          g.addColorStop(0.72, '#c084fc');
          g.addColorStop(1.00, '#67e8f9');
          ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)'; ctx.lineWidth = 1.4;
          for (let i = 1; i <= 5; i++) {
            ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.quadraticCurveTo(s * 0.5, (i / 6) * s, s, (i / 6) * s); ctx.stroke();
          }
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.beginPath(); ctx.arc(s * 0.72, s * 0.42, s * 0.09, 0, Math.PI * 2); ctx.fill();
        });
        try { sharedTextures.add(silkMothWingTex); } catch (e) { /* ignore */ }
      }
      return silkMothWingTex;
    }

    function makeSilkMothWingMat(m, isElder = false) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({
        map: getSilkMothWingTex(),
        emissive: isElder ? 0xf9a8d4 : 0xe879f9,
        emissiveIntensity: isElder ? 0.55 : 0.36,
        transparent: true, opacity: isElder ? 0.88 : 0.78,
        roughness: 0.14, metalness: 0.16, side: THREE.DoubleSide
      });
    }

    function melodyWarmBronze(m) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({ color: 0x5c3114, emissive: 0x2b1204, emissiveIntensity: 0.14, metalness: 0.78, roughness: 0.24 });
    }

    const MELODY_BABY_B_FUR = 0xd4709a;
    function melodyPearlFur(m, tint = 0xf5d0e6) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({ color: tint, emissive: 0xd946ef, emissiveIntensity: 0.08, roughness: 0.86, metalness: 0.02 });
    }

    // Pulsing tymbal / speaker resonator disc (centered core safe for rig.corePulseMeshes)
    function createTymbalCore(radius, housingMat, ringMat, coreMat) {
      const g = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.16, 10, 24), housingMat);
      const midRing = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.64, radius * 0.09, 8, 20), ringMat);
      midRing.position.z = radius * 0.06;
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius * 0.46, radius * 0.22, 20), housingMat);
      dish.rotation.x = Math.PI / 2;
      dish.position.z = -radius * 0.06;
      const core = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.42, 16, 12), coreMat);
      core.scale.set(1, 1, 0.55);
      core.position.z = radius * 0.08;
      g.add(dish, rim, midRing, core);
      g.userData.core = core;
      return g;
    }

    // Child-friendly rounded bass subwoofer pod (no sharp edges or weapons)
    function createSubwooferPod(scale, bodyMat, trimMat, coreMat) {
      const g = new THREE.Group();
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.24 * scale, 0.26 * scale, 18), bodyMat);
      drum.rotation.z = Math.PI / 2;
      const bezelL = new THREE.Mesh(new THREE.TorusGeometry(0.21 * scale, 0.036 * scale, 8, 18), trimMat);
      bezelL.rotation.y = Math.PI / 2; bezelL.position.x = 0.13 * scale;
      const bezelR = bezelL.clone(); bezelR.position.x = -0.13 * scale;
      const domeL = new THREE.Mesh(new THREE.SphereGeometry(0.11 * scale, 12, 10), coreMat);
      domeL.scale.set(0.45, 1, 1); domeL.position.x = 0.13 * scale;
      const domeR = domeL.clone(); domeR.position.x = -0.13 * scale;
      g.add(drum, bezelL, bezelR, domeL, domeR);
      g.userData.core = domeL;
      return g;
    }

    // Rounded headphone / handle arch for Baby A Speaker-Bot
    function createHeadphoneArch(radius, bandMat, cupMat, coreMat) {
      const g = new THREE.Group();
      const arch = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.12, 10, 24, Math.PI), bandMat);
      g.add(arch);
      [-1, 1].forEach((s) => {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.34, radius * 0.30, radius * 0.22, 16), cupMat);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(s * (radius + radius * 0.05), 0, 0);
        const led = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.22, radius * 0.045, 8, 16), coreMat);
        led.rotation.y = Math.PI / 2;
        led.position.set(s * (radius + radius * 0.16), 0, 0);
        g.add(cup, led);
      });
      return g;
    }

    // Plumed silk-moth antennae for Option B
    function createFeatheredAntennae(parent, scale, stemMat, plumeMat, pos = [0.12, 0.26, 0.04], spread = 0.42) {
      const tips = [];
      [-1, 1].forEach((s) => {
        const g = new THREE.Group();
        g.position.set(s * pos[0], pos[1], pos[2]);
        g.rotation.z = -s * spread;
        g.rotation.x = -0.22;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016 * scale, 0.026 * scale, 0.56 * scale, 8), stemMat);
        stem.position.y = 0.28 * scale;
        g.add(stem);
        const plumeGeo = new THREE.SphereGeometry(0.08 * scale, 10, 8);
        for (let i = 0; i < 4; i++) {
          const frac = (i + 1) / 4;
          const p = new THREE.Mesh(plumeGeo, plumeMat);
          p.scale.set(1.65 - frac * 0.35, 0.55, 0.45);
          p.position.set(s * (0.04 + frac * 0.04) * scale, (0.14 + i * 0.12) * scale, 0);
          p.rotation.z = -s * 0.28;
          g.add(p);
        }
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.036 * scale, 8, 8), plumeMat);
        tip.position.y = 0.58 * scale;
        g.add(tip);
        tips.push(tip);
        parent.add(g);
      });
      return tips;
    }

    // Melody Elder Key Accessory: Glowing Sound-Disc Halo with 8 harmonic beads (visible rotation)
    function createSoundDiscHalo(m, radius = 1.15, accentMat = null) {
      const g = new THREE.Group();
      const ringMat = accentMat || m.gold;
      const outer = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.048, 10, 36), ringMat);
      const inner = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.74, 0.028, 8, 28), m.core);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.72, 28), m.soundDisc);
      disc.position.z = -0.02;
      g.add(outer, inner, disc);
      const beadGeo = new THREE.SphereGeometry(0.072, 10, 8);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bead = new THREE.Mesh(beadGeo, i % 2 === 0 ? m.core : ringMat);
        bead.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0.02);
        g.add(bead);
      }
      return g;
    }

    // Sculpted Cicada Sonic Bass Head (Option A: Teen, Adult, Elder)

    // Sculpted Silk Moth Diva Head (Option B: Teen, Adult, Elder)

    // =========================================================================
    // MELODY OPSI A: CICADA SONIC BASS (BABY -> ELDER)
    // =========================================================================
    function buildMelodyBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const bronze = melodyWarmBronze(m), fr = ihFrame(m), arm = m.armor, PI = Math.PI, b = ihBin();

      // Badan tonggeret: bahu lebar, mengecil ke bawah seperti perisai
      const S = [[0.17, 0.10, 0.10, 0.10], [0.25, 0.24, 0.22, 0.22], [0.42, 0.38, 0.34, 0.34], [0.62, 0.48, 0.41, 0.42], [0.80, 0.52, 0.42, 0.44], [0.93, 0.44, 0.36, 0.38], [1.01, 0.24, 0.21, 0.22]].map((q) => [...q, 0, 0, 2.25]);
      b.add(ihLoft(S, 24, 14), bronze);
      [1, -1].forEach((s) => {
        b.add(ihPlate(S, { a: [0.62, 1.95], u: [(c) => 3.05 + 0.35 * c, 5.35], t: 0.055, n: 10, k: 5, round: 0.12, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [0.85 + 0.05 * i, 2.35], u: [0.95 + i * 0.68, 1.48 + i * 0.68], t: 0.034, n: 9, k: 2, back: true }), i === 1 ? m.gold : arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]));
      });
      b.add(ihPlate(S, { a: [PI - 0.75, PI + 0.75], u: [3.1, 5.4], t: 0.062, n: 10, k: 5, round: 0.12, back: true }), arm);
      b.add(ihPlate(S, { a: [-0.60, 0.60], u: [4.35, 5.45], t: 0.044, n: 10, k: 3, round: 0.08, back: true }), arm);
      const sp = createTymbalCore(0.225, arm, m.gold, m.core); sp.position.set(0, 0.56, 0.385); sp.rotation.x = 0.06; body.add(sp); rig.corePulseMeshes.push(sp.userData.core);

      // Sayap terlipat seperti atap di punggung
      [1, -1].forEach((s) => {
        const w = ihLeaf(0.92, 0.23, 0.040, { n: 12, peak: 0.55, cup: 0.030, arch: 0.04, root: 0.35 });
        b.add(w, m.wing, [s * 0.20, 0.96, -0.46], [0.16, 0, -PI / 2 + s * 0.10], [1, s, 1]);
        [-0.09, 0.03].forEach((z) => b.add(ihBone([[0, 0.016], [0.8, 0.012], [1, 0.006]], [s * 0.215, 0.94, -0.46 + z * 0.3], [s * 0.245, 0.24, -0.545 + z], 8, 3), m.gold));
        b.add(ihBall(0.070, 12, 9), fr, [s * 0.19, 0.93, -0.43]);
      });
      b.add(ihBone([[0, 0.17], [0.5, 0.15], [1, 0.19]], [0, 0.95, 0], [0, 1.08, 0.02], 16, 3), fr);

      // Kepala lebar dan pipih, mata samping sekaligus corong pendengar
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.27, 0.04);
      const h = ihBin();
      const H = [[-0.265, 0.190, 0.200, 0.180], [-0.195, 0.360, 0.330, 0.300], [-0.070, 0.500, 0.410, 0.380], [0.060, 0.545, 0.425, 0.400], [0.180, 0.500, 0.380, 0.390], [0.270, 0.360, 0.260, 0.290], [0.325, 0.180, 0.130, 0.150], [0.338, 0.055, 0.045, 0.050]].map((q) => [...q, 0, 0, 2.35]);
      ihBabyHead(m, h, head, H, { u: [0.95, 4.20], w: 0.90, shell: bronze, rim: arm, face: 0.98 });
      h.add(ihPlate(H, { a: [-0.42, 0.42], u: [4.48, 6.3], t: 0.038, n: 7, k: 5, round: 0.12, back: true }), arm);
      h.add(ihPlate(H, { a: [PI - 0.95, PI + 0.95], u: [3.55, 6.2], t: 0.040, n: 14, k: 6, round: 0.10, back: true }), arm);
      [0, 1, 2].forEach((i) => h.add(ihPlate(H, { a: [PI - 0.90 + i * 0.10, PI + 0.90 - i * 0.10], u: [2.72 - i * 0.72, 3.18 - i * 0.72], t: 0.034, n: 12, k: 2, back: true }), i === 1 ? m.gold : arm));
      [1, -1].forEach((s) => {
        h.add(ihDisc(0.205, 0.080, 22), fr, [s * 0.475, 0.030, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihDisc(0.190, 0.090, 22), arm, [s * 0.535, 0.030, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihDisc(0.128, 0.040, 20), bronze, [s * 0.610, 0.030, 0], [0, 0, 0], [s, 1, 1]);
        const lens = new THREE.Mesh(ihDisc(0.074, 0.034, 18), m.core); lens.position.set(s * 0.642, 0.030, 0); if (s < 0) lens.rotation.y = PI; head.add(lens); rig.corePulseMeshes.push(lens);
      });
      // Pegangan lengkung: ruas-ruas berbantalan dari telinga ke telinga
      const arch = (t) => [Math.cos(t) * 0.585, 0.06 + Math.sin(t) * 0.54, -0.02];
      for (let i = 0; i < 8; i++) { const t0 = 0.22 + i * (PI - 0.44) / 8, t1 = t0 + (PI - 0.44) / 8; h.add(ihBone([[0, 0.046], [0.14, 0.066, 0.078], [0.86, 0.066, 0.078], [1, 0.046]], arch(t0), arch(t1), 12, 4), i === 3 || i === 4 ? m.gold : arm); }
      h.into(head); body.add(head);
      b.into(body);

      ihArmKit(rig, body, [0.545, 0.80, 0.05], 0.80, arm, arm, fr);
      ihBootLegs(body, 0.20, 0.29, 0.03, 0.98, arm, bronze, fr);
      [-1, 1].forEach((s) => {
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 9), m.core);
        orb.position.set(s * 0.96, 1.42, 0.10); body.add(orb);
        rig.floaters.push({ mesh: orb, baseY: 1.42, amp: 0.09, speed: 3.0 + s * 0.4 });
      });
    }

    // Shared sculpted body for Melody Option A (Teen / Adult / Elder)
    function buildMelodyCicadaA(m, rig, tier) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isTeen = tier === 'teen';
      const isAdult = tier === 'adult';
      const isElder = tier === 'elder';
      const bronze = melodyWarmBronze(m);
      const wingM = makeCicadaWingMat(m, isElder);

      const P = isTeen
        ? { legLen: 1.05, legT: 0.86, legX: 0.26, chY: 1.10, chW: 0.84, chH: 0.88, armLen: 0.92, armT: 0.84, armX: 0.56, headS: 0.94 }
        : (isAdult
          ? { legLen: 1.48, legT: 1.14, legX: 0.36, chY: 1.54, chW: 1.22, chH: 1.06, armLen: 1.26, armT: 1.12, armX: 0.82, headS: 1.06 }
          : { legLen: 1.58, legT: 1.06, legX: 0.34, chY: 1.66, chW: 1.16, chH: 1.12, armLen: 1.30, armT: 1.00, armX: 0.78, headS: 1.10 });

      const chTop = P.chY + 0.94 * P.chH;
      const armY = P.chY + 0.74 * P.chH;

      // Legs
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, isElder);
        leg.position.set(s * P.legX, P.legLen, 0);
        body.add(leg);
      });

      // Pelvis & sculpted torso
      const pelvis = new THREE.Mesh(ihPelvisGeo(0.33 * P.chW, 0.14, -0.24 * P.chW - 0.02, 0.32 * P.chW), bronze);
      pelvis.position.set(0, P.legLen + 0.02, 0.02);
      body.add(pelvis);

      const chest = createSculptedChestGroup(m, P.chW, P.chH, isElder);
      chest.position.set(0, P.chY, 0);
      body.add(chest);

      // Pulsing acoustic Tymbal Resonator on chest
      const tymbalR = isTeen ? 0.22 : (isAdult ? 0.32 : 0.30);
      const tymbal = createTymbalCore(tymbalR, bronze, isElder ? m.gold : m.armor, m.core);
      tymbal.position.set(0, P.chY + 0.58 * P.chH, 0.24 * P.chW + 0.08);
      body.add(tymbal);
      rig.corePulseMeshes.push(tymbal.userData.core);

      // Head
      const head = createMelodyHeadA(m, P.headS, tier);
      head.position.set(0, chTop + 0.26 * P.headS, 0.05);
      body.add(head);
      head.userData.glows.forEach((gl) => rig.corePulseMeshes.push(gl));

      // Arms (pose overrides inside child group so rig.arms animation stays clean)
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, P.armLen, P.armT, isElder);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        const wristY = -P.armLen * 0.94;

        if (isAdult) {
          // Rounded bass subwoofer pods on both forearms (child-friendly, no sharp weapons)
          const poseGrp = new THREE.Group();
          poseGrp.position.set(s * 0.08, wristY + 0.22, 0.08);
          poseGrp.rotation.z = -s * 0.12;
          const sub = createSubwooferPod(1.18, bronze, m.armor, m.core);
          poseGrp.add(sub);
          arm.add(poseGrp);
          rig.corePulseMeshes.push(sub.userData.core);
        } else if (isTeen) {
          const disc = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 16), m.core);
          disc.position.set(s * 0.08, wristY + 0.16, 0.08);
          disc.rotation.y = Math.PI / 2;
          arm.add(disc);
        } else if (isElder) {
          // Serene open-hand resonance gesture
          const openPose = new THREE.Group();
          openPose.position.set(s * 0.08, wristY, 0.10);
          openPose.rotation.z = s * 0.25;
          const palm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), m.gold);
          palm.scale.set(0.95, 1.1, 0.55);
          const noteGlow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), m.core);
          noteGlow.position.set(0, 0.08, 0.12);
          openPose.add(palm, noteGlow);
          arm.add(openPose);
          rig.corePulseMeshes.push(noteGlow);
        }
      });

      // Wings & Accessories per tier
      if (isTeen) {
        [-1, 1].forEach((s) => {
          mountSculptedWing(body, rig, s, [0.26, P.chY + 0.68 * P.chH, -0.26], 1.25, 0.42, 0.42, wingM, m.gold, 8.5, 0.26);
          mountSonicRing(body, rig, [s * 0.92, P.chY + 0.52, 0.12], [0.35, s * 0.4, 0], 0.28, 0.025, m.core, m.gold, s * 1.1, 3);
        });
      } else if (isAdult) {
        [-1, 1].forEach((s) => {
          mountIridescentWing(body, rig, s, [s * 0.34, P.chY + 0.78 * P.chH, -0.32], 2.05, 0.78, 0.48, wingM, bronze, 5.2, 0.28);
          mountIridescentWing(body, rig, s, [s * 0.30, P.chY + 0.46 * P.chH, -0.34], 1.45, 0.52, -0.18, wingM, m.gold, 5.6, 0.34);
        });
      } else if (isElder) {
        // Elder Canon: Halo cakram suara bercahaya, jubah sutra bio-fiber, sayap cakram suara raksasa, aura Cahaya Inti
        const halo = createSoundDiscHalo(m, 1.12, m.gold);
        halo.position.set(0, chTop + 0.22, -0.44);
        body.add(halo);
        rig.spinners.push({ mesh: halo, dir: 0.55, zSpin: true });

        const cloakGeo = makeCurvedCloak(1.25, 1.95, 2.25, 0.36);
        const cloak = new THREE.Mesh(cloakGeo, m.silkCloak);
        cloak.position.set(0, P.chY + 0.76 * P.chH, -0.38);
        cloak.renderOrder = 2; halo.traverse((o) => { if (o.isMesh) o.renderOrder = 1; });
        body.add(cloak);

        // Giant Sound-Disc Wings (m.soundDisc framed with golden rings)
        [-1, 1].forEach((s) => {
          const wPivot = new THREE.Group();
          wPivot.position.set(s * 0.36, P.chY + 0.72 * P.chH, -0.38);
          const discMesh = new THREE.Mesh(new THREE.CircleGeometry(1.18, 28), m.soundDisc);
          discMesh.position.set(s * 1.18, 0.18, 0); discMesh.renderOrder = 1;
          const frame = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.045, 8, 28), m.gold);
          frame.position.copy(discMesh.position);
          const subArc = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.025, 8, 24), m.core);
          subArc.position.set(s * 1.18, 0.18, 0.02);
          wPivot.add(discMesh, frame, subArc);
          body.add(wPivot);
          rig.wings.push({ mesh: wPivot, side: s, baseRot: s * -0.22, amp: 0.14, speed: 3.4 });
        });

        addElderCoreLightAura(rig, m);
      }
    }

    function buildMelodyTeenA(m, rig) { buildMelodyCicadaA(m, rig, 'teen'); }
    function buildMelodyAdultA(m, rig) { buildMelodyCicadaA(m, rig, 'adult'); }
    function buildMelodyElderA(m, rig) { buildMelodyCicadaA(m, rig, 'elder'); }

    // =========================================================================
    // MELODY OPSI B: SILK MOTH CYMATIC HARMONY (BABY -> ELDER)
    // =========================================================================
    function buildMelodyBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fur = melodyPearlFur(m, MELODY_BABY_B_FUR), fr = ihFrame(m), arm = m.armor, sec = m.secondary, PI = Math.PI, b = ihBin();

      // Ngengat sutra: badan pir berlapis bulu yang tersusun seperti sisik
      const S = [[0.16, 0.15, 0.15, 0.15], [0.24, 0.30, 0.28, 0.29], [0.42, 0.395, 0.355, 0.375], [0.62, 0.375, 0.335, 0.355], [0.80, 0.295, 0.265, 0.280], [0.92, 0.190, 0.180, 0.185]];
      b.add(ihLoft(S, 22, 12), fur);
      [[1.35, 11, 0.00], [2.10, 11, 0.5], [2.85, 10, 0.0]].forEach((q, j) => { for (let i = 0; i < q[1]; i++) { const a = -PI + (i + q[2]) / q[1] * PI * 2, w = PI / q[1] * 1.08; b.add(ihPlate(S, { a: [(v) => a - w * Math.sqrt(Math.min(1, 0.12 + v * 1.5)), (v) => a + w * Math.sqrt(Math.min(1, 0.12 + v * 1.5))], u: [q[0] - 0.62, q[0] + 0.42], t: 0.040, n: 3, k: 3, back: true }), j === 1 ? sec : fur); } });
      // Kerah tebal dari dua lapis helai bulu
      [[14, 0.30, 0.86, -0.30, 0.255], [12, 0.24, 0.94, 0.10, 0.215]].forEach((q, j) => { for (let i = 0; i < q[0]; i++) { const a = (i + j * 0.5) / q[0] * PI * 2; b.add(ihBone([[0, 0.055, 0.045], [0.4, 0.085, 0.066], [0.8, 0.064, 0.052], [1, 0.018]], [Math.cos(a) * 0.12, q[2], Math.sin(a) * 0.12], [Math.cos(a) * (0.12 + q[1]), q[2] + q[3] * 0.35, Math.sin(a) * (0.10 + q[1])], 8, 4), j ? arm : fur); } });
      const bell = new THREE.Mesh(ihBall(0.085, 16, 12), m.core); bell.position.set(0, 0.745, 0.355); body.add(bell); rig.corePulseMeshes.push(bell);
      b.add(new THREE.TorusGeometry(0.088, 0.016, 8, 24), m.gold, [0, 0.745, 0.352]);

      // Kepala bulat telur, antena sisir lebar
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.22, 0.05);
      const h = ihBin();
      const H = [[-0.285, 0.160, 0.180, 0.150], [-0.210, 0.310, 0.310, 0.275], [-0.080, 0.425, 0.400, 0.380], [0.060, 0.445, 0.410, 0.415], [0.185, 0.400, 0.350, 0.390], [0.280, 0.290, 0.240, 0.290], [0.340, 0.150, 0.120, 0.155], [0.355, 0.045, 0.038, 0.048]].map((q) => [...q, 0, 0, 2.1]);
      ihBabyHead(m, h, head, H, { u: [1.05, 4.05], w: 0.98, shell: sec, rim: arm, face: 0.98 });
      h.add(ihPlate(H, { a: [PI - 1.70, PI + 1.70], u: [(c) => 1.7 + 2.1 * Math.pow(Math.abs(c * 2 - 1), 2), 6.4], t: 0.040, n: 18, k: 8, round: 0.05, back: true }), fur);
      [[-0.09, 0.30], [0, 0.36], [0.09, 0.30]].forEach((q) => h.add(ihBone([[0, 0.050, 0.040], [0.5, 0.056, 0.040], [1, 0.014]], [q[0] * 0.7, 0.30, 0.10], [q[0] * 1.8, q[1] + 0.09, 0.20], 10, 5), fur));
      [1, -1].forEach((s) => {
        const pts = [[0.130, 0.300, 0.060], [0.230, 0.480, 0.060], [0.375, 0.620, 0.030], [0.540, 0.690, -0.020]].map((p) => [s * p[0], p[1], p[2]]);
        h.add(ihBall(0.048, 12, 8), fr, pts[0]);
        const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
        h.add(makeCurvedHorn(pts, 0.026, 0.014, 16, 8), m.gold);
        for (let i = 2; i < 10; i++) { const t = i / 10, p = c.getPointAt(t), g = c.getTangentAt(t), l = 0.155 * Math.sin(PI * (0.16 + t * 0.74)); [1, -1].forEach((e) => h.add(ihBone([[0, 0.013, 0.017], [0.6, 0.017, 0.021], [1, 0.007]], [p.x, p.y, p.z], [p.x - g.y * e * l * 0.9 + g.x * l * 0.55, p.y + g.x * e * l * 0.9 + g.y * l * 0.55, p.z], 7, 4), arm)); }
        const tip = new THREE.Mesh(ihBall(0.034, 12, 8), m.core); tip.position.set(...pts[3]); head.add(tip); rig.corePulseMeshes.push(tip);
      });
      h.into(head); body.add(head);

      // Dua pasang sayap tebal berpola bulan, bukan gelembung
      [1, -1].forEach((s) => {
        const w = new THREE.Group(), g = ihBin(); w.position.set(s * 0.20, 0.80, -0.24);
        g.add(ihBall(0.070, 12, 9), fr);
        [[0.98, 0.34, 0.42, 0.030, 0], [0.70, 0.27, -0.38, 0.028, -0.03]].forEach((q) => {
          const lf = ihLeaf(q[0], q[1], q[3], { n: 22, peak: 0.60, cup: 0.02, root: 0.20, pow: 0.72 }); lf.rotateX(PI / 2);
          g.add(lf, arm, [0, 0, q[4]], [0, 0, s > 0 ? q[2] : PI - q[2]]);
          g.add(ihBone([[0, 0.024], [0.7, 0.018], [1, 0.010]], [0, 0, q[4] + 0.012], [s * Math.cos(q[2]) * q[0] * 0.80, Math.sin(q[2]) * q[0] * 0.80, q[4] + 0.022], 8, 4), m.gold);
          const cx = s * Math.cos(q[2]) * q[0] * 0.66, cy = Math.sin(q[2]) * q[0] * 0.66;
          g.add(ihLens(q[1] * 0.36, 0.030), sec, [cx, cy, q[4] + 0.004]); g.add(ihLens(q[1] * 0.20, 0.022), m.core, [cx, cy, q[4] + 0.028]);
          g.add(ihLens(q[1] * 0.36, 0.030), sec, [cx, cy, q[4] - 0.004], [0, PI, 0]);
        });
        g.into(w); body.add(w);
        rig.wings.push({ mesh: w, side: s, baseRot: s * -0.18, amp: 0.26, speed: 6.2 });
      });
      b.into(body);

      ihArmKit(rig, body, [0.375, 0.72, 0.10], 0.68, fur, arm, fr);
      ihBootLegs(body, 0.170, 0.235, 0.03, 0.80, fur, arm, fr);
      [-1, 1].forEach((s) => {
        const bub = new THREE.Mesh(ihBall(0.062, 14, 10), m.core); bub.position.set(s * 0.86, 1.50, 0.16); body.add(bub);
        rig.floaters.push({ mesh: bub, baseY: 1.50, amp: 0.10, speed: 2.6 + s * 0.3 });
      });
    }

    // Shared sculpted body for Melody Option B (Teen / Adult / Elder)
    function buildMelodySilkMothB(m, rig, tier) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isTeen = tier === 'teen';
      const isAdult = tier === 'adult';
      const isElder = tier === 'elder';
      const fluffM = melodyPearlFur(m, isElder ? 0xfefce8 : 0xfce7f3);
      const wingM = isElder ? m.prismaticWing : makeSilkMothWingMat(m, false);

      const P = isTeen
        ? { legLen: 1.12, legT: 0.72, legX: 0.20, chY: 1.16, chW: 0.74, chH: 0.86, armLen: 0.94, armT: 0.68, armX: 0.44, headS: 0.92 }
        : (isAdult
          ? { legLen: 1.56, legT: 0.84, legX: 0.24, chY: 1.62, chW: 0.90, chH: 1.04, armLen: 1.24, armT: 0.78, armX: 0.56, headS: 1.02 }
          : { legLen: 1.62, legT: 0.86, legX: 0.25, chY: 1.70, chW: 0.94, chH: 1.10, armLen: 1.28, armT: 0.80, armX: 0.60, headS: 1.08 });

      const chTop = P.chY + 0.94 * P.chH;
      const armY = P.chY + 0.74 * P.chH;

      // Slender graceful legs
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, isElder);
        leg.position.set(s * P.legX, P.legLen, 0);
        body.add(leg);
      });

      // v9.5.0: pinggul yang sebelumnya tidak ada
      const pelvis = new THREE.Mesh(ihPelvisGeo(0.30 * P.chW, 0.14, -0.24 * P.chW - 0.02, 0.32 * P.chW), isElder ? m.gold : m.armor);
      pelvis.position.set(0, P.legLen + 0.02, 0.02);
      body.add(pelvis);

      // Torso + chest harmonic crystal
      const chest = createSculptedChestGroup(m, P.chW, P.chH, isElder);
      chest.position.set(0, P.chY, 0);
      body.add(chest);

      const heartGem = new THREE.Mesh(new THREE.OctahedronGeometry(isTeen ? 0.11 : 0.15, 0), m.core);
      heartGem.scale.set(0.85, 1.3, 0.55);
      heartGem.position.set(0, P.chY + 0.58 * P.chH, 0.24 * P.chW + 0.08);
      body.add(heartGem);
      rig.corePulseMeshes.push(heartGem);

      // Soft silk-moth fur neck collar (iconic on Option B concept art)
      const cr = isTeen ? 0.25 : 0.33, fb = ihBin(), fur = new THREE.Group();
      // Dua lapis jumbai bulu halus yang menyapu ke luar
      for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) {
        const a = ((i + r * 0.5) / 16) * Math.PI * 2, L = cr * (r ? 0.62 : 0.80);
        const tuft = ihLeaf(L, cr * 0.26, cr * 0.17, { arch: cr * 0.12, rise: -cr * 0.18, peak: 0.45, root: 0.6, n: 5 });
        tuft.rotateZ(r ? 0.42 : -0.10);
        fb.add(tuft, fluffM, [Math.cos(a) * cr * 0.52, chTop - 0.05 + r * cr * 0.14, -Math.sin(a) * cr * 0.44], [0, a, 0]);
      }
      fb.into(fur);
      body.add(fur);

      // Layered pink silk petal-cloak skirt (Adult & Elder)
      if (isAdult || isElder) {
        addPetalSkirt(body, P.chY + 0.04, 0.34, 6, isElder ? 1.15 : 1.02, 0.24, m.armor, isElder ? m.gold : m.secondary, 0.34, 0.2);
      }

      // Head with feathered antennae (+ golden crown on Elder)
      const head = createMelodyHeadB(m, P.headS, tier);
      head.position.set(0, chTop + 0.28 * P.headS, 0.04);
      body.add(head);
      head.userData.glows.forEach((gl) => rig.corePulseMeshes.push(gl));

      // Graceful arms
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, P.armLen, P.armT, isElder);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        const wristY = -P.armLen * 0.94;

        // Delicate harmonic emitter cuff / serene open palm on Elder
        const cuffGrp = new THREE.Group();
        cuffGrp.position.set(s * 0.04, wristY + 0.12, 0.06);
        if (isElder) cuffGrp.rotation.z = s * 0.28;
        const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 16), isElder ? m.gold : m.core);
        cuff.rotation.x = Math.PI / 2;
        cuffGrp.add(cuff);
        if (isElder) {
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), m.core);
          orb.position.set(0, -0.10, 0.10);
          cuffGrp.add(orb);
          rig.corePulseMeshes.push(orb);
        }
        arm.add(cuffGrp);
      });

      // Shimmering Silk Moth Wings & Cymatic Rings per tier
      if (isTeen) {
        [-1, 1].forEach((s) => {
          mountIridescentWing(body, rig, s, [s * 0.22, P.chY + 0.68 * P.chH, -0.24], 1.45, 0.56, 0.42, wingM, m.secondary, 5.8, 0.28);
          mountIridescentWing(body, rig, s, [s * 0.20, P.chY + 0.42 * P.chH, -0.26], 0.95, 0.38, -0.22, wingM, m.armor, 6.2, 0.34);
        });
        mountSonicRing(body, rig, [0, P.chY + 0.58, -0.05], [1.28, 0.18, 0], 0.95, 0.022, m.core, m.secondary, 0.75, 4);
      } else if (isAdult) {
        [-1, 1].forEach((s) => {
          mountIridescentWing(body, rig, s, [s * 0.28, P.chY + 0.74 * P.chH, -0.28], 2.05, 0.82, 0.44, wingM, m.secondary, 4.6, 0.26);
          mountIridescentWing(body, rig, s, [s * 0.24, P.chY + 0.44 * P.chH, -0.30], 1.52, 0.60, -0.26, wingM, m.armor, 5.0, 0.34);
        });
        // Dual tilted floating Cymatic Resonator Rings with harmonic beads
        mountSonicRing(body, rig, [0, P.chY + 0.68, 0.0], [1.32, 0.22, 0], 1.38, 0.028, m.core, m.secondary, 0.65, 6);
        mountSonicRing(body, rig, [0, P.chY + 0.36, 0.0], [1.22, -0.28, 0], 1.15, 0.022, m.wing, m.core, -0.82, 4);
      } else if (isElder) {
        // Elder Canon: Halo cakram suara bercahaya, mahkota emas (di head), jubah sutra bio-fiber, sayap pelangi prismatik, aura Cahaya Inti
        const halo = createSoundDiscHalo(m, 1.16, m.gold);
        halo.position.set(0, chTop + 0.26, -0.44);
        body.add(halo);
        rig.spinners.push({ mesh: halo, dir: 0.52, zSpin: true });

        const cloakGeo = makeCurvedCloak(1.18, 1.92, 2.30, 0.38);
        const cloak = new THREE.Mesh(cloakGeo, m.silkCloak);
        cloak.position.set(0, P.chY + 0.78 * P.chH, -0.36);
        body.add(cloak);

        // Multi-tiered prismatic rainbow wings
        [-1, 1].forEach((s) => {
          mountIridescentWing(body, rig, s, [s * 0.28, P.chY + 0.80 * P.chH, -0.32], 2.28, 0.92, 0.50, wingM, m.gold, 3.8, 0.24);
          mountIridescentWing(body, rig, s, [s * 0.26, P.chY + 0.50 * P.chH, -0.34], 1.78, 0.68, 0.02, wingM, m.core, 4.1, 0.30);
          mountIridescentWing(body, rig, s, [s * 0.22, P.chY + 0.26 * P.chH, -0.36], 1.25, 0.46, -0.38, wingM, m.gold, 4.4, 0.36);
        });

        mountSonicRing(body, rig, [0, P.chY + 0.62, 0.0], [1.34, 0.20, 0], 1.46, 0.028, m.gold, m.core, 0.55, 6);
        addElderCoreLightAura(rig, m);
      }
    }

    function buildMelodyTeenB(m, rig) { buildMelodySilkMothB(m, rig, 'teen'); }
    function buildMelodyAdultB(m, rig) { buildMelodySilkMothB(m, rig, 'adult'); }
    function buildMelodyElderB(m, rig) { buildMelodySilkMothB(m, rig, 'elder'); }


    // =========================================================================
    // PATCH A6 (PART 6/9): PIXEL OPSI A & B, SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Crystal Bee 4D. A = Cyber-Hornet Explorer (male / archive), hex-lattice armor.
    // B = Crystal Queen Swarm (female / matrix), clear crystal armor.
    // Child-safe: no stinger and no blades. The rear lamp is a hex lamp, crown tips and light prisms are rounded.
    // Elder key accessory: floating crystal archive lattice + orbiting cyan light dots + Core Light aura.
    // =========================================================================

    // Hexagon outline points (pointy-top by default)
    function pixelHexPts(r, rot = Math.PI / 2) {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = rot + (i * Math.PI) / 3;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      return pts;
    }

    // Polygon with rounded corners (k = share of each edge used for the rounding)
    function pixelRoundPoly(pts, k = 0.26) {
      const n = pts.length;
      const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const outs = [], ins = [];
      for (let i = 0; i < n; i++) {
        const p = pts[i], pn = pts[(i + 1) % n], pp = pts[(i - 1 + n) % n];
        outs.push(lerp(p, pn, k));
        ins.push(lerp(p, pp, k));
      }
      const s = new THREE.Shape();
      s.moveTo(outs[0][0], outs[0][1]);
      for (let i = 1; i <= n; i++) {
        const j = i % n;
        s.lineTo(ins[j][0], ins[j][1]);
        s.quadraticCurveTo(pts[j][0], pts[j][1], outs[j][0], outs[j][1]);
      }
      return s;
    }

    function pixelHexPlateGeo(r, depth, k = 0.26, bevel = 0.02) {
      return makeBeveledExtrude(pixelRoundPoly(pixelHexPts(r), k), depth, bevel, bevel, 5);
    }

    // Hex frame (ring with a hex hole), lying in the XY plane
    function pixelHexFrameGeo(rOut, rIn, depth) {
      const s = pixelRoundPoly(pixelHexPts(rOut), 0.22);
      const hole = new THREE.Path();
      pixelHexPts(rIn).forEach((p, i) => { if (i === 0) hole.moveTo(p[0], p[1]); else hole.lineTo(p[0], p[1]); });
      hole.closePath();
      s.holes.push(hole);
      const bv = Math.min(depth * 0.3, (rOut - rIn) * 0.3);
      return makeBeveledExtrude(s, depth, bv, bv, 4);
    }

    // Thin hex ring (hex torus), faces +z, pointy-top
    function pixelHexRing(r, tube, mat) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, 6), mat);
      t.rotation.z = Math.PI / 6;
      return t;
    }

    // Rounded light prism along +y from the origin: hex body with a soft glowing round tip (replaces any spike)
    function createLightPrism(len, rad, bodyMat, tipMat) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.62, rad, len * 0.78, 6), bodyMat);
      body.position.y = len * 0.39;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(rad * 0.70, 10, 8), tipMat);
      tip.scale.y = 1.25;
      tip.position.y = len * 0.78 + rad * 0.12;
      g.add(body, tip);
      g.userData.tip = tip;
      return g;
    }

    // Bee abdomen with banding and a soft rear lamp: hex lamp (A) or crystal gem lamp (B). Axis = +y, lamp is userData.tip
    function createPixelAbdomen(m, len, rad, bandMat, kind) {
      const g = createMantisAbdomen(m, len, rad, bandMat, m.armor, 'round');
      const oldTip = g.userData.tip;
      g.remove(oldTip);
      oldTip.geometry.dispose();
      let lamp;
      if (kind === 'A') {
        lamp = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.52, rad * 0.52, rad * 0.30, 6), m.core);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(rad * 0.58, rad * 0.06, 6, 6), bandMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = len * 1.0;
        g.add(rim);
      } else {
        lamp = new THREE.Mesh(new THREE.OctahedronGeometry(rad * 0.46, 0), m.core);
        lamp.scale.set(0.85, 1.25, 0.85);
      }
      lamp.position.y = len * 1.0;
      g.add(lamp);
      g.userData.tip = lamp;
      return g;
    }

    // Crystal wing: faceted rounded outline + inner facet panel. Same rig contract as mountSculptedWing
    function pixelWingShape(L, W) {
      return pixelRoundPoly([
        [0, 0.02], [L * 0.30, W * 0.62], [L * 0.72, W * 0.52], [L, W * 0.10], [L * 0.80, -W * 0.26], [L * 0.34, -W * 0.36], [0, -W * 0.10]
      ], 0.22);
    }

    function mountCrystalWing(parent, rig, s, pos, L, W, tiltZ, mat, facetMat, speed = 5.2, baseSweep = 0.32) {
      const pivot = new THREE.Group();
      pivot.position.set(s * pos[0], pos[1], pos[2]);
      const tilt = new THREE.Group();
      tilt.rotation.z = s * tiltZ;
      pivot.add(tilt);
      const outer = new THREE.Mesh(makeBeveledExtrude(pixelWingShape(L, W), 0.022, 0.012, 0.012, 4), mat);
      if (s < 0) outer.rotation.y = Math.PI;
      tilt.add(outer);
      if (facetMat) {
        const inner = new THREE.Mesh(makeBeveledExtrude(pixelWingShape(L * 0.66, W * 0.50), 0.034, 0.010, 0.010, 4), facetMat);
        if (s < 0) inner.rotation.y = Math.PI;
        inner.position.set(s * L * 0.14, W * 0.05, 0.004);
        tilt.add(inner);
      }
      parent.add(pivot);
      rig.wings.push({ mesh: pivot, side: s, baseRot: s * baseSweep, amp: 0.14, speed });
    }

    // Orbiting cyan / lavender light dots around the body origin (rig.orbiters, direct children of the parent)
    function pixelOrbitDots(parent, rig, m, n, radius, y0, dy, speed, size) {
      for (let i = 0; i < n; i++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(size, 8, 6), i % 3 === 2 ? m.secondary : m.core);
        const a = (i / n) * Math.PI * 2;
        const by = y0 + (i % 3) * dy;
        dot.position.set(Math.cos(a) * radius, by, Math.sin(a) * radius * 0.78);
        parent.add(dot);
        rig.orbiters.push({ mesh: dot, radius, angle: a, speed, baseY: by });
      }
    }

    // Two tiny fireflies circling above an open palm (parent is the arm, so they follow the hand)
    function pixelPalmFireflies(arm, rig, m, s, armLen, armT, count = 2) {
      const holder = new THREE.Group();
      holder.position.set(s * 0.06 * armT, -armLen * 0.93 + 0.14, 0.07);
      arm.add(holder);
      for (let i = 0; i < count; i++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), m.core);
        const a = (i / count) * Math.PI * 2;
        dot.position.set(Math.cos(a) * 0.20, 0.14, Math.sin(a) * 0.16);
        holder.add(dot);
        rig.orbiters.push({ mesh: dot, radius: 0.20, angle: a, speed: 2.4, baseY: 0.14 });
      }
    }

    // Floating hex plate (nano plate): hex slab + hex rim ring. Returns a group (use as floater / spinner)
    function createNanoPlate(m, r) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(pixelHexPlateGeo(r, 0.05), m.armor));
      const rim = pixelHexRing(r * 1.02, r * 0.07, m.secondary);
      rim.position.z = 0.04;
      g.add(rim);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(r * 0.16, 8, 6), m.core);
      dot.position.z = 0.06;
      g.add(dot);
      g.userData.dot = dot;
      return g;
    }

    // Floating crystal shard (gem): rounded elongated octahedron
    function createCrystalShard(m, r) {
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), docGlass(m, 0xe9d5ff, 0xc084fc, 0.7, 0.62));
      gem.scale.set(0.72, 1.45, 0.72);
      return gem;
    }

    // Crystal archive lattice (canon Elder accessory). style 'A': hex tower of frames with data tiles.
    // style 'B': ring of tall crystal tablets around a glowing orb. Origin = centre
    function createArchiveLattice(m, k, style) {
      const g = new THREE.Group();
      const tile = docGlass(m, 0x22d3ee, 0x06b6d4, 0.75, 0.36);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.15 * k, 1), m.core);
      g.add(orb);
      g.userData.orb = orb;
      if (style === 'A') {
        [-0.50, 0, 0.50].forEach((y, i) => {
          const r = (i === 1 ? 0.52 : 0.42) * k;
          const f = new THREE.Mesh(pixelHexFrameGeo(r, r * 0.84, 0.05 * k), m.secondary);
          f.rotation.x = Math.PI / 2;
          f.position.y = y * k;
          g.add(f);
          const pl = new THREE.Mesh(pixelHexPlateGeo(r * 0.80, 0.018 * k, 0.22, 0.006 * k), tile);
          pl.rotation.x = Math.PI / 2;
          pl.position.y = y * k;
          g.add(pl);
        });
        for (let i = 0; i < 6; i++) {
          const a = Math.PI / 2 + (i * Math.PI) / 3;
          const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * k, 0.018 * k, 1.00 * k, 6), m.armor);
          strut.position.set(Math.cos(a) * 0.45 * k, 0, Math.sin(a) * 0.45 * k);
          g.add(strut);
        }
      } else {
        const tabShape = pixelRoundPoly([[0, 0.52], [0.21, 0.22], [0.21, -0.30], [0, -0.52], [-0.21, -0.30], [-0.21, 0.22]], 0.28);
        const tabGeo = makeBeveledExtrude(tabShape, 0.03 * k, 0.01 * k, 0.01 * k, 4);
        tabGeo.scale(k, k, 1);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const tab = new THREE.Mesh(tabGeo, tile);
          tab.position.set(Math.cos(a) * 0.52 * k, 0, Math.sin(a) * 0.52 * k);
          tab.rotation.y = Math.PI / 2 - a;
          g.add(tab);
        }
        [-0.62, 0.62].forEach((y) => {
          const f = new THREE.Mesh(pixelHexFrameGeo(0.62 * k, 0.53 * k, 0.045 * k), m.secondary);
          f.rotation.x = Math.PI / 2;
          f.position.y = y * k;
          g.add(f);
        });
      }
      return g;
    }

    // Crown of rounded light prisms fanned over the cranium (B) and tiara studs (baby)
    function addPixelCrown(head, m, sc, n, len, withGem) {
      const tips = [];
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * 2;
        const L = len * sc * (1 - Math.abs(t) * 0.38);
        const pr = createLightPrism(L, 0.052 * sc, m.secondary, m.core);
        pr.position.set(t * 0.19 * sc, (0.29 - Math.abs(t) * 0.07) * sc, 0.03 * sc);
        pr.rotation.z = -t * 0.52;
        head.add(pr);
        tips.push(pr.userData.tip);
      }
      if (withGem) {
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.060 * sc, 0), m.core);
        gem.scale.set(0.9, 1.3, 0.9);
        gem.position.set(0, 0.215 * sc, 0.275 * sc);
        head.add(gem);
        tips.push(gem);
      }
      return tips;
    }

    // Hex-prism head (A): rounded hex skull, wide hex visor, side hex pods, forehead hex lamp, antennae
    function createPixelBabyHeadA(m, sc, tier = 'baby') {
      const head = new THREE.Group(); head.name = 'IH_HD';
      head.userData.glows = [];
      const isElder = tier === 'elder';
      const r = 0.34 * sc;

      const skull = new THREE.Mesh(
        makeBeveledExtrude(pixelRoundPoly(pixelHexPts(r), 0.26), 0.40 * sc, 0.05 * sc, 0.05 * sc, 6),
        m.armor
      );
      head.add(skull);

      const visor = new THREE.Mesh(
        makeBeveledExtrude(pixelRoundPoly(pixelHexPts(0.27 * sc), 0.26), 0.05 * sc, 0.012 * sc, 0.012 * sc, 4),
        m.visor
      );
      visor.scale.set(1.12, 0.70, 1);
      visor.position.set(0, -0.02 * sc, 0.255 * sc);
      head.add(visor);
      addExpressionFace(head, -0.02 * sc, 0.30 * sc, 0.80 * sc, m);

      [-1, 1].forEach((s) => {
        const pod = new THREE.Mesh(pixelHexPlateGeo(0.115 * sc, 0.05 * sc, 0.26, 0.012 * sc), m.secondary);
        pod.rotation.y = Math.PI / 2;
        pod.position.set(s * 0.33 * sc, -0.01 * sc, 0.0);
        head.add(pod);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.034 * sc, 8, 6), m.core);
        dot.position.set(s * 0.375 * sc, -0.01 * sc, 0.0);
        head.add(dot);
        head.userData.glows.push(dot);
      });

      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.052 * sc, 0.052 * sc, 0.030 * sc, 6), m.core);
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(0, 0.235 * sc, 0.275 * sc);
      head.add(lamp);
      head.userData.glows.push(lamp);

      addAntAntennae(head, sc, m.joint, m.core, [0.10, 0.27, 0.02], 0.85).forEach((b) => head.userData.glows.push(b));

      if (isElder) {
        const halo = pixelHexRing(0.50 * sc, 0.018 * sc, m.core);
        halo.position.set(0, 0.02 * sc, -0.22 * sc);
        head.add(halo);
      }
      return head;
    }

    // Crystal queen head (B): slender cranium, dark face plate, cheek gems, rounded light-prism crown

    // =========================================================================
    // PIXEL OPSI A: CYBER-HORNET EXPLORER
    // =========================================================================
    function buildPixelBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, lav = m.secondary, PI = Math.PI, b = ihBin();

      // Dada lebah: pelat bersegi dan kerah kristal
      const T = [[-0.20, 0.10, 0.09, 0.09], [-0.10, 0.22, 0.20, 0.21], [0.06, 0.29, 0.25, 0.28], [0.22, 0.29, 0.25, 0.28], [0.36, 0.21, 0.19, 0.20], [0.44, 0.12, 0.12, 0.12]];
      b.add(ihLay(ihLoft(T, 18, 10)), fr, [0, 0.72, 0]);
      b.add(ihLay(ihPlate(T, { a: [PI - 1.45, PI + 1.45], u: [1.95, 3.75], t: 0.046, n: 14, k: 4, back: true })), arm, [0, 0.72, 0]);
      b.add(ihLay(ihPlate(T, { a: [PI - 1.30, PI + 1.30], u: [0.70, 1.82], t: 0.042, n: 12, k: 3, back: true })), lav, [0, 0.72, 0]);
      b.add(ihLay(ihPlate(T, { a: [-0.85, 0.85], u: [1.2, 3.7], t: 0.028, n: 8, k: 4, round: 0.10, back: true })), lav, [0, 0.72, 0]);
      for (let i = 0; i < 12; i++) { const t = i / 12 * PI * 2, c = Math.cos(t), s = Math.sin(t); b.add(ihFlat(ihBone([[0, 0.052], [0.45, 0.084, 0.060], [0.88, 0.044, 0.034], [1, 0.014]], [s * 0.13, 0.80 + c * 0.12, 0.30], [s * 0.335, 0.80 + c * 0.315, 0.39], 6, 3)), i % 2 ? lav : m.warmWhite); }
      b.add(ihBone([[0, 0.14], [0.5, 0.12], [1, 0.15]], [0, 0.76, 0.30], [0, 0.92, 0.50], 14, 4), fr);

      // Perut segi enam: lima gelang kristal yang mengecil, lampu heksagon di ujung
      const abd = new THREE.Group(), ab = ihBin(); abd.position.set(0, 0.74, -0.14); abd.rotation.x = -1.42;
      ab.add(ihLoft([[-0.04, 0.09, 0.09, 0.09], [0.10, 0.20, 0.20, 0.20], [0.40, 0.33, 0.33, 0.33], [0.75, 0.22, 0.22, 0.22], [0.98, 0.10, 0.10, 0.10]], 18, 8), fr);
      [[0.03, 0.17, 0.245, 0.355], [0.205, 0.37, 0.385, 0.435], [0.405, 0.57, 0.440, 0.405], [0.605, 0.75, 0.385, 0.300], [0.785, 0.91, 0.275, 0.185]].forEach((q, i) => {
        const d = 0.022; ab.add(ihFlat(ihLoft([[q[0], q[2] - d, q[2] - d, q[2] - d], [q[0] + d, q[2], q[2], q[2]], [q[1] - d, q[3], q[3], q[3]], [q[1], q[3] - d, q[3] - d, q[3] - d]], 6, 3)), i % 2 ? lav : arm);
      });
      ab.into(abd);
      const lamp = new THREE.Mesh(ihFlat(ihLoft([[0.92, 0.150, 0.150, 0.150], [0.97, 0.150, 0.150, 0.150], [1.02, 0.085, 0.085, 0.085]], 6, 2)), m.core); abd.add(lamp); rig.corePulseMeshes.push(lamp);
      body.add(abd);
      b.into(body);

      const head = createPixelHeadA(m, 1.40, 'baby'); head.position.set(0, 1.06, 0.60); body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      [[0.20, 0.60, 0.28, 0.47, 0.65, 0.42, 0.56, 0.58], [0.22, 0.60, 0.08, 0.56, 0.66, 0.07, 0.71, 0.06], [0.19, 0.61, -0.10, 0.50, 0.68, -0.32, 0.64, -0.53]].forEach((q) => ihJointLegs(body, q, 0.90, arm, lav, fr));

      const facet = docGlass(m, 0xa855f7, 0x7e22ce, 0.5, 0.42);
      [-1, 1].forEach((s) => mountCrystalWing(body, rig, s, [0.14, 1.00, -0.02], 1.20, 0.58, 0.62, m.wing, facet, 7.0, 0.36));

      // Bola Cilukba
      const bola = new THREE.Group(), orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 1), m.core), ring = pixelHexRing(0.27, 0.020, lav);
      bola.add(orb, ring); bola.position.set(0.86, 1.14, 0.42); body.add(bola);
      rig.floaters.push({ mesh: bola, baseY: 1.14, amp: 0.12, speed: 3.2 });
      rig.spinners.push({ mesh: ring, dir: 1.4, zSpin: true });
      rig.corePulseMeshes.push(orb);
    }

    // =========================================================================
    // PIXEL OPSI B: CRYSTAL QUEEN SWARM
    // =========================================================================
    function buildPixelBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const fr = ihFrame(m), arm = m.armor, lav = m.secondary, PI = Math.PI, b = ihBin();

      // Lebah anggrek: badan permata bersegi delapan, dada pendek dan kekar
      const T = [[-0.20, 0.11, 0.10, 0.10], [-0.10, 0.24, 0.21, 0.23], [0.06, 0.31, 0.27, 0.30], [0.22, 0.30, 0.26, 0.29], [0.36, 0.20, 0.18, 0.19], [0.42, 0.12, 0.12, 0.12]];
      b.add(ihLay(ihLoft(T, 18, 10)), fr, [0, 0.72, 0]);
      const seg8 = (r0, r1, r2, z0, z1) => ihFlat(ihLoft([[z0, r0, r0, r0], [z0 + 0.03, r1, r1, r1], [z1 - 0.03, r2, r2, r2], [z1, r2 - 0.03, r2 - 0.03, r2 - 0.03]], 8, 3));
      const c1 = seg8(0.20, 0.29, 0.335, -0.14, 0.02), c2 = seg8(0.30, 0.330, 0.270, 0.04, 0.24);
      [[c1, lav], [c2, arm]].forEach((q) => { q[0].rotateY(PI / 8); b.add(ihLay(q[0]), q[1], [0, 0.72, 0]); });
      // Lampu Hati Kristal di dada
      b.add(makeHeartGeo(0.32, 0.07), lav, [0, 0.60, 0.425], [0.12, 0, 0]);
      const heart = new THREE.Mesh(makeHeartGeo(0.245, 0.08), m.core); heart.position.set(0, 0.600, 0.465); heart.rotation.x = 0.12; body.add(heart); rig.corePulseMeshes.push(heart);
      b.add(ihBone([[0, 0.14], [0.5, 0.12], [1, 0.15]], [0, 0.78, 0.26], [0, 0.96, 0.44], 14, 4), fr);

      // Perut permata: empat gelang bersegi yang berputar selang-seling, ujung kristal
      const abd = new THREE.Group(), ab = ihBin(); abd.position.set(0, 0.74, -0.12); abd.rotation.x = -1.20;
      ab.add(ihLoft([[-0.04, 0.09, 0.09, 0.09], [0.10, 0.21, 0.21, 0.21], [0.38, 0.32, 0.32, 0.32], [0.68, 0.20, 0.20, 0.20], [0.82, 0.09, 0.09, 0.09]], 18, 8), fr);
      [[0.04, 0.20, 0.26, 0.375], [0.22, 0.40, 0.400, 0.425], [0.42, 0.59, 0.420, 0.335], [0.61, 0.75, 0.320, 0.200]].forEach((q, i) => { const g = seg8(q[2] - 0.02, q[2], q[3], q[0], q[1]); g.rotateY(i % 2 ? PI / 8 : 0); ab.add(g, i % 2 ? lav : arm); });
      ab.into(abd);
      const lamp = new THREE.Mesh(ihFlat(ihBone([[0, 0.120], [0.35, 0.150], [1, 0.020]], [0, 0.74, 0], [0, 0.98, 0], 8, 2)), m.core); abd.add(lamp); rig.corePulseMeshes.push(lamp);
      body.add(abd);

      // Kepala bersegi dengan mahkota kristal lima bilah
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.13, 0.52);
      const h = ihBin();
      const H = [[-0.310, 0.190, 0.190, 0.170], [-0.230, 0.335, 0.325, 0.290], [-0.080, 0.430, 0.405, 0.385], [0.070, 0.450, 0.415, 0.410], [0.200, 0.400, 0.360, 0.380], [0.290, 0.285, 0.250, 0.280], [0.335, 0.140, 0.120, 0.140], [0.345, 0.045, 0.040, 0.045]].map((q) => [...q, 0, 0, 3.0]);
      ihBabyHead(m, h, head, H, { u: [1.05, 4.05], w: 0.98, rim: lav });
      [0, 0.62, -0.62, 1.24, -1.24].forEach((a, i) => { const l = [0.36, 0.28, 0.28, 0.20, 0.20][i], x = Math.sin(a) * 0.30, z = Math.cos(a) * 0.20; h.add(ihFlat(ihBone([[0, 0.045], [0.35, 0.074, 0.052], [0.82, 0.040, 0.030], [1, 0.012]], [x, 0.24 - Math.abs(a) * 0.03, z], [x * 1.45, 0.27 + l, z * 0.75], 6, 3)), lav); });
      h.add(ihPlate(H, { a: [-0.95, 0.95], u: [4.40, 4.78], t: 0.026, n: 12, k: 2, back: true }), m.gold);
      [1, -1].forEach((s) => {
        h.add(ihFlat(ihDisc(0.165, 0.070, 6)), fr, [s * 0.400, 0.010, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihFlat(ihDisc(0.140, 0.075, 6)), lav, [s * 0.450, 0.010, 0], [0, 0, 0], [s, 1, 1]);
        const l = new THREE.Mesh(ihFlat(ihDisc(0.080, 0.040, 6)), m.core); l.position.set(s * 0.520, 0.010, 0); if (s < 0) l.rotation.y = PI; head.add(l); rig.corePulseMeshes.push(l);
        ihAntenna(h, [s * 0.215, 0.270, -0.080], [s * 0.360, 0.520, -0.100], [s * 0.420, 0.680, -0.020], lav, fr, 0.9);
        const t = new THREE.Mesh(new THREE.OctahedronGeometry(0.060, 0), m.core); t.position.set(s * 0.424, 0.710, -0.008); head.add(t); rig.corePulseMeshes.push(t);
      });
      h.into(head); body.add(head);
      b.into(body);

      [[0.21, 0.60, 0.26, 0.48, 0.64, 0.42, 0.57, 0.58], [0.23, 0.60, 0.06, 0.57, 0.65, 0.05, 0.72, 0.05], [0.20, 0.61, -0.10, 0.51, 0.67, -0.32, 0.65, -0.53]].forEach((q) => ihJointLegs(body, q, 0.88, arm, lav, fr));
      const facet = docGlass(m, 0xe9d5ff, 0xc084fc, 0.5, 0.46);
      [-1, 1].forEach((s) => mountCrystalWing(body, rig, s, [0.14, 1.00, -0.04], 1.15, 0.52, 0.60, m.wing, facet, 7.2, 0.34));
      pixelOrbitDots(body, rig, m, 4, 0.95, 0.95, 0.24, 1.3, 0.045);
    }

    // =========================================================================
    // SHARED BODY FOR TEEN / ADULT / ELDER (both options)
    // =========================================================================
    function buildPixelMecha(m, rig, tier, v) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isA = v === 'A';
      const isElder = tier === 'elder', isAdult = tier === 'adult', isTeen = tier === 'teen';
      const P = (isA ? {
        teen: { legLen: 1.22, legT: 0.64, legX: 0.22, pelW: 0.22, chW: 0.66, chH: 0.76, headS: 0.88, armLen: 1.0, armT: 0.66, armX: 0.50 },
        adult: { legLen: 1.64, legT: 0.88, legX: 0.34, pelW: 0.36, chW: 1.00, chH: 1.04, headS: 1.08, armLen: 1.50, armT: 1.00, armX: 0.90 },
        elder: { legLen: 1.68, legT: 0.84, legX: 0.33, pelW: 0.34, chW: 0.96, chH: 1.04, headS: 1.10, armLen: 1.52, armT: 0.96, armX: 0.88 }
      } : {
        teen: { legLen: 1.26, legT: 0.48, legX: 0.15, pelW: 0.17, chW: 0.52, chH: 0.70, headS: 0.96, armLen: 1.0, armT: 0.48, armX: 0.38 },
        adult: { legLen: 1.74, legT: 0.58, legX: 0.21, pelW: 0.23, chW: 0.76, chH: 1.00, headS: 1.14, armLen: 1.56, armT: 0.58, armX: 0.56 },
        elder: { legLen: 1.78, legT: 0.60, legX: 0.22, pelW: 0.24, chW: 0.80, chH: 1.02, headS: 1.20, armLen: 1.58, armT: 0.60, armX: 0.58 }
      })[tier];
      const legY = P.legLen;
      const chY = legY + (isTeen ? 0.05 : 0.12);
      const chTop = chY + 1.05 * P.chH;
      const armY = chY + 0.88 * P.chH;
      // B: limb frame in lavender instead of dark carbon, so the clear crystal shell reads as crystal
      const mL = isA ? m : Object.assign({}, m, { joint: m.secondary, frame: m.secondary });

      if (isElder) addElderCoreLightAura(rig, m);

      // Legs and pelvis
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(mL, s, P.legLen, P.legT, false);
        leg.position.set(s * P.legX, legY, 0);
        body.add(leg);
      });
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(P.pelW, 0.12, -0.24, P.pelW * 0.9),
        m.armor
      );
      pelvis.position.set(0, legY + 0.04, 0.02);
      body.add(pelvis);

      // B: crystal petal skirt over the hips
      if (!isA) {
        const skA = docGlass(m, 0x22d3ee, 0x0891b2, 0.55, 0.42);
        const skB = docGlass(m, 0xc084fc, 0x9333ea, 0.55, 0.44);
        const cnt = isTeen ? 6 : 8;
        const len = isTeen ? 0.46 : (isAdult ? 0.68 : 0.78);
        addPetalSkirt(body, legY + 0.02, 0.16 + P.pelW * 0.9, cnt, len, isTeen ? 0.12 : 0.15, skA, skB, 0.34, 0);
      }

      const chest = createSculptedChestGroup(m, P.chW, P.chH, false);
      chest.position.set(0, chY, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.15 + P.chW * 0.12, 0.026, 6, 6), m.secondary);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, chY + 0.06, 0);
      body.add(waist);

      // Chest core: hex core + spinning hex frame (A) or crystal heart + spinning hex frame (B)
      const coreZ = 0.06 + 0.19 * P.chW + 0.10;
      const coreY = chY + 0.62 * P.chH;
      const scaleUp = isElder ? 1.25 : 1.0;
      if (isA) {
        const hexCore = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * P.chW * scaleUp + 0.03, 0.17 * P.chW * scaleUp + 0.03, 0.08, 6), m.core);
        hexCore.rotation.x = Math.PI / 2;
        hexCore.position.set(0, coreY, coreZ);
        const frame = pixelHexRing(0.30 * P.chW * scaleUp + 0.04, 0.022, m.secondary);
        frame.position.set(0, coreY, coreZ - 0.01);
        body.add(hexCore, frame);
        rig.spinners.push({ mesh: frame, dir: 1.0, zSpin: true });
        rig.corePulseMeshes.push(hexCore);
        if (isElder) {
          const frame2 = pixelHexRing(0.46 * P.chW + 0.04, 0.016, m.core);
          frame2.position.set(0, coreY, coreZ - 0.02);
          body.add(frame2);
          rig.spinners.push({ mesh: frame2, dir: -0.7, zSpin: true });
        }
      } else {
        const heart = new THREE.Mesh(makeHeartGeo(0.26 * P.chW * scaleUp + 0.14, 0.09), m.core);
        heart.position.set(0, coreY, coreZ + 0.02);
        const frame = pixelHexRing(0.26 * P.chW * scaleUp + 0.16, 0.020, m.secondary);
        frame.position.set(0, coreY, coreZ - 0.01);
        body.add(heart, frame);
        rig.spinners.push({ mesh: frame, dir: -0.9, zSpin: true });
        rig.corePulseMeshes.push(heart);
      }

      // Head
      const head = isA ? createPixelHeadA(m, P.headS, tier) : createPixelHeadB(m, P.headS, tier);
      head.position.set(0, chTop + (isA ? 0.30 : 0.26) * P.headS, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Bee abdomen on the back with the soft rear lamp
      const gLen = isA ? (isTeen ? 0.90 : (isAdult ? 1.15 : 1.10)) : (isTeen ? 1.20 : 1.60);
      const gRad = isA ? (isTeen ? 0.32 : (isAdult ? 0.44 : 0.42)) : (isTeen ? 0.27 : 0.36);
      const gaster = createPixelAbdomen(m, gLen, gRad, m.secondary, isA ? 'A' : 'B');
      gaster.position.set(0, chY + (isA ? 0.62 * P.chH : -0.02), -0.28 * P.chW - (isA ? 0.08 : 0.12));
      gaster.rotation.x = isA ? -2.05 : -2.35;
      body.add(gaster);
      rig.corePulseMeshes.push(gaster.userData.tip);

      // Arms
      let leftArm = null, rightArm = null;
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(mL, s, P.armLen, P.armT, false);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s < 0) leftArm = arm; else rightArm = arm;
        if (isElder) pixelPalmFireflies(arm, rig, m, s, P.armLen, P.armT, 2);
      });

      // Adult A: nano-binder hex shield on the left forearm and a light-prism baton in the right hand
      if (isAdult && isA) {
        const shield = createNanoPlate(m, 0.36);
        shield.position.set(-0.20 * P.armT - 0.04, -P.armLen * 0.60, 0.20 * P.armT + 0.10);
        shield.rotation.y = -0.55;
        leftArm.add(shield);
        rig.corePulseMeshes.push(shield.userData.dot);

        const holder = new THREE.Group();
        holder.position.set(0.06 * P.armT, -P.armLen * 0.93 + 0.02, 0.12);
        holder.rotation.x = Math.PI / 2;
        const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.28, 10), m.joint);
        grip.position.y = -0.06;
        holder.add(grip);
        const baton = createLightPrism(0.78, 0.085, m.secondary, m.core);
        baton.position.y = 0.04;
        holder.add(baton);
        rightArm.add(holder);
        rig.corePulseMeshes.push(baton.userData.tip);
      }

      // Adult B: crystal light scepter in the right hand and fireflies over the left palm
      if (isAdult && !isA) {
        const holder = new THREE.Group();
        holder.position.set(0.06 * P.armT, -P.armLen * 0.93 + 0.04, 0.12);
        holder.rotation.x = -0.12;
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.30, 8), m.secondary);
        rod.position.y = 0.30;
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), m.core);
        gem.scale.set(0.82, 1.30, 0.82);
        gem.position.y = 1.08;
        const gemRing = pixelHexRing(0.15, 0.014, m.secondary);
        gemRing.rotation.x = Math.PI / 2;
        gemRing.rotation.z = 0;
        gemRing.position.y = 0.90;
        holder.add(rod, gem, gemRing);
        rightArm.add(holder);
        rig.corePulseMeshes.push(gem);
        pixelPalmFireflies(leftArm, rig, m, -1, P.armLen, P.armT, 3);
      }

      // Wings (translucent crystal; 2 for teen, 4 for adult / elder)
      const facet = docGlass(m, isA ? 0xa855f7 : 0xe9d5ff, isA ? 0x7e22ce : 0xc084fc, 0.5, 0.44);
      [-1, 1].forEach((s) => {
        if (isTeen) {
          mountCrystalWing(body, rig, s, [0.14, chTop - 0.10, -0.20], 1.30, 0.42, 0.54, m.wing, facet, 7.0, 0.34);
        } else {
          const L = isElder ? 2.30 : 2.05;
          const sp = isElder ? 4.2 : 5.4;
          mountCrystalWing(body, rig, s, [0.20, chTop - 0.12, -0.34], L, L * 0.30, 0.52, m.wing, facet, sp, 0.30);
          mountCrystalWing(body, rig, s, [0.18, chTop - 0.46, -0.36], L * 0.74, L * 0.22, -0.10, m.wing, facet, sp, 0.38);
        }
      });

      // Floating nano plates (A) or crystal shards (B) and orbiting light dots
      if (isTeen) {
        [-1, 1].forEach((s) => {
          const y = chY + 0.74 * P.chH;
          if (isA) {
            const pl = createNanoPlate(m, 0.20);
            pl.position.set(s * 1.06, y, 0.12);
            pl.rotation.y = s * 0.5;
            body.add(pl);
            rig.floaters.push({ mesh: pl, baseY: y, amp: 0.09, speed: 2.4 + (s > 0 ? 0.3 : 0) });
          } else {
            const gm = createCrystalShard(m, 0.15);
            gm.position.set(s * 0.90, y, 0.12);
            body.add(gm);
            rig.floaters.push({ mesh: gm, baseY: y, amp: 0.09, speed: 2.4 + (s > 0 ? 0.3 : 0) });
            rig.spinners.push({ mesh: gm, dir: 0.9 });
          }
        });
        pixelOrbitDots(body, rig, m, isA ? 6 : 8, 1.20, chY + 0.10, 0.34, 1.2, isA ? 0.050 : 0.042);
      } else if (isAdult) {
        [-1, 1].forEach((sd, i) => {
          const y = chY + 0.98 * P.chH;
          if (isA) {
            const pl = createNanoPlate(m, 0.26);
            pl.position.set(sd * 1.62, y, 0.22);
            pl.rotation.y = sd * 0.55;
            body.add(pl);
            rig.floaters.push({ mesh: pl, baseY: y, amp: 0.10, speed: 2.2 + i * 0.35 });
          } else {
            [0, 1].forEach((j) => {
              const gm = createCrystalShard(m, 0.17);
              const yy = y - j * 0.62;
              gm.position.set(sd * (1.30 + j * 0.22), yy, 0.22);
              body.add(gm);
              rig.floaters.push({ mesh: gm, baseY: yy, amp: 0.10, speed: 2.2 + i * 0.35 + j * 0.3 });
              rig.spinners.push({ mesh: gm, dir: 0.8 + j * 0.2 });
            });
          }
        });
        pixelOrbitDots(body, rig, m, isA ? 8 : 11, 1.50, chY - 0.30, 0.42, 1.1, isA ? 0.055 : 0.045);
      } else {
        pixelOrbitDots(body, rig, m, isA ? 12 : 14, 1.62, chY - 0.20, 0.44, 1.0, isA ? 0.058 : 0.048);
      }

      // Elder: fractal light-ring halo behind the back and the crystal archive lattice
      if (isElder) {
        const ring1 = pixelHexRing(1.30, 0.032, m.core);
        ring1.position.set(0, chY + 0.72 * P.chH, -0.64);
        const ring2 = pixelHexRing(0.92, 0.026, m.secondary);
        ring2.position.set(0, chY + 0.72 * P.chH, -0.66);
        body.add(ring1, ring2);
        rig.spinners.push({ mesh: ring1, dir: 0.40, zSpin: true }, { mesh: ring2, dir: -0.65, zSpin: true });

        const lat = createArchiveLattice(m, isA ? 0.95 : 0.90, isA ? 'A' : 'B');
        const lx = isA ? -1.62 : 1.62;
        lat.position.set(lx, chY + 0.55, 0.62);
        lat.rotation.y = isA ? 0.35 : -0.35;
        body.add(lat);
        rig.floaters.push({ mesh: lat, baseY: chY + 0.55, amp: 0.08, speed: 2.0 });
        rig.spinners.push({ mesh: lat, dir: 0.32 });
        rig.corePulseMeshes.push(lat.userData.orb);
      }
    }

    function buildPixelTeenA(m, rig) { buildPixelMecha(m, rig, 'teen', 'A'); }
    function buildPixelAdultA(m, rig) { buildPixelMecha(m, rig, 'adult', 'A'); }
    function buildPixelElderA(m, rig) { buildPixelMecha(m, rig, 'elder', 'A'); }
    function buildPixelTeenB(m, rig) { buildPixelMecha(m, rig, 'teen', 'B'); }
    function buildPixelAdultB(m, rig) { buildPixelMecha(m, rig, 'adult', 'B'); }
    function buildPixelElderB(m, rig) { buildPixelMecha(m, rig, 'elder', 'B'); }

    // =========================================================================
    // PATCH A7 (PART 7/9): NOVA OPSI A & B, SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Cosmic Space Firefly. A = Stellar Graviton Guardian (Male / Astronomer),
    // B = Celestial Aurora Beacon (Female / Starry Night).
    // Child-safe: rounded toy telescopes, soft glowing light spheres & lanterns,
    // no cannons, no flames, no sharp weapons. All parts attached under rig.body
    // so "Orbit Gravitasi" (bodySpin) rotates cleanly within mobile portrait framing.
    // =========================================================================

    let novaNebulaWingTex = null;
    function getNovaNebulaWingTex() {
      if (!novaNebulaWingTex) {
        novaNebulaWingTex = makeCanvasTex(128, (ctx, s) => {
            const g = ctx.createLinearGradient(0, 0, s, s);
            g.addColorStop(0.00, '#1e1b4b');
            g.addColorStop(0.38, '#4f46e5');
            g.addColorStop(0.72, '#9333ea');
            g.addColorStop(1.00, '#fbbf24');
            ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.42)'; ctx.lineWidth = 1.3;
            for (let i = 1; i <= 5; i++) {
              ctx.beginPath(); ctx.moveTo(0, s * 0.5); ctx.quadraticCurveTo(s * 0.5, (i / 6) * s, s, (i / 6) * s); ctx.stroke();
            }
            // Deterministic star speckles for consistent starry nebula sheen
            ctx.fillStyle = '#fef08a';
            for (let i = 0; i < 28; i++) {
              const sx = ((i * 37 + 13) % 118) + 5;
              const sy = ((i * 53 + 29) % 118) + 5;
              const sr = (i % 3 === 0) ? 2.0 : 1.1;
              ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
            }
        });
        try { sharedTextures.add(novaNebulaWingTex); } catch (e) { /* ignore */ }
      }
      return novaNebulaWingTex;
    }

    function makeNovaNebulaWingMat(m, isB = false, isElder = false) {
      if (isSilhouette) return m.armor;
      const t = getNovaNebulaWingTex();
      return new THREE.MeshStandardMaterial({
          map: t,
          emissive: isB ? 0x8b5cf6 : 0x3b82f6,
          emissiveMap: t,
          emissiveIntensity: isElder ? 0.58 : 0.44,
          transparent: true,
          opacity: isElder ? 0.88 : 0.78,
          roughness: 0.22,
          metalness: 0.14,
          side: THREE.DoubleSide,
          depthWrite: false
      });
    }

    function novaBrassMat(m) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({
          color: 0xb87312,
          emissive: 0x78350f,
          emissiveIntensity: 0.22,
          metalness: 0.80,
          roughness: 0.24
      });
    }

    // Rounded toy orbital telescope (child-safe: chamfered rings & glowing soft lens dome)
    function createNovaToyTelescope(m, scale = 1.0) {
      const g = new THREE.Group();
      const brass = novaBrassMat(m);
      const barrel = new THREE.Mesh(
        makeLatheProfile([
            [0.065 * scale, -0.30 * scale],
            [0.095 * scale, -0.18 * scale],
            [0.115 * scale, 0.12 * scale],
            [0.145 * scale, 0.26 * scale],
            [0.132 * scale, 0.32 * scale]
          ], 14),
        m.armor
      );
      barrel.rotation.x = Math.PI / 2;
      g.add(barrel);
      [-0.14, 0.10, 0.28].forEach((z, idx) => {
          const r = (0.102 + idx * 0.022) * scale;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.016 * scale, 6, 16), idx === 2 ? m.gold : brass);
          ring.position.z = z * scale;
          g.add(ring);
      });
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.118 * scale, 12, 10), m.core);
      lens.scale.set(1, 1, 0.42);
      lens.position.z = 0.32 * scale;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.068 * scale, 10, 8), brass);
      cap.scale.set(1, 1, 0.5);
      cap.position.z = -0.30 * scale;
      g.add(lens, cap);
      g.userData.lens = lens;
      return g;
    }

    // Warm firefly photon lantern (soft glowing bulb inside brass/gold cage rings)
    function createNovaPhotonLantern(m, scale = 1.0, withCage = true) {
      const g = new THREE.Group();
      const brass = novaBrassMat(m);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16 * scale, 14, 12), m.core);
      bulb.scale.set(1.0, 1.15, 1.0);
      g.add(bulb);
      if (withCage) {
        const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * scale, 0.13 * scale, 0.07 * scale, 12), brass);
        capTop.position.y = 0.18 * scale;
        const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * scale, 0.06 * scale, 0.06 * scale, 12), brass);
        capBot.position.y = -0.18 * scale;
        g.add(capTop, capBot);
        [0, Math.PI / 2].forEach((ry) => {
            const arc = new THREE.Mesh(new THREE.TorusGeometry(0.19 * scale, 0.015 * scale, 6, 18), m.gold);
            arc.rotation.y = ry;
            g.add(arc);
        });
      }
      g.userData.core = bulb;
      return g;
    }

    // Brass astrolabe / orbital compass (crossed rings + star bead)
    function createNovaAstrolabe(m, radius = 0.24) {
      const g = new THREE.Group();
      const brass = novaBrassMat(m);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.08, 6, 20), brass);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.72, radius * 0.06, 6, 18), m.gold);
      r2.rotation.x = Math.PI / 2.2;
      const bead = new THREE.Mesh(new THREE.OctahedronGeometry(radius * 0.24, 0), m.core);
      g.add(r1, r2, bead);
      g.userData.core = bead;
      return g;
    }

    // Floating holographic star map (Canon Nova Elder Key Accessory, uses m.holo)
    function createNovaStarMap(m, scale = 1.0) {
      const g = new THREE.Group();
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.30 * scale, 10, 8), m.holo);
      const eqRing = new THREE.Mesh(new THREE.TorusGeometry(0.42 * scale, 0.016 * scale, 6, 24), m.gold);
      eqRing.rotation.x = Math.PI / 2.4;
      const coreStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.095 * scale, 0), m.core);
      g.add(globe, eqRing, coreStar);
      const starGeo = new THREE.OctahedronGeometry(0.036 * scale, 0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const st = new THREE.Mesh(starGeo, m.core);
        st.position.set(Math.cos(a) * 0.38 * scale, Math.sin(a * 2) * 0.14 * scale, Math.sin(a) * 0.38 * scale);
        g.add(st);
      }
      g.userData.core = coreStar;
      return g;
    }

    // Constellation halo ring with glowing star beads (visible when spinning)
    function createNovaConstellationHalo(m, radius, count, ringMat, starMat) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.TorusGeometry(radius, Math.max(0.014, radius * 0.025), 6, 28), ringMat));
      const beadGeo = new THREE.OctahedronGeometry(Math.max(0.032, radius * 0.065), 0);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const b = new THREE.Mesh(beadGeo, starMat);
        b.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
        g.add(b);
      }
      return g;
    }

    // Glowing spiral galaxy disc (for Nova Elder Opsi B: 3 spiral galaxies)
    function createNovaSpiralGalaxy(m, radius = 0.48, accentMat = null) {
      const g = new THREE.Group();
      const discMat = docGlass(m, 0x818cf8, 0x6366f1, 0.55, 0.38);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(radius, 22), discMat);
      const center = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.24, 10, 8), m.core);
      center.scale.set(1, 1, 0.45);
      g.add(disc, center);
      const armMat = accentMat || m.gold;
      [0, Math.PI].forEach((offset) => {
          const pts = [];
          for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const ang = offset + u * Math.PI * 1.65;
            const r = radius * (0.14 + u * 0.84);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r, 0.015]);
          }
          g.add(new THREE.Mesh(makeCurvedHorn(pts, radius * 0.055, radius * 0.014, 14, 6), armMat));
      });
      g.userData.core = center;
      return g;
    }

    // Nova Head A (Stellar Graviton Guardian): astronomer dome, brass star goggles, star-tip antennae

    // Nova Head B (Celestial Aurora Beacon): starry tiara, crescent crest, glowing star antennae

    // =========================================================================
    // NOVA OPSI A: STELLAR GRAVITON GUARDIAN (BABY -> ELDER)
    // =========================================================================
    // Perut kunang-kunang: tiap ruas punya jendela cahaya yang melingkar, punggung zirah, dan bingkai logam tipis.
    // Cahayanya mengalir dari pangkal ke ujung (lihat nyalakanLentera), jadi ruasnya tidak lagi membesar dan mengecil.
    function perutLentera(m, rig, tail, G, ruas, punggung, bingkai, t) {
      const PI = Math.PI, b = ihBin();
      rig.lentera = [];
      ruas.forEach(([a, z], i) => {
        const kaca = m.core.clone();
        if (kaca.emissive) { kaca.color.setHex(0xe08a12); kaca.emissive.setHex(0xff8a0a); kaca.roughness = 0.22; rig.lentera.push({ mat: kaca, urut: i }); }
        const d = z - a, isi = ihBin();
        [0, 1, 2].forEach((k) => isi.add(ihPlate(G, { a: [-PI, PI], u: [a + d * (0.02 + k * 0.29), a + d * (0.31 + k * 0.29)], t: t * 0.86, n: 16, k: 1, back: true, sink: 0.1 }), kaca));   // tiga rusuk kaca
        isi.into(tail);
        b.add(ihPlate(G, { a: [-0.62, 0.62], u: [(c) => a + d * (0.02 + 0.10 * Math.pow(Math.abs(c * 2 - 1), 2)), (c) => z - d * (0.05 + 0.28 * Math.pow(Math.abs(c * 2 - 1), 2))], t: t * 1.45, n: 10, k: 3, round: 0.08, back: true }), punggung);
        b.add(ihPlate(G, { a: [-PI, PI], u: [z - d * 0.10, z + 0.06], t: t * 1.25, n: 20, k: 1, back: true, sink: 0.6 }), bingkai);
      });
      b.into(tail);
      nyalakanLentera(rig, 0);
    }
    function nyalakanLentera(rig, t, kuat) {
      if (!rig.lentera) return;
      rig.lentera.forEach((l) => {
        const g = kuat === undefined ? Math.pow(0.5 + 0.5 * Math.sin(t * 2.1 - l.urut * 0.85), 1.6) : kuat;
        l.mat.emissiveIntensity = (isSuperGear ? 1.5 : 1) * (0.10 + 0.72 * g);
      });
    }

    function buildNovaBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const brass = novaBrassMat(m), wingMat = makeNovaNebulaWingMat(m, false, false), fr = ihFrame(m), arm = m.armor, PI = Math.PI, b = ihBin();

      // Badan kunang-kunang: lonjong dan ramping, seperti baju antariksa
      const S = [[0.24, 0.15, 0.14, 0.14], [0.33, 0.27, 0.25, 0.24], [0.50, 0.33, 0.30, 0.28], [0.68, 0.32, 0.28, 0.28], [0.86, 0.35, 0.30, 0.31], [0.98, 0.29, 0.26, 0.27], [1.06, 0.17, 0.16, 0.16]].map((q) => [...q, 0, 0, 2.2]);
      b.add(ihLoft(S, 20, 13), fr);
      b.add(ihPlate(S, { a: [-1.20, 1.20], u: [(c) => 3.15 - 0.40 * Math.sin(PI * c), 5.35], t: 0.046, n: 14, k: 5, round: 0.05, back: true }), arm);
      [0, 1, 2].forEach((i) => b.add(ihPlate(S, { a: [-1.10 + 0.08 * (2 - i), 1.10 - 0.08 * (2 - i)], u: [(c) => 0.62 + i * 0.72 - 0.30 * Math.sin(PI * c), (c) => 1.22 + i * 0.72 - 0.30 * Math.sin(PI * c)], t: 0.036, n: 12, k: 2, back: true }), i === 1 ? brass : arm));
      b.add(ihLens(0.110, 0.055), brass, [0, 0.845, 0.290]);
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.082, 0), m.core); star.scale.z = 0.6; star.position.set(0, 0.845, 0.355); body.add(star); rig.corePulseMeshes.push(star);

      // Dua tutup sayap panjang di punggung, sedikit terbuka
      const E = [[-0.70, 0.06, 0.06, 0.06], [-0.58, 0.17, 0.12, 0.12], [-0.30, 0.27, 0.16, 0.18], [0.0, 0.30, 0.18, 0.20], [0.14, 0.24, 0.15, 0.16], [0.20, 0.13, 0.09, 0.09]];
      [1, -1].forEach((s) => {
        const o = [s * 0.055, 0.88, -0.27], rt = [0.42, 0, s * 0.17];
        const kc = ihBin();
        kc.add(ihPlate(E, { a: [PI - 1.75, PI + 0.12], u: [0.15, 4.75], t: 0.040, n: 12, k: 10, round: 0.05, back: true }), arm, o, rt, [s, 1, 1]);
        kc.add(ihPlate(E, { a: [PI - 0.98, PI - 0.72], u: [0.7, 4.3], t: 0.058, n: 3, k: 8, round: 0.2, back: true }), brass, o, rt, [s, 1, 1]);
        cangkangBerengsel(rig, body, kc, s, [s * 0.12, 1.02, -0.27]);
        mountIridescentWing(body, rig, s, [0.20, 0.94, -0.24], 0.72, 0.28, 0.40, wingMat, m.gold, 7.6, 0.40);
      });

      // Perut dengan tiga ruas lentera yang menyala
      const G = [[0, 0.09, 0.09, 0.09], [0.07, 0.17, 0.15, 0.16], [0.24, 0.225, 0.19, 0.20], [0.44, 0.22, 0.18, 0.19], [0.62, 0.165, 0.14, 0.15], [0.74, 0.085, 0.075, 0.08], [0.77, 0.035, 0.03, 0.03]];
      const tail = ihTail(G, [[0.55, 1.50, arm], [1.62, 2.40, brass]], fr, null, { t: 0.036 });
      perutLentera(m, rig, tail, G, [[2.50, 3.36], [3.46, 4.20], [4.30, 4.98]], arm, brass, 0.040);
      tail.position.set(0, 0.50, -0.14); tail.rotation.x = -1.72; body.add(tail);

      b.add(ihBone([[0, 0.135], [0.5, 0.115], [1, 0.14]], [0, 1.02, 0], [0, 1.13, 0.04], 14, 3), fr);

      // Kepala di bawah tudung lebar, ciri khas kunang-kunang
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.31, 0.08);
      const h = ihBin();
      const H = [[-0.310, 0.150, 0.180, 0.140], [-0.235, 0.290, 0.320, 0.260], [-0.100, 0.405, 0.420, 0.380], [0.050, 0.440, 0.440, 0.430], [0.190, 0.410, 0.395, 0.420], [0.300, 0.310, 0.285, 0.330], [0.370, 0.170, 0.150, 0.180], [0.388, 0.050, 0.045, 0.050]].map((q) => [...q, 0, 0, 2.2]);
      ihBabyHead(m, h, head, H, { u: [1.15, 4.20], w: 1.00, rim: brass });
      const K = [[-0.16, 0.445, 0.40, 0.445], [0.02, 0.520, 0.50, 0.500], [0.17, 0.535, 0.56, 0.495], [0.31, 0.440, 0.50, 0.410], [0.42, 0.270, 0.30, 0.250], [0.465, 0.060, 0.06, 0.060]].map((q) => [...q, -0.02, 0, 2.2]);
      h.add(ihPlate(K, { a: [-PI, PI], u: [(c) => 2.72 - 2.55 * Math.pow(Math.abs(c * 2 - 1), 0.62), 4.72], t: 0.036, n: 34, k: 7, back: true, sink: 0.2 }), arm);
      h.add(ihPlate(K, { a: [-PI, PI], u: [(c) => 2.62 - 2.55 * Math.pow(Math.abs(c * 2 - 1), 0.62), (c) => 2.86 - 2.55 * Math.pow(Math.abs(c * 2 - 1), 0.62)], t: 0.052, n: 34, k: 1, back: true, sink: 0.6 }), brass);
      h.add(ihDisc(0.095, 0.045, 18), brass, [0, 0.440, -0.02], [0, 0, PI / 2]);
      [1, -1].forEach((s) => {
        ihAntenna(h, [s * 0.170, 0.415, 0.110], [s * 0.270, 0.610, 0.150], [s * 0.310, 0.760, 0.080], brass, fr, 0.95);
        const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.070, 0), m.core); st.position.set(s * 0.315, 0.800, 0.062); head.add(st); rig.corePulseMeshes.push(st);
      });
      h.into(head); body.add(head);
      b.into(body);

      const lamp = createNovaPhotonLantern(m, 0.74, true);
      const arms = ihArmKit(rig, body, [0.400, 0.86, 0.04], 0.90, arm, m.gold, fr);
      lamp.position.set(0.075, -0.70, 0.235); arms[0].add(lamp); rig.corePulseMeshes.push(lamp.userData.core);
      ihBootLegs(body, 0.185, 0.35, 0.03, 0.98, arm, brass, fr);
    }

    // =========================================================================
    // NOVA OPSI B: CELESTIAL AURORA BEACON (BABY -> ELDER)
    // =========================================================================
    function buildNovaBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeNovaNebulaWingMat(m, true, false), fr = ihFrame(m), arm = m.armor, sec = m.secondary, PI = Math.PI, b = ihBin();

      // Lalat renda: badan ramping melayang, jubah pendek berbentuk bintang
      const S = [[0.42, 0.12, 0.12, 0.12], [0.50, 0.215, 0.20, 0.20], [0.66, 0.270, 0.245, 0.250], [0.82, 0.275, 0.245, 0.255], [0.98, 0.315, 0.270, 0.280], [1.08, 0.255, 0.225, 0.235], [1.15, 0.145, 0.14, 0.14]].map((q) => [...q, 0, 0, 2.2]);
      b.add(ihLoft(S, 20, 13), fr);
      b.add(ihPlate(S, { a: [-1.15, 1.15], u: [(c) => 2.55 + 0.75 * Math.pow(Math.abs(c * 2 - 1), 1.5), 5.4], t: 0.044, n: 14, k: 6, round: 0.06, back: true }), arm);
      b.add(ihPlate(S, { a: [PI - 1.50, PI + 1.50], u: [1.0, 5.4], t: 0.040, n: 14, k: 7, round: 0.06, back: true }), arm);
      b.add(ihPlate(S, { a: [-1.0, 1.0], u: [0.85, (c) => 2.38 + 0.75 * Math.pow(Math.abs(c * 2 - 1), 1.5)], t: 0.034, n: 12, k: 4, round: 0.10, back: true }), sec);
      b.add(ihLens(0.105, 0.050), m.gold, [0, 0.905, 0.265]);
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.078, 0), m.core); star.scale.z = 0.6; star.position.set(0, 0.905, 0.325); body.add(star); rig.corePulseMeshes.push(star);
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + PI / 2; b.add(ihLeaf(0.36, 0.155, 0.036, { n: 9, peak: 0.42, rise: -0.13, arch: 0.03, cup: 0.02, root: 0.5 }), i % 2 ? arm : sec, [Math.cos(a) * 0.12, 0.670, -Math.sin(a) * 0.12], [0, a, -0.42]); }

      // Ekor cahaya: tiga ruas menyala yang mengecil
      const G = [[0, 0.080, 0.080, 0.080], [0.07, 0.145, 0.135, 0.140], [0.22, 0.175, 0.160, 0.165], [0.40, 0.145, 0.130, 0.135], [0.56, 0.090, 0.082, 0.085], [0.66, 0.040, 0.036, 0.036]];
      const tail = ihTail(G, [[0.55, 1.35, arm]], fr, null, { t: 0.032 });
      perutLentera(m, rig, tail, G, [[1.46, 2.34], [2.46, 3.28], [3.40, 4.16]], arm, sec, 0.034);
      tail.position.set(0, 0.60, -0.10); tail.rotation.x = -2.05; body.add(tail);
      b.add(ihBone([[0, 0.125], [0.5, 0.105], [1, 0.130]], [0, 1.10, 0], [0, 1.23, 0.04], 14, 3), fr);

      // Kepala tetes air: meruncing ke belakang atas, antena panjang
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.42, 0.08);
      const h = ihBin();
      const H = [[-0.305, 0.150, 0.180, 0.140, 0], [-0.230, 0.290, 0.320, 0.260, 0], [-0.095, 0.405, 0.415, 0.385, 0], [0.050, 0.430, 0.425, 0.440, 0], [0.190, 0.385, 0.355, 0.440, -0.02], [0.305, 0.275, 0.230, 0.360, -0.05], [0.385, 0.140, 0.110, 0.215, -0.10], [0.410, 0.045, 0.035, 0.060, -0.16]].map((q) => [...q, 0, 2.15]);
      ihBabyHead(m, h, head, H, { u: [1.15, 4.10], w: 1.00, rim: m.gold });
      h.add(ihPlate(H, { a: [-0.40, 0.40], u: [4.45, 6.4], t: 0.038, n: 8, k: 6, round: 0.14, back: true }), sec);
      [1, -1].forEach((s) => {
        h.add(ihPlate(H, { a: [0.50, 1.60], u: [4.45, 6.3], t: 0.032, n: 9, k: 6, round: 0.12, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihPlate(H, { a: [1.75, 3.05], u: [1.4, 6.2], t: 0.034, n: 12, k: 8, round: 0.08, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihDisc(0.105, 0.055, 18), m.gold, [s * 0.395, 0.010, -0.010], [0, 0, 0], [s, 1, 1]);
        ihAntenna(h, [s * 0.160, 0.340, 0.040], [s * 0.270, 0.560, 0.060], [s * 0.345, 0.735, -0.040], sec, fr, 0.9);
        const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 0), m.core); st.position.set(s * 0.352, 0.770, -0.058); head.add(st); rig.corePulseMeshes.push(st);
      });
      h.into(head); body.add(head);
      b.into(body);

      const halo = createNovaConstellationHalo(m, 0.36, 5, m.gold, m.core);
      halo.rotation.x = PI / 2.3; halo.position.set(0, 2.04, 0.02); body.add(halo);
      rig.spinners.push({ mesh: halo, dir: 1.1, zSpin: true });
      rig.floaters.push({ mesh: halo, baseY: 2.04, amp: 0.06, speed: 2.6 });
      [-1, 1].forEach((s) => {
        mountIridescentWing(body, rig, s, [0.18, 1.04, -0.24], 0.92, 0.38, 0.50, wingMat, m.gold, 8.2, 0.36);
        mountIridescentWing(body, rig, s, [0.16, 0.84, -0.26], 0.66, 0.26, -0.14, wingMat, sec, 8.2, 0.42);
      });
      ihArmKit(rig, body, [0.355, 0.96, 0.04], 0.78, arm, sec, fr);
      ihHoverLegs(body, [0.125, 0.52, 0.06, 0.055, 0.40], 1.0, arm, sec, fr);
      for (let i = 0; i < 4; i++) {
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), m.core), a = (i / 4) * PI * 2, by = 0.50 + (i % 3) * 0.32;
        orb.position.set(Math.cos(a) * 0.84, by, Math.sin(a) * 0.66); body.add(orb);
        rig.orbiters.push({ mesh: orb, radius: 0.84, angle: a, speed: 1.5, baseY: by });
      }
    }

    // =========================================================================
    // SHARED SCULPTED BODY FOR NOVA TEEN / ADULT / ELDER (OPSI A & B)
    // =========================================================================
    function buildNovaMecha(m, rig, tier, v) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isA = v === 'A';
      const isTeen = tier === 'teen', isAdult = tier === 'adult', isElder = tier === 'elder';
      const brass = novaBrassMat(m);
      const wingMat = makeNovaNebulaWingMat(m, !isA, isElder);

      const P = (isA ? {
          teen: { legLen: 1.20, legT: 0.68, legX: 0.22, pelW: 0.22, chW: 0.72, chH: 0.78, headS: 0.88, armLen: 1.00, armT: 0.68, armX: 0.52 },
          adult: { legLen: 1.58, legT: 1.04, legX: 0.34, pelW: 0.38, chW: 1.12, chH: 1.06, headS: 1.06, armLen: 1.44, armT: 1.04, armX: 0.86 },
          elder: { legLen: 1.66, legT: 0.96, legX: 0.32, pelW: 0.34, chW: 1.04, chH: 1.08, headS: 1.10, armLen: 1.46, armT: 0.96, armX: 0.84 }
        } : {
          teen: { legLen: 1.24, legT: 0.50, legX: 0.16, pelW: 0.18, chW: 0.56, chH: 0.72, headS: 0.90, armLen: 0.98, armT: 0.50, armX: 0.40 },
          adult: { legLen: 1.72, legT: 0.64, legX: 0.22, pelW: 0.24, chW: 0.80, chH: 1.00, headS: 1.04, armLen: 1.48, armT: 0.64, armX: 0.58 },
          elder: { legLen: 1.76, legT: 0.66, legX: 0.23, pelW: 0.25, chW: 0.84, chH: 1.04, headS: 1.10, armLen: 1.52, armT: 0.66, armX: 0.62 }
      })[tier];

      const legY = P.legLen;
      const chY = legY + (isTeen ? 0.05 : 0.12);
      const chTop = chY + 1.05 * P.chH;
      const armY = chY + 0.86 * P.chH;

      // Canon Elder: Cahaya Inti Mandala & Aura (userData.isAura = true)
      if (isElder) addElderCoreLightAura(rig, m);

      // Legs & Pelvis
      [-1, 1].forEach((s) => {
          const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, false);
          leg.position.set(s * P.legX, legY, 0);
          body.add(leg);
      });
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(P.pelW, 0.12, -0.24, P.pelW * 0.9),
        m.armor
      );
      pelvis.position.set(0, legY + 0.04, 0.02);
      body.add(pelvis);

      // Opsi B Adult & Elder: starry nebula petal skirt
      if (!isA && !isTeen) {
        addPetalSkirt(body, legY + 0.02, 0.20 + P.pelW * 0.9, 8, isElder ? 0.88 : 0.72, 0.16, m.armor, isElder ? m.gold : m.secondary, 0.34, 0);
      }

      // Sculpted Chest
      const chest = createSculptedChestGroup(m, P.chW, P.chH, false);
      chest.position.set(0, chY, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.16 + P.chW * 0.12, 0.028, 8, 22), isElder ? m.gold : brass);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, chY + 0.06, 0);
      body.add(waist);

      // Photon Reactor Chest Core
      const coreY = chY + 0.60 * P.chH;
      const coreZ = 0.06 + 0.19 * P.chW + 0.11;
      const coreOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14 * P.chW + 0.04, 14, 12), m.core);
      coreOrb.position.set(0, coreY, coreZ);
      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.24 * P.chW + 0.05, 0.024, 8, 24), isElder ? m.gold : brass);
      coreRing.position.set(0, coreY, coreZ - 0.01);
      body.add(coreOrb, coreRing);
      rig.corePulseMeshes.push(coreOrb);
      rig.spinners.push({ mesh: coreRing, dir: isA ? 0.85 : -0.85, zSpin: true });

      // Head
      const head = isA ? createNovaHeadA(m, P.headS, tier) : createNovaHeadB(m, P.headS, tier);
      head.position.set(0, chTop + 0.26 * P.headS, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Firefly photon lantern abdomen / belt lantern
      if (isA) {
        const lanternScale = isTeen ? 0.85 : (isAdult ? 1.15 : 1.05);
        const beltLantern = createNovaPhotonLantern(m, lanternScale, true);
        beltLantern.position.set(isElder ? -0.44 : 0, chY + (isElder ? 0.08 : 0.12), isElder ? 0.34 : 0.28 * P.chW + 0.08);
        body.add(beltLantern);
        rig.corePulseMeshes.push(beltLantern.userData.core);

        // Back firefly tail lantern
        const gaster = createMantisAbdomen(m, isTeen ? 0.85 : 1.15, isTeen ? 0.28 : 0.38, isElder ? m.gold : brass, m.armor, 'round');
        gaster.position.set(0, chY + 0.40 * P.chH, -0.28 * P.chW - 0.10);
        gaster.rotation.x = -2.15;
        body.add(gaster);
        rig.corePulseMeshes.push(gaster.userData.tip);
      } else if (isElder) {
        // Elder B mandatory belt photon lantern
        const beltLantern = createNovaPhotonLantern(m, 0.95, true);
        beltLantern.position.set(-0.42, chY + 0.08, 0.32);
        body.add(beltLantern);
        rig.corePulseMeshes.push(beltLantern.userData.core);
      }

      // Arms
      let leftArm = null, rightArm = null;
      [-1, 1].forEach((s) => {
          const arm = createSculptedMechaArm(m, s, P.armLen, P.armT, false);
          arm.position.set(s * P.armX, armY, 0);
          body.add(arm);
          rig.arms.push({ mesh: arm, side: s });
          if (s < 0) leftArm = arm; else rightArm = arm;

          // Adult A: soft gravitational pulse spheres in both hands (inside child group of arm)
          if (isAdult && isA) {
            const gravHolder = new THREE.Group();
            gravHolder.position.set(s * 0.06 * P.armT, -P.armLen * 0.96, 0.16);
            const gravOrb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), docGlass(m, 0x93c5fd, 0xfde047, 0.72, 0.62));
            const gravRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 6, 20), m.gold);
            gravRing.rotation.x = Math.PI / 2.4;
            gravHolder.add(gravOrb, gravRing);
            arm.add(gravHolder);
            rig.corePulseMeshes.push(gravOrb);
            rig.spinners.push({ mesh: gravRing, dir: s * 1.6 });
          }
      });

      // --- TIER-SPECIFIC ACCESSORIES, TELESCOPES, WINGS & ELDER FEATURES ---
      if (isTeen) {
        if (isA) {
          // Teen A: brass astrolabe + orbital compass + mini toy telescope + developing wings
          const astro = createNovaAstrolabe(m, 0.24);
          astro.position.set(-0.50, chY + 0.16, 0.26);
          body.add(astro);
          rig.spinners.push({ mesh: astro, dir: 0.9 });
          rig.corePulseMeshes.push(astro.userData.core);

          const miniScope = createNovaToyTelescope(m, 0.82);
          miniScope.position.set(0.46, chTop - 0.04, 0.12);
          miniScope.rotation.x = -0.18;
          body.add(miniScope);
          rig.corePulseMeshes.push(miniScope.userData.lens);

          [-1, 1].forEach((s) => {
              mountIridescentWing(body, rig, s, [0.18, chTop - 0.14, -0.24], 1.18, 0.44, 0.48, wingMat, brass, 6.4, 0.34);
          });
        } else {
          // Teen B: star-mapper orbital rings encircling body + floating cosmic tracking compass
          const orbRing1 = createNovaConstellationHalo(m, 0.98, 6, m.gold, m.core);
          orbRing1.rotation.set(Math.PI / 2.35, 0.22, 0);
          orbRing1.position.set(0, chY + 0.45 * P.chH, 0);
          const orbRing2 = createNovaConstellationHalo(m, 0.78, 4, m.secondary, m.core);
          orbRing2.rotation.set(Math.PI / 2.1, -0.35, 0);
          orbRing2.position.set(0, chY + 0.30 * P.chH, 0);
          body.add(orbRing1, orbRing2);
          rig.spinners.push({ mesh: orbRing1, dir: 0.65, zSpin: true }, { mesh: orbRing2, dir: -0.9, zSpin: true });

          const compass = createNovaAstrolabe(m, 0.26);
          compass.position.set(0.92, chY + 0.56, 0.34);
          body.add(compass);
          rig.floaters.push({ mesh: compass, baseY: chY + 0.56, amp: 0.09, speed: 2.4 });
          rig.spinners.push({ mesh: compass, dir: 1.1 });
          rig.corePulseMeshes.push(compass.userData.core);

          [-1, 1].forEach((s) => {
              mountIridescentWing(body, rig, s, [0.16, chTop - 0.12, -0.22], 1.32, 0.50, 0.50, wingMat, m.gold, 6.2, 0.32);
          });
        }
        pixelOrbitDots(body, rig, m, 6, 1.18, chY + 0.12, 0.32, 1.1, 0.042);
      } else if (isAdult) {
        if (isA) {
          // Adult A: twin shoulder orbital toy telescopes + starry nebula wings
          [-1, 1].forEach((s) => {
              const scope = createNovaToyTelescope(m, 1.15);
              scope.position.set(s * 0.78, chTop + 0.14, -0.04);
              scope.rotation.x = -0.10;
              body.add(scope);
              rig.corePulseMeshes.push(scope.userData.lens);

              mountIridescentWing(body, rig, s, [0.28, chTop - 0.10, -0.36], 1.92, 0.68, 0.48, wingMat, m.gold, 4.8, 0.30);
              mountIridescentWing(body, rig, s, [0.24, chTop - 0.46, -0.38], 1.38, 0.48, -0.18, wingMat, brass, 5.0, 0.36);
          });
        } else {
          // Adult B: translucent starry nebula wing-cloak + multi-layered starlight prism wings + constellation halo
          const cloak = new THREE.Mesh(makeCurvedCloak(1.02, 1.82, 2.32, 0.34), m.nebula);
          cloak.position.set(0, chY + 0.10, -0.36);
          body.add(cloak);

          const halo = createNovaConstellationHalo(m, 0.92, 8, m.gold, m.core);
          halo.position.set(0, chTop + 0.24, -0.38);
          body.add(halo);
          rig.spinners.push({ mesh: halo, dir: 0.55, zSpin: true });

          [-1, 1].forEach((s) => {
              mountIridescentWing(body, rig, s, [0.24, chTop - 0.06, -0.34], 2.02, 0.74, 0.52, wingMat, m.gold, 4.6, 0.28);
              mountIridescentWing(body, rig, s, [0.22, chTop - 0.44, -0.36], 1.50, 0.54, -0.16, wingMat, m.secondary, 4.8, 0.34);
          });
        }
        pixelOrbitDots(body, rig, m, 8, 1.48, chY - 0.15, 0.40, 1.0, 0.048);
      } else if (isElder) {
        // Elder Canon (Pembaca Bintang): floating holographic star map (m.holo) + orbital telescope + photon lantern (already placed)
        const starMap = createNovaStarMap(m, 1.12);
        starMap.position.set(1.42, chY + 0.48, 0.58);
        body.add(starMap);
        rig.floaters.push({ mesh: starMap, baseY: chY + 0.48, amp: 0.10, speed: 2.1 });
        rig.spinners.push({ mesh: starMap, dir: 0.65 });
        rig.corePulseMeshes.push(starMap.userData.core);

        const elderScope = createNovaToyTelescope(m, 1.05);
        elderScope.position.set(isA ? -0.78 : -1.26, isA ? chTop + 0.12 : chY + 0.62, isA ? -0.02 : 0.48);
        elderScope.rotation.set(-0.12, isA ? 0 : 0.30, 0);
        body.add(elderScope);
        rig.corePulseMeshes.push(elderScope.userData.lens);
        if (!isA) rig.floaters.push({ mesh: elderScope, baseY: chY + 0.62, amp: 0.08, speed: 1.9 });

        // Constellation halo behind shoulders
        const cHalo = createNovaConstellationHalo(m, 1.32, 10, m.gold, m.core);
        cHalo.position.set(0, chY + 0.72 * P.chH, -0.58);
        body.add(cHalo);
        rig.spinners.push({ mesh: cHalo, dir: 0.42, zSpin: true });

        if (isA) {
          // Elder A: Giant gentle fusion sun (warm light orb + golden corona rings, NO fire/explosions)
          const sunGrp = new THREE.Group();
          sunGrp.position.set(0, chY + 0.85 * P.chH, -0.92);
          const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(0.82, 18, 16), m.core);
          const sunGlow = new THREE.Mesh(new THREE.SphereGeometry(0.96, 16, 14), docGlass(m, 0xfde047, 0xf59e0b, 0.65, 0.28));
          const corona1 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.036, 8, 30), m.gold);
          const corona2 = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.022, 6, 30), m.warmWhite);
          corona2.rotation.x = Math.PI / 6;
          sunGrp.add(sunOrb, sunGlow, corona1, corona2);
          body.add(sunGrp);
          rig.corePulseMeshes.push(sunOrb);
          rig.spinners.push({ mesh: corona1, dir: 0.55, zSpin: true }, { mesh: corona2, dir: -0.45 });

          [-1, 1].forEach((s) => {
              mountIridescentWing(body, rig, s, [0.30, chTop - 0.04, -0.40], 2.08, 0.70, 0.52, wingMat, m.gold, 4.2, 0.28);
              mountIridescentWing(body, rig, s, [0.26, chTop - 0.44, -0.42], 1.56, 0.50, -0.18, wingMat, m.warmWhite, 4.4, 0.36);
          });
        } else {
          // Elder B: Translucent nebula cloak + 3 rotating spiral galaxies + 6 starlight prism wings
          const cloak = new THREE.Mesh(makeCurvedCloak(1.12, 1.96, 2.46, 0.36), m.nebula);
          cloak.position.set(0, chY + 0.14, -0.38);
          body.add(cloak);

          [[-1.36, chTop + 0.22, -0.50, 0.46, 0.72], [1.36, chTop + 0.16, -0.50, 0.44, -0.68], [0, chTop + 0.78, -0.54, 0.52, 0.58]].forEach(([gx, gy, gz, gr, spd], idx) => {
              const gal = createNovaSpiralGalaxy(m, gr, idx === 2 ? m.gold : m.secondary);
              gal.position.set(gx, gy, gz);
              gal.rotation.x = 0.55;
              body.add(gal);
              rig.spinners.push({ mesh: gal, dir: spd, zSpin: true });
              rig.corePulseMeshes.push(gal.userData.core);
          });

          [-1, 1].forEach((s) => {
              mountIridescentWing(body, rig, s, [0.28, chTop + 0.02, -0.38], 2.16, 0.76, 0.54, wingMat, m.gold, 4.0, 0.26);
              mountIridescentWing(body, rig, s, [0.28, chTop - 0.34, -0.40], 1.78, 0.60, 0.06, wingMat, m.core, 4.2, 0.32);
              mountIridescentWing(body, rig, s, [0.24, chTop - 0.68, -0.42], 1.36, 0.46, -0.34, wingMat, m.gold, 4.4, 0.38);
          });
        }

        // Orbiting starlight dots (rig.orbiters, direct children of body)
        pixelOrbitDots(body, rig, m, isA ? 10 : 12, 1.62, chY - 0.10, 0.42, 0.95, 0.052);
      }
    }

    function buildNovaTeenA(m, rig) { buildNovaMecha(m, rig, 'teen', 'A'); }
    function buildNovaAdultA(m, rig) { buildNovaMecha(m, rig, 'adult', 'A'); }
    function buildNovaElderA(m, rig) { buildNovaMecha(m, rig, 'elder', 'A'); }
    function buildNovaTeenB(m, rig) { buildNovaMecha(m, rig, 'teen', 'B'); }
    function buildNovaAdultB(m, rig) { buildNovaMecha(m, rig, 'adult', 'B'); }
    function buildNovaElderB(m, rig) { buildNovaMecha(m, rig, 'elder', 'B'); }

    // =========================================================================
    // PATCH A8 (PART 8/9): FLORA OPSI A & B, SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Botanical Leaf-Insect & Butterfly.
    // A = Verdant Canopy Guardian (Male / Leaf-Insect, Redwood Tree Titan Elder),
    // B = Solar Flora Regenerator (Female / Butterfly, Canopy Queen Elder).
    // Child-safe: rounded wood burls & moss tufts (no thorns), soft curling vine
    // tendrils with flower-bud tips (no whips), ceremonial glowing leaf shields,
    // toy gold-framed solar panels, and cute leaf watering cans.
    // Compact Elder A canopy (width <= 1.6x shoulder width) for portrait framing.
    // =========================================================================

    let floraPetalWingTex = null;
    function getFloraPetalWingTex() {
      if (!floraPetalWingTex) {
        floraPetalWingTex = makeCanvasTex(128, (ctx, s) => {
          const g = ctx.createLinearGradient(0, 0, s, s);
          g.addColorStop(0.00, '#065f46');
          g.addColorStop(0.32, '#10b981');
          g.addColorStop(0.66, '#db2777');
          g.addColorStop(1.00, '#f59e0b');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, s, s);
          ctx.strokeStyle = 'rgba(254, 249, 195, 0.58)';
          ctx.lineWidth = 1.6;
          for (let i = 1; i <= 5; i++) {
            ctx.beginPath();
            ctx.moveTo(0, s * 0.5);
            ctx.quadraticCurveTo(s * 0.48, (i / 6) * s, s, (i / 6) * s);
            ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.lineWidth = 1.1;
          for (let r = 1; r <= 3; r++) {
            ctx.beginPath();
            ctx.arc(s * 0.25, s * 0.5, r * s * 0.22, -0.85, 0.85);
            ctx.stroke();
          }
        });
        try { sharedTextures.add(floraPetalWingTex); } catch (e) { /* ignore */ }
      }
      return floraPetalWingTex;
    }

    function makeFloraPetalWingMat(m, isB = true, isElder = false) {
      if (isSilhouette) return m.armor;
      const t = getFloraPetalWingTex();
      return new THREE.MeshStandardMaterial({
        map: t,
        emissive: isB ? 0xec4899 : 0x10b981,
        emissiveMap: t,
        emissiveIntensity: isElder ? 0.56 : 0.40,
        transparent: true,
        opacity: isElder ? 0.88 : 0.80,
        roughness: 0.20,
        metalness: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false
      });
    }

    function floraMossMat(m, tint = 0x2d6a2e) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({
        color: tint,
        emissive: 0x064e3b,
        emissiveIntensity: 0.14,
        roughness: 0.86,
        metalness: 0.04
      });
    }

    function floraWoodMat(m) {
      if (isSilhouette) return m.armor;
      const w = m.bark.clone();
      w.color.setHex(0xa86c40);
      w.emissive.setHex(0x1f0f05);
      w.emissiveIntensity = 0.12;
      w.roughness = 0.78;
      w.metalness = 0.06;
      return w;
    }

    // Cute 5-petal rounded flower bud (shared petal geometry for low poly)
    function createFloraFlowerBud(m, scale = 1.0, petalMat = null, centerMat = null) {
      const g = new THREE.Group();
      const pMat = petalMat || m.secondary;
      const cMat = centerMat || m.core;
      const pGeo = new THREE.SphereGeometry(0.068 * scale, 8, 6);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const p = new THREE.Mesh(pGeo, pMat);
        p.scale.set(1.0, 0.55, 1.35);
        p.position.set(Math.cos(a) * 0.072 * scale, 0, Math.sin(a) * 0.072 * scale);
        p.rotation.y = -a;
        g.add(p);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 8, 6), cMat);
      center.position.y = 0.018 * scale;
      g.add(center);
      g.userData.core = center;
      return g;
    }

    // Cute garden leaf watering can (child-safe prop, mounted in arm child group)
    function createFloraWateringCan(m, scale = 1.0) {
      const g = new THREE.Group();
      const pot = new THREE.Mesh(
        makeLatheProfile([
          [0.12 * scale, 0.0],
          [0.18 * scale, 0.04 * scale],
          [0.16 * scale, 0.24 * scale],
          [0.11 * scale, 0.28 * scale]
        ], 12),
        m.secondary
      );
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.115 * scale, 0.018 * scale, 6, 14), m.gold);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.28 * scale;
      const spout = new THREE.Mesh(
        makeCurvedHorn([
          [0, 0.08 * scale, 0.14 * scale],
          [0, 0.18 * scale, 0.28 * scale],
          [0, 0.26 * scale, 0.36 * scale]
        ], 0.036 * scale, 0.022 * scale, 10, 6),
        m.armor
      );
      const rose = new THREE.Mesh(new THREE.SphereGeometry(0.045 * scale, 8, 6), m.core);
      rose.scale.set(1.0, 0.85, 0.65);
      rose.position.set(0, 0.26 * scale, 0.38 * scale);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11 * scale, 0.018 * scale, 6, 14, Math.PI * 1.25), m.gold);
      handle.rotation.y = Math.PI / 2;
      handle.rotation.z = -Math.PI * 0.62;
      handle.position.set(0, 0.15 * scale, -0.15 * scale);
      g.add(pot, rim, spout, rose, handle);
      g.userData.core = rose;
      return g;
    }

    // Ceremonial glowing botanical leaf shield (not a weapon; child-safe rounded leaf)
    function createFloraLeafShield(m, scale = 1.0, isElder = false) {
      const g = new THREE.Group();
      const bladeGeo = ihLeafUp(1.12 * scale, 0.34 * scale, 0.06 * scale, { peak: 0.42, root: 0.25, cup: 0.10 * scale, n: 12 });
      bladeGeo.translate(0, -0.52 * scale, 0.02 * scale);
      const blade = new THREE.Mesh(bladeGeo, isElder ? m.gold : m.armor);
      const rimGeo = ihLeafUp(1.20 * scale, 0.38 * scale, 0.04 * scale, { peak: 0.42, root: 0.25, cup: 0.10 * scale, n: 12 });
      rimGeo.translate(0, -0.56 * scale, -0.01 * scale);
      g.add(new THREE.Mesh(rimGeo, m.secondary));
      const vein = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * scale, 0.026 * scale, 0.84 * scale, 6), m.core);
      vein.position.z = 0.038 * scale;
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.075 * scale, 0), m.core);
      gem.scale.set(0.85, 1.35, 0.55);
      gem.position.set(0, 0.04 * scale, 0.055 * scale);
      g.add(blade, vein, gem);
      g.userData.core = gem;
      return g;
    }

    // Soft curling botanical tendril with glowing round flower-bud tip (replaces whip cables)
    function createFloraTendril(m, s, scale = 1.0) {
      const g = new THREE.Group();
      const pts = [
        [0, 0, 0],
        [s * 0.14 * scale, -0.20 * scale, 0.12 * scale],
        [s * 0.24 * scale, -0.42 * scale, 0.22 * scale],
        [s * 0.16 * scale, -0.58 * scale, 0.32 * scale]
      ];
      const vine = new THREE.Mesh(makeCurvedHorn(pts, 0.030 * scale, 0.014 * scale, 12, 6), m.secondary);
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.052 * scale, 8, 6), m.core);
      bud.position.set(pts[3][0], pts[3][1], pts[3][2]);
      g.add(vine, bud);
      g.userData.core = bud;
      return g;
    }

    // Compact glowing leaf canopy crown (Elder A width <= 1.6x shoulder width for portrait framing)
    function createFloraCanopyCrown(m, radius = 0.92, isElderB = false) {
      const g = new THREE.Group();
      const mossM = floraMossMat(m, isElderB ? 0x0f766e : 0x166534);
      // v9.5.0: tajuk dari daun melengkung berlapis tiga, bukan lagi bola pipih
      const cb = ihBin();
      [[11, 0.98, 0.30, 0.02, 0.10], [9, 0.78, 0.27, 0.16, 0.42], [7, 0.54, 0.22, 0.30, 0.85]].forEach((q, li) => {
        for (let i = 0; i < q[0]; i++) {
          const a = ((i + li * 0.5) / q[0]) * Math.PI * 2;
          const lg = ihLeaf(q[1] * radius, q[2] * radius, 0.05 * radius, { arch: 0.16 * radius, rise: -0.14 * radius, cup: 0.10 * radius, peak: 0.55, root: 0.4, n: 8 });
          lg.rotateZ(q[4]);
          cb.add(lg, (i + li) % 2 ? mossM : m.armor, [Math.cos(a) * 0.05 * radius, q[3] * radius, -Math.sin(a) * 0.05 * radius], [0, a, 0]);
        }
      });
      cb.add(ihBall(0.30 * radius, 14, 10), mossM, [0, 0.20 * radius, 0], [0, 0, 0], [1, 0.8, 1]);
      cb.into(g);
      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.60 * radius, 0.024, 6, 28), isElderB ? m.gold : m.core);
      glowRing.rotation.x = Math.PI / 2;
      glowRing.position.y = -0.02 * radius;
      g.add(glowRing);
      const budGeo = new THREE.SphereGeometry(0.055 * radius, 8, 6);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const b = new THREE.Mesh(budGeo, i % 2 === 0 ? m.core : m.gold);
        b.position.set(Math.cos(a) * 0.84 * radius, 0.08 * radius, Math.sin(a) * 0.84 * radius);
        g.add(b);
      }
      return g;
    }

    // Flora Head A (Leaf-Insect Guardian / Redwood Tree Titan Elder): rounded leaf crest, moss cheeks

    // Flora Head B (Solar Flora Butterfly): graceful dome, floral tiara, flower-tipped antennae

    // =========================================================================
    // FLORA OPSI A: BABY (CHUBBY BOTANICAL CATERPILLAR + SPROUT + WATERING CAN)
    // =========================================================================
    function buildFloraBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const moss = floraMossMat(m, 0x3b7a2a), wingMat = makeFloraPetalWingMat(m, false, false), fr = ihFrame(m), arm = m.armor, leafM = m.secondary, PI = Math.PI, b = ihBin();

      // Ulat daun: lima ruas rendah yang mengecil, sisi melebar seperti helai daun
      const seg = [[0.30, 0.60, 0.10, 0.29], [0.33, 0.50, -0.22, 0.42], [0.33, 0.45, -0.53, 0.46], [0.29, 0.41, -0.82, 0.37], [0.22, 0.38, -1.06, 0.25]];
      seg.forEach((q, i) => {
        const r = q[0], S = [[-0.185, r * 0.52, r * 0.46, r * 0.50], [-0.110, r * 0.92, r * 0.76, r * 0.88], [0.0, r, r * 0.80, r * 0.98], [0.110, r * 0.92, r * 0.76, r * 0.88], [0.185, r * 0.52, r * 0.46, r * 0.50]];
        const o = [0, q[1], q[2]], rt = [i === 0 ? -0.50 : i === 1 ? -0.18 : 0, 0, 0];
        b.add(ihLay(ihLoft(S, 16, 8)), fr, o, rt);
        b.add(ihLay(ihPlate(S, { a: [PI - 1.62, PI + 1.62], u: [(c) => 0.55 + 0.18 * Math.sin(PI * c), (c) => 3.55 + 0.16 * Math.sin(PI * c)], t: 0.046, n: 13, k: 4, back: true })), i % 2 ? moss : arm, o, rt);
        b.add(ihLay(ihPlate(S, { a: [-0.95, 0.95], u: [0.75, 3.25], t: 0.028, n: 7, k: 3, round: 0.10, back: true })), leafM, o, rt);
        if (i) [1, -1].forEach((s) => {
          b.add(ihLeaf(q[3], 0.165, 0.040, { n: 8, peak: 0.45, rise: -0.07, arch: 0.05, root: 0.55 }), i % 2 ? arm : moss, [s * r * 0.72, q[1] - 0.02, q[2]], [0, s > 0 ? 0.30 : PI - 0.30, 0]);
          b.add(ihBone([[0, 0.018], [0.8, 0.012], [1, 0.006]], [s * r * 0.90, q[1] + 0.035, q[2] - 0.05], [s * (r * 0.72 + q[3] * 0.86), q[1] - 0.030, q[2] - q[3] * 0.27], 8, 3), leafM);
        });
      });
      b.add(ihLeaf(0.44, 0.15, 0.045, { n: 9, peak: 0.42, rise: 0.12, arch: 0.05, root: 0.5 }), leafM, [0, 0.40, -1.16], [0, PI / 2, 0]);
      b.add(ihLens(0.105, 0.055), moss, [0, 0.585, 0.300], [0.10, 0, 0]);
      const seed = new THREE.Mesh(ihBone([[0, 0.040], [0.3, 0.068, 0.068], [0.75, 0.054], [1, 0.012]], [0, 0.515, 0.345], [0, 0.680, 0.330], 14, 7), m.core); body.add(seed); rig.corePulseMeshes.push(seed);
      b.add(ihBone([[0, 0.16], [0.5, 0.13], [1, 0.16]], [0, 0.70, 0.10], [0, 0.90, 0.20], 14, 4), fr);

      // Kepala dengan kelopak pelindung dan tunas
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.10, 0.28);
      const h = ihBin();
      const H = [[-0.315, 0.170, 0.195, 0.150], [-0.240, 0.320, 0.330, 0.270], [-0.100, 0.440, 0.425, 0.390], [0.050, 0.465, 0.440, 0.440], [0.190, 0.415, 0.385, 0.420], [0.300, 0.300, 0.270, 0.310], [0.375, 0.150, 0.135, 0.150], [0.392, 0.050, 0.045, 0.050]].map((q) => [...q, 0, 0, 2.1]);
      ihBabyHead(m, h, head, H, { u: [1.10, 4.10], w: 1.02, rim: moss });
      // lima kelopak bertumpuk menutup kepala, seperti kuncup
      [[0, 0.62], [1.18, 0.60], [-1.18, 0.60], [2.36, 0.66], [-2.36, 0.66]].forEach((q, i) => h.add(ihPlate(H, { a: [(v) => q[0] - q[1] * Math.sqrt(Math.max(0.02, 1 - Math.pow(v, 1.6) * 0.92)), (v) => q[0] + q[1] * Math.sqrt(Math.max(0.02, 1 - Math.pow(v, 1.6) * 0.92))], u: [(c) => (i ? (i > 2 ? 1.6 : 3.1) : 4.56) + 0.75 * Math.pow(Math.abs(c * 2 - 1), 1.8), 6.55], t: i ? 0.040 : 0.052, lift: i ? 0.004 * i : 0.016, n: 9, k: 6, back: true }), i > 2 ? moss : i ? arm : leafM));
      h.add(ihBone([[0, 0.052], [0.4, 0.034], [1, 0.028]], [0, 0.36, 0], [0.01, 0.62, 0.01], 12, 4), leafM);
      h.into(head);
      [1, -1].forEach((s) => {
        const g = ihBin(), lf = new THREE.Group();
        g.add(ihLeaf(0.36, 0.125, 0.044, { n: 10, peak: 0.45, rise: 0.02, arch: 0.10, cup: 0.02, root: 0.25 }), m.core);
        g.into(lf); lf.position.set(0.01, 0.60, 0.01); lf.rotation.set(0.25, s > 0 ? 0.15 : PI - 0.15, 0.34); head.add(lf); rig.corePulseMeshes.push(lf.children[0]);
      });
      body.add(head);
      [-1, 1].forEach((s) => mountIridescentWing(body, rig, s, [0.20, 0.80, -0.10], 0.60, 0.28, 0.44, wingMat, m.gold, 7.2, 0.38));

      const arms = ihArmKit(rig, body, [0.355, 0.735, 0.17], 0.76, arm, leafM, fr);
      const holder = new THREE.Group(), can = createFloraWateringCan(m, 0.95);
      holder.position.set(0.10, -0.46, 0.22); holder.rotation.y = 0.35; holder.add(can); arms[0].add(holder); rig.corePulseMeshes.push(can.userData.core);

      // Kaki semu: pendek, kokoh, telapak berbantalan
      seg.slice(0, 4).forEach((q, i) => [1, -1].forEach((s) => {
        const x = q[0] * 0.62, z = q[2] + (i ? 0 : 0.06), hip = [s * x, q[1] - q[0] * 0.55, z], l = ihBin();
        l.add(ihBone([[0, 0.075], [0.35, 0.098], [0.85, 0.074], [1, 0.062]], hip, [s * (x + 0.05), 0.075, z + 0.01], 12, 5), i % 2 ? moss : arm);
        l.add(ihLoft([[0, 0.082, 0.108, 0.080], [0.030, 0.092, 0.120, 0.088], [0.070, 0.082, 0.100, 0.078], [0.098, 0.052, 0.056, 0.052]], 14, 5), leafM, [s * (x + 0.05), 0, z + 0.01]);
        l.into(ihHipGroup(body, hip));
      }));
      b.into(body);
    }

    // =========================================================================
    // FLORA OPSI B: BABY (MEADOW BUTTERFLY FAIRY + PASTEL FLOWER CROWN)
    // =========================================================================
    function buildFloraBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeFloraPetalWingMat(m, true, false), fr = ihFrame(m), arm = m.armor, pink = m.secondary, PI = Math.PI, b = ihBin();

      // Kupu-kupu bunga: badan kuncup, pinggang sempit, rok dua lapis kelopak tebal
      const S = [[0.40, 0.12, 0.12, 0.12], [0.48, 0.225, 0.21, 0.21], [0.62, 0.255, 0.235, 0.235], [0.78, 0.225, 0.205, 0.205], [0.94, 0.300, 0.260, 0.265], [1.05, 0.250, 0.220, 0.225], [1.12, 0.140, 0.135, 0.135]].map((q) => [...q, 0, 0, 2.1]);
      b.add(ihLoft(S, 20, 13), fr);
      [0, 1, 2, 3, 4].forEach((i) => { const a = i * PI * 2 / 5, w = 0.70; b.add(ihPlate(S, { a: [(v) => a - w * Math.sqrt(Math.max(0.03, 1 - v * v)), (v) => a + w * Math.sqrt(Math.max(0.03, 1 - v * v))], u: [2.95, 5.6], t: 0.040, n: 9, k: 6, back: true, sink: 0.2 }), i ? arm : pink); });
      b.add(ihPlate(S, { a: [-PI, PI], u: [0.8, 2.75], t: 0.034, n: 24, k: 4, back: true }), arm);
      [[6, 0.42, 0.170, 0.640, -0.62, pink], [6, 0.34, 0.145, 0.705, -0.34, arm]].forEach((q, j) => { for (let i = 0; i < q[0]; i++) { const a = (i + j * 0.5) / q[0] * PI * 2; b.add(ihLeaf(q[1], q[2], 0.038, { n: 9, peak: 0.62, arch: 0.05, cup: 0.035, rise: 0.06, root: 0.42 }), q[5], [Math.cos(a) * 0.15, q[3], -Math.sin(a) * 0.15], [0, a, q[4]]); } });
      b.add(ihLens(0.100, 0.050), m.gold, [0, 0.925, 0.265]);
      const seed = new THREE.Mesh(ihBall(0.078, 16, 12), m.core); seed.scale.z = 0.7; seed.position.set(0, 0.925, 0.315); body.add(seed); rig.corePulseMeshes.push(seed);
      b.add(ihBone([[0, 0.120], [0.5, 0.100], [1, 0.125]], [0, 1.07, 0], [0, 1.20, 0.04], 14, 3), fr);

      // Kepala dan mahkota tiga bunga berkelopak lima
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.39, 0.08);
      const h = ihBin();
      const H = [[-0.305, 0.160, 0.185, 0.145], [-0.230, 0.305, 0.325, 0.265], [-0.095, 0.415, 0.415, 0.380], [0.050, 0.435, 0.425, 0.425], [0.185, 0.390, 0.370, 0.405], [0.290, 0.285, 0.260, 0.300], [0.360, 0.145, 0.130, 0.150], [0.376, 0.048, 0.042, 0.048]].map((q) => [...q, 0, 0, 2.1]);
      ihBabyHead(m, h, head, H, { u: [1.10, 4.05], w: 1.00, rim: pink });
      h.add(ihPlate(H, { a: [PI - 1.72, PI + 1.72], u: [(c) => 1.5 + 2.3 * Math.pow(Math.abs(c * 2 - 1), 2), 6.4], t: 0.038, n: 18, k: 8, round: 0.05, back: true }), arm);
      h.add(ihPlate(H, { a: [-1.80, 1.80], u: [4.40, 4.80], t: 0.050, n: 20, k: 2, back: true }), arm);
      [[0, 1.0], [0.72, 0.80], [-0.72, 0.80]].forEach((q, j) => {
        const f = new THREE.Group(), g = ihBin(), k = q[1];
        for (let i = 0; i < 5; i++) g.add(ihLeaf(0.150 * k, 0.062 * k, 0.026, { n: 7, peak: 0.60, cup: 0.012, rise: 0.035, root: 0.35 }), j ? pink : m.gold, [0, 0, 0], [0, i * PI * 2 / 5, 0.15]);
        g.into(f);
        const c = new THREE.Mesh(ihBall(0.046 * k, 12, 8), m.core); c.scale.y = 0.7; c.position.y = 0.020; f.add(c); rig.corePulseMeshes.push(c);
        const p = ihPoint(H, 4.95, q[0], 0.050); f.position.set(p[0], p[1], p[2]); f.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.sin(q[0]), 0.75, Math.cos(q[0])).normalize()); head.add(f);
      });
      [1, -1].forEach((s) => {
        ihAntenna(h, [s * 0.150, 0.330, 0.000], [s * 0.260, 0.540, 0.000], [s * 0.420, 0.690, -0.040], arm, fr, 0.85);
        const t = new THREE.Mesh(ihBone([[0, 0.018], [0.4, 0.044], [0.8, 0.040], [1, 0.012]], [s * 0.412, 0.684, -0.038], [s * 0.505, 0.750, -0.060], 12, 6), m.core); head.add(t); rig.corePulseMeshes.push(t);
      });
      h.into(head); body.add(head);
      b.into(body);

      [-1, 1].forEach((s) => {
        mountIridescentWing(body, rig, s, [0.18, 1.00, -0.22], 0.98, 0.50, 0.52, wingMat, m.gold, 7.8, 0.34);
        mountIridescentWing(body, rig, s, [0.16, 0.80, -0.24], 0.68, 0.36, -0.20, wingMat, pink, 7.8, 0.40);
      });
      ihArmKit(rig, body, [0.340, 0.93, 0.05], 0.74, arm, pink, fr);
      ihHoverLegs(body, [0.120, 0.50, 0.06, 0.055, 0.40], 0.96, arm, pink, fr);
      pixelOrbitDots(body, rig, m, 5, 0.86, 0.52, 0.28, 1.4, 0.044);
    }

    // =========================================================================
    // FLORA OPSI A: ELDER (POHON BIJAK — REDWOOD TREE TITAN, COMPACT CANOPY)
    // =========================================================================
    function buildFloraElderA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wood = floraWoodMat(m);
      const moss = floraMossMat(m, 0x166534);
      const wingMat = makeFloraPetalWingMat(m, false, true);

      // Canon Elder: Cahaya Inti Aura (userData.isAura = true)
      addElderCoreLightAura(rig, m);

      // Sturdy sculpted redwood root-boot legs
      [-1, 1].forEach((s) => {
        const leg = new THREE.Group(); leg.name = 'IH_LEG';
        leg.position.set(s * 0.36, 1.46, 0);
        const lb = ihBin();
        const LS = [[-1.44, 0.26, 0.30, 0.24], [-1.30, 0.20, 0.23, 0.20], [-1.02, 0.19, 0.20, 0.22], [-0.74, 0.17, 0.19, 0.17], [-0.40, 0.23, 0.24, 0.23], [0.02, 0.21, 0.21, 0.23], [0.12, 0.10, 0.10, 0.10]];
        lb.add(ihLoft(LS, 16, 14), wood);
        // Alur kulit kayu dan akar yang menyebar sebagai telapak
        [-0.9, -0.25, 0.45, 1.25, 2.1, 3.0, 3.9].forEach((a, i) => lb.add(ihPlate(LS, { a: [a - 0.20, a + 0.20], u: [0.5 + (i % 3) * 0.35, 4.6 - (i % 2) * 0.5], t: 0.032, n: 2, k: 6, round: 0.3 }), i % 2 ? wood : (m.bark || wood)));
        [-0.75, 0, 0.75, 2.2, -2.2].forEach((a, i) => lb.add(makeCurvedHorn([[0, -1.24, 0], [Math.sin(a) * 0.20, -1.36, Math.cos(a) * 0.20], [Math.sin(a) * (i < 3 ? 0.36 : 0.28), -1.41, Math.cos(a) * (i < 3 ? 0.36 : 0.28)]], 0.095, 0.045, 8, 8), wood));
        [-0.55, 0, 0.55].forEach((a) => lb.add(ihLeafUp(0.30, 0.10, 0.03, { cup: 0.03 }), moss, [a * 0.22, -0.66, 0.17], [Math.PI - 0.35, 0, a * 0.5]));
        lb.into(leg);
        body.add(leg);
      });

      // Tapered sculpted redwood trunk torso
      const TS = [[1.22, 0.30, 0.26, 0.26], [1.42, 0.42, 0.34, 0.34], [1.72, 0.40, 0.32, 0.34], [2.08, 0.52, 0.44, 0.42], [2.44, 0.68, 0.54, 0.48], [2.74, 0.62, 0.46, 0.44], [2.94, 0.34, 0.28, 0.30], [3.10, 0.20, 0.18, 0.20]];
      const tb = ihBin(), trunk = new THREE.Group();
      tb.add(ihLoft(TS, 22, 18), wood);
      [0.62, 1.15, 1.75, 2.35, 2.95].forEach((a, i) => [1, -1].forEach((q) => tb.add(ihPlate(TS, { a: [a - 0.22, a + 0.22], u: [0.6 + (i % 2) * 0.5, 5.3 - (i % 3) * 0.4], t: 0.050, n: 2, k: 8, round: 0.35 }), i % 2 ? wood : (m.bark || wood), [0, 0, 0], [0, 0, 0], [q, 1, 1])));
      // Perut beruas dari kulit kayu
      [0, 1, 2].forEach((i) => tb.add(ihPlate(TS, { a: [-0.52, 0.52], u: [(c) => 0.95 + i * 0.52 + 0.14 * Math.abs(c * 2 - 1), (c) => 1.40 + i * 0.52 + 0.14 * Math.abs(c * 2 - 1)], t: 0.045, n: 6, k: 2 }), i % 2 ? wood : (m.bark || wood)));
      // Mantel daun berlapis di bahu
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2, lg = ihLeaf(0.46, 0.15, 0.04, { arch: 0.06, rise: -0.10, cup: 0.05, peak: 0.5, root: 0.4, n: 7 });
        lg.rotateZ(-0.35 - (i % 2) * 0.22);
        tb.add(lg, i % 2 ? moss : m.armor, [Math.cos(a) * 0.40, 2.86 - (i % 2) * 0.05, -Math.sin(a) * 0.30], [0, a, 0]);
      }
      tb.into(trunk);
      body.add(trunk);
      trunk.name = 'IH_TR';
      const nb = ihBin(), neck = new THREE.Group();
      neck.name = 'IH_NK'; neck.position.set(0, 3.02, 0.03);
      nb.add(ihLoft([[-0.10, 0.23, 0.21, 0.22], [0.02, 0.19, 0.18, 0.18], [0.16, 0.20, 0.19, 0.19]], 14, 6), wood);
      nb.into(neck); body.add(neck);

      // Mossy shoulder mantle & glowing emerald heart-leaf chest core
      const heartCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), m.core);
      heartCore.scale.set(0.85, 1.32, 0.60);
      heartCore.position.set(0, 2.26, 0.58);
      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.028, 8, 24), m.gold);
      coreRing.position.set(0, 2.26, 0.56);
      body.add(heartCore, coreRing);
      rig.corePulseMeshes.push(heartCore);
      rig.spinners.push({ mesh: coreRing, dir: 0.65, zSpin: true });

      // Serene friendly Redwood Elder Head
      const head = createFloraHeadA(m, 1.06, 'elder');
      head.position.set(0, 3.24, 0.08);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Compact Glowing Canopy Crown (width ~2.55 <= 1.6x shoulder width, height ~4.15)
      const canopy = createFloraCanopyCrown(m, 1.18, false);
      canopy.position.set(0, 3.68, 0.02);
      body.add(canopy);
      rig.spinners.push({ mesh: canopy, dir: 0.16 });

      // Open welcoming branch-arms (smooth rounded wood + soft moss cuffs, zero thorns)
      [-1, 1].forEach((s) => {
        const arm = new THREE.Group();
        arm.position.set(s * 0.86, 2.66, 0);
        const ab = ihBin();
        ab.add(ihBall(0.20, 12, 9), wood);
        [0.40, 0.0, -0.42].forEach((r, i) => ab.add(ihLeaf(0.50 - i * 0.05, 0.19, 0.045, { arch: 0.08, cup: 0.10, peak: 0.42, root: 0.55 }), i % 2 ? moss : m.armor, [0.0, 0.20 - i * 0.10, 0], [0, 0, r]));
        const US = [[-0.66, 0.11, 0.11, 0.11, 0, 0.04], [-0.36, 0.165, 0.17, 0.16, 0, 0.05], [0, 0.14, 0.14, 0.14, 0, 0.02]], FS = [[-1.30, 0.12, 0.12, 0.12, 0.06, 0.05], [-1.02, 0.17, 0.17, 0.17, 0.05, 0.06], [-0.78, 0.175, 0.17, 0.18, 0.03, 0.05], [-0.62, 0.11, 0.11, 0.11, 0.01, 0.04]];
        ab.add(ihLoft(US, 14, 8), wood); ab.add(ihLoft(FS, 14, 10), wood);
        [0.6, 1.6, 2.6, 3.8, 5.0].forEach((a, i) => { ab.add(ihPlate(US, { a: [a - 0.24, a + 0.24], u: [0.3, 1.7 - (i % 2) * 0.3], t: 0.026, n: 2, k: 4, round: 0.3 }), i % 2 ? wood : (m.bark || wood)); ab.add(ihPlate(FS, { a: [a - 0.24, a + 0.24], u: [0.4 + (i % 2) * 0.3, 2.6], t: 0.030, n: 2, k: 5, round: 0.3 }), i % 2 ? (m.bark || wood) : wood); });
        [-0.6, 0.6].forEach((a) => ab.add(ihLeaf(0.24, 0.08, 0.03, { cup: 0.03 }), moss, [0.12, -0.64, a * 0.10], [0, -a, -0.5]));
        // Tangan ranting: empat jari dan jempol
        ab.add(ihBall(0.115, 10, 8), wood, [0.05, -1.38, 0.07], [0, 0, 0], [0.75, 1, 1]);
        [-0.085, -0.028, 0.028, 0.085].forEach((z) => ab.add(makeCurvedHorn([[0.05, -1.43, 0.07 + z], [0.035, -1.53, 0.075 + z * 1.2], [-0.02, -1.60, 0.08 + z * 1.25]], 0.030, 0.018, 7, 7), wood));
        ab.add(makeCurvedHorn([[0.04, -1.36, 0.15], [0.02, -1.43, 0.22], [-0.01, -1.49, 0.23]], 0.032, 0.020, 7, 7), wood);
        ab.into(arm, s);
        const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.036, 6, 16), m.core);
        cuff.rotation.x = Math.PI / 2;
        cuff.position.set(s * 0.05, -1.24, 0.06);
        arm.add(cuff);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        // Soft glowing bio-luminescent leaf-petal back wings (canon Elder key accessory)
        mountIridescentWing(body, rig, s, [0.34, 2.72, -0.44], 1.52, 0.58, 0.36, wingMat, m.gold, 3.8, 0.30);
        mountIridescentWing(body, rig, s, [0.30, 2.24, -0.46], 1.18, 0.44, -0.22, wingMat, m.core, 4.0, 0.36);
      });

      // Orbiting emerald-gold spore lights
      pixelOrbitDots(body, rig, m, 10, 1.44, 1.50, 0.46, 0.85, 0.050);
    }

    // =========================================================================
    // SHARED SCULPTED BODY FOR FLORA TEEN / ADULT (A & B) & ELDER B
    // =========================================================================
    function buildFloraMecha(m, rig, tier, v) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isA = v === 'A';
      const isTeen = tier === 'teen', isAdult = tier === 'adult', isElder = tier === 'elder';
      const moss = floraMossMat(m, isA ? 0x2d6a2e : 0x0f766e);
      const wingMat = makeFloraPetalWingMat(m, !isA, isElder);

      const P = (isA ? {
        teen: { legLen: 1.20, legT: 0.64, legX: 0.21, pelW: 0.21, chW: 0.68, chH: 0.76, headS: 0.86, armLen: 0.98, armT: 0.64, armX: 0.50 },
        adult: { legLen: 1.58, legT: 1.06, legX: 0.34, pelW: 0.38, chW: 1.12, chH: 1.06, headS: 1.06, armLen: 1.44, armT: 1.04, armX: 0.86 }
      } : {
        teen: { legLen: 1.24, legT: 0.50, legX: 0.16, pelW: 0.18, chW: 0.56, chH: 0.72, headS: 0.90, armLen: 0.96, armT: 0.50, armX: 0.40 },
        adult: { legLen: 1.70, legT: 0.62, legX: 0.22, pelW: 0.24, chW: 0.80, chH: 1.00, headS: 1.04, armLen: 1.46, armT: 0.62, armX: 0.58 },
        elder: { legLen: 1.74, legT: 0.64, legX: 0.23, pelW: 0.25, chW: 0.84, chH: 1.04, headS: 1.08, armLen: 1.50, armT: 0.64, armX: 0.62 }
      })[tier];

      const legY = P.legLen;
      const chY = legY + (isTeen ? 0.05 : 0.12);
      const chTop = chY + 1.05 * P.chH;
      const armY = chY + 0.86 * P.chH;

      // Canon Elder B: Cahaya Inti Mandala & Aura (userData.isAura = true)
      if (isElder) addElderCoreLightAura(rig, m);

      // Legs & Pelvis
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, false);
        leg.position.set(s * P.legX, legY, 0);
        body.add(leg);
      });
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(P.pelW, 0.12, -0.24, P.pelW * 0.9),
        m.armor
      );
      pelvis.position.set(0, legY + 0.04, 0.02);
      body.add(pelvis);

      // Opsi B: layered botanical leaf & petal skirt
      if (!isA) {
        const skCount = isTeen ? 6 : 8;
        const skLen = isTeen ? 0.44 : (isAdult ? 0.72 : 0.86);
        addPetalSkirt(body, legY + 0.02, 0.18 + P.pelW * 0.9, skCount, skLen, isTeen ? 0.12 : 0.16, m.armor, isElder ? m.gold : m.secondary, 0.34, 0);
      }

      // Sculpted Chest
      const chest = createSculptedChestGroup(m, P.chW, P.chH, false);
      chest.position.set(0, chY, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.16 + P.chW * 0.12, 0.028, 8, 22), isElder ? m.gold : m.secondary);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, chY + 0.06, 0);
      body.add(waist);

      // Botanical Chlorophyll Chest Core
      const coreY = chY + 0.60 * P.chH;
      const coreZ = 0.06 + 0.19 * P.chW + 0.11;
      const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.13 * P.chW + 0.04, 1), m.core);
      coreGem.scale.set(0.88, 1.24, 0.62);
      coreGem.position.set(0, coreY, coreZ);
      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.23 * P.chW + 0.05, 0.024, 8, 22), isElder ? m.gold : m.secondary);
      coreRing.position.set(0, coreY, coreZ - 0.01);
      body.add(coreGem, coreRing);
      rig.corePulseMeshes.push(coreGem);
      rig.spinners.push({ mesh: coreRing, dir: isA ? 0.75 : -0.75, zSpin: true });

      // Head
      const head = isA ? createFloraHeadA(m, P.headS, tier) : createFloraHeadB(m, P.headS, tier);
      head.position.set(0, chTop + 0.26 * P.headS, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Arms (all handheld props inside child groups of arm!)
      let leftArm = null, rightArm = null;
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, P.armLen, P.armT, false);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
        if (s < 0) leftArm = arm; else rightArm = arm;

        if (isTeen && isA) {
          // Teen A: soft curling vine tendrils with glowing bud tips on forearms
          const tHold = new THREE.Group();
          tHold.position.set(s * 0.12, -P.armLen * 0.64, 0.10);
          const tendril = createFloraTendril(m, s, 0.92);
          tHold.add(tendril);
          arm.add(tHold);
          rig.corePulseMeshes.push(tendril.userData.core);
        } else if (isAdult && isA) {
          // Adult A: 2 ceremonial glowing botanical leaf shields on forearm child groups
          const shHold = new THREE.Group();
          shHold.position.set(s * 0.28, -P.armLen * 0.68, 0.18);
          shHold.rotation.y = s * 0.42;
          const shield = createFloraLeafShield(m, 1.05, false);
          shHold.add(shield);
          arm.add(shHold);
          rig.corePulseMeshes.push(shield.userData.core);
        }
      });

      // Teen A & B: cute garden watering can in right hand child group
      if (isTeen && rightArm) {
        const canHold = new THREE.Group();
        canHold.position.set(0.08, -P.armLen * 0.96, 0.16);
        canHold.rotation.y = 0.25;
        const can = createFloraWateringCan(m, isA ? 0.95 : 0.85);
        canHold.add(can);
        rightArm.add(canHold);
        rig.corePulseMeshes.push(can.userData.core);
      }

      // --- TIER-SPECIFIC FEATURES, SOLAR PANELS, WINGS & ELDER B CANOPY ---
      if (isTeen) {
        if (isA) {
          // Rounded moss shoulder pads + leaf-insect wings
          [-1, 1].forEach((s) => {
            mountIridescentWing(body, rig, s, [0.18, chTop - 0.12, -0.22], 1.15, 0.44, 0.46, wingMat, m.secondary, 6.2, 0.34);
          });
        } else {
          // Teen B: pink petal-glider wings (4 wings) + budding floral shoulder accents
          [-1, 1].forEach((s) => {
            const bud = createFloraFlowerBud(m, 0.85, m.secondary, m.core);
            bud.position.set(s * 0.46, armY + 0.14, 0.06);
            body.add(bud);
            rig.corePulseMeshes.push(bud.userData.core);
            mountIridescentWing(body, rig, s, [0.16, chTop - 0.10, -0.22], 1.32, 0.56, 0.48, wingMat, m.gold, 5.8, 0.30);
            mountIridescentWing(body, rig, s, [0.14, chTop - 0.42, -0.24], 0.92, 0.38, -0.22, wingMat, m.secondary, 6.0, 0.36);
          });
        }
        pixelOrbitDots(body, rig, m, 6, 1.14, chY + 0.10, 0.32, 1.1, 0.042);
      } else if (isAdult) {
        if (isA) {
          // Adult A: toy gold-framed solar panels on both shoulders (m.solar) + rounded wood-moss burls + leaf wings
          [-1, 1].forEach((s) => {
            const solGrp = new THREE.Group();
            solGrp.position.set(s * 0.34, chTop - 0.02, -0.40);
            solGrp.rotation.set(-0.30, 0, s * -0.52);
            const frame = new THREE.Mesh(ihLeafUp(1.02, 0.25, 0.07, { peak: 0.5, root: 0.35, cup: 0.04 }), m.gold);
            const panel = new THREE.Mesh(ihLeafUp(0.86, 0.19, 0.09, { peak: 0.5, root: 0.35, cup: 0.03 }), m.solar);
            panel.position.set(0, 0.08, 0.022);
            solGrp.add(frame, panel);
            body.add(solGrp);


            mountIridescentWing(body, rig, s, [0.28, chTop - 0.10, -0.34], 1.75, 0.62, 0.46, wingMat, m.gold, 4.8, 0.30);
            mountIridescentWing(body, rig, s, [0.24, chTop - 0.46, -0.36], 1.28, 0.44, -0.20, wingMat, m.secondary, 5.0, 0.36);
          });
        } else {
          // Adult B: large stained-glass butterfly petal wings (4 wings) + floating botanical spore orbs
          [-1, 1].forEach((s) => {
            mountIridescentWing(body, rig, s, [0.24, chTop - 0.04, -0.32], 2.04, 0.86, 0.48, wingMat, m.gold, 4.4, 0.26);
            mountIridescentWing(body, rig, s, [0.22, chTop - 0.44, -0.34], 1.52, 0.64, -0.24, wingMat, m.secondary, 4.6, 0.34);

            const spOrb = new THREE.Group();
            const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), m.core);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.018, 6, 18), m.secondary);
            ring.rotation.x = Math.PI / 2.3;
            spOrb.add(bulb, ring);
            spOrb.position.set(s * 1.24, chY + 0.72, 0.32);
            body.add(spOrb);
            rig.floaters.push({ mesh: spOrb, baseY: chY + 0.72, amp: 0.10, speed: 2.2 + (s > 0 ? 0.3 : 0) });
            rig.spinners.push({ mesh: ring, dir: s * 1.4 });
            rig.corePulseMeshes.push(bulb);
          });
        }
        pixelOrbitDots(body, rig, m, 8, 1.44, chY - 0.10, 0.40, 1.0, 0.046);
      } else if (isElder) {
        // Elder B (Pohon Bijak — Ratu Kanopi): glowing canopy crown + 6 bio-luminescent petal wings + floral aura rings
        const crown = createFloraCanopyCrown(m, 0.66, true);
        crown.position.set(0, chTop + 0.68, 0.02);
        body.add(crown);
        rig.spinners.push({ mesh: crown, dir: 0.35 });

        // Soft rotating green-gold floral aura rings encircling body (with visible seed beads)
        const aura1 = createNovaConstellationHalo(m, 1.28, 8, m.core, m.gold);
        aura1.rotation.set(Math.PI / 2.25, 0.24, 0);
        aura1.position.set(0, chY + 0.48 * P.chH, 0);
        const aura2 = createNovaConstellationHalo(m, 1.06, 6, m.secondary, m.core);
        aura2.rotation.set(Math.PI / 2.1, -0.32, 0);
        aura2.position.set(0, chY + 0.26 * P.chH, 0);
        body.add(aura1, aura2);
        rig.spinners.push({ mesh: aura1, dir: 0.50, zSpin: true }, { mesh: aura2, dir: -0.68, zSpin: true });

        // 6 bio-luminescent petal wings (3 pairs fanning gracefully)
        [-1, 1].forEach((s) => {
          mountIridescentWing(body, rig, s, [0.26, chTop + 0.02, -0.36], 2.12, 0.84, 0.52, wingMat, m.gold, 3.8, 0.26);
          mountIridescentWing(body, rig, s, [0.28, chTop - 0.34, -0.38], 1.76, 0.66, 0.04, wingMat, m.core, 4.0, 0.32);
          mountIridescentWing(body, rig, s, [0.24, chTop - 0.68, -0.40], 1.34, 0.50, -0.34, wingMat, m.secondary, 4.2, 0.38);
        });

        // Orbiting glowing spore lights
        pixelOrbitDots(body, rig, m, 12, 1.56, chY - 0.10, 0.42, 0.90, 0.050);
      }
    }

    function buildFloraTeenA(m, rig) { buildFloraMecha(m, rig, 'teen', 'A'); }
    function buildFloraAdultA(m, rig) { buildFloraMecha(m, rig, 'adult', 'A'); }
    function buildFloraTeenB(m, rig) { buildFloraMecha(m, rig, 'teen', 'B'); }
    function buildFloraAdultB(m, rig) { buildFloraMecha(m, rig, 'adult', 'B'); }
    function buildFloraElderB(m, rig) { buildFloraMecha(m, rig, 'elder', 'B'); }

    // =========================================================================
    // PATCH A9 (PART 9/9): TURBO OPSI A & B, SCULPTED (BABY / TEEN / ADULT / ELDER)
    // Supersonic Dragonfly.
    // A = Supersonic Vector Interceptor (Male / Racer), orange-slate with cyan core,
    // B = Aero-Glide Navigator (Female / Courier), teal-blue & coral with holograms.
    // Child-safe: rounded thruster pods with soft light trail (no fire/sparks),
    // rounded-tip translucent dragonfly wings (no sharp blades), cute toy aviator
    // goggles, holographic route compasses, and soft glowing wind ribbons.
    // Compact 8-wing Elder gyro layout (shared geometry, <= 2.4x shoulder width)
    // for 390x700 & 360x640 portrait framing and clean Duet 11 spacing.
    // =========================================================================

    let turboWingTex = null;
    function getTurboWingTex() {
      if (!turboWingTex) {
        turboWingTex = makeCanvasTex(128, (ctx, s) => {
          const g = ctx.createLinearGradient(0, 0, s, 0);
          g.addColorStop(0.00, '#fff7ed');
          g.addColorStop(0.45, '#e0f2fe');
          g.addColorStop(0.85, '#bae6fd');
          g.addColorStop(1.00, '#fef3c7');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, s, s);
          // Delicate dragonfly venation cells
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.42);
          ctx.lineTo(s, s * 0.34);
          ctx.moveTo(0, s * 0.56);
          ctx.lineTo(s, s * 0.62);
          ctx.stroke();
          ctx.lineWidth = 1.1;
          for (let i = 1; i < 8; i++) {
            const x = (i / 8) * s;
            ctx.beginPath();
            ctx.moveTo(x, s * 0.14);
            ctx.lineTo(x + s * 0.04, s * 0.86);
            ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          for (let j = 1; j <= 3; j++) {
            ctx.beginPath();
            ctx.moveTo(0, (j / 4) * s);
            ctx.quadraticCurveTo(s * 0.5, ((j + 0.2) / 4) * s, s, (j / 4) * s);
            ctx.stroke();
          }
        });
        try { sharedTextures.add(turboWingTex); } catch (e) { /* ignore */ }
      }
      return turboWingTex;
    }

    function makeTurboWingMat(m, isB = false, isElder = false) {
      if (isSilhouette) return m.armor;
      const t = getTurboWingTex();
      const tint = isElder ? (isB ? 0x67e8f9 : 0xfde047) : (isB ? 0x38bdf8 : 0xfb923c);
      const em = isElder ? (isB ? 0x22d3ee : 0xf59e0b) : (isB ? 0x0891b2 : 0xea580c);
      return new THREE.MeshStandardMaterial({
        map: t,
        color: tint,
        emissive: em,
        emissiveMap: t,
        emissiveIntensity: isElder ? 0.56 : 0.42,
        transparent: true,
        opacity: isElder ? 0.84 : 0.74,
        roughness: 0.20,
        metalness: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false
      });
    }

    function turboSlateMat(m) {
      if (isSilhouette) return m.armor;
      return new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        emissive: 0x0f172a,
        emissiveIntensity: 0.10,
        metalness: 0.72,
        roughness: 0.28
      });
    }

    // Shared rounded-tip dragonfly wing geometry + leading-edge vein (unit length 1.0, scaled per tier)
    function createTurboWingGeo(length = 1.0, width = 0.34) {
      const s = new THREE.Shape();
      s.moveTo(0, 0.02);
      s.bezierCurveTo(length * 0.26, width * 0.52, length * 0.72, width * 0.58, length * 0.96, width * 0.20);
      s.quadraticCurveTo(length * 1.04, 0.0, length * 0.94, -width * 0.22);
      s.bezierCurveTo(length * 0.68, -width * 0.44, length * 0.28, -width * 0.34, 0, -0.05);
      s.closePath();
      const geo = new THREE.ShapeGeometry(s, 10);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const u = Math.min(1, Math.max(0, pos.getX(i) / (length * 1.04)));
        const v = Math.min(1, Math.max(0, (pos.getY(i) + width * 0.45) / (width * 1.05)));
        uv.setXY(i, u, v);
      }
      uv.needsUpdate = true;
      const vein = makeCurvedHorn([
        [0, 0.01, 0.01],
        [length * 0.34, width * 0.30, 0.012],
        [length * 0.74, width * 0.32, 0.012],
        [length * 0.96, width * 0.12, 0.01]
      ], Math.max(0.010, width * 0.048), 0.006, 10, 6);
      return { geo, vein };
    }

    // Mounts a shared dragonfly wing inside a flapping rig.wings pivot (zero per-wing geometry bloat)
    function mountTurboWing(parent, rig, s, pos, scaleX, scaleY, tiltZ, wingPair, mat, veinMat, speed = 8.4, baseSweep = 0.24) {
      const pivot = new THREE.Group();
      pivot.position.set(s * pos[0], pos[1], pos[2]);
      const tilt = new THREE.Group();
      tilt.rotation.z = s * tiltZ;
      tilt.scale.set(scaleX, scaleY, 1);
      pivot.add(tilt);

      const mem = new THREE.Mesh(wingPair.geo, mat);
      if (s < 0) mem.rotation.y = Math.PI;
      tilt.add(mem);
      if (veinMat && wingPair.vein) {
        const vn = new THREE.Mesh(wingPair.vein, veinMat);
        if (s < 0) vn.rotation.y = Math.PI;
        tilt.add(vn);
      }
      parent.add(pivot);
      rig.wings.push({ mesh: pivot, side: s, baseRot: s * baseSweep, amp: 0.14, speed });
    }

    // Cute rounded toy aviator goggles (gold frame on Elder, soft cyan glass lenses)
    function createTurboGoggles(m, scale = 1.0, isGold = false) {
      const g = new THREE.Group();
      const frameMat = isGold ? m.gold : turboSlateMat(m);
      const lensMat = docGlass(m, isGold ? 0xbae6fd : 0x38bdf8, isGold ? 0xfde047 : 0x06b6d4, 0.55, 0.58);
      const rimGeo = new THREE.TorusGeometry(0.105 * scale, 0.022 * scale, 6, 14);
      const lensGeo = new THREE.CircleGeometry(0.095 * scale, 12);
      const glows = [];

      [-1, 1].forEach((s) => {
        const rim = new THREE.Mesh(rimGeo, frameMat);
        rim.position.set(s * 0.125 * scale, 0, 0);
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.position.set(s * 0.125 * scale, 0, 0.008 * scale);
        const stud = new THREE.Mesh(new THREE.SphereGeometry(0.024 * scale, 6, 6), isGold ? m.warmWhite : m.core);
        stud.position.set(s * 0.235 * scale, 0, -0.02 * scale);
        g.add(rim, lens, stud);
        glows.push(stud);
      });

      const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * scale, 0.018 * scale, 0.08 * scale, 6), frameMat);
      bridge.rotation.z = Math.PI / 2;
      g.add(bridge);
      g.userData.glows = glows;
      return g;
    }

    // Rounded aerodynamic vector thruster pod (soft glowing cyan light dome — NO fire/sparks!)
    function createTurboThrusterPod(m, scale = 1.0, isElder = false) {
      const g = new THREE.Group();
      const slate = turboSlateMat(m);
      const shell = new THREE.Mesh(
        makeLatheProfile([
          [0.08 * scale, -0.28 * scale],
          [0.145 * scale, -0.14 * scale],
          [0.155 * scale, 0.12 * scale],
          [0.105 * scale, 0.28 * scale],
          [0.01 * scale, 0.34 * scale]
        ], 12),
        isElder ? m.gold : m.armor
      );
      shell.rotation.x = Math.PI / 2;
      g.add(shell);

      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.148 * scale, 0.022 * scale, 6, 14), isElder ? m.warmWhite : slate);
      collar.position.z = 0.08 * scale;
      const trailRing = new THREE.Mesh(new THREE.TorusGeometry(0.11 * scale, 0.018 * scale, 6, 14), m.core);
      trailRing.position.z = -0.26 * scale;
      const trailDome = new THREE.Mesh(new THREE.SphereGeometry(0.085 * scale, 10, 8), m.core);
      trailDome.scale.set(1.0, 1.0, 1.45);
      trailDome.position.z = -0.32 * scale;
      g.add(collar, trailRing, trailDome);
      g.userData.core = trailDome;
      return g;
    }

    // Holographic Route Compass (m.holo inner ring + 4 cardinal pointers so spin is unmistakable)
    function createTurboRouteCompass(m, scale = 1.0, isElder = false) {
      const g = new THREE.Group();
      const outer = new THREE.Mesh(new THREE.TorusGeometry(0.42 * scale, 0.024 * scale, 6, 22), isElder ? m.gold : m.core);
      const holoRing = new THREE.Mesh(new THREE.TorusGeometry(0.30 * scale, 0.016 * scale, 6, 16), m.holo);
      const center = new THREE.Mesh(new THREE.OctahedronGeometry(0.085 * scale, 0), m.core);
      center.scale.set(0.85, 0.85, 0.45);
      g.add(outer, holoRing, center);

      const ptrGeo = new THREE.OctahedronGeometry(0.048 * scale, 0);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const p = new THREE.Mesh(ptrGeo, i % 2 === 0 ? m.gold : m.core);
        p.scale.set(0.75, 1.45, 0.45);
        p.position.set(Math.cos(a) * 0.42 * scale, Math.sin(a) * 0.42 * scale, 0.01 * scale);
        p.rotation.z = a - Math.PI / 2;
        g.add(p);
      }
      g.userData.core = center;
      return g;
    }

    // Soft glowing light wind ribbon encircling Elder Turbo (calm light streams, no flames)
    function createTurboWindRibbon(m, radius = 1.12, ySpan = 0.34, isB = false) {
      const g = new THREE.Group();
      const ribMat = docGlass(m, isB ? 0x67e8f9 : 0xfef3c7, isB ? 0x22d3ee : 0xfde047, 0.65, 0.56);
      const pts = [];
      const steps = 20;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const ang = u * Math.PI * 1.72;
        const r = radius * (0.94 + Math.sin(u * Math.PI) * 0.10);
        pts.push([Math.cos(ang) * r, (u - 0.5) * ySpan, Math.sin(ang) * r]);
      }
      g.add(new THREE.Mesh(makeCurvedHorn(pts, 0.022, 0.010, 20, 6), ribMat));
      const beadGeo = new THREE.SphereGeometry(0.042, 8, 6);
      [0.15, 0.5, 0.85].forEach((u) => {
        const ang = u * Math.PI * 1.72;
        const b = new THREE.Mesh(beadGeo, m.core);
        b.position.set(Math.cos(ang) * radius, (u - 0.5) * ySpan, Math.sin(ang) * radius);
        g.add(b);
      });
      return g;
    }

    // Chunky child-safe roller skate boot + soft glowing wheels for Turbo Baby Opsi A
    function createTurboRollerSkates(m, s, scale = 1.0) {
      const g = new THREE.Group();
      const slate = turboSlateMat(m);
      const boot = new THREE.Mesh(new THREE.SphereGeometry(0.15 * scale, 12, 10), m.armor);
      boot.scale.set(0.95, 0.72, 1.38);
      boot.position.set(0, 0.14 * scale, 0.04 * scale);
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.16 * scale, 0.05 * scale, 0.34 * scale), slate);
      chassis.position.set(0, 0.08 * scale, 0.04 * scale);
      g.add(boot, chassis);

      const wheelGeo = new THREE.CylinderGeometry(0.068 * scale, 0.068 * scale, 0.048 * scale, 10);
      const hubGeo = new THREE.SphereGeometry(0.032 * scale, 6, 6);
      [-0.10, 0.10].forEach((wx) => {
        [-0.09, 0.15].forEach((wz) => {
          const w = new THREE.Mesh(wheelGeo, slate);
          w.rotation.z = Math.PI / 2;
          w.position.set(wx * scale, 0.068 * scale, wz * scale);
          const hub = new THREE.Mesh(hubGeo, m.core);
          hub.position.set(wx * 1.24 * scale, 0.068 * scale, wz * scale);
          g.add(w, hub);
        });
      });
      return g;
    }

    // Turbo Head A (Supersonic Vector Interceptor): aero helmet, prominent aviator goggles, swept ear vanes

    // Turbo Head B (Aero-Glide Navigator): sleek damselfly helm, large aviator goggles, coral-gold vanes

    // =========================================================================
    // TURBO OPSI A: BABY (ROLLER-SKATING DRAGONFLY DRONE + "TURBO" FLAG)
    // =========================================================================
    function buildTurboBabyA(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const slate = turboSlateMat(m), fr = ihFrame(m), arm = m.armor, PI = Math.PI, b = ihBin();
      const wingMat = makeTurboWingMat(m, false, false), wingPair = createTurboWingGeo(0.86, 0.22);

      // Dada capung: punggung menonjol tempat otot sayap, pinggang ramping
      const T = [[0.34, 0.14, 0.13, 0.13], [0.44, 0.22, 0.21, 0.23], [0.58, 0.29, 0.27, 0.32], [0.76, 0.35, 0.31, 0.40], [0.92, 0.30, 0.28, 0.34], [1.03, 0.17, 0.17, 0.19]];
      b.add(ihLoft(T, 20, 12), fr);
      b.add(ihPlate(T, { a: [(v) => -0.70 - 0.42 * v, (v) => 0.70 + 0.42 * v], u: [(c) => 2.05 + 0.45 * Math.abs(c * 2 - 1), 4.55], t: 0.048, n: 12, k: 5, back: true }), arm);
      b.add(ihPlate(T, { a: [-0.78, 0.78], u: [(c) => 1.10 + 0.30 * Math.abs(c * 2 - 1), (c) => 1.92 + 0.42 * Math.abs(c * 2 - 1)], t: 0.036, n: 10, k: 3, back: true }), slate);
      b.add(ihPlate(T, { a: [-0.66, 0.66], u: [0.25, (c) => 0.98 + 0.28 * Math.abs(c * 2 - 1)], t: 0.030, n: 8, k: 2, back: true }), arm);
      b.add(ihPlate(T, { a: [PI - 1.35, PI + 1.35], u: [1.1, 4.6], t: 0.050, n: 14, k: 6, round: 0.10, back: true }), arm);
      b.add(ihPlate(T, { a: [PI - 0.20, PI + 0.20], u: [1.4, 4.4], t: 0.085, n: 4, k: 5, round: 0.2, back: true }), slate);
      b.add(ihLens(0.112, 0.060), fr, [0, 0.775, 0.300]);
      const core = new THREE.Mesh(ihFlat(ihLoft([[0, 0.080, 0.080, 0.080], [0.030, 0.078, 0.078, 0.078], [0.050, 0.046, 0.046, 0.046]], 6, 2)), m.core);
      core.rotation.x = PI / 2; core.position.set(0, 0.775, 0.340); body.add(core); rig.corePulseMeshes.push(core);

      // Ekor capung: panjang, ramping, delapan ruas, sepasang capit tumpul
      const G = [[0, 0.080, 0.080, 0.080], [0.09, 0.175, 0.150, 0.160], [0.24, 0.180, 0.155, 0.165], [0.44, 0.125, 0.110, 0.115], [0.70, 0.098, 0.090, 0.092], [0.96, 0.102, 0.092, 0.095], [1.18, 0.118, 0.104, 0.108], [1.32, 0.075, 0.066, 0.070], [1.35, 0.030, 0.028, 0.028]];
      const tail = ihTail(G, [[0.55, 1.38, arm], [1.48, 2.30, slate], [2.40, 3.10, arm], [3.20, 3.88, arm], [3.98, 4.66, slate], [4.76, 5.42, arm], [5.52, 6.55, arm]], fr, null, { t: 0.030, rows: 14, bow: 0.10 });
      tail.position.set(0, 0.70, -0.24); tail.rotation.x = -1.36; body.add(tail);
      const tc = ihBin();
      [1, -1].forEach((s) => tc.add(ihBone([[0, 0.030], [0.5, 0.034], [0.9, 0.022], [1, 0.009]], [s * 0.035, 1.28, 0], [s * 0.075, 1.50, 0.02], 10, 5), slate));
      tc.into(tail);
      const tip = new THREE.Mesh(ihBall(0.044, 12, 8), m.core); tip.position.y = 1.36; tail.add(tip); rig.corePulseMeshes.push(tip);

      b.add(ihBone([[0, 0.125], [0.5, 0.105], [1, 0.130]], [0, 0.98, -0.01], [0, 1.12, 0.05], 14, 4), fr);

      // Kepala: dua mata majemuk besar di samping, helm balap bersirip
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.30, 0.10);
      const h = ihBin();
      const H = [[-0.300, 0.140, 0.180, 0.130], [-0.230, 0.260, 0.310, 0.240], [-0.100, 0.375, 0.405, 0.350], [0.040, 0.425, 0.425, 0.420], [0.180, 0.415, 0.390, 0.430], [0.290, 0.330, 0.300, 0.360], [0.360, 0.180, 0.160, 0.210], [0.378, 0.050, 0.045, 0.055]].map((q) => [...q, 0, 0, 2.2]);
      ihBabyHead(m, h, head, H, { u: [1.10, 4.05], w: 0.94, rim: slate, dy: -0.01, face: 0.98 });
      const K = [[0.115, 0.440, 0.425, 0.450], [0.205, 0.440, 0.410, 0.465], [0.315, 0.375, 0.335, 0.430], [0.410, 0.255, 0.225, 0.330], [0.465, 0.125, 0.105, 0.190], [0.478, 0.040, 0.036, 0.050]].map((q) => [...q, -0.012, 0, 2.2]);
      h.add(ihLoft(K, 26, 10), arm);
      h.add(ihPlate(K, { a: [-PI, PI], u: [-0.02, 0.36], t: 0.028, n: 24, k: 1, back: true }), m.gold);
      h.add(ihPlate(K, { a: [PI - 0.24, PI + 0.24], u: [0.6, 4.6], t: 0.130, n: 4, k: 7, round: 0.10, back: true, sink: 0.15 }), slate);
      [1, -1].forEach((s) => {
        h.add(ihPlate(K, { a: [1.00, 1.42], u: [0.75, 3.1], t: 0.030, n: 4, k: 5, round: 0.12, back: true }), slate, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        h.add(ihBall(0.180, 18, 12), fr, [s * 0.375, 0.005, 0.030], [0, s * 0.35, 0], [0.62, 1.08, 1.06]);
        h.add(ihBall(0.158, 18, 12), m.core, [s * 0.418, 0.005, 0.045], [0, s * 0.35, 0], [0.62, 1.08, 1.06]);
      });
      const gog = createTurboGoggles(m, 1.12, false);
      gog.position.set(0, 0.315, 0.375); gog.rotation.x = -0.55; head.add(gog);
      gog.userData.glows.forEach((gl) => rig.corePulseMeshes.push(gl));
      h.into(head); body.add(head);

      // Bendera TURBO di tiang punggung
      b.add(ihBone([[0, 0.055], [0.7, 0.055], [1, 0.034]], [0.27, 0.86, -0.28], [0.37, 1.02, -0.32], 12, 3), fr);
      b.add(ihBone([[0, 0.026], [1, 0.020]], [0.34, 0.95, -0.31], [0.50, 1.94, -0.36], 10, 2), m.gold);
      b.add(ihBall(0.040, 10, 8), m.gold, [0.50, 1.95, -0.36]);
      const flagMat = isSilhouette ? arm : new THREE.MeshBasicMaterial({ map: tex.turboFlag, side: THREE.DoubleSide });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.32), flagMat); flag.position.set(0.80, 1.76, -0.355); body.add(flag);
      b.into(body);

      [-1, 1].forEach((s) => {
        mountTurboWing(body, rig, s, [0.20, 0.96, -0.24], 1.0, 1.0, 0.34, wingPair, wingMat, m.gold, 9.2, 0.26);
        mountTurboWing(body, rig, s, [0.20, 0.78, -0.30], 0.88, 0.92, -0.10, wingPair, wingMat, slate, 9.2, 0.34);
        const leg = new THREE.Group(), lb = ihBin(); leg.name = 'IH_LEG'; leg.position.set(s * 0.19, 0.42, 0.02);
        lb.add(ihBall(0.100, 14, 10), fr);
        lb.add(ihBone([[0, 0.075], [0.4, 0.112, 0.120], [0.85, 0.095, 0.105], [1, 0.075]], [0, 0.0, 0], [s * 0.045, -0.225, 0.01], 14, 6), arm);
        lb.into(leg);
        const skate = createTurboRollerSkates(m, s, 0.96); skate.position.set(s * 0.05, -0.42, 0); leg.add(skate); body.add(leg);
      });
      ihArmKit(rig, body, [0.385, 0.86, 0.05], 0.86, slate, m.gold, fr);
    }

    // =========================================================================
    // TURBO OPSI B: BABY (TEAL DAMSELFLY BABY + OVERSIZED AVIATOR GOGGLES)
    // =========================================================================
    function buildTurboBabyB(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);
      const wingMat = makeTurboWingMat(m, true, false), wingPair = createTurboWingGeo(0.80, 0.22), fr = ihFrame(m), arm = m.armor, coral = m.secondary, PI = Math.PI, b = ihBin();

      // Capung jarum: dada miring seperti perahu, ramping, menunduk ke depan
      const T = [[0.42, 0.11, 0.12, 0.11], [0.50, 0.185, 0.19, 0.18], [0.66, 0.245, 0.245, 0.265], [0.84, 0.275, 0.255, 0.310], [0.98, 0.245, 0.225, 0.275], [1.08, 0.140, 0.140, 0.160]];
      b.add(ihLoft(T, 20, 12), fr);
      b.add(ihPlate(T, { a: [(v) => -0.45 - 0.55 * v, (v) => 0.45 + 0.55 * v], u: [1.9, 4.7], t: 0.044, n: 12, k: 6, round: 0.08, back: true }), arm);
      [1, -1].forEach((s) => {
        b.add(ihPlate(T, { a: [(v) => 0.62 + 0.52 * v, (v) => 1.25 + 0.45 * v], u: [1.0, 4.5], t: 0.038, n: 6, k: 7, round: 0.08, back: true }), coral, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
        b.add(ihPlate(T, { a: [1.85, 3.02], u: [1.0, 4.6], t: 0.044, n: 10, k: 7, round: 0.10, back: true }), arm, [0, 0, 0], [0, 0, 0], [s, 1, 1]);
      });
      b.add(ihPlate(T, { a: [-0.52, 0.52], u: [0.8, 1.78], t: 0.034, n: 8, k: 3, round: 0.10, back: true }), arm);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.092, 0), m.core); core.scale.z = 0.6; core.position.set(0, 0.800, 0.300); body.add(core); rig.corePulseMeshes.push(core);

      // Syal pembalap: gelang leher dan dua ujung yang berkibar
      b.add(ihLoft([[1.030, 0.185, 0.185, 0.190], [1.055, 0.240, 0.235, 0.245], [1.105, 0.235, 0.230, 0.240], [1.135, 0.165, 0.165, 0.170]], 22, 6), coral);
      [[0.50, 0.32, 0.10], [0.38, 0.02, 0.22]].forEach((q) => b.add(ihLeaf(q[0], 0.080, 0.034, { n: 9, peak: 0.62, arch: 0.07, rise: -0.05, root: 0.55 }), coral, [0.08, 1.075, -0.17], [0, PI / 2 + q[1] - 0.35, q[2]]));
      b.add(ihBone([[0, 0.115], [0.5, 0.100], [1, 0.125]], [0, 1.05, 0], [0, 1.20, 0.05], 14, 4), fr);

      // Ekor jarum: panjang dan tipis, melengkung naik lewat tiga engsel
      const seg = [[[0, 0.72, -0.18], [0, 0.66, -0.52], 0.082], [[0, 0.655, -0.56], [0, 0.69, -0.94], 0.058], [[0, 0.70, -0.98], [0, 0.82, -1.32], 0.052], [[0, 0.84, -1.355], [0, 1.05, -1.60], 0.062]];
      seg.forEach((q, i) => { b.add(ihBall(q[2] * 0.86, 12, 8), fr, q[0]); b.add(ihBone([[0, q[2] * 0.70], [0.12, q[2]], [0.85, q[2] * 0.92], [1, q[2] * 0.66]], q[0], q[1], 14, 6), i % 2 ? coral : arm); });
      const tip = new THREE.Mesh(ihBone([[0, 0.040], [0.4, 0.056], [0.85, 0.036], [1, 0.012]], [0, 1.045, -1.595], [0, 1.180, -1.690], 12, 6), m.core); body.add(tip); rig.corePulseMeshes.push(tip);

      // Kepala lebar seperti palu, mata bulat di kedua ujung, kacamata penerbang
      const head = new THREE.Group(); head.name = 'IH_HD'; head.position.set(0, 1.36, 0.10);
      const h = ihBin();
      const H = [[-0.285, 0.150, 0.180, 0.135], [-0.215, 0.290, 0.305, 0.240], [-0.085, 0.410, 0.395, 0.345], [0.055, 0.450, 0.410, 0.390], [0.180, 0.410, 0.355, 0.380], [0.275, 0.295, 0.250, 0.300], [0.335, 0.150, 0.125, 0.160], [0.350, 0.045, 0.040, 0.050]].map((q) => [...q, 0, 0, 2.2]);
      ihBabyHead(m, h, head, H, { u: [1.05, 3.95], w: 0.92, rim: coral, face: 0.98 });
      h.add(ihPlate(H, { a: [PI - 1.75, PI + 1.75], u: [(c) => 1.6 + 2.4 * Math.pow(Math.abs(c * 2 - 1), 2), 6.4], t: 0.040, n: 18, k: 8, round: 0.05, back: true }), arm);
      h.add(ihPlate(H, { a: [PI - 0.16, PI + 0.16], u: [2.0, 6.4], t: 0.066, n: 3, k: 7, round: 0.15, back: true }), coral);
      h.add(ihPlate(H, { a: [-PI, PI], u: [4.34, 4.66], t: 0.036, n: 26, k: 1, back: true }), fr);
      [1, -1].forEach((s) => {
        h.add(ihBall(0.182, 18, 12), fr, [s * 0.430, 0.020, 0.010], [0, s * 0.3, 0], [0.70, 1.02, 1.02]);
        h.add(ihBall(0.160, 20, 14), m.core, [s * 0.480, 0.020, 0.022], [0, s * 0.3, 0], [0.70, 1.02, 1.02]);
        ihAntenna(h, [s * 0.150, 0.300, 0.020], [s * 0.235, 0.480, 0.010], [s * 0.285, 0.610, -0.080], coral, fr, 0.8);
        const t = new THREE.Mesh(ihBall(0.040, 12, 8), m.core); t.position.set(s * 0.290, 0.626, -0.092); head.add(t); rig.corePulseMeshes.push(t);
      });
      const gog = createTurboGoggles(m, 1.12, true); gog.position.set(0, 0.255, 0.375); gog.rotation.x = -0.62; head.add(gog);
      gog.userData.glows.forEach((gl) => rig.corePulseMeshes.push(gl));
      h.into(head); body.add(head);
      b.into(body);

      [-1, 1].forEach((s) => {
        mountTurboWing(body, rig, s, [0.16, 1.00, -0.24], 1.10, 0.95, 0.40, wingPair, wingMat, m.gold, 9.0, 0.26);
        mountTurboWing(body, rig, s, [0.16, 0.82, -0.28], 0.95, 0.88, -0.06, wingPair, wingMat, coral, 9.0, 0.34);
      });
      ihArmKit(rig, body, [0.320, 0.90, 0.06], 0.78, arm, coral, fr);
      ihHoverLegs(body, [0.115, 0.52, 0.06, 0.055, 0.42], 1.0, arm, coral, fr);
      pixelOrbitDots(body, rig, m, 4, 0.82, 0.52, 0.26, 1.8, 0.042);
    }

    // =========================================================================
    // SHARED SCULPTED BODY FOR TURBO TEEN / ADULT / ELDER (OPSI A & B)
    // =========================================================================
    function buildTurboMecha(m, rig, tier, v) {
      const body = new THREE.Group();
      rig.body.add(body);
      const isA = v === 'A';
      const isTeen = tier === 'teen', isAdult = tier === 'adult', isElder = tier === 'elder';
      // v9.0.3: Elder A memakai emas-amber khusus (bukan m.gold bersama) agar tidak memutih di bawah ACES dan tetap terbaca oranye Turbo
      if (isElder && isA && !isSilhouette) {
        m = Object.assign({}, m, { gold: new THREE.MeshStandardMaterial({ color: 0xe07a10, emissive: 0xc2410c, emissiveIntensity: 0.30, metalness: 0.86, roughness: 0.18 }) });
      }
      const slate = turboSlateMat(m);
      const wingMat = makeTurboWingMat(m, !isA, isElder);
      const wingPair = createTurboWingGeo(1.0, 0.30);

      const P = (isA ? {
        teen: { legLen: 1.24, legT: 0.64, legX: 0.21, pelW: 0.21, chW: 0.70, chH: 0.76, headS: 0.88, armLen: 0.98, armT: 0.64, armX: 0.50 },
        adult: { legLen: 1.60, legT: 0.94, legX: 0.31, pelW: 0.33, chW: 1.02, chH: 1.04, headS: 1.04, armLen: 1.40, armT: 0.92, armX: 0.78 },
        elder: { legLen: 1.66, legT: 0.88, legX: 0.29, pelW: 0.31, chW: 0.96, chH: 1.06, headS: 1.08, armLen: 1.42, armT: 0.88, armX: 0.76 }
      } : {
        teen: { legLen: 1.26, legT: 0.50, legX: 0.16, pelW: 0.18, chW: 0.56, chH: 0.72, headS: 0.90, armLen: 0.96, armT: 0.50, armX: 0.40 },
        adult: { legLen: 1.72, legT: 0.60, legX: 0.21, pelW: 0.23, chW: 0.76, chH: 1.00, headS: 1.02, armLen: 1.44, armT: 0.60, armX: 0.56 },
        elder: { legLen: 1.76, legT: 0.62, legX: 0.22, pelW: 0.24, chW: 0.80, chH: 1.04, headS: 1.08, armLen: 1.48, armT: 0.62, armX: 0.58 }
      })[tier];

      const legY = P.legLen;
      const chY = legY + (isTeen ? 0.05 : 0.12);
      const chTop = chY + 1.05 * P.chH;
      const armY = chY + 0.86 * P.chH;

      // Canon Elder: Cahaya Inti Aura (userData.isAura = true)
      if (isElder) addElderCoreLightAura(rig, m);

      // Legs & Pelvis
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, P.legLen, P.legT, isElder && isA);
        leg.position.set(s * P.legX, legY, 0);
        body.add(leg);
      });
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(P.pelW, 0.12, -0.22, P.pelW * 0.88),
        isElder ? m.gold : m.armor
      );
      pelvis.position.set(0, legY + 0.04, 0.02);
      body.add(pelvis);

      // Opsi B Adult & Elder: sleek aerodynamic courier hip fins
      if (!isA && !isTeen) {
        addPetalSkirt(body, legY + 0.04, 0.18 + P.pelW * 0.88, 6, isElder ? 0.74 : 0.60, 0.13, m.armor, isElder ? m.gold : m.secondary, 0.34, 0);
      }

      // Sculpted Chest
      const chest = createSculptedChestGroup(m, P.chW, P.chH, isElder && isA);
      chest.position.set(0, chY, 0);
      body.add(chest);

      const waist = new THREE.Mesh(new THREE.TorusGeometry(0.16 + P.chW * 0.12, 0.026, 6, 20), isElder ? m.gold : m.secondary);
      waist.rotation.x = Math.PI / 2;
      waist.position.set(0, chY + 0.06, 0);
      body.add(waist);

      // Aerodynamic Velocity Chest Core
      const coreY = chY + 0.60 * P.chH;
      const coreZ = 0.06 + 0.19 * P.chW + 0.11;
      const coreDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.13 * P.chW + 0.04, 0), m.core);
      coreDiamond.scale.set(0.90, 1.30, 0.55);
      coreDiamond.position.set(0, coreY, coreZ);
      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.22 * P.chW + 0.05, 0.022, 6, 20), isElder ? m.gold : (isA ? slate : m.secondary));
      coreRing.position.set(0, coreY, coreZ - 0.01);
      body.add(coreDiamond, coreRing);
      rig.corePulseMeshes.push(coreDiamond);
      rig.spinners.push({ mesh: coreRing, dir: isA ? 1.15 : -1.15, zSpin: true });

      // Slender aerodynamic dragonfly tail stabilizer behind waist
      const tailLen = isTeen ? 1.05 : 1.38;
      const tailRad = isA ? 0.18 : 0.14;
      const tail = createMantisAbdomen(m, tailLen, tailRad, isElder ? m.gold : m.secondary, isElder ? m.warmWhite : m.armor, 'teardrop');
      tail.position.set(0, chY + 0.10, -0.26 * P.chW - 0.10);
      tail.rotation.x = -2.25;
      body.add(tail);
      rig.corePulseMeshes.push(tail.userData.tip);

      // Head with iconic Aviator Goggles
      const head = isA ? createTurboHeadA(m, P.headS, tier) : createTurboHeadB(m, P.headS, tier);
      head.position.set(0, chTop + 0.26 * P.headS, 0.06);
      body.add(head);
      head.userData.glows.forEach((g) => rig.corePulseMeshes.push(g));

      // Arms (forearm aero vanes mounted in child groups so rig.arms animates cleanly)
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, P.armLen, P.armT, isElder && isA);
        arm.position.set(s * P.armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        const vaneHold = new THREE.Group();
        vaneHold.position.set(s * (0.14 * P.armT + 0.04), -P.armLen * 0.68, 0.06);
        const aVane = new THREE.Mesh(
          makeBeveledExtrude([[0, 0.16], [0.10, 0.06], [0.06, -0.24], [0, -0.20]], 0.03, 0.008, 0.008, 4),
          isElder ? m.gold : (isA ? m.core : m.secondary)
        );
        if (s < 0) aVane.rotation.y = Math.PI;
        vaneHold.add(aVane);
        arm.add(vaneHold);
      });

      // --- TIER-SPECIFIC PROPS, THRUSTER PODS, ROUTE COMPASSES & WINGS ---
      if (isTeen) {
        if (isA) {
          // Teen A: compact rounded mini thruster pods on shoulders
          [-1, 1].forEach((s) => {
            const pod = createTurboThrusterPod(m, 0.72, false);
            pod.position.set(s * 0.50, chTop - 0.04, -0.22);
            pod.rotation.x = 0.24;
            body.add(pod);
            rig.corePulseMeshes.push(pod.userData.core);
          });
        } else {
          // Teen B: mini holographic route badge floating beside hip
          const miniComp = createTurboRouteCompass(m, 0.62, false);
          miniComp.position.set(0.86, chY + 0.32, 0.28);
          body.add(miniComp);
          rig.floaters.push({ mesh: miniComp, baseY: chY + 0.32, amp: 0.08, speed: 2.6 });
          rig.spinners.push({ mesh: miniComp, dir: 1.25, zSpin: true });
          rig.corePulseMeshes.push(miniComp.userData.core);
        }
        // 4 Rotor Dragonfly Wings (shared wingPair geometry)
        [-1, 1].forEach((s) => {
          mountTurboWing(body, rig, s, [0.18, chTop - 0.10, -0.24], 1.18, 0.96, 0.36, wingPair, wingMat, isA ? slate : m.gold, 9.5, 0.24);
          mountTurboWing(body, rig, s, [0.16, chTop - 0.40, -0.26], 0.94, 0.84, -0.18, wingPair, wingMat, m.secondary, 9.5, 0.32);
        });
        pixelOrbitDots(body, rig, m, 6, 1.08, chY + 0.12, 0.30, 1.6, 0.038);
      } else if (isAdult) {
        if (isA) {
          // Adult A: 2 rounded vector thruster pods on shoulders (soft cyan light domes, NO fire!)
          [-1, 1].forEach((s) => {
            const pod = createTurboThrusterPod(m, 1.12, false);
            pod.position.set(s * 0.74, chTop + 0.08, -0.24);
            pod.rotation.x = 0.20;
            body.add(pod);
            rig.corePulseMeshes.push(pod.userData.core);

            // 4 Rounded Assault Dragonfly Wings (compact span <= 1.72 per side for Duet 11!)
            mountTurboWing(body, rig, s, [0.24, chTop - 0.08, -0.34], 1.48, 1.12, 0.38, wingPair, wingMat, slate, 8.6, 0.26);
            mountTurboWing(body, rig, s, [0.22, chTop - 0.46, -0.36], 1.18, 0.94, -0.20, wingPair, wingMat, m.gold, 8.6, 0.34);
          });
        } else {
          // Adult B: 2 Floating Holographic Route Compasses (rig.floaters + rig.spinners, m.holo)
          [-1, 1].forEach((s) => {
            const comp = createTurboRouteCompass(m, 0.92, false);
            const cy = chY + 0.56 * P.chH;
            comp.position.set(s * 1.18, cy, 0.32);
            comp.rotation.y = s * -0.28;
            body.add(comp);
            rig.floaters.push({ mesh: comp, baseY: cy, amp: 0.10, speed: 2.3 + (s > 0 ? 0.3 : 0) });
            rig.spinners.push({ mesh: comp, dir: s * 1.15, zSpin: true });
            rig.corePulseMeshes.push(comp.userData.core);

            mountTurboWing(body, rig, s, [0.20, chTop - 0.06, -0.32], 1.46, 1.10, 0.40, wingPair, wingMat, m.gold, 8.2, 0.26);
            mountTurboWing(body, rig, s, [0.18, chTop - 0.44, -0.34], 1.16, 0.92, -0.18, wingPair, wingMat, m.secondary, 8.2, 0.34);
          });
        }
        pixelOrbitDots(body, rig, m, 8, 1.32, chY - 0.05, 0.36, 1.4, 0.044);
      } else if (isElder) {
        // Elder Canon (Penata Rute Agung):
        // 1) Golden Aviator Goggles (already mounted in head!)
        // 2) Large Holographic Route Compass behind shoulders + Floating Side Route Compass
        const bigCompass = createTurboRouteCompass(m, 2.48, true);
        bigCompass.position.set(0, chY + 0.72 * P.chH, -0.58);
        body.add(bigCompass);
        rig.spinners.push({ mesh: bigCompass, dir: 0.48, zSpin: true });
        rig.corePulseMeshes.push(bigCompass.userData.core);

        const sideCompass = createTurboRouteCompass(m, 0.86, true);
        const scY = chY + 0.48;
        sideCompass.position.set(isA ? -1.18 : 1.18, scY, 0.46);
        sideCompass.rotation.y = isA ? 0.34 : -0.34;
        body.add(sideCompass);
        rig.floaters.push({ mesh: sideCompass, baseY: scY, amp: 0.09, speed: 2.1 });
        rig.spinners.push({ mesh: sideCompass, dir: -1.1, zSpin: true });
        rig.corePulseMeshes.push(sideCompass.userData.core);

        // 3) Compact 8 Gyroscopic Dragonfly Wings (4 pairs sharing ONE wingPair geometry; <= 2.4x shoulder width!)
        const elderWingMat = isA ? wingMat : m.prismaticWing;
        const tiers = [
          { dy: 0.08, sx: 1.38, sy: 0.92, tz: 0.72, sw: 0.26 },
          { dy: -0.16, sx: 1.44, sy: 0.94, tz: 0.32, sw: 0.30 },
          { dy: -0.44, sx: 1.24, sy: 0.84, tz: -0.06, sw: 0.36 },
          { dy: -0.70, sx: 0.98, sy: 0.72, tz: -0.42, sw: 0.42 }
        ];
        [-1, 1].forEach((s) => {
          tiers.forEach((tw) => {
            mountTurboWing(body, rig, s, [0.22, chTop + tw.dy, -0.38], tw.sx, tw.sy, tw.tz, wingPair, elderWingMat, m.gold, 6.2, tw.sw);
          });
        });

        // 4) Soft Glowing Light Wind Ribbons (Pita Angin Cahaya Lembut)
        const rib1 = createTurboWindRibbon(m, 1.16, 0.42, !isA);
        rib1.position.set(0, chY - 0.22, 0);
        rib1.rotation.z = 0.16;
        const rib2 = createTurboWindRibbon(m, 0.96, 0.34, !isA);
        rib2.position.set(0, chY + 0.32, 0);
        rib2.rotation.set(0.14, Math.PI, -0.18);
        body.add(rib1, rib2);
        rig.spinners.push({ mesh: rib1, dir: 0.82 }, { mesh: rib2, dir: -1.05 });

        // 5) Orbiting Light Dots (rig.orbiters)
        pixelOrbitDots(body, rig, m, 10, 1.36, chY - 0.12, 0.36, 1.15, 0.044);
      }
    }

    function buildTurboTeenA(m, rig) { buildTurboMecha(m, rig, 'teen', 'A'); }
    function buildTurboAdultA(m, rig) { buildTurboMecha(m, rig, 'adult', 'A'); }
    function buildTurboElderA(m, rig) { buildTurboMecha(m, rig, 'elder', 'A'); }
    function buildTurboTeenB(m, rig) { buildTurboMecha(m, rig, 'teen', 'B'); }
    function buildTurboAdultB(m, rig) { buildTurboMecha(m, rig, 'adult', 'B'); }
    function buildTurboElderB(m, rig) { buildTurboMecha(m, rig, 'elder', 'B'); }

    // =========================================================================
    // STAGE 1: BABY MODEL BUILDER (1.55m — Chubby Bio-Toy Canon)
    // =========================================================================
    function buildBabyModel(cfg, m, rig) {
      const isA = currentVariant === 'A';
      const body = new THREE.Group();
      rig.body.add(body);

      if (cfg.id === 'flora' && isA) {
        for (let i = 0; i < 3; i++) {
          const seg = new THREE.Mesh(new THREE.SphereGeometry(0.42 - i * 0.05, 16, 14), i === 0 ? m.armor : m.secondary);
          seg.position.set(0, 0.56 - i * 0.04, 0.25 - i * 0.45);
          body.add(seg);
        }
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 16), m.armor);
        head.position.set(0, 0.88, 0.45);
        body.add(head);
        addExpressionFace(head, 0.0, 0.44, 1.05, m);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 8), m.secondary);
        stem.position.set(0, 1.44, 0.45);
        const leaf1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), m.core);
        leaf1.scale.set(1.6, 0.4, 0.8); leaf1.position.set(0.14, 1.56, 0.45); leaf1.rotation.z = 0.4;
        const leaf2 = leaf1.clone(); leaf2.position.x = -0.14; leaf2.rotation.z = -0.4;
        body.add(stem, leaf1, leaf2);
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.26, 12), m.core);
        can.position.set(0.58, 0.52, 0.42);
        const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.26, 8), m.secondary);
        spout.position.set(0.75, 0.62, 0.48); spout.rotation.z = -0.8;
        body.add(can, spout);
        rig.floaters.push({ mesh: can, baseY: 0.52, amp: 0.06, speed: 2.5 });
      } else if (cfg.id === 'melody' && isA) {
        const spk = new THREE.Mesh(new THREE.SphereGeometry(0.64, 20, 18), m.armor);
        spk.position.y = 0.82;
        const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.22, 0.14, 20), m.visor);
        cone.rotation.x = Math.PI / 2; cone.position.set(0, 0.82, 0.58);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.04, 8, 24), m.core);
        rim.position.set(0, 0.82, 0.64);
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 8, 18, Math.PI), m.secondary);
        handle.position.set(0, 1.38, 0);
        body.add(spk, cone, rim, handle);
        addExpressionFace(spk, 0.12, 0.58, 0.85, m);
        rig.corePulseMeshes.push(rim);
      } else if (cfg.id === 'turbo' && isA) {
        const torso = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 16), m.armor);
        torso.scale.set(1.0, 0.92, 1.25); torso.position.y = 0.86;
        const visor = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), m.visor);
        visor.position.set(0, 0.92, 0.38);
        body.add(torso, visor);
        addExpressionFace(visor, 0, 0.34, 0.9, m);
        [-0.32, 0.32].forEach((x) => {
          [-0.22, 0.22].forEach((z) => {
            const w = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 14), m.joint);
            w.rotation.z = Math.PI / 2; w.position.set(x, 0.16, z);
            body.add(w);
          });
        });
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 8), m.gold);
        pole.position.set(0.38, 1.52, -0.22);
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.30), new THREE.MeshBasicMaterial({ map: tex.turboFlag, side: THREE.DoubleSide }));
        flag.position.set(0.68, 1.82, -0.22);
        body.add(pole, flag);
      } else {
        const isWide = cfg.id === 'sparky' || cfg.id === 'gearbox';
        const torso = new THREE.Mesh(new THREE.SphereGeometry(isWide ? 0.56 : 0.48, 20, 16), m.armor);
        torso.scale.set(isWide ? 1.15 : 0.95, 0.96, cfg.id === 'nova' ? 1.25 : 1.02);
        torso.position.y = 0.68;

        const head = new THREE.Mesh(
          cfg.id === 'pixel' ? new THREE.CylinderGeometry(0.46, 0.48, 0.58, 6) : new THREE.SphereGeometry(0.46, 20, 16),
          m.armor
        );
        head.position.set(0, 1.22, 0.06);
        const visor = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 12), m.visor);
        visor.scale.set(1.12, 0.78, 0.52); visor.position.set(0, 0.0, 0.32);
        head.add(visor);
        addExpressionFace(head, 0.0, 0.47, 1.0, m);

        const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), m.core);
        chestCore.position.set(0, 0.72, 0.48);
        rig.corePulseMeshes.push(chestCore);

        [-1, 1].forEach((s) => {
          const arm = new THREE.Group();
          arm.position.set(s * (isWide ? 0.64 : 0.54), 0.78, 0.05);
          const aMesh = new THREE.Mesh(new THREE.SphereGeometry(cfg.id === 'docbot' ? 0.24 : 0.18, 12, 12), cfg.id === 'docbot' ? m.core : m.secondary);
          aMesh.scale.set(1, 1.25, 1); aMesh.position.y = -0.18;
          arm.add(aMesh); body.add(arm);
          rig.arms.push({ mesh: arm, side: s });

          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.34, 12), m.joint);
          leg.position.set(s * 0.26, 0.18, 0.02);
          body.add(leg);
        });

        body.add(torso, head, chestCore);

        if (cfg.id === 'sparky') {
          [-1, 1].forEach((s) => {
            const ant = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 6), isA ? m.core : m.secondary);
            ant.position.set(s * 0.24, 1.72, 0.12); ant.rotation.z = s * -0.28;
            body.add(ant);
          });
        } else if (cfg.id === 'docbot') {
          const abd = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), m.secondary);
          abd.scale.set(0.95, 0.85, 1.35); abd.position.set(0, 0.52, -0.58);
          body.add(abd);
        } else if (cfg.id === 'gearbox') {
          const helm = new THREE.Mesh(new THREE.SphereGeometry(0.49, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), m.secondary);
          helm.position.set(0, 1.28, 0.06);
          const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.05, 18), m.gold);
          brim.position.set(0, 1.36, 0.14);
          body.add(helm, brim);
        } else if (cfg.id === 'pixel') {
          const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 0.42, 6), m.secondary);
          tail.rotation.x = Math.PI / 2; tail.position.set(0, 0.62, -0.56);
          const buttLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 6), m.core);
          buttLamp.rotation.x = Math.PI / 2; buttLamp.position.set(0, 0.62, -0.80);
          const bola = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 1), m.core);
          bola.position.set(0.75, 1.05, 0.35);
          body.add(tail, buttLamp, bola);
          rig.corePulseMeshes.push(buttLamp);
          rig.floaters.push({ mesh: bola, baseY: 1.05, amp: 0.12, speed: 3.2 });
        } else if (cfg.id === 'nova') {
          const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 14), m.core);
          lantern.position.set(0, 0.58, -0.58);
          body.add(lantern); rig.corePulseMeshes.push(lantern);
        } else if (cfg.id === 'turbo') {
          [-1, 1].forEach((s) => {
            const gog = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.04, 8, 16), m.gold);
            gog.position.set(s * 0.18, 1.24, 0.48);
            body.add(gog);
          });
        }
      }

      if (['sparky', 'melody', 'pixel', 'nova', 'flora', 'turbo'].includes(cfg.id)) {
        [-1, 1].forEach((s) => {
          const w = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), m.wing);
          w.scale.set(1.5, 0.08, 0.82);
          w.position.set(s * 0.58, 0.96, -0.34);
          w.rotation.z = s * 0.32;
          body.add(w);
          rig.wings.push({ mesh: w, side: s, baseRot: s * -0.25, amp: 0.22, speed: 7.5 });
        });
      }
    }

    // =========================================================================
    // STAGE 2: TEEN MODEL BUILDER (2.35m — Bright Friendly Neon Fusion-Design)
    // =========================================================================
    function buildTeenModel(cfg, m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);

      const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.42, 12), m.joint);
      waist.position.y = 1.08;
      const chest = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 0.46), m.armor);
      chest.position.y = 1.54;
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 1), m.core);
      core.position.set(0, 1.55, 0.26);
      rig.corePulseMeshes.push(core);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), m.armor);
      head.position.set(0, 2.08, 0.04);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.20, 0.14), m.visor);
      visor.position.set(0, 0.0, 0.26); head.add(visor);
      addExpressionFace(head, 0.0, 0.34, 0.78, m);

      body.add(waist, chest, core, head);

      [-1, 1].forEach((s) => {
        const arm = new THREE.Group();
        arm.position.set(s * 0.52, 1.72, 0);
        const sh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), m.secondary);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.09, 0.42, 10), m.armor);
        upper.position.y = -0.24;
        const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.42, 10), m.secondary);
        fore.position.set(0, -0.62, 0.08);
        arm.add(sh, upper, fore);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        const leg = new THREE.Group();
        leg.position.set(s * 0.22, 0.94, 0);
        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.48, 10), m.armor);
        thigh.position.y = -0.24;
        const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 0.48, 10), m.secondary);
        shin.position.y = -0.68;
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.36), m.joint);
        foot.position.set(0, -0.92, 0.06);
        leg.add(thigh, shin, foot);
        body.add(leg);
      });

      if (cfg.id === 'sparky') {
        [-1, 1].forEach((s) => {
          const h = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.48, 6), m.core);
          h.position.set(s * 0.20, 2.48, 0.06); h.rotation.z = s * -0.35;
          const ew = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.04, 0.26), m.wing);
          ew.position.set(s * 0.62, 1.72, -0.32); ew.rotation.z = s * 0.42;
          body.add(h, ew);
          rig.wings.push({ mesh: ew, side: s, baseRot: s * -0.22, amp: 0.16, speed: 6 });
        });
      } else if (cfg.id === 'docbot') {
        const plusV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.05), m.core);
        const plusH = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.05), m.core);
        plusV.position.set(0, 1.56, 0.27); plusH.position.set(0, 1.56, 0.27);
        const scanVis = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 20, Math.PI), m.core);
        scanVis.position.set(0, 2.12, 0.18); scanVis.rotation.x = Math.PI / 2;
        body.add(plusV, plusH, scanVis);
      } else if (cfg.id === 'gearbox') {
        const gear = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 6, 8), m.gold);
        gear.position.set(0, 1.55, 0.27);
        const helm = new THREE.Mesh(new THREE.SphereGeometry(0.35, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), m.secondary);
        helm.position.set(0, 2.12, 0.04);
        body.add(gear, helm);
        rig.spinners.push({ mesh: gear, dir: 1.5, zSpin: true });
        [-1, 1].forEach((s) => {
          const sub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.62, 8), m.gold);
          sub.position.set(s * 0.58, 1.78, -0.28); sub.rotation.z = s * -0.5;
          body.add(sub);
        });
      } else if (cfg.id === 'melody') {
        for (let i = 0; i < 4; i++) {
          const ang = (i / 4) * Math.PI * 2;
          const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 16), m.wing);
          disc.rotation.x = Math.PI / 2;
          disc.position.set(Math.cos(ang) * 0.85, 1.65 + Math.sin(ang) * 0.35, -0.35);
          body.add(disc);
          rig.floaters.push({ mesh: disc, baseY: disc.position.y, amp: 0.08, speed: 3 + i * 0.4 });
        }
      } else if (cfg.id === 'pixel') {
        for (let i = 0; i < 10; i++) {
          const cube = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), m.core);
          const a = (i / 10) * Math.PI * 2;
          cube.position.set(Math.cos(a) * 0.95, 1.4 + (i % 3) * 0.25, Math.sin(a) * 0.65);
          body.add(cube);
          rig.orbiters.push({ mesh: cube, radius: 0.95, angle: a, speed: 1.4, baseY: cube.position.y });
        }
      } else if (cfg.id === 'nova') {
        const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.55, 12), m.gold);
        scope.rotation.x = Math.PI / 2; scope.position.set(0.45, 1.98, 0.18);
        const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), m.core);
        lantern.position.set(-0.48, 1.15, 0.18);
        body.add(scope, lantern);
        rig.corePulseMeshes.push(lantern);
      } else if (cfg.id === 'flora') {
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.24, 12), m.core);
        can.position.set(0.62, 1.02, 0.32);
        body.add(can);
        [-1, 1].forEach((s) => {
          const bud = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), m.secondary);
          bud.position.set(s * 0.16, 2.48, 0.08);
          const pw = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), m.wing);
          pw.scale.set(1.5, 0.06, 0.85); pw.position.set(s * 0.68, 1.62, -0.32);
          body.add(bud, pw);
          rig.wings.push({ mesh: pw, side: s, baseRot: s * -0.22, amp: 0.18, speed: 5.5 });
        });
      } else if (cfg.id === 'turbo') {
        [-1, 1].forEach((s) => {
          const gog = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 16), m.gold);
          gog.position.set(s * 0.14, 2.12, 0.33);
          body.add(gog);
          [1.82, 1.52].forEach((wy) => {
            const rw = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.035, 0.22), m.wing);
            rw.position.set(s * 0.72, wy, -0.30); rw.rotation.z = s * (wy > 1.7 ? 0.22 : -0.15);
            body.add(rw);
            rig.wings.push({ mesh: rw, side: s, baseRot: s * -0.15, amp: 0.15, speed: 9.5 });
          });
        });
      }
    }

    // =========================================================================
    // STAGE 3: ADULT MECHA BUILDER (3.35m — Distinct Bio-Insect Profession Forms)
    // =========================================================================
    function buildAdultModel(cfg, m, rig, isElder = false) {
      const isA = currentVariant === 'A';
      const body = new THREE.Group();
      rig.body.add(body);

      const isHeavy = isA && (cfg.id === 'sparky' || cfg.id === 'gearbox' || cfg.id === 'nova' || cfg.id === 'flora');
      const isSleek = !isA || cfg.id === 'docbot' || cfg.id === 'turbo';

      const wScale = isHeavy ? 1.25 : (isSleek ? 0.84 : 1.0);
      const hBoost = (cfg.id === 'docbot' || !isA) ? 1.08 : 1.0;

      [-1, 1].forEach((s) => {
        const leg = new THREE.Group();
        leg.position.set(s * 0.36 * wScale, 1.48 * hBoost, 0);
        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * wScale, 0.14 * wScale, 0.72 * hBoost, 12), m.armor);
        thigh.position.y = -0.36 * hBoost;
        const knee = new THREE.Mesh(new THREE.SphereGeometry(0.15 * wScale, 10, 10), m.joint);
        knee.position.y = -0.74 * hBoost;
        const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * wScale, 0.19 * wScale, 0.74 * hBoost, 12), m.secondary);
        shin.position.y = -1.12 * hBoost;
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28 * wScale, 0.16, 0.48), m.armor);
        foot.position.set(0, -1.42 * hBoost, 0.08);
        leg.add(thigh, knee, shin, foot);
        body.add(leg);
      });

      const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.76 * wScale, 0.30, 0.46), m.joint);
      pelvis.position.y = 1.54 * hBoost;
      const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * wScale, 0.30 * wScale, 0.42, 12), m.joint);
      waist.position.y = 1.88 * hBoost;
      const chest = new THREE.Mesh(new THREE.BoxGeometry(1.06 * wScale, 0.78, 0.62), m.armor);
      chest.position.y = 2.38 * hBoost;
      const chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), m.core);
      chestCore.position.set(0, 2.38 * hBoost, 0.34);
      rig.corePulseMeshes.push(chestCore);

      const head = new THREE.Group();
      head.position.set(0, 3.04 * hBoost, 0.06);
      const helm = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 1), m.armor);
      helm.scale.set(0.95, 1.08, 1.08);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.20), m.visor);
      visor.position.set(0, 0.02, 0.24);
      head.add(helm, visor);
      addExpressionFace(head, 0.02, 0.35, 0.72, m);

      body.add(pelvis, waist, chest, chestCore, head);

      let leftArm = null, rightArm = null;
      [-1, 1].forEach((s) => {
        const arm = new THREE.Group();
        arm.position.set(s * (0.72 * wScale), 2.66 * hBoost, 0);
        const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.44 * wScale, 0.34, 0.48), m.secondary);
        pauldron.position.set(s * 0.08, 0.08, 0);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * wScale, 0.12 * wScale, 0.56, 10), m.joint);
        upper.position.y = -0.34;
        const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * wScale, 0.16 * wScale, 0.58, 10), m.armor);
        fore.position.set(0, -0.88, 0.08);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.13 * wScale, 10, 10), m.secondary);
        hand.position.set(0, -1.22, 0.10);
        arm.add(pauldron, upper, fore, hand);
        body.add(arm);
        const armRec = { mesh: arm, side: s };
        rig.arms.push(armRec);
        if (s < 0) leftArm = armRec; else rightArm = armRec;
      });

      const sp = new THREE.Group();
      body.add(sp);

      const customElderWings = isElder && (
        cfg.id === 'sparky' ||
        cfg.id === 'melody' ||
        (cfg.id === 'pixel' && isA) ||
        cfg.id === 'docbot' ||
        cfg.id === 'turbo'
      );

      if (cfg.id === 'sparky') {
        [-1, 1].forEach((s) => {
          const horn = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.065, 8, 16, Math.PI * 0.72), isElder ? m.gold : m.secondary);
          horn.position.set(s * 0.26, 3.45 * hBoost, 0.08);
          horn.rotation.z = s * -0.45;
          sp.add(horn);
          if (!isElder) {
            const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.65, 10), m.secondary);
            coil.position.set(s * 0.72, 2.95, -0.35); coil.rotation.x = -0.35;
            sp.add(coil);
          }
        });
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.022, 6, 20, Math.PI), m.core);
        arc.position.set(0, 3.72 * hBoost, 0.08);
        sp.add(arc); rig.corePulseMeshes.push(arc);
        if (!customElderWings) {
          [-1, 1].forEach((s) => {
            const w = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.04, 0.34), isA ? m.wing : m.prismaticWing);
            w.position.set(s * 0.92, 2.55, -0.42); w.rotation.z = s * 0.45;
            sp.add(w); rig.wings.push({ mesh: w, side: s, baseRot: s * -0.25, amp: 0.16, speed: 6 });
          });
        }
      } else if (cfg.id === 'docbot') {
        if (isA) {
          [-1, 1].forEach((s) => {
            const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.78, 0.38), m.armor);
            pylon.position.set(s * 0.78, 3.08 * hBoost, -0.04);
            sp.add(pylon);
          });
        } else {
          [-1, 1].forEach((s) => {
            const ear = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.85, 6), m.armor);
            ear.position.set(s * 0.32, 3.55 * hBoost, 0.04); ear.rotation.z = s * -0.42;
            sp.add(ear);
            const armObj = s < 0 ? leftArm : rightArm;
            if (armObj) {
              const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 8, 22), m.core);
              sRing.rotation.x = Math.PI / 2; sRing.position.set(0, -0.78, 0.08);
              armObj.mesh.add(sRing);
              rig.spinners.push({ mesh: sRing, dir: s * 1.8 });
            }
          });
          const pV = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.06), m.core);
          const pH = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 0.06), m.core);
          pV.position.set(0, 3.66 * hBoost, 0.08); pH.position.set(0, 3.66 * hBoost, 0.08);
          sp.add(pV, pH);
          rig.corePulseMeshes.push(pV, pH);
        }
        if (!customElderWings) {
          [-1, 1].forEach((s) => {
            const w = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.55, 6), m.wing);
            w.position.set(s * 0.72, 2.35 * hBoost, -0.45); w.rotation.z = s * 0.52;
            sp.add(w); rig.wings.push({ mesh: w, side: s, baseRot: s * -0.2, amp: 0.12, speed: 4.5 });
          });
        }
      } else if (cfg.id === 'gearbox') {
        const gChest = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 6, 8), m.gold);
        gChest.position.set(0, 2.38 * hBoost, 0.35);
        sp.add(gChest); rig.spinners.push({ mesh: gChest, dir: 1.2, zSpin: true });
        if (isA) {
          [-1, 1].forEach((s) => {
            const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.75, 10), isElder ? m.warmCopper : m.secondary);
            pipe.position.set(s * 0.56, 2.95, -0.42);
            sp.add(pipe);
          });
        } else {
          [-1, 1].forEach((s) => {
            const sub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.85, 8), m.secondary);
            sub.position.set(s * 0.78, 2.15, -0.18); sub.rotation.z = s * 0.45;
            const sw = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.035, 0.28), m.wing);
            sw.position.set(s * 0.88, 2.75, -0.42); sw.rotation.z = s * 0.35;
            sp.add(sub, sw);
            rig.wings.push({ mesh: sw, side: s, baseRot: s * -0.2, amp: 0.16, speed: 6.5 });
          });
        }
      } else if (cfg.id === 'melody') {
        const tymbal = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 8, 20), m.core);
        tymbal.position.set(0, 2.38 * hBoost, 0.35);
        sp.add(tymbal); rig.corePulseMeshes.push(tymbal);
        [-1, 1].forEach((s) => {
          const ant = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.62, 8), m.wing);
          ant.position.set(s * 0.24, 3.55 * hBoost, 0.08); ant.rotation.z = s * -0.35;
          sp.add(ant);
        });
        if (!customElderWings) {
          [-1, 1].forEach((s) => {
            const w = new THREE.Mesh(new THREE.CircleGeometry(0.88, 20), isA ? m.soundDisc : m.wing);
            w.scale.set(1.25, 0.72, 1); w.position.set(s * 1.15, 2.55 * hBoost, -0.42);
            sp.add(w); rig.wings.push({ mesh: w, side: s, baseRot: s * -0.18, amp: 0.16, speed: 5.2 });
          });
        }
      } else if (cfg.id === 'pixel') {
        if (!isA) {
          for (let i = -2; i <= 2; i++) {
            const spk = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32 - Math.abs(i) * 0.04, 6), m.core);
            spk.position.set(i * 0.11, 3.48 * hBoost, 0.08);
            sp.add(spk);
          }
        }
        if (!customElderWings) {
          [-1, 1].forEach((s) => {
            [2.78, 2.18].forEach((wy, idx) => {
              const cw = new THREE.Mesh(new THREE.ConeGeometry(0.32 - idx * 0.06, 1.48 - idx * 0.25, 6), m.wing);
              cw.position.set(s * 0.92, wy * hBoost, -0.44);
              cw.rotation.z = s * (idx === 0 ? -0.95 : -1.35);
              sp.add(cw);
              rig.wings.push({ mesh: cw, side: s, baseRot: s * -0.22, amp: 0.18, speed: 7 });
            });
          });
        }
      } else if (cfg.id === 'nova') {
        if (isA) {
          [-1, 1].forEach((s) => {
            const tel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.85, 16), m.armor);
            tel.rotation.x = Math.PI / 2; tel.position.set(s * 0.88, 2.98, -0.05);
            const lens = new THREE.Mesh(new THREE.CircleGeometry(0.20, 16), m.core);
            lens.position.set(s * 0.88, 2.98, 0.39);
            sp.add(tel, lens);
          });
        } else {
          const halo = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.025, 8, 28), m.gold);
          halo.rotation.x = Math.PI / 2.2; halo.position.set(0, 3.55 * hBoost, -0.05);
          sp.add(halo); rig.spinners.push({ mesh: halo, dir: 0.8 });
          [-1, 1].forEach((s) => {
            const nw = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 2.15), m.nebula);
            nw.position.set(s * 0.85, 2.05 * hBoost, -0.48); nw.rotation.z = s * -0.25;
            sp.add(nw); rig.wings.push({ mesh: nw, side: s, baseRot: s * -0.15, amp: 0.10, speed: 3.5 });
          });
        }
      } else if (cfg.id === 'flora') {
        if (isA) {
          [-1, 1].forEach((s) => {
            const sol = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.42), m.solar);
            sol.position.set(s * 0.78, 3.02, -0.08); sol.rotation.z = s * -0.28;
            sp.add(sol);
            const armObj = s < 0 ? leftArm : rightArm;
            if (armObj) {
              const leafShield = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), m.armor);
              leafShield.scale.set(0.18, 1.35, 0.78); leafShield.position.set(s * 0.24, -0.82, 0.14);
              armObj.mesh.add(leafShield);
            }
          });
        } else {
          [-1, 1].forEach((s) => {
            const bw1 = new THREE.Mesh(new THREE.SphereGeometry(0.82, 16, 12), m.glassWing);
            bw1.scale.set(1.35, 0.92, 0.06); bw1.position.set(s * 1.25, 2.75 * hBoost, -0.42);
            bw1.rotation.z = s * 0.35;
            const bw2 = new THREE.Mesh(new THREE.SphereGeometry(0.58, 14, 10), m.glassWing);
            bw2.scale.set(1.15, 0.85, 0.06); bw2.position.set(s * 0.92, 1.88 * hBoost, -0.44);
            bw2.rotation.z = s * -0.28;
            sp.add(bw1, bw2);
            rig.wings.push(
              { mesh: bw1, side: s, baseRot: s * -0.22, amp: 0.18, speed: 4.5 },
              { mesh: bw2, side: s, baseRot: s * -0.20, amp: 0.16, speed: 4.5 }
            );
          });
        }
      } else if (cfg.id === 'turbo') {
        if (isA && !isElder) {
          [-1, 1].forEach((s) => {
            const pod = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.62, 0.42), m.secondary);
            pod.position.set(s * 0.72, 2.95, -0.35); pod.rotation.x = -0.32;
            sp.add(pod);
          });
        } else if (!isA) {
          [-1, 1].forEach((s) => {
            const comp = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.025, 8, 24), m.core);
            comp.position.set(s * 1.25, 2.52 * hBoost, 0.08);
            sp.add(comp); rig.spinners.push({ mesh: comp, dir: s * 1.4, zSpin: true });
          });
        }
        if (!customElderWings) {
          [-1, 1].forEach((s) => {
            [2.78, 2.28].forEach((wy, idx) => {
              const dw = new THREE.Mesh(new THREE.BoxGeometry(1.65 - idx * 0.25, 0.035, 0.24), m.wing);
              dw.position.set(s * 1.05, wy * hBoost, -0.38); dw.rotation.z = s * (idx === 0 ? 0.34 : -0.18);
              sp.add(dw); rig.wings.push({ mesh: dw, side: s, baseRot: s * -0.18, amp: 0.16, speed: 9 });
            });
          });
        }
      }

      return { body, sp, head, leftArm, rightArm, hBoost };
    }

    // =========================================================================
    // STAGE 4: ELDER BUILDER (DEWAN SESEPUH — CAHAYA INTI AURA + CANON 6 NOV)
    // =========================================================================
    function addElderCoreLightAura(rig, m) {
      if (isSilhouette) return;
      const outerMandala = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.036, 8, 36), m.gold);
      outerMandala.rotation.x = Math.PI / 2; outerMandala.position.y = 0.05;
      const innerMandala = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.026, 8, 28), m.core);
      innerMandala.rotation.x = Math.PI / 2; innerMandala.position.y = 0.07;

      const auraMat = new THREE.MeshBasicMaterial({
        color: 0xffd166, transparent: true, opacity: isSuperGear ? 0.2 : 0.12, alphaMap: getSoftTexture('fade'),
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const auraPillar = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.38, 3.85, 24, 1, true), auraMat);
      auraPillar.position.y = 1.95;

      outerMandala.userData.isAura = true;
      innerMandala.userData.isAura = true;
      auraPillar.userData.isAura = true;
      rig.body.add(outerMandala, innerMandala, auraPillar);
      rig.spinners.push(
        { mesh: outerMandala, dir: 0.42 },
        { mesh: innerMandala, dir: -0.68 }
      );
      rig.corePulseMeshes.push(auraPillar);
    }

    function buildFloraTreeTitanElder(m, rig) {
      const body = new THREE.Group();
      rig.body.add(body);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.85, 2.25, 14), m.bark);
      trunk.position.y = 1.45;
      body.add(trunk);

      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const root = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.26, 0.92, 8), m.bark);
        root.position.set(Math.cos(a) * 0.72, 0.22, Math.sin(a) * 0.72);
        root.rotation.z = -Math.cos(a) * 0.85;
        root.rotation.x = Math.sin(a) * 0.85;
        body.add(root);
      }

      const leafCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 1), m.core);
      leafCore.scale.set(0.85, 1.35, 0.65); leafCore.position.set(0, 1.85, 0.62);
      body.add(leafCore); rig.corePulseMeshes.push(leafCore);

      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.46, 0.62, 10), m.bark);
      head.position.set(0, 2.72, 0.14);
      body.add(head);
      addExpressionFace(head, 0.02, 0.38, 0.85, m);

      [-1, 1].forEach((s) => {
        const arm = new THREE.Group();
        arm.position.set(s * 0.92, 2.28, 0);
        const shLeaf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), m.armor);
        shLeaf.scale.set(1.25, 0.68, 1.1);
        const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.85, 10), m.bark);
        upper.position.y = -0.45;
        const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.26, 0.82, 10), m.bark);
        fore.position.set(s * 0.08, -1.12, 0.12);
        const moss = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), m.core);
        moss.position.set(s * 0.14, -1.05, 0.24); moss.scale.set(0.6, 1.2, 0.6);
        arm.add(shLeaf, upper, fore, moss);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });
      });

      const canopyGrp = new THREE.Group();
      canopyGrp.position.y = 3.25;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.85, 14, 10), i % 2 === 0 ? m.armor : m.secondary);
        leaf.scale.set(1.35, 0.26, 0.95);
        leaf.position.set(Math.cos(a) * 0.82, 0.10 + (i % 2) * 0.16, Math.sin(a) * 0.82);
        leaf.rotation.y = -a;
        canopyGrp.add(leaf);
      }
      const crownGlow = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.04, 8, 28), m.core);
      crownGlow.rotation.x = Math.PI / 2; crownGlow.position.y = 0.28;
      canopyGrp.add(crownGlow);
      body.add(canopyGrp);
      rig.spinners.push({ mesh: canopyGrp, dir: 0.18 });
    }

    // Four small glowing friend emblems orbiting the Mega-Baby Titan core (no UI text!)
    function createMegaBabyUnityEmblems(m, rig, body, centerY, radius, isA) {
      const copperMat = gearCopper(m);
      const tealOrbMat = isSilhouette ? m.armor : new THREE.MeshStandardMaterial({
        color: isA ? 0x0e7490 : 0xc046d4, emissive: isA ? 0x06b6d4 : 0xe879f9, emissiveIntensity: 0.72, roughness: 0.18
      });
      const orangeRingMat = isSilhouette ? m.armor : new THREE.MeshStandardMaterial({
        color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.75, roughness: 0.20
      });

      // 1) Golden Sun Emblem (Sparky)
      const sunEmb = new THREE.Group();
      sunEmb.add(
        new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), m.gold),
        new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.018, 6, 16), m.core)
      );

      // 2) Soft White Plus Emblem (Doc-Bot)
      const plusEmb = new THREE.Group();
      plusEmb.add(
        new THREE.Mesh(makePlusGeo(0.22, 0.045), m.warmWhite),
        pixelHexRing(0.16, 0.016, m.secondary)
      );

      // 3) Warm Copper Mini-Gear Emblem (Gearbox)
      const gearEmb = new THREE.Group();
      const gMesh = new THREE.Mesh(makeGearGeo(0.15, 0.11, 8, 0.04), copperMat);
      const gDot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), m.gold);
      gearEmb.add(gMesh, gDot);
      rig.spinners.push({ mesh: gMesh, dir: 1.8, zSpin: true });

      // 4) Orange-Teal Route Compass Emblem (Turbo)
      const compEmb = new THREE.Group();
      const cRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.020, 6, 16), orangeRingMat);
      const cNeedle = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), tealOrbMat);
      cNeedle.scale.set(0.65, 1.35, 0.50);
      compEmb.add(cRing, cNeedle);
      rig.spinners.push({ mesh: cNeedle, dir: -1.6, zSpin: true });

      [sunEmb, plusEmb, gearEmb, compEmb].forEach((emb, idx) => {
        const a = (idx / 4) * Math.PI * 2 + Math.PI / 4;
        const by = centerY + (idx % 2 === 0 ? 0.14 : -0.14);
        emb.position.set(Math.cos(a) * radius, by, Math.sin(a) * radius * 0.78);
        body.add(emb);
        rig.orbiters.push({ mesh: emb, radius, angle: a, speed: 0.78, baseY: by });
      });
    }

    function buildMegaBabyTitanCombiner(m, rig) {
      const isA = currentVariant === 'A';
      // v9.0.3: Opsi B memakai emas-mawar dan putih mutiara khusus agar jelas beda dari Opsi A (tanpa menyentuh m.gold bersama)
      if (!isA && !isSilhouette) {
        m = Object.assign({}, m, {
          gold: new THREE.MeshStandardMaterial({ color: 0xe9a0a0, emissive: 0xbe185d, emissiveIntensity: 0.28, metalness: 0.84, roughness: 0.20 }),
          warmWhite: new THREE.MeshStandardMaterial({ color: 0xfdf2f8, emissive: 0xf5d0fe, emissiveIntensity: 0.14, metalness: 0.35, roughness: 0.22 })
        });
      }
      if (isA && !isSilhouette) {
        m = Object.assign({}, m, { gold: new THREE.MeshStandardMaterial({ color: 0xf7b40a, emissive: 0xd97706, emissiveIntensity: 0.36, metalness: 0.86, roughness: 0.18 }) });
      }
      const body = new THREE.Group();
      rig.body.add(body);
      const copperMat = gearCopper(m);

      const legLen = isA ? 1.62 : 1.68;
      const legT = isA ? 1.06 : 0.86;
      const legX = isA ? 0.36 : 0.28;
      const chY = legLen + 0.12;
      const chW = isA ? 1.16 : 0.96;
      const chH = isA ? 1.10 : 1.08;
      const chTop = chY + 1.05 * chH;
      const armY = chY + 0.88 * chH;
      const armX = isA ? 0.88 : 0.74;

      // Sculpted heroic legs
      [-1, 1].forEach((s) => {
        const leg = createSculptedMechaLeg(m, s, legLen, legT, true);
        leg.position.set(s * legX, legLen, 0);
        body.add(leg);
      });

      // Sculpted Pelvis + Gearbox Waist Drive Gear
      const pelW = isA ? 0.42 : 0.33;
      const pelvis = new THREE.Mesh(
        ihPelvisGeo(pelW, 0.14, -0.28, pelW * 0.96),
        m.gold
      );
      pelvis.position.set(0, legLen + 0.04, 0.03);
      body.add(pelvis);

      if (!isA) {
        addPetalSkirt(body, legLen + 0.08, 0.34, 8, 0.78, 0.16, m.gold, m.warmWhite, 0.30, 0);
        addPetalSkirt(body, legLen + 0.06, 0.40, 8, 0.92, 0.18, m.silkCloak, m.goldCloak, 0.42, 0.5);
      }

      // Shared Drive Gear geometry (reused on waist and both shoulders!)
      const driveGearGeo = makeGearGeo(0.28, 0.21, 8, 0.06);
      const waistGear = new THREE.Mesh(driveGearGeo, copperMat);
      waistGear.scale.setScalar(0.68);
      waistGear.position.set(0, legLen + 0.06, 0.28);
      body.add(waistGear);
      rig.spinners.push({ mesh: waistGear, dir: -0.95, zSpin: true });

      // Sculpted Radiant Unity Chestplate
      const chest = createSculptedChestGroup(m, chW, chH, true);
      chest.position.set(0, chY, 0);
      body.add(chest);

      // Doc-Bot Heritage: Inti Heksagonal Putih + Soft Glowing Medical Plus (+)
      const coreY = chY + 0.62 * chH;
      const coreZ = 0.06 + 0.19 * chW + 0.12;
      const hexCore = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.09, 6), m.warmWhite);
      hexCore.rotation.x = Math.PI / 2;
      hexCore.position.set(0, coreY, coreZ);
      const softPlus = new THREE.Mesh(makePlusGeo(0.24, 0.05), m.core);
      softPlus.position.set(0, coreY, coreZ + 0.06);
      const hexFrame = pixelHexRing(0.36, 0.028, m.secondary);
      hexFrame.position.set(0, coreY, coreZ - 0.01);
      const outerGoldRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.018, 6, 26), m.gold);
      outerGoldRing.position.set(0, coreY, coreZ - 0.02);
      body.add(hexCore, softPlus, hexFrame, outerGoldRing);
      rig.corePulseMeshes.push(hexCore, softPlus);
      rig.spinners.push({ mesh: hexFrame, dir: 0.85, zSpin: true }, { mesh: outerGoldRing, dir: -0.55, zSpin: true });

      // Sparky Heritage: Noble Helmet + Mahkota Cahaya Inti (Crown Horns + Sun Halo)
      const head = createSculptedSparkyHead(m, 1.08, true);
      head.position.set(0, chTop + 0.28, 0.06);
      body.add(head);

      [-1, 1].forEach((s) => {
        const crownHorn = new THREE.Mesh(
          makeCurvedHorn([
            [s * 0.15, chTop + 0.46, 0.06],
            [s * 0.50, chTop + 0.72, 0.10],
            [s * 0.58, chTop + 1.04, 0.14],
            [s * 0.38, chTop + 1.22, 0.16]
          ], 0.064, 0.020, 16, 8),
          m.gold
        );
        const crownTip = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 6), m.core);
        crownTip.position.set(s * 0.38, chTop + 1.22, 0.16);
        body.add(crownHorn, crownTip);
        rig.corePulseMeshes.push(crownTip);
      });

      const crownArc = new THREE.Mesh(
        makeCurvedHorn([
          [-0.38, chTop + 1.22, 0.16], [-0.16, chTop + 1.32, 0.18], [0, chTop + 1.26, 0.18], [0.16, chTop + 1.32, 0.18], [0.38, chTop + 1.22, 0.16]
        ], 0.018, 0.018, 14, 6),
        m.core
      );
      const crownSun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), m.gold);
      crownSun.position.set(0, chTop + 1.28, 0.18);
      body.add(crownArc, crownSun);
      rig.corePulseMeshes.push(crownSun);

      // Radiant Core Light Sun Halo behind shoulders (Sparky Crown + Unity Ring)
      const sunHalo = createNovaConstellationHalo(m, 1.36, 8, m.gold, m.core);
      sunHalo.position.set(0, chY + 0.74 * chH, -0.52);
      const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.024, 6, 28), m.secondary);
      innerHalo.position.set(0, chY + 0.74 * chH, -0.50);
      body.add(sunHalo, innerHalo);
      rig.spinners.push({ mesh: sunHalo, dir: 0.42, zSpin: true }, { mesh: innerHalo, dir: -0.68, zSpin: true });

      // Arms + Gearbox Shoulder Drive Gears + Doc-Bot Sanctuary Wrist Rings
      [-1, 1].forEach((s) => {
        const arm = createSculptedMechaArm(m, s, 1.42, isA ? 1.06 : 0.88, true);
        arm.position.set(s * armX, armY, 0);
        body.add(arm);
        rig.arms.push({ mesh: arm, side: s });

        // Doc-Bot soft sanctuary ring orbiting wrist (child of arm)
        mountSonicRing(arm, rig, [s * 0.06, -1.16, 0.07], [0.28, 0, s * 0.22], 0.22, 0.014, m.secondary, m.core, s * 1.4, 2);

        // Gearbox Shoulder Drive Gear mounted cleanly on upper back-shoulder
        const shGear = new THREE.Mesh(driveGearGeo, copperMat);
        shGear.position.set(s * (armX * 0.84), chTop + 0.06, -0.26);
        const shHub = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), m.core);
        shHub.position.set(s * (armX * 0.84), chTop + 0.06, -0.20);
        body.add(shGear, shHub);
        rig.spinners.push({ mesh: shGear, dir: s * 0.95, zSpin: true });
        rig.corePulseMeshes.push(shHub);
      });

      // Turbo Heritage: 6 Prismatic Dragonfly Wings (3 pairs sharing ONE wing geometry, compact portrait span)
      const unityWingPair = createTurboWingGeo(1.0, 0.32);
      const wingTiers = [
        { dy: 0.14, sx: 1.62, sy: 1.08, tz: 0.56, sw: 0.28 },
        { dy: -0.28, sx: 1.46, sy: 0.98, tz: 0.14, sw: 0.34 },
        { dy: -0.68, sx: 1.18, sy: 0.84, tz: -0.28, sw: 0.40 }
      ];
      [-1, 1].forEach((s) => {
        wingTiers.forEach((wt) => {
          mountTurboWing(body, rig, s, [0.30, chTop + wt.dy, -0.40], wt.sx, wt.sy, wt.tz, unityWingPair, m.prismaticWing, m.gold, 4.6, wt.sw);
        });
      });

      // Flowing Light Cloak
      const cloak = new THREE.Mesh(makeCurvedCloak(1.08, 1.88, 2.38, 0.34), isA ? m.goldCloak : m.silkCloak);
      cloak.position.set(0, chY + 0.02, -0.38);
      body.add(cloak);

      // Four Orbiting Friend Emblems + Gentle Light Particles
      createMegaBabyUnityEmblems(m, rig, body, chY + 0.45 * chH, 1.48, isA);
      pixelOrbitDots(body, rig, m, 8, 1.56, chY - 0.15, 0.40, 0.92, 0.046);
    }

    function buildStage4Model(cfg, m, rig) {
      const isA = currentVariant === 'A';
      addElderCoreLightAura(rig, m);

      if (cfg.id === 'megababy') {
        buildMegaBabyTitanCombiner(m, rig);
        return;
      }

      if (cfg.id === 'flora' && isA) {
        buildFloraTreeTitanElder(m, rig);
        return;
      }

      const { sp, head, leftArm, rightArm, hBoost } = buildAdultModel(cfg, m, rig, true);

      if (cfg.id === 'sparky') {
        const sunCore = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), m.gold);
        sunCore.position.set(0, 2.38 * hBoost, 0.37);
        const sunRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.032, 8, 24), m.gold);
        sunRing.position.set(0, 2.38 * hBoost, 0.36);
        sp.add(sunCore, sunRing);
        rig.corePulseMeshes.push(sunCore);
        rig.spinners.push({ mesh: sunRing, dir: 0.85, zSpin: true });

        [-1, 1].forEach((s) => {
          [3.12, 2.55, 1.98].forEach((wy, idx) => {
            const bw = new THREE.Mesh(new THREE.BoxGeometry(1.85 - idx * 0.22, 0.045, 0.28), isA ? m.gold : m.prismaticWing);
            bw.position.set(s * 1.10, wy * hBoost, -0.44);
            bw.rotation.z = s * (0.52 - idx * 0.36);
            sp.add(bw);
            rig.wings.push({ mesh: bw, side: s, baseRot: s * -0.20, amp: 0.14, speed: 4.8 });
          });
        });
        const cloak = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 2.35), m.goldCloak);
        cloak.position.set(0, 1.82 * hBoost, -0.46); cloak.rotation.x = 0.16;
        sp.add(cloak);
        if (rightArm) {
          const staffGrp = new THREE.Group();
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.1, 10), m.gold);
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), m.core);
          orb.position.y = 1.62;
          const orbRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.028, 8, 20), m.gold);
          orbRing.position.y = 1.62;
          staffGrp.add(pole, orb, orbRing);
          staffGrp.position.set(0.18, -0.78, 0.28);
          rightArm.mesh.add(staffGrp);
          rig.corePulseMeshes.push(orb);
          rig.spinners.push({ mesh: orbRing, dir: 1.5 });
        }
      } else if (cfg.id === 'docbot') {
        if (head) {
          const cyberVisor = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.026, 8, 20, Math.PI), m.core);
          cyberVisor.rotation.x = Math.PI / 2;
          cyberVisor.position.set(0, 0.08, 0.10);
          head.add(cyberVisor);
        }

        const bookGrp = new THREE.Group();
        const pL = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.03), m.holo);
        pL.position.x = -0.18; pL.rotation.y = 0.35;
        const pR = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.03), m.holo);
        pR.position.x = 0.18; pR.rotation.y = -0.35;
        bookGrp.add(pL, pR);
        bookGrp.position.set(-1.18, 1.98 * hBoost, 0.52);
        sp.add(bookGrp);
        rig.floaters.push({ mesh: bookGrp, baseY: 1.98 * hBoost, amp: 0.10, speed: 2.2 });

        if (isA) {
          [-1, 1].forEach((s) => {
            const upBind = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.05, 0.28), m.armor);
            upBind.position.set(s * 1.05, 3.35, -0.46); upBind.rotation.z = s * 0.72;
            const upGlow = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.022, 0.10), m.core);
            upGlow.position.set(s * 1.05, 3.35, -0.42); upGlow.rotation.z = s * 0.72;
            const loBind = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.045, 0.24), m.wing);
            loBind.position.set(s * 0.96, 2.38, -0.48); loBind.rotation.z = s * -0.42;
            sp.add(upBind, upGlow, loBind);
            rig.wings.push(
              { mesh: upBind, side: s, baseRot: s * -0.24, amp: 0.14, speed: 4.5 },
              { mesh: upGlow, side: s, baseRot: s * -0.24, amp: 0.14, speed: 4.5 },
              { mesh: loBind, side: s, baseRot: s * -0.20, amp: 0.12, speed: 4.5 }
            );
          });
          [-1, 1].forEach((s) => {
            const shieldGrp = new THREE.Group();
            const shieldCore = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.72, 0.06, 20), m.wing);
            shieldCore.rotation.z = Math.PI / 2; shieldCore.scale.set(1.55, 1.0, 0.82);
            const shieldRim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.035, 8, 28), m.core);
            shieldRim.rotation.y = Math.PI / 2; shieldRim.scale.set(0.82, 1.55, 1.0);
            shieldGrp.add(shieldCore, shieldRim);
            const armObj = s > 0 ? rightArm : leftArm;
            if (armObj) {
              shieldGrp.position.set(s * 0.36, -0.82, 0.16);
              armObj.mesh.add(shieldGrp);
            }
          });
        } else {
          [-1, 1].forEach((s) => {
            [2.95, 2.22].forEach((wy, idx) => {
              const cw = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.85 - idx * 0.3, 6), m.wing);
              cw.position.set(s * 0.92, wy * hBoost, -0.46); cw.rotation.z = s * (idx === 0 ? -0.95 : -1.35);
              sp.add(cw); rig.wings.push({ mesh: cw, side: s, baseRot: s * -0.18, amp: 0.12, speed: 4.2 });
            });
          });
        }
      } else if (cfg.id === 'gearbox') {
        const bpGrp = new THREE.Group();
        const bpBase = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.04, 0.62), m.holo);
        const bpT1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.42, 0.22), m.holo); bpT1.position.set(-0.20, 0.22, 0);
        const bpT2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.62, 0.24), m.holo); bpT2.position.set(0.18, 0.32, 0);
        bpGrp.add(bpBase, bpT1, bpT2);
        bpGrp.position.set(0, 1.98, 0.95);
        sp.add(bpGrp);
        rig.floaters.push({ mesh: bpGrp, baseY: 1.98, amp: 0.08, speed: 2.0 });
        rig.spinners.push({ mesh: bpGrp, dir: 0.45 });

        if (isA) {
          [-1, 1].forEach((s) => {
            const armObj = s < 0 ? leftArm : rightArm;
            if (armObj) {
              const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.23, 0.56, 12), m.warmCopper);
              sleeve.position.set(0, -0.84, 0.08);
              const drill = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.88, 12), m.warmCopper);
              drill.rotation.x = Math.PI; drill.position.set(0, -1.42, 0.12);
              const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 8, 16), m.gold);
              collar.rotation.x = Math.PI / 2; collar.position.set(0, -1.04, 0.12);
              armObj.mesh.add(sleeve, drill, collar);
              rig.spinners.push({ mesh: drill, dir: s * 0.55 });
            }
          });
        } else {
          [-1, 1].forEach((s) => {
            [3.05, 2.55, 2.05].forEach((wy, idx) => {
              const bw = new THREE.Mesh(new THREE.BoxGeometry(1.65 - idx * 0.2, 0.04, 0.22), m.wing);
              bw.position.set(s * 0.98, wy * hBoost, -0.42); bw.rotation.z = s * (0.48 - idx * 0.35);
              sp.add(bw); rig.wings.push({ mesh: bw, side: s, baseRot: s * -0.2, amp: 0.14, speed: 5.5 });
            });
          });
        }
      } else if (cfg.id === 'melody') {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.045, 8, 32), m.gold);
        halo.position.set(0, 2.88 * hBoost, -0.45);
        const cloak = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.35), m.silkCloak);
        cloak.position.set(0, 1.85 * hBoost, -0.48); cloak.rotation.x = 0.15;
        sp.add(halo, cloak);
        rig.spinners.push({ mesh: halo, dir: 0.55, zSpin: true });

        if (isA) {
          [-1, 1].forEach((s) => {
            const discW = new THREE.Mesh(new THREE.CircleGeometry(1.32, 24), m.soundDisc);
            discW.position.set(s * 1.15, 2.62 * hBoost, -0.52);
            sp.add(discW);
            rig.wings.push({ mesh: discW, side: s, baseRot: s * -0.16, amp: 0.12, speed: 4.2 });
          });
        } else {
          const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.24, 6), m.gold);
          crown.position.set(0, 3.45 * hBoost, 0.06);
          sp.add(crown);
          [-1, 1].forEach((s) => {
            const pw1 = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), m.prismaticWing);
            pw1.scale.set(1.45, 0.92, 0.05); pw1.position.set(s * 1.35, 2.85 * hBoost, -0.46); pw1.rotation.z = s * 0.32;
            const pw2 = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 10), m.prismaticWing);
            pw2.scale.set(1.2, 0.85, 0.05); pw2.position.set(s * 1.05, 1.92 * hBoost, -0.48); pw2.rotation.z = s * -0.28;
            sp.add(pw1, pw2);
            rig.wings.push(
              { mesh: pw1, side: s, baseRot: s * -0.18, amp: 0.15, speed: 4.5 },
              { mesh: pw2, side: s, baseRot: s * -0.16, amp: 0.14, speed: 4.5 }
            );
          });
        }
      } else if (cfg.id === 'pixel') {
        const lattice = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.04, 6, 6), m.holo);
        lattice.position.set(0, 2.55 * hBoost, -0.55);
        sp.add(lattice); rig.spinners.push({ mesh: lattice, dir: 0.42, zSpin: true });

        for (let i = 0; i < 10; i++) {
          const nc = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), m.core);
          const a = (i / 10) * Math.PI * 2;
          nc.position.set(Math.cos(a) * 1.45, 1.9 + (i % 3) * 0.45, Math.sin(a) * 1.05);
          sp.add(nc);
          rig.orbiters.push({ mesh: nc, radius: 1.45, angle: a, speed: 1.05, baseY: nc.position.y });
        }

        if (isA) {
          const warmChestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), m.core);
          warmChestCore.position.set(0, 2.48, 0.36);
          const warmChestRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.032, 8, 24), m.wing);
          warmChestRing.position.set(0, 2.48, 0.34);
          const innerGlowPlate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.08), m.wing);
          innerGlowPlate.position.set(0, 2.46, 0.30);
          sp.add(warmChestCore, warmChestRing, innerGlowPlate);
          rig.corePulseMeshes.push(warmChestCore);
          rig.spinners.push({ mesh: warmChestRing, dir: 1.1, zSpin: true });

          [-1, 1].forEach((s) => {
            [2.92, 2.22].forEach((wy, idx) => {
              const cw = new THREE.Mesh(new THREE.ConeGeometry(0.40 - idx * 0.06, 1.92 - idx * 0.32, 6), m.wing);
              cw.position.set(s * 1.12, wy, -0.45);
              cw.rotation.z = s * (idx === 0 ? -0.92 : -1.32);
              sp.add(cw); rig.wings.push({ mesh: cw, side: s, baseRot: s * -0.20, amp: 0.15, speed: 5.5 });
            });
          });
        } else {
          const frRing = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.035, 8, 36), m.core);
          frRing.position.set(0, 2.38 * hBoost, -0.42);
          sp.add(frRing); rig.spinners.push({ mesh: frRing, dir: -0.55, zSpin: true });
        }
      } else if (cfg.id === 'nova') {
        const starMap = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 10), m.holo);
        starMap.position.set(1.22, 2.15 * hBoost, 0.48);
        const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 14), m.core);
        lantern.position.set(-0.48, 1.62 * hBoost, 0.35);
        sp.add(starMap, lantern);
        rig.spinners.push({ mesh: starMap, dir: 0.9 });
        rig.floaters.push({ mesh: starMap, baseY: 2.15 * hBoost, amp: 0.12, speed: 2.2 });
        rig.corePulseMeshes.push(lantern);

        if (isA) {
          const bigSun = new THREE.Mesh(new THREE.SphereGeometry(1.18, 20, 18), m.core);
          bigSun.position.set(0, 2.25, -0.92);
          const corona = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.045, 8, 32), m.gold);
          corona.position.set(0, 2.25, -0.92);
          sp.add(bigSun, corona);
          rig.corePulseMeshes.push(bigSun);
          rig.spinners.push({ mesh: corona, dir: 0.65, zSpin: true });
        } else {
          const telGrp = new THREE.Group();
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.56, 12), m.gold);
          tube.rotation.x = Math.PI / 2;
          const lens = new THREE.Mesh(new THREE.CircleGeometry(0.095, 12), m.core);
          lens.position.z = 0.29;
          telGrp.add(tube, lens);
          telGrp.position.set(-1.18, 2.28 * hBoost, 0.46);
          telGrp.rotation.y = 0.28;
          sp.add(telGrp);
          rig.floaters.push({ mesh: telGrp, baseY: 2.28 * hBoost, amp: 0.10, speed: 2.0 });

          [[-1.35, 3.25], [1.35, 3.15], [0, 3.72]].forEach(([gx, gy], idx) => {
            const gal = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 20), idx === 2 ? m.gold : m.core);
            gal.rotation.x = 1.1; gal.position.set(gx, gy * hBoost, -0.52);
            sp.add(gal); rig.spinners.push({ mesh: gal, dir: (idx % 2 ? 1 : -1) * 1.1 });
          });
        }
      } else if (cfg.id === 'flora') {
        const crownGrp = new THREE.Group();
        crownGrp.position.set(0, 3.68 * hBoost, 0);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const lf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), m.core);
          lf.scale.set(1.3, 0.22, 0.7);
          lf.position.set(Math.cos(a) * 0.52, 0, Math.sin(a) * 0.52);
          lf.rotation.y = -a;
          crownGrp.add(lf);
        }
        const aura = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.04, 8, 32), m.core);
        aura.rotation.x = Math.PI / 2.4; aura.position.set(0, 1.95 * hBoost, 0);
        sp.add(crownGrp, aura);
        rig.spinners.push({ mesh: crownGrp, dir: 0.45 }, { mesh: aura, dir: 0.85 });
      } else if (cfg.id === 'turbo') {
        [-1, 1].forEach((s) => {
          const gog = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.036, 8, 16), m.gold);
          gog.position.set(s * 0.14, 3.06 * hBoost, 0.36);
          sp.add(gog);
        });
        const compass = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.04, 8, 36), m.core);
        compass.position.set(0, 2.75 * hBoost, -0.52);
        const compassIn = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.025, 8, 24), m.gold);
        compassIn.position.set(0, 2.75 * hBoost, -0.52);
        const windRib1 = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.035, 8, 32), m.wing);
        windRib1.rotation.x = Math.PI / 2.1; windRib1.position.set(0, 1.15 * hBoost, 0);
        sp.add(compass, compassIn, windRib1);
        rig.spinners.push(
          { mesh: compass, dir: 0.65, zSpin: true },
          { mesh: compassIn, dir: -0.95, zSpin: true },
          { mesh: windRib1, dir: 1.25 }
        );
        [-1, 1].forEach((s) => {
          [3.15, 2.78, 2.42, 2.06].forEach((wy, idx) => {
            const gw = new THREE.Mesh(new THREE.BoxGeometry(1.78 - idx * 0.18, 0.035, 0.20), isA ? m.wing : m.prismaticWing);
            gw.position.set(s * 1.08, wy * hBoost, -0.42);
            gw.rotation.z = s * (0.48 - idx * 0.26);
            sp.add(gw);
            rig.wings.push({ mesh: gw, side: s, baseRot: s * -0.18, amp: 0.14, speed: 6.2 });
          });
        });
      }
    }

    // =========================================================================
    // CHARACTER INSTANCE FACTORY
    // =========================================================================
    function buildCharacterInstance(cfg, phaseIdx, xOffset = 0, labelText = null) {
      ihBuild = { id: cfg.id, variant: currentVariant, phase: phaseIdx };
      const m = createPaletteMaterials(cfg, phaseIdx);
      const rig = {
        root: new THREE.Group(),
        body: new THREE.Group(),
        cfg, phaseIdx,
        wings: [], arms: [], spinners: [], floaters: [], orbiters: [], corePulseMeshes: [],
        pedRim: null, pedestal: null
      };
      rig.root.position.x = xOffset;
      rig.root.userData.clickPhase = phaseIdx;
      rig.root.add(rig.body);

      if (cfg.id === 'sparky' && currentVariant === 'A') {
        if (phaseIdx === 0) buildSparkyBabyA(m, rig);
        else if (phaseIdx === 1) buildSparkyTeenA(m, rig);
        else if (phaseIdx === 2) buildSparkyAdultA(m, rig);
        else buildSparkyElderA(m, rig);
      } else if (cfg.id === 'sparky' && currentVariant === 'B') {
        if (phaseIdx === 0) buildSparkyBabyB(m, rig);
        else if (phaseIdx === 1) buildSparkyTeenB(m, rig);
        else if (phaseIdx === 2) buildSparkyAdultB(m, rig);
        else buildSparkyElderB(m, rig);
      } else if (cfg.id === 'docbot' && currentVariant === 'A') {
        if (phaseIdx === 0) buildDocBotBabyA(m, rig);
        else if (phaseIdx === 1) buildDocBotTeenA(m, rig);
        else if (phaseIdx === 2) buildDocBotAdultA(m, rig);
        else buildDocBotElderA(m, rig);
      } else if (cfg.id === 'docbot' && currentVariant === 'B') {
        if (phaseIdx === 0) buildDocBotBabyB(m, rig);
        else if (phaseIdx === 1) buildDocBotTeenB(m, rig);
        else if (phaseIdx === 2) buildDocBotAdultB(m, rig);
        else buildDocBotElderB(m, rig);
      } else if (cfg.id === 'gearbox' && currentVariant === 'A') {
        if (phaseIdx === 0) buildGearboxBabyA(m, rig);
        else if (phaseIdx === 1) buildGearboxTeenA(m, rig);
        else if (phaseIdx === 2) buildGearboxAdultA(m, rig);
        else buildGearboxElderA(m, rig);
      } else if (cfg.id === 'gearbox' && currentVariant === 'B') {
        if (phaseIdx === 0) buildGearboxBabyB(m, rig);
        else if (phaseIdx === 1) buildGearboxTeenB(m, rig);
        else if (phaseIdx === 2) buildGearboxAdultB(m, rig);
        else buildGearboxElderB(m, rig);
      } else if (cfg.id === 'melody' && currentVariant === 'A') {
        if (phaseIdx === 0) buildMelodyBabyA(m, rig);
        else if (phaseIdx === 1) buildMelodyTeenA(m, rig);
        else if (phaseIdx === 2) buildMelodyAdultA(m, rig);
        else buildMelodyElderA(m, rig);
      } else if (cfg.id === 'melody' && currentVariant === 'B') {
        if (phaseIdx === 0) buildMelodyBabyB(m, rig);
        else if (phaseIdx === 1) buildMelodyTeenB(m, rig);
        else if (phaseIdx === 2) buildMelodyAdultB(m, rig);
        else buildMelodyElderB(m, rig);
      } else if (cfg.id === 'pixel' && currentVariant === 'A') {
        if (phaseIdx === 0) buildPixelBabyA(m, rig);
        else if (phaseIdx === 1) buildPixelTeenA(m, rig);
        else if (phaseIdx === 2) buildPixelAdultA(m, rig);
        else buildPixelElderA(m, rig);
      } else if (cfg.id === 'pixel' && currentVariant === 'B') {
        if (phaseIdx === 0) buildPixelBabyB(m, rig);
        else if (phaseIdx === 1) buildPixelTeenB(m, rig);
        else if (phaseIdx === 2) buildPixelAdultB(m, rig);
        else buildPixelElderB(m, rig);
      } else if (cfg.id === 'nova' && currentVariant === 'A') {
        if (phaseIdx === 0) buildNovaBabyA(m, rig);
        else if (phaseIdx === 1) buildNovaTeenA(m, rig);
        else if (phaseIdx === 2) buildNovaAdultA(m, rig);
        else buildNovaElderA(m, rig);
      } else if (cfg.id === 'nova' && currentVariant === 'B') {
        if (phaseIdx === 0) buildNovaBabyB(m, rig);
        else if (phaseIdx === 1) buildNovaTeenB(m, rig);
        else if (phaseIdx === 2) buildNovaAdultB(m, rig);
        else buildNovaElderB(m, rig);
      } else if (cfg.id === 'flora' && currentVariant === 'A') {
        if (phaseIdx === 0) buildFloraBabyA(m, rig);
        else if (phaseIdx === 1) buildFloraTeenA(m, rig);
        else if (phaseIdx === 2) buildFloraAdultA(m, rig);
        else buildFloraElderA(m, rig);
      } else if (cfg.id === 'flora' && currentVariant === 'B') {
        if (phaseIdx === 0) buildFloraBabyB(m, rig);
        else if (phaseIdx === 1) buildFloraTeenB(m, rig);
        else if (phaseIdx === 2) buildFloraAdultB(m, rig);
        else buildFloraElderB(m, rig);
      } else if (cfg.id === 'turbo' && currentVariant === 'A') {
        if (phaseIdx === 0) buildTurboBabyA(m, rig);
        else if (phaseIdx === 1) buildTurboTeenA(m, rig);
        else if (phaseIdx === 2) buildTurboAdultA(m, rig);
        else buildTurboElderA(m, rig);
      } else if (cfg.id === 'turbo' && currentVariant === 'B') {
        if (phaseIdx === 0) buildTurboBabyB(m, rig);
        else if (phaseIdx === 1) buildTurboTeenB(m, rig);
        else if (phaseIdx === 2) buildTurboAdultB(m, rig);
        else buildTurboElderB(m, rig);
      } else {
        if (phaseIdx === 0) buildBabyModel(cfg, m, rig);
        else if (phaseIdx === 1) buildTeenModel(cfg, m, rig);
        else if (phaseIdx === 2) buildAdultModel(cfg, m, rig, false);
        else buildStage4Model(cfg, m, rig);
      }

      rig.spinners.forEach((s) => {
        const g = s.mesh.geometry;
        if (!s.zSpin && g && /^(Torus|Ring|Circle)/.test(g.type) && Math.abs(Math.abs(s.mesh.rotation.x) - Math.PI / 2) < 0.02) s.zSpin = true;
      });

      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 1.18, 0.08, 24),
        new THREE.MeshStandardMaterial({ color: 0x2c2440, metalness: 0.0, roughness: 1.0, envMapIntensity: 0.25 })
      );
      ped.position.y = -0.04;
      if (!isSilhouette) {
        const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: getSoftTexture('shadow'), transparent: true, opacity: 0.8, depthWrite: false }));
        shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.06; shadow.userData.isAura = true; shadow.userData.isGroundShadow = true;
        rig.root.add(shadow);
      }
      const pedRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.028, 8, 32), phaseIdx === 3 ? m.gold : m.core);
      pedRim.rotation.x = Math.PI / 2; pedRim.position.y = 0.01;
      if (!isSilhouette) {
        rig.root.add(ped, pedRim);
      } else {
        ped.geometry.dispose(); ped.material.dispose();
        pedRim.geometry.dispose();
      }
      rig.pedRim = isSilhouette ? null : pedRim;
      rig.pedestal = isSilhouette ? null : ped;

      if (labelText && !isSilhouette) {
        const lbl = makeLabelSprite(labelText, cfg.hex);
        lbl.position.set(0, phaseIdx === 0 ? 2.15 : (phaseIdx === 1 ? 2.95 : (phaseIdx === 2 ? 4.15 : 4.65)), 0);
        rig.root.add(lbl);
      }

      return rig;
    }

    // =========================================================================
    // DUNIA D 1/6: MENARA INTI (SPARKY), TAMAN PENYEMBUH (DOC-BOT), MUKA PORTAL {5,3,3}
    // =========================================================================
    // Anggaran per habitat: 9 ribu segitiga, 40 mesh, 6 mesh transparan, tanpa lampu baru.
    let habitat = null, lastPortalDoor = null;

    // Gabungkan banyak bentuk kecil menjadi satu geometri berwarna per simpul
    function habBag() {
      const pos = [], nor = [], col = [], o = new THREE.Object3D(), c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
      const bag = {
        add(geo, hex, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
          const g = geo.index ? geo.toNonIndexed() : geo, gp = g.attributes.position, gn = g.attributes.normal;
          o.position.set(...p); o.rotation.set(...r); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s);
          o.updateMatrix(); nm.getNormalMatrix(o.matrix); c.set(hex);
          for (let i = 0; i < gp.count; i++) {
            v.fromBufferAttribute(gp, i).applyMatrix4(o.matrix); pos.push(v.x, v.y, v.z);
            v.fromBufferAttribute(gn, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z);
            col.push(c.r, c.g, c.b);
          }
          return bag;
        },
        mesh(mat) {
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
          return new THREE.Mesh(g, mat);
        }
      };
      return bag;
    }

    const habMatte = (emissive = 0x000000, k = 0) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.05, envMapIntensity: 0.3, emissive, emissiveIntensity: k });
    const habGlow = () => new THREE.MeshBasicMaterial({ vertexColors: true });
    const habGlass = (hex, opacity, side) => new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity, side, depthWrite: false });

    // Satu kelompok benda yang mengecil saat berada di antara kamera dan karakter
    function habPiece(x, z, y = 0) {
      const g = new THREE.Group(); g.position.set(x, y, z);
      workplaceGroup.add(g); habitat.pieces.push({ g, x, z, r: Math.hypot(x, z) });
      return g;
    }
    function habTube(pts, r, seg = 10) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 6); }
    function habMotes(parent, n, r0, r1, h, hex, size) {
      const pos = new Float32Array(n * 3), seed = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const a = i * 2.399, r = r0 + (r1 - r0) * ((i * 0.618) % 1);
        pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = (i / n) * h; pos[i * 3 + 2] = Math.sin(a) * r; seed[i] = 0.16 + ((i * 0.37) % 1) * 0.22;
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: hex, size, map: getSoftTexture('dot'), transparent: true, opacity: 0.85, depthWrite: false }));
      pts.frustumCulled = false; parent.add(pts); habitat.motes.push({ attr: g.attributes.position, seed, h });
    }

    // Muka portal: sel terdekat {5,3,3} dengan 12 muka = 12 Pintu. Putaran 4D dihitung di vertex shader yang ringan.
    function buildPortalFace(parent, at, size, targetId) {
      const cell = IH.dunia.sel(), doors = targetId === 'duet9' ? [9] : [DOORS.find((d) => d.id === targetId).door], world = IH.dunia.worldOf(1).doors;
      const g = new THREE.Group(); g.position.set(...at); g.scale.setScalar(size); g.rotation.x = 0.18; parent.add(g);
      const uni = { a: { value: 0 } };
      const vert = `attribute vec4 p4; attribute vec4 rgba; uniform float a; varying vec4 vc;
        void main() { float c = cos(a), s = sin(a); vec4 q = vec4(p4.x * c - p4.w * s, p4.y, p4.z, p4.x * s + p4.w * c);
          vc = rgba; vc.a *= mix(0.16, 1.0, smoothstep(1.2, 2.6, p4.w));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(q.xyz / (3.0 - q.w) / 2.8, 1.0); }`;
      const frag = 'varying vec4 vc; void main() { gl_FragColor = vc; }';
      const put = (list, Type, opt) => {
        const geo = new THREE.BufferGeometry(), p4 = [], rgba = [], zero = new Float32Array(list.length * 3);
        list.forEach(([i, c, al]) => { p4.push(...(i.length ? i : cell.vert[i])); rgba.push(c.r, c.g, c.b, al); });
        geo.setAttribute('position', new THREE.BufferAttribute(zero, 3)); geo.setAttribute('p4', new THREE.Float32BufferAttribute(p4, 4)); geo.setAttribute('rgba', new THREE.Float32BufferAttribute(rgba, 4));
        const m = new Type(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
        m.frustumCulled = false; m.renderOrder = opt; g.add(m);
      };
      const hue = (hex) => new THREE.Color(hex).convertLinearToSRGB(), fill = [], wire = [], pale = hue(0xffedc2);
      cell.faces.forEach((f) => {
        const c = hue(DOORS[f.door - 1].hex), al = doors.includes(f.door) ? 0.85 : world.includes(f.door) ? 0.6 : 0.26;
        for (let k = 1; k < 4; k++) [0, k, k + 1].forEach((q) => fill.push([f.loop[q], c, al]));
      });
      const rail = hue(0x22d3ee), onRail = (e) => { const a = cell.rail.indexOf(e[0]), b = cell.rail.indexOf(e[1]); return a >= 0 && b >= 0 && Math.abs(a - b) === 1; };
      cell.edges.slice(0, 230).forEach((e) => e.forEach((i) => wire.push(onRail(e) ? [i, rail, 1] : [i, pale, 0.8])));
      cell.hex.forEach((h) => h.ring.forEach((v, k) => wire.push([v, pale, 1], [h.ring[(k + 1) % 6], pale, 1])));
      put(fill, THREE.Mesh, 3); put(wire, THREE.LineSegments, 4);
      const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      habitat.portal = { g, uni, size, intro: calm || lastPortalDoor === targetId ? 0 : 1 };
      workplaceSpinners.push({ mesh: g, dir: 0.22, zSpin: false });
      lastPortalDoor = targetId;
    }

    // Menara Inti: mungil di Baby, kolom Cahaya Inti emas di Elder
    function buildHabitatSparky(targetId) {
      const p = targetId === 'megababy' ? 3 : currentPhaseIdx, H = [3.1, 4.7, 6.0, 6.6][p], R = [0.5, 0.66, 0.8, 0.9][p], elder = p === 3;
      const amber = 0xa8560a, honey = 0xc9780f, plum = 0x2a1f5c, cyan = elder ? 0xe8940f : 0x0a9fbe, core = [0xf0a63a, 0xf5b52e, 0xf7bb30, 0xf59a12][p];
      const g = habPiece(0, -5.6), solid = habBag(), glow = habBag();
      const lathe = (pts, seg = 22) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x * R, y)), seg);
      solid.add(lathe([[0, 0], [2.25, 0], [2.4, 0.08], [2.3, 0.22], [1.8, 0.28], [1.72, 0.44], [1.3, 0.54], [0, 0.56]]), plum);
      for (let i = 0; i < 4; i++) {
        const a = Math.PI / 4 + i * Math.PI / 2, at = (r, y) => [Math.cos(a) * r * R, y, Math.sin(a) * r * R];
        solid.add(habTube([at(1.35, 0.4), at(1.62, H * 0.3), at(1.35, H * 0.65), at(0.86, H * 0.96)], 0.1 + R * 0.05), amber);
        glow.add(new THREE.SphereGeometry(0.09 + R * 0.05, 8, 6), core, at(1.62, H * 0.3));
      }
      solid.add(lathe([[1.12, 0], [1.2, 0.1], [1.05, 0.26], [0.6, 0.42], [0, 0.48]]), honey, [0, H * 0.94, 0]);
      glow.add(new THREE.CylinderGeometry(R * 0.36, R * 0.42, H * 0.9, 16, 1, true), core, [0, H * 0.5, 0]);
      const halo = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.92, R * 1.02, H * 0.88, 24, 1, true), habGlass(core, elder ? 0.34 : 0.2, THREE.DoubleSide));
      halo.position.y = H * 0.5; g.add(halo);
      // Cincin koil berputar pelan, dengan manik supaya putarannya terbaca
      const ringMat = habGlow(), coils = [2, 3, 4, 4][p];
      for (let i = 0; i < coils; i++) {
        const b = habBag(), r = R * (1.95 - i * 0.12);
        b.add(new THREE.TorusGeometry(r, 0.05 + R * 0.03, 5, 32), cyan, [0, 0, 0], [Math.PI / 2, 0, 0]);
        for (let k = 0; k < 3; k++) b.add(new THREE.SphereGeometry(0.1 + R * 0.06, 8, 6), honey, [Math.cos(k * 2.094) * r, 0, Math.sin(k * 2.094) * r]);
        const m = b.mesh(ringMat); m.position.y = H * (0.2 + i * 0.62 / Math.max(1, coils - 1)); g.add(m);
        workplaceSpinners.push({ mesh: m, dir: (i % 2 ? -1 : 1) * 0.45, zSpin: false });
      }
      if (elder) {
        const big = habBag().add(new THREE.TorusGeometry(2.5, 0.06, 6, 48), 0xe8940f).add(new THREE.TorusGeometry(2.15, 0.03, 4, 48), 0xf3b54a);
        for (let k = 0; k < 12; k++) big.add(new THREE.SphereGeometry(k % 3 ? 0.08 : 0.15, 6, 4), k % 3 ? 0xf3b54a : 0xe8940f, [Math.cos(k * Math.PI / 6) * 2.5, Math.sin(k * Math.PI / 6) * 2.5, 0]);
        const m = big.mesh(ringMat); m.position.set(0, 4.6, -0.5); g.add(m); workplaceSpinners.push({ mesh: m, dir: 0.12, zSpin: true });
      }
      // Empat menara kecil bulat sebagai pagar, tersambung busur cahaya lembut
      const h = [1.0, 1.5, 1.9, 2.2][p];
      const duo = targetId === 'duet9';
      [[p ? -3.6 : -3.1, -4.9], [2.9, -4.9], [-5.6, -2.6], [5.0, -3.3], [-3.2, 4.8], [3.2, 4.8]].forEach(([x, z], i) => {
        if ((i === 2 || i === 3) && p === 0) return;
        const f = habPiece(x, z), gate = i === 0 && !duo, k = i > 1 ? 0.8 : gate ? 0.72 : 1, b = habBag(), top = h * k;
        b.add(new THREE.LatheGeometry([[0, 0], [0.5, 0], [0.54, 0.08], [0.46, 0.2], [0.24, 0.32], [0.2, top * 0.7], [0.3, top * 0.86], [0.3, top * 0.92], [0, top * 0.94]].map((q) => new THREE.Vector2(q[0], q[1])), 12), i > 1 ? plum : amber);
        f.add(b.mesh(habMatte()));
        const o = habBag(); if (!gate) o.add(new THREE.SphereGeometry(0.3, 12, 8), cyan, [0, top + 0.18, 0]); o.add(new THREE.TorusGeometry(0.4, 0.035, 4, 22), honey, [0, top + 0.18, 0], [Math.PI / 2, 0, 0]);
        f.add(o.mesh(ringMat));
        if (gate) buildPortalFace(f, [0, top + [1.05, 1.2, 1.3, 1.4][p], 0], [0.82, 0.95, 1.05, 1.15][p], targetId);
        if (i < 2 && p > 0) glow.add(habTube([[x, top + 0.42, z + 5.6], [x * 0.7, top + 1.3, (z + 5.6) * 0.7], [Math.sign(x) * R * 1.5, H * 0.5, 0]], 0.035, 12), cyan);
      });
      // v11.6 Luka Hub: bekas jelaga halus di tepi rel daya dan satu tambalan berbaut
      [[0.40, 2.08, 1.0], [0.55, 1.96, 0.62]].forEach(([a, r, k]) => {
        const ang = a * Math.PI;
        solid.add(new THREE.SphereGeometry(0.5, 16, 6), 0x15100d, [Math.cos(ang) * r * R, 0.2, Math.sin(ang) * r * R], [0, -ang + Math.PI / 2, 0], [0.95 * R * k, 0.1, 0.42 * R * k]);
      });
      {
        const ang = 0.30 * Math.PI, px = Math.cos(ang) * 2.02 * R, pz = Math.sin(ang) * 2.02 * R, ry = -ang + Math.PI / 2;
        solid.add(new THREE.BoxGeometry(0.42 * R, 0.05, 0.26 * R), 0x7a6545, [px, 0.27, pz], [0, ry, 0]);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => solid.add(new THREE.SphereGeometry(0.03 + R * 0.01, 8, 6), 0xb89a62,
          [px + Math.cos(ry) * u * 0.16 * R + Math.sin(ry) * v * 0.09 * R, 0.3, pz - Math.sin(ry) * u * 0.16 * R + Math.cos(ry) * v * 0.09 * R]));
      }
      g.add(solid.mesh(habMatte(0x3a2408, 0.35)), glow.mesh(ringMat));
      // Lantai: cincin tipis dan bantalan cahaya
      const floor = habBag().add(new THREE.RingGeometry(3.72, 3.8, 72), cyan, [0, -0.05, 0], [-Math.PI / 2, 0, 0]);
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; floor.add(new THREE.CircleGeometry(0.22, 12), i % 2 ? honey : cyan, [Math.cos(a) * 4.7, -0.05, Math.sin(a) * 4.7], [-Math.PI / 2, 0, 0]); }
      workplaceGroup.add(floor.mesh(ringMat));
      habMotes(g, [14, 22, 30, 46][p], R * 1.4, R * 1.4 + 1.5, H + 0.8, elder ? 0xffd98a : 0xfff0b8, elder ? 0.2 : 0.15);
      if (duo) buildPortalFace(g, [-0.5, H + [1.1, 1.2, 1.25, 1.35][p], 0], [0.85, 0.95, 1.0, 1.05][p], targetId);
    }

    // Taman Penyembuh: beberapa kuncup di Baby, kubah penuh di Adult, pohon obat di Elder
    function buildHabitatDocBot(targetId) {
      const p = currentPhaseIdx, elder = p === 3, mint = 0x2f9f7c, leaf = 0x146048, sky = 0x1191c0, aqua = 0x49b6d2, gold = 0xf0a020, bone = 0x7fa9ae;
      const R = [2.5, 3.3, 3.7, 3.9][p], g = habPiece(0, -5.7), solid = habBag(), glow = habBag(), glowMat = habGlow(), matte = habMatte(0x0a2a26, 0.3);
      const petal = new THREE.OctahedronGeometry(0.1), eye = new THREE.OctahedronGeometry(0.075), sprig = new THREE.OctahedronGeometry(0.13), stem = new THREE.CylinderGeometry(0.02, 0.028, 1, 4, 1, true), blade = new THREE.OctahedronGeometry(0.13, 1), bud = new THREE.SphereGeometry(0.1, 6, 4);
      // Lengkung taman dengan sulur daun
      solid.add(new THREE.TorusGeometry(R, 0.15, 6, 28, Math.PI), bone);
      [-1, 1].forEach((s) => solid.add(new THREE.CylinderGeometry(0.3, 0.36, 0.26, 16), sky, [s * R, 0.13, 0]));
      for (let i = 1; i < 14; i++) { const a = i * Math.PI / 14, q = i % 2 ? 0.16 : -0.16; solid.add(blade, i % 3 ? leaf : mint, [Math.cos(a) * (R + q), Math.sin(a) * (R + q), 0.1], [0, 0, a + (i % 2 ? 0.5 : -0.5)], [1.5, 0.6, 0.5]); }
      const plus = (b, hex, x, y, z, k) => { b.add(new THREE.BoxGeometry(0.62, 0.22, 0.2), hex, [x, y, z], [0, 0, 0], k).add(new THREE.BoxGeometry(0.22, 0.62, 0.2), hex, [x, y, z], [0, 0, 0], k); [[0.31, 0], [-0.31, 0], [0, 0.31], [0, -0.31]].forEach(([u, v]) => b.add(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 8), hex, [x + u * k, y + v * k, z], [Math.PI / 2, 0, 0], k)); };
      // Petak bunga
      const bed = (deg, r, k, n) => {
        const a = deg * Math.PI / 180, f = habPiece(Math.sin(a) * r, -Math.cos(a) * r), b = habBag(), fl = habBag();
        b.add(new THREE.SphereGeometry(0.95, 14, 3, 0, Math.PI * 2, 0, Math.PI / 2), leaf, [0, 0, 0], [0, 0, 0], [k, 0.3 * k, k]).add(new THREE.TorusGeometry(0.98 * k, 0.09, 4, 14), bone, [0, 0.03, 0], [Math.PI / 2, 0, 0]);
        for (let i = 0; i < n; i++) {
          const t = i * 2.399, d = 0.68 * k * Math.sqrt((i + 0.4) / n), x = Math.cos(t) * d, z = Math.sin(t) * d, h = (0.42 + ((i * 0.41) % 1) * 0.42) * (0.75 + p * 0.12), y = 0.2 * k, hue = [sky, aqua, mint, elder ? gold : 0x4a86d8][(i + Math.round(Math.abs(deg))) % 4];
          b.add(stem, leaf, [x, y + h / 2, z], [0, 0, 0], [1, h, 1]).add(sprig, mint, [x + 0.1, y + h * 0.4, z], [0, 0, 0.6], [1.1, 0.35, 0.6]);
          if (p === 0) fl.add(bud, hue, [x, y + h + 0.05, z], [0, 0, 0], [1, 1.35, 1]);
          else { for (let q = 0; q < 5; q++) { const w = q * 1.2566 + i; fl.add(petal, hue, [x + Math.cos(w) * 0.12, y + h, z + Math.sin(w) * 0.12], [0, -w, 0.25], [1.15, 0.5, 0.8]); } fl.add(eye, elder ? 0xffe0a0 : 0xffe9a6, [x, y + h + 0.05, z]); }
        }
        f.add(b.mesh(matte), fl.mesh(glowMat));
      };
      const wide = !isLineupActive() && targetId !== 'duet9';
      [[-32, 5.0, 0.95, 4], [32, 5.0, 0.95, 4], [0, 4.5, 0.6, 3], [-60, 5.6, 1.05, 4], [60, 5.6, 1.05, 4], [150, 5.6, 0.95, 4], [-150, 5.6, 0.95, 4], [-92, 5.7, 0.95, 3], [92, 5.7, 0.95, 3]].slice(0, [3, 5, 9, 7][p]).forEach((q) => { if (wide || Math.abs(q[0]) < 45) bed(...q); });
      // Lentera plus yang melayang
      [[-3.2, 2.5, -4.7], [0.3, 3.9, -5.4], [-4.6, 3.6, -4.0], [4.8, 3.4, -3.6]].slice(0, [2, 3, 4, 4][p]).forEach(([x, y, z], i) => {
        const f = habPiece(x, z, y - (p ? 0 : 0.7)), b = habBag(); plus(b, elder ? gold : i % 2 ? sky : mint, 0, 0, 0, 0.8); b.add(new THREE.TorusGeometry(0.42, 0.025, 3, 20), aqua);
        f.add(b.mesh(glowMat)); habitat.bob.push({ g: f, y: f.position.y, a: i * 1.7 });
      });
      // Kubah rumah kaca: hanya sisi jauh yang digambar, jadi tidak pernah menutupi karakter
      if (p > 1) {
        const ribs = habBag(), rad = 8.3;
        for (let i = 0; i < 14; i++) ribs.add(new THREE.SphereGeometry(rad, 1, 12, i * Math.PI / 7, 0.02, 0, Math.PI / 2), bone);
        [0.42, 0.86, 1.28].forEach((t) => ribs.add(new THREE.SphereGeometry(rad, 42, 1, 0, Math.PI * 2, t, 0.016), bone));
        const rm = ribs.mesh(new THREE.MeshBasicMaterial({ color: 0x4f8f8c, side: THREE.BackSide })), glass = new THREE.Mesh(new THREE.SphereGeometry(rad + 0.03, 20, 6, 0, Math.PI * 2, 0, Math.PI / 2), habGlass(0x6fd8c8, 0.1, THREE.BackSide));
        rm.scale.y = glass.scale.y = 0.86; workplaceGroup.add(glass, rm);
      }
      // Portal di sisi kanan taman, dikelilingi daun hologram
      const gate = habPiece([1.4, 1.65, 1.95, 2.0][p], -5.0), gy = [1.8, 2.3, 2.75, 2.95][p], gs = [0.7, 0.86, 0.98, 1.05][p];
      const vine = habBag().add(habTube([[0, 0.1, -0.1], [0.35, gy * 0.35, -0.15], [-0.1, gy - gs * 1.25, 0]], 0.07, 8), leaf).add(new THREE.TorusGeometry(gs * 0.62, 0.05, 5, 24), elder ? gold : aqua, [0, gy - gs * 1.2, 0], [Math.PI / 2, 0, 0]);
      gate.add(vine.mesh(matte)); buildPortalFace(gate, [0, gy, 0], gs, targetId);
      if (p > 0) {
        const b = habBag(), n = 5 + p; for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n; b.add(blade, mint, [Math.cos(a) * 1.5 * gs, Math.sin(a * 2) * 0.12, Math.sin(a) * 1.5 * gs], [0, -a, 0.5], [1.5, 0.25, 0.8]); }
        const m = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false })); m.position.y = gy; gate.add(m); workplaceSpinners.push({ mesh: m, dir: -0.3, zSpin: false });
      }
      // Pohon obat dengan lentera lotus
      if (elder) {
        const t = habPiece(0, -6.6), wood = habBag(), lotus = habBag();
        wood.add(new THREE.CylinderGeometry(0.24, 0.62, 3.6, 10), 0x6a4428, [0, 1.8, 0]);
        [[-1, 0.2], [1, 0.1], [-0.4, -0.6], [0.5, -0.5]].forEach(([x, z]) => wood.add(habTube([[0, 2.7, 0], [x * 0.7, 3.5, z * 0.6], [x * 1.6, 4.2, z]], 0.12, 5), 0x6a4428));
        const crown = habBag(); [[0, 5.3, 0, 1.25], [-1.55, 4.6, 0, 0.98], [1.55, 4.7, 0, 1.02], [-0.8, 5.0, 0.7, 0.85], [0.85, 4.95, 0.7, 0.85], [0, 4.5, -0.8, 1.0]].forEach(([x, y, z, r], i) => crown.add(new THREE.SphereGeometry(r, 9, 6), i % 2 ? 0x2b8f6e : 0x1d7558, [x, y, z], [0, i, 0], [1.1, 0.78, 1]));
        [[-2.0, 3.55, 0.5], [-0.95, 3.75, 1.1], [1.0, 3.7, 1.1], [2.05, 3.6, 0.5]].forEach(([x, y, z]) => { for (let q = 0; q < 6; q++) { const w = q * 1.047; lotus.add(petal, q % 2 ? gold : 0xffd98a, [x + Math.cos(w) * 0.17, y, z + Math.sin(w) * 0.17], [0, -w, 0.7], [1.9, 0.8, 1.2]); } lotus.add(eye, 0xfff0c4, [x, y + 0.06, z], [0, 0, 0], 1.6).add(stem, 0xb9d8cf, [x, y + 0.5, z], [0, 0, 0], [0.7, 0.8, 0.7]); });
        t.add(wood.mesh(matte), crown.mesh(habMatte(0x0f4a38, 0.5)), lotus.mesh(glowMat));
        const pet = habBag(); for (let i = 0; i < 14; i++) { const a = i * 2.399; pet.add(petal, i % 3 ? 0xffd98a : aqua, [Math.cos(a) * (2.3 + (i % 4) * 0.15), 1.2 + (i / 14) * 4, Math.sin(a) * (2.3 + (i % 4) * 0.15)], [a, a, 0.4], [1.5, 0.5, 0.9]); }
        const pm = pet.mesh(glowMat); t.add(pm); workplaceSpinners.push({ mesh: pm, dir: 0.28, zSpin: false });
      }
      // v11.6 Luka Hub: stiker label lama yang pudar di alas kiri, salah satu sudutnya sedikit terkelupas
      solid.add(new THREE.BoxGeometry(0.27, 0.13, 0.012), 0xc9cfc3, [-R + 0.02, 0.15, 0.358], [0, 0, 0.05]);
      solid.add(new THREE.BoxGeometry(0.11, 0.032, 0.006), 0x9cc3b2, [-R + 0.02, 0.15, 0.367], [0, 0, 0.05]).add(new THREE.BoxGeometry(0.032, 0.09, 0.006), 0x9cc3b2, [-R + 0.02, 0.15, 0.367], [0, 0, 0.05]);
      solid.add(new THREE.BoxGeometry(0.06, 0.045, 0.006), 0xe6e2d6, [-R + 0.13, 0.205, 0.372], [0.5, 0, 0.6]);
      g.add(solid.mesh(matte));
      // Cincin kolam penyembuh di lantai
      const pool = habBag().add(new THREE.RingGeometry(3.6, 4.05, 56), 0x1784a0, [0, -0.055, 0], [-Math.PI / 2, 0, 0]);
      [[3.56, 3.62, elder ? gold : aqua], [4.03, 4.09, elder ? gold : aqua], [3.8, 3.83, sky]].forEach(([a, b, c]) => pool.add(new THREE.RingGeometry(a, b, 56), c, [0, -0.045, 0], [-Math.PI / 2, 0, 0]));
      workplaceGroup.add(pool.mesh(glowMat));
      habMotes(g, [10, 14, 20, 26][p], 0.8, 2.4, R + 1.2, elder ? 0xffd98a : 0xc6f6ea, 0.13);
    }

    // Gerak habitat: tanpa alokasi, dipanggil sekali per bingkai
    function habitatTick(dt, t) {
      if (!habitat) return;
      const cx = camera.position.x, cz = camera.position.z, cr = Math.hypot(cx, cz) || 1;
      for (let i = 0; i < habitat.pieces.length; i++) {
        const h = habitat.pieces[i], d = (h.x * cx + h.z * cz) / (h.r * cr), k = Math.min(1, Math.max(0, (0.4 - d) / 0.35));
        h.g.visible = k > 0.02; h.g.scale.setScalar(Math.max(0.02, k * k * (3 - 2 * k)));
      }
      for (let i = 0; i < habitat.bob.length; i++) { const b = habitat.bob[i]; b.g.position.y = b.y + Math.sin(t * 0.9 + b.a) * 0.12; b.g.rotation.y = Math.sin(t * 0.5 + b.a) * 0.5; }
      for (let i = 0; i < habitat.motes.length; i++) {
        const m = habitat.motes[i], a = m.attr.array;
        for (let k = 0; k < m.seed.length; k++) { a[k * 3 + 1] += dt * m.seed[k]; if (a[k * 3 + 1] > m.h) a[k * 3 + 1] = 0.1; }
        m.attr.needsUpdate = true;
      }
      const o = habitat.portal;
      if (o) {
        o.intro = Math.max(0, o.intro - dt / 1.3); const e = o.intro * o.intro * (3 - 2 * o.intro);
        o.uni.a.value = Math.sin(t * 0.35) * 0.09 + e * 0.2; o.g.scale.setScalar(o.size * (1 + e * 1.4));
      }
    }

    // =========================================================================
    // ALL 8 3D WORKPLACE BACKDROPS
    // =========================================================================
    function buildWorkplaceBackdrop(targetId) {
      disposeHierarchy(workplaceGroup);
      workplaceSpinners = [];
      habitat = null;
      if (!['sparky', 'docbot', 'duet9'].includes(targetId)) lastPortalDoor = null;
      if (!isWorkplaceOn || isSilhouette || lightModeIdx === 2) return;

      if (targetId === 'flora') {
        const glassRib = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.35, transparent: true, opacity: 0.72, metalness: 0.4, roughness: 0.18 });
        const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 });
        for (let i = -2; i <= 2; i++) {
          const arch = new THREE.Mesh(new THREE.TorusGeometry(7.2, 0.08, 8, 32, Math.PI), glassRib);
          arch.position.set(0, 0, -4.5); arch.rotation.y = i * 0.24;
          workplaceGroup.add(arch);
        }
        [-4.5, 4.5].forEach((x) => {
          const tree = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 5.2, 10), barkMat);
          tree.position.set(x, 2.6, -5.2);
          const cap = new THREE.Mesh(new THREE.SphereGeometry(1.45, 12, 10), glassRib);
          cap.scale.set(1.2, 0.5, 1.2); cap.position.set(x, 5.2, -5.2);
          workplaceGroup.add(tree, cap);
        });
      } else if (targetId === 'turbo' || targetId === 'duet11') {
        const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.78, roughness: 0.25 });
        const orangeGlow = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.0 });
        for (let i = 0; i < 3; i++) {
          const gate = new THREE.Mesh(new THREE.TorusGeometry(4.8 + i * 1.1, 0.12, 8, 28, Math.PI), steelMat);
          gate.position.set(0, 0, -3.5 - i * 1.8);
          workplaceGroup.add(gate);
        }
        const radar = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.04, 8, 32), orangeGlow);
        radar.position.set(0, 4.2, -6.2);
        workplaceGroup.add(radar); workplaceSpinners.push({ mesh: radar, dir: 0.7, zSpin: true });
      } else if (targetId === 'sparky' || targetId === 'duet9') {
        habitat = { pieces: [], motes: [], bob: [], portal: null }; buildHabitatSparky(targetId);
      } else if (targetId === 'docbot') {
        habitat = { pieces: [], motes: [], bob: [], portal: null }; buildHabitatDocBot(targetId);
      } else if (targetId === 'gearbox' || targetId === 'duet10') {
        const sMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.26 });
        const oMat = new THREE.MeshStandardMaterial({ color: 0xd98a3c, emissive: 0xb45309, emissiveIntensity: 0.35 });
        [-4.6, 4.6].forEach((x) => {
          const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.4, 0.42), sMat);
          col.position.set(x, 2.7, -5.2);
          workplaceGroup.add(col);
        });
        const bigGear = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.22, 8, 12), oMat);
        bigGear.position.set(0, 3.2, -5.8);
        workplaceGroup.add(bigGear);
        workplaceSpinners.push({ mesh: bigGear, dir: 0.35, zSpin: true });
      } else if (targetId === 'melody') {
        const eqMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xec4899, emissiveIntensity: 0.85 });
        for (let i = -3; i <= 3; i++) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.4 + (3 - Math.abs(i)) * 0.7, 12), eqMat);
          bar.position.set(i * 1.35, 1.8, -5.4);
          workplaceGroup.add(bar);
        }
      } else if (targetId === 'pixel') {
        const cGlass = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.45, transparent: true, opacity: 0.55, map: tex.hex });
        const pCry = new THREE.MeshStandardMaterial({ color: 0x9333ea, emissive: 0x7e22ce, emissiveIntensity: 0.92 });
        [-4.8, -2.5, 2.5, 4.8].forEach((x, i) => {
          const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 4.6 + (i % 2) * 1.1, 6), cGlass);
          pil.position.set(x, 2.4, -5.2);
          workplaceGroup.add(pil);
        });
        const tess = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), new THREE.MeshBasicMaterial({ color: 0x67e8f9, wireframe: true }));
        tess.position.set(0, 3.8, -5.6);
        const pCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), pCry);
        pCore.position.set(0, 3.8, -5.6);
        workplaceGroup.add(tess, pCore);
        workplaceSpinners.push({ mesh: tess, dir: 0.6 }, { mesh: pCore, dir: -0.9 });
      } else if (targetId === 'nova' || targetId === 'megababy') {
        const gMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.55, metalness: 0.82, roughness: 0.20 });
        const r1 = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.06, 8, 36), gMat);
        r1.position.set(0, 3.4, -5.8);
        const r2 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.05, 8, 32), gMat);
        r2.position.set(0, 3.4, -5.8); r2.rotation.x = Math.PI / 3;
        workplaceGroup.add(r1, r2);
        workplaceSpinners.push({ mesh: r1, dir: 0.35, zSpin: true }, { mesh: r2, dir: -0.55 });
      }
    }

    // =========================================================================
    // 12 DOORS RING + COSMIC MUSEUM + PARTICLES + ULTIMATE PATCH 1 SIGNATURE FX
    // =========================================================================
    function buildCosmicMuseumAndDoors() {
      const starGeo = new THREE.BufferGeometry();
      const pos = [];
      for (let i = 0; i < 420; i++) {
        // v9.1.0: bintang hanya di kejauhan, tidak pernah di antara kamera dan karakter
        const sa = Math.random() * Math.PI * 2, sr = 46 + Math.random() * 16;
        pos.push(Math.cos(sa) * sr, 2 + Math.random() * 52, Math.sin(sa) * sr);
      }
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.7, map: getSoftTexture('dot'), transparent: true, opacity: 0.9, depthWrite: false }));
      cosmicGroup.add(stars);

      const planet = new THREE.Mesh(new THREE.SphereGeometry(3.6, 20, 16), new THREE.MeshStandardMaterial({ color: 0x3d3654, emissive: 0x1a1428, roughness: 1, envMapIntensity: 0.2 }));
      planet.position.set(-18, 14, -32);
      const pRing = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.32, 8, 36), new THREE.MeshBasicMaterial({ color: 0xa99bd6, transparent: true, opacity: 0.3 }));
      pRing.rotation.x = Math.PI / 2.4; pRing.position.copy(planet.position);
      cosmicGroup.add(planet, pRing);

      const floor = new THREE.Mesh(
        new THREE.CylinderGeometry(8.8, 9.2, 0.16, 48),
        new THREE.MeshStandardMaterial({ color: 0x1a2148, metalness: 0.2, roughness: 0.7 })
      );
      floor.position.y = -0.16;
      const floorRing = new THREE.Mesh(new THREE.TorusGeometry(8.85, 0.04, 8, 64), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 }));
      floorRing.rotation.x = Math.PI / 2; floorRing.position.y = -0.06;
      const floorTop = new THREE.Mesh(new THREE.CircleGeometry(8.8, 48), new THREE.MeshBasicMaterial({ map: getSoftTexture('floor') }));
      floorTop.rotation.x = -Math.PI / 2; floorTop.position.y = -0.075;
      const inlayMat = new THREE.MeshBasicMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0.16, depthWrite: false });
      [2.6, 5.4].forEach((r) => {
        const inlay = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.05, 64), inlayMat);
        inlay.rotation.x = -Math.PI / 2; inlay.position.y = -0.068;
        floorGroup.add(inlay);
      });
      floorGroup.add(floor, floorTop, floorRing);
      stageTint = { top: floorTop.material, base: floor.material, ring: floorRing.material };

      // v9.1.0: portal mengikuti lengkung gerbang (dulu kotak yang keluar dari lengkungnya)
      const portalShape = new THREE.Shape();
      portalShape.moveTo(-1.1, 0); portalShape.lineTo(1.1, 0); portalShape.lineTo(1.1, 1.2);
      portalShape.absarc(0, 1.2, 1.1, 0, Math.PI, false); portalShape.lineTo(-1.1, 0);
      const portalGeo = new THREE.ShapeGeometry(portalShape, 16);
      const pp = portalGeo.attributes.position, puv = portalGeo.attributes.uv;
      for (let i = 0; i < pp.count; i++) puv.setXY(i, pp.getX(i) / 2.2 + 0.5, pp.getY(i) / 2.3);
      const postGeo = new THREE.CylinderGeometry(0.09, 0.11, 1.2, 8);

      const radius = 13.5;
      DOORS.forEach((d, idx) => {
        const ang = (idx / DOORS.length) * Math.PI * 2 - Math.PI / 2;
        const gate = new THREE.Group();
        gate.position.set(Math.cos(ang) * radius, 0, Math.sin(ang) * radius);
        gate.lookAt(0, 0, 0);
        gate.userData.doorIdx = idx;

        const arch = new THREE.Mesh(
          new THREE.TorusGeometry(1.15, 0.09, 8, 20, Math.PI),
          new THREE.MeshStandardMaterial({ color: d.hex, emissive: d.hex, emissiveIntensity: 0.3 })
        );
        arch.position.y = 1.2;
        const portal = new THREE.Mesh(
          portalGeo,
          new THREE.MeshBasicMaterial({ color: d.hex, alphaMap: getSoftTexture('fade'), transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })
        );
        [-1.15, 1.15].forEach((x) => {
          const post = new THREE.Mesh(postGeo, arch.material);
          post.position.set(x, 0.6, 0);
          gate.add(post);
        });
        gate.add(arch, portal);
        doorsRingGroup.add(gate);
        doorNodes.push({ gate, arch, portal, idx });
      });

      vortexMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 1.4, 5.5, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
      );
      vortexMesh.position.y = 2.6;
      mainStageGroup.add(vortexMesh);

      energyBeamMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.10, 0.04, 13.2),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 })
      );
      energyBeamMesh.position.y = 0.03;
      mainStageGroup.add(energyBeamMesh);
    }

    let stageTint = null;
    const clanRGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const toLin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    // Panggung mengambil warna klan yang sedang tampil
    function tintStage(hex) {
      const c = clanRGB(hex), ink = [0.082, 0.055, 0.137];
      IH.stageBase = c.map((v, i) => ink[i] * 0.85 + v * 0.06);
      if (!stageTint) return;
      const mix = (k) => c.map((v) => toLin(1 - k + v * k));
      stageTint.top.color.setRGB(...mix(0.72));
      stageTint.base.color.setRGB(...c.map((v, i) => toLin(ink[i] * 0.6 + v * 0.3)));
      stageTint.ring.color.setRGB(...mix(0.9));
    }

    function updateActiveDoorBeam() {
      try {
        const cfg = DOORS[currentDoorIdx];
        tintStage(cfg.hex);
        doorNodes.forEach((dn) => {
          const active = dn.idx === currentDoorIdx;
          dn.gate.position.y = active ? 0.45 : 0;
          dn.portal.material.opacity = active ? 0.7 : 0.4;
        });
        if (energyBeamMesh) {
          energyBeamMesh.visible = false;   // sinar ke pintu dulu terbaca sebagai benda di kaki karakter
        }
      } catch (e) {}
    }

    function spawnBurst(colorHex, count = 22) {
      if (isSilhouette || !particleGroup) return;
      try {
        const col = new THREE.Color(colorHex);
        const cap = window.innerWidth < 768 ? 36 : 50;
        for (let i = 0; i < count; i++) {
          if (particles.length >= cap) {
            const old = particles.shift();
            if (old && old.mesh) {
              particleGroup.remove(old.mesh);
              disposeMaterialSafe(old.mesh.material);
            }
          }
          const mesh = new THREE.Mesh(sharedParticleGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95 }));
          mesh.scale.setScalar(0.8 + Math.random() * 0.55);
          mesh.position.set((Math.random() - 0.5) * 1.4, 1.4 + Math.random() * 1.4, (Math.random() - 0.5) * 1.2);
          particleGroup.add(mesh);
          particles.push({ mesh, vel: new THREE.Vector3((Math.random() - 0.5) * 4.5, 1.6 + Math.random() * 3.4, (Math.random() - 0.5) * 4.5), life: 1.0 });
        }
      } catch (e) {}
    }

    // ULTIMATE PATCH 1: Signature 3D Action FX Builder per Species (100% Canon & Kid-Friendly)
    function buildSignatureActionFX(cfg) {
      disposeHierarchy(actionFxGroup);
      if (isSilhouette) return;

      const phaseY = currentPhaseIdx === 0 ? 1.15 : (currentPhaseIdx === 1 ? 1.85 : (currentPhaseIdx === 2 ? 2.45 : 2.75));
      const id = cfg.id;

      if (id === 'sparky') {
        // Rising golden-cyan Tesla coils + serene electric crown arcs
        for (let i = 0; i < 3; i++) {
          const r = new THREE.Mesh(
            new THREE.TorusGeometry(0.95 + i * 0.32, 0.036, 8, 28),
            new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfacc15 : 0x38bdf8, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
          );
          r.rotation.x = Math.PI / 2;
          r.position.y = 0.4 + i * 0.75;
          r.userData = { fxType: 'riseRing', baseY: r.position.y, speed: 1.4 + i * 0.35 };
          actionFxGroup.add(r);
        }
        [-1, 1].forEach((s) => {
          const arc = new THREE.Mesh(
            new THREE.TorusGeometry(0.85, 0.032, 6, 20, Math.PI),
            new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 })
          );
          arc.position.set(s * 0.55, phaseY + 0.55, 0.2);
          arc.rotation.z = s * 0.35;
          arc.userData = { fxType: 'crackle', side: s };
          actionFxGroup.add(arc);
        });
      } else if (id === 'docbot') {
        // Gentle translucent cyan diagnostic scan cone + floating medical '+' hologram
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(1.15, 2.2, 20, 1, true),
          new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
        );
        cone.rotation.x = -Math.PI / 2;
        cone.position.set(0, phaseY - 0.15, 1.45);
        cone.userData = { fxType: 'scanSweep' };
        actionFxGroup.add(cone);

        const plusGrp = new THREE.Group();
        const pMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.92 });
        plusGrp.add(
          new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.58, 0.05), pMat),
          new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.05), pMat.clone())
        );
        plusGrp.position.set(0, phaseY + 0.25, 1.55);
        plusGrp.userData = { fxType: 'pulseHolo', baseY: phaseY + 0.25 };
        actionFxGroup.add(plusGrp);
      } else if (id === 'gearbox') {
        // Hoisted holographic architectural bridge beam + twin spinning golden gears
        const beamGrp = new THREE.Group();
        const holoMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.88 });
        const beam = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.38, 0.52), holoMat);
        const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.38), holoMat.clone());
        pillarL.position.set(-1.05, -0.32, 0);
        const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.38), holoMat.clone());
        pillarR.position.set(1.05, -0.32, 0);
        beamGrp.add(beam, pillarL, pillarR);
        beamGrp.position.set(0, phaseY + 0.75, 0.45);
        beamGrp.userData = { fxType: 'hoistBeam', baseY: phaseY + 0.75 };
        actionFxGroup.add(beamGrp);
      } else if (id === 'melody') {
        // 3 expanding cymatic soundwave rings rippling forward + orbiting note crystals
        for (let i = 0; i < 3; i++) {
          const wave = new THREE.Mesh(
            new THREE.TorusGeometry(0.55 + i * 0.38, 0.036, 8, 32),
            new THREE.MeshBasicMaterial({ color: i === 1 ? 0xfbbf24 : 0xf472b6, transparent: true, opacity: 0.88 })
          );
          wave.position.set(0, phaseY - 0.1, 0.75 + i * 0.42);
          wave.userData = { fxType: 'soundWave', idx: i };
          actionFxGroup.add(wave);
        }
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2;
          const note = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.14, 0),
            new THREE.MeshBasicMaterial({ color: i % 2 ? 0xf9a8d4 : 0xfde047, transparent: true, opacity: 0.92 })
          );
          note.position.set(Math.cos(ang) * 1.45, phaseY + Math.sin(ang) * 0.5, Math.sin(ang) * 0.9);
          note.userData = { fxType: 'orbitGem', radius: 1.45, angle: ang, speed: 2.6, baseY: phaseY };
          actionFxGroup.add(note);
        }
      } else if (id === 'pixel') {
        // 12 hexagonal cyan-purple nano-cubes bursting outward then pulling back (Shimmer-Split)
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          const cube = new THREE.Mesh(
            new THREE.BoxGeometry(0.20, 0.20, 0.20),
            new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x22d3ee : 0xc084fc, transparent: true, opacity: 0.92 })
          );
          cube.position.set(Math.cos(a) * 0.65, phaseY - 0.35 + (i % 3) * 0.45, Math.sin(a) * 0.65);
          cube.userData = { fxType: 'nanoSplit', angle: a, baseY: cube.position.y };
          actionFxGroup.add(cube);
        }
      } else if (id === 'nova') {
        // Tilted golden star-ring + 3 orbiting cosmic planetoids
        const starRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.75, 0.032, 8, 36),
          new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 })
        );
        starRing.rotation.set(Math.PI / 2.3, 0.2, 0);
        starRing.position.set(0, phaseY - 0.15, 0);
        starRing.userData = { fxType: 'spinHalo', speed: 1.8 };
        actionFxGroup.add(starRing);

        [0xfde047, 0x818cf8, 0x38bdf8].forEach((col, i) => {
          const pl = new THREE.Mesh(
            new THREE.SphereGeometry(0.18 + (i === 0 ? 0.05 : 0), 12, 12),
            new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95 })
          );
          const a = (i / 3) * Math.PI * 2;
          pl.userData = { fxType: 'orbitGem', radius: 1.75, angle: a, speed: 3.1, baseY: phaseY - 0.15 };
          actionFxGroup.add(pl);
        });
      } else if (id === 'flora') {
        // Blooming petal canopy halo + rising emerald & golden pollen spores
        const bloomRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.2, 0.04, 8, 32),
          new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.88 })
        );
        bloomRing.rotation.x = Math.PI / 2;
        bloomRing.position.y = 0.6;
        bloomRing.userData = { fxType: 'bloomExpand' };
        actionFxGroup.add(bloomRing);

        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const spore = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 8, 8),
            new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x6ee7b7 : 0xfbcfe8, transparent: true, opacity: 0.92 })
          );
          spore.position.set(Math.cos(a) * 1.1, 0.7 + (i % 3) * 0.45, Math.sin(a) * 1.1);
          spore.userData = { fxType: 'sporeRise', angle: a, baseY: spore.position.y };
          actionFxGroup.add(spore);
        }
      } else if (id === 'turbo') {
        // Gentle flowing cyan-orange wind-stream ribbons (zero fire/explosions)
        for (let i = 0; i < 3; i++) {
          const rib = new THREE.Mesh(
            new THREE.TorusGeometry(1.05 + i * 0.22, 0.032, 8, 32),
            new THREE.MeshBasicMaterial({ color: i === 1 ? 0x38bdf8 : 0xfdba74, transparent: true, opacity: 0.88 })
          );
          rib.position.set(0, phaseY - 0.25, -0.35 - i * 0.55);
          rib.userData = { fxType: 'windStream', idx: i };
          actionFxGroup.add(rib);
        }
      } else {
        // Duets (Pintu 9-11) & Mega-Baby Titan (Pintu 12): Harmonized unity light bridge & halo
        const colors = [0xfacc15, 0x38bdf8, 0x34d399, 0xf472b6];
        for (let i = 0; i < (id === 'megababy' ? 4 : 2); i++) {
          const r = new THREE.Mesh(
            new THREE.TorusGeometry(1.25 + i * 0.42, 0.042, 8, 32),
            new THREE.MeshBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 0.88, side: THREE.DoubleSide })
          );
          r.rotation.x = Math.PI / 2;
          r.position.y = 0.8 + i * 0.65;
          r.userData = { fxType: 'riseRing', baseY: r.position.y, speed: 1.1 + i * 0.25 };
          actionFxGroup.add(r);
        }
      }
    }

    function triggerProfessionAction() {
      try {
        const cfg = DOORS[currentDoorIdx];
        const act = PROFESSION_ACTIONS[cfg.id] || { label: 'Aksi Profesi', chord: ['C5', 'E5', 'G5'] };
        activeActionId = cfg.id;
        actionTimer = ACTION_DURATION;
        playTone(act.chord || ['C5', 'E5', 'G5'], '8n');
        spawnBurst(cfg.hex, 26);
        buildSignatureActionFX(cfg);
        showToast(`${cfg.name}: ${act.label}!`);
        if (window.IH) IH.emit('momen', { kind: 'aksi', id: cfg.id });
      } catch (e) {}
    }

    // -------------------------------------------------------------------------
    // KLIP REAKSI, LAPISAN ADITIF, KECEPATAN (v11.6.1)
    // Pola yang diadaptasi, ditulis ulang tanpa menyalin kode sumbernya:
    // - daftar klip deklaratif + crossfade: vrm-viewer, https://github.com/tk256ailab/vrm-viewer
    //   (MIT menurut katalog; baris hak cipta belum dicocokkan dengan sumbernya)
    // - lapisan aditif di atas idle: three.js, https://github.com/mrdoob/three.js
    //   Copyright (c) 2010-2021 three.js authors (MIT)
    // - kecepatan 0.25x sampai 2x: motion-viewer, https://github.com/Zelin-Tao/motion-viewer
    //   Copyright (c) 2026 Nathan (MIT)
    //
    // Menambah klip = menambah satu objek. gerak(p, L): p 0..1, isi hanya kanal yang dipakai,
    // dan semua kanal harus kembali 0 di p = 1. elder = pengali agar Elder tetap tenang
    // (atau gerakElder untuk pose Elder tersendiri).
    // Kanal: y (naik), pitch, yaw, roll (radian), lentur (tinggi badan, + memanjang),
    //        kX kY kZ (kepala: menunduk, menoleh, miring),
    //        kaX kaZ kiX kiZ (lengan kanan/kiri: X- ke depan, Z+ ke luar), sayap (radian).
    // -------------------------------------------------------------------------
    const bukit = (p) => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));
    const tahan = (p, a = 0.2, b = 0.75) => {   // naik halus, bertahan, turun halus
      const h = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
      return h(p / a) * (1 - h((p - b) / (1 - b)));
    };
    const KLIP_REAKSI = [
      { id: 'sapa', label: 'Sapa', durasi: 2.0, elder: 1, nada: ['E5', 'G5'],
        gerak: (p, L) => {
          const e = tahan(p);
          L.kaZ = e * (2.35 + Math.sin(p * Math.PI * 7) * 0.34);
          L.kZ = -e * 0.20; L.kY = e * 0.16; L.roll = -e * 0.07; L.yaw = e * 0.08; L.y = e * 0.04;
        },
        // Elder memberi salam dengan menunduk; tangan yang memegang tongkat atau buku tetap tenang
        gerakElder: (p, L) => { const e = tahan(p, 0.3, 0.65); L.pitch = e * 0.10; L.kX = e * 0.24; L.kaZ = L.kiZ = e * 0.22; } },
      { id: 'kaget', label: 'Kaget', durasi: 1.5, elder: 0.35, nada: ['C5', 'B5'],
        gerak: (p, L) => {
          const e = tahan(p, 0.10, 0.55);
          L.y = bukit(p / 0.36) * 0.26; L.pitch = -e * 0.08; L.kX = -e * 0.16;
          L.lentur = e * 0.07 - bukit((p - 0.34) / 0.2) * 0.10;
          L.kaZ = L.kiZ = e * 0.95; L.kaX = L.kiX = -e * 0.35; L.sayap = e * 0.30;
        } },
      { id: 'loncat', label: 'Loncat Kecil', durasi: 1.8, elder: 0.4, nada: ['G4', 'C5', 'E5'],
        gerak: (p, L) => {
          L.kZ = Math.sin(p * Math.PI * 4) * bukit(p) * 0.14;
          const a = bukit((p - 0.14) / 0.30), b = bukit((p - 0.56) / 0.24);
          L.y = a * 0.46 + b * 0.24;
          L.lentur = (a + b * 0.6) * 0.06 - (bukit(p / 0.16) + bukit((p - 0.42) / 0.15) + bukit((p - 0.79) / 0.18) * 0.7) * 0.11;
          L.kaZ = L.kiZ = (a + b * 0.6) * 0.85; L.sayap = (a + b * 0.6) * 0.35;
        } },
      { id: 'bersin', label: 'Bersin Lucu', durasi: 2.2, elder: 0.45, nada: ['D5', 'A5'],
        gerak: (p, L) => {
          // tarik napas dua kali, bersin, lalu geleng kecil
          const tarik = bukit(p / 0.24) * 0.5 + bukit((p - 0.20) / 0.34);
          const hatsyi = bukit((p - 0.46) / 0.22), geleng = bukit((p - 0.66) / 0.34);
          L.pitch = -tarik * 0.08 + hatsyi * 0.16; L.kX = -tarik * 0.20 + hatsyi * 0.32;
          L.lentur = tarik * 0.07 - hatsyi * 0.09; L.y = hatsyi * 0.10;
          L.kaX = L.kiX = -hatsyi * 0.95; L.sayap = hatsyi * 0.45;
          L.kY = geleng * Math.sin(p * Math.PI * 16) * 0.20;
        } }
    ];
    const KECEPATAN = [0.25, 0.5, 1, 2];
    const JEDA_RIG = 0.12;      // duet dan Lineup bereaksi bergantian
    const PUDAR_REAKSI = 0.18;  // crossfade antar klip
    let kecepatanIdx = 2;
    let geserWaktu = 0;         // selisih waktu gerak; tetap 0 pada 1x
    let reaksiBerikut = 0;      // klip berikutnya untuk tombol Reaksi
    let reaksi = null;          // { klip, waktu }
    let antreReaksi = false;    // rekam: reaksi menyusul setelah aksi profesi
    const KANAL = ['y', 'kX', 'kY', 'kZ', 'pitch', 'yaw', 'roll', 'lentur', 'kaX', 'kaZ', 'kiX', 'kiZ', 'sayap'];
    const lapisan = {};
    const kosongkan = (L) => { for (let i = 0; i < KANAL.length; i++) L[KANAL[i]] = 0; };
    kosongkan(lapisan);

    function mulaiReaksi(idx) {
      try {
        if (!activeRigs.length) { showToast('Reaksi tersedia untuk karakter Infinite Hub.'); return; }
        const i = typeof idx === 'number' ? idx : reaksiBerikut, klip = KLIP_REAKSI[i];
        activeRigs.forEach((rig) => {   // pose sekarang jadi awal crossfade
          rig.reaksiAwal = Object.assign(rig.reaksiAwal || {}, rig.reaksiKini || lapisan);
        });
        reaksi = { klip, waktu: 0 };
        reaksiBerikut = (i + 1) % KLIP_REAKSI.length;
        playTone(klip.nada, '16n');
      } catch (e) {}
    }

    const teksKecepatan = (v) => `${String(v).replace('.', ',')}x`;
    function pilihKecepatan(i) {
      kecepatanIdx = i;
      document.querySelectorAll('#speed-seg button').forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    }

    // Tombol dibuat dari daftar, jadi klip baru langsung punya tombol
    function pasangTombolReaksi() {
      const grid = document.getElementById('reaksi-grid'), seg = document.getElementById('speed-seg');
      KLIP_REAKSI.forEach((klip, i) => {
        const b = document.createElement('button'), l = document.createElement('span');
        b.type = 'button'; b.className = 'tool'; b.id = `btn-reaksi-${klip.id}`;
        l.className = 'tl'; l.textContent = klip.label; b.append(l);
        b.addEventListener('click', () => mulaiReaksi(i));
        grid.append(b);
      });
      KECEPATAN.forEach((v, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = teksKecepatan(v);
        b.addEventListener('click', () => pilihKecepatan(i));
        seg.append(b);
      });
      pilihKecepatan(kecepatanIdx);
      document.getElementById('btn-reaksi').addEventListener('click', () => mulaiReaksi());
    }

    // Sendi leher: tanduk, antena, dan mahkota yang berdiri di atas kepala ikut kepala
    function pasangSendiKepala(rig) {
      let kepala = null;
      rig.body.traverse((o) => { if (!kepala && o.name === 'IH_HD') kepala = o; });
      rig.kepala = kepala;
      if (!kepala) return;
      const bebas = new Set([...rig.arms, ...rig.wings, ...rig.spinners, ...rig.floaters, ...rig.orbiters].map((x) => x.mesh));
      rig.root.updateMatrixWorld(true);
      const pusat = kepala.getWorldPosition(new THREE.Vector3()), kotak = new THREE.Box3(), c = new THREE.Vector3();
      kepala.parent.children.slice().forEach((o) => {
        if (o === kepala || bebas.has(o) || /^IH_/.test(o.name) || (!o.isMesh && !o.children.length)) return;
        kotak.setFromObject(o).getCenter(c);
        // tanduk lebar: titik tengahnya jauh dari kepala, tetapi pangkalnya menempel di tengkorak
        const dalam = Math.max(0, kotak.min.x - pusat.x, pusat.x - kotak.max.x);
        if (c.y > pusat.y + 0.12 && kotak.min.y > pusat.y - 0.1 && (Math.abs(c.x - pusat.x) < 0.36 || (dalam < 0.24 && kotak.min.y > pusat.y + 0.02))) kepala.attach(o);
      });
      rig.kepalaAwal = kepala.rotation.clone();
    }

    function majukanReaksi(dtG) {
      if (!reaksi) return;
      reaksi.waktu += dtG;
      if (reaksi.waktu >= Math.max(reaksi.klip.durasi, PUDAR_REAKSI) + JEDA_RIG * Math.max(0, activeRigs.length - 1)) {
        reaksi = null;
        activeRigs.forEach((rig) => { if (rig.reaksiKini) kosongkan(rig.reaksiKini); });
      }
    }

    // Tambahkan pose reaksi di atas pose idle/aksi yang sudah ditulis pada bingkai ini
    function tumpukReaksi(rig, urutan, t) {
      rig.body.rotation.z = 0;
      const kep = rig.kepala;
      if (kep) {   // kepala melihat ke sekeliling pelan-pelan, juga saat diam
        const tenang = rig.phaseIdx === 3 ? 0.5 : 1, a = t + urutan * 1.7;
        kep.rotation.set(
          rig.kepalaAwal.x + Math.sin(a * 0.9) * 0.025 * tenang,
          rig.kepalaAwal.y + Math.sin(a * 0.55) * 0.09 * tenang,
          rig.kepalaAwal.z + Math.sin(a * 0.7 + 1) * 0.03 * tenang);
      }
      if (!reaksi) return;
      const L = rig.reaksiKini || (rig.reaksiKini = {});
      kosongkan(L);
      const w = reaksi.waktu - urutan * JEDA_RIG;
      const p = Math.max(0, Math.min(1, w / reaksi.klip.durasi));
      const elder = rig.phaseIdx === 3;
      (elder && reaksi.klip.gerakElder || reaksi.klip.gerak)(p, L);
      const k = elder ? reaksi.klip.elder : 1;
      const f = Math.max(0, Math.min(1, w / PUDAR_REAKSI));
      const awal = rig.reaksiAwal || lapisan;
      for (let i = 0; i < KANAL.length; i++) {
        const n = KANAL[i];
        L[n] = awal[n] + (L[n] * k - awal[n]) * f;
      }
      if (kep) { kep.rotation.x += L.kX; kep.rotation.y += L.kY; kep.rotation.z += L.kZ; }
      rig.body.position.y += L.y;
      rig.body.rotation.x += L.pitch;
      rig.body.rotation.y += L.yaw;
      rig.body.rotation.z = L.roll;
      rig.body.scale.x *= 1 - L.lentur * 0.5;
      rig.body.scale.y *= 1 + L.lentur;
      rig.body.scale.z *= 1 - L.lentur * 0.5;
      for (let i = 0; i < rig.arms.length; i++) {
        const a = rig.arms[i], kanan = a.side > 0;
        a.mesh.rotation.x += kanan ? L.kaX : L.kiX;
        a.mesh.rotation.z += a.side * (kanan ? L.kaZ : L.kiZ);
      }
      for (let i = 0; i < rig.wings.length; i++) rig.wings[i].mesh.rotation.y += rig.wings[i].side * L.sayap;
    }

    // =========================================================================
    // STAGE REBUILD, MOBILE VIEWPORT AUTO-FRAMING & LIGHTING
    // =========================================================================
    function applyLineupHighlightVisuals() {
      try {
        activeRigs.forEach((rig) => {
          if (!rig.pedRim) return;
          if (isLineupActive()) {
            const focused = rig.phaseIdx === lineupHighlightIdx;
            rig.pedRim.scale.setScalar(focused ? 1.14 : 0.96);
            if (rig.pedestal) rig.pedestal.position.y = focused ? 0.02 : -0.04;
          } else {
            rig.pedRim.scale.setScalar(1.0);
            if (rig.pedestal) rig.pedestal.position.y = -0.04;
          }
        });
      } catch (e) {}
    }

    // Area bebas di layar (di antara header dan panel bawah) tempat karakter harus terlihat utuh
    function getFreeBand() {
      const W = window.innerWidth, H = window.innerHeight;
      let top = 0, bottom = H, left = 0, right = W;
      const rect = (id) => { const e = document.getElementById(id); if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? r : null; };
      try {
        if (window.IH && IH.immersive) return { top, bottom, height: H, left, right, width: W };
        const nav = rect('nav'), panel = rect('panel'), title = rect('stage-title'), ctl = rect('controls'), sheet = rect('ih-sheet') || rect('swap-box') || (W < 900 ? rect('profil') : null);
        if (W >= 900) {
          if (nav) top = nav.bottom;
          if (panel) left = panel.right;
          if (sheet) right = sheet.left;
          bottom = H - 12;
        } else {
          if (title) top = title.bottom;
          if (ctl) bottom = Math.min(bottom, ctl.top);
          else if (nav) bottom = nav.top;
          if (sheet) bottom = Math.min(bottom, sheet.top);
        }
      } catch (e) {}
      if (bottom - top < H * 0.18) { top = 0; bottom = H; }
      if (right - left < W * 0.25) { left = 0; right = W; }
      return { top, bottom, height: bottom - top, left, right, width: right - left };
    }

    // Geser proyeksi kamera agar pusat karakter jatuh di tengah area bebas (bukan tengah layar)
    function applyViewOffset() {
      try {
        if (!camera) return;
        if (window.IH && IH.directorActive) { camera.clearViewOffset(); return; }
        const W = window.innerWidth, H = window.innerHeight;
        const band = getFreeBand();
        const shift = Math.round(H / 2 - (band.top + band.bottom) / 2);
        const side = Math.round(W / 2 - (band.left + band.right) / 2);
        if (Math.abs(shift) < 2 && Math.abs(side) < 2) camera.clearViewOffset();
        else camera.setViewOffset(W, H, side, shift, W, H);
      } catch (e) {}
    }

    // Hitung jarak kamera agar seluruh karakter (termasuk halo/sayap) muat di area bebas
    function computeStageFit() {
      try {
        if (!characterGroup || !camera) return null;
        characterGroup.position.x = 0;
        characterGroup.updateMatrixWorld(true);
        // Kotak pembatas manual: aura cahaya (sprite besar) tidak ikut dihitung
        const box = new THREE.Box3();
        const tmpBox = new THREE.Box3();
        characterGroup.traverse((o) => {
          if (o.userData && o.userData.isAura) return;
          if ((o.isMesh || o.isSprite) && o.geometry) {
            if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
            if (!o.geometry.boundingBox) return;
            tmpBox.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
            box.union(tmpBox);
          }
        });
        if (box.isEmpty()) return null;
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        if (isLineupActive()) { characterGroup.position.x = -center.x; characterGroup.updateMatrixWorld(true); }
        const H = window.innerHeight, free = getFreeBand();
        const f = free.height / H;
        const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const side = !isLineupActive() && CAM_PRESETS[camPresetIdx] === 'Samping';
        const horiz = side ? size.z : size.x;
        const depth = side ? size.x : size.z;
        const dH = (size.y * 1.10) / (2 * tanHalf * f);
        const dW = (horiz * 1.13) / (2 * tanHalf * (free.width / H));
        // v9.0.4: batas 40 (dulu 30) agar Lineup 4 fase tidak terpotong di layar HP portrait
        const dist = Math.max(3.4, Math.min(40, Math.max(dH, dW) + depth * 0.5));
        return { dist, y: center.y };
      } catch (e) { return null; }
    }

    function refitStageNow() {
      try {
        if (window.IH && IH.directorActive) return;
        if (isLineupActive() || CAM_PRESETS[camPresetIdx] !== 'Close-Up') {
          const fit = computeStageFit();
          if (fit) { orb.goalDist = fit.dist; orb.goalY = fit.y; }
        }
        applyViewOffset();
      } catch (e) {}
    }

    function adjustCameraForMode() {
      try {
        if (window.IH && IH.directorActive) return;
        const isPortrait = window.innerHeight > window.innerWidth;
        const cfg = DOORS[currentDoorIdx];
        const preset = CAM_PRESETS[camPresetIdx];
        const fit = (isLineupActive() || preset !== 'Close-Up') ? computeStageFit() : null;

        if (isLineupActive()) {
          orb.goalDist = fit ? fit.dist : (isPortrait ? 15.8 : 11.4);
          orb.goalY = fit ? fit.y : 1.9;
          orb.goalPitch = 0.14;
          orb.goalYaw = 0.0;
          applyViewOffset();
          return;
        }
        if (preset === 'Close-Up') {
          orb.goalDist = isPortrait ? 4.4 : 3.6;
          const shownPhase = getShownPhaseIdx();
          orb.goalY = shownPhase === 0 ? 1.2 : (shownPhase === 1 ? 1.9 : 2.9);
        } else if (fit) {
          orb.goalDist = fit.dist;
          orb.goalY = fit.y;
        } else if (cfg.isDuet) {
          orb.goalDist = isPortrait ? 11.8 : 8.8;
          orb.goalY = 1.9;
        } else {
          const baseD = currentPhaseIdx === 0 ? 4.8 : (currentPhaseIdx === 1 ? 6.0 : 7.6);
          orb.goalDist = isPortrait ? baseD * 1.24 : baseD;
          orb.goalY = currentPhaseIdx === 0 ? 0.95 : (currentPhaseIdx === 1 ? 1.35 : 2.05);
        }

        if (preset === 'Depan') orb.goalYaw = 0.18;
        else if (preset === 'Samping') orb.goalYaw = Math.PI / 2;
        else if (preset === 'Belakang') orb.goalYaw = Math.PI;
        else orb.goalYaw = 0.12;
        applyViewOffset();
      } catch (e) {}
    }

    // v11.6: Senja Hub otomatis untuk Baby dan Teen sampai pengguna memilih cahaya sendiri
    function autoLightIdx() {
      const cfg = DOORS[currentDoorIdx];
      return !isEvolving && !isMasterTour && !isLineupActive() && cfg.id !== 'megababy' && getShownPhaseIdx() <= 1 ? 3 : 0;
    }
    function applySenjaLamps(on) {
      if (window.IH && IH.directorActive) return;   // Mode Sutradara memegang lampu sendiri
      const L = [ambLight, dirLight, fillLight, rimLight];
      if (!L[0]) return;
      if (!baseLights) baseLights = L.map((l) => [l.color.getHex(), l.intensity, l.groundColor ? l.groundColor.getHex() : null]);
      if (on) {
        [[0xffd9b0, 0.72, 0x4a2c3c], [0xffb878, 1.55], [0xc8a6ff, 0.42], [0xff9a52, 1.7]].forEach((v, i) => {
          L[i].color.setHex(v[0]); L[i].intensity = v[1]; if (L[i].groundColor && v[2] !== undefined) L[i].groundColor.setHex(v[2]);
        });
      } else {
        baseLights.forEach((v, i) => { L[i].color.setHex(v[0]); L[i].intensity = v[1]; if (L[i].groundColor && v[2] !== null) L[i].groundColor.setHex(v[2]); });
      }
    }
    function applyLightingMode() {
      try {
        if (lightAuto) lightModeIdx = autoLightIdx();
        const mode = LIGHT_MODES[lightModeIdx];
        const name = { Cosmic: 'Kosmik', Studio: 'Studio', Green: 'Layar hijau', Senja: 'Senja Hub' }[mode] || mode;
        setTool('btn-light', lightAuto ? 'Otomatis: ' + name : name);
        applySenjaLamps(mode === 'Senja' && !isSilhouette);
        if (isSilhouette) {
          scene.background = rawColor(0xf8fafc);
          cosmicGroup.visible = false;
          doorsRingGroup.visible = false;
          floorGroup.visible = false;
        } else if (mode === 'Green') {
          scene.background = rawColor(0x00b140);
          cosmicGroup.visible = false;
          doorsRingGroup.visible = false;
          floorGroup.visible = false;
        } else if (mode === 'Studio') {
          scene.background = getBackdropTexture(DOORS[currentDoorIdx].hex, mode);
          cosmicGroup.visible = true;
          doorsRingGroup.visible = true;
          floorGroup.visible = true;
        } else {
          scene.background = getBackdropTexture(DOORS[currentDoorIdx].hex, mode);
          cosmicGroup.visible = true;
          doorsRingGroup.visible = true;
          floorGroup.visible = true;
        }
        // Bayangan lantai ikut hilang bersama lantai, agar latar Green tetap bersih untuk chroma key
        characterGroup.traverse((o) => { if (o.userData.isGroundShadow) o.visible = floorGroup.visible; });
        terapkanLatarBening();
      } catch (e) {}
    }

    function rebuildStage() {
      try {
        if (customGLBModel && customGLBModel.parent === characterGroup) {
          characterGroup.remove(customGLBModel);
        }
        disposeHierarchy(characterGroup, customGLBModel);
        disposeHierarchy(actionFxGroup);
        actionTimer = 0;
        reaksi = null; antreReaksi = false;
        activeRigs = [];
        updateAdaptivePixelRatio();
        const cfg = DOORS[currentDoorIdx];

        if (customGLBModel) {
          characterGroup.add(customGLBModel);
          buildWorkplaceBackdrop(cfg.id);
          updateActiveDoorBeam();
          applyLightingMode();
          updateDossierAndHUD();
          adjustCameraForMode();
          terapkanKameraTautan();
          if (window.IH) IH.emit('stage');
          return;
        }

        if (cfg.isDuet) {
          const c1 = DOORS[cfg.pair[0]], c2 = DOORS[cfg.pair[1]];
          const r1 = buildCharacterInstance(c1, currentPhaseIdx, -2.15, `${c1.name.toUpperCase()} • OPSI ${currentVariant}`);
          const r2 = buildCharacterInstance(c2, currentPhaseIdx, 2.15, `${c2.name.toUpperCase()} • OPSI ${currentVariant}`);
          characterGroup.add(r1.root, r2.root);
          activeRigs.push(r1, r2);
        } else if (isLineupMode && cfg.id !== 'megababy') {
          const xs = [-4.45, -1.55, 1.45, 4.65];
          const lbls = ['1. BABY', '2. TEEN', '3. ADULT', '4. ELDER'];
          for (let p = 0; p < 4; p++) {
            const rig = buildCharacterInstance(cfg, p, xs[p], lbls[p]);
            characterGroup.add(rig.root);
            activeRigs.push(rig);
          }
          if (!isSilhouette) {
            const evoLine = new THREE.Mesh(
              new THREE.BoxGeometry(9.4, 0.04, 0.14),
              new THREE.MeshBasicMaterial({ color: cfg.hex, transparent: true, opacity: 0.55 })
            );
            evoLine.position.y = 0.01;
            characterGroup.add(evoLine);
          }
          applyLineupHighlightVisuals();
        } else {
          const rig = buildCharacterInstance(cfg, cfg.id === 'megababy' ? 3 : currentPhaseIdx, 0, null);
          applyPartSwaps(rig);
          characterGroup.add(rig.root);
          activeRigs.push(rig);
        }

        activeRigs.forEach(pasangSendiKepala);
        buildWorkplaceBackdrop(cfg.id);
        updateActiveDoorBeam();
        applyLightingMode();
        updateDossierAndHUD();
        adjustCameraForMode();
        terapkanKameraTautan();
        syncURLWithState();
        if (window.IH) IH.emit('stage');
      } catch (err) {
        showToast('Kendala pembaruan panggung: ' + (err && err.message ? err.message : 'Coba lagi.'));
      }
    }

    // =========================================================================
    // UI, MOBILE BOTTOM-SHEET DOSSIER, KEYBOARD SHORTCUTS & CONTROLS
    // =========================================================================
    function buildDoorButtons() {
      const bar = document.getElementById('door-bar');
      if (!bar) return;
      bar.textContent = '';
      DOORS.forEach((d, idx) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'door-btn';
        b.style.setProperty('--clan', d.hex);
        b.setAttribute('aria-label', `Pintu ${d.door}, ${d.name}`);
        const img = document.createElement('img');
        img.src = `img/i-${IH.ART[idx]}.webp`; img.alt = ''; img.width = 48; img.height = 48;
        b.append(img);
        b.addEventListener('click', () => {
          isMasterTour = false; isEvolving = false; disposeCustomGLB();
          currentDoorIdx = idx;
          playTone(['C5', 'D5', 'E5', 'G5', 'A5', 'B5', 'C6', 'D6'][idx % 8], '16n');
          spawnBurst(d.hex, 20);
          rebuildStage();
        });
        bar.appendChild(b);
      });
    }

    // Tombol alat: label tetap, keadaan di sisi kanan
    function setTool(id, state, on, label) {
      const b = document.getElementById(id);
      if (!b) return;
      const s = b.querySelector('.ts'), l = b.querySelector('.tl');
      if (s && state !== undefined && state !== null) s.textContent = state;
      if (l && label) l.textContent = label;
      if (on !== undefined && on !== null) b.setAttribute('aria-pressed', String(Boolean(on)));
    }
    window.setTool = setTool;


    let shownDoor = -1;
    function updateDossierAndHUD() {
      try {
        const cfg = DOORS[currentDoorIdx], $ = (id) => document.getElementById(id);
        const phase = getShownPhaseIdx(), pData = cfg.phases[Math.min(phase, cfg.phases.length - 1)];
        const isElder = (phase === 3 || cfg.id === 'megababy') && Boolean(cfg.elder);
        const phaseName = ['Baby', 'Teen', 'Adult', 'Elder'][phase];
        document.getElementById('v-panggung').style.setProperty('--clan', cfg.hex);

        $('dos-badge').textContent = `Pintu ${cfg.door}, ${IH.SPECIES[currentDoorIdx]}`;
        $('dos-title').textContent = cfg.name;
        $('dos-role').textContent = isElder ? cfg.elder.title : `${phaseName}, Opsi ${currentVariant}`;
        $('dos-variant').textContent = (currentVariant === 'A' ? cfg.titleA : cfg.titleB).replace(/^(Option [AB]|Pintu \d+): /, '');
        $('dos-phase').textContent = cfg.id === 'megababy' ? 'Gabungan 4 Robot' : pData.title.replace(/^FASE (\d) (\w)(\w*)/, (x, n, a, b) => `Fase ${n} ${a}${b.toLowerCase()}`).replace(' • ', ', ');
        $('dos-voice').textContent = pData.voice.replace(/^"|"$/g, '');
        $('dos-desc').textContent = pData.desc.replace(/`/g, '');
        $('dos-workplace-label').textContent = isElder ? cfg.elder.location : cfg.workplace;
        $('dos-acc-row').hidden = !isElder;
        if (isElder) $('dos-acc').textContent = cfg.elder.accessory;
        const tags = $('dos-tags');
        tags.textContent = '';
        pData.tags.forEach((t) => { const s = document.createElement('li'); s.textContent = t; tags.appendChild(s); });

        document.querySelectorAll('.door-btn').forEach((el, i) => {
          el.setAttribute('aria-pressed', String(i === currentDoorIdx));
          if (i === currentDoorIdx && shownDoor !== i && el.parentNode.scrollWidth > el.parentNode.clientWidth + 4) {
            el.parentNode.scrollTo({ left: el.offsetLeft - el.parentNode.clientWidth / 2 + el.offsetWidth / 2, behavior: shownDoor < 0 || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          }
        });
        shownDoor = currentDoorIdx;
        document.querySelectorAll('.phase-btn').forEach((el, i) => { el.setAttribute('aria-pressed', String(i === phase)); el.disabled = cfg.id === 'megababy' && i !== 3; });
        document.querySelectorAll('.var-btn').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.v === currentVariant)));

        const on = (v) => (v ? 'Aktif' : 'Mati');
        setTool('btn-lineup', on(isLineupMode), isLineupMode);
        setTool('btn-workplace', on(isWorkplaceOn), isWorkplaceOn);
        setTool('btn-supergear', on(isSuperGear), isSuperGear);
        setTool('btn-siluet', on(isSilhouette), isSilhouette);
        setTool('btn-expr', EXPRESSIONS[exprIdx]);
        setTool('btn-cam', CAM_PRESETS[camPresetIdx]);
        setTool('btn-tour', isMasterTour ? 'Berhenti' : 'Mulai', isMasterTour);
        $('btn-evolusi').textContent = isEvolving ? 'Berhenti' : 'Evolusi';
        $('btn-evolusi').setAttribute('aria-pressed', String(isEvolving));
        $('btn-action').textContent = (PROFESSION_ACTIONS[cfg.id] || { label: 'Aksi Profesi' }).label;
        const swapText = customGLBModel ? '' : swapSummary();
        setTool('btn-swap', swapText ? 'Terpasang' : 'Pilih part', Boolean(swapText));
        if (swapText) $('dos-role').textContent = `Uji tukar: ${swapText}`;
        setTool('btn-glb', customGLBModel ? 'Tutup model' : 'Pilih berkas', Boolean(customGLBModel), customGLBModel ? 'Model .GLB terbuka' : 'Buka .GLB');
        if (customGLBModel) {
          const pt = customGLBModel.userData.partTag;
          $('dos-title').textContent = 'Model .GLB';
          $('dos-role').textContent = pt ? `Slot ${pt.slot}, konektor ${pt.connector}` : 'Model sendiri, tanpa data soket';
        }
        if (window.IH) IH.emit('hud');
      } catch (e) { console.warn('[IH] hud', e); }
    }

    function exportTransparentPNG() {
      const auras = [];
      let restore = null;
      try {
        const prevBg = scene.background;
        const prevCos = cosmicGroup.visible;
        const prevDoors = doorsRingGroup.visible;
        const prevWp = workplaceGroup.visible;
        const prevFloor = floorGroup.visible;
        const prevBeam = energyBeamMesh ? energyBeamMesh.visible : false;
        // v9.0.4: panggung selalu dipulihkan, juga saat ekspor gagal
        restore = () => {
          auras.forEach((o) => { o.visible = true; });
          scene.background = prevBg;
          cosmicGroup.visible = prevCos;
          doorsRingGroup.visible = prevDoors;
          workplaceGroup.visible = prevWp;
          floorGroup.visible = prevFloor;
          if (energyBeamMesh) energyBeamMesh.visible = prevBeam;
          updateAdaptivePixelRatio();
          applyViewOffset();
        };

        scene.background = null;
        cosmicGroup.visible = false;
        doorsRingGroup.visible = false;
        workplaceGroup.visible = false;
        floorGroup.visible = false;
        if (energyBeamMesh) energyBeamMesh.visible = false;

        renderer.setClearColor(0x000000, 0);
        // Ekspor: tanpa pergeseran kamera, tanpa aura, resolusi penuh (maks 2x)
        scene.traverse((o) => { if (o.userData && o.userData.isAura && o.visible) { auras.push(o); o.visible = false; } });
        camera.clearViewOffset();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.render(scene, camera);

        const dataUrl = renderer.domElement.toDataURL('image/png');
        const raw = atob(dataUrl.split(',')[1]);
        const bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        const pngName = `infinite_hub_${DOORS[currentDoorIdx].id}_f${getShownPhaseIdx() + 1}_opsi${currentVariant}.png`;
        IH.save(pngName, new Blob([bytes], { type: 'image/png' }), 'image/png').then((ok) => { if (ok) showToast('PNG bening tersimpan!'); });
      } catch (e) {
        showToast('Ekspor PNG tidak didukung browser ini.');
      } finally {
        if (restore) restore();
      }
    }

    function recordShortClip() {
      try {
        // v9.0.4: satu rekaman dalam satu waktu; ketukan kedua dulu memotong klip dan membiarkan rekaman pertama menggantung
        if (mediaRecorder && mediaRecorder.state === 'recording') {
          showToast('Klip masih direkam, tunggu sebentar.');
          return;
        }
        const canvas = renderer.domElement;
        if (typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
          showToast('Rekam klip belum didukung di browser ini.');
          return;
        }
        const stream = canvas.captureStream(30);
        let withSound = false;
        try {   // klip ikut membawa skor bila sedang menyala
          const dest = window.IH && IH.score && IH.score.enabled && IH.score.nodes && IH.score.nodes.rec;
          if (dest) dest.stream.getAudioTracks().forEach((tr) => { stream.addTrack(tr.clone()); withSound = true; });
        } catch (e) {}
        const candidates = withSound
          ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
          : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
        let chosenMime = '';
        if (typeof MediaRecorder.isTypeSupported === 'function') {
          for (const c of candidates) {
            if (MediaRecorder.isTypeSupported(c)) { chosenMime = c; break; }
          }
        }
        const chunks = [];
        mediaRecorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
        const ext = chosenMime.includes('mp4') ? 'mp4' : 'webm';
        mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
        mediaRecorder.onstop = () => {
          stream.getTracks().forEach((tr) => tr.stop());
          const blob = new Blob(chunks, { type: chosenMime || 'video/webm' });
          const name = `infinite_hub_${DOORS[currentDoorIdx].id}_clip.${ext}`;
          IH.save(name, blob, blob.type).then((ok) => { if (ok) showToast('Klip video 4 detik tersimpan!'); });
        };
        mediaRecorder.start();
        triggerProfessionAction();
        antreReaksi = true;   // reaksi menyusul setelah aksi, dalam klip yang sama
        showToast('Merekam klip 4 detik...');
        setTimeout(() => { if (mediaRecorder && mediaRecorder.state === 'recording') mediaRecorder.stop(); }, 4000);
      } catch (e) {
        showToast('Rekam klip tidak tersedia di perangkat ini.');
      }
    }

    // =========================================================================
    // FASE 1: JEMBATAN .GLB (EKSPOR PART + DATA SOKET V2)
    // Sayap (WG) dan lengan (LM) punya titik putar sendiri di rig. Slot lain belum terpisah,
    // jadi hanya ikut dalam ekspor karakter utuh dan tidak diberi label slot.
    // =========================================================================
    const IH_CLANS = ['SPK', 'GBX', 'DOC', 'MLD', 'PXL', 'NVA', 'FLR', 'TRB'];
    const IH_CODE = { sparky: 'SPK', gearbox: 'GBX', docbot: 'DOC', melody: 'MLD', pixel: 'PXL', nova: 'NVA', flora: 'FLR', turbo: 'TRB' };
    const IH_MATERIAL = {
      SPK: 'IH_MAT_CHITIN_CYBER_SPARKY', GBX: 'IH_MAT_ALLOY_GEARBOX', DOC: 'IH_MAT_CERAMIC_DOC', MLD: 'IH_MAT_RESONATOR_MELODY',
      PXL: 'IH_MAT_PRISM_PIXEL', NVA: 'IH_MAT_PHOSPHOR_NOVA', FLR: 'IH_MAT_BIOFIBRE_FLORA', TRB: 'IH_MAT_AERO_TURBO'
    };
    const IH_ALLOW = {
      HD: ['B-BALL', 'H-HEX', 'R-RAIL'], NK: ['B-BALL', 'X-AXLE'], SH: ['X-AXLE', 'R-RAIL', 'B-BALL'],
      WG: ['X-AXLE', 'R-RAIL', 'H-HEX'], TR: ['H-HEX', 'D-DORM', 'X-AXLE'], LM: ['B-BALL', 'X-AXLE', 'R-RAIL']
    };
    const IH_PART = { WG: { list: 'wings', conn: 'X-AXLE', label: 'Sayap' }, SH: { list: 'shoulders', conn: 'R-RAIL', label: 'Bahu' }, LM: { list: 'arms', conn: 'B-BALL', label: 'Lengan' },
      HD: { conn: 'B-BALL', label: 'Kepala' }, NK: { conn: 'B-BALL', label: 'Leher' }, TR: { conn: 'H-HEX', label: 'Torso' } };
    const SWAP_SLOTS = ['LM', 'SH', 'WG']; // lengan dulu, karena bahu menempel pada lengan
    const IH_BUDGET = [6, 10, 14, 18];

    function shoulderOf(arm) { let n = null; arm.traverse((o) => { if (!n && o.name === 'IH_SH') n = o; }); return n; }
    function collectShoulders(rig) {
      rig.shoulders = rig.arms.map((rec) => ({ mesh: shoulderOf(rec.mesh), side: rec.side })).filter((r) => r.mesh);
      return rig;
    }
    let isExporting = false;

    // Rig baru yang belum pernah dianimasikan, jadi pose dan pivot selalu sama
    function buildExportRig(cfg, phaseIdx) {
      const keep = [isSilhouette, isSuperGear, isLineupMode];
      try {
        isSilhouette = false; isSuperGear = false; isLineupMode = false;
        const rig = buildCharacterInstance(cfg, phaseIdx, 0, null);
        const drop = [];
        rig.body.traverse((o) => { if (o.userData.isAura || o.isSprite) drop.push(o); });
        drop.forEach((o) => { if (o.parent) o.parent.remove(o); disposeHierarchy({ children: [o], remove() {} }); });
        rig.root.traverse((o) => { o.userData = {}; });
        rig.root.updateMatrixWorld(true);
        return collectShoulders(rig);
      } finally { [isSilhouette, isSuperGear, isLineupMode] = keep; }
    }

    function makeSidecar(tag) {
      const n = (Number(tag.generation[1]) - 1) * 8 + IH_CLANS.indexOf(tag.clan) + 1;
      return {
        schema_version: 'IH-SIDECAR-V2', bundle_id: `BND-${String(n).padStart(2, '0')}-${tag.clan}-${tag.generation}`,
        asset_id: tag.id, staging_group: 'STAGING_GLB', lod_mode: tag.lodMode, material_profile: IH_MATERIAL[tag.clan],
        gltf_extras_mapping: {
          ih_part_id: tag.id, clan: tag.clan, generation: tag.generation, gender: tag.gender, slot: tag.slot,
          connector: tag.connector, accepts: tag.accepts, state: tag.state, preserve_pivot_on_export: true, anchor: tag.anchor
        },
        dormant_fallback: { connector: 'D-DORM', policy: 'preserve_D_DORM', notes: 'Arsip soket warisan tidak dihapus saat swap lintas-klan', part_id: tag.dormantFallback },
        swap_candidates: []
      };
    }

    function ensureGLTFExporter() {
      if (typeof THREE.GLTFExporter === 'function') return Promise.resolve();
      const load = (src) => new Promise((ok, no) => {
        const el = document.createElement('script');
        const timer = setTimeout(() => { el.remove(); no(new Error('waktu habis')); }, 9000);
        el.src = src;
        el.onload = () => { clearTimeout(timer); typeof THREE.GLTFExporter === 'function' ? ok() : no(new Error('tidak tersedia')); };
        el.onerror = () => { clearTimeout(timer); el.remove(); no(new Error('terblokir')); };
        document.head.appendChild(el);
      });
      const path = '/three@0.128.0/examples/js/exporters/GLTFExporter.js';
      return load('https://cdn.jsdelivr.net/npm' + path).catch(() => load('https://unpkg.com' + path))
        .catch(() => { throw new Error('Pustaka ekspor gagal dimuat. Periksa koneksi internet.'); });
    }

    function sceneToGLB(node) {
      return new Promise((ok, no) => {
        const timer = setTimeout(() => no(new Error('Ekspor terlalu lama di perangkat ini.')), 45000);
        try {
          new THREE.GLTFExporter().parse(node, (buf) => {
            clearTimeout(timer);
            buf instanceof ArrayBuffer ? ok(buf) : no(new Error('Hasil ekspor bukan .glb.'));
          }, { binary: true, trs: true });
        } catch (e) { clearTimeout(timer); no(e); }
      });
    }

    const makeClay = () => new THREE.MeshStandardMaterial({ color: 0xb9b4aa, roughness: 1, metalness: 0, side: THREE.DoubleSide });

    // Label satu part: ID, konektor, dan posisi soket pada tubuh
    function describePart(rig, node, ctx, slot, index, conn, hasBaby) {
      const no = String(index + 1).padStart(2, '0'), code = conn.replace('-', ''), { clan, generation, gender } = ctx;
      const p = new THREE.Vector3(), q = new THREE.Quaternion(), scale = new THREE.Vector3(), r = (v) => Number(v.toFixed(5));
      new THREE.Matrix4().copy(rig.body.matrixWorld).invert().multiply(node.matrixWorld).decompose(p, q, scale);
      return {
        node, scale,
        tag: {
          id: `IH-${clan}-${generation}-${gender}-${slot}${no}-${code}`, clan, generation, gender, slot, connector: conn,
          accepts: IH_ALLOW[slot].slice(), state: 'active',
          dormantFallback: hasBaby ? `IH-${clan}-G1-${gender}-${slot}${no}-${code}` : null,
          anchor: { position: p.toArray().map(r), quaternion: q.toArray().map(r) }
        }
      };
    }

    async function writePart({ node, tag, scale }, clay) {
      const files = [];
      if (node.parent) node.parent.remove(node);
      node.position.set(0, 0, 0); node.quaternion.identity(); node.scale.copy(scale); // pivot soket = titik nol berkas
      node.name = tag.id;
      for (const lodMode of ['LOD0_CLAY', 'LOD1_HERO']) {
        const t = { ...tag, lodMode }, hero = [];
        node.userData = { ihSchema: t, preservePivotOnExport: true };
        node.traverse((o) => {
          if (!o.isMesh) return;
          o.userData = { ihSchema: t, preservePivotOnExport: true };
          hero.push([o, o.material]);
          if (lodMode === 'LOD0_CLAY') o.material = clay;
        });
        let buf;
        try { buf = await sceneToGLB(node); } finally { hero.forEach(([o, mat]) => { o.material = mat; }); }
        files.push({ name: `${tag.id}_${lodMode}.glb`, data: new Uint8Array(buf) });
        files.push({ name: `${tag.id}_${lodMode}.sidecar.json`, data: new TextEncoder().encode(JSON.stringify(makeSidecar(t), null, 2)) });
      }
      return files;
    }

    function partContext(cfg, phaseIdx, variant) {
      return { clan: IH_CODE[cfg.id], generation: `G${phaseIdx + 1}`, gender: variant === 'A' ? 'M' : 'F' };
    }

    function babySlotCount(cfg, slot, six) {
      const baby = buildExportRig(cfg, 0);
      try { return six ? splitSixSlots(baby)[slot].length : baby[IH_PART[slot].list].length; } finally { disposeHierarchy(baby.root); }
    }

    async function exportParts(cfg, phaseIdx, variant, slot) {
      const kind = IH_PART[slot], ctx = partContext(cfg, phaseIdx, variant), rig = buildExportRig(cfg, phaseIdx);
      let babyCount = 0;
      if (phaseIdx > 0) babyCount = babySlotCount(cfg, slot, !kind.list);
      const clay = makeClay(), files = [], recs = kind.list ? rig[kind.list] : splitSixSlots(rig)[slot].map((mesh) => ({ mesh })), loose = recs.map((r) => r.mesh);
      try {
        // Jangkar dihitung sebelum ada part yang dilepas
        const parts = recs.map((rec, i) => describePart(rig, rec.mesh, ctx, slot, i, kind.conn, i < babyCount));
        if (slot === 'LM') rig.shoulders.forEach((r) => { r.mesh.parent.remove(r.mesh); loose.push(r.mesh); }); // bahu punya slot sendiri
        for (const part of parts) files.push(...await writePart(part, clay));
        return files;
      } finally {
        loose.forEach((o) => { if (!o.parent) disposeHierarchy({ children: [o], remove() {} }); });
        disposeHierarchy(rig.root); clay.dispose();
      }
    }

    // =========================================================================
    // FASE 3: SPARKY SEBAGAI ACUAN EMAS (6 SLOT INTI, UJI TUKAR, MANIFEST)
    // =========================================================================
    // Kelompokkan rig Sparky ke HD, NK, SH, WG, TR, LM tanpa mengubah letak apa pun
    function splitSixSlots(rig) {
      const box = rig.body.children[0], named = (n) => { const out = []; box.traverse((o) => { if (o.name === n) out.push(o); }); return out; };
      const head = named('IH_HD')[0], collar = named('IH_NK')[0] || null, chest = named('IH_TR')[0] || null;
      const legs = named('IH_LEG').sort((a, b) => Math.sign(a.position.x) - Math.sign(b.position.x) || b.position.z - a.position.z);
      const arms = rig.arms.map((r) => r.mesh), wings = rig.wings.map((r) => r.mesh);
      const keep = new Set([head, ...legs, ...arms, ...wings]), hd = new THREE.Group(), tr = new THREE.Group();
      rig.root.updateMatrixWorld(true);
      arms.concat(wings).forEach((o) => { if (o.parent !== box) box.attach(o); }); // lengan bantu duduk di dudukan sendiri
      hd.position.copy(head.position);
      tr.position.copy(chest && chest.position.y > 0.1 ? chest.position : new THREE.Vector3(0, chest ? 2.0 : 0.68, 0));
      const rest = box.children.filter((o) => !keep.has(o));
      box.add(hd, tr); rig.root.updateMatrixWorld(true);
      hd.attach(head);
      const top = head.getWorldPosition(new THREE.Vector3()).y + 0.12;
      rest.forEach((o) => {
        if (!o.isMesh && !o.children.length) { box.remove(o); return; } // dudukan yang sudah kosong
        const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
        (c.y > top && Math.abs(c.x) < 0.36 ? hd : tr).attach(o); // tanduk, antena, mahkota; derek dan bendera tetap di torso
      });
      if (collar) box.attach(collar);
      rig.shoulders.forEach((r) => box.attach(r.mesh));
      rig.root.updateMatrixWorld(true);
      return { HD: [hd], NK: collar ? [collar] : [], SH: rig.shoulders.map((r) => r.mesh), WG: wings, TR: [tr], LM: [...arms, ...legs] };
    }

    // Lembar gambar: model yang sama dari beberapa sudut
    function renderSheet(cfg, phaseIdx, angles, cols, isClay) {
      if (webglContextLost) throw new Error('Grafis 3D sedang berhenti, muat ulang halaman.');
      const W = 560, H = 560, rig = buildExportRig(cfg, phaseIdx), clay = makeClay(), heroMats = [];
      const sheet = document.createElement('canvas'), ctx = sheet.getContext('2d');
      sheet.width = W * cols; sheet.height = H * Math.ceil(angles.length / cols);
      const size = renderer.getSize(new THREE.Vector2()), ratio = renderer.getPixelRatio();
      const set = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, W / H, 0.1, 100);
      try {
        rig.body.traverse((o) => { if (isClay && o.isMesh) { heroMats.push(o.material); o.material = clay; } });
        set.background = rawColor(isClay ? 0xdfe3ea : 0x101a38);
        set.environment = isClay ? null : scene.environment;
        const key = new THREE.DirectionalLight(0xffffff, 1.5), rim = new THREE.DirectionalLight(0xbcd4ff, 0.7);
        key.position.set(3, 6, 7); rim.position.set(-5, 5, -6);
        set.add(new THREE.HemisphereLight(0xffffff, 0x64708c, isClay ? 0.75 : 0.6), key, rim);
        rig.root.children.forEach((o) => { if (o !== rig.body) o.visible = false; }); // tanpa alas dan bayangan
        const turn = new THREE.Group(); turn.add(rig.root); set.add(turn);
        const b = new THREE.Box3().setFromObject(rig.body), c = b.getCenter(new THREE.Vector3()), v = b.getSize(new THREE.Vector3());
        rig.root.position.set(-c.x, 0, 0);
        const wide = Math.hypot(v.x, v.z), t = Math.tan(cam.fov * Math.PI / 360), dist = Math.max(v.y / 2 / t, wide / 2 / (t * cam.aspect)) * 1.08 + wide / 2;
        cam.position.set(0, c.y + dist * 0.06, dist); cam.lookAt(0, c.y, 0);
        renderer.setPixelRatio(1); renderer.setSize(W, H, false);
        angles.forEach((deg, i) => {
          turn.rotation.y = deg * Math.PI / 180;
          renderer.render(set, cam);
          ctx.drawImage(renderer.domElement, (i % cols) * W, Math.floor(i / cols) * H, W, H);
        });
      } finally {
        renderer.setPixelRatio(ratio); renderer.setSize(size.x, size.y); renderer.render(scene, camera);
        heroMats.forEach(disposeMaterialSafe); disposeHierarchy(rig.root); clay.dispose();
      }
      return new Promise((ok, no) => sheet.toBlob((blob) => { blob ? blob.arrayBuffer().then((x) => ok(new Uint8Array(x)), no) : no(new Error('Gambar gagal dibuat.')); }, 'image/png'));
    }

    async function exportGolden(cfg, phaseIdx, variant) {
      const hostIdx = DOORS.indexOf(cfg), ctx = partContext(cfg, phaseIdx, variant), id = `IH-${ctx.clan}-${ctx.generation}-${ctx.gender}`;
      const conn = { HD: 'B-BALL', NK: 'B-BALL', SH: 'R-RAIL', WG: 'X-AXLE', TR: 'H-HEX', LM: 'B-BALL' };
      const tests = [['WG', 'pixel'], ['SH', 'gearbox']].map(([slot, first]) => {
        // Donor uji: klan acuan dulu, lalu klan lain yang lolos
        const order = [first, ...DOORS.slice(0, 8).map((d) => d.id).filter((x) => x !== first)].filter((x) => x !== cfg.id).map((x) => DOORS.findIndex((d) => d.id === x));
        const all = order.map((x) => checkSwap(hostIdx, x, phaseIdx, slot)), pick = Math.max(0, cfg.id === 'sparky' ? 0 : all.findIndex((x) => x.ok));
        const donorIdx = order[pick], name = DOORS[donorIdx].id, res = all[pick], k = conn[slot].replace('-', '');
        return {
          slot, basis: `${id}-${slot}01-${k}`, donor: `IH-${IH_CODE[name]}-${ctx.generation}-${ctx.gender}-${slot}01-${k}`, result: res.ok ? 'PASS' : res.clip === undefined ? 'NOT_AVAILABLE' : 'BLOCKED', reason: res.why || null,
          clip_original: res.own === undefined ? null : Number(res.own.toFixed(3)), clip_donor: res.clip === undefined ? null : Number(res.clip.toFixed(3)), clip_tolerance: SWAP_CLIP_LIMIT
        };
      });
      const clayPng = await renderSheet(cfg, phaseIdx, [0, 45, 90, 135, 180, 225, 270, 315], 4, true);
      const heroPng = await renderSheet(cfg, phaseIdx, [0, 45, 90, 180], 4, false);
      const baby = buildExportRig(cfg, 0), babySlots = splitSixSlots(baby), babyHas = Object.fromEntries(Object.keys(babySlots).map((k) => [k, babySlots[k].length]));
      disposeHierarchy(baby.root);
      const rig = buildExportRig(cfg, phaseIdx), clay = makeClay(), files = [], ids = {}, nodes = [];
      try {
        const slots = splitSixSlots(rig), parts = [];
        Object.keys(slots).forEach((slot) => {
          const list = slots[slot].map((node, i) => describePart(rig, node, ctx, slot, i, conn[slot], phaseIdx > 0 && i < babyHas[slot]));
          if (slot === 'WG' && phaseIdx === 0) list.forEach((x) => { x.tag.state = 'dormant_fallback'; }); // G1: sayap opsional
          ids[slot] = list.map((x) => ({ id: x.tag.id, side: (Math.sign(Math.round(x.tag.anchor.position[0] * 100)) || 0), anchor: x.tag.anchor }));
          parts.push(...list); nodes.push(...slots[slot]);
        });
        nodes.forEach((n) => { if (n.parent) n.parent.remove(n); });
        for (const part of parts) files.push(...await writePart(part, clay));
      } finally {
        nodes.forEach((n) => { if (!n.parent) disposeHierarchy({ children: [n], remove() {} }); });
        disposeHierarchy(rig.root); clay.dispose();
      }
      const of = (slot, side) => ids[slot].filter((x) => side === undefined || x.side === side).map((x) => x.id);
      const row = (socket, slot, side) => ({ socket, slot, connector: conn[slot], has_mesh: of(slot, side).length > 0, parts: of(slot, side) });
      const sockets = [row('HD', 'HD'), row('NK', 'NK'), row('SH_L', 'SH', -1), row('SH_R', 'SH', 1), row('TR', 'TR')];
      if (phaseIdx > 0) sockets.push(row('WG_L', 'WG', -1), row('WG_R', 'WG', 1));
      if (phaseIdx < 2) sockets.push(row('LM_BASE', 'LM')); else sockets.push(row('LM_L', 'LM', -1), row('LM_R', 'LM', 1));
      const manifest = {
        schema: 'IH-GOLDEN-MANIFEST-V1', simulator: 'v' + IH.VERSION, character_id: id, name: `${cfg.name} ${['Baby', 'Teen', 'Adult', 'Elder'][phaseIdx]}`,
        bundle_id: `BND-${String(phaseIdx * 8 + IH_CLANS.indexOf(ctx.clan) + 1).padStart(2, '0')}-${ctx.clan}-${ctx.generation}`, material_profile: IH_MATERIAL[ctx.clan],
        socket_budget: IH_BUDGET[phaseIdx], sockets_mapped: sockets.length, sockets_unmapped: IH_BUDGET[phaseIdx] - sockets.length, sockets,
        dormant: phaseIdx === 0 ? [{ socket: 'WG_OPT', connector: 'D-DORM', parts: of('WG') }] : [],
        anchors: Object.fromEntries(Object.values(ids).flat().map((x) => [x.id, x.anchor])), swap_tests: tests, files: files.map((f) => f.name)
      };
      files.push({ name: `${id}_golden_manifest.json`, data: new TextEncoder().encode(JSON.stringify(manifest, null, 2)) });
      files.push({ name: `${id}_LOD0_CLAY_turntable.png`, data: clayPng }, { name: `${id}_LOD1_HERO_turnaround.png`, data: heroPng });
      return files;
    }

    async function exportCharacter(cfg, phaseIdx, variant) {
      const rig = buildExportRig(cfg, phaseIdx), id = `IH-${IH_CODE[cfg.id]}-G${phaseIdx + 1}-${variant === 'A' ? 'M' : 'F'}`;
      try {
        rig.root.remove(rig.body);
        rig.body.name = id;
        rig.body.userData = { ihCharacter: { id, name: cfg.name } };
        return { name: `${id}.glb`, data: new Uint8Array(await sceneToGLB(rig.body)) };
      } finally { rig.root.add(rig.body); disposeHierarchy(rig.root); }
    }

    // ZIP tanpa kompresi: satu unduhan untuk banyak berkas
    function makeZip(files) {
      const table = makeZip.table || (makeZip.table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }));
      const crc = (d) => { let c = 0xFFFFFFFF; for (let i = 0; i < d.length; i++) c = table[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
      const out = [], dir = []; let at = 0, dirLen = 0;
      files.forEach((f) => {
        const nm = new TextEncoder().encode(f.name), sum = crc(f.data);
        const head = (sig, central) => {
          const b = new Uint8Array((central ? 46 : 30) + nm.length), v = new DataView(b.buffer), o = central ? 2 : 0;
          v.setUint32(0, sig, true); if (central) v.setUint16(4, 20, true);
          v.setUint16(4 + o, 20, true); v.setUint16(12 + o, 0x21, true);
          v.setUint32(14 + o, sum, true); v.setUint32(18 + o, f.data.length, true); v.setUint32(22 + o, f.data.length, true); v.setUint16(26 + o, nm.length, true);
          if (central) v.setUint32(42, at, true);
          b.set(nm, central ? 46 : 30); return b;
        };
        const c = head(0x02014b50, true), l = head(0x04034b50, false);
        dir.push(c); dirLen += c.length; out.push(l, f.data); at += l.length + f.data.length;
      });
      const end = new DataView(new ArrayBuffer(22));
      end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
      end.setUint32(12, dirLen, true); end.setUint32(16, at, true);
      return new Blob([...out, ...dir, end.buffer], { type: 'application/zip' });
    }

    function saveBlob(blob, name) { return IH.save(name, blob, blob.type); }

    function closeExportPanel() {
      const p = document.getElementById('export-panel');
      if (p && p.style.display !== 'none') { p.style.display = 'none'; IH.focusBack('btn-export'); }
    }

    function openExportPanel() {
      const cfg = DOORS[currentDoorIdx];
      if (customGLBModel) { showToast('Tutup model .GLB kustom dulu, lalu ekspor karakter.'); return; }
      if (!IH_CODE[cfg.id]) { showToast('Ekspor tersedia untuk 64 karakter di Pintu 1–8.'); return; }
      if (isExporting) { showToast('Ekspor sebelumnya masih berjalan.'); return; }
      isMasterTour = false; isEvolving = false;
      const phase = getShownPhaseIdx(), rig = buildExportRig(cfg, phase);
      const count = { WG: rig.wings.length, SH: rig.shoulders.length, LM: rig.arms.length };
      const six = splitSixSlots(rig); ['HD', 'NK', 'TR'].forEach((k) => { count[k] = six[k].length; });
      disposeHierarchy(rig.root);
      const panel = document.getElementById('export-panel');
      panel.dataset.door = currentDoorIdx; panel.dataset.phase = phase; panel.dataset.variant = currentVariant;
      document.getElementById('export-sub').textContent = `${cfg.name} ${['Baby', 'Teen', 'Adult', 'Elder'][phase]}, Opsi ${currentVariant}${swapSummary() ? '. Yang diekspor tetap part asli.' : ''}`;
      panel.querySelectorAll('[data-ex]').forEach((b) => {
        const k = b.dataset.ex;
        if (IH_PART[k]) { b.disabled = !count[k]; b.innerHTML = `<b>${IH_PART[k].label}</b><span>${count[k] ? count[k] + ' part' : 'Tidak ada'}</span>`; }
        else if (k === 'ALL') b.textContent = 'Karakter utuh (.glb)';
        else if (k === 'GOLD') { b.textContent = 'Paket lengkap 6 slot, manifest, gambar (.zip)'; }
      });
      panel.style.display = 'flex';
      panel.querySelector('[data-ex]:not(:disabled)').focus();
    }

    async function runExport(kind) {
      if (isExporting) return;
      const d = document.getElementById('export-panel').dataset, cfg = DOORS[Number(d.door)], phase = Number(d.phase), variant = d.variant;
      closeExportPanel();
      isExporting = true;
      try {
        showToast('Menyiapkan ekspor...');
        await ensureGLTFExporter();
        if (currentVariant !== variant) throw new Error('Opsi berubah, buka lagi panel Ekspor.');
        if (kind === 'ALL') {
          const f = await exportCharacter(cfg, phase, variant);
          saveBlob(new Blob([f.data], { type: 'model/gltf-binary' }), f.name);
          showToast(`${f.name} tersimpan.`);
        } else if (kind === 'GOLD') {
          const files = await exportGolden(cfg, phase, variant);
          saveBlob(makeZip(files), `IH-${IH_CODE[cfg.id]}-G${phase + 1}-${variant === 'A' ? 'M' : 'F'}_ACUAN.zip`);
          showToast('Paket acuan tersimpan.');
        } else {
          const files = await exportParts(cfg, phase, variant, kind);
          saveBlob(makeZip(files), `IH-${IH_CODE[cfg.id]}-G${phase + 1}-${variant === 'A' ? 'M' : 'F'}_${kind}.zip`);
          showToast(`${files.length / 4} part tersimpan dalam satu .zip.`);
        }
      } catch (e) {
        showToast('Ekspor gagal: ' + (e && e.message ? e.message : 'coba lagi.'));
      } finally { isExporting = false; }
    }

    // =========================================================================
    // FASE 2: TUKAR PART ANTAR-KLAN + PENCEGAH TABRAKAN
    // Urutan IH-REG-V2: daftar izin konektor, lalu ukuran tabrakan. Part donor hanya mengisi soket
    // yang sudah ada, jadi anggaran soket generasi tidak terlampaui. Part asli dicatat dorman.
    // =========================================================================
    const SWAP_CLIP_LIMIT = 0.15; // toleransi di atas kontak part asli dengan tubuhnya sendiri
    const swapCache = new Map();

    function isSwapDoor() {
      return partSwap.door === currentDoorIdx && Boolean(IH_CODE[DOORS[currentDoorIdx].id]) && SWAP_SLOTS.some((k) => partSwap[k] !== null);
    }

    // Pasangkan soket dengan part: sisi yang sama, dari yang paling atas
    function pairSockets(hostParts, donorParts) {
      const out = [];
      [-1, 1].forEach((side) => {
        const pick = (list) => list.filter((x) => Math.sign(x.side) === side).sort((a, b) => b.pos.y - a.pos.y);
        const h = pick(hostParts), d = pick(donorParts);
        for (let i = 0; i < Math.min(h.length, d.length); i++) out.push([h[i], d[i]]);
      });
      return out;
    }

    // Titik contoh tiap part dan kotak padat tubuh, dalam koordinat tubuh
    function measureRig(doorIdx, phaseIdx) {
      const tag = `${currentVariant}${phaseIdx}`;
      if (swapCache.tag !== tag) { swapCache.clear(); swapCache.tag = tag; }
      if (swapCache.has(doorIdx)) return swapCache.get(doorIdx);
      const rig = buildExportRig(DOORS[doorIdx], phaseIdx);
      const inv = new THREE.Matrix4().copy(rig.body.matrixWorld).invert(), skip = new Set();
      [...rig.wings, ...rig.arms, ...rig.spinners, ...rig.floaters, ...rig.orbiters].forEach((r) => {
        const o = r && (r.mesh || r);
        if (o && o.traverse) o.traverse((q) => skip.add(q));
      });
      const shoulderMeshes = new Set();
      rig.shoulders.forEach((r) => r.mesh.traverse((o) => shoulderMeshes.add(o)));
      const parts = (list, cut) => list.map((rec) => {
        const pos = new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().multiplyMatrices(inv, rec.mesh.matrixWorld)), pts = [];
        rec.mesh.traverse((o) => {
          if (!o.isMesh || (cut && cut.has(o))) return;
          const a = o.geometry.attributes.position, m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), step = Math.max(1, Math.floor(a.count / 120));
          for (let i = 0; i < a.count; i += step) pts.push(new THREE.Vector3().fromBufferAttribute(a, i).applyMatrix4(m).sub(pos));
        });
        return { side: rec.side, pos, pts };
      });
      const solids = [];
      rig.body.traverse((o) => {
        if (!o.isMesh || skip.has(o) || o.geometry.type.includes('Torus') || (o.material.transparent && o.material.opacity < 0.75)) return;
        o.geometry.computeBoundingBox();
        const b = o.geometry.boundingBox, c = b.getCenter(new THREE.Vector3()), h = b.getSize(new THREE.Vector3()).multiplyScalar(0.425);
        const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), sc = new THREE.Vector3().setFromMatrixScale(m);
        if (8 * h.x * h.y * h.z * sc.x * sc.y * sc.z >= 0.01) solids.push({ m: m.invert(), c, h });
      });
      const res = { WG: parts(rig.wings), SH: parts(rig.shoulders), LM: parts(rig.arms, shoulderMeshes), solids };
      disposeHierarchy(rig.root);
      swapCache.set(doorIdx, res);
      return res;
    }

    function clipShare(host, donor, slot) {
      const p = new THREE.Vector3(), q = new THREE.Vector3();
      return pairSockets(host[slot], donor[slot]).reduce((worst, [h, d]) => {
        let hit = 0;
        d.pts.forEach((v) => {
          p.copy(v).add(h.pos);
          if (host.solids.some((s) => { q.copy(p).applyMatrix4(s.m).sub(s.c); return Math.abs(q.x) < s.h.x && Math.abs(q.y) < s.h.y && Math.abs(q.z) < s.h.z; })) hit++;
        });
        return Math.max(worst, hit / (d.pts.length || 1));
      }, 0);
    }

    function checkSwap(hostIdx, donorIdx, phaseIdx, slot) {
      const name = DOORS[donorIdx].name, label = IH_PART[slot].label.toLowerCase();
      if (!IH_ALLOW[slot].includes(IH_PART[slot].conn)) return { ok: false, why: 'Konektor tidak diizinkan di slot ini.' };
      const host = measureRig(hostIdx, phaseIdx), donor = measureRig(donorIdx, phaseIdx);
      if (!host[slot].length) return { ok: false, why: `${DOORS[hostIdx].name} tidak punya soket ${label} di fase ini.` };
      if (!donor[slot].length) return { ok: false, why: `${name} tidak punya ${label} terpisah di fase ini.` };
      if (!pairSockets(host[slot], donor[slot]).length) return { ok: false, why: `Sisi soket ${label} ${name} tidak cocok.` };
      const clip = clipShare(host, donor, slot), own = clipShare(host, host, slot);
      if (clip - own > SWAP_CLIP_LIMIT) return { ok: false, clip, own, why: `Ditolak: ${label} ${name} menembus tubuh ${DOORS[hostIdx].name}.` };
      return { ok: true, why: '', clip, own };
    }

    function applyPartSwaps(rig) {
      if (!isSwapDoor() || customGLBModel) return;
      const hostIdx = partSwap.door;
      collectShoulders(rig);
      SWAP_SLOTS.forEach((slot) => {
        const donorIdx = partSwap[slot];
        if (donorIdx === null) return;
        const res = checkSwap(hostIdx, donorIdx, rig.phaseIdx, slot);
        if (!res.ok) { partSwap[slot] = null; showToast(`${res.why} Part asli dipakai.`); return; }
        const list = IH_PART[slot].list, donor = collectShoulders(buildCharacterInstance(DOORS[donorIdx], rig.phaseIdx, 0, null));
        rig.root.updateMatrixWorld(true); donor.root.updateMatrixWorld(true);
        const wrap = (r, recs) => { const inv = new THREE.Matrix4().copy(r.body.matrixWorld).invert(); return recs.map((rec) => ({ rec, side: rec.side, m: new THREE.Matrix4().multiplyMatrices(inv, rec.mesh.matrixWorld) })).map((x) => ({ ...x, pos: new THREE.Vector3().setFromMatrixPosition(x.m) })); };
        const pairs = pairSockets(wrap(rig, rig[list]), wrap(donor, donor[list]));
        const moved = new Set(), gone = new Set(), fresh = [];
        const scale = new THREE.Vector3(), quat = new THREE.Quaternion(), tmp = new THREE.Vector3();
        pairs.forEach(([h, d]) => {
          d.m.decompose(tmp, quat, scale);
          const parent = h.rec.mesh.parent;
          // Part donor memakai titik soket tuan rumah, tetapi arah dan ukurannya sendiri
          const local = new THREE.Matrix4().copy(parent.matrixWorld).invert().multiply(rig.body.matrixWorld).multiply(new THREE.Matrix4().compose(h.pos, quat, scale));
          if (d.rec.mesh.parent) d.rec.mesh.parent.remove(d.rec.mesh);
          local.decompose(d.rec.mesh.position, d.rec.mesh.quaternion, d.rec.mesh.scale);
          parent.add(d.rec.mesh);
          if (slot === 'LM') { // bahu tuan rumah tetap dipakai pada lengan baru
            const hs = shoulderOf(h.rec.mesh), ds = hs && shoulderOf(d.rec.mesh);
            if (ds) donor.root.add(ds);
            if (hs) d.rec.mesh.add(hs);
          }
          d.rec.mesh.traverse((o) => moved.add(o));
          fresh.push(d.rec);
        });
        rig[list].forEach((rec) => {
          rec.mesh.traverse((o) => gone.add(o));
          if (rec.mesh.parent) rec.mesh.parent.remove(rec.mesh);
          disposeHierarchy({ children: [rec.mesh], remove() {} });
        });
        rig.dormant = (rig.dormant || []).concat({ slot, from: IH_CODE[rig.cfg.id], connector: 'D-DORM', count: rig[list].length });
        rig[list] = fresh;
        if (slot === 'LM') collectShoulders(rig);
        ['spinners', 'floaters', 'orbiters', 'corePulseMeshes'].forEach((k) => {
          rig[k] = rig[k].filter((r) => !gone.has(r.mesh || r)).concat(donor[k].filter((r) => moved.has(r.mesh || r)));
        });
        disposeHierarchy(donor.root);
      });
    }

    function swapSummary() {
      if (!isSwapDoor() || isLineupActive()) return '';
      return ['WG', 'SH', 'LM'].filter((s) => partSwap[s] !== null).map((s) => `${IH_PART[s].label.toLowerCase()} ${DOORS[partSwap[s]].name}`).join(', ');
    }

    let swapTab = 'WG';
    function renderSwapPanel(note) {
      const cfg = DOORS[currentDoorIdx], phase = getShownPhaseIdx();
      document.getElementById('swap-title').textContent = `Tukar part ${cfg.name} ${['Baby', 'Teen', 'Adult', 'Elder'][phase]}, Opsi ${currentVariant}`;
      const had = document.activeElement && document.activeElement.dataset ? { ...document.activeElement.dataset } : {};
      const tabs = document.getElementById('swap-tabs'), box = document.getElementById('swap-list'), slot = swapTab;
      const add = (parent, text, on, data, no) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'sw-btn' + (no ? ' sw-no' : ''); b.textContent = text;
        b.setAttribute('aria-pressed', String(on)); Object.assign(b.dataset, data);
        if (no) b.setAttribute('aria-label', `${text}, tidak bisa dipasang`);
        parent.appendChild(b);
        if ((data.tab && had.tab === data.tab) || (data.donor && had.donor === data.donor)) b.focus();
      };
      tabs.textContent = ''; box.textContent = '';
      ['WG', 'SH', 'LM'].forEach((k) => add(tabs, IH_PART[k].label, k === slot, { tab: k }));
      [currentDoorIdx, ...[0, 1, 2, 3, 4, 5, 6, 7].filter((i) => i !== currentDoorIdx)].forEach((i) => {
        const own = i === currentDoorIdx;
        add(box, own ? 'Asli' : DOORS[i].name, (partSwap[slot] === null ? currentDoorIdx : partSwap[slot]) === i, { donor: String(i), slot }, !own && !checkSwap(currentDoorIdx, i, phase, slot).ok);
      });
      document.getElementById('swap-note').textContent = note || 'Nama yang dicoret tidak bisa dipasang. Ketuk untuk melihat alasannya.';
    }

    function openSwapPanel() {
      const cfg = DOORS[currentDoorIdx];
      if (customGLBModel) { showToast('Tutup model .GLB kustom dulu, lalu tukar part.'); return; }
      if (!IH_CODE[cfg.id]) { showToast('Tukar Part tersedia di Pintu 1–8.'); return; }
      if (isLineupActive()) { showToast('Matikan Lineup dulu, lalu pilih satu fase.'); return; }
      isMasterTour = false; isEvolving = false;
      if (partSwap.door !== currentDoorIdx) partSwap = { door: currentDoorIdx, WG: null, SH: null, LM: null };
      renderSwapPanel();
      document.getElementById('swap-panel').style.display = 'flex';
      requestAnimationFrame(refitStageNow);
      document.querySelector('#swap-tabs [aria-pressed="true"]').focus();
    }

    function closeSwapPanel() {
      const p = document.getElementById('swap-panel');
      if (p.style.display !== 'none') { p.style.display = 'none'; IH.focusBack('btn-swap'); requestAnimationFrame(refitStageNow); }
    }

    function chooseSwap(slot, donorIdx) {
      const own = donorIdx === currentDoorIdx, label = IH_PART[slot].label;
      const res = own ? { ok: true } : checkSwap(currentDoorIdx, donorIdx, getShownPhaseIdx(), slot);
      if (!res.ok) { renderSwapPanel(res.why); playTone('E4', '16n'); return; }
      partSwap[slot] = own ? null : donorIdx;
      rebuildStage();
      playTone(['C5', 'G5'], '16n');
      renderSwapPanel(own ? `${label} asli terpasang lagi.` : `${label} ${DOORS[donorIdx].name} terpasang. ${label} asli disimpan sebagai dorman.`);
    }

    // Baca dan periksa data soket dari .glb yang diimpor
    function readPartTag(root) {
      let tag = null;
      root.traverse((o) => { if (!tag && o.userData && o.userData.ihSchema && typeof o.userData.ihSchema === 'object') tag = o.userData.ihSchema; });
      if (!tag) return null;
      const allow = Object.prototype.hasOwnProperty.call(IH_ALLOW, tag.slot) ? IH_ALLOW[tag.slot] : [];
      return { id: String(tag.id), slot: String(tag.slot), connector: String(tag.connector), ok: allow.includes(tag.connector) };
    }

    function disposeCustomGLB() {
      try {
        if (customGLBMixer) {
          customGLBMixer.stopAllAction();
          customGLBMixer = null;
        }
        if (customGLBModel) {
          if (customGLBModel.parent) customGLBModel.parent.remove(customGLBModel);
          customGLBModel.traverse((node) => {
            if (node.geometry && node.geometry !== sharedParticleGeo && typeof node.geometry.dispose === 'function') {
              node.geometry.dispose();
            }
            if (node.material) disposeMaterialSafe(node.material);
          });
          customGLBModel = null;
        }
        customGLBName = '';
      } catch (e) {
        customGLBModel = null;
        customGLBMixer = null;
        customGLBName = '';
      }
    }

    function ensureGLTFLoader(onReady, onFail) {
      if (typeof THREE !== 'undefined' && typeof THREE.GLTFLoader === 'function') {
        onReady();
        return;
      }
      const existing = document.getElementById('glb-loader-fallback');
      if (existing) {
        showToast('Pemuat .GLB sedang disiapkan, coba lagi sebentar.');
        return;
      }
      showToast('Menyiapkan pemuat .GLB cadangan...');
      let done = false;
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        s.remove();
        onFail('Pustaka GLTFLoader gagal dimuat. Periksa koneksi internet lalu coba lagi.');
      }, 7000);
      const s = document.createElement('script');
      s.id = 'glb-loader-fallback';
      s.src = 'https://unpkg.com/three@0.128.0/examples/js/loaders/GLTFLoader.js';
      s.onload = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (typeof THREE !== 'undefined' && typeof THREE.GLTFLoader === 'function') onReady();
        else onFail('Pustaka GLTFLoader tidak tersedia di browser ini.');
      };
      s.onerror = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        s.remove();
        onFail('Pustaka GLTFLoader terblokir jaringan/sandbox.');
      };
      document.head.appendChild(s);
    }

    function readFileAsArrayBuffer(file, onDone, onFail) {
      try {
        if (file && typeof file.arrayBuffer === 'function') {
          file.arrayBuffer().then(onDone).catch(() => {
            const fr = new FileReader();
            fr.onload = () => onDone(fr.result);
            fr.onerror = () => onFail('Gagal membaca isi berkas di perangkat ini.');
            fr.readAsArrayBuffer(file);
          });
          return;
        }
        const fr = new FileReader();
        fr.onload = () => onDone(fr.result);
        fr.onerror = () => onFail('Gagal membaca isi berkas di perangkat ini.');
        fr.readAsArrayBuffer(file);
      } catch (err) {
        onFail('Browser tidak mengizinkan pembacaan berkas lokal.');
      }
    }

    function loadCustomGLBFile(file) {
      try {
        if (!file) return;
        const name = file.name || 'model.glb';
        const lower = name.toLowerCase();
        const isExtOk = lower.endsWith('.glb') || lower.endsWith('.gltf');
        if (file.size === 0) {
          showToast('Berkas kosong (0 byte). Pilih berkas .GLB yang utuh.');
          return;
        }
        if (file.size > 80 * 1024 * 1024) {
          showToast('Berkas terlalu besar (>80 MB) untuk GPU HP. Gunakan model lebih ringan.');
          return;
        }
        showToast(`Memuat "${name}"...`);
        ensureGLTFLoader(() => {
          readFileAsArrayBuffer(file, (buf) => {
            try {
              if (!buf || buf.byteLength < 12) {
                showToast('Berkas tidak valid atau terlalu pendek.');
                return;
              }
              const view = new DataView(buf);
              const magic = view.getUint32(0, true);
              const isGLBMagic = magic === 0x46546C67; // 'glTF'
              let parseInput = buf;
              let headerText = '';
              if (isGLBMagic) {
                // Inspect JSON chunk (chunk 0) to detect unsupported Draco compression early
                try {
                  const chunkLen = view.getUint32(12, true);
                  const chunkType = view.getUint32(16, true);
                  if (chunkType === 0x4E4F534A && chunkLen > 0 && 20 + chunkLen <= buf.byteLength) {
                    headerText = new TextDecoder('utf-8').decode(new Uint8Array(buf, 20, Math.min(chunkLen, 65536)));
                  }
                } catch (e) {}
              } else {
                const decoded = new TextDecoder('utf-8').decode(new Uint8Array(buf));
                const trimmed = decoded.trim();
                if (trimmed.startsWith('{') && (isExtOk || trimmed.includes('"asset"'))) {
                  parseInput = trimmed;
                  headerText = trimmed.slice(0, 65536);
                } else {
                  showToast('Format tidak dikenali. Pilih berkas .GLB (biner) atau .GLTF mandiri.');
                  return;
                }
              }
              if (headerText.indexOf('KHR_draco_mesh_compression') !== -1) {
                showToast('Berkas .GLB terkompresi Draco — ekspor ulang tanpa Draco agar bisa dimuat.');
                return;
              }
              const loader = new THREE.GLTFLoader();
              loader.parse(parseInput, '', (gltf) => {
                try {
                  const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
                  if (!root) {
                    showToast('Berkas .GLB tidak memiliki adegan 3D.');
                    return;
                  }
                  root.updateMatrixWorld(true);
                  const b = new THREE.Box3().setFromObject(root);
                  const sz = b.getSize(new THREE.Vector3());
                  const maxDim = Math.max(sz.x, sz.y, sz.z);
                  if (!isFinite(maxDim) || maxDim <= 0) {
                    showToast('Model .GLB tidak memiliki geometri terlihat.');
                    return;
                  }
                  disposeCustomGLB();
                  const wrapper = new THREE.Group();
                  wrapper.name = 'STAGING_GLB'; // terpisah dari rig kanon
                  wrapper.userData.isCustomGLB = true;
                  const partTag = readPartTag(root);
                  wrapper.userData.partTag = partTag;
                  const scale = 3.2 / maxDim;
                  root.scale.multiplyScalar(scale);
                  root.updateMatrixWorld(true);
                  const b2 = new THREE.Box3().setFromObject(root);
                  const c2 = b2.getCenter(new THREE.Vector3());
                  root.position.x -= c2.x;
                  root.position.z -= c2.z;
                  root.position.y -= b2.min.y;
                  wrapper.add(root);

                  if (gltf.animations && gltf.animations.length > 0 && typeof THREE.AnimationMixer === 'function') {
                    customGLBMixer = new THREE.AnimationMixer(root);
                    const act = customGLBMixer.clipAction(gltf.animations[0]);
                    if (act) act.play();
                  }

                  isEvolving = false;
                  isMasterTour = false;
                  isLineupMode = false;
                  customGLBModel = wrapper;
                  customGLBName = name;
                  rebuildStage();
                  playTone(['C5', 'E5', 'G5'], '16n');
                  spawnBurst(DOORS[currentDoorIdx].hex, 22);
                  showToast(partTag
                    ? (partTag.ok ? `Part ${partTag.id} dimuat, soket ${partTag.slot} cocok dengan ${partTag.connector}.` : `Part ${partTag.id} dimuat, tetapi ${partTag.connector} tidak diizinkan di slot ${partTag.slot}.`)
                    : `Model .GLB "${name}" dimuat! Ketuk ✕ .GLB atau Pintu untuk kembali.`);
                } catch (innerErr) {
                  showToast('Kendala menata model .GLB: ' + (innerErr && innerErr.message ? innerErr.message : 'Coba berkas lain.'));
                }
              }, (parseErr) => {
                const msg = (parseErr && parseErr.message) ? parseErr.message : '';
                if (msg.toLowerCase().includes('draco')) {
                  showToast('Berkas .GLB terkompresi Draco — ekspor ulang tanpa Draco.');
                } else {
                  showToast('Gagal memuat .GLB. Pastikan file .GLB utuh (tekstur tersemat).');
                }
              });
            } catch (bufErr) {
              showToast('Gagal memproses biner .GLB di browser ini.');
            }
          }, (readErr) => showToast(readErr));
        }, (cdnErr) => showToast(cdnErr));
      } catch (err) {
        showToast('Gagal membuka berkas .GLB.');
      }
    }

    function wireKeyboardShortcuts() {
      window.addEventListener('keydown', (e) => {
        try {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
          if (window.IH && IH.view && IH.view !== 'panggung') return;
          if (window.IH && IH.blockKeys && IH.blockKeys(e)) return;
          if (e.code === 'Space' && e.target && /^(BUTTON|A)$/.test(e.target.tagName)) return;
          const k = e.key.toLowerCase();
          if (k === '1' || k === '2' || k === '3' || k === '4') {
            isEvolving = false; isLineupMode = false; disposeCustomGLB();
            currentPhaseIdx = parseInt(k, 10) - 1;
            lineupHighlightIdx = currentPhaseIdx;
            rebuildStage();
          } else if (k === 'a') {
            currentVariant = 'A'; rebuildStage();
          } else if (k === 'b') {
            currentVariant = 'B'; rebuildStage();
          } else if (k === 'l') {
            const lb = document.getElementById('btn-lineup'); if (lb) lb.click();
          } else if (e.code === 'Space') {
            e.preventDefault();
            triggerProfessionAction();
          } else if (e.key === 'ArrowRight') {
            isMasterTour = false; isEvolving = false; disposeCustomGLB();
            currentDoorIdx = (currentDoorIdx + 1) % DOORS.length;
            rebuildStage();
          } else if (e.key === 'ArrowLeft') {
            isMasterTour = false; isEvolving = false; disposeCustomGLB();
            currentDoorIdx = (currentDoorIdx - 1 + DOORS.length) % DOORS.length;
            rebuildStage();
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            const pb = document.querySelectorAll('.phase-btn');
            if (pb.length) pb[e.key === 'ArrowUp' ? Math.min(3, currentPhaseIdx + 1) : Math.max(0, currentPhaseIdx - 1)].click();
          } else if (k === 'v') {
            const vb = document.querySelector('.var-btn[aria-pressed="false"]'); if (vb) vb.click();
          } else if (k === 'e') {
            const eb = document.getElementById('btn-evolusi'); if (eb) eb.click();
          } else if (k === 'i') {
            if (window.IH && IH.imersif) IH.imersif.toggle();
          } else if (e.key === 'Escape') {
            if (window.IH && IH.immersive) IH.imersif.exit();
            else if (window.IH && IH.ui && IH.ui.openId) IH.ui.close();
          }
        } catch (err) {}
      });
    }

    function wireControls() {
      try {
        buildDoorButtons();
        wireKeyboardShortcuts();

        document.querySelectorAll('.phase-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            isEvolving = false; disposeCustomGLB();
            currentPhaseIdx = parseInt(btn.dataset.phase, 10);
            lineupHighlightIdx = currentPhaseIdx;
            isLineupMode = false;
            playTone(['C4', 'E4', 'G4', 'C5'][currentPhaseIdx], '16n');
            spawnBurst(DOORS[currentDoorIdx].hex, 18);
            rebuildStage();
          });
        });

        document.getElementById('btn-lineup').addEventListener('click', () => {
          isEvolving = false; isMasterTour = false; disposeCustomGLB();
          isLineupMode = !isLineupMode;
          lineupHighlightIdx = currentPhaseIdx;
          playTone('G5', '16n');
          rebuildStage();
          if (isLineupActive()) { showToast('Ketuk karakter untuk menyorot, ketuk lagi untuk mendekat.'); if (window.IH) IH.emit('momen', { kind: 'lineup', id: DOORS[currentDoorIdx].id }); }
          else if (isLineupMode) showToast('Lineup tampil di Pintu 1–8. Pilih salah satu pintu itu.');
        });

        const variantClick = (v) => {
          if (v === currentVariant) return;
          currentVariant = v;
          playTone(currentVariant === 'A' ? 'E5' : 'B5', '16n');
          spawnBurst(DOORS[currentDoorIdx].hex, 20);
          rebuildStage();
        };
        document.querySelectorAll('.var-btn').forEach((b) => b.addEventListener('click', () => variantClick(b.dataset.v)));

        document.getElementById('btn-workplace').addEventListener('click', () => {
          isWorkplaceOn = !isWorkplaceOn;
          buildWorkplaceBackdrop(DOORS[currentDoorIdx].id);
          updateDossierAndHUD();
        });

        document.getElementById('btn-supergear').addEventListener('click', () => {
          isSuperGear = !isSuperGear;
          playTone(isSuperGear ? ['C5', 'G5', 'C6'] : 'C4', '16n');
          spawnBurst(DOORS[currentDoorIdx].hex, 28);
          rebuildStage();
        });

        document.getElementById('btn-siluet').addEventListener('click', () => {
          isSilhouette = !isSilhouette;
          rebuildStage();
        });

        document.getElementById('btn-action').addEventListener('click', triggerProfessionAction);
        pasangTombolReaksi();

        document.getElementById('btn-expr').addEventListener('click', () => {
          exprIdx = (exprIdx + 1) % EXPRESSIONS.length;
          rebuildStage();
        });

        document.getElementById('btn-cam').addEventListener('click', () => {
          PANGGUNG.yaw = PANGGUNG.pitch = PANGGUNG.dist = null;   // pilihan pengguna menggantikan tautan
          camPresetIdx = (camPresetIdx + 1) % CAM_PRESETS.length;
          setTool('btn-cam', CAM_PRESETS[camPresetIdx]);
          adjustCameraForMode();
        });

        document.getElementById('btn-light').addEventListener('click', () => {
          if (lightAuto) { lightAuto = false; lightModeIdx = LIGHT_CYCLE[0]; }
          else if (lightModeIdx === LIGHT_CYCLE[LIGHT_CYCLE.length - 1]) lightAuto = true;
          else lightModeIdx = LIGHT_CYCLE[(LIGHT_CYCLE.indexOf(lightModeIdx) + 1) % LIGHT_CYCLE.length];
          applyLightingMode();
          buildWorkplaceBackdrop(DOORS[currentDoorIdx].id);
          updateActiveDoorBeam();
        });

        document.getElementById('btn-music').addEventListener('click', toggleAmbientMusic);
        document.getElementById('btn-png').addEventListener('click', exportTransparentPNG);
        document.getElementById('btn-rec').addEventListener('click', recordShortClip);

        document.getElementById('btn-evolusi').addEventListener('click', () => {
          isMasterTour = false;
          isEvolving = !isEvolving;
          if (isEvolving) {
            isLineupMode = false; disposeCustomGLB();
            evolveStep = 0; evolveTimer = 0;
            currentPhaseIdx = 0; lineupHighlightIdx = 0;
            rebuildStage();
            showToast('Evolusi dari Baby sampai Elder dimulai.');
          }
          updateDossierAndHUD();
        });

        document.getElementById('btn-tour').addEventListener('click', () => {
          isEvolving = false;
          isMasterTour = !isMasterTour;
          if (isMasterTour) {
            isLineupMode = false; disposeCustomGLB();
            tourTimer = 0;
            currentDoorIdx = 0;
            rebuildStage();
            triggerProfessionAction();
            showToast('Tur delapan spesies dimulai.');
          }
          updateDossierAndHUD();
        });

        document.getElementById('btn-copy-lore').addEventListener('click', (e) => {
          e.stopPropagation();
          copyLoreCardToClipboard();
        });
        document.getElementById('btn-copy-link').addEventListener('click', (e) => {
          e.stopPropagation();
          copyTextSafe(getShareableLink(), IH.ARTIFACT ? 'Penanda disalin. Tempel di belakang alamat halaman ini.' : 'Tautan karakter disalin.');
          playTone('G5', '16n');
        });

        document.getElementById('btn-swap').addEventListener('click', openSwapPanel);
        const swPanel = document.getElementById('swap-panel');
        swPanel.addEventListener('click', (e) => {
          const b = e.target.closest('[data-donor]'), tab = e.target.closest('[data-tab]');
          if (tab) { swapTab = tab.dataset.tab; renderSwapPanel(); }
          else if (b) chooseSwap(b.dataset.slot, Number(b.dataset.donor));
          else if (e.target.id === 'swap-reset') { SWAP_SLOTS.forEach((k) => { partSwap[k] = null; }); rebuildStage(); renderSwapPanel('Semua part asli terpasang lagi.'); }
          else if (e.target.id === 'swap-close' || e.target === swPanel) closeSwapPanel();
        });
        swPanel.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') closeSwapPanel(); });
        document.getElementById('btn-export').addEventListener('click', openExportPanel);
        const exPanel = document.getElementById('export-panel');
        exPanel.addEventListener('click', (e) => {
          const b = e.target.closest('[data-ex]');
          if (b && b.dataset.ex) runExport(b.dataset.ex);
          else if (b || e.target === exPanel) closeExportPanel();
        });
        exPanel.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') closeExportPanel(); });

        const glbInput = document.getElementById('glb-file-input');
        document.getElementById('btn-glb').addEventListener('click', () => {
          if (customGLBModel) {
            disposeCustomGLB();
            rebuildStage();
            playTone('E5', '16n');
            showToast('Kembali ke karakter kanon Infinite Hub.');
            return;
          }
          if (!glbInput) { showToast('Pemilih berkas tidak tersedia.'); return; }
          try {
            glbInput.value = '';
            glbInput.click();
          } catch (err) {
            showToast('Penampil ini membatasi pemilih berkas — buka file HTML di Chrome/Samsung Internet.');
          }
        });
        if (glbInput) {
          glbInput.addEventListener('change', (e) => {
            const f = e.target.files && e.target.files[0];
            try { e.target.value = ''; } catch (err) {}
            if (!f) return;
            loadCustomGLBFile(f);
          });
        }
        const stageCanvasEl = document.getElementById('stage-canvas');
        if (stageCanvasEl) {
          stageCanvasEl.addEventListener('dragover', (e) => { e.preventDefault(); });
          stageCanvasEl.addEventListener('drop', (e) => {
            e.preventDefault();
            const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (f) loadCustomGLBFile(f);
          });
        }

      } catch (e) {}
    }

    // =========================================================================
    // POINTER / TOUCH ORBIT + DIRECT TAP RAYCASTING (DOORS & LINEUP)
    // =========================================================================
    function wireStagePointer(canvas) {
      const rc = new THREE.Raycaster();
      const ptr = new THREE.Vector2();

      function handleTap(clientX, clientY) {
        try {
          const rect = canvas.getBoundingClientRect();
          ptr.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          ptr.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          rc.setFromCamera(ptr, camera);

          const ch = rc.intersectObjects(characterGroup.children, true);
          if (ch.length > 0) {
            let o = ch[0].object;
            while (o && o.parent && o.userData.clickPhase === undefined) o = o.parent;
            if (isLineupActive() && o && typeof o.userData.clickPhase === 'number') {
              const tappedPhase = o.userData.clickPhase;
              if (tappedPhase !== lineupHighlightIdx) {
                lineupHighlightIdx = tappedPhase;
                currentPhaseIdx = tappedPhase;
                applyLineupHighlightVisuals();
                updateDossierAndHUD();
                syncURLWithState();
                playTone(['C4', 'E4', 'G4', 'C5'][tappedPhase], '16n');
                spawnBurst(DOORS[currentDoorIdx].hex, 16);
                showToast(`Sorotan Fase ${tappedPhase + 1} (${['Baby', 'Teen', 'Adult', 'Elder'][tappedPhase]}) — ketuk lagi untuk Zoom!`);
              } else {
                currentPhaseIdx = tappedPhase;
                isLineupMode = false;
                playTone('E5', '16n');
                spawnBurst(DOORS[currentDoorIdx].hex, 24);
                rebuildStage();
              }
            } else {
              triggerProfessionAction();
            }
            return;
          }

          if (doorsRingGroup.visible) {
            const dh = rc.intersectObjects(doorsRingGroup.children, true);
            if (dh.length > 0) {
              let o = dh[0].object;
              while (o && o.parent && o.userData.doorIdx === undefined) o = o.parent;
              if (o && typeof o.userData.doorIdx === 'number') {
                currentDoorIdx = o.userData.doorIdx;
                isMasterTour = false; isEvolving = false; disposeCustomGLB();
                playTone('G5', '16n');
                spawnBurst(DOORS[currentDoorIdx].hex, 20);
                rebuildStage();
              }
            }
          }
        } catch (e) {}
      }

      canvas.addEventListener('pointerdown', (e) => {
        if (orb.isPinching) return;
        orb.dragging = true; orb.moved = false;
        orb.startX = orb.lastX = e.clientX;
        orb.startY = orb.lastY = e.clientY;
      });

      window.addEventListener('pointermove', (e) => {
        if (!orb.dragging || orb.isPinching) return;
        const dx = e.clientX - orb.lastX;
        const dy = e.clientY - orb.lastY;
        if (Math.hypot(e.clientX - orb.startX, e.clientY - orb.startY) > 7) orb.moved = true;
        orb.goalYaw -= dx * 0.0085;
        orb.goalPitch = Math.max(-0.18, Math.min(1.05, orb.goalPitch + dy * 0.0065));
        orb.lastX = e.clientX; orb.lastY = e.clientY;
      });

      window.addEventListener('pointerup', (e) => {
        if (orb.dragging && !orb.moved && !orb.isPinching && e.target === canvas) {
          handleTap(e.clientX, e.clientY);
        }
        orb.dragging = false;
      });
      window.addEventListener('pointercancel', () => { orb.dragging = false; });

      canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        orb.goalDist = Math.max(2.6, Math.min(40, orb.goalDist + e.deltaY * 0.006));
      }, { passive: false });

      canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length >= 2) {
          orb.isPinching = true;
          orb.dragging = false;
          orb.pinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      }, { passive: true });

      canvas.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2) {
          const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (orb.pinchDist > 0) {
            orb.goalDist = Math.max(2.6, Math.min(40, orb.goalDist - (d - orb.pinchDist) * 0.025));
          }
          orb.pinchDist = d;
        }
      }, { passive: true });

      canvas.addEventListener('touchend', (e) => {
        if (e.touches.length === 0) {
          orb.isPinching = false;
          orb.pinchDist = 0;
        }
      }, { passive: true });
      canvas.addEventListener('touchcancel', () => {
        orb.isPinching = false;
        orb.pinchDist = 0;
      }, { passive: true });
    }

    // =========================================================================
    // INIT SCENE & ANIMATION LOOP (WITH SIGNATURE SPECIES MOTION)
    // =========================================================================
    function initScene() {
      if (typeof THREE === 'undefined') {
        showCdnFallback('Pustaka grafis 3D (Three.js) gagal dimuat dari CDN. Periksa jaringan internet Anda lalu ketuk Muat Ulang.');
        return;
      }

      installColorManagement();
      readDeepLinkFromURL();

      const canvas = document.getElementById('stage-canvas');
      clock = new THREE.Clock();
      scene = new THREE.Scene();
      scene.background = rawColor(0x040712);

      camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 160);
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
      updateAdaptivePixelRatio();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;

      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault(); webglContextLost = true;
        showToast('Konteks WebGL terjeda — muat ulang bila layar beku.');
      }, false);
      canvas.addEventListener('webglcontextrestored', () => {
        webglContextLost = false; rebuildStage(); showToast('WebGL pulih!');
      }, false);

      const env = createStudioEnvMap(renderer);
      if (env) { scene.environment = env; sharedTextures.add(env); }

      tex.hex = makeHexTexture();
      tex.carbon = makeCarbonTexture();
      tex.solar = makeSolarTexture();
      tex.stained = makeStainedGlassTexture();
      tex.prismatic = makePrismaticRainbowTexture();
      tex.soundDisc = makeSoundDiscTexture();
      tex.bark = makeBarkTexture();
      tex.nebula = makeStarNebulaTexture();
      tex.turboFlag = makeTextFlagTexture('TURBO', '#f97316', '#ffffff');
      Object.values(tex).forEach((t) => { if (t) sharedTextures.add(t); });
      sharedParticleGeo = new THREE.OctahedronGeometry(0.095, 0);

      ambLight = new THREE.HemisphereLight(0xe8f0ff, 0x5a5f8c, 0.75);
      dirLight = new THREE.DirectionalLight(0xfff4e2, 1.75);
      dirLight.position.set(6, 11, 8);
      fillLight = new THREE.DirectionalLight(0x9cc9ff, 0.7);
      fillLight.position.set(-7, 5, 4);
      rimLight = new THREE.DirectionalLight(0xffd9a0, 1.5);
      rimLight.position.set(0, 7, -9);
      scene.add(ambLight, dirLight, fillLight, rimLight);

      mainStageGroup = new THREE.Group();
      characterGroup = new THREE.Group();
      workplaceGroup = new THREE.Group();
      doorsRingGroup = new THREE.Group();
      cosmicGroup = new THREE.Group();
      floorGroup = new THREE.Group();
      particleGroup = new THREE.Group();
      actionFxGroup = new THREE.Group();
      mainStageGroup.add(characterGroup, workplaceGroup, doorsRingGroup, cosmicGroup, floorGroup, particleGroup, actionFxGroup);
      scene.add(mainStageGroup);

      buildCosmicMuseumAndDoors();
      wireControls();
      wireStagePointer(canvas);
      rebuildStage();
      langsungKePosisi();

      // Refit otomatis saat tinggi panel berubah (lipat/perluas dossier, rotasi layar)
      try {
        if (typeof ResizeObserver !== 'undefined') {
          const ro = new ResizeObserver(() => { refitStageNow(); terapkanKameraTautan(); });
          ['controls', 'stage-title', 'panel'].forEach((id) => { const e = document.getElementById(id); if (e) ro.observe(e); });
        }
      } catch (e) {}

      window.addEventListener('resize', () => {
        try {
          if (window.IH && IH.directorActive) return;   // disetel ulang saat Sutradara ditutup
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          updateAdaptivePixelRatio();
          renderer.setSize(window.innerWidth, window.innerHeight);
          adjustCameraForMode();
          terapkanKameraTautan();
        } catch (e) {}
      });
    }

    function animateActionFX(dt, t, progress, fade) {
      actionFxGroup.children.forEach((obj) => {
        const u = obj.userData || {};
        if (u.fxType === 'riseRing') {
          obj.position.y = u.baseY + progress * 1.35;
          obj.scale.setScalar(1 + progress * 0.9);
          obj.rotation.z += dt * 2.4;
        } else if (u.fxType === 'crackle') {
          obj.scale.setScalar(0.95 + Math.sin(t * 28) * 0.14);
          obj.rotation.y += dt * 4 * (u.side || 1);
        } else if (u.fxType === 'scanSweep') {
          obj.rotation.z = Math.sin(progress * Math.PI * 3) * 0.48;
          obj.position.x = Math.sin(progress * Math.PI * 3) * 0.45;
        } else if (u.fxType === 'pulseHolo') {
          obj.position.y = u.baseY + Math.sin(progress * Math.PI * 2) * 0.16;
          obj.rotation.y += dt * 2.2;
          obj.scale.setScalar(0.85 + Math.sin(progress * Math.PI) * 0.35);
        } else if (u.fxType === 'hoistBeam') {
          obj.position.y = u.baseY + Math.sin(progress * Math.PI) * 0.52;
          obj.rotation.y = Math.sin(progress * Math.PI * 2) * 0.25;
        } else if (u.fxType === 'soundWave') {
          const s = 0.7 + progress * (1.55 + (u.idx || 0) * 0.35);
          obj.scale.setScalar(s);
          obj.position.z = 0.65 + progress * 1.65 + (u.idx || 0) * 0.25;
        } else if (u.fxType === 'orbitGem') {
          u.angle += dt * (u.speed || 2.5);
          obj.position.x = Math.cos(u.angle) * u.radius;
          obj.position.z = Math.sin(u.angle) * u.radius * 0.78;
          obj.position.y = u.baseY + Math.sin(t * 4 + u.angle) * 0.28;
          obj.rotation.y += dt * 3;
        } else if (u.fxType === 'nanoSplit') {
          const spread = 0.65 + Math.sin(progress * Math.PI) * 1.45;
          obj.position.x = Math.cos(u.angle) * spread;
          obj.position.z = Math.sin(u.angle) * spread;
          obj.rotation.x += dt * 4;
          obj.rotation.y += dt * 5;
        } else if (u.fxType === 'spinHalo') {
          obj.rotation.z += dt * (u.speed || 1.8);
          obj.scale.setScalar(0.85 + Math.sin(progress * Math.PI) * 0.28);
        } else if (u.fxType === 'bloomExpand') {
          obj.scale.setScalar(0.8 + progress * 1.35);
          obj.position.y = 0.6 + progress * 1.6;
        } else if (u.fxType === 'sporeRise') {
          const rad = 1.05 + progress * 0.75;
          obj.position.x = Math.cos(u.angle + progress * 2.2) * rad;
          obj.position.z = Math.sin(u.angle + progress * 2.2) * rad;
          obj.position.y = u.baseY + progress * 1.9;
        } else if (u.fxType === 'windStream') {
          obj.position.z = -0.25 - progress * 2.2 - (u.idx || 0) * 0.4;
          obj.scale.setScalar(1 + progress * 0.65);
        }

        if (obj.material && typeof obj.material.opacity === 'number') {
          obj.material.opacity = Math.min(obj.material.opacity, fade);
        } else if (obj.children && obj.children.length > 0) {
          obj.children.forEach((ch) => {
            if (ch.material && typeof ch.material.opacity === 'number') {
              ch.material.opacity = Math.min(0.92, fade);
            }
          });
        }
      });
    }

    function animate() {
      requestAnimationFrame(animate);
      if (webglContextLost || !renderer || !scene || !camera) return;
      if (document.hidden || (window.IH && IH.paused)) { clock.getDelta(); return; }
      if (window.IH && IH.takeover && IH.takeover(clock)) return;   // Mode Sutradara memegang renderer

      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);
      governQuality(rawDt);
      const t = clock.getElapsedTime();
      // Waktu gerak karakter; pada 1x sama persis dengan waktu nyata
      const dtG = dt * KECEPATAN[kecepatanIdx];
      geserWaktu += dtG - dt;
      const tG = t + geserWaktu;

      if (isEvolving || isMasterTour) orb.goalYaw += dt * 0.42;
      orb.yaw += (orb.goalYaw - orb.yaw) * Math.min(1, dt * 6.5);
      orb.pitch += (orb.goalPitch - orb.pitch) * Math.min(1, dt * 6.5);
      orb.dist += (orb.goalDist - orb.dist) * Math.min(1, dt * 6.5);
      orb.targetY += (orb.goalY - orb.targetY) * Math.min(1, dt * 6.5);

      camera.position.set(
        Math.sin(orb.yaw) * Math.cos(orb.pitch) * orb.dist,
        orb.targetY + Math.sin(orb.pitch) * orb.dist,
        Math.cos(orb.yaw) * Math.cos(orb.pitch) * orb.dist
      );
      camera.lookAt(0, orb.targetY, 0);

      if (isEvolving) {
        evolveTimer += dt;
        vortexMesh.rotation.y += dt * 3.5;
        vortexMesh.material.opacity = 0.25 + Math.sin(t * 8) * 0.12;
        if (evolveTimer >= 2.2) {
          evolveTimer = 0;
          evolveStep++;
          if (evolveStep < 4) {
            currentPhaseIdx = evolveStep;
            lineupHighlightIdx = evolveStep;
            playTone(['C4', 'E4', 'G4', 'C5'][evolveStep], '8n');
            spawnBurst(DOORS[currentDoorIdx].hex, 28);
            rebuildStage();
          } else {
            isEvolving = false;
            vortexMesh.material.opacity = 0;
            updateDossierAndHUD();
            applyLightingMode();
            showToast('Evolusi selesai.');
            if (window.IH) IH.emit('momen', { kind: 'evolusi', id: DOORS[currentDoorIdx].id });
          }
        }
      } else if (vortexMesh && vortexMesh.material.opacity > 0.005) {
        vortexMesh.material.opacity *= 0.88;
      }

      if (isMasterTour) {
        tourTimer += dt;
        if (tourTimer >= 3.8) {
          tourTimer = 0;
          currentDoorIdx = (currentDoorIdx + 1) % 8;
          rebuildStage();
          triggerProfessionAction();
        }
      }

      const isActing = actionTimer > 0;
      let actProgress = 0;
      let actWave = 0;
      if (isActing) {
        actionTimer = Math.max(0, actionTimer - dtG);
        actProgress = 1 - (actionTimer / ACTION_DURATION);
        actWave = Math.sin(actProgress * Math.PI);
        const fade = Math.min(0.92, (actionTimer / ACTION_DURATION) * 1.35);
        animateActionFX(dtG, tG, actProgress, fade);
        if (actionTimer === 0) {
          disposeHierarchy(actionFxGroup);
          if (antreReaksi) { antreReaksi = false; if (mediaRecorder && mediaRecorder.state === 'recording') mulaiReaksi(); }
        }
      }
      majukanReaksi(dtG);

      const gearMul = isSuperGear ? 1.85 : 1.0;
      activeRigs.forEach((rig, urutan) => {
        const hover = rig.phaseIdx === 3 ? 0.14 : 0.05;
        let actLift = 0;
        let bodyPitch = 0;
        let bodySpin = 0;
        let bodyScale = 1.0;

        if (isActing) {
          if (activeActionId === 'sparky') {
            actLift = actWave * 0.26;
          } else if (activeActionId === 'docbot') {
            actLift = actWave * 0.10;
          } else if (activeActionId === 'gearbox') {
            actLift = actWave * 0.08;
          } else if (activeActionId === 'melody') {
            actLift = actWave * 0.24;
            bodySpin = Math.sin(actProgress * Math.PI * 2) * 0.18;
          } else if (activeActionId === 'pixel') {
            actLift = actWave * 0.22;
            bodyScale = 1.0 - Math.sin(actProgress * Math.PI * 4) * 0.08;
          } else if (activeActionId === 'nova') {
            actLift = actWave * 0.45;
            bodySpin = actProgress * Math.PI * 2;
          } else if (activeActionId === 'flora') {
            actLift = actWave * 0.18;
          } else if (activeActionId === 'turbo') {
            actLift = actWave * 0.34;
            bodyPitch = actWave * 0.24;
          } else {
            actLift = actWave * 0.26;
          }
        }

        rig.body.position.y = Math.sin(tG * 2.2 + rig.phaseIdx) * hover + (rig.phaseIdx === 3 ? 0.16 : 0) + actLift;
        rig.body.rotation.x = bodyPitch;
        rig.body.rotation.y = bodySpin;
        rig.body.scale.setScalar(bodyScale);

        const wingBoost = (isActing && (activeActionId === 'turbo' || activeActionId === 'sparky' || activeActionId === 'pixel')) ? 2.1 : 1.0;
        rig.wings.forEach((w) => {
          w.mesh.rotation.y = w.baseRot + Math.sin(tG * w.speed * gearMul * wingBoost) * w.amp * (isSuperGear ? 1.5 : 1.0);
        });

        rig.arms.forEach((a) => {
          let rotX = -Math.sin(tG * 1.8) * 0.08;
          let rotZ = a.side * (isSuperGear ? 0.22 : 0.06);
          if (isActing) {
            if (activeActionId === 'sparky') {
              rotX = -actWave * 1.35;
              rotZ = a.side * (0.25 + actWave * 0.45);
            } else if (activeActionId === 'docbot') {
              rotX = a.side > 0 ? -actWave * 1.25 : -actWave * 0.25;
              rotZ = a.side * 0.14;
            } else if (activeActionId === 'gearbox') {
              rotX = -actWave * 2.15;
              rotZ = a.side * 0.12;
            } else if (activeActionId === 'melody') {
              rotX = -Math.sin(actProgress * Math.PI * 3 + (a.side > 0 ? 0 : 1.2)) * 0.85;
              rotZ = a.side * (0.18 + actWave * 0.42);
            } else if (activeActionId === 'flora') {
              rotX = -actWave * 0.95;
              rotZ = a.side * (0.15 + actWave * 0.65);
            } else if (activeActionId === 'turbo') {
              rotX = actWave * 0.55;
              rotZ = a.side * (0.12 + actWave * 0.22);
            } else {
              rotX = -Math.sin(actProgress * Math.PI * 2) * 0.72;
              rotZ = a.side * (0.16 + actWave * 0.28);
            }
          }
          a.mesh.rotation.x = rotX;
          a.mesh.rotation.z = rotZ;
        });

        tumpukReaksi(rig, urutan, tG);

        rig.spinners.forEach((s) => {
          const spMul = isActing ? 2.2 : 1.0;
          if (s.zSpin) s.mesh.rotation.z += dtG * s.dir * gearMul * spMul;
          else s.mesh.rotation.y += dtG * s.dir * gearMul * spMul;
        });
        rig.floaters.forEach((f) => {
          f.mesh.position.y = f.baseY + Math.sin(tG * f.speed) * f.amp;
        });
        rig.orbiters.forEach((o) => {
          const oMul = (isActing && activeActionId === 'pixel') ? 2.4 : 1.0;
          o.angle += dtG * o.speed * gearMul * oMul;
          const rBoost = (isActing && activeActionId === 'pixel') ? (1 + actWave * 0.45) : 1.0;
          o.mesh.position.x = Math.cos(o.angle) * o.radius * rBoost;
          o.mesh.position.z = Math.sin(o.angle) * o.radius * 0.78 * rBoost;
          o.mesh.position.y = o.baseY + Math.sin(tG * 2.5 + o.angle) * 0.12;
        });
        nyalakanLentera(rig, tG);
        rig.corePulseMeshes.forEach((c) => {
          const s = 1 + Math.sin(tG * 3.8 * gearMul) * (isActing ? 0.14 : 0.08);
          c.scale.setScalar(s);
        });
      });

      // v9.1.0: gerbang di antara kamera dan karakter disembunyikan (terlihat saat Lineup)
      doorNodes.forEach((dn) => {
        const g = dn.gate.position;
        dn.gate.visible = !(orb.dist > 10 && (g.x * camera.position.x + g.z * camera.position.z) > 6.5 * Math.hypot(camera.position.x, camera.position.z));
      });

      workplaceSpinners.forEach((s) => {
        if (s.zSpin === undefined) s.zSpin = s.mesh.geometry && s.mesh.geometry.type === 'TorusGeometry' && Math.abs(s.mesh.rotation.x - Math.PI / 2) < 0.02;
        if (s.zSpin) s.mesh.rotation.z += dt * s.dir;
        else s.mesh.rotation.y += dt * s.dir;
      });
      habitatTick(dt, t);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt * 1.15;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.vel.y -= dt * 3.8;
        p.mesh.material.opacity = Math.max(0, p.life);
        p.mesh.scale.setScalar(Math.max(0.01, p.life));
        if (p.life <= 0) {
          particleGroup.remove(p.mesh);
          disposeMaterialSafe(p.mesh.material);
          particles.splice(i, 1);
        }
      }
      if (customGLBMixer) customGLBMixer.update(dt);
      cosmicGroup.rotation.y += dt * 0.016;

      if (window.IH) IH.emit('frame', { dt, t, raw: rawDt });
      try { renderer.render(scene, camera); } catch (e) {}
      if (!firstFrameDone) { firstFrameDone = true; hideBootOverlay(); }
    }

    // Penjaga kualitas: turunkan resolusi bila fps rendah, naikkan lagi bila lancar
    function governQuality(rawDt) {
      try {
        if (window.IH && IH.testing) return;
        if (perfGrace > 0) { perfGrace -= rawDt; return; }
        if (rawDt > 0.5) return;
        perfAcc += rawDt; perfFrames++;
        if (perfAcc < 2.0) return;
        const fps = perfFrames / perfAcc;
        perfAcc = 0; perfFrames = 0;
        if (fps < 26 && qualityScale > 0.61) {
          qualityScale = Math.max(0.6, qualityScale - 0.15);
          perfGoodWindows = 0; perfGrace = 1.0;
          updateAdaptivePixelRatio();
          if (!perfNotified) { perfNotified = true; showToast('Mode hemat aktif'); }
        } else if (fps > 52 && qualityScale < 1) {
          perfGoodWindows++;
          if (perfGoodWindows >= 3) {
            qualityScale = Math.min(1, qualityScale + 0.1);
            perfGoodWindows = 0; perfGrace = 1.0;
            updateAdaptivePixelRatio();
          }
        } else {
          perfGoodWindows = 0;
        }
      } catch (e) {}
    }

    function hideBootOverlay() {
      try {
        const ov = document.getElementById('boot-overlay');
        if (!ov) return;
        ov.style.opacity = '0';
        ov.style.pointerEvents = 'none';
        setTimeout(() => { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 600);
      } catch (e) {}
    }

    function showBootError(msg) {
      try {
        const ov = document.getElementById('boot-overlay');
        if (!ov) { showToast(msg); return; }
        ov.style.opacity = '1'; ov.style.pointerEvents = 'auto';
        const sp = document.getElementById('boot-spinner'); if (sp) sp.style.display = 'none';
        const tx = document.getElementById('boot-text'); if (tx) tx.textContent = 'Panggung 3D belum bisa tampil';
        const sb = document.getElementById('boot-sub'); if (sb) sb.textContent = msg;
        const bt = document.getElementById('boot-retry');
        if (bt) { bt.style.display = 'inline-block'; bt.onclick = () => window.location.reload(); }
      } catch (e) {}
    }

    window.addEventListener('hashchange', () => {
      try {
        if (!/pintu-\d/.test(window.location.hash) || !renderer) return;
        isLineupMode = /lineup/.test(window.location.hash);
        readDeepLinkFromURL(); rebuildStage(); langsungKePosisi();
      } catch (e) {}
    });

    // Panggung baru dibangun saat pertama kali dibuka (halaman lain tetap jalan tanpa 3D)
    window.IHStartStage = function () {
      if (window.IHStartStage.done) return;
      window.IHStartStage.done = true;
      try {
        if (typeof THREE === 'undefined') {
          showBootError('Pustaka 3D (Three.js) gagal dimuat. Periksa koneksi internet lalu muat ulang.');
          return;
        }
        initScene();
        animate();
        if (window.IH) IH.emit('boot');
        // Jaring pengaman: bila frame pertama tak kunjung tampil
        setTimeout(() => {
          if (!firstFrameDone) showBootError('Perangkat atau browser tampaknya tidak mendukung WebGL. Coba browser lain atau muat ulang.');
        }, 12000);
      } catch (err) {
        showBootError('Kendala WebGL: ' + (err && err.message ? err.message : 'Muat ulang.'));
      }
    };

    // Dipakai halaman lain untuk membuka karakter tertentu
    window.IHShow = function (door, phase, variant) {
      isMasterTour = false; isEvolving = false; isLineupMode = false; isSilhouette = false;
      if (renderer) disposeCustomGLB();
      currentDoorIdx = door; currentPhaseIdx = phase; lineupHighlightIdx = phase; currentVariant = variant;
      if (renderer) rebuildStage();
    };
