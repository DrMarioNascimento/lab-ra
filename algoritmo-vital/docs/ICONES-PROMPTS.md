# Ícones do Algoritmo Vital

## Situação em 1/jan/2027

Os ícones do jogo passaram a vir do catálogo do Prof. Mário (G:\Meu Drive\A_mobile\ICONES), como cópias próprias em `icones/` e `icones/pecas/`. As versões anteriores ficaram com o sufixo `_SUBSTITUIDO_2027-01-01`.

| Uso no jogo | Arquivo do catálogo |
|---|---|
| Marca | quebra-cabeca-colorido-com-quatro-pecas |
| Sala do Fôlego | pulmoes-azuis-com-borda-dourada |
| Sala da Pressão | relevo-coracao-com-vasos |
| Sala do Calor | sol-dourado-com-raios-arredondados |
| Sala do Sal | relevo-membrana-com-canal-e-ion |
| Sala da Altitude | montanha-azul-com-pico-dourado |
| Sala da Prova | corredores-na-chegada |
| Cadeados, troféu, estrela, raio, pista, testes, relógio | cadeado-azul-fechado, cadeado-azul-aberto-com-chave, trofeu-dourado-com-base-azul, estrela-dourada-de-cinco-pontas, raio-amarelo, lampada-amarela-acesa, prancheta-com-quatro-botoes-coloridos, relogio-azul-com-marcadores-dourados |
| Peça Respirações | pulmoes-azuis |
| Peça Volume de ar | relevo-pulmoes-com-bronquios |
| Peça Batimentos | frequencia-cardiaca-a-coracao-com-tracado-curto-recorte |
| Peça Força do coração | coracao-anatomico-vermelho |
| Peça Veias | relevo-vaso-com-hemacias |
| Peça Arteríolas | relevo-vaso-em-corte |
| Peça Pele | relevo-pele-em-corte |
| Peça Suor | gota-de-agua-azul-clara |
| Peça Água | gota-de-agua-azul-com-contorno-dourado-largo-recorte |
| Peça Ritmo | atividade-a-tenis-verde-com-rastro-a-esquerda-recorte |
| Peça Parar | descanso-a-poltrona-amarela-recorte |

## O que falta gerar (não há no catálogo)

Mesmo padrão 3D do catálogo, fundo transparente, objeto único centralizado, 1408 × 1408 px.

1. **Peça Isotônico** — "Ícone 3D brilhante de uma garrafa esportiva laranja com tampa azul e um raio pequeno no rótulo, estilo brinquedo de plástico polido, luz suave de estúdio, fundo transparente."
2. **Peça Sal** — "Ícone 3D brilhante de um saleiro de vidro com tampa prateada e três cristais brancos de sal ao lado, estilo brinquedo de plástico polido, luz suave de estúdio, fundo transparente."
3. **Peça Água** — "Ícone 3D brilhante de um copo transparente cheio de água azul-clara, com uma gota caindo, estilo brinquedo de plástico polido, luz suave de estúdio, fundo transparente." (hoje a Água e o Suor usam duas gotas parecidas)

---

## Lista antiga (antes do catálogo)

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
