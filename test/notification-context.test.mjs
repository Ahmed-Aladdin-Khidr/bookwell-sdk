import test from 'node:test';
import assert from 'node:assert/strict';
import {ReceptionApi,Configuration} from '@aladdin/bookwell-contract/client';
const id='11111111-1111-4111-8111-111111111111';
test('notification appointment context is a separate authenticated staff read and cannot carry patient identity in query input',async()=>{
 const calls=[];const api=new ReceptionApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json({appointment:{id,slotId:id,clinic:{clinicId:7,slug:'clinic-'+id,timezone:'Africa/Cairo',name:'Synthetic clinic',nameAr:'',location:'Synthetic city',locationAr:'',publicPhone:'',publicEmail:''},practitioner:{publicName:'Synthetic clinician',publicNameAr:''},startsAt:1800000000000,endsAt:1800001800000,kind:'clinic',status:'scheduled',practitionerAvailable:true},patient:{name:'PRIVATE patient',email:'patient@example.invalid',phone:''},canManageConsultation:true});}}));
 const result=await api.getClinicAppointment({clinicId:7,appointmentId:id});assert.equal(result.appointment.id,id);assert.equal(result.canManageConsultation,true);assert.equal(calls[0].url,'https://api.example.invalid/v1/clinics/7/appointments/'+id);assert.equal(calls[0].options.method,'GET');assert.equal(calls[0].options.headers.Authorization,'Bearer synthetic-token');assert.equal(calls[0].options.body,undefined);
});
