import { corridaAsset } from "@/lib/organismo/asset";
import {
  fmt,
  type Band,
  bandOf,
  type GroupId,
  type SimState,
} from "./model";

export type Tone = "cyan" | "violet" | "amber" | "coral" | "lime" | "prova";

export const GROUPS: {
  id: GroupId;
  nome: string;
  curto: string;
  sub: string;
  icon: string;
  tone: Tone;
}[] = [
  {
    id: "sensores",
    nome: "Sensores periféricos",
    curto: "Sensores",
    sub: "Com que força avisar o centro",
    icon: corridaAsset("/organismo/sensores.jpg"),
    tone: "cyan",
  },
  {
    id: "centro",
    nome: "Centro cardiorrespiratório",
    curto: "Centro",
    sub: "SNS e PSNS, efeito na hora",
    icon: corridaAsset("/organismo/centro.jpg"),
    tone: "violet",
  },
  {
    id: "coracao",
    nome: "Coração e vasos",
    curto: "Coração",
    sub: "Débito que a pressão usa",
    icon: corridaAsset("/organismo/coracao.jpg"),
    tone: "coral",
  },
  {
    id: "resp",
    nome: "Respiratório",
    curto: "Respiração",
    sub: "Oxigênio e gás carbônico",
    icon: corridaAsset("/organismo/resp.jpg"),
    tone: "lime",
  },
  {
    id: "renal",
    nome: "Renal / volume",
    curto: "Rim",
    sub: "Segurar ou perder água",
    icon: corridaAsset("/organismo/renal.jpg"),
    tone: "amber",
  },
  {
    id: "endo",
    nome: "Endócrino",
    curto: "Hormônios",
    sub: "O pedido chega com atraso",
    icon: corridaAsset("/organismo/endo.jpg"),
    tone: "violet",
  },
  {
    id: "musculo",
    nome: "Músculo / ritmo",
    curto: "Músculo",
    sub: "A passada que a prova vê",
    icon: corridaAsset("/organismo/musculo.jpg"),
    tone: "coral",
  },
  {
    id: "pele",
    nome: "Pele / termorregulação",
    curto: "Pele",
    sub: "Suor e vasos da pele",
    icon: corridaAsset("/organismo/pele.jpg"),
    tone: "cyan",
  },
];

export function groupMeta(id: GroupId) {
  return GROUPS.find((g) => g.id === id) ?? GROUPS[0];
}

export type SliderDef = {
  id: string;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  tone: Tone;
  read: (s: SimState) => number;
  write: (s: SimState, v: number) => void;
  format: (v: number) => string;
};

