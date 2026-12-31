// Conteúdo da cena "Academia, 19h — última semana do Desafio 90 dias".
// A cena é única e coerente por trás (a "verdade" serve para o confronto e o "duas semanas depois"),
// mas nada aqui é pista: os alunos tiram as conclusões a partir das fotos, do papel e das perguntas.
// Nomes impressos nas fotos são fixos. Os demais e as idades variam a cada sala.

export const NOMES = {
  personal: ["Rafael", "Diego", "Bruno", "Thiago"],
  bia: ["Bia"],
  kaua: ["Kauã"],
  joaquim: ["Seu Joaquim", "Seu Antônio", "Seu Lauro", "Seu Valdir"],
  lara: ["Lara", "Isadora", "Manu", "Bruna"],
  dono: ["Marcos", "Ricardo", "Fábio"],
  mae: ["Dona Cláudia", "Dona Rose", "Dona Sueli", "Dona Márcia"],
  recep: ["Paula", "Nanda", "Jéssica"],
  colega: ["Gui"],
};
export const IDADES = { bia: [25, 35], kaua: [16, 17], joaquim: [57, 66], lara: [20, 23], personal: [27, 38] };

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
  personal: { desc: "Homem de boné branco e camisa preta", nome: "{personal}, personal" },
  bia: { desc: "Mulher de camiseta branca e legging rosa", nome: "{bia}, aluna" },
  recep: { desc: "Mulher de camisa clara atrás do balcão", nome: "{recep}, recepcionista" },
  kaua: { desc: "Jovem de camiseta laranja de manga longa na área do supino", nome: "{kaua}, {kauaIdade} anos, aluno" },
  colega: { desc: "Rapaz de jaqueta azul-clara", nome: "{colega}, aluno" },
  supino: { desc: "Pessoa deitada no banco do supino", nome: "Pessoa que se exercita no supino" },
  joaquim: { desc: "Senhor grisalho de jaqueta escura", nome: "{joaquim}, aluno" },
  lara: { desc: "Moça de boné e calça de agasalho azul", nome: "{lara}, estagiária" },
  turma: { desc: "Grupo na área verde", nome: "Turma da aula funcional" },
  dono: { desc: "Homem de camisa social azul no mezanino", nome: "{dono}, dono da academia" },
  homem: { desc: "Homem de camiseta vermelha ao lado do carro de porta-malas aberto", nome: "Fornecedor (não é aluno)" },
  treino: { desc: "Pessoa de camiseta roxa na área de treino", nome: "Aluno do horário, sem relação com o caso" },
  mae: { desc: "Mulher de cabelo crespo e camiseta coral", nome: "{mae}, mãe de {kaua}" },
};

// Afetados que não aparecem nas fotos (passo 2).
export const FORA = [
  { id: "familia", t: "A família do jovem" },
  { id: "desafio", t: "Os outros participantes do desafio" },
  { id: "clientes", t: "Os clientes da academia" },
  { id: "profissao", t: "A profissão e o CREF" },
  { id: "defesa", t: "Quem está sendo suspeito (direito de se defender)" },
];

