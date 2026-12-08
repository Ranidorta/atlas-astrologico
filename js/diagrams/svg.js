// =====================================================================
// Componentes SVG reutilizáveis (todos originais, gerados por código)
// Convenção de mapa: Ascendente à esquerda, zodíaco no sentido anti-horário.
// =====================================================================
import { SIGNS, PLANETS, P, ELEMENTS, MODALITIES, ASPECTS, norm, sep, CONFIGS, PATTERNS, HOUSES } from '../data/astro.js';

const C = 200; // centro
const ELC = { fogo: 'var(--c-fire)', terra: 'var(--c-earth)', ar: 'var(--c-air)', agua: 'var(--c-water)' };
export const ASPECT_COLOR = { conjuncao: 'var(--gold)', semissextil: 'var(--muted)', semiquadratura: 'var(--c-fire)', sextil: 'var(--c-water)',
  quadratura: 'var(--c-fire)', trigono: 'var(--c-water)', sesquiquadratura: 'var(--c-fire)', quincuncio: 'var(--c-earth)', oposicao: 'var(--c-fire)' };

export function pt(lon, r, asc = 0, cx = C, cy = C) {
  const a = (norm(lon - asc)) * Math.PI / 180;
  return [cx - r * Math.cos(a), cy + r * Math.sin(a)];
}
const f = (n) => Math.round(n * 10) / 10;
function arcPath(l1, l2, r1, r2, asc) {
  const [x1, y1] = pt(l1, r2, asc), [x2, y2] = pt(l2, r2, asc), [x3, y3] = pt(l2, r1, asc), [x4, y4] = pt(l1, r1, asc);
  // anti-horário na tela => sweep 0
  return `M${f(x1)},${f(y1)} A${r2},${r2} 0 0 0 ${f(x2)},${f(y2)} L${f(x3)},${f(y3)} A${r1},${r1} 0 0 1 ${f(x4)},${f(y4)} Z`;
}
const svgOpen = (vb = '0 0 400 400', label = '') => `<svg viewBox="${vb}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;

/** Círculo zodiacal. opts: { asc, planets:[{id,lon}], houses:[12 cúspides], aspects:true, highlight, selectable, ticks } */
export function zodiacWheel(opts = {}) {
  const asc = opts.asc ?? 0; let s = svgOpen('0 0 400 400', 'Círculo zodiacal');
  s += `<circle cx="${C}" cy="${C}" r="190" fill="var(--paper)" stroke="var(--gold)" stroke-width="1.5"/>`;
  for (const sg of SIGNS) {
    const on = opts.highlight?.includes?.(sg.id);
    const dim = opts.highlight && !on;
    s += `<path d="${arcPath(sg.start, sg.end, 150, 190, asc)}" fill="${ELC[sg.element]}" fill-opacity="${on ? .55 : dim ? .06 : .16}" stroke="var(--line)" ${opts.selectable ? `data-sign="${sg.id}"` : ''}/>`;
    const [x, y] = pt(sg.start + 15, 170, asc);
    s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="19" style="fill:${ELC[sg.element]};pointer-events:none">${sg.glyph}</text>`;
  }
  if (opts.ticks !== false) for (let d = 0; d < 360; d += 5) {
    const [x1, y1] = pt(d, 150, asc), [x2, y2] = pt(d, d % 30 === 0 ? 135 : d % 10 === 0 ? 143 : 146, asc);
    s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--muted)" stroke-width="${d % 30 === 0 ? 1.2 : .6}"/>`;
  }
  if (opts.degreeLabels) for (let d = 0; d < 360; d += 30) {
    const [x, y] = pt(d, 125, asc);
    s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="9" style="fill:var(--muted)">${d}°</text>`;
  }
  s += `<circle cx="${C}" cy="${C}" r="150" fill="none" stroke="var(--gold)" stroke-width="1"/>`;
  if (opts.houses) {
    opts.houses.forEach((cusp, i) => {
      const ang = i % 3 === 0; const [x1, y1] = pt(cusp, ang ? 150 : 150, asc), [x2, y2] = pt(cusp, ang ? 20 : 60, asc);
      s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${ang ? 'var(--ink)' : 'var(--muted)'}" stroke-width="${ang ? 1.6 : .8}"/>`;
      const next = opts.houses[(i + 1) % 12]; const mid = cusp + norm(next - cusp) / 2; const [tx, ty] = pt(mid, 70, asc);
      s += `<text x="${f(tx)}" y="${f(ty)}" text-anchor="middle" dominant-baseline="central" font-size="10" style="fill:var(--muted)">${i + 1}</text>`;
    });
    const labels = [['AC', opts.houses[0]], ['IC', opts.houses[3]], ['DC', opts.houses[6]], ['MC', opts.houses[9]]];
    for (const [l, lon] of labels) { const [x, y] = pt(lon, 197, asc); s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" style="fill:var(--gold)">${l}</text>`; }
  }
  const pl = opts.planets || [];
  if (opts.aspects && pl.length > 1) {
    for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) {
      const d = sep(pl[i].lon, pl[j].lon);
      const a = ASPECTS.filter(a => a.major && a.angle > 0).find(a => Math.abs(d - a.angle) <= a.orb);
      if (!a) continue;
      const [x1, y1] = pt(pl[i].lon, 105, asc), [x2, y2] = pt(pl[j].lon, 105, asc);
      s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${ASPECT_COLOR[a.id]}" stroke-width="1.3" ${a.id === 'sextil' || a.id === 'quincuncio' ? 'stroke-dasharray="4 3"' : ''}/>`;
    }
    s += `<circle cx="${C}" cy="${C}" r="105" fill="none" stroke="var(--line)"/>`;
  }
  // planetas com afastamento simples de colisões
  const placed = [];
  for (const p of [...pl].sort((a, b) => a.lon - b.lon)) {
    let r = 122; while (placed.some(q => sep(q.lon, p.lon) < 7 && q.r === r)) r -= 17;
    placed.push({ ...p, r });
    const [x, y] = pt(p.lon, r, asc), [tx, ty] = pt(p.lon, 150, asc), [tx2, ty2] = pt(p.lon, 144, asc);
    s += `<line x1="${f(tx)}" y1="${f(ty)}" x2="${f(tx2)}" y2="${f(ty2)}" stroke="var(--ink)" stroke-width="1.5"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="10" fill="var(--paper)" stroke="var(--gold)" ${p.drag ? `data-drag="${p.id}" style="cursor:grab"` : ''}/>`;
    s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="13" style="pointer-events:none">${P[p.id]?.glyph || p.label || '•'}</text>`;
  }
  if (opts.center) s += opts.center;
  return s + '</svg>';
}

/** Geometria de um aspecto: dois pontos e o ângulo entre eles */
export function aspectGeometry(angle, base = 0, label) {
  let s = svgOpen('0 0 400 400', 'Aspecto ' + angle);
  s += `<circle cx="${C}" cy="${C}" r="150" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
  for (let d = 0; d < 360; d += 30) { const [x1, y1] = pt(d, 150), [x2, y2] = pt(d, 140); s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--muted)"/>`; }
  const a = base, b = base + angle;
  const [ax, ay] = pt(a, 150), [bx, by] = pt(b, 150);
  // arco do ângulo
  if (angle > 0) {
    const [r1x, r1y] = pt(a, 45), [r2x, r2y] = pt(b, 45);
    s += `<path d="M${f(r1x)},${f(r1y)} A45,45 0 ${angle > 180 ? 1 : 0} 0 ${f(r2x)},${f(r2y)}" fill="none" stroke="var(--gold)" stroke-width="2"/>`;
    const [lx, ly] = pt(a + angle / 2, 70);
    s += `<text x="${f(lx)}" y="${f(ly)}" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="700" style="fill:var(--gold)">${angle}°</text>`;
  }
  s += `<line x1="${C}" y1="${C}" x2="${f(ax)}" y2="${f(ay)}" stroke="var(--muted)" stroke-dasharray="3 3"/><line x1="${C}" y1="${C}" x2="${f(bx)}" y2="${f(by)}" stroke="var(--muted)" stroke-dasharray="3 3"/>`;
  s += `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(bx)}" y2="${f(by)}" stroke="var(--c-water)" stroke-width="2.5"/>`;
  s += `<circle cx="${f(ax)}" cy="${f(ay)}" r="11" fill="var(--navy-2)"/><text x="${f(ax)}" y="${f(ay)}" text-anchor="middle" dominant-baseline="central" font-size="11" style="fill:#fff">A</text>`;
  s += `<circle cx="${f(bx)}" cy="${f(by)}" r="11" fill="var(--gold)"/><text x="${f(bx)}" y="${f(by)}" text-anchor="middle" dominant-baseline="central" font-size="11" style="fill:#fff">B</text>`;
  s += `<circle cx="${C}" cy="${C}" r="3" fill="var(--ink)"/>`;
  if (label) s += `<text x="${C}" y="390" text-anchor="middle" font-size="13" style="fill:var(--ink-2)">${label}</text>`;
  return s + '</svg>';
}

