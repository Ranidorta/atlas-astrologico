import { elementsDiagram, modalitiesDiagram, signMatrix, signPolygon } from '../diagrams/svg.js';
import { SIGNS, P, TRIPLICITY, ELEMENTS } from '../data/astro.js';
import { table } from '../core/util.js';

export default {
  id: 'm4', n: 4, title: 'Elementos, modalidades e polaridades', glyph: '△',
  intro: 'Os signos são combinações de três classificações independentes: elemento (4), modalidade (3) e polaridade (2). Este módulo explica cada uma em profundidade, suas origens nas qualidades primárias e como combiná-las.',
  objectives: ['Explicar os elementos pelas qualidades quente/frio/seco/úmido.', 'Definir triplicidades e quadruplicidades.', 'Relacionar modalidades às estações.', 'Classificar qualquer signo rapidamente.', 'Avaliar a distribuição de um mapa.'],
  lessons: [
    { id: 'l1', title: 'Os quatro elementos e as qualidades primárias',
      learn: ['As quatro qualidades primárias.', 'Como elas geram os elementos.', 'Triplicidades.'],
      def: 'Na filosofia natural grega (Empédocles, Aristóteles), os quatro <b>elementos</b> — fogo, terra, ar e água — resultam de pares de <b>qualidades primárias</b>: quente ou frio (ativas) combinadas com seco ou úmido (passivas). Cada elemento reúne três signos: a <b>triplicidade</b>.',
      body: `<ul><li><b>Fogo</b> = quente + seco → Áries, Leão, Sagitário.</li><li><b>Terra</b> = frio + seco → Touro, Virgem, Capricórnio.</li><li><b>Ar</b> = quente + úmido → Gêmeos, Libra, Aquário.</li><li><b>Água</b> = frio + úmido → Câncer, Escorpião, Peixes.</li></ul>
<p><b>Quente</b> expande, ativa, separa o heterogêneo. <b>Frio</b> contrai e retarda. <b>Seco</b> define limites, separa formas. <b>Úmido</b> une, mistura, adapta.</p>
<p>Elementos que compartilham uma qualidade são <b>vizinhos</b> (fogo e ar compartilham o quente; terra e água, o frio); elementos sem qualidade comum são <b>contrários</b> (fogo × água; ar × terra).</p>`,
      visual: [{ title: 'Diagrama dos quatro elementos', svg: elementsDiagram, caption: 'Cada elemento ocupa um vértice; os lados indicam a qualidade compartilhada. Fogo e água (frente a frente) não compartilham nenhuma qualidade.' },
        { title: 'Triplicidade de água', svg: () => signPolygon(4, 3), caption: 'Câncer, Escorpião e Peixes, a 120° entre si.' }],
      example: 'Fogo e ar compartilham o quente: por isso seus signos estão em sextil ou oposição (relações "compatíveis"). Fogo e terra compartilham o seco, mas têm temperaturas opostas — seus signos estão em quadratura ou em aversão.',
      compare: table(['Elemento', 'Qualidades', 'Signos', 'Polaridade'], [['Fogo', 'quente + seco', 'Áries, Leão, Sagitário', 'Positiva'], ['Ar', 'quente + úmido', 'Gêmeos, Libra, Aquário', 'Positiva'], ['Terra', 'frio + seco', 'Touro, Virgem, Capricórnio', 'Negativa'], ['Água', 'frio + úmido', 'Câncer, Escorpião, Peixes', 'Negativa']]),
      chart: 'Conte os planetas (geralmente os 7 tradicionais, às vezes também AC e MC) por elemento. Um elemento ausente ou muito enfatizado é um dado estrutural relevante.',
      symbolic: '<p><b>Leitura tradicional:</b> temperamentos colérico (fogo), melancólico (terra), sanguíneo (ar), fleumático (água).</p><p><b>Leitura moderna (influência junguiana):</b> fogo = intuição/entusiasmo; terra = sensação/concretude; ar = pensamento/relação; água = sentimento/empatia. A correspondência com as funções de Jung é uma proposta moderna, não tradicional.</p>',
      summary: ['Quatro qualidades: quente, frio, seco, úmido.', 'Fogo = Q+S; Terra = F+S; Ar = Q+U; Água = F+U.', 'Triplicidade = 3 signos do mesmo elemento, em trígono.', 'Fogo e ar positivos; terra e água negativos.'],
      quiz: [
        { t: 'mc', q: 'Quais qualidades formam o elemento ar?', o: ['Quente e úmido', 'Quente e seco', 'Frio e úmido', 'Frio e seco'], a: 0, e: 'Ar = quente + úmido. O fogo é quente + seco.', tag: 'elementos' },
        { t: 'mc', q: 'Qual elemento não compartilha nenhuma qualidade com o fogo?', o: ['Água', 'Ar', 'Terra', 'Nenhum'], a: 0, e: 'Fogo (Q+S) e água (F+U) são contrários em ambas as qualidades.', tag: 'elementos' },
      ] },
    { id: 'l2', title: 'As três modalidades (quadruplicidades)',
      learn: ['Cardinal, fixo e mutável.', 'A relação com as estações.', 'As três cruzes.'],
      def: 'A <b>modalidade</b> (quadruplicidade) indica a posição do signo dentro de sua estação: <b>cardinal</b> (início), <b>fixo</b> (meio) e <b>mutável</b> (fim). Cada modalidade reúne quatro signos, um de cada elemento, a 90° entre si — uma <b>cruz</b>.',
      body: `<ul><li><b>Cardinais</b> (móveis): Áries, Câncer, Libra, Capricórnio — começam nos equinócios e solstícios.</li><li><b>Fixos</b> (sólidos): Touro, Leão, Escorpião, Aquário — meio da estação, quando o clima se estabiliza.</li><li><b>Mutáveis</b> (bicorpóreos, comuns): Gêmeos, Virgem, Sagitário, Peixes — fim da estação, transição.</li></ul>
<p>Na tradição, os mutáveis são chamados <b>bicorpóreos</b> porque participam de duas estações; vários têm símbolos duplos (Gêmeos, Peixes, o centauro de Sagitário).</p>
<p>Signos da mesma modalidade estão em <b>quadratura ou oposição</b>. É por isso que T-quadradas e grandes cruzes costumam ser "cardinais", "fixas" ou "mutáveis".</p>`,
      visual: [{ title: 'As três cruzes', svg: modalitiesDiagram, caption: 'Cada cruz liga quatro signos da mesma modalidade, um de cada elemento.' }],
      example: 'Planetas em Touro, Leão e Aquário formam relações de quadratura/oposição entre si — todos fixos.',
      compare: table(['Modalidade', 'Estação', 'Signos', 'Nomes tradicionais'], [['Cardinal', 'Início', 'Áries, Câncer, Libra, Capricórnio', 'móvel, tropical/equinocial'], ['Fixo', 'Meio', 'Touro, Leão, Escorpião, Aquário', 'sólido'], ['Mutável', 'Fim', 'Gêmeos, Virgem, Sagitário, Peixes', 'bicorpóreo, comum']]),
      chart: 'Conte os planetas por modalidade. Também observe a modalidade dos signos nos ângulos (AC/MC): com signos inteiros, os quatro ângulos tendem a cair em signos da mesma modalidade.',
      symbolic: 'Cardinal = iniciar; fixo = sustentar; mutável = adaptar. Ênfase cardinal sugere iniciativa; fixa, persistência; mutável, flexibilidade.',
      summary: ['Cardinal = início, fixo = meio, mutável = fim da estação.', 'Cada modalidade = 4 signos em cruz (90°).', 'Mutáveis = bicorpóreos.'],
      quiz: [
        { t: 'mc', q: 'Quais signos são fixos?', o: ['Touro, Leão, Escorpião, Aquário', 'Áries, Câncer, Libra, Capricórnio', 'Gêmeos, Virgem, Sagitário, Peixes', 'Touro, Virgem, Capricórnio, Leão'], a: 0, e: 'Fixos ocupam o meio das estações: posições 2, 5, 8 e 11.', tag: 'modalidades' },
        { t: 'tf', q: 'Signos da mesma modalidade estão sempre em quadratura ou oposição.', a: true, e: 'Verdadeiro: estão a 3 ou 6 signos de distância.', tag: 'modalidades' },
      ] },
    { id: 'l3', title: 'Polaridades',
      learn: ['Signos positivos e negativos.', 'Terminologias tradicionais e modernas.'],
      def: 'A <b>polaridade</b> divide os signos em dois grupos alternados: <b>positivos</b> (fogo e ar) e <b>negativos</b> (terra e água). Na tradição, os termos usados são masculino/feminino e diurno/noturno.',
      body: `<p>Polaridade positiva: Áries, Gêmeos, Leão, Libra, Sagitário, Aquário. Negativa: Touro, Câncer, Virgem, Escorpião, Capricórnio, Peixes.</p>
<p>Atenção: "masculino" e "feminino" são termos técnicos herdados, que designam qualidades (ativo/receptivo, quente/frio), não gênero de pessoas. Por isso a astrologia moderna prefere positivo/negativo ou yang/yin.</p>
<p>A polaridade participa da doutrina da <b>seita</b>: planetas diurnos (Sol, Júpiter, Saturno) "preferem" signos positivos; noturnos (Lua, Vênus, Marte), negativos.</p>`,
      visual: [{ title: 'Alternância das polaridades', svg: () => signPolygon(2, 0), caption: 'Os seis signos positivos formam um hexágono (sextis entre si). Os negativos formam outro, deslocado 30°.' }],
      example: 'Sextis e trígonos ligam sempre signos da mesma polaridade; quadraturas, semissextis e quincúncios ligam polaridades opostas; oposições, a mesma.',
      compare: table(['Termo moderno', 'Termos tradicionais', 'Elementos'], [['Positivo / yang', 'Masculino, diurno', 'Fogo, ar'], ['Negativo / yin', 'Feminino, noturno', 'Terra, água']]),
      chart: 'Conte os planetas por polaridade. Use isso como informação estrutural, nunca como juízo de valor ("negativo" não significa ruim).',
      symbolic: 'Positivo: expressão, extroversão, iniciativa. Negativo: receptividade, introversão, conservação.',
      summary: ['Positivos: fogo e ar. Negativos: terra e água.', 'Alternam a cada signo.', '"Masculino/feminino" = termos técnicos tradicionais.'],
      quiz: [
        { t: 'mc', q: 'Qual destes signos é negativo?', o: ['Escorpião', 'Sagitário', 'Libra', 'Aquário'], a: 0, e: 'Escorpião é de água: polaridade negativa.', tag: 'polaridades' },
      ] },
    { id: 'l4', title: 'Matriz dos doze signos e combinações',
      learn: ['A matriz 4 × 3.', 'Como classificar qualquer signo.', 'Compatibilidades geométricas tradicionais.'],
      def: 'A <b>matriz dos signos</b> cruza os 4 elementos com as 3 modalidades: cada uma das 12 células contém exatamente um signo. A polaridade decorre do elemento.',
      body: `<p>Leitura da matriz: uma <b>linha</b> é uma triplicidade (signos em trígono); uma <b>coluna</b> é uma quadruplicidade (signos em quadratura/oposição).</p>
<p><b>Compatibilidades geométricas tradicionais</b> derivam dessa estrutura: mesmo elemento → trígono (harmonia); elementos complementares (fogo–ar, terra–água) → sextil ou oposição; mesma modalidade → quadratura ou oposição (tensão). Ptolomeu explica que trígonos e sextis são harmônicos porque ligam signos do mesmo "gênero" (polaridade), e quadraturas e oposições são desarmônicas por ligarem signos de naturezas que se opõem.</p>
<h3>Regentes de triplicidade</h3>${table(['Elemento', 'Regente diurno', 'Regente noturno', 'Participante'], Object.entries(TRIPLICITY).map(([k, v]) => [ELEMENTS[k].name,P[v.day].name, P[v.night].name, P[v.part].name]))}
<p class="small">Esquema de Doroteu de Sídon. Ptolomeu e Lilly usam uma variante para a água (Marte de dia e de noite).</p>`,
      visual: [{ title: 'Matriz dos doze signos', svg: () => signMatrix(), caption: 'Linhas = elementos (triplicidades); colunas = modalidades (quadruplicidades). Cada combinação aparece uma única vez.' }],
      example: 'Classificar Capricórnio: linha da terra, coluna cardinal → terra cardinal, negativo. Seus trígonos são os outros da linha (Touro, Virgem); suas quadraturas, os outros da coluna exceto o oposto (Áries, Libra); seu oposto é Câncer.',
      compare: table(['Relação na matriz', 'Aspecto por signo'], [['Mesma linha', 'Trígono'], ['Mesma coluna', 'Quadratura ou oposição'], ['Fogo–ar / terra–água, coluna diferente', 'Sextil'], ['Demais casos', 'Aversão (semissextil ou quincúncio)']]),
      chart: 'Monte a matriz do mapa: escreva os planetas em cada célula. Veja quais linhas/colunas estão cheias ou vazias.',
      symbolic: 'Um mapa com ênfase em uma linha (elemento) tende a um "temperamento" dominante; em uma coluna (modalidade), a um modo dominante de agir.',
      summary: ['Matriz 4 × 3 = 12 signos únicos.', 'Linha = triplicidade (trígonos). Coluna = quadruplicidade (quadraturas/oposições).', 'Regentes de triplicidade: dia/noite/participante.'],
      quiz: [
        { t: 'mc', q: 'Na matriz, signos da mesma coluna (modalidade) relacionam-se por:', o: ['Quadratura ou oposição', 'Trígono', 'Sextil', 'Conjunção'], a: 0, e: 'Mesma modalidade = 3 ou 6 signos de distância.', tag: 'classificacao' },
        { t: 'mc', q: 'Qual o regente diurno da triplicidade de fogo (Doroteu)?', o: ['Sol', 'Júpiter', 'Marte', 'Saturno'], a: 0, e: 'Fogo: Sol de dia, Júpiter de noite, Saturno participante.', tag: 'dignidades' },
      ] },
    { id: 'l5', title: 'Distribuição: avaliando ênfases e ausências',
      learn: ['Como contar elementos e modalidades num mapa.', 'Critérios de ponderação.', 'Cuidados de interpretação.'],
      def: 'A <b>distribuição</b> é a contagem dos fatores do mapa por elemento, modalidade e polaridade. Ela mostra ênfases e ausências estruturais.',
      body: `<p><b>Métodos comuns:</b></p><ol><li>Contar apenas os 7 planetas tradicionais (mais coerente com a técnica antiga).</li><li>Contar os 10 planetas + AC + MC (prática moderna comum).</li><li>Ponderar: Sol, Lua e regente do AC valem mais (ex.: 2 ou 3 pontos), planetas transpessoais valem menos (são geracionais).</li></ol>
<p>Não há método único: o importante é <b>declarar o método</b> e mantê-lo constante. Planetas exteriores passam anos no mesmo signo; por isso pesam pouco na distribuição pessoal.</p>`,
      visual: [{ title: 'Exemplo de matriz preenchida', svg: () => signMatrix(['aries', 'leao', 'gemeos', 'touro', 'escorpiao']), caption: 'Hipótese: planetas em Áries, Leão, Gêmeos, Touro e Escorpião. Fogo e fixo em destaque; água mutável e terra cardinal vazios.' }],
      example: 'Sol em Leão, Lua em Áries, Mercúrio em Leão, Vênus em Gêmeos, Marte em Touro, Júpiter em Escorpião, Saturno em Leão: fogo 4, terra 1, ar 1, água 1 → forte ênfase em fogo; fixo 5 (Leão ×3, Touro, Escorpião), cardinal 1, mutável 1.',
      chart: 'Use o Laboratório de Leitura Técnica (Módulo 11): ele faz a contagem automaticamente com os 7 planetas tradicionais.',
      symbolic: 'Ausência de um elemento não significa "falta" da função; muitas vezes indica uma área que exige consciência e esforço, ou que é compensada por outros fatores (casa, aspectos, regente).',
      summary: ['Declare o método de contagem.', 'Planetas exteriores pesam pouco (geracionais).', 'Ênfase e ausência são dados, não sentenças.'],
      quiz: [
        { t: 'tf', q: 'Planetas transpessoais costumam pesar menos na distribuição porque permanecem anos no mesmo signo.', a: true, e: 'Verdadeiro: Urano, Netuno e Plutão marcam gerações inteiras.', tag: 'elementos' },
      ] },
  ],
};
