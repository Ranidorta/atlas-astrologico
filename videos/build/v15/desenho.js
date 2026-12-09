// Cenas do vídeo 15: dignidades, parte 2
export default (h) => {
const { I, wt, ev, pop, clamp, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const P = id => () => I.planetArt(id), S = id => () => I.signArt(id);
const svg = s => `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible">${s}</svg>`;
const pl = (id, w, txt, x, y, n = 1) => vis(t0g, id, w) ? placa(txt, x, y, pop(t0g, at(id, w, n))) : '';
let t0g = 0;
const DESENHO = {
  abertura: (t, c) => { let s = ''; ['domicílio', 'exaltação', 'exílio', 'queda'].forEach((w, i) => { s += placa(w, 180 + i * 280, 200, pop(t, c.start + .4 + i * .9)); });
    return s + (vis(t, 'abertura', 'aprofundar') ? placa('↓ vamos aprofundar', 600, 400, pop(t, at('abertura', 'aprofundar'))) : ''); },
  domicilios: (t, c) => { t0g = t; const ts = at('domicilios', 'sol'), tl = at('domicilios', 'lua');
    return med('psol', P('sol'), 160, 30, .85 * pop(t, ts)) + med('sleao', S('leao'), 360, 30, .85 * pop(t, at('domicilios', 'leao')))
      + med('plua', P('lua'), 840, 30, .85 * pop(t, tl)) + med('scancer', S('cancer'), 1040, 30, .85 * pop(t, at('domicilios', 'cancer')))
      + pl('domicilios', 'duas', 'os outros: DUAS casas cada um', 600, 380) + pl('domicilios', 'sol', 'uma do lado do Sol, outra do lado da Lua', 600, 480, 2); },
  exilio: (t, c) => { t0g = t; const ta = at('exilio', 'aries'), tb = at('exilio', 'libra');
    return med('saries', S('aries'), 220, 40, pop(t, ta)) + med('pmarte', P('marte'), 600, 40, pop(t, c.start + .2)) + (t > tb ? med('slibra', S('libra'), 980, 40, pop(t, tb)) : '')
      + (t > ta ? sub('casa ✓', 220, 330, pop(t, ta + .3)) : '') + (t > tb ? sub('longe de casa', 980, 330, pop(t, tb + .3)) : '')
      + pl('exilio', 'oposto', 'EXÍLIO = signo oposto à casa', 600, 470); },
  graus: (t, c) => { t0g = t; return med('psol', P('sol'), 300, 40, 1.1 * pop(t, c.start + .2)) + med('saries', S('aries'), 900, 40, 1.1 * pop(t, at('graus', 'aries')))
      + (vis(t, 'graus', 'dezenove') ? `<div class="sub" style="left:600px;top:110px;transform:translate(-50%,0) scale(${pop(t, at('graus', 'dezenove'))});font-size:96px;color:#ffd65a">19°</div>` : '')
      + pl('graus', 'grau', 'exaltação tem um grau especial', 600, 470); },
  queda: (t, c) => { t0g = t; return med('psol', P('sol'), 600, 40, pop(t, c.start + .1)) + med('saries', S('aries'), 220, 40, pop(t, at('queda', 'aries'))) + sub('exaltado ↑', 220, 330, pop(t, at('queda', 'aries') + .3))
      + (vis(t, 'queda', 'libra') ? med('slibra', S('libra'), 980, 40, pop(t, at('queda', 'libra'))) + sub('queda ↓', 980, 330, pop(t, at('queda', 'libra') + .3)) : '')
      + pl('queda', 'oposto', 'QUEDA = oposto da exaltação', 600, 470); },
  menores: (t, c) => { t0g = t; return pl('menores', 'titulos', 'pequenos títulos', 600, 80) + pl('menores', 'triplicidade', 'triplicidade', 250, 230) + pl('menores', 'termos', 'termos', 600, 230) + pl('menores', 'faces', 'faces', 950, 230)
      + (vis(t, 'menores', 'menos') ? sub('força: menor que o domicílio', 600, 380, pop(t, at('menores', 'menos'))) : ''); },
  acidental: (t, c) => { t0g = t; return pl('acidental', 'essencial', 'ESSENCIAL', 300, 140) + (vis(t, 'acidental', 'vontade') ? sub('à vontade<br>no signo', 300, 220, pop(t, at('acidental', 'vontade'))) : '')
      + pl('acidental', 'acidental', 'ACIDENTAL', 900, 140) + (vis(t, 'acidental', 'agir') ? sub('força para<br>agir no mapa', 900, 220, pop(t, at('acidental', 'agir'))) : ''); },
  angular: (t, c) => { t0g = t; let s = ''; [1, 4, 7, 10].forEach((n, i) => { const tw = at('angular', ['um', 'quatro', 'sete', 'dez'][i]); if (t > tw) s += med('h' + n, () => I.houseArt(n), 150 + i * 300, 20, .85 * pop(t, tw)); });
    return s + pl('angular', 'angulos', 'perto dos ângulos = mais força', 600, 400) + pl('angular', 'palco', '✦ no palco ✦', 600, 510); },
  velocidade: (t, c) => { t0g = t; const k = t - c.start, td = at('velocidade', 'direto'), tr = at('velocidade', 'retrogrado'); let s = '';
    if (t > td) { const x = 150 + ((k * 260) % 900); s += svg(`<line x1="120" y1="160" x2="1080" y2="160" stroke="#e0c381" stroke-width="3" stroke-dasharray="10 10"/><circle cx="${x}" cy="160" r="26" fill="#d0573a" stroke="${INK}" stroke-width="4"/>`) + sub('rápido e direto →', 600, 210, pop(t, td)); }
    if (t > tr) { const x = 600 + 160 * Math.sin((t - tr) * 1.2); s += svg(`<line x1="120" y1="380" x2="1080" y2="380" stroke="#e0c381" stroke-width="3" stroke-dasharray="10 10"/><circle cx="${x}" cy="380" r="26" fill="#8fd1ff" stroke="${INK}" stroke-width="4"/>`) + sub('↺ retrógrado: lento, para dentro', 600, 430, pop(t, tr)); }
    return s; },
  combusto: (t, c) => { t0g = t; const k = clamp((t - c.start - .3) / 3), px = 980 - 380 * k, op = 1 - .8 * clamp((t - at('combusto', 'esconde')) / 1);
    return svg(`<defs><radialGradient id="sg"><stop offset="0" stop-color="#fff6c0"/><stop offset=".35" stop-color="#ffd65a"/><stop offset="1" stop-color="#ffd65a" stop-opacity="0"/></radialGradient></defs><circle cx="420" cy="260" r="260" fill="url(#sg)"/><circle cx="420" cy="260" r="80" fill="#ffe07a" stroke="${INK}" stroke-width="4"/><circle cx="${px}" cy="260" r="26" fill="#d0573a" stroke="${INK}" stroke-width="4" opacity="${op}"/>`)
      + pl('combusto', 'combusto', 'COMBUSTO: escondido pelo Sol', 820, 520); },
  cazimi: (t, c) => { t0g = t; const tc = at('cazimi', 'coracao'), k = clamp((t - tc) / 1.2);
    return svg(`<defs><radialGradient id="sg2"><stop offset="0" stop-color="#fff6c0"/><stop offset=".35" stop-color="#ffd65a"/><stop offset="1" stop-color="#ffd65a" stop-opacity="0"/></radialGradient></defs><circle cx="420" cy="260" r="260" fill="url(#sg2)"/><circle cx="420" cy="260" r="80" fill="#ffe07a" stroke="${INK}" stroke-width="4"/><circle cx="${600 - 180 * k}" cy="260" r="26" fill="#d0573a" stroke="${INK}" stroke-width="5"/>`)
      + (vis(t, 'cazimi', 'cazimi') ? `<div class="sub" style="left:420px;top:120px;transform:translate(-50%,0) scale(${pop(t, at('cazimi', 'cazimi'))});font-size:60px;color:#c9a45c">♛</div>` + placa('CAZIMI: fortalecido', 860, 200, pop(t, at('cazimi', 'cazimi'))) : '')
      + pl('cazimi', 'rei', 'ao lado do rei', 860, 320); },
  recepcao: (t, c) => { t0g = t; return med('pvenus', P('venus'), 200, 40, pop(t, c.start + .2)) + sub('em', 400, 160, pop(t, c.start + .5)) + med('sleao', S('leao'), 600, 40, pop(t, c.start + .7))
      + (vis(t, 'recepcao', 'dono') ? sub('→', 800, 140, pop(t, at('recepcao', 'dono'))) + med('psol', P('sol'), 1000, 40, pop(t, at('recepcao', 'dono'))) : '')
      + pl('recepcao', 'ajuda-lo', 'o dono recebe e ajuda', 600, 470); },
  exemplo: (t, c) => { t0g = t; return med('pmarte', P('marte'), 200, 30, .9 * pop(t, at('exemplo', 'marte'))) + med('scancer', S('cancer'), 450, 30, .9 * pop(t, at('exemplo', 'cancer')))
      + (vis(t, 'exemplo', 'queda') ? sub('queda ↓', 325, 300, pop(t, at('exemplo', 'queda'))) : '')
      + (vis(t, 'exemplo', 'dez') ? med('h10', () => I.houseArt(10), 900, 30, .9 * pop(t, at('exemplo', 'dez'))) + sub('força ↑', 900, 300, pop(t, at('exemplo', 'dez') + .4)) : '')
      + pl('exemplo', 'fraco', 'fraco no signo', 325, 450) + pl('exemplo', 'forte', 'forte no lugar', 900, 450); },
  resumo: (t, c) => { t0g = t; return pl('resumo', 'qualidade', 'signo = QUALIDADE', 600, 120) + pl('resumo', 'forca', 'lugar = FORÇA', 600, 240)
      + pl('resumo', 'juntos', 'juntos contam a história', 600, 360) + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 500) : ''); },
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop', n = 1) => ev(at(id, w, n), s);
  Q('abertura', 'aprofundar', 'plin'); Q('domicilios', 'leao'); Q('domicilios', 'cancer'); Q('domicilios', 'duas', 'plin'); Q('exilio', 'libra'); Q('exilio', 'oposto', 'plin');
  Q('graus', 'dezenove', 'plin'); Q('queda', 'libra'); Q('queda', 'oposto', 'plin'); ['triplicidade', 'termos', 'faces'].forEach(w => Q('menores', w));
  Q('acidental', 'essencial'); Q('acidental', 'acidental', 'plin'); ['um', 'quatro', 'sete', 'dez'].forEach(w => Q('angular', w)); Q('angular', 'palco', 'plin');
  Q('velocidade', 'direto'); Q('velocidade', 'retrogrado'); Q('combusto', 'combusto', 'plin'); Q('cazimi', 'cazimi', 'plin'); Q('recepcao', 'dono'); Q('recepcao', 'ajuda-lo', 'plin');
  Q('exemplo', 'queda'); Q('exemplo', 'dez'); Q('exemplo', 'fraco'); Q('exemplo', 'forte', 'plin'); Q('resumo', 'qualidade'); Q('resumo', 'forca'); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
