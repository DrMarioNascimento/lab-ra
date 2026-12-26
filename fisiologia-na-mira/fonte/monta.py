import subprocess,sys,os
css=open('kit.css',encoding='utf8').read()
T={'sinapse':('Fogo cruzado','#1a1140'),'pulso':('Precisão cardíaca','#3a0d1e'),'hematose':('Missão Hematose','#0c2b45'),'ruptura':('Operação Ruptura','#3d0a12'),'imune':('Zona de invasão','#12301f')}
for j in sys.argv[1:] or T:
    subprocess.run(f'npx esbuild {j}.js --bundle --minify --format=iife --target=safari15 --loader:.glb=binary --loader:.webp=dataurl --outfile=/tmp/{j}.js --log-level=warning',shell=True,check=True)
    js=open(f'/tmp/{j}.js',encoding='utf8').read().replace('</script','<\\/script');n,c=T[j];os.makedirs(f'saida/{j}',exist_ok=True)
    extra=open(f'{j}.css',encoding='utf8').read() if os.path.exists(f'{j}.css') else ''
    def pag(antes):return f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>{n} · Fisiologia Interativa</title><meta name="author" content="Prof. Mário César Nascimento, PhD"><meta name="theme-color" content="{c}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap">
<style>{css}{extra}</style></head><body><main id="jogo"></main>{antes}<script>{js}</script></body></html>'''
    open(f'saida/{j}/index.html','w',encoding='utf8').write(pag(''));open(f'saida/{j}/previa.html','w',encoding='utf8').write(pag('<script>window.ABERTAS=true</script>'));print(j,len(js))
