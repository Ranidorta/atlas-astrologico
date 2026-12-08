// =====================================================================
// Motor de exercícios gamificado: corações, XP, sequência (combo),
// barra de progresso, explicação após cada resposta e repetição dos erros.
// =====================================================================
import { esc, shuffle, confetti } from '../core/util.js';
import * as store from '../core/store.js';

const KIND = { mc: 'Múltipla escolha', tf: 'Verdadeiro ou falso', match: 'Associação de conceitos', num: 'Cálculo' };

/**
 * opts: { root, title, questions, moduleId, exam (bool), hearts, back (hash), onFinish(result) }
 */
export function runQuiz(opts) {
  const root = opts.root;
  const queue = opts.questions.map(q => prepare(q));
  const total = queue.length;
  const st = { i: 0, hearts: opts.hearts ?? 5, maxHearts: opts.hearts ?? 5, correct: 0, answered: 0, combo: 0, bestCombo: 0, xp: 0, retried: new Set(), firstTry: new Map() };

  function prepare(q) {
    const c = { ...q };
    if (c.t === 'tf') { c.o = ['Verdadeiro', 'Falso']; c.a = c.a ? 0 : 1; c.fixedOrder = true; }
    if (c.t === 'mc' || c.t === 'tf') {
      const right = c.o[c.a]; const opts = c.fixedOrder ? c.o.slice() : shuffle(c.o);
      c._opts = opts; c._right = right;
    }
    if (c.t === 'match') { c._left = shuffle(c.pairs.map(p => p[0])); c._rightCol = shuffle(c.pairs.map(p => p[1])); }
    return c;
  }

  function header() {
    const pct = Math.round(100 * st.answered / Math.max(total, st.answered + (queue.length - st.i)));
    const hearts = st.maxHearts === Infinity ? '' : `<span class="hearts" title="Vidas">${'♥'.repeat(Math.max(0, st.hearts))}<span style="opacity:.25">${'♥'.repeat(Math.max(0, st.maxHearts - st.hearts))}</span></span>`;
    return `<div class="quiz-top"><a class="btn ghost small" href="${opts.back || '#/'}" aria-label="Sair">✕</a><div class="progress"><i style="width:${pct}%"></i></div>${hearts}</div>`;
  }

  function render() {
    if (st.i >= queue.length || st.hearts <= 0) return finish();
    const q = queue[st.i];
    let body = '';
    if (q.big) body += `<div style="text-align:center;font:3.5rem var(--glyph);margin:.2rem 0 1rem" class="g">${q.big}</div>`;
    if (q.svg) body += `<div class="q-svg">${q.svg}</div>`;
    if (q.t === 'mc' || q.t === 'tf') body += `<div class="options">${q._opts.map((o, k) => `<button class="opt ${q.glyphs ? 'big' : ''}" data-k="${k}">${q.glyphs ? o : esc(o)}</button>`).join('')}</div>`;
    if (q.t === 'num') body += `<div class="num-input"><input type="number" inputmode="decimal" step="any" placeholder="?" aria-label="Resposta"> <b>${q.unit || ''}</b></div>`;
    if (q.t === 'match') body += `<p class="small">Toque em um item da esquerda e depois no par correspondente da direita.</p><div class="match"><div class="options">${q._left.map(x => `<button class="opt" data-l="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="options">${q._rightCol.map((x, k) => `<button class="opt" data-r="${esc(x)}" data-rk="${k}">${esc(x)}</button>`).join('')}</div></div>`;
    root.innerHTML = `<div class="quiz fade-in">${header()}
      ${st.combo >= 3 ? `<div class="combo">🔥 Sequência de ${st.combo} acertos</div>` : ''}
      <div class="q-card"><div class="q-kind">${opts.exam ? 'Avaliação · ' : ''}${KIND[q.t]}${queue[st.i]._retry ? ' · revisão do erro' : ''}</div>
      <div class="q-text">${q.q}</div>${body}
      <div class="check-row"><button class="btn primary" id="check" ${q.t === 'match' ? 'style="display:none"' : 'disabled'}>Verificar</button></div></div><div id="fb"></div></div>`;
    bind(q);
  }

  function bind(q) {
    const check = root.querySelector('#check');
    let chosen = null;
    if (q.t === 'mc' || q.t === 'tf') root.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (b.disabled) return; root.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); chosen = +b.dataset.k; check.disabled = false; });
    if (q.t === 'num') { const inp = root.querySelector('input'); inp.focus({ preventScroll: true }); inp.oninput = () => check.disabled = inp.value === ''; inp.onkeydown = (e) => { if (e.key === 'Enter' && inp.value !== '') check.click(); }; }
    if (q.t === 'match') {
      let left = null, mistakes = 0, done = 0;
      root.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { root.querySelectorAll('[data-l]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); left = b.dataset.l; });
      root.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        if (!left) return; const ok = q.pairs.some(([l, r]) => l === left && r === b.dataset.r);
        if (ok) { const lb = [...root.querySelectorAll('[data-l]')].find(x => x.dataset.l === left); lb.classList.add('paired', 'right'); lb.classList.remove('sel'); b.classList.add('paired', 'right'); left = null; done++;
          if (done === q.pairs.length) resolve(q, mistakes === 0, mistakes ? `${mistakes} associação(ões) incorreta(s) antes de acertar.` : ''); }
        else { mistakes++; b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 400); }
      });
    }
    check.onclick = () => {
      if (q.t === 'mc' || q.t === 'tf') {
        const ok = q._opts[chosen] === q._right;
        root.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (q._opts[k] === q._right) b.classList.add('right'); else if (k === chosen) b.classList.add('wrong'); });
        resolve(q, ok, ok ? '' : `Resposta correta: <b>${q.glyphs ? q._right : esc(q._right)}</b>.`);
      } else if (q.t === 'num') {
        const v = parseFloat(String(root.querySelector('input').value).replace(',', '.'));
        const ok = Math.abs(v - q.a) <= (q.tol || 0); root.querySelector('input').disabled = true;
        resolve(q, ok, ok ? '' : `Resposta correta: <b>${q.a}${q.unit || ''}</b>.`);
      }
    };
  }

  function resolve(q, ok, extra) {
    root.querySelector('#check').style.display = 'none';
    st.answered++;
    const first = !q._retry;
    if (first) { if (ok) st.correct++; store.recordAnswer(q, ok, q.module || opts.moduleId); }
    if (ok) { st.combo++; st.bestCombo = Math.max(st.bestCombo, st.combo); st.xp += (first ? 10 : 4) + (st.combo >= 3 ? 2 : 0); }
    else {
      st.combo = 0;
      if (st.maxHearts !== Infinity) st.hearts--;
      root.querySelector('.q-card').classList.add('shake');
      if (!opts.exam && !st.retried.has(st.i)) { st.retried.add(st.i); queue.push({ ...prepare(q), _retry: true }); } // repete o erro no final
    }
    const fb = root.querySelector('#fb');
    const praise = ['Excelente!', 'Correto!', 'Muito bem!', 'Preciso!', 'Isso mesmo!'];
    fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}"><h3>${ok ? praise[Math.floor(Math.random() * praise.length)] : 'Ainda não'}</h3>
      ${extra ? `<p>${extra}</p>` : ''}<p><b>Explicação:</b> ${q.e || ''}</p>
      <div class="row" style="justify-content:flex-end"><button class="btn ${ok ? 'gold' : 'primary'}" id="next">Continuar</button></div></div>`;
    const next = fb.querySelector('#next'); next.focus({ preventScroll: true }); fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    next.onclick = () => { st.i++; render(); };
  }

  function finish() {
    const failed = st.hearts <= 0;
    const pct = Math.round(100 * st.correct / total);
    const passed = !failed && (!opts.exam || pct >= 80);
    let bonus = 0; if (passed) bonus += opts.exam ? 20 : 5; if (pct === 100 && !failed) bonus += 10;
    const xp = failed ? Math.round(st.xp / 2) : st.xp + bonus;
    store.recordQuiz(opts.id || 'quiz', st.correct, total, xp, opts.moduleId, opts.exam && !failed);
    const newBadges = opts.onFinish?.({ pct, passed, failed, xp, correct: st.correct, total, bestCombo: st.bestCombo }) || [];
    if (passed) confetti();
    root.innerHTML = `<div class="quiz result fade-in"><div class="big">${failed ? '💔' : passed ? (opts.exam ? '👑' : '✨') : '📘'}</div>
      <h1>${failed ? 'Suas vidas acabaram' : passed ? (opts.exam ? 'Módulo dominado!' : 'Lição concluída!') : 'Quase lá'}</h1>
      <p class="lead">${failed ? 'Revise a explicação das questões e tente de novo — os erros foram para a sua fila de revisão.' : opts.exam && !passed ? `Você precisa de 80% para ganhar a coroa. Revise e tente outra vez.` : 'Os erros foram adicionados às suas revisões pendentes.'}</p>
      <div class="stats"><div><b>${pct}%</b>acertos</div><div><b>+${xp}</b>XP</div><div><b>${st.bestCombo}</b>melhor sequência</div><div><b>🔥 ${store.currentStreak()}</b>dias seguidos</div></div>
      ${newBadges.map(b => `<p class="chip ok">🏅 Nova conquista: ${b}</p>`).join('')}
      <div class="row" style="justify-content:center;margin-top:1rem">${(failed || (opts.exam && !passed)) ? `<button class="btn primary" id="retry">Tentar novamente</button>` : ''}<a class="btn ${failed ? '' : 'primary'}" href="${opts.back || '#/'}">Continuar</a></div></div>`;
    root.querySelector('#retry')?.addEventListener('click', () => runQuiz({ ...opts, questions: opts.regen ? opts.regen() : opts.questions }));
    document.dispatchEvent(new CustomEvent('atlas:stats'));
  }

  render();
}
