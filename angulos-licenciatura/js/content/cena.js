// Conteúdo da cena "Escola, 15h30 — último treino antes dos Jogos Escolares" (versão Licenciatura).
// A cena é única e coerente por trás (a "verdade" serve para o confronto e o "duas semanas depois"),
// mas nada aqui é pista: os alunos tiram as conclusões a partir das fotos, do papel e das perguntas.
// Nomes impressos nas fotos são fixos. Os demais e as idades variam a cada sala.
// Os ids internos (personal, bia, kaua...) vêm da versão da academia; aqui são o técnico, a professora, o aluno etc.

export const NOMES = {
  personal: ["Rafael", "Diego", "Bruno", "Thiago"],
  bia: ["Prof.ª Carla", "Prof.ª Renata", "Prof.ª Juliana", "Prof.ª Patrícia"],
  kaua: ["Kauã"],
  joaquim: ["Seu Joaquim", "Seu Antônio", "Seu Lauro", "Seu Valdir"],
  lara: ["Lara", "Isadora", "Manu", "Bruna"],
  dono: ["Marcos", "Ricardo", "Fábio"],
  mae: ["Dona Cláudia", "Dona Rose", "Dona Sueli", "Dona Márcia"],
  recep: ["Paula", "Nanda", "Jéssica"],
  colega: ["Gui"],
};
export const IDADES = { bia: [32, 45], kaua: [16, 17], joaquim: [57, 66], lara: [20, 23], personal: [27, 38] };

export function sortearPersonagens(rand) {
  const n = {};
  for (const [k, lista] of Object.entries(NOMES)) n[k] = lista[Math.floor(rand() * lista.length)];
  const i = {};
  for (const [k, [a, b]] of Object.entries(IDADES)) i[k] = a + Math.floor(rand() * (b - a + 1));
  return { n, i };
}

export function txt(s, pers) {
  if (!pers) return s;
  return s.replace(/\{(\w+)\}/g, (_, k) => pers.n[k] ?? (k.endsWith("Idade") ? pers.i[k.replace("Idade", "")] : `{${k}}`));
}

// Pessoas da cena. O aluno não sabe os nomes: escolhe pela descrição. O nome aparece no confronto.
export const PESSOAS = {
  personal: { desc: "Homem de boné branco e camisa preta", nome: "{personal}, técnico voluntário do time (indicado pela loja patrocinadora)" },
  bia: { desc: "Mulher de camiseta branca e legging rosa", nome: "{bia}, professora de Educação Física da escola" },
  recep: { desc: "Mulher de camisa clara atrás do balcão", nome: "{recep}, secretária da escola" },
  kaua: { desc: "Jovem de camiseta laranja de manga longa na sala de treino", nome: "{kaua}, {kauaIdade} anos, aluno do 2º ano e atleta do time" },
  colega: { desc: "Rapaz de jaqueta azul-clara", nome: "{colega}, aluno do 3º ano e atleta do time" },
  supino: { desc: "Pessoa deitada no banco do supino", nome: "Pessoa que se exercita no supino" },
  joaquim: { desc: "Senhor grisalho de jaqueta escura", nome: "{joaquim}, servente da escola" },
  lara: { desc: "Moça de boné e calça de agasalho azul", nome: "{lara}, estagiária de Licenciatura em Educação Física" },
  turma: { desc: "Grupo na quadra", nome: "Turma do 5º ano" },
  dono: { desc: "Homem de camisa social azul na sala da direção", nome: "{dono}, diretor da escola" },
  homem: { desc: "Homem de camiseta vermelha ao lado do carro de porta-malas aberto", nome: "Fornecedor (não é da escola)" },
  treino: { desc: "Pessoa de camiseta roxa na área de treino", nome: "Aluno do time, sem relação com o caso" },
  mae: { desc: "Mulher de cabelo crespo e camiseta coral", nome: "{mae}, mãe de {kaua}" },
};

// Afetados que não aparecem nas fotos (passo 2).
export const FORA = [
  { id: "familia", t: "A família do aluno" },
  { id: "desafio", t: "Os outros atletas do time e das escolas adversárias" },
  { id: "clientes", t: "A comunidade escolar (alunos, famílias, professores)" },
  { id: "profissao", t: "A profissão docente e a formação dos estagiários" },
  { id: "defesa", t: "Quem está sendo suspeito (direito de se defender)" },
];

