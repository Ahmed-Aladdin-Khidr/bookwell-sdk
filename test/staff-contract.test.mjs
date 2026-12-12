import test from 'node:test';
import assert from 'node:assert/strict';
import validateCreate from '../validators/invitation-create.mjs';
import validateAccept from '../validators/invitation-accept.mjs';
import {StaffApi,Configuration} from '@aladdin/bookwell-contract/client';
test('staff invitations accept only bounded email, staff role and request identity',()=>{
 const body={email:'synthetic@example.invalid',role:'practitioner',requestId:'synthetic-request-0001'};
 assert.equal(validateCreate(body),true);
 for(const extra of [{role:'owner'},{role:'patient'},{isOwner:true},{clinicId:2},{email:'bad\n@example.invalid'},{email:'x'.repeat(255)},{requestId:'short'}])assert.equal(validateCreate({...body,...extra}),false);
 assert.equal(validateAccept({token:'a'.repeat(43)}),true);
 for(const body of [{token:'short'},{token:'a'.repeat(43),email:'other@example.invalid'},{token:'a'.repeat(42)+'!'}])assert.equal(validateAccept(body),false);
});
test('generated staff client sends the private token in an authenticated POST body',async()=>{
 let sent;
 const api=new StaffApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=> 'synthetic-token',fetchApi:async(url,options)=>{sent={url,options};return Response.json({clinicId:1,name:'Synthetic',slug:'synthetic',timezone:'UTC',role:'receptionist',isOwner:false});}}));
 const token='a'.repeat(43),membership=await api.acceptInvitation({invitationAccept:{token}});
 assert.equal(sent.url,'https://api.example.invalid/v1/invitations/accept');assert.equal(sent.options.method,'POST');assert.equal(sent.options.headers.Authorization,'Bearer synthetic-token');assert.deepEqual(JSON.parse(sent.options.body),{token});assert.equal(membership.role,'receptionist');
});

test('recipient previews the verified clinic before accepting, without a mutation request',async()=>{
 let call;
 const api=new StaffApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=> 'synthetic-token',fetchApi:async(url,options)=>{call={url,options};return Response.json({clinicId:1,clinicName:'Synthetic clinic',role:'receptionist',expiresAt:1800000000000,status:'pending'});}}));
 const preview=await api.previewInvitation({invitationAccept:{token:'a'.repeat(43)}});
 assert.equal(call.url,'https://api.example.invalid/v1/invitations/preview');assert.equal(call.options.method,'POST');assert.equal(preview.clinicName,'Synthetic clinic');assert.equal(preview.status,'pending');
});