/** Polígono de signos ligados (trígonos, quadraturas etc.) */
export function signPolygon(step, startIdx = 0, title = '') {
  const ids = []; for (let i = startIdx; ids.length < 12 / step; i += step) ids.push(SIGNS[i % 12].start + 15);
  let pts = ids.map(l => pt(l, 135).map(f).join(',')).join(' ');
  let s = zodiacWheel({ highlight: ids.map(l => SIGNS[Math.floor(l / 30)].id), ticks: false });
  return s.replace('</svg>', `<polygon points="${pts}" fill="var(--gold)" fill-opacity=".08" stroke="var(--gold)" stroke-width="2"/></svg>`);
}

/** Sol, Terra e plano da eclíptica (visão em perspectiva) */
export function earthSunEcliptic() {
  let s = svgOpen('0 0 600 330', 'Terra orbitando o Sol no plano da eclíptica');
  s += `<ellipse cx="300" cy="170" rx="250" ry="85" fill="var(--gold)" fill-opacity=".06" stroke="var(--gold)" stroke-width="1.5"/>`;
  s += `<circle cx="300" cy="170" r="26" fill="#e7b84a" stroke="#b8862a"/><text x="300" y="215" text-anchor="middle" font-size="12">Sol</text>`;
  const pos = [[550, 170, 'Equinócio de março (♈︎ 0° visto da Terra no lado oposto)'], [300, 255, ''], [50, 170, ''], [300, 85, '']];
  const names = ['A', 'B', 'C', 'D'];
  pos.forEach(([x, y], i) => {
    s += `<circle cx="${x}" cy="${y}" r="11" fill="var(--c-water)"/><line x1="${x - 4}" y1="${y - 16}" x2="${x + 4}" y2="${y + 16}" stroke="var(--ink)" stroke-width="1.2"/>`;
    s += `<text x="${x}" y="${y + (y > 170 ? 30 : y < 170 ? -22 : 30)}" text-anchor="middle" font-size="12" font-weight="700">${names[i]}</text>`;
  });
  s += `<line x1="550" y1="170" x2="60" y2="170" stroke="var(--c-fire)" stroke-dasharray="5 4"/>`;
  s += `<text x="80" y="160" font-size="11" style="fill:var(--c-fire)">Linha de visada: da Terra em A, o Sol aparece</text><text x="80" y="148" font-size="11" style="fill:var(--c-fire)">projetado do lado oposto da esfera</text>`;
  s += `<text x="300" y="25" text-anchor="middle" font-size="13" font-weight="600" style="fill:var(--gold)">Plano da eclíptica = plano da órbita terrestre</text>`;
  s += `<text x="300" y="315" text-anchor="middle" font-size="11" style="fill:var(--muted)">Eixo terrestre inclinado ≈ 23,44° em relação à perpendicular do plano (obliquidade da eclíptica)</text>`;
  return s + '</svg>';
}

