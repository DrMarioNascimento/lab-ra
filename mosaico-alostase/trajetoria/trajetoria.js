import { resumirSensibilidadeGlicemica } from '../motor/glicemia-rotinas.js?v=5';
import { agruparTrajetoria, HORIZONTES, PERFIS_TRAJETORIA, simularTrajetoria } from '../motor/trajetoria.js?v=20';
import { ALVOS_MORRIS } from '../motor/pressao-desalinhamento.js?v=3';
import { PASSO_INTEGRADO } from '../motor/bancada-hidrica.js?v=7';
import { desenharSerie, indiceNaSerie } from '../hidratacao/grafico.js?v=3';
import { criarCamposEvento, criarEditor, valorPadrao } from './editor.js?v=14';
import { mudancasEntreAgendas } from './comparar-agendas.js';
import { agendaInicial, conferirAgenda, DIAS_AGENDA, relogio, TIPOS_AGENDA, tipoIntervalo } from '../motor/agenda.js?v=5';

const el = (id) => document.getElementById(id);
const perfis = [el('perfil-a'), el('perfil-b')];
const horizonte = el('horizonte');
const periodo = el('periodo');
const dia = el('dia-detalhe');
const instante = el('instante');
const painel = el('grafico');
const painelDia = el('grafico-dia');
const janelaTermica = el('janela-termica');
const indicador = el('indicador');
const passoGrafico = el('passo-grafico');
const variavel = el('variavel-dia');
let ritmoRenalTurnos = false;
const medidas = {
  sodioUrinaDiaMmol: ['Sódio urinário por dia', 'mmol', 1],
  saldoSodioDiaMmol: ['Saldo de sódio por dia', 'mmol', 1],
  fcMedia: ['FC média', 'bpm', 1], pamMedia: ['Pressão arterial média', 'mmHg', 1],
  quedaFC: ['Redução estimada da FC de repouso', 'bpm', 2], minPlasma: ['Menor volume plasmático', 'L', 3],
  maxOsm: ['Maior osmolalidade', 'mOsm/kg', 1], ureseL: ['Volume médio de urina por dia', 'L', 2],
  suorL: ['Volume médio de suor por dia', 'L', 2], horasSono: ['Duração média do sono', 'h', 1],
  saldoSono7d: ['Vigília em excesso nos últimos sete dias', 'h', 2],
  pressaoAoAcordar: ['Pressão de sono às 07h', '0 a 1', 3],
  cargaSonoPA: ['Carga de restrição do sono ao fim do período', '% do máximo do modelo', 1],
  acrescimoSistolicoSonoMedia: ['Acréscimo sistólico médio pela restrição de sono anterior', 'mmHg', 2],
  vigiliaMaxH: ['Maior período seguido sem dormir', 'h', 1],
  sonoDiurnoH: ['Sono diurno médio', 'h/dia', 1],
  atividadeNoturnaH: ['Atividade noturna no período', 'h', 1],
  trabalhoNoturnoH: ['Trabalho noturno no período', 'h', 1],
  trabalhoH: ['Trabalho no período', 'h', 1],
  faseCircadianaH: ['Deslocamento no fim do período (+ atraso, − avanço)', 'h', 2],
  luzLuxH: ['Iluminância acumulada no período', 'lux·h', 0],
  sonoForaFaseH: ['Sono fora da noite biológica', 'h/dia', 2],
  pausaMin: ['Tempo programado de pausas no período', 'min', 0],
  biofeedbackMin: ['Biofeedback respiratório no período', 'min', 0],
  noitesEmClaro: ['Noites das 23h às 07h sem dormir', 'noites', 0],
  picoGlicemia: ['Pico de glicemia', 'mg/dL', 1],
  deltaAucCafe: ['Efeito acumulado no café padronizado', 'mmol/L × min', 2], mediaCortisol: ['Cortisol médio', 'µg/dL', 2],
  aptidaoTreino: ['Aptidão acumulada no fim do período', 'índice didático', 3],
  fadigaTreino: ['Fadiga residual no fim do período', 'índice didático', 3],
  saldoTreino: ['Aptidão menos fadiga no fim do período', 'índice didático', 3],
  estressoresDia: ['Apresentações no período', 'eventos', 0],
  areaCortisolEstresse: ['Exposição salivar acima do basal no período', 'nmol/L × min', 1],
  picoCortisolEstresse: ['Pico de cortisol salivar acima do basal', 'nmol/L', 2],
  picoPAEstresse: ['Pico do acréscimo sistólico pelo estresse social', 'mmHg', 1],
  picoFCEstresse: ['Pico do acréscimo de FC pelo estresse social', 'bpm', 1],
  treinoMin: ['Minutos de exercício no período', 'min', 0],
};
const medidasDia = {
  natriureseMmolH: ['Taxa modelada de excreção urinária de sódio', 'mmol/h', 2],
  cortisolEstresseSaliva: ['Cortisol salivar acrescentado pelo estresse social', 'nmol/L', 2],
  cortisolEstresseEvento: ['Cortisol salivar da apresentação mais recente', 'nmol/L', 2],
  cortisolEstresseResidual: ['Cortisol salivar residual das apresentações anteriores', 'nmol/L', 2],
  fcComEstresse: ['FC estimada com estresse social', 'bpm', 1],
  sisComRestricaoSono: ['Pressão sistólica estimada com a restrição de sono anterior', 'mmHg', 1],
  acrescimoSistolicoSono: ['Acréscimo sistólico pela restrição de sono anterior', 'mmHg', 2],
  sisComEstresse: ['Pressão sistólica estimada com estresse social', 'mmHg', 1],
  diaComEstresse: ['Pressão diastólica estimada com estresse social', 'mmHg', 1],
  fc: ['Frequência cardíaca', 'bpm', 1], sis: ['Pressão sistólica', 'mmHg', 1],
  sisComDesalinhamento: ['Pressão sistólica com ajuste circadiano do turno', 'mmHg', 1],
  diaComDesalinhamento: ['Pressão diastólica com ajuste circadiano do turno', 'mmHg', 1],
  dia: ['Pressão diastólica', 'mmHg', 1], volumeSistolico: ['Volume sistólico', 'mL', 1],
  debito: ['Débito cardíaco', 'L/min', 2], plasmaL: ['Volume plasmático', 'L', 3],
  osmolalidade: ['Osmolalidade', 'mOsm/kg', 1], sodio: ['Sódio plasmático', 'mmol/L', 1],
  urinaLHora: ['Fluxo urinário', 'L/h', 3], adh: ['Vasopressina', 'índice', 1],
  renina: ['Renina', 'índice', 1], angII: ['Angiotensina II', 'índice', 1],
  aldosterona: ['Aldosterona', 'índice', 1], anp: ['ANP', 'índice', 1], tfg: ['Filtração glomerular estimada', 'mL/min', 1],
  faseCircadianaH: ['Deslocamento da fase (+ atraso, − avanço)', 'h', 2],
  luzLux: ['Luz programada', 'lux', 0],
  ritmoOrientado: ['Ritmo respiratório programado (0 fora da pausa)', 'ciclos/min', 0],
  pressaoSono: ['Pressão de sono', '0 a 1', 3], vigiliaContinua: ['Vigília contínua', 'h', 1], cortisol: ['Cortisol total', 'µg/dL', 2], cortisolBasal: ['Cortisol pelo ritmo diário', 'µg/dL', 2], cortisolExercicio: ['Cortisol acrescentado pelo exercício', 'µg/dL', 2], glicemia: ['Glicemia', 'mg/dL', 1],
};
const termicasPeriodo = {
  picoCentralC: ['Pico de temperatura central estimada', '°C', 2],
  suorEvaporadoL: ['Suor evaporado médio por dia', 'L', 2],
  tempoCalorMin: ['Minutos de exercício acima de 37,5 °C', 'min', 0],
  calorSessaoKJ: ['Calor retido durante o exercício no período', 'kJ', 0],
};
const indicadoresAclima = {
  indiceAclima: ['Adaptação cardiovascular ao calor (índice)', '% da amplitude do modelo', 1],
  indiceSuorAclima: ['Adaptação da sudorese (índice)', '% da amplitude do modelo', 1],
};
const termicasDia = {
  centralC: ['Temperatura central estimada', '°C', 2],
  peleC: ['Temperatura da pele estimada', '°C', 2],
  suorProduzidoMl: ['Suor produzido por intervalo', 'mL/5 min', 1],
  suorEvaporadoMl: ['Suor evaporado por intervalo', 'mL/5 min', 1],
  suorEscorridoMl: ['Suor não evaporado por intervalo', 'mL/5 min', 1],
  calorRetidoKJ: ['Variação do calor armazenado por intervalo', 'kJ/5 min', 1],
};
Object.assign(medidas, termicasPeriodo, indicadoresAclima);
Object.assign(medidasDia, termicasDia);
const nomeHorizonte = { 1: '24 horas', 2: '48 horas', 5: '5 dias', 7: '7 dias', 12: '12 dias', 28: '4 semanas', 56: '8 semanas', 90: '90 dias', 180: '180 dias', 365: '365 dias' };
const fmt = (v, casas) => v.toLocaleString('pt-BR', { maximumFractionDigits: casas, minimumFractionDigits: casas });
const hhmm = (i) => {
  const min = i * PASSO_INTEGRADO;
  return [Math.floor(min / 60), min % 60].map((v) => String(v).padStart(2, '0')).join(':');
};
const valor = (p, k) => p[k] ?? p.termorregulacao?.[k] ?? p.renal[k] ?? p.renal.regulacao[k];
const classe = (i) => i ? 'rotina-b' : 'rotina-a';
let rotinas = [], configuracoes = [], resultados = [], agregados = [], curvas = [];
const observacoes = new Map();
const chaveObservacao = (rotina, i = instante.value) => `${rotina}:${dia.value}:${i}`;
const paineisAgenda = [el('agenda-a'), el('agenda-b')];
const editores = paineisAgenda.map((painel, i) => criarEditor(painel, (eventos) => {
  const outro = 1 - i;
  editores[outro].carregar(eventos);
  perfis[outro].value = 'personalizada';
  ajustarControles();
  paineisAgenda[outro].open = true;
  paineisAgenda[outro].querySelector('summary').focus();
}));