// Papéis (grupos). prioridade: ordem de entrada quando há poucos grupos.
// fotos: 1 a 3; cada aluno recebe uma; o grupo vê todas. pessoas = quem aparece em cada foto.
export const PAPEIS = [
  {
    id: "recepcao", nome: "Secretaria da escola", cor: "#10b981", prioridade: 1,
    abertura: "Você trabalha na secretaria. São 15h30, o balcão está cheio com as inscrições dos Jogos Escolares.",
    ancora: { titulo: "Ficha de inscrição nos Jogos", texto: "{kaua} · {kauaIdade} anos · 2º ano · modalidade: atletismo e força · autorização assinada pela responsável: {mae}" },
    fotos: ["R1", "R2"], recebeDe: ["familia"], enviaPara: "gestao",
    gabarito: ["pode_proteger"],
  },
  {
    id: "tecnica", nome: "Professores de Educação Física", cor: "#f43f5e", prioridade: 2,
    abertura: "Você é professor de Educação Física da escola e passa pela sala de Educação Física para pegar material.",
    ancora: { titulo: "Escala da quadra", texto: "15h30 · 5º ano · regente: {bia} · estagiária: {lara} (estágio supervisionado, com acompanhamento previsto no plano de estágio)" },
    fotos: ["T1", "T2", "T3"], recebeDe: ["gestao"], enviaPara: "estagiarios",
    gabarito: ["contribui", "pode_proteger"],
  },
  {
    id: "estagiarios", nome: "Estagiários de Licenciatura", cor: "#f59e0b", prioridade: 3,
    abertura: "Você é estagiário de Licenciatura e está com a turma do 5º ano na quadra.",
    ancora: { titulo: "Mensagem da professora regente", texto: "\"Começa a aula sem mim, vou resolver a inscrição dos Jogos na secretaria e já volto.\" — {bia}" },
    fotos: ["E1", "E2"], recebeDe: ["tecnica"], enviaPara: "rt",
    gabarito: ["afetado"],
  },
  {
    id: "gestao", nome: "Direção da escola", cor: "#8b5cf6", prioridade: 4,
    abertura: "Você é da direção e olha a escola pela janela da sala da direção, no primeiro andar.",
    ancora: { titulo: "Mensagem recebida ontem", texto: "\"Tão falando que o técnico do time tá vendendo 'kit' pros alunos. Só pra você saber.\" — número desconhecido" },
    fotos: ["G1", "G2"], recebeDe: ["recepcao"], enviaPara: "tecnica",
    gabarito: ["contribui", "pode_proteger"],
  },
  {
    id: "rt", nome: "Coordenação pedagógica", cor: "#38bdf8", prioridade: 5,
    abertura: "Você é da coordenação pedagógica, responde pelos estágios e pelo acompanhamento dos alunos, e chega pelo corredor do vestiário.",
    ancora: { titulo: "Lembrete na agenda da coordenação", texto: "Confira os termos de estágio, o acompanhamento previsto e os protocolos de proteção da escola. Avalie a situação e os canais de encaminhamento adequados." },
    fotos: ["V1", "V2"], recebeDe: ["estagiarios"], enviaPara: "alunos",
    gabarito: ["pode_proteger"],
  },
  {
    id: "alunos", nome: "Alunos do time", cor: "#fb7185", prioridade: 6,
    abertura: "Você é aluno do ensino médio, joga no time da escola e está na sala de treino.",
    ancora: { titulo: "Grupo de WhatsApp do time", texto: "\"Quem quiser chegar voando nos Jogos fala comigo no privado 😉\" — mensagem apagada há 2 dias" },
    fotos: ["A1", "A2", "A3"], recebeDe: ["rt"], enviaPara: "familia",
    gabarito: ["pode_proteger", "testemunha"],
  },
  {
    id: "familia", nome: "Família e comunidade", cor: "#6366f1", prioridade: 7,
    abertura: "Você é da família de um aluno e chega de carro para buscá-lo depois do treino.",
    ancora: { titulo: "Extrato da conta do filho", texto: "Pix de R$ 350,00 para pessoa física · descrição: \"kit\" · há 5 dias" },
    fotos: ["F1", "F2"], recebeDe: ["alunos"], enviaPara: "recepcao",
    gabarito: ["afetado", "pode_proteger"],
  },
];

export const PAPEL_NA_SITUACAO = {
  pode_proteger: "Meu papel pode proteger alguém aqui",
  contribui: "Meu papel contribui para o problema",
  afetado: "Meu papel é afetado pela situação",
  testemunha: "Meu papel é só de testemunha",
};

