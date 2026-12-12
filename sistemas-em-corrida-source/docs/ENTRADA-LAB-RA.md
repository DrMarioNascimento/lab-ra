# Sistemas em Corrida: entrada e convite

O primeiro controle é **Código da sala**, para o aluno. O código tem exatamente quatro caracteres. O telão tem entrada própria em **Organização da prova**, sem conceder acesso à Mesa. O convite QR abre o grupo diretamente, usando `?sala=ABCD`. O link do telão leva a `?sala=ABCD&papel=telao`. Esses parâmetros identificam a sala e são removidos da URL após leitura; não carregam credenciais nem autorizam uma Mesa.

No painel **Professor**, **Entrar com Google** verifica a identidade e a autorização existente no Firebase. Só depois aparecem **Criar sala** e **Retomar sala** (quando há uma sala anterior no navegador). Retomar exige que a conta realmente seja a dona da sala e mantém a prova pausada. O código anterior é guardado localmente, sem token ao lado dele. Fechar uma sala com confirmação limpa esse atalho. O acesso de aluno/telão não começa login Google e não cria salas automaticamente.

A Mesa mostra código, QR e **Copiar convite** no painel da sala. O QR é produzido localmente, sem serviço de imagem externo. **Abrir telão** usa uma aba sem vínculo com a aba docente. Durante a espera o telão mostra o QR automaticamente; na largada recolhe-o sem alterar a grade 16:9. Ainda é possível abrir/fechar o QR no botão do telão. **Ensaio neste aparelho** fica separado e não depende de Firebase. Não foi criada uma rota pública `/simulador`, nem um link oculto de autorização ambígua.

## Troca de posto e limites

- Um aluno pode liberar a própria posse e voltar à seleção antes da largada ou quando não houver prova em andamento. Escolher outro posto exige que esteja livre; uma nova posse tem nova geração, e o voto anterior não representa automaticamente essa nova posse.
- A Mesa pode **Retirar grupo do posto** após confirmação. O posto fica livre, volta ao piloto e o grupo vê **Voltar à seleção**; pode voltar pelo mesmo código. **Devolver ao piloto** continua disponível para um posto manual sob controle da Mesa. A autorização e os contratos de posse não mudaram.
- Não há expulsão da **sala inteira** por identidade, lista de participantes ou atribuição direta a outro usuário. Uma remoção segura exigiria tratamento explícito de associação, geração, reconexão e reintegração nas regras; nada disso foi introduzido neste trabalho. Não se usou a remoção de posto como se fosse expulsão da sala.
- Motor, oito postos, GLB original, visual do percurso, regras, namespace e serviços de produção permanecem intocados.

## Build e verificação

1. `npm ci`, `npm run typecheck:corrida` e `npm run test:organismo`.
2. Para publicar, use os IDs públicos da aplicação Web existente, documentados em `.env.corrida.example`, e `npm run build:corrida`, **sem definir VITE_CORRIDA_EMULATOR**. Verifique que a função `__corridaEmulatorLogin` não aparece no JS compilado. O artefato é `dist-corrida/`, a ser instalado como rota estática `/sistemas-em-corrida/`; o índice-fonte Vite não deve ser publicado como índice final.
3. Para repetir o teste, compile em separado para `demo-corrida` com `VITE_CORRIDA_EMULATOR=1`, Auth e Firestore locais, e publique esse build unicamente em localhost sob o mesmo prefixo. Aplique a composição de regras candidatas descrita em [firebase/README.md](../firebase/README.md). Semeie `config/corrida-mestres/usuarios/mesa1@example.test` com `enabled:true` apenas no banco emulado, sem autorizar `nao-autorizado@example.test`.
4. Execute `CHROMIUM_PATH=/caminho/chromium npm run test:entrada` com a origem e emuladores ativos. A origem padrão é `http://127.0.0.1:8080/sistemas-em-corrida/`; o teste recusa hosts não locais.

Verificado localmente em Chromium e Firebase Auth/Firestore emulados: larguras 320/390/430 sem corte; separação de acesso Google/criação e conta sem autorização; código/QR e cópia exata do link; ingresso direto como grupo; telão 16:9 com GLB original renderizado, QR visível no lobby e recolhido ao largar; troca voluntária e retirada confirmada com reentrada; voto, apuração, recuperação da Mesa, pausa e encerramento. A suíte do motor passou 24/24. A entrada foi integrada à versão estática do Lab RA, sem habilitar o card. O teste acima não utilizou OAuth real nem escreveu no backend de produção. O aceite da chegada em uma sala hospedada continua separado.
