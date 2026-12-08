// =====================================================================
// ATLAS ASTROLÓGICO — Dados astrológicos estruturais
// Fonte única de verdade para signos, planetas, aspectos, casas e
// dignidades. A interface nunca "inventa" dados: tudo vem daqui.
// =====================================================================

// U+FE0E força apresentação em texto (evita emojis coloridos no iOS)
const T = '︎';

export const ELEMENTS = {
  fogo:  { id: 'fogo',  name: 'Fogo',  qualities: 'quente e seco',  color: 'var(--c-fire)' },
  terra: { id: 'terra', name: 'Terra', qualities: 'frio e seco',    color: 'var(--c-earth)' },
  ar:    { id: 'ar',    name: 'Ar',    qualities: 'quente e úmido', color: 'var(--c-air)' },
  agua:  { id: 'agua',  name: 'Água',  qualities: 'frio e úmido',   color: 'var(--c-water)' },
};

export const MODALITIES = {
  cardinal: { id: 'cardinal', name: 'Cardinal', alt: 'móvel / cardeal', season: 'início da estação' },
  fixo:     { id: 'fixo',     name: 'Fixo',     alt: 'fixo / sólido',   season: 'meio da estação' },
  mutavel:  { id: 'mutavel',  name: 'Mutável',  alt: 'mutável / bicorpóreo / comum', season: 'fim da estação' },
};

export const POLARITIES = {
  pos: { id: 'pos', name: 'Positiva', alt: 'masculina / diurna / yang (terminologia tradicional)' },
  neg: { id: 'neg', name: 'Negativa', alt: 'feminina / noturna / yin (terminologia tradicional)' },
};

