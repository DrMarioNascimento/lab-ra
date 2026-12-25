# Dragon Arena: o que é provisório e precisa de arte

Documento de projeto. Tudo abaixo funciona, mas foi feito com formas simples ou reaproveitado. Os prompts são sugestões para gerar no MeshAI ou Meshy (GLB) e substituir.

## Reaproveitado do LAB-RA (cópia própria no projeto)

| Arquivo | Origem | Uso |
|---|---|---|
| `assets/agente.glb` | `angulos/assets/modelos/deitado.glb` | Os seis participantes e as três pessoas do Rescue (correr, andar, deitar) |
| `assets/casa.glb` | Maquete de A Casa da Costa (O Impostor) | Cenário |
| `assets/equipes/*` | Emblemas e vídeos enviados em 25/12/2026 | Equipes Fogo, Gelo e Água, com o fundo quadriculado recortado |

## Modelos 3D a criar

1. **Lançador de pulsos** (hoje: caixas e cilindros). Um modelo, três acabamentos.
   - Prompt: "Sci-fi fantasy pulse launcher pistol, compact, dark gunmetal body with gold dragon-scale trim, glowing crystal core at the muzzle, three small energy cells along the side, game-ready low poly, PBR, no text, held in one hand"
   - Variações do núcleo: brasa laranja (Fogo), cristal branco-azulado (Gelo), gota azul-turquesa (Água).
2. **Participante por equipe** (hoje: o mesmo boneco com vestimenta tática provisória, feita por pintura da textura por região do corpo e por peças simples presas aos ossos: capacete, colete, bolsos, rádio, joelheiras e coldre; a cor da equipe está na faixa do capacete, nas ombreiras, nas braçadeiras e nas placas do peito e das costas). Três modelos com o mesmo esqueleto Mixamo, mesma altura (1,70) e mesma silhueta.
   - Prompt Fogo: "Stylized tactical operator game character, combat helmet with goggles, plate carrier vest with pouches, combat shirt and cargo pants, gloves, knee pads, boots, dark olive and charcoal, ember-orange team armband, shoulder pads and chest patch with small dragon crest, T-pose, low poly, PBR, no text"
   - Gelo: trocar a cor por "ice-white and pale blue team armband, shoulder pads and chest patch". Água: "bright blue and turquoise team armband, shoulder pads and chest patch".
3. **Pessoas do Rescue** (hoje: o mesmo boneco em tom claro). Três civis diferentes, T-pose, mesmo esqueleto.
   - Prompt: "Stylized civilian character, casual clothes, friendly, T-pose, low poly, PBR" (uma pessoa idosa, uma jovem, uma de meia-idade).
4. **Base holográfica do Zero** (hoje: pedestal e octaedro).
   - Prompt: "Sci-fi holographic projector pedestal, dark metal base with gold ring, emitter lens on top, low poly, PBR"
5. **Núcleo fictício** (hoje: o mesmo octaedro, em vermelho).
   - Prompt: "Fictional glowing energy core in a containment cage, three rotating number cylinders on the front, sci-fi fantasy, low poly, PBR"
6. **Portal de saída e de extração** (hoje: coluna de luz verde).
   - Prompt: "Stone and gold archway portal with dragon carvings, empty center for energy effect, low poly, PBR"
7. **Marcador de setor** (hoje: coluna de luz).
   - Prompt: "Tall banner pole with dragon crest, cloth banner in neutral white, game-ready, low poly, PBR"

## Ícones a criar (padrão 3D)

Hoje os botões usam desenhos de linha. Gerar em 3D, fundo transparente, 512 px:

| Botão | Prompt |
|---|---|
| Atirar | "3D icon, glowing crosshair target, red and gold, glossy, transparent background" |
| Esquiva | "3D icon, dash arrow with motion trail, blue and gold, glossy, transparent background" |
| Interagir | "3D icon, open hand reaching, gold, glossy, transparent background" |
| Mapa | "3D icon, folded treasure map with a pin, blue and gold, glossy, transparent background" |
| Sinal | "3D icon, signal beacon with waves, gold, glossy, transparent background" |
| Rescue | "3D icon, heart with a medical cross and two hands, green and gold, glossy, transparent background" |
| Zero | "3D icon, stopwatch at zero with glowing core, red and gold, glossy, transparent background" |
| Domination | "3D icon, dragon banner flag on a pole, blue and gold, glossy, transparent background" |
| Pausa, ajustes, tela cheia, manual | "3D icon, [pause bars / gear / four corners frame / letter i], gold, glossy, transparent background" |

### Ícones dos controles (0.5.0, provisórios em traço)

Os botões da partida usam desenhos em traço. Para trocar pelo padrão 3D, gerar cada um em PNG ou WebP de 256 px, fundo transparente, visto de frente, luz de cima à esquerda, sem texto:

| Botão | Prompt |
|---|---|
| Atirar | Ícone 3D de uma mira circular com cruz, metal vermelho brilhante com borda dourada, estilo de jogo, fundo transparente |
| Esquiva | Ícone 3D de um escudo medieval pequeno, aço azul-escuro com friso dourado, estilo de jogo, fundo transparente |
| Interagir | Ícone 3D de um balão de fala arredondado, branco perolado com borda dourada, estilo de jogo, fundo transparente |
| Sinal | Ícone 3D de uma mão aberta erguida, luva tática azul-escura, estilo de jogo, fundo transparente |
| Mapa | Ícone 3D de um mapa dobrado em três partes, pergaminho com traços azuis, estilo de jogo, fundo transparente |
| Ajustes | Ícone 3D de uma engrenagem dourada, estilo de jogo, fundo transparente |
| Pausa | Ícone 3D de duas barras verticais douradas, estilo de jogo, fundo transparente |
| Tela cheia | Ícone 3D de quatro cantos dourados apontando para fora, estilo de jogo, fundo transparente |

## Som

Todos os sons são sintetizados no navegador. Não foram ouvidos em aparelho. Se quiser sons gravados: disparo do pulso, acerto, recarga completa, captura, pedido de ajuda, evacuação confirmada e alertas de 30, 20, 10 e 5 s.
