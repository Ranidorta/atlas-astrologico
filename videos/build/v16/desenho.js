// Cenas do vídeo 16: casas em grupos, parte 2
export default (h) => {
const { I, wt, ev, pop, clamp, placa, sub, CENAS, INK } = h;
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const OURO = '#c9a45c', VERDE = '#4f9e74', AZUL = '#4f7fb8', ROSA = '#b5607a';
const SG = ['Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes', 'Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem'];
// roda de casas: casa 1 logo abaixo do horizonte à esquerda, sentido anti-horário
function roda(o = {}) { const cx = o.cx ?? 330, cy = o.cy ?? 300, R = o.R ?? 250, r0 = R * .32;
  const p = (th, r) => [cx - r * Math.cos(th * Math.PI / 180), cy + r * Math.sin(th * Math.PI / 180)];
  let s = `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible">`;
  for (let n = 1; n <= 12; n++) { const a = (n - 1) * 30, b = a + 30, [x1, y1] = p(a, R), [x2, y2] = p(b, R), [x3, y3] = p(b, r0), [x4, y4] = p(a, r0);
    s += `<path d="M${x1} ${y1} A${R} ${R} 0 0 0 ${x2} ${y2} L${x3} ${y3} A${r0} ${r0} 0 0 1 ${x4} ${y4}Z" fill="${(o.cor && o.cor(n)) || '#13224a'}" stroke="#e0c381" stroke-width="2.5"/>`;
    const [tx, ty] = p(a + 15, (R + r0) / 2 + (o.signos ? 22 : 0)); s += `<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="${o.signos ? 30 : 38}" fill="#fbf3df" stroke="#0b1530" stroke-width="5" paint-order="stroke">${n}</text>`;
    if (o.signos) { const [ux, uy] = p(a + 15, (R + r0) / 2 - 30); s += `<text x="${ux}" y="${uy}" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="700" font-size="17" fill="#ffd65a">${SG[n - 1]}</text>`; } }
  s += `<line x1="${cx - R - 30}" y1="${cy}" x2="${cx + R + 30}" y2="${cy}" stroke="#ffd65a" stroke-width="5"/><line x1="${cx}" y1="${cy - R - 30}" x2="${cx}" y2="${cy + R + 30}" stroke="#ffd65a" stroke-width="3" stroke-dasharray="10 8"/>`;
  s += `<text x="${cx - R - 40}" y="${cy - 18}" text-anchor="end" font-family="Segoe UI" font-weight="800" font-size="26" fill="#ffd65a">AC</text><text x="${cx + R + 40}" y="${cy - 18}" font-family="Segoe UI" font-weight="800" font-size="26" fill="#ffd65a">DC</text>`;
  (o.linhas || []).forEach(([a, b, k]) => { if (k <= 0) return; const [x1, y1] = p((a - 1) * 30 + 15, r0), [x2, y2] = p((b - 1) * 30 + 15, r0); s += `<line x1="${x1}" y1="${y1}" x2="${x1 + (x2 - x1) * k}" y2="${y1 + (y2 - y1) * k}" stroke="#ffd65a" stroke-width="7" stroke-linecap="round"/>`; });
  return s + (o.extra || '') + '</svg>'; }
const grp = (lst, cor, t, t0) => n => lst.includes(n) && t > t0 + lst.indexOf(n) * .25 ? cor : null;
const pl = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? placa(txt, x, y, pop(t, at(id, w, n))) : '';
const sb = (t, id, w, txt, x, y) => vis(t, id, w) ? sub(txt, x, y, pop(t, at(id, w))) : '';
const A = [1, 4, 7, 10], Su = [2, 5, 8, 11], Ca = [3, 6, 9, 12];
const DESENHO = {
  abertura: (t, c) => roda() + pl(t, 'abertura', 'grupos', 'as casas em GRUPOS', 870, 300),
  angulares: (t, c) => roda({ cor: grp(A, OURO, t, at('angulares', 'um')) }) + pl(t, 'angulares', 'angulares', 'ANGULARES', 870, 200) + sb(t, 'angulares', 'fortes', 'as mais fortes', 870, 270) + sb(t, 'angulares', 'acontecem', 'onde tudo acontece', 870, 340),
  sucedentes: (t, c) => roda({ cor: n => A.includes(n) ? OURO : grp(Su, VERDE, t, at('sucedentes', 'dois'))(n) }) + pl(t, 'sucedentes', 'sucedentes', 'SUCEDENTES', 870, 200) + sb(t, 'sucedentes', 'sustentam', 'sustentam', 870, 270) + sb(t, 'sucedentes', 'guarda', 'guardam o conquistado', 870, 340),
  cadentes: (t, c) => roda({ cor: n => A.includes(n) ? OURO : Su.includes(n) ? VERDE : grp(Ca, AZUL, t, at('cadentes', 'tres'))(n) }) + pl(t, 'cadentes', 'cadentes', 'CADENTES', 870, 200) + sb(t, 'cadentes', 'preparo', 'preparo e mudança', 870, 270) + sb(t, 'cadentes', 'discreta', 'mais discretas', 870, 340),
  metades: (t, c) => { const tc = at('metades', 'cima'), tb = at('metades', 'baixo'); return roda({ cor: n => (n >= 7 && t > tc) ? OURO : (n <= 6 && t > tb) ? '#2b3a66' : null }) + pl(t, 'metades', 'cima', '↑ de cima: o mundo', 870, 160) + pl(t, 'metades', 'baixo', '↓ de baixo: o íntimo', 870, 440); },
  lados: (t, c) => { const ta = at('lados', 'ascendente'), td = at('lados', 'descendente'); return roda({ cor: n => ([10, 11, 12, 1, 2, 3].includes(n) && t > ta) ? ROSA : ([4, 5, 6, 7, 8, 9].includes(n) && t > td) ? VERDE : null })
      + pl(t, 'lados', 'ascendente', '← AC: por conta própria', 870, 200) + pl(t, 'lados', 'descendente', 'DC →: junto com os outros', 870, 380); },
  quadrantes: (t, c) => { const tq = at('quadrantes', 'quadrantes'), Q = [ROSA, VERDE, AZUL, OURO]; return roda({ cor: n => t > tq + Math.floor((n - 1) / 3) * .3 ? Q[Math.floor((n - 1) / 3)] : null }) + pl(t, 'quadrantes', 'quadrantes', '4 quadrantes × 3 casas', 870, 300); },
  pares: (t, c) => { const L = [[1, 7, 'outro'], [4, 10, 'carreira'], [2, 8, 'dividido']]; const PC = { 1: OURO, 7: OURO, 4: VERDE, 10: VERDE, 2: AZUL, 8: AZUL }, PW = { 1: 'outro', 7: 'outro', 4: 'carreira', 10: 'carreira', 2: 'dividido', 8: 'dividido' }; return roda({ cor: n => PC[n] && t > at('pares', PW[n]) - 1.5 ? PC[n] : null })
      + pl(t, 'pares', 'outro', '1 ↔ 7: eu e o outro', 870, 160) + pl(t, 'pares', 'carreira', '4 ↔ 10: lar e carreira', 870, 300) + pl(t, 'pares', 'dividido', '2 ↔ 8: meu e dividido', 870, 440); },
  comoonde: (t, c) => pl(t, 'comoonde', 'como', 'SIGNO = COMO', 600, 180) + pl(t, 'comoonde', 'onde', 'CASA = ONDE', 600, 320) + sb(t, 'comoonde', 'parte', 'em que parte da vida', 600, 400),
  sistemas: (t, c) => pl(t, 'sistemas', 'sistemas', 'sistemas de casas', 600, 90) + pl(t, 'sistemas', 'placidus', 'Placidus', 230, 260) + pl(t, 'sistemas', 'iguais', 'Casas Iguais', 600, 260) + pl(t, 'sistemas', 'inteiros', 'Signos Inteiros ✓', 970, 260),
  inteiros: (t, c) => roda({ signos: true, cor: n => n === 1 && t > at('inteiros', 'um') ? OURO : n === 2 && t > at('inteiros', 'dois') ? VERDE : null }) + pl(t, 'inteiros', 'ascendente', 'signo do AC inteiro = casa 1', 905, 200) + sb(t, 'inteiros', 'simples', 'simples e antigo', 880, 300),
  diferenca: (t, c) => { const x = 330 + 60 * Math.sin((t - c.start) * 1.5); return roda({ extra: `<circle cx="${x}" cy="${300 + 175}" r="24" fill="#d0573a" stroke="${INK}" stroke-width="4"/>` }) + pl(t, 'diferenca', 'vizinha', 'pode cair na casa vizinha', 880, 200) + pl(t, 'diferenca', 'erro', 'não é erro: outro sistema', 880, 340); },
  resumo: (t, c) => roda({ cor: n => A.includes(n) ? OURO : Su.includes(n) ? VERDE : AZUL, cx: 300, R: 220 }) + pl(t, 'resumo', 'agem', 'angulares agem', 880, 120) + pl(t, 'resumo', 'sustentam', 'sucedentes sustentam', 880, 220) + pl(t, 'resumo', 'preparam', 'cadentes preparam', 880, 320) + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 880, 470) : ''),
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'grupos', 'plin'); Q('angulares', 'angulares', 'plin'); Q('sucedentes', 'sucedentes', 'plin'); Q('cadentes', 'cadentes', 'plin');
  Q('metades', 'cima'); Q('metades', 'baixo'); Q('lados', 'ascendente'); Q('lados', 'descendente'); Q('quadrantes', 'quadrantes', 'plin');
  ['outro', 'carreira', 'dividido'].forEach(w => Q('pares', w)); Q('comoonde', 'como'); Q('comoonde', 'onde', 'plin');
  ['placidus', 'iguais', 'inteiros'].forEach(w => Q('sistemas', w)); Q('inteiros', 'ascendente', 'plin'); Q('diferenca', 'vizinha'); Q('diferenca', 'erro', 'plin');
  ['agem', 'sustentam', 'preparam'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