// Planetas ---------------------------------------------------------------
export const PLANETS = [
  { id: 'sol', name: 'Sol', glyph: '☉' + T, kind: 'luminar', group: 'pessoal', trad: true,
    astro: 'Estrela (anã amarela, tipo espectral G2V). Em astrologia é chamado de "planeta" no sentido antigo de astro errante (planetes = "errante").',
    nature: 'Quente e seco (moderadamente); diurno; benéfico por aspecto, maléfico por proximidade (combustão).',
    func: 'Princípio de centro, identidade, vitalidade e autoridade. Tecnicamente é o regente da seita diurna.',
    period: 365.256, periodLabel: '≈ 1 ano (movimento aparente pela eclíptica)', daily: '≈ 0°59′ por dia',
    retro: 'Nunca retrógrado (o movimento aparente do Sol é sempre direto).',
    domicile: ['leao'], exaltation: ['aries', 19], detriment: ['aquario'], fall: ['libra'] },
  { id: 'lua', name: 'Lua', glyph: '☽' + T, kind: 'luminar', group: 'pessoal', trad: true,
    astro: 'Satélite natural da Terra. Período sideral ≈ 27,32 dias; período sinódico (lunação) ≈ 29,53 dias.',
    nature: 'Fria e úmida; noturna; regente da seita noturna.',
    func: 'Princípio de receptividade, reflexo, ritmo, corpo e necessidades. Mais rápida entre os astros clássicos.',
    period: 27.32, periodLabel: '≈ 27,3 dias (sideral) / 29,5 dias (sinódico)', daily: '≈ 12° a 15° por dia',
    retro: 'Nunca retrógrada.',
    domicile: ['cancer'], exaltation: ['touro', 3], detriment: ['capricornio'], fall: ['escorpiao'] },
  { id: 'mercurio', name: 'Mercúrio', glyph: '☿' + T, kind: 'planeta interior', group: 'pessoal', trad: true,
    astro: 'Planeta rochoso interior; nunca se afasta mais de ≈ 28° do Sol (elongação máxima).',
    nature: 'Neutro/variável: assume a natureza dos planetas com os quais se relaciona; diurno quando oriental, noturno quando ocidental.',
    func: 'Princípio de linguagem, cálculo, classificação, comércio e mediação.',
    period: 87.97, periodLabel: '≈ 88 dias (órbita); ciclo sinódico ≈ 116 dias', daily: 'de 0° a ≈ 2°12′ por dia',
    retro: 'Retrógrado ≈ 3 vezes por ano, por cerca de 3 semanas cada vez.',
    domicile: ['gemeos', 'virgem'], exaltation: ['virgem', 15], detriment: ['sagitario', 'peixes'], fall: ['peixes'] },
  { id: 'venus', name: 'Vênus', glyph: '♀' + T, kind: 'planeta interior', group: 'pessoal', trad: true,
    astro: 'Planeta rochoso interior; elongação máxima ≈ 47° do Sol.',
    nature: 'Fria e úmida (temperada); noturna; benéfica menor.',
    func: 'Princípio de atração, valor, harmonia, prazer e vínculo.',
    period: 224.7, periodLabel: '≈ 225 dias (órbita); ciclo sinódico ≈ 584 dias', daily: 'de 0° a ≈ 1°15′ por dia',
    retro: 'Retrógrada a cada ≈ 19 meses, por cerca de 40 a 43 dias.',
    domicile: ['touro', 'libra'], exaltation: ['peixes', 27], detriment: ['escorpiao', 'aries'], fall: ['virgem'] },
  { id: 'marte', name: 'Marte', glyph: '♂' + T, kind: 'planeta exterior', group: 'pessoal', trad: true,
    astro: 'Planeta rochoso exterior; período orbital ≈ 1,88 ano.',
    nature: 'Quente e seco (excessivamente); noturno; maléfico menor.',
    func: 'Princípio de separação, corte, ação, desejo e defesa.',
    period: 686.98, periodLabel: '≈ 1,88 ano (687 dias); ciclo sinódico ≈ 780 dias', daily: 'até ≈ 0°47′ por dia',
    retro: 'Retrógrado a cada ≈ 26 meses, por cerca de 2 a 2,5 meses.',
    domicile: ['aries', 'escorpiao'], exaltation: ['capricornio', 28], detriment: ['libra', 'touro'], fall: ['cancer'] },
  { id: 'jupiter', name: 'Júpiter', glyph: '♃' + T, kind: 'gigante gasoso', group: 'social', trad: true,
    astro: 'Gigante gasoso; período orbital ≈ 11,86 anos.',
    nature: 'Quente e úmido (temperado); diurno; benéfico maior.',
    func: 'Princípio de expansão, significado, lei, fé e crescimento.',
    period: 4332.6, periodLabel: '≈ 11,86 anos (≈ 1 ano por signo)', daily: 'até ≈ 0°14′ por dia',
    retro: 'Retrógrado cerca de 4 meses por ano.',
    domicile: ['sagitario', 'peixes'], exaltation: ['cancer', 15], detriment: ['gemeos', 'virgem'], fall: ['capricornio'] },
  { id: 'saturno', name: 'Saturno', glyph: '♄' + T, kind: 'gigante gasoso', group: 'social', trad: true,
    astro: 'Gigante gasoso; período orbital ≈ 29,46 anos; o planeta mais distante visível a olho nu.',
    nature: 'Frio e seco (excessivamente); diurno; maléfico maior.',
    func: 'Princípio de limite, estrutura, tempo, responsabilidade e contração.',
    period: 10759.2, periodLabel: '≈ 29,5 anos (≈ 2,5 anos por signo)', daily: 'até ≈ 0°08′ por dia',
    retro: 'Retrógrado cerca de 4,5 meses por ano.',
    domicile: ['capricornio', 'aquario'], exaltation: ['libra', 21], detriment: ['cancer', 'leao'], fall: ['aries'] },
  { id: 'urano', name: 'Urano', glyph: '♅' + T, kind: 'gigante de gelo', group: 'transpessoal', trad: false,
    astro: 'Gigante de gelo descoberto em 1781 (W. Herschel); período orbital ≈ 84 anos.',
    nature: 'Atribuição moderna: ruptura, súbito, eletricidade. Não pertence ao sistema tradicional.',
    func: 'Princípio moderno de ruptura, liberdade, inovação e despertar.',
    period: 30687, periodLabel: '≈ 84 anos (≈ 7 anos por signo)', daily: 'até ≈ 0°04′ por dia',
    retro: 'Retrógrado cerca de 5 meses por ano.',
    domicile: ['aquario'], exaltation: null, detriment: ['leao'], fall: null,
    modernNote: 'Exaltação em Escorpião é proposta por alguns autores modernos, sem consenso.' },
  { id: 'netuno', name: 'Netuno', glyph: '♆' + T, kind: 'gigante de gelo', group: 'transpessoal', trad: false,
    astro: 'Gigante de gelo descoberto em 1846; período orbital ≈ 164,8 anos.',
    nature: 'Atribuição moderna: dissolução, permeabilidade. Não pertence ao sistema tradicional.',
    func: 'Princípio moderno de dissolução, ideal, imaginação e transcendência.',
    period: 60190, periodLabel: '≈ 165 anos (≈ 14 anos por signo)', daily: 'até ≈ 0°02′ por dia',
    retro: 'Retrógrado cerca de 5 meses por ano.',
    domicile: ['peixes'], exaltation: null, detriment: ['virgem'], fall: null,
    modernNote: 'Exaltações em Leão ou Câncer foram propostas por autores modernos, sem consenso.' },
  { id: 'plutao', name: 'Plutão', glyph: '♇' + T, kind: 'planeta anão (desde 2006, IAU)', group: 'transpessoal', trad: false,
    astro: 'Descoberto em 1930; reclassificado como planeta anão pela União Astronômica Internacional em 2006. Órbita excêntrica de ≈ 248 anos.',
    nature: 'Atribuição moderna: intensidade, transformação. Não pertence ao sistema tradicional.',
    func: 'Princípio moderno de poder, profundidade, morte e regeneração.',
    period: 90560, periodLabel: '≈ 248 anos (de ≈ 12 a ≈ 32 anos por signo, por causa da excentricidade)', daily: 'até ≈ 0°02′ por dia',
    retro: 'Retrógrado cerca de 5 a 6 meses por ano.',
    domicile: ['escorpiao'], exaltation: null, detriment: ['touro'], fall: null,
    modernNote: 'Exaltações em Áries, Leão ou Escorpião foram propostas por autores modernos, sem consenso.' },
];
export const P = Object.fromEntries(PLANETS.map(p => [p.id, p]));
export const TRAD_PLANETS = PLANETS.filter(p => p.trad);

