import test from 'node:test';
import assert from 'node:assert/strict';
import validate from '../validators/usage-batch.mjs';
const event={id:'3d990010-a230-4d80-a123-112233445566',session:'4d990010-a230-4d80-a123-112233445566',event:'tutorial_step',screen:'clinic',outcome:'success',duration:1200,platform:'web',device:'mobile',language:'ar',mode:'browser',action:'tutorial',step:2};
test('all supported clients emit bounded categorical tutorial events',()=>{
 for(const platform of ['web','android','ios'])assert.equal(validate({events:[{...event,platform,mode:platform==='web'?'pwa':'native'}]}),true);
 for(const step of [0,13])assert.equal(validate({events:[{...event,step}]}),false);
 assert.equal(validate({events:Array.from({length:21},()=>event)}),false);
});
test('collector contract rejects identity, entered text and arbitrary action values',()=>{
 for(const extra of [{email:'person@example.invalid'},{patientId:1},{url:'https://example.invalid/private'},{text:'entered value'},{action:'arbitrary'}])assert.equal(validate({events:[{...event,...extra}]}),false);
 assert.equal(validate({events:[{...event,duration:300001}]}),false);
 assert.equal(validate({events:[{...event,session:'account-123'}]}),false);
 assert.equal(validate({events:[event],email:'person@example.invalid'}),false);
});

test('clinic discovery and owner actions use categorical cross-platform vocabulary only',()=>{
 const actions={clinic_directory:['browse_clinics','filter_clinics','view_clinic','load_more_clinics'],clinic_publication:['publish_clinic','withdraw_clinic','save_private_profile'],staff_team:['invite_staff','revoke_invite','remove_staff'],staff_join:['review_invite','accept_invite']};
 for(const platform of ['web','android','ios'])for(const [screen,names]of Object.entries(actions))for(const action of names){
  const entry={...event,event:'action_success',platform,mode:platform==='web'?'browser':'native',screen,action};
  delete entry.step;
  assert.equal(validate({events:[entry]}),true,`${platform}/${screen}/${action}`);
  for(const privateValue of [{clinicId:1},{slug:'clinic-synthetic'},{specialty:'General medicine'},{filter:'entered search'},{inviteToken:'private'}])assert.equal(validate({events:[{...entry,...privateValue}]}),false);
 }
});

test('account exit and verification checks have fixed action identities without account data',()=>{
 for(const action of ['sign_out','check_verification'])for(const platform of ['web','android','ios'])assert.equal(validate({events:[{...event,event:'action_success',screen:action==='sign_out'?'profile':'verification',action,platform,mode:platform==='web'?'browser':'native'}]}),true);
});

test('unexpected application errors remain category-only across all runtimes',()=>{for(const platform of ['web','android','ios']){const entry={...event,event:'app_error',screen:'app',action:undefined,step:undefined,platform,mode:platform==='web'?'browser':'native',outcome:'unknown'};assert.equal(validate({events:[entry]}),true);assert.equal(validate({events:[{...entry,message:'private exception'}]}),false);}});


test('media control interactions remain fixed categories without room or device data',()=>{
 for(const platform of ['web','android','ios'])for(const action of ['mute_microphone','unmute_microphone','pause_camera','resume_camera']){
  const entry={...event,event:'action_success',screen:'video',step:undefined,action,platform,mode:platform==='web'?'browser':'native'};
  assert.equal(validate({events:[entry]}),true,`${platform}/${action}`);
  for(const extra of [{sessionId:event.id},{appointmentId:event.id},{epoch:event.id},{payload:'private SDP'},{candidate:'private ICE'},{deviceId:'private-device'},{label:'device name'}]) assert.equal(validate({events:[{...entry,...extra}]}),false);
 }
});


test('campaign attribution accepts reviewed categories only and keeps unattributed events valid',()=>{
 for(const platform of ['web','android','ios']){
  for(const campaign of ['mvp_launch','scheduled_video','notifications','calendly','on_demand'])assert.equal(validate({events:[{...event,platform,campaign}]}),true);
  for(const campaign of ['',null,'arbitrary','https://example.invalid/?email=private','person@example.invalid',event.session])assert.equal(validate({events:[{...event,platform,campaign}]}),false);
  for(const extra of [{utm_source:'arbitrary'},{utm_campaign:'mvp_launch'},{clickId:event.id},{referrer:'https://private.invalid'},{campaignAccountId:1}])assert.equal(validate({events:[{...event,platform,...extra}]}),false);
  assert.equal(validate({events:[{...event,platform}]}),true);
 }
});
