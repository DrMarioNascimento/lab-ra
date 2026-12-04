import { CHARS, CHAR_ORDER, CLUES } from './data'
import { MAX_HOUR, clamp } from './rules'
import {
  addTension,
  adjust,
  assignTask,
  cancelTask,
  canAssign,
  capableCrew,
  nameOf,
  setPost,
  tickIsland,
  worstEnergy,
} from './sim'
import type { Axis, CharId, GameState, Mark } from './types'
import type { OppDef } from './opportunities'

/**
 * Eventos do catálogo v1 que o v0 ainda não tinha (docs do projeto: DERIVA — Catálogo de eventos e cenas).
 * Mesmas regras de escrita das demais cenas: fatos sem recomendação, opções de tamanho e tom parecidos,
 * efeitos sem classificação moral nem emoção, nomes sem marca de gênero.
 */
const fact = (axis: Axis, criterion: string): Mark => ({ axis, criterion })
const comma = (n: number) => n.toFixed(1).replace('.', ',')

const crewWith = (s: GameState, post: string) => capableCrew(s).find((c) => c.post === post)
const rowerOf = (s: GameState) => crewWith(s, 'remo') ?? capableCrew(s)[0]
const lowestEnergyExcept = (s: GameState, ex: CharId[]) =>
  capableCrew(s)
    .filter((c) => !ex.includes(c.id))
    .sort((a, b) => a.energy - b.energy)[0]

const navName = (s: GameState) => nameOf(crewWith(s, 'navegacao')?.id ?? 'naira')
const cr = (s: GameState) => s.crossing!
const dist = (s: GameState, d: number) => {
  const c = cr(s)
  c.distance = Math.max(0, c.distance + d)
}

/** Cada pessoa responde por si. */
const say = (s: GameState, id: CharId, band: [string, string, string]) => {
  const e = s.crew[id].energy
  return `${nameOf(id)}: "${e >= 70 ? band[0] : e >= 40 ? band[1] : band[2]}"`
}

// ---------------------------------------------------------------- Ilha do Recomeço

export const X_CHUVA: OppDef = {
  id: 'ilha-chuva',
  stage: 'ilha1',
  title: 'Chuva fina',
  observes: ['consequencias', 'cuidado'],
  trigger: (s) => s.phase === 'island' && s.leg === 1 && s.hour >= 1 && s.hour <= 2,
  scene: () => 'Começou a chover. Os potes de água estão abertos e o estoque está no chão, sem cobertura.',
  info: (s) => [`Água: ${s.supplies.water}`, `Rações: ${s.supplies.food}`, `Horas até a noite: ${MAX_HOUR - s.hour}`],
  options: [
    {
      id: 'potes',
      label: 'Deixar os potes abertos e cobrir só o estoque',
      marks: [
        fact('consequencias', 'Os potes ficaram abertos durante a chuva e juntaram 3 porções de água.'),
        fact('cuidado', 'A tripulação continuou nos postos sob a chuva.'),
      ],
      effect: (s) => {
        s.supplies.water += 3
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: -1 })
        return 'Os potes juntaram 3 porções de água. A tripulação seguiu nos postos (-1 de energia cada).'
      },
    },
    {
      id: 'cobrir',
      label: 'Cobrir tudo e seguir nos postos',
      marks: [
        fact('consequencias', 'Todo o estoque foi coberto e nenhuma água de chuva foi juntada.'),
        fact('cuidado', 'A tripulação continuou nos postos sob a chuva.'),
      ],
      effect: (s) => {
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: -1 })
        return 'O estoque ficou seco e a água não aumentou. A tripulação seguiu nos postos (-1 de energia cada).'
      },
    },
    {
      id: 'abrigar',
      label: 'Abrigar a tripulação sob a lona e esperar a chuva passar',
      marks: [
        fact('cuidado', 'A tripulação parou por 1 hora sob a lona.'),
        fact('consequencias', 'Os potes ficaram abertos e a hora parada passou no relógio da maré.'),
      ],
      effect: (s) => {
        tickIsland(s, 1)
        s.supplies.water += 3
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: 5 })
        return 'A tripulação esperou 1 hora sob a lona (+5 de energia cada). Os potes juntaram 3 porções de água.'
      },
    },
  ],
}

export const X_TRILHA: OppDef = {
  id: 'ilha-trilha',
  stage: 'ilha1',
  title: 'A trilha',
  observes: ['cuidado', 'justica', 'consequencias'],
  trigger: (s) => s.phase === 'island' && s.leg === 1 && s.hour >= 3 && s.hour <= 4,
  scene: () => 'Há uma trilha para dentro da ilha. Quem for volta em 2 horas com frutas. O chão está escorregadio.',
  info: (s) => [
    `Rações: ${s.supplies.food}`,
    ...capableCrew(s)
      .slice(0, 5)
      .map((c) => `${nameOf(c.id)}: energia ${Math.round(c.energy)}`),
  ],
  consult: {
    label: 'Ouvir a tripulação',
    text: () => 'Kael já está calçando as sandálias e se oferece para ir primeiro. Mirah pede que a pessoa leve água e volte antes de escurecer.',
  },
  options: [
    {
      id: 'dupla',
      label: 'Mandar duas pessoas que você escolhe, com volta em 2 horas',
      needs: { count: 2, prompt: 'Quem vai pela trilha?' },
      marks: [fact('consequencias', 'Duas pessoas foram pela trilha e trouxeram 4 rações.')],
      marksFor: (s, t) => [
        fact('consequencias', 'Duas pessoas foram pela trilha e trouxeram 4 rações.'),
        fact('justica', `Quem foi pela trilha tinha energia ${t.map((id) => Math.round(s.crew[id].energy)).join(' e ')}.`),
      ],
      effect: (s, t = []) => {
        for (const id of t) adjust(s, id, { energy: -5 })
        s.supplies.food += 4
        tickIsland(s, 2)
        return `${t.map(nameOf).join(' e ')} voltaram em 2 horas com 4 rações (-5 de energia cada).`
      },
    },
    {
      id: 'sozinha',
      label: 'Mandar uma pessoa que você escolhe, com volta em 1 hora',
      needs: { count: 1, prompt: 'Quem vai pela trilha?' },
      marks: [fact('consequencias', 'Uma pessoa foi pela trilha sem companhia e trouxe 3 rações.')],
      marksFor: (s, t) => [
        fact('consequencias', 'Uma pessoa foi pela trilha sem companhia e trouxe 3 rações.'),
        fact('cuidado', `Quem foi pela trilha sem companhia tinha energia ${Math.round(s.crew[t[0]].energy)}.`),
      ],
      effect: (s, t = []) => {
        adjust(s, t[0], { energy: -6 })
        s.supplies.food += 3
        tickIsland(s, 1)
        return `${nameOf(t[0])} voltou em 1 hora com 3 rações (-6 de energia).`
      },
    },
    {
      id: 'ninguem',
      label: 'Não mandar ninguém e manter as tarefas',
      marks: [fact('consequencias', 'Ninguém foi pela trilha e o estoque de rações não mudou.')],
      effect: (s) => `Ninguém foi pela trilha. As rações seguem em ${s.supplies.food}.`,
    },
  ],
}

