import test from 'node:test';
import assert from 'node:assert/strict';
import { escolhasPadrao, conferir, montarRotina, passo, leitura, residuoSono, custoDoDia } from './rotina-montada.js';
import { simularDia } from '../motor/motor.js';

const com = (m) => { const e = escolhasPadrao(); m(e); return e; };

test('rotina padrão é válida e vira rotina do motor', () => {
  const e = escolhasPadrao(); assert.deepEqual(conferir(e), []);
  const r = montarRotina(e);
  assert.equal(r.refeicoes.length, 3); assert.equal(r.jornadas.length, 1); assert.equal(r.alcoolGkg, 0);
  assert.equal(simularDia(r).pontos.length, 144);
});

test('passo de 30 min dá a volta no relógio', () => { assert.equal(passo(23.5, 1), 0); assert.equal(passo(0, -1), 23.5); assert.equal(passo(7, 1), 7.5); });

test('impedimentos: sono curto demais, refeição, exercício e trabalho em hora de sono', () => {
  assert.ok(conferir(com((e) => { e.dormir = 5; })).some((t) => t.includes('pelo menos')));
  assert.ok(conferir(com((e) => { e.dormir = 18; })).some((t) => t.includes('não pode passar')));
  assert.ok(conferir(com((e) => { e.cafe.hora = 6; })).some((t) => t.includes('café')));
  assert.ok(conferir(com((e) => { e.exercicio = { nivel: 'intenso', hora: 6.75, dur: 30 }; })).some((t) => t.includes('exercício')));
  assert.ok(conferir(com((e) => { e.trabalho = { on: true, inicio: 22, fim: 6 }; })).some((t) => t.includes('trabalho')));
  assert.deepEqual(conferir(com((e) => { e.lanche = { on: false, hora: 3 }; })), []);
});

test('trabalho que atravessa a noite vira jornada noturna e dispara o alerta do sono', () => {
  const e = com((x) => { x.dormir = 8; x.acordar = 15; x.trabalho = { on: true, inicio: 22, fim: 6 }; x.cafe.hora = 16; x.almoco.hora = 21; x.jantar.hora = 3; });
  assert.deepEqual(conferir(e), []);
  const r = montarRotina(e);
  assert.equal(r.jornadas[0].tipo, 'trabalho-noturno');
  assert.ok(leitura(r).some((t) => t.includes('relógio')));
});

test('leitura: exercício intenso, álcool e sono curto aparecem com números do motor', () => {
  const r = montarRotina(com((e) => { e.dormir = 2; e.acordar = 7; e.exercicio = { nivel: 'intenso', hora: 18, dur: 30 }; e.alcool = 'muito'; }));
  const t = leitura(r).join(' ');
  assert.match(t, /62% acima/); assert.match(t, /34 minutos de sono REM/); assert.match(t, /5 horas de sono/);
  const s = residuoSono(r); assert.ok(s.aoAcordar > s.comOitoHoras);
  const leve = leitura(montarRotina(com((e) => { e.exercicio = { nivel: 'leve', hora: 18, dur: 30 }; }))).join(' ');
  assert.match(leve, /não tira o cortisol/); assert.doesNotMatch(leve, /REM/);
});

test('sem refeições a glicemia fica na base', () => {
  const r = montarRotina(com((e) => { e.cafe.on = e.almoco.on = e.jantar.on = false; }));
  const d = simularDia(r); assert.ok(d.pontos.every((p) => Math.abs(p.glicemia - 92.8) < 0.01));
  assert.ok(leitura(r, d).some((t) => t.includes('base o dia todo')));
});

import { leitura as leituraFC } from './rotina-montada.js';
import { ROTINAS as ROTINAS_FC } from './rotinas.js';
test('leitura: o exercício mostra a frequência cardíaca esperada e a faixa', () => {
  const treino = ROTINAS_FC.find((r) => r.id === 'diurna-treino-tarde'), leve = ROTINAS_FC.find((r) => r.id === 'treino-leve');
  const nota = (r) => leituraFC(r).find((n) => n.includes('frequência cardíaca de um adulto'));
  const bpm = (n) => Number(/por volta de (\d+) bpm/.exec(n)[1]);
  assert.ok(nota(treino) && nota(leve));
  assert.ok(bpm(nota(treino)) > bpm(nota(leve)), 'mais intenso, mais frequência');
  assert.ok(bpm(nota(treino)) <= 195, 'não passa da FCmáx');
  assert.ok(bpm(nota(leve)) > 54);
});

test('a leitura aceita sessão de 15 min terminando entre amostras do motor', () => {
  const e = escolhasPadrao();
  e.exercicio = { hora: 18, nivel: 'intenso', dur: 15 };
  assert.deepEqual(conferir(e), []);
  assert.ok(leitura(montarRotina(e)).some((texto) => texto.includes('frequência cardíaca')));
});

test('ligar ou desligar o trabalho ou estudo muda o custo do dia (conta de horas, sem inventar fisiologia)', () => {
  const com8 = montarRotina(com((e) => { e.trabalho = { on: true, inicio: 8, fim: 16 }; })), sem = montarRotina(com((e) => { e.trabalho = { on: false, inicio: 8, fim: 16 }; }));
  const a = custoDoDia(com8), b = custoDoDia(sem);
  assert.equal(a.trab, 8); assert.equal(b.trab, 0);
  assert.equal(a.numeros.length, b.numeros.length + 1); assert.ok(a.numeros.some((n) => n.rotulo === 'de trabalho ou estudo' && n.valor === '8,0 h'));
  assert.match(a.frase, /8,0 h desse tempo são de/); assert.ok(!/desse tempo são de/.test(b.frase));
  assert.equal(a.sono, b.sono);   // as horas de sono e a dívida não mudam: o trabalho só aparece como horas ocupadas
});

test('o custo do dia mostra o álcool (REM perdido) e a hora em que o exercício termina', () => {
  const sem = custoDoDia(montarRotina(com((e) => { e.alcool = 'nao'; }))), pouco = custoDoDia(montarRotina(com((e) => { e.alcool = 'pouco'; })));
  assert.equal(sem.rem, 0); assert.ok(pouco.rem > 0); assert.match(pouco.frase, /O álcool antes de dormir tirou cerca de \d+ min de sono REM/); assert.ok(pouco.numeros.some((n) => /REM/.test(n.rotulo)));
  assert.ok(!sem.numeros.some((n) => /REM/.test(n.rotulo)));
  const cedo = custoDoDia(montarRotina(com((e) => { e.trabalho = { on: false, inicio: 8, fim: 9 }; e.exercicio = { nivel: 'leve', hora: 7, dur: 30 }; }))), tarde = custoDoDia(montarRotina(com((e) => { e.trabalho = { on: false, inicio: 8, fim: 9 }; e.exercicio = { nivel: 'leve', hora: 18, dur: 30 }; })));
  assert.match(cedo.frase, /termina às 7h30, quando a curva do cortisol do horário está em/); assert.match(tarde.frase, /termina às 18h30/); assert.notEqual(cedo.frase, tarde.frase);
});