for (const [id, p] of Object.entries(PERFIS_TRAJETORIA)) perfis.forEach((input) => input.add(new Option(p.nome, id)));
perfis[0].value = 'sonoIgualDiurno';
perfis[1].value = 'sonoIgualNoturno';
HORIZONTES.forEach((n) => horizonte.add(new Option(nomeHorizonte[n], n)));
horizonte.value = '7';
for (const [input, dados] of [[indicador, medidas], [variavel, medidasDia]]) {
  Object.entries(dados).forEach(([id, [nome, unidade]]) => input.add(new Option(`${nome} (${unidade})`, id)));
}
indicador.value = 'sonoForaFaseH';
variavel.value = 'sisComDesalinhamento';

const camposContaGlicemia = {
  vigiliaMin: ['Vigília entre 00h e 06h', 'min', 0],
  carboMadrugadaG: ['Carboidrato entre 00h e 06h', 'g', 1],
  carbo24hG: ['Carboidrato nas 24 h anteriores às 06h30', 'g', 1],
  carboMadrugadaPct: ['Fração consumida na madrugada', '%', 1],
  retencaoPct: ['Estado anterior retido', '%', 1],
  deltaVigilia: ['Parcela da vigília em relação ao dia 1', 'mmol/L × min', 2],
  deltaAlimentacao: ['Parcela da alimentação em relação ao dia 1', 'mmol/L × min', 2],
  deltaDiaAnterior: ['Mudança desde o dia anterior', 'mmol/L × min', 2],
};
const fmtComSinal = (v, casas) => (v > 0 ? '+' : '') + fmt(v, casas);

function mostrarContaGlicemia(diaFinal) {
  const painel = el('conta-glicemia');
  painel.hidden = indicador.value !== 'deltaAucCafe';
  if (painel.hidden) return;
  el('meia-vida-aplicada').textContent = `${configuracoes[0].meiaVidaGlicemiaH} h`;
  el('conta-glicemia-dia').textContent = `Dia ${diaFinal} · café padronizado às 06h30`;
  const valores = resultados.map((r) => r.dias[diaFinal - 1]);
  const linhas = Object.entries(camposContaGlicemia).map(([k, [nome, unidade, casas]]) => {
    const formatar = k.startsWith('delta') ? fmtComSinal : fmt;
    const celulas = valores.map(({ contaGlicemia }) => {
      const v = contaGlicemia[k];
      return `<td>${v === null ? '—' : `${formatar(v, casas)} ${unidade}`}</td>`;
    });
    return `<tr><th scope="row">${nome}</th>${celulas.join('')}</tr>`;
  });
  const total = valores.map((d) => `<td><strong>${fmtComSinal(d.deltaAucCafe, 2)} mmol/L × min</strong></td>`);
  el('conta-glicemia-valores').innerHTML = linhas.join('')
    + `<tr><th scope="row">Variação total em relação ao dia 1</th>${total.join('')}</tr>`;
}

function mostrarPeriodo() {
  el('leitura-recuperacao-sono').hidden = !['cargaSonoPA', 'acrescimoSistolicoSonoMedia'].includes(indicador.value);
  const i = Number(periodo.value);
  const p = agregados[0][i];
  const [nome, unidade, casas] = medidas[indicador.value];
  el('leitura-glicemia-acumulada').hidden = indicador.value !== 'deltaAucCafe';
  el('sensibilidade-glicemia').hidden = indicador.value !== 'deltaAucCafe';
  mostrarContaGlicemia(p.fim);
  const intervalo = p.inicio === p.fim ? '' : ` · dias ${p.inicio} a ${p.fim}`;
  el('periodo-rotulo').value = p.nome + intervalo + (p.parcial ? ' · parcial' : '');
  periodo.setAttribute('aria-valuetext', el('periodo-rotulo').value);
  desenharSerie(painel, agregados.map((a) => a.map((x) => x[indicador.value])), agregados[0].length,
    i, (j) => agregados[0][j].nomeCurto, casas);
  el('resultados').innerHTML = agregados.map((a, j) => `<article class="leitura-cardio ${classe(j)}">
    <h3>${PERFIS_TRAJETORIA[rotinas[j]].nome}</h3>
    <p>${nome} <strong>${fmt(a[i][indicador.value], casas)} ${unidade}</strong></p></article>`).join('');
}

function prepararGrafico(diaPreferido = null) {
  agregados = resultados.map((r) => passoGrafico.value === 'dias'
    ? r.dias.map((d) => ({ ...d, inicio: d.dia, fim: d.dia, nome: `Dia ${d.dia}`, nomeCurto: `D${d.dia}` }))
    : agruparTrajetoria(r.dias));
  periodo.max = agregados[0].length - 1;
  periodo.disabled = agregados[0].length === 1;
  const i = diaPreferido ? agregados[0].findIndex((p) => p.inicio <= diaPreferido && p.fim >= diaPreferido) : 0;
  periodo.value = Math.max(0, i);
  mostrarPeriodo();
}

