// Previsões do modo individual. O texto pessoal existe apenas no campo da tela atual.
import { P } from '../motor/parametros.js';
import { simularDia, PASSO_MIN } from '../motor/motor.js';
import { VARIAVEIS, DIVIDA, NOMES_DIAS, hhmm, pontoEm } from './prognostico.js';
import { ROTINAS } from './rotinas.js';
import { esc, fmt } from './ui.js';

const referencia = P.dividaSono.vigiliaCriticaH.valor;
const horas = h => `${fmt(h, 2)} h`;
const sentido = (a, b) => b > a ? 'maior' : b < a ? 'menor' : 'igual';

export function balancoSono(sem) {
  const dias = sem.resumo;
  const pico = Math.max(...dias.map(d => d.dividaAcumulada));
  const saldo = dias.at(-1).dividaAcumulada;
  const acima = dias.filter(d => d.horasAcordado > referencia).length;
  const quando = pico ? NOMES_DIAS[dias.findIndex(d => d.dividaAcumulada === pico)] : '';
  const leitura = acima
    ? `Em ${acima} de 7 dias, a vigília passou da referência do modelo. O pico foi de ${horas(pico)} (${quando}) e o saldo de domingo foi de ${horas(saldo)}.`
    : `Todos os dias ficaram dentro da referência de ${fmt(referencia, 2)} h de vigília do modelo.`;
  const mecanismo = `Cada dia acima de ${fmt(referencia, 2)} h de vigília acrescenta o excesso à dívida. Um dia abaixo dessa referência pode reduzi-la até zero. O saldo representa vigília acumulada no jogo, sem medir a recuperação de uma pessoa.`;
  return { pico, saldo, acima, quando, leitura, mecanismo };
}

const fatores = {
  vigilia: 'Tempo em vigília e saldo anterior',
  relogio: 'Fase do relógio biológico',
  refeicao: 'Tempo desde a refeição',
  treino: 'Intensidade e duração do treino',
  sono: 'Alternância entre sono e vigília',
};
// Uma justificativa curta por partida, sem aumentar as exigências a cada estimativa.
export function basePrevisao(variavel) {
  const tipos = {
    glicemia: ['treino', 'refeicao', 'sono'],
    cortisol: ['relogio', 'refeicao', 'treino'],
    divida: ['refeicao', 'treino', 'vigilia'],
    pressaoSono: ['relogio', 'sono', 'refeicao'],
  }[variavel];
  return `<label class="base-previsao">Que fator guiou sua previsão?
    <select id="base" required autocomplete="off"><option value="" disabled selected>Escolha um fator</option>
    ${tipos.map(k => `<option value="${k}">${fatores[k]}</option>`).join('')}</select></label>`;
}

export function leituraBase(variavel, base) {
  const chave = {
    glicemia: 'O modelo soma ao valor de base as respostas às refeições. Observe o intervalo entre comer e fazer a leitura.',
    cortisol: 'A curva do horário fornece a base. Um treino pode modificá-la conforme a intensidade, a duração e o momento da leitura.',
    divida: 'O tempo de vigília de cada dia altera o saldo trazido dos dias anteriores.',
    pressaoSono: 'A necessidade de sono aumenta durante a vigília e diminui ao dormir no modelo.',
  }[variavel];
  const entra = {
    glicemia: ['refeicao'], cortisol: ['relogio', 'treino'], divida: ['vigilia'], pressaoSono: ['sono'],
  }[variavel].includes(base);
  return `Você considerou “${fatores[base]}”. ${entra ? '' : 'Esse fator não entra diretamente nesse cálculo do jogo. '}${chave}`;
}

export function memoriaPrevisao(q) {
  const def = q.variavel === 'divida' ? DIVIDA : VARIAVEIS[q.variavel];
  const momento = q.tipo === 'divida' ? `ao fim de ${NOMES_DIAS[q.dia]}`
    : `${q.dia == null ? '' : NOMES_DIAS[q.dia] + ', '}às ${hhmm(q.hora)}`;
  const exibir = v => `${fmt(v, def.casas)} ${def.unidade}`;
  return `${def.nome} ${momento}. Você previu ${exibir(q.palpite)} e o modelo indicou ${exibir(q.valor)}. ${leituraBase(q.variavel, q.base)}`;
}

