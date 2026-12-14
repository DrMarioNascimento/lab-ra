# TR Lab v0.1.1 · Modo Individual

Primeira implementação executável para revisão. O arquivo `index.html` é autossuficiente; não precisa instalar dependências de execução nem configurar Firebase. O navegador precisa permitir execução de JavaScript. Para uso em smartphone, especialmente iPhone, hospedar em HTTPS; visualizadores de arquivos podem não executar HTML. O funcionamento da sessão é local, uma vez carregada a página.

- `GDD_TR_Lab_v1.0.md`: projeto consolidado, requisitos, protocolos, arquitetura do futuro grupo e limitações.
- `RELATORIO_QA.md`: evidências dos testes iniciais e itens ainda não homologados.
- `index.html`: versão individual.
- `engine.js`, `app.js`, `style.css`, `index.template.html`, `build.py`: fontes editáveis.
- `test-engine.js`, `test-ui.py`, `test-ui-protocols.py`: testes de motor e de interface com respostas sintéticas.
- `preview-report.png`: captura real do relatório de demonstração em viewport móvel.

No aplicativo, selecione **Explorar relatório de exemplo** para visualizar as orelhas e subabas; não é uma avaliação real. Os demais recursos podem ser usados após a preparação sensorial. Não enviar resultados identificáveis de estudantes a serviços externos nesta versão. Modo em Grupo, Firebase e validação física ainda não implementados.

## Integração com o Lab-RA

Acesso individual no card **Sistemas em Corrida**, em `bancadas.html#sistemas-em-corrida`. O TR Lab é um aplicativo independente em `/tr-lab/`, sem Firebase. O retorno à bancada aparece na tela de configuração. A corrida existente e seus serviços não foram alterados. O uso educacional segue a [licença proprietária do Lab-RA](../LICENSE.md).

Modo em grupo é uma etapa distinta do GDD e ainda não está disponível; não usar dados de alunos antes dos procedimentos de piloto e validação previstos no GDD.

## v0.1.1 — acabamento visual

Elevação em camadas, superfícies com reflexos, botões pressionáveis, indicadores volumétricos, esferas nos gráficos, preenchimentos de barras e navegação fixa no relatório. A profundidade é exclusivamente visual, sem perspectiva ou alteração de dados; os gráficos mantêm escala frontal. A apresentação experimental durante o teste permanece neutra e sem esses efeitos. Executar `npm test` para os testes de motor e as verificações geométricas dos gráficos. A captura `preview-report.png` corresponde à v0.1.0.
