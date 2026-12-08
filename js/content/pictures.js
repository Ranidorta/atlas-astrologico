// =====================================================================
// "Para lembrar": uma imagem + uma frase simples no início de cada aula.
// Chave: "mX/lY". art() devolve SVG/HTML; hook é a frase de memória.
// =====================================================================
import { SIGNS, PLANETS, ASPECTS, CONFIGS } from '../data/astro.js';
import * as I from '../diagrams/illus.js';

const row = (...svgs) => `<div class="pic-row">${svgs.join('')}</div>`;
const elementsRow = () => row(...['fogo', 'terra', 'ar', 'agua'].map(e => I.elementArt(e)));
const modalitiesRow = () => row(...['cardinal', 'fixo', 'mutavel'].map(m => I.modalityArt(m)));
const signsGrid = () => `<div class="pic-grid">${SIGNS.map(s => I.signArt(s.id)).join('')}</div>`;
const planetsGrid = () => `<div class="pic-grid">${PLANETS.map(p => I.planetArt(p.id)).join('')}</div>`;
const majorAspectsRow = () => row(...['conjuncao', 'sextil', 'quadratura', 'trigono', 'oposicao'].map(id => I.aspectArt(id, ASPECTS.find(a => a.id === id).name)));
const housesGrid = () => `<div class="pic-grid">${Array.from({ length: 12 }, (_, i) => I.houseArt(i + 1)).join('')}</div>`;

