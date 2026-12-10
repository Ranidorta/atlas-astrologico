// Cenas do vídeo 21: integração, parte 2
export default (h) => {
const { I, wt, ev, pop, clamp, item, placa, sub, art, CENAS } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const at = (id, w, n = 1) => wt(id, w, n) - .2;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;
const pl = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? placa(txt, x, y, pop(t, at(id, w, n))) : '';
const sb = (t, id, w, txt, x, y, n = 1) => vis(t, id, w) ? sub(txt, x, y, pop(t, at(id, w, n))) : '';
const P = id => () => I.planetArt(id), S = id => () => I.signArt(id), C = n => () => I.houseArt(n);
const seta = (x1, x2, y, t, t0) => { const k = clamp((t - t0) / .5); return k <= 0 ? '' : `<svg width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><line x1="${x1}" y1="${y}" x2="${x1 + (x2 - x1) * k}" y2="${y}" stroke="#e0c381" stroke-width="8" stroke-linecap="round"/><path d="M${x1 + (x2 - x1) * k + 4} ${y}l-16 -12v24z" fill="#e0c381" opacity="${k}"/></svg>`; };
const DESENHO = {
  abertura: (t, c) => med('pmarte', P('marte'), 220, 40, .85 * pop(t, c.start + .3)) + sub('+', 410, 140, pop(t, c.start + .6)) + med('scancer', S('cancer'), 600, 40, .85 * pop(t, c.start + .8)) + sub('+', 790, 140, pop(t, c.start + 1.1)) + med('h4', C(4), 980, 40, .85 * pop(t, c.start + 1.3))
      + pl(t, 'abertura', 'exemplos', 'mais exemplos', 600, 380) + pl(t, 'abertura', 'importante', 'achar o mais importante', 600, 480),
  central: (t, c) => { let s = pl(t, 'central', 'central', 'TEMA CENTRAL?', 600, 60); ['planeta', 'casa', 'regente', 'aspecto'].forEach((w, i) => { s += sb(t, 'central', w, '✓ ' + w, 180 + i * 280, 150); });
    return s + pl(t, 'central', 'detalhe', '1 vez = detalhe', 600, 300) + pl(t, 'central', 'tema', 'várias vezes = TEMA', 600, 420, 2); },
  ex1: (t, c) => med('h2', C(2), 300, 30, pop(t, c.start + .3)) + seta(440, 760, 170, t, at('ex1', 'dez')) + (vis(t, 'ex1', 'dez') ? med('h10', C(10), 900, 30, pop(t, at('ex1', 'dez'))) : '')
      + sb(t, 'ex1', 'dinheiro', 'dinheiro', 300, 330) + sb(t, 'ex1', 'carreira', 'carreira', 900, 330) + pl(t, 'ex1', 'trabalho', 'o dinheiro vem da profissão', 600, 470),
  ex2: (t, c) => med('psol', P('sol'), 180, 40, .9 * pop(t, c.start + .3)) + sub('em', 350, 150, pop(t, c.start + .6)) + med('speixes', S('peixes'), 520, 40, .9 * pop(t, at('ex2', 'peixes')))
      + seta(650, 800, 160, t, at('ex2', 'jupiter')) + (vis(t, 'ex2', 'jupiter') ? med('pjupiter', P('jupiter'), 940, 40, .9 * pop(t, at('ex2', 'jupiter'))) + sub('o dono', 940, 320, 1) : '')
      + pl(t, 'ex2', 'olhar', 'olhe também onde está Júpiter', 600, 470),
  ex3: (t, c) => med('psaturno', P('saturno'), 300, 30, pop(t, c.start + .2)) + sub('na', 520, 140, pop(t, c.start + .5)) + med('h10', C(10), 740, 30, pop(t, at('ex3', 'dez')))
      + pl(t, 'ex3', 'esforco', 'carreira devagar, com esforço', 600, 360) + pl(t, 'ex3', 'depende', 'mas DEPENDE do resto do mapa', 600, 470),
  sozinha: (t, c) => pl(t, 'sozinha', 'nunca', 'nunca leia uma posição', 600, 150) + (vis(t, 'sozinha', 'sozinha') ? `<div class="sub" style="left:600px;top:210px;transform:translate(-50%,0) scale(${pop(t, at('sozinha', 'sozinha'))});font-size:64px;color:#ffd65a">SOZINHA</div>` : '')
      + pl(t, 'sozinha', 'quadratura', 'a mesma quadratura muda com os planetas', 600, 430),
  lados: (t, c) => pl(t, 'lados', 'diferentes', 'lado A', 300, 180) + pl(t, 'lados', 'diferentes', 'lado B', 900, 180) + sb(t, 'lados', 'escolha', 'não escolha um só', 600, 160)
      + pl(t, 'lados', 'dois', 'a pessoa vive os dois', 600, 360) + sb(t, 'lados', 'momentos', 'em momentos diferentes', 600, 440),
  cuidado: (t, c) => (vis(t, 'cuidado', 'carinho') ? `<div class="sub" style="left:600px;top:20px;transform:translate(-50%,0) scale(${pop(t, at('cuidado', 'carinho'))});font-size:90px;color:#f0a0c0">♥</div>` : '')
      + pl(t, 'cuidado', 'carinho', 'com cuidado e carinho', 600, 210) + pl(t, 'cuidado', 'tendencias', 'tendências, não destino fechado', 600, 330) + pl(t, 'cuidado', 'escolhas', 'sempre há escolhas', 600, 450),
  ordem: (t, c) => { let s = ''; [['central', '1. tema central'], ['talentos', '2. talentos'], ['desafios', '3. desafios'], ['crescer', '4. caminhos para crescer']].forEach(([w, txt], i) => { if (vis(t, 'ordem', w)) s += placa(txt, 600, 80 + i * 115, pop(t, at('ordem', w))); }); return s; },
  resumo: (t, c) => pl(t, 'resumo', 'repete', 'procure o que se repete', 600, 60) + pl(t, 'resumo', 'regentes', 'siga os regentes', 600, 160) + pl(t, 'resumo', 'junte', 'junte com cuidado', 600, 260) + pl(t, 'resumo', 'respeite', 'respeite a pessoa', 600, 360)
      + (vis(t, 'resumo', 'exercicio') ? fim(t, at('resumo', 'exercicio'), 600, 455) : '') + (vis(t, 'resumo', 'sabe') ? `<div class="placa" style="left:600px;top:550px;transform:translate(-50%,-50%) scale(${pop(t, at('resumo', 'sabe'))});background:#6fc293">✦ Você já sabe ler um mapa!</div>` : ''),
};
function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const Q = (id, w, s = 'pop', n = 1) => ev(at(id, w, n), s);
  Q('abertura', 'exemplos'); Q('abertura', 'importante', 'plin'); ['planeta', 'casa', 'regente', 'aspecto'].forEach(w => Q('central', w)); Q('central', 'detalhe'); Q('central', 'tema', 'plin', 2);
  Q('ex1', 'dez'); Q('ex1', 'trabalho', 'plin'); Q('ex2', 'peixes'); Q('ex2', 'jupiter', 'plin'); Q('ex3', 'esforco'); Q('ex3', 'depende', 'plin'); Q('sozinha', 'sozinha', 'plin');
  Q('lados', 'diferentes'); Q('lados', 'dois', 'plin'); Q('cuidado', 'carinho'); Q('cuidado', 'tendencias'); Q('cuidado', 'escolhas', 'plin');
  ['central', 'talentos', 'desafios', 'crescer'].forEach(w => Q('ordem', w)); ['repete', 'regentes', 'junte', 'respeite'].forEach(w => Q('resumo', w)); Q('resumo', 'exercicio'); Q('resumo', 'sabe', 'plin');
}
return { DESENHO, registrarSons, flash: [] };
};