// Signos -----------------------------------------------------------------
export const SIGNS = [
  { id: 'aries',       name: 'Áries',       glyph: '♈' + T, element: 'fogo',  modality: 'cardinal', polarity: 'pos', ruler: 'marte',    rulerMod: null,     bodyPart: 'cabeça' },
  { id: 'touro',       name: 'Touro',       glyph: '♉' + T, element: 'terra', modality: 'fixo',     polarity: 'neg', ruler: 'venus',    rulerMod: null,     bodyPart: 'pescoço e garganta' },
  { id: 'gemeos',      name: 'Gêmeos',      glyph: '♊' + T, element: 'ar',    modality: 'mutavel',  polarity: 'pos', ruler: 'mercurio', rulerMod: null,     bodyPart: 'ombros, braços e mãos' },
  { id: 'cancer',      name: 'Câncer',      glyph: '♋' + T, element: 'agua',  modality: 'cardinal', polarity: 'neg', ruler: 'lua',      rulerMod: null,     bodyPart: 'peito e estômago' },
  { id: 'leao',        name: 'Leão',        glyph: '♌' + T, element: 'fogo',  modality: 'fixo',     polarity: 'pos', ruler: 'sol',      rulerMod: null,     bodyPart: 'coração e costas' },
  { id: 'virgem',      name: 'Virgem',      glyph: '♍' + T, element: 'terra', modality: 'mutavel',  polarity: 'neg', ruler: 'mercurio', rulerMod: null,     bodyPart: 'intestinos' },
  { id: 'libra',       name: 'Libra',       glyph: '♎' + T, element: 'ar',    modality: 'cardinal', polarity: 'pos', ruler: 'venus',    rulerMod: null,     bodyPart: 'rins e região lombar' },
  { id: 'escorpiao',   name: 'Escorpião',   glyph: '♏' + T, element: 'agua',  modality: 'fixo',     polarity: 'neg', ruler: 'marte',    rulerMod: 'plutao', bodyPart: 'órgãos genitais' },
  { id: 'sagitario',   name: 'Sagitário',   glyph: '♐' + T, element: 'fogo',  modality: 'mutavel',  polarity: 'pos', ruler: 'jupiter',  rulerMod: null,     bodyPart: 'quadris e coxas' },
  { id: 'capricornio', name: 'Capricórnio', glyph: '♑' + T, element: 'terra', modality: 'cardinal', polarity: 'neg', ruler: 'saturno',  rulerMod: null,     bodyPart: 'joelhos' },
  { id: 'aquario',     name: 'Aquário',     glyph: '♒' + T, element: 'ar',    modality: 'fixo',     polarity: 'pos', ruler: 'saturno',  rulerMod: 'urano',  bodyPart: 'tornozelos' },
  { id: 'peixes',      name: 'Peixes',      glyph: '♓' + T, element: 'agua',  modality: 'mutavel',  polarity: 'neg', ruler: 'jupiter',  rulerMod: 'netuno', bodyPart: 'pés' },
].map((s, i) => ({ ...s, index: i, start: i * 30, end: i * 30 + 30 }));
export const S = Object.fromEntries(SIGNS.map(s => [s.id, s]));

