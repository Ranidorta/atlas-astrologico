import { zodiacWheel, ELEMENT_LEGEND } from '../diagrams/svg.js';
import { SIGNS, S, P, ELEMENTS, MODALITIES, POLARITIES, dignitiesOfSign, opposite, signRelation, TRIPLICITY, FACES } from '../data/astro.js';
import { table } from '../core/util.js';

const TXT = {
  aries: { struct: 'Primeiro signo; começa no equinócio de março. Cardinal de fogo: a qualidade quente e seca no seu momento de início. Domicílio de Marte e exaltação do Sol (19°).',
    sym: 'Carneiro. Tradicionalmente o "início" do zodíaco, signo da cabeça e do impulso. Ptolomeu o descreve como signo equinocial e tropical.',
    psy: 'Iniciativa, coragem, franqueza, necessidade de autonomia; impaciência e reatividade quando a energia não é canalizada.' },
  touro: { struct: 'Fixo de terra: frio e seco estabilizado no meio da estação. Domicílio de Vênus e exaltação da Lua (3°).',
    sym: 'Touro. Fertilidade, posse, a terra cultivada e os bens materiais.',
    psy: 'Constância, sensorialidade, paciência, busca de segurança e valor; resistência à mudança.' },
  gemeos: { struct: 'Mutável de ar: quente e úmido em transição. Signo "bicorpóreo" (duplo). Domicílio de Mercúrio.',
    sym: 'Gêmeos. Dualidade, troca, mensagens, vizinhança.',
    psy: 'Curiosidade, versatilidade, fluência verbal, pensamento associativo; dispersão.' },
  cancer: { struct: 'Cardinal de água: começa no solstício de junho. Domicílio da Lua, exaltação de Júpiter (15°), queda de Marte.',
    sym: 'Caranguejo. Casa, origem, proteção, o que nutre.',
    psy: 'Sensibilidade, memória afetiva, cuidado, necessidade de pertencimento; defensividade.' },
  leao: { struct: 'Fixo de fogo: quente e seco estabilizado. Único domicílio do Sol.',
    sym: 'Leão. Realeza, centralidade, coração, o brilho do verão setentrional.',
    psy: 'Expressão criativa, generosidade, dignidade, desejo de reconhecimento; orgulho.' },
  virgem: { struct: 'Mutável de terra. Domicílio e exaltação de Mercúrio (15°); queda de Vênus. Signo bicorpóreo.',
    sym: 'A virgem com a espiga: colheita, triagem, o trabalho de separar e ordenar.',
    psy: 'Análise, precisão, senso de utilidade, aperfeiçoamento; autocrítica.' },
  libra: { struct: 'Cardinal de ar: começa no equinócio de setembro. Domicílio de Vênus, exaltação de Saturno (21°), queda do Sol.',
    sym: 'A balança: igualdade entre dia e noite, medida, justiça, contrato.',
    psy: 'Busca de equilíbrio, diplomacia, estética, orientação para o outro; indecisão.' },
  escorpiao: { struct: 'Fixo de água. Domicílio tradicional de Marte (noturno); regência moderna de Plutão. Queda da Lua.',
    sym: 'Escorpião. Veneno e defesa, o que está oculto, a decomposição que fertiliza.',
    psy: 'Intensidade, profundidade emocional, lealdade, poder de regeneração; controle e desconfiança.' },
  sagitario: { struct: 'Mutável de fogo. Domicílio de Júpiter (diurno). Signo bicorpóreo (meio humano, meio animal).',
    sym: 'O arqueiro-centauro: a flecha dirigida ao longe, viagens, doutrina.',
    psy: 'Busca de sentido, entusiasmo, franqueza, visão ampla; exagero.' },
  capricornio: { struct: 'Cardinal de terra: começa no solstício de dezembro. Domicílio de Saturno, exaltação de Marte (28°), queda de Júpiter.',
    sym: 'A cabra-peixe: subir a montanha, tempo, tradição, autoridade.',
    psy: 'Responsabilidade, ambição de longo prazo, disciplina, pragmatismo; rigidez.' },
  aquario: { struct: 'Fixo de ar. Domicílio tradicional de Saturno (diurno); regência moderna de Urano. Detrimento do Sol.',
    sym: 'O aguadeiro: a água distribuída a todos, coletividade, princípios.',
    psy: 'Pensamento independente, ideais coletivos, originalidade, desapego; distanciamento.' },
  peixes: { struct: 'Mutável de água. Domicílio tradicional de Júpiter (noturno); regência moderna de Netuno. Exaltação de Vênus (27°), queda e detrimento de Mercúrio.',
    sym: 'Dois peixes ligados por um fio: fim do ciclo, dissolução, o oceano.',
    psy: 'Empatia, imaginação, receptividade, espiritualidade; difusão de limites.' },
};