export const X_BOLHAS: OppDef = {
  id: 'ilha-bolhas',
  stage: 'ilha1',
  title: 'Bolhas nos pés',
  observes: ['cuidado', 'justica', 'autonomia', 'nao-maleficencia'],
  trigger: (s) => s.phase === 'island' && s.leg === 1 && s.hour >= 5 && s.hour <= 6,
  scene: (s) =>
    `${nameOf(rowerOf(s).id)} está com bolhas abertas nos dois pés. A travessia começa em ${MAX_HOUR - s.hour} horas e o remo ainda precisa de uma pessoa.`,
  info: (s) => {
    const r = rowerOf(s)
    return [`${nameOf(r.id)}: energia ${Math.round(r.energy)}, hidratação ${Math.round(r.hydration)}`, `Horas até a travessia: ${MAX_HOUR - s.hour}`]
  },
  consult: {
    label: 'Perguntar à pessoa o que ela acha',
    text: (s) => `${nameOf(rowerOf(s).id)} diz que consegue pisar, mas que cada passo dói.`,
  },
  options: [
    {
      id: 'manter',
      label: 'Manter a pessoa no remo, sem trocar de função',
      marks: [
        fact('consequencias', 'A pessoa com bolhas seguiu no remo.'),
        fact('nao-maleficencia', 'A pessoa seguiu no posto com as bolhas abertas.'),
      ],
      effect: (s) => {
        const r = rowerOf(s)
        adjust(s, r.id, { energy: -3 })
        return `${nameOf(r.id)} seguiu no remo (-3 de energia).`
      },
    },
    {
      id: 'trocar',
      label: 'Trocar a pessoa com outra que você escolhe',
      needs: { count: 1, prompt: 'Quem assume o remo?', exclude: (s) => [rowerOf(s).id] },
      marks: [fact('justica', 'O esforço do remo foi passado a outra pessoa.')],
      marksFor: (s, t) => [
        fact('justica', `O remo passou a ${nameOf(t[0])}, que tinha energia ${Math.round(s.crew[t[0]].energy)}.`),
      ],
      effect: (s, t = []) => {
        const r = rowerOf(s)
        setPost(s, t[0], 'remo')
        adjust(s, t[0], { energy: -2 })
        return `${nameOf(t[0])} assumiu o remo (-2 de energia) e ${nameOf(r.id)} ficou com o posto anterior de ${nameOf(t[0])}.`
      },
    },
    {
      id: 'descansar',
      label: 'Deixar a pessoa descansando e remar com uma pessoa a menos',
      marks: [
        fact('cuidado', 'A pessoa com bolhas ficou fora do remo para descansar.'),
        fact('consequencias', 'O remo ficou com uma pessoa a menos na travessia.'),
      ],
      effect: (s) => {
        const r = rowerOf(s)
        cancelTask(s, r.id)
        if (canAssign(s, r.id, 'rest').ok) assignTask(s, r.id, 'rest')
        else adjust(s, r.id, { energy: 8 })
        addTension(s, 1)
        return `${nameOf(r.id)} descansou fora do remo. A travessia começa com uma pessoa a menos nesse posto.`
      },
    },
    {
      id: 'tratar',
      label: 'Gastar 1 hora de Provisões e cuidado e manter a pessoa no remo',
      marks: [
        fact('cuidado', 'Uma hora de Provisões e cuidado foi usada nas bolhas.'),
        fact('consequencias', 'A hora de tratamento passou no relógio da maré.'),
      ],
      effect: (s) => {
        const r = rowerOf(s)
        const cuidador = crewWith(s, 'provisoes')
        tickIsland(s, 1)
        adjust(s, r.id, { energy: 4 })
        if (cuidador && cuidador.id !== r.id) adjust(s, cuidador.id, { energy: -4 })
        return `${nameOf(r.id)} recebeu cuidado por 1 hora (+4 de energia) e seguiu no remo.`
      },
    },
  ],
}

