import subprocess
subprocess.run('npx esbuild jogo.js --bundle --minify --format=iife --target=safari15 --outfile=/tmp/arena.js --log-level=warning',shell=True,check=True)
j=open('/tmp/arena.js',encoding='utf8').read().replace('</script','<\\/script');s=open('base.html',encoding='utf8').read()
open('index.html','w',encoding='utf8').write(s.replace('/*ANTES*/','').replace('/*JOGO*/',j));open('previa.html','w',encoding='utf8').write(s.replace('/*ANTES*/','<script>window.ABERTAS=true</script>').replace('/*JOGO*/',j));print(len(j))
