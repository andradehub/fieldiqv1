import { createDatabase } from '../server/db.mjs';
import { createApp } from '../server/app.mjs';
let application;
export default async function handler(req,res){
  if(!application)application=createDatabase().then(createApp).catch(error=>{application=undefined;const code=/^[A-Z0-9_]{2,50}$/.test(error.code??'')?error.code:'INICIALIZACAO';console.error('Falha na inicialização FieldIQ:',code);throw error;});
  try{return (await application)(req,res);}
  catch{res.statusCode=503;res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json');res.end(JSON.stringify({error:'Banco indisponível. Verifique a configuração do PostgreSQL no servidor.'}));}
}