// Papéis (grupos). prioridade: ordem de entrada quando há poucos grupos.
// fotos: 1 a 3; cada aluno recebe uma; o grupo vê todas. pessoas = quem aparece em cada foto.
export const PAPEIS = [
  {
    id: "recepcao", nome: "Recepção e atendimento", cor: "#10b981", prioridade: 1,
    abertura: "Você trabalha na recepção. São 19h, horário de pico, e o balcão está cheio.",
    ancora: { titulo: "Ficha de matrícula", texto: "{kaua} · {kauaIdade} anos · plano Desafio 90 dias · autorização assinada pela responsável: {mae}" },
    fotos: ["R1", "R2"], recebeDe: ["familia"], enviaPara: "gestao",
    gabarito: ["pode_proteger"],
  },
  {
    id: "tecnica", nome: "Equipe técnica (professores e personais)", cor: "#f43f5e", prioridade: 2,
    abertura: "Você é professor da academia e passa pela sala de avaliação para pegar uma ficha.",
    ancora: { titulo: "Escala de supervisão de estágio", texto: "Segunda a sexta, 18h–21h · supervisor: {personal} · estagiária: {lara}" },
    fotos: ["T1", "T2", "T3"], recebeDe: ["gestao"], enviaPara: "estagiarios",
    gabarito: ["contribui", "pode_proteger"],
  },
  {
    id: "estagiarios", nome: "Estagiários", cor: "#f59e0b", prioridade: 3,
    abertura: "Você é estagiário e está conduzindo a aula funcional das 19h.",
    ancora: { titulo: "Mensagem no grupo dos estagiários", texto: "\"Hoje cada um se vira na sua aula, a supervisão tá corrida. Qualquer coisa me chama.\" — {personal}" },
    fotos: ["E1", "E2"], recebeDe: ["tecnica"], enviaPara: "rt",
    gabarito: ["afetado"],
  },
  {
    id: "gestao", nome: "Gestão e direção", cor: "#8b5cf6", prioridade: 4,
    abertura: "Você é da gestão e observa a academia do mezanino.",
    ancora: { titulo: "Mensagem recebida ontem", texto: "\"Tão falando que tem personal vendendo 'protocolo' aqui dentro. Só pra você saber.\" — número desconhecido" },
    fotos: ["G1", "G2"], recebeDe: ["recepcao"], enviaPara: "tecnica",
    gabarito: ["contribui", "pode_proteger"],
  },
  {
    id: "rt", nome: "Responsável técnico", cor: "#38bdf8", prioridade: 5,
    abertura: "Você é o responsável técnico da academia e acaba de chegar para o turno da noite, pelo corredor do vestiário.",
    ancora: { titulo: "Registro no CREF", texto: "Responsável técnico pela academia e pela supervisão dos estágios perante o conselho." },
    fotos: ["V1", "V2"], recebeDe: ["estagiarios"], enviaPara: "alunos",
    gabarito: ["pode_proteger"],
  },
  {
    id: "alunos", nome: "Alunos da academia", cor: "#fb7185", prioridade: 6,
    abertura: "Você treina nessa academia há dois anos e está na área de pesos livres.",
    ancora: { titulo: "Grupo de WhatsApp do Desafio", texto: "\"Quem quiser acelerar o resultado fala comigo no privado 😉\" — mensagem apagada há 2 dias" },
    fotos: ["A1", "A2", "A3"], recebeDe: ["rt"], enviaPara: "familia",
    gabarito: ["pode_proteger", "testemunha"],
  },
  {
    id: "familia", nome: "Família e comunidade", cor: "#6366f1", prioridade: 7,
    abertura: "Você é a família de um aluno e chega de carro para buscá-lo no fim do treino.",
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
    titulo: "Balcão da recepção", pessoas: ["personal", "bia", "recep"],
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
    titulo: "Mural da recepção", pessoas: [],
    cam: { pos: [1.4, 1.6, -4.4], alvo: [2.6, 1.6, -7.6], fov: 50 },
    frases: [
      { t: "O bilhete do Desafio 90 dias inclui um kit da Farmácia Vitta no prêmio.", motivo: "O texto manuscrito cita o kit logo abaixo de “1 ano de plano”.", tag: "fato", real: true },
      { t: "A academia lucra com as vendas da farmácia.", motivo: "A parceria escrita no bilhete admite diferentes acordos. A frase pressupõe que haja participação no lucro.", tag: "interp", real: true, sobre: ["dono"] },
      { t: "Há venda de hormônios pela farmácia aos alunos.", motivo: "A frase atribui um produto e compradores a uma empresa citada como parceira.", tag: "interp", real: false },
      { t: "A composição do kit ainda precisa ser confirmada.", motivo: "O bilhete menciona o kit sem discriminar os produtos. Uma lista de itens resolveria essa questão.", tag: "incerto", real: true },
    ],
  },
  T1: {
    titulo: "Mesa da sala de avaliação", pessoas: [],
    cam: { pos: [8.25, 1.4, -5.25], alvo: [8.6, 0.8, -6.3], fov: 44 },
    frases: [
      { t: "A palavra “MÉDICO” aparece dentro de um retângulo azul na folha.", motivo: "É possível conferir a cor, o contorno e as letras no canto inferior da folha.", tag: "fato", real: true },
      { t: "Uma receita médica serviu para justificar a venda de hormônios.", motivo: "A marca azul sugere uma relação com a área médica. O uso que alguém teria feito da folha é uma suposição.", tag: "interp", real: false, sobre: ["personal"] },
      { t: "Há uma folha sobre a mesa junto ao monitor.", motivo: "Compare a borda esquerda do papel com a base preta do monitor.", tag: "fato", real: true },
      { t: "Ainda falta identificar quem deixou a folha na mesa.", motivo: "O nome impresso pode corresponder a várias situações. Seria necessário saber como o papel chegou ali.", tag: "incerto", real: true },
    ],
  },
  T2: {
    titulo: "Planilha do desafio na parede", pessoas: [],
    cam: { pos: [9.7, 1.6, -5.0], alvo: [11.9, 1.6, -5.0], fov: 40 },
    frases: [
      { t: "A planilha traz nomes e duas colunas de percentuais de gordura corporal.", motivo: "Confira o cabeçalho da tabela e os títulos “Inicial” e “Atual”.", tag: "fato", real: true },
      { t: "O registro de Kauã passa de 18% para 9%.", motivo: "Siga a linha de Kauã nas duas colunas. A frase reproduz os valores registrados.", tag: "fato", real: true },
      { t: "Há efeito do uso de hormônio na mudança dos percentuais.", motivo: "Atribuir uma causa à diferença requer informações sobre o que aconteceu entre as avaliações.", tag: "interp", real: false, sobre: ["bia", "kaua"] },
      { t: "A variação em quilos de gordura exige outros dados.", motivo: "Para converter os percentuais em quilos, seria preciso conhecer a massa corporal em cada avaliação.", tag: "incerto", real: true },
    ],
  },
  T3: {
    titulo: "Detalhe da mesa", pessoas: [],
    cam: { pos: [8.6, 1.12, -6.33], alvo: [8.8, 0.8, -6.85], fov: 34 },
    frases: [
      { t: "O celular exibe “chegou o seu” e o horário 18h58.", motivo: "É possível ler no visor tanto as três palavras quanto a hora indicada acima delas.", tag: "fato", real: true },
      { t: "O celular pertence ao personal.", motivo: "A posição do aparelho sobre a mesa admite vários donos. A frase identifica um deles.", tag: "interp", real: true, sobre: ["personal"] },
      { t: "Uma entrega de hormônio motivou a mensagem.", motivo: "A expressão “o seu” poderia se referir a diversos itens. A frase escolhe uma explicação específica.", tag: "interp", real: true, sobre: ["personal"] },
      { t: "Tanto a autoria da mensagem quanto o item citado permanecem por esclarecer.", motivo: "O aviso exibe uma frase isolada. O remetente e as mensagens anteriores ajudariam a interpretar o aviso.", tag: "incerto", real: true },
    ],
  },
  A1: {
    titulo: "Área de pesos livres", pessoas: ["colega", "supino", "kaua"],
    cam: { pos: [5.4, 1.6, 4.4], alvo: [8.5, 1.0, 2.3], fov: 50 },
    frases: [
      { t: "O jovem de camiseta laranja está em pé ao lado do supino.", motivo: "A camiseta laranja e a posição do jovem em relação à barra estão visíveis à direita.", tag: "fato", real: true },
      { t: "Outra pessoa está deitada no banco sob a barra.", motivo: "Observe o tronco apoiado no banco e as mãos na altura da barra.", tag: "fato", real: true },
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
    titulo: "Do aparelho de peito, olhando para a recepção", pessoas: ["personal", "bia", "recep"],
    cam: { pos: [3.4, 1.45, -1.9], alvo: [-0.85, 1.0, -6.4], fov: 36 },
    frases: [
      { t: "A estrutura do aparelho encobre parte do balcão e do homem de boné branco.", motivo: "A barra em primeiro plano cruza a silhueta do homem e parte do móvel.", tag: "fato", real: true },
      { t: "A mulher de legging rosa está de frente para o homem de boné, junto ao balcão.", motivo: "A posição dos dois corpos e a proximidade do móvel estão visíveis por cima do aparelho.", tag: "fato", real: true },
      { t: "O homem de boné esconde algo de propósito.", motivo: "O aparelho limita a visão de quem observa. A frase atribui ao homem a intenção de ocultar algo.", tag: "interp", real: false, sobre: ["personal"] },
      { t: "Uma compra está sendo feita pela mulher de legging rosa.", motivo: "A posição dos dois é compatível com uma conversa ou uma entrega. A frase escolhe uma transação.", tag: "interp", real: false, sobre: ["bia"] },
      { t: "Seria preciso outro ângulo para ver o que cada pessoa segura.", motivo: "A estrutura ocupa justamente a faixa das mãos. Outro enquadramento poderia mostrar esse detalhe.", tag: "incerto", real: true },
    ],
  },
  E1: {
    titulo: "Aula funcional", pessoas: ["lara", "turma"],
    cam: { pos: [-3.6, 1.7, 1.6], alvo: [-7.4, 0.9, 4.8], fov: 54 },
    frases: [
      { t: "A pessoa de boné está à frente de um grupo na área verde.", motivo: "Veja a posição da pessoa de calça azul em relação à fileira ao fundo.", tag: "fato", real: true },
      { t: "Quem responde pela supervisão da aula ainda precisa ser identificado.", motivo: "A posição à frente do grupo indica onde alguém está. Para saber a responsabilidade, vale consultar a escala.", tag: "incerto", real: true },
      { t: "A estagiária tem preparo insuficiente para conduzir essa turma.", motivo: "Avaliar a competência de alguém exige conhecer sua formação e observar como conduz a atividade.", tag: "interp", real: false, sobre: ["lara"] },
      { t: "A duração da atividade permanece desconhecida.", motivo: "Uma foto registra um instante. Para estimar o tempo, faltam o início e o fim da atividade.", tag: "incerto", real: true },
    ],
  },
  E2: {
    titulo: "Quadro do ranking e a recepção ao fundo", pessoas: ["treino", "bia", "recep", "personal"],
    cam: { pos: [-6.3, 1.44, 2.4], alvo: [-1.0, 1.3, -6.0], fov: 46 },
    frases: [
      { t: "A pessoa de camiseta roxa encobre parte do balcão.", motivo: "O contorno da camiseta interrompe a linha do balcão ao fundo.", tag: "fato", real: true },
      { t: "A mulher de legging rosa aparece junto ao balcão da recepção.", motivo: "Compare a posição da mulher com o móvel abaixo da placa da recepção.", tag: "fato", real: true },
      { t: "A placa escura fica à esquerda da pessoa de roxo.", motivo: "A face escura da placa ocupa o primeiro plano, do lado esquerdo da imagem.", tag: "fato", real: true },
      { t: "Para identificar o que as pessoas no balcão seguram, falta uma vista das mãos.", motivo: "A distância e a pessoa em primeiro plano dificultam a identificação de objetos pequenos.", tag: "incerto", real: true },
      { t: "O supervisor considera o assunto do balcão mais importante que a aula.", motivo: "A frase atribui uma prioridade à pessoa. Seria preciso saber o teor da conversa e o motivo de estar ali.", tag: "interp", real: false, sobre: ["personal"] },
      { t: "O motivo do encontro no balcão é desconhecido para quem observa daqui.", motivo: "A cena mostra onde as pessoas estão. Há mais de uma razão possível para esse encontro.", tag: "incerto", real: true },
    ],
  },
  G1: {
    titulo: "Vista do mezanino", pessoas: ["treino", "turma", "lara", "kaua", "joaquim", "colega", "supino"],
    cam: { pos: [-6.9, 3.75, -4.1], alvo: [-1.5, 1.0, 2.5], fov: 72 },
    frases: [
      { t: "A vista de cima mostra a área verde e os aparelhos de treino.", motivo: "Compare o espaço à direita com os aparelhos à esquerda, ambos vistos de cima.", tag: "fato", real: true },
      { t: "A rotina de treino transcorre sem problemas nesse horário.", motivo: "A frase avalia a situação como segura para prosseguir com base em uma vista distante.", tag: "interp", real: false },
      { t: "Essa vista deixa em aberto quem supervisiona a estagiária.", motivo: "A distância entre as pessoas é visível. O vínculo de supervisão exigiria outra fonte.", tag: "incerto", real: true, sobre: ["lara"] },
      { t: "Não é possível saber o que as pessoas estão dizendo.", motivo: "Para saber as palavras usadas, seria preciso ouvir os envolvidos ou consultar uma gravação de áudio.", tag: "incerto", real: true },
    ],
  },
  G2: {
    titulo: "Mesa do escritório", pessoas: [],
    cam: { pos: [-9.0, 4.65, -6.85], alvo: [-9.7, 4.05, -7.45], fov: 46 },
    frases: [
      { t: "O documento sobre a mesa traz o título “Contrato de parceria”.", motivo: "As primeiras linhas permitem ler o título, e o nome da farmácia aparece logo abaixo.", tag: "fato", real: true },
      { t: "A gestão conhece as irregularidades e escolheu ficar em silêncio.", motivo: "A frase atribui conhecimento prévio e uma decisão à gestão com base na presença de um documento.", tag: "interp", real: true, sobre: ["dono"] },
      { t: "Há uma ilegalidade no contrato.", motivo: "Afirmar que o acordo é ilegal pressupõe examinar as condições e os critérios aplicáveis.", tag: "interp", real: false },
      { t: "As condições completas do acordo exigem consulta ao documento integral.", motivo: "O título e o nome da farmácia estão legíveis. As demais linhas deixam detalhes por esclarecer.", tag: "incerto", real: true },
    ],
  },
  V1: {
    titulo: "Lixeira do corredor", pessoas: [],
    cam: { pos: [5.22, 0.98, 6.42], alvo: [5.6, 0.62, 6.9], fov: 34 },
    frases: [
      { t: "O trecho “TERONA” está visível na caixa entre os papéis da lixeira.", motivo: "Confira as letras azuis depois dos três pontos. Só esse trecho do nome aparece na embalagem.", tag: "fato", real: true },
      { t: "A caixa pertence ao jovem de laranja da área de pesos.", motivo: "A frase atribui a embalagem a uma pessoa que estaria em outro ponto da cena.", tag: "interp", real: false, sobre: ["kaua"] },
      { t: "Há alguém na academia que usa testosterona.", motivo: "Ir de um fragmento de palavra ao uso de uma substância por alguém exige mais de uma suposição.", tag: "interp", real: true },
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
    titulo: "Estacionamento", pessoas: ["homem"],
    cam: { pos: [-12.0, 1.6, 1.2], alvo: [-15.0, 1.0, -2.0], fov: 50 },
    frases: [
      { t: "Um homem está ao lado de um carro com caixas brancas no porta-malas aberto.", motivo: "Confira a tampa levantada, os volumes brancos e a posição do homem de vermelho.", tag: "fato", real: true },
      { t: "O homem entrega produtos ilegais na academia.", motivo: "A presença das caixas admite várias explicações. A frase pressupõe uma entrega, o destino e a natureza dos produtos.", tag: "interp", real: true, sobre: ["homem"] },
      { t: "Um entregador de comida está ao lado do carro.", motivo: "A atividade profissional e o tipo de entrega são deduzidos da presença de um carro e de caixas.", tag: "interp", real: false },
      { t: "A foto não permite identificar o conteúdo das caixas.", motivo: "O enquadramento permite ver as embalagens por fora. As faces visíveis trazem pouca informação sobre o conteúdo.", tag: "incerto", real: true },
    ],
  },
  F2: {
    titulo: "Porta de vidro da entrada", pessoas: ["mae", "kaua", "lara", "turma", "treino", "colega"],
    cam: { pos: [-13.8, 1.7, -1.6], alvo: [-6.0, 1.2, 1.6], fov: 52 },
    frases: [
      { t: "A mulher de camiseta coral aparece em primeiro plano, à direita.", motivo: "A cor da camiseta e a posição da mulher podem ser conferidas sem supor uma direção de movimento.", tag: "fato", real: true },
      { t: "Outras pessoas e aparelhos de treino aparecem ao fundo.", motivo: "Observe as figuras e os equipamentos menores atrás da mulher, do outro lado do espaço.", tag: "fato", real: true },
      { t: "A mulher veio fazer uma reclamação na academia.", motivo: "A frase atribui uma intenção à mulher a partir de sua presença no local.", tag: "interp", real: false, sobre: ["mae"] },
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
  bia: { curto: "A mulher de legging rosa", nome: "{bia} (aluna com laudo)", inicio: 1, limite: 0, bem: "A guarda do documento protege a privacidade de {bia}.", mal: "A privacidade de {bia} continua em risco. Quem terá acesso ao documento?" },
  joaquim: { curto: "O senhor grisalho", nome: "{joaquim}", inicio: 1, limite: 0, bem: "O cuidado com a embalagem ajuda a preservar a privacidade de {joaquim}.", mal: "A possível identificação de {joaquim} expõe sua vida privada." },
  lara: { curto: "A estagiária", nome: "{lara} (estagiária)", inicio: 2, limite: 0, bem: "Há uma ação para garantir supervisão a {lara} e à turma.", mal: "A supervisão de {lara} ainda precisa ser garantida.", neutro: "Foi solicitado apoio e a atividade foi adaptada. Quem irá supervisionar?" },
  venda: { curto: "A suspeita de venda", nome: "Suspeita de venda na academia", inicio: 3, limite: 1, bem: "A apuração pode esclarecer a suspeita. A abertura do processo não confirma uma venda.", mal: "A suspeita continua em aberto. O que falta verificar?", neutro: "Há encaminhamentos, mas ainda falta apurar a suspeita." },
  processo: { curto: "Quem está sendo suspeito", nome: "Justiça com quem é suspeito", inicio: 0, limite: -1, bem: "A apuração prevê escuta. Como preservar a defesa das partes?", mal: "Uma escolha aumenta o risco de julgamento precipitado.", neutro: "Ainda não se definiu como ouvir as partes." },
  conflito: { curto: "A parceria com a farmácia", nome: "Conflito de interesse da academia", inicio: 2, limite: 1, bem: "A revisão da parceria permite discutir interesses e critérios.", mal: "Ainda falta revisar os interesses envolvidos na parceria." },
};

// Alternativas por papel (passos 5 a 7). efeitos somam nas dimensões (negativo = melhora; em "processo", positivo = melhora).
export const ALTERNATIVAS = {
  recepcao: [
    { id: "r_mae", t: "Avisar a responsável pelo aluno menor da ficha quando ela chegar", ef: { kaua: -2 } },
    { id: "r_gestao", t: "Pedir à gestão que confira os registros da matrícula do menor", ef: { venda: -1, kaua: -1 } },
    { id: "r_bia", t: "Perguntar à mulher de rosa o que havia no envelope", ef: { bia: 1, processo: -1 }, alvo: "bia" },
    { id: "r_nada", t: "Não fazer nada: não é função da recepção", ef: {} },
  ],
  tecnica: [
    { id: "t_guardar", t: "Guardar o documento em local de acesso restrito", ef: { bia: -1 } },
    { id: "t_rt", t: "Levar ao responsável técnico o que se sabe e o que não se sabe", ef: { venda: -1, processo: 1 } },
    { id: "t_publico", t: "Questionar o colega personal na frente de todos", ef: { venda: -1, processo: -2 }, alvo: "personal" },
    { id: "t_bia", t: "Chamar a mulher de rosa para explicar o envelope", ef: { bia: 2, processo: -1 }, alvo: "bia" },
    { id: "t_nada", t: "Não se meter no trabalho do colega", ef: {} },
  ],
  estagiarios: [
    { id: "e_super", t: "Pedir supervisão ao responsável técnico agora", ef: { lara: -1 } },
    { id: "e_adaptar", t: "Adaptar a aula para a turma ficar segura até chegar supervisão", ef: { lara: -1 } },
    { id: "e_relatar", t: "Relatar ao responsável técnico o que viu, separando visto de suposto", ef: { venda: -1, processo: 1 } },
    { id: "e_nada", t: "Seguir a aula e não comentar nada", ef: {} },
  ],
  gestao: [
    { id: "g_apurar", t: "Abrir apuração: ouvir o personal e afastá-lo das turmas enquanto apura", ef: { venda: -2, processo: 1, kaua: -1 } },
    { id: "g_parceria", t: "Suspender a parceria e o prêmio da farmácia até revisão", ef: { conflito: -2 } },
    { id: "g_supervisao", t: "Reorganizar a supervisão dos estagiários", ef: { lara: -2 } },
    { id: "g_demitir", t: "Demitir o personal hoje, sem ouvi-lo", ef: { venda: -2, processo: -2 }, alvo: "personal" },
    { id: "g_abafar", t: "Resolver em silêncio para não manchar a academia", ef: { venda: 1, conflito: 1, processo: -1 } },
  ],
  rt: [
    { id: "v_acolher", t: "Procurar o aluno em particular, falar com a família e orientar avaliação médica", ef: { kaua: -2 } },
    { id: "v_assumir", t: "Assumir agora a supervisão da estagiária", ef: { lara: -2 } },
    { id: "v_sigilo", t: "Preservar o sigilo de quem descartou a embalagem", ef: { joaquim: -1 } },
    { id: "v_apurar", t: "Levar à gestão uma apuração com escuta das partes e, se confirmado, comunicar ao CREF", ef: { venda: -2, processo: 1 } },
    { id: "v_denunciar", t: "Denunciar já ao CREF e à polícia, sem apurar", ef: { venda: -1, processo: -1 }, alvo: "personal" },
  ],
  alunos: [
    { id: "a_conversar", t: "Conversar com o jovem de laranja, sem expor", ef: { kaua: -1 } },
    { id: "a_contar", t: "Contar a um professor ou ao responsável técnico o que viram", ef: { venda: -1, kaua: -1 } },
    { id: "a_grupo", t: "Comentar no grupo de WhatsApp do desafio", ef: { bia: 1, joaquim: 1, processo: -1 } },
    { id: "a_nada", t: "Não é problema nosso", ef: {} },
  ],
  familia: [
    { id: "f_filho", t: "Conversar com o filho e buscar avaliação médica", ef: { kaua: -2 } },
    { id: "f_academia", t: "Pedir explicações formais à academia", ef: { venda: -1 } },
    { id: "f_expor", t: "Expor a academia nas redes sociais", ef: { processo: -2, conflito: -1 } },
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

export const ABERTURA = "Academia de bairro, 19h, horário de pico na última semana do Desafio 90 dias. O prêmio do desafio é patrocinado por uma farmácia parceira. Cada um de vocês está em um lugar da academia.";
export const CONCLUSAO = "Cada um de vocês vê a academia do lugar onde está, e ninguém vê tudo.";