/** Esfera celeste com equador celeste e eclíptica */
export function celestialSphere() {
  let s = svgOpen('0 0 420 400', 'Esfera celeste');
  s += `<circle cx="210" cy="200" r="160" fill="var(--paper-2)" stroke="var(--ink)" stroke-width="1.5"/>`;
  s += `<ellipse cx="210" cy="200" rx="160" ry="38" fill="none" stroke="var(--c-water)" stroke-width="2"/>`;
  s += `<g transform="rotate(-23.44 210 200)"><ellipse cx="210" cy="200" rx="160" ry="38" fill="none" stroke="var(--gold)" stroke-width="2.5"/></g>`;
  s += `<line x1="210" y1="25" x2="210" y2="375" stroke="var(--muted)" stroke-dasharray="4 4"/>`;
  s += `<text x="216" y="30" font-size="12">Polo Norte Celeste</text><text x="216" y="380" font-size="12">Polo Sul Celeste</text>`;
  s += `<circle cx="210" cy="200" r="9" fill="var(--c-water)"/><text x="222" y="214" font-size="11">Terra</text>`;
  // pontos equinociais (interseções)
  const k = 160 / Math.sqrt(1 + 0); // aproximação visual
  s += `<circle cx="51" cy="200" r="5" fill="var(--c-fire)"/><circle cx="369" cy="200" r="5" fill="var(--c-fire)"/>`;
  s += `<text x="40" y="225" font-size="11" style="fill:var(--c-fire)">♈︎ 0° (ponto vernal)</text><text x="300" y="225" font-size="11" style="fill:var(--c-fire)">♎︎ 0°</text>`;
  s += `<text x="285" y="128" font-size="12" font-weight="600" style="fill:var(--gold)">Eclíptica</text>`;
  s += `<text x="300" y="258" font-size="12" font-weight="600" style="fill:var(--c-water)">Equador celeste</text>`;
  s += `<path d="M 120 200 A 90 90 0 0 0 128 168" fill="none" stroke="var(--ink-2)"/><text x="88" y="180" font-size="11">ε ≈ 23,44°</text>`;
  return s + '</svg>';
}

