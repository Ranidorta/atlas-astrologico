import { table } from '../core/util.js';

const L = (id, title, def, body, example, compare, summary, quiz) => ({ id, title, learn: [`Construir a combinação "${title}" a partir da técnica.`, 'Reconhecer fatores que modificam a leitura.'], def, body, example, compare, summary, quiz,
  chart: 'Escreva a combinação em forma de frase técnica antes de traduzi-la: "função X, com a qualidade Y, no campo Z, em relação W".' });

export default {
  id: 'm12', n: 12, title: 'Integração e interpretação', glyph: '✦',
  intro: 'Interpretar é combinar fatores técnicos com regras explícitas. Este módulo mostra como construir uma leitura a partir da estrutura — planeta, signo, casa, aspecto, regente, dispositor e configuração — e como diferentes fatores modificam o resultado.',
  objectives: ['Montar frases interpretativas a partir da técnica.', 'Hierarquizar fatores.', 'Reconhecer modificadores.', 'Evitar interpretações isoladas e absolutas.'],
  lessons: [
    L('l1', 'Princípios da síntese',
      'A <b>síntese interpretativa</b> é a combinação ordenada de fatores técnicos em que cada fator responde a uma pergunta: <b>o quê</b> (planeta), <b>como</b> (signo), <b>onde</b> (casa), <b>com quem</b> (aspecto), <b>a serviço de quê</b> (regência e dispositor).',
      `<ol><li><b>Repetição:</b> um tema que aparece por três vias diferentes (ex.: planeta, regente e casa) é central.</li><li><b>Força:</b> planetas angulares, luminares, regente do AC e aspectos exatos pesam mais.</li><li><b>Condição:</b> dignidade essencial qualifica; acidental mede intensidade.</li><li><b>Contexto:</b> nenhum fator é lido isoladamente; um fator pode ser modificado ou contradito por outro.</li><li><b>Linguagem:</b> descreva tendências, não certezas. Evite afirmações absolutas.</li></ol>`,
      'Saturno em Libra na casa 7: a dignidade (exaltação) qualifica positivamente; a casa 7 dirige a função saturnina para parcerias; se Saturno for também regente do AC (AC em Capricórnio ou Aquário), o tema das parcerias torna-se central na vida.',
      table(['Fator', 'Pergunta', 'Peso típico'], [['Planeta', 'O quê?', 'Base'], ['Signo', 'Como?', 'Qualidade'], ['Casa', 'Onde?', 'Contexto'], ['Aspecto', 'Com quem?', 'Relação'], ['Regência', 'A serviço de quê?', 'Conexão entre casas'], ['Dignidade', 'Em que condição?', 'Modificador']]),
      ['Planeta = o quê; signo = como; casa = onde; aspecto = com quem.', 'Repetição e força definem prioridades.', 'Tendência, não sentença.'],
      [{ t: 'mc', q: 'Qual critério indica que um tema é central no mapa?', o: ['Aparecer repetidamente por vias técnicas diferentes', 'Aparecer no signo solar', 'Envolver um planeta transpessoal', 'Estar na casa 12'], a: 0, e: 'Repetição (testemunhos múltiplos) é o princípio mais seguro de hierarquização.', tag: 'integracao' }]),
    L('l2', 'Planeta + signo e planeta + casa',
      '<b>Planeta + signo</b>: a função do planeta qualificada pelo elemento, modalidade, polaridade e dignidade do signo. <b>Planeta + casa</b>: a função aplicada a uma área de vida.',
      `<p><b>Construção passo a passo — Marte em Câncer:</b></p><ol><li>Função de Marte: ação, corte, defesa.</li><li>Câncer: água, cardinal, negativo; Marte em <b>queda</b> (−4).</li><li>Leitura técnica: a ação marciana opera num meio frio e úmido, oposto à sua natureza quente e seca, com iniciativa cardinal.</li><li>Tradução: ação mais indireta, reativa e emocional; defesa do que é próprio e familiar.</li></ol>
<p><b>Marte na casa 4:</b> a função de ação e conflito se exerce no lar, na família, nas bases. Combinando signo e casa: ação emocional e defensiva no ambiente doméstico.</p>`,
      'Vênus em Peixes (exaltação) na casa 10: afeto e estética exaltados, voltados à vida pública/profissão. Possível leitura: talento artístico ou de cuidado reconhecido publicamente — a confirmar por aspectos e regências.',
      table(['Camada', 'Marte em Câncer na casa 4'], [['Planeta', 'Ação, desejo, defesa'], ['Signo', 'Água cardinal; queda'], ['Casa', 'Lar, família, raízes'], ['Síntese', 'Ação emocional e protetora no âmbito familiar; possível reatividade']]),
      ['Combine função + qualidade + dignidade.', 'A casa aponta o campo de expressão.', 'Signo e casa não são equivalentes.'],
      [{ t: 'mc', q: 'Na combinação "Marte em Câncer", qual a dignidade de Marte?', o: ['Queda', 'Domicílio', 'Exaltação', 'Detrimento'], a: 0, e: 'Marte se exalta em Capricórnio e cai no oposto, Câncer.', tag: 'integracao' }]),
    L('l3', 'Planeta + aspecto',
      'A combinação <b>planeta + aspecto</b> descreve como duas funções interagem: o aspecto define o <b>tipo</b> de relação; os planetas definem o <b>conteúdo</b>; signos e casas definem <b>qualidade e campo</b>.',
      `<p><b>Lua □ Saturno:</b> função emocional (Lua) em relação tensa (quadratura, mesma modalidade, polaridades opostas) com a função de limite (Saturno). Leituras possíveis: contenção emocional, senso precoce de responsabilidade. Modificadores: o aspecto é aplicativo ou separativo? Saturno é digno? É mapa diurno (Saturno na seita) ou noturno?</p>
<p><b>Lua △ Saturno:</b> mesmo par de funções, relação harmônica: estabilidade emocional, constância.</p>`,
      'Sol ☍ Júpiter com orbe de 5°, Júpiter em domicílio em Sagitário: expansão e confiança vividas na relação com o outro (oposição), com Júpiter forte.',
      table(['Elemento da leitura', 'Lua □ Saturno'], [['Conteúdo', 'Emoção × limite'], ['Tipo de relação', 'Tensão (quadratura)'], ['Modificadores', 'Orbe, fase, dignidades, seita, casas'], ['Resultado', 'Tendência, não destino']]),
      ['Aspecto = tipo de relação.', 'Planetas = conteúdo.', 'Sempre verificar modificadores.'],
      [{ t: 'tf', q: 'A mesma quadratura tem sempre o mesmo significado, independentemente dos planetas envolvidos.', a: false, e: 'Falso: o aspecto descreve a relação; o conteúdo vem dos planetas, signos e casas.', tag: 'integracao' }]),
    L('l4', 'Regente + casa e regente + signo',
      'A combinação <b>regente + casa</b> liga duas áreas de vida: a casa regida e a casa onde o regente está. <b>Regente + signo</b> qualifica como os assuntos da casa regida são conduzidos.',
      `<p><b>Fórmula:</b> "Os assuntos da casa A (regida) são conduzidos/levados para a casa B (onde o regente está), com a qualidade do signo C."</p><p><b>Exemplo:</b> regente da casa 2 (recursos) na casa 10 (profissão): recursos ligados à carreira. Se esse regente está em detrimento, a condução desses recursos encontra dificuldades estruturais.</p>`,
      'Regente da casa 7 na casa 1: o outro (parceiro) vem até a pessoa, ou a pessoa se define muito pelas parcerias.',
      table(['Regente de', 'Em', 'Leitura técnica'], [['Casa 2', 'Casa 10', 'Recursos ↔ profissão'], ['Casa 10', 'Casa 4', 'Carreira ↔ lar/família'], ['Casa 1', 'Casa 7', 'Identidade orientada ao outro'], ['Casa 5', 'Casa 9', 'Criatividade ↔ estudos/viagens']]),
      ['Regente conecta duas casas.', 'O signo do regente qualifica a conexão.', 'Dignidade do regente mede a qualidade do resultado.'],
      [{ t: 'mc', q: 'Regente da casa 2 na casa 10 conecta:', o: ['Recursos e profissão', 'Irmãos e lar', 'Parcerias e saúde', 'Filhos e religião'], a: 0, e: 'Casa 2 = recursos; casa 10 = profissão/reputação.', tag: 'integracao' }]),
    L('l5', 'Dispositor + dignidade; configuração + aspectos',
      'O <b>dispositor</b> mostra "de quem depende" um planeta; sua <b>dignidade</b> mostra a qualidade desse apoio. Em <b>configurações</b>, lê-se primeiro cada aspecto e depois o padrão do conjunto.',
      `<p><b>Dispositor + dignidade:</b> Sol em Peixes (dispositor Júpiter). Se Júpiter está em Sagitário (domicílio), o Sol depende de um dispositor forte; se Júpiter está em Gêmeos (detrimento), o apoio é mais frágil.</p>
<p><b>Configuração + aspectos:</b> numa T-quadrada Sol ☍ Lua, ápice Marte: leia Sol ☍ Lua, depois Sol □ Marte e Lua □ Marte, e só então o padrão (tensão que se descarrega por Marte). A modalidade da T-quadrada qualifica o tipo de ação.</p>`,
      'T-quadrada fixa (Touro–Escorpião–Leão): tensão persistente, resistência à mudança; a "perna vazia" em Aquário sugere a qualidade que ajuda a resolver.',
      table(['Combinação', 'Pergunta-chave'], [['Dispositor + dignidade', 'O planeta é bem sustentado?'], ['Configuração + aspectos', 'Quais aspectos formam a figura e qual a modalidade/elemento?']]),
      ['Dispositor forte sustenta o planeta disposto.', 'Configurações: aspectos primeiro, figura depois.'],
      [{ t: 'mc', q: 'Sol em Peixes: quem é o dispositor (tradicional)?', o: ['Júpiter', 'Netuno', 'Vênus', 'Saturno'], a: 0, e: 'Peixes é regido tradicionalmente por Júpiter.', tag: 'integracao' }]),
    L('l6', 'Como os fatores modificam a interpretação',
      '<b>Modificadores</b> são fatores que alteram a intensidade, a qualidade ou a direção de uma leitura: dignidade, seita, angularidade, retrogradação, fase do aspecto, orbe, recepção e repetição.',
      `<p>Um mesmo fator ("Saturno na casa 10") muda conforme:</p><ul><li><b>Dignidade:</b> em Capricórnio (domicílio) × em Áries (queda).</li><li><b>Seita:</b> mapa diurno (Saturno na seita, mais moderado) × noturno.</li><li><b>Aspectos:</b> trígono de Júpiter × quadratura de Marte.</li><li><b>Recepção:</b> em recepção com o planeta com que se aspecta (atenuação).</li><li><b>Regência:</b> se Saturno rege o AC, o tema é central.</li></ul>
<p class="note warn"><b>Ética e método.</b> Não ensine nem pratique interpretações isoladas como verdades absolutas. Uma leitura responsável usa linguagem de tendência, considera o contexto de vida e reconhece divergências entre escolas.</p>`,
      'Saturno na casa 10 em Capricórnio, mapa diurno, em trígono a Júpiter: autoridade construída com consistência. Saturno na casa 10 em Áries, mapa noturno, em quadratura a Marte: obstáculos e conflitos na vida pública — com o mesmo planeta e a mesma casa.',
      table(['Modificador', 'Aumenta', 'Diminui'], [['Dignidade essencial', 'Domicílio, exaltação', 'Detrimento, queda'], ['Acidental', 'Angular, direto, rápido', 'Cadente, retrógrado, combusto'], ['Seita', 'Planeta da seita', 'Fora de seita (maléficos)'], ['Aspecto', 'Exato, aplicativo', 'Largo, separativo']]),
      ['Nenhum fator é absoluto.', 'Modificadores mudam intensidade e qualidade.', 'Leitura responsável = tendências + contexto.'],
      [{ t: 'tf', q: 'Saturno na casa 10 significa sempre o mesmo resultado, em qualquer mapa.', a: false, e: 'Falso: dignidade, seita, aspectos, recepção e regência modificam a leitura.', tag: 'integracao' }]),
  ],
};