export function reflexao(pergunta, transferencia) {
  return `<details class="nota-pessoal">
    <summary>Reflexão fisiológica pessoal · opcional</summary>
    <p class="muted nota">Terminar a partida é uma etapa. Para revisar o raciocínio, use os dados do jogo. As notas ficam nesta tela, sem envio ao professor. Elas ficam fora da pontuação e da impressão e são descartadas ao sair desta tela.</p>
    <p>${esc(pergunta)}</p>
    <label>Que leitura sustenta ou contraria sua previsão? Indique o valor, a unidade e o momento.
      <textarea rows="2" maxlength="400" autocomplete="off" spellcheck="false"></textarea></label>
    <label>Que mecanismo liga a escolha da rotina a esse dado?
      <textarea rows="2" maxlength="500" autocomplete="off" spellcheck="false"></textarea></label>
    <label>O que manteria ou mudaria na sua explicação e por quê?
      <textarea rows="2" maxlength="400" autocomplete="off" spellcheck="false"></textarea></label>
    <label>${esc(transferencia)} Justifique sua previsão.
      <textarea rows="2" maxlength="400" autocomplete="off" spellcheck="false"></textarea></label>
    <p class="nota" role="status">0 de 4 registros pessoais. O jogo não avalia o texto.</p>
    <button class="btn sec sm" type="button" data-apagar>Apagar notas</button>
  </details>`;
}

// Os campos não pertencem a um formulário e não são serializados com o resultado.
export function ativarNotas(raiz) {
  for (const bloco of raiz.querySelectorAll('.nota-pessoal')) {
    const campos = [...bloco.querySelectorAll('textarea')];
    const contar = () => {
      const n = campos.filter(c => c.value.trim()).length;
      bloco.querySelector('[role="status"]').textContent = `${n} de ${campos.length} registros pessoais. O jogo não avalia o texto.`;
    };
    bloco.oninput = contar;
    bloco.querySelector('[data-apagar]').onclick = () => {
      campos.forEach(c => { c.value = ''; });
      contar();
      campos[0].focus();
    };
  }
}

export const transferencia = {
  glicemia: 'Em outro dia, se o almoço mudar das 12h para as 13h, como ficará a glicemia às 12h50 com a mesma refeição?',
  cortisol: 'Se um treino de 30 min passar das 8h para as 18h, o que você esperaria da curva de base do cortisol no fim da sessão?',
  divida: 'Numa semana de provas com 17 h de vigília por dia, o que aconteceria ao saldo de domingo se você antecipasse o sono de quarta em uma hora?',
  pressaoSono: 'Em outro turno, se você acordasse uma hora mais cedo sem antecipar a hora de deitar, como ficaria a necessidade de sono ao acordar?',
};

export function previsaoDoDia(rotina) {
  const treino = rotina.jornadas.find(j => j.tipo === 'exercicio');
  if (treino) {
    // Durações de 15 e 45 min podem terminar entre duas amostras do motor.
    const hora = Math.ceil(treino.fim * 60 / PASSO_MIN) * PASSO_MIN / 60;
    return {
      variavel: 'cortisol', contexto: `Treino das ${hhmm(treino.inicio)} às ${hhmm(treino.fim)} a ${treino.vo2}% do VO₂máx.`,
      pergunta: `Às ${hhmm(hora)}, como ficará o cortisol no soro em relação ao mesmo horário sem esse treino?`,
      momentos: ['Sem treino', 'Com treino'], hora, unidade: 'µg/dL', casas: 2,
    };
  }
  const r = rotina.refeicoes[0];
  if (r) {
    const hora = r.hora, depois = hora + 1;
    return {
      variavel: 'glicemia', contexto: `${r.nome} às ${hhmm(hora)} com ${r.carboG} g de carboidrato.`,
      pergunta: `Às ${hhmm(depois)}, como estará a glicemia em relação ao início dessa refeição?`,
      momentos: [hhmm(hora), hhmm(depois)], valores: [hora, depois], unidade: 'mg/dL', casas: 1,
    };
  }
  const sono = rotina.sono.at(-1);
  return {
    variavel: 'pressaoSono', contexto: `Acordar às ${hhmm(sono.fim)} e dormir às ${hhmm(sono.inicio)}.`,
    pergunta: 'Ao deitar, como estará a necessidade de sono em relação ao despertar?',
    momentos: ['Ao acordar', 'Ao deitar'], valores: [sono.fim, sono.inicio], unidade: '(índice de 0 a 1)', casas: 2,
  };
}

