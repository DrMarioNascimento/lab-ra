# Sistemas em Corrida — infraestrutura Firebase e publicação
**Decisão do autor: 12/12/2026.** Autor: Mário César Nascimento. Destinatário: Dot/Codex.

## Estado e prioridade
O autor autorizou a adoção de um projeto Firebase exclusivo para Sistemas em Corrida. Esta decisão substitui a restrição anterior de não usar Firebase para este jogo, sem modificar os outros projetos. A criação do projeto remoto **ainda não foi realizada**: esta sessão não dispõe de ferramenta Firebase autenticada. Não há ID, App ID, URL do banco ou configuração SDK confirmados. Não apresentar os recursos abaixo como provisionados.

A versão integrada entregue em `sistemas-em-corrida-integracao.zip` contém React/TanStack, motor em `src/lib/organismo/model.ts`, transporte atual em `src/lib/organismo/sala.functions.ts` (SQL e funções de servidor), GLB original em `public/organismo/corredor.glb` e testes do motor. Recuperar a versão mais recente antes de migrar; não reconstruir o motor nem substituir ativos aprovados. Preservar o transporte anterior em histórico/branch até validar o novo.

## Identidade e hospedagem
- Nome de exibição: **Sistemas em Corrida**.
- ID pretendido: `sistemas-em-corrida`; confirmar disponibilidade global e conta proprietária; se indisponível, usar `sistemas-em-corrida-mcn` ou outro identificador exclusivo.
- Aplicativo Web: `Sistemas em Corrida Web`.
- Repositório: `DrMarioNascimento/lab-ra`, pasta planejada `sistemas-em-corrida/`.
- Endereço público proposto: `https://lab-ra.dragongames.dev.br/sistemas-em-corrida/`. O CNAME vigente do Lab-RA é `lab-ra.dragongames.dev.br`. Não alterar CNAME, DNS raiz ou projetos vizinhos.
- Firebase para backend (sincronização e autenticação), não para endereço público. Não ativar Firebase Hosting por padrão. Adaptar a compilação para frontend estático no GitHub Pages, eliminando dependência de funções TanStack no cliente publicado, ou documentar uma alternativa compatível antes de trocar hospedagem.
- Card existente: `bancadas.html#sistemas-em-corrida`. Só habilitar o botão de acesso após publicação e validação. Endereço acima é planejado, não confirmado ativo.

## Provisionamento pelo Dot/Codex
Usar o plugin oficial Firebase para Codex ou CLI autenticada na conta do autor. Consultar primeiro `firebase projects:list`; se houver projeto correto, reutilizá-lo, sem criar duplicata. Se não houver, criar projeto exclusivo, de preferência plano Spark sem habilitar faturamento/Analytics sem necessidade. Registrar o app Web, configurar Firebase Authentication (Google para professor autorizado e identidade anônima para participantes/telão), Realtime Database em modo bloqueado e domínio autorizado `lab-ra.dragongames.dev.br`. Selecionar região efetivamente disponível e conferir limites/latência; não vincular recursos de Ética, Dragon ou Fisiologia Interativa.

Comandos de referência, apenas após login autorizado e verificação de inexistência:
```sh
firebase projects:list
firebase projects:create sistemas-em-corrida --display-name "Sistemas em Corrida"
firebase apps:create WEB "Sistemas em Corrida Web" --project sistemas-em-corrida
firebase apps:list --project sistemas-em-corrida
# Usar o ID real retornado:
firebase apps:sdkconfig WEB APP_ID_REAL --project sistemas-em-corrida
```
Se o ID escolhido for outro, substituir nos comandos. Criar a instância Realtime Database e os provedores Auth pelo console ou mecanismo suportado. Não publicar credenciais administrativas, tokens, chaves de conta de serviço nem dados pessoais. Configuração Web pública do SDK não substitui regras de acesso.

## Contrato de sincronização
A Mesa permanece a autoridade do estado fisiológico. Manter o código de quatro caracteres como entrada, não como credencial de administrador. Projetar caminhos separados por sala e por papel: metadados/associações, projeção pública (telão), leituras privadas por grupo, comandos de cada grupo, urna e estado exclusivo da Mesa. Exigir autenticação e associação válida para cada leitura/escrita. A Mesa autenticada e autorizada cria/encerra salas; alunos só alteram comandos e voto do seu grupo; telão somente lê a projeção pública. Não colocar o estado integral, tokens privados ou UID de professor em nó legível publicamente. Restringir a leitura de pais em RTDB para não conceder acesso indireto aos filhos. Garantir posse exclusiva de cada grupo, transações para disputa de vaga, reconexão, revogação, prevenção de sobrescritas, épocas de votação e validação de faixas. Não usar regras globais públicas. O professor deve ser autorizado por critério verificável do lado das regras, não só pela interface.

O piloto só assume grupos sem comando manual; o ambiente altera a fisiologia, não diretamente a pontuação. Preservar oito grupos, telão 16:9, GLB, votação, VO₂, ganho sensorial, noradrenalina e condições ambientais. Manter ensaio local sem rede. Não armazenar dados reais de saúde/alunos; usar identificadores de sessão e dados simulados. Definir expiração/limpeza de salas, reduzir frequência de snapshots e testar tráfego em aula a 2×, 3×, 5× e 8× respeitando as cotas do plano.

## Critérios de liberação
1. Confirmar projeto, app, banco e domínio autorizado reais; registrar identificadores públicos no relatório de integração e nunca segredos.
2. Testar regras com Emulator Suite: acesso anônimo não associado negado, grupo A não escreve nem lê dados privados de B, telão não escreve, professor não autorizado não cria sala, concorrência/revogação e votação corretas.
3. Compilar o aplicativo e executar os testes de regressão fisiológica; preservar resultados e limites da validação anterior.
4. Realizar prova completa com Mesa, oito dispositivos/grupos e telão (ou sessões independentes automatizadas, claramente distinguidas de aparelhos físicos), incluir desconexão/reconexão e perturbações ambientais.
5. Validar TV 16:9, smartphone, direção do GLB, ritmo em min/km e km/h, distância restante e percorrida, VO₂ e telas especializadas.
6. Publicar no Lab-RA, conferir URL HTTPS e vincular card. Atualizar GDD, README e licença autoral; não declarar conclusão enquanto houver bloqueios.

Referências oficiais:
- https://firebase.google.com/docs/cli
- https://firebase.google.com/docs/database/web/start
- https://firebase.google.com/docs/database/security/
- https://firebase.google.com/docs/emulator-suite
