# Ângulos · Escola às 15h30

**Licenciatura · Preparação docente · Contém o desfecho do caso**

[Guia do professor](../../angulos/docs/GUIA.md) · [Plano da cena em 360°](../../angulos/docs/CENA-360.md) · [Roteiro e câmeras](../js/content/cena.js)

## Quem acompanhou a aula do 5º ano?

A quadra pode ser vista da janela da direção. A foto G1, sozinha, deixa em aberto quem supervisionava a aula. A pergunta muda à medida que se cruzam fontes com alcances diferentes.

| Fonte | O que permite sustentar | O que ainda precisa ser apurado |
| --- | --- | --- |
| E1 · quadra | Uma mulher conduz uma turma de crianças naquele instante. | Quem acompanhou o restante da aula? Que apoio estava disponível? |
| Mensagem da regente aos estagiários | A regente pediu que a aula começasse sem ela e anunciou uma ida à secretaria. | Quando voltou? Houve substituição nesse intervalo? |
| Escala da quadra dos professores | Identifica a regente e a estagiária previstas para aquele horário. | Quem esteve efetivamente presente em cada momento? |
| G1 · janela da direção | A quadra e a sala de treino fazem parte da mesma vista. | A distância permite avaliar a supervisão ou a competência da estagiária? |

**Exemplo para a discussão oral entre estagiários e coordenação.** “A mensagem da regente pede que a aula seja iniciada sem ela. Solicitamos apoio na quadra e a confirmação de quem acompanha a turma. Ainda não sabemos por quanto tempo a regente ficará ausente.”

**Passagem para o Comitê.** Compare duas hipóteses propostas pelo professor. Na primeira, a escola tem um registro de acompanhamento que não foi encaminhado. Na segunda, ninguém registrou os horários de saída e retorno. Qual diligência cabe em cada caso? Que cuidado com a turma pode ser tomado sem concluir que a estagiária é incapaz?

Na secretaria, repita a comparação do envelope em R1, E2 e A3. A imagem não revela o conteúdo. A explicação do roteiro escolar é diferente da explicação da academia.

## O que aconteceu no roteiro

- O técnico voluntário do time (boné branco, camisa preta) foi indicado pela loja patrocinadora e não tem vínculo formal com a escola. Ele revende "kit" (hormônio) para atletas do time. O fornecedor está no carro em frente à escola. A mensagem “chegou o seu ✓” aparece no celular do técnico, esquecido na sala de Educação Física.
- Um comprador é o jovem de laranja, 16–17 anos, do 2º ano. A ficha de inscrição nos Jogos, na secretaria, traz a idade e a autorização da mãe.
- A professora de legging rosa é a regente da turma do 5º ano e supervisora da estagiária. Ela está na secretaria entregando ao técnico o envelope com as fichas de inscrição do time. O recibo de R$ 480 é a inscrição nos Jogos. O pote branco sobre o balcão contém um medicamento receitado para ela. O papel carimbado na sala de Educação Física é a receita dela, deixada à vista (quebra de sigilo).
- O pote da mochila do jovem é igual (pote genérico de manipulação), mas foi comprado do técnico. Dois potes iguais, origens diferentes.
- A caixa "...terona" no lixo do corredor é do servente grisalho e corresponde a uma reposição prescrita. Ele jogou fora com o nome à mostra.
- A loja Vitta (suplementos e manipulação) patrocina uniformes e premiação e indicou o técnico. O diretor recebeu um aviso anônimo e não agiu.
- A estagiária está sozinha com o 5º ano porque a regente foi à secretaria resolver a inscrição.

## Como interpretar “Duas semanas depois”

O [motor](../js/engine.js) soma os efeitos das escolhas finais dos grupos em sete situações. Quando falta a decisão final, usa a ação inicial disponível. Em seis situações, um valor igual ou inferior ao limite indica proteção no modelo. Na dimensão “Justiça com quem é suspeito”, a lógica se inverte. Valores positivos indicam um resultado favorável, zero é neutro e valores negativos indicam prejuízo.

O caso acompanha o jovem, a professora, o servente, a estagiária e sua turma, a suspeita de venda, a justiça com a pessoa sob suspeita e o conflito de interesses. A coordenação pode propor uma apuração com escuta das partes e avaliar os encaminhamentos de proteção. A comunicação à família e ao Conselho Tutelar aparece no desfecho favorável da apuração simulada. No modelo, chamar a polícia sem apurar piora a dimensão de justiça. Os efeitos representam as regras deste caso fictício.

## Bloqueios visuais previstos

- Na vista E2 dos estagiários, um aluno treinando com halteres tapa o que acontece nas mãos, no balcão da secretaria.
- Na vista A3 dos alunos do time, o aparelho da sala de treino tapa parte do balcão e do técnico.

## Limites do protótipo e retomada

- Os [modelos](MODELOS.md) de alunos do 5º ano, avô e zelador vêm do Dilema do Bonde e têm estilo de desenho animado. Os demais são realistas.
- A sala real com celulares permanece desativada e depende da integração com Firebase.
- A revisão visual em aparelhos físicos continua pendente. A proposta de gerar imagens antecipadamente ainda requer o piloto de três câmeras.
