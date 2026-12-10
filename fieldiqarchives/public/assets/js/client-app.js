import {api} from './core/api.js';
import {renderClientRequest} from './views/client-tracking.js';
import {esc,fmtDate} from './core/format.js';
import {icon,brandMark,button,badge,options,notice,themeControl} from './components/ui.js';
let data=null,draft={},busy=false,config={};
let openRequests=new Set();
const root=document.getElementById('client-root');
function toast(message){const node=document.getElementById('toast');node.textContent=message;node.classList.add('is-visible');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>node.classList.remove('is-visible'),5000);}
function loginView(message=''){
 data=null;openRequests=new Set();
 root.innerHTML=`<section class="client-login"><div class="login-preferences">${themeControl()}</div><a class="client-brand" href="/cliente.html">${brandMark()}<span>FieldIQ<small>PORTAL DO CLIENTE</small></span></a><h1>Seu elevador, acompanhado.</h1><p>Abra uma solicitação e acompanhe o retorno da equipe.</p><form data-client-form="login"><label class="field" for="client-login"><span class="field__label">Usuário</span><input id="client-login" name="login" required autocomplete="username"></label><label class="field" for="client-password"><span class="field__label">Senha</span><input id="client-password" name="senha" type="password" required autocomplete="current-password"></label><p class="field-error" data-error role="alert" ${message?'':'hidden'}>${esc(message)}</p><button type="submit" class="button button--brand button--full">Entrar no portal</button></form>${config.quickDemo?button('Entrar como cliente de demonstração',{action:'client-demo',tone:'secondary',name:'FlaskConical'}):''}<a href="/">Acesso da equipe interna</a></section>`;
}
function render(){
 const list=data.solicitacoes,pending=list.filter(s=>s.status==='aguardando_triagem'||s.status==='aceita'&&['aberto','em_andamento'].includes(s.chamado_status)),resolved=list.filter(s=>s.chamado_status==='resolvido');
 const row=(n,label)=>`<div class="client-metric"><strong>${n}</strong><span>${label}</span></div>`;
 root.innerHTML=`<header class="client-header"><a class="client-brand" href="/cliente.html">${brandMark()}<span>FieldIQ<small>PORTAL DO CLIENTE</small></span></a><div><span>${esc(data.user.nome)}</span><span class="client-header-actions">${themeControl()}${button('Sair',{action:'client-logout',name:'LogOut',tone:'secondary'})}</span></div></header><div class="client-workspace"><div class="client-welcome"><p class="eyebrow">SEUS LOCAIS E ATENDIMENTOS</p><h1>Acompanhe seus elevadores</h1><p>Registre o que aconteceu. Nossa equipe faz a triagem e acompanha o atendimento.</p></div><div class="client-metrics">${row(data.locais.length,'Locais vinculados')}${row(data.elevadores.length,'Elevadores')}${row(pending.length,'Solicitações pendentes')}${row(resolved.length,'Atendimentos concluídos')}</div>
 <details class="client-new panel" id="client-new"><summary>${icon('Plus',20)}Abrir nova solicitação</summary><form data-client-form="request" class="form-stack"><label class="field" for="client-elevator"><span class="field__label">Elevador *</span><span class="select-wrap"><select id="client-elevator" name="elevador_id" required>${options({'':'Selecione o elevador',...Object.fromEntries(data.elevadores.filter(e=>e.ativo).map(e=>[e.id,e.codigo+' · '+e.local_nome]))},draft.elevador_id??'')}</select>${icon('ChevronDown',16)}</span></label><label class="field" for="client-title"><span class="field__label">O que aconteceu? *</span><input id="client-title" name="titulo" maxlength="200" required value="${esc(draft.titulo??'')}" placeholder="Ex.: A porta volta a abrir no térreo"></label><label class="field" for="client-description"><span class="field__label">Detalhes do problema *</span><textarea id="client-description" name="descricao" rows="5" maxlength="10000" required placeholder="Descreva os sintomas e quando o problema começou.">${esc(draft.descricao??'')}</textarea></label>${notice('A solicitação será encaminhada à empresa para definir prioridade e equipe.','Info')}<p class="field-error" data-error role="alert" hidden></p><button type="submit" class="button button--primary">Enviar solicitação</button></form></details>
 <section class="panel client-requests"><div class="client-section-header"><h2>Minhas solicitações</h2>${button('Atualizar',{action:'client-refresh',name:'RefreshCw',tone:'quiet'})}</div>${list.length?list.map(s=>renderClientRequest(s,{open:openRequests.has(String(s.id))})).join(''):'<div class="client-empty">'+icon('Inbox',32)+'<h3>Você ainda não abriu solicitações</h3><p>Use o botão acima para comunicar um problema em um elevador vinculado à sua conta.</p></div>'}</section>
 <section class="panel client-assets"><h2>Meus locais e elevadores</h2><div>${data.locais.map(l=>`<article><h3>${esc(l.nome)}</h3><p>${esc(l.endereco)}</p><ul>${data.elevadores.filter(e=>e.local_id===l.id).map(e=>`<li>${icon('Building2',17)}<span><strong>${esc(e.codigo)}</strong><small>${esc(e.modelo)}</small></span></li>`).join('')}</ul></article>`).join('')||'<p>Nenhum local vinculado. Solicite o vínculo ao Administrativo da empresa.</p>'}</div></section></div>`;
}
async function refresh(){const current=data?.user.matricula;openRequests=new Set([...root.querySelectorAll('[data-request-details][open]')].map(n=>n.dataset.requestDetails));const next=await api('/portal/bootstrap');if(current&&data?.user.matricula!==current)return;data=next;if(!current){const first=data.solicitacoes.find(s=>s.status==='aceita');if(first)openRequests.add(String(first.id));}render();}
async function enter(login,senha,{demo=false}={}){const result=await api(demo?'/auth/demo':'/auth/login',{method:'POST',body:demo?{login}:{login,senha}});if(result.user.role!=='cliente'){location.assign('/');return;}draft={};await refresh();}
async function run(trigger,callback){if(busy)return;busy=true;if(trigger)trigger.disabled=true;try{await callback();}catch(error){if(error.status===401){draft={};loginView('Entre novamente para continuar.');}else{const form=trigger?.closest('form'),node=form?.querySelector('[data-error]');if(node){node.textContent=error.message;node.hidden=false;}else toast(error.message);}}finally{busy=false;if(trigger?.isConnected)trigger.disabled=false;}}
document.addEventListener('submit',event=>{
 const form=event.target;if(!form.dataset.clientForm)return;event.preventDefault();if(!form.reportValidity())return;
 const value=Object.fromEntries(new FormData(form));void run(event.submitter,async()=>{
  if(form.dataset.clientForm==='login')await enter(value.login,value.senha);
  else{const result=await api('/portal/solicitacoes',{method:'POST',body:{...value,elevador_id:Number(value.elevador_id)}});draft={};await refresh();toast('Solicitação #'+result.id+' enviada. Aguardando triagem da empresa.');}
 });
});
document.addEventListener('input',event=>{if(event.target.closest('[data-client-form="request"]'))draft=Object.fromEntries(new FormData(event.target.form));});
document.addEventListener('change',event=>{if(event.target.closest('[data-client-form="request"]'))draft=Object.fromEntries(new FormData(event.target.form));});
document.addEventListener('click',event=>{
 const target=event.target.closest('[data-action]');if(!target)return;
 void run(target,async()=>{
  if(target.dataset.action==='client-demo')await enter('cliente.barra',undefined,{demo:true});
  else if(target.dataset.action==='client-logout'){await api('/auth/logout',{method:'POST'});draft={};loginView();}
  else if(target.dataset.action==='client-refresh')await refresh();
  else if(target.dataset.action==='client-reminder'){await api('/portal/solicitacoes/'+target.dataset.id+'/lembrete',{method:'POST'});await refresh();toast('Lembrete registrado no painel da empresa.');}
 });
});
window.addEventListener('fieldiq:session-expired',()=>{draft={};loginView('Sua sessão expirou. Entre novamente.');});
setInterval(()=>{if(data&&!document.hidden&&!busy&&!document.getElementById('client-new')?.open)void run(null,refresh);},30000);
try{config=await api('/config');await refresh();}catch(error){loginView(error.status===401?'':error.message);}
