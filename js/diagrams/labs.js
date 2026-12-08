// =====================================================================
// Laboratórios interativos. Cada laboratório é montado em um elemento
// com data-lab="<id>". Todos os cálculos usam graus normalizados 0–360.
// =====================================================================
import { SIGNS, S, PLANETS, P, TRAD_PLANETS, ASPECTS, ELEMENTS, MODALITIES, POLARITIES, HOUSES, CONFIGS,
  norm, sep, signAt, fmtLon, fmtDeg, nearestAspect, dignitiesOfSign, essentialDignity, opposite, signRelation, TERMS, FACES, TRIPLICITY } from '../data/astro.js';
import { zodiacWheel, pt, dispositorGraph, configDiagram } from './svg.js';
import { esc, table, figure } from '../core/util.js';

const names = (ids) => ids?.length ? ids.map(id => `${P[id].glyph} ${P[id].name}`).join(', ') : '—';

// ---------------------------------------------------------------- Zodíaco
function zodiacLab(el) {
  let sel = 'aries';
  const draw = () => {
    const s = S[sel], d = dignitiesOfSign(sel), opp = opposite(sel);
    const rel = SIGNS.filter(x => x.id !== sel).map(x => `<tr><td>${x.glyph} ${x.name}</td><td>${signRelation(sel, x.id).label}</td></tr>`).join('');
    el.innerHTML = `<div class="lab">
      ${figure({ title: 'Zodíaco interativo — toque em um signo', svg: zodiacWheel({ selectable: true, highlight: [sel], degreeLabels: true }),
        caption: 'Círculo de 360° dividido em 12 setores de 30°. O zodíaco avança no sentido anti-horário a partir de 0° Áries (à esquerda). Cores = elemento.' })}
      <div class="card">
        <div class="eyebrow">Ficha estrutural</div>
        <h2 style="margin:.2rem 0"><span class="g">${s.glyph}</span> ${s.name}</h2>
        <div class="readout">
          <div><small>Posição angular</small><b>${s.start}° a ${s.end}°</b></div>
          <div><small>Elemento</small><b>${ELEMENTS[s.element].name}</b></div>
          <div><small>Modalidade</small><b>${MODALITIES[s.modality].name}</b></div>
          <div><small>Polaridade</small><b>${POLARITIES[s.polarity].name}</b></div>
          <div><small>Regente tradicional</small><b>${names([s.ruler])}</b></div>
          <div><small>Regente moderno</small><b>${s.rulerMod ? names([s.rulerMod]) : '— (mesmo)'}</b></div>
          <div><small>Signo oposto</small><b>${opp.glyph} ${opp.name}</b></div>
          <div><small>Exaltação</small><b>${names(d.exaltation)}</b></div>
          <div><small>Detrimento (exílio)</small><b>${names(d.detriment)}</b></div>
          <div><small>Queda</small><b>${names(d.fall)}</b></div>
        </div>
        <details style="margin-top:.8rem"><summary>Relações geométricas com os outros signos</summary>${`<div class="table-wrap"><table><tbody>${rel}</tbody></table></div>`}</details>
      </div></div>`;
    el.querySelectorAll('[data-sign]').forEach(p => p.addEventListener('click', () => { sel = p.dataset.sign; draw(); }));
  };
  draw();
}

