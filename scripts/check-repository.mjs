import {readFile,stat} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const projectRoot=fileURLToPath(new URL('../',import.meta.url));

export function privateFile(file){
  const name=file.replaceAll('\\','/');
  if(/(^|\/)(node_modules|\.fieldiq|\.vercel|test-results|backups?)(\/|$)/i.test(name))return true;
  if(/(^|\/)\.env(?:\..+)?$/i.test(name)&&name!=='.env.example')return true;
  if(/\.(pem|key|p12|pfx|db|sqlite3?|dump|backup)$/i.test(name))return true;
  return /(^|\/)(auth|credentials|service-account)(?:\.[^.]+)?\.json$/i.test(name);
}

function headings(markdown){
  const found=new Set(),counts=new Map();let fence=false;
  for(const line of markdown.split(/\r?\n/)){
    if(/^\s*(```|~~~)/.test(line)){fence=!fence;continue;}
    const match=!fence&&line.match(/^#{1,6}\s+(.+?)\s*#*$/);if(!match)continue;
    const slug=match[1].toLowerCase().replace(/<[^>]*>/g,'').replace(/[^\p{L}\p{N}\p{M}\s_-]/gu,'').replace(/\s/g,'-');
    const count=counts.get(slug)??0;counts.set(slug,count+1);found.add(slug+(count?'-'+count:''));
  }
  return found;
}

export async function checkFiles(root,files){
  const issues=[],documents=new Map();
  for(const file of files){
    if(privateFile(file)){issues.push({file,reason:'Arquivo privado não deve ser versionado.'});continue;}
    if(!file.endsWith('.md'))continue;
    try{documents.set(path.resolve(root,file),await readFile(path.resolve(root,file),'utf8'));}
    catch(error){if(error.code!=='ENOENT')throw error;}
  }
  for(const [source,markdown]of documents){
    let fence=false,lineNumber=0;
    for(const line of markdown.split(/\r?\n/)){
      lineNumber++;if(/^\s*(```|~~~)/.test(line)){fence=!fence;continue;}if(fence)continue;
      for(const match of line.matchAll(/\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+"[^"]*")?\)/g)){
        const value=match[1].replace(/^<|>$/g,'');if(/^[a-z][a-z\d+.-]*:/i.test(value)||value.startsWith('//'))continue;
        const hash=value.indexOf('#'),location=(hash<0?value:value.slice(0,hash)).split('?')[0];let target,anchor;
        try{target=location?path.resolve(location.startsWith('/')?root:path.dirname(source),decodeURIComponent(location).replace(/^\//,'')):source;anchor=hash<0?'':decodeURIComponent(value.slice(hash+1));}
        catch{issues.push({file:path.relative(root,source),line:lineNumber,reason:'Link local inválido.'});continue;}
        const relative=path.relative(root,target);
        if(relative.startsWith('..'+path.sep)||relative==='..'||path.isAbsolute(relative)){issues.push({file:path.relative(root,source),line:lineNumber,reason:'Link sai da pasta do repositório.'});continue;}
        try{await stat(target);}catch{issues.push({file:path.relative(root,source),line:lineNumber,reason:'Destino local não encontrado: '+location});continue;}
        if(anchor&&target.endsWith('.md')){
          const text=documents.get(target)??await readFile(target,'utf8');
          if(!headings(text).has(anchor))issues.push({file:path.relative(root,source),line:lineNumber,reason:'Seção não encontrada: '+value});
        }
      }
    }
  }
  return issues;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const result=spawnSync('git',['ls-files','-z','--cached','--others','--exclude-standard'],{cwd:projectRoot,encoding:'utf8'});
  if(result.status!==0){console.error('Não foi possível listar os arquivos do Git.');process.exitCode=1;}
  else{
    const files=[...new Set(result.stdout.split('\0').filter(Boolean))],issues=await checkFiles(projectRoot,files);
    for(const issue of issues)console.error(`${issue.file}${issue.line?':'+issue.line:''}: ${issue.reason}`);
    if(issues.length)process.exitCode=1;else console.log(`Arquivos privados e links locais conferidos em ${files.length} arquivos.`);
  }
}
