import{test}from'node:test';import assert from'node:assert/strict';import fs from'node:fs';
const schema=name=>JSON.parse(fs.readFileSync('schemas/'+name+'.json','utf8'));
// Baseline semantics expressed without the former ambiguous regular expression.
function acceptedBefore(value,{empty=false,excludeAngles=false}={}){
 if(value==='')return empty;
 if(/[\s]/.test(value)||(excludeAngles&&/[<>]/.test(value)))return false;
 const at=value.indexOf('@');if(at<1||at!==value.lastIndexOf('@'))return false;
 const domain=value.slice(at+1);return domain.length>=3&&domain.slice(1,-1).includes('.');
}
const patterns=[{source:()=>schema('calendly-connection').properties.providerEmail.pattern,options:{}},{source:()=>schema('directory-update').properties.profile.properties.publicEmail.pattern,options:{empty:true}},{source:()=>schema('invitation-create').properties.email.pattern,options:{excludeAngles:true}}];
test('linear email patterns preserve the previous accepted language across bounded adversarial inputs',()=>{
 const checks=patterns.map(({source,options})=>({regex:new RegExp(source()),options})),alphabet=['a','.','@',' ','<','>','\n','é','😀'];
 function visit(value,depth){for(const{regex,options}of checks)assert.equal(regex.test(value),acceptedBefore(value,options),JSON.stringify({value,options}));if(depth)for(const letter of alphabet)visit(value+letter,depth-1);}
 visit('',5);
});
test('long repeated-dot, whitespace and missing-separator inputs reject through generated length bounds',async()=>{
 const validate=(await import('../validators/invitation-create.mjs')).default;
 for(const email of ['a@'+'.'.repeat(100000),'a'.repeat(100000), 'a@'+'.'.repeat(100000)+' '])assert.equal(validate({email,role:'receptionist',requestId:'synthetic-security-request'}),false);
 for(const{source}of patterns){const regex=new RegExp(source());assert.equal(regex.test('a@'+'.'.repeat(10000)+' '),false);}
});
