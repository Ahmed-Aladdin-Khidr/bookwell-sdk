import test from 'node:test';
import assert from 'node:assert/strict';
import validateCreate from '../validators/slot-create.mjs';
import validatePublic from '../validators/public-slot-page.mjs';
import validateManaged from '../validators/managed-slot-page.mjs';
import {AvailabilityApi, Configuration} from '@aladdin/bookwell-contract/client';
const id='11111111-1111-4111-8111-111111111111';
const slot={id,publicName:'Synthetic clinician',publicNameAr:'ممارس تجريبي',startsAt:1800000000000,endsAt:1800001800000,kind:'clinic'};
const input={practitionerId:12,publicName:slot.publicName,publicNameAr:slot.publicNameAr,startsAt:slot.startsAt,durationMinutes:30,kind:'clinic',confirmPublic:true,requestId:'synthetic-slot-request-01'};
test('slot creation requires explicit public labels, consent, bounded duration and idempotency',()=>{
 assert.equal(validateCreate(input),true);
 for(const value of [{...input,confirmPublic:false},{...input,publicName:''},{...input,durationMinutes:6},{...input,durationMinutes:185},{...input,startsAt:9007199254740992},{...input,practitionerId:0},{...input,requestId:'short'},{...input,patientEmail:'private@example.invalid'}]) assert.equal(validateCreate(value),false);
 const {confirmPublic,...missing}=input;assert.equal(validateCreate(missing),false);
});
test('public availability cannot expose account, booking or patient fields and pages are bounded',()=>{
 assert.equal(validatePublic({slots:[slot],nextAfter:null}),true);
 for(const extra of [{practitionerId:12},{patientId:2},{email:'private@example.invalid'},{bookingId:'private'},{status:'booked'}]) assert.equal(validatePublic({slots:[{...slot,...extra}],nextAfter:null}),false);
 assert.equal(validatePublic({slots:Array(51).fill(slot),nextAfter:null}),false);
 assert.equal(validatePublic({slots:[slot],nextAfter:'https://private.invalid'}),false);
 assert.equal(validateManaged({slots:[{...slot,practitionerId:12,status:'open'}],nextAfter:null}),true);
});
test('generated public availability reads never request a bearer identity',async()=>{
 let tokens=0,sent;
 const api=new AvailabilityApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{tokens++;return 'private';},fetchApi:async(url,options)=>{sent={url,options};return Response.json({slots:[slot],nextAfter:null});}}));
 const page=await api.listPublicSlots({slug:'clinic-'+id,from:slot.startsAt,limit:20});
 assert.equal(tokens,0);assert.equal(sent.options.headers.Authorization,undefined);assert.equal(page.slots[0].publicNameAr,slot.publicNameAr);assert.equal(new URL(sent.url).pathname,'/v1/directory/clinic-'+id+'/availability');assert.equal(new URL(sent.url).searchParams.get('from'),String(slot.startsAt));
});
test('generated slot mutations keep private clinic IDs in the authenticated route and preserve input',async()=>{
 const calls=[];
 const api=new AvailabilityApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=> 'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json({...slot,practitionerId:12,status:options.method==='DELETE'?'cancelled':'open'});}}));
 await api.createSlot({clinicId:7,slotCreate:input});await api.cancelSlot({clinicId:7,slotId:id});
 assert.equal(calls[0].url,'https://api.example.invalid/v1/clinics/7/slots');assert.equal(calls[0].options.headers.Authorization,'Bearer synthetic-token');assert.deepEqual(JSON.parse(calls[0].options.body),input);assert.equal(calls[1].options.method,'DELETE');assert.equal(calls[1].options.body,undefined);
});

test('generated exact public slot lookup never reads a bearer token or requires page scanning',async()=>{
 let reads=0,sent;const api=new AvailabilityApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{reads++;return 'private';},fetchApi:async(url,options)=>{sent={url,options};return Response.json(slot);}}));
 const result=await api.getPublicSlot({slug:'clinic-'+id,slotId:id});assert.equal(result.id,id);assert.equal(reads,0);assert.equal(sent.options.headers.Authorization,undefined);assert.equal(sent.url,'https://api.example.invalid/v1/directory/clinic-'+id+'/availability/'+id);
});
