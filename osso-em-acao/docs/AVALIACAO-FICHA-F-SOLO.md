# Osso em ação: ficha F, jogos solo (EGameFlow + GUESS-18, sem a parte social)

Documento de projeto, não vai para o jogador. Data: 24/12/2026. Régua: guia "Réguas, fichas e escalas de avaliação", versão 1.1, ficha F. Corte: **acima de 9/10 em cada dimensão aplicável**.

**Resultado: passou no ciclo simulado.** Quem avaliou também criou o jogo. Não houve pessoas jogando nem teste em iPhone físico.

## Alvos usados

Os alvos de dificuldade foram fechados depois da primeira leitura da simulação, e não antes, como pede o guia. Os demais vieram da ficha.

- Iniciante conclui a fase 1 em pelo menos 70% das corridas.
- Cada fase é mais difícil que a anterior para a mesma pessoa, e nenhuma corta mais da metade de quem concluía.
- O mediano passa por aperto em pelo menos 10% das corridas da fase final.
- Mensagem na tela: 15 letras por segundo; no máximo duas ao mesmo tempo.

## Notas

| Dimensão | Diagnóstico | Depois | Evidência e correção |
|---|---:|---:|---|
| F1. Concentração | 9,6 | 10 | Três ou mais mensagens juntas: de 19,4% do tempo para 0% |
| F2. Clareza da meta | 8,0 | 10 | A capa não dizia a meta; agora diz "aguentar 1 minuto" |
| F3. Retorno | 8,0 | 10 | 12 mensagens sumiam antes de dar tempo de ler; agora nenhuma |
| F4. Desafio | 6,0 | 10 | Iniciante: de 60/44/10% para 86/62/36%. Mediano em aperto na fase 3: 14% |
| F5. Autonomia | 6,0 | 10 | Não havia pausa; agora há botão e pausa automática ao sair da tela |
| F6. Imersão (condições) | 10 | 10 | Dez sessões, dez sequências diferentes |
| F7. Ganho de conhecimento | 10 | 10 | Fase 3: não saber a ordem 0%; atalho pela cor 0% |
| F8. Facilidade de jogar | 9,2 | 10 | Link com 42 px e letra de 11,5 px corrigidos |
| F9. Diversão (condições) | 10 | 10 | Nenhuma espera sem ação; primeira jogada em cerca de 1 segundo |
| F10. Gratificação (condições) | 8,0 | 10 | O fechamento agora mostra quando a pessoa errou menos que antes |
| F11. Som | 10* | 10* | *Quatro de cinco verificações. O conforto do som está pendente: não foi ouvido |
| F12. Visual | 9,5 | 9,5 | O corredor ainda divide a atenção com o osso |

Narrativa e liberdade criativa: não aplicáveis.

## Bateria

- Interface: dez sessões por bateria, com 390 e 320 px, nas três fases; duas baterias depois da correção.
- Motor: 800 corridas por perfil e por fase, com a mesma pessoa simulada nas três fases.
- Confirmação com outros perfis (conclusão nas fases 1/2/3): lento 91/69/40%; apressado 90/66/28%; cauteloso 100/99/91%.
- Exceção registrada: o guia pede dez sessões de interface por perfil e por fase. Aqui a interface teve dez por bateria, divididas entre as fases; os perfis foram cobertos no motor.

## Jogador simulado (tudo suposição, ainda sem partida real)

| Perfil | Tempo por peça | Acerto | Sabe na fase 3 |
|---|---|---|---|
| Iniciante | 2,1 s | 68% | 3 de 5 peças |
| Mediano | 1,6 s | 86% | 4 de 5 |
| Experiente | 1,15 s | 97% | 5 de 5 |

Na fase 2 o tempo sobe 15% e o acerto cai 4 pontos; na fase 3 o tempo sobe 35%.

## Pendente até haver pessoas jogando

Diversão, imersão e gratificação sentidas; conforto do som; iPhone físico; ajuste do jogador simulado com partidas reais.

## Ciclo com o guia 1.2 (27/12/2026)

Guia em `docs/ESCALAS_v1.2.md` (raiz do LAB-RA). O roteiro de simulação de 24/12 não estava no repositório; foi refeito e agora fica em `fonte/escala.mjs` (lê as regras de dentro do `index.html`). Por isso os números abaixo não são comparáveis um a um com os de 24/12. Quem avaliou também fez a mudança. Não houve pessoas jogando nem iPhone físico.

| Campo | Registro |
|---|---|
| Ficha, eixo, fase | F, F4 (desafio), fase 3 |
| Nota obtida e corte | F4 9,0 no diagnóstico com a bateria refeita; corte acima de 9 (9,0 não passa) |
| Fonte da evidência | Motor, 800 corridas por perfil e fase, duas sementes; página aberta em 390×844 e 320×568 |
| **O que joga a nota para cima?** | Quem não sabe a ordem não passa a fase 3 (0–1%), mesmo jogando no ritmo do mediano. Tocar sempre no trecho da esquerda ou repetir o último trecho dá 0% nas três fases |
| Exemplo a reaproveitar | Na fase 3 o aviso do erro diz o que faltava no trecho ("Falta o osteócito na matriz"): quem lê aprende durante a corrida |
| **O que joga a nota para baixo?** | Só 48 a 50% dos iniciantes que passavam a fase 2 passavam a 3, em cima do alvo de 50% |
| Correção prioritária | Na fase 3, o erro pesa um pouco mais (3,4 para 3,8) e o salto um pouco menos (0,75 para 0,69): conta mais saber do que ser rápido |
| Reteste | Mesmos perfis, duas sementes, e lento, apressado e cauteloso |
| Resultado após o ajuste | Iniciante 90–93/68–72/54–56% (entre quem passou a anterior: 71–74% e 58–60%); mediano 100/99/92–93%, em aperto na fase 3 em 28–30%; experiente 100/100/100%. Não sabe a ordem: 0–1% na fase 3. Lento, apressado e cauteloso cumprem os alvos. **F4 10 e F7 10** |

Medidos para informação, sem alvo: quem sabe só as duas primeiras situações e joga no ritmo do mediano passa a fase 3 em 14 a 18% (é conhecimento parcial, não atalho); quem não usa Guardar passa em 82 a 85%; quem não responde a pergunta, em 72 a 73%.

**Suposições do jogador simulado refeito:** tempo por peça, acerto e o que cada perfil lê na fase 3 são os da tabela acima (24/12). Suposição nova, que ajuda a nota: quem erra numa situação e lê o aviso aprende aquela situação em 50% (iniciante), 60% (mediano) e 70% (experiente) das vezes. Sem essa suposição o iniciante passa a fase 3 em 30%. Precisa ser conferido com partidas reais.
