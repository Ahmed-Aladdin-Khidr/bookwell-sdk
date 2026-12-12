import test from 'node:test';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);const {AccountApi,Configuration,ResponseError}=require('../clients/typescript/dist/index.js');
test('generated account client sends bearer identity and parses the shared wire model',async()=>{
 let call;const payload={user:{id:1,name:'QA',email:'qa@example.invalid',phone:'',language:'en'},clinics:[]};
 const api=new AccountApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=> 'synthetic-token',fetchApi:async(url,options)=>{call={url,options};return Response.json(payload);}}));
 assert.deepEqual(await api.getAccount(),payload);assert.equal(call.url,'https://api.example.invalid/v1/me');assert.equal(call.options.headers.Authorization,'Bearer synthetic-token');
});
test('authorization failures remain errors instead of becoming an empty account',async()=>{
 const api=new AccountApi(new Configuration({fetchApi:async()=>Response.json({code:'sign_in_required',requestId:'test'},{status:401})}));
 await assert.rejects(api.getAccount(),error=>error instanceof ResponseError&&error.response.status===401);
});
