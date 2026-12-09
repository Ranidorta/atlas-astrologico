// Cenas do vídeo 9: as 12 casas
export default (h) => {
const { I, wt, ev, pop, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2, n = 1) => t > wt(id, w, n) - d;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const W = I.HOUSE_WORDS;

// três casas por cena: [número, palavra falada, ocorrência]
const grupo = (lista) => (t, c) => { let s = ''; lista.forEach(([n, w, k], i) => { const x = 200 + i * 400, tw = wt(c.id, w, k) - .2;
  if (t > tw) s += med('h' + n, () => I.houseArt(n), x, 20, 1.15 * pop(t, tw)) + (t > tw + 1 ? sub(W[n][1].split(',').slice(0, 2).join(','), x, 480, pop(t, tw + 1)) : ''); }); return s; };

function roda(t, c) { const cx = 600, cy = 290, R = 250, p = (lon, r) => [cx - r * Math.cos(lon * Math.PI / 180), cy + r * Math.sin(lon * Math.PI / 180)];
  let s = `<svg viewBox="0 0 1200 640" width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#13224a" stroke="#e0c381" stroke-width="4"/>`;
  const n = Math.min(12, Math.floor((t - c.start - .8) / ((c.dur - 1.5) / 12)) + 1);
  for (let k = 0; k < 12; k++) { const [x, y] = p(k * 30, R); s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e0c381" stroke-width="${k % 3 ? 1.5 : 3.5}" opacity=".6"/>`; }
  for (let k = 0; k < Math.max(0, n); k++) { const [x, y] = p(k * 30 + 15, R * .68); s += `<circle cx="${x}" cy="${y}" r="30" fill="#c9a45c" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${y + 2}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="30" fill="${INK}">${k + 1}</text>`; }
  const [ax, ay] = p(0, R); s += `<text x="${ax - 20}" y="${ay - 16}" text-anchor="end" font-family="Segoe UI" font-weight="800" font-size="32" fill="#ffb36b" stroke="#0b1530" stroke-width="6" paint-order="stroke">ASC →</text>`;
  s += `<path d="M ${cx - 110} ${cy + 150} A 190 190 0 0 0 ${cx + 110} ${cy + 150}" fill="none" stroke="#ffd98a" stroke-width="5" marker-end="url(#seta)"/><defs><marker id="seta" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#ffd98a"/></marker></defs>`;
  return s + '</svg>'; }

const DESENHO = {
  abertura: (t, c) => item(art('mandala', I.housesMandala), 600, 0, 560, pop(t, c.start + .2)) + (vis(t, 'abertura', 'cenario') ? placa('casas = o cenário', 600, 580, pop(t, wt('abertura', 'cenario') - .2)) : ''),
  c1: grupo([[1, 'primeira', 1], [2, 'segunda', 1], [3, 'terceira', 1]]),
  c2: grupo([[4, 'quarta', 1], [5, 'quinta', 1], [6, 'sexta', 1]]),
  c3: grupo([[7, 'setima', 1], [8, 'oitava', 1], [9, 'nona', 1]]),
  c4: grupo([[10, 'decima', 1], [11, 'decima', 2], [12, 'decima', 3]]),
  ordem: (t, c) => roda(t, c),
  resumo: (t, c) => item(art('teatro', I.theaterArt), 330, 40, 560, pop(t, c.start + .2))
    + (vis(t, 'resumo', 'ator') ? placa('planeta = ator', 900, 80, pop(t, wt('resumo', 'ator') - .2)) : '')
    + (vis(t, 'resumo', 'roupa') ? placa('signo = roupa', 900, 180, pop(t, wt('resumo', 'roupa') - .2)) : '')
    + (vis(t, 'resumo', 'lugar') ? placa('casa = lugar da vida', 900, 280, pop(t, wt('resumo', 'lugar') - .2)) : '')
    + (vis(t, 'resumo', 'exercicio') ? fim(t, wt('resumo', 'exercicio') - .2, 900, 400) : ''),
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop', n = 1) => ev(wt(id, w, n) - .2, s);
  P('abertura', 'cenario', 'plin');
  [['c1', 'primeira', 1], ['c1', 'segunda', 1], ['c1', 'terceira', 1], ['c2', 'quarta', 1], ['c2', 'quinta', 1], ['c2', 'sexta', 1], ['c3', 'setima', 1], ['c3', 'oitava', 1], ['c3', 'nona', 1], ['c4', 'decima', 1], ['c4', 'decima', 2], ['c4', 'decima', 3]]
    .forEach(([id, w, n]) => { P(id, w, 'pop', n); ev(wt(id, w, n) + .8, 'clique'); });
  P('ordem', 'ascendente', 'plin'); ['ator', 'roupa', 'lugar'].forEach(w => P('resumo', w, 'plin')); P('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
