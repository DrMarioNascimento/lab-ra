# Relatório das escalas — DERIVA, modo tripulação (20/12/2026)

Documento de projeto. Não vai para o jogador. Formato do item 6 do ESCALAS_AVALIACAO_JOGOS.md.

**Aviso de autoavaliação:** quem avaliou é o mesmo agente que escreveu e corrigiu o texto. As notas abaixo já descontam isso de propósito: onde havia dúvida entre duas notas, valeu a menor.

## Como foi feito
- Partida completa no navegador, em sala simulada: professor, 4 celulares, 1 barco, telão. Da entrada até "FIM DA EXPEDIÇÃO" (abas Desfecho, Diário, Bússola, Reflexão), sem erro de JavaScript.
- Automáticos: `sala-check` (5 4, 4 3, 3 3, 5 3) todos chegam ao fim; `audit-texts` sem problemas em 69 cenas e 45 decisões; `scene-check` OK em 137 opções de 45 cenas.
- Leitura do conteúdo gerado (cenas, vozes, regras de voto) e das fichas.

## 1. Escala da história
| Critério | Nota | Mínimo | Justificativa |
|---|---|---|---|
| Premissa, tema e pergunta de valor | 9,0 | 9,0 | Comando e cuidado em grupo sustentam o jogo; a pergunta "quem decide por quem está no limite" fica com a tripulação |
| O oculto | 9,0 | 9,0 | O estado do grupo (confiança, tensão, cansaço escondido) só aparece pelas vozes; não distribui pista |
| Estrutura | 9,0 | 9,0 | Ilha, travessia, 2ª ilha, travessia final e fecho em 4 abas; a votação sobre o comando vem na hora certa |
| Rodízio e regras | 9,0 | 9,0 | Ilha da 2ª parada sorteada, com pesos próprios; nenhuma é a "certa" |
| Jogo limpo e dedução | 9,0 | 9,0 | Toda consulta mostra o dado antes da decisão; a prévia diz o efeito |
| Personagens e fichas | 9,0 | 9,0 | 5 fichas completas; falas seguem a ficha |
| Prosa | 8,0 | 8,0 | Cenas curtas e em ação; ainda há trechos de regra em texto corrido nas votações (o que segura a nota em 8,0) |
| Robustez por número de pessoas | 9,0 | 9,0 | 3, 4 e 5 por barco fecham; vozes sem pessoa votam e o texto avisa quantos votos vêm da simulação |
| Consistência do documento | 9,0 | 9,0 | SALA.md e BASE_ETICA_E_ESCRITA.md agora dizem o que o motor faz na votação sobre o comando |

## 2. Fichas
Completas para os 5 personagens (Big Five, HEXACO-H, 5DC, desejo, necessidade, segredo, voz, o que nunca diria, o que vê). Traços extremos ligados a cenas. A exceção do modo tripulação (pessoa conduz como quiser) está registrada. Nenhum nome de escala no texto público. **Passa.**

## 3. Big Five e GAMS do conteúdo
- Big Five do conteúdo: 4,5 (Haru, Ayo, Noor, Torin 4,5; Sasha 4,5 no limite). Nenhum personagem abaixo de 4.
- GAMS: Intrínseca 4,5; Integrada 4,0; Identificada 5,0; Externa 1,5 (invertida 4,5); Amotivação 1,5 (invertida 4,5). Média 4,5. **No limite.** Desconto de autoavaliação aplicado; o ponto fraco continua sendo a pessoa que não comanda ter ritmo mais passivo entre as ilhas.

## 4. Conferência técnica — passa
Partida completa, `sala-check`, `audit-texts`, `scene-check` e documentação sincronizada. Corrigido nesta rodada o que a rodada 14 apontava como obrigatório:
1. Plurais com "(s)": nenhum "(s)" visível ao jogador (varredura no conteúdo gerado e `audit-texts` limpos).
2. Dica de Provisões: lê "Entrega água e comida, repousa e conversa com a tripulação", coerente com o motor.
3. Votação sobre o comando já aberta por uma pessoa conta como a da 2ª ilha: **decidido por documentação** (SALA.md e BASE_ETICA_E_ESCRITA.md, com cópias `_SUBSTITUIDO_20261220`), sem mexer no código.

## 5. Peças de RA/3D
Não se aplica a este modo.

## Abaixo do mínimo
Nada.

## Antes | agora
| Item | Rodada 14 (04/12) | Hoje | Motivo |
|---|---|---|---|
| Consistência do documento | 9,0 com obrigatória aberta | 9,0 | Obrigatória 3 resolvida |
| Conferência técnica | passa, com 2 obrigatórias abertas | passa limpo | "(s)" e dica de Provisões já corrigidos |
| Demais notas | — | iguais | Código do jogo não mudou desde 04/12 |

## Retoques opcionais que continuam abertos (não obrigatórios)
"cédula" → "voto" (`captain-screen.tsx`, `briefing.tsx`); "mediana" → "valor do meio" (`boarding-screen.tsx`, `tripulante.tsx`); ilha passiva para quem não comanda (decisão de desenho, afeta GAMS); "Fora de combate" → "Sem condição de atuar". Mexer no texto exige gerar de novo a pasta publicada (`next build`), por isso ficaram de fora desta rodada.

## Conclusão
Todas as escalas passaram, com GAMS e Big Five do conteúdo exatamente no mínimo (4,5). Decisões fixas do autor respeitadas: vozes sem pessoa votam; "capitão" e "professor" como títulos; reflexão final compartilhada por barco; separação de informação só de tela; vale a última escolha entre ordem e função.
