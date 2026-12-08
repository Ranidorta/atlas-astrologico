import { orbitsDiagram, cycleTimeline, zodiacWheel, pt } from '../diagrams/svg.js';
import { PLANETS, P, S, SIGNS, HOUSES } from '../data/astro.js';
import { table } from '../core/util.js';

const TXT = {
  sol: { houses: 'Alegria (joy) na casa 9 (templo do deus Sol).', rel: 'Mercúrio e Vênus nunca se afastam muito dele; planetas muito próximos ficam combustos (≈ 8°30′) ou sob os raios (≈ 17°). A até ≈ 17′ estão cazimi ("no coração do Sol"), condição de força.',
    sym: 'Tradicional: rei, pai, autoridade, honra, vitalidade; luminar da seita diurna.', psy: 'Moderna: núcleo da identidade, propósito consciente, vontade, aquilo que se quer irradiar.' },
  lua: { houses: 'Alegria na casa 3 (templo da deusa Lua).', rel: 'Por ser a mais rápida, faz aspectos com todos os planetas em poucos dias; a tradição dá grande peso aos seus aspectos aplicativos.',
    sym: 'Tradicional: mãe, corpo, fortuna material, população, mudanças; luminar da seita noturna.', psy: 'Moderna: necessidades emocionais, segurança, hábitos, memória, modo de nutrir e ser nutrido.' },
  mercurio: { houses: 'Alegria na casa 1.', rel: 'Nunca a mais de ≈ 28° do Sol: só pode fazer conjunção com o Sol (nunca sextil ou mais). Adota a natureza dos planetas com que se aspecta.',
    sym: 'Tradicional: escribas, comerciantes, cálculo, linguagem, jovens.', psy: 'Moderna: modo de pensar, aprender, comunicar e conectar informações.' },
  venus: { houses: 'Alegria na casa 5.', rel: 'Nunca a mais de ≈ 47° do Sol: em relação ao Sol, só conjunção ou semissextil/semiquadratura. Benéfica menor, da seita noturna.',
    sym: 'Tradicional: amor, mulheres, prazeres, ornamentos, artes, harmonia.', psy: 'Moderna: valores, afeto, atração, estética, capacidade de relação e prazer.' },
  marte: { houses: 'Alegria na casa 6.', rel: 'Maléfico menor, da seita noturna: considerado mais problemático em mapas diurnos (fora de seita).',
    sym: 'Tradicional: guerra, cortes, febres, soldados, ferro, conflito.', psy: 'Moderna: assertividade, desejo, coragem, raiva, impulso de agir e se defender.' },
  jupiter: { houses: 'Alegria na casa 11.', rel: 'Benéfico maior, da seita diurna. Retorna ao mesmo signo a cada ≈ 12 anos.',
    sym: 'Tradicional: fortuna, justiça, religião, juízes, abundância, generosidade.', psy: 'Moderna: crescimento, confiança, busca de sentido, otimismo, excesso.' },
  saturno: { houses: 'Alegria na casa 12.', rel: 'Maléfico maior, da seita diurna: menos difícil em mapas diurnos. Retorno de Saturno aos ≈ 29–30 anos.',
    sym: 'Tradicional: velhice, limites, perdas, tempo, agricultura, frio, solidão.', psy: 'Moderna: estrutura, maturidade, responsabilidade, medo, autoridade interna.' },
  urano: { houses: 'Sem alegria (planeta moderno).', rel: 'Transpessoal: permanece ≈ 7 anos em cada signo; seu signo marca gerações. Na leitura pessoal, valoriza-se a casa e os aspectos aos planetas pessoais.',
    sym: 'Moderna (desde o séc. XIX): rupturas, invenções, revoluções, eletricidade.', psy: 'Individuação, liberdade, inconformismo, mudanças súbitas.' },
  netuno: { houses: 'Sem alegria (planeta moderno).', rel: 'Transpessoal: ≈ 14 anos por signo.',
    sym: 'Moderna: oceano, névoa, idealismo, dissolução, mística.', psy: 'Imaginação, compaixão, idealização, sensibilidade sutil, confusão.' },
  plutao: { houses: 'Sem alegria (planeta moderno).', rel: 'Transpessoal: 12 a 32 anos por signo (órbita excêntrica). Astronomicamente, planeta anão desde 2006.',
    sym: 'Moderna (desde 1930): submundo, poder, morte e renascimento.', psy: 'Transformação profunda, intensidade, controle, regeneração.' },
};

