import {once} from 'node:events';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import AxeBuilder from '@axe-core/playwright';
import {chromium} from 'playwright';
import {createDatabase} from '../server/db.mjs';
import {createApp} from '../server/app.mjs';
import {notify} from '../server/notifications.mjs';
const db=await createDatabase({dataDir:'memory://',demo:true,expandedDemo:false});
for(const gravidade of ['info','atencao','critica'])await notify(db,{usuarios:['ADM-DEMO-001'],tipo:'atribuicao',titulo:'Aviso fictício para conferir contraste',mensagem:'Confira o prazo e a equipe do atendimento.',gravidade,chave:'tema-'+gravidade});
const server=createApp(db).listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port,output='test-results/theme';await mkdir(output,{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true}),report={scans:[],errors:[]};
async function scan(page,label){
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+': overflow');
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  report.scans.push({label,violations:result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,message:n.failureSummary}))}))});
  console.log(JSON.stringify({scan:label,violations:result.violations.length}));
}
async function nav(page,route){
  if(await page.locator('#sidebar').evaluate(n=>n.inert))await page.locator('#menu-toggle').click();
  await page.locator('#sidebar [data-route="'+route+'"]').first().click();
  if(route==='usuarios')await page.locator('.users-panel tbody').waitFor();
  if(route==='banco')await page.locator('.database-data tbody tr').first().waitFor();
}
try{
 for(const width of [320,834,1440]){
  const context=await browser.newContext({viewport:{width,height:1000},colorScheme:'light',reducedMotion:'reduce'}),page=await context.newPage();
  page.on('pageerror',e=>report.errors.push(e.message));
  await page.goto(base);await page.locator('#login-form').waitFor();
  await scan(page,'login-light-'+width);
  const toggle=page.locator('[data-theme-toggle]');await toggle.focus();await page.keyboard.press('Space');
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');assert.equal(await page.evaluate(()=>localStorage.getItem('fieldiq-theme')),'dark');
  await page.reload();await page.locator('#login-form').waitFor();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await scan(page,'login-dark-'+width);await page.screenshot({path:output+'/login-dark-'+width+'.png',fullPage:true});
  await page.locator('[data-login="administrativo"]').click();await page.locator('#page-title').waitFor();
  await page.locator('.notification-bell').click();await page.locator('.notification-item').first().waitFor();await scan(page,'notifications-dark-'+width);await page.locator('[data-notification="close"]').click();
  for(const route of ['dashboard','chamados','novochamado','elevadores','tecnicos','usuarios','solicitacoes','banco','perfil']){
   await nav(page,route);await scan(page,route+'-dark-'+width);
   if(route==='dashboard'){
    assert.equal(await page.evaluate(()=>Chart.getChart('chart-status').data.datasets[0].borderColor),await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()));
    await page.screenshot({path:output+'/dashboard-dark-'+width+'.png',fullPage:true});
   }
   if(route==='chamados'){
    await page.locator('[data-action="open-ticket"]').first().click();await page.locator('#ai-panel').waitFor();
    await scan(page,'ticket-dark-'+width);await page.screenshot({path:output+'/ticket-dark-'+width+'.png'});await page.keyboard.press('Escape');
   }
   if(route==='usuarios'){
    await page.locator('[data-action="user-open"]').first().click();await page.locator('#user-name').waitFor();await scan(page,'user-form-dark-'+width);await page.keyboard.press('Escape');
   }
  }
  // A theme change in another tab must not redraw a form or discard its draft.
  await nav(page,'novochamado');const input=page.locator('#new-ticket-form input').first();await input.fill('Rascunho preservado');
  const other=await context.newPage();await other.goto(base+'/cliente.html');await other.locator('[data-theme-toggle]').waitFor();
  assert.equal(await other.locator('html').getAttribute('data-theme'),'dark');await other.locator('[data-theme-toggle]').click();
  await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');assert.equal(await input.inputValue(),'Rascunho preservado');
  await other.locator('[data-theme-toggle]').click();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
  await other.close();
  await page.request.post(base+'/api/auth/logout');await page.goto(base+'/cliente.html');await page.locator('[data-action="client-demo"]').click();await page.locator('.client-workspace').waitFor();
  await scan(page,'portal-dark-'+width);await page.screenshot({path:output+'/portal-dark-'+width+'.png',fullPage:true});
  await page.locator('#client-new summary').click();await page.locator('#client-description').fill('Descrição mantida ao alternar a aparência.');
  await page.locator('[data-theme-toggle]').click();assert.equal(await page.locator('#client-description').inputValue(),'Descrição mantida ao alternar a aparência.');
  await scan(page,'portal-light-'+width);
  await context.close();
 }
 // With no saved preference, follow the device and keep explicit choices afterwards.
 const context=await browser.newContext({colorScheme:'dark'}),page=await context.newPage();await page.goto(base);await page.locator('#login-form').waitFor();
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
 await page.locator('[data-theme-toggle]').click();await page.emulateMedia({colorScheme:'dark'});await page.emulateMedia({colorScheme:'light'});assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');await context.close();
 await writeFile(output+'/report.json',JSON.stringify(report,null,2));
 assert.deepEqual(report.errors,[]);assert.deepEqual(report.scans.filter(s=>s.violations.length),[]);
 console.log(JSON.stringify({status:'passed',scans:report.scans.length,widths:[320,834,1440],persistence:true,crossTabDrafts:true,systemPreference:true}));
}finally{await writeFile(output+'/report.json',JSON.stringify(report,null,2));await browser.close();await new Promise(resolve=>server.close(resolve));await db.close();}
