// One repeatable verification path for local development and CI.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const npm=process.platform==='win32'?'npm.cmd':'npm';
const dart=process.env.BOOKWELL_DART_BIN||'dart';
function run(command,args,cwd=root){const result=spawnSync(command,args,{cwd,stdio:'inherit',env:process.env});if(result.error)throw result.error;if(result.status!==0)process.exit(result.status??1);}
for(const script of ['validate','generate'])run(npm,['run',script]);
run(npm,['ci','--ignore-scripts','--prefix','clients/typescript']);
run(npm,['run','build','--prefix','clients/typescript']);
run(npm,['run','package:client']);
run(process.execPath,['--test',...fs.readdirSync(path.join(root,'test')).filter(name=>name.endsWith('.test.mjs')).map(name=>'test/'+name)]);
const client=path.join(root,'clients/dart');
for(const args of [['pub','get','--enforce-lockfile'],['run','build_runner','build'],['analyze','lib'],['test','contract_test']])run(dart,args,client);
