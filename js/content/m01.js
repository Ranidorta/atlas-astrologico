import { earthSunEcliptic, celestialSphere, tropicalSeasons, tropicalVsSidereal, retrogradeLoop, zodiacWheel } from '../diagrams/svg.js';
import { table } from '../core/util.js';

export default {
  id: 'm1', n: 1, title: 'Fundamentos da astrologia', glyph: '☉︎',
  intro: 'Antes de qualquer interpretação, a astrologia é um sistema de referência geométrico sobre o céu. Este módulo apresenta sua história, suas escolas e a base astronômica do mapa natal: esfera celeste, eclíptica, equinócios, zodíaco tropical e sideral, coordenadas e movimento aparente.',
  objectives: ['Situar historicamente as principais tradições astrológicas.', 'Distinguir astrologia de astronomia sem confundir seus objetos.', 'Compreender esfera celeste, equador celeste e eclíptica.', 'Explicar por que o zodíaco tropical é definido pelas estações.', 'Diferenciar signo de constelação e zodíaco tropical de sideral.', 'Ler uma posição em longitude eclíptica.', 'Explicar o movimento retrógrado como fenômeno aparente.'],
  lessons: [
    {
      id: 'l1', title: 'História da astrologia: das tábuas babilônicas à astrologia moderna',
      learn: ['As cinco grandes fases históricas da astrologia ocidental.', 'O que cada fase acrescentou à técnica.', 'Por que existem escolas diferentes hoje.'],
      def: 'A <b>astrologia ocidental</b> é uma tradição técnica que relaciona posições e ciclos dos astros, medidos em um sistema de coordenadas geocêntrico, a significados sobre a vida terrestre. Sua técnica foi construída em camadas históricas sucessivas.',
      body: `<h3>1. Mesopotâmia (≈ 2º milênio a.C. – séc. IV a.C.)</h3>
<p>Escribas babilônicos registraram presságios celestes em séries como a <i>Enūma Anu Enlil</i>. O foco era o rei e o reino, não o indivíduo. Foi na Babilônia, por volta do séc. V a.C., que o <b>zodíaco de 12 setores iguais de 30°</b> foi padronizado como unidade de medida. Os primeiros horóscopos individuais conhecidos são cuneiformes, do fim do séc. V a.C.</p>
<h3>2. Astrologia helenística (≈ séc. II a.C. – séc. VI d.C.)</h3>
<p>No Egito ptolomaico, a matemática grega, a observação babilônica e a tradição egípcia (decanos) se fundem. Surge o <b>mapa natal</b> como o conhecemos: Ascendente (<i>hōroskopos</i>), doze lugares (casas), aspectos por signo, regências, seita, lotes. Autores: Doroteu de Sídon, Vettius Valens, Cláudio Ptolomeu (<i>Tetrabiblos</i>, séc. II), Rhetorius.</p>
<h3>3. Astrologia medieval (≈ séc. VIII – XV)</h3>
<p>Traduzida para o persa e o árabe, a técnica é ampliada: graus de orbe por planeta (moieties), recepção, sistemas de quadrantes, revoluções solares, astrologia horária e eleccional. Autores: Māshā'allāh, Abū Ma'shar, Al-Bīrūnī. No séc. XII, traduções latinas levam esse corpo à Europa.</p>
<h3>4. Renascimento e séc. XVII</h3>
<p>Regiomontanus divulga seu sistema de casas; Placidus de Titis formula o seu; Kepler introduz aspectos baseados em proporções harmônicas (semiquadratura, sesquiquadratura, quincúncio). William Lilly publica <i>Christian Astrology</i> (1647), síntese da prática tradicional em inglês.</p>
<h3>5. Astrologia moderna (séc. XIX – XXI)</h3>
<p>Com Alan Leo (fim do séc. XIX) a ênfase migra do evento para o caráter. No séc. XX, Dane Rudhyar propõe a astrologia humanista; a astrologia psicológica (Liz Greene, Howard Sasportas) dialoga com Jung. Planetas descobertos (Urano 1781, Netuno 1846, Plutão 1930) recebem regências. Desde os anos 1980–90, projetos de tradução (Project Hindsight, Robert Schmidt; Robert Hand; Chris Brennan) <b>reviveram a técnica helenística e medieval</b>.</p>`,
      visual: [{ title: 'Linha do tempo das tradições', html: () => table(['Período', 'Contribuição técnica principal', 'Referências'], [
        ['Mesopotâmia', 'Registros sistemáticos; zodíaco de 12 × 30°', 'Enūma Anu Enlil; horóscopos cuneiformes'],
        ['Helenística', 'Mapa natal, Ascendente, casas por signo, aspectos, regências, seita, lotes', 'Doroteu, Valens, Ptolomeu'],
        ['Medieval', 'Orbes por planeta, recepção, quadrantes, revoluções', 'Māshā\'allāh, Abū Ma\'shar, Al-Bīrūnī'],
        ['Renascimento', 'Regiomontanus, Placidus, aspectos keplerianos', 'Kepler; Lilly (1647)'],
        ['Moderna', 'Ênfase psicológica; planetas exteriores; renascimento tradicional', 'Leo, Rudhyar, Greene, Sasportas, Hand, Brennan']]), caption: 'As técnicas se sobrepõem em camadas; a astrologia atual mistura elementos de todas as fases.' }],
      example: 'O conceito de <b>aspecto por signo</b> (Áries "vê" Leão por trígono, independentemente dos graus) é helenístico; o <b>orbe em graus</b> por planeta é medieval; a <b>quincúncio</b> como aspecto é kepleriana; a leitura de Plutão como "transformação" é moderna. Um mesmo mapa pode ser lido com qualquer dessas camadas.',
      compare: table(['Abordagem', 'Foco', 'Técnicas típicas'], [['Tradicional (helenística/medieval)', 'Eventos, condições concretas, qualidade dos planetas', 'Seita, dignidades, lotes, signos inteiros, recepções'], ['Moderna psicológica', 'Caráter, processos internos, potenciais', 'Planetas exteriores, orbes amplos, aspectos menores, Placidus'], ['Humanista / evolutiva', 'Crescimento e sentido', 'Ciclos, fases lunares, nodos']]),
      chart: 'Ao ler um mapa, pergunte sempre: <i>esta regra pertence a qual tradição?</i> Misturar técnicas não é proibido, mas é preciso saber de onde cada uma vem.',
      symbolic: 'Simbolicamente, cada época projetou na astrologia suas perguntas: o destino do reino (Babilônia), a ordem do cosmos (helenismo), a providência (medievo), a psique (modernidade).',
      summary: ['Zodíaco de 12 × 30° é babilônico (≈ séc. V a.C.).', 'Mapa natal com Ascendente e casas é helenístico.', 'Orbes por planeta e recepção são desenvolvimentos medievais.', 'Aspectos menores keplerianos datam do séc. XVII.', 'Astrologia psicológica é do séc. XX; a técnica tradicional foi recuperada a partir dos anos 1980–90.'],
      quiz: [
        { t: 'mc', q: 'Em que tradição surge o mapa natal com Ascendente, casas e aspectos?', o: ['Helenística', 'Mesopotâmica', 'Moderna psicológica', 'Renascentista'], a: 0, e: 'A síntese helenística (Egito ptolomaico) criou o horóscopo natal individual com o hōroskopos (Ascendente), os doze lugares e os aspectos por signo.', tag: 'historia' },
        { t: 'mc', q: 'Quem introduziu aspectos como a semiquadratura e a sesquiquadratura?', o: ['Johannes Kepler', 'Ptolomeu', 'Vettius Valens', 'Alan Leo'], a: 0, e: 'Kepler, no séc. XVII, propôs novos aspectos baseados em proporções harmônicas. Eles não existem na tradição antiga.', tag: 'historia' },
        { t: 'tf', q: 'O zodíaco dividido em 12 setores iguais de 30° foi padronizado na Mesopotâmia.', a: true, e: 'Verdadeiro. Por volta do séc. V a.C., astrônomos babilônicos adotaram 12 signos de 30° como sistema de medida.', tag: 'historia' },
        { t: 'match', q: 'Associe o autor à sua obra ou contribuição', pairs: [['Ptolomeu', 'Tetrabiblos'], ['William Lilly', 'Christian Astrology'], ['Placidus', 'Sistema de casas'], ['Dane Rudhyar', 'Astrologia humanista']], e: 'Ptolomeu escreveu o Tetrabiblos (séc. II); Lilly, Christian Astrology (1647); Placidus deu nome a um sistema de casas; Rudhyar fundou a astrologia humanista.', tag: 'historia' },
      ],
    },
    {
      id: 'l2', title: 'Astronomia e astrologia; a esfera celeste',
      learn: ['A diferença de objeto entre astronomia e astrologia.', 'O modelo da esfera celeste.', 'Equador celeste, polos celestes e eclíptica.'],
      def: 'A <b>esfera celeste</b> é uma esfera imaginária, de raio arbitrário, centrada no observador (ou na Terra), sobre a qual projetamos as posições dos astros. É um <b>modelo geométrico de referência</b>, não uma estrutura física.',
      body: `<p><b>Astronomia</b> é a ciência que estuda os corpos celestes, suas distâncias, massas e movimentos físicos. <b>Astrologia</b> usa as <i>posições aparentes</i> desses corpos, vistas da Terra, como linguagem simbólica. Ambas compartilham o mesmo sistema de coordenadas, mas têm objetos e métodos diferentes.</p>
<p>Na esfera celeste definimos:</p>
<ul><li><b>Polos celestes</b>: prolongamento do eixo de rotação da Terra.</li>
<li><b>Equador celeste</b>: projeção do equador terrestre; plano perpendicular ao eixo.</li>
<li><b>Eclíptica</b>: o caminho aparente do Sol ao longo do ano, que é a projeção do plano da órbita da Terra.</li>
<li><b>Obliquidade da eclíptica (ε)</b>: o ângulo entre o equador celeste e a eclíptica, ≈ 23,44° atualmente.</li></ul>
<p>Os dois círculos (equador e eclíptica) se cruzam em dois pontos opostos: os <b>pontos equinociais</b>. A astrologia mede as posições <b>ao longo da eclíptica</b>; por isso ela é a "régua" do zodíaco.</p>`,
      visual: [{ title: 'Esfera celeste', svg: celestialSphere, caption: 'O equador celeste (azul) e a eclíptica (dourado) se cruzam a ≈ 23,44°. O ponto onde o Sol cruza o equador rumo ao norte é 0° de Áries (ponto vernal).' },
        { title: 'Terra e Sol — o plano da eclíptica', svg: earthSunEcliptic, caption: 'Ao orbitar o Sol, a Terra vê o Sol projetado contra pontos diferentes da esfera celeste. Esse caminho aparente anual é a eclíptica.' }],
      example: 'Quando dizemos "o Sol está a 15° de Touro", estamos dizendo que, vista da Terra, a direção do Sol projetada sobre a eclíptica está 45° além do ponto vernal (30° de Áries + 15°).',
      compare: table(['Conceito', 'O que é', 'Não confundir com'], [['Equador celeste', 'Projeção do equador terrestre', 'Eclíptica'], ['Eclíptica', 'Caminho aparente do Sol', 'Órbita de cada planeta (são próximas, mas inclinadas)'], ['Esfera celeste', 'Modelo geométrico', 'Uma "abóbada" física']]),
      chart: 'O círculo externo de qualquer mapa natal é a <b>eclíptica desenrolada em 360°</b>. Todos os planetas são posicionados nela por sua longitude eclíptica.',
      symbolic: 'Tradicionalmente, a eclíptica é o "caminho do Sol", e por isso o zodíaco simboliza o ciclo da luz e das estações: é uma linguagem do tempo, antes de ser uma linguagem do espaço.',
      summary: ['Esfera celeste: modelo geométrico centrado no observador.', 'Equador celeste: projeção do equador terrestre.', 'Eclíptica: caminho aparente anual do Sol (plano da órbita terrestre).', 'Obliquidade ε ≈ 23,44°.', 'Astrologia mede posições ao longo da eclíptica.'],
      quiz: [
        { t: 'mc', q: 'O que é a eclíptica?', o: ['O caminho aparente anual do Sol na esfera celeste', 'A projeção do equador terrestre no céu', 'O horizonte do observador', 'A faixa onde ficam as constelações'], a: 0, e: 'A eclíptica é a projeção do plano orbital da Terra; vista daqui, é o caminho que o Sol parece percorrer em um ano.', tag: 'astronomia' },
        { t: 'mc', q: 'Qual é aproximadamente a obliquidade da eclíptica?', o: ['23,44°', '30°', '0°', '47°'], a: 0, e: 'O eixo terrestre é inclinado ≈ 23,44°; esse é o ângulo entre equador celeste e eclíptica.', tag: 'astronomia' },
        { t: 'tf', q: 'A esfera celeste é uma estrutura física real que envolve a Terra.', a: false, e: 'Falso. É um modelo geométrico de projeção usado para medir direções.', tag: 'astronomia' },
      ],
    },
    {
      id: 'l3', title: 'Equinócios, solstícios e o zodíaco tropical',
      learn: ['O que são equinócios e solstícios.', 'Como eles definem os signos cardinais.', 'O que é o zodíaco tropical.'],
      def: 'O <b>zodíaco tropical</b> divide a eclíptica em 12 signos de 30° a partir do <b>ponto vernal</b> (equinócio de março, 0° Áries). Ele é definido pelas estações — isto é, pela relação Sol–Terra — e não pelas estrelas.',
      body: `<p><b>Equinócios</b> são os dois momentos em que o Sol cruza o equador celeste (declinação 0°): dia e noite têm duração aproximadamente igual. <b>Solstícios</b> são os momentos de declinação máxima do Sol (≈ ±23,44°): dia mais longo ou mais curto do ano.</p>
<p>Esses quatro pontos ocupam exatamente 0° dos quatro signos <b>cardinais</b>:</p>
<ul><li>0° Áries — equinócio de março (≈ 20 mar).</li><li>0° Câncer — solstício de junho (≈ 21 jun).</li><li>0° Libra — equinócio de setembro (≈ 22–23 set).</li><li>0° Capricórnio — solstício de dezembro (≈ 21–22 dez).</li></ul>
<p>As estações dos nomes tradicionais (Áries = primavera) são do <b>hemisfério norte</b>. No hemisfério sul as estações se invertem, mas o zodíaco tropical continua o mesmo, pois é definido pelos equinócios e solstícios como fenômenos geométricos.</p>`,
      visual: [{ title: 'Zodíaco tropical e os pontos sazonais', svg: tropicalSeasons, caption: 'Os quatro pontos cardinais da eclíptica (equinócios e solstícios) caem exatamente em 0° de Áries, Câncer, Libra e Capricórnio.' }],
      example: 'O Sol entra em Câncer (0°) no solstício de junho. Em São Paulo esse é o dia mais curto do ano; em Lisboa, o mais longo. Nos dois casos, o Sol está a 90° de longitude eclíptica.',
      compare: table(['Ponto', 'Longitude', 'Declinação do Sol', 'Signo'], [['Equinócio de março', '0°', '0°', 'Áries'], ['Solstício de junho', '90°', '+23,44°', 'Câncer'], ['Equinócio de setembro', '180°', '0°', 'Libra'], ['Solstício de dezembro', '270°', '−23,44°', 'Capricórnio']]),
      chart: 'Planetas a 0° de um signo cardinal estão sobre um ponto sazonal. Alguns astrólogos chamam esses graus de "graus de mundo" ou "pontos de Áries".',
      symbolic: 'Os signos cardinais simbolizam inícios porque, no ciclo das estações, marcam a virada de cada estação.',
      summary: ['Zodíaco tropical começa no ponto vernal (0° Áries).', 'Equinócios: 0° Áries e 0° Libra; solstícios: 0° Câncer e 0° Capricórnio.', 'Os quatro signos cardinais começam nos pontos sazonais.', 'O zodíaco tropical é o mesmo nos dois hemisférios.'],
      quiz: [
        { t: 'mc', q: 'Em qual grau o Sol está no solstício de dezembro?', o: ['0° Capricórnio (270°)', '0° Câncer (90°)', '0° Libra (180°)', '0° Áries (0°)'], a: 0, e: 'O solstício de dezembro corresponde à declinação mínima do Sol, em 270° de longitude: 0° de Capricórnio.', tag: 'astronomia' },
        { t: 'mc', q: 'O zodíaco tropical é definido por:', o: ['Equinócios e solstícios', 'Posição das constelações', 'Estrelas fixas brilhantes', 'Fases da Lua'], a: 0, e: 'O tropical se ancora no ponto vernal, um fenômeno sazonal; por isso é chamado de "tropical" (dos trópicos, ligados aos solstícios).', tag: 'zodiaco' },
        { t: 'tf', q: 'No hemisfério sul, o zodíaco tropical começa em 0° de Libra.', a: false, e: 'Falso. O zodíaco tropical é único: começa sempre no equinócio de março (0° Áries). Só as estações climáticas se invertem.', tag: 'zodiaco' },
      ],
    },
    {
      id: 'l4', title: 'Precessão dos equinócios: tropical × sideral; signo × constelação',
      learn: ['O que é a precessão.', 'A diferença entre zodíaco tropical e sideral.', 'Por que signo não é constelação.'],
      def: 'A <b>precessão dos equinócios</b> é o lento movimento do eixo de rotação terrestre (como um pião), que faz o ponto vernal recuar em relação às estrelas cerca de 1° a cada ≈ 72 anos (ciclo completo ≈ 25.800 anos).',
      body: `<p>Como o ponto vernal se desloca em relação às estrelas, hoje o início do signo de Áries (tropical) não coincide mais com o início da constelação de Áries. A diferença acumulada é chamada <b>ayanamsa</b>; atualmente ≈ 24° segundo a convenção mais usada na astrologia indiana (Lahiri), com variações entre escolas.</p>
<ul><li><b>Zodíaco tropical</b>: 12 signos de 30° a partir do ponto vernal. Usado na astrologia ocidental.</li>
<li><b>Zodíaco sideral</b>: 12 signos de 30° ancorados em estrelas fixas. Usado na astrologia indiana (Jyotiṣa) e por siderealistas ocidentais.</li></ul>
<p><b>Signo ≠ constelação.</b> Signo é um setor de exatamente 30° da eclíptica. Constelação é um agrupamento de estrelas com tamanho irregular, definido oficialmente pela União Astronômica Internacional (1930). A eclíptica atravessa 13 constelações (inclui Ophiuchus), com larguras muito diferentes. Isso <b>não</b> cria um "13º signo": signos e constelações são sistemas distintos.</p>
<p>Ptolomeu, no <i>Tetrabiblos</i>, já define os signos a partir dos equinócios e solstícios, ou seja, de forma tropical.</p>`,
      visual: [{ title: 'Zodíaco tropical × sideral', svg: () => tropicalVsSidereal(24), caption: 'O anel interno (sideral) está deslocado ≈ 24° em relação ao externo (tropical). Um planeta a 10° de Touro tropical está a ≈ 16° de Áries sideral.' }],
      example: 'Sol a 5° de Gêmeos tropical (65°). Subtraindo ≈ 24°: 41° → 11° de Touro sideral. A pessoa é "geminiana" no tropical e "taurina" no sideral — os dois sistemas medem coisas diferentes.',
      compare: table(['', 'Signo (tropical)', 'Constelação'], [['Tamanho', 'Sempre 30°', 'Irregular (Virgem ≈ 44°, Escorpião ≈ 7° sobre a eclíptica)'], ['Origem', 'Divisão geométrica da eclíptica', 'Agrupamento visual de estrelas'], ['Quantidade', '12', '13 cruzadas pela eclíptica'], ['Âncora', 'Ponto vernal', 'Estrelas']]),
      chart: 'Antes de ler um mapa, confirme: o programa usou zodíaco <b>tropical</b>? Quase todo software ocidental usa tropical por padrão. Este curso usa sempre o tropical.',
      symbolic: 'Algumas escolas associam a precessão às "eras astrológicas" (Era de Peixes, Era de Aquário). As datas de início dessas eras não têm consenso.',
      summary: ['Precessão: recuo do ponto vernal ≈ 1° a cada 72 anos.', 'Tropical: ancorado nas estações. Sideral: ancorado nas estrelas.', 'Ayanamsa atual ≈ 24° (varia por escola).', 'Signo é setor de 30°; constelação é grupo estelar irregular.'],
      quiz: [
        { t: 'mc', q: 'Qual a diferença essencial entre signo e constelação?', o: ['Signo é um setor de 30° da eclíptica; constelação é um grupo de estrelas de tamanho irregular', 'São a mesma coisa com nomes diferentes', 'Constelações têm sempre 30°', 'Signos são definidos pelas estrelas mais brilhantes'], a: 0, e: 'Signos são divisões geométricas iguais; constelações são figuras estelares com limites definidos pela IAU.', tag: 'zodiaco' },
        { t: 'num', q: 'Um planeta está a 65° de longitude tropical. Com ayanamsa de 24°, qual sua longitude sideral (0–360)?', a: 41, tol: 0, unit: '°', e: '65° − 24° = 41°, ou seja, 11° de Touro sideral.', tag: 'calculo' },
        { t: 'tf', q: 'A precessão faz o ponto vernal recuar cerca de 1° a cada 72 anos em relação às estrelas.', a: true, e: 'Verdadeiro: ≈ 50,3″ por ano, ciclo completo de ≈ 25.800 anos.', tag: 'astronomia' },
      ],
    },
    {
      id: 'l5', title: 'Coordenadas celestes: longitude e latitude eclípticas',
      learn: ['Os sistemas de coordenadas usados em astrologia.', 'Como ler longitude absoluta e por signo.', 'O papel da latitude eclíptica e da declinação.'],
      def: '<b>Longitude eclíptica (λ)</b> é a distância angular, medida ao longo da eclíptica a partir do ponto vernal, no sentido do movimento anual do Sol (0° a 360°). <b>Latitude eclíptica (β)</b> é a distância angular de um astro ao norte ou ao sul da eclíptica.',
      body: `<p>A astrologia usa dois sistemas principais:</p>
<ul><li><b>Eclíptico</b> — longitude (λ) e latitude (β). Base do mapa natal.</li>
<li><b>Equatorial</b> — ascensão reta (α, medida no equador celeste) e declinação (δ, distância ao norte/sul do equador). Usado em cálculos de casas, paralelos e direções.</li></ul>
<p><b>Conversão de longitude:</b> cada signo ocupa 30°. Longitude absoluta = 30 × (índice do signo) + grau dentro do signo, com Áries = 0, Touro = 1, … Peixes = 11.</p>
<p>A Lua pode ter latitude de até ≈ ±5°; os planetas também se afastam um pouco da eclíptica, pois suas órbitas são inclinadas. No mapa natal, porém, todos são <b>projetados</b> na eclíptica por sua longitude; a latitude fica "escondida".</p>`,
      visual: [{ title: 'Longitude absoluta no círculo de 360°', svg: () => zodiacWheel({ degreeLabels: true, planets: [{ id: 'sol', lon: 135 }] }), caption: 'O Sol a 135° de longitude: 135 ÷ 30 = 4 signos completos (Áries, Touro, Gêmeos, Câncer) + 15° → 15° de Leão.' }],
      example: '17° de Escorpião → Escorpião é o 8º signo (índice 7): 7 × 30 + 17 = <b>227°</b>. Inversamente, 302° → 302 ÷ 30 = 10 (resto 2) → índice 10 = Aquário, 2°.',
      compare: table(['Coordenada', 'Plano de referência', 'Origem', 'Uso astrológico'], [['Longitude eclíptica', 'Eclíptica', 'Ponto vernal', 'Signo e grau'], ['Latitude eclíptica', 'Eclíptica', '—', 'Precisão de ocultações, alguns aspectos'], ['Ascensão reta', 'Equador', 'Ponto vernal', 'Casas, direções primárias'], ['Declinação', 'Equador', '—', 'Paralelos e contraparalelos; "fora dos limites"']]),
      chart: 'Os programas mostram as posições como "12°34′ ♌" (grau e minuto dentro do signo). Para calcular aspectos, converta mentalmente para longitude absoluta.',
      symbolic: 'A latitude é muito usada na astrologia tradicional para avaliar visibilidade e força de um planeta; a moderna raramente a considera.',
      summary: ['λ: 0–360° ao longo da eclíptica a partir de 0° Áries.', 'Longitude absoluta = 30 × índice do signo + grau.', 'β: distância ao norte/sul da eclíptica.', 'Ascensão reta e declinação pertencem ao sistema equatorial.'],
      quiz: [
        { t: 'num', q: 'Converta 17° de Escorpião em longitude absoluta.', a: 227, tol: 0, unit: '°', e: 'Escorpião é o 8º signo (índice 7): 7 × 30 = 210; 210 + 17 = 227°.', tag: 'calculo' },
        { t: 'mc', q: 'A longitude 302° corresponde a:', o: ['2° de Aquário', '2° de Capricórnio', '12° de Aquário', '22° de Sagitário'], a: 0, e: '302 = 10 × 30 + 2. O índice 10 é Aquário (contando Áries = 0).', tag: 'calculo' },
        { t: 'mc', q: 'Qual coordenada mede a distância de um astro ao norte ou ao sul do equador celeste?', o: ['Declinação', 'Latitude eclíptica', 'Longitude eclíptica', 'Ascensão reta'], a: 0, e: 'A declinação é a coordenada "vertical" do sistema equatorial. A latitude eclíptica é medida a partir da eclíptica.', tag: 'astronomia' },
      ],
    },
    {
      id: 'l6', title: 'Movimento aparente dos planetas e retrogradação',
      learn: ['Movimento direto, estacionário e retrógrado.', 'Por que a retrogradação é uma ilusão de perspectiva.', 'Quais astros nunca ficam retrógrados.'],
      def: '<b>Movimento retrógrado</b> é o deslocamento <b>aparente</b> de um planeta no sentido decrescente da longitude eclíptica (de Touro para Áries, por exemplo), observado da Terra. O planeta <b>não</b> inverte sua órbita: o efeito resulta da diferença de velocidade e posição entre a Terra e o planeta.',
      body: `<p>Visto da Terra, um planeta normalmente avança no zodíaco (<b>movimento direto</b>). Periodicamente ele desacelera, parece parar (<b>estação retrógrada</b>), recua (<b>retrogradação</b>), para de novo (<b>estação direta</b>) e volta a avançar.</p>
<ul><li><b>Planetas exteriores</b> (Marte a Plutão): ficam retrógrados quando a Terra, mais rápida, os "ultrapassa" — perto da oposição ao Sol.</li>
<li><b>Planetas interiores</b> (Mercúrio e Vênus): ficam retrógrados quando passam entre a Terra e o Sol — perto da conjunção inferior.</li>
<li><b>Sol e Lua nunca são retrógrados.</b></li></ul>
<p>O símbolo ℞ indica retrogradação no mapa. A <b>sombra</b> é o trecho do zodíaco que o planeta percorre três vezes (antes, durante e depois da retrogradação).</p>`,
      visual: [{ title: 'Por que um planeta parece recuar', svg: retrogradeLoop, caption: 'Posições 1 a 7: a Terra (azul) se move mais rápido que o planeta exterior (vermelho). A linha Terra→planeta, projetada no fundo de estrelas (dourado), avança, para, recua e volta a avançar.' }],
      example: 'Marte fica retrógrado a cada ≈ 26 meses, por cerca de 2 meses, sempre perto de sua oposição ao Sol. Por isso, num mapa com Marte ℞, o Sol estará aproximadamente no signo oposto ou próximo dele.',
      compare: table(['Astro', 'Frequência da retrogradação', 'Duração aproximada'], [['Mercúrio', '≈ 3× por ano', '≈ 3 semanas'], ['Vênus', 'a cada ≈ 19 meses', '≈ 40–43 dias'], ['Marte', 'a cada ≈ 26 meses', '≈ 2–2,5 meses'], ['Júpiter', 'anual', '≈ 4 meses'], ['Saturno', 'anual', '≈ 4,5 meses'], ['Urano, Netuno, Plutão', 'anual', '≈ 5–6 meses'], ['Sol e Lua', 'nunca', '—']]),
      chart: 'Verifique o ℞ ao lado do planeta. Tradicionalmente, a retrogradação é uma debilidade acidental (não essencial). Na astrologia moderna, costuma indicar interiorização da função.',
      symbolic: 'Na leitura moderna, um planeta retrógrado "volta sobre o próprio caminho": revisão, interiorização, processamento. Na tradição, um planeta retrógrado age de forma irregular ou atrasada. Ambas as leituras partem do fenômeno geométrico, não de uma mudança física.',
      summary: ['Retrogradação é aparente: efeito de perspectiva Terra–planeta.', 'Exteriores retrogradam perto da oposição ao Sol; interiores perto da conjunção inferior.', 'Sol e Lua nunca ficam retrógrados.', 'Estação: momento em que o planeta parece parado.', 'Retrogradação é debilidade acidental, não essencial.'],
      quiz: [
        { t: 'tf', q: 'Durante a retrogradação, o planeta inverte fisicamente o sentido de sua órbita.', a: false, e: 'Falso. É um efeito de perspectiva: a órbita real nunca se inverte.', tag: 'movimento' },
        { t: 'mc', q: 'Quais astros nunca ficam retrógrados?', o: ['Sol e Lua', 'Mercúrio e Vênus', 'Júpiter e Saturno', 'Todos podem ficar retrógrados'], a: 0, e: 'O movimento aparente do Sol e da Lua é sempre direto.', tag: 'movimento' },
        { t: 'mc', q: 'Um planeta exterior fica retrógrado quando está próximo de:', o: ['Oposição ao Sol', 'Conjunção com o Sol', 'Quadratura com a Lua', 'O Ascendente'], a: 0, e: 'Nessa fase a Terra passa entre o Sol e o planeta, ultrapassando-o.', tag: 'movimento' },
      ],
    },
    {
      id: 'l7', title: 'Fundamentos do mapa natal',
      learn: ['O que é um mapa natal.', 'Que dados são necessários.', 'As camadas do mapa: signos, planetas, casas e aspectos.'],
      def: 'O <b>mapa natal</b> (horóscopo, carta natal) é um diagrama geocêntrico da posição dos astros na eclíptica para um <b>instante</b> e um <b>lugar</b> específicos, combinado com a orientação do horizonte e do meridiano locais (Ascendente e Meio do Céu).',
      body: `<p><b>Dados necessários:</b> data, hora exata (com fuso e horário de verão corretos) e coordenadas geográficas do local de nascimento.</p>
<ul><li>A <b>data</b> define, principalmente, as posições dos planetas no zodíaco.</li>
<li>A <b>hora</b> e o <b>lugar</b> definem o Ascendente, o Meio do Céu e as casas. O Ascendente percorre os 12 signos em ≈ 24 horas: ≈ 1° a cada 4 minutos em média.</li></ul>
<p><b>As quatro camadas do mapa:</b></p>
<ol><li><b>Signos</b> — o anel do zodíaco (qualidade, "como").</li><li><b>Planetas</b> — os agentes (função, "o quê").</li><li><b>Casas</b> — o recorte local do céu (área de vida, "onde").</li><li><b>Aspectos</b> — as relações angulares entre planetas ("como interagem").</li></ol>
<p>O mapa é desenhado com o Ascendente à esquerda (leste) e o Meio do Céu em cima (sul, para observadores do hemisfério norte). O zodíaco corre no sentido anti-horário.</p>`,
      visual: [{ title: 'Anatomia de um mapa', svg: () => zodiacWheel({ asc: 15, houses: Array.from({ length: 12 }, (_, i) => (15 + 30 * i) % 360), planets: [{ id: 'sol', lon: 52 }, { id: 'lua', lon: 200 }, { id: 'marte', lon: 290 }], aspects: true }), caption: 'Anel externo: signos. Linhas numeradas: casas (aqui, Casas Iguais a partir de um AC hipotético em 15° Áries). Símbolos internos: planetas. Linhas no centro: aspectos.' }],
      example: 'Duas pessoas nascidas no mesmo dia, em horários diferentes, terão quase os mesmos planetas por signo, mas Ascendentes e casas diferentes. Gêmeos nascidos com poucos minutos de diferença podem ter cúspides de casas distintas.',
      compare: table(['Camada', 'Pergunta', 'Depende de'], [['Signo', 'Como?', 'Data (posição na eclíptica)'], ['Planeta', 'O quê?', '—'], ['Casa', 'Onde (área de vida)?', 'Hora e local'], ['Aspecto', 'Em que relação?', 'Distância angular entre planetas']]),
      chart: 'Sempre comece verificando os dados: horário confiável? Fonte da hora (certidão, memória)? Sistema de casas? Zodíaco tropical? Só então inicie a leitura.',
      symbolic: 'O mapa é tradicionalmente comparado a uma "fotografia do céu" no primeiro respiro. É uma linguagem de relações, não uma lista de traços isolados.',
      summary: ['Mapa natal = posições eclípticas + horizonte e meridiano locais.', 'Precisa de data, hora e local.', 'Quatro camadas: signos, planetas, casas, aspectos.', 'AC à esquerda; MC em cima; zodíaco anti-horário.'],
      quiz: [
        { t: 'mc', q: 'Qual dado é indispensável para calcular o Ascendente?', o: ['Hora e local de nascimento', 'Somente a data', 'O nome da pessoa', 'O signo solar'], a: 0, e: 'O Ascendente depende da rotação da Terra: muda ≈ 1° a cada 4 minutos e varia com a latitude.', tag: 'mapa' },
        { t: 'match', q: 'Associe cada camada do mapa à sua pergunta', pairs: [['Planeta', 'O quê?'], ['Signo', 'Como?'], ['Casa', 'Onde?'], ['Aspecto', 'Em que relação?']], e: 'Planetas são funções; signos qualificam; casas situam em áreas de vida; aspectos relacionam.', tag: 'mapa' },
        { t: 'mc', q: 'Em um mapa padrão, onde fica o Ascendente?', o: ['À esquerda (leste)', 'Em cima', 'À direita', 'Embaixo'], a: 0, e: 'O AC é o ponto da eclíptica que nasce no horizonte leste, desenhado à esquerda.', tag: 'mapa' },
      ],
    },
  ],
};
