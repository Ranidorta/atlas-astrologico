import { zodiacWheel, signPolygon, ELEMENT_LEGEND } from '../diagrams/svg.js';
import { SIGNS, ELEMENTS, MODALITIES, POLARITIES, P } from '../data/astro.js';
import { table } from '../core/util.js';

export default {
  id: 'm2', n: 2, title: 'Estrutura do zodíaco', glyph: '♈︎',
  intro: 'O zodíaco é, antes de tudo, um círculo graduado. Neste módulo você aprende a geometria dos 360°, a sequência dos signos, as relações angulares entre signos (oposições, trígonos, quadraturas, sextis) e as polaridades.',
  objectives: ['Localizar qualquer signo por sua posição angular.', 'Contar distâncias entre signos.', 'Reconhecer oposições, trígonos, quadraturas e sextis entre signos.', 'Compreender os seis eixos de polaridade.', 'Identificar signos em aversão.'],
  lessons: [
    {
      id: 'l1', title: 'O círculo de 360° e os 30° de cada signo',
      learn: ['A divisão do círculo em 12 setores iguais.', 'A posição angular de cada signo.', 'Graus, minutos e segundos de arco.'],
      def: 'O <b>círculo zodiacal</b> é a eclíptica dividida em <b>12 signos de 30° exatos</b>, numerados a partir de 0° Áries. Cada signo vai de 0°00′ a 29°59′; o grau 30 já pertence ao signo seguinte.',
      body: `<p>Unidades: 1 círculo = 360°; 1° = 60′ (minutos de arco); 1′ = 60″ (segundos de arco). O sexagesimal é herança babilônica.</p>
<p><b>Graus ordinais × cardinais:</b> "15°20′ de Touro" significa que o planeta já percorreu 15 graus completos e está no 16º grau do signo. Autores tradicionais às vezes contam graus ordinais ("o 16º grau de Touro").</p>
<p>O <b>grau 29</b> (de 29°00′ a 29°59′) é chamado de grau anarético ou crítico por algumas escolas modernas; o <b>grau 0</b>, de grau inicial. São convenções interpretativas, não propriedades geométricas.</p>`,
      visual: [{ title: 'Posições angulares dos signos', svg: () => zodiacWheel({ degreeLabels: true }), legend: ELEMENT_LEGEND, caption: 'Cada signo começa em um múltiplo de 30°. Áries 0°, Touro 30°, Gêmeos 60°… Peixes 330°.' },
        { title: 'Tabela de posições', html: () => table(['Signo', 'Início', 'Fim', 'Índice'], SIGNS.map(s => [`<span class="g">${s.glyph}</span> ${s.name}`, `${s.start}°`, `${s.end}° (exclusive)`, s.index])) }],
      example: 'Um planeta em 29°59′ de Câncer está em 119,98°. Um minuto depois, em 0°00′ de Leão = 120°. A mudança de signo é uma fronteira geométrica nítida.',
      compare: table(['Medida', 'Valor'], [['Círculo', '360°'], ['Signo', '30°'], ['Decanato (face)', '10°'], ['Grau', "60′"], ["Minuto", '60″']]),
      chart: 'No mapa, a posição "8°45′ ♐" indica longitude 240 + 8,75 = 248,75°.',
      symbolic: 'Algumas tradições atribuem significados a graus individuais (graus monomoiria, símbolos sabianos). São camadas simbólicas adicionais, de origem e autoridade diversas.',
      summary: ['12 signos × 30° = 360°.', 'Signo começa em múltiplo de 30°.', '1° = 60′; 1′ = 60″.', '29°59′ é o último instante de um signo.'],
      quiz: [
        { t: 'num', q: 'Quantos graus de longitude absoluta tem o início de Sagitário?', a: 240, tol: 0, unit: '°', e: 'Sagitário é o 9º signo (índice 8): 8 × 30 = 240°.', tag: 'calculo' },
        { t: 'mc', q: 'Um planeta a 30°00′ de longitude absoluta está em:', o: ['0° de Touro', '30° de Áries', '29°59′ de Áries', '0° de Áries'], a: 0, e: 'Não existe "30° de Áries": o grau 30 já é 0° de Touro.', tag: 'zodiaco' },
      ],
    },
    {
      id: 'l2', title: 'Sequência e distribuição dos signos',
      learn: ['A ordem dos signos e seus padrões de repetição.', 'Como elemento, modalidade e polaridade se alternam.'],
      def: 'A <b>sequência zodiacal</b> é a ordem fixa dos 12 signos no sentido do movimento do Sol. Ela segue três ciclos sobrepostos: polaridade (período 2), elemento (período 4) e modalidade (período 3).',
      body: `<p>Percorrendo os signos a partir de Áries:</p>
<ul><li><b>Polaridade</b> alterna a cada signo: positivo, negativo, positivo… (ímpares positivos, pares negativos).</li>
<li><b>Elemento</b> repete a cada 4 signos: fogo, terra, ar, água.</li>
<li><b>Modalidade</b> repete a cada 3 signos: cardinal, fixo, mutável.</li></ul>
<p>Como 4 × 3 = 12, cada combinação elemento + modalidade aparece <b>exatamente uma vez</b>. Por isso, conhecendo elemento e modalidade, você identifica o signo sem ambiguidade.</p>`,
      visual: [{ title: 'Ciclos sobrepostos', html: () => table(['#', 'Signo', 'Polaridade', 'Elemento', 'Modalidade'], SIGNS.map(s => [s.index + 1, `<span class="g">${s.glyph}</span> ${s.name}`, POLARITIES[s.polarity].name, ELEMENTS[s.element].name, MODALITIES[s.modality].name])), caption: 'Leia cada coluna de cima para baixo: períodos de 2, 4 e 3 signos.' }],
      example: 'Qual signo é água + fixo? Água ocupa as posições 4, 8 e 12; fixo ocupa 2, 5, 8 e 11. A interseção é a posição 8: Escorpião.',
      compare: table(['Ciclo', 'Período', 'Grupos'], [['Polaridade', '2', '2 grupos de 6'], ['Elemento', '4', '4 triplicidades de 3'], ['Modalidade', '3', '3 quadruplicidades de 4']]),
      chart: 'Na contagem de "pesos" de um mapa você vai somar planetas por elemento, modalidade e polaridade — essa tabela é a base.',
      symbolic: 'Simbolicamente, a sequência é lida como um ciclo de desenvolvimento: do impulso de Áries à dissolução de Peixes.',
      summary: ['Polaridade alterna (período 2).', 'Elemento repete a cada 4 (fogo, terra, ar, água).', 'Modalidade repete a cada 3 (cardinal, fixo, mutável).', 'Cada par elemento+modalidade é único.'],
      quiz: [
        { t: 'mc', q: 'Qual signo é ar + mutável?', o: ['Gêmeos', 'Libra', 'Aquário', 'Virgem'], a: 0, e: 'Ar = Gêmeos, Libra, Aquário; mutável = Gêmeos, Virgem, Sagitário, Peixes. Interseção: Gêmeos.', tag: 'classificacao' },
        { t: 'mc', q: 'O 7º signo do zodíaco tem polaridade:', o: ['Positiva', 'Negativa', 'Neutra', 'Depende do elemento'], a: 0, e: 'Signos de posição ímpar (1, 3, 5, 7, 9, 11) são positivos. O 7º é Libra.', tag: 'classificacao' },
      ],
    },
    {
      id: 'l3', title: 'Relações geométricas entre signos',
      learn: ['Contar distâncias em signos.', 'Oposição, trígono, quadratura, sextil entre signos.', 'O conceito tradicional de aversão.'],
      def: 'Dois signos se relacionam pela <b>quantidade de signos que os separa</b>: 6 = oposição (180°), 4 = trígono (120°), 3 = quadratura (90°), 2 = sextil (60°). Signos a 1 ou 5 de distância estão em <b>aversão</b> na tradição helenística: não "se veem".',
      body: `<p>Contar signos é contar a distância mínima ao redor do círculo. De Áries a Leão: Áries → Touro → Gêmeos → Câncer → Leão = 4 signos → trígono.</p>
<ul><li><b>Trígono (4)</b>: mesmo elemento e mesma polaridade.</li>
<li><b>Quadratura (3)</b>: mesma modalidade, polaridade oposta.</li>
<li><b>Oposição (6)</b>: mesma modalidade e mesma polaridade, elementos complementares (fogo–ar, terra–água).</li>
<li><b>Sextil (2)</b>: mesma polaridade, elementos compatíveis (fogo–ar, terra–água), modalidades diferentes.</li>
<li><b>Aversão (1 e 5)</b>: polaridade, elemento e modalidade sem regra comum. Os aspectos modernos semissextil (30°) e quincúncio (150°) ocupam esse lugar.</li></ul>`,
      visual: [{ title: 'Trígono de fogo', svg: () => signPolygon(4, 0), caption: 'Áries, Leão e Sagitário: 4 signos de distância entre si, formando um triângulo equilátero (triplicidade de fogo).' },
        { title: 'Quadratura cardinal (cruz)', svg: () => signPolygon(3, 0), caption: 'Áries, Câncer, Libra e Capricórnio: separados por 3 signos — um quadrado.' },
        { title: 'Hexágono dos sextis (signos positivos)', svg: () => signPolygon(2, 0), caption: 'Signos positivos a 2 signos de distância formam um hexágono de sextis.' }],
      example: 'Touro e Libra: Touro → Gêmeos → Câncer → Leão → Virgem → Libra = 5 → aversão (quincúncio por signo). Ambos são regidos por Vênus, mas não se veem por aspecto ptolomaico.',
      compare: table(['Distância', 'Relação', 'Elemento', 'Modalidade', 'Polaridade'], [['0', 'Mesmo signo', 'igual', 'igual', 'igual'], ['1', 'Aversão (semissextil)', 'diferente', 'diferente', 'oposta'], ['2', 'Sextil', 'compatível', 'diferente', 'igual'], ['3', 'Quadratura', 'diferente', 'igual', 'oposta'], ['4', 'Trígono', 'igual', 'diferente', 'igual'], ['5', 'Aversão (quincúncio)', 'diferente', 'diferente', 'oposta'], ['6', 'Oposição', 'complementar', 'igual', 'igual']]),
      chart: 'Antes de medir graus, identifique a relação por signo: ela diz qual aspecto "deveria" existir. Se o aspecto por grau não coincidir com o aspecto por signo, ele é <b>fora de signo</b> (Módulo 8).',
      symbolic: 'Trígono = afinidade (mesmo elemento); quadratura = atrito (mesmo modo de agir, naturezas incompatíveis); oposição = espelho; sextil = cooperação; aversão = falta de "visão", desconexão.',
      summary: ['6 signos = oposição; 4 = trígono; 3 = quadratura; 2 = sextil.', '1 e 5 = aversão (sem aspecto na tradição).', 'Trígono: mesmo elemento. Quadratura e oposição: mesma modalidade.'],
      quiz: [
        { t: 'mc', q: 'Qual a relação entre Gêmeos e Virgem?', o: ['Quadratura', 'Trígono', 'Sextil', 'Oposição'], a: 0, e: 'Gêmeos → Câncer → Leão → Virgem = 3 signos. Ambos mutáveis, polaridades opostas: quadratura.', tag: 'relacoes' },
        { t: 'mc', q: 'Qual signo está em oposição a Touro?', o: ['Escorpião', 'Libra', 'Leão', 'Capricórnio'], a: 0, e: 'Touro (índice 1) + 6 = índice 7 = Escorpião. Ambos fixos e negativos.', tag: 'relacoes' },
        { t: 'tf', q: 'Signos em trígono sempre compartilham o mesmo elemento.', a: true, e: 'Verdadeiro: a cada 4 signos o elemento se repete.', tag: 'relacoes' },
      ],
    },
    {
      id: 'l4', title: 'Polaridades e os seis eixos',
      learn: ['Os seis eixos de signos opostos.', 'O que os polos de um eixo compartilham.', 'A complementaridade dos opostos.'],
      def: 'Um <b>eixo zodiacal</b> é o par de signos separados por 180°. Há seis eixos. Os dois signos de um eixo compartilham <b>modalidade e polaridade</b> e têm elementos complementares.',
      body: `<ul><li>Áries – Libra (cardinal, positivo; fogo–ar)</li><li>Touro – Escorpião (fixo, negativo; terra–água)</li><li>Gêmeos – Sagitário (mutável, positivo; ar–fogo)</li><li>Câncer – Capricórnio (cardinal, negativo; água–terra)</li><li>Leão – Aquário (fixo, positivo; fogo–ar)</li><li>Virgem – Peixes (mutável, negativo; terra–água)</li></ul>
<p>Observe as regências: o oposto do domicílio de um planeta é o seu <b>detrimento</b>. O Sol rege Leão; seu detrimento é Aquário.</p>`,
      visual: [{ title: 'Os seis eixos', svg: () => { let s = zodiacWheel({ ticks: false }); let lines = ''; const pt = (l, r) => [200 - r * Math.cos(l * Math.PI / 180), 200 + r * Math.sin(l * Math.PI / 180)]; for (let i = 0; i < 6; i++) { const [x1, y1] = pt(i * 30 + 15, 140), [x2, y2] = pt(i * 30 + 195, 140); lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--gold)" stroke-width="1.5"/>`; } return s.replace('</svg>', lines + '</svg>'); }, caption: 'Cada linha liga dois signos opostos. Os seis eixos dividem o zodíaco em pares complementares.' }],
      example: 'Planetas em Câncer e em Capricórnio estão no mesmo eixo: ambos cardinais e negativos. A oposição entre eles une água (emoção, pertencimento) e terra (estrutura, realização).',
      compare: table(['Eixo', 'Modalidade', 'Polaridade', 'Regentes trad.'], [['Áries–Libra', 'Cardinal', '+', `${P.marte.name} / ${P.venus.name}`], ['Touro–Escorpião', 'Fixo', '−', 'Vênus / Marte'], ['Gêmeos–Sagitário', 'Mutável', '+', 'Mercúrio / Júpiter'], ['Câncer–Capricórnio', 'Cardinal', '−', 'Lua / Saturno'], ['Leão–Aquário', 'Fixo', '+', 'Sol / Saturno'], ['Virgem–Peixes', 'Mutável', '−', 'Mercúrio / Júpiter']]),
      chart: 'Os eixos AC–DC e MC–IC do mapa sempre caem em signos opostos (em signos inteiros). Nodos lunares também formam um eixo.',
      symbolic: 'Na leitura moderna, cada eixo é um tema com dois polos (eu × outro; meu × nosso; próximo × distante; raiz × topo; criação × coletivo; ordem × entrega).',
      summary: ['Seis eixos de signos opostos.', 'Polos de um eixo: mesma modalidade e polaridade.', 'Elementos complementares: fogo–ar, terra–água.', 'Detrimento = signo oposto ao domicílio.'],
      quiz: [
        { t: 'mc', q: 'O que dois signos opostos sempre compartilham?', o: ['Modalidade e polaridade', 'Elemento e polaridade', 'Regente', 'Elemento e modalidade'], a: 0, e: 'Contar 6 signos preserva o ciclo de 2 (polaridade) e o de 3 (modalidade), mas muda o elemento.', tag: 'relacoes' },
        { t: 'match', q: 'Associe cada signo ao seu oposto', pairs: [['Áries', 'Libra'], ['Câncer', 'Capricórnio'], ['Leão', 'Aquário'], ['Virgem', 'Peixes']], e: 'Some 6 ao índice do signo (ou 180°).', tag: 'relacoes' },
      ],
    },
    {
      id: 'l5', title: 'Laboratório: zodíaco interativo',
      learn: ['Explorar a ficha estrutural de cada signo.', 'Verificar as relações geométricas de um signo com todos os outros.'],
      def: 'Use o zodíaco interativo para consolidar: toque em cada signo e observe posição angular, elemento, modalidade, polaridade, regentes, oposto e dignidades.',
      lab: 'zodiaco',
      summary: ['Pratique até prever a ficha de cada signo antes de tocá-lo.', 'Confira as relações: 2 = sextil, 3 = quadratura, 4 = trígono, 6 = oposição.'],
      quiz: [],
    },
  ],
};