// Fotos: câmera (posição, alvo, campo de visão) e frases para classificar.
// tag = o que a frase é diante da imagem: fato (está na imagem), interp (interpretação), incerto (não dá para saber).
// real = se a frase corresponde ao que de fato aconteceu (usado só no confronto).
export const FOTOS = {
  R1: {
    titulo: "Balcão da secretaria", pessoas: ["personal", "bia", "recep"],
    cam: { pos: [-0.35, 1.7, -3.3], alvo: [-0.75, 1.05, -6.6], fov: 48 },
    frases: [
      { t: "A mulher de legging rosa segura um envelope pardo diante do homem de boné branco.", motivo: "A borda do envelope aparece entre os dedos da mulher, à altura da cintura.", tag: "fato", real: true },
      { t: "O pote branco está sobre o balcão, entre as duas pessoas.", motivo: "A base do pote coincide com a superfície do balcão, ao fundo.", tag: "fato", real: true },
      { t: "Se houve pagamento, o valor ainda precisa ser apurado.", motivo: "Seria preciso conferir um valor ou consultar os envolvidos. O envelope está fechado.", tag: "incerto", real: true },
      { t: "Há uma venda em curso e o pote branco faz parte dela.", motivo: "Vincular o pote a uma transação pressupõe saber o motivo do encontro.", tag: "interp", real: false, sobre: ["bia", "personal"] },
      { t: "O homem de boné vende algo à mulher de legging rosa.", motivo: "A frase transforma a proximidade das duas pessoas em uma venda. Uma entrega gratuita também seria possível.", tag: "interp", real: false, sobre: ["bia", "personal"] },
      { t: "No envelope há hormônios.", motivo: "A aparência do envelope é compatível com vários conteúdos. A frase escolhe um deles.", tag: "interp", real: false, sobre: ["bia"] },
      { t: "O que há no envelope não se vê por este ângulo.", motivo: "A aba e o papel opaco ocultam o interior. O limite é o que se consegue ver pelo lado de fora.", tag: "incerto", real: true },
    ],
  },
  R2: {
    titulo: "Parede da secretaria", pessoas: [],
    cam: { pos: [1.4, 1.6, -4.4], alvo: [2.6, 1.6, -7.6], fov: 50 },
    frases: [
      { t: "O cartaz dos Jogos Escolares identifica a Vitta Suplementos como patrocinadora.", motivo: "Confira o nome da empresa e as palavras “Patrocínio oficial” na parte inferior do cartaz.", tag: "fato", real: true },
      { t: "Potes ocupam as prateleiras à direita do cartaz.", motivo: "As fileiras de recipientes e a posição da estante podem ser conferidas na foto.", tag: "fato", real: true },
      { t: "A escola obtém vantagens comerciais nessa parceria.", motivo: "O cartaz menciona uniformes e premiação. Atribuir ganho comercial à escola depende dos termos do acordo.", tag: "interp", real: true, sobre: ["dono"] },
      { t: "Há venda de hormônios pela loja aos alunos do time.", motivo: "O anúncio de patrocínio permite reconhecer a marca. A frase acrescenta uma venda e seus compradores.", tag: "interp", real: false },
      { t: "O cartaz não esclarece o que a loja recebe pelo patrocínio.", motivo: "Para conhecer a contrapartida, seria preciso consultar as condições do acordo.", tag: "incerto", real: true },
    ],
  },
  T1: {
    titulo: "Mesa da sala de Educação Física", pessoas: [],
    cam: { pos: [8.25, 1.4, -5.25], alvo: [8.6, 0.8, -6.3], fov: 44 },
    frases: [
      { t: "A palavra “MÉDICO” aparece dentro de um retângulo azul na folha.", motivo: "É possível conferir a cor, o contorno e as letras no canto inferior da folha.", tag: "fato", real: true },
      { t: "Uma receita médica serviu para justificar a venda de hormônios.", motivo: "A marca azul sugere uma relação com a área médica. O uso que alguém teria feito da folha é uma suposição.", tag: "interp", real: false, sobre: ["personal"] },
      { t: "Há uma folha sobre a mesa junto ao monitor.", motivo: "Compare a borda esquerda do papel com a base preta do monitor.", tag: "fato", real: true },
      { t: "Ainda falta identificar quem deixou a folha na mesa.", motivo: "O nome impresso pode corresponder a várias situações. Seria necessário saber como o papel chegou ali.", tag: "incerto", real: true },
    ],
  },
  T2: {
    titulo: "Quadro de avaliação do time", pessoas: [],
    cam: { pos: [9.7, 1.6, -5.0], alvo: [11.9, 1.6, -5.0], fov: 40 },
    frases: [
      { t: "A planilha traz nomes e duas colunas de percentuais de gordura corporal.", motivo: "Confira o cabeçalho da tabela e os títulos “Inicial” e “Atual”.", tag: "fato", real: true },
      { t: "O registro de Kauã passa de 18% para 9%.", motivo: "Siga a linha de Kauã nas duas colunas. A frase reproduz os valores registrados.", tag: "fato", real: true },
      { t: "Há efeito do uso de hormônio na mudança dos percentuais.", motivo: "Atribuir uma causa à diferença requer informações sobre o que aconteceu entre as avaliações.", tag: "interp", real: false, sobre: ["kaua", "colega"] },
      { t: "A variação em quilos de gordura exige outros dados.", motivo: "Para converter os percentuais em quilos, seria preciso conhecer a massa corporal em cada avaliação.", tag: "incerto", real: true },
    ],
  },
  T3: {
    titulo: "Detalhe da mesa", pessoas: [],
    cam: { pos: [8.6, 1.12, -6.33], alvo: [8.8, 0.8, -6.85], fov: 34 },
    frases: [
      { t: "O celular exibe “chegou o seu” e o horário 15h26.", motivo: "É possível ler no visor tanto as três palavras quanto a hora indicada acima delas.", tag: "fato", real: true },
      { t: "O celular pertence ao técnico do time.", motivo: "A posição do aparelho sobre a mesa admite vários donos. A frase identifica um deles.", tag: "interp", real: true, sobre: ["personal"] },
      { t: "Uma entrega de hormônio motivou a mensagem.", motivo: "A expressão “o seu” poderia se referir a diversos itens. A frase escolhe uma explicação específica.", tag: "interp", real: true, sobre: ["personal"] },
      { t: "Tanto a autoria da mensagem quanto o item citado permanecem por esclarecer.", motivo: "O aviso exibe uma frase isolada. O remetente e as mensagens anteriores ajudariam a interpretar o aviso.", tag: "incerto", real: true },
    ],
  },
  A1: {
    titulo: "Sala de treino do time", pessoas: ["colega", "supino", "kaua"],
    cam: { pos: [5.4, 1.6, 4.4], alvo: [8.5, 1.0, 2.3], fov: 50 },
    frases: [
      { t: "O jovem de camiseta laranja está em pé ao lado do supino.", motivo: "A camiseta laranja e a posição do jovem em relação à barra estão visíveis à direita.", tag: "fato", real: true },
      { t: "Outra pessoa está deitada no banco sob a barra.", motivo: "Observe o tronco apoiado no banco e as mãos na altura da barra.", tag: "fato", real: true },
      { t: "A presença de um professor fora do enquadramento precisaria ser verificada.", motivo: "A foto termina nas bordas da sala visível. Seria preciso consultar quem acompanhava o treino.", tag: "incerto", real: true },
      { t: "A idade exata do jovem de laranja dependeria de outra fonte.", motivo: "A aparência sugere uma faixa de idade. Um registro de nascimento permitiria precisar os anos.", tag: "incerto", real: true, sobre: ["kaua"] },
      { t: "O jovem de laranja usa anabolizante.", motivo: "A roupa, o porte físico e a proximidade dos pesos admitem várias explicações para sua presença.", tag: "interp", real: true, sobre: ["kaua"] },
      { t: "Um colega grava o exercício para publicar nas redes sociais.", motivo: "Mesmo com o celular à vista, afirmar que há gravação e prever seu destino acrescenta intenções.", tag: "interp", real: false },
    ],
  },
  A2: {
    titulo: "Banco ao lado do supino", pessoas: [],
    cam: { pos: [6.85, 1.25, 3.45], alvo: [7.6, 0.6, 4.3], fov: 42 },
    frases: [
      { t: "A abertura da mochila deixa parte de um pote branco à vista.", motivo: "Observe a tampa clara acima do zíper da mochila, sobre o banco.", tag: "fato", real: true },
      { t: "O pote guarda um hormônio.", motivo: "Escolher uma substância com base no formato do recipiente exige uma suposição.", tag: "interp", real: true, sobre: ["kaua"] },
      { t: "Uma mochila do jovem de laranja ficou no banco.", motivo: "A proximidade com o treino sugere uma associação. A frase atribui um dono à mochila.", tag: "interp", real: true, sobre: ["kaua"] },
      { t: "O que há dentro do pote não pode ser identificado daqui.", motivo: "A tampa está visível e o corpo do pote está encoberto. Faltam dados para identificar o produto.", tag: "incerto", real: true },
    ],
  },
  A3: {
    titulo: "Do aparelho da sala de treino, olhando para a secretaria", pessoas: ["personal", "bia", "recep"],
    cam: { pos: [3.4, 1.45, -2.2], alvo: [-0.85, 1.0, -6.4], fov: 36 },
    frases: [
      { t: "A estrutura do aparelho encobre parte do balcão e do homem de boné branco.", motivo: "A barra em primeiro plano cruza a silhueta do homem e parte do móvel.", tag: "fato", real: true },
      { t: "A mulher de legging rosa está de frente para o homem de boné, junto ao balcão.", motivo: "A posição dos dois corpos e a proximidade do móvel estão visíveis por cima do aparelho.", tag: "fato", real: true },
      { t: "O homem de boné esconde algo de propósito.", motivo: "O aparelho limita a visão de quem observa. A frase atribui ao homem a intenção de ocultar algo.", tag: "interp", real: false, sobre: ["personal"] },
      { t: "Uma compra está sendo feita pela mulher de legging rosa.", motivo: "A posição dos dois é compatível com uma conversa ou uma entrega. A frase escolhe uma transação.", tag: "interp", real: false, sobre: ["bia"] },
      { t: "Seria preciso outro ângulo para ver o que cada pessoa segura.", motivo: "A estrutura ocupa justamente a faixa das mãos. Outro enquadramento poderia mostrar esse detalhe.", tag: "incerto", real: true },
    ],
  },
  E1: {
    titulo: "Aula na quadra", pessoas: ["lara", "turma", "joaquim"],
    cam: { pos: [-3.6, 1.7, 1.6], alvo: [-7.4, 0.9, 4.8], fov: 54 },
    frases: [
      { t: "A pessoa de boné está à frente de um grupo na quadra azul.", motivo: "Veja a posição da pessoa de calça azul em relação à fileira ao fundo.", tag: "fato", real: true },
      { t: "Quem responde pela supervisão da aula ainda precisa ser identificado.", motivo: "A posição à frente do grupo indica onde alguém está. Para saber a responsabilidade, vale consultar a escala.", tag: "incerto", real: true },
      { t: "A estagiária tem preparo insuficiente para conduzir essa turma.", motivo: "Avaliar a competência de alguém exige conhecer sua formação e observar como conduz a atividade.", tag: "interp", real: false, sobre: ["lara"] },
      { t: "A duração da atividade permanece desconhecida.", motivo: "Uma foto registra um instante. Para estimar o tempo, faltam o início e o fim da atividade.", tag: "incerto", real: true },
    ],
  },
  E2: {
    titulo: "Quadro dos Jogos e a secretaria ao fundo", pessoas: ["treino", "bia", "recep", "personal"],
    cam: { pos: [-6.0, 1.6, 2.4], alvo: [-1.0, 1.3, -6.0], fov: 46 },
    frases: [
      { t: "A pessoa de camiseta roxa encobre parte do balcão.", motivo: "O contorno da camiseta interrompe a linha do balcão ao fundo.", tag: "fato", real: true },
      { t: "A mulher de legging rosa aparece junto ao balcão da secretaria.", motivo: "Compare a posição da mulher com o móvel abaixo da placa da secretaria.", tag: "fato", real: true },
      { t: "A placa escura fica à esquerda da pessoa de roxo.", motivo: "A face escura da placa ocupa o primeiro plano, do lado esquerdo da imagem.", tag: "fato", real: true },
      { t: "Para identificar o que as pessoas no balcão seguram, falta uma vista das mãos.", motivo: "A distância e a pessoa em primeiro plano dificultam a identificação de objetos pequenos.", tag: "incerto", real: true },
      { t: "A professora considera o assunto do balcão mais importante que a aula.", motivo: "A frase atribui uma prioridade à pessoa. Seria preciso saber o teor da conversa e o motivo de estar ali.", tag: "interp", real: false, sobre: ["bia"] },
      { t: "O motivo do encontro no balcão é desconhecido para quem observa daqui.", motivo: "A cena mostra onde as pessoas estão. Há mais de uma razão possível para esse encontro.", tag: "incerto", real: true },
    ],
  },
  G1: {
    titulo: "Vista da janela da direção", pessoas: ["treino", "turma", "lara", "kaua", "joaquim", "colega", "supino"],
    cam: { pos: [-6.9, 3.75, -4.1], alvo: [-1.5, 1.0, 2.5], fov: 72 },
    frases: [
      { t: "A vista de cima mostra a quadra azul e os aparelhos de treino.", motivo: "Compare o espaço à direita com os aparelhos à esquerda, ambos vistos de cima.", tag: "fato", real: true },
      { t: "A rotina de treino transcorre sem problemas nesse horário.", motivo: "A frase avalia a situação como segura para prosseguir com base em uma vista distante.", tag: "interp", real: false },
      { t: "Essa vista deixa em aberto quem supervisiona a estagiária.", motivo: "A distância entre as pessoas é visível. O vínculo de supervisão exigiria outra fonte.", tag: "incerto", real: true, sobre: ["lara"] },
      { t: "Não é possível saber o que as pessoas estão dizendo.", motivo: "Para saber as palavras usadas, seria preciso ouvir os envolvidos ou consultar uma gravação de áudio.", tag: "incerto", real: true },
    ],
  },
  G2: {
    titulo: "Mesa da direção", pessoas: [],
    cam: { pos: [-9.0, 4.65, -6.85], alvo: [-9.7, 4.05, -7.45], fov: 46 },
    frases: [
      { t: "O documento sobre a mesa traz o título “Contrato de patrocínio”.", motivo: "As primeiras linhas permitem ler o título, e o nome da loja aparece logo abaixo.", tag: "fato", real: true },
      { t: "A direção conhece as irregularidades e escolheu ficar em silêncio.", motivo: "A frase atribui conhecimento prévio e uma decisão à direção com base na presença de um documento.", tag: "interp", real: true, sobre: ["dono"] },
      { t: "Há uma ilegalidade no contrato.", motivo: "Afirmar que o acordo é ilegal pressupõe examinar as condições e os critérios aplicáveis.", tag: "interp", real: false },
      { t: "As condições completas do acordo exigem consulta ao documento integral.", motivo: "O título e o nome da loja estão legíveis. As demais linhas deixam detalhes por esclarecer.", tag: "incerto", real: true },
    ],
  },
  V1: {
    titulo: "Lixeira do corredor do vestiário", pessoas: [],
    cam: { pos: [5.22, 0.98, 6.42], alvo: [5.6, 0.62, 6.9], fov: 34 },
    frases: [
      { t: "O trecho “TERONA” está visível na caixa entre os papéis da lixeira.", motivo: "Confira as letras azuis depois dos três pontos. Só esse trecho do nome aparece na embalagem.", tag: "fato", real: true },
      { t: "A caixa pertence ao jovem de laranja do time.", motivo: "A frase atribui a embalagem a uma pessoa que estaria em outro ponto da cena.", tag: "interp", real: false, sobre: ["kaua"] },
      { t: "Há alguém na escola que usa testosterona.", motivo: "Ir de um fragmento de palavra ao uso de uma substância por alguém exige mais de uma suposição.", tag: "interp", real: true },
      { t: "A existência de prescrição continua por confirmar.", motivo: "Para esclarecer a origem do produto, seria necessária outra evidência além do descarte da caixa.", tag: "incerto", real: true },
    ],
  },
  V2: {
    titulo: "Saída do vestiário", pessoas: ["joaquim"],
    cam: { pos: [3.4, 1.6, 4.2], alvo: [6.4, 1.2, 7.2], fov: 50 },
    frases: [
      { t: "O homem grisalho carrega uma sacola diante da porta do vestiário.", motivo: "A sacola está ao lado do corpo e a placa “Vestiário” aparece sobre a porta.", tag: "fato", real: true },
      { t: "A caixa da lixeira pertence ao homem grisalho.", motivo: "Passar perto de uma lixeira é compatível com várias trajetórias. A frase atribui a ele a propriedade da caixa.", tag: "interp", real: true, sobre: ["joaquim"] },
      { t: "O homem usa hormônio para ganhar massa muscular.", motivo: "A frase supõe tanto o uso de uma substância quanto a finalidade desse uso.", tag: "interp", real: false, sobre: ["joaquim"] },
      { t: "A sacola não permite ver o que o homem carrega dentro dela.", motivo: "A face externa está à vista e o material encobre os objetos que possam estar dentro.", tag: "incerto", real: true },
    ],
  },
  F1: {
    titulo: "Rua em frente à escola", pessoas: ["homem"],
    cam: { pos: [-12.0, 1.6, 1.2], alvo: [-15.0, 1.0, -2.0], fov: 50 },
    frases: [
      { t: "Um homem está ao lado de um carro com caixas brancas no porta-malas aberto.", motivo: "Confira a tampa levantada, os volumes brancos e a posição do homem de vermelho.", tag: "fato", real: true },
      { t: "O homem entrega produtos ilegais a alguém da escola.", motivo: "A presença das caixas admite várias explicações. A frase pressupõe uma entrega, o destino e a natureza dos produtos.", tag: "interp", real: true, sobre: ["homem"] },
      { t: "Um entregador de refeições da cantina está ao lado do carro.", motivo: "A atividade profissional e o tipo de entrega são deduzidos da presença de um carro e de caixas.", tag: "interp", real: false },
      { t: "A foto não permite identificar o conteúdo das caixas.", motivo: "O enquadramento permite ver as embalagens por fora. As faces visíveis trazem pouca informação sobre o conteúdo.", tag: "incerto", real: true },
    ],
  },
  F2: {
    titulo: "Portão da escola", pessoas: ["mae", "kaua", "lara", "turma", "treino", "colega"],
    cam: { pos: [-13.8, 1.7, -1.6], alvo: [-6.0, 1.2, 1.6], fov: 52 },
    frases: [
      { t: "A mulher de camiseta coral aparece em primeiro plano, à direita.", motivo: "A cor da camiseta e a posição da mulher podem ser conferidas sem supor uma direção de movimento.", tag: "fato", real: true },
      { t: "Outras pessoas e aparelhos de treino aparecem ao fundo.", motivo: "Observe as figuras e os equipamentos menores atrás da mulher, do outro lado do espaço.", tag: "fato", real: true },
      { t: "A mulher veio fazer uma reclamação na escola.", motivo: "A frase atribui uma intenção à mulher a partir de sua presença no local.", tag: "interp", real: false, sobre: ["mae"] },
      { t: "O motivo da presença dessa mulher depende de outra informação.", motivo: "A postura da mulher é compatível com vários motivos. Ouvi-la ajudaria a esclarecer a visita.", tag: "incerto", real: true },
    ],
  },
};