export const PICS = {
  // Módulo 1 — Fundamentos
  'm1/l1': { art: I.historyArt, hook: 'A astrologia nasceu de gente olhando o céu. Os babilônios anotavam em tábuas de argila, os gregos organizaram os signos e as casas, e hoje o computador faz as contas.' },
  'm1/l2': { art: I.skyDomeArt, hook: 'Olhando do chão, o céu parece uma grande cúpula. O caminho que o Sol faz nela ao longo do ano se chama <b>eclíptica</b>, e é nesse caminho que ficam os signos.' },
  'm1/l3': { art: I.seasonsArt, hook: 'Os signos começam junto com as estações: 0° de Áries é o equinócio de março. No Brasil as estações são invertidas, mas os signos continuam os mesmos.' },
  'm1/l4': { hook: 'O zodíaco que usamos segue as <b>estações</b>, não as estrelas. Com os séculos, as constelações "escorregaram" cerca de 24°. Por isso o signo de Áries não coincide mais com a constelação de Áries.' },
  'm1/l5': { art: I.clockArt, hook: 'Pense numa pizza de 12 fatias. O círculo tem 360°, e cada signo é uma fatia de 30°. Por exemplo, 15° de Leão = 4 fatias inteiras (120°) + 15° = 135°.' },
  'm1/l6': { art: I.retroCarsArt, hook: 'Nenhum planeta anda para trás de verdade. Quando a Terra, que é mais rápida, ultrapassa um planeta, ele <b>parece</b> recuar, como o caminhão que parece ir para trás quando o seu carro passa por ele.' },
  'm1/l7': { art: I.theaterArt, hook: 'O mapa natal é uma peça de teatro. Os <b>planetas</b> são os atores, os <b>signos</b> são as roupas que eles vestem, as <b>casas</b> são os cenários e os <b>aspectos</b> são as conversas entre eles.' },

  // Módulo 2 — Estrutura do zodíaco
  'm2/l1': { art: I.clockArt, hook: '12 signos × 30° = 360°. Áries começa no 0°, Touro no 30°, Gêmeos no 60°… é só ir somando 30.' },
  'm2/l2': { art: elementsRow, hook: 'Os signos seguem uma ordem que se repete: <b>fogo, terra, ar, água</b>. Áries (fogo), Touro (terra), Gêmeos (ar), Câncer (água), e começa de novo com Leão (fogo).' },
  'm2/l3': { art: () => I.aspectArt('trigono', 'Trígono'), hook: 'Signos do mesmo elemento ficam a 4 signos de distância e formam um triângulo. Eles se entendem bem: é o trígono.' },
  'm2/l4': { art: () => I.aspectArt('oposicao', 'Oposição'), hook: 'Cada signo tem um parceiro do outro lado do círculo, como as duas pontas de uma gangorra: Áries e Libra, Touro e Escorpião, Gêmeos e Sagitário, Câncer e Capricórnio, Leão e Aquário, Virgem e Peixes.' },
  'm2/l5': { art: signsGrid, hook: 'Os doze signos e suas figuras. Olhe para cada desenho e tente lembrar o nome antes de ler a legenda.' },

  // Módulo 3 — Signos
  'm3/l1': { art: signsGrid, hook: 'Cada signo tem uma figura antiga que ajuda a lembrar o seu jeito. A cor do fundo mostra o elemento: laranja = fogo, verde = terra, céu = ar, azul = água.' },

  // Módulo 4 — Elementos, modalidades e polaridades
  'm4/l1': { art: elementsRow, hook: 'Quatro elementos, quatro temperamentos: <b>fogo</b> (entusiasmo), <b>terra</b> (praticidade), <b>ar</b> (ideias) e <b>água</b> (sentimentos).' },
  'm4/l2': { art: modalitiesRow, hook: '<b>Cardinal</b> começa, <b>fixo</b> mantém e <b>mutável</b> se adapta, como o início, o meio e o fim de cada estação do ano.' },
  'm4/l3': { art: I.polarityArt, hook: 'Os signos <b>positivos</b> (fogo e ar) se expressam para fora, como o dia. Os <b>negativos</b> (terra e água) recolhem e guardam, como a noite. Nenhum dos dois é melhor que o outro.' },
  'm4/l4': { art: () => elementsRow() + modalitiesRow(), hook: 'Cada signo é uma combinação única de um elemento com uma modalidade. Áries = fogo + cardinal, Touro = terra + fixo, Gêmeos = ar + mutável…' },
  'm4/l5': { art: elementsRow, hook: 'Conte os planetas em cada elemento. O elemento com muitos planetas é o "tempero forte" do mapa; o que falta mostra o que a pessoa precisa buscar.' },

  // Módulo 5 — Planetas
  'm5/l1': { art: planetsGrid, hook: 'Os <b>pessoais</b> (Sol, Lua, Mercúrio, Vênus, Marte) falam do dia a dia. Os <b>sociais</b> (Júpiter, Saturno) falam da vida em sociedade. Os <b>transpessoais</b> (Urano, Netuno, Plutão) falam de gerações inteiras.' },
  'm5/l12': { art: I.retroCarsArt, hook: 'Cada planeta tem o seu ritmo: a Lua dá a volta no zodíaco em cerca de 1 mês, o Sol em 1 ano, Júpiter em 12 anos e Saturno em quase 30.' },
  'm5/l13': { art: I.hostGuestArt, hook: 'Cada signo tem um planeta "dono" (regente). O Sol é dono de Leão e a Lua é dona de Câncer. Na tradição, cada planeta tem duas casas, uma de cada lado do círculo.' },

  // Módulo 6 — Dignidades
  'm6/l1': { art: I.dignityArt, hook: '<b>Domicílio</b>: o planeta está em casa, à vontade. <b>Detrimento</b>: está no signo oposto, longe de casa e sem as suas coisas.' },
  'm6/l2': { art: I.dignityArt, hook: '<b>Exaltação</b>: hóspede de honra, muito bem tratado. <b>Queda</b>: o contrário, como quem caiu num buraco e está sem força.' },
  'm6/l3': { art: I.dignityArt, hook: 'Triplicidade, termo e face são dignidades menores, como ter um quartinho ou um armário na casa de alguém: ajudam, mas menos que estar na própria casa.' },
  'm6/l4': { art: I.theaterArt, hook: 'A dignidade <b>acidental</b> é a situação do momento: o ator está no centro do palco (casa angular) ou nos bastidores? Anda rápido? Está escondido pelo brilho do Sol?' },
  'm6/l5': { art: I.hostGuestArt, hook: '<b>Recepção mútua</b>: dois planetas, cada um na casa do outro, como dois amigos que trocaram de casa nas férias e cuidam bem da casa um do outro.' },

  // Módulo 7 — Casas
  'm7/l1': { art: I.housesMandala, hook: '<b>Signo</b> é COMO (o jeito). <b>Casa</b> é ONDE (a área da vida). O mesmo Sol em Áries pode estar na casa do dinheiro, da família ou do casamento.' },
  'm7/l2': { art: () => I.ascendantArt() + I.anglesArt(), hook: 'Os quatro ângulos são o relógio do dia: <b>AC</b> é o nascer do Sol, <b>MC</b> é o meio-dia, <b>DC</b> é o pôr do Sol e <b>IC</b> é a meia-noite.' },
  'm7/l3': { art: I.housesMandala, hook: 'As casas <b>angulares</b> (1, 4, 7 e 10) ficam nos quatro cantos e são as mais fortes. As <b>sucedentes</b> vêm logo depois, e as <b>cadentes</b> são de passagem.' },
  'm7/l4': { art: () => I.housesMandala() + housesGrid(), hook: 'Cada casa é um cômodo da vida: 1 eu · 2 dinheiro · 3 conversa · 4 lar · 5 alegria · 6 rotina e saúde · 7 parceria · 8 partilha · 9 horizontes · 10 carreira · 11 amigos · 12 recolhimento.' },
  'm7/l5': { art: I.housesMandala, hook: 'Os sistemas de casas são formas diferentes de dividir o céu em 12 partes, como cortar um bolo em fatias iguais ou seguindo o formato dele. Placidus é o mais usado hoje.' },

  // Módulo 8 — Aspectos
  'm8/l1': { art: majorAspectsRow, hook: 'Aspecto é a distância entre dois planetas no círculo. Algumas distâncias criam "conversas": juntos (0°), ponte (60°), choque (90°), fluxo (120°) e frente a frente (180°).' },
  'm8/l11': { art: I.orbArt, hook: 'O <b>orbe</b> é a margem de tolerância. O aspecto vale mesmo sem ser exato, como a luz de uma lanterna, que ilumina uma faixa e não só um ponto.' },
  'm8/l12': { art: () => I.aspectArt('conjuncao', 'Encontro'), hook: '<b>Aplicativo</b>: os planetas estão se aproximando, o encontro ainda vai acontecer. <b>Separativo</b>: estão se afastando, o encontro já passou.' },

  // Módulo 9 — Regências e dispositores
  'm9/l1': { art: I.hostGuestArt, hook: 'O regente é o "dono" do signo. Se a casa 1 está em Gêmeos, o dono é Mercúrio, e o lugar onde Mercúrio está mostra para onde vai a energia da casa 1.' },
  'm9/l2': { art: I.ascendantArt, hook: 'O regente do Ascendente é o planeta dono do signo que nascia no horizonte. Ele é o "capitão" do mapa.' },
  'm9/l3': { art: I.hostGuestArt, hook: '<b>Dispositor</b>: cada planeta é hóspede na casa de outro. Seguindo de dono em dono, chegamos a quem "manda" em todos: o dispositor final.' },
  'm9/l4': { art: I.hostGuestArt, hook: 'Quando dois planetas estão cada um na casa do outro, formam um circuito fechado: um cuida do outro (recepção mútua).' },

  // Módulo 10 — Configurações
  'm10/l8': { hook: 'Os padrões de distribuição olham o desenho geral, como ver uma foto de longe: os planetas estão espalhados, agrupados numa tigela ou pendurados como um balde?' },
  'm10/l9': { art: majorAspectsRow, hook: 'Use o laboratório para ver cada configuração desenhada. Triângulos costumam indicar fluxo; cruzes e quadrados, tensão.' },

  // Módulo 11 — Leitura do mapa
  'm11/l1': { art: I.theaterArt, hook: 'Ler um mapa é seguir passos, como numa receita: primeiro olhar o todo e depois cada ator, a roupa, o cenário e as conversas.' },
  'm11/l2': { art: I.theaterArt, hook: 'O analisador faz as contas por você. Seu trabalho é olhar o resultado como quem assiste à peça e perguntar quem está em destaque.' },
  'm11/l3': { art: I.theaterArt, hook: 'No exercício guiado, siga um passo de cada vez. Não tente entender tudo de uma vez só.' },

  // Módulo 12 — Integração
  'm12/l1': { art: I.theaterArt, hook: 'Cada peça do mapa responde a uma pergunta: o <b>planeta</b> diz o quê, o <b>signo</b> diz como, a <b>casa</b> diz onde e o <b>aspecto</b> diz com quem.' },
  'm12/l2': { art: () => row(I.planetArt('marte'), I.signArt('cancer'), I.houseArt(4)), hook: 'Marte (ação) em Câncer (com emoção) na casa 4 (no lar) dá uma frase: agir com emoção para proteger a família.' },
  'm12/l3': { art: majorAspectsRow, hook: 'O aspecto mostra como dois atores conversam: com harmonia (trígono, sextil), com atrito (quadratura) ou frente a frente (oposição).' },
  'm12/l4': { art: I.hostGuestArt, hook: 'O regente liga duas áreas da vida, como um corredor entre dois cômodos da casa.' },
  'm12/l5': { art: I.dignityArt, hook: 'A dignidade mostra se o ator está bem-disposto. A configuração mostra o grupo de atores que agem juntos.' },
  'm12/l6': { art: I.theaterArt, hook: 'Nenhuma peça se lê sozinha: um fator pode reforçar ou suavizar outro. Junte tudo antes de concluir.' },
};

