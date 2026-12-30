# Mosaico Alostase · andamento

Versão de projeto, não aparece para o aluno. Atualizado em 18/11/2026, 21h.

Endereço: `lab-ra.dragongames.dev.br/mosaico-alostase/` · card 08 na biblioteca do LAB-RA.

## Onde paramos

Dia de trabalho de 17/11/2026: o projeto saiu do GDD e virou protótipo jogável no celular, com dois modos, dia e semana 1, e um desafio com perfis. Tudo publicado. **Nada foi testado em iPhone real nem em TV.**

## O que existe

| Parte | Estado |
|---|---|
| GDD | v0.5 (`docs/GDD-mosaico-alostase-v0.5.md`; anterior em `..._v0.4_SUBSTITUIDO_2026-11-19.md`) |
| Fichas de literatura | 00 a 11 em `docs/fichas/`, todas com partes ainda por ler (a 08, de frequência cardíaca e pressão, quase só resumos; a 09, de Scheer 2009, lida nos resultados; a 10, de Treino, e a 11, de Energia, só resumos) |
| Motor de um dia | Cortisol (soro), glicemia e necessidade de sono; exercício, jornada noturna, noite ativa com álcool |
| Motor da semana 1 | Sete dias contínuos; dívida de sono em horas de vigília em excesso; REM perdido somado |
| Modo Prognóstico | Um dia (6 rotinas) e semana 1 (4 semanas prontas) |
| Modo Diagnóstico | Rotina livre (dia e semana) e Desafio da semana (3 perfis) |
| Pressão arterial | Só no motor (`motor/hemodinamica.js`), de um normotenso; ainda sem tela e fora das rotinas do jogo |
| Frequência no esforço | Só no motor (`motor/treino.js`, FCmáx de Tanaka lido inteiro); sem tela |
| Testes | 52, todos passando (`npm test` nesta pasta) |

## Decisões do professor em 17/11/2026

- Nome: Mosaico Alostase, terceira versão ao lado do Alostase e do Mosaico Lastro.
- Variáveis: "estimáveis" e "observáveis". Modos: Prognóstico e Diagnóstico.
- Linha do tempo: 24 h na semana 1, semanal nas semanas 2 a 8, mensal até 1 ano.
- Longo prazo só com meta-análise, revisão sistemática ou estudo longitudinal; senão, extrapolação declarada.
- Trabalho noturno e vida noturna ativa entram na base (público jovem).
- Exercício físico tratado como jornada; esporte competitivo fica para depois.
- Perfil 3 do desafio: aula na semana e trabalho em eventos esportivos no fim de semana.
- O custo precisa estar à vista ("é esse tipo de coisa que precisa se ver"): cartão "O que este dia/esta semana custa" abre as telas.
- Glicemia identificada como de jejum ou pós-prandial; o pico de 143 mg/dL é explicado.
- Pressão arterial: só perfil saudável (decisão de 18/11/2026, porque o jogo é de fisiologia geral). Hipertensão fica fora do escopo.
- "Pressão de sono" passa a se chamar "necessidade de sono" na tela, com a nota "não é pressão arterial".

## Suposições de Claude que aguardam conferência do professor

1. Horários e metas de estudo dos três perfis (cenário inventado).
2. Horário do evento esportivo: 6h às 16h, com uma hora de ida e outra de volta.
3. Exercício a 60% e 80% do VO2máx: ponto médio de dois estudos que divergem.
4. Subida da glicemia proporcional aos gramas de carboidrato (só 50 g tem dado).
5. Pagamento da dívida de sono hora por hora (a literatura sugere recuperação mais lenta).
6. Faixa aceita da dívida: 0,73 h vezes os dias corridos.
7. Frase sobre o critério de 140 mg/dL em 2 horas: escrita de conhecimento geral, sem ficha.
8. "Prova" fora do motor (falta tamanho do efeito em soro); o jogo não pede o cortisol em volta dela.
9. Aviso reforçado no modo Diagnóstico.
10. Manual do "i" ficou mais longo; pode precisar enxugar.

## Perguntas em aberto para o professor

- Glicemia na jornada noturna: Scheer 2009 foi lido (ficha 09). Decidir como entra no motor: multiplicador da subida pós-refeição com relógio mais de 6 h fora de fase?
- Ícones 3D: o jogo não tem nenhum; a lista de prompts está em `docs/ICONES-prompts-3D.md` (18/11), à espera de você gerar e substituir.
- Incluir o Mosaico Alostase no Acervo (depende do gerador no PC).

## Próximo passo

**Ajustes pós-auditoria (08/12):** τ de recuperação da FC ajustado para 2,8 min (substituído em 09/12 pelo modelo de duas fases); nota de incerteza elevada no sono diurno (PA); fator de dívida de sono aumentado para até ~25 %; rótulo de estresse clarificado como saliva relativo ao basal.

