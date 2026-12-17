/* Mosaico Loop · Investigação no próprio museu. Observação, comparação e interpretação
   são estados distintos. O identificador da peça e o número do ponto são estáveis entre voltas. */
window.Otto = (() => {
'use strict';
  const full = document.getElementById('cheia'), root = document.documentElement;
  function updateScreen() {
    const on = !!(document.fullscreenElement || document.webkitFullscreenElement || root.classList.contains('imersivo'));
    full.setAttribute('aria-pressed', String(on));
    full.setAttribute('aria-label', full.title = on ? 'Sair da tela cheia' : 'Tela cheia');
  }
  function fallback() {
    root.classList.toggle('imersivo');
    updateScreen();
  }
  full.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement)
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else if (root.classList.contains('imersivo') || !(root.requestFullscreen || root.webkitRequestFullscreen)) fallback();
      else await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    } catch { fallback(); }
    updateScreen();
  });
  ['fullscreenchange','webkitfullscreenchange'].forEach(n => document.addEventListener(n, updateScreen));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('imersivo')) fallback();
  });


const pos = {
  "GAL_B": [
    "-0.22007m 1.41517m 0.15251m",
    "0.47982m 1.06106m 0.58731m",
    "-0.23968m 0.74059m 0.33914m"
  ],
  "N18": [
    "-0.36277m 1.56951m 0.30334m",
    "1.08744m 1.03494m 0.28806m",
    "0.67481m 1.61984m -0.71398m"
  ],
  "S01_B": [
    "-1.04670m 0.78749m 0.21448m",
    "-0.76499m 0.42430m 1.19519m",
    "0.93618m 1.91225m -0.80607m"
  ],
  "P01_B": [
    "0.37379m 0.87000m 0.03395m",
    "-0.47684m 0.82965m 0.08881m",
    "1.11005m 0.74645m 0.35997m"
  ],
  "REL_B": [
    "-1.38478m 2.83047m -0.57594m",
    "-0.01381m 0.86809m 0.06236m",
    "1.37646m 1.77518m -0.57277m"
  ],
  "D10": [
    "-0.33931m 0.84837m -0.38390m",
    "0.14768m 0.14574m 0.24115m",
    "-0.68585m 1.76527m -0.28073m"
  ],
  "N17": [
    "-0.55754m 1.23321m 0.02852m",
    "-0.04825m 1.13046m -0.00784m",
    "0.43355m 1.15828m -0.18894m"
  ],
  "T01": [
    "-0.75056m 0.24550m 0.19790m",
    "-0.00846m 0.23149m 0.29773m",
    "0.63836m 0.46775m 0.20473m"
  ],
  "I01": [
    "0.00330m 0.92969m 0.35250m",
    "-0.01020m 0.62493m 0.35250m",
    "0.01389m 0.33553m 0.36038m"
  ],
  "L06": [
    "-0.37020m 0.04399m -0.73076m",
    "0.21584m -0.17499m -0.18611m",
    "0.70468m -0.31300m -0.60944m"
  ],
  "DESC_B": [
    "-0.71057m 1.83523m -0.75054m",
    "0.23872m 1.25835m -1.18535m",
    "0.19799m 0.15961m 0.46849m"
  ],
  "L08": [
    "-0.45969m 0.63061m 0.12331m",
    "0.06234m 1.20292m 0.18587m",
    "0.63455m 1.09503m 0.38557m"
  ],
  "E02_B": [
    "-1.49791m 2.01083m -1.30350m",
    "-0.99575m 0.75108m 0.73700m",
    "0.99490m 0.98950m -1.04548m"
  ],
  "M03": [
    "-0.57934m 0.53406m -0.33361m",
    "0.37051m 0.36147m -0.03790m",
    "-0.23898m -0.23974m 0.35148m"
  ],
  "Q01": [
    "-0.29501m 1.75227m -0.29252m",
    "-0.37192m 0.96493m -0.10284m",
    "0.31901m 1.10048m -0.08750m"
  ]
};
const nomes = {
  "GAL_B": ["máscara","foto da vitrine","base"],
  "N18": ["câmera","álbum","foto no varal"],
  "S01_B": ["gravação do posto","bilhete no cofre","monitor da passagem"],
  "P01_B": ["telefone","registro da mesa","roleta"],
  "REL_B": ["relógio elétrico","pêndulo","tabela do mecanismo"],
  "D10": ["câmera da estante","tinta no chão","etiqueta da caixa"],
  "N17": ["entrada de som","fita de Otto","microfone de teste"],
  "T01": ["mostrador lateral","núcleo da Câmara","segundo ponteiro"],
  "I01": ["gaveta superior","gaveta do meio","gaveta inferior"],
  "L06": ["mural de anotações","planta da bancada","arquivo à direita"],
  "DESC_B": ["mural de avisos","leitor da porta de serviço","pegadas no chão"],
  "L08": ["balde amarelo","frascos do carrinho","luvas amarelas"],
  "E02_B": ["painel de fusíveis","gerador","folha na bancada"],
  "M03": ["chaves penduradas","furadeira","gaveta da caixa de ferramentas"],
  "Q01": ["para-raios","quadro com cadeado","medidor redondo"]
};
const grupos = ['prova_falsa','trajeto','cracha'];
const titulos = ['A peça da Galeria','O caminho de volta','A mão no crachá'];
// origem, comparação, pergunta, interpretações (misturadas na tela), resultado, revisão
const pares = [
 ['GAL_B1','I011',0,'A máscara tem verniz até dentro dos sulcos. As bordas parecem recém-cortadas. A ficha de chegada está na primeira gaveta.',
 'Na foto de entrada, as bordas já estavam gastas. No verso, Ivone escreveu “não lixar nem preencher”. A silhueta é a mesma.',
 'Que detalhe um molde conserva sem conservar a idade?', ['A forma, com novas bordas vivas','O desgaste, sob o verniz','A data escrita na ficha'],
 'O molde reproduziu os traços. A pedra gasta não recuperaria as bordas com uma demão de verniz. Há uma cópia na base.',
 'Compare o contorno de fora. O que teria de voltar a existir na pedra?'],
 ['GAL_B3','DESC_B3',1,'A etiqueta azul da base aparece numa foto, presa à sola de um sapato social. Dois furos na diagonal deixam a tinta atravessar.',
 'Duas gotas de tinta marcam a sola de um sapato. O rastro antigo vai para fora pela porta de serviço. Nos degraus há pó claro, sem tinta.',
 'Onde procurar a mesma sola ao voltar?', ['Na soleira de serviço e depois no pó da escada','Na roleta de visitantes','Só na mancha ao lado da máscara'],
 'Às 4:00, a sola com a etiqueta perfurada pisa de fora para dentro. Dois segundos depois alcança a escada. A marca aparece no pó a caminho do Subsolo.',
 'Para distinguir saída de retorno, procure uma sequência em dois lugares.'],
 ['N183','L083',2,'Na foto do varal, Lenz segura a faixa do patrocínio. Não tem a ponta da luva direita. Há uma costura em X no polegar. O verso indica quem recolhe as luvas.',
 'O par voltou com o nome de Lenz no punho. A luva cortada traz a marca em relevo de um cartão BRAGA na palma. Há várias luvas amarelas no depósito.',
 'O que individualiza a mão da fotografia?', ['O remendo e o corte na mesma luva','A cor da borracha','O nome impresso no cartão'],
 'O X e a ponta cortada coincidem. O cartão de Braga deixou a marca na luva usada por Lenz.',
 'O cartão pode trocar de mãos. Compare a luva da foto com a devolvida.'],
 ['P01_B2','L061',0,'A recepcionista lembra do dia da limpeza. “O Aurélio pediu dois carregadores para descer a máscara. Na volta, a Ivone dispensou um.” Ela guardou os áudios do Ateliê.',
 'No mural, recado de Ivone. “A caixa era a mesma. Quando abri, ergui a peça sozinha. A pedra do Aurélio eu nem tiro da mesa.”',
 'Em que parte os dois relatos se confirmam?', ['A peça voltou mais leve na mesma caixa','O carregador faltou ao trabalho','Ivone decidiu mandar polir a pedra'],
 'Uma caixa idêntica esconde outro peso. A peça que voltou da limpeza é uma réplica leve.',
 'Uma pessoa ouviu o pedido. A outra abriu a caixa. Onde as duas histórias se encontram?'],
 ['S01_B3','DESC_B1',1,'O monitor exibe a última saída de um paletó pela porta de serviço. A guarita da frente ficou vazia. No mural, Dirceu anota o que vê enquanto limpa o corredor.',
 '“Vejo o vidro refletido na cafeteira, mesmo de costas.” Dirceu ensaia os passos até a escada. “Se eu virar, ele para.”',
 'Como confirmar a volta sem mudar o caminho dele?', ['Pedir a Dirceu que observe o reflexo e a escada','Esperar na roleta principal','Trancar a porta de serviço'],
 'Dirceu dita os horários. “4:00. O vidro abriu para dentro. Paletó. Passou por mim. Agora sumiu pela escada do Subsolo.”',
 'A frente ficou vazia. Dirceu já tem dois pontos do trajeto à vista.'],
 ['S01_B2','L081',2,'Braga lê o bilhete anônimo. “Peguei emprestado. Devolvo amanhã.” Ele reconhece papel de hotel. Dirceu guardou a outra metade junto do balde.',
 'O rasgo encaixa na ordem de serviço. Na margem está a continuação do mesmo traço de caneta. “...assim que eu sair. Lenz.”',
 'Qual detalhe liga a assinatura ao empréstimo?', ['O traço atravessa as duas metades do rasgo','O hotel recebe patrocinadores','A escala dá acesso ao Braga'],
 'A frase e o traço continuam na outra folha. O autor do recado é Lenz. Foi ele quem levou o crachá de Braga.',
 'Muita gente usa o mesmo bloco. Busque algo que só essas duas folhas compartilham.'],
 ['REL_B3','I012',0,'A tabela registra o tempo de descida da base sob carga. O número mudou no dia {dia}, entre a saída e a volta da limpeza. A Conservação guarda o gráfico.',
 'A mesma mola descia em 2 s com a peça e em 6 s com a réplica de ensaio. Depois da limpeza passou a levar 6 s. O teste da mola vazia não mudou.',
 'Qual referência reproduz a leitura atual?', ['A réplica de ensaio','A peça antes da limpeza','Uma mola que passou a travar'],
 'Seis segundos, antes e depois de duas verificações da mola. Quem voltou da limpeza foi a cópia.',
 'Use a curva de controle antes de culpar o mecanismo.'],
 ['REL_B2','DESC_B2',1,'O pêndulo funciona sem eletricidade. A cada abertura de serviço, risca uma fita. Há um traço antes do zero. O leitor do corredor guarda a direção.',
 'A marca anterior diz SAÍDA. O leitor compartilha o relógio da escada, mas a câmera interna perde a hora quando falta luz.',
 'Que sequência identifica um retorno?', ['Uma entrada e a seguir uma descida na mesma referência de tempo','Duas saídas em relógios diferentes','Uma imagem escura e o alarme'],
 'O leitor gravou ENTRADA às 4:00. A escada registrou DESCIDA às 4:02. A porta não tornou a abrir.',
 'Compare direções e use registros que não perderam a hora.'],
 ['D103','M031',2,'A caixa de banners tem um lacre numerado 81 e um recibo de chave às 17h. A oficina entrega cada chave em uma argola numerada, sem repetir o número.',
 'Livro da oficina. “17h • 81 • Lenz”. Na foto da retirada, a argola 81 já trazia o cartão de acesso de Braga. A 18 era da Ivone.',
 'Qual par pertence ao mesmo empréstimo?', ['Lenz e a argola 81','Ivone e o lacre 81','Braga e a caixa 18'],
 'O lacre da caixa liga o recibo de Lenz à argola que carregava o cartão de Braga.',
 'A ordem dos dígitos diferencia as duas chaves.'],
 ['N171','L062',0,'Otto gravou duas batidas de montagem. Na primeira ouve-se um toque seco. Na segunda há um eco oco. O Ateliê tem o desenho do suporte.',
 'Na planta, uma anotação. “Trocar a sala muda o eco.” Logo abaixo há amostras da pedra e do molde de resina, ambas na bancada de Otto.',
 'Como isolar o som do material?', ['Repetir a batida no mesmo suporte, na mesma sala','Levar a pedra para o salão vazio','Aumentar o volume da segunda gravação'],
 'Nas mesmas condições, só o molde repete o som oco da peça exposta. Alguém substituiu a pedra.',
 'Mude uma única coisa entre as gravações.'],
 ['N173','Q013',1,'O microfone de teste ouve a campainha da porta e três notas da escada. A ordem muda com a direção. O medidor do Pátio aceita o sinal dos dois.',
 'Na folha de ensaio, quem sai toca três notas crescentes e depois a campainha. Quem entra ouve a campainha primeiro. A escada desce para a Câmara.',
 'Que gravação você quer separar?', ['Campainha e três notas descendentes','Três notas crescentes e campainha','O trovão mais forte'],
 'Às 4:00 a campainha soou, depois as notas desceram. O trajeto vai da porta de serviço ao Subsolo.',
 'Reproduza ao contrário o som de quem saiu.'],
 ['T012','M033',2,'O núcleo registra dois ruídos sobrepostos quando alguém usa o crachá. Um bipe e uma frase. A oficina guardou os testes de voz feitos na montagem.',
 'Amostra de Braga, pausada. “Porta liberada.” Lenz engole o fim das palavras e repete “rapidinho”. Na gravação da porta com cartão BRAGA, a voz repete “rapidinho” ao atender “Lenz, agora não”.',
 'Quem se identifica junto ao leitor?', ['Lenz, usando o cartão de Braga','Braga, porque seu nome apareceu no leitor','Otto, que montou os microfones'],
 'O registro eletrônico dá o proprietário. A fala simultânea identifica Lenz com o crachá de Braga.',
 'O que o leitor consegue identificar sem ouvir a conversa?']
];
const desvios = {
 foto:[['GAL_B2','N182','N181'],'A rachadura mudou de lado',[
 'Na vitrine, o risco cruza a face direita. Na fotografia de catálogo está do lado esquerdo. O número 18 aparece a lápis no canto.',
 'A mesma marca branca aparece no álbum. “Outra peça?”, escreveu Otto. A ampliação veio do fotograma 18, ainda na câmera.',
 'O negativo 18 está solto. A borda numerada pode ficar virada para os dois lados.'],
 'Virar o negativo fez as rachaduras coincidirem. Ainda é preciso comparar o material ou o desgaste.'],
 voz:[['S01_B1','P01_B3','P01_B1'],'Braga abriu a porta para o invasor',[
 'No rádio do posto, a voz de Braga. “Eu mesmo abri para ele. Se perguntarem, fui eu.” A chamada veio da roleta.',
 'Quem estava na roleta confirma. “Ouvi o próprio Braga assumir. A ligação foi gravada no telefone da mesa.”',
 'Na central telefônica há uma pergunta antes da resposta de Braga.'],
 'A conversa tratava das flores da tarde. A admissão de Braga não explica o uso do cartão à noite.'],
 hora:[['REL_B1','D101','D102'],'A luz caiu e derrubou Otto',[
 'Na última linha da memória do relógio, {hora}. Alguém escreveu QUEDA sobre o vidro. Um cabo termina na câmera das Coleções.',
 'Exatamente às {hora}, estrondo, tela preta e um pote de tinta tombado no quadro seguinte. Uma segunda lente, rente ao chão, aponta para a tinta.',
 'Uma luz de bateria ainda pisca junto ao rodapé. O registro começa meio minuto antes do zero.'],
 'O estrondo era da persiana. A câmera auxiliar já mostra Otto no chão antes de o relógio zerar.'],
 fita:[['N172','T011','T013'],'A fita comanda o reinício',[
 'Etiqueta de montagem. “OTTO · LOOP · 05:00”. O áudio volta ao primeiro compasso junto com o museu. Na lateral da Câmara há outro contador.',
 'Os dois mostradores contam juntos, sem atrasar um segundo. Um botão permite interromper só a fita durante um ensaio.',
 'O segundo ponteiro tem relógio próprio. Dá para comparar os dois quando a música parar.'],
 'Mesmo com a fita atrasada o museu voltou no horário. A fita acompanha o ciclo. A causa está em outro lugar.']
};
const extras = {
 I013:['Dia {dia}. A máscara saiu para limpeza e voltou no mesmo dia. O seguro indeniza o patrocínio em caso de perda. Um cálculo de dívida ocupa o verso da apólice.',['troca','motivo']],
 L063:['Otto deixou um papel carbono. “Aos cinco minutos volta tudo, até o que eu tentei mudar. Se quiser me responder, precisa chegar um segundo depois.”',['engano']],
 L082:['O frasco vermelho é de tinta de montagem. Dirceu deixou um recado. “Vi um paletó empurrar o rapaz antes do trovão. Quando entrei, já estava no chão.”',['teo']],
 M032:['Na bancada, dois carimbos de hora. O comando recebido às 4:10 leva cinquenta segundos para armar. Um bilhete diz “apagar os últimos cinco minutos”. Sato riscou “apagar” e escreveu “repetir”.',['engano']],
 E02_B1:['A folha de controle explica as luzes da Câmara. Três piscando indicam ajuste. Amarelo na base indica peça incompatível. O fusível ausente interrompe o circuito.',[]],
 E02_B2:['O histórico do gerador registra o retorno da luz às {hora3}. A primeira queda foi três segundos antes. O registro da porta continua mesmo sem luz.',['raio']],
 E02_B3:['Uma anotação diz que os indicadores da Câmara repetem a leitura em todas as voltas. Há um painel de teste no Subsolo e um manual no Ateliê.',[]],
 Q011:['O para-raios tem uma marca nova. O registro indica uma descarga às {hora}, quando o museu perdeu energia.',['raio']],
 Q012:['Sato deixou um aviso no cadeado. “Se o defeito for de força, grave a chave aqui numa volta anterior. Na última, espere o raio junto à Câmara no Subsolo.”',[]]
};
const pistas = {};
for (const [peca,lista] of Object.entries(nomes)) lista.forEach((nome,i)=>pistas[peca+(i+1)]={peca,nome,n:i+1});
pares.forEach(([a,b,g,t,u],i)=>{
 Object.assign(pistas[a],{texto:t,par:i,outro:b,custo:1});
 Object.assign(pistas[b],{texto:u,par:i,outro:a,custo:0});
});
for (const [tipo,[ids,,textos]] of Object.entries(desvios)) ids.forEach((id,i)=>Object.assign(pistas[id],{tipo,texto:textos[i],custo:i===2?0:1}));
for (const [id,[texto,fatos]] of Object.entries(extras)) Object.assign(pistas[id],{texto,fatos,custo:0});
const ativo=()=>typeof state!=='undefined' && state?.caseRules===2;
const livro=()=>lcS().otto ||= {vistos:{},provas:{},revistas:{},previsoes:{},ordem:[]};
const agente=id=>Object.keys(LOOP_SALAS).find(k=>LOOP_SALAS[k][2]===pistas[id].peca);
const local=id=>lcNomeSala(agente(id))+' · '+pistas[id].nome;
const lido=id=>livro().vistos[id];
const ponto=id=>esc(lcTok(pistas[id].texto));
const prova=g=>ativo() && pares.some((p,i)=>grupos[p[2]]===g && !!livro().provas[i]);
const nprovas=()=>grupos.filter(lcTemGrupo).length;
const reconstruido=()=>ativo() && !!(livro().fechou || lcS().revelado?.ok);
const laudo=()=>ativo() && nprovas()>=2;
const resumoLaudo=()=>({
 A_calibrar:'Ponteiro firme no alto. Três janelas piscam. Luz verde na base e fusível presente.',
 B_potencia:'Ponteiro embaixo. Três janelas estáveis. Luz verde na base e fusível presente.',
 C_ancora:'Ponteiro descendo aos poucos. Janelas estáveis. A luz da peça fica amarela. Fusível presente.',
 D_fusivel:'O ponteiro treme atrás de uma etiqueta. Três janelas piscam. F2 retirado à mão. A luz da base continua verde.',
 E_dois:'Ponteiro embaixo. Três janelas piscam. Luz verde e fusível intacto.'
})[lcCausa()];
function fatos(){
 if(!ativo())return [];
 const l=livro(),lista=Object.keys(l.vistos).flatMap(k=>pistas[k]?.fatos||[]);
 if(prova('prova_falsa'))lista.push('copia');
 if(prova('trajeto'))lista.push('passagem');
 if(prova('cracha'))lista.push('cracha');
 if(l.fechou)lista.push('teo','engano');
 return [...new Set(lista)];
}
const bt=(txt,a,cls='')=>'<button type="button" class="ot-b '+cls+'" data-ot="'+a+'">'+txt+'</button>';
const rota=id=>bt(esc(local(id))+' ↗','ir/'+id,'ot-destino');
const vigente=()=>ativo() && state.phase==='playing' && lcSeg()<300;
const disponivel=()=>vigente()&&!andando();
let d,atual='',timer;
function relogio(){
 const e=d?.querySelector('#otTempo');
 if(e)e.textContent='V'+state.loop+' · '+(state.phase==='playing'?fmt((state.endAt-agoraJogo())/1000)+' restantes · '+cargasRestantes()+' energia':'pausa');
}
function tela(titulo,html,tag='MESA DA NOITE'){
 if(!d){
  d=document.createElement('dialog');d.id='otDialog';d.setAttribute('aria-labelledby','otTit');document.body.append(d);
  d.addEventListener('close',()=>{if(!d.open)clearInterval(timer);});
 }
 d.innerHTML='<header><div><small>'+tag+'</small><strong id="otTempo"></strong></div>'+bt('Fechar','fechar','ot-sutil')+'</header><div class="ot-corpo"><h2 id="otTit" tabindex="-1">'+titulo+'</h2>'+html+'<p role="status" id="otAviso"></p></div>';
 if(!d.open)d.showModal();
 d.scrollTop=0;d.querySelector('#otTit').focus({preventScroll:true});
 clearInterval(timer);relogio();timer=setInterval(relogio,500);
}
function avisar(t){
 const aviso=d?.open && d.querySelector('#otAviso');
 if(!aviso)return toast(t);
 aviso.textContent=t;aviso.scrollIntoView({block:'nearest'});
}
function guardar(){
 save();navegar();
 if(state.phase==='playing')renderClues();
 renderJournal();
}
function passar(){
 if(!ativo())return;
 const l=livro(),entre=state.phase==='between';
 for(const [i,v] of Object.entries(l.previsoes)){
  if(l.provas[i] || (v===state.loop && !entre && (!vigente() || lcSeg()<250)))continue;
  if(v<state.loop || entre || (vigente() && lcSeg()>=250)){
   l.provas[i]=v;save();navegar();
   if(!entre){
    if(d?.open && atual==='p'+i)comparar(+i);
    else if(d?.open && atual==='mesa')abrir();
    else toast('O registro das 4:10 chegou à Mesa da noite.');
   }
  }
 }
}
function misturar(v,k){
 // Ordens estáveis ao reler. A alternativa não pode ser inferida pela posição.
 const ordem=v.map((t,i)=>[t,i]);
 for(let i=ordem.length-1;i>0;i--){
  const j=Math.min(i,Math.floor(hashTxt(i+'|'+k+'|'+semente()+'|museu')*(i+1)));
  [ordem[i],ordem[j]]=[ordem[j],ordem[i]];
 }
 if(k==='ordem'){
  const corretas=ordem.filter(([,i])=>i<4);
  if(corretas.every(([,i],j)=>i===j)){
   const a=ordem.indexOf(corretas[0]),b=ordem.indexOf(corretas[2]);
   [ordem[a],ordem[b]]=[ordem[b],ordem[a]];
  }
 }
 return ordem;
}
function esperar(){
 return window.coop?'':bt('Avançar até 4:10','avancar','ot-sutil');
}
function comparar(i){
 const [a,b,g,,,pergunta,op,resultado]=pares[i],l=livro();
 atual='p'+i;
 let h='<div class="ot-pistas">'+[a,b].map(id=>'<article><small>'+esc(local(id))+'</small><p>'+ponto(id)+'</p></article>').join('')+'</div>';
 if(l.provas[i])h+='<div class="ot-achado"><small>PROVA · VOLTA '+l.provas[i]+'</small><p>'+esc(resultado)+'</p></div>';
 else if(l.previsoes[i])h+='<p>Registro preparado. Às 4:10, o resultado chega à mesa mesmo que você já tenha saído.</p>'+esperar();
 else if(!vigente())h+='<p>Faça o teste durante uma volta.</p>';
 else if(g===1 && lcSeg()>=240)h+='<p>A passagem das 4:00 já ocorreu. '+(state.loop<5?'Prepare o registro antes das 4:00 na próxima volta.':'Procure um relato de quem viu a passagem.')+'</p>';
 else h+='<h3>'+pergunta+'</h3>'+(g===1?'<p>Prepare o registro antes das 4:00. Ele acompanha o percurso até 4:10.</p>':'')+
 misturar(op,a).map(([t,j])=>bt(t,'escolha/'+i+'/'+j)).join('');
 tela(titulos[g],h+bt('Voltar à mesa','mesa','ot-sutil'),'CRUZAR PISTAS');
}
function pendente(tipo){return desvios[tipo][0].find(k=>!lido(k));}
// A hora é um dado útil mesmo se a explicação para a queda estiver errada.
// A leitura já paga só vale como medição depois do apagão, no relógio da sala.
function conferirHora(){
 if(!disponivel()||state.room!=='relogios'||!lido('REL_B1')||lcTemGrupo('hora_apagao'))return;
 const p=LC_PID.hora_1;
 if(lcSeg()>=lcT(p) && lcAtiva(p) && lcPodeVer(p) && lcDarPista(p.id,'Relógio elétrico'))guardar();
}
function investigar(id){
 const p=pistas[id],l=livro();
 if(!lido(id))return;
 atual=id;
 let h='<blockquote>'+ponto(id)+'</blockquote>';
 if(id==='REL_B1'){
  conferirHora();
  h+=lcTemGrupo('hora_apagao')?'<p class="ot-achado">A hora do apagão entrou no preparo da Máquina. A hora, sozinha, não explica o que aconteceu com Otto.</p>':'<p>Para usar a hora no conserto, confira o relógio nesta sala depois do apagão. Reler é livre.</p>';
 }
 if(p.tipo){
  const [ids,t,,motivo]=desvios[p.tipo],prox=pendente(p.tipo);
  if(l.revistas[p.tipo])h+='<section class="ot-achado"><small>HIPÓTESE DESCARTADA</small><p>'+motivo+'</p></section>';
  else {
   if(lido(ids[0]))h+='<p>Hipótese em aberto · '+t+'.</p>';
   if(prox)h+='<p>Há outro registro para conferir.</p>'+rota(prox);
   else if(state.room===agente(ids[2]) && disponivel())h+=bt('Pôr a hipótese à prova','teste/'+p.tipo,'ot-dourado');
   else h+='<p>Faça o teste no próprio instrumento.</p>'+rota(ids[2]);
  }
 }else if(p.outro){
  if(lido(p.outro))h+=bt('Cruzar com '+esc(pistas[p.outro].nome),'par/'+p.par,'ot-dourado');
  else h+='<p>Onde conferir</p>'+rota(p.outro);
 }
 tela(esc(p.nome[0].toUpperCase()+p.nome.slice(1)),h+bt('Mesa da noite','mesa','ot-sutil'),esc(lcNomeSala(agente(id)))+' · V'+lido(id));
}
function recolher(id){
 if(!disponivel())return avisar(andando()?'Espere chegar à sala.':'A volta terminou.');
 const p=pistas[id];
 if(!p||agente(id)!==state.room)return;
 if(!lido(id)){
  if(!lcGastar(id==='REL_B1'&&lcTem('hora_1')?0:p.custo))return;
  livro().vistos[id]=state.loop;
  guardar();
 }
 investigar(id);
}
function caminhos(){
 const l=livro(),items=[];
 for(const id of Object.keys(l.vistos).reverse()){
  const p=pistas[id]; if(!p)continue;
  if(p.tipo){
   const [ids,t]=desvios[p.tipo];
   if(l.revistas[p.tipo]||ids.filter(lido).at(-1)!==id)continue;
   const prox=pendente(p.tipo);
   items.push('<article><b>'+(lido(ids[0])?t:esc(p.nome))+'</b><p>'+ponto(id)+'</p>'+rota(prox||ids[2])+'</article>');
  }else if(p.outro && !l.provas[p.par]){
   const [a,b,g]=pares[p.par];
   if(lido(p.outro)&&id===b)continue;
   const txt=l.previsoes[p.par]?'Aguardando o registro das 4:10':lido(p.outro)?'Comparar registros':esc(p.nome);
   items.push('<article><small>'+titulos[g]+'</small><p>'+ponto(id)+'</p>'+(lido(p.outro)?bt(txt,'par/'+p.par):rota(p.outro))+'</article>');
  }
 }
 return items.join('');
}
const radio=()=>'<details class="ot-radio"><summary>Rádio de montagem · arquivo de Otto</summary>'+cracha()+'<p>“Otto, responde.”</p><p>Uma segunda voz pergunta por que a luz acendeu de novo. O chamado se repete, palavra por palavra.</p></details>';
function abrir(modo='mesa'){
 if(!ativo())return;
 if(modo==='recon')return montarNoite();
 atual='mesa';
 const l=livro(),trilhas=caminhos(),n=nprovas();
 let h='<div class="ot-metas">'+grupos.map((g,i)=>'<span class="'+(lcTemGrupo(g)?'ot-ok':'')+'">'+(lcTemGrupo(g)?'✓ ':'○ ')+titulos[i]+'</span>').join('')+'</div>';
 h+=bt(reconstruido()?'Rever a noite reconstruída':'Reconstruir a noite · '+n+' de 3','recon',n===3?'ot-dourado':'');
 if(laudo())h+='<div class="ot-achado"><small>LAUDO DA CÂMARA</small><p>'+esc(resumoLaudo())+'</p>'+bt(lcS().diag?'Ver como consertar':'Levar o laudo à Máquina','maquina','ot-sutil')+'</div>';
 else h+='<p>Com duas provas distintas, Sato libera o laudo da Câmara. Também é possível investigar o defeito direto na Máquina.</p>';
 if(trilhas)h+='<h3>Fios em aberto</h3><div class="ot-pistas">'+trilhas+'</div>';
 if(!trilhas && n<3)h+='<p>Que coisa está fora do lugar? Procure os três pontos em cada peça. A Galeria, a Central, os Relógios e os Sons guardam relatos diferentes.</p>';
 for(const [i,v] of Object.entries(l.provas))h+='<details class="ot-reg"><summary>✓ '+titulos[pares[i][2]]+' · V'+v+'</summary><p>'+pares[i][7]+'</p>'+bt('Rever comparação','par/'+i)+'</details>';
 for(const [tipo,v] of Object.entries(l.revistas))h+='<details class="ot-reg"><summary>Descartada · '+desvios[tipo][1]+'</summary><p>'+desvios[tipo][3]+'</p></details>';
 h+=radio()+'<details class="ot-reg"><summary>Registros das peças · '+Object.keys(l.vistos).length+'</summary>'+Object.keys(l.vistos).reverse().map(id=>bt('V'+lido(id)+' · '+esc(local(id)),'ver/'+id)).join('')+'</details>';
 tela('Mesa da noite',h);
}
const cartas=[
 'Otto confronta o homem do paletó e é empurrado.',
 'O homem entra outra vez com o cartão da segurança.',
 'No Subsolo, ele dá o comando de recuo.',
 'A Câmara termina de armar e repete os últimos cinco minutos.',
 'A queda de energia derruba Otto.',
 'O comando devolve o museu ao momento anterior ao empurrão.'
];
function montarNoite(){
 atual='recon';
 if(state.loop===5 && ['between','final','result'].includes(state.phase)&&!reconstruido()){
  return tela('A quinta volta terminou','<p>O tempo para apresentar uma reconstrução acabou. Os registros e as hipóteses continuam disponíveis para consulta.</p>'+bt('Rever registros','mesa'));
 }
 const l=livro(),ok=reconstruido();
 if(nprovas()<3&&!ok)return tela('O que falta explicar?',grupos.map((g,i)=>'<p>'+(lcTemGrupo(g)?'✓ ':'○ ')+titulos[i]+'</p>').join('')+'<p>Traga três provas. Vale cruzar indícios das peças com os do caderno.</p>'+bt('Procurar conexões','mesa'));
 let h='<p>Ajuste a sequência de quatro acontecimentos. Há dois relatos incompatíveis com o registro.</p>'+
 '<div class="ot-pistas"><article><small>MICROFONE · −0:30</small><p>“Ele empurrou o Otto! Já saiu pela porta. Preciso de ajuda nas Coleções.”</p></article><article><small>PORTA E CÂMARA</small><p>Leitor externo às 4:00. Comando às 4:10. O mecanismo leva 50 segundos para armar e repete os últimos cinco minutos.</p></article></div>';
 if(ok){
  h='<p>'+cartas.slice(0,4).join(' ')+'</p><blockquote>Às 5:00 a Câmara alcança o zero. Otto já estava caído. Só existe socorro do outro lado das 5:00.</blockquote><p>'+(lcS().revelado?'Sua tentativa de revelação já foi registrada.':state.loop<5?'Na quinta volta, leve o nome à Recepção.':state.phase==='playing'||state.phase==='choose'?'Leve o nome à Recepção antes do fim da volta.':'A quinta volta terminou.')+'</p>'+(!lcS().revelado&&['playing','choose'].includes(state.phase)?bt('Máquina · Revelar','revelar','ot-dourado'):'');
 }else{
  h+='<ol class="ot-ordem">'+l.ordem.map(i=>'<li>'+cartas[i]+'</li>').join('')+'</ol>';
  if(l.ordem.length<4)h+=misturar(cartas,'ordem').filter(([,i])=>!l.ordem.includes(i)).map(([t,i])=>bt(t,'carta/'+i)).join('');
  else h+=bt('Confrontar com os registros','conferir','ot-dourado');
  if(l.ordem.length)h+=bt('Desfazer última','desfazer','ot-sutil');
 }
 tela(ok?'O segundo que falta':'O que aconteceu com Otto?',h+bt('Mesa da noite','mesa','ot-sutil'),'RECONSTRUÇÃO');
}
function conferir(){
 const l=livro();
 if(l.ordem.join()!=='0,1,2,3'){
  const erro=l.ordem.includes(4)?'Confronte a queda com a gravação anterior ao zero.':l.ordem.includes(5)?'Conte cinco minutos para trás a partir do disparo. Você alcança o empurrão?':'Compare a ordem da porta, do comando e do disparo com os relógios.';
  return avisar(erro);
 }
 l.fechou=true;guardar();montarNoite();
}
function cracha(){
 return '<button type="button" data-ot="virar" class="ot-id" aria-pressed="false" aria-label="Virar a foto do crachá de Otto"><span><i><small>ACERVO • 018</small><strong>OTTO</strong>Montagem · Frente</i><i aria-hidden="true"><small>IDENTIFICAÇÃO</small><strong>Otto Loop</strong>Equipe de montagem</i></span></button><small class="ot-virar">Toque para virar a foto do crachá</small>';
}
function preparar(){
 return '<div class="prep ot-prep"><div><p class="kicker">RÁDIO DA MONTAGEM · 0:00</p><h3>“Otto, responde.”</h3><p>Um trovão. Um alarme. Cinco minutos depois, a mesma voz chama Otto. Ninguém se lembra de ter ouvido o primeiro chamado. Você se lembra.</p></div><div>'+cracha()+'</div><div><p>Gire as peças e toque nos números. Aproxime para ver detalhes. Compare os registros na <b>Mesa</b> e descubra por que a <b>Máquina</b> travou.</p><p>Cinco voltas. '+cargasMax()+' de energia por volta. Mudar de sala leva 10 segundos. O relógio começa na primeira sala.</p><button type="button" class="btn primary" data-nt="prep">Começar a noite</button><a class="ot-tour" href="'+new URL('museu/torre/?loop=1',LC_BASE).href+'">Ver o museu em 3D</a></div></div>';
}
function navegarBarra(){
 if(!document.getElementById('lcBarra'))lcBotao();
 const barra=document.getElementById('lcBarra');
 if(!document.getElementById('otMesa'))barra.querySelector('#lcBtnMaq').insertAdjacentHTML('beforebegin','<button type="button" id="otMesa" data-ot="mesa"><span>Mesa <b></b></span></button>');
 barra.classList.add('ot-ativa');
 document.querySelector('#otMesa b').textContent=nprovas()+'/3';
}
function navegar(){
 if(!ativo())return;
 navegarBarra();
}
// O diagnóstico muda o que o investigador sabe procurar. A descoberta abre a
// inspeção no ambiente correto. A coleta continua passando por tempo, enigma e custo originais.
function alvo(p){
 if(!p||!lcS().diag||lcS().conserto===5||lcTem(p.id)||p.daAtividade||!lcAtiva(p))return false;
 return lcAlvos().some(id=>{
  const A=LC_AT[id];
  if(lcS().meio[id])return false;
  return [...A.entrada.grupos,...(A.solo?.no_proprio_caderno||[])].some(g=>!lcTemGrupo(g)&&LC.grupos_fonte[g].fontes.includes(p.id));
 });
}
function rastros(panel,clues){
 let local=panel.querySelector('.ot-rastros');
 const s=lcS(),itens=s.diag ? clues.filter(q=>alvo(LC_PID[q.lcp])) : [];
 if(!itens.length){local?.remove();return;}
 if(!local){
  local=document.createElement('section');local.className='ot-rastros';
  panel.querySelector('.ot-lista').after(local);
 }
 const sig=itens.map(q=>q.id+'-'+Number(lcSeg()>=q.time)).join();
 if(local.dataset.assinatura===sig)return;
 local.dataset.assinatura=sig;
 local.innerHTML='<small>PARA O CONSERTO · NESTA SALA</small>'+itens.map(q=>{
  const custo=custoPista(q),espera=lcSeg()<q.time;
  const label=espera?'aguarde '+lcMM(q.time):(q.lcp==='hora_1' && lido('REL_B1'))?'confirmar leitura':custo?custo+' de energia':'livre';
  return bt((q.lcp==='hora_1'?'Anotar a hora para o conserto':esc(q.name))+' · '+label,'examinar/'+q.lcp);
 }).join('');
}
function pistaMapa(pid){
 const p=LC_PID[pid];if(!p||!alvo(p))return;
 if(!['playing','choose'].includes(state.phase))return lcMsg('Guarde este local para a próxima volta.');
 if(andando())return lcMsg('Espere chegar antes de seguir para outra sala.');
 fecharJanelas(false);
 if(p.sala!==state.room)enterRoom(p.sala);
 else if(vigente())renderClues();
 document.querySelector('.ot-rastros')?.scrollIntoView({block:'center'});
}
function montar(panel,room,clues){

 if(!ativo())return;
 const mv=panel.querySelector('model-viewer'),k=room.peca;
 if(!mv||!pos[k])return;
 const andandoAgora=!!andando();
 let aviso=panel.querySelector('.ot-caminho');
 if(andandoAgora){
  if(!aviso){aviso=document.createElement('div');aviso.className='ot-caminho';panel.prepend(aviso);}
  const faltam=Math.max(1,Math.ceil((state.andandoAte-agoraJogo())*300/(1000*state.duration)));
  aviso.textContent='A caminho · '+faltam+' s para examinar a sala';
 }else aviso?.remove();
 panel.classList.toggle('ot-andando',andandoAgora);
 if(!mv.dataset.otto){
  mv.dataset.otto=k;
  const botoes=[];
  pos[k].forEach((xyz,i)=>{
   const id=k+(i+1),p=pistas[id];
   const b=document.createElement('button');
   b.type='button';b.className='ot-pin';b.slot='hotspot-ot-'+i;b.dataset.position=xyz;b.dataset.ot='ponto/'+id;
   b.setAttribute('aria-label',p.nome+(p.custo?' · 1 de energia':' · livre'));b.textContent=p.n;
   b.addEventListener('pointerdown',e=>e.stopPropagation());
   mv.appendChild(b);
   botoes.push(bt('<strong>'+p.n+'</strong> '+esc(p.nome)+'<small></small>','ponto/'+id,'ot-local'));
  });
  mv.closest('.peca').insertAdjacentHTML('afterend','<div class="ot-lista">'+botoes.join('')+'</div><button type="button" class="ot-ocultar" data-ot="ocultar">Ocultar números</button>');
  const lista=panel.querySelector('.lista-pistas');
  if(lista)panel.querySelector('.ot-ocultar').after(lista);
  const dica=panel.querySelector('.dica');
  if(dica)dica.textContent='Arraste para girar. Toque nos números ou nos nomes. Aproxime para descobrir detalhes menores.';
 }
 rastros(panel,clues);
 const l=livro();
 for(let i=1;i<=3;i++){
  const id=k+i,p=pistas[id],v=!!l.vistos[id];
  panel.querySelectorAll('[data-ot="ponto/'+id+'"]').forEach(b=>{
   b.classList.toggle('ot-visto',v);
   const el=b.querySelector('small'),c=v?'Rever':p.custo&&!(id==='REL_B1'&&lcTem('hora_1'))?'1 energia':'Livre';
   if(el&&el.textContent!==c)el.textContent=c;
   const label=p.nome+' · '+c;if(b.getAttribute('aria-label')!==label)b.setAttribute('aria-label',label);
  });
 }
}
function caderno(){
 if(!ativo())return;
 navegar();
 const l=livro(),n=Object.keys(l.vistos).length;
 const j=document.getElementById('journalList');
 if(!j)return;
 j.insertAdjacentHTML('afterbegin',bt('Mesa da noite · '+n+' registros · '+nprovas()+'/3 provas','mesa'));
 if(n && !state.clues.length){
  document.getElementById('journalPreview').innerHTML=bt('Rever '+n+' registros das peças','mesa');
  for(const x of [...j.querySelectorAll('p.muted')])x.remove();
 }
 const total=state.clues.length+n;
 for(const id of ['lcBarN','countBadge']){const e=document.getElementById(id);if(e)e.textContent=total;}
}
function vozEntreVoltas(){
 const l=livro(),v=state.loop;
 if(v===1)return '“Otto, responde.” Até a tosse no fundo da transmissão voltou no mesmo segundo. Você abre o caderno. A letra ainda é sua.';
 if(v===2 && l.revistas.fita)return 'O som volta no primeiro compasso. Agora você sabe o que acontece com o museu quando a música para.';
 if(v===2 && l.revistas.hora)return 'Antes do estrondo, você já sabe onde Otto está. Desta vez, nem espera o trovão para correr.';
 if(v===2)return '“Já procuraram nas Coleções?” Você reconhece a voz de Sato. Desta vez, consegue terminar a frase antes dela.';
 if(v===3 && prova('cracha'))return 'Braga olha para o cinto vazio. Agora você sabe a quem perguntar pelo crachá.';
 if(v===3)return 'Sato chama outra vez. Você se pega olhando o relógio. A voz vai falhar na mesma sílaba. E falha.';
 if(reconstruido())return 'Falta uma volta. Você já sabe por que o chamado fica sem resposta. Ainda falta ouvir o que vem depois das 5:00.';
 return '“Se alguém está me ouvindo, por favor...” Você já ouviu esse pedido quatro vezes. Resta uma oportunidade.';
}
function intervalo(){
 passar();navegar();
 const l=livro(),s=lcS(),v=state.loop,n=nprovas();
 if(v<5)document.getElementById('betweenStory').textContent=vozEntreVoltas();
 else if(lcFinal()==='Ouro'){
  document.getElementById('betweenTitle').textContent='Ouro · 5:01';
  document.getElementById('betweenStory').textContent='A transmissão passa da última palavra. “Achei o Otto. Ele está respirando.”';
 }
 const caminho=Object.keys(l.vistos).reverse().find(id=>{
  const p=pistas[id];return p && ((p.outro && !l.provas[p.par])||(p.tipo&&!l.revistas[p.tipo]));
 });
 const novas=Object.values(l.vistos).filter(k=>k===v).length+state.clues.filter(p=>p.loop===v).length;
 document.getElementById('betweenCount').textContent=Object.keys(l.vistos).length+state.clues.length;
 document.getElementById('betweenProgress').textContent=novas===1?'Um registro novo nesta volta.':novas+' registros novos nesta volta.';
 let t=v===5?'Acabaram as voltas. Veja o que a sua investigação conseguiu mudar.':
 !s.diag?(laudo()?'O laudo de Sato chegou à Mesa. Escolha o defeito no Dossiê da Máquina.':'Investigue o defeito. Cruze duas provas distintas para receber o laudo ou compare o painel da Câmara com o manual do Ateliê.'):
 v===4?'Agora o conserto vale. Confira a ordem das ações em Máquina e termine a investigação na Recepção.':
 lcCausa()==='E_dois'&&!Object.keys(s.meio).length?'Há dois defeitos. Resolva um na terceira ou quarta volta e o outro na quinta.':'Confira o preparo em Máquina. Deixe o conserto definitivo para a quinta volta.';
 if(v<4 && s.diag && reconstruido() && !(lcCausa()==='E_dois' && !Object.keys(s.meio).length)){
  const f=window.lcFatos();
  if(!f.includes('motivo'))t+=' Ainda falta entender o que o patrocinador ganharia com o sumiço da peça. Há uma apólice na Conservação.';
  else if(!f.includes('entrada'))t+=' O livro da Recepção pode explicar como o dono do paletó entrou à tarde.';
  else if(!l.revistas.voz)t+=' Braga também disse ter aberto a porta. A gravação da Central confirma a mesma passagem?';
 }
 if(v<5 && !reconstruido()){
  if(n===3)t+=' Você já pode ordenar os fatos na Mesa.';
  else if(caminho){const p=pistas[caminho],id=p.tipo?pendente(p.tipo)||desvios[p.tipo][0][2]:p.outro;
   t+=lido(id)&&!p.tipo?' Há registros para comparar na Mesa.':' Ficou uma ponta em '+local(id)+'.';}
 }
 return '<p>'+esc(t)+'</p>'+(v<5?bt('Mesa da noite · '+n+'/3 provas','mesa'):'');
}
function epilogo(){
 const l=livro(),n=Object.keys(l.revistas).length;
 const texto=lcS().conserto===5?'5:01 · “Achei o Otto. Ele está respirando.”':'0:00 · “Otto, responde.”';
 return '<section class="result-card"><p class="kicker">RÁDIO DA MONTAGEM</p><h3>'+texto+'</h3><p>'+(lcS().conserto===5?'Pela primeira vez, alguém responde ao chamado.':'O chamado volta exatamente como você o ouviu da primeira vez.')+'</p><p>Provas reunidas · '+nprovas()+'/3. Pistas enganosas desmentidas · '+n+'.</p>'+Object.keys(l.revistas).map(k=>'<p>'+desvios[k][3]+'</p>').join('')+'</section>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ot]'); if(!b||!ativo())return;
 const [a,x,y]=b.dataset.ot.split('/'),l=livro();
 if(a==='virar'){
  const flip=b.classList.toggle('ot-verso');
  b.setAttribute('aria-pressed',String(flip));b.setAttribute('aria-label',flip?'Otto Loop, equipe de montagem. Virar foto':'Otto. Virar foto');
  b.querySelectorAll('i').forEach((s,i)=>s.setAttribute('aria-hidden',String(i!==Number(flip))));
  return;
 }
 if(a==='ocultar'){
  const mv=document.querySelector('#roomPanel model-viewer');if(mv)b.textContent=mv.classList.toggle('ot-sem')?'Exibir números':'Ocultar números';
  return;
 }
 if(a==='fechar')return d.close();
 if(a==='mesa')return abrir();
 if(a==='ponto')return recolher(x);
 if(a==='local')return pistaMapa(x);
 if(a==='examinar'){
  if(!disponivel())return toast('Espere chegar à sala.');
  const q=scenarioClues()[state.room]?.find(p=>p.lcp===x);
  if(!q||!alvo(LC_PID[x]))return;
  if(lcSeg()<q.time)return toast('Este registro aparece a partir de '+lcMM(q.time)+'.');
  if(x==='hora_1'&&lido('REL_B1')){conferirHora();return toast('Horário confirmado no caderno.');}
  marcarAchado(q,true);collect(q.id);return;
 }
 if(a==='ver')return investigar(x);
 if(a==='ir'){
  if(!['playing','choose'].includes(state.phase))return avisar('Guarde o local para a próxima volta.');
  if(andando())return avisar('Você ainda está a caminho.');
  const destino=agente(x);
  if(destino===state.room&&disponivel()){
   if(lido(x))return investigar(x);
   d.close();document.querySelector('.ot-lista [data-ot="ponto/'+x+'"]')?.focus();return;
  }
  if(state.phase==='choose' && !state.prep && !window.coop)return avisar('Comece a noite antes de escolher a sala.');
  fecharJanelas(false);enterRoom(destino);return;
 }
 if(a==='par')return comparar(+x);
 if(a==='escolha'){
  if(!disponivel())return avisar(andando()?'Espere a caminhada terminar.':'Faça o teste numa volta em andamento.');
  const r=pares[x];if(!r||!lido(r[0])||!lido(r[1])||l.provas[x]||l.previsoes[x])return;
  if(r[2]===1&&lcSeg()>=240)return comparar(+x);
  if(+y!==0){
   b.disabled=true;
   return avisar(r[8]);
  }
  if(r[2]===1)l.previsoes[x]=state.loop;
  else l.provas[x]=state.loop;
  guardar();return comparar(+x);
 }
 if(a==='teste'){
  if(!disponivel()||pendente(x)||state.room!==agente(desvios[x][0][2]))return;
  const volta=state.loop;d.close();
  return window.abrirContraprova(x,()=>{
   if(!vigente()||state.loop!==volta||livro()!==l)return;
   l.revistas[x]=volta;guardar();investigar(desvios[x][0]);
  });
 }
 if(a==='avancar'&&!window.coop&&disponivel()&&lcSeg()<250){
  if(!confirm('Deixar o tempo correr até 4:10? Sobrarão 50 segundos no relógio do museu.'))return;
  if(!vigente()||lcSeg()>=250)return;
  state.endAt=Date.now()+state.duration*1000*50/300;save();tick();return;
 }
 if(a==='recon')return montarNoite();
 if(a==='carta'&&!l.fechou&&l.ordem.length<4&&!l.ordem.includes(+x)){l.ordem.push(+x);save();return montarNoite();}
 if(a==='desfazer'){l.ordem.pop();save();return montarNoite();}
 if(a==='conferir'&&nprovas()===3)return conferir();
 if(a==='revelar'||a==='maquina'){
  fecharJanelas(false);lcAbrir(a==='revelar'?'revelar':lcS().diag?'atividades':'dossie');
 }
});
return {montar,preparar,navegar,abrir,prova,laudo,resumoLaudo,reconstruido,fatos,intervalo,passar,caderno,epilogo};
})();