// ---------------------------------------------------------------- Aspectos
const SPEED = ['lua', 'mercurio', 'venus', 'sol', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'];
function aspectLab(el) {
  const st = { a: { id: 'lua', lon: 10, retro: false }, b: { id: 'saturno', lon: 95, retro: false }, orbs: Object.fromEntries(ASPECTS.map(a => [a.id, a.orb])), majorsOnly: false };
  el.innerHTML = `<div class="lab"><div><figure class="diagram"><div class="fig-title">Laboratório de geometria astrológica</div><div class="wheel"></div>
    <figcaption>Arraste os dois planetas sobre o círculo (ou use os controles). A linha mostra o ângulo formado; o arco dourado mede a distância angular pelo caminho mais curto.</figcaption></figure></div>
    <div class="card"><div class="controls"></div><div class="out" style="margin-top:1rem"></div></div></div>`;
  const wheel = el.querySelector('.wheel'), ctr = el.querySelector('.controls'), out = el.querySelector('.out');
  const planetOpts = (v) => SPEED.map(id => `<option value="${id}" ${id === v ? 'selected' : ''}>${P[id].name}</option>`).join('');
  ctr.innerHTML = ['a', 'b'].map(k => `<div class="row" style="margin-bottom:.6rem">
      <label class="field">Planeta ${k.toUpperCase()}<select data-k="${k}" data-f="id">${planetOpts(st[k].id)}</select></label>
      <label class="field">Longitude (0–360°)<input type="number" min="0" max="359.9" step="0.5" data-k="${k}" data-f="lon" value="${st[k].lon}"></label>
      <label class="field">Retrógrado<input type="checkbox" data-k="${k}" data-f="retro" style="width:26px;height:26px"></label></div>`).join('') +
    `<label class="field"><span><input type="checkbox" data-f="major"> Mostrar apenas aspectos maiores (ptolomaicos)</span></label>
     <details><summary>Configurar orbes</summary><div class="grid grid-3" style="margin-top:.5rem">${ASPECTS.map(a => `<label class="field">${a.name} (${a.angle}°)<input type="number" min="0" max="15" step="0.5" data-orb="${a.id}" value="${a.orb}"></label>`).join('')}</div>
     <p class="small">Orbes variam por escola e por planeta. Os valores iniciais são convenções modernas comuns, não regras absolutas.</p></details>`;
  ctr.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.orb) st.orbs[t.dataset.orb] = +t.value;
    else if (t.dataset.f === 'major') st.majorsOnly = t.checked;
    else if (t.dataset.k) st[t.dataset.k][t.dataset.f] = t.type === 'checkbox' ? t.checked : t.dataset.f === 'lon' ? norm(+t.value || 0) : t.value;
    render(false);
  });
  function render(syncInputs = true) {
    const { a, b } = st;
    wheel.innerHTML = zodiacWheel({ planets: [{ id: a.id, lon: a.lon, drag: 1 }, { id: b.id, lon: b.lon, drag: 1 }], ticks: true });
    const svg = wheel.querySelector('svg');
    const [ax, ay] = pt(a.lon, 105), [bx, by] = pt(b.lon, 105);
    const d = sep(a.lon, b.lon);
    const list = ASPECTS.filter(x => !st.majorsOnly || x.ptolemaic);
    const near = nearestAspect(d, list); const asp = near.aspect; const inOrb = near.diff <= st.orbs[asp.id];
    // arco do ângulo
    const start = norm(b.lon - a.lon) <= 180 ? a.lon : b.lon; const [s1x, s1y] = pt(start, 60), [s2x, s2y] = pt(start + d, 60);
    svg.insertAdjacentHTML('beforeend', `<line x1="200" y1="200" x2="${ax}" y2="${ay}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="200" y1="200" x2="${bx}" y2="${by}" stroke="var(--muted)" stroke-dasharray="3 3"/>
      <path d="M${s1x},${s1y} A60,60 0 0 0 ${s2x},${s2y}" fill="none" stroke="var(--gold)" stroke-width="2.5"/>
      <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${inOrb ? 'var(--c-water)' : 'var(--muted)'}" stroke-width="2.5"/>
      <text x="200" y="205" text-anchor="middle" font-size="16" font-weight="700" style="fill:var(--gold)">${fmtDeg(d, 1)}</text>`);
    // aplicativo/separativo: o planeta mais rápido "persegue" o mais lento
    const fast = SPEED.indexOf(a.id) <= SPEED.indexOf(b.id) ? a : b, slow = fast === a ? b : a;
    let status = '—';
    if (fast.id !== slow.id && inOrb) {
      const dd = norm(fast.lon - slow.lon); // 0..360, cresce quando o rápido avança (direto)
      const targets = asp.angle === 0 ? [0, 360] : asp.angle === 180 ? [180] : [asp.angle, 360 - asp.angle];
      const tgt = targets.reduce((p, c) => Math.abs(dd - c) < Math.abs(dd - p) ? c : p);
      const fastDir = fast.retro ? -1 : 1, slowDir = slow.retro ? -1 : 1;
      const rel = (fastDir * SPEED_DEG[fast.id] - slowDir * SPEED_DEG[slow.id]); // velocidade relativa aproximada
      if (Math.abs(dd - tgt) < 1e-9) status = 'Partil exato (0° de orbe)';
      else status = ((tgt - dd) * rel > 0) ? 'Aplicativo (aproximando-se do exato)' : 'Separativo (afastando-se do exato)';
    }
    const sa = signAt(a.lon), sb = signAt(b.lon), signAsp = signRelation(sa.id, sb.id);
    const outOfSign = inOrb && asp.signs != null && signAsp.n !== asp.signs;
    out.innerHTML = `<div class="readout">
      <div><small>${P[a.id].name}</small><b>${fmtLon(a.lon)}</b></div><div><small>${P[b.id].name}</small><b>${fmtLon(b.lon)}</b></div>
      <div><small>Distância angular</small><b>${fmtDeg(d)}</b></div><div><small>Aspecto mais próximo</small><b>${asp.glyph} ${asp.name} (${asp.angle}°)</b></div>
      <div><small>Diferença do exato (orbe real)</small><b>${fmtDeg(near.diff)}</b></div><div><small>Orbe configurado</small><b>${fmtDeg(st.orbs[asp.id], 1)}</b></div>
      <div><small>Dentro do orbe?</small><b style="color:${inOrb ? 'var(--ok)' : 'var(--bad)'}">${inOrb ? 'Sim — aspecto formado' : 'Não — sem aspecto'}</b></div>
      <div><small>Fase</small><b>${status}</b></div>
      <div><small>Relação entre signos</small><b>${signAsp.label}</b></div>
      <div><small>Fora de signo?</small><b>${outOfSign ? 'Sim (dissociado)' : 'Não'}</b></div></div>
      <p class="small">Cálculo: distância = menor arco entre as longitudes, ou seja, min(|A − B|, 360° − |A − B|). Fase calculada a partir da velocidade média típica de cada planeta (simplificação didática; num mapa real use as velocidades reais da efeméride).</p>`;
    if (syncInputs) ctr.querySelectorAll('[data-f="lon"]').forEach(i => i.value = Math.round(st[i.dataset.k].lon * 10) / 10);
    bindDrag(svg);
  }
  function bindDrag(svg) {
    svg.querySelectorAll('[data-drag]').forEach(c => c.addEventListener('pointerdown', (e) => {
      e.preventDefault(); const id = c.dataset.drag; const k = st.a.id === id ? 'a' : 'b';
      const move = (ev) => { const r = wheel.querySelector('svg').getBoundingClientRect(); const x = (ev.clientX - r.left) / r.width * 400 - 200, y = (ev.clientY - r.top) / r.height * 400 - 200;
        st[k].lon = Math.round(norm(Math.atan2(y, -x) * 180 / Math.PI) * 2) / 2; render(); };
      const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    }));
  }
  render();
}
const SPEED_DEG = { lua: 13.2, mercurio: 1.2, venus: 1.1, sol: 0.986, marte: 0.52, jupiter: 0.083, saturno: 0.034, urano: 0.012, netuno: 0.006, plutao: 0.004 };

