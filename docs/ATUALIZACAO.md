# Como atualizar o Atlas

1. Altere os arquivos (conteúdo em `js/content/`, dados em `js/data/`).
2. No computador, dentro da pasta `atlas-astrologico`, rode:

   ```
   python tools/gerar_cache.py
   ```

   Isso atualiza `precache-manifest.js` com a lista de arquivos e uma nova
   versão. **Sem este passo, o iPad continua usando a versão antiga.**
3. Envie os arquivos alterados (e o `precache-manifest.js`) para o mesmo
   serviço de hospedagem (GitHub Pages ou Netlify).
4. No iPad, abra o Atlas com internet. Aparece o aviso
   "Nova versão do Atlas disponível". Feche o app (deslize para cima na
   troca de apps) e abra de novo.

O progresso dos estudos **não é apagado** em atualizações.

## Testar no computador antes de publicar

```
python -m http.server 8765
```

e abra `http://localhost:8765` no navegador.
