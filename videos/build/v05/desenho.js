// Cenas do vídeo 5: elementos e modalidades
export default (h) => {
const { I, wt, ev, pop, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const SN = (s) => s === 'aries' ? 'aries' : s;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;

// família: medalha grande à esquerda + signos que surgem quando são falados + placa
const fam = (k, fn, signos, txt, palavra) => (t, c) => {
  const n = signos.length, xs = n === 3 ? [620, 840, 1060] : [560, 720, 880, 1040], sc = n === 3 ? .85 : .66;
  let s = med(k, fn, 250, 40, 1.5 * pop(t, c.start + .15));
  signos.forEach((sg, i) => { const tw = wt(c.id, SN(sg)) - .2; if (t > tw) s += med('s' + sg, () => I.signArt(sg), xs[i], 110, sc * pop(t, tw)); });
  return s + (vis(t, c.id, palavra) ? placa(txt, 600, 560, pop(t, wt(c.id, palavra) - .2)) : '');
};

const DESENHO = {
  abertura: (t, c) => { let s = ''; ['fogo', 'terra', 'ar', 'agua'].forEach((e, i) => { const tw = wt('abertura', 'familias') - .2 + i * .25; if (t > tw) s += med('e' + e, () => I.elementArt(e), 150 + i * 300, 0, .95 * pop(t, tw)); });
    ['cardinal', 'fixo', 'mutavel'].forEach((m, i) => { const tw = wt('abertura', 'modalidades') - .2 + i * .25; if (t > tw) s += med('m' + m, () => I.modalityArt(m), 300 + i * 300, 300, .95 * pop(t, tw)); });
    return s; },
  fogo: fam('efogo', () => I.elementArt('fogo'), ['aries', 'leao', 'sagitario'], 'FOGO = entusiasmo e ação', 'entusiasmo'),
  terra: fam('eterra', () => I.elementArt('terra'), ['touro', 'virgem', 'capricornio'], 'TERRA = prático, pé no chão', 'pratico'),
  ar: fam('ear', () => I.elementArt('ar'), ['gemeos', 'libra', 'aquario'], 'AR = ideias e conversa', 'ideias'),
  agua: fam('eagua', () => I.elementArt('agua'), ['cancer', 'escorpiao', 'peixes'], 'ÁGUA = sentimentos e intuição', 'sentimentos'),
  modos: (t, c) => { let s = ''; [['cardinal', 'comecar', 'começar'], ['fixo', 'manter', 'manter'], ['mutavel', 'adaptar', 'adaptar']].forEach(([m, w, txt], i) => { const tw = wt('modos', w) - .2; if (t > tw) s += med('m' + m, () => I.modalityArt(m), 200 + i * 400, 40, 1.2 * pop(t, tw)) + sub(txt, 200 + i * 400, 450, pop(t, tw + .3)); }); return s; },
  cardinal: fam('mcardinal', () => I.modalityArt('cardinal'), ['aries', 'cancer', 'libra', 'capricornio'], 'CARDINAL = começa (abre a estação)', 'estacao'),
  fixo: fam('mfixo', () => I.modalityArt('fixo'), ['touro', 'leao', 'escorpiao', 'aquario'], 'FIXO = mantém, firme', 'firmes'),
  mutavel: fam('mmutavel', () => I.modalityArt('mutavel'), ['gemeos', 'virgem', 'sagitario', 'peixes'], 'MUTÁVEL = se adapta', 'adaptam'),
  resumo: (t, c) => { const t1 = wt('resumo', 'fogo') - .2, t2 = wt('resumo', 'cardinal') - .2;
    let s = med('saries', () => I.signArt('aries'), 200, 40, 1.1 * pop(t, c.start + .2));
    if (t > t1) s += sub('=', 400, 150, pop(t, t1)) + med('efogo', () => I.elementArt('fogo'), 600, 40, 1.1 * pop(t, t1));
    if (t > t2) s += sub('+', 800, 150, pop(t, t2)) + med('mcardinal', () => I.modalityArt('cardinal'), 1000, 40, 1.1 * pop(t, t2));
    if (vis(t, 'resumo', 'entusiasmo')) s += placa('começa as coisas com entusiasmo', 600, 470, pop(t, wt('resumo', 'entusiasmo') - .2));
    if (vis(t, 'resumo', 'exercicio')) s += fim(t, wt('resumo', 'exercicio') - .2, 600, 570);
    return s; },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop') => ev(wt(id, w) - .2, s);
  P('abertura', 'familias', 'plin'); P('abertura', 'modalidades', 'plin');
  const S = { fogo: ['aries', 'leao', 'sagitario', '*entusiasmo'], terra: ['touro', 'virgem', 'capricornio', '*pratico'], ar: ['gemeos', 'libra', 'aquario', '*ideias'], agua: ['cancer', 'escorpiao', 'peixes', '*sentimentos'],
    modos: ['comecar', 'manter', 'adaptar'], cardinal: ['aries', 'cancer', 'libra', 'capricornio', '*estacao'], fixo: ['touro', 'leao', 'escorpiao', 'aquario', '*firmes'], mutavel: ['gemeos', 'virgem', 'sagitario', 'peixes', '*adaptam'],
    resumo: ['fogo', 'cardinal', '*entusiasmo', 'exercicio'] };
  for (const id in S) S[id].forEach(w => w[0] === '*' ? P(id, w.slice(1), 'plin') : P(id, w));
}
return { DESENHO, registrarSons, flash: [] };
};
