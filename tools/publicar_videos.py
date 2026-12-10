"""Copia os vídeos prontos (videos/build/vNN/video.mp4) para media/videos/,
em 720p (mais leve para o iPad), gera uma capa .jpg e escreve
js/content/videos.js com a lista que o app mostra.

    python tools/publicar_videos.py

Para incluir um vídeo novo, acrescente-o em MAPA (vídeo → módulo).
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
BUILD = ROOT / "videos" / "build"
OUT = ROOT / "media" / "videos"
MAPA = {"v01": "m1", "v02": "m1", "v03": "m2", "v04": "m3", "v05": "m4", "v06": "m5", "v07": "m6",
        "v08": "m7", "v09": "m7", "v10": "m8", "v11": "m9", "v12": "m10", "v13": "m11", "v14": "m12",
        "v15": "m6", "v16": "m7", "v17": "m8", "v18": "m9", "v19": "m10", "v20": "m11", "v21": "m12"}

OUT.mkdir(parents=True, exist_ok=True)
lista = []
for v, mid in MAPA.items():
    src = BUILD / v / "video.mp4"
    if not src.exists():
        continue
    cfg = json.loads((BUILD / v / "cenas.json").read_text(encoding="utf-8"))
    mp4, jpg = OUT / f"{v}.mp4", OUT / f"{v}.jpg"
    if not mp4.exists() or mp4.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), "-vf", "scale=1280:720", "-c:v", "libx264", "-crf", "25",
                        "-preset", "slow", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(mp4)], check=True)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", "6", "-i", str(src), "-frames:v", "1", "-vf", "scale=640:360", "-q:v", "5", str(jpg)], check=True)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)],
                               capture_output=True, text=True).stdout.strip())
    lista.append({"id": v, "modulo": mid, "titulo": cfg["titulo"], "arquivo": f"media/videos/{v}.mp4",
                  "capa": f"media/videos/{v}.jpg", "duracao": f"{int(dur // 60)}min{int(dur % 60):02d}"})
    print(v, mid, cfg["titulo"], f"{mp4.stat().st_size / 1e6:.1f} MB")

js = ("// Arquivo gerado por tools/publicar_videos.py — não edite à mão.\n"
      f"export const VIDEOS = {json.dumps(lista, ensure_ascii=False, indent=1)};\n"
      "export const videosDo = (mid) => VIDEOS.filter(v => v.modulo === mid);\n")
(ROOT / "js" / "content" / "videos.js").write_text(js, encoding="utf-8")
print(len(lista), "vídeos publicados")