export function slidersFor(id: GroupId): SliderDef[] {
  switch (id) {
    case "sensores":
      return [
        {
          id: "ganho",
          label: "Ganho do disparo",
          hint: "1 é sinal fiel. Abaixo, o centro ouve menos.",
          min: 0.4,
          max: 1.6,
          step: 0.05,
          tone: "cyan",
          read: (s) => s.controls.sensores.ganho,
          write: (s, v) => {
            s.controls.sensores.ganho = v;
          },
          format: (v) => `${fmt(v, 2)} ×`,
        },
      ];
    case "centro":
      return [
        {
          id: "sns",
          label: "Simpático",
          hint: "Sobe frequência, pressão e alerta na hora.",
          min: 0,
          max: 100,
          step: 1,
          tone: "coral",
          read: (s) => s.controls.centro.sns,
          write: (s, v) => {
            s.controls.centro.sns = v;
          },
          format: (v) => fmt(v, 0),
        },
        {
          id: "psns",
          label: "Parassimpático",
          hint: "Freia o coração. Atividades concorrentes modulam a resposta cardíaca.",
          min: 0,
          max: 100,
          step: 1,
          tone: "cyan",
          read: (s) => s.controls.centro.psns,
          write: (s, v) => {
            s.controls.centro.psns = v;
          },
          format: (v) => fmt(v, 0),
        },
      ];
    case "coracao":
      return [
        {
          id: "fc",
          label: "Frequência pedida",
          hint: "Longe do comando do centro, o descompasso cobra.",
          min: 40,
          max: 200,
          step: 1,
          tone: "coral",
          read: (s) => s.controls.coracao.fc,
          write: (s, v) => {
            s.controls.coracao.fc = v;
          },
          format: (v) => `${fmt(v, 0)} bpm`,
        },
        {
          id: "vs",
          label: "Volume sistólico",
          hint: "Quanto sangue sai a cada batimento.",
          min: 30,
          max: 110,
          step: 1,
          tone: "violet",
          read: (s) => s.controls.coracao.vs,
          write: (s, v) => {
            s.controls.coracao.vs = v;
          },
          format: (v) => `${fmt(v, 0)} mL`,
        },
        {
          id: "tonus",
          label: "Tônus vascular",
          hint: "Mais tônus, mais resistência, pressão sobe.",
          min: 0,
          max: 100,
          step: 1,
          tone: "amber",
          read: (s) => s.controls.coracao.tonus,
          write: (s, v) => {
            s.controls.coracao.tonus = v;
          },
          format: (v) => fmt(v, 0),
        },
      ];
    case "resp":
      return [
        {
          id: "fr",
          label: "Frequência respiratória",
          hint: "Junto com o volume, define a ventilação alveolar.",
          min: 8,
          max: 52,
          step: 1,
          tone: "cyan",
          read: (s) => s.controls.resp.fr,
          write: (s, v) => {
            s.controls.resp.fr = v;
          },
          format: (v) => `${fmt(v, 0)} irpm`,
        },
        {
          id: "vc",
          label: "Volume corrente",
          hint: "Hiperventilar baixa o CO₂ e pode tontear.",
          min: 0.35,
          max: 2.6,
          step: 0.05,
          tone: "lime",
          read: (s) => s.controls.resp.vc,
          write: (s, v) => {
            s.controls.resp.vc = v;
          },
          format: (v) => `${fmt(v, 2)} L`,
        },
      ];
    case "renal":
      return [
        {
          id: "filtracao",
          label: "Filtração",
          hint: "Filtrar sem reabsorver esvazia o volume.",
          min: 0.4,
          max: 1.6,
          step: 0.05,
          tone: "cyan",
          read: (s) => s.controls.renal.filtracao,
          write: (s, v) => {
            s.controls.renal.filtracao = v;
          },
          format: (v) => `${fmt(v, 2)} ×`,
        },
        {
          id: "reabsorcao",
          label: "Reabsorção",
          hint: "ADH e aldosterona ajudam, mas não criam água.",
          min: 0.4,
          max: 1.5,
          step: 0.05,
          tone: "amber",
          read: (s) => s.controls.renal.reabsorcao,
          write: (s, v) => {
            s.controls.renal.reabsorcao = v;
          },
          format: (v) => `${fmt(v, 2)} ×`,
        },
      ];
    case "endo":
      return [
        {
          id: "adrenalina",
          label: "Adrenalina pedida",
          hint: "Apoia glicose e coração. Chega com atraso.",
          min: 0,
          max: 100,
          step: 1,
          tone: "coral",
          read: (s) => s.controls.endo.adrenalina,
          write: (s, v) => {
            s.controls.endo.adrenalina = v;
          },
          format: (v) => fmt(v, 0),
        },
        {
          id: "noradrenalina", label: "Noradrenalina adrenal", hint: "Componente endócrino; não comanda a liberação neural.",
          min: 0, max: 100, step: 1, tone: "amber",
          read: (s) => s.controls.endo.noradrenalina,
          write: (s,v) => {s.controls.endo.noradrenalina=v;},
          format: (v) => fmt(v,0),
        },
        {
          id: "insulina",
          label: "Insulina pedida",
          hint: "Alta na corrida empurra a glicose para baixo.",
          min: 0,
          max: 100,
          step: 1,
          tone: "violet",
          read: (s) => s.controls.endo.insulina,
          write: (s, v) => {
            s.controls.endo.insulina = v;
          },
          format: (v) => fmt(v, 0),
        },
        {
          id: "cortisol",
          label: "Cortisol pedido",
          hint: "Lento. Segura glicose e pesa na fadiga.",
          min: 0,
          max: 100,
          step: 1,
          tone: "amber",
          read: (s) => s.controls.endo.cortisol,
          write: (s, v) => {
            s.controls.endo.cortisol = v;
          },
          format: (v) => fmt(v, 0),
        },
        {
          id: "adh",
          label: "ADH pedido",
          hint: "Pede ao rim para segurar água.",
          min: 0,
          max: 100,
          step: 1,
          tone: "cyan",
          read: (s) => s.controls.endo.adh,
          write: (s, v) => {
            s.controls.endo.adh = v;
          },
          format: (v) => fmt(v, 0),
        },
        {
          id: "aldo",
          label: "Aldosterona pedida",
          hint: "Segura sódio. O efeito é tardio.",
          min: 0,
          max: 100,
          step: 1,
          tone: "lime",
          read: (s) => s.controls.endo.aldo,
          write: (s, v) => {
            s.controls.endo.aldo = v;
          },
          format: (v) => fmt(v, 0),
        },
      ];
    case "musculo":
      return [
        {
          id: "passada",
          label: "Passada",
          hint: "Comprimento do passo. O ritmo real ainda depende do corpo.",
          min: 0.8,
          max: 2.2,
          step: 0.05,
          tone: "violet",
          read: (s) => s.controls.musculo.passada,
          write: (s, v) => {
            s.controls.musculo.passada = v;
          },
          format: (v) => `${fmt(v, 2)} m`,
        },
        {
          id: "forca",
          label: "Força",
          hint: "Empurra a cadência. ATP, O₂ e glicose limitam.",
          min: 0,
          max: 100,
          step: 1,
          tone: "coral",
          read: (s) => s.controls.musculo.forca,
          write: (s, v) => {
            s.controls.musculo.forca = v;
          },
          format: (v) => fmt(v, 0),
        },
      ];
    default:
      return [
        {
          id: "suor",
          label: "Suor",
          hint: "Esfria e gasta volume. Não há garrafa nesta prova.",
          min: 0,
          max: 100,
          step: 1,
          tone: "cyan",
          read: (s) => s.controls.pele.suor,
          write: (s, v) => {
            s.controls.pele.suor = v;
          },
          format: (v) => fmt(v, 0),
        },
        {
          id: "vaso",
          label: "Vasodilatação da pele",
          hint: "Solta calor e rouba sangue do músculo.",
          min: 0,
          max: 100,
          step: 1,
          tone: "coral",
          read: (s) => s.controls.pele.vaso,
          write: (s, v) => {
            s.controls.pele.vaso = v;
          },
          format: (v) => fmt(v, 0),
        },
      ];
  }
}

