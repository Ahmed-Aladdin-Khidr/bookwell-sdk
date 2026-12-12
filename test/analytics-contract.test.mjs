import test from 'node:test';
import assert from 'node:assert/strict';
import validate from '../validators/usage-batch.mjs';
const event={id:'3d990010-a230-4d80-a123-112233445566',session:'4d990010-a230-4d80-a123-112233445566',event:'tutorial_step',screen:'clinic',outcome:'success',duration:1200,platform:'web',device:'mobile',language:'ar',mode:'browser',action:'tutorial',step:2};
test('all supported clients emit bounded categorical tutorial events',()=>{
 for(const platform of ['web','android','ios'])assert.equal(validate({events:[{...event,platform,mode:platform==='web'?'pwa':'native'}]}),true);
 for(const step of [0,13])assert.equal(validate({events:[{...event,step}]}),false);
 assert.equal(validate({events:Array.from({length:21},()=>event)}),false);
});
test('collector contract rejects identity, entered text and arbitrary action values',()=>{
 for(const extra of [{email:'person@example.invalid'},{patientId:1},{url:'https://example.invalid/private'},{text:'entered value'},{action:'arbitrary'}])assert.equal(validate({events:[{...event,...extra}]}),false);
 assert.equal(validate({events:[{...event,duration:300001}]}),false);
 assert.equal(validate({events:[{...event,session:'account-123'}]}),false);
 assert.equal(validate({events:[event],email:'person@example.invalid'}),false);
});
