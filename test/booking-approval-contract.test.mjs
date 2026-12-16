import test from 'node:test';
import assert from 'node:assert/strict';
import validateCreate from '../validators/appointment-create.mjs';
import validateDecision from '../validators/booking-approval-decision.mjs';
import {ReceptionApi,Configuration,PatientAppointmentStatusEnum} from '@aladdin/bookwell-contract/client';
const id='11111111-1111-4111-8111-111111111111';
const intent={slotId:id,confirmClinicAccess:true,confirmClinicApproval:true,patientPhone:'+12025550100',requestId:'synthetic-contact-request-01'};
test('patient requests require an international contact phone and explicit clinic-approval contract; name remains optional',()=>{
 for(const patientName of [undefined,'','Synthetic patient','مريض تجريبي'])assert.equal(validateCreate({...intent,...(patientName===undefined?{}:{patientName})}),true);
 for(const patientPhone of ['', '123', '02025550100', '+0123456789', '+1202555010012345', '+1202CALLME', '+12025550100\n'])assert.equal(validateCreate({...intent,patientPhone}),false);
 const {patientPhone,...noPhone}=intent;assert.equal(validateCreate(noPhone),false);
 const {confirmClinicApproval,...oldClient}=intent;assert.equal(validateCreate(oldClient),false);assert.equal(validateCreate({...intent,confirmClinicApproval:false}),false);
 assert.equal(validateCreate({...intent,patientName:'x'.repeat(101)}),false);
});
test('approval command carries only a decision and stable intent, never caller-selected identities or privileges',()=>{
 const command={decision:'approve',requestId:'synthetic-approval-request-01'};
 for(const decision of ['approve','reject'])assert.equal(validateDecision({...command,decision}),true);
 for(const value of [{},{...command,decision:'scheduled'},{...command,requestId:'short'},...['clinicId','patientId','actorId','role','isOwner','status','patientPhone'].map(key=>({...command,[key]:'untrusted'}))])assert.equal(validateDecision(value),false);
});
test('pending and rejected requests remain distinct from scheduled appointments in generated client vocabulary',()=>{
 assert.equal(PatientAppointmentStatusEnum.PendingApproval,'pending_approval');assert.equal(PatientAppointmentStatusEnum.Rejected,'rejected');assert.equal(PatientAppointmentStatusEnum.Scheduled,'scheduled');
});
test('generated approval operation uses the exact clinic/appointment command route and bearer boundary',async()=>{
 const calls=[];const command={decision:'reject',requestId:'synthetic-approval-request-02'};
 const api=new ReceptionApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:async()=>'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json({appointment:{id,slotId:id,clinic:{clinicId:7,slug:'clinic-'+id,name:'Synthetic clinic',nameAr:'',location:'Online',locationAr:'',publicPhone:'',publicEmail:'',timezone:'UTC'},practitioner:{publicName:'Synthetic practitioner',publicNameAr:''},startsAt:1800000000000,endsAt:1800001800000,kind:'clinic',status:'rejected',practitionerAvailable:true},patient:{name:'',email:'qa@example.invalid',phone:'+12025550100'},canApproveBooking:false});}}));
 const result=await api.decideAppointmentBooking({clinicId:7,appointmentId:id,bookingApprovalDecision:command});
 assert.equal(result.appointment.status,'rejected');assert.equal(calls.length,1);assert.equal(calls[0].url,'https://api.example.invalid/v1/clinics/7/appointments/'+id+'/approval');assert.equal(calls[0].options.method,'POST');assert.equal(calls[0].options.headers.Authorization,'Bearer synthetic-token');assert.deepEqual(JSON.parse(calls[0].options.body),command);
});
