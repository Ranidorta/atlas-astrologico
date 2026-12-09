"""Gera a narração de cada cena com edge-tts (grátis) e os tempos de cada palavra.

Uso:  python gen_falas.py v01
Saída: v01/audio/<cena>.mp3  e  v01/tempos.json
"""
import asyncio, json, sys, subprocess, pathlib

PASTA = pathlib.Path(__file__).parent / sys.argv[1]
CFG = json.loads((PASTA / 'cenas.json').read_text(encoding='utf-8'))


async def falar(texto, voz, rate, destino):
    import edge_tts
    com = edge_tts.Communicate(texto, voz, rate=rate, boundary='WordBoundary')
    palavras, audio = [], bytearray()
    async for parte in com.stream():
        if parte['type'] == 'audio':
            audio += parte['data']
        elif parte['type'] == 'WordBoundary':
            palavras.append({'w': parte['text'], 't': parte['offset'] / 1e7, 'd': parte['duration'] / 1e7})
    destino.write_bytes(bytes(audio))
    return palavras


def duracao(mp3):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp3)], capture_output=True, text=True)
    return float(out.stdout.strip())


async def main():
    (PASTA / 'audio').mkdir(exist_ok=True)
    tempos = []
    for c in CFG['cenas']:
        mp3 = PASTA / 'audio' / f"{c['id']}.mp3"
        palavras = await falar(c['fala'], CFG['voz'], CFG.get('velocidade', '+0%'), mp3)
        tempos.append({'id': c['id'], 'dur': duracao(mp3), 'palavras': palavras})
        print(c['id'], round(tempos[-1]['dur'], 2), 's', len(palavras), 'palavras')
    (PASTA / 'tempos.json').write_text(json.dumps(tempos, ensure_ascii=False, indent=1), encoding='utf-8')

asyncio.run(main())
