import {syncVersion} from './sync-version.mjs';
import {spawnSync} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';
await syncVersion(process.cwd());
const result=spawnSync(process.execPath,['node_modules/@openapitools/openapi-generator-cli/main.js','generate'],{stdio:'inherit'});
if(result.status!==0)process.exit(result.status||1);
// Canonical whitespace is a deterministic generator step, not a hand edit.
function normalize(directory){for(const item of fs.readdirSync(directory,{withFileTypes:true})){
 if(item.name.startsWith('.')||['node_modules','build','dist'].includes(item.name))continue;
 const target=path.join(directory,item.name);
 if(item.isDirectory())normalize(target);
 else if(/\.(?:ts|dart|md|yaml|yml|json)$/.test(item.name)){const value=fs.readFileSync(target,'utf8');fs.writeFileSync(target,value.split('\n').map(line=>line.trimEnd()).join('\n').trimEnd()+'\n');}
}}
normalize('clients');

const validators=spawnSync(process.execPath,['tools/generate-validators.mjs'],{stdio:'inherit'});
if(validators.status!==0)process.exit(validators.status||1);
