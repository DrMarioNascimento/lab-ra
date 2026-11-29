import { DIAS_AGENDA, relogio, TIPOS_AGENDA, TODOS_DIAS, tipoIntervalo } from '../motor/agenda.js?v=5';

function camposAtividade(evento) {
  const campos = { inicio: relogio(evento.inicio) };
  if (!Number.isFinite(evento.inicio)) campos.inicio = 'horário pendente';
  if (tipoIntervalo(evento.tipo)) campos.fim = Number.isFinite(evento.fim)
    ? relogio(evento.fim) + (evento.fim < evento.inicio ? ' (+1 dia)' : '') : 'horário pendente';
  if (evento.tipo === 'exercicio') {
    campos.duracao = `${evento.duracao} min`;
    campos.intensidade = `${evento.intensidade}% do VO₂máx`;
  }
  if (evento.tipo === 'refeicao') campos.carboidrato = `${evento.carboG} g de carboidrato`;
  if (evento.tipo === 'bebida') {
    campos.agua = `${evento.aguaMl} mL de água`;
    campos.sodio = `${evento.sodioMg} mg de sódio`;
  }
  if (evento.tipo === 'luz') campos.luz = `${evento.lux} lux`;
  if (evento.tipo === 'biofeedback') campos.ritmo = `${evento.ritmo ?? 6} ciclos/min`;
  const dias = evento.dias ?? TODOS_DIAS;
  campos.dias = dias.length === 7 ? 'todos os dias' : dias.map((d) => DIAS_AGENDA[d]).join(', ');
  return campos;
}

const rotulos = {
  inicio: 'início', fim: 'fim', duracao: 'duração', intensidade: 'intensidade',
  carboidrato: 'carboidrato', agua: 'água', sodio: 'sódio', luz: 'luz', ritmo: 'ritmo', dias: 'dias',
};

export function mudancasEntreAgendas(a, b) {
  const lista = (eventos) => eventos.map((e) => ({ tipo: e.tipo, campos: camposAtividade(e) }));
  const restantes = lista(b);
  const alterados = lista(a).filter((evento) => {
    const mesmo = restantes.findIndex((outro) => outro.tipo === evento.tipo
      && Object.keys(evento.campos).every((k) => outro.campos[k] === evento.campos[k]));
    if (mesmo < 0) return true;
    restantes.splice(mesmo, 1);
    return false;
  });
  const resultado = alterados.map((evento) => {
    const nome = TIPOS_AGENDA[evento.tipo];
    const indice = restantes.findIndex((outro) => outro.tipo === evento.tipo);
    if (indice < 0) return `${nome} às ${evento.campos.inicio} · só na rotina A.`;
    const [outro] = restantes.splice(indice, 1);
    const mudancas = Object.keys(evento.campos).filter((k) => evento.campos[k] !== outro.campos[k]);
    const detalhes = mudancas.map((k) => `${rotulos[k]} ${evento.campos[k]} → ${outro.campos[k]}`).join(' · ');
    const treinoIgual = evento.tipo === 'exercicio' && !mudancas.includes('duracao') && !mudancas.includes('intensidade');
    return `${nome} · ${detalhes}.${treinoIgual ? ' Mesma duração e intensidade.' : ''}`;
  });
  return resultado.concat(restantes.map((evento) => `${TIPOS_AGENDA[evento.tipo]} às ${evento.campos.inicio} · só na rotina B.`));
}
