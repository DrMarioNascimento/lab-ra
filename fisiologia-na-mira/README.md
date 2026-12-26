# Fisiologia na Mira

Cinco jogos solo de Fisiologia, para celular, com três fases cada (a Operação Ruptura tem quatro). A fase seguinte abre quando a anterior é concluída; `?fases=abertas` libera todas para o professor testar.

| Pasta | Jogo | Conceito |
|---|---|---|
| `sinapse/` | Fogo cruzado | somação temporal e espacial, limiar, inibição |
| `pulso/` | Precisão cardíaca | débito cardíaco, período refratário, coração treinado |
| `hematose/` | Missão Hematose | relação ventilação-perfusão, espaço morto, shunt, altitude |
| `ruptura/` | Operação Ruptura | tampão, fibrina, fibrinólise; fase 4: ruptura aberta como porta de entrada de bactérias e fagocitose pelo neutrófilo |
| `imune/` | Zona de invasão | defesa inata, especificidade, célula infectada |

Cada jogo é um `index.html` completo (three.js embutido). Em `fonte/`: `*.m.js` (regras e perguntas), `*.js` (cena), `kit.js` e `k3.js` (base comum), `agentes.js` (jogadores simulados) e `monta.py` (gera as páginas; precisa de `npm i three esbuild`). O corredor é cópia do modelo de Sistemas em Corrida; o coração foi esculpido em código a partir do desenho do Fick Integrado.

© Prof. Mário César Nascimento, PhD · Fisiologia Interativa

## Operação Ruptura, 26/12/2026

- Pistola de reparo com mira: o dedo leva a mira e soltar dispara. O raio de acerto ficou menor que no toque direto.
- Fase 4, Invasão: bactérias verdes entram pela ruptura enquanto ela está aberta. Só a munição de neutrófilo as elimina; a reserva é de três e recarrega sozinha. Bactéria que passa baixa a barra "Sangue limpo".
- `kit.js` passou a ler o número de fases de cada jogo (`FASES.length-1`); os outros quatro jogos continuam com três.
- Bateria no motor (`node escala.mjs ruptura 300`): todos os alvos, com a fase 4 incluída. A mira nova não entra nessa bateria (os jogadores simulados atiram direto no motor).
