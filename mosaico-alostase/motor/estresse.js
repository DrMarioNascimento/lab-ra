import { curvaResposta } from './respostas.js';

export const DURACAO_ESTRESSE = 15;
export const JANELA_ESTRESSE = 90;
const curvaSaliva = curvaResposta('estresse');
const basalSaliva = curvaSaliva[0].valor;

// Helminen e Scheer (2023), Tabela 2. O pico reúne os máximos durante fala/cálculo.
export const CARDIO_ESTRESSE = [
  { min: 0, rotulo: 'Basal', fc: 77.4, sis: 115.6, dia: 67.9 },
  { min: 5, rotulo: 'Preparação', fc: 76.8, sis: 122.7, dia: 74.7 },
  { min: 15, rotulo: 'Pico durante a tarefa', fc: 86.4, sis: 133.3, dia: 82.0 },
  { min: 25, rotulo: 'Recuperação · 10 min', fc: 75.8, sis: 119.6, dia: 71.4 },
  { min: 35, rotulo: 'Recuperação · 20 min', fc: 75.2, sis: 116.1, dia: 70.8 },
];
const basalCardio = CARDIO_ESTRESSE[0];
const cardio = [...CARDIO_ESTRESSE, { ...basalCardio, min: 50 }];

function respostaNoMinuto(min) {
  let saliva = 0;
  if (min < curvaSaliva.length) saliva = curvaSaliva[min].valor - basalSaliva;
  else saliva = (curvaSaliva.at(-1).valor - basalSaliva) * (JANELA_ESTRESSE - min) / (JANELA_ESTRESSE - curvaSaliva.length + 1);
  const depois = cardio.findIndex((ponto) => ponto.min >= min);
  if (depois < 1) return { saliva, fc: 0, sis: 0, dia: 0 };
  const a = cardio[depois - 1], b = cardio[depois];
  const fracao = (min - a.min) / (b.min - a.min);
  const delta = (k) => a[k] + (b[k] - a[k]) * fracao - basalCardio[k];
  return { saliva, fc: delta('fc'), sis: delta('sis'), dia: delta('dia') };
}
const PULSO = Array.from({ length: JANELA_ESTRESSE + 1 }, (_, min) => respostaNoMinuto(min));

const SEM_ESTRESSE = Object.freeze({ saliva: 0, fc: 0, sis: 0, dia: 0 });

export function efeitoEstresseSocial(eventos, min) {
  if (!eventos.length) return SEM_ESTRESSE;
  const efeito = { ...SEM_ESTRESSE };
  for (const { inicio } of eventos) {
    const pulso = PULSO[min - inicio];
    if (!pulso) continue;
    efeito.saliva += pulso.saliva;
    efeito.fc += pulso.fc;
    efeito.sis += pulso.sis;
    efeito.dia += pulso.dia;
  }
  return efeito;
}