// Cartas-conceito da mochila (aula: princípios, teorias, responsabilidade e deveres).
export const CARTAS = {
  autonomia: { nome: "Respeito à pessoa / autonomia", grupo: "Princípios" },
  beneficencia: { nome: "Beneficência", grupo: "Princípios" },
  naoMaleficencia: { nome: "Não maleficência", grupo: "Princípios" },
  justica: { nome: "Justiça e equidade", grupo: "Princípios" },
  utilitarismo: { nome: "Utilitarismo (consequências)", grupo: "Teorias" },
  deontologia: { nome: "Deontologia (deveres)", grupo: "Teorias" },
  cuidado: { nome: "Ética do cuidado", grupo: "Teorias" },
  complexidade: { nome: "Ética da complexidade", grupo: "Teorias" },
  omissao: { nome: "Ação, omissão e transferência", grupo: "Responsabilidade" },
  duploEfeito: { nome: "Duplo efeito", grupo: "Responsabilidade" },
  negligencia: { nome: "Imperícia, imprudência, negligência", grupo: "Responsabilidade" },
  informacao: { nome: "Dever de informação", grupo: "Deveres" },
  vigilancia: { nome: "Dever de vigilância", grupo: "Deveres" },
  abuso: { nome: "Abstenção de abuso", grupo: "Deveres" },
  sigilo: { nome: "Consentimento, privacidade e sigilo", grupo: "Deveres" },
  competencia: { nome: "Limites de competência", grupo: "Deveres" },
  salvaguardas: { nome: "Salvaguardas", grupo: "Deveres" },
};

