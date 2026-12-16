import test from 'node:test';
import assert from 'node:assert/strict';
import validateCreate from '../validators/appointment-create.mjs';
import validateAppointment from '../validators/patient-appointment.mjs';
import validatePage from '../validators/patient-appointment-page.mjs';
import {AppointmentsApi, Configuration} from '@aladdin/bookwell-contract/client';
const id='11111111-1111-4111-8111-111111111111';
const create={slotId:id,confirmClinicAccess:true,confirmClinicApproval:true,patientPhone:'+12025550100',requestId:'synthetic-booking-request-01'};
const appointment={id,slotId:id,clinic:{clinicId:7,slug:'clinic-'+id,name:'Synthetic public clinic',nameAr:'عيادة تجريبية',location:'Synthetic city',locationAr:'مدينة تجريبية',publicPhone:'',publicEmail:'desk@example.invalid',timezone:'Africa/Cairo'},practitioner:{publicName:'Synthetic clinician',publicNameAr:'ممارس تجريبي'},startsAt:1800000000000,endsAt:1800001800000,kind:'clinic',status:'scheduled',practitionerAvailable:true};
test('booking needs explicit clinic-access consent and a stable bounded intent, never a client identity or role',()=>{
 assert.equal(validateCreate(create),true);
 const {confirmClinicAccess,...missing}=create;
 for(const input of [missing,{...create,confirmClinicAccess:false},{...create,slotId:'not-an-id'},{...create,requestId:'short'},{...create,requestId:'x'.repeat(65)},{...create,patientId:5},{...create,email:'private@example.invalid'},{...create,status:'checked_in'},{...create,role:'practitioner'}])assert.equal(validateCreate(input),false);
});
test('patient projections keep public clinic contact snapshots separate from internal patient/staff fields',()=>{
 assert.equal(validateAppointment(appointment),true);
 assert.equal(validatePage({appointments:[appointment],nextAfter:null}),true);
 for(const extra of [{patientId:3},{patientEmail:'private@example.invalid'},{firebaseUid:'private'},{requestId:'private'},{staffEmail:'private@example.invalid'}])assert.equal(validateAppointment({...appointment,...extra}),false);
 assert.equal(validateAppointment({...appointment,clinic:{...appointment.clinic,privateName:'private'}}),false);
 assert.equal(validateAppointment({...appointment,clinic:{...appointment.clinic,publicEmail:'bad email@example.invalid'}}),false);
 assert.equal(validateAppointment({...appointment,practitioner:{...appointment.practitioner,accountId:4}}),false);
 assert.equal(validateAppointment({...appointment,status:'unrecognised'}),false);
 assert.equal(validatePage({appointments:Array(51).fill(appointment),nextAfter:null}),false);
 assert.equal(validatePage({appointments:[],nextAfter:'https://private.invalid/'}),false);
 for(const status of ['pending_approval','rejected','scheduled','checked_in','in_consultation','completed','cancelled','no_show'])assert.equal(validateAppointment({...appointment,status}),true);
});
test('generated booking, owned listing/detail and cancellation consistently use the bearer boundary and fixed route',async()=>{
 const calls=[];let tokenReads=0;
 const api=new AppointmentsApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{tokenReads++;return 'synthetic-token';},fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(options.method==='GET'&&new URL(url).pathname==='/v1/me/appointments'?{appointments:[appointment],nextAfter:null}:{...appointment,status:options.method==='DELETE'?'cancelled':'scheduled'});}}));
 const booked=await api.bookAppointment({appointmentCreate:create});
 const page=await api.listMyAppointments({limit:20});
 await api.getMyAppointment({appointmentId:id});
 const cancelled=await api.cancelMyAppointment({appointmentId:id});
 assert.equal(booked.clinic.nameAr,'عيادة تجريبية');assert.equal(page.appointments[0].practitioner.publicNameAr,'ممارس تجريبي');assert.equal(cancelled.status,'cancelled');
 assert.equal(tokenReads,4);assert.ok(calls.every(call=>call.options.headers.Authorization==='Bearer synthetic-token'));
 assert.equal(calls[0].url,'https://api.example.invalid/v1/appointments');assert.deepEqual(JSON.parse(calls[0].options.body),create);
 assert.equal(new URL(calls[1].url).pathname,'/v1/me/appointments');assert.equal(new URL(calls[1].url).searchParams.get('limit'),'20');
 assert.equal(calls[2].url,'https://api.example.invalid/v1/me/appointments/'+id);assert.equal(calls[3].options.method,'DELETE');assert.equal(calls[3].options.body,undefined);
});
