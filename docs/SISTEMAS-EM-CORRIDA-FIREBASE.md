# Sistemas em Corrida — infraestrutura Firebase e publicação
**Decisão do autor: 12/12/2026.** Autor: Mário César Nascimento. Destinatário: Dot/Codex.

## Estado e prioridade
**Decisão mais recente do autor (12/12/2026): reutilizar o projeto Firebase do DERIVA, `deriva-32857`, em vez de criar um projeto exclusivo.** Esta decisão substitui tanto a antiga restrição de não usar Firebase quanto a proposta de criar `sistemas-em-corrida` como projeto Firebase independente. O ID `deriva-32857` foi conferido na documentação e no campo `projectId` da configuração Web do DERIVA Ética. O DERIVA já documenta uso compartilhado de Authentication e Firestore com coleções distintas (`salas` e `salasEtica`). Referência: [documentação Firebase do DERIVA Ética](https://github.com/DrMarioNascimento/Etica/blob/main/deriva-jornada-source/docs/FIREBASE.md). A integração foi provisionada no projeto existente. Não criar outro projeto nem excluir recursos do DERIVA.

A versão histórica anterior à migração, entregue em `sistemas-em-corrida-integracao.zip` contém React/TanStack, motor em `src/lib/organismo/model.ts`, transporte anterior em `src/lib/organismo/sala.functions.ts` (SQL e funções de servidor), GLB original em `public/organismo/corredor.glb` e testes do motor. Recuperar a versão mais recente antes de migrar; não reconstruir o motor nem substituir ativos aprovados. Preservar o transporte anterior em histórico/branch até validar o novo.

## Identidade e hospedagem
- Nome de exibição: **Sistemas em Corrida**.
- Projeto Firebase compartilhado: `deriva-32857` (DERIVA).
- Aplicativo Web próprio dentro do projeto compartilhado: `Sistemas em Corrida Web` (registrar somente se não existir).
- Coleção Firestore em uso: `salasCorrida`; nunca usar `salas` ou `salasEtica` para o novo jogo. Se necessário, configuração docente própria `config/corrida-mestres`, sem copiar listas de outras edições automaticamente.
- Repositório: `DrMarioNascimento/lab-ra`, código em `sistemas-em-corrida-source/` e versão publicada em `sistemas-em-corrida/`.
- Endereço público confirmado: `https://lab-ra.dragongames.dev.br/sistemas-em-corrida/`. O CNAME vigente do Lab-RA é `lab-ra.dragongames.dev.br`. Não alterar CNAME, DNS raiz ou projetos vizinhos.
- Firebase para backend (sincronização e autenticação), não para endereço público. Não ativar Firebase Hosting por padrão. Adaptar a compilação para frontend estático no GitHub Pages, eliminando dependência de funções TanStack no cliente publicado, ou documentar uma alternativa compatível antes de trocar hospedagem.
- Card existente: `bancadas.html#sistemas-em-corrida`. Só habilitar o botão de acesso após publicação e validação. A URL direta está ativa; o card permanece desabilitado enquanto falta a corrida completa no ambiente publicado.

## Verificação de 12/12/2026

- **Emulador:** corrida completa com Mesa, oito sessões de grupo independentes e telão. Chegada de 10 km confirmada no modo 8×.
- **Site publicado:** login Google da Mesa, entrada dos oito grupos simulados, votação e sincronização do telão confirmados em HTTPS. A votação usa pluralidade para a distância e mediana para o ritmo; em caso de empate na distância, há nova votação. Há medição de uso do Firestore no lobby, não durante a corrida.
- **Pendente:** observar a largada e a chegada em HTTPS e medir o uso do Firestore com a corrida em andamento antes de liberar o card. A Mesa deve permanecer visível: o jogo pausa a prova se a aba for para segundo plano. Teste com dispositivos físicos e uso em turma não foram comprovados.

Veja o [README da versão publicada](../sistemas-em-corrida-source/README.md), o [roteiro de aceite](../sistemas-em-corrida-source/docs/ACEITE-FIRESTORE.md) e os [resultados do teste local](../sistemas-em-corrida-source/docs/RESULTADOS-FIRESTORE-LOCAL.md).

## Referência de provisionamento e manutenção
Usar o plugin oficial Firebase para Codex ou CLI autenticada na conta do autor. Conferir o projeto **já existente** `deriva-32857`, o plano, os serviços ativos, as cotas, os aplicativos e as regras implantadas. Reaproveitar Authentication (Google para professor autorizado e identidade anônima para participantes/telão). Acrescentar o domínio autorizado `lab-ra.dragongames.dev.br` se necessário, sem retirar domínios existentes. A proposta inicial é aproveitar o Firestore já utilizado pelo DERIVA com coleção e documentos próprios; avaliar a frequência de sincronização e o consumo agregado de cotas antes da liberação. Realtime Database no mesmo projeto é alternativa técnica somente se a auditoria justificar e se houver capacidade disponível, com caminhos e regras próprios. Não mudar o plano ou ativar faturamento/Analytics sem autorização. Não criar novo projeto Firebase, nem transferir ou apagar dados do DERIVA.

Comandos de referência, após login autorizado:
```sh
firebase projects:list
firebase apps:list --project deriva-32857
# Somente se não houver um aplicativo Web próprio de Sistemas em Corrida:
firebase apps:create WEB "Sistemas em Corrida Web" --project deriva-32857
# Usar o ID real retornado:
firebase apps:sdkconfig WEB APP_ID_REAL --project deriva-32857
```

Antes de editar regras, recuperar e versionar a versão realmente implantada. Acrescentar exclusivamente os blocos específicos de Corrida; não substituir as regras globais pelas de um arquivo local nem alterar as permissões de `salas`, `salasEtica`, `casosEtica`, `config/etica-mestres` ou demais coleções existentes. Revisar também regras amplas e sobrepostas que possam conceder acesso indesejado ao novo namespace. Testar a regressão das edições do DERIVA antes e depois de qualquer implantação. Não publicar credenciais administrativas, tokens, chaves de conta de serviço nem dados pessoais. Configuração Web pública do SDK não substitui regras de acesso.

## Contrato de sincronização
A Mesa permanece a autoridade do estado fisiológico. Manter o código de quatro caracteres como entrada, não como credencial de administrador. Projetar caminhos separados por sala e por papel: metadados/associações, projeção pública (telão), leituras privadas por grupo, comandos de cada grupo, urna e estado exclusivo da Mesa. Exigir autenticação e associação válida para cada leitura/escrita. A Mesa autenticada e autorizada cria/encerra salas; alunos só alteram comandos e voto do seu grupo; telão somente lê a projeção pública. Não colocar o estado integral, tokens privados ou UID de professor em nó legível publicamente. No Firestore, separar a projeção pública dos documentos privados: a leitura autorizada de um documento revela seus campos, portanto não misturar dados privados no documento do telão. Se RTDB for adotado, restringir também a leitura de pais para não conceder acesso indireto aos filhos. Garantir posse exclusiva de cada grupo, transações para disputa de vaga, reconexão, revogação, prevenção de sobrescritas, épocas de votação e validação de faixas. Não usar regras globais públicas. O professor deve ser autorizado por critério verificável do lado das regras, não só pela interface.

O piloto só assume grupos sem comando manual; o ambiente altera a fisiologia, não diretamente a pontuação. Preservar oito grupos, telão 16:9, GLB, votação, VO₂, ganho sensorial, noradrenalina e condições ambientais. Manter ensaio local sem rede. Não armazenar dados reais de saúde/alunos; usar identificadores de sessão e dados simulados. Definir expiração/limpeza somente das salas de Corrida, agregar e limitar a frequência de snapshots de rede (independente do passo fisiológico e da renderização local), estimar leituras/escritas e testar tráfego em aula a 2×, 3×, 5× e 8× respeitando as cotas compartilhadas com o DERIVA. Não gravar cada frame de animação no banco.

## Critérios de liberação
1. Confirmar o projeto existente `deriva-32857`, o app próprio de Corrida, o banco e o domínio autorizado; registrar identificadores públicos no relatório de integração e nunca segredos.
2. Testar regras com Emulator Suite: acesso anônimo não associado negado, grupo A não escreve nem lê dados privados de B, telão não escreve, professor não autorizado não cria sala, concorrência/revogação e votação corretas. Confirmar ausência de acesso indevido entre Corrida, `salas` e `salasEtica` e ausência de regressão do DERIVA. Validar consumo compartilhado de cotas.
3. Compilar o aplicativo e executar os testes de regressão fisiológica; preservar resultados e limites da validação anterior.
4. Realizar prova completa com Mesa, oito dispositivos/grupos e telão (ou sessões independentes automatizadas, claramente distinguidas de aparelhos físicos), incluir desconexão/reconexão e perturbações ambientais.
5. Validar TV 16:9, smartphone, direção do GLB, ritmo em min/km e km/h, distância restante e percorrida, VO₂ e telas especializadas.
6. Publicar no Lab-RA, conferir URL HTTPS e vincular card. Atualizar GDD, README e licença autoral; não declarar conclusão enquanto houver bloqueios.

Referências oficiais:
- https://firebase.google.com/docs/cli
- https://firebase.google.com/docs/firestore/quickstart
- https://firebase.google.com/docs/firestore/security/get-started
- https://firebase.google.com/docs/database/web/start
- https://firebase.google.com/docs/database/security/
- https://firebase.google.com/docs/emulator-suite
