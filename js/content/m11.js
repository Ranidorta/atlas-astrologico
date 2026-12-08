import { table } from '../core/util.js';

const STEPS = [
  ['Identificar os dados do mapa', 'Data, hora, local, fonte da hora, zodíaco (tropical), sistema de casas, regências usadas.', 'Hora arredondada ou "de memória" torna AC e casas incertos: reduza o peso das casas.'],
  ['Observar os quatro ângulos', 'Signos e graus de AC, IC, DC, MC; planetas a até ≈ 5° dos ângulos (angulares).', 'Planetas angulares ganham força acidental e visibilidade.'],
  ['Planetas por signo', 'Lista de cada planeta com signo e grau.', 'Converta para longitude absoluta se for calcular aspectos.'],
  ['Planetas por casa', 'Casa de cada planeta no sistema escolhido.', 'Planetas a menos de ≈ 2–5° da próxima cúspide: atenção à divergência entre sistemas.'],
  ['Elementos predominantes', 'Contagem por elemento (declare o método).', 'Ênfase/ausência são dados, não sentenças.'],
  ['Modalidades predominantes', 'Contagem por modalidade e polaridade.', 'Compare com a modalidade dos ângulos.'],
  ['Dignidades', 'Dignidade essencial (pontos) e acidental de cada planeta.', 'Separe qualidade (essencial) de força (acidental).'],
  ['Regentes', 'Regente do AC; regente de cada casa e onde está.', 'O regente do AC é a primeira pista de direção.'],
  ['Dispositores', 'Cadeias, dispositor final, recepções, circuitos.', 'Use o sistema tradicional para a técnica clássica.'],
  ['Aspectos', 'Lista ordenada pelo orbe; aplicativos/separativos; fora de signo.', 'Comece pelos mais exatos e pelos que envolvem luminares e regente do AC.'],
  ['Configurações', 'Stellium, grande trígono, T-quadrada, grande cruz, yod etc.', 'Confirme cada lado com o orbe.'],
  ['Distribuição por hemisférios', 'Acima/abaixo; leste/oeste; padrão de Jones.', 'Use planetas pessoais e sociais como base.'],
  ['Integrar as informações', 'Hierarquizar: o que se repete? O que é mais forte? O que é exceção?', 'Só aqui começa a interpretação (Módulo 12).'],
];

