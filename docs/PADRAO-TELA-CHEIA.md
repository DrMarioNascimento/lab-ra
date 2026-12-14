# Padrão de tela cheia dos materiais interativos

**Referência de origem indicada pelo professor:** Dilema do Bonde, posteriormente aplicado ao Biofeedback Respiratório; padrão confirmado pelo professor em seus dispositivos. Registrar e reutilizar em novos aplicativos e revisões, sem criar soluções divergentes.

## Referências de implementação

- [Dilema do Bonde — mobile](https://github.com/DrMarioNascimento/Etica/blob/main/dilema-bonde-mobile/index.html).
- [Biofeedback Respiratório — smartphone](https://github.com/DrMarioNascimento/fisiologia-interativa/blob/main/biofeedback-respiratorio-smartphone.html): bloco identificado como `The trolley's native fullscreen toggle, with an in-page fallback for restricted browsers`. Esta é a referência operacional para entrada, saída, sincronização de estado e alternativa de foco.
- [TR Lab](../tr-lab/index.html): implementação adaptada à interface de avaliação e relatório.

## Requisitos

- Usar o ícone quadrado de quatro cantos, tal como no biofeedback (SVG 24 × 24, paths de entrada e saída), não caracteres tipográficos ou setas diagonais isoladas.
- Controle integrado à barra de ações/cabeçalho; alvo de toque com pelo menos 44 × 44 CSS px, rótulo acessível (Tela cheia / Sair da tela cheia) e `aria-pressed` sincronizados.
- Funcionar tanto na configuração, atividade em andamento e relatório, onde essas etapas existirem.
- Tentar Fullscreen API nativa por gesto explícito do usuário, incluindo prefixos compatíveis. Se não existir ou for recusada, conservar o layout de foco interno em posição fixa, ocupando a área visível disponível (`100dvh`, com fallback `100vh`), sem exigir instalação na tela inicial.
- Respeitar área segura e orientação do smartphone; vertical por padrão quando o usuário mantiver o aparelho na vertical, permitir paisagem, não forçar rotação.
- O controle de saída permanece acessível; Escape encerra foco; monitorar fullscreenchange e os eventos prefixados. Não reabrir automaticamente nem prometer que o navegador iPhone removerá sua barra nativa.
- Em avaliações temporizadas, preservar a tentativa e o protocolo. Se a mudança de tela/área puder alterar o estímulo, pausar antes de continuar e registrar a geometria relevante.
- Validar entrada/saída, modo alternativo sem API, relatório, atividade, PC, Android e iPhone físico sempre que disponíveis. Diferenciar teste de navegador simulado de teste físico.
