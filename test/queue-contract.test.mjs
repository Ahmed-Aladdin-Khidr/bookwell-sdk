import test from 'node:test';
import assert from 'node:assert/strict';
import SwaggerParser from '@apidevtools/swagger-parser';
import validateQueue from '../validators/clinic-queue.mjs';
import validateMine from '../validators/my-appointment-queue.mjs';
import validateStart from '../validators/consultation-start.mjs';
import validateComplete from '../validators/consultation-complete.mjs';
import {QueueApi,ConsultationsApi,Configuration} from '@aladdin/bookwell-contract/client';
const id='11111111-1111-4111-8111-111111111111',slug='clinic-'+id;
const queue={clinicDay:'2027-01-15',waiting:3,inConsultation:1,generatedAt:1800000000000,refreshAfterSeconds:15};
const mine={queue,status:'checked_in',position:2,practitionerAvailable:true,clinicianInConsultation:true,isCurrentClinicDay:true};
const appointment={id,slotId:id,clinic:{clinicId:7,slug,name:'Synthetic clinic',nameAr:'',location:'Synthetic city',locationAr:'',publicPhone:'',publicEmail:'desk@example.invalid',timezone:'Africa/Cairo'},practitioner:{publicName:'Synthetic clinician',publicNameAr:''},startsAt:1800000000000,endsAt:1800001800000,kind:'clinic',status:'in_consultation',practitionerAvailable:true,checkedInAt:1800000000000};
const staff={appointment,patient:{name:'Synthetic patient',email:'patient@example.invalid',phone:''}};
test('public queue is a bounded count projection and cannot acquire patient identities or booking lists',()=>{
 assert.equal(validateQueue(queue),true);assert.equal(validateMine(mine),true);
 for(const key of ['patientId','patients','appointments','tickets','email','name','phone','clinicianId'])assert.equal(validateQueue({...queue,[key]:'PRIVATE'}),false);
 for(const value of [{...queue,waiting:-1},{...queue,waiting:Number.MAX_SAFE_INTEGER+1},{...queue,refreshAfterSeconds:0},{...queue,clinicDay:'not a date'}])assert.equal(validateQueue(value),false);
 for(const value of [{...mine,position:0},{...mine,position:Number.MAX_SAFE_INTEGER+1},{...mine,otherPatients:['PRIVATE']},{...mine,patientId:7}])assert.equal(validateMine(value),false);
 assert.equal(validateMine({...mine,position:null,status:'completed'}),true);
});
test('consultation consent accepts no client actor, clinical notes, state or timestamp authority',()=>{
 for(const [validate,key] of [[validateStart,'confirmStart'],[validateComplete,'confirmComplete']]){
  assert.equal(validate({[key]:true}),true);
  for(const value of [{},{[key]:false},{[key]:true,status:'completed'},{[key]:true,doctorId:1},{[key]:true,notes:'PRIVATE'},{[key]:true,startedAt:1800000000000}])assert.equal(validate(value),false);
 }
});
test('own queue status vocabulary remains compatible with existing patient appointments',async()=>{
 const spec=await SwaggerParser.parse('spec/openapi.yaml');assert.deepEqual(spec.components.schemas.MyAppointmentQueue.properties.status.enum,spec.components.schemas.PatientAppointment.properties.status.enum);
});
test('public queue omits credentials while own position and clinician transitions authenticate separately',async()=>{
 const calls=[];let tokens=0;
 const configuration=new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{tokens++;return 'synthetic-token';},fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(url.includes('/directory/')?queue:url.endsWith('/queue')?mine:staff);}});
 const queues=new QueueApi(configuration),consultations=new ConsultationsApi(configuration);
 assert.equal((await queues.getPublicClinicQueue({slug})).waiting,3);
 assert.equal((await queues.getMyAppointmentQueue({appointmentId:id})).position,2);
 await consultations.startClinicConsultation({clinicId:7,appointmentId:id,consultationStart:{confirmStart:true}});
 await consultations.completeClinicConsultation({clinicId:7,appointmentId:id,consultationComplete:{confirmComplete:true}});
 assert.equal(tokens,3);assert.equal(calls[0].options.headers.Authorization,undefined);assert.ok(calls.slice(1).every(call=>call.options.headers.Authorization==='Bearer synthetic-token'));
 assert.equal(calls[0].url,'https://api.example.invalid/v1/directory/'+slug+'/queue');assert.equal(calls[1].url,'https://api.example.invalid/v1/me/appointments/'+id+'/queue');
 assert.deepEqual(JSON.parse(calls[2].options.body),{confirmStart:true});assert.deepEqual(JSON.parse(calls[3].options.body),{confirmComplete:true});
});

test('consultation UI capability stays staff-only, optional and boolean without becoming client authority',async()=>{
 const validateStaff=(await import('../validators/staff-appointment.mjs')).default;
 const validatePatient=(await import('../validators/patient-appointment.mjs')).default;
 assert.equal(validateStaff(staff),true);
 for(const value of [true,false])assert.equal(validateStaff({...staff,canManageConsultation:value}),true);
 for(const value of ['owner',1,{actorId:7}])assert.equal(validateStaff({...staff,canManageConsultation:value}),false);
 assert.equal(validatePatient({...appointment,canManageConsultation:true}),false);
 assert.equal(validateStart({confirmStart:true,canManageConsultation:true}),false);
});

test('private live staff queue is bounded, typed and cannot become a public queue projection',async()=>{
 const validateStaffQueue=(await import('../validators/staff-clinic-queue.mjs')).default;
 const page={queue,arrivalRequests:1,appointments:[{...staff,canManageConsultation:true}],nextAfter:null};
 assert.equal(validateStaffQueue(page),true);assert.equal(validateStaffQueue({...page,appointments:Array(51).fill(staff)}),false);
 assert.equal(validateStaffQueue({...page,appointments:[{...staff,patient:{...staff.patient,medicalNotes:'PRIVATE'}}]}),false);
 assert.equal(validateQueue({...queue,appointments:[staff]}),false);
 const calls=[];const api=new QueueApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(page);}}));
 const result=await api.getStaffClinicQueue({clinicId:7,limit:20,after:'synthetic-cursor'});
 assert.equal(result.appointments[0].canManageConsultation,true);assert.equal(calls[0].options.headers.Authorization,'Bearer synthetic-token');
 assert.equal(new URL(calls[0].url).pathname,'/v1/clinics/7/queue');assert.equal(new URL(calls[0].url).searchParams.get('after'),'synthetic-cursor');
});
