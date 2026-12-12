# Regras Firestore de Sistemas em Corrida

As regras neste diretório são candidatas para teste, não o arquivo integral de produção. A publicação exige recuperar a revisão implantada de `deriva-32857`, guardar seu identificador/snapshot fora do repositório público e aplicar apenas o bloco marcado, sem substituir as regras de DERIVA. Uma regra ampla existente é permissiva por união: um `allow false` mais específico não a cancela. Verifique manualmente os padrões de caminhos que alcançam `salasCorrida` e `config/corrida-mestres` antes de testar ou implantar. Não abrir dados de produção para testar.

Use o emulador com projeto fictício `demo-corrida-rules` e identidades fictícias. A suíte de integração com DERIVA deve comparar o resultado de acesso em um conjunto de fixtures de `salas` e `salasEtica` antes e depois da composição. Também valide o jogo real em HTTPS com uma sala nova de teste depois que as regras estiverem prontas e antes de liberar o card.

Os custos do Firestore incluem os documentos lidos pelas regras (`get`, `exists`, `getAfter`), mesmo em pedidos negados; listeners reavaliam condições quando documentos dos quais dependem mudam. Separe autorização e projeções dinâmicas para não invalidar os listeners em cada quadro. Meça uso do projeto com oito grupos, Mesa e telão em sessões dedicadas, incluindo pausa, e comprove margem para ambos os DERIVA. A regra de expiração bloqueia dados velhos, mas não remove documentos. Não habilite TTL, funções pagas ou alteração de plano; documente limpeza administrativa apenas do namespace Corrida.

Fontes: [estrutura e sobreposição de regras](https://firebase.google.com/docs/firestore/security/rules-structure), [condições, acesso e limites](https://firebase.google.com/docs/firestore/security/rules-conditions), [cobrança e listeners](https://firebase.google.com/docs/firestore/pricing).

## Contrato para o aplicativo

| Documento | Campos exatos da sala | Quem pode acessar |
|---|---|---|
| `salasCorrida/{codigo}` | `hostUid, createdAt, expiresAt, closed` | Mesa dona; Google com e-mail verificado e autorizado para criar. Código de quatro caracteres abre apenas o cadastro como participante/telão, não a Mesa. |
| `members/{uid}` | `role, group, joinedAt, generation` | Próprio participante (ou leitura pela Mesa), associado ao código. Grupo e geração começam nulos. |
| `claims/{grupo}` | `uid, seenAt, blocked, values, generation` | Mesa lê/libera/bloqueia; participante lê somente a própria posse e escreve comandos somente para o próprio grupo. `seenAt` é carimbo de servidor; a posse vence após 12 s sem renovação. |
| `views/display` | `j, revision` | Mesa escreve; telão e aluno autenticados associados leem a projeção pública. |
| `views/mesa` | `j, revision` | Só Mesa. |
| `groups/{grupo}` | `j, revision` | Mesa escreve; só o dono da posse vigente do grupo lê, além da Mesa. |
| `ballot/current` | `epoch, open` | Mesa escreve; membros leem. Nova votação incrementa a época. |
| `votes/{grupo}` | `uid, epoch, provaId, ritmo, generation` | Mesa lê; o grupo com posse vigente lê/escreve seu próprio voto na época aberta. |

A Mesa calcula o resultado a partir de votos da época corrente que pertencem à identidade e à geração que detêm a posse do grupo. O cliente deve encerrar a urna em transação, reavaliando votos concorrentes. Uma tomada explícita usa um UUID novo compartilhado com a associação no mesmo lote. Uma renovação nunca muda de identidade ou geração, não usa uma associação gravada no mesmo lote e só pode renovar antes do vencimento. A liberação voluntária usa transação com leitura da posse e comparação da geração local antes da exclusão e de voltar a gravar a associação nula. Não tente listar salas, grupos, votações ou professores. A exibição da ocupação deve ficar na projeção pública, sem identificadores. O JSON da projeção é escrito apenas pela Mesa; mantenha a lista de campos públicos explícita no código e confira que o JSON do telão não contém o estado integral ou identificadores privados.

A lista de autorização é `config/corrida-mestres/usuarios/{email-normalizado}` com `{ enabled: true }`. A inscrição do e-mail (minúsculas, sem espaços externos) é administrativa; o próprio usuário Google verificado só pode consultar o documento que corresponde ao e-mail do token. O cliente nunca pode acrescentar professores, listar a coleção ou editar esses dados. Não copie nem publique a lista de outro jogo.

## Repetição em ambiente local

- Use Node 22+ e Java 21+ para as versões abaixo. Os testes recusam um endereço de emulador não local e usam apenas `demo-corrida-rules`, com identidades fictícias. Não é necessário fazer login.
- No diretório `firebase/qa`, instale as dependências. Guarde `base-comparacao.rules` **fora do Git**, de preferência a cópia verificada da revisão vigente (não use o repositório como prova da implantação). A ferramenta de composição recusa sobrescrever um arquivo existente.

```sh
npm install
node compose-rules.mjs /caminho/privado/base-comparacao.rules ../firestore.corrida.inc candidate.rules
npx firebase emulators:exec --config emulator.json --project demo-corrida-rules --only firestore \
  'node verify-rules.mjs /caminho/privado/base-comparacao.rules baseline && node verify-rules.mjs candidate.rules candidate'
```

Ao rodar novamente, retire a cópia local anterior de `candidate.rules` antes de gerar uma nova. Nenhum arquivo deste diretório é configuração de deploy. O aceite pede observar o mesmo comportamento antigo antes/depois para as duas edições, verificar exclusividade, validação dos comandos e do voto, e confirmar o aplicativo integrado no navegador separadamente.

Em 12/12/2026, a revisão candidata, composta com a regra ativa recuperada sem dados de sala, passou no Firestore Emulator 1.22.0: 16 verificações sintéticas de acesso dos dois DERIVA antes e as mesmas 16 depois; regras de Corrida com Mesa, telão, grupos, posse concorrente, controles, duas épocas de votação, revogação, nova posse e rejeição de comandos/votos de geração antiga ou expirada. O teste não implica implantação, paridade visual, partida real nem medição da franquia.
