# Ângulos · Licenciatura

**Ética Interativa · Prof. Mário César Nascimento, PhD**

Escola estadual, 15h30, último treino antes dos Jogos Escolares. Sete papéis acompanham a mesma situação a partir de posições diferentes. Como decidir o que comunicar sobre a supervisão de uma turma quando cada pessoa dispõe de uma parte da informação?

**Revisão de 31/12/2026.** O [visor da Escola](https://lab-ra.dragongames.dev.br/angulos/360/?cenario=esc) compartilha as fotos revisadas com o simulador e com o telão. A [simulação no computador](https://lab-ra.dragongames.dev.br/angulos-licenciatura/simulador/) permite ensaiar a sequência. A sala real com celulares permanece desativada.

No confronto, abra “Relatos para conferir” e toque no código de uma foto para rever a fonte. O professor pode comparar a observação, as dúvidas e a decisão posterior. A projeção identifica as equipes que ainda precisam confirmar uma ação.

## Documentação

- [Guia do professor](../angulos/docs/GUIA.md) com a dinâmica em equipe e a passagem para o Comitê de Ética Profissional.
- [Notas da Escola](docs/PROJETO.md) com informações do roteiro e exemplos de mediação sobre a supervisão do estágio.
- [Guia da cena em 360°](../angulos/docs/CENA-360.md) com as verificações específicas da secretaria, da quadra e da sala de treino.

## Implementação da Escola

A versão escolar segue a dinâmica da [Academia](../angulos/README.md). O roteiro e o motor são próprios da Escola. O acervo fotográfico e a interface do ensaio são compartilhados com a Academia. Mantenha as duas pastas lado a lado.

- [Simulador](simulador/index.html) com telão, painel docente e participantes simulados.
- [Caso e câmeras](js/content/cena.js) com personagens, papéis, frases, alternativas e efeitos da escola.
- [Roteiro](js/content/roteiro.js) com sete paradas de deliberação.
- [Cena 3D](js/scene3d.js) com Three.js local em `vendor/` e [modelos GLB](docs/MODELOS.md) em `assets/modelos/`.
- [Motor da sala](js/engine.js) com distribuição, decisões, relatos e desfechos.


Os [registros do ensaio](../angulos/js/registros.js) usam o [mesmo acervo do visor](../angulos/360/cenas.js). O piloto automático só inicia com as 16 fotos conferidas.
