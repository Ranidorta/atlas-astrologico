// Cenas do vídeo 19: configurações, parte 2
export default (h) => {
const { wt, ev, pop, ease, clamp, placa, sub, CENAS, INK } = h;
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const pl = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? placa(txt, x, y, pop(t, at(id, w, n))) : '';
const COR = { op: '#f1f1f1', qd: '#e76f51', tr: '#6fc293', sx: '#6fa6d8' };
const PC = ['#ffd65a', '#d0573a', '#8fd1ff', '#c99bff', '#7fe0a0', '#f0a0c0', '#e0c381', '#9fd8c0', '#f5b26b', '#b0b8ff'];
function cfg(pts, ln, t, t0, o = {}) { const cx = o.cx ?? 330, cy = o.cy ?? 290, R = o.R ?? 230, k = R / 230;
  const p = (a, r = R) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  let s = `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#13224a" stroke="#e0c381" stroke-width="${4 * k}"/>`;
  if (o.arco) { const [a, b] = o.arco, e = ease(clamp((t - o.arcoT) / .8)); if (e > 0) { const bb = a + (b - a) * e, [x1, y1] = p(a), [x2, y2] = p(bb); s += `<path d="M${cx} ${cy} L${x1} ${y1} A${R} ${R} 0 ${bb - a > 180 ? 1 : 0} 1 ${x2} ${y2}Z" fill="#ffd65a" opacity=".18"/>`; } }
  ln.forEach(([i, j, tp], n) => { const e = ease(clamp((t - t0 - .5 - n * .4) / .5)); if (e <= 0) return; const [ax, ay] = p(pts[i]), [bx, by] = p(pts[j]);
    s += `<line x1="${ax}" y1="${ay}" x2="${ax + (bx - ax) * e}" y2="${ay + (by - ay) * e}" stroke="${COR[tp]}" stroke-width="${7 * k}" stroke-linecap="round"/>`; });
  pts.forEach((a, i) => { const sc = pop(t, t0 + i * .1); if (sc <= 0) return; const [x, y] = p(a, R - 26 * k);
    s += `<circle cx="${x}" cy="${y}" r="${(o.big === i ? 30 : 20) * k * sc}" fill="${PC[i % 10]}" stroke="${INK}" stroke-width="${4 * k}"/>`;
    if (o.rotulo && o.rotulo[0] === i) { const [lx, ly] = p(a, R + 46); s += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="34" fill="#ffd65a" stroke="#0b1530" stroke-width="6" paint-order="stroke">${o.rotulo[1]}</text>`; } });
  return s + '</svg>'; }
const PIPA = [[0, 120, 240, 180], [[0, 1, 'tr'], [1, 2, 'tr'], [2, 0, 'tr'], [0, 3, 'op'], [3, 1, 'sx'], [3, 2, 'sx']]];
const RET = [[30, 150, 210, 330], [[0, 2, 'op'], [1, 3, 'op'], [0, 1, 'tr'], [2, 3, 'tr'], [3, 0, 'sx'], [1, 2, 'sx']]];
const esp = n => Array.from({ length: 10 }, (_, i) => n(i));
const FEIXE = esp(i => 60 + i * 12), TIG = esp(i => 10 + i * 18), BALDE = [...esp(i => 300 + i * 17).slice(0, 9), 188], LOCO = esp(i => 20 + i * 26), ESP = [5, 40, 80, 115, 150, 200, 230, 265, 300, 340];
const DESENHO = {
  abertura: (t, c) => cfg(...PIPA, t, c.start + .3) + pl(t, 'abertura', 'desenhos', '+ 2 desenhos', 880, 200) + pl(t, 'abertura', 'formato', '+ o formato do mapa', 880, 330),
  pipa: (t, c) => cfg(...PIPA, t, c.start + .2, { rotulo: [3, 'rabiola'] }) + pl(t, 'pipa', 'pipa', 'PIPA', 880, 160) + pl(t, 'pipa', 'direcao', 'talento com direção', 880, 300),
  retangulo: (t, c) => cfg(...RET, t, c.start + .2) + pl(t, 'retangulo', 'retangulo', 'RETÂNGULO<br>MÍSTICO', 880, 170) + pl(t, 'retangulo', 'tensao', 'tensão + facilidade', 880, 320) + pl(t, 'retangulo', 'equilibrio', 'equilíbrio que funciona', 880, 420),
  longe: (t, c) => cfg(ESP, [], t, c.start + .2) + pl(t, 'longe', 'longe', 'olhe de LONGE', 880, 200) + pl(t, 'longe', 'formato', 'o formato<br>conta uma história', 900, 340),
  feixe: (t, c) => cfg(FEIXE, [], t, c.start + .2, { arco: [55, 175], arcoT: c.start + 1 }) + pl(t, 'feixe', 'feixe', 'FEIXE', 880, 160) + pl(t, 'feixe', 'graus', 'tudo em ~120°', 880, 270) + pl(t, 'feixe', 'forca', 'poucos assuntos, muita força', 880, 380),
  tigela: (t, c) => cfg(TIG, [], t, c.start + .2, { arco: [5, 185], arcoT: c.start + 1 }) + pl(t, 'tigela', 'tigela', 'TIGELA', 880, 160) + pl(t, 'tigela', 'metade', 'metade cheia, metade vazia', 880, 270) + pl(t, 'tigela', 'buscar', 'busca o lado vazio', 880, 380),
  balde: (t, c) => cfg(BALDE, [], t, c.start + .2, { big: 9, rotulo: vis(t, 'balde', 'alca') ? [9, 'alça'] : null }) + pl(t, 'balde', 'balde', 'BALDE', 880, 160) + pl(t, 'balde', 'alca', 'o isolado = ALÇA', 880, 270) + pl(t, 'balde', 'virada', 'ponto de virada', 880, 380),
  locomotiva: (t, c) => cfg(LOCO, [], t, c.start + .2, { arco: [15, 260], arcoT: c.start + 1, big: vis(t, 'locomotiva', 'primeiro') ? 9 : -1, rotulo: vis(t, 'locomotiva', 'primeiro') ? [9, 'puxa'] : null }) + pl(t, 'locomotiva', 'locomotiva', 'LOCOMOTIVA', 880, 160) + pl(t, 'locomotiva', 'tercos', '2/3 do mapa, em fila', 880, 270) + pl(t, 'locomotiva', 'puxa', 'o primeiro puxa', 880, 380),
  espalhado: (t, c) => cfg(ESP, [], t, c.start + .2) + pl(t, 'espalhado', 'espalhado', 'ESPALHADO', 880, 200) + pl(t, 'espalhado', 'interesses', 'muitos interesses', 880, 330),
  silhueta: (t, c) => `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><g transform="translate(600 150) scale(${pop(t, at('silhueta', 'silhueta'))})"><path d="M-130 20 L0 -110 L130 20 L100 20 L100 130 L-100 130 L-100 20Z" fill="#0b1530" stroke="#e0c381" stroke-width="6" stroke-linejoin="round"/></g></svg>`
      + pl(t, 'silhueta', 'impressao', 'formato = primeira impressão', 600, 330) + pl(t, 'silhueta', 'detalhes', 'depois, os detalhes', 600, 450),
  resumo: (t, c) => cfg(...PIPA, t, c.start - 5, { cx: 200, cy: 170, R: 120 }) + cfg(...RET, t, c.start - 5, { cx: 600, cy: 170, R: 120 }) + cfg(LOCO, [], t, c.start - 5, { cx: 1000, cy: 170, R: 120 })
      + (vis(t, 'resumo', 'pipa') ? sub('dá direção', 200, 320, pop(t, at('resumo', 'pipa'))) : '') + (vis(t, 'resumo', 'retangulo') ? sub('equilibra', 600, 320, pop(t, at('resumo', 'retangulo'))) : '') + (vis(t, 'resumo', 'energia') ? sub('onde está a energia', 1000, 320, pop(t, at('resumo', 'energia'))) : '')
      + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 480) : ''),
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'desenhos'); Q('abertura', 'formato', 'plin'); Q('pipa', 'pipa', 'plin'); Q('pipa', 'direcao'); Q('retangulo', 'retangulo', 'plin'); Q('retangulo', 'equilibrio');
  Q('longe', 'longe', 'plin'); Q('feixe', 'feixe', 'plin'); Q('feixe', 'forca'); Q('tigela', 'tigela', 'plin'); Q('tigela', 'buscar'); Q('balde', 'balde', 'plin'); Q('balde', 'alca'); Q('balde', 'virada');
  Q('locomotiva', 'locomotiva', 'plin'); Q('locomotiva', 'puxa'); Q('espalhado', 'espalhado', 'plin'); Q('silhueta', 'impressao'); Q('silhueta', 'detalhes', 'plin');
  ['pipa', 'retangulo', 'energia'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
