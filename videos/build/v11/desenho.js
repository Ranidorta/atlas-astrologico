// Cenas do vídeo 11: regentes, dispositores, recepção
export default (h) => {
const { I, wt, ev, pop, clamp, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w) => wt(id, w) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const P = id => () => I.planetArt(id), S = id => () => I.signArt(id), C = n => () => I.houseArt(n);
const seta = (x1, y1, x2, y2, t, t0, cor = '#e0c381') => { const k = clamp((t - t0) / .5); if (k <= 0) return '';
  const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k;
  return `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><defs><marker id="m${x1}${y1}" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="${cor}"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x}" y2="${y}" stroke="${cor}" stroke-width="8" stroke-linecap="round" marker-end="url(#m${x1}${y1})"/></svg>`; };
const DONOS = [['marte', 'aries', 'Áries<br>Escorpião'], ['venus', 'touro', 'Touro<br>Libra'], ['mercurio', 'gemeos', 'Gêmeos<br>Virgem'], ['lua', 'cancer', 'Câncer'], ['sol', 'leao', 'Leão'], ['jupiter', 'sagitario', 'Sagitário<br>Peixes'], ['saturno', 'capricornio', 'Capricórnio<br>Aquário']];

const DESENHO = {
  abertura: (t, c) => med('smarte', S('aries'), 330, 60, 1.2 * pop(t, c.start + .2)) + seta(500, 200, 700, 200, t, at('abertura', 'dono'))
    + (vis(t, 'abertura', 'dono') ? med('pmarte', P('marte'), 870, 60, 1.2 * pop(t, at('abertura', 'dono'))) : '')
    + (vis(t, 'abertura', 'regente') ? placa('o dono do signo = REGENTE', 600, 560, pop(t, at('abertura', 'regente'))) : ''),
  donos: (t, c) => { let s = ''; DONOS.forEach(([p, sg, nomes], i) => { const tw = at('donos', sg), x = 95 + i * 168; if (t > tw) s += med('p' + p, P(p), x, 60, .72 * pop(t, tw)) + `<div class="sub" style="left:${x}px;top:300px;transform:translate(-50%,0) scale(${pop(t, tw + .3)});font-size:30px;line-height:1.25">${nomes}</div>`; }); return s; },
  casa: (t, c) => med('h1', C(1), 330, 40, 1.2 * pop(t, c.start + .2)) + (vis(t, 'casa', 'comeco') ? seta(470, 200, 720, 200, t, at('casa', 'comeco')) + placa('signo do começo da casa', 870, 200, pop(t, at('casa', 'comeco'))) : '')
    + (vis(t, 'casa', 'dono', .2) && t > at('casa', 'comeco') + 1.2 ? placa('o regente dele = dono da casa', 600, 540, pop(t, at('casa', 'comeco') + 1.2)) : ''),
  exemplo: (t, c) => med('h7', C(7), 200, 60, 1.05 * pop(t, c.start + .2)) + seta(330, 200, 450, 200, t, at('exemplo', 'sagitario'))
    + (vis(t, 'exemplo', 'sagitario') ? med('ssagitario', S('sagitario'), 600, 60, 1.05 * pop(t, at('exemplo', 'sagitario'))) : '') + seta(730, 200, 850, 200, t, at('exemplo', 'jupiter'))
    + (vis(t, 'exemplo', 'jupiter') ? med('pjupiter', P('jupiter'), 1000, 60, 1.05 * pop(t, at('exemplo', 'jupiter'))) : '')
    + (vis(t, 'exemplo', 'leva') ? placa('Júpiter leva a casa 7 aonde for', 600, 560, pop(t, at('exemplo', 'leva'))) : ''),
  ascendente: (t, c) => item(art('asc', () => I.ascendantArt()), 600, 10, 720, pop(t, c.start + .2), 'transform-origin:50% 0')
    + (vis(t, 'ascendente', 'mostra') ? placa('regente do Ascendente = o caminho da vida', 600, 560, pop(t, at('ascendente', 'mostra'))) : ''),
  dispositor: (t, c) => { const tv = at('dispositor', 'venus'); let s = '';
    if (t < tv) s += placa('planeta na casa de outro = HÓSPEDE', 600, 200, pop(t, c.start + .3)) + (vis(t, 'dispositor', 'dispositor') ? placa('o dono da casa = DISPOSITOR', 600, 360, pop(t, at('dispositor', 'dispositor'))) : '');
    else { s += med('pvenus', P('venus'), 200, 60, 1.05 * pop(t, tv)) + sub('em', 400, 180, pop(t, tv + .3)) + med('sleao', S('leao'), 600, 60, 1.05 * pop(t, at('dispositor', 'leao')));
      const ts = at('dispositor', 'sol'); if (t > ts) s += seta(730, 200, 850, 200, t, ts) + med('psol', P('sol'), 1000, 60, 1.05 * pop(t, ts)) + placa('Vênus é hóspede do Sol', 600, 560, pop(t, ts + .4)); }
    return s; },
  recepcao: (t, c) => { const tl = at('recepcao', 'lua'), ts = at('recepcao', 'saturno'), tr = at('recepcao', 'recepcao'); let s = '';
    if (t > tl) s += med('plua', P('lua'), 170, 0, .8 * pop(t, tl)) + sub('em', 300, 90, pop(t, tl + .2)) + med('scapricornio', S('capricornio'), 430, 0, .8 * pop(t, tl + .4));
    if (t > ts) s += med('psaturno', P('saturno'), 770, 0, .8 * pop(t, ts)) + sub('em', 900, 90, pop(t, ts + .2)) + med('scancer', S('cancer'), 1030, 0, .8 * pop(t, ts + .4));
    if (t > tr) s += `<div class="sub" style="left:600px;top:250px;transform:translate(-50%,0) scale(${pop(t, tr)});font-size:90px">⇄</div>` + placa('RECEPÇÃO MÚTUA: um ajuda o outro', 600, 470, pop(t, tr + .2));
    return s; },
  resumo: (t, c) => { let s = ''; [['regente', 'signo → regente', 150], ['dono', 'casa → dono', 300], ['dispositor', 'hóspede → dispositor', 450]].forEach(([w, txt, y]) => { if (vis(t, 'resumo', w)) s += placa(txt, 600, y - 40, pop(t, at('resumo', w))); });
    return s + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 560) : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  Q('abertura', 'dono'); Q('abertura', 'regente', 'plin');
  DONOS.forEach(d => Q('donos', d[1]));
  Q('casa', 'comeco', 'plin'); Q('exemplo', 'sagitario'); Q('exemplo', 'jupiter'); Q('exemplo', 'leva', 'plin');
  Q('ascendente', 'mostra', 'plin'); Q('dispositor', 'dispositor', 'plin'); Q('dispositor', 'venus'); Q('dispositor', 'sol', 'plin');
  Q('recepcao', 'lua'); Q('recepcao', 'saturno'); Q('recepcao', 'recepcao', 'plin');
  ['regente', 'dono', 'dispositor'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