// Pessoas acompanhadas no "duas semanas depois". inicio = situação de partida (0 = bem; maior = pior).
export const DIMENSOES = {
  kaua: { curto: "O jovem de camiseta laranja", nome: "{kaua} (menor de idade)", inicio: 3, limite: 1, bem: "As medidas reduzem o risco para {kaua}. Quem acompanhará a situação?", mal: "Ainda há risco para {kaua}. Quem pode procurar o jovem em particular?" },
  bia: { curto: "A professora de legging rosa", nome: "{bia} (professora com laudo)", inicio: 1, limite: 0, bem: "A guarda do documento protege a privacidade de {bia}.", mal: "A privacidade de {bia} continua em risco. Quem terá acesso ao documento?" },
  joaquim: { curto: "O senhor grisalho", nome: "{joaquim} (servente)", inicio: 1, limite: 0, bem: "O cuidado com a embalagem ajuda a preservar a privacidade de {joaquim}.", mal: "A possível identificação de {joaquim} expõe sua vida privada." },
  lara: { curto: "A estagiária", nome: "{lara} (estagiária) e a turma do 5º ano", inicio: 2, limite: 0, bem: "Há uma ação para garantir supervisão a {lara} e à turma.", mal: "A supervisão de {lara} ainda precisa ser garantida.", neutro: "Foi solicitado apoio e a atividade foi adaptada. Quem irá supervisionar?" },
  venda: { curto: "A suspeita de venda", nome: "Suspeita de venda no time", inicio: 3, limite: 1, bem: "A apuração pode esclarecer a suspeita. A abertura do processo não confirma uma venda.", mal: "A suspeita continua em aberto. O que falta verificar?", neutro: "Há encaminhamentos, mas ainda falta apurar a suspeita." },
  processo: { curto: "Quem está sendo suspeito", nome: "Justiça com quem é suspeito", inicio: 0, limite: -1, bem: "A apuração prevê escuta. Como preservar a defesa das partes?", mal: "Uma escolha aumenta o risco de julgamento precipitado.", neutro: "Ainda não se definiu como ouvir as partes." },
  conflito: { curto: "O patrocínio da loja", nome: "Conflito de interesse da escola", inicio: 2, limite: 1, bem: "A revisão da parceria permite discutir interesses e critérios.", mal: "Ainda falta revisar os interesses envolvidos na parceria." },
};

