# OSTEON — um motor, dois modos

## Decisão de produto
O nome público permanece **OSTEON — Construa o Osso**. A escolha do modo pertence ao professor antes de criar a sala; QR e código identificam a configuração autorizada. Os dois links ficam no mesmo card do Lab-RA, apontando para a mesma página e o mesmo motor. O endereço antigo é mantido como versão legada até a liberação.

- **Construtor**: solo ou equipes, sem ataque entre equipes, sem classificação competitiva. A evolução é comparada ao próprio estado inicial.
- **Arena**: duas ou mais equipes; campeonato de 3, 5, 8 ou 14 missões, chaves e divisões sem eliminação. RANKL ofensivo opcional, limitado à chave/divisão, com defesa OPG. A regra é validada no motor, não apenas na interface.

## Flexibilidade
Construtor: estação expressa (1 missão), relâmpago (3), rápido (5), intermediário (8), completo (14) e oficinas de arquitetura (4), mineral (4), movimento (4) e reparo (5). Os percursos têm IDs próprios de missão; não são apenas uma interrupção arbitrária da campanha integral. A pontuação explicita a normalização quando o reparo não se aplica. O professor escolhe 30, 45, 60, 90, 120, 180 segundos ou duração livre; controla início, resolução, avanço, pausa, retomada e extensão de 30 s. Estimativas de duração são aproximadas.

## Experiência visual
Bancada biológica em SVG procedural 2,5D, sem dependência de imagens externas: osso longo em corte com camadas, textura, córtex, trabéculas, medula, vasos, cartilagem, mineralização e microdano. Marcadores de ocupação e integridade provêm do estado do motor; não representam dimensões ou medidas clínicas. Bandeja de peças junto ao tabuleiro, toque e arraste, prévia explícita de encaixe antes da resolução, seleção por teclado e rótulos. Construtor usa acento turquesa; Arena usa acento cobre/dourado, preservando os códigos fisiológicos. Ambos compartilham os mesmos componentes.

## Evidências já produzidas
- 26 partidas de motor: dois cenários (12 e 35 estudantes simulados) por cada um dos 13 percursos/modos disponíveis.
- 156 equipes, 611 identidades simuladas e 8.346 decisões processadas.
- Sem violações dos invariantes testados, todos os percursos concluídos.
- Construtor rejeita ataques, inclusive quando solicitados ao motor; Arena exige ao menos duas equipes.
- Ensaio JavaScript com DOM simulado: capa, escolha dos modos, estação solo, peças, resolução, finalização e criação de sala Arena de ensaio.
- Teste real de navegador em 320/390/430/1440 px e ensaio multiplayer local preparado em `tests/osteon-browser.py`. CI restrita à ramificação de revisão.

## Metas de liberação
As notas 9,5 são metas, não resultados já obtidos. Não confundir potencial visual com satisfação observada ou aprovação da régua C1/C2.
1. Flexibilidade do Construtor: percursos coerentes, duração, adaptação docente, controle de tempo, encerramento por motivo real, aplicação solo/coletiva.
2. Imersão do Construtor e da Arena: identidade, peças distintas, profundidade, legibilidade, encaixe, transformação visual, consequência, ritmo, responsividade, telão.
3. Capturar e conferir a interface real, testar fluxo local, rever as escalas aplicáveis e validar Firebase e autorização em aparelhos distintos.
4. Somente depois publicar o card definitivo. Preservar a versão anterior e o histórico de revisão.

## Limites
A escala de produção e a satisfação de usuários reais não podem ser inferidas de testes de motor. As figuras e grandezas são modelos didáticos. A disputa RANKL/OPG é uma abstração estratégica, não uma intervenção clínica.
