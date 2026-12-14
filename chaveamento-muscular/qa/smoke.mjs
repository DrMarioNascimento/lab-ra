import {startServer} from './server.mjs'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
const service=await startServer()
const browser=await chromium.launch({headless:true,executablePath:await binary.executablePath(),args:binary.args})
const page=await browser.newPage()
const errors=[]
page.on('pageerror',error=>errors.push(error.message))
page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
try{
 await page.goto(service.url)
 await page.getByRole('button',{name:'Entrar como professor'}).click()
 await page.getByRole('heading',{name:'Prepare o campeonato'}).waitFor({timeout:20000})
 await page.locator('#seats').fill('10')
 await page.locator('#team-size').fill('5')
 await page.locator('#format').selectOption('repechage')
 await page.locator('#questions').selectOption('2')
 await page.getByRole('button',{name:'Criar sala'}).click()
 await page.waitForFunction(()=>document.body.textContent.includes('Sortear equipes'),{timeout:20000})
 console.log(JSON.stringify({url:page.url(),text:(await page.locator('main').innerText()).slice(0,800),errors}))
}finally{await browser.close();await service.close()}