export const signAt = (lon) => SIGNS[Math.floor(norm(lon) / 30)];
export const opposite = (signId) => SIGNS[(S[signId].index + 6) % 12];

// Dignidades tradicionais derivadas dos planetas (exaltações com graus clássicos)
export function dignitiesOfSign(signId) {
  const out = { domicile: [], exaltation: [], detriment: [], fall: [] };
  for (const p of PLANETS) {
    if (p.domicile?.includes(signId)) out.domicile.push(p.id);
    if (p.exaltation && p.exaltation[0] === signId) out.exaltation.push(p.id);
    if (p.detriment?.includes(signId)) out.detriment.push(p.id);
    if (p.fall?.includes(signId)) out.fall.push(p.id);
  }
  return out;
}

// Triplicidades (esquema doroteano: diurno, noturno, participante)
export const TRIPLICITY = {
  fogo:  { day: 'sol',     night: 'jupiter',  part: 'saturno' },
  terra: { day: 'venus',   night: 'lua',      part: 'marte' },
  ar:    { day: 'saturno', night: 'mercurio', part: 'jupiter' },
  agua:  { day: 'venus',   night: 'marte',    part: 'lua' },
};

// Termos egípcios (limites em graus finais de cada segmento)
export const TERMS = {
  aries:       [['jupiter', 6], ['venus', 12], ['mercurio', 20], ['marte', 25], ['saturno', 30]],
  touro:       [['venus', 8], ['mercurio', 14], ['jupiter', 22], ['saturno', 27], ['marte', 30]],
  gemeos:      [['mercurio', 6], ['jupiter', 12], ['venus', 17], ['marte', 24], ['saturno', 30]],
  cancer:      [['marte', 7], ['venus', 13], ['mercurio', 19], ['jupiter', 26], ['saturno', 30]],
  leao:        [['jupiter', 6], ['venus', 11], ['saturno', 18], ['mercurio', 24], ['marte', 30]],
  virgem:      [['mercurio', 7], ['venus', 17], ['jupiter', 21], ['marte', 28], ['saturno', 30]],
  libra:       [['saturno', 6], ['mercurio', 14], ['jupiter', 21], ['venus', 28], ['marte', 30]],
  escorpiao:   [['marte', 7], ['venus', 11], ['mercurio', 19], ['jupiter', 24], ['saturno', 30]],
  sagitario:   [['jupiter', 12], ['venus', 17], ['mercurio', 21], ['saturno', 26], ['marte', 30]],
  capricornio: [['mercurio', 7], ['jupiter', 14], ['venus', 22], ['saturno', 26], ['marte', 30]],
  aquario:     [['mercurio', 7], ['venus', 13], ['jupiter', 20], ['marte', 25], ['saturno', 30]],
  peixes:      [['venus', 12], ['jupiter', 16], ['mercurio', 19], ['marte', 28], ['saturno', 30]],
};

