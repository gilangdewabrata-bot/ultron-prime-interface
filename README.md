# ultron-prime-interface
Dashboard antarmuka untuk sistem ULTRON-PRIME.

## Dashboard
`dashboard.html` menampilkan pintasan 12 pintu, uji HP, antrean lima fase, dan aset. Perubahan status tersimpan di browser masing-masing.

## Penjelajah 64 karakter
`karakter.html` menyaring 64 karakter menurut generasi, gender, dan konektor. Tautan langsung: `karakter.html#IH-SPK-G3-M`.

## Pemeriksa aset 3D
`pemeriksa.html` memeriksa pasangan `.glb` dan `.sidecar.json` langsung di browser, lalu mengunduh `manifest_sync.json`. Berkas tidak dikirim ke server.

## Simulator 3D Infinite Hub
`index.html` adalah simulator v9.0.4: v9.0.3 ditambah perbaikan bug, tanpa perubahan model, palet, atau teks kanon.

Situs: https://gilangdewabrata-bot.github.io/ultron-prime-interface/

Atau buka `index.html` langsung di browser. Koneksi internet diperlukan karena Three.js, Tone.js, dan Tailwind dimuat dari CDN.

Tautan langsung: `?pintu=1..12&fase=1..4&opsi=A|B`, tambahkan `&lineup=1` untuk Lineup di Pintu 1–8.

### Perbaikan v9.0.4
- Lineup tidak lagi terpotong di layar HP portrait, juga saat kamera Close-Up.
- Mengetuk karakter duet saat Lineup ON kini menjalankan aksi, bukan mematikan Lineup.
- Pintu 12 selalu tercatat sebagai Fase 4 di tombol, kartu lore, tautan, dan nama PNG; Close-Up mengarah ke wajah.
- Ketukan ganda pada Rekam tidak lagi memotong klip.
- Panggung dipulihkan bila ekspor PNG gagal.
- Pemuat .GLB cadangan bisa dicoba ulang; berkas .GLB kosong tidak menghapus model yang sedang tampil.
- Tombol 1–4 dan L keluar dari model .GLB, sama seperti tombol di layar.
- Musik tidak menampilkan ON bila pustaka audio gagal dimuat.
- Gestur sentuh yang dibatalkan sistem tidak lagi mengunci kontrol kamera.

Belum diuji di HP asli: kelancaran GPU, suara, dan cubit-zoom.
