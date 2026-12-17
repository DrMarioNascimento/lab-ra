/* Mosaico Loop — instrumentos para confrontar hipóteses. Não alteram o relógio,
   o inventário ou as provas. Só quem chamou registra a refutação. */
(() => {
  'use strict';
  const estilos = `
  #mlContra {
    --cp-papel:#f5f0e1; --cp-ouro:#ffd491; --cp-fino:#afcacc; --cp-verde:#8aead7;
    --cp-borda:#37585e;
    width:min(540px,95vw); max-width:95vw;
    max-height:94vh; max-height:calc(98dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    padding:0; overflow:auto; overscroll-behavior:contain; border:1px solid #547075;
    border-radius:21px; box-shadow:0 22px 110px #000b;
    color:var(--cp-papel); background:linear-gradient(160deg,#173440,#0b1b25 73%);
    font:400 16px/1.38 system-ui,sans-serif; text-align:left;
  }
  #mlContra::backdrop{background:#01090ec9;backdrop-filter:blur(4px)}
  #mlContra *{box-sizing:border-box}
  #mlContra [hidden]{display:none!important}
  #mlContra p,#mlContra h2,#mlContra h3{margin:0;color:inherit}
  #mlContra .cp-cab{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 16px;background:#132d38;border-bottom:1px solid #54707575}
  #mlContra .cp-meta{font:700 11px/1.35 system-ui;letter-spacing:1.35px;text-transform:uppercase;color:var(--cp-verde)}
  #mlContra .cp-tempo{margin-left:auto;font:600 13px/1.2 system-ui;font-variant-numeric:tabular-nums;color:var(--cp-ouro);white-space:nowrap}
  #mlContra .cp-tempo:empty{display:none}
  #mlContra .cp-fechar{border-radius:50%;background:#0e212b;margin-left:auto;width:42px;min-width:42px;height:42px;padding:0;font-size:24px;font-weight:400;line-height:1}
  #mlContra .cp-tempo:not(:empty)+.cp-fechar{margin-left:0}
  #mlContra .cp-corpo{padding:16px 19px 20px;display:grid;gap:12px}
  #mlContra .cp-titulo{font:400 clamp(24px,5vw,30px)/1.1 Georgia,serif;color:var(--cp-papel)}
  #mlContra .cp-dica{color:var(--cp-fino);font-size:15px;margin-top:7px}
  #mlContra .cp-painel{
    overflow:hidden;border:1px solid #5371778c;border-radius:15px;
    background:radial-gradient(ellipse at 50% 8%,#23414a,#06151e 78%);
    box-shadow:inset 0 0 15px #0006;
  }
  #mlContra .cp-legenda{color:var(--cp-papel);padding:9px 12px;background:#122b36;font:400 14px/1.4 system-ui}
  #mlContra button{cursor:pointer;touch-action:manipulation;border:1px solid var(--cp-borda);color:var(--cp-papel);background:linear-gradient(#24424f,#162d38);border-radius:11px;padding:10px 13px;min-height:44px;box-shadow:inset 0 1px #fff1,0 3px 4px #0001;font:600 15px/1.27 system-ui}
  #mlContra button:not(:disabled):active{transform:translateY(1px)}
  #mlContra button:disabled{cursor:default;opacity:.68}
  #mlContra button:focus-visible,#mlContra input:focus-visible{outline:3px solid var(--cp-ouro);outline-offset:-3px}
  #mlContra .cp-acao{width:100%;font-size:16px;color:#12272a;background:linear-gradient(#ffdfa3,#ebb56d);border-color:#ffd78c;box-shadow:inset 0 1px #ffefca,0 3px #945d32}
  #mlContra .cp-respostas{display:grid;gap:7px;padding-top:3px}
  #mlContra .cp-respostas h3{font:650 16px/1.35 system-ui;margin:0 0 2px;color:var(--cp-verde)}
  #mlContra .cp-opcao{text-align:left;display:flex;align-items:center;gap:11px;font-weight:500}
  #mlContra .cp-opcao::before{content:'';width:14px;min-width:14px;height:14px;border:1.5px solid var(--cp-fino);border-radius:50%}
  #mlContra .cp-opcao.cp-rever{border-color:#e4b26f;background:#312922}
  #mlContra .cp-retorno{font:500 14px/1.38 system-ui;color:var(--cp-ouro)}
  #mlContra .cp-retorno:empty{display:none}
  #mlContra .cp-dupla{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px 9px 9px}
  #mlContra .cp-ficha{min-width:0;display:flex;align-items:center;flex-direction:column;gap:5px;text-align:center}
  #mlContra .cp-ficha svg{display:block;width:100%;max-height:clamp(123px,23dvh,191px)}
  #mlContra .cp-ficha .cp-meta{font-size:10px;color:var(--cp-ouro);letter-spacing:1px}
  #mlContra .cp-reverso{transform:perspective(640px) rotateY(180deg);transition:transform .45s ease}
  #mlContra .cp-reverso.cp-virado{transform:perspective(640px) rotateY(0deg)}
  #mlContra .cp-palavras{background:#19333f;padding:10px 13px;border-left:3px solid var(--cp-ouro);margin:0 13px 13px;border-radius:3px 10px 10px 3px}
  #mlContra .cp-palavras.cp-antes{border-color:var(--cp-verde)}
  #mlContra .cp-palavras small{display:block;margin-bottom:5px;font-weight:700;font-size:12px;letter-spacing:.8px;color:var(--cp-ouro)}
  #mlContra .cp-antes small{color:var(--cp-verde)}
  #mlContra .cp-ondas{display:block;width:100%;height:74px;padding:8px 12px}
  #mlContra .cp-ts{font:700 12px/1.35 ui-monospace,monospace;color:var(--cp-papel);letter-spacing:.6px;font-variant-numeric:tabular-nums}
  #mlContra .cp-cftv{display:block;width:100%;max-height:clamp(118px,22dvh,177px);background:#06171a}
  #mlContra .cp-tempos{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
  #mlContra .cp-tempos button{padding:7px 0;font:600 15px/1.2 ui-monospace,monospace;min-width:0}
  #mlContra .cp-tempos [aria-pressed=true]{background:#8bdccc;color:#072c2c;border-color:#b5fff0}
  #mlContra .cp-linha{width:100%;margin:0;cursor:pointer;accent-color:var(--cp-ouro);height:36px}
  #mlContra .cp-deck{display:block;width:100%;max-height:clamp(95px,20dvh,155px)}
  #mlContra .cp-relogios{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--cp-borda)}
  #mlContra .cp-relogios div{text-align:center;padding:8px;font-size:12px;font-weight:650;color:var(--cp-fino);letter-spacing:.8px}
  #mlContra .cp-relogios div+div{border-left:1px solid var(--cp-borda)}
  #mlContra .cp-relogios b{display:block;font:500 24px/1.2 ui-monospace,monospace;color:var(--cp-verde);font-variant-numeric:tabular-nums}
  #mlContra .cp-relogios div+div b{color:var(--cp-ouro)}
  #mlContra .cp-giro{animation:cp-girar 2.7s linear infinite;transform-box:fill-box;transform-origin:center}
  #mlContra .cp-parada .cp-giro{animation-play-state:paused}
  @keyframes cp-girar{to{transform:rotate(360deg)}}
  @media(hover:hover){#mlContra button:not(:disabled):hover{border-color:var(--cp-verde);filter:brightness(1.12)}}
  @media(max-width:440px),(max-height:740px){
   #mlContra .cp-cab{padding:7px 12px;gap:7px}
   #mlContra .cp-corpo{padding:12px;gap:10px}
   #mlContra .cp-opcao{padding:9px 10px}
   #mlContra .cp-meta{font-size:10px}
   #mlContra .cp-palavras{font-size:15px}
   #mlContra .cp-ondas{height:56px}
  }
  @media(max-height:520px) and (min-width:700px){
   #mlContra{width:min(870px,96vw)}
   #mlContra .cp-corpo{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px 16px;align-content:start}
   #mlContra .cp-painel{grid-area:1/1/4/2;align-self:start}
   #mlContra .cp-intro,#mlContra .cp-uso,#mlContra .cp-respostas{grid-column:2}
  }
  @media(prefers-reduced-motion:reduce){#mlContra .cp-giro{animation:none}#mlContra .cp-reverso{transition:none}}
  `;

  function fichaFoto(id, registro, filme) {
    const tons = filme ? ['#e7d9b9','#a69878','#6a5b48'] : ['#f4ddb1','#ae875b','#64523e'];
    return `<svg viewBox="0 0 150 174" aria-hidden="true" class="${filme ? 'cp-reverso' : ''}">
      <defs>
        <linearGradient id="cpPedra${id}" x1=".15" y1=".05" x2=".86" y2=".97">
          <stop stop-color="${tons[0]}"/><stop offset=".52" stop-color="${tons[1]}"/><stop offset="1" stop-color="${tons[2]}"/>
        </linearGradient>
        <pattern id="cpFilme${id}" width="8" height="13" patternUnits="userSpaceOnUse"><rect y="3" width="6" height="6" fill="#a6977a" rx="1"/></pattern>
      </defs>
      <rect x="1" y="1" width="148" height="172" rx="5" fill="#1f1b16" stroke="#897356"/>
      ${filme ? `<path fill="url(#cpFilme${id})" d="M6 5h7v164H6zM137 5h7v164h-7z"/>` : ''}
      <rect x="17" y="8" width="116" height="158" rx="4" fill="#3d3930" stroke="#836c50"/>
      <ellipse cx="76" cy="124" rx="42" ry="7" fill="#191411" opacity=".6"/>
      <path d="M29 57Q28 15 75 14T121 57L112 97Q106 117 75 125Q44 117 38 97Z" fill="url(#cpPedra${id})" stroke="#dfc893" stroke-width="1.2"/>
      <path d="M33 49Q72 39 117 49M35 44Q73 34 115 44" stroke="#70573e" fill="none" stroke-width="2"/>
      <path d="M38 56Q56 46 71 60L67 65Q52 53 38 61ZM112 56Q94 46 79 60L83 65Q98 53 112 61Z" fill="#46382c"/>
      <path d="M42 67Q52 57 65 67Q53 75 42 67M108 67Q98 57 85 67Q97 75 108 67" fill="#2a231d"/>
      <path d="M74 56L66 89L75 93L85 89L78 56" fill="url(#cpPedra${id})" stroke="#715840" stroke-width="1.6"/>
      <path d="M76 59L75 90L84 88Z" fill="#70553d"/>
      <path d="M59 104Q76 96 91 104Q76 112 59 104" fill="#443224"/>
      <g transform="translate(150 0) scale(-1 1)">
        <path d="M32 69L47 80L41 84L56 94L52 109M46 87L59 84" fill="none" stroke="#efd6a2" stroke-width="4" stroke-linejoin="round"/>
        <path d="M32 68L47 79L41 83L56 93L52 108M46 86L59 83" fill="none" stroke="#1c1916" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <rect x="31" y="132" width="88" height="27" rx="3" fill="#e0bd7f" stroke="#f6dea3"/>
      <text x="75" y="151" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="17" fill="#31281d">M-${registro}</text>
    </svg>`;
  }

  function ondas(completa) {
    let barras = '';
    for (let i=0; i<82; i++) {
      const h = 1 + Math.round(17 * Math.abs(Math.sin(i * .43) * Math.cos(i * 1.83)));
      barras += `<path d="M${4+i*4} ${22-h}v${2*h}" stroke-width="2.6" stroke-linecap="round" stroke="${i<38 ? (completa?'#8aead7':'#38505b') : '#ffc880'}"/>`;
    }
    return `<svg class="cp-ondas" viewBox="0 0 332 49" aria-hidden="true" preserveAspectRatio="none">
        ${barras}<path d="M154 0v48" stroke="#e6f2ec" stroke-dasharray="2 4"/>
      </svg>`;
  }

  function camera(i,t) {
    const apagao = i===2;
    return `<svg class="cp-cftv" viewBox="0 0 342 150" role="img" aria-label="Câmera auxiliar de Coleções, ${t}">
      <defs>
        <pattern id="cpGrade" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
          <path d="M0 30V0H30" fill="none" stroke="#6b8b88" stroke-width="1.5"/>
        </pattern>
        <pattern id="cpVideo" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#001315" stroke-width="1"/></pattern>
        <pattern id="cpLaminas" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="6" fill="#7e9590"/></pattern>
      </defs>
      <rect width="342" height="150" fill="#476b67"/><rect width="342" height="150" fill="url(#cpGrade)"/>
      <g transform="skewY(-12)" fill="#233e3a" stroke="#9cb4a5" stroke-width="2">
        <path d="M12 42h84v56H12zM21 47h32v42H21zM58 47h29v42H58zM108 41h71v33h-71z"/>
        <path d="M30 57h14M66 57h11M124 54h38"/>
      </g>
      <path d="M237 9h94v90h-94z" fill="#102623" stroke="#95a698" stroke-width="5"/>
      <rect x="238" y="10" width="92" height="${i>=2?87:17}" fill="url(#cpLaminas)"/>
      <path d="M91 100q-10-23 14-21t19 14q17 8 2 23t-41 2q-14-11 6-18" fill="#2a4843"/>
      <g stroke="#d0e2d4" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-13 167 96)">
        <circle cx="138" cy="99" r="9" fill="#abcbba" stroke-width="2"/>
        <path d="M156 99l36-1" stroke-width="21"/>
        <path d="M155 100l-1-17-20-8M164 100l-8 20-23 2M192 96l26-14 22 12M192 102l46 8"/>
      </g>
      <rect width="342" height="150" fill="url(#cpVideo)" opacity=".32"/>
      ${apagao?'<rect width="342" height="150" fill="#000b0f" opacity=".94"/>':''}
      <rect x="8" y="8" width="138" height="20" rx="3" fill="#08161b"/><circle cx="19" cy="18" r="3" fill="#ffb686"/>
      <text x="28" y="22" font-size="12" font-family="monospace" fill="#def2e3">AUX 02 · ${t}</text>
      <path d="M13 126v11h15M329 126v11h-15M315 13h14v11" stroke="#fff" stroke-width="2" fill="none"/>
    </svg>`;
  }

  function gravador(){
    const bobina = x=>`<g transform="translate(${x} 55)">
       <circle r="38" fill="#5f432d" stroke="#b49c77" stroke-width="2"/>
       <circle r="34" fill="#110f11" stroke="#2f231d" stroke-width="3"/>
       <g class="cp-giro">
         <circle r="30" fill="#827964" stroke="#d5c8a4"/>
         ${[0,120,240].map(a=>`<path d="M-5-9Q0-6 5-9L17-19Q0-31-17-19Z" fill="#1e1713" transform="rotate(${a})"/>`).join('')}
         <circle r="7" fill="#ffc87f" stroke="#513f29" stroke-width="3"/><circle r="2.6" fill="#271e18"/>
       </g></g>`;
    return `<svg class="cp-deck" viewBox="0 0 342 115" aria-hidden="true">
      <rect x="8" y="5" width="326" height="104" rx="14" fill="#16262e" stroke="#648088"/>
      <path d="M81 89L141 99H201L261 89" stroke="#b98d5b" stroke-width="3" fill="none"/>
      ${bobina(81)}${bobina(261)}
      <g text-anchor="middle" fill="#16232a" font-family="monospace" font-weight="bold">
       <rect x="128" y="30" rx="3" width="86" height="42" fill="#edcf90"/>
       <text x="171" y="46" font-size="11">OTTO · LOOP</text>
       <text x="171" y="64" font-size="16">05:00</text>
      </g>
      <rect x="152" y="88" width="38" height="11" fill="#91aaa6" rx="3"/>
    </svg>`;
  }

  function testarFoto(m) {
    const reg=String(m.valores.reg || '307').replace(/\D/g,'').slice(0,3);
    m.painel.innerHTML=`<div class="cp-dupla">
       <div class="cp-ficha"><div class="cp-meta">Na Galeria</div>${fichaFoto('A', reg, false)}</div>
       <div class="cp-ficha"><div class="cp-meta">Negativo 18</div>${fichaFoto('B', reg, true)}</div>
     </div>
     <p class="cp-legenda" aria-live="polite"></p>`;
    let virado=false;
    const legenda=m.painel.querySelector('.cp-legenda');
    legenda.textContent='A rachadura aparece em lados opostos. Compare também a inscrição da base.';
    const b=m.acao('virar','Virar o negativo',()=>{
      virado=!virado;
      m.painel.querySelector('.cp-reverso').classList.toggle('cp-virado',virado);
      legenda.textContent = virado
        ? 'As duas bases mostram M-'+reg+'. Agora a rachadura aparece à direita nas duas imagens.'
        : 'O registro do negativo está de trás para frente. A rachadura aparece do outro lado.';
      b.textContent=virado?'Rever a posição inicial':'Virar o negativo';
      b.setAttribute('aria-pressed',String(virado));
      m.pergunta('O que a rachadura permite concluir?', [
        'A foto estava invertida. A rachadura não prova uma troca.',
        'A máscara da Galeria é outra. A rachadura mudou de lado.',
        'A máscara é autêntica porque as duas rachaduras coincidem.'
      ], 'O mesmo molde pode reproduzir um risco. O que mudou quando você virou a foto?');
    });
  }

  function testarVoz(m){
    const fala='<div class="cp-palavras"><small>BRAGA · SEGURANÇA</small>“Eu mesmo abri para ele. Se perguntarem, fui eu.”</div>';
    const inicio='<div class="cp-palavras cp-antes"><small>RECEPÇÃO · 15:00</small>“Seu Braga, acabou de chegar o entregador de flores para a mostra da tarde. Quem abriu o portão para ele?”</div>';
    const exibir=todo=>{m.painel.innerHTML=ondas(todo)+(todo?inicio:'')+fala+
      '<p class="cp-legenda">'+(todo?'Transcrição integral · linha da Recepção':'Trecho transcrito · início cortado')+'</p>';};
    exibir(false);
    const b=m.acao('recuar','Voltar ao início da ligação',()=>{
      exibir(true);
      b.hidden=true;
      m.pergunta('Que passagem Braga confirmou?', [
        'A entrega de flores durante a tarde.',
        'A entrada de Lenz durante a noite.',
        'A saída de Otto com uma caixa.'
      ], 'A quem se refere “ele” na resposta de Braga? Volte à pergunta da recepcionista.');
    });
  }

  function testarHora(m){
    const hora=/^\d:[0-5]\d$/.test(m.valores.hora)?m.valores.hora:'1:10';
    const depois=Number(hora[0])*60+Number(hora.slice(-2))+3;
    const horas=['−0:30','0:00',hora,Math.floor(depois/60)+':'+String(depois%60).padStart(2,'0')];
    const trechos=[
      'Otto já está caído. Uma voz chama “Socorro! É o Otto, aqui nas Coleções!”',
      'Começo da volta. As luzes estão acesas. A persiana ainda está erguida.',
      'A imagem escurece. Um estrondo. O microfone auxiliar continua gravando.',
      'O gerador liga. A persiana está no chão. Ouve-se a lâmina de metal vibrar.'
    ];
    m.uso.innerHTML='<div class="cp-tempos">'+horas.map((t,i)=>
      `<button type="button" data-cp-pos="${i}">${t}</button>`
    ).join('')+'</div><input class="cp-linha" aria-label="Momento da gravação" type="range" min="0" max="3" step="1" value="2">';
    const faixa=m.uso.querySelector('input');
    const botoes=Array.from(m.uso.querySelectorAll('button'));
    function rever(i) {
      m.painel.innerHTML=camera(i,horas[i])+'<p class="cp-legenda" aria-live="polite">'+trechos[i]+'</p>';
      botoes.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
      faixa.value=String(i);faixa.setAttribute('aria-valuetext',horas[i]);
      if (i===0) m.pergunta('O apagão explica a queda de Otto?', [
        'Otto já estava no chão antes da queda de energia.',
        'Otto caiu no instante do estrondo.',
        'A persiana atingiu Otto quando faltou luz.'
      ], 'Compare a posição de Otto antes do zero com o horário do estrondo.');
    }
    botoes.forEach((b,n)=>b.onclick=()=>rever(n));
    faixa.oninput=()=>rever(Number(faixa.value));
    rever(2);
  }

  function testarFita(m){
    const tempo=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
    m.painel.innerHTML=gravador()+
     '<div class="cp-relogios"><div>MUSEU<b>04:30</b></div><div>FITA<b>04:30</b></div></div>'+
     '<p class="cp-legenda" aria-live="polite">Ensaio acelerado · os dois contadores estão juntos.</p>';
    const [museu,fita]=m.painel.querySelectorAll('.cp-relogios b');
    const legenda=m.painel.querySelector('.cp-legenda');
    function rodar(b,inicio,fim,emPausa,terminou){
      b.disabled=true;
      m.painel.classList.toggle('cp-parada',emPausa);
      let n=inicio;
      const movimento=setInterval(()=>{
        if(!m.d.open){clearInterval(movimento);return;}
        n++;
        museu.textContent=tempo(n);
        if(!emPausa)fita.textContent=tempo(n-20);
        if(n>=fim) {clearInterval(movimento);b.remove();terminou();}
      },matchMedia('(prefers-reduced-motion: reduce)').matches?8:51);
    }
    const b=m.acao('pausar','Pausar só a fita por 20 s',()=>{
      legenda.textContent='Fita em pausa. Observe o contador do museu.';
      rodar(b,270,290,true,()=>{
        legenda.textContent='A música parou. Faltam dez segundos para o fim da volta de teste.';
        const retomar=m.acao('retomar','Retomar a fita e comparar',()=>{
          legenda.textContent='A fita volta a tocar. Acompanhe os dois contadores.';
          rodar(retomar,290,300,false,()=>{
            m.painel.classList.add('cp-parada');
            legenda.textContent='Contadores registrados no instante em que o museu voltou ao início.';
            m.pergunta('O que o teste mostrou?',[
              'O museu reiniciou antes do fim da fita.',
              'Foi a última nota da fita que disparou o reinício.',
              'A pausa da fita também atrasou o museu em vinte segundos.'
            ],'Confira os dois contadores no instante do reinício.');
          });
        });
      });
    });
  }

  const testes = {
    foto:['Acervo · 18','A marca na pedra','Confira a posição da rachadura e a orientação do registro da peça.',testarFoto],
    voz:['Central · transcrição','A ligação de Braga','O trecho começa pela resposta. Recupere o início da chamada.',testarVoz],
    hora:['Coleções · câmera auxiliar','A hora da queda','Observe os registros antes e depois do estrondo. O zero marca o começo da volta.',testarHora],
    fita:['Sons · simulação','A fita de Otto','Mude uma só condição no ensaio. O relógio da sua partida continua correndo.',testarFita]
  };

  window.abrirContraprova=function(tipo,aoConcluir){
    if(!Object.prototype.hasOwnProperty.call(testes,tipo))return;
    const anterior=document.getElementById('mlContra');
    if(anterior?.open)return anterior;
    anterior?.remove();
    if(!document.getElementById('mlContraCss')){
      const s=document.createElement('style');s.id='mlContraCss';s.textContent=estilos;document.head.appendChild(s);
    }
    const [meta,titulo,dica,teste]=testes[tipo];
    const d=document.createElement('dialog');
    d.id='mlContra';d.dataset.teste=tipo;d.setAttribute('aria-labelledby','mlContraTitulo');
    d.innerHTML=`<div class="cp-cab">
      <span class="cp-meta">${meta}</span><span class="cp-tempo"></span>
      <button type="button" data-cp="fechar" aria-label="Voltar à investigação" class="cp-fechar">×</button>
      </div><div class="cp-corpo">
      <div class="cp-intro"><h2 id="mlContraTitulo" class="cp-titulo">${titulo}</h2>
      <p class="cp-dica">${dica}</p></div><div class="cp-painel"></div>
      <div class="cp-uso"></div><div class="cp-respostas" hidden></div></div>`;
    const q=sel=>d.querySelector(sel);
    const painel=q('.cp-painel'),uso=q('.cp-uso'),respostas=q('.cp-respostas');
    q('.cp-fechar').onclick=()=>d.close();
    function acao(id,texto,fn) {
      const b=document.createElement('button');
      b.type='button';b.dataset.cp=id;b.className='cp-acao';b.textContent=texto;b.onclick=fn;
      uso.appendChild(b);
      return b;
    }
    let concluido=false;
    function pergunta(t,opcoes,dicaErro) {
      if(!respostas.hidden)return;
      respostas.hidden=false;
      const titulo=document.createElement('h3');
      titulo.textContent=t;respostas.appendChild(titulo);
      const retorno=document.createElement('p');retorno.className='cp-retorno';retorno.setAttribute('role','status');
      respostas.appendChild(retorno);
      const indices=opcoes.map((_,i)=>i);
      for(let i=indices.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [indices[i],indices[j]]=[indices[j],indices[i]];
      }
      indices.forEach((id,n)=>{
        const b=document.createElement('button');
        b.className='cp-opcao';b.type='button';b.dataset.cpResposta=String(n+1);b.textContent=opcoes[id];
        b.onclick=()=>{
          if(!d.open||concluido)return;
          if(id!==0){
            retorno.textContent=dicaErro;
            respostas.querySelectorAll('button').forEach(bot=>bot.classList.toggle('cp-rever',bot===b));
            return;
          }
          concluido=true;
          d.close();
          if(typeof aoConcluir==='function')aoConcluir();
        };
        respostas.appendChild(b);
      });
    }
    let valores={};
    try{if(typeof lcVals==='function')valores=lcVals()||{};}catch(_){}
    teste({d,painel,uso,acao,pergunta,valores});
    document.body.appendChild(d);
    const relogio=document.getElementById('timer'),tempo=q('.cp-tempo');
    function acompanhar(){
      if(relogio?.getClientRects().length)tempo.textContent='Restam '+relogio.textContent;
    }
    d.showModal();acompanhar();
    const timer=setInterval(acompanhar,400);
    d.addEventListener('close',()=>{clearInterval(timer);d.remove();},{once:true});
    return d;
  };
})();
