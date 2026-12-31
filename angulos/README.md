# Ângulos · Deliberação ética em equipe

**Ética Interativa · Prof. Mário César Nascimento, PhD**

O que uma testemunha pode afirmar de onde está? Cada participante observa uma fotografia, compara sua interpretação com a dos colegas e decide como agir. Outro grupo recebe apenas o relato. No confronto em 360°, a turma reconstrói o percurso da informação e revê as justificativas.

**[Abrir Ângulos em 360°](https://lab-ra.dragongames.dev.br/angulos/360/)** no celular ou no computador. A primeira vista mostra o aluno com os halteres. Arraste a imagem para girar a câmera. Em **Comparar**, escolha o perfil, a frente ou a vista do balcão. **16 fotos** reúne os pontos de observação de cada cenário.

O visor e os simuladores usam os mesmos registros locais e funcionam sem WebGL. O simulador de aula no computador continua disponível separadamente. A sala com celulares permanece desativada.

| Cenário | Curso | Ensaio no computador |
| --- | --- | --- |
| Academia às 19h · Desafio 90 dias | Educação Física · Bacharelado | [Simular Academia](https://lab-ra.dragongames.dev.br/angulos/simulador/?cena=academia) |
| Escola às 15h30 · Véspera dos Jogos Escolares | Educação Física · Licenciatura | [Simular Escola](https://lab-ra.dragongames.dev.br/angulos-licenciatura/simulador/) |

No confronto, abra “Relatos para conferir” e toque no código de uma foto para rever a fonte. O professor pode comparar a observação, as dúvidas e a decisão posterior. A projeção identifica as equipes que ainda precisam confirmar uma ação.

## Documentação

- [Guia do professor](docs/GUIA.md) com as 11 fases, a passagem para o Comitê de Ética Profissional e critérios para discutir as decisões.
- [Notas da Academia](docs/PROJETO.md) e [notas da Escola](../angulos-licenciatura/docs/PROJETO.md) com informações do roteiro reservadas à preparação da aula.
- [Guia da cena em 360°](docs/CENA-360.md) com os critérios de validação do confronto e o histórico do projeto.

## Implementação da Academia

- [Simulador](simulador/index.html) com telão, painel docente e participantes simulados.
- [Caso e câmeras](js/content/cena.js) com papéis, frases, cartas, ações e efeitos.
- [Roteiro](js/content/roteiro.js) com sete paradas de deliberação.
- [Cena 3D](js/scene3d.js) com Three.js local em `vendor/`, [modelos GLB](docs/MODELOS.md) em `assets/modelos/` para produção.
- [Motor da sala](js/engine.js) com distribuição, decisões, relatos e desfechos.

A [versão escolar](../angulos-licenciatura/README.md) mantém seu próprio caso e motor e reutiliza as fotos selecionadas no visor.


Os [registros do ensaio](../angulos/js/registros.js) usam o [mesmo acervo do visor](../angulos/360/cenas.js). O piloto automático só inicia com as 16 fotos conferidas.
