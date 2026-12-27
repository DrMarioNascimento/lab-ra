# Fisiologia na Mira

Cinco jogos solo de Fisiologia, para celular, com três fases cada (a Operação Ruptura tem cinco). A fase seguinte abre quando a anterior é concluída; `?fases=abertas` libera todas para o professor testar.

| Pasta | Jogo | Conceito |
|---|---|---|
| `sinapse/` | Fogo cruzado | somação temporal e espacial, limiar, inibição |
| `pulso/` | Precisão cardíaca | débito cardíaco, período refratário, coração treinado |
| `hematose/` | Missão Hematose | relação ventilação-perfusão, espaço morto, shunt, altitude |
| `ruptura/` | Operação Ruptura | tampão, fibrina, fibrinólise; ruptura aberta como porta de entrada de bactérias e fagocitose pelo neutrófilo (desde a fase 1, mais forte na 4); fase 5: êmbolo e plasmina |
| `imune/` | Zona de invasão | defesa inata, especificidade, célula infectada |

Cada jogo é um `index.html` completo (three.js embutido). Em `fonte/`: `*.m.js` (regras e perguntas), `*.js` (cena), `kit.js` e `k3.js` (base comum), `agentes.js` (jogadores simulados) e `monta.py` (gera as páginas; precisa de `npm i three esbuild`). O corredor é cópia do modelo de Sistemas em Corrida; o coração foi esculpido em código a partir do desenho do Fick Integrado.

© Prof. Mário César Nascimento, PhD · Fisiologia Interativa

## Operação Ruptura, 26/12/2026 (segunda versão do dia: cinco fases e pistola com direcional)

- **Comandos.** A pistola de reparo é girada por um direcional (bolinha dentro de um anel) que fica na culatra, no canto de uma das mãos. Os dois eixos são opostos, como quem gira a arma num eixo: bolinha para baixo, o cano sobe; bolinha para a direita, o cano vai para a esquerda. Um laser vermelho fino mostra onde o tiro cai. No canto da outra mão fica o botão Atirar, com as munições em arco em volta dele (troca por toque). Tocar na tela não atira.
- **Ajustes dos comandos** (na pausa e na tela inicial, guardados no aparelho em `mira.ruptura.aj`): tamanho, transparência, afastamento das munições, velocidade da mira, mão que aponta (espelha tudo) e inverter a bolinha. Em tela de 320 px de largura não há espaço para aumentar o afastamento.
- **Cinco fases.** 1 Tampão (plaqueta + neutrófilo; poucas bactérias, lentas, e nenhuma na primeira ruptura); 2 Fibrina; 3 Hora de limpar (plasmina no coágulo antigo); 4 Invasão (tudo junto, mais rupturas e mais bactérias); 5 Êmbolo.
- **Êmbolo (fase 5).** Pedaço de coágulo que viaja no sangue: chega de trás a intervalos, e também se solta do tiro a mais e do coágulo antigo que não foi limpo a tempo. Dois tiros de plasmina dissolvem; plaqueta e fibrina fazem crescer; o que passa derruba a barra de Fluxo.
- **Regras de custo.** Ruptura que passa aberta custa sangue em valor fixo, proporcional ao que faltou fechar. Bactéria e êmbolo que passam tiram valor fixo de "Sangue limpo" e de "Fluxo". A reserva de neutrófilo é de três e a medula repõe.
- **Mira e munição.** Quando bactéria e ruptura estão juntas na mira, vale o alvo que combina com a munição: plaqueta e fibrina vão à parede; neutrófilo vai à bactéria.
- `kit.js`: lê o número de fases de cada jogo; o botão de munição passou a ter rótulo em `<span>`, contador opcional e troca já no toque. Os outros quatro jogos não foram remontados e seguem como estavam.
- **Menos tiros nas fases 4 e 5:** a ruptura fecha com 3 tiros de plaqueta e 1 de fibrina (nas fases 1 a 3 continuam 4 e 2). A zona de captura da mira ficou 40% maior e cada ruptura que abre já tira um pouco de sangue.
- **Avaliação:** ver `docs/AVALIACAO-FICHA-F.md`, seção de 26/12/2026. F4 (desafio) em 9,5 depois da rodada de renovação; a fase 5 está no limite para o iniciante.
- **Ícones provisórios (traço simples), para trocar por 3D:** (1) botão Atirar — prompt: "ícone 3D de mira circular com cruz, branco brilhante, sobre fundo transparente, estilo brinquedo, alto relevo, luz de cima"; (2) ajustes — prompt: "ícone 3D de engrenagem de oito dentes, vinho escuro com brilho, fundo transparente, estilo brinquedo, alto relevo, luz de cima". As quatro munições seguem com os ícones da versão anterior.
- Para conferir: `python3 monta.py ruptura` em `fonte/`; bateria de motor `node escala.mjs ruptura 400`.
- Versões anteriores guardadas com os sufixos `_SUBSTITUIDO_2026-12-26` (a de três fases) `_SUBSTITUIDO_2026-12-26_2` (a de quatro fases, com mira pelo dedo) e `_SUBSTITUIDO_2026-12-26_3` (cinco fases, antes da renovação do F4).
