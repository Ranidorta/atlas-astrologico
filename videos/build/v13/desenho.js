// Cenas do vídeo 13: leitura passo a passo
export default (h) => {
const { I, wt, ev, pop, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w) => wt(id, w) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const PASSOS = [['dados', 'Dados'], ['asc', 'Ascendente'], ['luzes', 'Sol e Lua'], ['planetas', 'Planetas'], ['aspectos', 'Aspectos'], ['temas', 'Temas']];
function lista(t, k, x = 40, y = 40) { let s = ''; PASSOS.forEach(([id, nome], i) => { if (i > k) return; const c = CENAS.find(z => z.id === id), atual = i === k;
    s += `<div style="position:absolute;left:${x}px;top:${y + i * 88}px;width:400px;height:72px;border-radius:16px;display:flex;align-items:center;gap:18px;padding:0 20px;box-sizing:border-box;font:800 36px 'Segoe UI';transform:scale(${pop(t, c.start)});transform-origin:0 50%;background:${atual ? '#e8d3a0' : 'rgba(232,211,160,.15)'};color:${atual ? '#1a2740' : '#fbf3df'};border:3px solid ${atual ? '#2a1d10' : 'rgba(232,211,160,.4)'}"><span style="display:inline-grid;place-items:center;width:46px;height:46px;border-radius:50%;background:${atual ? '#1a2740' : '#6fc293'};color:#fbf3df;font-size:28px">${atual ? i + 1 : '✓'}</span>${nome}</div>`; });
  return s; }
const R = 820;
const DESENHO = {
  abertura: (t, c) => placa('LER UM MAPA', 600, 180, pop(t, c.start + .2)) + (vis(t, 'abertura', 'passo') ? sub('passo a passo', 600, 290, pop(t, at('abertura', 'passo'))) : '')
    + (vis(t, 'abertura', 'receita') ? sub('como uma receita ✎', 600, 380, pop(t, at('abertura', 'receita'))) : ''),
  dados: (t, c) => lista(t, 0) + (vis(t, 'dados', 'data') ? sub('data', R, 80, pop(t, at('dados', 'data'))) : '') + (vis(t, 'dados', 'hora') ? sub('hora', R, 160, pop(t, at('dados', 'hora'))) : '')
    + (vis(t, 'dados', 'lugar') ? sub('lugar', R, 240, pop(t, at('dados', 'lugar'))) : '') + (vis(t, 'dados', 'errado') ? placa('hora errada = Ascendente errado', R, 420, pop(t, at('dados', 'errado'))) : ''),
  asc: (t, c) => lista(t, 1) + item(art('asc', () => I.ascendantArt()), R, 30, 620, pop(t, c.start + .3), 'transform-origin:50% 0')
    + (vis(t, 'asc', 'regente') ? placa('+ o regente dele', R, 400, pop(t, at('asc', 'regente'))) : '') + (vis(t, 'asc', 'caminho') ? sub('jeito de ser e caminho', R, 470, pop(t, at('asc', 'caminho'))) : ''),
  luzes: (t, c) => lista(t, 2) + med('psol', () => I.planetArt('sol'), R - 140, 40, pop(t, at('luzes', 'sol'))) + med('plua', () => I.planetArt('lua'), R + 140, 40, pop(t, at('luzes', 'lua')))
    + (vis(t, 'luzes', 'signo') ? placa('em que signo? em que casa?', R, 420, pop(t, at('luzes', 'signo'))) : ''),
  planetas: (t, c) => { let s = lista(t, 3) + med('pmarte', () => I.planetArt('marte'), R, 20, pop(t, c.start + .3));
    [['casa', 'em casa'], ['exaltado', 'exaltado'], ['exilio', 'exílio'], ['queda', 'queda']].forEach(([w, txt], i) => { if (vis(t, 'planetas', w)) s += sub(txt, R - 270 + i * 180, 320, pop(t, at('planetas', w))); });
    const tc = wt('planetas', 'casa', 2) - .2; if (t > tc && tc > c.start) s += placa('e em que casa do mapa?', R, 450, pop(t, tc)); return s; },
  aspectos: (t, c) => lista(t, 4) + med('atrigono', () => I.aspectArt('trigono', 'Trígono'), R - 130, 30, .95 * pop(t, at('aspectos', 'aspectos'))) + med('aquadratura', () => I.aspectArt('quadratura', 'Quadratura'), R + 130, 30, .95 * pop(t, at('aspectos', 'aspectos') + .3))
    + (vis(t, 'aspectos', 'desenhos') ? placa('+ os desenhos', R, 420, pop(t, at('aspectos', 'desenhos'))) : ''),
  temas: (t, c) => lista(t, 5) + (vis(t, 'temas', 'repete') ? sub('↻ o que se repete', R, 100, pop(t, at('temas', 'repete'))) : '')
    + (vis(t, 'temas', 'varias') ? sub('1× · 2× · 3×', R, 200, pop(t, at('temas', 'varias'))) : '') + (vis(t, 'temas', 'tema') ? placa('★ TEMA CENTRAL', R, 360, pop(t, at('temas', 'tema'))) : ''),
  resumo: (t, c) => lista(t, 6) + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), R, 300) : ''),
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'passo'); Q('abertura', 'receita', 'plin'); ['data', 'hora', 'lugar'].forEach(w => Q('dados', w)); Q('dados', 'errado', 'plin');
  Q('asc', 'regente', 'plin'); Q('luzes', 'sol'); Q('luzes', 'lua'); Q('luzes', 'signo', 'plin');
  ['casa', 'exaltado', 'exilio', 'queda'].forEach(w => Q('planetas', w)); Q('aspectos', 'aspectos'); Q('aspectos', 'desenhos', 'plin');
  Q('temas', 'repete'); Q('temas', 'varias'); Q('temas', 'tema', 'plin'); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
