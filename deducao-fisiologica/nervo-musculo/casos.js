/* Dedução Fisiológica · Nervo, placa motora e contração · banco de casos */
window.JOGO = { chave: "deducao-fisio-musculo-v1", titulo: "Nervo, placa motora e contração", proxima: "reflexo ou vontade: quem manda no músculo?", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores." };
window.PATENTES = window.fazPatentes(["Que músculo é esse?", "Placa motora e ATP", "Do nervo à força", "Quem foi?", "Do remédio ao movimento"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "Músculo liso contrai sem comando da vontade.",
  "Na contração, os filamentos deslizam e nenhum deles encolhe.",
  "É um ATP novo que solta a miosina da actina.",
  "O cálcio da contração do músculo esquelético vem do retículo sarcoplasmático.",
  "As unidades motoras pequenas entram antes das grandes.",
  "Um neurônio motor e as fibras que ele comanda formam uma unidade motora.",
  "Entre o nervo e a fibra muscular existe uma fenda.",
  "Na descida da escada, o quadríceps faz força enquanto alonga."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "m101", nv: 1, bloom: "entender", tit: "O arrepio que não obedece", onde: "Pele",
    boato: { quem: "Colega de turma", fala: "Músculo é tudo igual: a gente manda e ele contrai." },
    aposta: { q: "Você consegue arrepiar o braço só por querer?", ops: ["Sim, com um pouco de treino", "Não: quem arrepia é músculo liso", "Sim: é o mesmo músculo do bíceps"], certa: 1 },
    cena: { tit: "Quem manda em cada músculo", painel: [["Esquelético", "ok", "obedece à vontade"], ["Liso", "para", "não obedece"]] },
    inv: {
      tipo: "pares", regra: "Só o músculo esquelético obedece à vontade. O liso contrai sozinho.",
      pistas: ["O arrepio aparece no frio, no susto e com música bonita", "Cada pelo é puxado por um músculo liso minúsculo", "O músculo que levanta o pelo é muito pequeno"], certa: 1,
      alibis: { 0: "Isso diz quando ele aparece, não que tipo de músculo é.", 2: "Tamanho não decide: existe músculo esquelético pequeno também." },
      lab: "A regra fala do tipo de músculo. Qual pista diz o tipo?"
    },
    laudo: "O arrepio vem de músculos lisos presos a cada pelo. Músculo liso não obedece à vontade: você não arrepia nem “desarrepia” quando quer.",
    virada: { q: "E a cólica, quando o intestino aperta sozinho?", ops: ["É músculo esquelético muito cansado", "É músculo liso, de novo", "É o osso da bacia comprimindo"], certa: 1, pq: "Vísceras e vasos têm músculo liso: contrai sem você mandar.", pqs: { 0: "Esquelético obedece à vontade. O intestino, não.", 2: "Osso não contrai." } }
  },
  {
    id: "m102", nv: 1, bloom: "entender", tit: "Peito branco, coxa escura", onde: "Fibra muscular",
    boato: { quem: "Tio no churrasco", fala: "Carne escura é escura porque tem mais sangue dentro." },
    aposta: { q: "No frango, por que a coxa é mais escura que o peito?", ops: ["A coxa guarda mais sangue", "A coxa tem mais fibra lenta, cheia de mioglobina", "O peito perde a cor ao congelar"], certa: 1 },
    cena: { tit: "Dois perfis de fibra", painel: [["Fibra lenta (tipo I)", "ok", "escura, resiste à fadiga"], ["Fibra rápida (tipo IIx)", "sobe", "clara, potente, cansa cedo"]] },
    inv: {
      tipo: "pares", regra: "Músculo que trabalha o dia todo tem mais fibra lenta, rica em mioglobina. É ela que escurece.",
      pistas: ["O peito do frango é maior que a coxa", "O frango anda o dia inteiro e quase não voa", "A coxa do frango fica mais perto do osso e do chão"], certa: 1,
      alibis: { 0: "Tamanho do músculo não diz o tipo de fibra.", 2: "Ficar perto do osso não muda a cor da fibra." },
      lab: "A regra fala de quanto o músculo trabalha. Qual pista fala disso?"
    },
    laudo: "A coxa trabalha o dia todo: tem mais fibras lentas, com muita mioglobina, e por isso é escura. O peito quase não trabalha: mais fibras rápidas, claras.",
    virada: { q: "Um maratonista de elite tem, na panturrilha, mais fibras...", ops: ["Rápidas, as de explosão e de arrancada curta", "Lentas, as que resistem à fadiga", "Lisas, as involuntárias"], certa: 1, pq: "Esforço longo combina com fibra lenta: 70% a 80% em maratonistas de elite.", pqs: { 0: "Fibra rápida cansa cedo: é o perfil do velocista.", 2: "Panturrilha é músculo esquelético, não liso." } }
  },
  {
    id: "m103", nv: 1, bloom: "entender", tit: "O bíceps que cresce", onde: "Sarcômero",
    boato: { quem: "Colega da academia", fala: "Quando o músculo contrai, os filamentos encolhem." },
    aposta: { q: "Na contração, o que acontece com cada filamento?", ops: ["Encolhe, como elástico", "Desliza sobre o outro, sem mudar de tamanho", "Estica até arrebentar"], certa: 1 },
    cena: { tit: "Na contração", painel: [["Filamentos", "igual", "mesmo tamanho"], ["Sarcômero", "cai", "encurta"], ["Banda I e zona H", "cai", "estreitam"], ["Banda A", "igual", "não muda"]] },
    inv: {
      tipo: "pares", regra: "Se a faixa de um filamento não muda de largura, esse filamento não encolheu.",
      pistas: ["O músculo fica mais grosso e mais duro bem no meio", "A banda A, da miosina, tem a mesma largura antes e depois da contração", "O braço dobra no cotovelo"], certa: 1,
      alibis: { 0: "Engrossar mostra que encurtou, não diz como.", 2: "Isso é o movimento do osso, não o que os filamentos fazem." },
      lab: "A regra fala da largura de uma faixa. Qual pista mede isso?"
    },
    laudo: "Nenhum filamento encolhe: a actina desliza sobre a miosina. O sarcômero encurta, a banda I e a zona H estreitam, e a banda A fica igual.",
    virada: { q: "Se os filamentos só deslizam, o que diminui na contração?", ops: ["O tamanho de cada filamento de miosina", "A distância entre as linhas Z", "O número de sarcômeros"], certa: 1, pq: "As linhas Z se aproximam: o sarcômero encurta.", pqs: { 0: "A miosina não muda de tamanho.", 2: "Os sarcômeros continuam todos lá, só mais curtos." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "m201", nv: 2, bloom: "aplicar", tit: "O músculo que não recebe o recado", onde: "Placa motora",
    boato: { quem: "Vizinha", fala: "Botox paralisa porque estraga o músculo." },
    aposta: { q: "A acetilcolina (ACh) parou de sair do nervo. Se você estimular o músculo direto, ele...", ops: ["Contrai normalmente", "Não contrai mais", "Contrai e não relaxa"], certa: 0 },
    cenaAntes: { tit: "Placa motora normal", painel: [["Disparo do nervo", "ok"], ["ACh na fenda", "ok"], ["Fibra", "ok", "contrai"]] },
    cena: { tit: "Sem saída de ACh", painel: [["Disparo do nervo", "ok"], ["ACh na fenda", "para"], ["Fibra pelo nervo", "para"], ["Fibra direto", "ok", "contrai"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Estimular pelo nervo e depois direto no músculo", "Estimular só pelo nervo e ver se o músculo contrai", "Medir o tamanho do músculo com fita"], certa: 0, pqs: { 1: "Se não contrair, você não sabe se o defeito é no recado ou no músculo.", 2: "Tamanho não mostra se a fibra ainda consegue contrair." } },
      mudanca: "Impedir a saída de ACh",
      resultado: "Pelo nervo, nada acontece. Estimulado direto, o músculo contrai normal. O músculo está inteiro: o que falta é o recado.",
      leituras: [["Disparo do nervo", "normal"], ["ACh na fenda", "não sai"], ["Músculo estimulado direto", "contrai"]],
      lab: "Se o músculo estivesse estragado, ele responderia a um estímulo direto?"
    },
    selo: { ops: ["O músculo contrai quando é estimulado direto", "O efeito da toxina passa em três a quatro meses", "A dose usada como remédio é mínima"], certa: 0 },
    laudo: "A toxina botulínica impede a saída de ACh do nervo. O músculo fica sem recado e relaxa, mas continua inteiro. O efeito passa quando o nervo forma terminações novas.",
    virada: { q: "O curare age em outro ponto: ocupa o receptor sem abrir. Com curare, a ACh...", ops: ["Sai normal, mas não acha receptor livre", "Deixa de sair do nervo", "Sai e faz o músculo contrair com o dobro da força"], certa: 0, pq: "O bloqueio é depois da fenda: o recado sai, mas não é lido.", pqs: { 1: "Quem impede a saída é a toxina botulínica.", 2: "Receptor ocupado não abre: o músculo relaxa." } }
  },
  {
    id: "m202", nv: 2, bloom: "aplicar", tit: "Duro feito pedra", onde: "Ponte cruzada",
    boato: { quem: "Colega de turma", fala: "Sem energia, o músculo amolece. É lógico." },
    aposta: { q: "Acabou o ATP da fibra. Ela fica...", ops: ["Rígida", "Mole", "Tremendo"], certa: 0 },
    cenaAntes: { tit: "Com ATP", painel: [["Miosina", "ok", "prende, puxa e solta"], ["Ca²⁺", "ok", "volta ao retículo"]] },
    cena: { tit: "Sem ATP", painel: [["Miosina", "para", "presa na actina"], ["Bomba de Ca²⁺", "para"], ["Fibra", "para", "rígida"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Tirar o ATP de uma fibra e tentar esticar", "Dar mais ATP e medir a força máxima", "Tirar o cálcio de uma fibra e tentar esticar"], certa: 0, pqs: { 1: "O boato fala de falta de energia, não de sobra.", 2: "Assim você testa o cálcio, não a falta de energia." } },
      mudanca: "Tirar o ATP",
      resultado: "A miosina fica presa na actina e a fibra endurece. Sem ATP, a ponte não solta e a bomba de cálcio para.",
      leituras: [["Pontes cruzadas", "presas"], ["Bomba de Ca²⁺ do retículo", "parada"], ["Fibra", "rígida"]],
      lab: "O que precisa chegar para a miosina largar a actina?"
    },
    selo: { ops: ["É um ATP novo que faz a miosina soltar a actina", "A miosina quebra ATP para ficar engatilhada antes de puxar", "O retículo é o depósito de cálcio da fibra"], certa: 0 },
    laudo: "O ATP serve para puxar e também para soltar. Sem ATP a miosina não larga a actina: é a rigidez cadavérica. Relaxar também gasta energia.",
    virada: { q: "No músculo vivo, relaxar depende de ATP para...", ops: ["Soltar a ponte e bombear o Ca²⁺ de volta", "Fabricar filamentos novos de actina a cada contração", "Nada: relaxar é de graça"], certa: 0, pq: "Sem ATP não há soltura nem bomba de cálcio.", pqs: { 1: "A actina não é refeita a cada contração.", 2: "O caso mostrou o contrário: sem ATP a fibra trava." } }
  },
  {
    id: "m203", nv: 2, bloom: "aplicar", tit: "A mão que gruda no fio", onde: "Fibra muscular",
    boato: { quem: "Eletricista do bairro", fala: "No choque a mão gruda porque o fio puxa a pessoa." },
    aposta: { q: "Estímulos chegam muito rápido, um atrás do outro. Os abalos do músculo...", ops: ["Somam até virar contração contínua", "Ficam separados, um por estímulo", "Somem: o músculo desliga"], certa: 0 },
    cenaAntes: { tit: "1 estímulo por segundo", painel: [["Abalos", "ok", "separados"], ["Relaxa entre eles", "ok"]] },
    cena: { tit: "50 estímulos por segundo", painel: [["Abalos", "sobe", "somados"], ["Relaxa entre eles", "para"], ["Força", "sobe", "tétano completo"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Aumentar a frequência dos estímulos e medir a força", "Dar um estímulo só, bem forte, e esperar um minuto inteiro", "Trocar o fio por um fio mais grosso"], certa: 0, pqs: { 1: "Um estímulo só não mostra o que acontece quando eles chegam juntos.", 2: "O fio não puxa ninguém: quem contrai é o músculo." } },
      mudanca: "Subir a frequência",
      resultado: "Com poucos estímulos, abalos separados. Subindo a frequência, o músculo não tem tempo de relaxar e os abalos somam: tétano.",
      leituras: [["1 por segundo", "abalos separados"], ["20 por segundo", "tétano incompleto"], ["50 por segundo", "tétano completo"]],
      lab: "O que acontece se o estímulo seguinte chega antes de o músculo relaxar?"
    },
    selo: { ops: ["O estímulo seguinte chega antes de o músculo relaxar", "O choque também estimula os nervos da pele", "As fibras rápidas relaxam mais depressa do que as lentas"], certa: 0 },
    laudo: "A corrente estimula rápido demais. Os abalos somam em tétano e os músculos que fecham a mão não relaxam. Não é o fio que puxa: é o músculo que não solta.",
    virada: { q: "Na eletroestimulação com frequência bem baixa, você vê...", ops: ["Abalos separados, um por estímulo", "Contração contínua, forte e sem relaxar", "Nenhuma resposta do músculo"], certa: 0, pq: "Com tempo para relaxar, os abalos não somam.", pqs: { 1: "Isso é frequência alta.", 2: "O estímulo chega: só não soma." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "m301", nv: 3, bloom: "analisar", tit: "Do nervo ao puxão", onde: "Junção neuromuscular",
    boato: { quem: "Colega de turma", fala: "O nervo encosta no músculo e passa o choque direto." },
    aposta: { q: "Entre o nervo e a fibra muscular existe...", ops: ["Um contato direto, fio com fio", "Uma fenda, cruzada por um mensageiro químico", "Um vaso que leva o sinal pelo sangue"], certa: 1 },
    cena: { tit: "O caminho do sinal", painel: [["Nervo", "ok", "solta ACh"], ["Fenda", "ok", "ACh atravessa"], ["Retículo", "ok", "solta Ca²⁺"], ["Filamentos", "ok", "deslizam"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O potencial de ação chega à terminação do nervo", "O Ca²⁺ entra na terminação e a ACh é solta", "A ACh abre o receptor e a fibra dispara", "O túbulo T leva o sinal e o retículo solta Ca²⁺", "O Ca²⁺ liga na troponina e a miosina puxa a actina"],
      falsos: ["A corrente do nervo pula direto para a fibra", "O Ca²⁺ da contração vem do sangue"],
      pqf: ["A corrente não atravessa a fenda: quem atravessa é a ACh.", "No músculo esquelético o Ca²⁺ vem do retículo."],
      lab: "Primeiro o recado tem de sair do nervo. Só depois a fibra responde."
    },
    selo: { ops: ["Há uma fenda entre o nervo e a fibra, e a corrente não a atravessa", "O neurônio que comanda o pé sai da medula e tem cerca de um metro", "Cada fibra muscular recebe a sua placa motora"], certa: 0 },
    laudo: "O nervo não passa o choque direto. Ele solta acetilcolina, que cruza a fenda, abre o receptor e faz a fibra disparar. Aí o retículo solta Ca²⁺ e os filamentos deslizam.",
    virada: { q: "Na miastenia grave sobram poucos receptores funcionando. O que ajuda?", ops: ["Fazer o nervo soltar menos ACh", "Deixar a ACh mais tempo na fenda", "Tirar o Ca²⁺ da terminação do nervo"], certa: 1, pq: "Com mais tempo na fenda, a ACh acha os receptores que restam.", pqs: { 0: "Menos ACh pioraria: já faltam receptores.", 2: "Sem Ca²⁺ na terminação, a ACh nem sai." } }
  },
  {
    id: "m302", nv: 3, bloom: "analisar", tit: "O ovo e a sacola", onde: "Unidades motoras",
    boato: { quem: "Colega da academia", fala: "Para fazer mais força, cada fibra puxa mais forte. Só isso." },
    aposta: { q: "Como o músculo passa de segurar um ovo a carregar uma sacola pesada?", ops: ["Cada fibra decide puxar mais", "Entram mais unidades motoras e elas disparam mais", "As mesmas fibras ficam mais grossas na hora"], certa: 1 },
    cena: { tit: "Força crescendo", painel: [["Unidades ativas", "sobe"], ["Disparos por segundo", "sobe"], ["Força total", "sobe"]] },
    inv: {
      tipo: "cadeia",
      elos: ["A tarefa pede pouca força", "Entram as unidades motoras pequenas", "A carga aumenta", "O cérebro recruta unidades maiores e dispara mais vezes", "A força total do músculo sobe"],
      falsos: ["As unidades grandes entram primeiro", "Cada fibra gradua a própria força sozinha"],
      pqf: ["Princípio do tamanho: as pequenas entram antes.", "A força sobe com mais unidades e mais disparos, não por decisão da fibra."],
      lab: "Comece pelo esforço leve. Quem entra primeiro?"
    },
    selo: { ops: ["A força cresce com mais unidades ativas e mais disparos por segundo", "Na panturrilha, um neurônio comanda cerca de duas mil fibras", "Uma unidade motora é um neurônio e as fibras dele"], certa: 0 },
    laudo: "A força cresce de dois jeitos: recrutamento (mais unidades motoras, das pequenas para as grandes) e frequência de disparo. As pequenas dão o controle fino; as grandes, a força.",
    virada: { q: "Na ELA morrem neurônios motores e os que sobram adotam as fibras órfãs. O movimento fino...", ops: ["Melhora: agora há mais fibras para cada neurônio", "Piora: cada unidade ficou grande demais", "Não muda: a fibra é a mesma"], certa: 1, pq: "Unidade gigante dá força em bloco e pouca precisão.", pqs: { 0: "Mais fibras por neurônio é menos ajuste fino.", 2: "Mudou quem comanda cada fibra." } }
  },
  {
    id: "m303", nv: 3, bloom: "analisar", tit: "O goleiro que sai antes", onde: "Do olho ao músculo",
    boato: { quem: "Narrador de futebol", fala: "Goleiro bom espera a bola sair e reage na hora." },
    aposta: { q: "Entre o nervo disparar e a força aparecer no músculo...", ops: ["Não passa tempo nenhum", "Passa um tempo curto, que não dá para zerar", "Passa mais de um segundo"], certa: 1 },
    cena: { tit: "Período latente", painel: [["Disparo", "ok", "primeiro"], ["Ca²⁺ sai do retículo", "ok", "depois"], ["Parte elástica estica", "ok", "depois"], ["Força", "sobe", "por último"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O olho vê o pé do batedor", "O cérebro decide e manda o comando", "O nervo dispara e solta ACh", "O retículo solta Ca²⁺", "A parte elástica estica e só então aparece força"],
      falsos: ["A força aparece no mesmo instante do disparo", "O Ca²⁺ volta ao retículo antes de a força aparecer"],
      pqf: ["Entre o disparo e a força existe o período latente.", "Primeiro o Ca²⁺ sai e age. Voltar é no relaxamento."],
      lab: "Siga o sinal: olho, cérebro, nervo, fibra, força."
    },
    selo: { ops: ["Entre o disparo e a força existe um atraso", "O goleiro treina esse lance todos os dias", "A bola de pênalti passa dos cem quilômetros por hora"], certa: 0 },
    laudo: "Do olho ao músculo há várias etapas, e a força só aparece depois do período latente. Esperar o chute seria tarde: por isso o goleiro escolhe o canto antes.",
    virada: { q: "No atletismo, reagir ao tiro em menos de 0,1 segundo é queima de largada. Por quê?", ops: ["A regra existe para punir quem é veloz demais na saída", "Ninguém faz o caminho do ouvido ao músculo tão rápido", "O som do tiro demora a chegar"], certa: 1, pq: "Se saiu antes disso, saiu antes de ouvir.", pqs: { 0: "A regra não pune rapidez: pune sair antes do sinal.", 2: "O atraso que conta é o do corpo, não o do som." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "m401", nv: 4, bloom: "avaliar", tit: "Quem cortou o recado?", onde: "Placa motora",
    boato: { quem: "Parente no hospital", fala: "Se o músculo ficou mole, o problema é o músculo." },
    dado: "Depois de uma conserva caseira, a pessoa ficou com os músculos moles. O nervo dispara normal.",
    aposta: { q: "Quem cortou o recado entre o nervo e o músculo?" },
    cena: { tit: "Onde cada um age", painel: [["Botulismo", "para", "ACh não sai"], ["Curare", "para", "receptor ocupado"], ["Miastenia", "cai", "menos receptores"], ["Tétano", "sobe", "músculo travado"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Toxina do botulismo: a ACh não sai", "Curare: ocupa o receptor", "Miastenia grave: receptores destruídos", "Tétano: trava o músculo contraído"], culpado: 0,
      pistas: ["Nenhuma molécula estranha ocupa os receptores da fibra", "A fibra tem o número normal de receptores", "Os músculos estão moles, sem contração nenhuma", "A fraqueza apareceu em um dia de calor"], ruido: 3,
      alibi: { 1: 0, 2: 1, 3: 2 },
      porque: { 1: "Com curare, o receptor estaria ocupado.", 2: "Na miastenia, sobrariam poucos receptores.", 3: "No tétano o músculo trava contraído, não fica mole." },
      lab: "Leia a pista como álibi: ela mostra algo que não combina com esse suspeito?"
    },
    laudo: "Receptores livres e em número normal, músculo mole, nervo disparando: o que falta é a ACh. A toxina do botulismo impede a saída dela, e a paralisia pode chegar à respiração.",
    virada: { q: "Em dose mínima, essa toxina trata músculo travado depois de um AVC. Por quê?", ops: ["Sem ACh, o músculo travado relaxa", "Ela destrói a fibra que está travada", "Ela aumenta a ACh na fenda"], certa: 0, pq: "Menos recado, menos contração: o músculo solta.", pqs: { 1: "A fibra fica inteira: o efeito passa em meses.", 2: "Ela faz o contrário: impede a saída de ACh." } }
  },
  {
    id: "m402", nv: 4, bloom: "avaliar", tit: "A força que foi embora", onde: "Fibra muscular",
    boato: { quem: "Colega de treino", fala: "Cansou porque o ATP do músculo acabou." },
    dado: "Depois de séries intensas, a força cai. Com alguns minutos de descanso, ela volta.",
    aposta: { q: "O que derrubou a força?" },
    cena: { tit: "Na fadiga", painel: [["ATP da fibra", "igual", "cai pouco"], ["Pi, H⁺ e ADP", "sobe"], ["Pontes e Ca²⁺", "cai", "atrapalhados"], ["Força", "cai"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["O ATP da fibra zerou", "O nervo parou de disparar", "Faltou oxigênio no sangue", "Pi, H⁺ e ADP acumulados atrapalham as pontes e o Ca²⁺"], culpado: 3,
      pistas: ["O ATP da fibra cai pouco, mesmo na exaustão", "O registro mostra o nervo e a placa motora funcionando", "A saturação de oxigênio do sangue seguiu normal", "A mão treme depois de carregar peso"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Se zerasse, o músculo travaria rígido.", 1: "O recado continua chegando.", 2: "O sangue chega com oxigênio normal." },
      lab: "Cada pista tira um suspeito. Qual delas fala deste?"
    },
    laudo: "O ATP não acaba. A força cai porque Pi, H⁺ e ADP se acumulam e atrapalham as pontes cruzadas e a saída de Ca²⁺. Há também parte do cansaço que vem do comando central.",
    virada: { q: "A força volta em minutos de descanso. Isso combina com...", ops: ["Fibras novas sendo fabricadas", "Os metabólitos sendo removidos", "ATP chegando pronto pelo sangue"], certa: 1, pq: "Tirar o que atrapalha é rápido; fabricar fibra, não.", pqs: { 0: "Fabricar fibra leva dias, não minutos.", 2: "O ATP é refeito dentro da própria fibra." } }
  },
  {
    id: "m403", nv: 4, bloom: "avaliar", tit: "Quem freia a descida?", onde: "Quadríceps",
    boato: { quem: "Colega de trilha", fala: "Descer é descanso: quem trabalha é a gravidade." },
    dado: "Depois de uma descida longa de escada, a coxa dói no dia seguinte.",
    aposta: { q: "Que tipo de contração o quadríceps faz na descida?" },
    cena: { tit: "Quadríceps na escada", painel: [["Subida", "ok", "encurta: concêntrica"], ["Descida", "sobe", "alonga freando: excêntrica"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Concêntrica: encurta fazendo força", "Isométrica: força sem mudar de comprimento", "Nenhuma: na descida ele descansa", "Excêntrica: alonga fazendo força"], culpado: 3,
      pistas: ["O quadríceps não encurta em nenhum momento da descida", "O comprimento do músculo muda a cada degrau", "O registro elétrico mostra o quadríceps ativo na descida", "A escada tem vinte degraus"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Concêntrica é encurtar. Aqui ele não encurta.", 1: "Na isométrica o comprimento não muda.", 2: "Músculo ativo não está descansando." },
      lab: "Encurta? Muda de comprimento? Está ativo? Uma pergunta por suspeito."
    },
    laudo: "Na descida o quadríceps alonga enquanto faz força para frear: contração excêntrica. Uma descida nova pode causar dor tardia.",
    virada: { q: "E na subida da mesma escada, o quadríceps...", ops: ["Encurta para estender o joelho", "Alonga enquanto freia o peso do corpo", "Fica com o comprimento parado"], certa: 0, pq: "Na subida ele encurta: contração concêntrica.", pqs: { 1: "Isso é a descida.", 2: "Isso seria isométrica, como na prancha." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "m501", nv: 5, bloom: "avaliar", tit: "A pálpebra que levantou", onde: "Vida real", sentido: "inv",
    boato: { quem: "Acompanhante", fala: "Esse remédio fortalece o músculo." },
    dado: "Uma pessoa com miastenia grave toma piridostigmina. Em uma hora, a pálpebra caída levanta e a força melhora.",
    aposta: { q: "Onde esse remédio age?", ops: ["Dentro da fibra, no retículo", "Na enzima que desmancha a ACh", "No cérebro, no comando do movimento"], certa: 1 },
    cena: { tit: "Com o remédio", painel: [["Acetilcolinesterase", "para", "inibida"], ["ACh na fenda", "sobe", "fica mais tempo"], ["Receptores ativados", "sobe"], ["Força", "sobe"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Músculo", "Fenda", "Alvo"],
      elos: ["A pálpebra levanta e a força melhora", "Mais receptores são ativados na placa motora", "A ACh fica mais tempo na fenda", "O remédio inibe a acetilcolinesterase"],
      falsos: ["O remédio fabrica receptores novos", "O remédio faz a fibra produzir mais ATP"],
      pqf: ["Os receptores continuam poucos: o remédio aproveita os que restam.", "Ele não age na energia da fibra."],
      lab: "A força melhorou. O que precisa acontecer na placa motora para isso?"
    },
    selo: { ops: ["A acetilcolinesterase desmancha a ACh na fenda", "Na miastenia, os receptores são atacados por anticorpos", "A placa motora é a região da fibra que recebe o nervo"], certa: 0 },
    laudo: "A piridostigmina inibe a acetilcolinesterase. A ACh dura mais na fenda e consegue ativar os poucos receptores que funcionam. O músculo não ficou mais forte: o recado ficou mais longo.",
    virada: { q: "No botulismo, esse mesmo remédio ajuda pouco. Por quê?", ops: ["Quase não sai ACh para ser poupada", "No botulismo faltam receptores na fibra muscular", "A enzima some no botulismo"], certa: 0, pq: "Poupar ACh só adianta se a ACh sair do nervo.", pqs: { 1: "Quem perde receptor é a miastenia.", 2: "A enzima continua lá: o que falta é a ACh." } }
  },
  {
    id: "m502", nv: 5, bloom: "avaliar", tit: "A febre da sala de cirurgia", onde: "Vida real", sentido: "inv",
    boato: { quem: "Estagiário", fala: "Febre alta no meio da cirurgia só pode ser infecção." },
    dado: "Durante a anestesia, o corpo do paciente endurece e a temperatura dispara. A equipe aplica dantroleno. Em minutos, o músculo relaxa e a temperatura cai.",
    aposta: { q: "De onde vinha tanto calor?", ops: ["De uma infecção escondida", "Do músculo gastando ATP sem parar", "Do aparelho de anestesia"], certa: 1 },
    cena: { tit: "Com o antídoto", painel: [["Canal do retículo", "para", "fechado"], ["Ca²⁺ no citosol", "cai"], ["Gasto de ATP", "cai"], ["Temperatura", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Músculo", "Fibra", "Alvo"],
      elos: ["O músculo relaxa e a temperatura cai", "A fibra para de gastar ATP sem parar", "O Ca²⁺ para de vazar do retículo", "O remédio fecha o canal de Ca²⁺ do retículo"],
      falsos: ["O remédio baixa a febre agindo no cérebro", "O remédio bloqueia o receptor de ACh"],
      pqf: ["O calor vem do músculo, não do termostato do cérebro.", "O defeito está no retículo, depois da placa motora."],
      lab: "O músculo relaxou. O que precisa sair do citosol para isso?"
    },
    selo: { ops: ["Contrair sem relaxar gasta ATP sem parar, e isso libera calor", "Só alguns anestésicos disparam essa crise", "O defeito do canal vem de família"], certa: 0 },
    laudo: "Na hipertermia maligna, o canal de Ca²⁺ do retículo tem defeito e alguns anestésicos fazem o Ca²⁺ vazar sem parar. O músculo contrai, gasta ATP e esquenta. O dantroleno fecha esse canal.",
    virada: { q: "Um antitérmico comum resolveria essa febre?", ops: ["Sim: febre é febre, venha de onde vier, e cede igual", "Não: o calor vem do músculo contraído", "Sim, em dose dobrada"], certa: 1, pq: "É preciso fechar a fonte do calor: o Ca²⁺ vazando.", pqs: { 0: "Essa não é febre de infecção.", 2: "Dose maior não fecha o canal do retículo." } }
  },
  {
    id: "m503", nv: 5, bloom: "avaliar", tit: "O botão da camisa", onde: "Vida real", sentido: "inv",
    boato: { quem: "Neto", fala: "O vovô está lento porque o músculo dele enfraqueceu." },
    dado: "Um senhor com movimento lento e pequeno, tremor em repouso e rigidez toma levodopa. Algum tempo depois, volta a abotoar a camisa sozinho.",
    aposta: { q: "Onde estava o problema?", ops: ["No músculo, que perdeu fibras", "Nos núcleos da base, sem dopamina", "Na placa motora, sem ACh"], certa: 1 },
    cena: { tit: "Com o remédio", painel: [["Dopamina no cérebro", "sobe"], ["Núcleos da base", "ok", "ajudam a escolher a ação"], ["Movimento", "sobe", "mais solto"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Movimento", "Cérebro", "Alvo"],
      elos: ["Ele volta a abotoar a camisa", "O movimento sai mais rápido e mais amplo", "Os núcleos da base voltam a ajudar a selecionar a ação", "A levodopa vira dopamina no cérebro"],
      falsos: ["O remédio aumenta a força de cada fibra", "O remédio faz o nervo soltar mais ACh no músculo"],
      pqf: ["O músculo já tinha força: faltava o comando sair.", "O problema não está na placa motora."],
      lab: "O músculo estava inteiro. Quem ajuda a escolher e iniciar o movimento?"
    },
    selo: { ops: ["Faltam os neurônios que levam dopamina aos núcleos da base", "O cerebelo compara o movimento previsto com o realizado e ajuda a corrigir", "O córtex motor primário executa o movimento"], certa: 0 },
    laudo: "Na doença de Parkinson falta dopamina nos núcleos da base, que ajudam a selecionar a ação. O músculo está inteiro. A levodopa vira dopamina no cérebro e repõe parte do que falta.",
    virada: { q: "Depois de beber, a pessoa erra o dedo no nariz e não anda em linha reta. Quem falhou?", ops: ["Os núcleos da base", "O cerebelo", "A placa motora"], certa: 1, pq: "O álcool atrapalha cedo o cerebelo, que corrige o movimento.", pqs: { 0: "Falha aí dá movimento lento e pequeno.", 2: "A placa motora segue passando o recado." } }
  },
  {
    id: "m104", nv: 1, bloom: "entender", tit: "O filamento que não encolhe", onde: "Sarcômero",
    boato: { quem: "Colega de treino", fala: "O músculo encurta porque os filamentos encolhem lá dentro." },
    aposta: { q: "Quando o músculo encurta, os filamentos de actina e miosina...", ops: ["Encolhem, cada um um pouco", "Deslizam um sobre o outro, sem mudar de tamanho", "Enrolam feito mola"], certa: 1 },
    cena: { tit: "Sarcômero contraído", painel: [["Banda A", "igual"], ["Banda I", "cai", "encurta"], ["Zona H", "cai", "quase some"], ["Filamentos", "igual", "mesmo tamanho"]] },
    inv: { tipo: "pares", regra: "Na contração os filamentos deslizam: a banda I e a zona H encurtam, e a banda A fica do mesmo tamanho.",
      pistas: ["A banda A mediu o mesmo antes e depois da contração", "O músculo ficou mais grosso e mais duro ao contrair", "A fibra gastou ATP durante a contração"], certa: 0,
      alibis: { 1: "Ficar grosso não diz o que aconteceu com cada filamento.", 2: "Gastar ATP não mostra se o filamento encolheu ou deslizou." },
      lab: "A banda A tem o comprimento do filamento grosso. O que ela mostra?" },
    laudo: "A banda A tem o tamanho do filamento grosso de miosina. Se ela não mudou, o filamento não encolheu. O que diminui é o espaço entre eles: a actina desliza para o centro e a banda I e a zona H encurtam.",
    virada: { q: "Num músculo esticado demais, a força cai porque...", ops: ["Sobra pouca sobreposição entre actina e miosina", "A miosina fica mais curta", "O cálcio do retículo acaba de uma vez"], certa: 0, pq: "Menos sobreposição, menos pontes cruzadas.", pqs: { 1: "O filamento não muda de tamanho.", 2: "O cálcio continua sendo liberado." } }
  },
  {
    id: "m204", nv: 2, bloom: "aplicar", tit: "Relaxar também custa", onde: "Retículo sarcoplasmático",
    boato: { quem: "Colega de academia", fala: "Músculo só gasta energia para contrair. Relaxar é de graça." },
    aposta: { q: "Com a bomba de cálcio do retículo travada, o relaxamento...", ops: ["Fica mais lento", "Fica mais rápido", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Bomba funcionando", painel: [["Cálcio no citosol", "cai", "volta ao retículo"], ["Pontes cruzadas", "cai"], ["Relaxamento", "ok"]] },
    cena: { tit: "Bomba travada", painel: [["Cálcio no citosol", "sobe", "fica"], ["Pontes cruzadas", "sobe", "seguem ciclando"], ["Relaxamento", "cai", "demora"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Travar a bomba de cálcio do retículo e medir o tempo de relaxamento", "Medir a força máxima de uma contração isolada", "Contar quantas fibras o músculo tem"], certa: 0, pqs: { 1: "Força máxima não mostra quanto custa relaxar.", 2: "O número de fibras não muda com o relaxamento." } },
      mudanca: "Travar a bomba de cálcio", resultado: "O cálcio fica no citosol e continua preso à troponina. As pontes cruzadas seguem ciclando e o músculo demora a soltar.",
      leituras: [["Cálcio no citosol", "sobe"], ["Pontes cruzadas ativas", "sobe"], ["Velocidade de relaxamento", "cai"]], lab: "Para relaxar, o cálcio precisa sair de perto da troponina. Quem tira?" },
    selo: { ops: ["A bomba do retículo gasta ATP para recolher o cálcio", "O sarcômero vai de uma linha Z até a outra", "A fibra muscular esquelética tem vários núcleos"], certa: 0 },
    laudo: "Relaxar também custa. A bomba do retículo sarcoplasmático gasta ATP para recolher o cálcio. Sem ela, o cálcio fica no citosol, a troponina continua ocupada e o músculo demora a soltar.",
    virada: { q: "Num músculo muito cansado, com pouco ATP, o relaxamento tende a ficar...", ops: ["Mais lento", "Mais rápido", "Igual ao do músculo descansado"], certa: 0, pq: "Falta ATP para a bomba e para a miosina soltar.", pqs: { 1: "Sem ATP, o cálcio demora a ser recolhido.", 2: "A bomba depende de ATP." } }
  },
  {
    id: "m304", nv: 3, bloom: "analisar", tit: "Prende, puxa, solta", onde: "Ponte cruzada",
    boato: { quem: "Colega de treino", fala: "O ATP serve para a miosina puxar. Para soltar, não precisa de nada." },
    aposta: { q: "Sem um ATP novo, a cabeça da miosina...", ops: ["Fica presa na actina", "Solta sozinha", "Puxa mais forte"], certa: 0 },
    cena: { tit: "Uma volta do ciclo", painel: [["Cálcio na troponina", "sobe"], ["Sítios da actina", "ok", "livres"], ["Golpe de força", "ok"], ["ATP novo", "ok", "solta a miosina"]] },
    inv: { tipo: "cadeia", elos: ["O cálcio se liga à troponina", "A tropomiosina sai de cima dos sítios da actina", "A cabeça da miosina se prende à actina", "A cabeça dobra e puxa a actina: é o golpe de força", "Um novo ATP se liga e a miosina solta a actina"],
      falsos: ["A actina encolhe e puxa a linha Z", "O ATP se liga à troponina"], pqf: ["A actina desliza, não encolhe.", "Quem se liga à troponina é o cálcio."], lab: "Comece por quem libera o sítio. Depois: prender, puxar, soltar." },
    selo: { ops: ["A miosina só solta a actina quando um novo ATP se liga", "O músculo esquelético é estriado e voluntário", "A unidade motora é um neurônio e as fibras dele"], certa: 0 },
    laudo: "O cálcio libera o sítio, a miosina prende, dobra e puxa. Para soltar e armar de novo, precisa de um ATP novo. O ATP entra duas vezes na história: para soltar e para armar a cabeça.",
    virada: { q: "Se o cálcio for recolhido no meio do ciclo, o que acontece?", ops: ["A tropomiosina volta a cobrir os sítios e o ciclo para", "A miosina continua puxando sem parar", "A actina se desfaz"], certa: 0, pq: "Sem cálcio na troponina, o sítio fica coberto.", pqs: { 1: "Sem sítio livre, a miosina não prende.", 2: "O filamento continua inteiro." } }
  },
  {
    id: "m404", nv: 4, bloom: "avaliar", tit: "Que músculo é esse?", onde: "Lâmina de microscópio",
    boato: { quem: "Colega de turma", fala: "Músculo é tudo igual: muda só o lugar onde fica." },
    dado: "Na lâmina, células em fuso, com um núcleo cada. Vieram da parede do intestino e contraem devagar, sem a pessoa mandar.",
    aposta: { q: "Que tipo de músculo está na lâmina?" },
    cena: { tit: "Três músculos", painel: [["Esquelético", "ok", "estrias, voluntário"], ["Cardíaco", "ok", "estrias, involuntário"], ["Liso", "ok", "sem estrias, involuntário"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Esquelético: estriado, voluntário, vários núcleos", "Cardíaco: estriado, involuntário, discos intercalares", "Liso: sem estrias, involuntário, um núcleo"], culpado: 2,
      pistas: ["Ao microscópio não aparecem estrias", "A contração acontece sem comando da vontade", "A lâmina foi corada de rosa e roxo"], ruido: 2, alibi: { 0: 1, 1: 0 },
      porque: { 0: "O esquelético só contrai quando o nervo motor manda, por vontade ou reflexo.", 1: "O cardíaco é involuntário, mas tem estrias." }, lab: "Estrias e vontade: uma pista derruba cada suspeito." },
    laudo: "Sem estrias, um núcleo por célula e contração involuntária: é músculo liso. Ele está na parede do intestino, dos vasos e dos brônquios. Os três tipos usam actina e miosina, mas com arranjo e comando diferentes.",
    virada: { q: "O músculo que arrepia o pelo no frio é do mesmo tipo. Você consegue arrepiar de propósito?", ops: ["Não: ele é involuntário", "Sim, com treino de força", "Sim, se respirar fundo"], certa: 0, pq: "O liso responde ao sistema nervoso autônomo.", pqs: { 1: "Treino de força age no esquelético.", 2: "Respirar fundo não comanda esse músculo." } }
  },
  {
    id: "m504", nv: 5, bloom: "avaliar", tit: "O pó da largada", onde: "Da pista à fibra", sentido: "inv",
    boato: { quem: "Colega de treino", fala: "Esse pó é para a resistência: melhora até a corrida longa." },
    dado: "Em poucas semanas, ele ganhou quase dois quilos e aguenta um ou dois tiros curtos a mais antes de perder velocidade. Na corrida longa, nada mudou.",
    dado_lic: "Um aluno do ensino médio começou a tomar um pó por conta própria. Em poucas semanas ganhou quase dois quilos e aguenta um ou dois piques a mais no futsal. Na corrida longa da aula, nada mudou.",
    aposta: { q: "Que suplemento explica tiro curto melhor e peso maior?", ops: ["Cafeína", "Creatina", "Vitamina C"], certa: 1 },
    cena: { tit: "Com o suplemento", painel: [["Fosfocreatina no músculo", "sobe"], ["ATP refeito em segundos", "sobe"], ["Água na fibra", "sobe"], ["Corrida longa", "igual"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Fibra", "Fibra", "Alvo"], elos: ["Mais tiros curtos antes de cansar", "O peso subiu quase dois quilos", "O ATP é refeito mais depressa nos primeiros segundos", "Há mais fosfocreatina guardada, e ela puxa água para a fibra", "A creatina do suplemento aumentou a reserva do músculo"],
      falsos: ["A fibra passou a usar mais oxigênio", "O músculo ganhou fibras novas"], pqf: ["Na corrida longa nada mudou: não foi a via do oxigênio.", "O peso veio de água na fibra, não de fibras novas."], lab: "O ganho apareceu só em esforço de poucos segundos. Que reserva manda nesse tempo?" },
    selo: { ops: ["A fosfocreatina refaz o ATP nos primeiros segundos de esforço", "As fibras do tipo I resistem mais à fadiga", "O retículo sarcoplasmático guarda o cálcio da fibra"], certa: 0 },
    laudo: "A creatina aumenta a reserva de fosfocreatina. Ela refaz ATP muito depressa, mas só por alguns segundos: por isso ajuda no tiro curto e não na corrida longa. O peso sobe porque a creatina puxa água para dentro da fibra. Suplemento, só com orientação.",
    virada: { q: "Por que esse suplemento não muda uma corrida de dez quilômetros?", ops: ["Nela, o ATP vem quase todo da via que usa oxigênio", "Porque a creatina acaba no primeiro minuto de vida", "Porque o músculo da perna não guarda creatina"], certa: 0, pq: "A fosfocreatina dura segundos. Esforço longo depende do oxigênio.", pqs: { 1: "A reserva se refaz no descanso.", 2: "Todo músculo esquelético guarda creatina." } }
  },
  {
    id: "m105", nv: 1, bloom: "entender", tit: "Dedo fino, coxa forte", onde: "Unidade motora",
    boato: { quem: "Colega de turma", fala: "Todo neurônio motor comanda o mesmo tanto de fibras, em qualquer músculo." },
    aposta: { q: "Nos músculos que movem o olho, cada neurônio motor comanda...", ops: ["Milhares de fibras, como nos músculos grandes da coxa", "Poucas fibras", "Uma fibra só, sempre"], certa: 1 },
    cena: { tit: "Duas unidades motoras", painel: [["Músculo do olho", "ok", "poucas fibras por neurônio"], ["Músculo da coxa", "ok", "muitas fibras por neurônio"], ["Precisão", "ok", "maior com poucas"]] },
    inv: { tipo: "pares", regra: "Unidade motora é um neurônio motor e as fibras que ele comanda. Com poucas fibras por neurônio, o ajuste é fino; com muitas, cada disparo dá muita força.",
      pistas: ["O olho ajusta a mira em passos mínimos, e a coxa não consegue isso", "A coxa tem muito mais massa muscular do que o olho inteiro", "Os dois músculos são estriados e voluntários"], certa: 0,
      alibis: { 1: "A massa não diz quantas fibras cada neurônio comanda.", 2: "Ser estriado e voluntário vale para os dois." }, lab: "A regra liga número de fibras a precisão. Qual pista fala de precisão?" },
    laudo: "Cada neurônio motor comanda um grupo de fibras. Onde o grupo é pequeno, o sistema nervoso dosa a força em passos mínimos: é o caso dos olhos e dos dedos. Onde o grupo é grande, cada disparo gera muita força, com menos ajuste.",
    virada: { q: "Para aumentar a força de um músculo, o sistema nervoso...", ops: ["Chama mais unidades motoras e aumenta os disparos", "Faz cada potencial de ação ficar maior do que o anterior", "Troca o tipo de fibra na hora"], certa: 0, pq: "É recrutamento e frequência: o potencial de ação é tudo ou nada.", pqs: { 1: "O potencial de ação tem sempre o mesmo tamanho.", 2: "O tipo de fibra não muda em segundos." } }
  },
  {
    id: "m205", nv: 2, bloom: "aplicar", tit: "A enzima que desliga", onde: "Placa motora",
    boato: { quem: "Colega de turma", fala: "Quem desliga a contração é o nervo, quando para de mandar. Na placa não acontece mais nada." },
    aposta: { q: "Se a enzima que quebra a acetilcolina for inibida, a acetilcolina na fenda...", ops: ["Fica mais tempo e age mais", "Some mais depressa", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Enzima ativa", painel: [["Acetilcolina na fenda", "cai", "é quebrada"], ["Receptor da fibra", "igual"], ["Sinal", "ok", "acaba logo"]] },
    cena: { tit: "Enzima inibida", painel: [["Acetilcolina na fenda", "sobe", "fica mais tempo"], ["Receptor da fibra", "sobe", "mais ativado"], ["Sinal", "sobe", "dura mais"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Inibir a acetilcolinesterase e ver quanto tempo o sinal dura na placa", "Cortar o nervo e medir o tamanho do músculo depois de alguns meses", "Medir o cálcio guardado no osso"], certa: 0, pqs: { 1: "Cortar o nervo não testa o que acontece na fenda.", 2: "O cálcio do osso não participa da placa motora." } },
      mudanca: "Inibir a acetilcolinesterase", resultado: "Sem a enzima, a acetilcolina fica mais tempo na fenda e ativa mais os receptores. O sinal na placa dura mais.",
      leituras: [["Acetilcolina na fenda", "sobe"], ["Ativação dos receptores", "sobe"], ["Duração do sinal", "sobe"]], lab: "Para o sinal acabar, a acetilcolina precisa sair da fenda. Quem tira?" },
    selo: { ops: ["A acetilcolinesterase quebra a acetilcolina e o sinal acaba", "O túbulo T leva o sinal ao meio da fibra", "O retículo sarcoplasmático guarda o cálcio"], certa: 0 },
    laudo: "O sinal na placa motora acaba porque a acetilcolinesterase quebra a acetilcolina. Inibindo a enzima, a acetilcolina fica mais disponível. É assim que a piridostigmina alivia a fraqueza na miastenia grave, em que há menos receptores funcionando.",
    virada: { q: "Na miastenia grave há poucos receptores funcionando. Por que inibir a enzima ajuda?", ops: ["Mais acetilcolina na fenda aproveita melhor os receptores que restam", "Porque o remédio fabrica receptores novos em poucos minutos", "Porque o músculo cresce"], certa: 0, pq: "Com mais acetilcolina por mais tempo, os receptores que restam são mais ativados.", pqs: { 1: "O remédio não cria receptores.", 2: "O efeito é na fenda, não no tamanho do músculo." } }
  },
  {
    id: "m305", nv: 3, bloom: "analisar", tit: "Como o músculo solta", onde: "Da placa ao sarcômero",
    boato: { quem: "Colega de treino", fala: "O nervo parou de mandar, o músculo solta na mesma hora, sem fazer nada." },
    aposta: { q: "O que precisa acontecer com o cálcio para o músculo relaxar?", ops: ["Sair da fibra pela urina, a cada contração feita", "Voltar para o retículo", "Ficar onde está"], certa: 1 },
    cena: { tit: "Desligando a contração", painel: [["Acetilcolina na fenda", "cai", "é quebrada"], ["Potencial de ação da fibra", "cai", "acaba"], ["Cálcio no citosol", "cai", "volta ao retículo"], ["Sítios da actina", "ok", "cobertos de novo"]] },
    inv: { tipo: "cadeia", elos: ["O nervo para de liberar acetilcolina", "A acetilcolinesterase quebra a acetilcolina que sobrou", "A fibra para de gerar potenciais de ação", "A bomba do retículo recolhe o cálcio, gastando ATP", "A tropomiosina volta a cobrir os sítios e o músculo relaxa"],
      falsos: ["A miosina se desfaz e é refeita depois", "O cálcio é destruído dentro da fibra"], pqf: ["Os filamentos continuam inteiros.", "O cálcio é guardado de novo, não destruído."], lab: "Desligue na mesma ordem em que ligou: fenda, membrana, cálcio, sítio." },
    selo: { ops: ["Relaxar exige recolher o cálcio para o retículo", "A banda A corresponde ao filamento grosso", "A fibra do tipo I resiste mais à fadiga"], certa: 0 },
    laudo: "Relaxar é um processo ativo. A acetilcolina é quebrada, a fibra deixa de disparar, a bomba recolhe o cálcio com gasto de ATP e a tropomiosina volta a cobrir os sítios da actina. Só então as pontes cruzadas param.",
    virada: { q: "Qual dessas etapas gasta ATP?", ops: ["Recolher o cálcio para o retículo", "A acetilcolinesterase quebrar a acetilcolina na fenda", "A tropomiosina cobrir os sítios"], certa: 0, pq: "A bomba de cálcio do retículo é transporte ativo.", pqs: { 1: "A enzima age sem gastar ATP.", 2: "A tropomiosina volta quando o cálcio sai da troponina." } }
  },
  {
    id: "m405", nv: 4, bloom: "avaliar", tit: "Quem aguenta o dia inteiro?", onde: "Tipos de fibra",
    boato: { quem: "Colega de academia", fala: "Fibra é fibra. O que muda de um músculo para outro é só o tamanho." },
    dado: "Uma fibra vermelha, com muita mioglobina e muita mitocôndria. Contrai devagar e quase não cansa. É maioria nos músculos que seguram a postura o dia todo.",
    aposta: { q: "Que tipo de fibra é essa?" },
    cena: { tit: "Três tipos de fibra", painel: [["Tipo I", "ok", "lenta, resiste"], ["Tipo IIa", "ok", "rápida, cansa aos poucos"], ["Tipo IIx", "ok", "muito rápida, cansa logo"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Tipo I: lenta, oxidativa, resiste à fadiga", "Tipo IIa: rápida, cansa aos poucos", "Tipo IIx: muito rápida, cansa logo"], culpado: 0,
      pistas: ["A fibra contrai devagar", "A fibra quase não cansa, mesmo depois de horas", "A fibra foi retirada de um músculo da perna"], ruido: 2, alibi: { 1: 0, 2: 1 },
      porque: { 1: "A IIa é rápida.", 2: "A IIx cansa logo." }, lab: "Velocidade e resistência: uma pista para cada suspeito." },
    laudo: "É a fibra do tipo I: lenta, com muita mioglobina e mitocôndria, feita para trabalhar por muito tempo. As do tipo II são mais rápidas e mais fortes, mas cansam antes. Cada músculo mistura os tipos conforme a tarefa.",
    virada: { q: "Num tiro de cem metros, que fibras fazem a maior parte da força?", ops: ["As do tipo II", "As do tipo I, sozinhas, do começo ao fim da corrida", "Nenhuma: é o tendão"], certa: 0, pq: "Esforço máximo e curto pede fibras rápidas.", pqs: { 1: "As lentas ajudam, mas não dão a potência do tiro.", 2: "O tendão transmite a força; não a produz." } }
  },
  {
    id: "m505", nv: 5, bloom: "avaliar", tit: "Forte por fora, cobrança por dentro", onde: "Da academia à fibra", sentido: "inv",
    boato: { quem: "Colega de academia", fala: "Ganhou muito músculo em pouco tempo? Então achou o treino certo. Não tem efeito ruim." },
    dado: "Em poucos meses, ele ganhou muita massa e muita força. Junto vieram acne, mudança de humor e exames com alteração no fígado. O corpo dele passou a produzir menos do próprio hormônio.",
    dado_lic: "Um aluno do ensino médio ganhou muita massa e muita força em poucos meses. Junto vieram acne e mudança de humor, e ele parou de crescer em altura antes dos colegas.",
    aposta: { q: "O que explica o ganho rápido junto com esses efeitos?", ops: ["Creatina, tomada todos os dias depois do treino", "Esteroide anabolizante", "Treino de força bem orientado"], certa: 1 },
    cena: { tit: "Com o anabolizante", painel: [["Síntese de proteína na fibra", "sobe"], ["Espessura da fibra", "sobe"], ["Produção do próprio hormônio", "cai"], ["Efeitos no resto do corpo", "sobe", "acne, fígado, coração"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Músculo", "Fibra", "Alvo"], elos: ["Massa e força sobem muito depressa", "Aparecem acne, mudança de humor e alteração no fígado", "As fibras ficam mais grossas", "A fibra fabrica mais proteína contrátil", "O esteroide anabolizante age como hormônio sexual em excesso"],
      falsos: ["O músculo ganhou fibras de outro tipo", "O efeito ficou só no músculo treinado"], pqf: ["O que muda é a espessura da fibra.", "Hormônio circula: age no corpo todo."], lab: "O ganho veio com efeitos longe do músculo. O que chega ao corpo inteiro pelo sangue?" },
    selo: { ops: ["O anabolizante engrossa a fibra e cobra do resto do corpo", "A fibra do tipo IIx cansa mais depressa que a do tipo I", "O sarcômero é a unidade que encurta"], certa: 0 },
    laudo: "O esteroide anabolizante é hormônio sexual em excesso. Ele aumenta a síntese de proteína e engrossa a fibra, mas age no corpo todo: acne, mudança de humor, lesão no fígado, problema no coração e queda na produção do próprio hormônio. Em quem ainda cresce, a altura final pode ficar menor. Sem indicação médica, o risco não compensa.",
    virada: { q: "Por que a produção do próprio hormônio cai?", ops: ["Com hormônio sobrando, o corpo freia a própria produção", "Porque o músculo gasta todo o hormônio que o corpo fabrica", "Porque o fígado para de funcionar"], certa: 0, pq: "É retroalimentação negativa.", pqs: { 1: "O músculo não consome o hormônio assim.", 2: "O fígado sofre, mas não é ele que fabrica o hormônio." } }
  }
];