export function previsaoDaSemana(sem) {
  const vigilia = sem.resumo.map((r, d) => `${NOMES_DIAS[d].slice(0, 3)} ${fmt(r.horasAcordado, 1)} h`).join(' · ');
  return {
    variavel: 'divida', contexto: `Tempo acordado em cada dia da rotina · ${vigilia}.`,
    pergunta: 'Como ficará a dívida de sono no fim de domingo em relação ao fim de sexta?',
    momentos: ['Sexta', 'Domingo'], unidade: 'h', casas: 2,
  };
}

export function compararLeituras(q, valores, escolha, base) {
  const leituras = valores.map(v => Number(v.toFixed(q.casas)));
  const direcao = sentido(...leituras);
  const par = q.momentos.map((m, i) => `${m} · ${fmt(leituras[i], q.casas)} ${q.unidade}`).join(' → ');
  return {
    par, direcao, escolha, variavel: q.variavel,
    texto: `${par}. Sua previsão foi “${escolha}”. A segunda leitura foi ${direcao}${direcao === 'igual' ? ' à primeira' : ' que a primeira'}. ${leituraBase(q.variavel, base)}`,
  };
}

export function previsaoNaTela(q, botao) {
  return `<section class="card previsao">
    <div class="rotulo">Antes de ver o resultado</div><p class="muted">${esc(q.contexto)}</p>
    <h2 id="pergunta-previsao" tabindex="-1">${esc(q.pergunta)}</h2>
    <form autocomplete="off">
      <div role="group" aria-labelledby="pergunta-previsao" class="alternativas">
        ${['menor', 'igual', 'maior'].map(k => `<label><input type="radio" name="direcao" value="${k}" required>${k}</label>`).join('')}
      </div>
      ${basePrevisao(q.variavel)}
      <button type="submit" class="btn ok block" id="prever">${esc(botao)}</button>
    </form>
  </section>`;
}

export function aoPrever(raiz, continuar) {
  const form = raiz.querySelector('.previsao form');
  form.onsubmit = ev => {
    ev.preventDefault();
    if (form.reportValidity()) continuar(form.elements.direcao.value, form.querySelector('#base').value);
  };
}

export function leiturasDoDia(q, dia) {
  if (q.variavel === 'cortisol') {
    const p = pontoEm(dia, q.hora);
    return [p.cortisolBase, p.cortisol];
  }
  return q.valores.map(h => pontoEm(dia, h)[q.variavel]);
}


// A e B diferem em uma única entrada. As duas leituras vêm do mesmo motor usado nas partidas.
export const contrastes = {
  glicemia: {
    nome: 'Refeição', rotina: 'plantao-noturno-sono-diurno',
    contexto: 'Plantão das 20h às 4h. Mesmo sono e mesma porção de 50 g de carboidrato. Muda apenas a hora do jantar.',
    momentos: ['A · Jantar às 21h', 'B · Jantar às 22h'], horas: [21.5, 23], unidade: 'mg/dL', casas: 1,
    mudar: r => { r.refeicoes[0].hora = 22; },
    explicar: 'Na curva do jogo, a glicemia sobe depois de comer e depois retorna à base. O horário da leitura determina qual parte da curva você compara.',
  },
  cortisol: {
    nome: 'Treino', rotina: 'diurna-treino-tarde',
    contexto: 'Mesma corrida das 18h às 18h30, com o mesmo sono e as mesmas refeições. Muda apenas a intensidade.',
    momentos: ['A · 40% do VO₂máx', 'B · 80% do VO₂máx'], horas: [18.5, 18 + 10 / 60], unidade: 'µg/dL', casas: 2,
    mudar: r => { r.jornadas.find(j => j.tipo === 'exercicio').vo2 = 40; },
    explicar: 'O modelo soma o efeito do exercício à curva do cortisol do horário. Para o mesmo tempo de treino, o efeito depende da intensidade e pode demorar a aparecer.',
  },
  pressaoSono: {
    nome: 'Sono', rotina: 'diurna-treino-tarde',
    contexto: 'O despertar continua às 7h. As refeições e o treino são iguais. Muda apenas a hora de deitar.',
    momentos: ['A · Dormir às 23h', 'B · Dormir às 22h'], horas: [7, 21.5], unidade: '(índice de 0 a 1)', casas: 3,
    mudar: r => { r.sono[0].inicio = 22; },
    explicar: 'O jogo repete cada rotina. O tempo dormindo altera a necessidade de sono ao acordar. Depois, o tempo em vigília modifica essa diferença.',
  },
};