export default {
  id: 'm11', n: 11, title: 'Leitura técnica do mapa natal', glyph: '⊕',
  intro: 'Uma metodologia em 13 passos para descrever um mapa de forma estrutural, completa e verificável — antes de qualquer interpretação psicológica.',
  objectives: ['Aplicar os 13 passos em ordem.', 'Registrar a leitura de forma organizada.', 'Usar o analisador técnico com dados reais.'],
  lessons: [
    { id: 'l1', title: 'A metodologia em 13 passos',
      learn: ['Os 13 passos e o que registrar em cada um.', 'Cuidados técnicos de cada passo.'],
      def: 'A <b>leitura técnica</b> é a descrição estrutural do mapa: posições, classificações, condições, relações e padrões. Ela antecede e fundamenta a interpretação.',
      body: table(['#', 'Passo', 'O que registrar', 'Cuidado técnico'], STEPS.map((s, i) => [i + 1, `<b>${s[0]}</b>`, s[1], s[2]])),
      example: 'Ficha de leitura sugerida: uma folha com 13 blocos numerados. Preencha todos antes de escrever uma única frase interpretativa. Use o botão Imprimir deste módulo para levar a ficha em papel.',
      compare: table(['Leitura técnica', 'Interpretação'], [['"Marte em Libra, casa 7, detrimento (−5), quadratura aplicativa ao Sol com 2°"', '"Tendência a conflitos nas parcerias…"'], ['Verificável, objetiva', 'Depende de síntese e contexto'], ['Pode ser revisada por outro astrólogo', 'Varia entre escolas']]),
      chart: 'Treine com o mapa-exemplo do laboratório e depois com o seu próprio mapa (posições copiadas de um programa confiável).',
      symbolic: 'A interpretação psicológica deve aparecer apenas no passo 13 e no Módulo 12.',
      summary: ['13 passos, sempre na mesma ordem.', 'Estrutura primeiro, interpretação depois.', 'Registre o método (zodíaco, casas, orbes, regências).'],
      quiz: [{ t: 'mc', q: 'Em qual passo começa a interpretação psicológica?', o: ['No último (integração)', 'No primeiro', 'Ao analisar elementos', 'Ao listar planetas por signo'], a: 0, e: 'A interpretação vem somente depois de toda a análise estrutural.', tag: 'leitura' },
        { t: 'mc', q: 'Qual deve ser o primeiro passo?', o: ['Verificar os dados do mapa', 'Analisar aspectos', 'Interpretar o Sol', 'Contar elementos'], a: 0, e: 'Sem dados confiáveis (hora, local, sistema), o restante pode estar errado.', tag: 'leitura' }] },
    { id: 'l2', title: 'Analisador técnico: aplicando os 13 passos',
      learn: ['Usar o analisador com o mapa-exemplo.', 'Inserir posições de um mapa real.'],
      def: 'O analisador organiza automaticamente os passos estruturais a partir das posições informadas. Ele <b>não calcula efemérides</b>: os graus devem vir de um programa de cálculo confiável (por exemplo, baseado na Swiss Ephemeris).',
      body: '<p>Convenções do analisador: zodíaco tropical; casas por Signos Inteiros (ou Casas Iguais, opcional); regências e dignidades tradicionais; aspectos maiores com orbes modernos padrão (opção de incluir menores); seita pela posição do Sol em relação ao horizonte; contagem de elementos com os 7 planetas tradicionais.</p>',
      lab: 'mapa',
      summary: ['Copie as posições de um programa confiável.', 'Confira os resultados manualmente.', 'O analisador descreve; você interpreta.'],
      quiz: [{ t: 'tf', q: 'O analisador do Atlas calcula as posições planetárias a partir da data de nascimento.', a: false, e: 'Falso. Ele organiza a análise a partir de posições informadas; não calcula efemérides.', tag: 'leitura' }] },
    { id: 'l3', title: 'Exercício guiado de leitura estrutural',
      learn: ['Praticar cada passo com um mapa hipotético.'],
      def: 'Mapa hipotético para treino (não corresponde a uma data real): AC 25° Libra · MC 25° Câncer · Sol 12° Gêmeos · Lua 18° Aquário · Mercúrio 28° Gêmeos · Vênus 10° Touro · Marte 10° Libra · Júpiter 7° Sagitário · Saturno 12° Aquário.',
      body: `<ol><li><b>Dados:</b> tropical, Signos Inteiros, regências tradicionais.</li>
<li><b>Ângulos:</b> AC Libra; Marte a 15° do AC (no signo do AC, mas não conjunto por grau).</li>
<li><b>Signos:</b> ver dados.</li><li><b>Casas</b> (Signos Inteiros, casa 1 = Libra): Sol 9, Lua 5, Mercúrio 9, Vênus 8, Marte 1, Júpiter 3, Saturno 5.</li>
<li><b>Elementos:</b> ar 5 (Sol, Lua, Mercúrio, Marte, Saturno), terra 1 (Vênus), fogo 1 (Júpiter), água 0.</li>
<li><b>Modalidades:</b> mutável 3 (Sol, Mercúrio, Júpiter), fixo 3 (Lua, Vênus, Saturno), cardinal 1 (Marte).</li>
<li><b>Dignidades:</b> Mercúrio em Gêmeos (domicílio); Vênus em Touro (domicílio); Júpiter em Sagitário (domicílio); Saturno em Aquário (domicílio); Marte em Libra (detrimento); Sol em Gêmeos (peregrino ou com dignidades menores conforme grau).</li>
<li><b>Regentes:</b> regente do AC = Vênus, em Touro, casa 8, em domicílio.</li>
<li><b>Dispositores:</b> Sol e Mercúrio → Mercúrio (domicílio); Lua e Saturno → Saturno (domicílio); Marte → Vênus (domicílio); Vênus, Júpiter: domicílio. Vários planetas em domicílio → sem dispositor final único.</li>
<li><b>Aspectos</b> (orbes moderados): Sol △ Saturno (0°, partil), Sol ☍ Júpiter (5°), Lua △ Sol (6°), Lua △ Marte (8° — fora do orbe de 7°), Marte △ Saturno (2°), Vênus □ Saturno (2°)…</li>
<li><b>Configurações:</b> Sol–Marte–Saturno: verifique se fecham um Grande Trígono em ar (Sol 72°, Marte 190°, Saturno 312°): 118°, 122°, 120° → sim.</li>
<li><b>Hemisférios:</b> conte a partir do AC 205° e do MC 115°.</li>
<li><b>Integração:</b> ênfase de ar, Grande Trígono de ar, muitos planetas em domicílio, regente do AC forte na 8.</li></ol>`,
      example: 'Confira no analisador: carregue o mapa-exemplo (posições semelhantes) e compare com sua leitura manual.',
      symbolic: 'Só depois desta lista você escreveria: "A estrutura mostra predominância de ar e uma rede harmônica entre Sol, Marte e Saturno…" — sempre partindo dos dados.',
      summary: ['Preencha os 13 passos manualmente.', 'Confira cálculos de distância e orbe.', 'Resuma em 3–5 ênfases estruturais.'],
      quiz: [{ t: 'num', q: 'Sol a 72° e Saturno a 312°. Qual a distância angular?', a: 120, tol: 0, unit: '°', e: '|72 − 312| = 240 → 360 − 240 = 120° (trígono).', tag: 'calculo' },
        { t: 'mc', q: 'Com AC em Libra (Signos Inteiros), em que casa está um planeta em Gêmeos?', o: ['9', '8', '3', '10'], a: 0, e: 'Libra 1, Escorpião 2, Sagitário 3, Capricórnio 4, Aquário 5, Peixes 6, Áries 7, Touro 8, Gêmeos 9.', tag: 'casas' }] },
  ],
};
