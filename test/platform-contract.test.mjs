import test from 'node:test';
import assert from 'node:assert/strict';
import validateAccess from '../validators/platform-access.mjs';
import validateOverview from '../validators/platform-overview.mjs';
import validateClinic from '../validators/platform-clinic.mjs';
import validatePage from '../validators/platform-clinic-page.mjs';
import validateUpdate from '../validators/platform-moderation-update.mjs';
import validateAudit from '../validators/platform-audit-page.mjs';
import {PlatformApi,Configuration} from '@aladdin/bookwell-contract/client';
const clinic={clinicId:7,name:'Synthetic clinic',slug:'synthetic-clinic',timezone:'Africa/Cairo',published:true,moderationStatus:'active',moderationVersion:0};
const update={status:'paused',reason:'quality_review',expectedVersion:0,requestId:'synthetic-request-0001'};
const overview={registeredAccounts:0,clinics:1,publishedClinics:1,pausedClinics:0,scheduledAppointments:0,checkedInAppointments:0,usageEventsLast24Hours:0,generatedAt:1800000000000};
test('platform projections cannot acquire contacts, tokens, infrastructure or patient details',()=>{
 assert.equal(validateAccess({role:'platform_admin'}),true);
 assert.equal(validateAccess({role:'owner'}),false);
 assert.equal(validateOverview(overview),true);
 assert.equal(validateClinic(clinic),true);
 assert.equal(validatePage({clinics:[clinic],nextAfter:null}),true);
 for(const key of ['email','firebaseUid','patients','staff','apiKey','password','notes']){
  assert.equal(validateClinic({...clinic,[key]:'PRIVATE'}),false);
  assert.equal(validateOverview({...overview,[key]:'PRIVATE'}),false);
 }
 assert.equal(validatePage({clinics:Array(101).fill(clinic),nextAfter:null}),false);
 assert.equal(validateOverview({...overview,registeredAccounts:-1}),false);
 assert.equal(validateOverview({...overview,clinics:Number.MAX_SAFE_INTEGER+1}),false);
});
test('moderation accepts only bounded categorical, versioned and idempotent input',()=>{
 assert.equal(validateUpdate(update),true);
 for(const value of [{...update,actorUid:'PRIVATE'},{...update,isOwner:true},{...update,reason:'free patient text'},{...update,status:'deleted'},{...update,expectedVersion:-1},{...update,expectedVersion:Number.MAX_SAFE_INTEGER},{...update,requestId:'short'},{...update,requestId:'contains space 0000'}])assert.equal(validateUpdate(value),false);
 const entry={id:1,clinicId:7,actorKey:'a'.repeat(64),status:'paused',reason:'quality_review',version:1,occurredAt:1800000000000};
 assert.equal(validateAudit({entries:[entry],nextAfter:null}),true);
 assert.equal(validateAudit({entries:[{...entry,email:'PRIVATE'}],nextAfter:null}),false);
 assert.equal(validateAudit({entries:[{...entry,actorKey:'raw-uid'}],nextAfter:null}),false);
});
test('generated platform operations authenticate individually and never submit client authority',async()=>{
 const calls=[];let reads=0;
 const api=new PlatformApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{reads++;return 'synthetic-token';},fetchApi:async(url,options)=>{
  calls.push({url,options});
  if(url.endsWith('/access'))return Response.json({role:'platform_admin'});
  if(url.endsWith('/overview'))return Response.json(overview);
  if(options.method==='PATCH')return Response.json({...clinic,moderationStatus:'paused',moderationVersion:1});
  return Response.json(url.includes('/audit')?{entries:[],nextAfter:null}:{clinics:[clinic],nextAfter:null});
 }}));
 assert.equal((await api.getPlatformAccess()).role,'platform_admin');
 assert.equal((await api.getPlatformOverview()).clinics,1);
 assert.equal((await api.getPlatformClinics({after:2,limit:10})).clinics.length,1);
 assert.equal((await api.updatePlatformClinicModeration({clinicId:7,platformModerationUpdate:update})).moderationVersion,1);
 await api.getPlatformAudit({after:3,limit:10});
 assert.equal(reads,5);assert.ok(calls.every(call=>call.options.headers.Authorization==='Bearer synthetic-token'));
 assert.equal(calls[3].url,'https://api.example.invalid/v1/platform/clinics/7/moderation');
 assert.deepEqual(JSON.parse(calls[3].options.body),update);
 assert.equal(new URL(calls[2].url).searchParams.get('after'),'2');
 assert.equal(new URL(calls[4].url).searchParams.get('after'),'3');
});
