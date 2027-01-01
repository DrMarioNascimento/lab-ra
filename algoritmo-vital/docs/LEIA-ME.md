# Algoritmo Vital

Jogo solo, para fora de sala, do grupo Integração. O aluno recebe um problema num organismo de teste, monta a resposta em peças (uma por passo, com + e −), executa e lê só o resultado. São seis salas: Fôlego, Pressão, Calor, Sal, Altitude e Prova.

- Projeto: `docs/GDD.md`
- Modelo fisiológico, fontes e limites: `docs/MODELO.md`
- Avaliação pela ficha F: `docs/AVALIACAO-FICHA-F.md`
- Ícones a gerar: `docs/ICONES-PROMPTS.md`

## Como testar

```
node --test tests/algoritmo-vital.test.mjs
node algoritmo-vital/docs/testes/robos.cjs 400 20261231
node algoritmo-vital/docs/testes/robos.cjs 400 20261231 sem-pista
NODE_PATH=<pasta>/node_modules node algoritmo-vital/docs/testes/tela.cjs [pasta das capturas]
```

O teste de tela precisa do Playwright com o Chromium instalado.

## Como mexer

- Nova variante ou novo número de uma sala: `salas.js`. Depois, rodar o teste do motor: ele confere se toda variante tem saída, se o vazio falha e se os atalhos não passam.
- Nova peça, limite ou meta: `motor/execucao.js`.
- Equação do organismo: `motor/fisiologia.js` e a tabela de `docs/MODELO.md`.
- Ao mudar qualquer arquivo, trocar o `?v=` no `index.html`.

Progresso no aparelho: `algoritmo-vital-v1`. Curso: `fisiologia-curso-v1` (o mesmo dos outros jogos solo).

## Falta

iPhone de verdade, som no aparelho, jogador real, conferência do conteúdo pelo professor e ícones 3D das peças e da marca.
