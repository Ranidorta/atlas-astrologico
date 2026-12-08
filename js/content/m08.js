import { aspectGeometry, signPolygon, zodiacWheel } from '../diagrams/svg.js';
import { ASPECTS, P } from '../data/astro.js';
import { table } from '../core/util.js';

const TXT = {
  conjuncao: { rel: 'Mesmo signo (0 signos de distância): mesmo elemento, modalidade e polaridade.', mod: 'Mesma modalidade.', ex: 'Sol a 10° de Leão e Mercúrio a 16° de Leão: 6° de distância → conjunção com orbe de 6°.',
    modern: 'Fusão das funções envolvidas: os planetas agem juntos, de forma pouco diferenciada. O resultado depende fortemente da natureza dos planetas.' },
  semissextil: { rel: 'Signos adjacentes (1 signo): elementos diferentes, polaridades opostas — aversão tradicional.', mod: 'Modalidades diferentes e consecutivas (ex.: cardinal → fixo).', ex: 'Lua a 5° de Touro e Vênus a 4° de Gêmeos: 29° → semissextil com orbe de 1°.',
    modern: 'Ajuste sutil entre funções vizinhas, sem afinidade natural; leve tensão ou crescimento gradual.' },
  semiquadratura: { rel: 'Não corresponde a uma contagem inteira de signos (1,5 signo): só existe por grau.', mod: 'Sem relação fixa de modalidade.', ex: 'Marte a 0° de Câncer e Saturno a 15° de Leão: 45° → semiquadratura exata.',
    modern: 'Fricção, irritação, atrito de baixa intensidade; uma "meia quadratura".' },
  sextil: { rel: '2 signos: mesma polaridade, elementos compatíveis (fogo–ar ou terra–água).', mod: 'Modalidades diferentes.', ex: 'Vênus a 12° de Touro e Júpiter a 15° de Câncer: 63° → sextil com orbe de 3°.',
    modern: 'Oportunidade, cooperação, facilidade que exige alguma iniciativa para se manifestar.' },
  quadratura: { rel: '3 signos: mesma modalidade, polaridades opostas, elementos incompatíveis.', mod: 'Mesma modalidade (cruz cardinal, fixa ou mutável).', ex: 'Sol a 8° de Áries e Saturno a 12° de Câncer: 94° → quadratura com orbe de 4°.',
    modern: 'Tensão, conflito, desafio que exige ação; motor de esforço e realização.' },
  trigono: { rel: '4 signos: mesmo elemento e mesma polaridade.', mod: 'Modalidades diferentes (um de cada).', ex: 'Lua a 20° de Câncer e Netuno a 23° de Peixes: 117° → trígono com orbe de 3°.',
    modern: 'Fluxo, afinidade, talento natural, facilidade; pode gerar acomodação.' },
  sesquiquadratura: { rel: 'Não corresponde a uma contagem inteira de signos (4,5 signos).', mod: 'Sem relação fixa de modalidade.', ex: 'Sol a 0° de Áries e Marte a 15° de Leão: 135° → sesquiquadratura exata.',
    modern: 'Tensão e agitação semelhantes à quadratura, em tom menor.' },
  quincuncio: { rel: '5 signos: elementos, modalidades e polaridades sem afinidade — aversão tradicional.', mod: 'Modalidades diferentes.', ex: 'Mercúrio a 10° de Gêmeos e Saturno a 8° de Capricórnio: 148° → quincúncio com orbe de 2°.',
    modern: 'Ajuste constante entre funções que "não se entendem"; necessidade de adaptação e reorganização.' },
  oposicao: { rel: '6 signos: mesma modalidade e polaridade, elementos complementares.', mod: 'Mesma modalidade.', ex: 'Lua a 3° de Libra e Sol a 1° de Áries: 178° → oposição com orbe de 2°.',
    modern: 'Polarização, espelhamento, consciência pelo contraste; projeção no outro; busca de equilíbrio.' },
};

