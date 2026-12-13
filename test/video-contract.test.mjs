import test from 'node:test';
import assert from 'node:assert/strict';
import request from '../validators/video-request.mjs';
import admission from '../validators/video-admission.mjs';
import end from '../validators/video-end.mjs';
import session from '../validators/video-session.mjs';
import signal from '../validators/video-signal-create.mjs';
import page from '../validators/video-signal-page.mjs';
const id='11111111-1111-4111-8111-111111111111';
test('video control commands require deliberate consent and prohibit authority fields',()=>{
 const cases=[[request,{confirmRequest:true,requestId:'synthetic-request-1'},'confirmRequest'],[admission,{confirmAdmission:true,requestId:'synthetic-request-1',epoch:id},'confirmAdmission'],[end,{confirmEnd:true,epoch:id},'confirmEnd']];
 for(const [validate,input,key] of cases){assert.equal(validate(input),true);for(const value of [{},{...input,[key]:false},{...input,patientId:7},{...input,role:'clinician'},{...input,record:true}])assert.equal(validate(value),false);}
 assert.equal(admission({confirmAdmission:true,requestId:'synthetic-request-1',epoch:'stale-untyped'}),false);
});
test('video session contains private capabilities and bounded ICE configuration without account contacts',()=>{
 const value={sessionId:id,epoch:id,state:'waiting',participant:'patient',expiresAt:1800000900000,canAdmit:false,canSignal:false,connectivity:'direct_only',iceServers:[],generatedAt:1800000000000,refreshAfterSeconds:3};
 assert.equal(session(value),true);
 for(const invalid of [{...value,patientEmail:'private@example.invalid'},{...value,roomUrl:'https://untrusted.invalid'},{...value,refreshAfterSeconds:0},{...value,expiresAt:Number.MAX_SAFE_INTEGER+1},{...value,iceServers:[{urls:['https://tracker.invalid'],username:null,credential:null}]}])assert.equal(session(invalid),false);
 assert.equal(session({...value,state:'admitted',canSignal:true,iceServers:[{urls:['stun:stun.cloudflare.com:3478'],username:null,credential:null}]}),true);
});
test('ephemeral signaling is epoch scoped, bounded and cannot carry recipient authority',()=>{
 const input={clientId:id,epoch:id,kind:'offer',payload:'v=0\r\n'};
 assert.equal(signal(input),true);
 for(const invalid of [{...input,kind:'chat'},{...input,payload:''},{...input,payload:'a'.repeat(65537)},{...input,recipientId:7},{...input,recording:true},{...input,epoch:'old'}])assert.equal(signal(invalid),false);
 const value={signals:[{id:1,...input}],nextAfter:1,generatedAt:1800000000000};assert.equal(page(value),true);assert.equal(page({...value,signals:Array(51).fill(value.signals[0])}),false);
});
test('generated video operations preserve bearer, consent, epoch and signal cursor on exact routes',async()=>{
 const {VideoApi,Configuration}=await import('@aladdin/bookwell-contract/client');
 const calls=[],state={sessionId:id,epoch:id,state:'waiting',participant:'patient',expiresAt:1800000900000,canAdmit:false,canSignal:false,connectivity:'direct_only',iceServers:[],generatedAt:1800000000000,refreshAfterSeconds:3};
 const api=new VideoApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(url.includes('/signals')?(options.method==='GET'?{signals:[],nextAfter:0,generatedAt:1800000000000}:{id:1,clientId:id,epoch:id}):state);}}));
 await api.requestVideoConsultation({appointmentId:id,videoRequest:{confirmRequest:true,requestId:'synthetic-request-1'}});
 await api.getMyVideoConsultation({appointmentId:id});
 await api.getClinicVideoConsultation({clinicId:7,appointmentId:id});
 await api.admitVideoConsultation({clinicId:7,appointmentId:id,videoAdmission:{confirmAdmission:true,epoch:id,requestId:'synthetic-request-1'}});
 await api.getVideoSession({sessionId:id});
 await api.sendVideoSignal({sessionId:id,videoSignalCreate:{clientId:id,epoch:id,kind:'offer',payload:'v=0\r\n'}});
 await api.getVideoSignals({sessionId:id,epoch:id,after:9});
 await api.endVideoConsultation({sessionId:id,videoEnd:{confirmEnd:true,epoch:id}});
 assert.ok(calls.every(({options})=>options.headers.Authorization==='Bearer synthetic-token'));
 assert.deepEqual(JSON.parse(calls[0].options.body),{confirmRequest:true,requestId:'synthetic-request-1'});
 assert.equal(calls[3].url,`https://api.example.invalid/v1/clinics/7/appointments/${id}/video/admit`);
 assert.deepEqual(JSON.parse(calls[5].options.body),{clientId:id,epoch:id,kind:'offer',payload:'v=0\r\n'});
 const query=new URL(calls[6].url);assert.equal(query.searchParams.get('epoch'),id);assert.equal(query.searchParams.get('after'),'9');
 assert.deepEqual(JSON.parse(calls[7].options.body),{confirmEnd:true,epoch:id});
 assert.equal(calls.filter(({options})=>options.method==='GET').every(({options})=>options.body===undefined),true);
});
