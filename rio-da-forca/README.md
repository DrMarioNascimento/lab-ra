# Rio da Força

Jogo solo de Fisiologia (sistema muscular): a pessoa pilota uma lancha com três motores, que representam as fibras I, IIa e IIx, e abastece cada um com o combustível principal (gordura, glicogênio e fosfocreatina). Pontes sobem com a resposta certa.

Três fases: (1) combustíveis lado a lado, com cor e nome; (2) combustíveis alternados, barreiras de toras e grades; (3) combustíveis cinza e só a situação do esforço na tela. Cada fase abre quando a anterior é concluída. `?fases=abertas` libera todas para o professor testar.

- `index.html`: jogo completo em um arquivo (three.js embutido; modelos feitos em código para este jogo).
- `fonte/`: código aberto do jogo. `motor.js` (regras e perguntas), `cena.js` (3D), `jogo.js` (interface), `monta.py` (gera o `index.html`; precisa de `npm i three esbuild`), `bots.mjs` (jogadores simulados).
- `capa.webp`, `marca.webp`, `marca.png`: imagens do card e do ícone.

Conteúdo conferido com a aula de Excitabilidade neuromuscular, placa motora e contração muscular 2027/1.

© Prof. Mário César Nascimento, PhD · Fisiologia Interativa
