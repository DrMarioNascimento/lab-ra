# LAB-RA — biblioteca e experimentação

## Salas e relatórios temporários

No projeto de demonstração do DERIVA, Íon Race, Chaveamento Muscular, OSTEON, VAR do Coração e VAR do Fôlego usam coleções `salas-…` separadas. Sistemas em Corrida mantém `salasCorrida` e a lista de professores própria. O Mosaico Loop preserva a sala com mestre em `mosaico` no projeto próprio.

No próximo acesso do responsável, o jogo apaga suas salas com mais de uma hora sem atividade e os registros das partidas correspondentes. Uma sessão conectada envia sinais periódicos. Se quiser guardar resultados, exporte os relatórios antes de sair. A verificação usa o próprio navegador e o Firestore, sem serviço agendado.


## Identidade editorial — 14/12/2026

**Assinatura institucional:** © Prof. Mário César Nascimento, PhD · Lab-RA. Nos jogos expressamente vinculados ao **Universo MOSAICO**, acrescenta-se a identidade **Studio Dragon Games · Universo MOSAICO · Criação e Desenvolvimento**, mantendo a identificação disciplinar e a autoria específica de cada obra. O selo não se aplica automaticamente a outros simuladores ou jogos.

As titularidades, autorizações, restrições, referências e créditos existentes permanecem inalterados.

## Disponibilidade e novidades — 24 de outubro de 2026