function contaDoCalor(t) {
  if (!t) return '';
  return `<details class="conta-termica" open>
    <summary>Conta do calor nos próximos 5 minutos</summary>
    <p>${fmt(t.temperatura, 0)} °C · ${fmt(t.umidade, 0)}% de umidade</p>
    <ul>
      <li>Calor metabólico: ${fmt(t.calorMetabolicoW, 1)} W</li>
      <li>Troca seca: ${fmt(t.perdaSecaW, 1)} W de perda (valor negativo indica ganho)</li>
      <li>Perda pela respiração: ${fmt(t.perdaRespiratoriaW, 1)} W</li>
      <li>Resfriamento por evaporação: ${fmt(t.evaporacaoW, 1)} W</li>
    </ul>
    <p>Saldo = calor metabólico − troca seca − respiração − evaporação.
    <strong>${fmt(t.armazenamentoW, 1)} W</strong> em média, ou <strong>${fmt(t.calorRetidoKJ, 1)} kJ</strong> no intervalo.</p>
    <p>Dos ${fmt(t.suorProduzidoMl, 1)} mL secretados, ${fmt(t.suorEvaporadoMl, 1)} mL evaporam e
    ${fmt(t.suorEscorridoMl, 1)} mL não evaporam. O total secretado entra como perda hídrica.</p>
  </details>`;
}

function usarDiaInteiro() {
  janelaTermica.value = 'dia';
  sincronizarJanela();
}

function sincronizarJanela() {
  const zoom = !el('controle-janela-termica').hidden && janelaTermica.value === 'sessao';
  instante.min = zoom ? '207' : '0';
  instante.max = zoom ? '231' : '287';
}

function ativarIndicadoresTermicos(ativo, aclima) {
  for (const [select, grupo, padrao, habilitado] of [[indicador, termicasPeriodo, 'minPlasma', ativo], [variavel, termicasDia, 'fc', ativo], [indicador, indicadoresAclima, 'minPlasma', aclima]]) {
    for (const opt of select.options) {
      if (Object.hasOwn(grupo, opt.value)) {
        opt.disabled = !habilitado;
        opt.hidden = !habilitado;
      }
    }
    if (!habilitado && Object.hasOwn(grupo, select.value)) select.value = padrao;
  }
  el('controle-janela-termica').hidden = !ativo;
  el('resumo-termico').hidden = !rotinas.every((id) => ['arSeco', 'arUmido'].includes(id));
  sincronizarJanela();
}

function mostrarInstante() {
  const i = Number(instante.value);
  const [nome, unidade, casas] = medidasDia[variavel.value];
  el('hora').value = hhmm(i);
  instante.setAttribute('aria-valuetext', hhmm(i));
  const inicio = Number(instante.min), fim = Number(instante.max);
  desenharSerie(painelDia, curvas.map((a) => a.slice(inicio, fim + 1).map((x) => valor(x, variavel.value))),
    fim - inicio + 1, i - inicio, (x) => hhmm(inicio + x), casas);
  const temBiofeedback = curvas.some((a) => a[i].ritmoOrientado);
  el('leitura-dia').innerHTML = curvas.map((a, j) => {
    const observacao = observacoes.get(chaveObservacao(j, i));
    return `<article class="leitura-cardio ${classe(j)}">
    <h3>Rotina ${j ? 'B' : 'A'}</h3>
    <p>${nome} <strong>${fmt(valor(a[i], variavel.value), casas)} ${unidade}</strong></p>
    <p><strong>${a[i].atividade || (a[i].dormindo ? 'Em sono' : a[i].exercicio ? 'Em exercício' : 'Em vigília')}</strong> · ${fmt(a[i].vigiliaContinua, 1)} h seguidas em vigília.</p>
    ${a[i].luzLux ? `<p>Luz programada: ${fmt(a[i].luzLux, 0)} lux.</p>` : ''}
    ${a[i].ritmoOrientado ? `<p>Ritmo programado: ${a[i].ritmoOrientado} ciclos/min. <a href="https://fisiologia.drmarionascimento.com.br/biofeedback-respiratorio.html">Abrir a prática de biofeedback</a></p>` : ''}
    ${observacao ? `<p>Frequência registrada: ${fmt(observacao.ciclos * 60 / observacao.segundos, 1)} ciclos/min.</p>` : ''}
    ${temBiofeedback ? `<button type="button" class="btn sec sm" data-observar="${j}">Contar minha respiração</button>` : ''}
    ${contaDoCalor(a[i].termorregulacao)}
    ${variavel.value === 'glicemia' ? `<p>Efeito acumulado no café padronizado de <strong>${fmt(resultados[j].dias[Number(dia.value) - 1].deltaAucCafe, 2)} mmol/L × min</strong> em relação ao dia 1.</p>` : ''}
    <p>FC ${fmt(a[i].fc, 1)} bpm · plasma ${fmt(a[i].plasmaL, 3)} L · ADH ${fmt(a[i].renal.regulacao.adh, 1)} · glicemia ${fmt(a[i].glicemia, 1)} mg/dL.</p>
    </article>`;
  }).join('');
}

function mostrarEstresseRepetido(selecionado) {
  const linhas = resultados.flatMap((resultado, i) => resultado.dias[selecionado - 1].respostasEstresse
    .filter((evento) => evento.intervaloMin !== null)
    .map(({ inicio, intervaloMin, residualNoInicio, residualNoMarco, eventoNoMarco, somaNoMarco }) => `
      <tr><th scope="row">Rotina ${i ? 'B' : 'A'} · ${relogio(inicio)}<br>${intervaloMin} min após a anterior</th>
      ${[residualNoInicio, residualNoMarco, eventoNoMarco, somaNoMarco].map((valor) => `<td>${fmt(valor, 2)}</td>`).join('')}</tr>`));
  el('painel-estresse-repetido').hidden = linhas.length === 0;
  el('dia-estresse-repetido').textContent = `Dia ${selecionado} · Cortisol salivar acrescentado (nmol/L)`;
  el('conta-estresse-repetido').innerHTML = linhas.join('');
}

function mostrarEstresseAoDormir(selecionado) {
  const tabelas = resultados.flatMap((resultado, i) => resultado.dias[selecionado - 1].estresseAoDormir
    .map(({ inicio, intervaloMin, minutos, areaSalivar, saliva, deltaFc, deltaSis, deltaDia }) => `
      <table>
        <caption>Rotina ${i ? 'B' : 'A'} · Sono às ${relogio(inicio)}</caption>
        <thead><tr><th scope="col">Medida</th><th scope="col">Valor no modelo</th></tr></thead>
        <tbody>
          <tr><th scope="row">Intervalo desde a apresentação</th><td>${intervaloMin} min</td></tr>
          <tr><th scope="row">Cortisol salivar ao deitar</th><td>${fmt(saliva, 2)} nmol/L acima do basal</td></tr>
          <tr><th scope="row">Variação de FC e PA ao deitar</th><td>${fmt(deltaFc, 1)} bpm · ${fmt(deltaSis, 1)} / ${fmt(deltaDia, 1)} mmHg</td></tr>
          <tr><th scope="row">Área salivar nos primeiros ${minutos} min</th><td>${fmt(areaSalivar, 2)} nmol/L × min</td></tr>
        </tbody>
      </table>`));
  el('painel-estresse-sono').hidden = tabelas.length === 0;
  el('conta-estresse-sono').innerHTML = tabelas.join('');
}

