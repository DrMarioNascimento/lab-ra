# Ângulos · Plano de retomada da cena em 360°

**Academia e Escola · Revisão de 28 de dezembro de 2026 · Proposta para validação**

> A cena precisa explicar por que duas pessoas honestas relataram coisas diferentes. Ao rever o posto de uma delas, a turma deve conseguir reconstruir exatamente o que estava ao seu alcance.

## O que existe

O [Lab RA](../../bancadas.html) mantém o projeto congelado para revisão da qualidade visual. Há dois simuladores para computador. Cada um monta uma cena estática em Three.js com modelos GLB. A sala real com celulares continua desativada.

| Função atual | Comportamento | Limite para a aula |
| --- | --- | --- |
| `fotosDaCena` | O navegador usa WebGL para gerar 16 fotografias JPEG de 1200 × 800 por cenário, com as câmeras de `FOTOS`. | Sem WebGL, podem faltar as próprias imagens da observação inicial. |
| `visivel` | Testa linhas de visão para posicionar marcadores de personagens. | Um marcador visível não garante que se possam distinguir mãos, envelope, rótulo ou texto. |
| `visor360` | No confronto, a câmera gira horizontalmente a partir do centro. O professor também pode visitar as posições cadastradas. | Uma panorâmica central permite olhar em volta a partir de um ponto. Para ver o que um aparelho encobre, pode ser necessário mudar de posição. |

A imagem original tem proporção 3:2. O visor adapta a câmera ao espaço do telão. Na [câmera de perspectiva](https://threejs.org/docs/pages/PerspectiveCamera.html), o ângulo vertical e a proporção da tela são parâmetros distintos. Mesmo com a mesma posição e o mesmo ângulo vertical, uma tela mais larga pode mostrar informações adicionais nas laterais. Uma reprodução fiel precisa preservar o enquadramento.

Consulte as câmeras e o visor de cada versão em [Academia · roteiro](../js/content/cena.js), [Academia · cena](../js/scene3d.js), [Escola · roteiro](../../angulos-licenciatura/js/content/cena.js) e [Escola · cena](../../angulos-licenciatura/js/scene3d.js).

## Primeiro piloto proposto

Começar pelo balcão da Academia. Fixar um único instante e gerar as três imagens a partir da mesma cena. Preservar postura, personagens, objetos e iluminação. Mudar apenas a câmera. Repetir a verificação na secretaria da Escola com os personagens e materiais próprios daquele caso.

| Vista | Evidência que deve estar disponível | Limite a preservar |
| --- | --- | --- |
| R1 · balcão | É possível distinguir o envelope pardo nas mãos da mulher e o pote branco no balcão. | A imagem não revela o conteúdo do envelope ou do pote, nem a finalidade do encontro. |
| E2 · estagiários | O quadro e parte do balcão aparecem ao fundo. Um aluno com halteres intercepta a linha de visão. | As mãos junto ao balcão permanecem encobertas. A existência de uma entrega fica em aberto. |
| A3 · alunos | A estrutura do aparelho cobre parte do balcão e do homem de boné. É possível localizar as duas pessoas. | A imagem não permite concluir que houve compra ou ocultação deliberada. |

Sem mostrar frases, marcadores ou gabarito, peça a observadores independentes que descrevam cada vista e assinalem onde viram cada detalhe. Depois, compare as respostas com as frases programadas para a câmera. Se o objeto que deveria estar visível for irreconhecível, ajuste a cena antes de avaliar o aluno. Preserve os bloqueios intencionais.

## Arquitetura proposta para a retomada

1. **Preparação.** Depois de validar as três vistas, gerar previamente as 16 fotos de cada cenário a partir de uma única cena por caso. Guardar junto de cada conjunto a versão da cena, as câmeras, a identificação dos personagens e as coordenadas dos marcadores.
2. **Coerência da partida.** O simulador sorteia nomes e idades. Há nomes nos quadros e nas planilhas. Para o piloto, usar um elenco fixo em fotos, documentos e telão. Para recuperar o sorteio, selecionar um conjunto compatível ou compor as inscrições variáveis antes da distribuição. Evitar que a ficha e a imagem identifiquem pessoas diferentes.
3. **Observação.** Entregar ao celular a foto correspondente ao aluno. Liberar as outras vistas do papel na etapa de grupo. Manter o relato entre grupos sem anexar as imagens de origem.
4. **Confronto.** Projetar primeiro o arquivo recebido pelo aluno, inteiro, com margens quando necessário. Em seguida, comparar R1, E2 e A3 lado a lado. Só então abrir a exploração em 360° e as visitas às câmeras. Identificar claramente quando a turma passa da foto original à visão ampliada.
5. **Alternativa sem WebGL.** Permitir que o professor conclua a discussão no telão com as mesmas fotografias e um esquema dos postos, mesmo se o visor 3D falhar. Para navegação panorâmica a partir de vários lugares sem uma cena 3D ao vivo, produzir uma panorâmica por posição necessária.

## Como verificar antes de retomar

- [ ] Conferir as três vistas do piloto sem legendas e documentar eventuais divergências por câmera.
- [ ] Comparar cada uma das 16 vistas de cada cenário com as respectivas frases, incluindo legibilidade, obstáculos, nomes, objetos e marcadores.
- [ ] Conferir a mesma foto no celular em pé, deitado e no telão. As bordas e as pistas disponíveis devem coincidir. Testar a alternativa sem WebGL.
- [ ] Ensaiar a sequência com 35 participantes simulados. Confirmar que nenhum grupo ganha acesso antecipado às imagens dos outros e que a decisão fica registrada antes da exploração.
- [ ] Testar em aparelhos físicos e validar separadamente a abertura e a sincronização de uma sala real antes de tratá-la como disponível.

Em 28/12/2026, os oito testes de [ciclo do motor](../../tests/angulos-ciclo.test.mjs) passaram nas duas versões, incluindo as 11 fases com 30, 35 e 40 alunos simulados. O navegador usado na inspeção da Academia estava sem WebGL. O teste de lógica não certifica as imagens. Para repetir a verificação do motor a partir da raiz do repositório, execute `node --test tests/angulos-ciclo.test.mjs`. Ao usar o [roteiro de teste no navegador](../../tests/angulos-browser-qa.mjs), confira a entrada da Academia. O endereço direto é `/angulos/simulador/?cena=academia`. Sem esse parâmetro, a página exibe primeiro a seleção de cenários.

[Voltar ao guia do professor](GUIA.md)
