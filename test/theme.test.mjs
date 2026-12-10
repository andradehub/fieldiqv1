import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../fieldiqarchives/public/assets/js/theme.js',import.meta.url),'utf8');
function setup({saved=null,dark=false,blocked=false}={}){
  const events={},mediaEvents={},docEvents={},attributes={},root={dataset:{}},stored=new Map([['fieldiq-theme',saved]]);
  const button={setAttribute:(key,value)=>{attributes[key]=value;}},system={matches:dark,addEventListener:(key,handler)=>{mediaEvents[key]=handler;}};
  const localStorage={getItem:key=>{if(blocked)throw Error('Storage blocked');return stored.get(key);},setItem:(key,value)=>{if(blocked)throw Error('Storage blocked');stored.set(key,value);}};
  const document={documentElement:root,querySelector:()=>({setAttribute(){}}),querySelectorAll:()=>[button],addEventListener:(key,handler)=>{docEvents[key]=handler;}};
  const window={addEventListener:(key,handler)=>{events[key]=handler;},dispatchEvent(){}};
  runInNewContext(source,{document,window,localStorage,matchMedia:()=>system,Event:class{}});
  const click=()=>docEvents.click({target:{closest:()=>button}});
  return {root,stored,system,mediaEvents,events,attributes,click};
}
test('tema inicial respeita o sistema, acompanha mudanças e ignora valores inválidos',()=>{
  const context=setup({saved:'invalido',dark:true});assert.equal(context.root.dataset.theme,'dark');
  context.system.matches=false;context.mediaEvents.change();assert.equal(context.root.dataset.theme,'light');
});
test('escolha explícita persiste e prevalece sobre o sistema; abas sincronizam',()=>{
  const context=setup({saved:'light',dark:true});assert.equal(context.root.dataset.theme,'light');
  context.click();assert.equal(context.stored.get('fieldiq-theme'),'dark');assert.equal(context.attributes['aria-pressed'],'true');
  context.system.matches=false;context.mediaEvents.change();assert.equal(context.root.dataset.theme,'dark');
  context.events.storage({key:'fieldiq-theme',newValue:'light'});assert.equal(context.root.dataset.theme,'light');
  context.events.storage({key:'fieldiq-theme',newValue:null});assert.equal(context.root.dataset.theme,'light');
});
test('bloqueio do armazenamento não impede alternar a aparência',()=>{
  const context=setup({blocked:true});context.click();assert.equal(context.root.dataset.theme,'dark');
  context.click();assert.equal(context.root.dataset.theme,'light');
});
