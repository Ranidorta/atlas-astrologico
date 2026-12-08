// =====================================================================
// Geradores de exercícios: criam perguntas novas a cada partida a partir
// dos dados estruturais (nunca inventam fatos: tudo vem de astro.js).
// =====================================================================
import { SIGNS, S, PLANETS, P, TRAD_PLANETS, ASPECTS, ELEMENTS, MODALITIES, POLARITIES, HOUSES, opposite, signRelation, sep, nearestAspect, fmtLon, norm } from '../data/astro.js';
import { aspectGeometry, zodiacWheel } from '../diagrams/svg.js';
import { pick, sample, rand, shuffle } from '../core/util.js';
import { signArt, planetArt, elementArt, houseArt, aspectArt, signHook, planetHook, elementHook, aspectHook, HOUSE_WORDS } from '../diagrams/illus.js';

const others = (all, right, n = 3) => sample(all.filter(x => x !== right), n);
const mc = (q, right, wrongs, e, tag, extra = {}) => ({ t: 'mc', q, o: [right, ...wrongs], a: 0, e, tag, ...extra });

const G = {
  glyphSign: () => { const s = pick(SIGNS); return mc(`Qual signo tem este símbolo?`, s.name, others(SIGNS, s).map(x => x.name), `${s.glyph} é o símbolo de ${s.name}.`, 'simbolos', { big: s.glyph }); },
  signGlyph: () => { const s = pick(SIGNS); return { t: 'mc', q: `Qual é o símbolo de ${s.name}?`, o: [s.glyph, ...others(SIGNS, s).map(x => x.glyph)], a: 0, glyphs: true, e: `${s.name}: ${s.glyph}.`, tag: 'simbolos' }; },
  glyphPlanet: () => { const p = pick(PLANETS); return mc('Qual planeta tem este símbolo?', p.name, others(PLANETS, p).map(x => x.name), `${p.glyph} = ${p.name}.`, 'simbolos', { big: p.glyph }); },
  signElement: () => { const s = pick(SIGNS); return mc(`Qual o elemento de ${s.name}?`, ELEMENTS[s.element].name, Object.values(ELEMENTS).filter(e => e.id !== s.element).map(e => e.name), `${s.name} é o ${s.index + 1}º signo; elementos repetem a cada 4 (fogo, terra, ar, água) → ${ELEMENTS[s.element].name}.`, 'classificacao'); },
  signModality: () => { const s = pick(SIGNS); return mc(`Qual a modalidade de ${s.name}?`, MODALITIES[s.modality].name, Object.values(MODALITIES).filter(m => m.id !== s.modality).map(m => m.name), `Modalidades repetem a cada 3 (cardinal, fixo, mutável). ${s.name} é ${MODALITIES[s.modality].name.toLowerCase()}.`, 'classificacao'); },
  signPolarity: () => { const s = pick(SIGNS); return mc(`Qual a polaridade de ${s.name}?`, POLARITIES[s.polarity].name, [POLARITIES[s.polarity === 'pos' ? 'neg' : 'pos'].name], `${ELEMENTS[s.element].name} → polaridade ${POLARITIES[s.polarity].name.toLowerCase()}.`, 'classificacao'); },
  signRuler: () => { const s = pick(SIGNS); return mc(`Qual o regente tradicional de ${s.name}?`, P[s.ruler].name, others(TRAD_PLANETS.map(p => p.name), P[s.ruler].name), `${P[s.ruler].name} tem domicílio em ${P[s.ruler].domicile.map(x => S[x].name).join(' e ')}.`, 'regencias'); },
  opposite: () => { const s = pick(SIGNS), o = opposite(s.id); return mc(`Qual signo é oposto a ${s.name}?`, o.name, others(SIGNS.filter(x => x !== s), o).map(x => x.name), `${s.start}° + 180° = ${(s.start + 180) % 360}° → ${o.name}.`, 'relacoes'); },
  relation: () => { let a, b, r; do { a = pick(SIGNS); b = pick(SIGNS); r = signRelation(a.id, b.id); } while (r.n === 0); const labels = ['semissextil (signos adjacentes — aversão)', 'sextil', 'quadratura', 'trígono', 'quincúncio (aversão)', 'oposição'];
    return mc(`Que relação existe entre ${a.name} e ${b.name}?`, r.label, others(labels, r.label), `Distância de ${r.n} signo(s) → ${r.label}.`, 'relacoes'); },
  classify: () => { const el = pick(Object.values(ELEMENTS)); const right = SIGNS.filter(s => s.element === el.id); const wrong = SIGNS.filter(s => s.element !== el.id);
    return { t: 'match', q: `Associe cada signo ao seu elemento`, pairs: sample(SIGNS, 4).map(s => [s.name, ELEMENTS[s.element].name]), e: 'Fogo: Áries, Leão, Sagitário · Terra: Touro, Virgem, Capricórnio · Ar: Gêmeos, Libra, Aquário · Água: Câncer, Escorpião, Peixes.', tag: 'classificacao' }; },
  absLon: () => { const s = pick(SIGNS), d = rand(1, 29); return { t: 'num', q: `Converta ${d}° de ${s.name} em longitude absoluta (0–360°).`, a: s.start + d, tol: 0, unit: '°', e: `${s.name} começa em ${s.start}° → ${s.start} + ${d} = ${s.start + d}°.`, tag: 'calculo' }; },
  distance: () => { const a = rand(0, 359), b = rand(0, 359); const d = sep(a, b); return { t: 'num', q: `Planeta A em ${fmtLon(a)}, planeta B em ${fmtLon(b)}. Qual a distância angular (menor arco)?`, a: Math.round(d), tol: 1, unit: '°', e: `Longitudes ${a}° e ${b}°: |${a} − ${b}| = ${Math.abs(a - b)}°${Math.abs(a - b) > 180 ? `; maior que 180°, então 360 − ${Math.abs(a - b)} = ${d}°` : ''}.`, tag: 'calculo' }; },
  identifyAspect: () => { const asp = pick(ASPECTS); const off = rand(-Math.min(3, asp.orb), Math.min(3, asp.orb)); const a = rand(0, 359); const b = norm(a + (asp.angle + off) * (Math.random() < .5 ? 1 : -1));
    const d = sep(a, b); const n = nearestAspect(d);
    return mc(`Planetas em ${fmtLon(a)} e ${fmtLon(b)}. Qual aspecto (mais próximo) eles formam?`, n.aspect.name, others(ASPECTS.map(x => x.name), n.aspect.name), `Distância = ${Math.round(d * 10) / 10}°. O ângulo mais próximo é ${n.aspect.angle}° (${n.aspect.name}), com orbe de ${Math.round(n.diff * 10) / 10}°.`, 'aspectos'); },
  diagramAspect: () => { const asp = pick(ASPECTS.filter(a => a.angle > 0)); return mc('Que aspecto este diagrama mostra?', asp.name, others(ASPECTS.map(a => a.name), asp.name), `O ângulo entre A e B é ${asp.angle}°: ${asp.name}.`, 'aspectos', { svg: aspectGeometry(asp.angle, rand(0, 359)).replace(/>\d+°</, '>?<') }); },
  aspectAngle: () => { const asp = pick(ASPECTS); return { t: 'num', q: `Quantos graus mede o ${asp.name.toLowerCase()}?`, a: asp.angle, tol: 0, unit: '°', e: `${asp.name} = ${asp.angle}° (harmônico ${asp.harmonic}).`, tag: 'aspectos' }; },
  dignity: () => { const p = pick(TRAD_PLANETS); const k = pick(['domicile', 'exaltation', 'detriment', 'fall']); const name = { domicile: 'domicílio', exaltation: 'exaltação', detriment: 'detrimento', fall: 'queda' }[k];
    const right = k === 'exaltation' ? p.exaltation[0] : p[k][0];
    const excl = new Set([...(p.domicile || []), ...(p.detriment || []), p.exaltation[0], ...(p.fall || [])]);
    return mc(`Em qual signo ${p.name} está em ${name}?`, S[right].name, sample(SIGNS.filter(s => !excl.has(s.id)), 3).map(s => s.name), `${p.name}: domicílio ${p.domicile.map(x => S[x].name).join('/')}, exaltação ${S[p.exaltation[0]].name}, detrimento ${p.detriment.map(x => S[x].name).join('/')}, queda ${S[p.fall[0]].name}.`, 'dignidades'); },
  wheelSign: () => { const s = pick(SIGNS); return mc('Qual signo está destacado no círculo?', s.name, others(SIGNS, s).map(x => x.name), `O setor destacado vai de ${s.start}° a ${s.end}°: ${s.name}.`, 'zodiaco', { svg: zodiacWheel({ highlight: [s.id], ticks: false, degreeLabels: true }).replace(/<text[^>]*class="gl"[^>]*>[^<]*<\/text>/g, '') }); },
  houseType: () => { const h = pick(HOUSES); return mc(`A casa ${h.n} é:`, h.type, ['angular', 'sucedente', 'cadente'].filter(x => x !== h.type), `Angulares 1-4-7-10; sucedentes 2-5-8-11; cadentes 3-6-9-12.`, 'casas'); },
  planetGroup: () => { const p = pick(PLANETS); return mc(`${p.name} é um planeta:`, p.group, ['pessoal', 'social', 'transpessoal'].filter(x => x !== p.group), `${p.name}: ${p.group}.`, 'planetas'); },
  dispositor: () => { const p = pick(TRAD_PLANETS), s = pick(SIGNS); return mc(`${p.name} em ${s.name}: quem é o dispositor (regência tradicional)?`, P[s.ruler].name, others(TRAD_PLANETS.map(x => x.name), P[s.ruler].name), `O dispositor é o regente do signo ocupado: ${s.name} → ${P[s.ruler].name}.`, 'dispositores'); },
  // Exercícios com figuras (para quem aprende pela imagem)
  picSign: () => { const s = pick(SIGNS); return mc('Que signo esta figura representa?', s.name, others(SIGNS, s).map(x => x.name), `É ${s.name}: ${signHook(s.id)}`, 'figuras', { svg: signArt(s.id, false) }); },
  picPlanet: () => { const p = pick(PLANETS); return mc('Que planeta esta figura representa?', p.name, others(PLANETS, p).map(x => x.name), `É ${p.name}. ${planetHook(p.id)}`, 'figuras', { svg: planetArt(p.id, false) }); },
  picElement: () => { const e = pick(Object.values(ELEMENTS)); return mc('Que elemento esta figura representa?', e.name, Object.values(ELEMENTS).filter(x => x !== e).map(x => x.name), elementHook(e.id), 'figuras', { svg: elementArt(e.id, false) }); },
  picHouse: () => { const n = rand(1, 12); const lab = (k) => `Casa ${k} · ${HOUSE_WORDS[k][0]}`; const wr = sample(Array.from({ length: 12 }, (_, i) => i + 1).filter(k => k !== n), 3); return mc('Esta figura representa qual casa (área da vida)?', lab(n), wr.map(lab), `Casa ${n}: ${HOUSE_WORDS[n][1]}.`, 'figuras', { svg: houseArt(n, false) }); },
  picAspect: () => { const a = pick(ASPECTS.filter(x => ['conjuncao', 'sextil', 'quadratura', 'trigono', 'oposicao', 'quincuncio'].includes(x.id))); const pool = ASPECTS.filter(x => ['conjuncao', 'sextil', 'quadratura', 'trigono', 'oposicao', 'quincuncio'].includes(x.id)); return mc('Que aspecto esta figura representa?', a.name, others(pool, a).map(x => x.name), aspectHook(a.id), 'figuras', { svg: aspectArt(a.id, a.name, false) }); },
};
// Quais geradores servem a cada módulo
const BY_MODULE = {
  m1: ['absLon', 'wheelSign'], m2: ['absLon', 'opposite', 'relation', 'wheelSign', 'glyphSign', 'picSign', 'picSign'],
  m3: ['glyphSign', 'signGlyph', 'signRuler', 'opposite', 'signElement', 'signModality', 'picSign', 'picSign'], m4: ['signElement', 'signModality', 'signPolarity', 'classify', 'picElement'],
  m5: ['glyphPlanet', 'planetGroup', 'dignity', 'picPlanet', 'picPlanet'], m6: ['dignity', 'dispositor'], m7: ['houseType', 'picHouse', 'picHouse'],
  m8: ['distance', 'identifyAspect', 'diagramAspect', 'aspectAngle', 'picAspect'], m9: ['dispositor', 'signRuler'], m10: ['identifyAspect', 'distance'],
  m11: ['distance', 'dispositor', 'dignity', 'houseType'], m12: ['dignity', 'dispositor', 'identifyAspect'],
};
export const GENERATOR_NAMES = Object.keys(G);
export function generate(moduleId, n) {
  const names = moduleId ? BY_MODULE[moduleId] : GENERATOR_NAMES;
  return Array.from({ length: n }, () => { const name = pick(names); const q = G[name](); q.id = `gen:${name}`; q.gen = name; q.module = moduleId; return q; });
}
/** Recria uma pergunta gerada a partir do id "gen:nome" (usado nas revisões) */
export function regenerate(id, moduleId) { const name = id.slice(4); if (!G[name]) return null; const q = G[name](); q.id = id; q.gen = name; q.module = moduleId; return q; }
export function mixed(n) { return generate(null, n); }
