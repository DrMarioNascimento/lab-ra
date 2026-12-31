# Ângulos · Registros do posto e confronto em 360°

**Academia e Escola · Revisão de 31 de dezembro de 2026**

O participante e a turma devem poder conferir um relato olhando exatamente o mesmo registro. A cena permite explorar os arredores depois da decisão. A sala com celulares continua desativada.

## O que está em uso

O [visor](../360/) e os dois simuladores usam [um único pacote](../360/cenas.js). Cada cenário tem 16 fotos na proporção de 3 por 2. O mapa `a` seleciona a revisão aprovada para cada código. Os demais postos usam o próprio código. As imagens antigas disponíveis em Comparar servem à revisão docente e ficam fora do confronto.

O [carregador](../js/registros.js) verifica cada foto e sua proporção antes de liberar a turma e o piloto automático. As marcações usam a posição relativa no arquivo. Na observação inicial, os marcadores ficam ocultos. Depois do registro escrito, aparecem as opções de classificação e os pontos de seleção. O foco inicial do confronto é A3 quando disponível ou R1 em grupos menores.

O [ensaio local](../js/sala-local.js) abre o visor no telão com o cenário e o posto selecionados. A foto inteira vem primeiro. O professor pode mudar de posição, ampliar e explorar a cena. Os controles do quadro só se comunicam com a janela que o contém e na mesma origem. Se o quadro não inicializar, permanece disponível a fotografia. Os recursos 3D de produção não são necessários para o ensaio.

A Academia tem 10 opções de giro e a Escola tem 8. Em cada cenário, Halteres e Envelope são detalhes de R1 e Centro é uma vista geral. Para postos sem panorama, a mudança depende da escolha do usuário. A projeção usa as regiões nítidas que coincidem com o campo visível. A resolução da esfera limita o detalhe longe dessas regiões.

## Navegação e leitura das fotos

O visor guarda a direção de cada panorama durante a visita. Em Halteres e Envelope, a foto correspondente é R1. Ao retornar ao giro, o visor recupera o detalhe anterior. Ao trocar da Academia para a Escola em T2 ou R2, a foto escolar do mesmo posto substitui o giro indisponível. V1 e V2 têm panoramas específicos da Escola, com a sinalização da secretaria e a quadra azul.

Os pontos usam a posição relativa das pessoas na foto. Nos agrupamentos, uma linha liga o botão ao alvo para que os controles fiquem separados. A lista textual realiza a mesma seleção. Antes das alternativas o aluno pode indicar uma região por conta própria, sem que essas pistas sejam reveladas.

## Conferência antes da aula

1. Abra os dois cenários. Verifique as mãos no balcão e nos halteres, os números em T2, o patrocínio em R2 e a passagem de V1 para V2.
2. No simulador, confira o total de 16 fotos e 35 participantes. Desative o piloto de uma pessoa. Veja se a equipe aguarda sua contribuição ou a liberação docente.
3. No confronto, abra A3, E2 e R1. Compare o enquadramento com as fotos individuais antes de girar. Teste na horizontal e na vertical, com WebGL indisponível.
4. Para os testes automatizados, a partir da raiz, execute `node --test tests/angulos*.test.mjs` com Node 22 ou posterior.
5. Para repetir o ensaio no navegador com Playwright e Chromium instalados, sirva a raiz do repositório em `http://127.0.0.1:8741` e execute `node tests/angulos-browser-qa.mjs`. O roteiro confere 6, 35 e 40 participantes por cenário, os registros individuais, a distribuição de mensagens, a troca entre foto e giro no telão e o total de bilhetes de saída.

## Histórico do plano de 28 de dezembro

As notas abaixo descrevem o diagnóstico e os critérios originais. A implementação em uso está descrita acima.

> A cena precisa explicar por que duas pessoas honestas relataram coisas diferentes. Ao rever o posto de uma delas, a turma deve conseguir reconstruir exatamente o que estava ao seu alcance.

### Situação anterior

Em 28 de dezembro o [Lab RA](../../bancadas.html) mantinha o projeto em revisão. Havia dois simuladores para computador. Cada um montava uma cena estática em Three.js com modelos GLB. A sala real com celulares estava desativada.

| Função atual | Comportamento | Limite para a aula |
| --- | --- | --- |
| `fotosDaCena` | O navegador usa WebGL para gerar 16 fotografias JPEG de 1200 × 800 por cenário, com as câmeras de `FOTOS`. | Sem WebGL, podem faltar as próprias imagens da observação inicial. |
| `visivel` | Testa linhas de visão para posicionar marcadores de personagens. | Um marcador visível não garante que se possam distinguir mãos, envelope, rótulo ou texto. |
| `visor360` | No confronto, a câmera gira horizontalmente a partir do centro. O professor também pode visitar as posições cadastradas. | Uma panorâmica central permite olhar em volta a partir de um ponto. Para ver o que um aparelho encobre, pode ser necessário mudar de posição. |