export function duasRotinas(chave) {
  const caso = contrastes[chave];
  const a = ROTINAS.find(r => r.id === caso.rotina);
  const b = JSON.parse(JSON.stringify(a));
  caso.mudar(b);
  return chave === 'cortisol' ? [b, a] : [a, b];
}

export function desafio(chave, etapa = 0) {
  const { contexto, horas: instantes, momentos, unidade, casas, explicar } = contrastes[chave];
  const nome = { glicemia: 'a glicemia', cortisol: 'o cortisol no soro', pressaoSono: 'a necessidade de sono' }[chave];
  const hora = instantes[etapa];
  return {
    contexto, momentos, unidade, casas, variavel: chave, explicar, hora,
    pergunta: `Às ${hhmm(hora)}, ${nome} na rotina B será menor, igual ou maior em relação à rotina A?`,
  };
}

export function contrasteNaHora(q) {
  return duasRotinas(q.variavel).map(r => pontoEm(simularDia(r), q.hora)[q.variavel]);
}

export function comparar(tela, voltar, chave = 'glicemia', etapa = 0, anterior = null) {
  tela.onclick = null;
  const q = desafio(chave, etapa);
  const topo = `<section class="card">
    <h2>Comparar duas rotinas</h2>
    <div class="grade escolhas-caso">${Object.entries(contrastes).map(([k, c]) =>
      `<button class="btn sec sm ${k === chave ? 'on' : ''}" data-caso="${k}" aria-pressed="${k === chave}">${c.nome}</button>`).join('')}</div>
    <div class="grade c2 cenarios">${q.momentos.map(m => `<b>${m}</b>`).join('')}</div></section>`;
  const mostrar = conteudo => {
    tela.innerHTML = topo + conteudo + '<button class="link" id="fecha-comp">Voltar</button>';
    tela.querySelectorAll('[data-caso]').forEach(b => {
      b.onclick = () => comparar(tela, voltar, b.dataset.caso);
    });
    tela.querySelector('#fecha-comp').onclick = voltar;
    scrollTo(0, 0);
  };
  mostrar(previsaoNaTela(q, 'Conferir minha previsão'));
  aoPrever(tela, (escolha, base) => {
    const agora = compararLeituras(q, contrasteNaHora(q), escolha, base);
    mostrar(`<section class="card balanco"><div class="rotulo">Modelo didático · ${hhmm(q.hora)}</div>
      <h2>${agora.direcao === escolha ? 'A previsão se confirmou' : 'O resultado foi diferente'}</h2>
      <p>${esc(agora.texto)}</p><p class="muted">${esc(q.explicar)}</p>
      ${anterior ? `<p>Na primeira comparação, às ${hhmm(contrastes[chave].horas[0])} · ${esc(anterior.par)}.</p>` : ''}
      ${reflexao(anterior ? 'Por que mudar a hora da leitura pode alterar a comparação entre A e B?' : 'Que parte do mecanismo explica o resultado? Você manteria a previsão em outro horário?', transferencia[chave])}
      </section>${etapa ? '<button class="btn sec block" id="outra">Repetir o teste</button>' : '<button class="btn ok block" id="outra">Prever em outro horário</button>'}`);
    ativarNotas(tela);
    tela.querySelector('#outra').onclick = () => comparar(tela, voltar, chave, etapa ? 0 : 1, etapa ? null : agora);
  });
}