function mostrarSonoTurnos(selecionado) {
  const painel = el('painel-sono-turnos');
  painel.hidden = !rotinas.includes('sonoIgualDiurno') || !rotinas.includes('sonoIgualNoturno');
  if (painel.hidden) return;
  el('painel-rim-turnos').hidden = !ritmoRenalTurnos;
  if (ritmoRenalTurnos) {
    const medidasRenais = [
      ['Sódio ingerido', 'sodioIngeridoMmol'],
      ['Sódio urinário em 24 h', 'sodioUrinaDiaMmol'],
      ['Sódio urinário durante o sono programado', 'sodioUrinaSonoMmol'],
      ['Saldo de sódio (ingestão menos urina e suor)', 'saldoSodioDiaMmol'],
    ];
    el('dia-rim-turnos').textContent = `Dia ${selecionado} · Sódio em mmol`;
    el('valores-rim-turnos').innerHTML = medidasRenais.map(([nome, campo]) =>
      `<tr><th scope="row">${nome}</th>${resultados.map(({ dias }) => `<td>${fmt(dias[selecionado - 1][campo], 1)}</td>`).join('')}</tr>`).join('');
  }
  const dados = resultados.map(({ dias }) => ({ ...dias[selecionado - 1], ...dias[selecionado - 1].pressaoTurno }));
  const medidas = [
    ['Sono programado', 'horasSono', 'h'],
    ['Sono fora da noite biológica', 'sonoForaFaseH', 'h'],
    ['Sistólica em 24 h', 'pas24h', 'mmHg'],
    ['Diastólica em 24 h', 'pad24h', 'mmHg'],
    ['Sistólica na vigília', 'pasVigilia', 'mmHg'],
    ['Diastólica na vigília', 'padVigilia', 'mmHg'],
    ['Sistólica no sono', 'pasSono', 'mmHg'],
    ['Diastólica no sono', 'padSono', 'mmHg'],
    ['Queda sistólica do período acordado para o sono', 'quedaPasPct', '%'],
  ];
  el('dia-sono-turnos').textContent = `Dia ${selecionado} · Médias dos pontos simulados de 5 em 5 min`;
  el('valores-sono-turnos').innerHTML = medidas.map(([nome, campo, unidade]) =>
    `<tr><th scope="row">${nome}</th>${dados.map((d) => `<td>${fmt(d[campo], 1)} ${unidade}</td>`).join('')}</tr>`).join('');
}

function mostrarEvolucaoPressaoTurnos() {
  if (!rotinas.includes('sonoIgualDiurno') || !rotinas.includes('sonoIgualNoturno')) return;
  const indiceNoturno = rotinas.indexOf('sonoIgualNoturno');
  const alinhada = resultados[1 - indiceNoturno].dias;
  const n = Math.min(28, alinhada.length);
  const calcular = (modoFase) => configuracoes[indiceNoturno].modoFase === modoFase
    ? resultados[indiceNoturno].dias
    : simularTrajetoria('sonoIgualNoturno', n, { modoFase, ritmoRenal: ritmoRenalTurnos }).dias;
  const fixa = calcular('fixa');
  const parcial = calcular('parcial');
  const delta = (serie, i, campo) => fmtComSinal(serie[i].pressaoTurno[campo] - alinhada[i].pressaoTurno[campo], 2);
  el('evolucao-pa-turnos').innerHTML = [1, 7, 14, 21, 28].filter((d) => d <= n).map((dia) =>
    `<tr><th scope="row">${dia}</th>${[fixa, parcial].map((serie) =>
      `<td>${delta(serie, dia - 1, 'pas24h')} / ${delta(serie, dia - 1, 'pad24h')} mmHg</td>`).join('')}</tr>`).join('');
  const medidas = [
    ['Sistólica em 24 h', 'pas24h', 3.0],
    ['Diastólica em 24 h', 'pad24h', 1.5],
    ['Sistólica na vigília', 'pasVigilia', 1.6],
    ['Diastólica na vigília', 'padVigilia', 1.4, true],
    ['Sistólica no sono', 'pasSono', 5.6, true],
    ['Diastólica no sono', 'padSono', 1.9],
  ];
  el('conferencia-pa-turnos').innerHTML = medidas.map(([nome, campo, estudo, derivado]) =>
    `<tr><th scope="row">${nome}</th><td>${delta(fixa, 0, campo)}</td><td>${fmtComSinal(ALVOS_MORRIS[campo], 1)}${derivado ? '†' : ''}</td><td>${fmtComSinal(estudo, 1)}</td></tr>`).join('');
}

const abas = [...document.querySelectorAll('.trajetoria-abas [role=tab]')];
const jornadaDia = el('jornada-dia');
const jornadaRotina = el('jornada-rotina');
const vistaResultados = el('vista-resultados');
const dialogoJornada = el('editar-atividade');
let edicaoJornada;
let jornadaPendente = false;

function agendaSelecionada(i) {
  return perfis[i].value === 'personalizada' ? editores[i].ler() : PERFIS_TRAJETORIA[perfis[i].value].agenda;
}

function mostrarComparacaoAgendas() {
  const [a, b] = perfis.map((_, i) => agendaSelecionada(i));
  const lista = el('mudancas-lista');
  const resumo = el('mudancas-resumo');
  const mais = el('mudancas-mais');
  const extras = el('mudancas-extras');
  lista.replaceChildren();
  extras.replaceChildren();
  lista.hidden = true;
  mais.hidden = true;
  if (!a || !b) {
    resumo.textContent = perfis.map((perfil) => PERFIS_TRAJETORIA[perfil.value].nome).join(' × ');
    return;
  }
  const mudancas = mudancasEntreAgendas(a, b);
  resumo.textContent = mudancas.length ? '' : 'As agendas programadas são iguais.';
  lista.hidden = mudancas.length === 0;
  mais.hidden = mudancas.length <= 3;
  el('mudancas-mais-rotulo').textContent = `Ver as ${mudancas.length - 3} mudanças restantes`;
  for (const [i, texto] of mudancas.entries()) {
    const item = document.createElement('li');
    item.textContent = texto;
    (i < 3 ? lista : extras).append(item);
  }
}

function abrirAtividadeJornada(indice, iniciador) {
  const i = Number(jornadaRotina.value);
  const agenda = eventosDaJornada(i);
  if (!agenda) return;
  const diaDaSemana = (Number(dia.value) - 1) % 7;
  edicaoJornada = {
    i, indice, eventos: structuredClone(agenda), iniciador,
    evento: indice === undefined ? { ...valorPadrao('estresse', 120), dias: [diaDaSemana] } : structuredClone(agenda[indice]),
  };
  el('titulo-editar-atividade').textContent = indice === undefined ? 'Adicionar atividade' : 'Editar atividade';
  el('erro-editar-atividade').hidden = true;
  mostrarCamposJornada();
  dialogoJornada.showModal();
}

function mostrarCamposJornada() {
  const { evento, indice } = edicaoJornada;
  const campos = criarCamposEvento(evento, {
    legenda: indice === undefined ? 'Nova atividade' : TIPOS_AGENDA[evento.tipo],
    alterarTipo: (tipo) => {
      edicaoJornada.evento = { ...valorPadrao(tipo, Number.isFinite(evento.inicio) ? evento.inicio : undefined), dias: evento.dias };
      mostrarCamposJornada();
      el('campos-editar-atividade').querySelector('select').focus();
    },
  });
  el('campos-editar-atividade').replaceChildren(campos);
}

