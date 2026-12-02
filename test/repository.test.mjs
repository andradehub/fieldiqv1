import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {privateFile,checkFiles} from '../scripts/check-repository.mjs';

test('publicação recusa caminhos privados, mesmo se forem adicionados à força no Git',()=>{
  for(const file of ['.env','.env.local','example/.env','.fieldiq/data/PG_VERSION','.vercel/project.json','test-results/auth.json','backup/export.sql','server/credentials.json','private.key','database.dump','data.sqlite3'])assert.equal(privateFile(file),true,file);
  for(const file of ['.env.example','server/auth.mjs','server/seed.mjs','database/001-schema.sql','SECURITY.md','test/auth.test.mjs'])assert.equal(privateFile(file),false,file);
});

test('documentação aceita links relativos, títulos repetidos e acentos; recusa arquivo e seção ausentes',async()=>{
  const root=await mkdtemp(path.join(os.tmpdir(),'fieldiq-docs-'));
  try{
    await mkdir(path.join(root,'docs'));await writeFile(path.join(root,'docs','guia.md'),'# Configuração\n\n## Testes\n\n## Testes\n');
    await writeFile(path.join(root,'README.md'),'# Projeto\n\n[Guia](docs/guia.md#configuração)\n[Repetido](docs/guia.md#testes-1)\n[Externo](https://example.com)\n');
    assert.deepEqual(await checkFiles(root,['README.md','docs/guia.md']),[]);
    await writeFile(path.join(root,'README.md'),'[Ausente](docs/ausente.md)\n[Seção](docs/guia.md#ausente)\n[Fora](../fora.md)\n');
    const issues=await checkFiles(root,['README.md','docs/guia.md']);assert.equal(issues.length,3);assert.ok(issues.some(i=>i.reason.includes('Destino local')));assert.ok(issues.some(i=>i.reason.includes('Seção')));assert.ok(issues.some(i=>i.reason.includes('sai')));
  }finally{await rm(root,{recursive:true,force:true});}
});
