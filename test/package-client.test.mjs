import test from 'node:test';import assert from 'node:assert/strict';
import {AccountApi,Configuration} from '@aladdin/bookwell-contract/client';
test('pinned Git package exports a portable runtime without build/install scripts',async()=>{
 let request;const client=new AccountApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>'synthetic-token',fetchApi:async(url,init)=>{request={url,init};return new Response(JSON.stringify({id:1,name:'مستخدم',email:'synthetic@example.invalid',phone:'',language:'ar'}),{headers:{'content-type':'application/json'}});}}));
 const result=await client.updateProfile({profileUpdate:{name:'مستخدم',phone:'',language:'ar'}});assert.equal(result.language,'ar');assert.equal(request.url,'https://api.example.invalid/v1/me');assert.equal(request.init.headers.Authorization,'Bearer synthetic-token');assert.equal(JSON.parse(request.init.body).name,'مستخدم');
});