**Contas de Energia e Estresse (integradas 08/12):** glicose pós-refeição (Meek 2021) e efeito de estresse social no cortisol (Dickerson) aparecem na leitura hora a hora do Diagnóstico quando há refeições ou evento de estresse.


**Frequência cardíaca e pressão arterial (aprofundado 08/12):** motor de PA com nota explícita de sono diurno (extrapolação Degaute); FC pós-exercício com recuperação exponencial (τ = 2,8 min; ver ajuste pós-auditoria e decisão de 09/12); cortisol e glicemia ajustados de forma didática pela dívida de sono nas semanas 2–8 (ajustarComDivida). Leitura integral de Degaute ainda pendente para números absolutos. Sustentado: forma bimodal de 24 h, amplitudes relativas e a divisão sono/postura versus ritmo endógeno. Médias de pressão em normotensos e efeito crônico do trabalho noturno (+2 a +3 mmHg) já têm resumo. Falta: Degaute inteiro, média por faixa de 18 a 30 anos, frequência pós-exercício e frequência/pressão no sono diurno. Entrou no motor só a pressão arterial de normotenso (18/11, sem tela); frequência cardíaca, pós-exercício e a interface ficam esperando. Perfil: só saudável (decidido em 18/11).

Depois, pela ordem sugerida: conta de Treino (ficha 10 já escrita, só resumos); sala de aula com telão e `/simulador`; semanas 2 a 8 e meses por último.



## Finalidade pedagógica

Este motor e as telas do Mosaico Alostase constituem um **simulador didático**. O objetivo é permitir que o aluno explore relações entre rotina, sono, cortisol, glicemia, pressão e outras variáveis fisiológicas em contexto de aprendizagem.

Não se destina a representar a realidade clínica de um indivíduo, nem a substituir avaliação, diagnóstico ou conduta profissional. Os números e curvas são modelagens com base em literatura selecionada e extrapolações documentadas; servem ao ensino, não à prática clínica.

## Observações de modelagem (painel 08/12/2026)

As extrapolações abaixo são aceitáveis no meio acadêmico enquanto não houver dados diretos. Não constituem erro estatístico; são modelagem didática documentada.

- **Sono diurno e PA**: o componente postural de Degaute 1991 é aplicado a qualquer bloco de sono. Degaute não mediu sono diurno; a extrapolação tem incerteza elevada e está marcada no código.
- **Recuperação da FC pós-exercício** (SUBSTITUÍDA em 09/12, 3ª rodada, pelo modelo de duas fases; ver o fim deste arquivo): τ = 2,8 min (ajuste pós-auditoria, confirmado em 09/12). Grandeza: recuperação da FC, não meia-vida hormonal; o 1,8 min de Keenan 2019 (PMC6620575) é meia-vida de glicose/insulina/glucagon e não se aplica. Calibrado para a queda no 1º minuto ficar em 29 ± 5 bpm (ficha 10; Cole 1999): ≈ 32 bpm após esforço a 80% do VO2máx. Um exponencial só é simplificação da recuperação bifásica (Imai 1994). Para esforço intenso a recuperação real costuma ser mais lenta.
- **Dívida de sono (semanas 2–8)**: fator de até ~25 % em cortisol noturno e glicemia. Direção correta; magnitude didática (a literatura de restrição crônica mostra efeitos variáveis e por vezes maiores).
- **Diagnóstico, decisões de 09/12 (2ª rodada)**: cortisol do soro sempre na leitura, com a fase do dia e nota da resposta ao despertar (saliva, Clow 2004; não somada ao soro); prova ou apresentação pode entrar no montador e aparece como curva própria de cortisol salivar (nmol/L); treino × cortisol só como texto (repouso não cai em muito treinados, Luger 1987 e Skoluda 2012; subida menor ao estresse psicossocial em atletas de elite, Rimmele 2007/2009); recuperação da FC mostrada ao fim de cada exercício (0, 1, 2 e 5 min e HRR1, passiva; Takahashi 1998); glicose do Diagnóstico só Freckmann (Meek sai da tela).
- **Estresse social**: efeito apresentado como cortisol salivar acima do basal, em nmol/L (unidade da fonte, Liu 2021; ficha 06), com µg/dL (÷ 27,59) e % do basal salivar como leitura secundária (decisão de 09/12). Não se mistura com o cortisol sérico do restante do motor.

Nenhum dos 10 especialistas do painel identificou erro de cálculo. As ressalvas são de magnitude e de extrapolação, todas registradas.

## O que falta do GDD

Variáveis (3 de cerca de 20); contas de Estresse, Energia e Treino, juros, cobrança entre contas e moeda; semanas 2 a 8 e meses 3 a 12; virada de turno e ajuste do relógio; noite ativa como bloco próprio; perfis de corpo; modos "uma variável só" e dedução inversa; sala de aula; personagem 3D.