const pl = (ids) => ids.length ? ids.map(id => `<span class="g">${P[id].glyph}</span> ${P[id].name}`).join(', ') : '—';

function signLesson(s) {
  const d = dignitiesOfSign(s.id), opp = opposite(s.id), t = TXT[s.id], tri = TRIPLICITY[s.element];
  const exDeg = d.exaltation.length ? ` (${P[d.exaltation[0]].exaltation[1]}°)` : '';
  const sameEl = SIGNS.filter(x => x.element === s.element && x.id !== s.id).map(x => x.name).join(' e ');
  const sq = SIGNS.filter(x => signRelation(s.id, x.id).n === 3).map(x => x.name).join(' e ');
  const sx = SIGNS.filter(x => signRelation(s.id, x.id).n === 2).map(x => x.name).join(' e ');
  const av = SIGNS.filter(x => [1, 5].includes(signRelation(s.id, x.id).n)).map(x => x.name).join(', ');
  return {
    id: 'l' + (s.index + 2), title: `${s.glyph} ${s.name}`,
    learn: [`A ficha técnica completa de ${s.name}.`, 'Suas relações geométricas com os outros signos.', 'Somente depois: simbolismo e interpretação.'],
    def: `<b>${s.name}</b> é o ${s.index + 1}º signo do zodíaco tropical, ocupando de <b>${s.start}° a ${s.end}°</b> de longitude eclíptica. É um signo de <b>${ELEMENTS[s.element].name.toLowerCase()}</b>, <b>${MODALITIES[s.modality].name.toLowerCase()}</b> e de polaridade <b>${POLARITIES[s.polarity].name.toLowerCase()}</b>.`,
    body: `<h3>Ficha técnica</h3><div class="fiche">
      <div><small>Símbolo</small><b class="g" style="font-size:1.6rem">${s.glyph}</b></div>
      <div><small>Posição</small><b>${s.start}°–${s.end}°</b></div>
      <div><small>Elemento</small><b>${ELEMENTS[s.element].name}</b> (${ELEMENTS[s.element].qualities})</div>
      <div><small>Modalidade</small><b>${MODALITIES[s.modality].name}</b></div>
      <div><small>Polaridade</small><b>${POLARITIES[s.polarity].name}</b></div>
      <div><small>Regente tradicional</small><b>${pl([s.ruler])}</b></div>
      <div><small>Regente moderno</small><b>${s.rulerMod ? pl([s.rulerMod]) : 'o mesmo'}</b></div>
      <div><small>Domicílio de</small><b>${pl(d.domicile)}</b></div>
      <div><small>Exaltação de</small><b>${pl(d.exaltation)}${exDeg}</b></div>
      <div><small>Exílio (detrimento) de</small><b>${pl(d.detriment)}</b></div>
      <div><small>Queda de</small><b>${pl(d.fall)}</b></div>
      <div><small>Signo oposto</small><b>${opp.glyph} ${opp.name}</b></div>
      <div><small>Regentes da triplicidade</small><b>dia ${P[tri.day].name} · noite ${P[tri.night].name}</b> · part. ${P[tri.part].name}</div>
      <div><small>Faces (decanatos)</small><b>${FACES[s.id].map(id => P[id].name).join(' · ')}</b></div>
      <div><small>Parte do corpo (melotesia)</small><b>${s.bodyPart}</b></div></div>
      <h3>Relações geométricas</h3>
      <ul><li><b>Trígono</b> (mesmo elemento): ${sameEl}.</li><li><b>Quadratura</b> (mesma modalidade): ${sq}.</li><li><b>Sextil</b>: ${sx}.</li><li><b>Oposição</b>: ${opp.name}.</li><li><b>Aversão</b> (sem aspecto tradicional): ${av}.</li></ul>
      <h3>Características estruturais</h3><p>${t.struct}</p>`,
    visual: [{ title: `${s.name} no círculo zodiacal`, svg: () => zodiacWheel({ highlight: [s.id, ...SIGNS.filter(x => x.element === s.element).map(x => x.id)], degreeLabels: true }), legend: ELEMENT_LEGEND, caption: `${s.name} e os outros signos do seu elemento (trígonos), destacados no círculo de 360°.` }],
    example: `Um planeta a ${s.start + 12}° de longitude está a 12° de ${s.name}. Ele "vê" por trígono ${sameEl}, por quadratura ${sq} e por oposição ${opp.name}.`,
    compare: `<p>Não confunda ${s.name} com o signo oposto, ${opp.name}: compartilham modalidade (${MODALITIES[s.modality].name.toLowerCase()}) e polaridade, mas não o elemento. Também não confunda o signo ${s.name} com a <b>casa ${s.index + 1}</b>: o signo é qualidade da eclíptica; a casa é setor local do mapa (Módulo 7).</p>`,
    chart: `Procure no anel externo o símbolo ${s.glyph}. Planetas ali recebem a qualidade de ${s.name}; seu regente, ${P[s.ruler].name}, será o <b>dispositor</b> desses planetas (Módulo 9). Veja também qual casa tem ${s.name} na cúspide.`,
    symbolic: `<p><b>Simbolismo tradicional.</b> ${t.sym}</p><p><b>Interpretação psicológica (moderna).</b> ${t.psy}</p><p class="small">Esses significados são tendências que dependem do planeta, da casa, do regente e dos aspectos — nunca descrições isoladas de uma pessoa.</p>`,
    summary: [`${s.name}: ${s.start}°–${s.end}°.`, `${ELEMENTS[s.element].name}, ${MODALITIES[s.modality].name.toLowerCase()}, ${POLARITIES[s.polarity].name.toLowerCase()}.`, `Regente: ${P[s.ruler].name}${s.rulerMod ? ` (moderno: ${P[s.rulerMod].name})` : ''}.`, `Oposto: ${opp.name}.`, d.exaltation.length ? `Exaltação de ${P[d.exaltation[0]].name}; queda de ${d.fall.map(x => P[x].name).join(', ') || '—'}.` : `Queda de ${d.fall.map(x => P[x].name).join(', ') || 'nenhum planeta tradicional'}.`],
    quiz: [
      { t: 'mc', q: `Qual é o regente tradicional de ${s.name}?`, o: [P[s.ruler].name, ...['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno'].filter(x => x !== s.ruler).slice(0, 3).map(x => P[x].name)], a: 0, e: `${P[s.ruler].name} rege ${s.name} no sistema tradicional${s.rulerMod ? `; a astrologia moderna atribui ${P[s.rulerMod].name}` : ''}.`, tag: 'signos' },
      { t: 'mc', q: `Qual é o signo oposto a ${s.name}?`, o: [opp.name, ...SIGNS.filter(x => x.id !== opp.id && x.id !== s.id).slice(0, 3).map(x => x.name)], a: 0, e: `Somando 180°: ${s.start}° + 180° = ${(s.start + 180) % 360}°, início de ${opp.name}.`, tag: 'relacoes' },
    ],
  };
}

