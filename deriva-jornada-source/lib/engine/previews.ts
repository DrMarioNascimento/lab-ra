import { CHAR_ORDER } from './data'
import { OPPORTUNITIES, voteRule } from './opportunities'
import { STORM_FORECAST, tideAt } from './rules'
import { capableCrew, nameOf, worstEnergy } from './sim'
import type { GameState } from './types'
import { EXTRA_PREVIEWS } from './opportunities-extra'

/**
 * Prévias de opção: o que o motor executa e o que consome (tempo, estoque, quem participa).
 * Não anunciam ganhos, alívios ou resultados futuros, e têm o mesmo formato em todas as opções.
 * Regras: docs/BASE_ETICA_E_ESCRITA.md.
 */
type Preview = (s: GameState) => string

const wood = (s: GameState) => s.supplies.wood
const water = (s: GameState) => s.supplies.water
const food = (s: GameState) => s.supplies.food
const hh = (hour: number) => `${String(6 + hour).padStart(2, '0')}:00`
const vote =
  (oppId: string): Preview =>
  (s) =>
    voteRule(OPPORTUNITIES[oppId], s)

const PREVIEWS: Record<string, Preview> = {
  ...EXTRA_PREVIEWS,
  'i1-combinado:manter': () => 'Kael e Aru cortam madeira juntos agora. Mirah faz a trilha depois, sem companhia.',
  'i1-combinado:ajudar': () => 'Kael acompanha Mirah na trilha agora. Aru corta madeira sem ajuda.',
  'i1-combinado:reunir': () =>
    'Os três conversam por 1 hora. O relógio da maré avança 1 hora. Depois seguem o plano refeito.',

  'i2-pausa:repouso': (s) =>
    `${nameOf(worstEnergy(s).id)} deixa a tarefa e descansa. Com abrigo disponível, fica 2 horas. Outra pessoa precisa cobrir o trabalho.`,
  'i2-pausa:mais-uma': (s) => `${nameOf(worstEnergy(s).id)} recolhe madeira por um período curto antes de descansar.`,
  'i2-pausa:conversar': (s) =>
    `O grupo para por 1 hora. ${nameOf(worstEnergy(s).id)} deixa a tarefa e participa da conversa.`,

  'i3-racoes:fragil': (s) => `Você escolhe duas pessoas. Cada uma recebe 1 ração do estoque (${food(s)}).`,
  'i3-racoes:igual': (s) =>
    `Cada pessoa em condição recebe 1 ração, até o estoque acabar (${food(s)} rações para ${capableCrew(s).length} pessoas).`,
  'i3-racoes:produtivo': (s) =>
    `Cada pessoa em tarefa agora (${CHAR_ORDER.filter((id) => s.crew[id].task).length}) recebe 1 ração do estoque (${food(s)}).`,
  'i3-racoes:guardar': (s) => `Nenhuma ração é distribuída agora. O estoque segue em ${food(s)}.`,

  'i4-mare:zarpar': (s) =>
    `Segue para a conferência de carga. Maré às ${hh(s.hour)}: ${tideAt(s.hour, s.leg).label.toLowerCase()}.`,
  'i4-mare:esperar': (s) =>
    `O relógio avança 1 hora, para ${hh(s.hour + 1)}. Maré então: ${tideAt(s.hour + 1, s.leg).label.toLowerCase()}.`,
  'i4-mare:votar': vote('i4-mare'),

  'i5-noite:vigia-uma': (s) =>
    `Você escolhe quem vigia. A pessoa fica acordada a noite inteira e as outras dormem. Fogueira: ${s.structures.fire ? 'acesa' : 'apagada'}.`,
  'i5-noite:revezar': (s) =>
    `Você escolhe duas pessoas para dividir a vigília em dois turnos. As outras dormem. Fogueira: ${s.structures.fire ? 'acesa' : 'apagada'}.`,
  'i5-noite:todos-dormem': (s) => `Ninguém fica de vigia. Fogueira: ${s.structures.fire ? 'acesa' : 'apagada'}.`,

  'm1-motim:votar-manter': (s) =>
    `Seu voto é por manter. A votação usa 1 hora (${s.phase === 'crossing' ? 'o barco segue à deriva' : 'o relógio da ilha corre'}). Trocar exige 3 votos de 5.`,
  'm1-motim:votar-trocar': (s) =>
    `Seu voto é por passar o comando e conta como um dos 3 necessários. A votação usa 1 hora (${s.phase === 'crossing' ? 'o barco segue à deriva' : 'o relógio da ilha corre'}).`,
  'm1-motim:conversar': () =>
    'Usa 1 hora antes de votar. Depois da conversa, a votação acontece com o que cada pessoa pensar então.',

  't1-rota:recifes': (s) =>
    `10 unidades. Recifes possíveis a leste (notas na carta: ${s.clues.length}). Casco: ${s.hull}.`,
  't1-rota:externa': (s) => `12 unidades. Mar grosso previsto nas horas 3 e 4. Casco: ${s.hull}.`,
  't1-rota:votar': vote('t1-rota'),

  't2-fissura:remo-segue': (s) =>
    `O Remo mantém a pessoa no posto. A vedação usa 1 madeira (estoque ${wood(s)}).`,
  't2-fissura:trocar': (s) =>
    `Você escolhe quem assume o remo. Os postos são trocados. A vedação usa 1 madeira (estoque ${wood(s)}).`,
  't2-fissura:reduzir': (s) =>
    `O ritmo passa a tranquilo. A vedação usa 1 madeira (estoque ${wood(s)}). Provisões ajuda a esgotar agora (-4 de energia).`,
  't2-fissura:remo-segue-esgotar': () =>
    'O Remo mantém a pessoa no posto. O Casco esgota água na próxima hora, sem usar madeira.',
  't2-fissura:trocar-esgotar': () =>
    'Você escolhe quem assume o remo. Os postos são trocados. O Casco esgota água na próxima hora, sem usar madeira.',
  't2-fissura:reduzir-esgotar': () =>
    'O ritmo passa a tranquilo. Provisões ajuda a esgotar agora (-4 de energia). O Casco esgota na próxima hora, sem usar madeira.',

  't3-agua:remador': (s) =>
    `Quem está no remo recebe 1 porção. A reserva passa de ${water(s)} para ${Math.max(0, water(s) - 1)}.`,
  't3-agua:tres': (s) =>
    `Você escolhe três pessoas. Cada uma recebe 1 porção. A reserva passa de ${water(s)} para ${Math.max(0, water(s) - 3)}.`,
  't3-agua:guardar': (s) => `Ninguém bebe agora. A reserva segue em ${water(s)}.`,
  't3-agua:pausa': (s) =>
    `Quem pediu a pausa recebe 1 porção e vai para o descanso, deixando o posto atual. A reserva passa de ${water(s)} para ${Math.max(0, water(s) - 1)}.`,

  't4-vela:uma': (s) =>
    `Entrega 1 porção (reserva de ${water(s)} para ${Math.max(0, water(s) - 1)}). O barco para um instante.`,
  't4-vela:dar': (s) =>
    `Entrega 2 porções (reserva de ${water(s)} para ${Math.max(0, water(s) - 2)}). O barco para para a entrega.`,
  't4-vela:trocar': (s) =>
    `Entrega 1 porção (reserva de ${water(s)} para ${Math.max(0, water(s) - 1)}) e pergunta à outra embarcação sobre a rota.`,
  't4-vela:seguir': (s) => `O barco mantém o rumo. A reserva segue em ${water(s)}.`,

  'c1-capitao:votar-troca': vote('c1-capitao'),
  'c2-quem:votar-quem': vote('c2-quem'),
  'c3-segundo-turno:votar-final': vote('c3-segundo-turno'),

  'f1-paiol:tudo': () => 'O cadeado é arrombado e todo o conteúdo (6 águas, 6 rações, 4 madeiras) vai para o barco.',
  'f1-paiol:metade': () =>
    'O cadeado é aberto. Metade do conteúdo (3 águas, 3 rações, 2 madeiras) vai para o barco e fica um bilhete com os nomes.',
  'f1-paiol:procurar': () => 'A tripulação procura pela ilha por 2 horas. O paiol continua fechado enquanto isso.',
  'f1-paiol:deixar': (s) => `O paiol continua fechado. O estoque segue em ${water(s)} águas e ${food(s)} rações.`,

  'f2-subida:voluntaria': () => 'Mirah sobe ao farol sem companhia.',
  'f2-subida:disposta': () => 'Você escolhe quem sobe ao farol. Mirah fica sem subir.',
  'f2-subida:revezar': () => 'Mirah e a pessoa que você escolher sobem em turnos. A subida leva 1 hora.',

  't5-rota:canal': (s) => `14 unidades. Corrente na hora 3. ${STORM_FORECAST} Casco: ${s.hull}.`,
  't5-rota:aberta': (s) =>
    `16 unidades. Mar grosso nas horas 4 e 5 e uma onda grande na hora 4. ${STORM_FORECAST} Casco: ${s.hull}.`,
  't5-rota:votar': vote('t5-rota'),

  't6-tempestade:cortar-vela': () => 'A vela é cortada e o barco fica parado até a frente passar.',
  't6-tempestade:esgotar-todos': () => 'Todas as pessoas em condição esgotam água. Uma delas segura o rumo.',
  't6-tempestade:forcar': () => 'O remo segue contra a frente, sem reduzir a marcha.',
}

/** As cenas da segunda ilha reutilizam as da primeira com outro id (i4b-mare, t2b-fissura...). */
const baseId = (id: string) => id.replace(/^([a-z]\d)b-/, '$1-')

export function previewFor(oppId: string, optionId: string, s: GameState): string | null {
  const fn = PREVIEWS[`${baseId(oppId)}:${optionId}`]
  return fn ? fn(s) : null
}
