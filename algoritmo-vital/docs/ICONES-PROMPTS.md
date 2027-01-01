# Algoritmo Vital · ícones para gerar e substituir

As peças usam desenhos provisórios em linha (SVG, em `motor/icones.js`). A marca usa uma cópia própria do ícone "laboratório" da Dedução Fisiológica. Os demais ícones (cadeados, estrela, lâmpada, caderno, troféu, raio, órgãos das portas) são cópias próprias de ícones 3D já existentes no LAB-RA.

Para trocar um desenho provisório: salvar o arquivo em `algoritmo-vital/icones/` com o nome indicado (WebP, 384 × 384, fundo transparente ou no mesmo cartão creme dos outros).

Estilo comum, para colar no começo de cada pedido:

> Ícone 3D em massa de modelar (estilo clay), vista de frente, luz suave de estúdio, sombra curta, sobre um cartão quadrado creme de cantos arredondados, sem texto, sem letras, fundo liso.

| Arquivo | Uso | Pedido |
|---|---|---|
| `marca.webp` | Marca do jogo | Uma porta de laboratório de metal entreaberta, com um painel de seis luzes verdes ao lado e um coração pequeno brilhando pela fresta. |
| `peca-fr.webp` | Respirações | Dois pulmões rosados com três pequenas ondas de ar saindo por cima, como um ritmo. |
| `peca-vc.webp` | Volume de ar | Dois pulmões rosados bem cheios, inflados, com um balão de ar azul ao lado. |
| `peca-fc.webp` | Batimentos | Um coração vermelho com uma linha de pulso em relevo na frente. |
| `peca-contr.webp` | Força do coração | Um coração vermelho sendo apertado por duas mãos pequenas, com um raio amarelo ao lado. |
| `peca-veno.webp` | Apertar as veias | Um tubo azul-escuro de veia sendo apertado no meio por um anel, com setas pequenas apontando para dentro. |
| `peca-vaso.webp` | Fechar arteríolas | Um tubo vermelho de artéria que se estreita no meio, como uma ampulheta, ao lado de um rim pequeno. |
| `peca-pele.webp` | Abrir a pele | Um bloco de pele em corte, com pequenos vasos vermelhos abertos perto da superfície e ondas de calor subindo. |
| `peca-suor.webp` | Suor | Um bloco de pele em corte com três gotas de suor azuis na superfície. |
| `peca-agua.webp` | Beber água | Um copo de vidro com água. |
| `peca-iso.webp` | Isotônico | Uma garrafa esportiva com líquido laranja e um raio pequeno no rótulo, sem marca. |
| `peca-sal.webp` | Sal | Um saleiro branco com alguns grãos de sal ao lado. |
| `peca-ritmo.webp` | Ritmo | Um velocímetro redondo com o ponteiro no meio e um tênis de corrida pequeno ao lado. |
| `peca-calma.webp` | Depois do esforço | Um boneco simples caminhando devagar com uma toalha no ombro. |

Depois de salvar os arquivos, a troca é uma linha em `motor/jogo.js` (função `pecaHtml`): usar `<img src="icones/peca-…webp">` no lugar de `IC.svg(…)`.
