import test from 'node:test';
import assert from 'node:assert/strict';
import validateItem from '../validators/inbox-notification.mjs';
import validatePage from '../validators/notification-page.mjs';
import validateRead from '../validators/notification-read.mjs';
import {NotificationsApi,Configuration} from '@aladdin/bookwell-contract/client';
const item={id:7,kind:'patient_checked_in',occurredAt:1800000000000,readAt:null,clinic:{clinicId:1,name:'Synthetic clinic',nameAr:''},appointmentId:'11111111-1111-4111-8111-111111111111'};
const page={notifications:[item],unreadCount:1,nextAfter:null,generatedAt:1800000000000,refreshAfterSeconds:30};
test('private notification projections reject free-form content, contact data, external destinations and unbounded pages',()=>{
 assert.equal(validateItem(item),true);assert.equal(validatePage(page),true);
 for(const value of [{...item,message:'PRIVATE'},{...item,patientEmail:'private@example.invalid'},{...item,url:'https://untrusted.example.invalid'},{...item,readAt:0},{...item,id:Number.MAX_SAFE_INTEGER+1},{...item,clinic:{...item.clinic,patientName:'PRIVATE'}},{...item,kind:'arbitrary_message'}])assert.equal(validateItem(value),false);
 for(const value of [{...page,notifications:Array(51).fill(item)},{...page,unreadCount:-1},{...page,refreshAfterSeconds:0},{...page,nextAfter:'PRIVATE cursor with spaces'}])assert.equal(validatePage(value),false);
});
test('read acknowledgement cannot supply time, recipient identity or category authority',()=>{
 assert.equal(validateRead({confirmRead:true}),true);
 for(const value of [{},{confirmRead:false},{confirmRead:true,readAt:1800000000000},{confirmRead:true,userId:7},{confirmRead:true,kind:'appointment_booked'}])assert.equal(validateRead(value),false);
});
test('generated notification operations authenticate recipient inbox and send only explicit read consent',async()=>{
 const calls=[];const api=new NotificationsApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(options.method==='GET'?page:{...item,readAt:1800000000100});}}));
 assert.equal((await api.getMyNotifications({limit:20,unreadOnly:true,after:'opaque-cursor'})).unreadCount,1);
 assert.equal((await api.markMyNotificationRead({notificationId:7,notificationRead:{confirmRead:true}})).readAt,1800000000100);
 assert.ok(calls.every(({options})=>options.headers.Authorization==='Bearer synthetic-token'));
 const url=new URL(calls[0].url);assert.equal(url.pathname,'/v1/me/notifications');assert.equal(url.searchParams.get('unreadOnly'),'true');assert.equal(url.searchParams.get('limit'),'20');
 assert.equal(calls[1].url,'https://api.example.invalid/v1/me/notifications/7/read');assert.deepEqual(JSON.parse(calls[1].options.body),{confirmRead:true});
});

for(const kind of ['video_requested','video_admitted'])test(`typed video notification ${kind} carries only existing private navigation context`,async()=>{
 const notification={...item,kind};assert.equal(validateItem(notification),true);assert.equal(validatePage({...page,notifications:[notification]}),true);
 for(const extra of [{sessionId:'private-room'},{joinUrl:'https://untrusted.example.invalid'},{patientEmail:'private@example.invalid'},{sdp:'PRIVATE'},{ice:'PRIVATE'}])assert.equal(validateItem({...notification,...extra}),false);
 const api=new NotificationsApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:'synthetic-token',fetchApi:async()=>Response.json({...page,notifications:[notification]})}));
 const result=await api.getMyNotifications();assert.equal(result.notifications[0].kind,kind);assert.equal(result.notifications[0].appointmentId,item.appointmentId);
});