const FEM = new Set(['conjuncao', 'semiquadratura', 'quadratura', 'sesquiquadratura', 'oposicao']);
function aspectLesson(a, i) {
  const t = TXT[a.id]; const o = FEM.has(a.id) ? 'a' : 'o';
  return {
    id: 'l' + (i + 2), title: `${a.glyph} ${a.name} (${a.angle}°)`,
    learn: [`Definição e geometria d${o} ${a.name.toLowerCase()}.`, 'Orbe, classificação e relação entre signos.', 'Natureza tradicional e interpretação moderna.'],
    def: `<b>${a.name}</b> é o aspecto formado quando dois planetas estão separados por <b>${a.angle}°</b> de longitude eclíptica (pelo menor arco), dentro de um orbe tolerado. Corresponde à divisão do círculo por ${a.harmonic}${a.angle === 0 ? ' (o próprio ponto)' : ` (360° ÷ ${a.harmonic} = ${360 / a.harmonic}°${a.angle !== 360 / a.harmonic ? `; ${a.angle}° = ${a.angle / (360 / a.harmonic)} × ${360 / a.harmonic}°` : ''})`}.`,
    body: `<div class="fiche">
      <div><small>Ângulo geométrico</small><b>${a.angle}°</b></div>
      <div><small>Distância angular aceita</small><b>${Math.max(0, a.angle - a.orb)}° a ${Math.min(180, a.angle + a.orb)}°</b> (orbe ${a.orb}°)</div>
      <div><small>Classificação</small><b>${a.major ? 'Maior' : 'Menor'}</b>${a.ptolemaic ? ' · ptolomaico' : ' · não ptolomaico'}</div>
      <div><small>Harmônico</small><b>${a.harmonic}</b></div>
      <div><small>Relação entre signos</small>${t.rel}</div>
      <div><small>Relação entre modalidades</small>${t.mod}</div>
      <div><small>Natureza tradicional</small>${a.nature}</div></div>
      <p class="note"><b>Tradição.</b> ${a.trad}</p>
      <h3>Aplicativo e separativo</h3><p>${o.toUpperCase()} ${a.name.toLowerCase()} é <b>aplicativo</b> quando o planeta mais rápido se aproxima do ângulo exato de ${a.angle}°; <b>separativo</b> quando já passou do exato e se afasta. A tradição considera o aplicativo mais forte, por indicar algo que ainda vai se completar.</p>`,
    visual: [{ title: `Geometria d${o} ${a.name.toLowerCase()}`, svg: () => aspectGeometry(a.angle, 15, `${a.name}: ${a.angle}°`), caption: `Os pontos A e B estão separados por ${a.angle}° no círculo de 360°. A distância angular é sempre medida pelo menor arco (0° a 180°).` },
      ...(a.signs ? [{ title: 'Figura formada no zodíaco', svg: () => a.signs === 6 ? signPolygon(6, 0) : a.signs === 0 ? zodiacWheel({ highlight: ['aries'], ticks: false }) : signPolygon(a.signs, 0), caption: a.signs === 0 ? 'Conjunção: os dois planetas no mesmo signo.' : `Saltando de ${a.signs} em ${a.signs} signos a partir de Áries.${[1, 5].includes(a.signs) ? ' (signos em aversão na tradição)' : ''}` }] : [])],
    example: t.ex,
    compare: a.id === 'quadratura' ? '<p><b>Quadratura × oposição:</b> ambas ligam signos da mesma modalidade, mas a oposição liga a mesma polaridade (complementaridade) e a quadratura, polaridades opostas (incompatibilidade). A quadratura é tradicionalmente considerada mais "dura".</p>'
      : a.id === 'trigono' ? '<p><b>Trígono × sextil:</b> ambos harmônicos; o trígono une o mesmo elemento (afinidade total), o sextil une elementos compatíveis (afinidade parcial, exige iniciativa).</p>'
      : a.id === 'quincuncio' ? '<p><b>Quincúncio × oposição:</b> 150° está "perto" de 180° visualmente, mas os signos em quincúncio estão em aversão — sem nenhuma qualidade em comum, ao passo que a oposição compartilha modalidade e polaridade.</p>'
      : `<p>Compare ${o} ${a.name.toLowerCase()} com os aspectos vizinhos no círculo: diferenças de poucos graus mudam completamente a classificação. Por isso o orbe precisa ser controlado.</p>`,
    chart: `Na grade de aspectos (aspectário) ${o} ${a.name.toLowerCase()} aparece com o símbolo ${a.glyph}. Calcule: |λ1 − λ2|; se for maior que 180°, use 360° − |λ1 − λ2|. Compare com ${a.angle}° ± orbe.`,
    symbolic: `<p><b>Natureza tradicional.</b> ${a.nature} ${a.ptolemaic ? '' : 'Não é um aspecto da tradição ptolomaica.'}</p><p><b>Interpretação moderna.</b> ${t.modern}</p><p class="small">O aspecto descreve a <b>relação</b>; o conteúdo depende dos planetas, signos e casas envolvidos.</p>`,
    summary: [`${a.name}: ${a.angle}°, harmônico ${a.harmonic}.`, `${a.major ? 'Aspecto maior' : 'Aspecto menor'}${a.ptolemaic ? ', ptolomaico' : ''}.`, `Orbe usual: ≈ ${a.orb}° (varia por escola).`, t.rel],
    quiz: [
      { t: 'num', q: `Qual o ângulo exato d${o} ${a.name.toLowerCase()}?`, a: a.angle, tol: 0, unit: '°', e: `${a.name} = ${a.angle}°.`, tag: 'aspectos' },
    ],
  };
}

