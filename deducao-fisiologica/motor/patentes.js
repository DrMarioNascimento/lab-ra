/* Dedução Fisiológica · as cinco patentes são iguais em toda a série; só o tema muda. */
window.fazPatentes = function (temas) {
  const base = [
    ["Olho Vivo na Fisiologia", "#19c2a8", "#0b7f6e", 2, "Três pistas e uma regra. Você marca a pista que ativa a regra."],
    ["Faro Fino na Fisiologia", "#4aa3ff", "#1c62b8", 3, "E se? Muda uma coisa só. Você escolhe o teste, aposta e vê o que acontece."],
    ["Fio da Meada da Fisiologia", "#a98bff", "#5f3fd1", 5, "Você monta a cadeia, elo por elo. Cuidado com os elos falsos."],
    ["Detetive Fisiológico", "#ff6fa5", "#c02c68", 3, "Vários suspeitos. Você acha a pista que dá o álibi de cada um."],
    ["Lenda da Dedução Fisiológica", "#ffa23e", "#c2620a", 3, "Casos da vida real, em andares: do alvo até o dia a dia."]
  ];
  return [null].concat(base.map((b, i) => ({ n: i + 1, nome: b[0], cor: b[1], sombra: b[2], lupas: b[3], tema: temas[i], como: b[4] })));
};