// ---------------------------------------------------------------- Dignidades
function dignityLab(el) {
  let sel = 'sol', modern = false;
  const draw = () => {
    const list = modern ? PLANETS : TRAD_PLANETS; const p = P[sel];
    const kinds = [['domicile', 'Domicílio', 'var(--ok)'], ['exaltation', 'Exaltação', 'var(--c-water)'], ['detriment', 'Detrimento', 'var(--c-fire)'], ['fall', 'Queda', 'var(--bad)']];
    const signOf = (k) => k === 'exaltation' ? (p.exaltation ? [p.exaltation[0]] : []) : (p[k] || []);
    const hl = []; kinds.forEach(([k]) => hl.push(...signOf(k)));
    let wheel = zodiacWheel({ highlight: hl, ticks: false });
    let marks = ''; kinds.forEach(([k, l, c]) => signOf(k).forEach(sid => { const [x, y] = pt(S[sid].start + 15, 128); marks += `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="9" font-weight="700" style="fill:#fff">${l.slice(0, 3).toUpperCase()}</text>`; }));
    marks += `<text x="200" y="200" text-anchor="middle" dominant-baseline="central" class="gl" font-size="48" style="fill:var(--gold)">${p.glyph}</text>`;
    wheel = wheel.replace('</svg>', marks + '</svg>');
    const matrix = table(['Planeta', 'Domicílio', 'Exaltação', 'Detrimento', 'Queda'], list.map(q => [`<b class="g">${q.glyph}</b> ${q.name}${q.trad ? '' : ' <span class="tag mod">moderno</span>'}`,
      q.domicile.map(s => S[s].name).join(', '), q.exaltation ? `${S[q.exaltation[0]].name} (${q.exaltation[1]}°)` : '<span class="muted">sem consenso</span>',
      q.detriment.map(s => S[s].name).join(', '), q.fall ? S[q.fall[0]].name : '<span class="muted">sem consenso</span>']));
    el.innerHTML = `<div class="row" style="margin-bottom:.8rem">${list.map(q => `<button class="glyph-btn ${q.id === sel ? 'on' : ''}" data-p="${q.id}" title="${q.name}">${q.glyph}</button>`).join('')}
      <span class="spacer"></span><div class="seg"><button data-m="0" class="${!modern ? 'on' : ''}">Tradicional (7)</button><button data-m="1" class="${modern ? 'on' : ''}">Com modernos (10)</button></div></div>
      <div class="lab">${figure({ title: `Matriz de dignidades — ${p.name}`, svg: wheel, legend: kinds.map(([, l, c]) => [c, l]),
        caption: `${p.name}: domicílio em ${p.domicile.map(s => S[s].name).join(' e ')}; detrimento nos signos opostos (${p.detriment.map(s => S[s].name).join(' e ')}). ${p.exaltation ? `Exaltação em ${S[p.exaltation[0]].name} (grau ${p.exaltation[1]}) e queda no signo oposto (${S[p.fall[0]].name}).` : esc(p.modernNote || '')}` })}
      <div class="card"><div class="eyebrow">${p.trad ? 'Sistema tradicional' : 'Atribuição moderna'}</div><h3 style="margin-top:.2rem">${p.glyph} ${p.name}</h3>
      <p><b>Regra geométrica:</b> o detrimento é sempre o signo oposto ao domicílio; a queda é sempre o signo oposto à exaltação.</p>
      ${p.trad ? '' : '<p class="note warn"><b>Atenção.</b> Planetas modernos não têm dignidades na tradição (Ptolomeu, Lilly). Suas regências foram atribuídas nos séculos XIX–XX e suas exaltações não têm consenso.</p>'}</div></div>
      <h3>Tabela completa</h3>${matrix}`;
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { sel = b.dataset.p; draw(); });
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { modern = b.dataset.m === '1'; if (!modern && !P[sel].trad) sel = 'sol'; draw(); });
  };
  draw();
}

