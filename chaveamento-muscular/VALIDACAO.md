# Verificação do Chaveamento Muscular 1.0.0

**13/12/2026 · evidências separadas por escopo.**

Esta versão passou pelas baterias abaixo. Simulação não representa experiência de pessoas, aprendizagem medida ou certificação clínica. As notas do GDD original não foram reutilizadas como resultado do código atual.

## Resultados executados

| Escopo | Resultado | Evidência |
|---|---:|---|
| Motor e banco | 29.272 assertivas; 25 cenários principais, além das baterias C1 | [Motor/C1](qa/evidencias/motor-c1.json) |
| Regras de referência do DERIVA | 35/35 provas | [Regras](qa/evidencias/regras-referencia.json) |
| Transporte real no emulador | 14/14 cenários; 35 clientes; nove questões até o fim | [Rede](qa/evidencias/rede-35-clientes.json) |
| Interface, quatro equipes | Dez alunos em contextos independentes, professor e telão; cinco questões; 257 verificações | [Interface 4](qa/evidencias/interface-4-equipes.json) |
| Interface, confirmação com oito equipes | Dez alunos em novos contextos, professor e telão; oito questões; 383 verificações | [Interface 8](qa/evidencias/interface-8-equipes.json) |
| C2 docente | Dez sessões independentes; 52 questões e 208 oportunidades auditadas | [Docente](qa/evidencias/docente.json) |
| Reação | Onze verificações, duas etapas, toque/teclado, pausa/retomada e indisponibilidade | [Reação](qa/evidencias/reacao.json) |
| Serviço real | Domínio autorizado e autenticação anônima ativos; lista docente/criação negadas ao anônimo | [Produção: permissões](qa/evidencias/producao-permissoes.json) |
| Catálogo Lab-RA | Cinco testes existentes passaram, incluindo caminhos e integridade dos materiais | node --test tests/biblioteca.test.mjs |

Os ensaios completos da interface terminaram sem exceções JavaScript. O prazo de noventa segundos nas baterias instrumentadas permite conferir cada passo, com fechamento manual. O transporte também testa a condução automática e os limites temporais do motor.

## C1 — jogador

Cinco parcelas fixadas antes da bateria: envio aceito; alternativa que muda o acerto pessoal e a proporção do time; efeito da resposta efetivamente enviada; quatro tipos cognitivos respondidos; devolutiva que identifica escolha ou ausência. O contrafactual duplica o estado e altera somente a resposta do perfil.

Dez perfis independentes por tamanho de chave e por bateria. Acertos, erros e omissões são programados; não se inventam satisfação ou aprendizagem. O professor não é um papel jogável: C1 não se aplica à condução, que tem C2 própria.

| Bateria | 4 equipes | 8 equipes | Corte |
|---|---:|---:|---|
| Linha de base | 4,9464285714 | 4,9595959596 | > 4 |
| Repetição das mesmas condições | 4,9464285714 | 4,9595959596 | > 4 |
| Confirmação com novas sementes e percurso curto | 4,8500000000 | 4,9428571429 | > 4 |

Notas individuais, na ordem dos dez perfis:

- Base/reteste, quatro equipes: 5; 5; 5; 5; 4,75; 5; 5; 5; 5; 4,7142857143.
- Base/reteste, oito equipes: 5; 5; 5; 5; 4,7777777778; 5; 5; 5; 5; 4,8181818182.
- Confirmação, quatro equipes: 5; 5; 5; 5; 4,25; 5; 5; 5; 5; 4,25.
- Confirmação, oito equipes: 5; 5; 5; 5; 4,7142857143; 5; 5; 5; 5; 4,7142857143.

Comparações de corte usam valores sem arredondamento. A rotina verificar.mjs gera também os rastros por questão.

## C2 — participante e professor separados

| Papel | Notas individuais | Média exata | Corte |
|---|---|---:|---|
| Participante, confirmação | 10; 10; 10; 10; 10; 10; 10; 10; 10; 10 | 10/10 | > 9 |
| Professor, dez sessões | 10; 10; 10; 10; 10; 10; 10; 10; 10; 10 | 10/10 | > 9 |

