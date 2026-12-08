# Arquitetura técnica

## Decisão tecnológica
O pedido original preferia React + TypeScript + Vite. O computador de
desenvolvimento não tinha Node.js instalado, então o Atlas foi construído com
**JavaScript moderno (módulos ES) sem etapa de compilação**. Vantagens para
este projeto: nenhum `npm install`, nenhuma dependência externa, qualquer
editor de texto serve para alterar conteúdo, e o que está na pasta é
exatamente o que roda no iPad. A estrutura (dados separados da interface,
componentes reutilizáveis) permite migrar para React/TS no futuro, se desejado.

## Estrutura de pastas
```
index.html              casca do app (barra superior, navegação inferior)
offline.html            página de reserva sem conexão
manifest.webmanifest    manifesto PWA (nome, ícones, cores)
sw.js                   service worker (pré-cache + cache-first)
precache-manifest.js    lista de arquivos + versão (GERADO)
css/app.css             identidade visual, temas claro/escuro, quiz
css/print.css           layout de impressão (apostila A4)
icons/                  ícones PNG (gerados por tools/gerar_icones.py)
js/app.js               inicialização e rotas (#/…)
js/core/store.js        progresso: IndexedDB + localStorage, XP, revisões
js/core/util.js         utilidades de interface
js/data/astro.js        DADOS ASTROLÓGICOS: signos, planetas, aspectos, casas,
                        dignidades, termos, faces, triplicidades, configurações
js/data/glossary.js     glossário
js/data/library.js      referências bibliográficas
js/diagrams/svg.js      componentes SVG (círculo zodiacal, aspectos, elementos…)
js/diagrams/labs.js     laboratórios interativos e cálculos (casas, dispositores)
js/content/mNN.js       os 12 módulos (aulas e exercícios)
js/exercises/generators.js  geradores de exercícios a partir dos dados
js/views/pages.js       telas
js/views/quiz.js        motor de exercícios gamificado
tools/                  scripts de manutenção (Python, sem dependências)
docs/                   documentação
```

## Convenções astrológicas adotadas
- Zodíaco tropical; longitudes 0–360° normalizadas; distância angular pelo
  menor arco.
- Dignidades e regências tradicionais (Ptolomeu/Lilly); planetas modernos
  marcados como tal. Termos egípcios; faces caldaicas; triplicidades de Doroteu.
- Pontuação de dignidades de Lilly.
- Orbes padrão modernos (configuráveis no laboratório).
- Casas: AC e MC pelas fórmulas esféricas com ε = 23,4367°; Placidus por
  iteração dos semi-arcos; Signos Inteiros, Iguais e Porfírio exatos.
  Regiomontanus e Koch são explicados, não calculados.
- O Atlas **não calcula posições planetárias**. O analisador recebe posições
  digitadas a partir de um programa confiável. Um módulo de efemérides exigiria
  uma biblioteca astronômica documentada (por exemplo, Swiss Ephemeris).

## Funcionamento offline
`sw.js` pré-carrega todos os arquivos listados em `precache-manifest.js` na
instalação e responde do cache primeiro. A versão é um hash do conteúdo:
qualquer alteração gera um novo cache e o antigo é apagado. Testado em
navegador Chromium com o servidor desligado.

## Rotas
`#/` início · `#/m/m1` módulo · `#/a/m1/l2` aula · `#/quiz/m1/l2` exercício ·
`#/prova/m1` avaliação · `#/treino/m1` treino · `#/imprimir/m1` apostila ·
`#/pratica` · `#/revisao` · `#/laboratorios` · `#/lab/<id>` · `#/glossario` ·
`#/biblioteca` · `#/aprendizado` · `#/instalar`
