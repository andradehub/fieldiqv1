import {mkdir,writeFile} from 'node:fs/promises';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {createDatabase} from '../server/db.mjs';
import {createApp} from '../server/app.mjs';
const db=await createDatabase({dataDir:'memory://',demo:true,expandedDemo:false,password:'senha-ficticia-do-teste'});
const server=createApp({...db,kind:'PostgreSQL'},{quickDemo:true}).listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port,directory='test-results/demo-login';
await mkdir(directory,{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true});
const report={checks:[],errors:[]};
try{
 for(const width of [320,390,834,1440]){
  const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'}),page=await context.newPage();
  page.on('pageerror',e=>report.errors.push(e.message));
  await page.goto(base);await page.locator('.demo-button').first().waitFor();
  assert.equal(await page.locator('.demo-button').count(),6);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  for(const node of await page.locator('.demo-button').all())assert.ok((await node.boundingBox()).height>=44);
  const scan=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();assert.deepEqual(scan.violations.map(v=>v.id),[]);
  await page.screenshot({path:directory+'/login-'+width+'.png',fullPage:true});
  if(width===320||width===1440){
   for(const login of ['tecnico.capital','tecnico.interior','supervisor.capital','supervisor.interior','administrativo','cliente.barra']){
    await page.locator('[data-login="'+login+'"]').click();
    if(login==='cliente.barra'){await page.locator('.client-workspace').waitFor();assert.ok(page.url().endsWith('/cliente.html'));}
    else await page.locator('#page-title').waitFor();
    assert.equal((await page.request.get(base+'/api/bootstrap')).status(),200);
    await page.request.post(base+'/api/auth/logout');await page.goto(base);await page.locator('.demo-button').first().waitFor();
    report.checks.push({width,login,passed:true});
   }
   await page.goto(base+'/cliente.html');await page.locator('[data-action="client-demo"]').click();await page.locator('.client-workspace').waitFor();
   await page.request.post(base+'/api/auth/logout');
  }
  await context.close();
 }
 assert.deepEqual(report.errors,[]);report.status='passed';
 await writeFile(directory+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({status:report.status,roleChecks:report.checks.length,widths:[320,390,834,1440],axeViolations:0,pageErrors:0}));
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));await db.close();}
