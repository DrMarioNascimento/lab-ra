import test from 'node:test';
import assert from 'node:assert/strict';
import {marcadores, confronto} from '../angulos/js/registros.js';

// Estratégia que anteriormente dava 126 acertos em 144 sem sequer ver as fotos.
const atalho=t=>/\bnão\b|dúvida|em aberto|fora do alcance|impede/iu.test(t)
  ? 'incerto' : /^(há |uma? |ao |na |do |é possível )/iu.test(t) ? 'fato' : 'interp';

for(const [curso,c,total] of [['angulos','acad',71],['angulos-licenciatura','esc',73]]) {
  const {FOTOS,PESSOAS}=await import('../'+curso+'/js/content/cena.js');
  const {PARADAS}=await import('../'+curso+'/js/content/roteiro.js');
  test(curso+' · frases comentadas por ângulo, sem a antiga pista de redação',()=>{
    const frases=Object.values(FOTOS).flatMap(f=>f.frases);
    assert.equal(frases.length,total);
    assert.equal(new Set(frases.map(f=>f.motivo)).size,total);
    for (const [id,f] of Object.entries(FOTOS)){
      assert.ok(f.frases.some(f=>f.tag==='fato'),id);
      for (const {motivo,t} of f.frases){
        assert.ok(motivo?.length>=35 && !motivo.includes(t),id+' · '+t);
        assert.doesNotMatch(t+motivo,/HORARIO|PROFISSAO|EMPRESA|GESTAO|SUJEITO|LOCAL|LUGAR|TIPO|AREA/);
      }
    }
    assert.ok(frases.filter(f=>atalho(f.t)===f.tag).length/total<0.45);
    assert.match(FOTOS.T3.frases[0].t,c==='acad'?/18h58/:/15h26/);
    assert.match(FOTOS.G2.frases[0].t,c==='acad'?/parceria/:/patrocínio/);
    assert.doesNotMatch(FOTOS.F2.frases[0].t,/entrando|de costas/);
    assert.ok(!Object.values(PESSOAS).some(p=>/entrando pel/.test(p.desc)));
  });
  test(curso+' · a extensão da opção não resolve o roteiro',()=>{
    const classe=[0,0,0];
    for(const {pergunta:{op,certa}} of PARADAS) {
      const n=op.map(t=>t.length);
      assert.equal(new Set(n).size,3);
      classe[n.filter(x=>x<n[certa]).length]++;
    }
    assert.deepEqual(classe.sort(),[2,2,3]);
  });
  test(curso+' · alvos no quadro com botões separados mesmo a 242 px de largura',()=>{
    for(const [id,{pessoas}] of Object.entries(FOTOS)){
      const pontos=marcadores(c,id);
      assert.deepEqual(Object.keys(pontos),pessoas,id);
      const botoes=[];
      for(const pessoa of pessoas) {
        assert.ok(PESSOAS[pessoa]?.desc);
        const [x,y,bx=x,by=y]=pontos[pessoa];
        assert.ok(x>0&&x<1&&y>0&&y<1);
        const px=bx*242,py=by*242/1.5;
        assert.ok(px>=12 && px<=230 && py>=12 && py<=149);
        for (const [a,b] of botoes) assert.ok(Math.hypot(px-a,py-b)>=28,id+' · '+pessoa);
        botoes.push([px,py]);
      }
    }
    assert.ok(FOTOS.A1.pessoas.includes('supino'));
    for(const p of ['turma','lara','colega','treino']) assert.ok(FOTOS.F2.pessoas.includes(p));
    for(const p of ['bia','recep','treino','personal']) assert.ok(FOTOS.E2.pessoas.includes(p));
  });
}
test('Confronto · reabrir a mesma foto depois do giro sem remontar o quadro', t=>{
  const origem='https://exemplo.test';
  const mensagens=[],eventos={};
  const painel={isConnected:true,contentWindow:{postMessage:(m,o)=>mensagens.push([m,o])}};
  const caixa={replaceChildren(){}};
  const globals={
    window:{addEventListener:(k,f)=>{eventos[k]=f},removeEventListener:k=>delete eventos[k]},
    document:{createElement:()=>painel},location:{origin:origem}
  };
  for(const [k,v] of Object.entries(globals)){
    const anterior=Object.getOwnPropertyDescriptor(globalThis,k);
    Object.defineProperty(globalThis,k,{value:v,configurable:true});
    t.after(()=>anterior ? Object.defineProperty(globalThis,k,anterior) : delete globalThis[k]);
  }
  const visor=confronto(caixa,'esc','R1',()=>{});
  try{
    eventos.message({origin:origem,source:painel.contentWindow,data:{tipo:'angulos:pronto'}});
    visor.irPara('R1');
    assert.equal(mensagens.length,0);
    visor.irPara('R1',true);
    visor.irPara('T2');
    assert.deepEqual(mensagens,['R1','T2'].map(posto=>[{tipo:'angulos:posto',posto},origem]));
  } finally {visor.destruir()}
  assert.equal(eventos.message,undefined);
});