// Faces / decanatos (ordem caldaica iniciando por Marte em 0° Áries)
const CHALDEAN = ['marte', 'sol', 'venus', 'mercurio', 'lua', 'saturno', 'jupiter'];
export const FACES = Object.fromEntries(SIGNS.map((s, i) =>
  [s.id, [0, 1, 2].map(k => CHALDEAN[(i * 3 + k) % 7])]));
export const CHALDEAN_ORDER = ['saturno', 'jupiter', 'marte', 'sol', 'venus', 'mercurio', 'lua'];

// Pontuação de dignidades essenciais (William Lilly, Christian Astrology)
export const DIGNITY_POINTS = { domicile: 5, exaltation: 4, triplicity: 3, term: 2, face: 1, detriment: -5, fall: -4 };

export function essentialDignity(planetId, lon, sect = 'day') {
  const s = signAt(lon); const deg = norm(lon) - s.start; const p = P[planetId];
  const r = { sign: s, items: [], score: 0 };
  const add = (k, label) => { r.items.push({ k, label, pts: DIGNITY_POINTS[k] }); r.score += DIGNITY_POINTS[k]; };
  if (p.domicile?.includes(s.id)) add('domicile', 'Domicílio');
  if (p.exaltation && p.exaltation[0] === s.id) add('exaltation', 'Exaltação');
  const tr = TRIPLICITY[s.element];
  if ((sect === 'day' ? tr.day : tr.night) === planetId) add('triplicity', 'Triplicidade');
  const term = TERMS[s.id].find(([, end]) => deg < end);
  if (term && term[0] === planetId) add('term', 'Termo');
  if (FACES[s.id][Math.min(2, Math.floor(deg / 10))] === planetId) add('face', 'Face');
  if (p.detriment?.includes(s.id)) add('detriment', 'Detrimento');
  if (p.fall?.includes(s.id)) add('fall', 'Queda');
  r.peregrine = p.trad && !r.items.some(i => i.pts > 0);
  return r;
}

