// Cenas do vídeo 10: os aspectos
export default (h) => {
const { I, wt, ev, pop, ease, clamp, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const A = { conjuncao: ['Conjunção', 0, '#ffd65a'], oposicao: ['Oposição', 180, '#f1f1f1'], quadratura: ['Quadratura', 90, '#e76f51'], trigono: ['Trígono', 120, '#6fc293'], sextil: ['Sextil', 60, '#6fa6d8'] };

// círculo com dois planetas; B anda até 'graus'. faixa = orbe sombreado
function roda(graus, cor, t, t0, extra = '', faixa = 0) {
  const cx = 360, cy = 300, R = 230, p = (a, r = R) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const g = graus * ease(clamp((t - t0) / 1.4)); const [ax, ay] = p(0), [bx, by] = p(g);
  let s = `<svg viewBox="0 0 1200 640" width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#13224a" stroke="#e0c381" stroke-width="4"/>`;
  if (faixa) { const [f1x, f1y] = p(graus - faixa), [f2x, f2y] = p(graus + faixa); s += `<path d="M${cx} ${cy} L${f1x} ${f1y} A${R} ${R} 0 0 1 ${f2x} ${f2y} Z" fill="${cor}" opacity=".3"/>`; }
  if (g > 3) { const [mx, my] = p(g / 2, 70); const [e1x, e1y] = p(0, 60), [e2x, e2y] = p(g, 60); s += `<path d="M${e1x} ${e1y} A60 60 0 ${g > 180 ? 1 : 0} 1 ${e2x} ${e2y}" fill="none" stroke="${cor}" stroke-width="4"/>`;
    s += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${cor}" stroke-width="7" stroke-linecap="round"/><text x="${cx + (mx - cx) * 1.9}" y="${cy + (my - cy) * 1.9}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="40" fill="${cor}" stroke="#0b1530" stroke-width="6" paint-order="stroke">${Math.round(g)}°</text>`; }
  s += `<circle cx="${ax}" cy="${ay}" r="26" fill="#ffd65a" stroke="${INK}" stroke-width="4"/><circle cx="${bx}" cy="${by}" r="26" fill="#d0573a" stroke="${INK}" stroke-width="4"/>`;
  return s + extra + '</svg>';
}
const aspecto = (id, palavra, frase) => (t, c) => { const [nome, graus, cor] = A[id]; const tn = wt(c.id, id) - .2;
  return roda(graus, cor, t, c.start + .3) + (t > tn ? med('a' + id, () => I.aspectArt(id, nome), 900, 20, 1.25 * pop(t, tn)) : '')
    + (vis(t, c.id, palavra) ? placa(frase, 900, 470, pop(t, wt(c.id, palavra) - .2)) : ''); };

const DESENHO = {
  abertura: (t, c) => { const g = 90 + 70 * Math.sin((t - c.start) * .9); return roda(g, '#e0c381', t, c.start - 5) + (vis(t, 'abertura', 'aspectos') ? placa('aspectos = distâncias em graus', 920, 300, pop(t, wt('abertura', 'aspectos') - .2)) : ''); },
  conjuncao: aspecto('conjuncao', 'juntos', 'juntos: forças misturadas'),
  oposicao: aspecto('oposicao', 'equilibrio', 'pede equilíbrio'),
  quadratura: aspecto('quadratura', 'tensao', 'tensão que faz crescer'),
  trigono: aspecto('trigono', 'flui', 'tudo flui: talento'),
  sextil: aspecto('sextil', 'oportunidade', 'oportunidade'),
  orbe: (t, c) => { const g = 120 + (t > wt('orbe', 'folga') ? 6 * Math.sin((t - c.start) * 2) : 0);
    return roda(g, '#6fc293', t, c.start - 5, '', vis(t, 'orbe', 'folga') ? 8 : 0) + (vis(t, 'orbe', 'exato') ? sub('não precisa ser exato', 900, 220, pop(t, wt('orbe', 'exato') - .2)) : '')
      + (vis(t, 'orbe', 'orbe') ? placa('folga = ORBE', 900, 330, pop(t, wt('orbe', 'orbe') - .2)) : ''); },
  resumo: (t, c) => { let s = ''; [['conjuncao', 'junta'], ['oposicao', 'equilibra'], ['quadratura', 'desafia'], ['trigono', 'flui'], ['sextil', 'portas']].forEach(([id, w], i) => { const x = 140 + i * 230, tw = wt('resumo', w) - .2;
      s += med('a' + id, () => I.aspectArt(id, A[id][0]), x, 20, .85 * pop(t, c.start + .1 + i * .1)); if (t > tw) s += sub(w === 'portas' ? 'abre portas' : w, x, 330, pop(t, tw)); });
    return s + (vis(t, 'resumo', 'exercicio') ? fim(t, wt('resumo', 'exercicio') - .2, 600, 470) : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop') => ev(wt(id, w) - .2, s);
  P('abertura', 'aspectos', 'plin');
  [['conjuncao', 'juntos'], ['oposicao', 'equilibrio'], ['quadratura', 'tensao'], ['trigono', 'flui'], ['sextil', 'oportunidade']].forEach(([id, w]) => { P(id, id); P(id, w, 'plin'); });
  P('orbe', 'exato'); P('orbe', 'orbe', 'plin');
  ['junta', 'equilibra', 'desafia', 'flui', 'portas'].forEach(w => P('resumo', w)); P('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
