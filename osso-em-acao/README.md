# Osso em ação

Jogo solo de Fisiologia (sistema ósseo): a pessoa conserta o osso de quem está correndo, encaixando na ordem osteoclasto, osteoblasto, osteoide, osteócito e cálcio e fosfato.

Três fases, em corridas de 1 minuto: (1) cor e forma; (2) encaixe cinza, só a forma; (3) o trecho mostra só a situação do osso e a pessoa decide a peça. Cada fase abre quando a anterior é concluída. `?fases=abertas` libera todas para o professor testar.

- `index.html`: jogo completo em um arquivo (motor, desenho, peças, corredor e árvores embutidos).
- `docs/AVALIACAO-ESCALAS.md`: avaliação pelas escalas (documento de projeto).
- `docs/AVALIACAO-FICHA-F-SOLO.md`: ficha F dos jogos solo (documento de projeto).
- `fonte/escala.mjs`: bateria com jogadores simulados (`node escala.mjs 800 [semente] [lento|apressado|cauteloso]`).
- `capa.webp`, `marca.webp`, `marca.png`: imagens do card e do ícone.

Origem das imagens (cópias próprias, os originais não mudam):

- corredor: quadros gerados de `sistemas-em-corrida-source/public/organismo/corredor.glb`; a pose do salto foi criada para este jogo;
- árvores: `mosaico-vila/assets/icones/arvore-redonda.webp` e `arvore-dourada.webp`, com a cor ajustada;
- peças: modeladas para este jogo.

© Prof. Mário César Nascimento, PhD · Fisiologia Interativa
