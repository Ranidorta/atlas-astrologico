# Como colocar o Atlas Astrológico no iPad

O Atlas é um site que funciona como aplicativo (PWA). Para o iPad poder
instalá-lo e usá-lo offline, ele precisa estar publicado **uma vez** em um
endereço **https**. Há serviços gratuitos para isso, sem comprar domínio e
sem mensalidade.

> Por que não basta copiar a pasta para o iPad? O Safari não executa este
> tipo de aplicativo a partir de arquivos locais, e o modo offline só funciona
> em endereços https.

## Opção A — GitHub Pages (gratuito e estável)

1. Crie uma conta gratuita em github.com.
2. Clique em **New repository**, dê o nome `atlas-astrologico`, marque
   **Public** e crie.
3. Na página do repositório: **Add file → Upload files**. Arraste **todo o
   conteúdo** da pasta `atlas-astrologico` (index.html, sw.js, as pastas css, js,
   icons…) e clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)`
   e salve.
5. Em 1–2 minutos o endereço aparece no topo da página, no formato
   `https://SEU-USUARIO.github.io/atlas-astrologico/`.

## Opção B — Netlify (arrastar e soltar)

1. Crie uma conta gratuita em netlify.com.
2. Em **Sites → Add new site → Deploy manually**, arraste a pasta
   `atlas-astrologico` inteira.
3. O Netlify gera um endereço `https://algum-nome.netlify.app` (pode ser
   renomeado em *Site settings*).

## Instalar no iPad

1. Abra o endereço no **Safari** do iPad (com internet).
2. Toque em **Compartilhar** (quadrado com seta para cima).
3. Toque em **Adicionar à Tela de Início** → **Adicionar**.
4. Abra o Atlas **pelo ícone novo**, ainda com internet, e espere alguns
   segundos. Em **Início → Instalar e usar offline** aparece
   "Modo offline ativo · N arquivos guardados no aparelho".
5. Teste: ative o **Modo Avião** e abra o Atlas pelo ícone. Ele deve abrir
   normalmente.

## Cuidados importantes

- Estude sempre pelo **ícone da tela inicial**. O Safari e o app instalado
  guardam o progresso separadamente.
- Faça backup de vez em quando (veja `BACKUP.md`).
- O mesmo endereço funciona no iPhone e no computador.