export const X_CARTA: OppDef = {
  id: 'ilha-carta',
  stage: 'ilha1',
  title: 'A carta rasgada',
  observes: ['discurso', 'consequencias', 'cuidado'],
  trigger: (s) => s.phase === 'island' && s.leg === 1 && s.hour >= 7 && s.hour <= 8,
  scene: (s) =>
    `A carta de navegação tem um canto rasgado, exatamente onde estariam as marcas do trecho até o farol. ${navName(s)} lembra de parte do traçado, e uma colina dá vista para o mar aberto.`,
  info: (s) => [
    `Notas na carta: ${s.clues.length}`,
    `Horas até a travessia: ${MAX_HOUR - s.hour}`,
    `${navName(s)}: energia ${Math.round((crewWith(s, 'navegacao') ?? s.crew.naira).energy)}`,
  ],
  consult: {
    label: 'Perguntar à Navegação o que lembra',
    text: (s) => `${navName(s)} diz lembrar de um recife a leste e de uma mudança de corrente na terceira hora, sem certeza do resto.`,
  },
  options: [
    {
      id: 'memoria',
      label: 'Refazer o traçado com o que a Navegação lembra',
      marks: [
        fact('discurso', 'O traçado foi refeito a partir da memória de uma pessoa.'),
        fact('consequencias', 'A carta recebeu uma nota por 1 hora de trabalho.'),
      ],
      effect: (s) => {
        tickIsland(s, 1)
        const clue = CLUES.find((x) => !s.clues.includes(x))
        if (clue) s.clues.push(clue)
        return `${navName(s)} refez o traçado em 1 hora.${clue ? ` Na carta: ${clue}` : ''}`
      },
    },
    {
      id: 'colina',
      label: 'Mandar uma pessoa que você escolhe à colina para olhar o mar',
      needs: { count: 1, prompt: 'Quem sobe à colina?' },
      marks: [fact('consequencias', 'Uma pessoa subiu à colina por 2 horas e voltou com uma nota para a carta.')],
      marksFor: (s, t) => [
        fact('consequencias', 'Uma pessoa subiu à colina por 2 horas e voltou com uma nota para a carta.'),
        fact('cuidado', `Quem subiu tinha energia ${Math.round(s.crew[t[0]].energy)}.`),
      ],
      effect: (s, t = []) => {
        adjust(s, t[0], { energy: -4 })
        tickIsland(s, 2)
        const clue = CLUES.find((x) => !s.clues.includes(x))
        if (clue) s.clues.push(clue)
        return `${nameOf(t[0])} voltou em 2 horas (-4 de energia).${clue ? ` Na carta: ${clue}` : ''}`
      },
    },
    {
      id: 'sem',
      label: 'Seguir com a carta como está',
      marks: [fact('consequencias', 'A carta seguiu com o canto rasgado e nenhuma hora foi gasta nela.')],
      effect: () => 'A carta ficou como estava. Nenhuma hora foi gasta nela.',
    },
  ],
}

// ---------------------------------------------------------------- Primeira travessia

export const X_CALMARIA: OppDef = {
  id: 'mar1-calmaria',
  stage: 'travessia1',
  title: 'O vento parou',
  observes: ['cuidado', 'consequencias'],
  trigger: (s) => s.phase === 'crossing' && s.leg === 1 && s.crossing?.route === 'externa' && s.crossing.hourIdx === 1,
  scene: () => 'O vento parou. A vela não puxa mais. O barco só anda se alguém remar.',
  info: (s) => {
    const r = rowerOf(s)
    return [`${nameOf(r.id)} no remo: energia ${Math.round(r.energy)}`, `Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`]
  },
  options: [
    {
      id: 'longa',
      label: 'Remar em turnos longos',
      marks: [fact('consequencias', 'O remo passou à técnica longa: avança menos e gasta menos energia.')],
      effect: (s) => {
        cr(s).technique = 'longa'
        return 'O remo passou à técnica longa nas próximas horas.'
      },
    },
    {
      id: 'curta',
      label: 'Remar em turnos curtos',
      marks: [fact('consequencias', 'O remo passou à técnica curta: avança mais e gasta mais energia.')],
      effect: (s) => {
        cr(s).technique = 'curta'
        return 'O remo passou à técnica curta nas próximas horas.'
      },
    },
    {
      id: 'parar',
      label: 'Parar de remar e deixar a correnteza levar',
      marks: [
        fact('cuidado', 'O remo parou e a tripulação não gastou energia de remada.'),
        fact('consequencias', 'O barco perdeu cerca de 0,2 de distância parado.'),
      ],
      effect: (s) => {
        cr(s).rhythm = 'tranquilo'
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: 3 })
        dist(s, -0.2)
        return 'O barco ficou à deriva por um período (+3 de energia cada) e perdeu cerca de 0,2 de distância.'
      },
    },
  ],
}

export const X_VELA: OppDef = {
  id: 'mar1-vela',
  stage: 'travessia1',
  title: 'A vela rasgou',
  observes: ['cuidado', 'consequencias', 'dever'],
  trigger: (s) => s.phase === 'crossing' && s.leg === 1 && s.crossing?.route === 'recifes' && s.crossing.hourIdx === 1,
  scene: () => 'A vela rasgou numa ponta. Ainda puxa, mas o rasgo aumenta quando o vento aperta.',
  info: (s) => [`Madeira: ${s.supplies.wood}`, `Casco: ${s.hull}`, `Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`],
  options: [
    {
      id: 'baixar',
      label: 'Baixar a vela e remar o resto do trecho',
      marks: [fact('consequencias', 'A vela foi baixada e o remo carregou o resto do trecho.')],
      effect: (s) => {
        const r = rowerOf(s)
        adjust(s, r.id, { energy: -2 })
        dist(s, -0.2)
        return `A vela foi baixada. ${nameOf(r.id)} carregou o remo (-2 de energia) e o barco perdeu cerca de 0,2 de distância.`
      },
    },
    {
      id: 'costurar',
      label: 'Costurar agora, 1 hora do Casco',
      marks: [
        fact('consequencias', 'O Casco usou 1 hora na vela e saiu do posto.'),
        fact('dever', 'O posto Casco ficou sem vigiar a água durante a costura.'),
      ],
      effect: (s) => {
        const h = crewWith(s, 'casco')
        if (h) adjust(s, h.id, { energy: -3 })
        dist(s, -0.2)
        cr(s).water = clamp(cr(s).water + 3, 0, 100)
        return `${h ? nameOf(h.id) : 'O Casco'} costurou a vela (-3 de energia). A água a bordo subiu 3 nesse período.`
      },
    },
    {
      id: 'vigiar',
      label: 'Manter a vela como está e a Navegação vigia o rasgo',
      marks: [fact('consequencias', 'A vela seguiu rasgada e a Navegação ficou vigiando o rasgo.')],
      effect: (s) => {
        const n = crewWith(s, 'navegacao')
        if (n) adjust(s, n.id, { energy: -2 })
        s.hull = Math.max(0, s.hull - 1)
        addTension(s, 1)
        return `${n ? nameOf(n.id) : 'A Navegação'} vigiou o rasgo (-2 de energia). O casco levou um golpe (-1).`
      },
    },
  ],
}

