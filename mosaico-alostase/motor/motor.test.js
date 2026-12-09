import test from 'node:test';
import assert from 'node:assert/strict';
import { P } from './parametros.js';
import { cortisolBase, fatorExercicio, efeitoExercicioCortisol, simularDia, faixaCortisol, PASSO_MIN } from './motor.js';
import { ROTINAS } from './rotinas-exemplo.js';

const perto = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} deveria estar a ${tol} de ${b}`);

test('cortisol: pico, nadir e cruzamentos do mesor nos horários de Debono', () => {
  const c = P.cortisol;
  perto(cortisolBase(c.pico.hora), 15.5, 0.01);
  perto(cortisolBase(c.nadir.hora), 2.0, 0.01);
  perto(cortisolBase(c.repousoFim.hora), 5.2, 0.01);
  perto(cortisolBase(c.repousoIni.hora), 5.2, 0.01);
});

test('cortisol: curva contínua, com um pico e um nadir, e abaixo do mesor na fase de repouso', () => {
  let max = -1, min = 99, salto = 0, ant = cortisolBase(0);
  for (let m = 0; m <= 1440; m += 5) {
    const v = cortisolBase(m / 60);
    max = Math.max(max, v); min = Math.min(min, v); salto = Math.max(salto, Math.abs(v - ant)); ant = v;
  }
  perto(max, 15.5, 0.02); perto(min, 2.0, 0.02);
  assert.ok(salto < 0.6, `salto de ${salto} em 5 min`);
  for (const h of [20.5, 22, 23.5, 1, 3, 5]) assert.ok(cortisolBase(h) < 5.2, `às ${h}h deveria estar abaixo do mesor`);
  for (const h of [6.5, 9, 12, 15, 19]) assert.ok(cortisolBase(h) > 5.2, `às ${h}h deveria estar acima do mesor`);
});

test('cortisol: área de 24 h e média dentro do intervalo de Debono', () => {
  let area = 0;
  for (let m = 0; m < 1440; m++) area += cortisolBase((m + 0.5) / 60) / 60;
  assert.ok(area >= P.cortisol.auc24.min && area <= P.cortisol.auc24.max, `área ${area.toFixed(1)}`);
  perto(area, 160.2, 2);
  const media = area / 24;
  assert.ok(media >= 5.9 && media <= 7.5, `média ${media.toFixed(2)}`);
});

test('exercício: sem efeito a 40%, efeito crescente até 80%, nada abaixo da latência de 20 min', () => {
  assert.equal(fatorExercicio(40, 30), 1);
  assert.equal(fatorExercicio(80, 5), 1);
  assert.equal(fatorExercicio(80, 15), 1);            // 15 min: antes da latência
  assert.equal(fatorExercicio(80, 20), 1);
  assert.ok(fatorExercicio(80, 25) > 1 && fatorExercicio(80, 25) < fatorExercicio(80, 30));
  assert.ok(fatorExercicio(60, 30) > 1 && fatorExercicio(60, 30) < fatorExercicio(80, 30));
  perto(fatorExercicio(80, 30), 1.62, 1e-9);          // ponto médio de Hill 2008 (+83,1%) e VanBruggen 2011 (+40,4%)
  perto(fatorExercicio(80, 90), 1.62, 1e-9);          // acima de 30 min não cresce: sem dado lido
});

test('exercício: latência de 20 min, subida até o pico no fim da sessão e decaimento exponencial depois', () => {
  const j = { inicio: 18, fim: 18.5, vo2: 80 };
  const ef = (min) => efeitoExercicioCortisol(j, min);
  assert.equal(ef(-5), 0); assert.equal(ef(0), 0); assert.equal(ef(20), 0);        // latência
  assert.ok(ef(25) > 0 && ef(25) < ef(28) && ef(28) < ef(30));                      // subida
  const pico = ef(30);
  perto(pico, cortisolBase(18.5) * (1.62 - 1), 1e-9);                                // pico = alvo, no fim
  perto(ef(50), pico, 1e-9);                                                         // platô de 30 min a 80% (VanBruggen 2011)
  perto(ef(30 + 30 + 60), pico / 2, 1e-9);                                           // meia-vida de 60 min
  assert.ok(ef(30 + 30 + 240) < pico * 0.07);                                        // volta quase toda em 4 h
  assert.equal(efeitoExercicioCortisol({ ...j, vo2: 40 }, 30), 0);                  // 40%: nada
  assert.equal(efeitoExercicioCortisol({ ...j, fim: 18.25 }, 15), 0);               // 15 min: nada
});

test('exercício: o mesmo treino parte de bases diferentes de manhã e à noite', () => {
  const dia = (ini) => simularDia({ sono: [{ inicio: 23, fim: 7 }], jornadas: [{ tipo: 'exercicio', inicio: ini, fim: ini + 0.5, vo2: 80 }] });
  const em = (r, h) => r.pontos.find((p) => Math.abs(p.hora - h) < 1e-6);
  const manha = em(dia(8), 8.5), noite = em(dia(19), 19.5);
  perto(manha.cortisol / manha.cortisolBase, 1.62, 0.01);
  perto(noite.cortisol / noite.cortisolBase, 1.62, 0.01);
  assert.ok(manha.cortisol - manha.cortisolBase > 2 * (noite.cortisol - noite.cortisolBase));
  // a 80% o valor se mantém 30 min depois do fim (VanBruggen)
  perto(em(dia(19), 20).cortisol - em(dia(19), 20).cortisolBase, noite.cortisol - noite.cortisolBase, 0.3);
});

test('glicemia: base, pico e tempo do pico conforme Freckmann; fica na faixa de 70 a 180', () => {
  const r = simularDia(ROTINAS.diurna);
  const antes = r.pontos.find((p) => Math.abs(p.hora - 7.5) < 1e-6);
  perto(antes.glicemia, 92.8, 1.5);
  const janela = r.pontos.filter((p) => p.hora > 7.5 && p.hora < 10);
  const pico = janela.reduce((a, b) => (b.glicemia > a.glicemia ? b : a));
  perto(pico.glicemia, 92.8 + 50.9, 1.5);
  perto((pico.hora - 7.5) * 60, 50, PASSO_MIN);
  for (const p of r.pontos) assert.ok(p.glicemia >= 70 && p.glicemia <= 180);
  const madrugada = r.pontos.filter((p) => p.hora >= 2 && p.hora <= 5);
  for (const p of madrugada) perto(p.glicemia, 92.8, 1);
});

test('pressão de sono: sobe acordado, cai dormindo, fica entre 0 e 1', () => {
  const r = simularDia(ROTINAS.diurna);
  const em = (h) => r.pontos.find((p) => Math.abs(p.hora - h) < 1e-6).pressaoSono;
  assert.ok(em(22.5) > em(12) && em(12) > em(7.5));
  assert.ok(em(6.5) < em(1));
  for (const p of r.pontos) assert.ok(p.pressaoSono > 0 && p.pressaoSono < 1);
  const curta = simularDia(ROTINAS.noiteAtiva);
  assert.ok(Math.min(...curta.pontos.map((p) => p.pressaoSono)) > Math.min(...r.pontos.map((p) => p.pressaoSono)), 'com 5 h de sono a pressão não zera tanto');
});

test('jornada noturna: nas primeiras noites o cortisol não se desloca e o sono cai na fase ativa', () => {
  const r = simularDia(ROTINAS.noturna);
  for (const p of r.pontos) assert.equal(p.cortisol, p.cortisolBase);
  const pico = r.pontos.reduce((a, b) => (b.cortisol > a.cortisol ? b : a));
  perto(pico.hora, 8.5, 0.2);
  assert.ok(pico.dormindo);
  assert.ok(r.alertas.some((a) => a.tipo === 'sono-na-fase-ativa'));
  assert.ok(!simularDia(ROTINAS.diurna).alertas.some((a) => a.tipo === 'sono-na-fase-ativa'));
});

test('noite ativa: o álcool tira REM, não horas', () => {
  const r = simularDia(ROTINAS.noiteAtiva);
  assert.equal(r.sonoQualidade.horas, 5);
  perto(r.sonoQualidade.remPerdidoMin, 40.4 * 0.75, 0.1);
  assert.equal(simularDia({ ...ROTINAS.noiteAtiva, alcoolGkg: 0.2 }).sonoQualidade.remPerdidoMin, 0);
});

test('saída: 144 pontos de 10 min e 24 pontos de hora cheia; faixa de tolerância contém o valor', () => {
  const r = simularDia(ROTINAS.diurna);
  assert.equal(r.pontos.length, 144);
  assert.equal(r.porHora.length, 24);
  const [a, b] = faixaCortisol(15.5);
  perto(a, 11.7, 0.01); perto(b, 20.6, 0.01);
});

test('todo parâmetro numérico declara a leitura', () => {
  const ok = new Set(['completo', 'resumo', 'modelagem']);
  const anda = (o, caminho) => {
    if (Array.isArray(o)) return o.forEach((x, i) => anda(x, `${caminho}[${i}]`));
    if (o && typeof o === 'object') {
      if ('valor' in o || 'fator' in o || 'hora' in o) assert.ok(ok.has(o.leitura), `${caminho} sem leitura`);
      for (const [k, v] of Object.entries(o)) anda(v, `${caminho}.${k}`);
    }
  };
  anda(P, 'P');
});

test('glicemia: relógio 6 h fora de fase sobe 6%, 3 h ou menos não muda (Scheer 2009)', () => {
  const base = { sono: [{ inicio: 23, fim: 7 }], refeicoes: [{ hora: 7.5, carboG: 50 }] };
  const pico = (d) => Math.max(...simularDia({ ...base, deslocamentoRelogioH: d }).pontos.map((p) => p.glicemia));
  const p0 = pico(0);
  assert.equal(pico(3), p0);
  assert.ok(Math.abs(pico(6) / p0 - 1.06) < 0.002);
  assert.ok(Math.abs(pico(-12) / p0 - 1.06) < 0.002, 'simétrico e satura');
  assert.ok(pico(4.5) > p0 && pico(4.5) < pico(6));
});

test('cortisol do exercício: soma no soro, nada antes dos 20 min, pico no fim e volta; 45 min não passa do pico de 30', () => {
  const dia = (dur, vo2 = 80) => simularDia({ sono: [{ inicio: 23, fim: 7 }], jornadas: [{ tipo: 'exercicio', inicio: 17, fim: 17 + dur / 60, vo2 }] });
  const em = (r, h) => r.pontos.reduce((a, b) => (Math.abs(b.hora - h) < Math.abs(a.hora - h) ? b : a));   // passo de 10 min
  const r30 = dia(30), r45 = dia(45);
  assert.ok(Math.abs(em(r30, 17 + 15 / 60).cortisolExercicio) < 1e-9);                      // 15 min: antes da latência
  assert.ok(em(r30, 17.5).cortisolExercicio > 0.5);                                      // fim: pico
  assert.ok(em(r30, 17.5).cortisolExercicio > em(r30, 17 + 25 / 60).cortisolExercicio);
  assert.ok(em(r30, 19).cortisolExercicio < em(r30, 17.5).cortisolExercicio / 1.5);     // já caindo
  assert.ok(em(r30, 21.5).cortisolExercicio < em(r30, 17.5).cortisolExercicio / 3);
  const fim45 = em(r45, 17 + 50 / 60);   // 5 min depois do fim, ainda no platô
  perto(fim45.cortisol - fim45.cortisolBase, fim45.cortisolExercicio, 0.011);          // soma no mesmo soro
  perto(fim45.cortisolExercicio, cortisolBase(17.75) * 0.62, 0.02);                     // fator capado em 30 min: 1,62 também aos 45
  assert.ok(dia(30, 40).pontos.every((p) => p.cortisolExercicio === 0));                // 40%: nada
  assert.ok(dia(15).pontos.every((p) => p.cortisolExercicio === 0));                    // 15 min: nada
});