// ---------------------------------------------------------------- Casas
const OBL = 23.4367; const rad = Math.PI / 180;
export function angles(ramc, lat) {
  const e = OBL * rad, r = ramc * rad, f = lat * rad;
  const mc = norm(Math.atan2(Math.sin(r), Math.cos(r) * Math.cos(e)) / rad);
  const asc = norm(Math.atan2(Math.cos(r), -(Math.sin(r) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / rad);
  return { mc, asc };
}
export function houseCusps(system, ramc, lat) {
  const { mc, asc } = angles(ramc, lat); const ic = norm(mc + 180), dsc = norm(asc + 180);
  if (system === 'iguais') return Array.from({ length: 12 }, (_, i) => norm(asc + 30 * i));
  if (system === 'inteiros') { const s0 = Math.floor(asc / 30) * 30; return Array.from({ length: 12 }, (_, i) => norm(s0 + 30 * i)); }
  if (system === 'porfirio') {
    const q1 = norm(ic - asc) / 3, q2 = norm(dsc - ic) / 3;
    return [asc, asc + q1, asc + 2 * q1, ic, ic + q2, ic + 2 * q2, dsc, dsc + q1, dsc + 2 * q1, mc, mc + q2, mc + 2 * q2].map(norm);
  }
  if (system === 'placidus') {
    const e = OBL * rad, phi = lat * rad;
    const cusp = (k, upper) => { // k = fração (1/3 ou 2/3)
      let lam = upper ? mc + 30 * k * 3 : ic + 30 * k * 3;
      for (let i = 0; i < 30; i++) {
        const dec = Math.asin(Math.sin(e) * Math.sin(lam * rad));
        const x = Math.tan(phi) * Math.tan(dec); if (Math.abs(x) >= 1) return NaN;
        const ad = Math.asin(x) / rad;
        const ra = upper ? ramc + k * (90 + ad) : ramc + 180 - (1 - k) * (90 - ad) - 0; // ver doc
        lam = norm(Math.atan2(Math.sin(ra * rad), Math.cos(ra * rad) * Math.cos(e)) / rad);
      }
      return lam;
    };
    // casas 11 e 12 (acima do horizonte, entre MC e ASC); 2 e 3 (abaixo, entre ASC e IC)
    const c11 = cusp(1 / 3, true), c12 = cusp(2 / 3, true);
    const c2 = cusp(1 / 3, false), c3 = cusp(2 / 3, false);
    // casa 2: RA = RAMC+180 − 2/3·NSA ; casa 3: RA = RAMC+180 − 1/3·NSA
    const h = [asc, c2, c3, ic, norm(c11 + 180), norm(c12 + 180), dsc, norm(c2 + 180), norm(c3 + 180), mc, c11, c12];
    return h.some(isNaN) ? null : h;
  }
}
function housesLab(el) {
  const st = { ramc: 300, lat: -23.5, sys: 'placidus' };
  const sysNames = { placidus: 'Placidus', inteiros: 'Signos Inteiros', iguais: 'Casas Iguais', porfirio: 'Porfírio' };
  const draw = () => {
    const cusps = houseCusps(st.sys, st.ramc, st.lat); const { asc, mc } = angles(st.ramc, st.lat);
    const allRows = HOUSES.map((h, i) => [`Casa ${h.n}`, ...Object.keys(sysNames).map(k => { const c = houseCusps(k, st.ramc, st.lat); return c ? fmtLon(c[i], false) : '—'; })]);
    el.querySelector('.hl-out').innerHTML = `<div class="lab">${figure({ title: `Mapa de casas — ${sysNames[st.sys]}`,
        svg: cusps ? zodiacWheel({ asc, houses: cusps, ticks: true }) : '<p class="note warn">Placidus não é definido para esta latitude (círculo polar): algumas cúspides não existem.</p>',
        caption: `Ascendente ${fmtLon(asc)} · Meio do Céu ${fmtLon(mc)}. Linhas grossas = os quatro ângulos (eixos AC–DC e MC–IC). Note que o MC nem sempre está a 90° do Ascendente.` })}
      <div class="card"><div class="readout"><div><small>Ascendente (AC)</small><b>${fmtLon(asc)}</b></div><div><small>Meio do Céu (MC)</small><b>${fmtLon(mc)}</b></div>
      <div><small>Descendente (DC)</small><b>${fmtLon(asc + 180)}</b></div><div><small>Fundo do Céu (IC)</small><b>${fmtLon(mc + 180)}</b></div>
      <div><small>Arco AC→MC (quadrante IV)</small><b>${fmtDeg(norm(asc - mc), 1)}</b></div><div><small>Arco IC→AC (quadrante I)</small><b>${fmtDeg(norm(mc + 180 - asc), 1)}</b></div></div>
      <p class="small">Cálculo do AC e do MC a partir da ascensão reta do Meio do Céu (RAMC), da latitude geográfica e da obliquidade da eclíptica (ε = 23,4367°). Placidus é calculado por iteração dos semi-arcos. Regiomontanus e Koch são explicados na aula, mas não calculados aqui.</p></div></div>
      <h3>Comparação entre sistemas (mesmo céu, mesma latitude)</h3>${table(['Cúspide', ...Object.values(sysNames)], allRows)}`;
  };
  el.innerHTML = `<div class="card no-print" style="margin-bottom:1rem"><div class="row">
    <label class="field" style="flex:1">Tempo sideral local / RAMC: <output class="o-ramc"></output><input type="range" min="0" max="359" step="1" value="${st.ramc}" data-k="ramc"></label>
    <label class="field" style="flex:1">Latitude geográfica: <output class="o-lat"></output><input type="range" min="-66" max="66" step="0.5" value="${st.lat}" data-k="lat"></label></div>
    <div class="seg" style="margin-top:.6rem">${Object.entries(sysNames).map(([k, v]) => `<button data-sys="${k}" class="${k === st.sys ? 'on' : ''}">${v}</button>`).join('')}</div>
    <p class="small">Dica: mude a latitude para perto de 60° e veja como Placidus distorce as casas; Signos Inteiros e Casas Iguais permanecem com 30°.</p></div><div class="hl-out"></div>`;
  const upd = () => { el.querySelector('.o-ramc').textContent = `${st.ramc}° (≈ ${Math.floor(st.ramc / 15)}h${String(Math.round((st.ramc % 15) * 4)).padStart(2, '0')}min)`; el.querySelector('.o-lat').textContent = `${Math.abs(st.lat)}° ${st.lat < 0 ? 'S' : 'N'}`; draw(); };
  el.querySelectorAll('input[type=range]').forEach(i => i.oninput = () => { st[i.dataset.k] = +i.value; upd(); });
  el.querySelectorAll('[data-sys]').forEach(b => b.onclick = () => { st.sys = b.dataset.sys; el.querySelectorAll('[data-sys]').forEach(x => x.classList.toggle('on', x === b)); upd(); });
  upd();
}

// ---------------------------------------------------------------- Dispositores
export function dispositorAnalysis(placements, modern = false) {
  // placements: { planetId: signId }
  const ids = Object.keys(placements);
  const rulerOf = (sid) => (modern && S[sid].rulerMod) ? S[sid].rulerMod : S[sid].ruler;
  const disp = Object.fromEntries(ids.map(id => [id, rulerOf(placements[id])]));
  const chains = ids.map(id => { const seen = [id]; let cur = id; while (true) { const nx = disp[cur]; if (!nx || !placements[nx]) { seen.push(nx); break; } if (seen.includes(nx)) { seen.push(nx); break; } seen.push(nx); cur = nx; } return seen; });
  const self = ids.filter(id => disp[id] === id);
  const mutual = []; ids.forEach(a => { const b = disp[a]; if (b && b !== a && disp[b] === a && a < b) mutual.push([a, b]); });
  // dispositor final: um único planeta em domicílio no qual terminam todas as cadeias
  const ends = new Set(chains.map(c => c[c.length - 1]));
  const final = (self.length === 1 && ends.size === 1 && ends.has(self[0])) ? self[0] : null;
  // ciclos (circuitos fechados) com mais de um planeta
  const cycles = []; const seenC = new Set();
  ids.forEach(id => { const path = []; let cur = id; while (cur && placements[cur] && !path.includes(cur)) { path.push(cur); cur = disp[cur]; }
    if (cur && path.includes(cur)) { const cyc = path.slice(path.indexOf(cur)); if (cyc.length > 1) { const key = [...cyc].sort().join(); if (!seenC.has(key)) { seenC.add(key); cycles.push(cyc); } } } });
  return { disp, chains, self, mutual, final, cycles };
}
function dispositorLab(el) {
  const st = { modern: false, pl: { sol: 'leao', lua: 'aries', mercurio: 'virgem', venus: 'cancer', marte: 'gemeos', jupiter: 'libra', saturno: 'capricornio', urano: 'touro', netuno: 'capricornio', plutao: 'escorpiao' }, focus: 'lua' };
  const draw = () => {
    const list = (st.modern ? PLANETS : TRAD_PLANETS).map(p => p.id);
    const pl = Object.fromEntries(list.map(id => [id, st.pl[id]]));
    const r = dispositorAnalysis(pl, st.modern);
    const edges = list.map(id => [id, r.disp[id], r.mutual.some(m => m.includes(id) && m.includes(r.disp[id])) ? 'mutual' : '']);
    const chain = r.chains[list.indexOf(st.focus)];
    el.querySelector('.d-out').innerHTML = `<div class="lab">${figure({ title: 'Diagrama de dispositores', svg: dispositorGraph(edges, list),
      legend: [['var(--gold)', 'Seta: planeta → seu dispositor'], ['var(--c-water)', 'Recepção mútua por domicílio'], ['var(--ok)', 'Anel: planeta em domicílio (dispõe de si mesmo)']],
      caption: 'Cada seta parte de um planeta e aponta para o regente do signo em que ele está. Toque em um planeta para ver sua cadeia.' })}
      <div class="card"><div class="eyebrow">Cadeia de ${P[st.focus].name}</div><p style="font-size:1.15rem">${chain.map(id => id ? `<span class="g">${P[id].glyph}</span> ${P[id].name}` : '?').join(' → ')}</p>
      <div class="readout"><div><small>Dispositor final</small><b>${r.final ? P[r.final].glyph + ' ' + P[r.final].name : 'Não há (sem dispositor final único)'}</b></div>
      <div><small>Em domicílio</small><b>${r.self.map(id => P[id].name).join(', ') || '—'}</b></div>
      <div><small>Recepções mútuas</small><b>${r.mutual.map(([a, b]) => `${P[a].name} ⇄ ${P[b].name}`).join('; ') || '—'}</b></div>
      <div><small>Circuitos fechados</small><b>${r.cycles.map(c => c.map(id => P[id].name).join(' → ')).join('; ') || '—'}</b></div></div>
      <p class="small">Dispositor final existe quando todas as cadeias terminam em um único planeta que está em seu próprio domicílio. Uma recepção mútua cria um circuito fechado que "absorve" as cadeias que chegam até ele.</p></div></div>`;
    el.querySelectorAll('[data-pick]').forEach(c => c.addEventListener('click', () => { st.focus = c.dataset.pick; draw(); }));
  };
  const renderInputs = () => {
    const list = (st.modern ? PLANETS : TRAD_PLANETS);
    el.querySelector('.d-in').innerHTML = `<div class="grid grid-3">${list.map(p => `<label class="field"><span class="g">${p.glyph}</span> ${p.name} em<select data-pl="${p.id}">${SIGNS.map(s => `<option value="${s.id}" ${st.pl[p.id] === s.id ? 'selected' : ''}>${s.name}</option>`).join('')}</select></label>`).join('')}</div>`;
    el.querySelectorAll('[data-pl]').forEach(s => s.onchange = () => { st.pl[s.dataset.pl] = s.value; draw(); });
  };
  el.innerHTML = `<div class="card no-print" style="margin-bottom:1rem"><div class="row" style="margin-bottom:.6rem"><b>Posicione os planetas por signo</b><span class="spacer"></span>
    <div class="seg"><button data-m="0" class="on">Regências tradicionais</button><button data-m="1">Regências modernas</button></div></div><div class="d-in"></div>
    <div class="row" style="margin-top:.7rem"><button class="btn small" data-ex="final">Exemplo: dispositor final</button><button class="btn small" data-ex="mutual">Exemplo: recepção mútua</button></div></div><div class="d-out"></div>`;
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { st.modern = b.dataset.m === '1'; el.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); if (!st.modern && !P[st.focus].trad) st.focus = 'sol'; renderInputs(); draw(); });
  const EX = { final: { sol: 'aries', lua: 'escorpiao', mercurio: 'aries', venus: 'aries', marte: 'aries', jupiter: 'aries', saturno: 'touro' },
    mutual: { sol: 'leao', lua: 'aries', mercurio: 'virgem', venus: 'cancer', marte: 'gemeos', jupiter: 'libra', saturno: 'capricornio' } };
  el.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { Object.assign(st.pl, EX[b.dataset.ex]); st.modern = false; el.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x.dataset.m === '0')); renderInputs(); draw(); });
  renderInputs(); draw();
}