// Aspectos ---------------------------------------------------------------
export const ASPECTS = [
  { id: 'conjuncao',        name: 'Conjunção',        glyph: '☌' + T, angle: 0,   major: true,  signs: 0,   harmonic: 1, orb: 8, ptolemaic: true,
    nature: 'Neutra: depende dos planetas envolvidos.', trad: 'Na tradição helenística a conjunção (synodos/"copresença") não é tecnicamente um aspecto (schema), mas uma copresença no mesmo signo.' },
  { id: 'semissextil',      name: 'Semissextil',      glyph: '⚺' + T, angle: 30,  major: false, signs: 1,   harmonic: 12, orb: 2, ptolemaic: false,
    nature: 'Menor; ligeiramente tenso/ajustativo.', trad: 'Signos adjacentes estão "em aversão" na tradição: não se veem.' },
  { id: 'semiquadratura',   name: 'Semiquadratura',   glyph: '∠',     angle: 45,  major: false, signs: null, harmonic: 8, orb: 2, ptolemaic: false,
    nature: 'Menor; tensa (fricção).', trad: 'Introduzido por Kepler (séc. XVII). Não existe na astrologia tradicional antiga.' },
  { id: 'sextil',           name: 'Sextil',           glyph: '⚹' + T, angle: 60,  major: true,  signs: 2,   harmonic: 6, orb: 5, ptolemaic: true,
    nature: 'Harmônico (benéfico menor).', trad: 'Aspecto ptolomaico; relaciona signos de elementos compatíveis (fogo–ar, terra–água).' },
  { id: 'quadratura',       name: 'Quadratura',       glyph: '□',     angle: 90,  major: true,  signs: 3,   harmonic: 4, orb: 7, ptolemaic: true,
    nature: 'Tenso (maléfico).', trad: 'Aspecto ptolomaico; relaciona signos da mesma modalidade e de polaridades opostas.' },
  { id: 'trigono',          name: 'Trígono',          glyph: '△',     angle: 120, major: true,  signs: 4,   harmonic: 3, orb: 7, ptolemaic: true,
    nature: 'Harmônico (benéfico maior).', trad: 'Aspecto ptolomaico; relaciona signos do mesmo elemento.' },
  { id: 'sesquiquadratura', name: 'Sesquiquadratura', glyph: '⚼' + T, angle: 135, major: false, signs: null, harmonic: 8, orb: 2, ptolemaic: false,
    nature: 'Menor; tensa.', trad: 'Introduzido por Kepler. Não existe na astrologia tradicional antiga.' },
  { id: 'quincuncio',       name: 'Quincúncio',       glyph: '⚻' + T, angle: 150, major: false, signs: 5,   harmonic: 12, orb: 3, ptolemaic: false,
    nature: 'Menor; ajustativo, incômodo.', trad: 'Signos a 150° estão "em aversão": sem aspecto na tradição antiga. Kepler o incluiu como aspecto.' },
  { id: 'oposicao',         name: 'Oposição',         glyph: '☍' + T, angle: 180, major: true,  signs: 6,   harmonic: 2, orb: 8, ptolemaic: true,
    nature: 'Tensa (polarização).', trad: 'Aspecto ptolomaico; relaciona signos da mesma modalidade e mesma polaridade.' },
];
export const A = Object.fromEntries(ASPECTS.map(a => [a.id, a]));

// Casas ------------------------------------------------------------------
export const HOUSES = [
  { n: 1,  type: 'angular',   axis: 'Ascendente',  trad: 'Vida, corpo, temperamento, aparência', mod: 'Identidade, maneira de iniciar, persona',        joy: 'mercurio' },
  { n: 2,  type: 'sucedente', axis: null,          trad: 'Recursos, bens, sustento',             mod: 'Valores, autoestima, recursos próprios',         joy: null },
  { n: 3,  type: 'cadente',   axis: null,          trad: 'Irmãos, viagens curtas, deusa (templo da Lua)', mod: 'Comunicação, aprendizado, ambiente próximo', joy: 'lua' },
  { n: 4,  type: 'angular',   axis: 'Fundo do Céu (IC)', trad: 'Pais, terra, casa, fim das coisas',   mod: 'Raízes, família, intimidade, base emocional', joy: null },
  { n: 5,  type: 'sucedente', axis: null,          trad: 'Filhos, prazer, boa fortuna',          mod: 'Criatividade, expressão, romance, jogo',         joy: 'venus' },
  { n: 6,  type: 'cadente',   axis: null,          trad: 'Doença, servos, pequenos animais (má fortuna)', mod: 'Rotina, trabalho cotidiano, saúde',   joy: 'marte' },
  { n: 7,  type: 'angular',   axis: 'Descendente', trad: 'Cônjuge, parceiros, inimigos declarados', mod: 'Relações de par, projeção, contratos',      joy: null },
  { n: 8,  type: 'sucedente', axis: null,          trad: 'Morte, herança, bens dos outros',      mod: 'Recursos compartilhados, crises, transformação', joy: null },
  { n: 9,  type: 'cadente',   axis: null,          trad: 'Religião, viagens longas, deus (templo do Sol)', mod: 'Filosofia, estudos superiores, sentido',   joy: 'sol' },
  { n: 10, type: 'angular',   axis: 'Meio do Céu (MC)', trad: 'Ação, profissão, honra, reputação', mod: 'Carreira, vocação, imagem pública',             joy: null },
  { n: 11, type: 'sucedente', axis: null,          trad: 'Amigos, aliados, esperanças (bom espírito)', mod: 'Grupos, redes, projetos coletivos',        joy: 'jupiter' },
  { n: 12, type: 'cadente',   axis: null,          trad: 'Inimigos ocultos, prisão, aflição (mau espírito)', mod: 'Inconsciente, retiro, o que está oculto', joy: 'saturno' },
];