/** Equinócios e solstícios sobre a eclíptica (zodíaco tropical) */
export function tropicalSeasons() {
  const marks = [[0, 'Equinócio de março'], [90, 'Solstício de junho'], [180, 'Equinócio de setembro'], [270, 'Solstício de dezembro']];
  let center = '';
  marks.forEach(([l, n]) => { const [x, y] = pt(l, 100); center += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="var(--c-fire)"/>`;
    const [tx, ty] = pt(l, 62); center += `<text x="${f(tx)}" y="${f(ty)}" text-anchor="middle" font-size="9.5" style="fill:var(--ink-2)">${n.split(' ')[0]}</text><text x="${f(tx)}" y="${f(ty) + 11}" text-anchor="middle" font-size="9.5" style="fill:var(--ink-2)">${n.split(' ').slice(1).join(' ')}</text>`; });
  center += `<circle cx="${C}" cy="${C}" r="100" fill="none" stroke="var(--c-fire)" stroke-dasharray="3 4"/>`;
  return zodiacWheel({ center, degreeLabels: false });
}

/** Zodíaco tropical × sideral (deslocamento ayanamsa aproximado de 24°) */
export function tropicalVsSidereal(ayan = 24) {
  let s = svgOpen('0 0 400 400', 'Tropical e sideral');
  for (const [r1, r2, off, lbl] of [[150, 190, 0, 'Tropical'], [105, 145, ayan, 'Sideral']]) {
    for (const sg of SIGNS) {
      s += `<path d="${arcPath(sg.start + off, sg.end + off, r1, r2, 0)}" fill="${ELC[sg.element]}" fill-opacity="${off ? .1 : .18}" stroke="var(--line)"/>`;
      const [x, y] = pt(sg.start + off + 15, (r1 + r2) / 2); s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="15" style="fill:${ELC[sg.element]}">${sg.glyph}</text>`;
    }
  }
  const [x1, y1] = pt(0, 195), [x2, y2] = pt(0, 30);
  s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--c-fire)" stroke-width="2"/>`;
  s += `<text x="${C}" y="${C - 8}" text-anchor="middle" font-size="11" font-weight="700">externo: tropical</text><text x="${C}" y="${C + 8}" text-anchor="middle" font-size="11" font-weight="700">interno: sideral</text>`;
  s += `<text x="${C}" y="${C + 26}" text-anchor="middle" font-size="10" style="fill:var(--muted)">deslocamento ≈ ${ayan}° (ayanamsa, varia por escola)</text>`;
  return s + '</svg>';
}