export type Readout = { label: string; value: string; band?: Band };

export function monitorFor(id: GroupId, s: SimState): Readout[] {
  const v = s.vitals;
  switch (id) {
    case "sensores":
      return [
        { label: "Baro · real/enviado", value: `${fmt(v.hz,0)} / ${fmt(v.hzEnviado,0)} Hz` },
        { label: "Quimio · real/enviado", value: `${fmt(v.qHz,0)} / ${fmt(v.qEnviado,0)} Hz` },
        { label: "Músculo · real/enviado", value: `${fmt(v.mHz,0)} / ${fmt(v.mEnviado,0)} Hz` },
        { label: "PA", value: `${fmt(v.pas, 0)}/${fmt(v.pad, 0)}`, band: bandOf("pam", v.pam) },
        { label: "PO₂", value: `${fmt(v.po2, 0)}`, band: bandOf("po2", v.po2) },
        { label: "PCO₂", value: `${fmt(v.pco2, 0)}`, band: bandOf("pco2", v.pco2) },
        { label: "Temp", value: `${fmt(v.temp, 1)} °C`, band: bandOf("temp", v.temp) },
      ];
    case "centro":
      return [
        { label: "Baro recebido", value: `${fmt(v.hzEnviado,0)} Hz` },
        { label: "Quimio recebido", value: `${fmt(v.qEnviado,0)} Hz` },
        { label: "Muscular recebido", value: `${fmt(v.mEnviado,0)} Hz` },
        { label: "CO₂ central", value: `${fmt(v.co2Central,0)} Hz eq.` },
        { label: "RPE", value: `${fmt(6+v.rpe*1.4, 0)} / 20` },
        { label: "Fadiga central", value: `${fmt(v.fadigaCentral, 0)}%` },
        { label: "SNS agora", value: fmt(v.snsEf, 0) },
        { label: "PSNS agora", value: fmt(v.psnsEf, 0) },
      ];
    case "coracao":
      return [
        { label: "Comando SNS", value: fmt(v.snsEf, 0) },
        { label: "Comando PSNS", value: fmt(v.psnsEf, 0) },
        { label: "FC comando", value: `${fmt(v.fcComando,0)} bpm` },
        { label: "FC real", value: `${fmt(v.fc, 0)} bpm`, band: bandOf("fc", v.fc) },
        { label: "Débito", value: `${fmt(v.dc, 1)} L/min` },
        { label: "VS efetivo", value: `${fmt(v.vsEfetivo, 0)} mL` },
        { label: "PAM", value: `${fmt(v.pam, 0)}`, band: bandOf("pam", v.pam) },
      ];
    case "resp":
      return [
        { label: "PO₂", value: `${fmt(v.po2, 0)} mmHg`, band: bandOf("po2", v.po2) },
        { label: "PCO₂", value: `${fmt(v.pco2, 0)} mmHg`, band: bandOf("pco2", v.pco2) },
        { label: "Ventilação", value: `${fmt(v.ve, 0)} L/min` },
        { label: "Ventilação alveolar", value: `${fmt(s.controls.resp.fr*(s.controls.resp.vc-.15),1)} L/min` },
      ];
    case "renal":
      return [
        { label: "Volume", value: `${fmt(v.volume * 100, 0)}%`, band: bandOf("vol", v.volume) },
        { label: "Na⁺", value: `${fmt(v.na, 0)} mmol/L` },
        { label: "K⁺", value: `${fmt(v.k, 1)} mmol/L` },
        { label: "Urina acumulada", value: `${fmt(v.urinaL*1000,0)} mL` },
        { label: "PAM", value: `${fmt(v.pam, 0)}`, band: bandOf("pam", v.pam) },
        { label: "ADH no sangue", value: fmt(v.adh, 0) },
      ];
    case "endo":
      return [
        { label: "Adrenalina", value: `${fmt(v.adrenalina, 0)} / ${fmt(s.controls.endo.adrenalina, 0)}` },
        { label: "NA adrenal", value: `${fmt(v.neAdrenal*100,0)} / ${fmt(s.controls.endo.noradrenalina,0)}` },
        { label: "NA circulante", value: fmt(v.nePlasma*100,0) },
        { label: "Insulina", value: `${fmt(v.insulina, 0)} / ${fmt(s.controls.endo.insulina, 0)}` },
        { label: "Cortisol", value: `${fmt(v.cortisol, 0)} / ${fmt(s.controls.endo.cortisol, 0)}` },
        { label: "ADH", value: `${fmt(v.adh, 0)} / ${fmt(s.controls.endo.adh, 0)}` },
        { label: "Aldosterona", value: `${fmt(v.aldo, 0)} / ${fmt(s.controls.endo.aldo, 0)}` },
        { label: "Glicemia", value: `${fmt(v.glicemia, 0)}`, band: bandOf("gli", v.glicemia) },
      ];
    case "musculo":
      return [
        { label: "Ritmo real", value: `${fmt(v.ritmo, 1)} km/h` },
        { label: "Meta coletiva", value: `${fmt(s.config.ritmoAlvo, 1)} km/h` },
        { label: "Ritmo pedido", value: `${fmt(v.ritmoPedido,1)} km/h` },
        { label: "Capacidade ATP", value: `${fmt(v.atp, 0)}%` },
        { label: "Glicogênio (reserva)", value: `${fmt(v.glicogenio,0)} g` },
        { label: "Fadiga local", value: `${fmt(v.fadigaLocal, 0)}%` },
      ];
    default:
      return [
        { label: "Temp central", value: `${fmt(v.temp, 1)} °C`, band: bandOf("temp", v.temp) },
        { label: "Suor acumulado", value: `${fmt(v.suorL,2)} L` },
        { label: "Suor evaporado", value: `${fmt(v.evap*100,0)}%` },
        { label: "Vasos da pele", value: fmt(s.controls.pele.vaso, 0) },
        { label: "Volume", value: `${fmt(v.volume * 100, 0)}%`, band: bandOf("vol", v.volume) },
      ];
  }
}

