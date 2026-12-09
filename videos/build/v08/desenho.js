// Cenas do vídeo 8: o Ascendente e os 4 ângulos
export default (h) => {
const { I, zodiacWheel, wt, ev, pop, item, placa, sub, art, CENAS, INK } = h;
const vis = (t, id, w, d = .2, n = 1) => t > wt(id, w, n) - d;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const SVG = (inner) => `<svg viewBox="0 0 1200 640" width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible">${inner}</svg>`;
const rotulo = (x, y, txt, cor, s, anchor = 'middle') => `<g transform="translate(${x},${y}) scale(${s})"><text text-anchor="${anchor}" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="34" fill="${cor}" stroke="#0b1530" stroke-width="6" paint-order="stroke">${txt}</text></g>`;

// cruz dos ângulos: k = quantos já apareceram (ASC, MC, DSC, FC)
function cruz(t, tempos, cx = 600, cy = 290, r = 230) {
  const [ta, tm, td, tf] = tempos; let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#13224a" stroke="#e0c381" stroke-width="4"/>`;
  s += `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#e0c381" stroke-width="3" opacity=".6"/><line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}" stroke="#e0c381" stroke-width="3" opacity=".6"/>`;
  const P = (tt, x, y, txt, sub2, cor, anc, dx, dy) => t > tt ? `<circle cx="${x}" cy="${y}" r="${14 * pop(t, tt)}" fill="${cor}" stroke="${INK}" stroke-width="3"/>` + rotulo(x + dx, y + dy, txt, cor, pop(t, tt), anc) + rotulo(x + dx, y + dy + 40, `<tspan font-size="24" fill="#fff">${sub2}</tspan>`, '#fff', pop(t, tt), anc) : '';
  s += P(ta, cx - r, cy, 'ASC', 'o nascer', '#ffb36b', 'end', -24, -10) + P(tm, cx, cy - r, 'MEIO DO CÉU', 'carreira', '#ffd65a', 'start', 28, 0)
    + P(td, cx + r, cy, 'DESC', 'parceiros', '#8fd3d9', 'start', 24, -10) + P(tf, cx, cy + r, 'FUNDO DO CÉU', 'lar e raízes', '#9fc6e8', 'start', 28, -30);
  return SVG(s);
}

const DESENHO = {
  abertura: (t, c) => item(art('asc', I.ascendantArt), 600, 0, 700, pop(t, c.start + .2)) + (vis(t, 'abertura', 'ascendente') ? placa('ASCENDENTE', 600, 570, pop(t, wt('abertura', 'ascendente') - .2)) : ''),
  horizonte: (t, c) => { const ang = (t - c.start) * 5;
    return item(zodiacWheel({ ticks: false }), 600, 150, 560, 1, `transform:rotate(${ang}deg)`)
      + SVG(`<rect x="0" y="430" width="1200" height="300" fill="#1d3b2a" opacity=".96"/><line x1="0" y1="430" x2="1200" y2="430" stroke="#e0c381" stroke-width="4"/>`)
      + (vis(t, 'horizonte', 'leste') ? SVG(rotulo(230, 400, 'LESTE', '#ffb36b', pop(t, wt('horizonte', 'leste') - .2)) + `<path d="M300 430 L340 430" stroke="#ffb36b" stroke-width="6"/>`) : '')
      + SVG(`<circle cx="${320 + 20 * Math.sin(t)}" cy="${430 - 40 * Math.min(1, (t - c.start) / 6)}" r="22" fill="#ffd65a" opacity=".9"/>`)
      + (vis(t, 'horizonte', 'ascendente') ? placa('o signo nascendo = seu Ascendente', 600, 560, pop(t, wt('horizonte', 'ascendente') - .2)) : ''); },
  relogio: (t, c) => item(zodiacWheel({ ticks: false }), 600, 0, 460, pop(t, c.start + .5), `transform:scale(${pop(t, c.start + .5)}) rotate(${(t - c.start) * 12}deg)`)
    + (vis(t, 'relogio', 'duas') ? placa('≈ 2 horas = 1 signo novo', 600, 520, pop(t, wt('relogio', 'duas') - .2)) : '')
    + (vis(t, 'relogio', 'hora', .2, 2) ? sub('a hora do nascimento importa!', 600, 600, pop(t, wt('relogio', 'hora', 2) - .2)) : ''),
  porta: (t, c) => { const tp = wt('porta', 'porta') - .2, ab = Math.min(1, Math.max(0, (t - tp) / 1.2));
    return SVG(`<rect x="470" y="40" width="260" height="400" rx="16" fill="#ffd98a" opacity=".9"/><g transform="translate(470,40) scale(${1 - .75 * ab},1)"><rect width="260" height="400" rx="16" fill="#8a5a2b" stroke="${INK}" stroke-width="6"/><circle cx="220" cy="210" r="12" fill="#e0c381"/></g>
      <text x="600" y="250" text-anchor="middle" font-size="90" opacity="${ab}">☺</text>`)
      + (t > tp ? placa('a porta de entrada', 600, 500, pop(t, tp)) : '') + (vis(t, 'porta', 'impressao') ? sub('a primeira impressão', 600, 580, pop(t, wt('porta', 'impressao') - .2)) : ''); },
  angulos: (t, c) => cruz(t, [wt('angulos', 'ascendente') - .2, wt('angulos', 'meio') - .2, 1e9, 1e9]) + (vis(t, 'angulos', 'quatro') && !vis(t, 'angulos', 'ascendente') ? placa('4 ângulos', 600, 600, pop(t, wt('angulos', 'quatro') - .2)) : ''),
  angulos2: (t, c) => cruz(t, [0, 0, wt('angulos2', 'descendente') - .2, wt('angulos2', 'fundo') - .2]),
  resumo: (t, c) => cruz(t, [0, 0, 0, 0], 330, 260, 190) + placa('ASC = o signo que nascia', 880, 150, pop(t, c.start + .3)) + sub('na hora em que você nasceu', 880, 230, pop(t, c.start + .6))
    + (vis(t, 'resumo', 'angulos') ? placa('4 ângulos = pontos fortes', 880, 330, pop(t, wt('resumo', 'angulos') - .2)) : '')
    + (vis(t, 'resumo', 'exercicio') ? fim(t, wt('resumo', 'exercicio') - .2, 880, 450) : ''),
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop', n = 1) => ev(wt(id, w, n) - .2, s);
  P('abertura', 'ascendente', 'plin'); P('horizonte', 'leste'); P('horizonte', 'ascendente', 'plin');
  P('relogio', 'duas', 'plin'); P('relogio', 'hora', 'pop', 2); P('porta', 'porta', 'plin'); P('porta', 'impressao');
  P('angulos', 'quatro'); P('angulos', 'ascendente', 'plin'); P('angulos', 'meio', 'plin'); P('angulos2', 'descendente', 'plin'); P('angulos2', 'fundo', 'plin');
  P('resumo', 'angulos'); P('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
