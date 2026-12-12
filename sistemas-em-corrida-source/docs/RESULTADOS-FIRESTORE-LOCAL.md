# Sistemas em Corrida: resultados locais com Firestore

**Candidato de runtime:** `a100f8ef05dcb7b71b8156ea18b756351bf569c2`. **Regras de Corrida:** `fe506ed48c7ccbc402e5930050fd533fd187cea5`. Nenhuma regra deste teste foi implantada no Firebase real. As provas usaram Chromium e emuladores Auth/Firestore com sessões e docente fictícios, no projeto de demonstração.

## Observações reproduzidas

- Mesa, oito identidades anônimas independentes, oito painéis (320, 390 e 430 px), vinte controles, telão 1920 × 1080, oito votos com empate de 4–4; nova votação terminou 5–3 e confirmou a meta.
- A corrida de 10 km foi completada com os oito sistemas atribuídos e comandados manualmente, em **54min02s simulados**, com aceleração de 8× e **407 s reais** de prova. O telão mostrou 10,00 km, 0,00 km restante, VO₂ de 2,82 L/min e o GLB original na chegada.
- A simulação exercitou duas salas isoladas, início, pausa, retorno à Mesa após recarregar e reassunção de grupo depois de perder a posse. Outro ensaio fez oito ingressos simultâneos e confirmou que o nono participante encontrava todos os oito grupos ocupados.
- O pacote estático com os identificadores Web de publicação (sem o login de demonstração) foi servido sob o caminho final por HTTP local: entrada, ensaio e telão 16:9 com GLB renderizado, sem 404 de recursos e sem requisições externas nessa utilização local. O hash SHA-256 do GLB é `ea48038c94cd50bd4ab006c9a011c8472217109d70509f4bb963e359e624e787`.
- O motor original manteve os 24 critérios automatizados. O emulador confirmou as regras de geração da posse e as 16 verificações de regressão dos dois DERIVA na composição das regras.

![Telão ao final do ensaio local de 10 km](chegada-firestore-local.png)

## Ambiente, pausa e fechamento de sala

Em um ensaio local complementar (Mesa, um grupo e telão), o ambiente começou em 760 mmHg. A Mesa alterou a pressão-alvo a 690 mmHg em movimento. O telão exibiu 697 mmHg em 4,69 s reais após a operação. A pausa chegou ao telão, que registrou 696 mmHg na captura seguinte. A diferença para o alvo é coerente com a transição gradual do modelo. Encerrar e confirmar na Mesa encerrou a sincronização do grupo. Não foi usado o Firebase real.

![Telão pausado após intervenção de pressão](pausa-ambiente-firestore-local.png)

## O que falta verificar neste registro

HTTPS oficial, login Google real da Mesa, comportamento dos serviços implantados e observação de consumo real no painel Spark (incluindo os dois DERIVA). A [estimativa de tráfego](TRANSPORTE-FIRESTORE.md) inclui leituras dependentes de regras, mas não é fatura, medição do serviço real nem promessa de franquia. A corrida local não passou por estudantes ou oito aparelhos físicos, e não mede aprendizagem. Ligue o card somente após o aceite hospedado.
