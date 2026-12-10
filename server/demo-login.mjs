import {insist} from './permissions.mjs';

// Only these fictitious seed accounts can be reached without a password.
const accounts = new Map([
  ['tecnico.capital',['TK-CAP-001','tecnico']],
  ['tecnico.interior',['TK-INT-001','tecnico']],
  ['supervisor.capital',['TK-CAP-SUP-01','supervisor']],
  ['supervisor.interior',['TK-INT-SUP-01','supervisor']],
  ['administrativo',['ADM-DEMO-001','administrativo']],
  ['cliente.barra',['CLI-DEMO-001','cliente']]
]);

export function registerDemoLogin(api,db,{enabled,issueSession}) {
  const attempts = new Map();
  api.post('/auth/demo',async(req,res)=>{
    insist(enabled,404,'Acesso de demonstração indisponível.');
    const now=Date.now(),key=req.ip;
    for(const [ip,value] of attempts)if(value.until<=now)attempts.delete(ip);
    const record=attempts.get(key)??{count:0,until:now+15*60000};
    insist(record.count<60&&attempts.size<10000,429,'Muitos acessos de demonstração. Aguarde alguns minutos.');
    attempts.set(key,{...record,count:record.count+1});
    const login=req.body.login,account=accounts.get(login);
    insist(account,400,'Escolha uma das contas de demonstração.');
    const {rows}=await db.query('SELECT * FROM pessoas WHERE matricula=$1 AND login=$2 AND role=$3 AND ativo',[account[0],login,account[1]]);
    insist(rows.length,404,'Esta conta de demonstração está indisponível.');
    await issueSession(res,rows[0]);
  });
}