el('form-editar-atividade').addEventListener('submit', (e) => {
  e.preventDefault();
  const { i, indice, eventos, evento } = edicaoJornada;
  const revisada = [...eventos];
  revisada[indice ?? revisada.length] = evento;
  try {
    conferirAgenda(revisada);
  } catch (erro) {
    if (!(erro instanceof RangeError)) throw erro;
    el('erro-editar-atividade').textContent = erro.message;
    el('erro-editar-atividade').hidden = false;
    return;
  }
  editores[i].carregar(revisada);
  perfis[i].value = 'personalizada';
  jornadaPendente = true;
  ajustarControles();
  mostrarJornada(Number(dia.value));
  dialogoJornada.close();
});
el('cancelar-editar-atividade').addEventListener('click', () => dialogoJornada.close());
dialogoJornada.addEventListener('close', () => {
  const { iniciador, indice } = edicaoJornada;
  const retorno = iniciador.isConnected ? iniciador
    : el('etapa-jornada').querySelector(`[data-editar-evento="${indice}"]`) ?? el('adicionar-jornada');
  retorno.focus();
});
el('adicionar-jornada').addEventListener('click', (e) => abrirAtividadeJornada(undefined, e.currentTarget));
el('revisar-jornada').addEventListener('click', () => abrirEtapa('comparar'));


function mostrarVistaResultados() {
  const porDia = vistaResultados.value === 'dia';
  el('resultado-dia').hidden = !porDia;
  el('resultado-periodo').hidden = porDia;
  if (porDia) mostrarInstante();
  else mostrarPeriodo();
}

function abrirEtapa(nome, focar = true) {
  for (const aba of abas) {
    const ativa = aba.id === `aba-${nome}`;
    aba.setAttribute('aria-selected', ativa);
    aba.tabIndex = ativa ? 0 : -1;
    el(aba.getAttribute('aria-controls')).hidden = !ativa;
    if (ativa && focar) aba.focus();
  }
  if (nome === 'resultados') mostrarVistaResultados();
  if (nome === 'comparar') mostrarComparacaoAgendas();
}

function eventosDaJornada(i) {
  if (jornadaPendente && perfis[i].value === 'personalizada') return agendaSelecionada(i);
  return configuracoes[i].eventos ?? PERFIS_TRAJETORIA[rotinas[i]].agenda;
}

function mostrarJornada(selecionado) {
  const i = Number(jornadaRotina.value);
  const semana = (selecionado - 1) % 7;
  const eventos = eventosDaJornada(i);
  const linhas = [];
  if (eventos) {
    for (const [indice, evento] of eventos.entries()) {
      const { tipo, inicio, fim, dias } = evento;
      const duracao = tipoIntervalo(tipo) ? (fim - inicio + 1440) % 1440
        : tipo === 'exercicio' ? evento.duracao : tipo === 'estresse' ? 15 : 0;
      const fimAbsoluto = inicio + duracao;
      const nome = TIPOS_AGENDA[tipo];
      const detalhe = tipo === 'exercicio' ? `${evento.intensidade}% do VO₂máx`
        : tipo === 'bebida' ? `${evento.aguaMl} mL · ${evento.sodioMg} mg de sódio`
        : tipo === 'refeicao' ? `${evento.carboG} g de carboidrato`
        : tipo === 'luz' ? `${evento.lux} lux` : '';
      if (!dias || dias.includes(semana)) linhas.push({ tipo, inicio, fim: Math.min(1440, fimAbsoluto), nome, detalhe, indice });
      if (fimAbsoluto > 1440 && (!dias || dias.includes((semana + 6) % 7))) {
        linhas.push({ tipo, inicio: 0, fim: fimAbsoluto - 1440, nome, detalhe: 'Começou no dia anterior', indice });
      }
    }
  } else {
    for (const ponto of curvas[i]) {
      const tipo = ponto.dormindo ? 'dormir' : ponto.exercicio ? 'exercicio' : 'vigilia';
      const nome = ponto.atividade || TIPOS_AGENDA[tipo] || 'Vigília';
      const ultimo = linhas.at(-1);
      if (ultimo?.nome === nome) ultimo.fim = ponto.min + PASSO_INTEGRADO;
      else linhas.push({ tipo, inicio: ponto.min, fim: ponto.min + PASSO_INTEGRADO, nome });
    }
  }
  const listas = [el('jornada-eventos'), el('jornada-entradas')];
  listas.forEach((lista) => lista.replaceChildren());
  for (const { tipo, inicio, fim, nome, detalhe, indice } of linhas.sort((a, b) => a.inicio - b.inicio)) {
    const item = document.createElement('li');
    const horario = document.createElement('button');
    horario.type = 'button';
    horario.disabled = jornadaPendente;
    horario.className = 'jornada-hora';
    const descricao = document.createElement('span');
    item.dataset.tipo = tipo;
    horario.textContent = inicio === fim ? relogio(inicio) : `${relogio(inicio)}–${fim === 1440 ? '24:00' : relogio(fim)}`;
    horario.setAttribute('aria-label', `Ver resposta às ${relogio(inicio)}, ${nome}`);
    horario.addEventListener('click', () => {
      usarDiaInteiro();
      instante.value = String(inicio / PASSO_INTEGRADO);
      vistaResultados.value = 'dia';
      abrirEtapa('resultados');
    });
    if (indice === undefined) descricao.textContent = nome;
    else {
      const editar = document.createElement('button');
      editar.type = 'button';
      editar.className = 'jornada-bloco-editar';
      editar.dataset.editarEvento = indice;
      editar.textContent = nome;
      editar.setAttribute('aria-label', `Editar ${nome} às ${relogio(inicio)}`);
      editar.addEventListener('click', () => abrirAtividadeJornada(indice, editar));
      descricao.append(editar);
    }
    if (detalhe) {
      const complemento = document.createElement('small');
      complemento.textContent = detalhe;
      descricao.append(complemento);
    }
    item.append(horario, descricao);
    listas[Number(['refeicao', 'bebida', 'luz'].includes(tipo))].append(item);
  }
  const apoio = el('jornada-apoio');
  apoio.hidden = !listas[1].childElementCount;
  if (!listas[0].childElementCount) {
    const vazio = document.createElement('li');
    vazio.textContent = 'Sem atividades programadas neste dia.';
    listas[0].append(vazio);
  }
  el('jornada-perfil').textContent = PERFIS_TRAJETORIA[jornadaPendente ? perfis[i].value : rotinas[i]].nome;
  el('jornada-pendente').hidden = !jornadaPendente;
  el('resultados-pendentes').hidden = !jornadaPendente;
  el('adicionar-jornada').disabled = !eventos || eventos.length >= 48;
  el('editar-jornada').textContent = eventos ? 'Editar rotina' : 'Montar agenda';
  el('duplicar-jornada').disabled = !eventos;
}

function mostrarDia() {
  const selecionado = Number(dia.value);
  curvas = rotinas.map((id, i) => simularTrajetoria(id, selecionado, { ...configuracoes[i], detalharDia: selecionado - 1 }).leitura);
  mostrarInstante();
  mostrarEstresseRepetido(selecionado);
  mostrarEstresseAoDormir(selecionado);
  mostrarSonoTurnos(selecionado);
  jornadaDia.value = dia.value;
  mostrarJornada(selecionado);
}

