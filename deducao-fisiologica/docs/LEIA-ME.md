# Dedução Fisiológica

Série de jogos solo, para fora de sala, um por unidade de Fisiologia. O primeiro é **Transporte de membrana**.

- Regras da série: `GUIA-DEDUCAO-FISIOLOGICA.md`.
- Ícones e prompts de substituição: `PROMPTS-ICONES.md`.

## Transporte de membrana

Pasta `transporte-membrana/`, sem etapa de build:

| Arquivo | O que tem |
|---|---|
| `index.html` | página e carga das fontes |
| `casos.js` | patentes, cores das partículas e o banco de 26 casos |
| `cena.js` | desenho da membrana em SVG |
| `jogo.js` | motor: quadro, ciclo do caso, carimbos e progresso |
| `estilo.css` | visual |

Banco de casos por patente: 5 em Olho Vivo, 4 em Faro Fino, 4 em Fio da Meada, 5 em Detetive e 8 em Lenda da Dedução. A cada vez, o jogo sorteia um caso ainda não fechado.

Base de conteúdo: a aula "Transporte de membrana". Três pontos saem dela e estão ensinados no laudo do próprio caso: a ida do GLUT4 para a membrana (insulina e contração), a dapagliflozina e a estatina.

Decisões já tomadas:

- Na patente 5, o que já aparece na aula vem no sentido inverso (da vida real para o alvo); o que é novo vem no sentido direto.
- O caso do bloqueador de laboratório foi trocado por "O transportador que não dá conta" (carreador saturado), que está na aula.
- O progresso fica no aparelho do aluno (`localStorage`, chave `deducao-fisio-membrana-v1`), sem login.
- A osmose não entrou neste jogo.

Para acrescentar um caso, copie um do mesmo nível em `casos.js`, troque o `id` e mantenha os campos. Ao mudar qualquer arquivo, troque o `?v=` no `index.html`.

Pendente: passar pelas réguas D, P e R e pelas escalas dos jogos solo; testar em iPhone.