// Aulas geradas a partir dos dados (signos, planetas, aspectos, configurações)
SIGNS.forEach((s, i) => { PICS[`m3/l${i + 2}`] = { art: () => I.signArt(s.id), hook: I.signHook(s.id) }; });
PLANETS.forEach((p, i) => { PICS[`m5/l${i + 2}`] = { art: () => I.planetArt(p.id), hook: I.planetHook(p.id) }; });
ASPECTS.forEach((a, i) => { PICS[`m8/l${i + 2}`] = { art: () => I.aspectArt(a.id, a.name), hook: I.aspectHook(a.id) }; });
const CFG = {
  'stellium': ['conjuncao', 'Stellium: vários planetas juntos no mesmo signo ou casa, como uma reunião de família na mesma sala. Aquele assunto ganha muito peso.'],
  'grande-trigono': ['trigono', 'Grande Trígono: três planetas formando um triângulo de harmonia, que traz facilidade e talento natural (às vezes até acomodação).'],
  't-quadrada': ['quadratura', 'T-Quadrada: dois planetas frente a frente e um terceiro no meio, apertado pelos dois. A tensão empurra para a ação.'],
  'grande-cruz': ['quadratura', 'Grande Cruz: quatro planetas em cruz, puxando em quatro direções. Muita força e muito esforço.'],
  'yod': ['quincuncio', 'Yod: dois planetas apontam como um "dedo" para um terceiro. Dá a sensação de missão, ou de um ajuste especial a fazer.'],
  'pipa': ['trigono', 'Pipa: um Grande Trígono com uma "rabiola" (a oposição) que dá direção ao talento.'],
  'retangulo-mistico': ['oposicao', 'Retângulo Místico: dois pares de planetas frente a frente, ligados por pontes e triângulos. A tensão vem bem amparada.'],
};
CONFIGS.forEach((c, i) => { const x = CFG[c.id]; if (x) PICS[`m10/l${i + 1}`] = { art: () => I.aspectArt(x[0], c.name.split(' (')[0]), hook: x[1] }; });

export const pictureFor = (mid, lid) => PICS[`${mid}/${lid}`];