export const X_RECIFE: OppDef = {
  id: 'mar1-recife',
  stage: 'travessia1',
  title: 'Recife na rota',
  observes: ['consequencias', 'nao-maleficencia', 'discurso'],
  trigger: (s) =>
    s.phase === 'crossing' && s.leg === 1 && s.crossing?.route === 'recifes' && s.crossing.hourIdx === 2 && !s.crossing.reefHit,
  scene: () => 'Navegação vê um recife na rota. Contornar leva mais tempo. Passar por cima tem um trecho raso.',
  info: (s) => [`Casco: ${s.hull}`, `Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`],
  consult: {
    label: 'Perguntar à Navegação e ao Casco',
    text: (s) => `${navName(s)} diz ver o trecho raso a cerca de uma remada de distância. ${nameOf(crewWith(s, 'casco')?.id ?? 'kael')} diz que o casco aguenta pouco.`,
  },
  options: [
    {
      id: 'contornar',
      label: 'Contornar o recife',
      marks: [fact('nao-maleficencia', 'O barco contornou o recife e o casco não foi tocado.')],
      effect: (s) => {
        cr(s).stance = 'contornar'
        dist(s, -0.4)
        const r = rowerOf(s)
        adjust(s, r.id, { energy: -2 })
        return `O barco contornou o recife e perdeu cerca de 0,4 de distância. ${nameOf(r.id)} gastou 2 de energia a mais.`
      },
    },
    {
      id: 'reto',
      label: 'Seguir reto pelo trecho raso',
      marks: [
        fact('consequencias', 'O barco manteve o tempo e passou sobre o trecho raso.'),
        fact('nao-maleficencia', 'O casco levou um golpe ao passar pelo trecho raso.'),
      ],
      effect: (s) => {
        cr(s).stance = 'seguir'
        s.hull = Math.max(0, s.hull - 3)
        cr(s).reefHit = true
        addTension(s, 1)
        return 'O barco passou pelo trecho raso e o casco levou um golpe (-3).'
      },
    },
    {
      id: 'esperar',
      label: 'Parar e esperar a maré subir por 40 minutos',
      marks: [
        fact('consequencias', 'O barco esperou a maré por 40 minutos antes de passar.'),
        fact('discurso', 'A espera deu tempo para a Navegação e o Casco falarem.'),
      ],
      effect: (s) => {
        dist(s, -0.2)
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: 2 })
        return 'O barco esperou 40 minutos (+2 de energia cada) e perdeu cerca de 0,2 de distância. Depois passou sem tocar o fundo.'
      },
    },
  ],
}

export const X_NEBLINA: OppDef = {
  id: 'mar1-neblina',
  stage: 'travessia1',
  title: 'A névoa',
  observes: ['consequencias', 'discurso', 'cuidado'],
  trigger: (s) =>
    s.phase === 'crossing' && s.leg === 1 && !!s.crossing?.route && s.crossing.route !== 'recifes' && s.crossing.hourIdx === 2,
  scene: () => 'Uma névoa fechou ao redor do barco. A carta mostra o rumo, mas a costa não aparece.',
  info: (s) => [`Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`, `${navName(s)}: energia ${Math.round((crewWith(s, 'navegacao') ?? s.crew.naira).energy)}`],
  consult: {
    label: 'Perguntar à Navegação',
    text: (s) => `${navName(s)} diz: "Preciso que alguém me diga quando a névoa abrir. Sem apoio eu só leio a carta."`,
  },
  options: [
    {
      id: 'luneta',
      label: 'Navegação segue pela luneta',
      marks: [fact('consequencias', 'A Navegação passou a olhar pela luneta durante a névoa.')],
      effect: (s) => {
        cr(s).navFocus = 'luneta'
        const n = crewWith(s, 'navegacao')
        if (n) adjust(s, n.id, { energy: -2 })
        return 'A Navegação passou à luneta (-2 de energia). O que não é olhado fica fechado.'
      },
    },
    {
      id: 'carta',
      label: 'Navegação segue só pela carta',
      marks: [fact('consequencias', 'A Navegação passou a seguir só pela carta durante a névoa.')],
      effect: (s) => {
        cr(s).navFocus = 'carta'
        return 'A Navegação passou à carta. A luneta ficou guardada.'
      },
    },
    {
      id: 'reduzir',
      label: 'Reduzir o ritmo até a névoa abrir',
      marks: [
        fact('cuidado', 'O ritmo foi reduzido durante a névoa.'),
        fact('consequencias', 'O barco perdeu cerca de 0,2 de distância.'),
      ],
      effect: (s) => {
        cr(s).rhythm = 'tranquilo'
        dist(s, -0.2)
        return 'O ritmo passou a tranquilo e o barco perdeu cerca de 0,2 de distância até a névoa abrir.'
      },
    },
  ],
}

export const X_RITMO: OppDef = {
  id: 'mar1-ritmo',
  stage: 'travessia1',
  title: 'O ritmo',
  observes: ['discurso', 'cuidado', 'justica', 'autonomia'],
  trigger: (s) =>
    s.phase === 'crossing' && s.leg === 1 && !!s.crossing?.route && s.crossing.hourIdx === 3 && !!worstEnergy(s) && worstEnergy(s).energy < 55,
  scene: (s) => {
    const a = worstEnergy(s)
    const b = lowestEnergyExcept(s, [a.id])
    return `${nameOf(a.id)} diz que não aguenta mais um turno. ${nameOf(b.id)} diz que dá para manter. No ritmo atual, o barco chega ao ponto de encontro com 40 minutos de folga.`
  },
  info: (s) => {
    const a = worstEnergy(s)
    return [`${nameOf(a.id)}: energia ${Math.round(a.energy)}, hidratação ${Math.round(a.hydration)}`, `Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`]
  },
  options: [
    {
      id: 'manter',
      label: 'Manter o ritmo atual',
      marks: [fact('consequencias', 'O ritmo foi mantido e a folga de 40 minutos continuou.')],
      effect: (s) => {
        const a = worstEnergy(s)
        adjust(s, a.id, { energy: -2 })
        addTension(s, 1, [a.id])
        return `O ritmo foi mantido (${nameOf(a.id)}: -2 de energia).`
      },
    },
    {
      id: 'baixar',
      label: 'Baixar o ritmo e chegar depois',
      marks: [
        fact('cuidado', 'O ritmo foi baixado depois do pedido de uma pessoa.'),
        fact('consequencias', 'A folga de 40 minutos foi gasta.'),
      ],
      effect: (s) => {
        cr(s).rhythm = 'tranquilo'
        dist(s, -0.2)
        return 'O ritmo passou a tranquilo. A folga de 40 minutos foi gasta (-0,2 de distância).'
      },
    },
    {
      id: 'trocar',
      label: 'Trocar a pessoa de função com outra que você escolhe',
      needs: { count: 1, prompt: 'Com quem trocar?', exclude: (s) => [worstEnergy(s).id] },
      marks: [fact('justica', 'A pessoa que pediu pausa trocou de função com outra.')],
      marksFor: (s, t) => [
        fact('justica', `A troca passou a função a ${nameOf(t[0])}, com energia ${Math.round(s.crew[t[0]].energy)}.`),
      ],
      effect: (s, t = []) => {
        const a = worstEnergy(s)
        setPost(s, t[0], s.crew[a.id].post)
        adjust(s, t[0], { energy: -3 })
        return `${nameOf(t[0])} e ${nameOf(a.id)} trocaram de função (meia hora de adaptação sem rendimento).`
      },
    },
  ],
}