## Pendências fora deste projeto (mesma sessão)

- Rodar `_Acervo\atualizar-catalogo.cmd` (Mosaico Card Viagens no Acervo).
- Playtest de 28/11, principalmente do Mosaico Card; decisões do Mosaico Card aguardam o resultado.
- LAB-RA: 7 testes do Dilema do Bonde em RA e de texturas já falhavam antes e não foram tocados.


## 18/11/2026, 22h30: decisões tomadas com autorização total

- Frequência cardíaca no esforço aparece na leitura do Diagnóstico (perfil: 21 anos, ativo, VO2máx 45; modelagem).
- Glicemia com relógio fora de fase: +6% (Scheer 2009), linear de 3 a 6 h de deslocamento; só no motor (as rotinas do jogo ainda não passam deslocamento). 54 testes.
- Seguem abertos: sala ao vivo (Firebase próprio), personagem 3D, ícones 3D, semanas 2 a 8, leitura integral de Degaute, Panissa, van Loon, Gollnick, Iwayama e Salgin.
- Ficha 12 (Treino: aptidão-fadiga, só resumos): forma fechada, números não (τ2 de 1,9 a 16,8 dias entre dois ajustes). Conta de Treino fica sem número no motor.

## 19/11/2026: sala de aula (primeira versão)

- Pasta `sala/`: entrada no padrão do Comitê (Participar com código | Conduzir como professor com cadeado roxo, abrir telão, simulador), `/sala/simulador/` (telão em cima, turma embaixo, tela cheia), professor, telão e aluno; manual de entrada com "Entendi" e "i".
- Rodada: o professor escolhe a rotina e 3, 5 ou 8 perguntas; a turma estima cortisol ou glicemia; o telão revela distribuição (só com 5 ou mais respostas), faixa e raciocínio; fim mostra acertos por pergunta. Mesmas perguntas e pontuação do Prognóstico.
- Transporte: cópia própria do usado no Vila Ética, sobre o Firebase do Comitê (decisão minha, igual à da Vila). Testado só com o banco de teste entre abas (`SALA_FALSA`); **falta testar com o Firebase real, o login Google e o telão na TV**.
- Cadeado provisório em SVG (prompt em ICONES-prompts-3D.md). Sem pontos por nome no telão.
- Endereços no padrão (raiz do projeto): `/simulador/`, `/professor/`, `/telao/`, `/aluno/`; a entrada fica em `/sala/`. (Primeira versão pôs as páginas dentro de `sala/`, o que fazia `/simulador` dar 404; corrigido em 19/11/2026.)

## Terceira rodada de 09/12/2026 (cortisol do exercício, atleta, FC)

Mario corrigiu o sentido do efeito (o exercício **eleva** o cortisol a partir de 20 a 25 min) e delegou todas as decisões. Mudanças:

- **Cortisol do exercício** (ficha 01, seção 2; `motor/parametros.js`, `motor/motor.js`): latência de 20 min (extrapolação pedagógica), subida suave até o pico no fim da sessão, fator a 80% corrigido de 1,75 para 1,62 (ponto médio de Hill 2008 e VanBruggen 2011 publicado; a tese de VanBruggen não pôde ser reaberta), platô e meia-vida de 60 min. Soro em µg/dL; nunca somado à saliva de Liu. O gráfico mostra a curva do dia tracejada e o valor do instante mostra o quanto vem do exercício. Duração de 45 min no montador.
- **Perfil atleta de elite na prova** (ficha 01): cortisol salivar de Liu × 9,08/15,69 ≈ 0,58 (Rimmele 2009, texto completo). Extrapolação pedagógica.
- **Recuperação da FC em duas fases** (ficha 10): τ 0,75 e 18 min, fração rápida 0,36; HRR1 ≈ 32 bpm e queda ≈ 55 bpm aos 5 min. Substitui τ = 2,8 min. A bancada cardiovascular passou a usar a mesma curva.
- **FC de repouso única**: 54,5 (dia) e 50,5 (noite), sem literais de 55 e 62.
- A frase "treino de maratona baixa o cortisol de repouso" não existe no código; o texto diz que o repouso não cai e que a resposta à mesma carga absoluta é menor.

## 30/12/2026: Mosaico Alostase na Escola (fechamento da Licenciatura)

- Página nova em `escola/` com `motor/adolescente.js` (14 testes). Quatro personagens (menina e menino, 13 e 16 anos), três rotinas, cinco metas. O jogo do adulto não mudou; o parâmetro de sono do adulto é trocado só durante a conta e volta ao lugar (testado).
- Números, origens e valores de cenário: `docs/ESCOLA-adolescente.md`.
- Testado em celular simulado (390 e 320 px), nos 12 perfis. Falta testar em iPhone de verdade. Ícones provisórios (emoji), prompts no mesmo documento.
