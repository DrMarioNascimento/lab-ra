// Mosaico Alostase · adolescente na escola (fechamento da Licenciatura). Sem tela.
// Regra do projeto: nenhum número entra sem origem. "leitura" diz o quanto do artigo foi lido:
//   'resumo'   = resumo ou trecho do artigo;  'citado' = número lido em outro artigo que o cita;
//   'cenario'  = escolha de cenário aprovada pelo Mario em 30/12/2026, sem base em artigo.
// O estágio da puberdade NÃO é escolha do jogo (decisão de 30/12/2026): cada personagem usa a média do sexo e da idade.
import { P } from './parametros.js';
import { simularSemana } from './semana.js';
import { fcMax } from './treino.js';

export const PA = {
  sono: {
    necessidadeH: { min: 8, max: 10, valor: 9, leitura: 'resumo', fonte: 'Paruthi 2016 (consenso AASM)', nota: '13 a 18 anos: 8 a 10 h. O motor adulto já usa 8,16 h (Van Dongen 2003); para o adolescente usa-se o meio da faixa, 9 h, o que dá 15 h de vigília de referência.' },
    sonoFacilAPartirDeH: { valor: 23, leitura: 'resumo', fonte: 'Academia Americana de Pediatria 2014 (horário de início das aulas); Crowley 2007; Hagenauer 2009', nota: 'o adolescente típico tem dificuldade de adormecer antes das 23h; deitar antes não garante dormir antes' },
    atrasoTelaH: { valor: 0.5, leitura: 'cenario', fonte: 'Hale e Guan 2015; Carter 2016 mostram a direção (associação), sem valor em minutos', nota: 'meia hora é valor de cenário' },
    limiarLesaoH: { valor: 8, leitura: 'resumo', fonte: 'Milewski 2014; Gao 2019' },
  },
  escola: {
    entradaH: { valor: 7.5, leitura: 'cenario', fonte: 'cenário aprovado' },
    saidaH: { valor: 12, leitura: 'cenario', fonte: 'cenário' },
    acordarH: { valor: 6.5, leitura: 'cenario', fonte: 'cenário: uma hora antes da entrada' },
    aulasEF: { porSemana: 2, duracaoMin: 50, leitura: 'cenario', fonte: 'cenário aprovado; 50 min é o padrão em Santa Catarina fora das séries iniciais' },
  },
  aula: {
    comoCostumaSer: { valor: 0.405, ic: [0.348, 0.462], leitura: 'resumo', fonte: 'Hollis 2017 (metanálise, 15 estudos)', nota: 'fração da aula em atividade moderada a vigorosa' },
    planejadaParaMexer: { valor: 0.5, leitura: 'resumo', fonte: 'Hollis 2017', nota: 'meta de 50% citada no estudo' },
    leve: { valor: 0.2, leitura: 'cenario', fonte: 'cenário: aula de recuperação' },
  },
  atividade: {
    metaMinSemana: { valor: 420, leitura: 'resumo', fonte: 'OMS 2020 (Bull 2020; Chaput 2020)', nota: 'média de 60 min por dia' },
    diasVigorosos: { valor: 3, leitura: 'resumo', fonte: 'OMS 2020', nota: 'vigorosa e de fortalecimento em pelo menos 3 dias' },
    fracaoTreino: { valor: 0.5, leitura: 'cenario', fonte: 'cenário: metade do treino em atividade moderada a vigorosa' },
  },
  carga: {
    horasPorIdade: { leitura: 'resumo', fonte: 'Jayanthi 2015', nota: 'mais horas semanais de esporte organizado do que a idade se liga a mais lesão' },
    diasTreinoMax: { valor: 6, leitura: 'resumo', fonte: 'Brenner e Watson 2024 (Academia Americana de Pediatria)', nota: 'no máximo 5 a 6 dias por semana' },
    aumentoMax: { valor: 0.2, leitura: 'resumo', fonte: 'Brenner e Watson 2024', nota: 'subir no máximo 10% a 20% de uma semana para a outra' },
  },
  lesao: {
    sonoCurto: { valor: 1.58, ic: [1.05, 2.37], leitura: 'resumo', fonte: 'Gao 2019 (metanálise, 7 estudos)' },
    cargaSobeSonoCai: { valor: 2.25, ic: [1.46, 3.45], leitura: 'resumo', fonte: 'von Rosen 2017 (496 atletas, 52 semanas)' },
  },
  insulina: {
    pico: { valor: 70, leitura: 'citado', fonte: 'Amiel 1986; Ball 2006; Moran 1999', nota: 'sensibilidade cerca de 30% menor no meio da puberdade' },
    porPersonagem: { m13: 70, f13: 80, m16: 95, f16: 95, leitura: 'cenario', fonte: 'estimativa a partir da curva de Moran 1999 (pico no estágio 3, volta no 5, menina mais resistente em todos os estágios)', nota: 'só o 70 vem de artigo; 80 e 95 são interpolação, sem a tabela do estudo' },
    fatorSonoCurto: { valor: 0.8, leitura: 'cenario', fonte: 'valor de adulto (5 noites de 5 h, cerca de 20%); em adolescentes a direção é a mesma (Klingenberg 2013), sem número para a rotina real' },
  },
  cortisol: {
    fator13: { valor: 0.92, leitura: 'resumo', fonte: 'Wang 2018 (1.143 jovens)', nota: 'razão entre o meio das faixas de 13 a 15 anos (90 a 449 nmol/L) e de 16 a 18 (118 a 465)' },
    fator16: { valor: 1, leitura: 'resumo', fonte: 'Wang 2018; Silva 2015', nota: 'aos 16 a 18 anos o cortisol já está no patamar' },
  },
  fc: { erroTipico: { valor: 8, leitura: 'resumo', fonte: 'Mahon 2010', nota: 'diferença média entre a medida e a fórmula 208 − 0,7 × idade em jovens' } },
  hidratacao: { chegamComPoucaAgua: { valor: 0.76, leitura: 'resumo', fonte: 'Arnaoutis 2015 (jovens atletas de elite)' } },
};