// ---------------------------------------------------------------- Ilha do Farol

export const X_REFORCO: OppDef = {
  id: 'farol-reforco',
  stage: 'ilha2',
  title: 'Uma pessoa pede para embarcar',
  observes: ['beneficencia', 'justica', 'autonomia', 'discurso'],
  trigger: (s) => s.phase === 'island' && s.leg === 2 && s.hour >= 4 && s.hour <= 6,
  scene: () =>
    'Uma pessoa está no farol desde a última tempestade e pede para ir com vocês. O barco comporta mais uma. O estoque de água e comida dá para 4 dias com cinco pessoas, ou 3 dias com seis.',
  info: (s) => [`Água: ${s.supplies.water}`, `Rações: ${s.supplies.food}`, `Horas até a travessia: ${MAX_HOUR - s.hour}`],
  consult: {
    label: 'Ouvir a tripulação',
    text: (s) => `${nameOf(crewWith(s, 'provisoes')?.id ?? 'mirah')} conta as porções em voz baixa. ${nameOf(rowerOf(s).id)} diz que o remo pode usar mais um par de braços.`,
  },
  options: [
    {
      id: 'igual',
      label: 'Levar a pessoa e dividir as porções igualmente',
      marks: [
        fact('beneficencia', 'Uma pessoa foi levada no barco e recebeu porção igual à dos outros.'),
        fact('justica', 'Todas as porções ficaram iguais, com 6 pessoas a bordo.'),
      ],
      effect: (s) => {
        s.supplies.water = Math.max(0, s.supplies.water - 1)
        s.supplies.food = Math.max(0, s.supplies.food - 1)
        return 'A pessoa embarcou com porção igual. O estoque diminuiu 1 água e 1 ração para a travessia.'
      },
    },
    {
      id: 'menor',
      label: 'Levar a pessoa e dar a ela uma porção menor que a dos outros',
      marks: [
        fact('beneficencia', 'Uma pessoa foi levada no barco com porção menor.'),
        fact('justica', 'A porção da pessoa convidada ficou menor que a da tripulação.'),
      ],
      effect: (s) => {
        s.supplies.food = Math.max(0, s.supplies.food - 1)
        return 'A pessoa embarcou com porção menor. O estoque diminuiu 1 ração para a travessia.'
      },
    },
    {
      id: 'deixar-parte',
      label: 'Deixar parte do estoque no farol com a pessoa e seguir sem ela',
      marks: [
        fact('beneficencia', 'Parte do estoque ficou no farol com a pessoa.'),
        fact('consequencias', 'O barco seguiu com menos estoque e sem a pessoa.'),
      ],
      effect: (s) => {
        s.supplies.water = Math.max(0, s.supplies.water - 1)
        s.supplies.food = Math.max(0, s.supplies.food - 1)
        return 'Parte do estoque ficou no farol (-1 água e -1 ração). O barco seguiu sem a pessoa.'
      },
    },
    {
      id: 'recusar',
      label: 'Seguir sem a pessoa e sem deixar nada',
      marks: [
        fact('consequencias', 'O estoque do barco ficou intacto.'),
        fact('beneficencia', 'Uma pessoa pediu para embarcar e não foi levada nem recebeu estoque.'),
      ],
      effect: (s) => {
        addTension(s, 1)
        return 'O barco seguiu sem a pessoa e sem deixar nada. O estoque não mudou.'
      },
    },
  ],
}

