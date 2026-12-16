import test from 'node:test';
import assert from 'node:assert/strict';
import validateArrival from '../validators/arrival-request.mjs';
import validateCheckIn from '../validators/check-in-confirmation.mjs';
import validateStaff from '../validators/staff-appointment.mjs';
import validatePage from '../validators/staff-appointment-page.mjs';
import validatePatient from '../validators/patient-appointment.mjs';
import {AppointmentsApi,ReceptionApi,Configuration} from '@aladdin/bookwell-contract/client';
const id='11111111-1111-4111-8111-111111111111';
const appointment={id,slotId:id,clinic:{clinicId:7,slug:'clinic-'+id,name:'Synthetic clinic',nameAr:'عيادة تجريبية',location:'Synthetic city',locationAr:'مدينة تجريبية',publicPhone:'',publicEmail:'desk@example.invalid',timezone:'Africa/Cairo'},practitioner:{publicName:'Synthetic clinician',publicNameAr:''},startsAt:1800000000000,endsAt:1800001800000,kind:'clinic',status:'scheduled',practitionerAvailable:true,arrivalRequestedAt:1800000000100,checkedInAt:null};
const staff={appointment,patient:{name:'Synthetic patient',email:'patient@example.invalid',phone:''}};
test('patient arrival and staff check-in need explicit presence, never client identities or status',()=>{
 for(const validate of [validateArrival,validateCheckIn]){
  const valid=validate===validateCheckIn?{confirmPresent:true,patientPhone:'+12025550100'}:{confirmPresent:true};assert.equal(validate(valid),true);
  if(validate===validateCheckIn)assert.equal(validate({confirmPresent:true}),false);
  for(const value of [{},{confirmPresent:false},{confirmPresent:true,patientId:1},{confirmPresent:true,status:'checked_in'},{confirmPresent:true,checkedInAt:1800000000000},{confirmPresent:true,staffId:2}])assert.equal(validate(value),false);
 }
});
test('staff contact projection is bounded and cannot be confused with a public or patient appointment',()=>{
 assert.equal(validateStaff(staff),true);assert.equal(validatePage({appointments:[staff],nextAfter:null}),true);
 assert.equal(validatePatient({...appointment,patient:staff.patient}),false);
 for(const field of ['uid','password','patientId','medicalNotes','recoveryEmail'])assert.equal(validateStaff({...staff,patient:{...staff.patient,[field]:'PRIVATE'}}),false);
 assert.equal(validatePage({appointments:Array(51).fill(staff),nextAfter:null}),false);
 assert.equal(validateStaff({...staff,patient:{...staff.patient,email:'not an email'}}),false);
 for(const field of ['arrivalRequestedAt','checkedInAt']){
  assert.equal(validatePatient({...appointment,[field]:0}),false);assert.equal(validatePatient({...appointment,[field]:null}),true);assert.equal(validatePatient({...appointment,[field]:Number.MAX_SAFE_INTEGER+1}),false);
 }
});
test('generated arrival, staff schedule and check-in are separate authenticated operations',async()=>{
 const calls=[];let tokenReads=0;
 const configuration=new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>{tokenReads++;return 'synthetic-token';},fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(url.endsWith('/arrival')?appointment:options.method==='GET'?{appointments:[staff],nextAfter:null}:{...staff,appointment:{...appointment,status:'checked_in',checkedInAt:1800000000200}});}});
 const arrived=await new AppointmentsApi(configuration).requestAppointmentArrival({appointmentId:id,arrivalRequest:{confirmPresent:true}});
 const api=new ReceptionApi(configuration);
 const page=await api.getClinicAppointments({clinicId:7,from:1800000000000,until:1800086400000,limit:20});
 const checked=await api.confirmAppointmentCheckIn({clinicId:7,appointmentId:id,checkInConfirmation:{confirmPresent:true,patientPhone:'+12025550100'}});
 assert.equal(arrived.status,'scheduled');assert.equal(arrived.checkedInAt,null);assert.equal(page.appointments[0].patient.name,'Synthetic patient');assert.equal(checked.appointment.status,'checked_in');
 assert.equal(tokenReads,3);assert.ok(calls.every(call=>call.options.headers.Authorization==='Bearer synthetic-token'));
 assert.equal(calls[0].url,'https://api.example.invalid/v1/me/appointments/'+id+'/arrival');assert.deepEqual(JSON.parse(calls[0].options.body),{confirmPresent:true});
 assert.equal(new URL(calls[1].url).pathname,'/v1/clinics/7/appointments');assert.equal(new URL(calls[1].url).searchParams.get('from'),'1800000000000');assert.equal(new URL(calls[1].url).searchParams.get('until'),'1800086400000');
 assert.equal(calls[2].url,'https://api.example.invalid/v1/clinics/7/appointments/'+id+'/check-in');assert.deepEqual(JSON.parse(calls[2].options.body),{confirmPresent:true,patientPhone:'+12025550100'});
});