/** Laço de retrogradação aparente (Terra ultrapassando planeta exterior) */
export function retrogradeLoop() {
  let s = svgOpen('0 0 600 340', 'Movimento retrógrado aparente');
  const cx = 150, cy = 200;
  s += `<circle cx="${cx}" cy="${cy}" r="14" fill="#e7b84a"/><text x="${cx}" y="${cy + 30}" text-anchor="middle" font-size="11">Sol</text>`;
  s += `<circle cx="${cx}" cy="${cy}" r="55" fill="none" stroke="var(--c-water)" stroke-dasharray="3 3"/><circle cx="${cx}" cy="${cy}" r="110" fill="none" stroke="var(--c-fire)" stroke-dasharray="3 3"/>`;
  const E = [], M = [];
  for (let i = 0; i < 7; i++) { const ae = (-60 + i * 20) * Math.PI / 180, am = (-25 + i * 8.5) * Math.PI / 180;
    E.push([cx + 55 * Math.cos(ae), cy + 55 * Math.sin(ae)]); M.push([cx + 110 * Math.cos(am), cy + 110 * Math.sin(am)]); }
  // projeção: linha Terra->Planeta estendida até x=560
  const proj = E.map(([ex, ey], i) => { const [mx, my] = M[i]; const t = (560 - ex) / (mx - ex); return [560, ey + t * (my - ey)]; });
  E.forEach(([x, y], i) => { const [mx, my] = M[i], [px, py] = proj[i];
    s += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(px)}" y2="${f(py)}" stroke="var(--line)"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="var(--c-water)"/><text x="${f(x) - 12}" y="${f(y) + 4}" font-size="9">${i + 1}</text>`;
    s += `<circle cx="${f(mx)}" cy="${f(my)}" r="5" fill="var(--c-fire)"/><text x="${f(mx) + 7}" y="${f(my) + 4}" font-size="9">${i + 1}</text>`;
    s += `<circle cx="${f(px)}" cy="${f(py)}" r="5" fill="var(--gold)"/><text x="${f(px) + 9}" y="${f(py) + 4}" font-size="10" font-weight="700">${i + 1}</text>`; });
  s += `<line x1="560" y1="20" x2="560" y2="330" stroke="var(--gold)" stroke-width="1.5"/>`;
  s += `<text x="555" y="16" text-anchor="end" font-size="11" style="fill:var(--gold)">Fundo de estrelas (posição aparente)</text>`;
  s += `<text x="20" y="325" font-size="11"><tspan style="fill:var(--c-water)">● Terra</tspan>  <tspan style="fill:var(--c-fire)">● Planeta exterior</tspan>  <tspan style="fill:var(--gold)">● Posição projetada</tspan></text>`;
  return s + '</svg>';
}

/** Os quatro elementos (diagrama em losango com qualidades) */
export function elementsDiagram() {
  let s = svgOpen('0 0 420 400', 'Os quatro elementos e as qualidades');
  const pos = { fogo: [210, 60], ar: [360, 200], agua: [210, 340], terra: [60, 200] };
  s += `<polygon points="210,60 360,200 210,340 60,200" fill="none" stroke="var(--gold)" stroke-width="1.5"/>`;
  s += `<text x="210" y="196" text-anchor="middle" font-size="11" style="fill:var(--muted)">Quente ↑  ·  Frio ↓</text><text x="210" y="212" text-anchor="middle" font-size="11" style="fill:var(--muted)">Seco ←  ·  Úmido →</text>`;
  const q = [[300, 115, 'quente'], [300, 290, 'úmido'], [115, 290, 'frio'], [115, 115, 'seco']];
  q.forEach(([x, y, t]) => s += `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-style="italic" style="fill:var(--ink-2)">${t}</text>`);
  for (const [id, [x, y]] of Object.entries(pos)) {
    const e = ELEMENTS[id]; const signs = SIGNS.filter(s => s.element === id).map(s => s.glyph).join(' ');
    s += `<circle cx="${x}" cy="${y}" r="46" fill="${ELC[id]}" fill-opacity=".18" stroke="${ELC[id]}" stroke-width="2"/>`;
    s += `<text x="${x}" y="${y - 10}" text-anchor="middle" font-size="15" font-weight="700" style="fill:${ELC[id]}">${e.name}</text>`;
    s += `<text x="${x}" y="${y + 8}" text-anchor="middle" font-size="10">${e.qualities}</text>`;
    s += `<text x="${x}" y="${y + 26}" text-anchor="middle" class="gl" font-size="14">${signs}</text>`;
  }
  return s + '</svg>';
}