export type WaveKind = "baro" | "sns" | "ecg" | "resp" | "flow" | "hormone" | "stride" | "heat";

export function waveKind(id: GroupId): WaveKind {
  if (id === "sensores") return "baro";
  if (id === "centro") return "sns";
  if (id === "coracao") return "ecg";
  if (id === "resp") return "resp";
  if (id === "renal") return "flow";
  if (id === "endo") return "hormone";
  if (id === "musculo") return "stride";
  return "heat";
}

export function dica(id: GroupId, s: SimState) {
  const v = s.vitals;
  if (id === "sensores") {
    if (s.controls.sensores.ganho < 0.75 && v.pam < 85) {
      return "A pressão cai e a modulação barorreflexa está atenuada.";
    }
    return "Ganho 1 preserva a modulação do disparo. O centro recebe apenas os sinais aferentes.";
  }
  if (id === "centro") {
    if (s.controls.centro.sns > 80 && v.rpe > 7) return "Simpático no teto com esforço alto. Aliviar também é decisão.";
    return "RPE baixa permite subir o SNS. RPE alta pede alívio — ou um risco consciente.";
  }
  if (id === "coracao") {
    return "FC e volume sistólico fazem o débito. Descompasso com o centro vira falência.";
  }
  if (id === "resp") {
    if (v.pco2 < 30) return "CO₂ baixo demais. A hiperventilação já passou do que o músculo pedia.";
    if (v.po2 < 75) return "PO₂ curto. Falta ventilação para o ritmo desta prova.";
    return "A ventilação alveolar é que acerta PO₂ e PCO₂, não só a frequência.";
  }
  if (id === "renal") {
    if (v.volume < 0.9) return "O volume já caiu. Reabsorver agora evita o choque mais adiante.";
    return "Não há reposição de água. O rim pode reduzir perdas, não repor o suor.";
  }
  if (id === "endo") {
    if (s.controls.endo.insulina > 70 && v.ritmo > 6) return "Insulina alta no esforço. A glicemia vai sentir daqui a pouco.";
    return "O número da esquerda é o que já está no sangue. O da direita é o que você pediu.";
  }
  if (id === "musculo") {
    if (v.ritmo + 0.8 < s.config.ritmoAlvo && v.atp < 60) return "O ritmo pedido não sai. ATP está segurando a passada.";
    return "Passada e força pedem o ritmo. Oxigênio, glicose e calor decidem se ele acontece.";
  }
  if (v.temp > 38.2 && s.controls.pele.suor < 20) return "Núcleo quente e pouco suor. A temperatura vai seguir subindo.";
  return "Suor esfria e custa volume. Vasodilatar a pele rouba fluxo do músculo.";
}

export function claimLine(id: GroupId, manual: boolean) {
  return manual ? "Este grupo assumiu." : "Piloto automático — ninguém assumiu.";
}
