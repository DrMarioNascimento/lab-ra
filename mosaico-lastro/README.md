# Mosaico Homeodinâmico — a vida em processo ao longo do tempo

## Identidade editorial — 14/12/2026

**Studio Dragon Games · Universo MOSAICO** · Fisiologia Interativa. Criação e Desenvolvimento: Prof. Mário César Nascimento, PhD. Identidade de família; esta identificação não altera a autoria ou as permissões previamente registradas.

Versão funcional 0.6.0 (a 0.3.0 foi recuperada da publicação 4 em 15/11/2026 e incorporada ao repositório Lab-RA).

- [Abrir jogo](https://lab-ra.dragongames.dev.br/mosaico-lastro/)
- [Proposta completa](https://lab-ra.dragongames.dev.br/mosaico-lastro/proposta.html)
- [Card no Lab-RA](https://lab-ra.dragongames.dev.br/bancadas.html#lastro)

## Conteúdo recuperado

Campanhas de 28, 84, 180 e 365 dias, cinco cenários, 23 indicadores, 23 controles e 40 acontecimentos. Modos individual e presencial com quatro a seis equipes em uma tela compartilhada. Salvamento no navegador e em JSON, retomada, dados CSV, relatório HTML e comparação de trajetórias.

O modo por setores funciona em uma tela compartilhada; não sincroniza celulares. Campanhas salvas na prévia anterior podem ser exportadas lá e importadas nesta página. O armazenamento automático pertence ao endereço de cada site e não é transferido automaticamente entre domínios.

## Arquivos

- `index.html`, `teams.html`: experiência atual.
- `life-engine.js`, `life-content.js`, `life-app.js`, `life.css`: motor, conteúdo e interface atual.
- `proposta.html`: proposta pedagógica, variáveis, mecanismos e referências.
- `legacy.html`, `legacy-teams.html`: experiências anteriores preservadas, com seus motores e interfaces.
- `tests/`: três suítes originais com caminhos adaptados à estrutura do Lab-RA.
- `HISTORICO-ORIGINAL.md`, `VALIDACAO-0.3.md`: documentação recuperada.

## Execução e verificação

Aplicação estática sem dependências externas em execução. Sirva esta pasta por HTTP. Para verificar os motores com Node.js 20 ou superior:

```sh
cd mosaico-lastro
npm test
```

Origem verificada: commit `5802a8fcbcb9e7916ffdbd2befc8fc1dd9e4f68f` da publicação 4 do projeto original. Os 16 arquivos de execução recuperados corresponderam integralmente ao código dessa publicação antes das adaptações de navegação.

As equações e os coeficientes foram preservados. O modelo é didático e experimental; testes de software não constituem validação fisiológica. Autoria: Prof. Mário César Nascimento. Aplicam-se as condições de [LICENSE.md](../LICENSE.md).

## Versão 0.6.0 (09/12/2026), escolhas da Rotina na folga

- **Rotina na folga.** As horas de trabalho e estudo continuam sendo executadas só nos dias de atividade. Mas a carga planejada para esses dias (horas × intensidade da tarefa) invade a folga como preocupação com o trabalho (ruminação relacionada ao trabalho) e reduz a continuidade do sono da folga: −0,3 ponto por hora-intensidade (Sonnentag e Bayer 2005, PMID 16248688; Querstret e Cropley 2012, PMID 22746369; Syrek e Antoni 2017, PMID 27101340).
- **Autonomia na folga.** "Reorganizar e negociar" amortece metade dessa invasão. É um ajuste pedagógico declarado.
- **Tela.** O painel da Rotina explica esse efeito, e a continuidade do sono entrou nos indicadores ligados à Rotina, na previsão e na devolutiva do setor.
- **Versões exibidas.** O rodapé de `proposta.html` passou de 0.4 para 0.6. O cabeçalho "Proposta ampliada · versão 0.3 · 13 de novembro de 2026" foi mantido porque data o documento de proposta. As páginas `legacy*.html` são a versão histórica 0.2.

## Versão 0.5.0 (09/12/2026), estratégia da integração em todos os contextos

- **Estratégia na folga.** Antes, as três estratégias da integração só agiam nos dias de atividade; nos dias de folga (ou sem trabalho planejado) davam o mesmo resultado. Agora, na folga, **Reservar recuperação** protege e amplia o sono (até +1 h de oportunidade, teto de 10 h) e acrescenta uma desaceleração antes de dormir (+4 pontos de continuidade do sono). **Negociar a demanda** usa parte do tempo livre para adiantar pendências (até −1 ponto de pendências por dia), ao custo de manter a ativação cognitiva (+4 pontos de ativação).
- **Custos diferentes conforme o contexto (MDA).** No dia de atividade, negociar reduz a pressão e a produção; na folga, negociar mantém a ativação. A tela de planejamento mostra a tabela "Consequência de cada estratégia nesta etapa, por contexto", e a devolutiva da integração compara a etapa com as duas estratégias não escolhidas, incluindo continuidade do sono, ativação e pendências.
- **Ambiente.** "Proteção do ambiente: sombra, ventilação e menos ruído" passa a agir também em dias frescos e silenciosos: um quarto sem ventilação reduz a continuidade do sono (Fan 2023, PMID 37142023; −3 pontos).
- **Regulação.** A meditação melhora a continuidade do sono com retorno decrescente (Rusch 2019, PMID 30575050; até +3 pontos).
- **Movimento.** Sem mudança: nos dias sem sessão, "exercício por sessão" não se aplica, e distribuir atividade leve nesses dias inflaria o ganho aeróbio acima da calibração (Murias 2010). O limite é fisiológico e declarado.
- Ajustes pedagógicos declarados: as magnitudes em pontos (3, 4 e 1) são unidades didáticas dos índices 0–100, escolhidas para tornar a consequência visível sem mudar a direção dos efeitos descritos na literatura.

## Versão 0.4.0 (09/12/2026), avaliação pelas réguas C1/C2

Mudanças de interface:
- Previsão por setor.
- Pedido de revisão com motivo; substitui o antigo veto, que dava erro.
- Estratégia decidida pela integração.
- Confirmações, revisões e projeção preservadas ao recarregar.
- Uma mudança desfaz só a confirmação do setor alterado e a da integração.
- Devolutiva por setor, com a projeção aprovada comparada ao observado.
- Registro de decisões no balanço.
- Controles com pelo menos 44 px.
- Favicon e marca Homeodinâmico em todas as páginas.

Mudanças de conteúdo, com referências em `life-engine.js` e em `SOURCES`:
- Água assimétrica: Sawka 2007 (PMID 17277604) e Hew-Butler 2015 (PMID 26102445).
- Treino aeróbio calibrado: Murias 2010 (PMC2853203).
- Destreino calibrado: Coyle 1984 (PMID 6511559).
- Força: ACSM 2009 (PMID 19204579).
- Aclimatação ao calor e sua perda: Périard 2015 (PMID 25943654); Daanen 2018 (PMID 29129022).
- Cafeína tardia: Drake 2013 (PMID 24235903).
- Ruído fragmenta o sono: Basner 2014 (PMID 24183105).

Campanhas salvas na 0.3 reabrem, e suas decisões são recalculadas com o modelo atual.
