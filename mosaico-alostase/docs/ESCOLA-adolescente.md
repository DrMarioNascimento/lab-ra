# Mosaico Alostase na Escola (fechamento da Licenciatura)

Endereço: `/mosaico-alostase/escola/`. Usa o motor do Mosaico Alostase (`motor/semana.js`) com um módulo próprio, `motor/adolescente.js`. O jogo do adulto não foi alterado.

**Papel:** "Nesta atividade você vive o papel de quem dá aula de Educação Física na escola."

## O que se escolhe

- Quem é: menina ou menino, 13 ou 16 anos (média da idade e do sexo; o estágio da puberdade não é escolha).
- A semana: só a aula; aula e escolinha esportiva (3 × 1h30); aula e treino para competição (5 × 2 h e jogo no sábado).
- Fixo: escola de manhã, entrada às 7h30, duas aulas de Educação Física de 50 minutos.
- Ao alcance de quem dá a aula: dias, horário e jeito da aula, pausa para água. Com a família: hora de deitar, tela na cama, fim de semana, tempo livre ativo.

## Cinco metas

| Meta | Regra | Origem |
|---|---|---|
| Atividade na semana | 420 min de atividade moderada a forte | OMS 2020 |
| Dias com atividade forte | 3 ou mais | OMS 2020 |
| Sono médio | 8 h ou mais | Paruthi 2016; limiar de lesão em Milewski 2014 e Gao 2019 |
| Esporte organizado | horas na semana até a idade; aumento até 20% | Jayanthi 2015; Brenner e Watson 2024 |
| Dia sem treino | pelo menos 1 | Brenner e Watson 2024 |

## Números e de onde vêm

Todos estão em `PA`, em `motor/adolescente.js`, com fonte e grau de leitura (`resumo`, `citado` ou `cenario`).

**Vêm de artigo (lidos em resumo ou trecho):** sono de 8 a 10 h; sono fácil só perto das 23h; 40,5% da aula em atividade moderada a forte (Hollis 2017); meta de 420 min; horas de esporte × idade; lesão com sono abaixo de 8 h (razão de chances 1,58, Gao 2019); carga subindo com sono caindo (razão de risco 2,25, von Rosen 2017); queda de cerca de 30% na sensibilidade à insulina no meio da puberdade; cortisol sérico de 13 a 15 anos um pouco abaixo do de 16 a 18 (Wang 2018, fator 0,92); FCmáx = 208 − 0,7 × idade, com erro típico de 8 bpm em jovens (Mahon 2010); 76% dos jovens atletas chegam ao treino com pouca água (Arnaoutis 2015).

**Valores de cenário (sem número em artigo):**

- Necessidade de sono no cálculo da dívida: 9 h (meio da faixa de 8 a 10).
- Atraso do sono pela tela na cama: 30 min. Os estudos mostram a direção, não os minutos.
- Índice de insulina por personagem: menino de 13 = 70 (pico); menina de 13 = 80; os dois aos 16 = 95. Só o 70 tem base direta; 80 e 95 são interpolação da curva de Moran 1999, sem a tabela do estudo.
- Sono curto tira um degrau (× 0,8) do índice de insulina: valor de adulto.
- Aula "leve" com 20% e aula "planejada para mexer mais" com 50% do tempo em atividade.
- Metade do tempo de treino conta como atividade moderada a forte.
- Quantidade e duração dos treinos de cada rotina; semana de competição com 2 treinos de 1 hora a mais.
- Horários da escola (acordar às 6h30, saída às 12h).

## Limites

- Glicemia e cortisol hora a hora seguem a curva do adulto do motor; a tela mostra só o cortisol da manhã com o desconto dos 13 anos.
- O aviso de lesão por sono vale só para quem treina (escolinha ou competição).
- Sem calor nem hidratação no cálculo: a pausa para água gera só um aviso.

## Ícones

Ícones 3D próprios do projeto, gerados em 30/12/2026 e guardados em `escola/icones/` (21 arquivos, fundo transparente) e `escola/icone.webp` (card). O card anterior ficou em `icone_SUBSTITUIDO_2026-12-30.webp`.

Estilo usado nos prompts: "3D icon, high quality soft clay render, glossy, studio lighting, single subject centered, isolated on plain pure white background, no text". O fundo branco foi removido depois.
