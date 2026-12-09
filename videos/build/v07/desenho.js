// Cenas do vídeo 7: dignidades
export default (h) => {
const { I, wt, ev, pop, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const selo = (txt, cor, x, y, s) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${s});background:${cor};color:#fff;font-size:42px">${txt}</div>`;

// Marte + signo; selo colorido quando a dignidade é falada
const par = (signo, nomeSigno, titulo, cor, palavra, frase, fala) => (t, c) => {
  const ts = wt(c.id, nomeSigno) - .2, tp = wt(c.id, palavra) - .2;
  let s = '';
  if (t > tp) s += selo(titulo, cor, 600, 40, pop(t, tp));
  s += med('pmarte', () => I.planetArt('marte'), 330, 110, 1.15 * pop(t, Math.min(ts, c.start + 1.2)));
  if (t > ts) s += sub('em', 600, 230, pop(t, ts)) + med('s' + signo, () => I.signArt(signo), 870, 110, 1.15 * pop(t, ts));
  if (vis(t, c.id, fala)) s += placa(frase, 600, 580, pop(t, wt(c.id, fala) - .2));
  return s;
};

const DESENHO = {
  abertura: (t, c) => med('pmarte', () => I.planetArt('marte'), 600, 40, 1.5 * pop(t, c.start + .2)) + (vis(t, 'abertura', 'casa') ? placa('em casa… ou de visita?', 600, 570, pop(t, wt('abertura', 'casa') - .2)) : ''),
  domicilio: par('aries', 'aries', 'DOMICÍLIO · em casa', '#3f9a6b', 'domicilio', 'age com toda a força', 'forca'),
  exaltacao: par('capricornio', 'capricornio', 'EXALTAÇÃO · convidado de honra', '#c9a45c', 'exaltacao', 'ação com disciplina', 'disciplina'),
  exilio: par('libra', 'libra', 'EXÍLIO · longe de casa', '#5f7fd6', 'exilio', 'quer agir, mas quer agradar', 'agradar'),
  queda: par('cancer', 'cancer', 'QUEDA · desconfortável', '#b5563f', 'queda', 'age pelo coração', 'coracao'),
  nota: (t, c) => placa('exílio e queda NÃO são ruins', 600, 180, pop(t, c.start + .3))
    + (vis(t, 'nota', 'esforco') ? sub('mais esforço', 600, 320, pop(t, wt('nota', 'esforco') - .2)) : '')
    + (vis(t, 'nota', 'talentos') ? placa('★ talentos especiais', 600, 430, pop(t, wt('nota', 'talentos') - .2)) : ''),
  resumo: (t, c) => { const L = [['DOMICÍLIO · em casa', '#3f9a6b', 'domicilio'], ['EXALTAÇÃO · honra', '#c9a45c', 'exaltacao'], ['EXÍLIO · longe de casa', '#5f7fd6', 'exilio'], ['QUEDA · desconfortável', '#b5563f', 'queda']];
    let s = ''; L.forEach(([txt, cor, w], i) => { const tw = wt('resumo', w) - .2; if (t > tw) s += selo(txt, cor, 600, 40 + i * 115, .8 * pop(t, tw)); });
    return s + (vis(t, 'resumo', 'exercicio') ? fim(t, wt('resumo', 'exercicio') - .2, 600, 540) : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop') => ev(wt(id, w) - .2, s);
  P('abertura', 'casa', 'plin');
  [['domicilio', 'aries', 'domicilio', 'forca'], ['exaltacao', 'capricornio', 'exaltacao', 'disciplina'], ['exilio', 'libra', 'exilio', 'agradar'], ['queda', 'cancer', 'queda', 'coracao']].forEach(([id, sg, d, f]) => { P(id, sg); P(id, d, 'plin'); P(id, f, 'clique'); });
  P('nota', 'esforco'); P('nota', 'talentos', 'plin');
  ['domicilio', 'exaltacao', 'exilio', 'queda'].forEach(w => P('resumo', w)); P('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
