# Fisiologia na Mira

Cinco jogos solo de Fisiologia, para celular, com três fases cada. A fase seguinte abre quando a anterior é concluída; `?fases=abertas` libera todas para o professor testar.

| Pasta | Jogo | Conceito |
|---|---|---|
| `sinapse/` | Fogo cruzado | somação temporal e espacial, limiar, inibição |
| `pulso/` | Precisão cardíaca | débito cardíaco, período refratário, coração treinado |
| `hematose/` | Missão Hematose | relação ventilação-perfusão, espaço morto, shunt, altitude |
| `ruptura/` | Operação Ruptura | tampão, fibrina, fibrinólise |
| `imune/` | Zona de invasão | defesa inata, especificidade, célula infectada |

Cada jogo é um `index.html` completo (three.js embutido). Em `fonte/`: `*.m.js` (regras e perguntas), `*.js` (cena), `kit.js` e `k3.js` (base comum), `agentes.js` (jogadores simulados) e `monta.py` (gera as páginas; precisa de `npm i three esbuild`). O corredor é cópia do modelo de Sistemas em Corrida; o coração foi esculpido em código a partir do desenho do Fick Integrado.

© Prof. Mário César Nascimento, PhD · Fisiologia Interativa
