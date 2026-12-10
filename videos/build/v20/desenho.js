// Cenas do vídeo 20: lendo um mapa de exemplo (AC Libra)
export default (h) => {
const { wt, ev, pop, ease, clamp, placa, sub, CENAS, INK } = h;
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const pl = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? placa(txt, x, y, pop(t, at(id, w, n))) : '';
const SG = ['Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes', 'Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem'];
const OURO = '#8a6d2c', AZ = '#2d4f86';
// planetas: [nome, casa, desvio, cor]
const PL = { venus: ['Vênus', 4, -9, '#f0a0c0'], marte: ['Marte', 4, 9, '#d0573a'], sol: ['Sol', 7, 0, '#ffd65a'], lua: ['Lua', 10, 0, '#dfe7f5'] };
const cx = 330, cy = 300, R = 255, r0 = 70;
const p = (th, r) => [cx - r * Math.cos(th * Math.PI / 180), cy + r * Math.sin(th * Math.PI / 180)];
const pp = id => { const [, n, d] = PL[id]; return p((n - 1) * 30 + 15 + d, r0 + 40); };
function roda(t, o = {}) {
  let s = `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible">`;
  for (let n = 1; n <= 12; n++) { const a = (n - 1) * 30, b = a + 30, [x1, y1] = p(a, R), [x2, y2] = p(b, R), [x3, y3] = p(b, r0), [x4, y4] = p(a, r0);
    s += `<path d="M${x1} ${y1} A${R} ${R} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r0} ${r0} 0 0 1 ${x4} ${y4}Z" fill="${(o.cor && o.cor(n)) || '#13224a'}" stroke="#e0c381" stroke-width="2.5"/>`;
    const [tx, ty] = p(a + 15, R - 28); s += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="26" fill="#fbf3df" stroke="#0b1530" stroke-width="5" paint-order="stroke">${n}</text>`;
    if (o.signos != null && o.signos >= n) { const [ux, uy] = p(a + 15, R - 64); s += `<text x="${ux}" y="${uy}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="700" font-size="16" fill="#ffd65a">${SG[n - 1]}</text>`; } }
  s += `<line x1="${cx - R - 20}" y1="${cy}" x2="${cx + R + 20}" y2="${cy}" stroke="#ffd65a" stroke-width="4"/><text x="${cx - R - 30}" y="${cy - 14}" text-anchor="end" font-family="Segoe UI" font-weight="800" font-size="28" fill="#ffd65a" transform="scale(1)">AC</text>`;
  (o.linhas || []).forEach(([a, b, cor, t0]) => { const e = ease(clamp((t - t0) / .6)); if (e <= 0) return; const [x1, y1] = pp(a), [x2, y2] = pp(b); s += `<line x1="${x1}" y1="${y1}" x2="${x1 + (x2 - x1) * e}" y2="${y1 + (y2 - y1) * e}" stroke="${cor}" stroke-width="7" stroke-linecap="round"/>`; });
  Object.entries(o.planetas || {}).forEach(([id, t0]) => { const sc = pop(t, t0); if (sc <= 0) return; const [x, y] = pp(id), [nome, , , cor] = PL[id];
    s += `<circle cx="${x}" cy="${y}" r="${22 * sc}" fill="${cor}" stroke="${INK}" stroke-width="4"/><text x="${x}" y="${id === 'venus' ? y + 44 : y - 34}" text-anchor="middle" font-family="Segoe UI" font-weight="800" font-size="20" fill="#fbf3df" stroke="#0b1530" stroke-width="5" paint-order="stroke">${nome}</text>`; });
  return s + '</svg>'; }
const ANT = -9; // já visível
const todos = { venus: ANT, marte: ANT, sol: ANT, lua: ANT };
const LINHAS = [['lua', 'venus', '#f1f1f1', ANT], ['lua', 'marte', '#f1f1f1', ANT], ['sol', 'venus', '#e76f51', ANT], ['sol', 'marte', '#e76f51', ANT]];
const X = 935;
const DESENHO = {
  abertura: (t, c) => roda(t, { signos: 12 * clamp((t - c.start - 1) / 3) | 0 }) + pl(t, 'abertura', 'inteiro', 'um mapa inteiro', X, 200) + pl(t, 'abertura', 'exemplo', 'mapa de EXEMPLO', X, 320),
  dados: (t, c) => roda(t, { cor: n => n === 1 && vis(t, 'dados', 'libra') ? OURO : null, signos: vis(t, 'dados', 'libra') ? 1 : 0 }) + pl(t, 'dados', 'dados', '1. dados ✓', X, 180) + pl(t, 'dados', 'libra', 'Ascendente em LIBRA', X, 300),
  casas: (t, c) => roda(t, { signos: Math.min(12, 1 + Math.floor((t - c.start) * 2)) }) + pl(t, 'casas', 'inteiros', 'Signos Inteiros', X, 200) + pl(t, 'casas', 'virgem', 'Libra = 1 … Virgem = 12', X, 320),
  regente: (t, c) => roda(t, { signos: 12, cor: n => n === 4 && vis(t, 'regente', 'capricornio') ? OURO : null, planetas: { venus: at('regente', 'capricornio') } }) + pl(t, 'regente', 'venus', 'regente de Libra = VÊNUS', X, 150)
      + pl(t, 'regente', 'capricornio', 'Vênus na casa 4', X, 270) + pl(t, 'regente', 'lar', 'vida voltada ao lar', X, 390),
  luzes: (t, c) => roda(t, { signos: 12, planetas: { venus: ANT, sol: at('luzes', 'sol'), lua: at('luzes', 'lua') } }) + pl(t, 'luzes', 'sol', 'Sol em Áries, casa 7', X, 120) + pl(t, 'luzes', 'exaltado', 'exaltado: parcerias', X, 220)
      + pl(t, 'luzes', 'lua', 'Lua em Câncer, casa 10', X, 340) + pl(t, 'luzes', 'domicilio', 'domicílio: carreira', X, 440),
  marte: (t, c) => roda(t, { signos: 12, planetas: { venus: ANT, sol: ANT, lua: ANT, marte: at('marte', 'marte') } }) + pl(t, 'marte', 'marte', 'Marte na casa 4', X, 180) + pl(t, 'marte', 'exaltado', 'exaltado: constrói o lar', X, 300),
  oposicao: (t, c) => roda(t, { signos: 12, planetas: todos, linhas: [['lua', 'venus', '#f1f1f1', at('oposicao', 'oposicao')], ['lua', 'marte', '#f1f1f1', at('oposicao', 'oposicao') + .3]] }) + pl(t, 'oposicao', 'oposicao', 'OPOSIÇÃO: casa 10 × casa 4', X, 200) + pl(t, 'oposicao', 'carreira', 'carreira × lar', X, 320),
  tquadrada: (t, c) => roda(t, { signos: 12, planetas: todos, linhas: [...LINHAS.slice(0, 2), ['sol', 'venus', '#e76f51', at('tquadrada', 'quadratura')], ['sol', 'marte', '#e76f51', at('tquadrada', 'quadratura') + .3]] }) + pl(t, 'tquadrada', 'quadratura', 'Sol faz quadratura', X, 200) + pl(t, 'tquadrada', 'apice', 'T-QUADRADA: Sol no ápice', X, 320),
  cardinais: (t, c) => { let s = roda(t, { signos: 12, planetas: todos, linhas: LINHAS, cor: n => [1, 4, 7, 10].includes(n) && vis(t, 'cardinais', 'cardinais') ? OURO : null }) + pl(t, 'cardinais', 'cardinais', 'signos CARDINAIS', X, 150);
    ['libra', 'aries', 'cancer', 'capricornio'].forEach((w, i) => { if (vis(t, 'cardinais', w)) s += sub(['Libra', 'Áries', 'Câncer', 'Capricórnio'][i], X, 210 + i * 50, pop(t, at('cardinais', w))); });
    return s + pl(t, 'cardinais', 'iniciativa', 'iniciativa', X, 460); },
  tema: (t, c) => roda(t, { signos: 12, planetas: todos, linhas: LINHAS.slice(0, 2), cor: n => (n === 4 || n === 10) && vis(t, 'tema', 'eixo') ? OURO : null }) + pl(t, 'tema', 'repete', 'o que se REPETE?', X, 130) + pl(t, 'tema', 'eixo', 'eixo lar ↔ carreira', X, 240) + pl(t, 'tema', 'tema', 'TEMA: a casa e o mundo', X, 370),
  saida: (t, c) => roda(t, { signos: 12, planetas: todos, linhas: LINHAS, cor: n => n === 7 && vis(t, 'saida', 'saida') ? AZ : n === 1 && vis(t, 'saida', 'libra') ? OURO : null }) + pl(t, 'saida', 'saida', 'a saída: o Sol na casa 7', X, 200) + pl(t, 'saida', 'parcerias', 'as parcerias ajudam', X, 320) + pl(t, 'saida', 'libra', 'a cara de Libra ✦', X, 440),
  resumo: (t, c) => { let s = ''; ['dados', 'ascendente', 'luzes', 'planetas', 'aspectos', 'tema'].forEach((w, i) => { if (vis(t, 'resumo', w)) s += placa(['dados', 'Ascendente e regente', 'luzes', 'planetas', 'aspectos', 'tema que se repete'][i], 600, 40 + i * 72, pop(t, at('resumo', w))); });
    return s + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 500) : ''); },
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'exemplo', 'plin'); Q('dados', 'libra', 'plin'); Q('casas', 'inteiros'); Q('regente', 'venus'); Q('regente', 'capricornio', 'plin'); Q('luzes', 'sol'); Q('luzes', 'lua');
  Q('marte', 'marte'); Q('marte', 'exaltado', 'plin'); Q('oposicao', 'oposicao', 'plin'); Q('tquadrada', 'quadratura'); Q('tquadrada', 'apice', 'plin');
  Q('cardinais', 'cardinais', 'plin'); Q('tema', 'repete'); Q('tema', 'tema', 'plin'); Q('saida', 'saida'); Q('saida', 'parcerias', 'plin');
  ['dados', 'ascendente', 'luzes', 'planetas', 'aspectos', 'tema'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
