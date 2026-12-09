// Cenas do vídeo 18: cadeias de regência, parte 2
export default (h) => {
const { I, wt, ev, pop, clamp, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const pl = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? placa(txt, x, y, pop(t, at(id, w, n))) : '';
const sb = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? sub(txt, x, y, pop(t, at(id, w, n))) : '';
const P = id => () => I.planetArt(id), S = id => () => I.signArt(id);
const seta = (x1, x2, y, t, t0) => { const k = clamp((t - t0) / .5); return k <= 0 ? '' : `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><line x1="${x1}" y1="${y}" x2="${x1 + (x2 - x1) * k}" y2="${y}" stroke="#e0c381" stroke-width="8" stroke-linecap="round"/><path d="M${x1 + (x2 - x1) * k + 4} ${y}l-16 -12v24z" fill="#e0c381" opacity="${k}"/></svg>`; };
const coroa = (x, y, s) => `<div class="sub" style="left:${x}px;top:${y}px;transform:translate(-50%,0) scale(${s});font-size:64px;color:#ffd65a">♛</div>`;
const DESENHO = {
  abertura: (t, c) => { let s = ''; ['venus', 'sol', 'marte'].forEach((p, i) => { const t0 = c.start + .4 + i * .8; s += med('p' + p, P(p), 200 + i * 400, 40, .9 * pop(t, t0)); if (i) s += seta(310 + (i - 1) * 400, 490 + (i - 1) * 400, 160, t, t0 - .3); });
    return s + pl(t, 'abertura', 'corrente', 'a CORRENTE dos donos', 600, 460); },
  pergunta: (t, c) => med('pvenus', P('venus'), 200, 40, .9 * pop(t, c.start + .2)) + seta(310, 490, 160, t, at('pergunta', 'signo')) + (vis(t, 'pergunta', 'signo') ? med('sleao', S('leao'), 600, 40, .9 * pop(t, at('pergunta', 'signo'))) + sub('em que signo?', 400, 300, 1) : '')
      + seta(710, 890, 160, t, at('pergunta', 'dono')) + (vis(t, 'pergunta', 'dono') ? med('psol', P('sol'), 1000, 40, .9 * pop(t, at('pergunta', 'dono'))) + sub('quem é o dono?', 800, 300, 1) : '')
      + pl(t, 'pergunta', 'dispositor', 'o dono = DISPOSITOR', 600, 470, 1),
  cadeia: (t, c) => { let s = ''; ['planeta', 'dispositor', 'dispositor dele', '…'].forEach((txt, i) => { const t0 = c.start + .5 + i * 1.3; s += placa(txt, 420, 50 + i * 130, pop(t, t0)); if (i) s += sub('↓', 420, -32 + i * 130, pop(t, t0 - .3)); });
    return s + pl(t, 'cadeia', 'cadeia', 'CADEIA<br>DE REGÊNCIA', 900, 230); },
  exemplo: (t, c) => { const tv = at('exemplo', 'venus'), ts = at('exemplo', 'sol'), tm = at('exemplo', 'marte'), tc = at('exemplo', 'casa'); let s = med('pvenus', P('venus'), 200, 40, .9 * pop(t, tv)) + sub('em Leão', 200, 300, pop(t, tv + .3));
    s += seta(310, 490, 160, t, ts) + (t > ts ? med('psol', P('sol'), 600, 40, .9 * pop(t, ts)) + sub('em Áries', 600, 300, pop(t, ts + .3)) : '');
    s += seta(710, 890, 160, t, tm) + (t > tm ? med('pmarte', P('marte'), 1000, 40, .9 * pop(t, tm)) + sub('em Áries', 1000, 300, pop(t, tm + .3)) : '');
    if (t > tc) s += sub('em casa ✓', 1000, 360, pop(t, tc)) + placa('a corrente para aqui', 600, 480, pop(t, tc + .3)); return s; },
  final: (t, c) => med('pmarte', P('marte'), 600, 70, 1.2 * pop(t, c.start + .2)) + (vis(t, 'final', 'final') ? coroa(600, -10, pop(t, at('final', 'final'))) : '')
      + pl(t, 'final', 'final', 'DISPOSITOR FINAL', 600, 470) + pl(t, 'final', 'chefe', 'o chefe do mapa', 600, 560),
  dois: (t, c) => { const t0 = at('dois', 'dois'); return med('pjupiter', P('jupiter'), 330, 70, pop(t, t0)) + med('pvenus2', P('venus'), 870, 70, pop(t, t0 + .3)) + (t > t0 ? coroa(330, -10, pop(t, t0 + .2)) + coroa(870, -10, pop(t, t0 + .5)) + sub('Júpiter em Sagitário', 330, 360, pop(t, t0 + .4)) + sub('Vênus em Touro', 870, 360, pop(t, t0 + .6)) : '')
      + pl(t, 'dois', 'centros', 'DOIS CENTROS', 600, 500); },
  circulo: (t, c) => med('plua', P('lua'), 300, 50, pop(t, c.start + .2)) + med('psaturno', P('saturno'), 900, 50, pop(t, c.start + .5))
      + (vis(t, 'circulo', 'circulo') ? `<div class="sub" style="left:600px;top:110px;transform:translate(-50%,0) scale(${pop(t, at('circulo', 'circulo'))}) rotate(${(t - c.start) * 90}deg);font-size:110px">↻</div>` : '')
      + sb(t, 'circulo', 'mutua', 'Lua em Capricórnio · Saturno em Câncer', 600, 360) + pl(t, 'circulo', 'circulo', 'a corrente gira em círculo', 600, 490),
  forte: (t, c) => { let s = item(art('asc', () => I.ascendantArt()), 330, 40, 600, pop(t, c.start + .2), 'transform-origin:50% 0');
    [['signo', 'signo'], ['casa', 'casa'], ['angulo', 'perto de um ângulo?'], ['conversa', 'com quem conversa?']].forEach(([w, txt], i) => { if (vis(t, 'forte', w)) s += placa('✓ ' + txt, 900, 90 + i * 110, pop(t, at('forte', w))); });
    return s; },
  rumo: (t, c) => sb(t, 'rumo', 'mostra', 'a casa do regente do AC = o rumo', 600, 20) + (vis(t, 'rumo', 'dez') ? med('h10', () => I.houseArt(10), 330, 100, pop(t, at('rumo', 'dez'))) : '') + pl(t, 'rumo', 'carreira', 'carreira', 330, 470)
      + (vis(t, 'rumo', 'sete') ? med('h7', () => I.houseArt(7), 870, 100, pop(t, at('rumo', 'sete'))) : '') + pl(t, 'rumo', 'parcerias', 'parcerias', 870, 470),
  moderna: (t, c) => { let s = ''; [['escorpiao', 'plutao'], ['aquario', 'urano'], ['peixes', 'netuno']].forEach(([sg, p], i) => { const t0 = at('moderna', p), x = 230 + i * 370; if (t > t0 - .8) s += med('s' + sg, S(sg), x - 80, 20, .6 * pop(t, t0 - .8)); if (t > t0) s += med('p' + p, P(p), x + 80, 20, .6 * pop(t, t0)); });
    return s + pl(t, 'moderna', 'mudam', 'na moderna, as cadeias mudam', 600, 330) + pl(t, 'moderna', 'tradicionais', 'neste curso: primeiro os TRADICIONAIS', 600, 450); },
  resumo: (t, c) => pl(t, 'resumo', 'dono', 'siga o dono de cada planeta', 600, 100) + pl(t, 'resumo', 'casa', 'para no planeta em casa', 600, 210) + pl(t, 'resumo', 'rumo', 'regente do AC = rumo da vida', 600, 320)
      + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 460) : ''),
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'corrente', 'plin'); Q('pergunta', 'signo'); Q('pergunta', 'dono'); Q('pergunta', 'dispositor', 'plin'); Q('cadeia', 'cadeia', 'plin');
  ['venus', 'sol', 'marte'].forEach(w => Q('exemplo', w)); Q('exemplo', 'casa', 'plin'); Q('final', 'final', 'plin'); Q('final', 'chefe'); Q('dois', 'dois'); Q('dois', 'centros', 'plin');
  Q('circulo', 'mutua'); Q('circulo', 'circulo', 'plin'); ['signo', 'casa', 'angulo', 'conversa'].forEach(w => Q('forte', w)); Q('rumo', 'carreira'); Q('rumo', 'parcerias', 'plin');
  ['plutao', 'urano', 'netuno'].forEach(w => Q('moderna', w)); Q('moderna', 'tradicionais', 'plin'); ['dono', 'casa', 'rumo'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