// Configurações ----------------------------------------------------------
// points: longitudes de exemplo usadas apenas para desenhar a geometria
export const CONFIGS = [
  { id: 'stellium', name: 'Stellium', angles: 'conjunções múltiplas', points: [100, 106, 111, 117],
    req: 'Três ou mais planetas (muitos autores exigem quatro ou mais) concentrados no mesmo signo ou na mesma casa, geralmente ligados por conjunções em cadeia.',
    rules: ['Conte os planetas num mesmo signo/casa.', 'Verifique se são conjunções encadeadas (dentro do orbe entre vizinhos).', 'Diferencie stellium por signo (concentração de qualidade) e por casa (concentração de tema).'],
    sym: 'Concentração de função: um tema domina; ênfase forte de um signo ou área de vida.' },
  { id: 'grande-trigono', name: 'Grande Trígono', angles: '3 × 120°', points: [10, 130, 250],
    req: 'Três planetas (ou pontos), cada um em trígono com os outros dois, formando um triângulo equilátero. Em geral todos no mesmo elemento.',
    rules: ['Encontre três trígonos fechando um circuito.', 'Verifique o elemento comum (exceto em casos fora de signo).', 'Os orbes devem ser respeitados nos três lados.'],
    sym: 'Circuito fechado de fluxo e facilidade no elemento envolvido; talento natural que pode gerar acomodação.' },
  { id: 't-quadrada', name: 'T-Quadrada', angles: '180° + 2 × 90°', points: [20, 200, 110],
    req: 'Dois planetas em oposição e um terceiro em quadratura com ambos (o planeta-foco, ou ápice), a ≈ 90° de cada extremo.',
    rules: ['Encontre uma oposição.', 'Procure um planeta a ≈ 90° de ambos os polos.', 'Em geral os três pertencem à mesma modalidade.', 'O ponto vazio oposto ao ápice é chamado de "perna ausente".'],
    sym: 'Tensão dinâmica que se descarrega pelo planeta-ápice; motor de ação e esforço.' },
  { id: 'grande-cruz', name: 'Grande Cruz', angles: '2 × 180° + 4 × 90°', points: [15, 105, 195, 285],
    req: 'Quatro planetas formando duas oposições cruzadas e quatro quadraturas (um quadrado).',
    rules: ['Encontre duas oposições.', 'Verifique se os eixos estão a ≈ 90° um do outro.', 'Classifique pela modalidade: cruz cardinal, fixa ou mutável.'],
    sym: 'Tensão máxima e estrutural; demandas em quatro direções; grande capacidade de resistência.' },
  { id: 'yod', name: 'Yod (Dedo de Deus)', angles: '60° + 2 × 150°', points: [40, 100, 250],
    req: 'Dois planetas em sextil e um terceiro em quincúncio com ambos (ápice a 150° de cada).',
    rules: ['Encontre um sextil.', 'Procure um planeta a ≈ 150° de ambos.', 'O ápice fica oposto ao ponto médio do sextil.', 'Use orbes pequenos (quincúncios são menores).'],
    sym: 'Configuração moderna de ajuste: o ápice concentra uma "missão" ou exigência de reorientação.' },
  { id: 'pipa', name: 'Pipa (Kite)', angles: 'Grande Trígono + oposição + 2 sextis', points: [10, 130, 250, 190],
    req: 'Um Grande Trígono em que um dos vértices recebe uma oposição de um quarto planeta, que faz sextil com os outros dois vértices.',
    rules: ['Identifique primeiro o Grande Trígono.', 'Procure um planeta oposto a um dos vértices.', 'Confirme os dois sextis.'],
    sym: 'O fluxo do trígono ganha direção e foco pela oposição.' },
  { id: 'retangulo-mistico', name: 'Retângulo Místico', angles: '2 × 180° + 2 × 120° + 2 × 60°', points: [20, 80, 200, 260],
    req: 'Quatro planetas formando duas oposições, dois trígonos e dois sextis — um retângulo inscrito no círculo.',
    rules: ['Encontre duas oposições a ≈ 60° uma da outra.', 'Confirme os dois sextis (lados curtos) e os dois trígonos (lados longos).'],
    sym: 'Tensão das oposições equilibrada por canais harmônicos; integração prática de polaridades.' },
];

