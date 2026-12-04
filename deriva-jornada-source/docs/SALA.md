# Partida da tripulação (modo sala)

O aparelho do professor é o cérebro: roda um jogo por barco (`lib/sala/partida.ts`), confere a permissão de cada ação e publica a visão do barco em `salas/{codigo}/pub/barco{N}`. Os celulares só mostram e mandam ações.

Fluxo no celular: história e papel → "Procure seu barco" (cor e número, também no telão) → "Achei meu barco" (a votação só abre quando todas as pessoas presentes acharam) → eleição do capitão (um turno, empate sorteado com sorteio anunciado) → tela de papel detalhada → jogo.

Quem pode o quê: o capitão usa as telas do solo e comanda tudo. As outras pessoas votam (cada uma no próprio celular; quem não é pessoa real vota pela simulação), registram objeção às ordens que receberam e decidem as escolhas da própria função (Remo: ritmo, técnica, postura; Navegação: foco; Casco: ação; Provisões: cota, entrega, repouso, conversa). A escolha da função aparece no diário como "decide", nunca como ordem. A 6ª pessoa do barco acompanha sem personagem.

Professor: "Tirar da partida" (abandono ou problema técnico) mantém o lugar; o personagem passa a reagir pela simulação e a pessoa volta com "Voltar para o meu barco" ou "Recolocar". Se sai o capitão, abre nova votação do capitão e o jogo espera. "Repetir a votação aberta" zera os votos da eleição ou da votação de cena. "Nova votação do capitão" abre a eleição a qualquer momento. Se quem faltava votar sai, a votação fecha com quem ficou.

Teste sem navegador: `npx tsx scripts/sala-check.ts [pessoas] [pontos]`.

Pedido de carga: no embarque, cada pessoa com função pede sua água, comida e lenha pelo celular (o capitão não pede). Votação sobre o comando: qualquer pessoa que não seja capitão pode abrir, uma vez por trecho, pelo celular (confirmação em dois passos); a votação custa 1 hora do relógio e, se vencer "trocar", segue para a eleição entre as pessoas.

Barcos: o sistema escolhe o tamanho conforme a turma (de 3 a 5 pessoas, equilibrados (27 pessoas = 6 barcos: 5, 5, 5, 4, 4, 4)), então ninguém fica só observando.

Informação por função: cada celular mostra o painel do próprio cargo (remo: avanço da hora; navegação: distância percorrida; casco: casco, água no barco e fissura; provisões: estoque de água, comida e madeira) e diz a quem perguntar sobre o resto. Todos veem o próprio estado, as cenas, as votações, as ordens e o diário. O documento do barco ainda é o mesmo para todos, então a separação é de tela, não de dados.

Simulador (/simulador): os celulares simulados (parâmetro auto) jogam sozinhos: achar a tripulação, votar, e o capitão simulado conduz a partida.

Manual do "i": a tela das pessoas tem o manual próprio da sala (o botão "i" no topo); o modo solo mantém o dele.

Limites desta etapa: o manual do solo ("você comanda") continua só no solo.
