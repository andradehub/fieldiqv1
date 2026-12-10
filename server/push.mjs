import {randomBytes} from 'node:crypto';
import {insist} from './permissions.mjs';
import {pushConfiguration,validSubscription} from './push-store.mjs';
import {notify} from './notifications.mjs';
import {deliverPush} from './push-delivery.mjs';
export function registerPushRoutes(api,db,{send}={}){
  api.get('/push/config',async(req,res)=>{
    const config=pushConfiguration(),total=(await db.query('SELECT count(*)::int AS n FROM inscricoes_push WHERE usuario_matricula=$1 AND chave_publica=$2',[req.user.matricula,config.publicKey])).rows[0].n;
    res.json({disponivel:config.enabled,chave_publica:config.publicKey,dispositivos:total});
  });
  api.post('/push/estado',async(req,res)=>{
    insist(typeof req.body.endpoint==='string'&&req.body.endpoint.length<=4096,400,'Inscrição inválida.');
    const config=pushConfiguration(),row=(await db.query('SELECT vinculo FROM inscricoes_push WHERE endpoint=$1 AND usuario_matricula=$2 AND chave_publica=$3',[req.body.endpoint,req.user.matricula,config.publicKey])).rows[0];
    res.json({ativo:Boolean(row),vinculo:row?.vinculo??null});
  });
  api.post('/push/inscricoes',async(req,res)=>{
    const config=pushConfiguration();insist(config.enabled,503,'Os avisos no celular ainda precisam de configuração pela empresa.');
    insist(req.body.chave_publica===config.publicKey,409,'A configuração mudou. Desative e ative os avisos novamente.');
    const sub=validSubscription(req.body);
    const result=await db.transaction(async tx=>{
      await tx.query('SELECT matricula FROM pessoas WHERE matricula=$1 FOR UPDATE',[req.user.matricula]);
      const previous=(await tx.query('SELECT id,usuario_matricula,vinculo FROM inscricoes_push WHERE endpoint=$1',[sub.endpoint])).rows[0];
      insist(!previous||previous.usuario_matricula===req.user.matricula,409,'Reative os avisos neste navegador para vincular sua conta.');
      await tx.query('DELETE FROM inscricoes_push WHERE usuario_matricula=$1 AND chave_publica<>$2',[req.user.matricula,config.publicKey]);
      const count=(await tx.query('SELECT count(*)::int AS n FROM inscricoes_push WHERE usuario_matricula=$1',[req.user.matricula])).rows[0].n;
      insist(previous||count<10,409,'Limite de dez dispositivos atingido. Desative avisos em um dispositivo antigo.');
      return (await tx.query(`INSERT INTO inscricoes_push(usuario_matricula,endpoint,p256dh,auth,chave_publica,vinculo) VALUES ($1,$2,$3,$4,$5,$6)
        ON CONFLICT(endpoint) DO UPDATE SET p256dh=EXCLUDED.p256dh,auth=EXCLUDED.auth RETURNING id,vinculo`,[req.user.matricula,sub.endpoint,sub.p256dh,sub.auth,config.publicKey,previous?.vinculo??randomBytes(24).toString('hex')])).rows[0];
    });res.status(201).json(result);
  });
  api.delete('/push/inscricoes',async(req,res)=>{
    insist(typeof req.body.endpoint==='string'&&req.body.endpoint.length<=4096,400,'Inscrição inválida.');
    await db.query('DELETE FROM inscricoes_push WHERE endpoint=$1 AND usuario_matricula=$2',[req.body.endpoint,req.user.matricula]);res.json({ok:true});
  });
  api.post('/push/teste',async(req,res)=>{
    insist(pushConfiguration().enabled,503,'Os avisos no celular ainda precisam de configuração.');
    const id=await db.transaction(async tx=>{
      await tx.query('SELECT matricula FROM pessoas WHERE matricula=$1 FOR UPDATE',[req.user.matricula]);
      insist((await tx.query('SELECT id FROM inscricoes_push WHERE usuario_matricula=$1',[req.user.matricula])).rows.length,409,'Ative os avisos em um dispositivo primeiro.');
      insist(!(await tx.query("SELECT id FROM notificacoes WHERE usuario_matricula=$1 AND tipo='push_teste' AND criado_em>now()-interval '1 minute'",[req.user.matricula])).rows.length,429,'Aguarde um minuto entre testes.');
      const [id]=await notify(tx,{usuarios:[req.user.matricula],ator:req.user.matricula,zona:req.user.zona_id,tipo:'push_teste',titulo:'Teste de notificação do FieldIQ',mensagem:'Um aviso de teste foi solicitado para seus dispositivos cadastrados.',chave:'push-teste:'+req.user.matricula+':'+Math.floor(Date.now()/60000)});
      return id;
    });
    // Commit first; send only this user's newly-created test, never the backlog.
    insist(Number.isInteger(id)&&id>0,409,'Não foi possível criar o teste. Confira se a conta continua ativa.');
    const result=await deliverPush(db,{send,notificationId:id,limit:10});
    const pending=(await db.query("SELECT count(*)::int AS n FROM entregas_push WHERE notificacao_id=$1 AND estado IN ('pendente','enviando')",[id])).rows[0].n;
    const accepted=result.enviadas>0;
    res.json({ok:true,envio:accepted?'aceito':pending?'pendente':'nao_confirmado',mensagem:accepted?'O serviço de notificações aceitou o teste. Confira o aviso no celular; essa confirmação não comprova a exibição no aparelho.':pending?'O serviço ainda não aceitou o teste. Uma nova tentativa ficou na fila para a rotina automática.':'Não foi possível confirmar o envio. Desative e ative os avisos neste dispositivo e tente novamente.'});
  });
}