// Padrões de distribuição (Marc Edmund Jones, The Guide to Horoscope Interpretation, 1941)
export const PATTERNS = [
  { id: 'feixe', name: 'Feixe (Bundle)', pts: [200, 215, 230, 248, 262, 275, 285, 300, 310, 318],
    req: 'Todos os planetas dentro de um trígono (≈ 120°).' },
  { id: 'tigela', name: 'Tigela (Bowl)', pts: [10, 30, 55, 80, 100, 120, 140, 160, 175, 188],
    req: 'Todos os planetas dentro de uma oposição (≈ 180°), deixando metade do mapa vazia.' },
  { id: 'balde', name: 'Balde (Bucket)', pts: [10, 35, 60, 85, 110, 135, 160, 175, 190, 285],
    req: 'Uma tigela (≈ 180°) mais um planeta isolado no hemisfério vazio — a "alça".' },
  { id: 'locomotiva', name: 'Locomotiva', pts: [0, 25, 50, 80, 110, 135, 160, 190, 215, 240],
    req: 'Planetas distribuídos em ≈ 240° (dois terços), deixando um vazio de ≈ 120°. O planeta que "puxa" (primeiro no sentido horário após o vazio) é a locomotiva.' },
  { id: 'gangorra', name: 'Gangorra (Seesaw)', pts: [10, 25, 40, 60, 75, 190, 205, 220, 240, 250],
    req: 'Dois grupos opostos separados por dois vazios de pelo menos ≈ 60° cada.' },
  { id: 'respingo', name: 'Respingo (Splash)', pts: [5, 40, 75, 110, 145, 180, 215, 250, 285, 320],
    req: 'Planetas distribuídos uniformemente por todo o círculo.' },
  { id: 'leque', name: 'Leque irregular (Splay)', pts: [10, 15, 22, 120, 128, 135, 240, 245, 252, 300],
    req: 'Agrupamentos irregulares e fortes em pontos diferentes, sem simetria.' },
];

// Utilidades geométricas ---------------------------------------------------
export function norm(x) { return ((x % 360) + 360) % 360; }
/** Menor distância angular entre duas longitudes (0..180) */
export function sep(a, b) { const d = norm(a - b); return d > 180 ? 360 - d : d; }
/** Formata longitude absoluta como "12°34′ ♈ Áries" */
export function fmtLon(lon, withName = true) {
  lon = norm(lon); const s = signAt(lon); let d = lon - s.start;
  let deg = Math.floor(d); let min = Math.round((d - deg) * 60);
  if (min === 60) { min = 0; deg += 1; }
  return `${deg}°${String(min).padStart(2, '0')}′ ${s.glyph}${withName ? ' ' + s.name : ''}`;
}
export function fmtDeg(x, dec = 2) { return `${(+x).toFixed(dec).replace('.', ',')}°`; }

/** Aspecto mais próximo (entre os 9 estudados) de uma distância 0..180 */
export function nearestAspect(d, list = ASPECTS) {
  let best = null;
  for (const a of list) { const diff = Math.abs(d - a.angle); if (!best || diff < best.diff) best = { aspect: a, diff }; }
  return best;
}

/** Aspecto entre dois signos (contagem de signos) */
export function signRelation(aId, bId) {
  let n = Math.abs(S[aId].index - S[bId].index); if (n > 6) n = 12 - n;
  const map = { 0: 'mesmo signo (copresença)', 1: 'semissextil (signos adjacentes — aversão)', 2: 'sextil', 3: 'quadratura', 4: 'trígono', 5: 'quincúncio (aversão)', 6: 'oposição' };
  return { n, label: map[n] };
}
