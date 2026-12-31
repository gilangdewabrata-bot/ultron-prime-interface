"""Remix Episode 1: memotong lagu asli, efek, dan dialog menjadi satu jalur suara 45,7 detik.
Pakai: python alat/remix_ep1.py EFEK.f32 FOLDER_SUARA KELUARAN.wav   (perlu numpy, scipy, ffmpeg)
EFEK.f32: stereo float 48 kHz dari aplikasi. FOLDER_SUARA boleh kosong; dialog lalu dilewati."""
import os, re, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR, DUR = 48000, 45.7
N = int(SR * DUR)
LAGU = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio', 'full')

# lagu, detik film mulai, selesai, detik di lagu yang jatuh di "mulai", volume dB, masuk, keluar
POTONGAN = [
    ('where_the_clockwork_rests', 0.0, 3.9, 1.0, 3, 0.05, 0.25),     # sedih
    ('crown_of_steam', 3.8, 12.0, 43.10, -2, 0.08, 2.6),             # kejar, hening, bersin (0:48 jatuh di 8,85)
    ('where_the_clockwork_rests', 11.0, 23.0, 12.0, 3, 1.2, 0.03),   # bingung
    ('the_quietest_part_of_us', 23.0, 26.2, 62.02, -1, 0.01, 0.3),    # ketemu: pindah ke C mayor
    ('crown_of_steam', 26.0, 32.1, 3.0, 0, 0.03, 0.15),              # lucu
    ('crown_of_steam', 32.0, 38.1, 67.05, -2, 0.08, 0.5),             # cas tenaga, hening, CLING
    ('the_quietest_part_of_us', 38.0, 45.7, 145.11, -3, 0.01, 0.5),   # hangat, mereda di detik 43
]
# potongan yang diputar terbalik sebagai ancang-ancang: lagu, detik di lagu, panjang, berakhir di detik film, dB
TERBALIK = [('crown_of_steam', 48.13, 0.9, 8.80, -11), ('the_quietest_part_of_us', 62.02, 2.2, 22.98, -8),
            ('crown_of_steam', 72.13, 1.6, 37.05, -9)]
# file, mulai, batas selesai, naik nada (semitone), dB, sifat gema
DIALOG = [
    ('S00', 1.0, 3.8, 3, 0, 'biasa'), ('T00', 4.0, 6.0, 5, 0, 'biasa'), ('S01', 6.2, 7.5, 3, 0, 'biasa'),
    ('S02', 7.5, 8.8, 3, -1, 'biasa'), ('S03', 8.85, 9.8, 3, 1, 'besar'), ('S04', 10.0, 12.0, 3, 0, 'bingung'),
    ('S05', 13.0, 16.8, 3, 0, 'bingung'), ('S06', 17.0, 20.0, 3, 0, 'biasa'), ('S07', 23.2, 25.8, 3, 0, 'yakin'),
    ('S08', 26.1, 28.2, 3, 0, 'bingung'), ('S09', 28.3, 31.5, 3, 0, 'biasa'), ('S10', 32.2, 33.8, 3, 0, 'biasa'),
    ('S11', 34.0, 35.8, 3, 0, 'biasa'), ('S12', None, 37.8, 3, 1, 'besar'), ('S13', 38.0, 40.1, 3, 0, 'yakin'),
    ('T01', 40.1, 40.8, 5, 0, 'biasa'), ('N00', 40.8, 44.2, 0, 0, 'biasa'), ('N01', 44.2, 45.2, 0, 0, 'biasa'),
]
db = lambda x: 10 ** (x / 20)


def baca(path, af='anull'):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-af', af, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<f4').reshape(-1, 2).copy()


def filt(x, jenis, f):
    return sosfilt(butter(2, f, jenis, fs=SR, output='sos'), x, axis=0)


def taruh(ke, x, t):
    i = int(round(t * SR)); n = min(len(x), N - i)
    ke[i:i + n] += x[:n]


def musik():
    m, lagu = np.zeros((N, 2)), {}
    ambil = lambda n: lagu.setdefault(n, baca(os.path.join(LAGU, n + '.mp3')))
    for n, a, b, s, g, masuk, keluar in POTONGAN:
        x = ambil(n)[int(s * SR):int((s + b - a) * SR)] * db(g)
        t = np.arange(len(x)) / SR
        taruh(m, x * (np.clip(t / masuk, 0, 1) * np.clip((b - a - t) / keluar, 0, 1))[:, None] ** 0.5, a)
    for n, s, p, akhir, g in TERBALIK:
        x = ambil(n)[int(s * SR):int((s + p) * SR)][::-1] * db(g)
        taruh(m, x * np.linspace(0, 1, len(x))[:, None] ** 2, akhir - p)
    return m


