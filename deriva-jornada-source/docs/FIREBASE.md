# Firebase do modo tripulação (projeto deriva-32857)

Passos no console (console.firebase.google.com → projeto deriva-32857). A chave do app é pública por desenho; a proteção vem do login do professor e das regras.

1. **Authentication → Método de login**: ativar **Anônimo** (alunos e telão) e **Google** (professor).
2. **Authentication → Configurações → Domínios autorizados**: adicionar `lab-ra.dragongames.dev.br` e `drmarionascimento.github.io` (`localhost` já vem).
3. **Firestore Database → Criar banco** (modo produção). Aba **Regras**: colar o conteúdo de `firebase/firestore.rules` e publicar.
4. **Firestore → Iniciar coleção** `config`, documento `mestres`, campo `emails` (matriz) com o e-mail Google do professor.

Endereços do jogo (`/deriva-jornada/`): `?tripulacao=1` entrada · `?professor=1` professor · `?sala=CÓDIGO` participante · `?telao=CÓDIGO` telão · `?simulador=1` simulador de aula.
Teste sem rede: `localStorage.setItem('SALA_FALSA','1')` troca o Firestore por um banco local entre abas.

A abertura não anuncia o ensaio. A rota `/simulador/` requer uma conta docente autorizada e o código de uma sala própria de Tripulação ainda não iniciada. O parâmetro anterior `?simulador=1` passa pelos mesmos controles. Essa edição preserva as salas e as permissões do Lab-RA, sem usar a coleção da edição Ética.
