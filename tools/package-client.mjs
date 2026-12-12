// Commit portable runtime/declarations so Git consumers need no install scripts.
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import {buildSync} from 'esbuild';import {createRequire} from 'node:module';
const root=path.resolve(import.meta.dirname,'..'),client=path.join(root,'clients/typescript');
const require=createRequire(import.meta.url),tsc=require.resolve('typescript/bin/tsc',{paths:[client]});
const types=path.join(client,'types');fs.rmSync(types,{recursive:true,force:true});
const result=spawnSync(process.execPath,[tsc,path.join(client,'src/index.ts'),'--declaration','--emitDeclarationOnly','--outDir',types,'--rootDir',path.join(client,'src'),'--target','es2022','--module','esnext','--moduleResolution','bundler','--lib','es2022,dom','--skipLibCheck'],{cwd:root,stdio:'inherit'});
if(result.status!==0)process.exit(result.status??1);
buildSync({entryPoints:[path.join(client,'src/index.ts')],bundle:true,format:'esm',platform:'neutral',target:'es2022',outfile:path.join(client,'bookwell-client.mjs'),legalComments:'inline'});
console.log('Packaged the generated TypeScript client for direct pinned Git consumption.');