// ---------------------------------------------------------------- Configurações
function configLab(el) {
  let sel = CONFIGS[0].id;
  const draw = () => { const c = CONFIGS.find(x => x.id === sel);
    el.innerHTML = `<div class="seg" style="margin-bottom:1rem">${CONFIGS.map(x => `<button data-c="${x.id}" class="${x.id === sel ? 'on' : ''}">${x.name}</button>`).join('')}</div>
    <div class="lab">${figure({ title: c.name, svg: configDiagram(c), caption: `Ângulos envolvidos: ${c.angles}. Longitudes de exemplo: ${c.points.map(p => fmtLon(p)).join(' · ')}.` })}
    <div class="card"><div class="eyebrow">Requisitos geométricos</div><p>${c.req}</p><div class="eyebrow">Regras de identificação</div><ol>${c.rules.map(r => `<li>${r}</li>`).join('')}</ol>
    <div class="symbolic"><span class="stage b">Etapa B — simbólico</span><p>${c.sym}</p></div></div></div>`;
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sel = b.dataset.c; draw(); }); };
  draw();
}

// ---------------------------------------------------------------- Analisador de mapa
const LS_CHART = 'atlas-chart';
const EXAMPLE = { name: 'Mapa-exemplo hipotético', asc: 205, mc: 115, pos: { sol: 72, lua: 318, mercurio: 88, venus: 40, marte: 190, jupiter: 247, saturno: 312, urano: 51, netuno: 352, plutao: 296 } };
export function analyzeChart(ch, opts = {}) {
  const ids = Object.keys(ch.pos); const asc = ch.asc;
  const houseOf = (lon) => opts.equal ? Math.floor(norm(lon - asc) / 30) + 1 : ((signAt(lon).index - signAt(asc).index + 12) % 12) + 1;
  const sunAbove = norm(ch.pos.sol - asc) >= 180; const sect = sunAbove ? 'day' : 'night';
  const rows = ids.map(id => { const lon = ch.pos[id]; const s = signAt(lon); const ed = P[id].trad ? essentialDignity(id, lon, sect) : null;
    return { id, lon, sign: s, house: houseOf(lon), ed }; });
  const count = (key) => { const c = {}; rows.filter(r => P[r.id].trad || opts.countModern).forEach(r => c[r.sign[key]] = (c[r.sign[key]] || 0) + 1); return c; };
  const aspects = []; for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const d = sep(ch.pos[ids[i]], ch.pos[ids[j]]); const n = nearestAspect(d, ASPECTS.filter(a => a.major || opts.minor));
    if (n.diff <= n.aspect.orb) aspects.push({ a: ids[i], b: ids[j], asp: n.aspect, orb: n.diff }); }
  aspects.sort((x, y) => x.orb - y.orb);
  const has = (a, b, id) => aspects.some(x => ((x.a === a && x.b === b) || (x.a === b && x.b === a)) && x.asp.id === id);
  const configs = [];
  for (const a of ids) for (const b of ids) for (const c of ids) if (a < b && b < c) {
    if (has(a, b, 'trigono') && has(b, c, 'trigono') && has(a, c, 'trigono')) configs.push(`Grande Trígono: ${[a, b, c].map(x => P[x].name).join(', ')}`);
    for (const [x, y, z] of [[a, b, c], [a, c, b], [b, c, a]]) {
      if (has(x, y, 'oposicao') && has(x, z, 'quadratura') && has(y, z, 'quadratura')) configs.push(`T-Quadrada: ${P[x].name} ☍ ${P[y].name}, ápice ${P[z].name}`);
      if (has(x, y, 'sextil') && opts.minor && has(x, z, 'quincuncio') && has(y, z, 'quincuncio')) configs.push(`Yod: ${P[x].name} ⚹ ${P[y].name}, ápice ${P[z].name}`);
    }
  }
  const bySign = {}; rows.forEach(r => (bySign[r.sign.id] ||= []).push(r.id));
  Object.entries(bySign).forEach(([s, l]) => { if (l.length >= 3) configs.push(`Stellium em ${S[s].name}: ${l.map(x => P[x].name).join(', ')}`); });
  const tradPl = Object.fromEntries(TRAD_PLANETS.map(p => [p.id, signAt(ch.pos[p.id]).id]));
  const disp = dispositorAnalysis(tradPl, false);
  const hemi = { above: rows.filter(r => norm(r.lon - asc) >= 180).length, below: rows.filter(r => norm(r.lon - asc) < 180).length,
    east: rows.filter(r => { const x = norm(r.lon - (ch.mc ?? asc + 270)); return x < 180; }).length };
  hemi.west = rows.length - hemi.east;
  const ascSign = signAt(asc); const ascRuler = ascSign.ruler;
  return { rows, sect, el: count('element'), mod: count('modality'), pol: count('polarity'), aspects, configs: [...new Set(configs)], disp, hemi, ascSign, ascRuler, houseOf };
}
function chartLab(el) {
  let ch; try { ch = JSON.parse(localStorage.getItem(LS_CHART)) || EXAMPLE; } catch (e) { ch = EXAMPLE; }
  ch = JSON.parse(JSON.stringify(ch));
  const opts = { equal: false, minor: false };
  const lonInput = (key, lon) => { const s = signAt(lon); const d = Math.round((norm(lon) - s.start) * 100) / 100;
    return `<div class="row" style="gap:.3rem"><input type="number" min="0" max="29.99" step="0.01" value="${d}" data-deg="${key}" style="width:6rem"><select data-sg="${key}">${SIGNS.map(x => `<option value="${x.id}" ${x.id === s.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></div>`; };
  const read = (key) => { const d = +el.querySelector(`[data-deg="${key}"]`).value || 0; const s = el.querySelector(`[data-sg="${key}"]`).value; return S[s].start + Math.min(29.99, Math.max(0, d)); };
  const form = () => `<div class="card no-print" style="margin-bottom:1rem"><div class="row"><b>Dados do mapa</b><span class="spacer"></span><button class="btn small" data-a="ex">Carregar exemplo</button><button class="btn small primary" data-a="go">Analisar</button></div>
    <p class="small">Digite as posições do seu mapa natal exatamente como aparecem em um programa de cálculo (grau dentro do signo + signo). O Atlas <b>não calcula posições planetárias</b>: ele organiza a leitura estrutural a partir dos dados informados. Os dados ficam salvos apenas neste aparelho.</p>
    <div class="grid grid-3"><label class="field">Ascendente${lonInput('asc', ch.asc)}</label><label class="field">Meio do Céu${lonInput('mc', ch.mc ?? ch.asc + 270)}</label>
    ${PLANETS.map(p => `<label class="field"><span><span class="g">${p.glyph}</span> ${p.name}</span>${lonInput(p.id, ch.pos[p.id])}</label>`).join('')}</div>
    <div class="row" style="margin-top:.7rem"><label><input type="checkbox" data-o="equal"> Casas Iguais (padrão: Signos Inteiros)</label><label><input type="checkbox" data-o="minor"> Incluir aspectos menores</label></div></div><div class="c-out"></div>`;
  const render = () => {
    const r = analyzeChart(ch, opts); const n = (o, dict) => Object.entries(dict).map(([k, v]) => `${o[k].name}: <b>${v}</b>`).join(' · ');
    const step = (i, t, body) => `<div class="section"><h2><span class="n">${i}</span>${t}</h2>${body}</div>`;
    const isEx = ch.name === EXAMPLE.name;
    el.querySelector('.c-out').innerHTML = `${isEx ? '<p class="note warn"><b>Mapa-exemplo hipotético.</b> Posições escolhidas apenas para treino estrutural; não correspondem a nenhuma data de nascimento real (Mercúrio e Vênus respeitam suas distâncias máximas do Sol). Para estudar o seu mapa, digite as posições calculadas por um programa confiável.</p>' : ''}
      <div class="lab">${figure({ title: 'Mapa analisado', svg: zodiacWheel({ asc: ch.asc, planets: r.rows.map(x => ({ id: x.id, lon: x.lon })), houses: opts.equal ? Array.from({ length: 12 }, (_, i) => norm(ch.asc + 30 * i)) : Array.from({ length: 12 }, (_, i) => norm(Math.floor(ch.asc / 30) * 30 + 30 * i)), aspects: true }),
        caption: `Sistema de casas: ${opts.equal ? 'Casas Iguais' : 'Signos Inteiros'}. Linhas internas = aspectos maiores dentro do orbe.` })}
      <div class="card"><div class="readout"><div><small>Ascendente</small><b>${fmtLon(ch.asc)}</b></div><div><small>Meio do Céu</small><b>${fmtLon(ch.mc)}</b></div>
      <div><small>Seita</small><b>${r.sect === 'day' ? 'Diurna (Sol acima do horizonte)' : 'Noturna (Sol abaixo do horizonte)'}</b></div><div><small>Regente do Ascendente</small><b>${P[r.ascRuler].glyph} ${P[r.ascRuler].name}</b></div></div></div></div>
      ${step(1, 'Dados do mapa', `<p>Ascendente em ${fmtLon(ch.asc)}; MC em ${fmtLon(ch.mc)}. Verifique sempre o sistema de casas e o zodíaco (tropical) usados no cálculo original.</p>`)}
      ${step(2, 'Os quatro ângulos', `<p>AC ${fmtLon(ch.asc)} · IC ${fmtLon(ch.mc + 180)} · DC ${fmtLon(ch.asc + 180)} · MC ${fmtLon(ch.mc)}. Planetas a até ≈ 5° de um ângulo: ${r.rows.filter(x => [ch.asc, ch.mc, ch.asc + 180, ch.mc + 180].some(a => sep(a, x.lon) <= 5)).map(x => P[x.id].name).join(', ') || 'nenhum'}.</p>`)}
      ${step('3–4', 'Planetas por signo e por casa', table(['Planeta', 'Posição', 'Signo', 'Casa', 'Elemento / Modalidade'], r.rows.map(x => [`<span class="g">${P[x.id].glyph}</span> ${P[x.id].name}`, fmtLon(x.lon, false), x.sign.name, x.house, `${ELEMENTS[x.sign.element].name} / ${MODALITIES[x.sign.modality].name}`])))}
      ${step(5, 'Elementos (7 planetas tradicionais)', `<p>${n(ELEMENTS, r.el)}</p>`)}
      ${step(6, 'Modalidades e polaridades', `<p>${n(MODALITIES, r.mod)}</p><p>${n(POLARITIES, r.pol)}</p>`)}
      ${step(7, 'Dignidades essenciais (sistema de Lilly)', table(['Planeta', 'Dignidades / debilidades', 'Pontos'], r.rows.filter(x => x.ed).map(x => [`<span class="g">${P[x.id].glyph}</span> ${P[x.id].name}`, (x.ed.items.map(i => `${i.label} (${i.pts > 0 ? '+' : ''}${i.pts})`).join(', ') || '—') + (x.ed.peregrine ? ' · <b>peregrino</b>' : ''), x.ed.score])))}
      ${step(8, 'Regentes das casas', table(['Casa', 'Signo na cúspide', 'Regente (trad.)', 'Regente em'], HOUSES.map((h, i) => { const sg = opts.equal ? signAt(ch.asc + 30 * i) : SIGNS[(signAt(ch.asc).index + i) % 12]; const rl = sg.ruler; const rr = r.rows.find(x => x.id === rl);
        return [h.n, sg.name, `${P[rl].glyph} ${P[rl].name}`, `${rr.sign.name}, casa ${rr.house}`]; })))}
      ${step(9, 'Dispositores', `<p>Dispositor final: <b>${r.disp.final ? P[r.disp.final].name : 'não há'}</b>. Recepções mútuas: ${r.disp.mutual.map(([a, b]) => `${P[a].name} ⇄ ${P[b].name}`).join('; ') || 'nenhuma'}.</p>`)}
      ${step(10, 'Aspectos (ordenados pelo orbe)', r.aspects.length ? table(['Planetas', 'Aspecto', 'Orbe'], r.aspects.map(x => [`${P[x.a].name} – ${P[x.b].name}`, `${x.asp.glyph} ${x.asp.name}`, fmtDeg(x.orb)])) : '<p>Nenhum aspecto dentro dos orbes.</p>')}
      ${step(11, 'Configurações', r.configs.length ? `<ul>${r.configs.map(c => `<li>${c}</li>`).join('')}</ul>` : '<p>Nenhuma configuração maior detectada.</p>')}
      ${step(12, 'Distribuição por hemisférios', `<p>Acima do horizonte: <b>${r.hemi.above}</b> · Abaixo: <b>${r.hemi.below}</b> · Leste (lado do AC): <b>${r.hemi.east}</b> · Oeste: <b>${r.hemi.west}</b></p>`)}
      ${step(13, 'Integração', '<p>Agora — e só agora — passe para a interpretação: comece pelo regente do Ascendente, pelos planetas mais dignos/débeis e pelos aspectos mais exatos. Use o Módulo 12 como roteiro.</p>')}`;
  };
  el.innerHTML = form();
  const bind = () => {
    el.querySelector('[data-a="go"]').onclick = () => { ch = { name: 'Meu mapa', asc: read('asc'), mc: read('mc'), pos: Object.fromEntries(PLANETS.map(p => [p.id, read(p.id)])) };
      if (JSON.stringify(ch.pos) === JSON.stringify(EXAMPLE.pos) && ch.asc === EXAMPLE.asc) ch.name = EXAMPLE.name;
      try { localStorage.setItem(LS_CHART, JSON.stringify(ch)); } catch (e) {} render(); };
    el.querySelector('[data-a="ex"]').onclick = () => { ch = JSON.parse(JSON.stringify(EXAMPLE)); el.innerHTML = form(); bind(); render(); };
    el.querySelectorAll('[data-o]').forEach(c => { c.checked = opts[c.dataset.o]; c.onchange = () => { opts[c.dataset.o] = c.checked; render(); }; });
  };
  bind(); render();
}

export const LABS = {
  zodiaco: { title: 'Zodíaco interativo', mod: 'm2', desc: 'Toque em cada signo para ver sua ficha estrutural e relações geométricas.', mount: zodiacLab },
  aspectos: { title: 'Laboratório de geometria dos aspectos', mod: 'm8', desc: 'Mova dois planetas e veja distância, aspecto, orbe e fase.', mount: aspectLab },
  dignidades: { title: 'Matriz de dignidades', mod: 'm6', desc: 'Selecione um planeta e veja domicílio, exaltação, detrimento e queda.', mount: dignityLab },
  casas: { title: 'Sistemas de casas', mod: 'm7', desc: 'Compare Placidus, Signos Inteiros, Casas Iguais e Porfírio.', mount: housesLab },
  dispositores: { title: 'Diagrama de dispositores', mod: 'm9', desc: 'Monte cadeias de regência, encontre dispositor final e recepções.', mount: dispositorLab },
  configuracoes: { title: 'Configurações geométricas', mod: 'm10', desc: 'Grande trígono, T-quadrada, grande cruz, yod, pipa e retângulo místico.', mount: configLab },
  mapa: { title: 'Leitura técnica do mapa', mod: 'm11', desc: 'Informe as posições de um mapa e siga os 13 passos da análise estrutural.', mount: chartLab },
};
export function mountLabs(root) { root.querySelectorAll('[data-lab]').forEach(el => { const l = LABS[el.dataset.lab]; if (l && !el.dataset.mounted) { el.dataset.mounted = 1; l.mount(el); } }); }