function ajustarControles() {
  perfis.forEach((s, i) => { paineisAgenda[i].hidden = s.value !== 'personalizada'; });
  el('opcoes-noite').hidden = !perfis.some((s) => PERFIS_TRAJETORIA[s.value]?.noite);
  el('opcoes-fase').hidden = !perfis.some((s) => PERFIS_TRAJETORIA[s.value]?.agenda || s.value === 'personalizada');
}

function mostrarExposicao() {
  const exposicao = resultados.map(({ dias }) => {
    const total = (k) => dias.reduce((soma, p) => soma + p[k], 0);
    return { trabalho: total('trabalhoNoturnoH'), noite: total('atividadeNoturnaH'), sono: total('sonoDiurnoH') / dias.length,
      noitesEmClaro: total('noitesEmClaro'), vigilia: Math.max(...dias.map((p) => p.vigiliaMaxH)),
      saldoSono: dias.at(-1).saldoSono7d };
  });
  el('evidencia-noturna').hidden = !exposicao.some((r) => r.noite || r.sono || r.noitesEmClaro);
  el('exposicao-noturna').innerHTML = exposicao.map((r, i) => `<article class="leitura-cardio ${classe(i)}">
    <h3>Rotina ${i ? 'B' : 'A'}</h3>
    <p>${fmt(r.trabalho, 1)} h de trabalho noturno · ${fmt(r.sono, 1)} h/dia de sono diurno.</p>
    <p>${r.noitesEmClaro} noites sem dormir das 23h às 07h · maior vigília seguida de ${fmt(r.vigilia, 1)} h. Índice de vigília em excesso no último bloco de até 7 dias: ${fmt(r.saldoSono, 2)} h.</p></article>`).join('');
}

function mostrarAclimatacao() {
  const comparacao = rotinas[0] === 'aclimaFresco' && rotinas[1] === 'aclimaQuente';
  el('resumo-aclima').hidden = !comparacao;
  el('painel-aclima').hidden = !comparacao || resultados[0].dias.length < 12;
  if (el('painel-aclima').hidden) return;
  const [a, b] = resultados;
  const exibidos = [a.dias[0], a.dias[11], b.dias[11]];
  const linhas = [
    ['Temperatura central no fim', 'centralFimC', 2, '°C'],
    ['FC no início do último intervalo', 'fcFinalBpm', 1, 'bpm'],
    ['Início da sudorese', 'inicioSuorMin', 0, 'min'],
    ['Suor produzido na caminhada', 'suorSessaoL', 2, 'L'],
  ];
  el('tabela-aclima').querySelector('tbody').innerHTML = linhas.map(([rotulo, chave, casas, unidade]) =>
    `<tr><th scope="row">${rotulo}</th>${exibidos.map((p) => `<td>${Number.isFinite(p[chave]) ? fmt(p[chave], casas) + ' ' + unidade : '—'}</td>`).join('')}</tr>`).join('');
}

function mostrarSensibilidadeGlicemica() {
  const [rotinaA, rotinaB] = resultados.map((r) => resumirSensibilidadeGlicemica(r.dias));
  const unidade = 'mmol/L × min';
  el('sensibilidade-glicemia-legenda').textContent = `${resultados[0].dias.length} dias simulados.`;
  el('sensibilidade-glicemia-tabelas').innerHTML = rotinaA.map((a, i) => {
    const b = rotinaB[i];
    const linha = (rotulo, campo) => `<tr><th scope="row">${rotulo}</th>${[a, b].map((r) => {
      const dia = campo === 'pico' ? ` · dia ${r.diaPico}` : '';
      return `<td>${fmtComSinal(r[campo], 2)}${dia}</td>`;
    }).join('')}</tr>`;
    return `<table><caption>Meia-vida de ${a.meiaVidaH} h · ${unidade}</caption>
      <thead><tr><th scope="col">Indicador</th><th scope="col">Rotina A</th><th scope="col">Rotina B</th></tr></thead>
      <tbody>
        ${linha('Média diária', 'media')}
        ${linha('Pico', 'pico')}
        ${linha('Último dia', 'final')}
      </tbody></table>`;
  }).join('');
}

function recalcular({ comparacaoPausa = false, manterDia = false } = {}) {
  const diaAnterior = Number(dia.value) || 1;
  const n = Number(horizonte.value);
  const novas = perfis.map((s) => s.value);
  const escolhaFase = el('fase-circadiana').value;
  const opcoes = novas.map((id, i) => ({
    frequenciaNoturna: el('frequencia-noturna').value,
    sonoDiurno: el('sono-diurno').value === 'sim',
    eventos: id === 'personalizada' ? editores[i].ler() : null,
    meiaVidaGlicemiaH: Number(el('recuperacao-glicemia').value),
    ritmoRenal: ritmoRenalTurnos,
    modoFase: escolhaFase === 'padrao' ? null : escolhaFase,
  }));
  const erro = el('erro-agenda');
  let novosResultados;
  try {
    novosResultados = novas.map((id, i) => {
      try {
        return simularTrajetoria(id, n, opcoes[i]);
      } catch (excecao) {
        if (!(excecao instanceof RangeError)) throw excecao;
        throw new RangeError(`Rotina ${i ? 'B' : 'A'}. ${excecao.message}`);
      }
    });
  } catch (excecao) {
    if (!(excecao instanceof RangeError)) throw excecao;
    erro.hidden = false;
    erro.textContent = excecao.message;
    return;
  }
  erro.hidden = true;
  jornadaPendente = false;
  rotinas = novas;
  configuracoes = opcoes;
  resultados = novosResultados;
  mostrarSensibilidadeGlicemica();
  mostrarEvolucaoPressaoTurnos();
  observacoes.clear();
  ativarIndicadoresTermicos(novas.every((id) => PERFIS_TRAJETORIA[id].termico),
    novas.every((id) => PERFIS_TRAJETORIA[id].aclimatacao));
  prepararGrafico(manterDia ? Math.min(diaAnterior, n) : null);
  dia.replaceChildren(...resultados[0].dias.map((x) => new Option(`Dia ${x.dia} · ${DIAS_AGENDA[(x.dia - 1) % 7]}`, x.dia)));
  jornadaDia.replaceChildren(...Array.from(dia.options, (opcao) => new Option(opcao.text, opcao.value)));
  dia.value = manterDia ? Math.min(diaAnterior, n) : n > 1 && novas.some((id) => PERFIS_TRAJETORIA[id].noite) ? 2 : 1;
  el('resumo-luz').hidden = !(novas.includes('luzSuave') && novas.includes('luzIntensa'));
  el('resumo-pausa').hidden = !comparacaoPausa;
  el('resumo-glicemia-escalas').hidden = !(novas.includes('glicemiaBloco') && novas.includes('glicemiaDistribuida'));
  el('resumo-estresse').hidden = !(novas.includes('estresseControle') && novas.includes('estresseSocial'));
  el('resumo-estresse-repetido').hidden = !(novas[0] === 'estresse30' && novas[1] === 'estresse120');
  el('resumo-recuperacao-sono').hidden = !(novas.includes('sonoOitoHoras') && novas.includes('sonoCurtoComFolgas'));
  el('resumo-lanche').hidden = !(n === 5 && novas.includes('carboAs19') && novas.includes('carboAs0030'));
  el('resumo-escala').hidden = !novas.every((id) => id.startsWith('escala'));
  el('situacao').textContent = `${n} ${n === 1 ? 'dia calculado' : 'dias calculados'} por rotina.`;
  mostrarDia();
  mostrarExposicao();
  mostrarAclimatacao();
}

