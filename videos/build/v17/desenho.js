// Cenas do vídeo 17: aspectos, parte 2
export default (h) => {
const { I, wt, ev, pop, ease, clamp, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const pl = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? placa(txt, x, y, pop(t, at(id, w, n))) : '';
const sb = (t, id, w, txt, x, y) => vis(t, id, w) ? sub(txt, x, y, pop(t, at(id, w))) : '';
// g = ângulo atual do planeta B; alvo = ponto exato (marca); faixa = orbe
function roda(g, cor, o = {}) { const cx = 340, cy = 300, R = 230, p = (a, r = R) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const [ax, ay] = p(0), [bx, by] = p(g);
  let s = `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#13224a" stroke="#e0c381" stroke-width="4"/>`;
  if (o.faixa) { const [f1x, f1y] = p(o.alvo - o.faixa), [f2x, f2y] = p(o.alvo + o.faixa); s += `<path d="M${cx} ${cy} L${f1x} ${f1y} A${R} ${R} 0 0 1 ${f2x} ${f2y} Z" fill="${cor}" opacity=".3"/>`; }
  if (o.alvo != null) { const [mx, my] = p(o.alvo, R + 22), [nx, ny] = p(o.alvo, R - 22); s += `<line x1="${mx}" y1="${my}" x2="${nx}" y2="${ny}" stroke="#fbf3df" stroke-width="5"/>`; }
  s += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${cor}" stroke-width="7" stroke-linecap="round"${o.trac ? ' stroke-dasharray="16 10"' : ''}/>`;
  if (o.rot !== false) { const [lx, ly] = p(g / 2, 100); s += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="40" fill="${cor}" stroke="#0b1530" stroke-width="6" paint-order="stroke">${Math.round(g)}°</text>`; }
  s += `<circle cx="${ax}" cy="${ay}" r="26" fill="#ffd65a" stroke="${INK}" stroke-width="4"/><circle cx="${bx}" cy="${by}" r="26" fill="#d0573a" stroke="${INK}" stroke-width="4"/>`;
  return s + (o.extra || '') + '</svg>'; }
const AS = [['conjuncao', 'Conjunção'], ['oposicao', 'Oposição'], ['quadratura', 'Quadratura'], ['trigono', 'Trígono'], ['sextil', 'Sextil']];
const DESENHO = {
  abertura: (t, c) => { let s = ''; AS.forEach(([id, n], i) => { s += med('a' + id, () => I.aspectArt(id, n), 140 + i * 230, 30, .85 * pop(t, c.start + .3 + i * .25)); });
    return s + pl(t, 'abertura', 'detalhes', 'agora: os DETALHES', 600, 420); },
  orbe: (t, c) => { const ts = at('orbe', 'sextil'); return t < ts ? roda(180, '#f1f1f1', { alvo: 180, faixa: vis(t, 'orbe', 'maiores') ? 10 : 0 }) + pl(t, 'orbe', 'maiores', 'conjunção e oposição:<br>folga MAIOR', 900, 150)
      : roda(60, '#6fa6d8', { alvo: 60, faixa: 4 }) + placa('conjunção e oposição:<br>folga MAIOR', 900, 150, 1) + pl(t, 'orbe', 'menor', 'sextil: folga menor', 900, 320); },
  luzes: (t, c) => med('psol', () => I.planetArt('sol'), 360, 40, pop(t, at('luzes', 'sol'))) + med('plua', () => I.planetArt('lua'), 840, 40, pop(t, at('luzes', 'lua'))) + pl(t, 'luzes', 'maior', 'as luzes ganham folga maior', 600, 440),
  partil: (t, c) => roda(90, '#e76f51', { alvo: 90 }) + pl(t, 'partil', 'exato', 'mais exato = mais forte', 900, 180) + pl(t, 'partil', 'partil', 'PARTIL:<br>o mesmo grau', 900, 330),
  aplicativo: (t, c) => { const k = clamp((t - c.start) / (c.dur || 8)); return roda(72 + 17 * k, '#e76f51', { alvo: 90, faixa: 8 }) + pl(t, 'aplicativo', 'aplicativo', 'APLICATIVO →', 900, 180) + pl(t, 'aplicativo', 'crescendo', 'crescendo ↑<br>vai acontecer', 900, 330); },
  separativo: (t, c) => { const k = clamp((t - c.start) / (c.dur || 8)); return roda(91 + 17 * k, '#e76f51', { alvo: 90, faixa: 8 }) + pl(t, 'separativo', 'separativo', '← SEPARATIVO', 900, 180) + pl(t, 'separativo', 'diminuindo', 'diminuindo ↓<br>já aconteceu', 900, 330); },
  fora: (t, c) => roda(122, '#6fc293', { trac: true, extra: '' }) + sb(t, 'fora', 'aries', 'fim de Áries', 500, 40) + sb(t, 'fora', 'virgem', 'começo de Virgem', 590, 440)
      + pl(t, 'fora', 'elemento', 'fogo ≠ terra', 880, 150) + pl(t, 'fora', 'fraco', 'fora de signo: mais fraco', 880, 290),
  quincuncio: (t, c) => roda(150, '#ffd65a', { trac: true }) + pl(t, 'quincuncio', 'quincuncio', 'QUINCÚNCIO 150°', 880, 180) + pl(t, 'quincuncio', 'ajuste', 'pede ajuste', 880, 320),
  temperos: (t, c) => pl(t, 'temperos', 'menores', 'aspectos menores', 600, 140) + (vis(t, 'temperos', 'temperos') ? `<div class="sub" style="left:600px;top:200px;transform:translate(-50%,0) scale(${pop(t, at('temperos', 'temperos'))});font-size:70px">✦</div>` + sub('= temperos', 600, 300, pop(t, at('temperos', 'temperos') + .2)) : '')
      + pl(t, 'temperos', 'principais', '1º os principais, depois os temperos', 600, 470),
  tom: (t, c) => { const tv = at('tom', 'venus'), tm = at('tom', 'mercurio'); const ln = (y, t0) => { const k = clamp((t - t0) / .5); return k <= 0 ? '' : `<svg width="1200" height="640" style="position:absolute;left:0;top:0"><line x1="260" y1="${y}" x2="${260 + 300 * k}" y2="${y}" stroke="#e76f51" stroke-width="8" stroke-linecap="round"/></svg>`; };
    let s = ln(95, tv + .3) + ln(330, tm + .3);
    if (t > tv) s += med('pvenus', () => I.planetArt('venus'), 200, 0, .7 * pop(t, tv)) + med('pmarte', () => I.planetArt('marte'), 620, 0, .7 * pop(t, at('tom', 'marte'))) + sb(t, 'tom', 'paixao', 'paixão e conflito no amor', 920, 70);
    if (t > tm) s += med('pmercurio', () => I.planetArt('mercurio'), 200, 235, .7 * pop(t, tm)) + med('psaturno', () => I.planetArt('saturno'), 620, 235, .7 * pop(t, at('tom', 'saturno'))) + sb(t, 'tom', 'pensamento', 'pensamento cobrado', 920, 305);
    return s + pl(t, 'tom', 'mesmo', 'mesma quadratura, outro tom', 600, 540); },
  resumo: (t, c) => pl(t, 'resumo', 'folga', 'orbe = folga', 600, 70) + pl(t, 'resumo', 'forte', 'exato = mais forte', 600, 170) + pl(t, 'resumo', 'cresce', 'aplicativo cresce', 600, 270) + pl(t, 'resumo', 'diminui', 'separativo diminui', 600, 370)
      + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 500) : ''),
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'detalhes', 'plin'); Q('orbe', 'maiores'); Q('orbe', 'menor'); Q('luzes', 'sol'); Q('luzes', 'lua'); Q('luzes', 'maior', 'plin');
  Q('partil', 'exato'); Q('partil', 'partil', 'plin'); Q('aplicativo', 'aplicativo', 'plin'); Q('aplicativo', 'crescendo'); Q('separativo', 'separativo', 'plin'); Q('separativo', 'diminuindo');
  Q('fora', 'aries'); Q('fora', 'virgem'); Q('fora', 'fraco', 'plin'); Q('quincuncio', 'quincuncio', 'plin'); Q('quincuncio', 'ajuste'); Q('temperos', 'temperos', 'plin'); Q('temperos', 'principais');
  Q('tom', 'venus'); Q('tom', 'mercurio'); Q('tom', 'mesmo', 'plin'); ['folga', 'forte', 'cresce', 'diminui'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
