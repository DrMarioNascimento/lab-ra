# TR Lab v0.1.0 — Verificação inicial

Data: 14/12/2026. Escopo: versão individual (HTML autossuficiente), não homologação científica ou publicação.

## Resultado dos testes executados

**26 testes automatizados do motor, aprovados.** `node test-engine.js`.
- Cálculos de mediana, média, quartis, MAD, desvio e IC binomial com amostra de resposta conhecida.
- Classificação de acerto, erro de escolha, contenção correta, comissão, omissão, antecipação, resposta tardia, falha técnica.
- 18 combinações do gerador de ciclos para TRS/TRD/TRE × isolada/combinada/alternada × 2/3 sentidos (100 ciclos por bloco). Conferidos estratos, alvo/não alvo e associações.
- CPT, proporção de alvos por ciclo; adaptativo com amostras consistente, variável, insuficiente ou estrato faltante; tratamento de erros; teste de randomização restrito a ciclos completos; Spearman descritivo.

**Dois roteiros de interface executados em Chromium/Playwright com relógio virtual e respostas sintéticas, aprovados na última rodada.** `python test-ui.py`; `python test-ui-protocols.py`.

| Caso | Resultado observado |
|---|---|
| Relatório de demonstração, 390 × 844 | Cinco abas; conteúdo ativo único; sem excesso horizontal; dados simulados identificados, salvamento desabilitado |
| CSV | Conteúdo gerado e cabeçalho verificado; sem validação física do download pelo navegador hospedado |
| TRS visual fixo | 10 registros únicos; 1 omissão seguida de toque tardio, 9 acertos; treino separado |
| Histórico | Salvamento e abertura da sessão conferidos com armazenamento simulado |
| Pausa | Tentativa interrompida preservada, relatório parcial |
| TRD visual | 20 registros: 10 acertos e 10 contenções corretas |
| TRE visual de quatro alternativas | 40 registros e as quatro respostas correspondentes |
| TRS adaptativo | 20 respostas sintéticas a 250 ms; critério de precisão atingido |
| CPT | 60 apresentações; 12 alvos corretos, 48 contenções; variação da cadência inferior a 30 ms no relógio virtual |
| Relatório em 360 × 740 | Todas as cinco abas navegáveis, sem excesso horizontal |
| Erros JavaScript | Nenhum erro de página nos roteiros aprovados |

### Ciclos de correção

1. Inspeção da interface no viewport 390 × 844; reorganização das ações em uma linha e divisão das camadas de Evolução e Estatística em subabas.
2. Primeira tentativa de teste de navegador com URL local foi bloqueada pela política de navegação do ambiente. Os roteiros passaram a carregar o HTML diretamente no DOM, com armazenamento local simulado. Não foi contornada nenhuma política de acesso externo.
3. O teste adaptativo inicial gerava respostas sintéticas com variação decorrente do passo do relógio; atingiu precisão, mas não necessariamente em 20 ensaios. Ajustei o teste para timestamp sintético exatamente 250 ms após o onset, permitindo verificar o caso de referência em 20. Isso não foi alteração do critério estatístico para forçar aprovação.

## Limitações e critérios pendentes

- Testes de navegador foram **simulados**, não de participantes humanos. Não representam latência física de tela, touchscreen, teclado, som ou motor háptico.
- `localStorage` foi substituído por objeto em memória apenas no teste; precisa ser validado na origem HTTPS publicada. A exportação foi verificada por geração de conteúdo, não por teste de download real em iPhone/Android.
- Precisa testar áudio e vibração em hardware real, Safari/iOS, Chromium/Android e desktop, incluindo mudança de saída de áudio, suspensão e perda de visibilidade.
- A apresentação combinada é nominal, não sincronização física certificada.
- Critério adaptativo é proposta de engenharia/piloto; precisa análise de cobertura, dependência, viés de seleção e teste–reteste. Não é instrumento clínico validado.
- Modo em Grupo, Firebase, telão, histórico comparativo intersessões e extensões de tarefas listadas no GDD não implementados nesta versão.
- Escalas oficiais do professor e guia de finalização ainda não anexados nesta conversa. **Não há pontuação oficial atribuída nem declaração de atendimento às metas.**
- Nenhuma publicação ou alteração de repositório executada. A versão precisa de hospedagem HTTPS para uso prático no iPhone.

## Reproduzir

- Node.js: `node test-engine.js`.
- Python + Playwright e Chromium no caminho `/usr/bin/chromium`: `python test-ui.py` e `python test-ui-protocols.py` (ajustar caminho do Chromium conforme ambiente). Ambos usam HTML em memória e respostas sintéticas; os dados produzidos não são de alunos.
- `python build.py` regenera `index.html` a partir do HTML-base, CSS e scripts.
- Abrir `index.html` em navegador compatível ou hospedá-lo em servidor HTTPS. A opção **Explorar relatório de exemplo** permite conferir o visual sem realizar avaliação.

## Registro de integração no Lab-RA — 14/12/2026

- Os 26 testes de motor foram executados novamente com sucesso; `node --check` passou para o motor e o controlador, e a regeneração do HTML foi concluída.
- A validação estrutural confirmou um único acesso ao TR Lab dentro do card Sistemas em Corrida, retorno à mesma bancada e ausência de dependências externas para o HTML.
- Os roteiros Playwright anteriores foram preservados. A reexecução neste ambiente não foi possível porque o executável Chromium apontava para um binário ausente; os resultados anteriores acima não significam nova validação de interface.
- A corrida existente mantém seu estado de desenvolvimento. O TR Lab individual não usa Firebase. O modo em grupo, verificação física e homologação acadêmica seguem pendentes.

