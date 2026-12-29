# Dedução Fisiológica

Série de jogos solo, para fora de sala, um por unidade de Fisiologia. Sem etapa de build.

- Regras da série: `GUIA-DEDUCAO-FISIOLOGICA.md`.
- Ícones e prompts de substituição: `PROMPTS-ICONES.md`.
- Escalas aplicadas e resultado: `RELATORIO-ESCALAS-2026-12-28.md`.

## Estrutura

| Pasta | O que tem |
|---|---|
| `index.html` | entrada da série: as cinco investigações e o progresso de cada uma |
| `motor/` | o que é igual em toda a série: `jogo.js` (motor), `estilo.css`, `patentes.js` (as cinco patentes), `cena.js` (desenho da membrana, só a unidade 1 usa) e `icones/` |
| `transporte-membrana/` | unidade 1 · 26 casos |
| `nervo-musculo/` | unidade 2 · 15 casos |
| `osso-calcio/` | unidade 3 · 15 casos |
| `coracao-vasos/` | unidade 4 · 15 casos |
| `respiracao/` | unidade 5 · 15 casos |

Cada jogo tem só dois arquivos: `index.html` e `casos.js` (banco de casos, tema das patentes, frases do caso relâmpago e a chave do progresso).

## Decisões tomadas

- Cinco patentes iguais em toda a série. Lupas (tentativas) por caso: 2, 3, 5, 3 e 3. Sem lupas, o caso é arquivado e pode ser reaberto.
- Toda escolha pede dois toques: o primeiro marca, o segundo confirma.
- Na patente 5, o que já aparece na aula vem no sentido inverso (da vida real para o alvo); o que é novo vem no sentido direto.
- O progresso fica no aparelho do aluno (`localStorage`), sem login, uma chave por jogo.
- Nas unidades 2 a 5 a cena é um painel de medidores (sobe, cai, para), sem valores.
- Unidade 1: a osmose não entrou. Três pontos saem da aula e estão ensinados no laudo: a ida do GLUT4 para a membrana, a dapagliflozina e a estatina.

## Base de conteúdo

- Unidade 2: aula "Excitabilidade neuromuscular, placa motora e contração muscular" (caixas Na clínica, Você já reparou, Curiosidade e Para guardar).
- Unidade 4: aula "Balanço simpatovagal" inteira e a lista de assuntos de Histo-fisiologia e de Sangue.
- Unidades 3 e 5 e a parte de Sangue: aulas lidas por inteiro a partir dos arquivos do PC em 28/12/2026 e casos conferidos contra elas.

## Para acrescentar um caso

Copie um caso do mesmo nível no `casos.js`, troque o `id` e mantenha os campos. Rode `node valida.js <pasta>` (ver o relatório) e cuide para a alternativa certa não ser sempre a mais longa. Ao mudar qualquer arquivo, troque o `?v=` no `index.html`.


## Segunda investigação por unidade (28/12/2026)

Três unidades tinham conteúdo de aula demais para um jogo só. Cada uma ganhou uma segunda investigação, com 15 casos, 3 por patente:

| Pasta | Unidade | O que cobre |
|---|---|---|
| `controle-motor/` | 2 | reflexo patelar, fuso e Golgi, reflexo × reação voluntária, previsão e correção da força, ajuste postural, do córtex ao motoneurônio α, raiz dorsal × ventral, cerebelo × núcleos da base |
| `articulacoes/` | 3 | tendão × ligamento, cartilagem e líquido sinovial, disco intervertebral, artrite × artrose, entorse, LCA, fratura infantil, placa de crescimento, apofisite |
| `sangue/` | 4 | plasma × soro, hemograma, hemoconcentração e hemodiluição, EPO e altitude, ferro, hemostasia primária e coagulação, Rh, leucócitos, imunidade inata × adaptativa |

Decisões:

- Alguns assuntos aparecem de propósito nas duas investigações da mesma unidade, vistos por outro lado. Exemplo: o dantroleno (alvo no músculo) volta na reviravolta do baclofeno (alvo na medula); a fratura e a placa de crescimento voltam em Articulações.
- Patente 5, mesma regra da série. Remédio ou quadro que está na aula: do efeito na vida real para o alvo (baclofeno, AVC, lidocaína, varfarina, EPO, anabolizante, Osgood-Schlatter). Remédio que não está na aula: do alvo para a vida real (ácido acetilsalicílico, alopurinol). A lidocaína está na aula de potenciais de ação, por isso passou para o sentido inverso em 28/12/2026.
- A ordem na capa segue as unidades: Membrana, Músculo, Reflexos, Osso, Articulações, Sangue, Coração, Respiração.
- Chaves de progresso: `deducao-fisio-controle-v1`, `deducao-fisio-articulacao-v1`, `deducao-fisio-sangue-v1`.


## Atualização de 28/12/2026 (noite)

- Sete jogos passaram de 15 para 20 casos: 4 por patente (entraram m104 a m504, n104 a n504, o104 a o504, a104 a a504, s104 a s504, v104 a v504 e r104 a r504). O de Transporte de membrana segue com 26.
- Todo caso tem o verbo de Bloom marcado no campo `bloom` (só nos dados, nunca na tela): pares = entender, "e se?" = aplicar, cadeia = analisar, suspeitos e patente 5 = avaliar.
- Pergunta de curso na entrada (`motor/curso.js`, chave `fisiologia-curso-v1`, comum a todos os jogos solo). O campo `dado` aceita `dado_lic` e `dado_bach`, a mesma cena contada para outro curso.
- Ressalvas de conteúdo dos casos novos: os cinco de Coração e vasos (v104 a v504) foram conferidos em 28/12 contra as Partes 2, 3 e 4 da unidade 4 (B1 e B2 pelo fechamento valvar, Frank-Starling, atraso no nó atrioventricular, veia como vaso de capacitância, diuréticos citados no slide do rim; por isso o v504 foi escrito no sentido inverso); o mecanismo do glicocorticoide no osteoblasto (o504) vai além do slide, que só o cita como fator de risco; a creatina (m504) aparece na aula, mas o ganho de peso por água na fibra é acréscimo.

## Atualização de 28/12/2026 (madrugada)

- Os sete jogos passaram de 20 para 25 casos: 5 por patente (entraram m105 a m505, n105 a n505, o105 a o505, a105 a a505, s105 a s505, v105 a v505 e r105 a r505). O de Transporte de membrana segue com 26.
- O n504 foi trocado: o caso da levodopa repetia o m503. No lugar entrou "A linha reta que entorta" (álcool e cerebelo, no sentido inverso).
- Patente 5 dos novos, no sentido inverso por estarem na aula: anabolizante, toxina botulínica na espasticidade, megadose de vitamina D, fratura por estresse, heparina, inibidor da ECA (captopril) e monóxido de carbono.
- Cenas de Licenciatura (`dado_lic`) também em c505, n503, o503, a501, a502, v501, r501, r505, o505 e a505.
- Conferência: todos os assuntos novos foram localizados nos textos das aulas (unidades 2 a 5) antes de entrar.