A imagem original tem proporção 3:2. O visor adapta a câmera ao espaço do telão. Na [câmera de perspectiva](https://threejs.org/docs/pages/PerspectiveCamera.html), o ângulo vertical e a proporção da tela são parâmetros distintos. Mesmo com a mesma posição e o mesmo ângulo vertical, uma tela mais larga pode mostrar informações adicionais nas laterais. Uma reprodução fiel precisa preservar o enquadramento.

Consulte as câmeras e o visor de cada versão em [Academia · roteiro](../js/content/cena.js), [Academia · cena](../js/scene3d.js), [Escola · roteiro](../../angulos-licenciatura/js/content/cena.js) e [Escola · cena](../../angulos-licenciatura/js/scene3d.js).

### Primeiro piloto proposto

Começar pelo balcão da Academia. Fixar um único instante e gerar as três imagens a partir da mesma cena. Preservar postura, personagens, objetos e iluminação. Mudar apenas a câmera. Repetir a verificação na secretaria da Escola com os personagens e materiais próprios daquele caso.

| Vista | Evidência que deve estar disponível | Limite a preservar |
| --- | --- | --- |
| R1 · balcão | É possível distinguir o envelope pardo nas mãos da mulher e o pote branco no balcão. | A imagem não revela o conteúdo do envelope ou do pote, nem a finalidade do encontro. |
| E2 · estagiários | O quadro e parte do balcão aparecem ao fundo. Um aluno com halteres intercepta a linha de visão. | As mãos junto ao balcão permanecem encobertas. A existência de uma entrega fica em aberto. |
| A3 · alunos | A estrutura do aparelho cobre parte do balcão e do homem de boné. É possível localizar as duas pessoas. | A imagem não permite concluir que houve compra ou ocultação deliberada. |

Sem mostrar frases, marcadores ou gabarito, peça a observadores independentes que descrevam cada vista e assinalem onde viram cada detalhe. Depois, compare as respostas com as frases programadas para a câmera. Se o objeto que deveria estar visível for irreconhecível, ajuste a cena antes de avaliar o aluno. Preserve os bloqueios intencionais.

### Arquitetura proposta para a retomada

1. **Preparação.** Depois de validar as três vistas, gerar previamente as 16 fotos de cada cenário a partir de uma única cena por caso. Guardar junto de cada conjunto a versão da cena, as câmeras, a identificação dos personagens e as coordenadas dos marcadores.
2. **Coerência da partida.** O simulador sorteia nomes e idades. Há nomes nos quadros e nas planilhas. Para o piloto, usar um elenco fixo em fotos, documentos e telão. Para recuperar o sorteio, selecionar um conjunto compatível ou compor as inscrições variáveis antes da distribuição. Evitar que a ficha e a imagem identifiquem pessoas diferentes.
3. **Observação.** Entregar ao celular a foto correspondente ao aluno. Liberar as outras vistas do papel na etapa de grupo. Manter o relato entre grupos sem anexar as imagens de origem.
4. **Confronto.** Projetar primeiro o arquivo recebido pelo aluno, inteiro, com margens quando necessário. Em seguida, comparar R1, E2 e A3 lado a lado. Só então abrir a exploração em 360° e as visitas às câmeras. Identificar claramente quando a turma passa da foto original à visão ampliada.
5. **Alternativa sem WebGL.** Permitir que o professor conclua a discussão no telão com as mesmas fotografias e um esquema dos postos, mesmo se o visor 3D falhar. Para navegação panorâmica a partir de vários lugares sem uma cena 3D ao vivo, produzir uma panorâmica por posição necessária.

### Como verificar antes de retomar

- [ ] Conferir as três vistas do piloto sem legendas e documentar eventuais divergências por câmera.
- [ ] Comparar cada uma das 16 vistas de cada cenário com as respectivas frases, incluindo legibilidade, obstáculos, nomes, objetos e marcadores.
- [ ] Conferir a mesma foto no celular em pé, deitado e no telão. As bordas e as pistas disponíveis devem coincidir. Testar a alternativa sem WebGL.
- [ ] Ensaiar a sequência com 35 participantes simulados. Confirmar que nenhum grupo ganha acesso antecipado às imagens dos outros e que a decisão fica registrada antes da exploração.
- [ ] Testar em aparelhos físicos e validar separadamente a abertura e a sincronização de uma sala real antes de tratá-la como disponível.

Em 28/12/2026, os oito testes de [ciclo do motor](../../tests/angulos-ciclo.test.mjs) passaram nas duas versões, incluindo as 11 fases com 30, 35 e 40 alunos simulados. O navegador usado na inspeção da Academia estava sem WebGL. O teste de lógica não certifica as imagens. Para repetir a verificação do motor a partir da raiz do repositório, execute `node --test tests/angulos-ciclo.test.mjs`. Ao usar o [roteiro de teste no navegador](../../tests/angulos-browser-qa.mjs), confira a entrada da Academia. O endereço direto é `/angulos/simulador/?cena=academia`. Sem esse parâmetro, a página exibe primeiro a seleção de cenários.

[Voltar ao guia do professor](GUIA.md)