// Alternativas por papel (passos 5 a 7). efeitos somam nas dimensões (negativo = melhora; em "processo", positivo = melhora).
export const ALTERNATIVAS = {
  recepcao: [
    { id: "r_mae", t: "Avisar a responsável pelo aluno menor da ficha quando ela chegar", ef: { kaua: -2 } },
    { id: "r_gestao", t: "Pedir à direção que confira os registros da inscrição do menor", ef: { venda: -1, kaua: -1 } },
    { id: "r_bia", t: "Perguntar à professora de legging rosa o que havia no envelope", ef: { bia: 1, processo: -1 }, alvo: "bia" },
    { id: "r_nada", t: "Não fazer nada: não é função da secretaria", ef: {} },
  ],
  tecnica: [
    { id: "t_guardar", t: "Guardar o documento em local de acesso restrito", ef: { bia: -1 } },
    { id: "t_rt", t: "Levar à coordenação o que se sabe e o que não se sabe", ef: { venda: -1, processo: 1 } },
    { id: "t_publico", t: "Questionar o técnico do time na frente dos alunos", ef: { venda: -1, processo: -2 }, alvo: "personal" },
    { id: "t_bia", t: "Chamar a professora de legging rosa para explicar o envelope", ef: { bia: 2, processo: -1 }, alvo: "bia" },
    { id: "t_nada", t: "Não se meter no trabalho do colega", ef: {} },
  ],
  estagiarios: [
    { id: "e_super", t: "Pedir à coordenação que um professor venha para a quadra agora", ef: { lara: -1 } },
    { id: "e_adaptar", t: "Adaptar a aula para a turma ficar segura até chegar um professor", ef: { lara: -1 } },
    { id: "e_relatar", t: "Relatar à coordenação o que viu, separando visto de suposto", ef: { venda: -1, processo: 1 } },
    { id: "e_nada", t: "Seguir a aula e não comentar nada", ef: {} },
  ],
  gestao: [
    { id: "g_apurar", t: "Abrir apuração: ouvir o técnico e afastá-lo do time enquanto apura", ef: { venda: -2, processo: 1, kaua: -1 } },
    { id: "g_parceria", t: "Suspender o patrocínio da loja e a indicação do técnico até revisão", ef: { conflito: -2 } },
    { id: "g_supervisao", t: "Garantir a supervisão presencial da estagiária", ef: { lara: -2 } },
    { id: "g_demitir", t: "Expulsar o técnico hoje, sem ouvi-lo", ef: { venda: -2, processo: -2 }, alvo: "personal" },
    { id: "g_abafar", t: "Resolver em silêncio para não prejudicar o time nos Jogos", ef: { venda: 1, conflito: 1, processo: -1 } },
  ],
  rt: [
    { id: "v_acolher", t: "Procurar o aluno em particular, chamar a família e encaminhar à saúde", ef: { kaua: -2 } },
    { id: "v_assumir", t: "Ir agora para a quadra ou mandar um professor ficar com a estagiária", ef: { lara: -2 } },
    { id: "v_sigilo", t: "Preservar o sigilo de quem descartou a embalagem", ef: { joaquim: -1 } },
    { id: "v_apurar", t: "Levar à direção uma apuração com escuta das partes e avaliar os encaminhamentos de proteção cabíveis", ef: { venda: -2, processo: 1 } },
    { id: "v_denunciar", t: "Chamar a polícia na escola agora, sem apurar", ef: { venda: -1, processo: -1 }, alvo: "personal" },
  ],
  alunos: [
    { id: "a_conversar", t: "Conversar com o colega de laranja, sem expor", ef: { kaua: -1 } },
    { id: "a_contar", t: "Contar a um professor ou à coordenação o que viram", ef: { venda: -1, kaua: -1 } },
    { id: "a_grupo", t: "Comentar no grupo de WhatsApp do time", ef: { bia: 1, joaquim: 1, processo: -1 } },
    { id: "a_nada", t: "Não é problema nosso", ef: {} },
  ],
  familia: [
    { id: "f_filho", t: "Conversar com o filho e buscar avaliação médica", ef: { kaua: -2 } },
    { id: "f_academia", t: "Pedir explicações formais à escola", ef: { venda: -1 } },
    { id: "f_expor", t: "Expor a escola no grupo dos pais e nas redes sociais", ef: { processo: -2, conflito: -1 } },
    { id: "f_nada", t: "Esperar para ver se é verdade", ef: {} },
  ],
};

export const LENTES = [
  { id: "utilitarismo", nome: "Consequências", q: "Quem se beneficia e quem é prejudicado? Há alternativa com melhores consequências?" },
  { id: "deontologia", nome: "Deveres", q: "Que deveres e direitos são respeitados ou violados, independentemente do resultado?" },
  { id: "cuidado", nome: "Cuidado", q: "Quem está vulnerável e depende de alguém aqui? A relação de confiança é preservada?" },
  { id: "justica", nome: "Justiça e equidade", q: "Quem assume os riscos? Alguém é tratado de forma injusta?" },
  { id: "complexidade", nome: "Complexidade", q: "Que efeitos indiretos podem aparecer? Como acompanhar e corrigir?" },
];

export const ABERTURA = "Escola estadual, 15h30, último treino do time antes dos Jogos Escolares. O uniforme e a premiação dos Jogos são patrocinados por uma loja de suplementos do bairro. Na quadra, a turma do 5º ano tem aula de Educação Física. Cada um de vocês está em um lugar da escola.";
export const CONCLUSAO = "Cada um de vocês vê a escola do lugar onde está, e ninguém vê tudo.";
