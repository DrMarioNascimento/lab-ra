> **Registro histórico — validação do pacote Node/PostgreSQL.** A implantação atual em validação usa o frontend estático do Lab-RA e Firestore com sala separada. Consulte [Aceite Firestore](ACEITE-FIRESTORE.md) e [Transporte Firestore](TRANSPORTE-FIRESTORE.md). As provas abaixo são comparativas; não constituem aceite do host HTTPS atual.

# Aceite de Sistemas em Corrida

## Decisões preservadas

- Oito sistemas; a turma elege a distância e o ritmo da meta. A Mesa coordena, sem substituir os controles assumidos pelos grupos.
- Telão 16:9 aprovado, com percurso, ambiente e VO₂, sem copiar os monitores dos grupos. RPE só no Centro cardiorrespiratório.
- Modelo GLB e animações originais, sem alteração no arquivo. Autonomia dos oito grupos; piloto retoma apenas na ausência de comando ativo.
- Comunicação por código de sala sobre HTTP/TanStack Start e PostgreSQL. Sem Firebase. GitHub Pages hospeda o card, não o servidor da sala.

## O que mudou

- A consulta da sala passou para POST para que o token não viaje na URL. A apuração compara também o identificador da urna.
- Ao perder o controle manual, o grupo tem como voltar à seleção sem criar outra sala; não ganha posse automaticamente.
- Tela cheia de quatro cantos, com limpeza ao fechar a tela e mensagem quando o 3D não puder carregar.
- Corte sustentado simultâneo à chegada aparece no diário sem cancelar a chegada, como exige a regra didática.
- Fontes locais; extensão externa do ambiente de autoria desativada por padrão. O binário original do corredor não foi modificado.
- Build portátil Node/Nitro. O ensaio empacotado leva os arquivos auxiliares do PGlite; produção sinaliza falha se o PostgreSQL obrigatório estiver ausente.

## Verificação antes de liberar

1. Build reproduzível e tipo verificado; suíte numérica em `VALIDACAO-MOTOR.json` (24 cenários de teste, incluindo 20 execuções nominais de 10 km em um cenário).
2. No navegador, verificar os oito painéis em 320/390/430 px, rótulos, controles, telão 16:9 e o carregamento do GLB. As larguras simuladas não substituem Safari no iPhone.
3. Na origem HTTPS candidata, abrir uma sala fictícia, entrar como cada um dos oito grupos e o telão, empatar, reabrir, confirmar meta, largar, pausar, retomar, perder e reassumir uma posse, terminar a prova e conferir o desfecho. Criar uma segunda sala e garantir que a primeira não muda.
4. Só após a verificação da origem hospedada, substituir o estado **Em desenvolvimento** do card pelo acesso à origem. Verificar esse link no Lab-RA, e não apenas no GitHub.

## Configuração de hospedagem

- Node: `npm ci && npm run build`, depois `npm start`. Este app precisa de uma origem própria, HTTPS, e PostgreSQL compartilhado.
- Netlify: base em `sistemas-em-corrida`, build e publish definidos no arquivo `netlify.toml`; usar a função Node do Nitro, não um site estático. Configurar `DATABASE_URL` em Build e Functions, e `CORRIDA_REQUIRE_POSTGRES=1` em Functions. Não reutilizar um banco de outro jogo ou publicar credenciais.
- O fallback PGlite é local, descartável e não funciona como banco compartilhado de instâncias de produção. Não ligar o card a uma URL apontando para esse fallback.
- Nenhum cenário constitui validação clínica ou aplicação em turma. Reservar a primeira turma real como playtest, não como prova de conceito da infraestrutura.

## Evidência local

O pacote de origem foi conferido com o ZIP do Drive e o GLB comparado ao arquivo original. Compilações Node e Netlify concluídas; build Netlify não equivale a deploy. A bateria de Chromium local usou o backend PostgreSQL e as migrações da aplicação, sem simular chamadas HTTP. Abriu oito painéis nos três tamanhos, telão 16:9 com GLB renderizado, duas salas independentes, empate, reabertura da urna, confirmação da meta, largada, pausa, liberação e reassunção do grupo. Também verificou que uma interrupção é exibida no telão. O teste de produção com o host HTTPS e banco compartilhado continua obrigatório antes de habilitar o card.

A suíte genérica herdada do ambiente de autoria não faz parte do aceite do jogo: em uma execução do ZIP original, 13 de 197 verificações genéricas falharam em arquivos/metadados do template, que não vieram no pacote. O motor e o navegador possuem suítes próprias, descritas acima; não foram omitidos testes de produto para esconder falhas do template.

Fontes distribuídas sob OFL: [Figtree](../public/licencas/OFL-Figtree.txt) e [Sora](../public/licencas/OFL-Sora.txt).

**Chegada nominal reproduzida no navegador:** após a saída dos clientes, a Mesa aguardou os oito pilotos retomarem, reiniciou o corpo, manteve o cenário estável e completou 10,00 km em 54min38s simulados. O telão exibiu 100% e ‘Chegada’. [Captura da chegada](chegada-local.png). O ambiente público segue pendente.