export default {
  id: 'm3', n: 3, title: 'Os doze signos', glyph: '♌︎',
  intro: 'Cada signo é estudado em duas etapas: primeiro a ficha técnica (posição, classificação, regentes, dignidades, relações geométricas); depois o simbolismo tradicional e a leitura psicológica moderna.',
  objectives: ['Memorizar a ficha técnica dos 12 signos.', 'Derivar relações geométricas de cada signo.', 'Separar estrutura de interpretação.'],
  lessons: [
    { id: 'l1', title: 'Como ler a ficha técnica de um signo',
      learn: ['Os campos de uma ficha técnica.', 'De onde vem cada informação.'],
      def: 'A <b>ficha técnica</b> reúne as propriedades estruturais de um signo, que podem ser derivadas da geometria do zodíaco e das regências — sem nenhuma interpretação psicológica.',
      body: `<p>Campos e sua origem:</p>${table(['Campo', 'Origem'], [['Posição angular', 'Índice × 30°'], ['Elemento / modalidade / polaridade', 'Ciclos de 4, 3 e 2 (Módulo 2)'], ['Regente', 'Esquema tradicional das regências (Thema Mundi / Ptolomeu)'], ['Exaltação e queda', 'Tradição helenística; graus de exaltação de origem babilônica'], ['Detrimento', 'Signo oposto ao domicílio'], ['Triplicidade e faces', 'Dignidades menores (Módulo 6)'], ['Relações geométricas', 'Contagem de signos']])}`,
      visual: [{ title: 'Os doze signos', svg: () => zodiacWheel({ degreeLabels: true }), legend: ELEMENT_LEGEND, caption: 'Cores indicam o elemento. Toque nas aulas seguintes para estudar cada signo.' }],
      summary: ['Ficha técnica = estrutura derivável.', 'Interpretação vem depois e depende do contexto.'], quiz: [] },
    ...SIGNS.map(signLesson),
  ],
};
