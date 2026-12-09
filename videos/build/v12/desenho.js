// Cenas do vídeo 12: configurações planetárias
export default (h) => {
const { I, wt, ev, pop, ease, clamp, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w) => wt(id, w) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const COR = { op: '#f1f1f1', qd: '#e76f51', tr: '#6fc293', sx: '#6fa6d8', qc: '#ffd65a' };
const PC = ['#ffd65a', '#d0573a', '#8fd1ff', '#c99bff', '#7fe0a0'];
// pts: ângulos; ln: [i, j, tipo]; t0 início; cada linha entra 0.4 s depois da anterior
function cfg(pts, ln, t, t0, o = {}) { const cx = o.cx ?? 330, cy = o.cy ?? 290, R = o.R ?? 230, k = R / 230;
  const p = (a, r = R) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  let s = `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#13224a" stroke="#e0c381" stroke-width="${4 * k}"/>`;
  ln.forEach(([i, j, tp], n) => { const e = ease(clamp((t - t0 - .5 - n * .4) / .5)); if (e <= 0) return; const [ax, ay] = p(pts[i]), [bx, by] = p(pts[j]);
    s += `<line x1="${ax}" y1="${ay}" x2="${ax + (bx - ax) * e}" y2="${ay + (by - ay) * e}" stroke="${COR[tp]}" stroke-width="${7 * k}" stroke-linecap="round"${tp === 'qc' ? ` stroke-dasharray="${14 * k} ${10 * k}"` : ''}/>`; });
  pts.forEach((a, i) => { const sc = pop(t, t0 + i * .12); if (sc <= 0) return; const [x, y] = p(a);
    s += `<circle cx="${x}" cy="${y}" r="${22 * k * sc}" fill="${PC[i % 5]}" stroke="${INK}" stroke-width="${4 * k}"/>`;
    if (o.apice === i) s += `<text x="${p(a, R + 50)[0]}" y="${p(a, R + 50)[1]}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="34" fill="#ffd65a" stroke="#0b1530" stroke-width="6" paint-order="stroke">ápice</text>`; });
  return s + '</svg>'; }
const F = {
  stellium: [[100, 112, 124, 136], []],
  gtrigono: [[20, 140, 260], [[0, 1, 'tr'], [1, 2, 'tr'], [2, 0, 'tr']]],
  tquadrada: [[90, 270, 0], [[0, 1, 'op'], [0, 2, 'qd'], [1, 2, 'qd']]],
  cruz: [[0, 90, 180, 270], [[0, 2, 'op'], [1, 3, 'op'], [0, 1, 'qd'], [1, 2, 'qd'], [2, 3, 'qd'], [3, 0, 'qd']]],
  yod: [[0, 150, 210], [[1, 2, 'sx'], [1, 0, 'qc'], [2, 0, 'qc']]],
};
const cena = (id, frases, extra = {}) => (t, c) => { const [pts, ln] = F[extra.f || id]; let s = cfg(pts, ln, t, c.start + .2, extra);
  frases.forEach(([w, txt, y], i) => { if (vis(t, id, w)) s += placa(txt, 860, y, pop(t, at(id, w))); }); return s; };

const DESENHO = {
  abertura: (t, c) => { let s = cfg(...F.gtrigono, t, c.start + .3); if (vis(t, 'abertura', 'configuracoes')) s += placa('CONFIGURAÇÕES', 860, 290, pop(t, at('abertura', 'configuracoes'))); return s; },
  stellium: (t, c) => { const g = vis(t, 'stellium', 'juntos') ? `<svg width="1200" height="640" style="position:absolute;left:0;top:0"><circle cx="${330 + 230 * Math.sin(118 * Math.PI / 180)}" cy="${290 - 230 * Math.cos(118 * Math.PI / 180)}" r="${90 * pop(t, at('stellium', 'juntos'))}" fill="#ffd65a" opacity=".22"/></svg>` : '';
    return g + cena('stellium', [['stellium', 'STELLIUM: 3 ou mais juntos', 220], ['forte', 'um assunto forte', 360]])(t, c); },
  gtrigono: cena('gtrigono', [['triangulo', 'GRANDE TRÍGONO', 220], ['talento', 'talento que flui', 360]]),
  tquadrada: cena('tquadrada', [['oposicao', 'T-QUADRADA', 180], ['apice', 'ápice = pressão', 300], ['cresce', '…e crescimento', 420]], { apice: 2 }),
  cruz: cena('cruz', [['cruz', 'GRANDE CRUZ', 220], ['equilibrio', 'pede equilíbrio', 360]]),
  yod: cena('yod', [['yod', 'YOD: o dedo', 220], ['missao', 'missão especial', 360]], { apice: 0 }),
  dica: (t, c) => { let s = cfg(...F.gtrigono, t, c.start - 5);
    if (vis(t, 'dica', 'diz')) s += placa('sozinho não diz tudo', 880, 110, pop(t, at('dica', 'diz')));
    if (vis(t, 'dica', 'planetas')) ['marte', 'venus', 'saturno'].forEach((p, i) => { s += med('p' + p, () => I.planetArt(p), 710 + i * 170, 200, .7 * pop(t, at('dica', 'planetas') + i * .2)); });
    return s; },
  resumo: (t, c) => { let s = ''; [['stellium', 'concentra'], ['gtrigono', 'flui'], ['tquadrada', 'pressiona'], ['cruz', 'equilibrio']].forEach(([id, w], i) => { const x = 160 + i * 290, tw = at('resumo', w);
      s += cfg(F[id][0], F[id][1], t, c.start + i * .15 - 2, { cx: x, cy: 170, R: 110 }); if (t > tw) s += sub(w === 'equilibrio' ? 'equilíbrio' : w, x, 310, pop(t, tw)); });
    return s + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 470) : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'configuracoes', 'plin'); Q('stellium', 'stellium', 'plin'); Q('stellium', 'forte'); Q('gtrigono', 'triangulo', 'plin'); Q('gtrigono', 'talento');
  Q('tquadrada', 'oposicao', 'plin'); Q('tquadrada', 'apice'); Q('tquadrada', 'cresce'); Q('cruz', 'cruz', 'plin'); Q('cruz', 'equilibrio');
  Q('yod', 'yod', 'plin'); Q('yod', 'missao'); Q('dica', 'diz'); Q('dica', 'planetas', 'plin');
  ['concentra', 'flui', 'pressiona', 'equilibrio'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