const signs = (ids) => ids ? ids.map(id => S[id].name).join(', ') : '—';

function planetLesson(p, i) {
  const t = TXT[p.id];
  const exa = p.exaltation ? `${S[p.exaltation[0]].name} (${p.exaltation[1]}°)` : 'sem consenso';
  return {
    id: 'l' + (i + 2), title: `${p.glyph} ${p.name}`,
    learn: [`Classificação astronômica e astrológica de ${p.name}.`, 'Velocidade, ciclo e retrogradação.', 'Regências e dignidades.', 'Depois: significado simbólico.'],
    def: `<b>${p.name}</b> — ${p.astro}`,
    body: `<h3>Ficha técnica</h3><div class="fiche">
      <div><small>Símbolo</small><b class="g" style="font-size:1.6rem">${p.glyph}</b></div>
      <div><small>Classificação astronômica</small><b>${p.kind}</b></div>
      <div><small>Grupo astrológico</small><b>${p.group}</b>${p.trad ? ' · tradicional' : ' · moderno'}</div>
      <div><small>Natureza astrológica</small>${p.nature}</div>
      <div><small>Função técnica</small>${p.func}</div>
      <div><small>Ciclo</small><b>${p.periodLabel}</b></div>
      <div><small>Velocidade média</small><b>${p.daily}</b></div>
      <div><small>Retrogradação</small>${p.retro}</div>
      <div><small>Domicílio (regência)</small><b>${signs(p.domicile)}</b></div>
      <div><small>Exaltação</small><b>${exa}</b></div>
      <div><small>Exílio (detrimento)</small><b>${signs(p.detriment)}</b></div>
      <div><small>Queda</small><b>${p.fall ? signs(p.fall) : 'sem consenso'}</b></div></div>
      ${p.modernNote ? `<p class="note warn"><b>Divergência entre escolas.</b> ${p.modernNote}</p>` : ''}
      <h3>Relações com casas</h3><p>${t.houses} Em qualquer casa, ${p.name} indica onde sua função se exerce; nas casas que tem ${signs(p.domicile)} na cúspide, é o <b>regente</b> da casa.</p>
      <h3>Relações com outros planetas</h3><p>${t.rel}</p>`,
    visual: [{ title: `Dignidades de ${p.name}`, svg: () => { let s = zodiacWheel({ highlight: [...(p.domicile || []), ...(p.exaltation ? [p.exaltation[0]] : [])], ticks: false });
      const mk = (ids, l, c) => (ids || []).map(id => { const [x, y] = pt(S[id].start + 15, 128); return `<circle cx="${x}" cy="${y}" r="12" fill="${c}"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="8.5" font-weight="700" style="fill:#fff">${l}</text>`; }).join('');
      return s.replace('</svg>', mk(p.domicile, 'DOM', 'var(--ok)') + mk(p.exaltation ? [p.exaltation[0]] : [], 'EXA', 'var(--c-water)') + mk(p.detriment, 'DET', 'var(--c-fire)') + mk(p.fall, 'QUE', 'var(--bad)') + `<text x="200" y="200" text-anchor="middle" dominant-baseline="central" class="gl" font-size="46" style="fill:var(--gold)">${p.glyph}</text></svg>`); },
      legend: [['var(--ok)', 'Domicílio'], ['var(--c-water)', 'Exaltação'], ['var(--c-fire)', 'Detrimento'], ['var(--bad)', 'Queda']],
      caption: `Signos em que ${p.name} é forte (domicílio, exaltação) ou debilitado (detrimento, queda). Detrimento e queda são sempre os signos opostos a domicílio e exaltação.` }],
    example: `${p.name} em ${S[p.domicile[0]].name}: está em domicílio, com dignidade essencial máxima (+5 no sistema de Lilly). ${p.name} em ${S[p.detriment[0]].name}: em detrimento (−5).`,
    compare: p.trad ? `<p>${p.name} é um planeta <b>tradicional</b> (visível a olho nu, presente em toda a técnica antiga). ${p.group === 'pessoal' ? 'Como planeta pessoal, move-se rápido e diferencia pessoas nascidas com poucos dias ou semanas de diferença.' : 'Como planeta social, liga o indivíduo a ciclos coletivos de média duração.'}</p>` : `<p>${p.name} é um planeta <b>moderno</b>, invisível a olho nu. Não tem dignidades na tradição; sua regência foi atribuída por convenção moderna.</p>`,
    chart: `Localize ${p.glyph} no mapa: anote signo, grau, casa, se está retrógrado (℞), sua dignidade essencial, a casa que rege e os aspectos que forma.`,
    symbolic: `<p><b>Simbolismo.</b> ${t.sym}</p><p><b>Interpretação psicológica.</b> ${t.psy}</p>`,
    summary: [`${p.name}: ${p.group}, ${p.trad ? 'tradicional' : 'moderno'}.`, `Ciclo: ${p.periodLabel}.`, `Domicílio: ${signs(p.domicile)}; exílio: ${signs(p.detriment)}.`, `Exaltação: ${exa}.`],
    quiz: [
      { t: 'mc', q: `Em qual signo ${p.name} está em domicílio?`, o: [S[p.domicile[0]].name, ...SIGNS.filter(s => !p.domicile.includes(s.id)).filter((_, k) => k % 3 === i % 3).slice(0, 3).map(s => s.name)], a: 0, e: `${p.name} rege ${signs(p.domicile)}.`, tag: 'planetas' },
      { t: 'mc', q: `Qual o grupo de ${p.name}?`, o: ['pessoal', 'social', 'transpessoal'].sort((a, b) => (b === p.group) - (a === p.group)), a: 0, e: `${p.name} é classificado como ${p.group}.`, tag: 'planetas' },
    ],
  };
}

