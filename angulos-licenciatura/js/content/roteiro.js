// Viagem pelo roteiro de deliberação ética (revisão individual). Cada parada é um passo do roteiro,
// com as cartas-conceito ligadas a ele. O aluno leva só 3 cartas na mochila.
export const PARADAS = [
  {
    id: "p1", titulo: "1. Fatos conhecidos e incertezas", cartas: ["complexidade"],
    texto: "Antes de julgar, separe o que se sabe do que se supõe. Descrever é dizer o que está presente; interpretar é atribuir sentido. Reconhecer a incerteza não paralisa a decisão: muda o cuidado com que se decide.",
    pergunta: { q: "Uma foto mostra um atleta sentado ao lado de uma mala. A frase “ele desistiu da viagem” é um exemplo de quê?", op: ["Uma interpretação da intenção dele", "Uma descrição do que o atleta faz na foto", "Uma dúvida sobre o rumo da viagem"], certa: 0, fb: "Sentar-se perto da mala é observável. Desistir é uma interpretação." },
  },
  {
    id: "p2", titulo: "2. Envolvidos e afetados", cartas: ["utilitarismo"],
    texto: "Quem está na cena não é todo mundo que a decisão atinge. Pense em quem não aparece: famílias, outros alunos, a escola, a profissão docente e quem está sendo suspeito.",
    pergunta: { q: "Uma mudança de horário afeta o último treino do dia. Qual opção considera também os efeitos indiretos?", op: ["A turma e os profissionais que definem a escala", "A equipe que decide e a que executa a mudança", "A turma, a equipe e as famílias que dependem do horário"], certa: 2, fb: "Uma decisão também pode atingir quem não estava presente." },
  },
  {
    id: "p3", titulo: "3. Vulnerabilidades e relações de poder", cartas: ["cuidado", "justica"],
    texto: "Vulnerável é quem tem menos condições de se proteger: por idade, dependência, informação, posição ou necessidade. Poder é quem decide, avalia, contrata ou supervisiona. A ética do cuidado olha para quem depende de alguém.",
    pergunta: { q: "Quem depende de uma avaliação pode ter dificuldade para relatar um problema. O que examinar primeiro?", op: ["A experiência de quem prepara a avaliação da equipe", "O efeito da avaliação sobre a liberdade de falar", "Os canais de contato divulgados pela coordenação do curso"], certa: 1, fb: "Uma relação de dependência pode limitar a liberdade para relatar um risco." },
  },
  {
    id: "p4", titulo: "4. Direitos, deveres e salvaguardas", cartas: ["deontologia", "informacao", "vigilancia", "sigilo", "competencia", "abuso", "salvaguardas"],
    texto: "Os deveres fundamentais do profissional: informação, atualização, vigilância, abstenção de abuso, consentimento e sigilo, limites de competência e salvaguardas. Salvaguardas não são preferências: são limites mínimos de dignidade, segurança e direitos.",
    pergunta: { q: "Uma lista com dados pessoais foi compartilhada em um grupo aberto. Qual medida reduz a exposição dessas pessoas?", op: ["Restringir o acesso a quem precisa dos dados", "Verificar se os dados ainda estão corretos", "Conferir se a lista chegou a todos do grupo"], certa: 0, fb: "Mesmo dados corretos podem expor pessoas quando circulam sem necessidade." },
  },
  {
    id: "p5", titulo: "5. Alternativas, inclusive não agir ou encaminhar", cartas: ["omissao"],
    texto: "Toda situação tem mais de uma saída. Não agir também é uma escolha, e a omissão gera responsabilidade quando há dever de cuidado. Encaminhar pode ser responsável ou pode ser fuga da decisão.",
    pergunta: { q: "Que conjunto de informações ajuda a avaliar uma possível omissão?", op: ["O desfecho, o local e os relatos das testemunhas", "A intenção declarada, a opinião da equipe e o resultado final", "O dever de cuidado, o risco perceptível e as opções de ação"], certa: 2, fb: "Considere o que a pessoa podia reconhecer e fazer naquele momento." },
  },
  {
    id: "p6", titulo: "6. Consequências de cada alternativa", cartas: ["beneficencia", "naoMaleficencia", "duploEfeito", "negligencia"],
    texto: "Analise cada alternativa: quem ganha, quem perde, com que intensidade e duração. Uma ação pode ter efeito bom e ruim ao mesmo tempo (duplo efeito): conta a intenção, o meio e a proporcionalidade.",
    pergunta: { q: "Duas alternativas prometem proteger a turma. Como comparar os efeitos?", op: ["Comparar a rapidez dos benefícios previstos", "Pesar benefícios e danos para cada pessoa", "Comparar só os efeitos iniciais sobre a turma"], certa: 1, fb: "Importam a intensidade e a duração dos efeitos para quem será atingido." },
  },
  {
    id: "p7", titulo: "7. Escolha e acompanhe", cartas: ["autonomia"],
    texto: "Escolha a alternativa mais justificável e acompanhe os resultados. Deliberar não é achar resposta automática: é justificar uma decisão responsável e estar pronto para corrigi-la.",
    pergunta: { q: "A equipe escolheu uma medida provisória. Que providência permitirá rever a medida à luz dos resultados?", op: ["Registrar a medida e agendar uma nova reunião", "Explicar à turma os critérios usados para decidir", "Definir quem acompanha, quando e o que observar"], certa: 2, fb: "Um plano de acompanhamento permite corrigir a decisão com novas informações." },
  },
];
