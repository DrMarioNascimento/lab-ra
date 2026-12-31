// Viagem pelo roteiro de deliberação ética (revisão individual). Cada parada é um passo do roteiro,
// com as cartas-conceito ligadas a ele. O aluno leva só 3 cartas na mochila.
export const PARADAS = [
  {
    id: "p1", titulo: "1. Fatos conhecidos e incertezas", cartas: ["complexidade"],
    texto: "Antes de julgar, separe o que se sabe do que se supõe. Descrever é dizer o que está presente; interpretar é atribuir sentido. Reconhecer a incerteza não paralisa a decisão: muda o cuidado com que se decide.",
    pergunta: { q: "Uma foto mostra um atleta sentado ao lado de uma mala. A frase “ele desistiu da viagem” é um exemplo de quê?", op: ["Interpretação da conduta", "Fato comprovado pelo registro", "Reconhecimento de uma incerteza"], certa: 0, fb: "Sentar-se perto da mala é observável. Desistir é uma interpretação." },
  },
  {
    id: "p2", titulo: "2. Envolvidos e afetados", cartas: ["utilitarismo"],
    texto: "Quem está na cena não é todo mundo que a decisão atinge. Pense em quem não aparece: famílias, outros alunos, a escola, a profissão docente e quem está sendo suspeito.",
    pergunta: { q: "Uma mudança de horário afeta o último treino do dia. Quem deve entrar na análise?", op: ["Os integrantes que propuseram e aprovaram a mudança", "A turma do último treino e a equipe responsável", "A turma, a equipe e quem depende desse horário"], certa: 2, fb: "Uma decisão também pode atingir quem não estava presente." },
  },
  {
    id: "p3", titulo: "3. Vulnerabilidades e relações de poder", cartas: ["cuidado", "justica"],
    texto: "Vulnerável é quem tem menos condições de se proteger: por idade, dependência, informação, posição ou necessidade. Poder é quem decide, avalia, contrata ou supervisiona. A ética do cuidado olha para quem depende de alguém.",
    pergunta: { q: "Quem depende de uma avaliação pode ter dificuldade para relatar um problema. O que examinar primeiro?", op: ["A experiência de quem prepara a avaliação da equipe", "O efeito da avaliação sobre a liberdade de falar", "A frequência das reuniões de planejamento do grupo"], certa: 1, fb: "Uma relação de dependência pode limitar a liberdade para relatar um risco." },
  },
  {
    id: "p4", titulo: "4. Direitos, deveres e salvaguardas", cartas: ["deontologia", "informacao", "vigilancia", "sigilo", "competencia", "abuso", "salvaguardas"],
    texto: "Os deveres fundamentais do profissional: informação, atualização, vigilância, abstenção de abuso, consentimento e sigilo, limites de competência e salvaguardas. Salvaguardas não são preferências: são limites mínimos de dignidade, segurança e direitos.",
    pergunta: { q: "Uma lista com dados pessoais foi compartilhada em um grupo aberto. Que cuidado está em jogo?", op: ["Limitar o acesso a quem precisa desses dados", "Atualizar o cadastro antes do próximo encontro", "Conferir se a equipe recebeu a lista completa"], certa: 0, fb: "Mesmo dados corretos podem expor pessoas quando circulam sem necessidade." },
  },
  {
    id: "p5", titulo: "5. Alternativas, inclusive não agir ou encaminhar", cartas: ["omissao"],
    texto: "Toda situação tem mais de uma saída. Não agir também é uma escolha, e a omissão gera responsabilidade quando há dever de cuidado. Encaminhar pode ser responsável ou pode ser fuga da decisão.",
    pergunta: { q: "Que conjunto de informações ajuda a avaliar uma possível omissão?", op: ["A gravidade do desfecho, o local e o número de testemunhas", "A intenção declarada, a opinião da equipe e o resultado final", "O dever de cuidado, a percepção do risco e as opções de ação"], certa: 2, fb: "Considere o que a pessoa podia reconhecer e fazer naquele momento." },
  },
  {
    id: "p6", titulo: "6. Consequências de cada alternativa", cartas: ["beneficencia", "naoMaleficencia", "duploEfeito", "negligencia"],
    texto: "Analise cada alternativa: quem ganha, quem perde, com que intensidade e duração. Uma ação pode ter efeito bom e ruim ao mesmo tempo (duplo efeito): conta a intenção, o meio e a proporcionalidade.",
    pergunta: { q: "Duas alternativas prometem proteger a turma. Como comparar os efeitos?", op: ["Priorizar a que produz o efeito positivo mais rápido", "Pesar benefícios e danos para cada pessoa envolvida", "Escolher a mais aceita pela equipe em casos semelhantes"], certa: 1, fb: "Importam a intensidade e a duração dos efeitos para quem será atingido." },
  },
  {
    id: "p7", titulo: "7. Escolha e acompanhe", cartas: ["autonomia"],
    texto: "Escolha a alternativa mais justificável e acompanhe os resultados. Deliberar não é achar resposta automática: é justificar uma decisão responsável e estar pronto para corrigi-la.",
    pergunta: { q: "A equipe escolheu uma medida provisória. Como concluir o plano?", op: ["Registrar a escolha e aguardar o próximo encontro", "Informar o grupo sobre o que motivou a opção escolhida", "Definir quem acompanha, quando e o que observar"], certa: 2, fb: "Um plano de acompanhamento permite corrigir a decisão com novas informações." },
  },
];
