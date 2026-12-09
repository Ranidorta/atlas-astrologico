"""Renderiza o vídeo de uma aula: quadros (Edge via Playwright) + narração + efeitos + trilha.

Requer o servidor local da pasta atlas-astrologico em http://localhost:8765.
Uso:
  python render.py v01 --previa 5,20,40     # salva quadros PNG nesses segundos para conferir
  python render.py v01                       # gera v01/video.mp4
"""
import argparse, json, pathlib, subprocess, sys, time
import numpy as np

AQUI = pathlib.Path(__file__).parent
SR = 48000
FPS = 24


def pagina(pw, v):
    nav = pw.chromium.launch(channel='msedge', headless=True)
    pg = nav.new_page(viewport={'width': 1920, 'height': 1080}, device_scale_factor=1)
    pg.goto(f'http://localhost:8765/videos/build/cena.html?v={v}')
    pg.wait_for_function('window.PRONTO === true', timeout=30000)
    return nav, pg


# ------------------------------------------------------------------ áudio
def decodifica(mp3):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(mp3), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def env(n, a=0.005, d=0.3):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)


def som(nome):
    rng = np.random.default_rng(3)
    if nome == 'plin':
        n = int(.7 * SR); t = np.arange(n) / SR
        return (np.sin(2 * np.pi * 1318.5 * t) + .5 * np.sin(2 * np.pi * 1975.5 * t) + .25 * np.sin(2 * np.pi * 2637 * t)) * env(n, .002, .22) * .22
    if nome == 'pop':
        n = int(.12 * SR); t = np.arange(n) / SR
        f = 700 * np.exp(-t * 25) + 180
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .04) * .35
    if nome == 'whoosh':
        n = int(.55 * SR); t = np.arange(n) / SR
        ruido = rng.standard_normal(n)
        k = np.ones(40) / 40; ruido = np.convolve(ruido, k, mode='same')
        forma = np.sin(np.pi * t / t[-1]) ** 2
        return ruido * forma * .55
    if nome == 'clique':
        n = int(.09 * SR)
        return rng.standard_normal(n) * env(n, .0005, .012) * .5 + np.r_[np.zeros(int(.04 * SR)), rng.standard_normal(n - int(.04 * SR)) * env(n - int(.04 * SR), .0005, .01) * .35]
    raise ValueError(nome)


def trilha(total):
    """Trilha original e suave: acordes lentos (Dó–Lá menor–Fá–Sol) com fade."""
    n = int(total * SR); t = np.arange(n) / SR
    acordes = [[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]]
    dur = 4.0; out = np.zeros(n)
    for i in range(int(total / dur) + 1):
        a = acordes[i % 4]; s = int(i * dur * SR); e = min(n, int((i + 1) * dur * SR + .8 * SR))
        if s >= n: break
        tt = t[s:e] - t[s]
        forma = np.minimum(1, tt / 1.2) * np.minimum(1, np.maximum(0, (dur + .8 - tt) / 1.2))
        for f in a:
            out[s:e] += (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2 * tt)) * forma
    out *= .018
    out *= np.minimum(1, t / 2) * np.minimum(1, (total - t) / 2.5)
    return out


def mistura(v, info):
    cfg = json.loads((AQUI / v / 'cenas.json').read_text(encoding='utf-8'))
    total = info['total']; n = int(total * SR) + SR
    voz = np.zeros(n); fx = np.zeros(n)
    for c, meta in zip(cfg['cenas'], info['cenas']):
        a = decodifica(AQUI / v / 'audio' / f"{c['id']}.mp3"); s = int(meta['start'] * SR)
        voz[s:s + len(a)] += a[:n - s]
    for t0, nome in info['eventos']:
        a = som(nome); s = max(0, int(t0 * SR))
        fx[s:s + len(a)] += a[:n - s]
    mus = trilha(n / SR)[:n]; mus = np.pad(mus, (0, n - len(mus)))
    falando = np.convolve(np.abs(voz), np.ones(SR // 4) / (SR // 4), mode='same') > .01
    mus = mus * np.where(falando, .55, 1.0)  # abaixa a trilha quando a Professora fala
    mix = voz * 1.0 + fx * .8 + mus
    mix = mix / max(1.0, np.max(np.abs(mix)) / .95)
    wav = AQUI / v / 'mix.wav'
    pcm = (np.clip(mix, -1, 1) * 32767).astype('<i2')
    import wave
    with wave.open(str(wav), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    return wav


# ------------------------------------------------------------------ principal
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('v'); ap.add_argument('--previa', default=''); a = ap.parse_args()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        nav, pg = pagina(pw, a.v)
        info = pg.evaluate('window.INFO')
        print('duração', round(info['total'], 1), 's ·', len(info['eventos']), 'efeitos')
        if a.previa:
            for s in a.previa.split(','):
                pg.evaluate(f'render({float(s)})'); pg.screenshot(path=str(AQUI / a.v / f'previa_{s}.png'))
            nav.close(); return
        wav = mistura(a.v, info)
        saida = AQUI / a.v / 'video.mp4'
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', str(wav),
                               '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', str(saida)], stdin=subprocess.PIPE)
        quadros = int(info['total'] * FPS); t0 = time.time()
        for i in range(quadros):
            pg.evaluate(f'render({i / FPS})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
            if i % 240 == 0: print(f'quadro {i}/{quadros} · {time.time() - t0:.0f}s', flush=True)
        ff.stdin.close(); ff.wait(); nav.close()
        print('pronto:', saida)


main()