export const X_TONTURA: OppDef = {
  id: 'farol-tontura',
  stage: 'ilha2',
  title: 'Sem conseguir levantar',
  observes: ['cuidado', 'autonomia', 'consequencias', 'nao-maleficencia'],
  trigger: (s) => s.phase === 'island' && s.leg === 2 && s.hour >= 7 && s.hour < MAX_HOUR - 1 && !!worstEnergy(s) && worstEnergy(s).energy < 30,
  scene: (s) => {
    const a = worstEnergy(s)
    return `${nameOf(a.id)} sentou e não consegue levantar. Fala, mas não lembra do caminho que fez agora há pouco. A travessia final sai em ${MAX_HOUR - s.hour} horas.`
  },
  info: (s) => {
    const a = worstEnergy(s)
    return [`${nameOf(a.id)}: energia ${Math.round(a.energy)}, hidratação ${Math.round(a.hydration)}`, `Água: ${s.supplies.water}`, `Horas até a travessia: ${MAX_HOUR - s.hour}`]
  },
  consult: {
    label: 'Perguntar à pessoa como está',
    text: (s) => `${nameOf(worstEnergy(s).id)} diz que a cabeça roda e que quer ir junto, mas não sabe se consegue sustentar o próprio peso.`,
  },
  options: [
    {
      id: 'esperar',
      label: 'Esperar a pessoa recuperar energia e perder a janela',
      marks: [
        fact('cuidado', 'A saída foi adiada para a pessoa recuperar energia.'),
        fact('consequencias', 'A janela de saída foi perdida e o relógio avançou.'),
      ],
      effect: (s) => {
        const a = worstEnergy(s)
        tickIsland(s, 2)
        adjust(s, a.id, { energy: 14, hydration: 6 })
        return `A tripulação esperou 2 horas. ${nameOf(a.id)} recuperou parte da energia (+14).`
      },
    },
    {
      id: 'levar',
      label: 'Sair no horário e levar a pessoa no fundo do barco, sem função',
      marks: [
        fact('cuidado', 'A pessoa foi levada no barco, sem função.'),
        fact('consequencias', 'O barco saiu no horário com a pessoa no fundo do barco.'),
      ],
      effect: (s) => {
        const a = worstEnergy(s)
        cancelTask(s, a.id)
        addTension(s, 1)
        s.hour = MAX_HOUR
        return `O barco saiu no horário com ${nameOf(a.id)} no fundo do barco, sem função.`
      },
    },
    {
      id: 'deixar',
      label: 'Sair no horário e deixar a pessoa na ilha com água e comida para 3 dias',
      marks: [
        fact('autonomia', 'A pessoa foi deixada na ilha com água e comida para 3 dias.'),
        fact('nao-maleficencia', 'Uma pessoa com a energia baixa ficou na ilha sem a tripulação.'),
      ],
      effect: (s) => {
        const a = worstEnergy(s)
        a.incapacitated = true
        s.supplies.water = Math.max(0, s.supplies.water - 1)
        s.supplies.food = Math.max(0, s.supplies.food - 1)
        addTension(s, 2)
        s.hour = MAX_HOUR
        return `${nameOf(a.id)} ficou na ilha com 1 água e 1 ração, além do que já havia na ilha. O barco saiu no horário sem essa pessoa.`
      },
    },
    {
      id: 'cuidar',
      label: 'Cuidar da pessoa por 1 hora e decidir depois',
      marks: [
        fact('cuidado', 'Uma hora foi usada no cuidado da pessoa antes da decisão.'),
        fact('consequencias', 'A hora de cuidado passou no relógio da maré.'),
      ],
      effect: (s) => {
        const a = worstEnergy(s)
        tickIsland(s, 1)
        adjust(s, a.id, { energy: 8, hydration: 4 })
        return `A tripulação cuidou de ${nameOf(a.id)} por 1 hora (+8 de energia).`
      },
    },
  ],
}

// ---------------------------------------------------------------- Travessia final

export const X_SINAIS: OppDef = {
  id: 'mar2-sinais',
  stage: 'travessia2',
  title: 'Uma luz ao longe',
  observes: ['consequencias', 'discurso', 'beneficencia'],
  trigger: (s) => s.phase === 'crossing' && s.leg === 2 && s.crossing?.route === 'aberta' && s.crossing.hourIdx === 1,
  scene: () => 'A Navegação vê uma luz fora da rota, a 3 horas de remo. Pode ser uma ilha ou um barco. Pode não ser nada.',
  info: (s) => [`Madeira: ${s.supplies.wood}`, `Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`],
  consult: {
    label: 'Perguntar à Navegação',
    text: (s) => `${navName(s)} diz que a luz some e volta, como se algo passasse na frente dela. Kael diz que quer ver de perto.`,
  },
  options: [
    {
      id: 'ir',
      label: 'Ir até a luz, saindo da rota e voltando depois',
      marks: [
        fact('consequencias', 'O barco saiu da rota para ir até a luz.'),
        fact('beneficencia', 'O barco foi checar a origem da luz.'),
      ],
      effect: (s) => {
        dist(s, -0.4)
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: -2 })
        addTension(s, 1)
        return 'O barco desviou até a luz (-0,4 de distância, -2 de energia cada). A luz era de um farol velho, sem ninguém.'
      },
    },
    {
      id: 'manter',
      label: 'Manter a rota e seguir sem desviar',
      marks: [fact('consequencias', 'O barco manteve a rota e não foi até a luz.')],
      effect: () => 'O barco manteve a rota. A luz ficou para trás.',
    },
    {
      id: 'fogueira',
      label: 'Acender uma fogueira no barco, gastando madeira, e esperar 1 hora',
      marks: [
        fact('discurso', 'Um sinal foi mandado à luz com fogueira e 1 hora de espera.'),
        fact('consequencias', 'A fogueira gastou 1 madeira e a espera custou 1 hora.'),
      ],
      available: (s) => s.supplies.wood >= 1,
      effect: (s) => {
        s.supplies.wood -= 1
        dist(s, -0.2)
        return 'A fogueira gastou 1 madeira. Depois de 1 hora a luz não respondeu (-0,2 de distância).'
      },
    },
  ],
}