A ficha do [participante](qa/evidencias/participante-c2.json) liga os dez itens a interface, regras e transporte. Foram observados seleção sem envio, confirmação aceita, conservação após recarga, devolutiva correspondente à escolha, histórico completo e telas de 320–430 px. Unicidade e isolamento também são demonstrados pelas provas de transporte com 35 clientes e pelas negativas de regras.

A ficha [docente](qa/DOCENTE-C2.md) usa dez contextos/salas próprios, cada um com quatro alunos por SDK. As larguras 320, 390, 430, 1280 e 1360 px aparecem duas vezes. As 52 questões produziram 198 envios, 188 acertos, dez erros e dez omissões; os balanços foram comparados a um livro independente de envios.

Telão é uma superfície pública, não um jogador. Sua apresentação foi conferida, inclusive ausência de controles docentes, convite, questões, confrontos e balanço. Não recebe uma nota fictícia de participação.

## Correções durante a execução

1. Configuração: uma alteração tardia do campo de alunos podia reaplicar a sugestão e substituir perguntas/prazo escolhidos. A adaptação automática ficou vinculada à mudança do tempo disponível; a escolha explícita foi preservada e retestada.
2. Percurso de dez minutos: acrescentados vinte segundos ao seletor e alinhados cálculo e devolutiva.
3. Pausa: o motor registra intervalos ativos. Uma resposta realmente confirmada no servidor antes da pausa, entregue por listener atrasado durante a pausa, permanece válida; envio originado na pausa continua rejeitado.
4. Encerramento: participante elegível retirado consegue recuperar o próprio balanço, sem reativação ou mudança de pontuação.
5. Reação: retomada reabilita o controle; troca de aba/conexão cancela timers; respostas assíncronas não acessam um objeto descartado após mudança de fase; tentativa inválida não vira zero.
6. Interface: título acessível separado, foco dos controles preservado, opções estáticas alinhadas e campos móveis legíveis.
7. Docente em 320 px: seletor de equipe abaixo de 44 px foi corrigido. O reteste encontrou overflow de três pixels no convite; a grade e o código foram ajustados. Depois disso, as dez sessões completas passaram.

Os dois diagnósticos docentes interrompidos estão preservados em qa/evidencias. Itens ainda não executados nesses diagnósticos ficaram pendentes, sem nota inventada.

## Segurança, privacidade e finalização

As regras testadas impedem que um aluno crie a sala, altere pontuação/estado, leia a memória privada, consulte a visão alheia ou modifique a lista docente. Requisições usam UID próprio e timestamp atribuído pelo servidor. A retomada revoga a aba docente anterior.

Na verificação real, a tentativa anônima usou os mesmos campos da aplicação e recebeu PERMISSION_DENIED. Nenhuma sala foi criada. A identidade anônima descartável do teste foi apagada; tokens não foram gravados no relatório.

O fechamento identifica motivo, dados e limites; separa erro de omissão; preserva respostas após recarga; não cria campeão para chave incompleta; mostra equipes no telão e histórico pessoal no aparelho. O CSV funciona e omite apelidos/UIDs. A reflexão opcional não bloqueia a saída.

## Limites precisos

- As partidas multicliente e o login Google docente foram exercitados no emulador com SDK real e identidades fictícias. Não foi feito login Google docente de produção.
- Em produção foram conferidos domínio, autenticação anônima e negativas de permissão, além da publicação estática registrada na entrega.
- Chromium com larguras móveis não equivale a iPhone/Android físico. Não se realizou uma aula na rede da universidade, nem teste de projeção em TV física.
- Não houve observação de alunos reais. Engajamento, compreensão percebida e interesse em repetir continuam sem medida humana.
- A régua ponderada de produção não recebeu uma nota global de 95/100; não se preencheram eixos subjetivos com resultados automáticos.
- O tempo de reação é recreativo e depende do aparelho. O material estático não é um sistema de exame com gabarito secreto.

Não foi necessária nova autorização para publicar: o pedido do autor autorizou implementação e publicação no Lab-RA; o acesso ao repositório estava disponível. Não foram alteradas regras, contas docentes, provedores, domínios ou serviços pagos.