export default {
  id: 'm8', n: 8, title: 'Os aspectos planetários', glyph: '△',
  intro: 'Aspectos são relações angulares entre planetas. Este módulo parte da geometria — ângulos, distâncias, orbes, fase aplicativa/separativa, aspectos por signo e por grau — e só depois apresenta a natureza tradicional e a leitura moderna de cada aspecto.',
  objectives: ['Calcular a distância angular entre dois pontos.', 'Identificar os 9 aspectos e suas classes.', 'Aplicar orbes de diferentes escolas.', 'Determinar aspectos aplicativos e separativos.', 'Reconhecer aspectos partis e fora de signo.'],
  lessons: [
    { id: 'l1', title: 'O que é um aspecto: geometria e classificação',
      learn: ['Definição técnica de aspecto.', 'Como medir a distância angular.', 'Aspectos maiores, menores, ptolomaicos e harmônicos.'],
      def: 'Um <b>aspecto</b> é uma relação angular específica entre dois pontos do mapa, medida pela <b>distância angular</b> entre suas longitudes eclípticas, dentro de uma margem de tolerância chamada <b>orbe</b>.',
      body: `<p><b>Cálculo da distância angular:</b> d = |λ1 − λ2|. Se d &gt; 180°, use 360° − d. O resultado está sempre entre 0° e 180°.</p>
<p><b>Classificações:</b></p><ul><li><b>Ptolomaicos</b> (maiores): conjunção*, sextil, quadratura, trígono, oposição — os únicos da tradição antiga. (*A conjunção era chamada de copresença, não de "aspecto".)</li><li><b>Menores</b>: semissextil, semiquadratura, sesquiquadratura, quincúncio (Kepler e posteriores), além de quintil, biquintil etc.</li><li><b>Harmônicos</b>: um aspecto corresponde à divisão do círculo por um número inteiro (2 = oposição, 3 = trígono, 4 = quadratura, 6 = sextil, 8 = semiquadratura, 12 = semissextil).</li></ul>`,
      visual: [{ title: 'Os aspectos no círculo', svg: () => { const s0 = aspectGeometry(0, 0); let add = ''; const pt = (l, r) => [200 - r * Math.cos(l * Math.PI / 180), 200 + r * Math.sin(l * Math.PI / 180)]; ASPECTS.filter(a => a.angle).forEach(a => { const [x, y] = pt(a.angle, 150), [tx, ty] = pt(a.angle, 172); add += `<circle cx="${x}" cy="${y}" r="5" fill="${a.major ? 'var(--gold)' : 'var(--muted)'}"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-size="10">${a.angle}°</text>`; const [bx, by] = pt(-a.angle, 150); add += `<circle cx="${bx}" cy="${by}" r="3" fill="var(--line)"/>`; }); return s0.replace('</svg>', add + '</svg>'); }, legend: [['var(--gold)', 'Aspectos maiores'], ['var(--muted)', 'Aspectos menores']], caption: 'A partir do ponto A (à esquerda, 0°), as posições em que um segundo planeta formaria cada aspecto. Cada aspecto existe nos dois sentidos (pontos claros).' }],
      example: 'Planeta A a 350° (20° Peixes), B a 20° (20° Áries): |350 − 20| = 330 > 180 → 360 − 330 = <b>30°</b> → semissextil.',
      compare: table(['Aspecto', 'Ângulo', 'Harmônico', 'Classe', 'Ptolomaico'], ASPECTS.map(a => [`<span class="g">${a.glyph}</span> ${a.name}`, `${a.angle}°`, a.harmonic, a.major ? 'Maior' : 'Menor', a.ptolemaic ? 'Sim' : 'Não'])),
      chart: 'Os programas mostram aspectos em uma grade triangular (aspectário). Confira sempre manualmente alguns aspectos para treinar o cálculo.',
      symbolic: 'Ptolomeu justifica os aspectos pelas proporções musicais (oitava, quinta, quarta) e pela afinidade de gênero entre signos.',
      summary: ['Aspecto = relação angular dentro de um orbe.', 'd = |λ1 − λ2|; se > 180°, 360° − d.', 'Ptolomaicos: 0, 60, 90, 120, 180.', 'Menores: 30, 45, 135, 150.'],
      quiz: [{ t: 'num', q: 'Planeta A a 350°, planeta B a 20°. Qual a distância angular?', a: 30, tol: 0, unit: '°', e: '|350 − 20| = 330; como passa de 180°, 360 − 330 = 30°.', tag: 'calculo' },
        { t: 'mc', q: 'Qual destes NÃO é um aspecto ptolomaico?', o: ['Quincúncio', 'Sextil', 'Trígono', 'Quadratura'], a: 0, e: 'O quincúncio foi introduzido como aspecto por Kepler.', tag: 'aspectos' }] },
    ...ASPECTS.map(aspectLesson),
    { id: 'l11', title: 'Orbes: por aspecto, por planeta e por escola',
      learn: ['O conceito de orbe.', 'Orbes por aspecto (moderno) e por planeta (medieval).', 'Como escolher e declarar orbes.'],
      def: '<b>Orbe</b> é a tolerância, em graus, aceita entre a distância angular real e o ângulo exato do aspecto. <b>Orbe real</b> (ou "orbe do aspecto") é a diferença efetiva: |d − ângulo|.',
      body: `<p><b>Abordagem moderna:</b> orbe por tipo de aspecto, maior para luminares. Valores comuns: conjunção e oposição 8–10°; trígono e quadratura 6–8°; sextil 4–6°; menores 1–3°. Não há padrão único.</p>
<p><b>Abordagem medieval (moieties):</b> cada planeta tem um orbe próprio (luz); o aspecto se forma quando a distância ao exato é menor que a soma das <b>metades</b> dos orbes dos dois planetas. Valores frequentes (com variações entre autores): Sol 15°, Lua 12°, Saturno 9°, Júpiter 9°, Marte 8°, Vênus 7°, Mercúrio 7°.</p>
<p><b>Abordagem helenística:</b> aspectos por signo inteiro; um orbe de 3° indicava aspecto especialmente forte ("aspecto por grau").</p>`,
      visual: [{ title: 'Orbe de uma quadratura', svg: () => { let s = aspectGeometry(90, 0, 'Quadratura com faixa de orbe ±7°'); const pt = (l, r) => [200 - r * Math.cos(l * Math.PI / 180), 200 + r * Math.sin(l * Math.PI / 180)]; const [x1, y1] = pt(83, 150), [x2, y2] = pt(97, 150); return s.replace('</svg>', `<path d="M200,200 L${x1},${y1} A150,150 0 0 0 ${x2},${y2} Z" fill="var(--c-water)" fill-opacity=".2"/></svg>`); }, caption: 'A faixa azul mostra as posições do planeta B (83° a 97° de A) que ainda formam quadratura com um orbe de 7°.' }],
      example: 'Moieties: Sol (15) e Saturno (9) → (15 + 9) ÷ 2 = 12°. Uma quadratura Sol–Saturno com 10° de diferença ainda está dentro do orbe. Mercúrio (7) e Vênus (7) → 7°.',
      compare: table(['Escola', 'Base do orbe', 'Exemplo'], [['Helenística', 'Signo inteiro; 3° = aspecto "por grau"', 'Áries–Leão sempre em trígono'], ['Medieval', 'Moieties por planeta', 'Sol–Lua: (15+12)/2 = 13,5°'], ['Moderna', 'Por tipo de aspecto', 'Quadratura ≈ 7°']]),
      chart: 'Configure orbes no Laboratório de Aspectos. Para estudo, prefira orbes moderados e dê mais peso aos aspectos mais exatos.',
      symbolic: 'Quanto menor o orbe, mais intensa e evidente tende a ser a relação entre as funções.',
      summary: ['Orbe = tolerância; orbe real = |d − ângulo|.', 'Moderno: por aspecto. Medieval: por planeta (moieties).', 'Declare os orbes utilizados.'],
      quiz: [{ t: 'num', q: 'Pelas moieties (Sol 15°, Saturno 9°), qual o orbe máximo de um aspecto Sol–Saturno?', a: 12, tol: 0, unit: '°', e: '(15 + 9) ÷ 2 = 12°.', tag: 'calculo' },
        { t: 'num', q: 'Distância angular de 94° entre dois planetas. Qual o orbe real da quadratura?', a: 4, tol: 0, unit: '°', e: '|94 − 90| = 4°.', tag: 'calculo' }] },
    { id: 'l12', title: 'Aplicativo, separativo, partil e fora de signo',
      learn: ['Determinar a fase de um aspecto.', 'Aspectos partis.', 'Aspectos por signo × por grau; fora de signo.'],
      def: 'Um aspecto é <b>aplicativo</b> quando o planeta mais rápido se move em direção ao ângulo exato; <b>separativo</b> quando se afasta dele. <b>Partil</b> é o aspecto exato no mesmo grau inteiro (ex.: 12° Áries e 12° Leão). <b>Fora de signo</b> (dissociado) é o aspecto por grau cujos signos não têm a relação correspondente.',
      body: `<p><b>Como determinar a fase:</b> identifique o planeta mais rápido (ordem usual: Lua, Mercúrio, Vênus, Sol, Marte, Júpiter, Saturno…; atenção às velocidades reais e às retrogradações). Se, avançando, ele diminui o orbe → aplicativo; se aumenta → separativo.</p>
<p><b>Por signo × por grau:</b> na técnica helenística, planetas em signos em trígono "se veem" por trígono mesmo a 25° do exato; o aspecto por grau (dentro de orbe) é um reforço. Na técnica moderna, só conta o aspecto por grau.</p>
<p><b>Fora de signo:</b> Sol a 28° de Áries e Lua a 2° de Virgem: distância 124° → trígono por grau, mas Áries–Virgem são signos em quincúncio (aversão). O aspecto existe por orbe, mas sem a relação de elemento esperada.</p>`,
      lab: 'aspectos',
      example: 'Lua a 10° de Touro, Saturno a 14° de Câncer (64°): sextil com orbe de 4°. A Lua (mais rápida) avança: a distância vai a 60° → <b>aplicativo</b>. Se a Lua estivesse a 18° de Touro (56°), avançando a distância diminuiria para longe de 60° → <b>separativo</b>.',
      compare: table(['Situação', 'Classificação'], [['Mais rápido se aproximando do exato', 'Aplicativo'], ['Mais rápido se afastando do exato', 'Separativo'], ['Mesmo grau inteiro', 'Partil'], ['Por grau, mas signos sem a relação', 'Fora de signo (dissociado)'], ['Por signo, mas fora do orbe', 'Aspecto por signo (helenístico) / sem aspecto (moderno)']]),
      chart: 'No laboratório, troque o planeta rápido ou marque-o retrógrado e observe a fase mudar.',
      symbolic: 'Aplicativo: tendência ainda em formação, futuro. Separativo: algo já vivido, passado. Fora de signo: relação "disfarçada", menos evidente.',
      summary: ['Aplicativo = rumo ao exato; separativo = afastando-se.', 'Partil = mesmo grau inteiro.', 'Fora de signo = por grau, sem relação de signos.'],
      quiz: [{ t: 'mc', q: 'Sol a 28° de Áries e Lua a 2° de Virgem formam:', o: ['Trígono fora de signo', 'Trígono por signo', 'Quincúncio por grau', 'Nenhum aspecto'], a: 0, e: 'Distância 124° = trígono por grau (orbe 4°), mas Áries–Virgem estão a 5 signos (aversão).', tag: 'aspectos' },
        { t: 'mc', q: 'Lua a 18° de Touro, Saturno a 14° de Câncer. O sextil é:', o: ['Separativo', 'Aplicativo', 'Partil', 'Fora de signo'], a: 0, e: 'Distância 56°; a Lua, mais rápida, avança e a distância diminui — afastando-se de 60°. Separativo.', tag: 'aspectos' }] },
  ],
};