export default {
  id: 'm5', n: 5, title: 'Os planetas', glyph: '♃︎',
  intro: 'Planetas são os agentes do mapa. Este módulo apresenta a classificação astronômica e astrológica de cada um, seus ciclos, velocidades, retrogradações, regências e dignidades — e somente depois seu simbolismo.',
  objectives: ['Classificar planetas em pessoais, sociais e transpessoais.', 'Conhecer ciclos e velocidades.', 'Dominar domicílios, exaltações, detrimentos e quedas.', 'Diferenciar regências tradicionais e modernas.'],
  lessons: [
    { id: 'l1', title: 'Classificação dos planetas',
      learn: ['O sentido astrológico de "planeta".', 'Luminares, interiores e exteriores.', 'Pessoais, sociais e transpessoais.', 'Benéficos, maléficos e seita.'],
      def: 'Em astrologia, <b>planeta</b> (do grego <i>planētēs</i>, "errante") designa os astros que se movem em relação às estrelas fixas. Por isso o Sol e a Lua são incluídos, embora astronomicamente sejam uma estrela e um satélite.',
      body: `<ul><li><b>Luminares</b>: Sol e Lua.</li><li><b>Interiores</b> (órbita entre a Terra e o Sol): Mercúrio, Vênus.</li><li><b>Exteriores</b>: Marte, Júpiter, Saturno, Urano, Netuno, Plutão.</li></ul>
<p><b>Classificação moderna por velocidade:</b></p><ul><li><b>Pessoais</b>: Sol, Lua, Mercúrio, Vênus, Marte — rápidos, individualizam o mapa.</li><li><b>Sociais</b>: Júpiter, Saturno — ciclos de 12 e 29 anos, ligam o indivíduo à sociedade.</li><li><b>Transpessoais</b> (geracionais): Urano, Netuno, Plutão.</li></ul>
<p><b>Classificação tradicional:</b> benéficos (Júpiter maior, Vênus menor), maléficos (Saturno maior, Marte menor), luminares e Mercúrio (neutro). <b>Seita</b>: diurna (Sol, Júpiter, Saturno) e noturna (Lua, Vênus, Marte); Mercúrio muda de seita conforme se é estrela da manhã ou da tarde.</p>
<p>A <b>ordem caldaica</b> (do mais lento ao mais rápido): Saturno, Júpiter, Marte, Sol, Vênus, Mercúrio, Lua — base das faces e dos dias da semana.</p>`,
      visual: [{ title: 'Órbitas (esquema heliocêntrico)', svg: orbitsDiagram, legend: [['var(--c-fire)', 'Rochosos'], ['var(--gold)', 'Gigantes gasosos'], ['var(--c-water)', 'Gigantes de gelo / Plutão']], caption: 'Representação esquemática da ordem das órbitas. As distâncias reais não estão em escala.' }],
      example: 'Duas pessoas nascidas com 3 dias de diferença terão Lua em signos diferentes, mas o mesmo Saturno, Urano, Netuno e Plutão.',
      compare: table(['Planeta', 'Moderno', 'Tradicional', 'Seita'], PLANETS.map(p => [`<span class="g">${p.glyph}</span> ${p.name}`, p.group, { sol: 'luminar', lua: 'luminar', mercurio: 'neutro', venus: 'benéfico menor', marte: 'maléfico menor', jupiter: 'benéfico maior', saturno: 'maléfico maior' }[p.id] || '— (não existe)', { sol: 'diurna', lua: 'noturna', mercurio: 'variável', venus: 'noturna', marte: 'noturna', jupiter: 'diurna', saturno: 'diurna' }[p.id] || '—'])),
      chart: 'Pergunte primeiro se o mapa é diurno (Sol acima do horizonte, casas 7–12) ou noturno. Isso muda o peso dos benéficos e maléficos na técnica tradicional.',
      symbolic: 'Benéfico e maléfico descrevem efeitos tradicionais de facilitar ou dificultar; a leitura moderna evita esses termos e fala de funções psicológicas.',
      summary: ['"Planeta" = astro errante, incluindo Sol e Lua.', 'Pessoais / sociais / transpessoais (moderno).', 'Benéficos, maléficos, luminares e Mercúrio (tradicional).', 'Seita diurna: Sol, Júpiter, Saturno. Noturna: Lua, Vênus, Marte.'],
      quiz: [
        { t: 'mc', q: 'Por que o Sol é chamado de "planeta" em astrologia?', o: ['Porque "planeta" significa astro errante, que se move em relação às estrelas', 'Porque é um planeta astronômico', 'Por erro de tradução moderno', 'Porque orbita a Terra'], a: 0, e: 'O termo grego planētēs significa "errante".', tag: 'planetas' },
        { t: 'match', q: 'Associe cada planeta à sua classificação tradicional', pairs: [['Júpiter', 'Benéfico maior'], ['Vênus', 'Benéfico menor'], ['Saturno', 'Maléfico maior'], ['Marte', 'Maléfico menor']], e: 'Classificação clássica de benéficos e maléficos.', tag: 'planetas' },
        { t: 'mc', q: 'Quais planetas pertencem à seita diurna?', o: ['Sol, Júpiter, Saturno', 'Lua, Vênus, Marte', 'Sol, Vênus, Marte', 'Mercúrio, Júpiter, Lua'], a: 0, e: 'A seita diurna é liderada pelo Sol e inclui Júpiter e Saturno.', tag: 'planetas' },
      ] },
    ...PLANETS.map(planetLesson),
    { id: 'l12', title: 'Ciclos planetários e retrogradações',
      learn: ['Comparar os ciclos de todos os planetas.', 'Relacionar ciclo, velocidade e permanência em signo.'],
      def: 'O <b>ciclo sideral</b> de um planeta é o tempo para percorrer os 360° do zodíaco (aproximadamente seu período orbital, visto da Terra). O <b>ciclo sinódico</b> é o intervalo entre duas conjunções sucessivas com o Sol.',
      body: '<p>Quanto maior o ciclo, mais tempo o planeta fica em cada signo e mais "coletiva" se torna sua posição por signo. Mercúrio e Vênus são exceção ao raciocínio pelo período orbital: vistos da Terra, eles acompanham o Sol e, em média, levam cerca de um ano para percorrer o zodíaco.</p>',
      visual: [{ title: 'Linha do tempo dos ciclos planetários', svg: cycleTimeline, legend: [['var(--gold)', 'Tradicionais'], ['var(--c-water)', 'Modernos']], caption: 'Escala logarítmica. Lua: período sideral; Sol: ano trópico; demais: período orbital.' }],
      compare: table(['Planeta', 'Ciclo', 'Tempo médio por signo', 'Retrogradação'], PLANETS.map(p => [`<span class="g">${p.glyph}</span> ${p.name}`, p.periodLabel, { sol: '≈ 30 dias', lua: '≈ 2,3 dias', mercurio: 'média ≈ 1 mês (acompanha o Sol; até ≈ 2 meses quando retrógrado)', venus: 'média ≈ 1 mês (acompanha o Sol; até ≈ 4 meses quando retrógrada)', marte: '≈ 1,5 a 2 meses (até ≈ 6 meses quando retrógrado)' }[p.id] || `≈ ${(p.period / 365.25 / 12).toFixed(1).replace('.', ',')} anos`, p.retro])),
      example: 'Saturno leva ≈ 29,5 anos para dar a volta: o "retorno de Saturno" ocorre por volta dos 29–30 anos de idade.',
      chart: 'Para planetas lentos, priorize casa e aspectos; para planetas rápidos, o signo também é muito individual.',
      summary: ['Ciclo sideral = volta completa no zodíaco.', 'Planetas lentos ficam anos em cada signo.', 'Mercúrio e Vênus têm tempo variável por signo por causa das retrogradações.'],
      quiz: [{ t: 'mc', q: 'Aproximadamente quanto tempo Júpiter permanece em cada signo?', o: ['1 ano', '1 mês', '2,5 anos', '7 anos'], a: 0, e: 'Ciclo de ≈ 12 anos ÷ 12 signos ≈ 1 ano por signo.', tag: 'planetas' }] },
    { id: 'l13', title: 'Regências tradicionais × modernas',
      learn: ['O esquema tradicional das regências.', 'As regências modernas e sua história.', 'Como lidar com as duas convenções.'],
      def: 'O <b>esquema tradicional</b> atribui aos luminares um signo cada (Sol–Leão, Lua–Câncer) e aos outros cinco planetas dois signos cada, em ordem de distância (ordem caldaica) a partir dos luminares. O <b>esquema moderno</b> reatribui Escorpião a Plutão, Aquário a Urano e Peixes a Netuno.',
      body: `<p>Disposição tradicional (descrita por Ptolomeu): a partir do par Câncer–Leão, avançando nos dois sentidos, encontramos Mercúrio (Gêmeos/Virgem), Vênus (Touro/Libra), Marte (Áries/Escorpião), Júpiter (Peixes/Sagitário) e Saturno (Aquário/Capricórnio). Saturno, o mais lento e "frio", fica oposto aos luminares.</p>
<p>As regências modernas foram propostas após a descoberta dos planetas (Urano 1781, Netuno 1846, Plutão 1930) e se consolidaram no séc. XX. Hoje coexistem duas práticas: astrólogos tradicionais usam apenas os 7 regentes; muitos modernos usam os novos regentes, às vezes mantendo os antigos como corregentes.</p>`,
      visual: [{ title: 'Esquema tradicional das regências', svg: () => { let s = zodiacWheel({ ticks: false }); let add = ''; SIGNS.forEach(sg => { const [x, y] = pt(sg.start + 15, 122); add += `<circle cx="${x}" cy="${y}" r="12" fill="var(--paper)" stroke="var(--gold)"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="13">${P[sg.ruler].glyph}</text>`; }); return s.replace('</svg>', add + '</svg>'); }, caption: 'O regente tradicional de cada signo. Observe a simetria em relação ao eixo Câncer/Leão – Capricórnio/Aquário.' }],
      compare: table(['Signo', 'Tradicional', 'Moderno'], SIGNS.map(s => [`<span class="g">${s.glyph}</span> ${s.name}`, P[s.ruler].name, s.rulerMod ? `<b>${P[s.rulerMod].name}</b>` : P[s.ruler].name])),
      example: 'Ascendente em Aquário: regente tradicional Saturno; regente moderno Urano. A análise do "regente do mapa" muda conforme a convenção — declare a sua.',
      chart: 'Neste curso, cadeias de dispositores e dignidades usam o sistema tradicional, salvo indicação. Os laboratórios permitem alternar.',
      symbolic: 'Defensores modernos argumentam afinidade simbólica (Netuno–Peixes: dissolução); tradicionalistas argumentam coerência geométrica do esquema original.',
      summary: ['Tradicional: 7 planetas, simetria em torno de Câncer/Leão.', 'Moderno: Plutão–Escorpião, Urano–Aquário, Netuno–Peixes.', 'Declare a convenção usada.'],
      quiz: [
        { t: 'match', q: 'Associe o signo ao regente moderno', pairs: [['Escorpião', 'Plutão'], ['Aquário', 'Urano'], ['Peixes', 'Netuno'], ['Áries', 'Marte']], e: 'Somente Escorpião, Aquário e Peixes mudam de regente na astrologia moderna.', tag: 'regencias' },
        { t: 'mc', q: 'Qual planeta rege Aquário no sistema tradicional?', o: ['Saturno', 'Urano', 'Júpiter', 'Mercúrio'], a: 0, e: 'Saturno rege Capricórnio (noturno) e Aquário (diurno).', tag: 'regencias' },
      ] },
  ],
};