perfis.forEach((s) => s.addEventListener('change', ajustarControles));
function compararTurno(id, dias) {
  usarDiaInteiro();
  perfis[0].value = 'regular';
  el('fase-circadiana').value = 'padrao';
  perfis[1].value = id;
  horizonte.value = dias;
  passoGrafico.value = 'marcos';
  el('frequencia-noturna').value = 'uma';
  el('sono-diurno').value = 'nao';
  indicador.value = id === 'turno' ? 'saldoSono7d' : 'vigiliaMaxH';
  variavel.value = 'pressaoSono';
  instante.value = 84;
  ajustarControles();
  recalcular();
}
function mostrarTesteAclima(d) {
  dia.value = d;
  prepararGrafico(d);
  instante.value = '219';
  mostrarDia();
}
el('ver-inicial-aclima').addEventListener('click', () => mostrarTesteAclima(1));
el('ver-final-aclima').addEventListener('click', () => mostrarTesteAclima(12));
el('atalho-aclima').addEventListener('click', () => {
  perfis[0].value = 'aclimaFresco';
  perfis[1].value = 'aclimaQuente';
  horizonte.value = '12';
  passoGrafico.value = 'dias';
  janelaTermica.value = 'sessao';
  el('fase-circadiana').value = 'padrao';
  indicador.value = 'indiceAclima';
  variavel.value = 'centralC';
  instante.min = '207';
  instante.max = '231';
  instante.value = '219';
  ajustarControles();
  recalcular();
  mostrarTesteAclima(12);
});
el('atalho-termico').addEventListener('click', () => {
  perfis[0].value = 'arSeco';
  perfis[1].value = 'arUmido';
  horizonte.value = '1';
  passoGrafico.value = 'marcos';
  janelaTermica.value = 'sessao';
  el('fase-circadiana').value = 'padrao';
  indicador.value = 'picoCentralC';
  variavel.value = 'centralC';
  instante.min = '207';
  instante.max = '231';
  instante.value = '216';
  ajustarControles();
  recalcular();
});
el('atalho-luz').addEventListener('click', () => {
  usarDiaInteiro();
  perfis[0].value = 'luzSuave';
  perfis[1].value = 'luzIntensa';
  horizonte.value = '7';
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'luz';
  indicador.value = 'faseCircadianaH';
  variavel.value = 'luzLux';
  instante.value = 12;
  ajustarControles();
  recalcular();
  dia.value = '2';
  mostrarDia();
});
el('atalho-pausa').addEventListener('click', () => {
  usarDiaInteiro();
  const tipo = el('pausa-comparar').value;
  const cenarios = { biofeedback: 'pausaBiofeedback', meditacao: 'pausaMeditacao', oracao: 'pausaOracao' };
  perfis[0].value = 'pausaControle';
  perfis[1].value = cenarios[tipo];
  horizonte.value = '2';
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'fixa';
  indicador.value = 'pausaMin';
  variavel.value = tipo === 'biofeedback' ? 'ritmoOrientado' : 'pressaoSono';
  instante.value = 36;
  ajustarControles();
  recalcular({ comparacaoPausa: true });
  periodo.value = 1;
  dia.value = '2';
  mostrarPeriodo();
  mostrarDia();
});
el('atalho-escalas').addEventListener('click', () => {
  usarDiaInteiro();
  perfis[0].value = 'escalaNoite';
  perfis[1].value = 'escalaFolgas';
  horizonte.value = '56';
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'padrao';
  indicador.value = 'faseCircadianaH';
  variavel.value = 'pressaoSono';
  instante.value = 84;
  ajustarControles();
  recalcular();
});
el('atalho-glicemia-escalas').addEventListener('click', () => compararRotinasGlicemicas('glicemiaBloco', 'glicemiaDistribuida', 28, 7));
el('atalho-lanche').addEventListener('click', () => compararRotinasGlicemicas('carboAs19', 'carboAs0030', 5, 4));

function compararRotinasGlicemicas(perfilA, perfilB, dias, diaSelecionado) {
  usarDiaInteiro();
  perfis[0].value = perfilA;
  perfis[1].value = perfilB;
  horizonte.value = dias;
  el('recuperacao-glicemia').value = '24';
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'padrao';
  indicador.value = 'deltaAucCafe';
  el('conta-glicemia').open = true;
  el('sensibilidade-glicemia').open = dias === 28;
  variavel.value = 'glicemia';
  instante.value = 78;
  ajustarControles();
  recalcular();
  dia.value = diaSelecionado;
  prepararGrafico(diaSelecionado);
  mostrarDia();
}
function compararEstresse(perfilA, perfilB, minuto, diaAlvo = 1) {
  usarDiaInteiro();
  perfis[0].value = perfilA;
  perfis[1].value = perfilB;
  horizonte.value = String(diaAlvo);
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'padrao';
  indicador.value = 'picoCortisolEstresse';
  variavel.value = 'cortisolEstresseSaliva';
  instante.value = String(minuto / PASSO_INTEGRADO);
  ajustarControles();
  recalcular();
  if (diaAlvo > 1) {
    dia.value = String(diaAlvo);
    prepararGrafico(diaAlvo);
    mostrarDia();
  }
}
function compararSonoTurnos(comRitmoRenal) {
  ritmoRenalTurnos = comRitmoRenal;
  el('painel-rim-turnos').open = comRitmoRenal;
  usarDiaInteiro();
  perfis[0].value = 'sonoIgualDiurno';
  perfis[1].value = 'sonoIgualNoturno';
  horizonte.value = '28';
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'fixa';
  indicador.value = comRitmoRenal ? 'sodioUrinaDiaMmol' : 'sonoForaFaseH';
  variavel.value = comRitmoRenal ? 'natriureseMmolH' : 'sisComDesalinhamento';
  instante.value = String(720 / PASSO_INTEGRADO);
  ajustarControles();
  recalcular();
}
el('atalho-sono-turnos').addEventListener('click', () => compararSonoTurnos(false));
el('atalho-rim-turnos').addEventListener('click', () => compararSonoTurnos(true));
el('atalho-recuperacao-sono').addEventListener('click', () => {
  usarDiaInteiro();
  perfis[0].value = 'sonoOitoHoras';
  perfis[1].value = 'sonoCurtoComFolgas';
  horizonte.value = '28';
  passoGrafico.value = 'dias';
  el('fase-circadiana').value = 'padrao';
  indicador.value = 'cargaSonoPA';
  variavel.value = 'sisComRestricaoSono';
  instante.value = String(240 / PASSO_INTEGRADO);
  ajustarControles();
  recalcular();
  dia.value = '6';
  prepararGrafico(6);
  mostrarDia();
});
el('atalho-estresse-sono').addEventListener('click', () => compararEstresse('sonoNoturnoEstresseCedo', 'sonoNoturnoEstresseTarde', 1380));
el('atalho-estresse-sono-diurno').addEventListener('click', () => compararEstresse('sonoDiurnoEstresseCedo', 'sonoDiurnoEstresseTarde', 480, 2));
el('atalho-estresse').addEventListener('click', () => compararEstresse('estresseControle', 'estresseSocial', 935));
el('atalho-estresse-repetido').addEventListener('click', () => compararEstresse('estresse30', 'estresse120', 870));
el('atalho-noite').addEventListener('click', () => compararTurno('plantao', '2'));
el('atalho-turno').addEventListener('click', () => compararTurno('turno', '365'));