/** As três modalidades como cruzes */
export function modalitiesDiagram() {
  let s = svgOpen('0 0 600 230', 'As três modalidades');
  ['cardinal', 'fixo', 'mutavel'].forEach((m, k) => {
    const cx = 100 + k * 200, cy = 110; const signs = SIGNS.filter(sg => sg.modality === m);
    s += `<circle cx="${cx}" cy="${cy}" r="70" fill="none" stroke="var(--line)"/>`;
    s += `<line x1="${cx - 70}" y1="${cy}" x2="${cx + 70}" y2="${cy}" stroke="var(--gold)" stroke-width="2"/><line x1="${cx}" y1="${cy - 70}" x2="${cx}" y2="${cy + 70}" stroke="var(--gold)" stroke-width="2"/>`;
    signs.forEach(sg => { const [x, y] = pt(sg.start + 15, 70, 0, cx, cy);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="15" fill="var(--paper)" stroke="${ELC[sg.element]}" stroke-width="2"/><text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="14" style="fill:${ELC[sg.element]}">${sg.glyph}</text>`; });
    s += `<text x="${cx}" y="${cy + 105}" text-anchor="middle" font-size="14" font-weight="700">Cruz ${{ cardinal: 'cardinal', fixo: 'fixa', mutavel: 'mutável' }[m]}</text>`;
  });
  return s + '</svg>';
}

/** Matriz 4 elementos × 3 modalidades */
export function signMatrix(highlight) {
  const els = ['fogo', 'terra', 'ar', 'agua'], mods = ['cardinal', 'fixo', 'mutavel'];
  let s = svgOpen('0 0 520 300', 'Matriz dos doze signos');
  mods.forEach((m, j) => s += `<text x="${170 + j * 120}" y="28" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--gold)">${MODALITIES[m].name}</text>`);
  els.forEach((e, i) => {
    s += `<text x="60" y="${78 + i * 60}" text-anchor="middle" font-size="13" font-weight="700" style="fill:${ELC[e]}">${ELEMENTS[e].name}</text>`;
    mods.forEach((m, j) => { const sg = SIGNS.find(x => x.element === e && x.modality === m); const on = !highlight || highlight.includes(sg.id);
      s += `<rect x="${115 + j * 120}" y="${50 + i * 60}" width="110" height="52" rx="10" fill="${ELC[e]}" fill-opacity="${on ? .2 : .04}" stroke="${ELC[e]}" data-sign="${sg.id}"/>`;
      s += `<text x="${140 + j * 120}" y="${80 + i * 60}" text-anchor="middle" class="gl" font-size="20" style="fill:${ELC[e]};pointer-events:none">${sg.glyph}</text><text x="${190 + j * 120}" y="${81 + i * 60}" text-anchor="middle" font-size="12" style="pointer-events:none">${sg.name}</text>`; });
  });
  return s + '</svg>';
}

/** Diagrama de configuração planetária */
export function configDiagram(cfg, labels) {
  const pts = cfg.points; const pl = labels || pts.map((_, i) => ['A', 'B', 'C', 'D', 'E'][i]);
  let s = svgOpen('0 0 400 400', cfg.name);
  s += `<circle cx="${C}" cy="${C}" r="160" fill="var(--paper)" stroke="var(--gold)" stroke-width="1.2"/>`;
  for (let d = 0; d < 360; d += 30) { const [x1, y1] = pt(d, 160), [x2, y2] = pt(d, 150); s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--muted)"/>`; }
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const d = sep(pts[i], pts[j]); const a = ASPECTS.find(a => Math.abs(d - a.angle) <= 3); if (!a) continue;
    const [x1, y1] = pt(pts[i], 140), [x2, y2] = pt(pts[j], 140);
    if (a.angle === 0) continue;
    s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${ASPECT_COLOR[a.id]}" stroke-width="2.2" ${['sextil', 'quincuncio'].includes(a.id) ? 'stroke-dasharray="6 4"' : ''}/>`;
    const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
    s += `<rect x="${f(mx) - 17}" y="${f(my) - 9}" width="34" height="17" rx="5" fill="var(--paper)"/><text x="${f(mx)}" y="${f(my)}" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" style="fill:${ASPECT_COLOR[a.id]}">${a.angle}°</text>`;
  }
  pts.forEach((l, i) => { const [x, y] = pt(l, 140); s += `<circle cx="${f(x)}" cy="${f(y)}" r="13" fill="var(--navy-2)" stroke="var(--gold)"/><text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="12" class="gl" style="fill:#f1dfb2">${pl[i]}</text>`; });
  return s + '</svg>';
}

/** Padrão de distribuição (Jones) */
export function patternDiagram(pat) {
  let s = svgOpen('0 0 400 400', pat.name);
  s += `<circle cx="${C}" cy="${C}" r="150" fill="var(--paper)" stroke="var(--gold)"/>`;
  const sorted = [...pat.pts].sort((a, b) => a - b);
  let maxGap = 0, gi = 0; sorted.forEach((p, i) => { const g = norm(sorted[(i + 1) % sorted.length] - p); if (g > maxGap) { maxGap = g; gi = i; } });
  const a1 = sorted[gi], a2 = a1 + maxGap; const [x1, y1] = pt(a1, 150), [x2, y2] = pt(a2, 150);
  s += `<path d="M${C},${C} L${f(x1)},${f(y1)} A150,150 0 ${maxGap > 180 ? 1 : 0} 0 ${f(x2)},${f(y2)} Z" fill="var(--muted)" fill-opacity=".08" stroke="none"/>`;
  const [lx, ly] = pt(a1 + maxGap / 2, 80); s += `<text x="${f(lx)}" y="${f(ly)}" text-anchor="middle" font-size="11" style="fill:var(--muted)">vazio ≈ ${Math.round(maxGap)}°</text>`;
  sorted.forEach(l => { const [x, y] = pt(l, 130); s += `<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="var(--gold)"/>`; });
  return s + '</svg>';
}

/** Linha do tempo dos ciclos planetários (escala logarítmica) */
export function cycleTimeline() {
  const list = PLANETS.filter(p => p.id !== 'sol').concat([P.sol]).sort((a, b) => a.period - b.period);
  let s = svgOpen('0 0 640 ' + (list.length * 34 + 60), 'Ciclos planetários');
  const x0 = 110, x1 = 600, lmin = Math.log10(20), lmax = Math.log10(100000);
  const X = (d) => x0 + (Math.log10(d) - lmin) / (lmax - lmin) * (x1 - x0);
  [[29.5, '1 mês'], [365.25, '1 ano'], [3652.5, '10 anos'], [36525, '100 anos']].forEach(([d, l]) => {
    s += `<line x1="${f(X(d))}" y1="20" x2="${f(X(d))}" y2="${list.length * 34 + 30}" stroke="var(--line)" stroke-dasharray="3 3"/><text x="${f(X(d))}" y="14" text-anchor="middle" font-size="10" style="fill:var(--muted)">${l}</text>`; });
  list.forEach((p, i) => { const y = 40 + i * 34;
    s += `<text x="10" y="${y + 5}" class="gl" font-size="15">${p.glyph}</text><text x="32" y="${y + 5}" font-size="12">${p.name}</text>`;
    s += `<rect x="${x0}" y="${y - 8}" width="${f(X(p.period) - x0)}" height="16" rx="8" fill="${p.trad ? 'var(--gold)' : 'var(--c-water)'}" fill-opacity=".75"/>`;
    const lab = p.period < 365 ? `${Math.round(p.period)} d` : `${(p.period / 365.25).toFixed(p.period < 3650 ? 2 : 1).replace('.', ',')} anos`;
    s += `<text x="${f(X(p.period)) + 6}" y="${y + 4}" font-size="11" style="fill:var(--ink-2)">${lab}</text>`; });
  return s + '</svg>';
}

/** Órbitas heliocêntricas esquemáticas (distâncias não estão em escala) */
export function orbitsDiagram() {
  const list = ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'];
  let s = svgOpen('0 0 400 400', 'Órbitas'); s += `<circle cx="${C}" cy="${C}" r="10" fill="#e7b84a"/>`;
  list.forEach((id, i) => { const r = 24 + i * 19; const ang = (i * 47) % 360;
    s += `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="${i < 4 ? 'var(--c-fire)' : i < 6 ? 'var(--gold)' : 'var(--c-water)'}" stroke-opacity=".5" ${id === 'plutao' ? 'stroke-dasharray="3 3"' : ''}/>`;
    const [x, y] = pt(ang, r); s += id === 'terra' ? `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="var(--c-water)"/><text x="${f(x) + 7}" y="${f(y) + 4}" font-size="9">Terra</text>`
      : `<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="var(--paper)" stroke="var(--gold)"/><text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="11">${P[id].glyph}</text>`; });
  s += `<text x="${C}" y="392" text-anchor="middle" font-size="10" style="fill:var(--muted)">Esquema: distâncias fora de escala</text>`;
  return s + '</svg>';
}

/** Hemisférios e quadrantes */
export function hemispheres() {
  const cusps = Array.from({ length: 12 }, (_, i) => i * 30);
  let center = `<rect x="50" y="50" width="300" height="150" fill="var(--c-air)" fill-opacity=".08"/>`;
  center = '';
  const quadLabels = [[255, 'Q I (1–3)'], [285, ''], [315, 'Q II (4–6)'], [45, 'Q IV (10–12)'], [135, 'Q III (7–9)']];
  let s = zodiacWheel({ asc: 0, houses: cusps, ticks: false, highlight: [] });
  const extra = `<text x="200" y="40" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--gold)">Hemisfério Sul do mapa (acima do horizonte: casas 7–12)</text>
  <text x="200" y="372" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--gold)">Hemisfério Norte do mapa (abaixo do horizonte: casas 1–6)</text>
  <text x="200" y="190" text-anchor="middle" font-size="10" style="fill:var(--ink-2)">Leste (casas 10–3) à esquerda</text><text x="200" y="215" text-anchor="middle" font-size="10" style="fill:var(--ink-2)">Oeste (casas 4–9) à direita</text>`;
  return s.replace('</svg>', extra + '</svg>');
}

/** Grafo de dispositores: nós em círculo com setas planeta -> dispositor */
export function dispositorGraph(edges, nodes) {
  let s = svgOpen('0 0 400 400', 'Diagrama de dispositores');
  s += `<defs><marker id="arr" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--gold)"/></marker></defs>`;
  const pos = {}; nodes.forEach((id, i) => { const a = (i / nodes.length) * 2 * Math.PI - Math.PI / 2; pos[id] = [C + 140 * Math.cos(a), C + 140 * Math.sin(a)]; });
  for (const [a, b, kind] of edges) {
    if (a === b) { const [x, y] = pos[a]; s += `<circle cx="${f(x)}" cy="${f(y - 26)}" r="12" fill="none" stroke="var(--ok)" stroke-width="2"/>`; continue; }
    const [x1, y1] = pos[a], [x2, y2] = pos[b]; const d = Math.hypot(x2 - x1, y2 - y1); const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    s += `<line x1="${f(x1 + ux * 22)}" y1="${f(y1 + uy * 22)}" x2="${f(x2 - ux * 24)}" y2="${f(y2 - uy * 24)}" stroke="${kind === 'mutual' ? 'var(--c-water)' : 'var(--gold)'}" stroke-width="2" marker-end="url(#arr)"/>`;
  }
  nodes.forEach(id => { const [x, y] = pos[id]; s += `<circle cx="${f(x)}" cy="${f(y)}" r="20" fill="var(--paper)" stroke="var(--navy-2)" stroke-width="2" data-pick="${id}"/><text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" class="gl" font-size="17" style="pointer-events:none">${P[id].glyph}</text>`; });
  return s + '</svg>';
}

/** Tipos de casa: angulares, sucedentes, cadentes */
export function houseTypes() {
  const col = { angular: 'var(--c-fire)', sucedente: 'var(--gold)', cadente: 'var(--c-water)' };
  let s = svgOpen('0 0 400 400', 'Casas angulares, sucedentes e cadentes');
  HOUSES.forEach((h, i) => { s += `<path d="${arcPath(i * 30, i * 30 + 30, 60, 170, 0)}" fill="${col[h.type]}" fill-opacity=".22" stroke="var(--paper)" stroke-width="2"/>`;
    const [x, y] = pt(i * 30 + 15, 118); s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="700">${h.n}</text>`; });
  [['AC', 0], ['IC', 90], ['DC', 180], ['MC', 270]].forEach(([l, d]) => { const [x, y] = pt(d, 185); s += `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="700" style="fill:var(--gold)">${l}</text>`; });
  s += `<line x1="20" y1="${C}" x2="380" y2="${C}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${C}" y1="20" x2="${C}" y2="380" stroke="var(--ink)" stroke-width="1.5"/>`;
  return s + '</svg>';
}
export const HOUSE_TYPE_LEGEND = [['var(--c-fire)', 'Angulares (1, 4, 7, 10)'], ['var(--gold)', 'Sucedentes (2, 5, 8, 11)'], ['var(--c-water)', 'Cadentes (3, 6, 9, 12)']];
export const ELEMENT_LEGEND = [['var(--c-fire)', 'Fogo'], ['var(--c-earth)', 'Terra'], ['var(--c-air)', 'Ar'], ['var(--c-water)', 'Água']];
