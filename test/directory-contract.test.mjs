import test from 'node:test';
import assert from 'node:assert/strict';
import validateUpdate from '../validators/directory-update.mjs';
import validatePage from '../validators/directory-page.mjs';
import validatePublic from '../validators/public-clinic.mjs';
import {DirectoryApi,Configuration} from '@aladdin/bookwell-contract/client';
const profile={name:'Synthetic clinic',nameAr:'عيادة تجريبية',specialty:'General medicine',specialtyAr:'طب عام',location:'Synthetic location',locationAr:'موقع تجريبي',description:'Synthetic public profile',descriptionAr:'ملف عام تجريبي',publicPhone:'',publicEmail:''};
const summary={clinicId:12,slug:'clinic-11111111-1111-4111-8111-111111111111',name:profile.name,nameAr:profile.nameAr,specialty:profile.specialty,specialtyAr:profile.specialtyAr,location:profile.location,locationAr:profile.locationAr};
test('publication request is explicit, bounded and cannot contain private account or membership fields',()=>{
 assert.equal(validateUpdate({published:false}),true);
 const update={published:true,profile,confirmPublic:true};assert.equal(validateUpdate(update),true);
 for(const invalid of [{...update,isOwner:true},{...update,clinicId:99},{...update,confirmPublic:false},{...update,profile:{...profile,patientEmail:'private@example.invalid'}},{...update,profile:{...profile,publicEmail:'name\n@example.invalid'}},{...update,profile:{...profile,description:'x'.repeat(1201)}}])assert.equal(validateUpdate(invalid),false);
});
test('public projections reject private fields, unsafe identifiers and unbounded pages',()=>{
 assert.equal(validatePage({clinics:[summary],nextAfter:null}),true);
 assert.equal(validatePage({clinics:[{...summary,email:'staff@example.invalid'}],nextAfter:null}),false);
 assert.equal(validatePage({clinics:Array(51).fill(summary),nextAfter:null}),false);
 assert.equal(validatePage({clinics:[{...summary,clinicId:9007199254740992}],nextAfter:null}),false);
 assert.equal(validatePublic({clinicId:12,slug:summary.slug,timezone:'UTC',profile}),true);
 assert.equal(validatePublic({clinicId:12,slug:summary.slug,timezone:'UTC',profile,memberships:[]}),false);
});
test('generated directory browsing needs no bearer token and preserves bounded filters',async()=>{
 let sent;let tokens=0;
 const api=new DirectoryApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{tokens++;return 'must-not-be-used';},fetchApi:async(url,options)=>{sent={url,options};return Response.json({clinics:[summary],nextAfter:null});}}));
 const page=await api.listPublicClinics({limit:12,after:0,specialty:'طب عام',location:'Synthetic location'});assert.equal(page.clinics[0].nameAr,'عيادة تجريبية');assert.equal(tokens,0);assert.equal(sent.options.headers.Authorization,undefined);assert.equal(new URL(sent.url).searchParams.get('specialty'),'طب عام');assert.equal(new URL(sent.url).searchParams.get('limit'),'12');
});
test('owner publication remains authenticated and separate from public reads',async()=>{
 let sent;
 const api=new DirectoryApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=> 'synthetic-token',fetchApi:async(url,options)=>{sent={url,options};return Response.json({published:true,profile});}}));
 await api.updateClinicDirectorySettings({clinicId:12,directoryUpdate:{published:true,profile,confirmPublic:true}});assert.equal(sent.url,'https://api.example.invalid/v1/clinics/12/directory');assert.equal(sent.options.method,'PATCH');assert.equal(sent.options.headers.Authorization,'Bearer synthetic-token');assert.deepEqual(JSON.parse(sent.options.body),{published:true,profile,confirmPublic:true});
});