## v0.1.1 — refinamento visual

- Motor intacto: 26 testes aprovados novamente; verificação de sintaxe do controlador e do motor.
- Teste geométrico `node test-visual.js`: esferas centradas, gradientes independentes por gráfico, barras proporcionais em escala comum e quartis coincidentes sem sobreimpressão.
- Efeitos de relevo e transições restritos ao estado não experimental. O controlador de coleta foi preservado; apenas a versão e o marcador de tela foram acrescentados antes da seção de relatórios.
- A captura original permanece como registro da primeira versão; o aprimoramento visual não representa validação física dos estímulos.


## v0.1.2 — tela cheia, geometria e progresso
- Diagnóstico: a barra antiga dividia a menor contagem de acertos por 20; 20 é a primeira verificação, não condição suficiente para encerrar. Os critérios estatísticos permanecem intactos. O indicador agora representa consumo do limite (máximo 80 ciclos ou tempo, no adaptativo), limitado a 96% durante a coleta, sem animação e em tom discreto.
- 28 testes do motor aprovados, incluindo as novas regressões da amostra mínima e do progresso em protocolos distintos. Teste geométrico de gráficos preservado.
- Área colorida inteira e círculo central (95 px CSS) são condições distintas, com relevo estático. Geometria CSS e modo de tela registrados por tentativa, sem medição física. Não comparar resultados de versões/apresentações diferentes indiscriminadamente.
- Tela cheia nativa com modo de foco interno como fallback; ícone replicado do biofeedback. Alteração de modo/tamanho durante a coleta causa pausa. A barra do navegador iPhone não pode ser ocultada à força pela API web; é utilizado o espaço visível.
- A vibração permanece condicionada ao suporte da API e à confirmação perceptiva. Não simulamos vibração com som ou outras pistas.

## v0.1.3 — verificação técnica pelo guia de escalas 1.2 (27/12/2026)

O TR Lab é um instrumento de medida, não um jogo com fases: a ficha F (jogos solo) não se aplica. Foi usada a **ficha C2, verificação técnica (0–10)**, com dez sessões simuladas. Corte: média acima de 9. Quem verificou também fez as correções. Respostas sintéticas com relógio virtual; não houve pessoas nem aparelho físico.

Dez sessões independentes (`python test-c2.py`): TRS fixo e adaptativo, TRD, TRE com 2 e 4 alternativas e CPT; telas de 320×568, 390×844 e 430×932; três jeitos de responder (certo a 250 ms; lento, perto de 420 ms; erra em cerca de um quinto das tentativas).

| Campo | Registro |
|---|---|
| Ficha, eixo | C2, pontos 3, 4 e 7 |
| Nota obtida e corte | 7,5 na primeira medida, já descontados os enganos do roteiro; corte acima de 9 |
| Fonte da evidência | Dez sessões no navegador (Chrome sem tela), com armazenamento real e recarga da página |
| **O que joga a nota para cima?** | Nada é registrado antes de "Começar avaliação"; o treino fica fora dos registros; dois toques na mesma tentativa dão um registro só; recarregar a página preserva a sessão salva; uma segunda sessão não altera a primeira; nenhuma tela tem rolagem lateral |
| Exemplo a reaproveitar | A conferência depois de salvar (lê de volta o que gravou antes de dizer "Sessão salva") |
| **O que joga a nota para baixo?** | (3) As cinco abas do relatório tinham 43 px de altura e letra de 9,5 a 10,3 px no celular. (4) Sessão não salva ficava sem aviso: o campo de mensagem aparecia vazio. (7) No resumo, textos de apoio com 10,5 a 10,9 px |
| Correção prioritária | Abas com 44 px e letra de 12 px (nomes longos quebram em duas linhas); nada abaixo de 12 px no relatório; aviso "Sessão ainda não salva. Toque em Salvar para guardar neste navegador." |
| Reteste | As mesmas dez sessões, mais os 28 testes do motor e os dois roteiros de tela antigos |
| Resultado após o ajuste | **C2 10,0** (dez pontos nas dez sessões). Motor: 28 testes aprovados. Roteiros antigos (`test-ui.py`, `test-ui-protocols.py`): aprovados. Eles não rodavam desde 14/12 por falta do navegador; agora rodaram sobre a v0.1.2 e sobre a v0.1.3 |

Três apontamentos da primeira rodada eram engano do roteiro, não do aplicativo, e foram corrigidos no roteiro: o botão "Começar avaliação" só aparece depois do treino (é o esperado); a mediana com meio milissegundo aparece arredondada; uma sessão do perfil que erra não tinha errado nenhuma vez por acaso.

Continua pendente, como antes: latência real de tela, toque, som e vibração; teste em iPhone e Android; pessoas usando; modo em grupo. A régua D (simuladores, 0–100) não foi aplicada: os eixos "compreensão e transferência" e "exploração e engajamento" pedem pessoas usando.

### Complemento de 27/12/2026 (tarde)

Ao levar o ajuste para o TR Lab da sala (Prisma), apareceram pontos fora do relatório que também existiam aqui: caixinhas de confirmação da preparação com 26 px de altura e letras de 9 a 11 px no subtítulo da marca, no rótulo do bloco, no rodapé e nos cartões de tarefa. Corrigidos nos dois lugares (44 px e 12 px). A C2 media o tamanho dos botões, não o das caixinhas; por isso não tinha apontado. Depois do ajuste: C2 10,0, 28 testes do motor e os dois roteiros antigos aprovados; início, preparação e instrução medidos em 390 e 320 px sem achados.