export const PERSONAGENS = [
  { id: 'f13', nome: 'Menina, 13 anos', sexo: 'f', idade: 13, momento: 'Já passou do pico de crescimento (caso típico).' },
  { id: 'm13', nome: 'Menino, 13 anos', sexo: 'm', idade: 13, momento: 'Está perto do pico de crescimento (caso típico).' },
  { id: 'f16', nome: 'Menina, 16 anos', sexo: 'f', idade: 16, momento: 'Perto do fim da puberdade (caso típico).' },
  { id: 'm16', nome: 'Menino, 16 anos', sexo: 'm', idade: 16, momento: 'Perto do fim da puberdade (caso típico).' },
];

// Dias: 0 = segunda … 6 = domingo. Treinos em horas (início, fim). Quantidades são de cenário.
export const ROTINAS = [
  { id: 'aula', nome: 'Só a aula', resumo: 'A aula de Educação Física é quase toda a atividade da semana.', treinos: [] },
  { id: 'escolinha', nome: 'Aula e escolinha esportiva', resumo: 'Três treinos de 1h30 no contraturno.',
    treinos: [0, 2, 4].map((d) => ({ dia: d, inicio: 15, fim: 16.5, nome: 'Escolinha' })) },
  { id: 'competicao', nome: 'Aula e treino para competição', resumo: 'Cinco treinos de 2 horas e jogo no sábado.',
    treinos: [...[0, 1, 2, 3, 4].map((d) => ({ dia: d, inicio: 15, fim: 17, nome: 'Treino' })), { dia: 5, inicio: 9, fim: 11, nome: 'Jogo' }] },
];

export const TIPOS_AULA = [
  { id: 'leve', nome: 'Leve', fracao: PA.aula.leve.valor, forte: false },
  { id: 'comum', nome: 'Como costuma ser', fracao: PA.aula.comoCostumaSer.valor, forte: false },
  { id: 'mexer', nome: 'Planejada para mexer mais', fracao: PA.aula.planejadaParaMexer.valor, forte: true },
];
export const HORARIOS_AULA = [{ id: 7.5, nome: '7h30' }, { id: 9.5, nome: '9h30' }, { id: 11.17, nome: '11h10' }];
export const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export function planoPadrao() {
  return {
    aulaDias: [1, 3], aulaHora: 9.5, aulaTipo: 'comum', pausaAgua: false,
    deitarSemana: 23, deitarFim: 0, acordarFim: 9.5, telaNaCama: true,
    livreMin: 0, livreForte: false, semanaCompeticao: false,
  };
}

