import {getTicket,canEdit,insist,integer,text} from './permissions.mjs';
export function registerPartRoutes(api,db){
 api.get('/chamados/:id/pecas',async(req,res)=>{
  const c=await getTicket(db,req.params.id,req.user);
  const {rows}=await db.query('SELECT m.id,m.nome,m.quantidade,m.solicitado_em,p.nome AS solicitado_por FROM pecas_solicitadas m JOIN pessoas p ON p.matricula=m.solicitado_por WHERE m.chamado_id=$1 ORDER BY m.id',[c.id]);
  res.json({pecas:rows});
 });
 api.post('/chamados/:id/pecas',async(req,res)=>{
  insist(Array.isArray(req.body.itens)&&req.body.itens.length>0&&req.body.itens.length<=20,400,'Informe de uma a vinte peças por vez.');
  const items=req.body.itens.map(item=>{insist(item&&typeof item==='object'&&Object.keys(item).every(k=>['nome','quantidade'].includes(k)),400,'Peça inválida.');return {nome:text(item.nome,'Nome da peça',200),quantidade:integer(item.quantidade,'Quantidade',1,1000000)};});
  const result=await db.transaction(async tx=>{
   const c=await getTicket(tx,req.params.id,req.user,true);
   insist(canEdit(req.user,c),403,'Apenas a equipe do chamado e a gestão podem solicitar peças.');
   insist(['aberto','em_andamento'].includes(c.status),409,'Reabra o chamado antes de solicitar peças.');
   const count=(await tx.query('SELECT count(*)::int AS n FROM pecas_solicitadas WHERE chamado_id=$1',[c.id])).rows[0].n;
   insist(count+items.length<=100,400,'Limite de cem itens por chamado.');
   for(const item of items)await tx.query('INSERT INTO pecas_solicitadas(chamado_id,nome,quantidade,solicitado_por) VALUES ($1,$2,$3,$4)',[c.id,item.nome,item.quantidade,req.user.matricula]);
   await tx.query('INSERT INTO historico_chamados(chamado_id,usuario_matricula,alteracao) VALUES ($1,$2,$3)',[c.id,req.user.matricula,'Peças solicitadas: '+items.map(i=>i.nome+' (quantidade: '+i.quantidade+')').join('; ')+'. Registro interno, sem envio à logística.']);
   await tx.query('UPDATE chamados SET revisao=revisao+1 WHERE id=$1',[c.id]);
   return {itens_adicionados:items.length};
  });res.status(201).json(result);
 });
 api.delete('/chamados/:id/pecas/:peca',async(req,res)=>{
  await db.transaction(async tx=>{
   const c=await getTicket(tx,req.params.id,req.user,true);
   insist(canEdit(req.user,c),403,'Apenas a equipe do chamado e a gestão podem revisar peças.');
   insist(['aberto','em_andamento'].includes(c.status),409,'As peças de um chamado encerrado ficam preservadas.');
   const {rows}=await tx.query('DELETE FROM pecas_solicitadas WHERE id=$1 AND chamado_id=$2 RETURNING nome,quantidade',[integer(req.params.peca,'Peça'),c.id]);insist(rows.length,404,'Peça não encontrada neste chamado.');
   await tx.query('INSERT INTO historico_chamados(chamado_id,usuario_matricula,alteracao) VALUES ($1,$2,$3)',[c.id,req.user.matricula,'Solicitação de peça removida: '+rows[0].nome+' (quantidade: '+rows[0].quantidade+').']);
   await tx.query('UPDATE chamados SET revisao=revisao+1 WHERE id=$1',[c.id]);
  });res.json({ok:true});
 });
}
