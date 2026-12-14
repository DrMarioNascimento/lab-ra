import http from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import {fileURLToPath} from 'node:url'
import { initializeTestEnvironment } from '@firebase/rules-unit-testing'
import { doc, setDoc } from 'firebase/firestore'

const repo=fileURLToPath(new URL('../../',import.meta.url)).replace(/\/$/,'')
const qa=fileURLToPath(new URL('./',import.meta.url)).replace(/\/$/,'')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.woff':'font/woff','.webp':'image/webp','.json':'application/json'}

export async function startServer(port=8878) {
  const rules=await readFile(repo+'/deriva-jornada-source/firebase/firestore.rules','utf8')
  const testEnv=await initializeTestEnvironment({projectId:'demo-chaveamento-muscular',firestore:{host:'127.0.0.1',port:8792,rules}})
  await testEnv.withSecurityRulesDisabled(async ctx=>setDoc(doc(ctx.firestore(),'config/mestres'),{emails:['docente@example.test']}))
  const server=http.createServer(async (req,res)=>{
    try {
      const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname)
      const sdk=pathname.startsWith('/__qa__/')
      const base=sdk?qa+'/bundle':repo
      const relative=sdk?pathname.slice('/__qa__/'.length):pathname.slice(1)
      let file=resolve(base,relative)
      if(!file.startsWith(base+sep)) {res.writeHead(403);res.end();return}
      const info=await stat(file)
      if(info.isDirectory())file=resolve(file,'index.html')
      let body=await readFile(file)
      if(file===repo+'/chaveamento-muscular/network.js') {
        // Só esta resposta do servidor local troca endpoints/Google por emulação.
        // O arquivo publicável permanece intacto e não contém rota de bypass.
        body=Buffer.from(body.toString().replace("'deriva-32857'","'demo-chaveamento-muscular'")
          .replace("'https://www.gstatic.com/firebasejs/11.10.0/firebase-'","'/__qa__/firebase-'"))
      }
      res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream','cache-control':'no-store'})
      res.end(body)
    } catch(error) { res.writeHead(error.code==='ENOENT'?404:500);res.end(error.message) }
  })
  await new Promise(resolve=>server.listen(port,'127.0.0.1',resolve))
  return {url:'http://127.0.0.1:'+port+'/chaveamento-muscular/',testEnv,close:async()=>{await new Promise(resolve=>server.close(resolve));await testEnv.cleanup()}}
}
