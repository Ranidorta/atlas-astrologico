"""Gera os ícones PNG do app (sem dependências externas: escreve PNG puro).
Desenho: fundo azul-marinho, círculo zodiacal dourado com 12 divisões e
um ponto central. Rode: python tools/gerar_icones.py
"""
import math
import pathlib
import struct
import zlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAVY = (15, 28, 51)
GOLD = (201, 164, 92)
GOLD2 = (224, 195, 129)


def render(size):
    px = [[NAVY for _ in range(size)] for _ in range(size)]
    c = size / 2
    ss = 3  # supersampling para bordas suaves

    def cover(x, y):
        hits = {}
        for i in range(ss):
            for j in range(ss):
                sx, sy = x + (i + .5) / ss - c, y + (j + .5) / ss - c
                r = math.hypot(sx, sy) / size
                a = (math.degrees(math.atan2(sy, sx)) + 360) % 360
                col = None
                if .36 <= r <= .385 or .27 <= r <= .285:
                    col = GOLD
                elif .285 < r < .36 and (a % 30 < 0.9 * 360 / (2 * math.pi * r * size) * 1.6 or a % 30 > 30 - 0.9 * 360 / (2 * math.pi * r * size) * 1.6):
                    col = GOLD
                elif r < .055:
                    col = GOLD2
                elif .12 < r < .13 and (abs(sx) < size * .004 or abs(sy) < size * .004):
                    col = GOLD
                if col:
                    hits[col] = hits.get(col, 0) + 1
        return hits

    for y in range(size):
        for x in range(size):
            hits = cover(x, y)
            if hits:
                n = ss * ss
                col, k = max(hits.items(), key=lambda t: t[1])
                t = k / n
                px[y][x] = tuple(round(NAVY[i] * (1 - t) + col[i] * t) for i in range(3))
    return px


def write_png(path, px):
    h, w = len(px), len(px[0])
    raw = b"".join(b"\x00" + bytes(v for p in row for v in p) for row in px)
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    path.write_bytes(data)


(ROOT / "icons").mkdir(exist_ok=True)
for s in (180, 192, 512):
    write_png(ROOT / "icons" / f"icon-{s}.png", render(s))
    print("icon", s)
