"""Sitúa grabaciones sueltas (una por frase) dentro de un audio largo, por correlación normalizada.

Preparación, con todo a 4 kHz, mono y PCM de 16 bits:
  ffmpeg -i curso.mp3 -map 0:a -ac 1 -ar 4000 -f s16le full.raw
  ffmpeg -i frase.mp3 -map 0:a -ac 1 -ar 4000 -f s16le ref/L001_S01.mp3.raw
  list.txt: una línea por frase y en orden, «L001 S01.mp3»
Salida, al.json: [lección, frase, inicio, fin, correlación]. Revisar a mano lo que baje de 0,6.
"""
import json
import numpy as np
SR = 4000
x = np.fromfile('full.raw', '<i2').astype(np.float32)
cs = np.concatenate([[0], np.cumsum(x.astype(np.float64) ** 2)])


def buscar(c, a, b):
    a = max(0, int(a)); b = min(len(x), int(b))
    s = x[a:b]; n = 1 << (len(s) + len(c) - 1).bit_length()
    r = np.fft.irfft(np.fft.rfft(s, n) * np.conj(np.fft.rfft(c, n)), n)[:len(s) - len(c) + 1]
    e = np.sqrt(np.maximum(cs[a + len(c):b + 1] - cs[a:b - len(c) + 1], 1e3) * float((c.astype(np.float64) ** 2).sum()))
    q = r[:len(e)] / e; i = int(q.argmax())
    return a + i, float(q[i])


salida = []; pos = 0
for linea in open('list.txt'):
    l, f = linea.split(' ', 1); f = f.strip()
    c = np.fromfile(f'ref/{l}_{f}.raw', '<i2').astype(np.float32)
    k = np.where(np.abs(c) > 250)[0]
    if len(k) == 0:
        salida.append([l, f, None, None, 0]); continue
    c = c[k[0]:k[-1] + 1]
    p, q = buscar(c, pos - 3 * SR, pos + 60 * SR)
    if q < .6:  # ventana ancha solo si la cercana falla
        p2, q2 = buscar(c, pos - 60 * SR, pos + 900 * SR)
        if q2 > q: p, q = p2, q2
    salida.append([l, f[:-4], round(p / SR, 3), round((p + len(c)) / SR, 3), round(q, 3)])
    if q >= .6: pos = p + len(c)
json.dump(salida, open('al.json', 'w'))
