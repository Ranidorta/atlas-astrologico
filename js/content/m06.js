import { zodiacWheel, pt } from '../diagrams/svg.js';
import { SIGNS, S, P, TRAD_PLANETS, TERMS, FACES, TRIPLICITY, ELEMENTS, DIGNITY_POINTS } from '../data/astro.js';
import { table } from '../core/util.js';

const exaltWheel = () => { let s = zodiacWheel({ ticks: true }); let add = ''; TRAD_PLANETS.forEach(p => { const lon = S[p.exaltation[0]].start + p.exaltation[1]; const [x, y] = pt(lon, 122), [x2, y2] = pt(lon, 150);
  add += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="var(--c-water)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="11" fill="var(--paper)" stroke="var(--c-water)"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="12">${p.glyph}</text>`; });
  return s.replace('</svg>', add + '</svg>'); };

export default {
  id: 'm6', n: 6, title: 'Dignidades planetárias', glyph: '♄︎',
  intro: 'Dignidade é a medida da condição de um planeta. As dignidades essenciais dependem apenas do signo e do grau; as acidentais dependem da posição no mapa e do movimento. Este módulo segue o sistema tradicional (Ptolomeu, Doroteu, Lilly) e marca claramente as atribuições modernas.',
  objectives: ['Definir as cinco dignidades essenciais e as duas debilidades.', 'Usar a tabela de pontos de Lilly.', 'Distinguir dignidade essencial de acidental.', 'Identificar recepção mútua.', 'Relacionar dignidade e dispositor.'],
  lessons: [
    { id: 'l1', title: 'Domicílio e detrimento',
      learn: ['O conceito de domicílio (casa do planeta).', 'Por que o detrimento é o signo oposto.'],
      def: '<b>Domicílio</b> (regência, casa planetária) é o signo governado por um planeta: nele o planeta tem a maior dignidade essencial (+5). <b>Detrimento</b> (exílio) é o signo oposto ao domicílio: o planeta está "longe de casa" (−5).',
      body: '<p>Um planeta em domicílio age de acordo com sua própria natureza e com recursos próprios, pois o signo é "dele". Em detrimento, ele precisa agir num território governado pelo planeta de natureza contrária (ex.: Vênus em Áries, signo de Marte).</p><p>O detrimento <b>não</b> torna o planeta "mau"; indica que sua função se exerce de modo desconfortável, contrário à sua natureza ou com menos recursos.</p>',
      visual: [{ title: 'Domicílios tradicionais', svg: () => { let s = zodiacWheel({ ticks: false }); let a = ''; SIGNS.forEach(sg => { const [x, y] = pt(sg.start + 15, 122); a += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="15" style="fill:var(--ok)">${P[sg.ruler].glyph}</text>`; const [x2, y2] = pt(sg.start + 15 + 180, 95); a += `<text x="${x2}" y="${y2}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="11" style="fill:var(--c-fire)">${P[sg.ruler].glyph}</text>`; }); return s.replace('</svg>', a + '</svg>'); },
        legend: [['var(--ok)', 'Planeta em domicílio (anel externo)'], ['var(--c-fire)', 'Mesmo planeta em detrimento (anel interno, signo oposto)']], caption: 'Cada símbolo verde mostra o regente do signo; o mesmo símbolo em vermelho, do outro lado do círculo, marca seu detrimento.' }],
      example: 'Marte rege Áries e Escorpião; seu detrimento está em Libra e Touro — exatamente os signos de Vênus. Os dois planetas "se exilam" mutuamente.',
      compare: table(['Planeta', 'Domicílio', 'Detrimento'], TRAD_PLANETS.map(p => [`<span class="g">${p.glyph}</span> ${p.name}`, p.domicile.map(s => S[s].name).join(', '), p.detriment.map(s => S[s].name).join(', ')])),
      chart: 'Para cada planeta, pergunte: está em um signo que rege? No oposto?',
      symbolic: 'Tradicionalmente, o planeta em domicílio é como alguém em sua própria casa: pode receber, decidir, dispor. Em detrimento, como um estrangeiro sem direitos.',
      summary: ['Domicílio +5; detrimento −5.', 'Detrimento = signo oposto ao domicílio.', 'Detrimento descreve condição, não valor moral.'],
      quiz: [{ t: 'mc', q: 'Onde Júpiter está em detrimento?', o: ['Gêmeos e Virgem', 'Capricórnio', 'Sagitário e Peixes', 'Câncer'], a: 0, e: 'Júpiter rege Sagitário e Peixes; os opostos são Gêmeos e Virgem.', tag: 'dignidades' },
        { t: 'num', q: 'Quantos pontos vale o domicílio no sistema de Lilly?', a: 5, tol: 0, unit: '', e: 'Domicílio +5, exaltação +4, triplicidade +3, termo +2, face +1.', tag: 'dignidades' }] },
    { id: 'l2', title: 'Exaltação e queda',
      learn: ['As exaltações e seus graus.', 'A queda como oposto da exaltação.'],
      def: '<b>Exaltação</b> é o signo (e, na tradição, um grau específico) em que um planeta é "honrado como hóspede" (+4). <b>Queda</b> é o signo oposto à exaltação (−4).',
      body: '<p>As exaltações têm origem antiga, possivelmente babilônica (os "lugares secretos" dos planetas). Os graus de exaltação foram transmitidos pela tradição helenística. Diferentemente do domicílio, a exaltação não segue uma simetria geométrica simples.</p><p>Os planetas modernos não têm exaltações tradicionais; propostas modernas (Urano em Escorpião, Netuno em Leão ou Câncer, Plutão em Áries ou Leão…) não têm consenso.</p>',
      visual: [{ title: 'Graus de exaltação', svg: exaltWheel, caption: 'Posição exata do grau de exaltação de cada planeta tradicional.' }],
      example: 'O Sol se exalta em Áries (19°), quando os dias se alongam no hemisfério norte, e cai em Libra, quando se encurtam. Saturno se exalta em Libra (21°) e cai em Áries — o inverso do Sol.',
      compare: table(['Planeta', 'Exaltação (grau)', 'Queda'], TRAD_PLANETS.map(p => [`<span class="g">${p.glyph}</span> ${p.name}`, `${S[p.exaltation[0]].name} ${p.exaltation[1]}°`, S[p.fall[0]].name])),
      chart: 'Na exaltação, considere o signo inteiro (mais comum) ou proximidade ao grau (prática de algumas escolas).',
      symbolic: 'Exaltação: o planeta é valorizado, honrado, às vezes exagerado. Queda: falta de reconhecimento, dificuldade de agir com dignidade.',
      summary: ['Exaltação +4; queda −4.', 'Queda = signo oposto à exaltação.', 'Planetas modernos: sem exaltação tradicional.'],
      quiz: [{ t: 'mc', q: 'Em qual signo a Lua se exalta?', o: ['Touro', 'Câncer', 'Peixes', 'Escorpião'], a: 0, e: 'Lua exaltada em Touro (3°), queda em Escorpião.', tag: 'dignidades' },
        { t: 'match', q: 'Associe o planeta ao signo de exaltação', pairs: [['Sol', 'Áries'], ['Marte', 'Capricórnio'], ['Júpiter', 'Câncer'], ['Vênus', 'Peixes']], e: 'Exaltações tradicionais: Sol–Áries, Lua–Touro, Mercúrio–Virgem, Vênus–Peixes, Marte–Capricórnio, Júpiter–Câncer, Saturno–Libra.', tag: 'dignidades' }] },
    { id: 'l3', title: 'Triplicidades, termos e faces',
      learn: ['As três dignidades menores.', 'A tabela de termos egípcios.', 'A pontuação de Lilly.'],
      def: 'Além de domicílio e exaltação, a tradição reconhece três <b>dignidades menores</b>: <b>triplicidade</b> (+3), <b>termo</b> ou limite (+2) e <b>face</b> ou decanato (+1). Um planeta sem nenhuma dignidade positiva no lugar em que está é <b>peregrino</b>.',
      body: `<h3>Triplicidade (+3)</h3><p>Cada elemento tem regentes diurno, noturno e participante. Lilly pontua apenas o regente da seita do mapa.</p>${table(['Elemento', 'Dia', 'Noite', 'Participante'], Object.entries(TRIPLICITY).map(([k, v]) => [ELEMENTS[k].name, P[v.day].name, P[v.night].name, P[v.part].name]))}
<h3>Termos (+2)</h3><p>Cada signo é dividido em cinco segmentos desiguais, regidos pelos cinco planetas não-luminares. Tabela dos <b>termos egípcios</b> (relatados por Ptolomeu, <i>Tetrabiblos</i> I):</p>
${table(['Signo', '1º', '2º', '3º', '4º', '5º'], SIGNS.map(s => { let st = 0; return [s.name, ...TERMS[s.id].map(([p, end]) => { const c = `${P[p].glyph} ${st}–${end}°`; st = end; return `<span class="g">${c}</span>`; })]; }))}
<h3>Faces (+1)</h3><p>Cada signo tem três faces de 10°. Regentes pela ordem caldaica a partir de Marte em 0° Áries.</p>${table(['Signo', '0–10°', '10–20°', '20–30°'], SIGNS.map(s => [s.name, ...FACES[s.id].map(id => P[id].name)]))}
<h3>Pontuação (Lilly)</h3>${table(['Dignidade', 'Pontos'], [['Domicílio', '+5'], ['Exaltação', '+4'], ['Triplicidade', '+3'], ['Termo', '+2'], ['Face', '+1'], ['Detrimento', '−5'], ['Queda', '−4'], ['Peregrino', '−5 (na tabela de Lilly)']])}`,
      example: 'Mapa diurno, Vênus a 10° de Touro: domicílio (+5); triplicidade de terra de dia = Vênus (+3); termo de Touro 8–14° = Mercúrio (0); face 10–20° = Lua (0). Total: +8.',
      compare: '<p><b>Divergências:</b> há outros sistemas de termos (ptolomaicos, caldeus) e de triplicidades (Ptolomeu/Lilly usam Marte para a água de dia e de noite). Os decanatos da astrologia moderna, regidos pelos signos do mesmo elemento, são um sistema diferente das faces caldaicas.</p>',
      chart: 'O Laboratório de Leitura (Módulo 11) calcula a dignidade essencial de cada planeta com termos egípcios e triplicidades doroteanas pela seita do mapa.',
      symbolic: 'Dignidades menores dão "pequenos recursos": um planeta peregrino age sem apoio, dependendo de seu dispositor e de aspectos.',
      summary: ['Triplicidade +3, termo +2, face +1.', 'Peregrino: sem dignidade positiva.', 'Há sistemas alternativos: declare o usado.'],
      quiz: [{ t: 'mc', q: 'O que é um planeta peregrino?', o: ['Um planeta sem nenhuma dignidade essencial positiva no lugar em que está', 'Um planeta retrógrado', 'Um planeta em detrimento', 'Um planeta na casa 9'], a: 0, e: 'Peregrino: nem domicílio, exaltação, triplicidade, termo ou face.', tag: 'dignidades' },
        { t: 'mc', q: 'Quem rege a primeira face (0–10°) de Áries?', o: ['Marte', 'Sol', 'Vênus', 'Júpiter'], a: 0, e: 'As faces começam por Marte em 0° Áries e seguem a ordem caldaica: Marte, Sol, Vênus…', tag: 'dignidades' }] },
    { id: 'l4', title: 'Dignidades acidentais',
      learn: ['A diferença entre essencial e acidental.', 'Os principais fatores acidentais.'],
      def: '<b>Dignidade essencial</b> mede a qualidade do planeta pelo signo/grau (o que ele "é" ali). <b>Dignidade acidental</b> mede sua capacidade de agir pela posição no mapa, movimento e relação com o Sol e com outros planetas (o "quanto ele pode").',
      body: `<ul><li><b>Casa</b>: angular (forte) &gt; sucedente &gt; cadente (fraca).</li><li><b>Movimento</b>: direto e rápido (forte) × retrógrado, estacionário ou lento (fraco).</li><li><b>Relação com o Sol</b>: cazimi (≤ 17′, forte), combusto (≤ ≈ 8°30′, muito fraco), sob os raios (≤ ≈ 17°, fraco).</li><li><b>Oriental/ocidental</b> ao Sol (preferências diferentes por planeta).</li><li><b>Aspectos</b> com benéficos (+) ou maléficos (−).</li><li><b>Seita</b>: planeta da seita do mapa é favorecido.</li></ul>`,
      visual: [{ title: 'Zonas solares', svg: () => { let s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">'; s += `<rect x="20" y="90" width="360" height="40" fill="var(--paper-2)" stroke="var(--line)"/>`; const X = (d) => 200 + d * 10; [[17, 'var(--gold)', .15], [8.5, 'var(--c-fire)', .3]].forEach(([d, c, o]) => s += `<rect x="${X(-d)}" y="90" width="${d * 20}" height="40" fill="${c}" fill-opacity="${o}"/>`); s += `<circle cx="200" cy="110" r="10" fill="#e7b84a"/>`; s += `<text x="200" y="75" text-anchor="middle" font-size="11">cazimi ≤ 17′</text><text x="${X(-8.5)}" y="155" text-anchor="middle" font-size="11">−8°30′</text><text x="${X(8.5)}" y="155" text-anchor="middle" font-size="11">+8°30′</text><text x="${X(-17)}" y="175" text-anchor="middle" font-size="11">−17°</text><text x="${X(17)}" y="175" text-anchor="middle" font-size="11">+17°</text><text x="200" y="205" text-anchor="middle" font-size="12" style="fill:var(--ink-2)">vermelho: combustão · dourado: sob os raios</text>`; return s + '</svg>'; }, caption: 'Distâncias ao Sol na eclíptica que definem cazimi, combustão e "sob os raios" (valores tradicionais aproximados).' }],
      example: 'Saturno em Capricórnio (domicílio, +5 essencial) mas retrógrado e na casa 12 (cadente): essencialmente forte, acidentalmente fraco — tem qualidade, mas pouca capacidade de se manifestar.',
      compare: table(['', 'Essencial', 'Acidental'], [['Depende de', 'Signo e grau', 'Casa, movimento, Sol, aspectos'], ['Pergunta', 'Qual a qualidade?', 'Qual a força de ação?'], ['Exemplos', 'Domicílio, exaltação, termo', 'Angularidade, velocidade, combustão']]),
      chart: 'Avalie os dois eixos separadamente. Um planeta pode ser digno e fraco, ou débil e poderoso.',
      symbolic: 'Imagem tradicional: a dignidade essencial é o caráter da pessoa; a acidental, sua posição social e saúde momentânea.',
      summary: ['Essencial = signo/grau. Acidental = posição e movimento.', 'Angular, direto, rápido, longe da combustão = fortalecido.', 'Cazimi ≤ 17′; combusto ≤ ≈ 8°30′; sob os raios ≤ ≈ 17°.'],
      quiz: [{ t: 'mc', q: 'Qual destes é um fator de dignidade ACIDENTAL?', o: ['Estar numa casa angular', 'Estar em domicílio', 'Estar no próprio termo', 'Estar exaltado'], a: 0, e: 'Angularidade depende da posição no mapa, não do signo.', tag: 'dignidades' },
        { t: 'tf', q: 'Um planeta pode ter forte dignidade essencial e, ao mesmo tempo, fraca dignidade acidental.', a: true, e: 'São dimensões independentes: qualidade × capacidade de ação.', tag: 'dignidades' }] },
    { id: 'l5', title: 'Recepção mútua e dispositor',
      learn: ['O conceito de recepção.', 'Recepção mútua por domicílio e por exaltação.', 'Dispositor e cadeia de dispositores.'],
      def: 'Um planeta <b>recebe</b> outro quando este está num signo em que o primeiro tem dignidade. O <b>dispositor</b> de um planeta é o regente do signo onde ele está. Há <b>recepção mútua</b> quando dois planetas estão, cada um, no domicílio (ou exaltação) do outro.',
      body: '<p>Exemplo de recepção mútua por domicílio: Vênus em Áries e Marte em Libra. Cada um está na casa do outro, e a tradição considera que podem "trocar de lugar", fortalecendo-se mutuamente. Recepções mistas (domicílio de um, exaltação do outro) também são reconhecidas, com peso menor.</p><p>A <b>cadeia de dispositores</b> segue os regentes: planeta → dispositor → dispositor do dispositor… até um planeta em domicílio (dispositor final) ou um circuito fechado (recepção mútua ou ciclo maior). Detalhes no Módulo 9.</p>',
      lab: 'dignidades',
      example: 'Lua em Capricórnio e Saturno em Câncer: recepção mútua por domicílio, embora ambos estejam em detrimento — a recepção atenua a debilidade.',
      compare: table(['Conceito', 'Definição'], [['Dispositor', 'Regente do signo onde o planeta está'], ['Recepção', 'Um planeta está na dignidade de outro'], ['Recepção mútua', 'Dois planetas na dignidade um do outro']]),
      chart: 'Para cada planeta, escreva seu dispositor. Procure pares que apontem um para o outro.',
      symbolic: 'Recepção mútua: cooperação, troca de recursos, ajuda recíproca entre as funções envolvidas.',
      summary: ['Dispositor = regente do signo ocupado.', 'Recepção mútua: cada planeta no domicílio/exaltação do outro.', 'A recepção pode atenuar debilidades.'],
      quiz: [{ t: 'mc', q: 'Mercúrio em Sagitário e Júpiter em Gêmeos estão em:', o: ['Recepção mútua por domicílio', 'Exaltação mútua', 'Nenhuma relação', 'Queda mútua'], a: 0, e: 'Mercúrio rege Gêmeos e Júpiter rege Sagitário: cada um está na casa do outro (ambos também em detrimento).', tag: 'dispositores' },
        { t: 'mc', q: 'Qual o dispositor de um Sol em Touro (regência tradicional)?', o: ['Vênus', 'Marte', 'Lua', 'Sol'], a: 0, e: 'O regente de Touro é Vênus; logo, Vênus dispõe do Sol.', tag: 'dispositores' }] },
  ],
};
