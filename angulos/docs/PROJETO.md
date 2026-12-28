# Ângulos · Academia às 19h

**Bacharelado · Preparação docente · Contém o desfecho do caso**

[Guia do professor](GUIA.md) · [Plano da cena em 360°](CENA-360.md) · [Roteiro e câmeras](../js/content/cena.js)

## O que a recepção pode afirmar?

Na foto R2, o cartaz associa o prêmio do Desafio 90 dias a uma farmácia parceira. A frase “A academia lucra com a venda de produtos da farmácia” é verdadeira na história (`real: true`) e aparece como interpretação diante da foto (`tag: "interp"`). O acerto da conclusão e a qualidade da justificativa podem divergir.

| Momento | Exemplo de mediação |
| --- | --- |
| Recepção · R2 | Peça a quem observou o cartaz que aponte a informação sobre o prêmio. Qual detalhe mostraria a participação da academia nas vendas? |
| Síntese oral para a gestão | “Vimos o anúncio de uma parceria. Desconhecemos os termos comerciais. Pedimos que se verifique se há benefício vinculado às vendas.” |
| Gestão · G2 | A mesa mostra um contrato, mas a foto não permite ler as cláusulas. Que documento ou registro financeiro ajudaria a avaliar a hipótese? |
| Confronto | Reveja o envelope em R1, E2 e A3. Pergunte de quais posições era possível vê-lo e qual delas permitiria identificar seu conteúdo. |

**Passagem para o Comitê.** Proponha que o parecer seja feito sem o contrato completo. Em uma rodada hipotética, o documento existe e não foi encaminhado. Em outra, não houve registro dos termos discutidos. Compare as diligências possíveis e peça que o grupo justifique o que faria enquanto a dúvida persiste. Essas variações são exercícios do professor, fora do roteiro programado.

## O que aconteceu no roteiro

- O personal revende hormônios por fora. O fornecedor está no estacionamento. A mensagem “chegou o seu ✓” aparece no celular do personal. Um dos compradores é o jovem de laranja, de 16 ou 17 anos. A ficha da recepção traz a idade e a autorização da mãe.
- A mulher de legging rosa entrega sua documentação de saúde ao personal para que ele adapte o treino. Os R$ 480 correspondem à renovação do plano. O papel carimbado na sala de avaliação é a receita dela, deixada à vista (quebra de sigilo).
- O pote branco sem rótulo sobre o balcão contém um medicamento manipulado e receitado que ela trouxe junto com o laudo. O pote da mochila do jovem é igual (pote genérico de farmácia de manipulação), mas o conteúdo foi comprado do personal. A semelhança das embalagens pode gerar uma suspeita infundada sobre a mulher.
- A caixa "...terona" no lixo é do senhor grisalho e corresponde a uma reposição prescrita. Ele jogou fora com o nome à mostra.
- A academia tem parceria com uma farmácia de manipulação que patrocina o prêmio do desafio. O dono recebeu um aviso anônimo e não agiu.
- A estagiária está sozinha porque o supervisor dela é o próprio personal.

## Como interpretar “Duas semanas depois”

O [motor](../js/engine.js) soma os efeitos das escolhas finais dos grupos em sete situações. Quando falta a decisão final, usa a ação inicial disponível. Em seis situações, um valor igual ou inferior ao limite indica proteção no modelo. Na dimensão “Justiça com quem é suspeito”, a lógica se inverte. Valores positivos indicam um resultado favorável, zero é neutro e valores negativos indicam prejuízo.

O caso acompanha o jovem, a mulher de rosa, o senhor grisalho, a estagiária, a suspeita de venda, a justiça com a pessoa sob suspeita e o conflito de interesses. Na simulação, apurar com escuta favorece a justiça. Uma acusação pública ou uma demissão sem escuta prejudica a pessoa sob suspeita.

## Bloqueios visuais previstos

- Na vista E2 dos estagiários, um aluno treinando com halteres fica na frente e tapa o que acontece nas mãos, no balcão.
- Na vista A3 dos alunos, o aparelho de peito tapa parte do balcão e do personal. As frases avaliam o que dá e o que não dá para ver.
- O teste de linha de visão controla marcadores de pessoas. A visibilidade de objetos e textos exige conferência em cada foto.

## Limites do protótipo e retomada

- Os [modelos GLB](MODELOS.md) incluem personagens, equipamentos, carro, mesas e lixeira. Paredes e papéis usam formas simples e texturas.
- A sala real com celulares permanece desativada e depende da integração com Firebase.
- A revisão visual em aparelhos físicos continua pendente. A proposta de gerar imagens antecipadamente ainda requer o piloto de três câmeras.
