"""Gera precache-manifest.js com a lista de arquivos do app e uma versão
baseada no conteúdo (hash). Rode sempre depois de alterar qualquer arquivo:

    python tools/gerar_cache.py
"""
import hashlib
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
INCLUDE = ["index.html", "offline.html", "manifest.webmanifest"]
DIRS = ["css", "js", "icons"]

files = list(INCLUDE)
for d in DIRS:
    files += sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / d).rglob("*") if p.is_file())

h = hashlib.sha256()
for f in files:
    h.update(f.encode())
    h.update((ROOT / f).read_bytes())
version = h.hexdigest()[:12]

out = ("// Arquivo gerado por tools/gerar_cache.py — não edite à mão.\n"
       f"self.ATLAS_VERSION = '{version}';\n"
       f"self.ATLAS_FILES = {json.dumps(['./'] + files, indent=1)};\n")
(ROOT / "precache-manifest.js").write_text(out, encoding="utf-8")
print(f"versão {version} · {len(files)} arquivos")
