// Cenas do vídeo 14: Marte em Câncer na casa 4
export default (h) => {
const { I, wt, ev, pop, clamp, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w) => wt(id, w) - .2;
const M = () => I.planetArt('marte'), CA = () => I.signArt('cancer'), H4 = () => I.houseArt(4);
const trio = (t, t1, t2, t3, s = 1, y = 40) => med('pmarte', M, 220, y, s * pop(t, t1)) + (t > t2 ? sub('+', 410, y + 100 * s, pop(t, t2)) + med('scancer', CA, 600, y, s * pop(t, t2)) : '') + (t > t3 ? sub('+', 790, y + 100 * s, pop(t, t3)) + med('h4', H4, 980, y, s * pop(t, t3)) : '');
const linha = (x1, x2, y, cor, t, t0, dash = '') => { const k = clamp((t - t0) / .5); return k <= 0 ? '' : `<svg width="1200" height="640" style="position:absolute;left:0;top:0"><line x1="${x1}" y1="${y}" x2="${x1 + (x2 - x1) * k}" y2="${y}" stroke="${cor}" stroke-width="9" stroke-linecap="round" ${dash}/></svg>`; };
const DESENHO = {
  abertura: (t, c) => trio(t, at('abertura', 'marte'), at('abertura', 'cancer'), at('abertura', 'quatro')) + (t > at('abertura', 'quatro') + 1 ? placa('juntando tudo', 600, 520, pop(t, at('abertura', 'quatro') + 1)) : ''),
  planeta: (t, c) => { let s = med('pmarte', M, 300, 40, 1.3 * pop(t, c.start + .1)); [['coragem', 120], ['acao', 250], ['lutar', 380]].forEach(([w, y]) => { if (vis(t, 'planeta', w)) s += placa(w === 'acao' ? 'ação' : w === 'lutar' ? 'vontade de lutar' : w, 820, y, pop(t, at('planeta', w))); }); return s; },
  signo: (t, c) => { const tq = at('signo', 'queda'); let s = med('scancer', CA, 300, 40, 1.2 * pop(t, c.start + .1));
    if (vis(t, 'signo', 'agua')) s += med('eagua', () => I.elementArt('agua'), 640, 40, .8 * pop(t, at('signo', 'agua')));
    if (vis(t, 'signo', 'cuidado')) s += sub('o signo do cuidado', 300, 400, pop(t, at('signo', 'cuidado')));
    if (t > tq) s += med('pmarte', M, 930, 40, .8 * pop(t, tq)) + placa('Marte em Câncer = QUEDA', 820, 320, pop(t, tq + .2));
    if (vis(t, 'signo', 'emocoes')) s += sub('força pelas emoções', 820, 420, pop(t, at('signo', 'emocoes')));
    return s; },
  casa: (t, c) => { let s = med('h4', H4, 300, 40, 1.3 * pop(t, c.start + .1)); [['lar', 120], ['familia', 250], ['raizes', 380]].forEach(([w, y]) => { if (vis(t, 'casa', w)) s += placa({ lar: 'o lar', familia: 'a família', raizes: 'as raízes' }[w], 820, y, pop(t, at('casa', w))); }); return s; },
  junta: (t, c) => trio(t, c.start - 5, c.start - 5, c.start - 5, .8, 0) + (vis(t, 'junta', 'proteger') ? placa('luta para proteger a família', 600, 330, pop(t, at('junta', 'proteger'))) : '')
    + (vis(t, 'junta', 'raiva') ? placa('guarda a raiva…', 600, 430, pop(t, at('junta', 'raiva'))) : '') + (vis(t, 'junta', 'explodir') ? placa('…e explode em casa', 600, 530, pop(t, at('junta', 'explodir'))) : ''),
  aspectos: (t, c) => { const tj = at('aspectos', 'jupiter'), ts = at('aspectos', 'saturno'); let s = linha(600, 230, 150, '#6fc293', t, tj) + linha(600, 970, 150, '#e76f51', t, ts) + med('pmarte', M, 600, 20, pop(t, c.start + .1));
    if (t > tj) s += med('pjupiter', () => I.planetArt('jupiter'), 200, 20, .9 * pop(t, tj + .3)) + sub('trígono', 200, 300, pop(t, tj + .3));
    if (vis(t, 'aspectos', 'ajuda')) s += placa('ajuda', 200, 420, pop(t, at('aspectos', 'ajuda')));
    if (t > ts) s += med('psaturno', () => I.planetArt('saturno'), 1000, 20, .9 * pop(t, ts + .3)) + sub('quadratura', 1000, 300, pop(t, ts + .3));
    if (vis(t, 'aspectos', 'desafio')) s += placa('desafio', 1000, 420, pop(t, at('aspectos', 'desafio')));
    return s; },
  cuidado: (t, c) => (vis(t, 'cuidado', 'boa') ? placa('nem boa, nem ruim sozinha', 600, 120, pop(t, at('cuidado', 'boa'))) : '')
    + (vis(t, 'cuidado', 'conjunto') ? placa('o mapa é um CONJUNTO', 600, 260, pop(t, at('cuidado', 'conjunto'))) : '') + (vis(t, 'cuidado', 'crescer') ? placa('sempre pode crescer ✦', 600, 400, pop(t, at('cuidado', 'crescer'))) : ''),
  fim: (t, c) => { let s = ''; for (let i = 0; i < 14; i++) { const a = i * 2.4 + (t - c.start) * .6, r = 260 + 30 * Math.sin(i); s += `<div class="sub" style="left:${600 + r * Math.cos(a)}px;top:${240 + .7 * r * Math.sin(a)}px;color:#ffd65a;font-size:${30 + (i % 3) * 14}px;transform:translate(-50%,-50%) scale(${pop(t, c.start + i * .08)})">✦</div>`; }
    s += `<div class="placa" style="left:600px;top:220px;transform:translate(-50%,-50%) scale(${1.5 * pop(t, at('fim', 'parabens'))});background:#c9a45c">Parabéns!</div>`;
    if (vis(t, 'fim', 'curso')) s += sub('você terminou o curso', 600, 300, pop(t, at('fim', 'curso')));
    if (vis(t, 'fim', 'praticar')) s += placa('agora é praticar, mapa por mapa', 600, 460, pop(t, at('fim', 'praticar')));
    return s; },
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop') => ev(at(id, w), s);
  ['marte', 'cancer', 'quatro'].forEach(w => Q('abertura', w)); ['coragem', 'acao', 'lutar'].forEach(w => Q('planeta', w));
  Q('signo', 'agua'); Q('signo', 'queda', 'plin'); ['lar', 'familia', 'raizes'].forEach(w => Q('casa', w));
  Q('junta', 'proteger'); Q('junta', 'raiva'); Q('junta', 'explodir', 'plin'); Q('aspectos', 'jupiter'); Q('aspectos', 'ajuda', 'plin'); Q('aspectos', 'saturno'); Q('aspectos', 'desafio', 'plin');
  Q('cuidado', 'boa'); Q('cuidado', 'conjunto'); Q('cuidado', 'crescer', 'plin'); Q('fim', 'parabens', 'plin'); Q('fim', 'praticar');
}
return { DESENHO, registrarSons, flash: [] };
};