def rapatkan(x, muat):
    """Pendekkan jeda di dalam kalimat (paling pendek 0,09 detik) sampai kalimatnya muat."""
    e = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(960) / 960, 'same')); sunyi = e < e.max() * 0.10
    tepi = np.flatnonzero(np.diff(np.r_[0, sunyi.astype(int), 0])).reshape(-1, 2)
    buang = max(0, len(x) - int(muat * SR)); jeda = [(a, b) for a, b in tepi if b - a > 0.09 * SR and a > 0 and b < len(x)]
    ada = sum(b - a - int(0.09 * SR) for a, b in jeda)
    if not buang or not ada:
        return x
    k, hasil, awal = min(1, buang / ada), [], 0
    for a, b in jeda:
        c = int((b - a - int(0.09 * SR)) * k); t = (a + b) // 2
        hasil.append(x[awal:t - c // 2]); awal = t - c // 2 + c
    return np.concatenate(hasil + [x[awal:]])


def rapikan(path, nada, muat):
    x = baca(path)
    e = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(480) / 480, 'same'))
    k = np.flatnonzero(e > e.max() * 0.03)
    a, b = k[0] / SR - 0.01, k[-1] / SR + 0.05
    x = rapatkan(x[int(max(0, a) * SR):int(b * SR)], muat)
    cepat = min(1.35, max(1.0, len(x) / SR / muat))
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af',
                          f'rubberband=pitch={2 ** (nada / 12)}:tempo={cepat}', '-f', 'f32le', '-'], input=x.astype('<f4').tobytes(), capture_output=True, check=True).stdout
    x = np.frombuffer(raw, '<f4').reshape(-1, 2).copy()
    return x * (0.12 / (np.sqrt((x ** 2).mean()) + 1e-9)), cepat


def dialog(folder):
    kering, basah, lapor = np.zeros((N, 2)), np.zeros((N, 2)), []
    for n, a, b, nada, g, sifat in DIALOG:
        p = os.path.join(folder, n + '.mp3')
        if not os.path.exists(p):
            continue
        x, cepat = rapikan(p, nada, b - (a if a is not None else 35.9))
        if a is None:      # "CLING" di akhir baris harus jatuh di 37,1: cari serangan terkuat setelah jeda
            e = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(1200) / 1200, 'same'))[::480]
            s = np.arange(len(e)); mid = s[int(len(e) * .25):int(len(e) * .75)]
            k = mid[e[mid].argmin()]; k += int(np.argmax(e[k:] > e.max() * 0.35))
            a = 37.1 - k / 100
        x = filt(x * db(g), 'highpass', 110)
        sisa = int((b + 0.03 - a) * SR)         # jangan menabrak baris berikutnya
        if len(x) > sisa:
            x = x[:sisa]; x[-2400:] *= np.linspace(1, 0, 2400)[:, None]
        taruh(kering, x, a)
        if sifat == 'bingung':                  # gema terlambat dan sedikit sumbang
            for d, v in ((0.19, 0.30), (0.41, 0.17)):
                taruh(basah, x[:, ::-1] * v, a + d)
        elif sifat == 'yakin':                  # lapisan menempel rapat
            for d, v in ((0.013, 0.35), (0.021, 0.30)):
                taruh(basah, x * v * ([1, .3] if d < .02 else [.3, 1]), a + d)
        elif sifat == 'besar':
            for d, v in ((0.12, 0.35), (0.24, 0.2), (0.36, 0.1)):
                taruh(basah, x * v, a + d)
        lapor.append((n, round(a, 2), round(a + len(x) / SR, 2), b, round(cepat, 2)))
    return kering + basah, kering, lapor


def ruang(x, kirim=0.10):
    r = np.random.default_rng(7); n = int(SR * 1.1); t = np.arange(n) / SR
    ir = r.standard_normal((n, 2)) * np.exp(-t * 6.5)[:, None]; ir = filt(filt(ir, 'lowpass', 5000), 'highpass', 250)
    ir /= np.sqrt((ir ** 2).sum(0))
    return x + kirim * np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in (0, 1)], 1)


def main(efek, folder, keluar):
    m = musik()
    fx = np.fromfile(efek, '<f4').reshape(-1, 2)[:N]; fx = np.pad(fx, ((0, N - len(fx)), (0, 0)))
    v, kering, lapor = dialog(folder)
    for r in lapor:
        print(*r, 'LEWAT' if r[2] > r[3] + 0.15 else '')
    e = np.sqrt(np.convolve((kering ** 2).mean(1), np.ones(9600) / 9600, 'same'))
    buka = np.clip(e / 0.03, 0, 1); buka = np.convolve(buka, np.hanning(7200) / np.hanning(7200).sum(), 'same')[:, None]
    mix = m * (1 - buka * (1 - db(-9))) * db(-4) + fx * (1 - buka * (1 - db(-5))) * db(-3) + ruang(v)
    sf = keluar + '.f32'
    mix.astype('<f4').tofile(sf)
    masuk = ['ffmpeg', '-hide_banner', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', sf, '-af']
    ukur = subprocess.run(masuk + ['ebur128', '-f', 'null', '-'], capture_output=True, text=True, check=True).stderr
    keras = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', ukur)[-1])
    # volume tetap (bukan loudnorm) supaya beda hening dan hantaman tidak diratakan
    subprocess.run(masuk + [f'volume={-16 - keras}dB,alimiter=limit=0.79:attack=3:release=80:level=0:latency=1,afade=t=out:st=45.3:d=0.4',
                            '-ar', str(SR), '-c:a', 'pcm_s16le', keluar], capture_output=True, check=True)
    os.remove(sf)


if __name__ == '__main__':
    main(*sys.argv[1:4])
