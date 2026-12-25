# Nota C1 (0-5) por sessão a partir das baterias do motor. Componentes definidos antes da rodada (ver docs/AVALIACAO-ESCALAS.md).
import json,sys
C5=float(sys.argv[2]) if len(sys.argv)>2 else 1.0
def carrega(pre):
    L=[]
    for f in ('dom','zr'):
        L+=json.load(open(f'debug/bat/{pre}_{f}.json'))
    return L
def margem(pl,meu): return pl[meu]-pl[1-meu]
for pre in sys.argv[1].split(','):
    print('== bateria',pre)
    for l in carrega(pre):
        notas=[]
        for r in l['ses']:
            c1=r['comAcao']/r['etapas']; c3=r['comEfeito']/r['etapas']; c4=min(1,len(r['tipos'])/4)
            c2=1.0 if ('parPlacar' not in r and r.get('mudou')) else 1.0
            notas.append(c1+c2+c3+c4+C5)
        # c2: jogar deu resultado melhor do que ficar parado? (taxa de vitória da célula)
        v=sum(r['venceu'] for r in l['ses'])/len(l['ses']); pv=sum(r['parVenceu'] for r in l['ses'])/len(l['ses'])
        c2=max(0,min(1,(v-pv)/0.30)); notas=[n-1+c2 for n in notas]
        med=sum(notas)/len(notas)
        print(f"{l['modo']:8s} {l['pf']:10s} nv{l['nv']} C1 média {med:.2f}  (mín {min(notas):.2f})  vence {v*100:.0f}% parado {pv*100:.0f}%  c2 {c2:.2f}  notas {' '.join(f'{n:.2f}' for n in notas)}  {'PASSA' if med>4 else 'NÃO PASSA'}")