for (const [indice, aba] of abas.entries()) {
  aba.addEventListener('click', () => abrirEtapa(aba.id.slice(4)));
  aba.addEventListener('keydown', (evento) => {
    const destino = { ArrowRight: (indice + 1) % abas.length, ArrowLeft: (indice + abas.length - 1) % abas.length,
      Home: 0, End: abas.length - 1 }[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    abrirEtapa(abas[destino].id.slice(4));
  });
}
vistaResultados.addEventListener('change', mostrarVistaResultados);
jornadaRotina.addEventListener('change', () => mostrarJornada(Number(dia.value)));
jornadaDia.addEventListener('change', () => {
  dia.value = jornadaDia.value;
  prepararGrafico(Number(dia.value));
  mostrarDia();
});

function abrirEditor(rotina, eventos) {
  if (eventos) editores[rotina].carregar(eventos);
  perfis[rotina].value = 'personalizada';
  ajustarControles();
  abrirEtapa('comparar', false);
  paineisAgenda[rotina].open = true;
  paineisAgenda[rotina].querySelector('summary').focus();
}
el('editar-jornada').addEventListener('click', () => {
  const i = Number(jornadaRotina.value);
  abrirEditor(i, rotinas[i] === 'personalizada' ? null : eventosDaJornada(i) ?? agendaInicial());
});
el('duplicar-jornada').addEventListener('click', () => {
  const i = Number(jornadaRotina.value);
  const eventos = eventosDaJornada(i);
  if (!eventos) return;
  editores[i].carregar(eventos);
  perfis[i].value = 'personalizada';
  abrirEditor(1 - i, eventos);
});
el('comparar-jornadas').addEventListener('click', () => {
  compararSonoTurnos(false);
  vistaResultados.value = 'periodo';
  abrirEtapa('resultados');
});
el('comparar-treino-horario').addEventListener('click', () => {
  usarDiaInteiro();
  for (const [i, inicio] of [450, 1080].entries()) {
    perfis[i].value = 'personalizada';
    editores[i].carregar([...agendaInicial(), { tipo: 'exercicio', inicio, duracao: 30, intensidade: 40 }]);
  }
  horizonte.value = '1';
  el('fase-circadiana').value = 'fixa';
  indicador.value = 'treinoMin';
  variavel.value = 'cortisolExercicio';
  instante.value = String(480 / PASSO_INTEGRADO);
  ajustarControles();
  mostrarComparacaoAgendas();
  el('mudancas-agendas').scrollIntoView?.({ block: 'nearest' });
});
const catalogo = el('catalogo-comparacoes');
catalogo.addEventListener('change', () => {
  el('catalogo-pausa').hidden = catalogo.value !== 'atalho-pausa';
  el('abrir-comparacao').disabled = !catalogo.value;
});
el('abrir-comparacao').addEventListener('click', () => {
  if (!catalogo.value) return;
  el(catalogo.value).click();
  if (!el('erro-agenda').hidden) return;
  vistaResultados.value = ['atalho-noite', 'atalho-estresse', 'atalho-estresse-repetido', 'atalho-estresse-sono',
    'atalho-estresse-sono-diurno', 'atalho-termico', 'atalho-pausa'].includes(catalogo.value) ? 'dia' : 'periodo';
  abrirEtapa('resultados');
});
const formularioComparar = el('configuracao');
for (const tipo of ['input', 'change', 'click']) formularioComparar.addEventListener(tipo, mostrarComparacaoAgendas);
formularioComparar.addEventListener('submit', (evento) => {
  evento.preventDefault();
  recalcular({ manterDia: true });
  if (!el('erro-agenda').hidden) return;
  vistaResultados.value = Number(horizonte.value) === 1 ? 'dia' : 'periodo';
  abrirEtapa('resultados');
});
periodo.addEventListener('input', () => {
  mostrarPeriodo();
  dia.value = agregados[0][Number(periodo.value)].fim;
  mostrarDia();
});
indicador.addEventListener('change', mostrarPeriodo);
passoGrafico.addEventListener('change', () => prepararGrafico(Number(dia.value)));
dia.addEventListener('change', mostrarDia);
variavel.addEventListener('change', mostrarInstante);
instante.addEventListener('input', mostrarInstante);
janelaTermica.addEventListener('change', () => {
  sincronizarJanela();
  mostrarInstante();
});
painelDia.addEventListener('click', (evento) => {
  const inicio = Number(instante.min);
  instante.value = inicio + indiceNaSerie(painelDia, evento.clientX, Number(instante.max) - inicio + 1);
  mostrarInstante();
});
el('exportar').addEventListener('click', () => {
  const chaves = Object.keys(medidas);
  const camposConta = Object.keys(camposContaGlicemia);
  const linhas = [['rotina', 'cenario', 'dia', ...chaves, 'glicemia_meiaVidaH', ...camposConta.map((k) => `glicemia_${k}`)].join(';')];
  const csv = (v) => v?.toFixed(4).replace('.', ',') ?? '';
  for (const [i, { dias }] of resultados.entries()) {
    for (const p of dias) linhas.push([
      i ? 'B' : 'A', rotinas[i], p.dia, ...chaves.map((k) => csv(p[k])),
      configuracoes[i].meiaVidaGlicemiaH, ...camposConta.map((k) => csv(p.contaGlicemia[k])),
    ].join(';'));
  }
  const url = URL.createObjectURL(new Blob(['\ufeff', linhas.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mosaico-alostase-trajetorias.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
const observacao = el('observacao');
const janela = el('janela-observacao');
const tempo = el('tempo-observacao');
let relogioObservacao = null, alvoObservacao = 0;
function pararContagem() {
  clearInterval(relogioObservacao);
  relogioObservacao = null;
}
el('leitura-dia').addEventListener('click', (evento) => {
  const botao = evento.target.closest('[data-observar]');
  if (!botao) return;
  alvoObservacao = Number(botao.dataset.observar);
  const previa = observacoes.get(chaveObservacao(alvoObservacao));
  el('alvo-observacao').textContent = `Rotina ${alvoObservacao ? 'B' : 'A'} · dia ${dia.value}, ${hhmm(Number(instante.value))}`;
  tempo.value = '';
  janela.value = previa?.segundos ?? 60;
  el('ciclos-contados').value = previa?.ciclos ?? '';
  el('frequencia-observada').value = '';
  observacao.showModal();
});
el('fechar-observacao').addEventListener('click', () => observacao.close());
observacao.addEventListener('close', () => {
  pararContagem();
  el('leitura-dia').querySelector(`[data-observar="${alvoObservacao}"]`)?.focus();
});
janela.addEventListener('change', () => {
  pararContagem();
  tempo.value = '';
  el('frequencia-observada').value = '';
});
el('contar-tempo').addEventListener('click', () => {
  pararContagem();
  const fim = performance.now() + Number(janela.value) * 1000;
  const atualizar = () => {
    const segundos = Math.max(0, Math.ceil((fim - performance.now()) / 1000));
    tempo.value = segundos ? `${segundos} s` : 'Tempo concluído';
    if (!segundos) pararContagem();
  };
  relogioObservacao = setInterval(atualizar, 250);
  atualizar();
});
el('form-observacao').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const ciclos = Number(el('ciclos-contados').value);
  const segundos = Number(janela.value);
  observacoes.set(chaveObservacao(alvoObservacao), { ciclos, segundos });
  el('frequencia-observada').value = `${fmt(ciclos * 60 / segundos, 1)} ciclos/min pela sua contagem.`;
  mostrarInstante();
});

ajustarControles();
recalcular();
const observer = new ResizeObserver(() => {
  mostrarPeriodo();
  mostrarInstante();
});
observer.observe(painel);
observer.observe(painelDia);