**Biblioteca de experimentação**, com entradas em [bancadas.html](https://lab-ra.dragongames.dev.br/bancadas.html). As nove bancadas de Fisiologia usam os caminhos atuais em `biblioteca/fisiologia/`: célula, potencial de membrana, Starling, junção neuromuscular, músculo/sarcômero, osso vivo, coração, retorno venoso e pleura.

Para os materiais educacionais disponíveis ao público, o [portal de Fisiologia](https://fisiologia.drmarionascimento.com.br/) é a referência principal. As cópias locais de jogos conservam o estágio e as restrições da origem. Antigos atalhos de experiências retiradas não são contabilizados como atividades novas. Esta biblioteca não libera jogos fechados.

[Ver todos os recursos públicos](https://www.drmarionascimento.com.br/#acesso-publico). O acesso respeita [LICENSE.md](LICENSE.md).

## Contexto técnico — registro de 19 de outubro de 2026

Biblioteca pessoal de experimentação em [bancadas.html](bancadas.html), com cópias locais de Dragon Games e Fisiologia. A origem e a revisão de cada cópia estão em [biblioteca/origens.json](biblioteca/origens.json). Atualizar o projeto de origem não atualiza automaticamente estas cópias; confira a procedência antes de sincronizar. Os jogos continuam em testes internos.

## Ambiente de experimentação

Este repositório reúne materiais de estudo e experimentação. A disponibilidade de uma bancada de um jogo não representa lançamento público nem abertura para participação externa. Os materiais educacionais de Fisiologia permanecem acessíveis nos projetos de origem, conforme suas condições próprias.

Portal do autor: https://www.drmarionascimento.com.br/ · Dragon Games: https://dragongames.dev.br/


**Aprender pesquisa fazendo pesquisa.**
*Fazendo, errando e criando!*

[Abra a biblioteca](https://lab-ra.dragongames.dev.br/bancadas.html).

Ambiente pessoal de criação, teste e acompanhamento. O medalhão e a célula animada são decorativos, sem navegação. As listas usam Prólogo e Capítulo, sem numeração automática.

Dois conjuntos: Dragon Games, por história e versão, e Fisiologia, por unidade. As cópias em `biblioteca/` são locais e não carregam código ou modelos dos sites de origem. Serviços de RA e bibliotecas CDN utilizados pelos componentes continuam sendo dependências externas.

As versões de referência e a correspondência dos acessos estão em [biblioteca/origens.json](biblioteca/origens.json). O retorno dos módulos de Fisiologia foi adaptado para esta biblioteca. As maquetes de Carro-Forte e VestChip têm entradas próprias de estudo, com peças liberadas, fora das partidas. Os projetos de origem não são alterados.

Experimentos antigos foram retirados; alguns endereços antigos permanecem como atalhos de compatibilidade, sem manter o código dos experimentos. Corpo em ação não integra a biblioteca atual porque permanece exclusivo do LAB-RA e foi retirado conforme o escopo desta renovação.

Direitos autorais e restrições: [LICENSE.md](LICENSE.md). As licenças de bibliotecas copiadas acompanham seus arquivos.

## Conferência

`npm test` executa os testes da biblioteca e os motores independentes de Starling e junção neuromuscular. Testes copiados da Fisiologia que exigem a interface dos Tutores pertencem ao projeto de origem e não fazem parte deste comando. As telas de estudo de modelos GLB permitem inspeção e RA; não reproduzem a pontuação nem as etapas narrativas da partida. Os testes de câmera exigem aparelho compatível.

## Estado das verificações técnicas — 24 de outubro de 2026

A divergência de integridade foi reconciliada com o projeto de origem. Dez arquivos atualizados e dois arquivos novos foram comparados, byte a byte pelo identificador Git, com a revisão `b4087965d55256d0a73a852ddb179a0129be4ad7` de `fisiologia-interativa`. O manifesto registra os hashes correspondentes; `biblioteca/origens.json` preserva as referências anteriores e documenta esta atualização por arquivo.

Tambiém foram reconciliadas oito adaptações documentais de 19/10: notas de procedência, domínio atualizado e caminhos para a licença preservada. A reversão apenas dessas adaptações reproduz exatamente os textos da origem registrada. O manifesto inclui essas cópias adaptadas, identificadas em `origens.json`.

O teste de integridade continua obrigatório e verifica os 588 arquivos registrados. Os resultados de cada revisão estão no [workflow de testes](https://github.com/DrMarioNascimento/lab-ra/actions). Testes automáticos não substituem inspeção visual, câmera/RA em aparelho compatível nem login Google real. Essas verificações interativas não foram repetidas nesta revisão porque a conexão do navegador estava indisponível.

## RA dos jogos — 25/10/2026

Sincronizados textos dinâmicos com relevo, clima das cenas externas da Casa da Costa e da Torre de Continuidade e preservação das animações de investigação. Confira biblioteca/dragon/RA-VOLUME-MOVIMENTO.md. A validação com câmera em iPhone e Android físicos permanece pendente.
## RA de fisiologia — 25/10/2026

Sincronizada a revisão 5de49509f8c214dc1a0108a8feb9b20fda3e43b7 do Fisiologia Interativa: textos e placas extrudados e 27 modelos animados com pares GLB/USDZ. Navegação própria do Lab-RA preservada. Validações e limites em biblioteca/fisiologia/REVISAO-VOLUME-MOVIMENTO.md.

## Auditoria da implantação

A auditoria de 25/10/2026 corrigiu relevo em objetos com vários materiais e carimbos de cache. Evidências, escopo e limites em [AUDITORIA-RA-2026-10-25.md](AUDITORIA-RA-2026-10-25.md).

## Mosaico Lastro — recuperação de 15/11/2026

A versão mais recente do Mosaico Lastro foi incorporada ao repositório em [mosaico-lastro/](mosaico-lastro/), com motor, interface, proposta e testes. [Abrir a experiência](https://lab-ra.dragongames.dev.br/mosaico-lastro/) · [Proposta completa](https://lab-ra.dragongames.dev.br/mosaico-lastro/proposta.html). O card da biblioteca passa a abrir esta cópia local. Origem e orientações em [mosaico-lastro/README.md](mosaico-lastro/README.md).

## Alostase — temporariamente congelado e Limiar Ético — acervo consolidado em 15/11/2026

[Experiências, códigos e documentação](https://lab-ra.dragongames.dev.br/alostase-arquivos/). O pacote original completo da versão 0.5, com 231 arquivos, foi preservado; o GDD recuperado inclui as seções 0.4 e 0.5 ausentes no histórico anterior. As versões atuais de [Alostase — temporariamente congelado](limiar-source/) e [Limiar Ético](limiar-etica/) seguem publicadas nos mesmos endereços. Detalhes e limites da conferência em [alostase-arquivos/README.md](alostase-arquivos/README.md).

## Chaveamento Muscular — Unidade 2 · 13/12/2026 · revisão 1.2 em 14/12/2026

[Atividade](https://lab-ra.dragongames.dev.br/chaveamento-muscular/) no [card Deriva](https://lab-ra.dragongames.dev.br/bancadas.html#chaveamento-muscular), ao lado do Íon Race. Tamanho das equipes definido pelo professor, distribuição automática equilibrada e chave com repescagem ou classificação completa, com 36 questões de excitabilidade, junção neuromuscular e contração. O professor escolhe o tempo máximo; o relógio conta desde o início, inclui pausas e encerra a sessão com o balanço alcançado. A estimativa orienta sem alterar as escolhas. Perguntas interrompidas pelo limite ficam identificadas, sem gerar omissão para quem ainda não respondeu. Código/QR, painel privado, telão e revisão pessoal. Autorização docente e regras Firebase existentes preservadas. [Proposta e uso](chaveamento-muscular/README.md) · [Análise pedagógica](docs/CHAVEAMENTO-MUSCULAR-ANALISE.md) · [Verificação](chaveamento-muscular/VALIDACAO.md).