const mod24 = (h) => ((h % 24) + 24) % 24;

/** Hora em que o sono começa de fato: o relógio atrasado segura o sono até perto das 23h; a tela na cama atrasa mais. */
export function inicioDoSono(deitar, telaNaCama) {
  const facil = PA.sono.sonoFacilAPartirDeH.valor;
  const d = deitar < 12 ? deitar + 24 : deitar;                 // 0h30 vira 24,5
  return mod24(Math.max(d, facil) + (telaNaCama ? PA.sono.atrasoTelaH.valor : 0));
}

/** Treinos da semana, com a semana de competição (cenário: dois treinos com 1 hora a mais). */
export function treinosDaSemana(rotina, plano) {
  const t = rotina.treinos.map((x) => ({ ...x }));
  if (rotina.id === 'competicao' && plano.semanaCompeticao) { t[1].fim += 1; t[3].fim += 1; }
  return t;
}

/** Sete rotinas no formato do motor (uma por dia). */
export function montarSemana(rotina, plano) {
  const treinos = treinosDaSemana(rotina, plano), e = PA.escola;
  return DIAS.map((_, d) => {
    const util = d < 5;
    const doDia = treinos.filter((x) => x.dia === d);
    // compromisso cedo no fim de semana (jogo): acorda uma hora e meia antes
    const cedo = doDia.length ? Math.min(...doDia.map((x) => x.inicio)) - 1.5 : 24;
    const acordar = util ? e.acordarH.valor : Math.min(plano.acordarFim, cedo);
    // a noite que termina neste dia começou na véspera: domingo à noite segue a regra dos dias de aula
    const vesperaUtil = d === 0 || (d >= 1 && d <= 4);
    const inicio = inicioDoSono(vesperaUtil ? plano.deitarSemana : plano.deitarFim, plano.telaNaCama);
    const jornadas = [];
    if (util) jornadas.push({ tipo: 'compromisso', nome: 'Escola', inicio: e.entradaH.valor, fim: e.saidaH.valor });
    if (util && plano.aulaDias.includes(d)) {
      const tipo = TIPOS_AULA.find((x) => x.id === plano.aulaTipo);
      jornadas.push({ tipo: 'exercicio', nome: 'Aula de Educação Física', inicio: plano.aulaHora, fim: plano.aulaHora + e.aulasEF.duracaoMin / 60, vo2: tipo.forte ? 80 : tipo.id === 'leve' ? 40 : 60 });
    }
    for (const t of doDia) jornadas.push({ tipo: 'exercicio', nome: t.nome, inicio: t.inicio, fim: t.fim, vo2: 80 });
    const cafe = acordar + 0.25;
    const refeicoes = [{ hora: cafe, carboG: 50 }, { hora: util ? 12.5 : Math.max(13, cafe + 3.5), carboG: 50 }, { hora: 19.5, carboG: 50 }];
    return { sono: [{ inicio, fim: acordar }], refeicoes, jornadas, alcoolGkg: 0 };
  });
}

/** Roda o motor da semana com a necessidade de sono do adolescente e devolve o parâmetro do adulto ao lugar. */
export function simularSemanaAdolescente(rotinas) {
  const v = P.dividaSono.vigiliaCriticaH, antes = v.valor;
  v.valor = 24 - PA.sono.necessidadeH.valor;
  try { return simularSemana(rotinas); } finally { v.valor = antes; }
}

