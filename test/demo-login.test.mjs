import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createDatabase} from '../server/db.mjs';
import {createApp} from '../server/app.mjs';
let db;
before(async()=>{db=await createDatabase({dataDir:'memory://',demo:true,expandedDemo:false,password:'senha-ficticia-do-teste'});});
after(async()=>{await db?.close();});
async function withApp(database,options,run){
  const server=createApp(database,options).listen(0,'127.0.0.1');await once(server,'listening');
  const base='http://127.0.0.1:'+server.address().port;
  const post=(body,headers={})=>fetch(base+'/api/auth/demo',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
  try{await run({base,post});}finally{await new Promise(resolve=>server.close(resolve));}
}
test('atalhos remotos exigem demonstração e ativação explícita; local pode desativar',async()=>{
  for(const [database,options]of [[{...db,kind:'PostgreSQL'},{}],[{...db,demo:false},{quickDemo:true}],[db,{quickDemo:false}]]){
    await withApp(database,options,async({base,post})=>{
      assert.equal((await(await fetch(base+'/api/config')).json()).quickDemo,false);
      assert.equal((await post({login:'administrativo'})).status,404);
    });
  }
});
test('seis contas fixas criam sessões sem expor senha e preservam permissões e logout',async()=>{
  await withApp({...db,kind:'PostgreSQL'},{quickDemo:true},async({base,post})=>{
    assert.equal((await(await fetch(base+'/api/config')).json()).quickDemo,true);
    for(const [login,role,zone]of [['tecnico.capital','tecnico','cap-04'],['tecnico.interior','tecnico','int-01'],['supervisor.capital','supervisor','cap-04'],['supervisor.interior','supervisor','int-01'],['administrativo','administrativo',null],['cliente.barra','cliente',null]]){
      const response=await post({login}),body=await response.json();assert.equal(response.status,200);
      assert.equal(body.user.role,role);assert.equal(body.user.zona_id,zone);
      assert.ok(!JSON.stringify(body).match(/senha|cpf|token|email/i));
      const header=response.headers.get('set-cookie');assert.match(header,/HttpOnly/i);assert.match(header,/SameSite=Lax/i);
      const cookie=header.split(';')[0],get=route=>fetch(base+route,{headers:{cookie}});
      const bootstrap=await get(role==='cliente'?'/api/portal/bootstrap':'/api/bootstrap');assert.equal(bootstrap.status,200);
      if(zone)assert.ok((await bootstrap.json()).chamados.every(c=>c.zona_id===zone));
      if(role==='tecnico'||role==='cliente')assert.equal((await get('/api/usuarios')).status,403);
      assert.equal((await fetch(base+'/api/auth/logout',{method:'POST',headers:{cookie}})).status,200);
      assert.equal((await get('/api/bootstrap')).status,401);
    }
  });
});
test('não autentica conta arbitrária, desativada, identidade alterada ou origem externa',async()=>{
  await withApp(db,{quickDemo:true},async({post})=>{
    for(const login of ['ana.capital',"' OR 1=1 --",'__proto__',{},null])assert.equal((await post({login})).status,400);
    assert.equal((await post({login:'administrativo'},{origin:'https://origem-externa.example'})).status,403);
    await db.query("UPDATE pessoas SET ativo=false WHERE matricula='TK-CAP-001'");
    try{assert.equal((await post({login:'tecnico.capital'})).status,404);}finally{await db.query("UPDATE pessoas SET ativo=true WHERE matricula='TK-CAP-001'");}
    await db.query("UPDATE pessoas SET role='supervisor' WHERE matricula='TK-CAP-001'");
    try{assert.equal((await post({login:'tecnico.capital'})).status,404);}finally{await db.query("UPDATE pessoas SET role='tecnico' WHERE matricula='TK-CAP-001'");}
  });
});
test('limita tentativas de acesso sem senha',async()=>{
  await withApp(db,{quickDemo:true},async({post})=>{
    for(let i=0;i<60;i++)assert.equal((await post({login:'inexistente'})).status,400);
    assert.equal((await post({login:'administrativo'})).status,429);
  });
});