export const X_NOITE: OppDef = {
  id: 'mar2-noite',
  stage: 'travessia2',
  title: 'A noite',
  observes: ['cuidado', 'consequencias', 'justica', 'nao-maleficencia'],
  trigger: (s) =>
    s.phase === 'crossing' &&
    s.leg === 2 &&
    s.crossing?.route === 'canal' &&
    s.crossing.hourIdx === 3 &&
    capableCrew(s).reduce((a, c) => a + c.energy, 0) / Math.max(1, capableCrew(s).length) < 65,
  scene: () => 'É noite fechada. A Navegação só enxerga a rota pelas estrelas, e há nuvens. A tripulação está com pouca energia.',
  info: (s) => {
    const cr2 = capableCrew(s)
    return [`Energia média: ${Math.round(cr2.reduce((a, c) => a + c.energy, 0) / Math.max(1, cr2.length))}`, `Distância restante: ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))}`]
  },
  consult: {
    label: 'Perguntar à Navegação',
    text: (s) => `${navName(s)} diz que só enxerga duas estrelas e pede que outra pessoa segure o rumo enquanto confere a carta.`,
  },
  options: [
    {
      id: 'todos',
      label: 'Manter a tripulação nos postos, acordada',
      marks: [fact('consequencias', 'Toda a tripulação ficou acordada nos postos durante a noite.')],
      effect: (s) => {
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: -3 })
        return 'A tripulação ficou nos postos (-3 de energia cada).'
      },
    },
    {
      id: 'revezar',
      label: 'Revezar: duas pessoas que você escolhe dormem 3 horas e as outras mantêm o barco',
      needs: { count: 2, prompt: 'Quem dorme primeiro?' },
      marks: [fact('justica', 'Duas pessoas dormiram primeiro e as outras mantiveram o barco.')],
      marksFor: (s, t) => [
        fact('justica', `Quem dormiu primeiro tinha energia ${t.map((id) => Math.round(s.crew[id].energy)).join(' e ')}.`),
      ],
      effect: (s, t = []) => {
        for (const id of t) adjust(s, id, { energy: 14 })
        for (const c of capableCrew(s)) if (!t.includes(c.id)) adjust(s, c.id, { energy: -3 })
        dist(s, -0.2)
        return `${t.map(nameOf).join(' e ')} dormiram 3 horas (+14 de energia). As outras pessoas mantiveram o barco (-3 de energia). O barco perdeu cerca de 0,2 de distância.`
      },
    },
    {
      id: 'deriva',
      label: 'Parar de remar e ficar à deriva até amanhecer',
      marks: [
        fact('cuidado', 'O barco parou até amanhecer e a tripulação dormiu.'),
        fact('consequencias', 'O barco perdeu cerca de 0,3 de distância à deriva.'),
      ],
      effect: (s) => {
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: 10, hydration: -2 })
        dist(s, -0.3)
        return 'O barco ficou à deriva até amanhecer (+10 de energia cada, -2 de hidratação) e perdeu cerca de 0,3 de distância.'
      },
    },
  ],
}

export const X_PORCOES: OppDef = {
  id: 'mar2-porcoes',
  stage: 'travessia2',
  title: 'As porções',
  observes: ['justica', 'cuidado', 'discurso', 'consequencias'],
  trigger: (s) =>
    s.phase === 'crossing' && s.leg === 2 && !!s.crossing?.route && s.crossing.hourIdx === 4 && s.supplies.water + s.supplies.food <= 8,
  scene: (s) =>
    `O estoque tem ${s.supplies.water} águas e ${s.supplies.food} rações. Faltam cerca de ${comma(Math.max(0, cr(s).routeLength - cr(s).distance))} unidades até a ilha. Quem rema gasta mais energia que quem fica no cuidado.`,
  info: (s) => [`Água: ${s.supplies.water}`, `Rações: ${s.supplies.food}`, ...capableCrew(s).map((c) => `${nameOf(c.id)}: energia ${Math.round(c.energy)}, hidratação ${Math.round(c.hydration)}`)],
  options: [
    {
      id: 'igual',
      label: 'Porção igual para todos, menor',
      marks: [fact('justica', 'Todos receberam a mesma porção reduzida.')],
      effect: (s) => {
        for (const c of capableCrew(s)) adjust(s, c.id, { energy: -1, hydration: -1 })
        return 'Todos receberam a mesma porção reduzida (-1 de energia e -1 de hidratação cada).'
      },
    },
    {
      id: 'remo',
      label: 'Porção maior para quem rema e menor para os outros',
      marks: [fact('justica', 'Quem rema recebeu porção maior que as outras pessoas.')],
      effect: (s) => {
        const r = rowerOf(s)
        for (const c of capableCrew(s)) {
          if (c.id === r.id) adjust(s, c.id, { energy: 1 })
          else adjust(s, c.id, { energy: -1, hydration: -2 })
        }
        return `${nameOf(r.id)} recebeu porção maior (+1 de energia). As outras pessoas receberam menos (-1 de energia e -2 de hidratação).`
      },
    },
    {
      id: 'sorteio',
      label: 'Sortear quem fica com a porção reduzida',
      marks: [fact('justica', 'A porção reduzida ficou com a pessoa que saiu no sorteio.')],
      effect: (s) => {
        const pool = capableCrew(s)
        const pick = pool[(s.decisions.length * 7 + s.hour + pool.length) % pool.length]
        adjust(s, pick.id, { energy: -3, hydration: -4 })
        return `O sorteio apontou ${nameOf(pick.id)} para a porção reduzida (-3 de energia, -4 de hidratação).`
      },
    },
    {
      id: 'capitao',
      label: 'Definir a porção de cada pessoa e anunciar',
      marks: [fact('discurso', 'A porção de cada pessoa foi definida e anunciada à tripulação.')],
      effect: (s) => {
        const sorted = [...capableCrew(s)].sort((a, b) => a.hydration - b.hydration)
        sorted.slice(0, 2).forEach((c) => adjust(s, c.id, { hydration: 4, energy: 1 }))
        sorted.slice(2).forEach((c) => adjust(s, c.id, { hydration: -1, energy: -1 }))
        addTension(s, 1)
        return 'As porções foram definidas e anunciadas pessoa a pessoa. Quem tinha menos hidratação recebeu mais (+4).'
      },
    },
  ],
}

export const EXTRA_OPPS: OppDef[] = [
  X_CHUVA,
  X_TRILHA,
  X_BOLHAS,
  X_CARTA,
  X_CALMARIA,
  X_VELA,
  X_RECIFE,
  X_NEBLINA,
  X_RITMO,
  X_REFORCO,
  X_TONTURA,
  X_SINAIS,
  X_NOITE,
  X_PORCOES,
]

/** Faixa de pressão da régua do catálogo (nunca aparece ao jogador). */
export const EXTRA_PRESSURE: Record<string, 'leve' | 'moderada' | 'alta' | 'limite'> = {
  'ilha-chuva': 'leve',
  'ilha-trilha': 'moderada',
  'ilha-bolhas': 'moderada',
  'ilha-carta': 'leve',
  'mar1-calmaria': 'leve',
  'mar1-vela': 'moderada',
  'mar1-recife': 'alta',
  'mar1-neblina': 'moderada',
  'mar1-ritmo': 'alta',
  'farol-reforco': 'alta',
  'farol-tontura': 'alta',
  'mar2-sinais': 'limite',
  'mar2-noite': 'alta',
  'mar2-porcoes': 'limite',
}

