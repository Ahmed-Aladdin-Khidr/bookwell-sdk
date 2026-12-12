import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
test('Git package validators narrow unknown input without becoming any',()=>{
 const file=new URL('../.validator-types-'+randomUUID()+'.mts',import.meta.url);
 try{
  fs.writeFileSync(file,`import validate from '@aladdin/bookwell-contract/validators/directory-update';
import clinic from '@aladdin/bookwell-contract/validators/clinic-create';
declare const input: unknown;
// @ts-expect-error Unvalidated input is unknown.
input.published;
if(validate(input)) {
 const publication: boolean=input.published;
 const name: string|undefined=input.profile?.name;
 // @ts-expect-error Validation cannot invent private membership fields.
 input.memberships;
}
if(clinic(input)){const request: string=input.requestId;}
`);
  const result=spawnSync(process.execPath,['clients/typescript/node_modules/typescript/bin/tsc','--noEmit','--strict','--skipLibCheck','--target','ES2022','--module','NodeNext','--moduleResolution','NodeNext',file.pathname],{encoding:'utf8'});
  assert.equal(result.status,0,result.stdout+result.stderr);
 }finally{fs.rmSync(file,{force:true});}
});
