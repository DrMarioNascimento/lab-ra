// Usa somente registros da sessão. Quando houve escolhas diferentes sobre a consulta,
// mostra esse contraste. Senão, recupera o primeiro e o último momento do dia.
export function registrosDoBalanco(pontos) {
  if (pontos.length < 2) return pontos;
  const consultada = pontos.find(p => p.tinhaInfo === true && p.abriuInfo === true);
  const semConsulta = pontos.find(p => p.tinhaInfo === true && p.abriuInfo === false);
  return consultada && semConsulta
    ? [consultada, semConsulta].sort((a, b) => a.n - b.n)
    : [pontos[0], pontos.at(-1)];
}

export function consultaDoBalanco(consultas, oportunidades) {
  if (!Number.isInteger(consultas) || !Number.isInteger(oportunidades) || consultas < 0 || consultas > oportunidades) {
    return 'A consulta de informação não foi registrada neste dia.';
  }
  return oportunidades
    ? `Você consultou a informação em ${consultas} de ${oportunidades} oportunidades.`
    : 'Nenhuma informação complementar esteve disponível nas decisões registradas.';
}

export function cenaParaDiscussao(cenasPublicaveis) {
  return cenasPublicaveis.find(c => c.opcoes.filter(o => o.n > 0).length > 1) || cenasPublicaveis[0];
}