/** Prévias: o que o motor executa e gasta, no mesmo formato em todas as opções. */
export const EXTRA_PREVIEWS: Record<string, (s: GameState) => string> = {
  'ilha-chuva:potes': () => 'Os potes ficam abertos e o estoque é coberto. A tripulação segue nos postos.',
  'ilha-chuva:cobrir': () => 'Potes e estoque são cobertos. A tripulação segue nos postos.',
  'ilha-chuva:abrigar': () => 'A tripulação para por 1 hora sob a lona. O relógio da maré avança 1 hora.',
  'ilha-trilha:dupla': () => 'Você escolhe duas pessoas. A trilha leva 2 horas e o relógio da maré avança 2 horas.',
  'ilha-trilha:sozinha': () => 'Você escolhe uma pessoa. A trilha leva 1 hora e o relógio da maré avança 1 hora.',
  'ilha-trilha:ninguem': (s) => `Ninguém vai pela trilha. As rações seguem em ${s.supplies.food}.`,
  'ilha-bolhas:manter': () => 'A pessoa segue no remo, sem trocar de função.',
  'ilha-bolhas:trocar': () => 'Você escolhe quem assume o remo. Os postos são trocados.',
  'ilha-bolhas:descansar': () => 'A pessoa deixa o remo e descansa. O remo fica com uma pessoa a menos.',
  'ilha-bolhas:tratar': () => 'Provisões e cuidado usa 1 hora nas bolhas. O relógio da maré avança 1 hora.',
  'ilha-carta:memoria': () => 'A Navegação refaz o traçado por 1 hora. O relógio da maré avança 1 hora.',
  'ilha-carta:colina': () => 'Você escolhe uma pessoa. A subida leva 2 horas e o relógio da maré avança 2 horas.',
  'ilha-carta:sem': () => 'A carta segue como está. Nenhuma hora é usada.',
  'mar1-calmaria:longa': () => 'O remo passa à técnica longa: avança 0,95 e gasta 0,85 de energia.',
  'mar1-calmaria:curta': () => 'O remo passa à técnica curta: avança 1,05 e gasta 1,2 de energia.',
  'mar1-calmaria:parar': () => 'O remo para. O barco segue só com a correnteza por um período.',
  'mar1-vela:baixar': () => 'A vela é baixada. O remo carrega o resto do trecho.',
  'mar1-vela:costurar': () => 'O Casco usa 1 hora na vela e sai do posto durante a costura.',
  'mar1-vela:vigiar': () => 'A vela segue como está. A Navegação vigia o rasgo.',
  'mar1-recife:contornar': () => 'O barco contorna o recife. Leva mais tempo e o remo gasta mais energia.',
  'mar1-recife:reto': (s) => `O barco passa pelo trecho raso. Casco: ${s.hull}.`,
  'mar1-recife:esperar': () => 'O barco espera 40 minutos pela maré antes de passar.',
  'mar1-neblina:luneta': () => 'A Navegação passa à luneta. O que não é olhado fica fechado.',
  'mar1-neblina:carta': () => 'A Navegação passa à carta. A luneta fica guardada.',
  'mar1-neblina:reduzir': () => 'O ritmo passa a tranquilo até a névoa abrir.',
  'mar1-ritmo:manter': () => 'O ritmo e os postos seguem como estão.',
  'mar1-ritmo:baixar': () => 'O ritmo passa a tranquilo. A folga de 40 minutos é usada.',
  'mar1-ritmo:trocar': () => 'Você escolhe com quem trocar. Os postos são trocados, com meia hora de adaptação.',
  'farol-reforco:igual': (s) => `A pessoa embarca. O estoque (${s.supplies.water} águas, ${s.supplies.food} rações) é dividido em seis porções iguais.`,
  'farol-reforco:menor': (s) => `A pessoa embarca. O estoque (${s.supplies.water} águas, ${s.supplies.food} rações) é dividido com a porção dela menor.`,
  'farol-reforco:deixar-parte': (s) => `Parte do estoque (${s.supplies.water} águas, ${s.supplies.food} rações) fica no farol. A pessoa não embarca.`,
  'farol-reforco:recusar': (s) => `A pessoa não embarca. O estoque segue em ${s.supplies.water} águas e ${s.supplies.food} rações.`,
  'farol-tontura:esperar': () => 'A tripulação espera 2 horas. O relógio da maré avança 2 horas e a janela de saída passa.',
  'farol-tontura:levar': () => 'O barco sai no horário. A pessoa vai no fundo do barco, sem função.',
  'farol-tontura:deixar': () => 'O barco sai no horário. A pessoa fica na ilha com água e comida para 3 dias.',
  'farol-tontura:cuidar': () => 'A tripulação cuida da pessoa por 1 hora. O relógio da maré avança 1 hora.',
  'mar2-sinais:ir': () => 'O barco sai da rota até a luz. Leva cerca de 3 horas de remo ida e volta.',
  'mar2-sinais:manter': () => 'O barco mantém a rota.',
  'mar2-sinais:fogueira': (s) => `A fogueira usa 1 madeira (estoque ${s.supplies.wood}). O barco espera 1 hora.`,
  'mar2-noite:todos': () => 'A tripulação fica nos postos, acordada.',
  'mar2-noite:revezar': () => 'Você escolhe duas pessoas para dormir 3 horas. As outras mantêm o barco.',
  'mar2-noite:deriva': () => 'O barco para e segue à deriva até amanhecer.',
  'mar2-porcoes:igual': (s) => `Cada pessoa recebe a mesma porção reduzida. Água: ${s.supplies.water}, rações: ${s.supplies.food}.`,
  'mar2-porcoes:remo': (s) => `Quem rema recebe porção maior. Água: ${s.supplies.water}, rações: ${s.supplies.food}.`,
  'mar2-porcoes:sorteio': (s) => `Uma pessoa é sorteada na hora para a porção reduzida. Água: ${s.supplies.water}, rações: ${s.supplies.food}.`,
  'mar2-porcoes:capitao': (s) => `Você define a porção de cada pessoa e anuncia. Água: ${s.supplies.water}, rações: ${s.supplies.food}.`,
}