/** Tudo o que o painel mostra, a partir de personagem, rotina e plano. */
export function avaliar(personagem, rotina, plano) {
  const semana = montarSemana(rotina, plano), sim = simularSemanaAdolescente(semana);
  const treinos = treinosDaSemana(rotina, plano), e = PA.escola, a = PA.atividade;
  const tipo = TIPOS_AULA.find((x) => x.id === plano.aulaTipo);

  // sono
  const sonoPorDia = sim.resumo.map((r) => r.horasSono);
  const sonoMedio = sonoPorDia.reduce((s, x) => s + x, 0) / 7;
  const dividaPico = Math.max(...sim.resumo.map((r) => r.dividaAcumulada));

  // atividade moderada a vigorosa
  const minAula = plano.aulaDias.length * e.aulasEF.duracaoMin * tipo.fracao;
  const horasTreino = treinos.reduce((s, t) => s + (t.fim - t.inicio), 0);
  const minTreino = horasTreino * 60 * a.fracaoTreino.valor;
  const minLivre = plano.livreMin * 7;
  const minTotal = minAula + minTreino + minLivre;
  const fortes = new Set(treinos.map((t) => t.dia));
  if (tipo.forte) plano.aulaDias.forEach((d) => fortes.add(d));
  if (plano.livreMin > 0 && plano.livreForte) DIAS.forEach((_, d) => fortes.add(d));

  // carga de esporte organizado (a aula de Educação Física fica fora desta conta)
  const horasBase = rotina.treinos.reduce((s, t) => s + (t.fim - t.inicio), 0);
  const aumento = horasBase ? horasTreino / horasBase - 1 : 0;
  const diasTreino = new Set(treinos.map((t) => t.dia)).size;
  const diasDescanso = 7 - diasTreino;

  // avisos de lesão: só para quem treina (decisão de 30/12/2026)
  const treina = treinos.length > 0, sonoCurto = sonoMedio < PA.sono.limiarLesaoH.valor - 1e-9;
  const avisoLesao = !treina ? null : (sonoCurto && aumento > 0) ? { nivel: 2, vezes: PA.lesao.cargaSobeSonoCai.valor } : sonoCurto ? { nivel: 1, vezes: PA.lesao.sonoCurto.valor } : null;

  // insulina: índice de sensibilidade (100 = antes da puberdade); a glicemia do motor não muda
  const baseIns = PA.insulina.porPersonagem[personagem.id];
  const insulina = Math.round(baseIns * (sonoCurto ? PA.insulina.fatorSonoCurto.valor : 1));

  // cortisol da manhã (soro), com o desconto dos 13 aos 15 anos
  const fatorCort = personagem.idade < 16 ? PA.cortisol.fator13.valor : PA.cortisol.fator16.valor;
  const cortisolPico = +(P.cortisol.pico.valor * fatorCort).toFixed(1);

  const fcMaxima = Math.round(fcMax(personagem.idade));
  const aulaNoFim = plano.aulaHora >= 11;

  const metas = [
    { id: 'atividade', nome: 'Atividade na semana', ok: minTotal >= a.metaMinSemana.valor - 1e-9, valor: `${Math.round(minTotal)} de ${a.metaMinSemana.valor} min` },
    { id: 'fortes', nome: 'Dias com atividade forte', ok: fortes.size >= a.diasVigorosos.valor, valor: `${fortes.size} de ${a.diasVigorosos.valor}` },
    { id: 'sono', nome: 'Sono médio', ok: !sonoCurto, valor: `${sonoMedio.toFixed(1).replace('.', ',')} h (mínimo 8)` },
    { id: 'carga', nome: 'Esporte organizado', ok: horasTreino <= personagem.idade + 1e-9 && aumento <= PA.carga.aumentoMax.valor + 1e-9, valor: `${horasTreino.toFixed(1).replace('.', ',')} h (linha: ${personagem.idade})` },
    { id: 'descanso', nome: 'Dia sem treino', ok: diasDescanso >= 1, valor: `${diasDescanso} na semana` },
  ];
  return { semana, sim, sonoPorDia, sonoMedio, dividaPico, dividaFinal: sim.dividaFinal, minAula, minTreino, minLivre, minTotal, diasFortes: fortes.size,
    horasTreino, aumento, diasTreino, diasDescanso, avisoLesao, insulina, baseIns, cortisolPico, fcMaxima, aulaNoFim, metas, cumpriu: metas.every((m) => m.ok) };
}
