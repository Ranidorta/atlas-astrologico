import m1 from './m01.js'; import m2 from './m02.js'; import m3 from './m03.js'; import m4 from './m04.js';
import m5 from './m05.js'; import m6 from './m06.js'; import m7 from './m07.js'; import m8 from './m08.js';
import m9 from './m09.js'; import m10 from './m10.js'; import m11 from './m11.js'; import m12 from './m12.js';

export const MODULES = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12];
export const M = Object.fromEntries(MODULES.map(m => [m.id, m]));

// atribui ids estáveis às perguntas: m1-l2-0
for (const m of MODULES) for (const l of m.lessons) (l.quiz || []).forEach((q, i) => { q.id = q.id || `${m.id}-${l.id}-${i}`; q.module = m.id; });

export function findQuestion(id) {
  const [mid, lid, i] = id.split('-');
  return M[mid]?.lessons.find(l => l.id === lid)?.quiz?.[+i] || null;
}
export const lessonIndex = (m, lid) => m.lessons.findIndex(l => l.id === lid);
