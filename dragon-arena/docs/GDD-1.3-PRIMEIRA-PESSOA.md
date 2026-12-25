# Dragon Arena: o que muda do GDD 1.2 para a primeira pessoa

Documento de projeto. 25/12/2026. Decisão do autor: o jogo é de tiro em primeira pessoa, com o cenário usado como estratégia (parede, porta, móvel e canto de quarto para se esconder). As três missões, o placar e os personagens virtuais continuam os do GDD 1.2.

## Mudou

| Item | GDD 1.2 | Nesta versão |
|---|---|---|
| Câmera | Terceira pessoa, de cima e inclinada | Primeira pessoa, na altura dos olhos (1,55) |
| Botão 2 | Arrastar para mirar e soltar para disparar | Arrastar a metade direita para olhar; botão vermelho atira (dá para mirar arrastando em cima dele) |
| Ocultar coberturas | Telhado some para a câmera ver | Não se aplica: teto e telhado ficam no lugar |
| Mapa da equipe | Mostra o mapa de cima | Igual, agora separado em térreo e piso de cima |
| Cor do setor | A região toda assume a cor | Coluna de luz no centro do setor, grade de nove setores na tela e mapa |
| Fora da partida | Câmera mostra a base | Acompanha um aliado ativo, por trás |
| Equipes | Azul e Vermelha | Fogo, Gelo e Água; duas por confronto, alternando |

## Acrescentado

- Degrau: o personagem sobe sozinho desníveis de até 0,55 (alpendre, soleira, móvel baixo). Não há pulo.
- Ajuda de mira de até 4° ligada por padrão no toque (o GDD a permite em treino e sala personalizada). Pode ser desligada em Ajustes.
- O pulso é um projétil visível (34 unidades por segundo), não um acerto instantâneo. Alcance, dano, cargas e recarga são os do GDD.
- Depois da eliminação definitiva, a partida segue em 2× enquanto o jogador acompanha (como no GDD).

## Mantido sem mudança

Vida 100, deslocamento 4, esquiva de 2 unidades em 0,2 s com recarga de 4 s, 3 cargas, 25 de dano, alcance 8, intervalo de 0,4 s, uma carga a cada 1,5 s. Rescue, Zero e Domination com os tempos, interações, fatores e tabelas do GDD. Oito perfis e cinco níveis de personagens virtuais. Passo de simulação de 1/30 s.

## Ainda não feito

- Cooperativo, competitivo, sala por código e servidor de partida.
- Agência 0688, VestChip e Museu Mosaico (ver `ARENA-CASA-DA-COSTA.md` para o método).
- Votação, sorteio e rotação de cenário; Circuito Dragon.
- Rever um lance, progresso, emblemas e classificação.
- Distribuição de pistas do painel entre aliados no cooperativo.
- Aparência do personagem além da cor da equipe.

## Pontos para o autor decidir

1. Os emblemas são três equipes e o GDD fala em duas. Aqui: duas por partida, com rodízio Fogo × Gelo, Gelo × Água, Água × Fogo.
2. A ajuda de mira ligada no toque vale também para o ranking clássico, quando houver?
3. Em Rescue, a contenção acampar no portal de extração deve ser permitido? Os virtuais não fazem isso; uma pessoa pode fazer.
