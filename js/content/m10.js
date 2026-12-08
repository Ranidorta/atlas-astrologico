import { configDiagram, patternDiagram } from '../diagrams/svg.js';
import { CONFIGS, PATTERNS, fmtLon } from '../data/astro.js';
import { table } from '../core/util.js';

function cfgLesson(c, i) {
  return {
    id: 'l' + (i + 1), title: c.name,
    learn: [`${c.name}: definição técnica e requisitos geométricos.`, 'Regras de identificação.', 'Significado simbólico.'],
    def: `<b>${c.name}</b>: ${c.req}`,
    body: `<div class="fiche"><div><small>Ângulos envolvidos</small><b>${c.angles}</b></div><div><small>Planetas participantes</small><b>${c.points.length}${c.id === 'stellium' ? ' ou mais' : ''}</b></div></div>
      <h3>Regras de identificação</h3><ol>${c.rules.map(r => `<li>${r}</li>`).join('')}</ol>`,
    visual: [{ title: `Diagrama: ${c.name}`, svg: () => configDiagram(c), caption: `Pontos de exemplo: ${c.points.map(p => fmtLon(p)).join(' · ')}. Cada linha mostra o ângulo entre dois pontos.` }],
    example: c.id === 'stellium' ? 'Sol 10° Câncer, Mercúrio 16° Câncer, Vênus 21° Câncer e Marte 27° Câncer: quatro planetas no mesmo signo, em conjunções encadeadas.' : `Use os pontos do diagrama: ${c.points.map(p => fmtLon(p)).join(', ')}. Calcule as distâncias e confirme cada aspecto com seu orbe.`,
    chart: 'O Laboratório de Leitura Técnica (Módulo 11) detecta automaticamente grandes trígonos, T-quadradas, yods (com aspectos menores) e stelliums por signo.',
    symbolic: `<p>${c.sym}</p><p class="small">Configurações são, em grande parte, conceitos da astrologia moderna do séc. XX. A técnica tradicional analisa os aspectos um a um.</p>`,
    summary: [c.req, `Ângulos: ${c.angles}.`],
    quiz: [],
  };
}

export default {
  id: 'm10', n: 10, title: 'Configurações planetárias', glyph: '✡',
  intro: 'Configurações são figuras geométricas formadas por três ou mais planetas ligados por aspectos. Padrões de distribuição descrevem a forma geral como os planetas se espalham pelo círculo.',
  objectives: ['Reconhecer stellium, grande trígono, T-quadrada, grande cruz, yod, pipa e retângulo místico.', 'Aplicar regras de identificação com orbes.', 'Classificar padrões de distribuição de Marc Edmund Jones.'],
  lessons: [
    ...CONFIGS.map(cfgLesson).map((l, i) => ({ ...l, quiz: [
      [{ t: 'mc', q: 'Quantos planetas, no mínimo, formam um stellium (critério mais comum)?', o: ['3', '2', '5', '7'], a: 0, e: 'Três ou mais; muitos autores exigem quatro.', tag: 'configuracoes' }],
      [{ t: 'mc', q: 'Um Grande Trígono é formado por:', o: ['Três trígonos fechando um triângulo', 'Duas oposições e quatro quadraturas', 'Uma oposição e duas quadraturas', 'Um sextil e dois quincúncios'], a: 0, e: 'Três planetas a ≈ 120° entre si.', tag: 'configuracoes' }],
      [{ t: 'mc', q: 'Na T-quadrada, o planeta-ápice faz:', o: ['Quadratura com os dois planetas em oposição', 'Trígono com ambos', 'Oposição com ambos', 'Sextil com ambos'], a: 0, e: 'O ápice está a ≈ 90° de cada extremo da oposição.', tag: 'configuracoes' }],
      [{ t: 'num', q: 'Quantas quadraturas existem em uma Grande Cruz?', a: 4, tol: 0, unit: '', e: 'Quatro quadraturas (lados do quadrado) e duas oposições (diagonais).', tag: 'configuracoes' }],
      [{ t: 'mc', q: 'O Yod combina:', o: ['Um sextil e dois quincúncios', 'Um trígono e duas quadraturas', 'Duas oposições', 'Três sextis'], a: 0, e: 'Base em sextil, ápice a 150° de ambos.', tag: 'configuracoes' }],
      [{ t: 'mc', q: 'A Pipa parte de qual configuração?', o: ['Grande Trígono', 'T-quadrada', 'Grande Cruz', 'Yod'], a: 0, e: 'Grande Trígono + oposição a um vértice + dois sextis.', tag: 'configuracoes' }],
      [{ t: 'mc', q: 'O Retângulo Místico tem quantas oposições?', o: ['2', '1', '3', '4'], a: 0, e: 'Duas oposições (diagonais), dois trígonos e dois sextis.', tag: 'configuracoes' }],
    ][i] })),
    { id: 'l8', title: 'Distribuição planetária: padrões de Marc Edmund Jones',
      learn: ['Os sete padrões de Jones.', 'Como identificar vazios e agrupamentos.'],
      def: 'Os <b>padrões de distribuição</b> (Marc Edmund Jones, 1941) classificam a forma geral como os 10 planetas ocupam o círculo, a partir dos <b>vazios</b> e <b>agrupamentos</b>.',
      body: table(['Padrão', 'Requisito'], PATTERNS.map(p => [p.name, p.req])) + '<p class="small">Os limites em graus são aproximados; Jones os apresenta como tipos ideais.</p>',
      visual: PATTERNS.map(p => ({ title: p.name, svg: () => patternDiagram(p), caption: p.req })),
      example: 'Nove planetas entre 0° e 180° e um planeta isolado a 285°: padrão Balde; o planeta isolado é a "alça".',
      compare: table(['', 'Configuração', 'Padrão de distribuição'], [['Escala', 'Alguns planetas ligados por aspectos', 'Todos os planetas'], ['Critério', 'Ângulos exatos ± orbe', 'Vazios e agrupamentos']]),
      chart: 'Ordene os planetas por longitude e meça o maior vazio. Ele é a primeira pista do padrão.',
      symbolic: 'Feixe: especialização. Tigela: consciência de algo que falta. Balde: energia canalizada pela alça. Locomotiva: impulso. Gangorra: polaridade. Respingo: dispersão de interesses. Leque: individualismo.',
      summary: ['Sete padrões de Jones.', 'Identificação por vazios e agrupamentos.', 'Não confundir com configurações de aspectos.'],
      quiz: [{ t: 'mc', q: 'No padrão Balde, o planeta isolado é chamado de:', o: ['Alça', 'Ápice', 'Locomotiva', 'Foco'], a: 0, e: 'A alça do balde canaliza a energia do grupo.', tag: 'configuracoes' },
        { t: 'mc', q: 'Todos os planetas dentro de ≈ 120° formam:', o: ['Feixe', 'Tigela', 'Respingo', 'Gangorra'], a: 0, e: 'Feixe (bundle): ≈ um trígono.', tag: 'configuracoes' }] },
    { id: 'l9', title: 'Laboratório de configurações', learn: ['Comparar todas as configurações lado a lado.'], def: 'Explore cada configuração, seus requisitos e regras.', lab: 'configuracoes', summary: ['Volte aqui para revisar visualmente.'], quiz: [] },
  ],
};
