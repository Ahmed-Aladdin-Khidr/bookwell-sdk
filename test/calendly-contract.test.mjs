import test from 'node:test';
import assert from 'node:assert/strict';
import start from '../validators/calendly-connect-start.mjs';
import complete from '../validators/calendly-connect-complete.mjs';
import disconnect from '../validators/calendly-disconnect.mjs';
import authorization from '../validators/calendly-authorization.mjs';
import connection from '../validators/calendly-connection.mjs';
import SwaggerParser from '@apidevtools/swagger-parser';
const requestId='synthetic-calendly-request';
const value={status:'not_connected',version:0,providerName:null,providerEmail:null,connectedAt:null,authorizationExpiresAt:null,revocationPending:false};
test('connection commands require explicit intent and never accept identity, provider codes or redirect authority',()=>{
 for(const [validate,input,key] of [[start,{confirmConnect:true,requestId},'confirmConnect'],[complete,{confirmConnection:true,requestId},'confirmConnection'],[disconnect,{confirmDisconnect:true,expectedVersion:0,requestId},'confirmDisconnect']]){
  assert.equal(validate(input),true);
  for(const invalid of [{},{...input,[key]:false},{...input,practitionerId:7},{...input,accessToken:'secret'},{...input,code:'provider-code'},{...input,redirectUri:'https://evil.invalid'},{...input,patientEmail:'private@example.invalid'}])assert.equal(validate(invalid),false);
 }
 assert.equal(disconnect({confirmDisconnect:true,expectedVersion:-1,requestId}),false);
});
test('authorization URL pins the provider origin and rejects arbitrary navigation',()=>{
 const valid={authorizationUrl:'https://auth.calendly.com/oauth/authorize?state=synthetic&code_challenge=example',expiresAt:1800000000000};assert.equal(authorization(valid),true);
 for(const url of ['javascript:alert(1)','https://evil.invalid/oauth/authorize?state=x','https://auth.calendly.com.evil.invalid/oauth/authorize?x=1','https://auth.calendly.com/oauth/authorize?state=x#secret','https://auth.calendly.com/oauth/authorize?state=bad value'])assert.equal(authorization({...valid,authorizationUrl:url}),false);
 assert.equal(authorization({...valid,verifier:'private'}),false);
});
test('private connection projection bounds own provider identity and excludes credentials/patients',()=>{
 assert.equal(connection(value),true);assert.equal(connection({...value,status:'connected',version:1,providerName:'Synthetic clinician',providerEmail:'clinician@example.invalid',connectedAt:1800000000000}),true);
 for(const invalid of [{...value,accessToken:'secret'},{...value,refreshToken:'secret'},{...value,state:'opaque-state'},{...value,patientEmail:'private@example.invalid'},{...value,providerEmail:'invalid'},{...value,version:Number.MAX_SAFE_INTEGER+1},{...value,status:'ready-to-send-bookings'}])assert.equal(connection(invalid),false);
});
test('provider callback requires browser binding while every clinic connection operation requires Firebase',async()=>{
 const spec=await SwaggerParser.parse('spec/openapi.yaml');
 assert.deepEqual(spec.paths['/integrations/calendly/callback'].get.security,[{CalendlyBrowserBinding:[]}]);
 assert.equal(spec.components.securitySchemes.CalendlyBrowserBinding.in,'cookie');
 assert.equal(spec.components.securitySchemes.CalendlyBrowserBinding.name,'__Host-bookwell_calendly');
 for(const [path,entry] of Object.entries(spec.paths))if(path.includes('/clinics/')&&path.includes('/integrations/calendly'))for(const method of ['get','post','delete'])if(entry[method])assert.deepEqual(entry[method].security||spec.security,[{FirebaseBearer:[]}]);
});
test('generated client keeps private commands in bodies and uses credentials only on the explicit integration call',async()=>{
 const {CalendlyApi,Configuration}=await import('@aladdin/bookwell-contract/client');const calls=[];
 const api=new CalendlyApi(new Configuration({basePath:'https://api.example.invalid/v1',accessToken:'synthetic-token',fetchApi:async(url,options)=>{calls.push({url,options});return Response.json(url.endsWith('/authorize')?{authorizationUrl:'https://auth.calendly.com/oauth/authorize?state=synthetic',expiresAt:1800000000000}:value);}}));
 await api.getCalendlyConnection({clinicId:7});
 await api.beginCalendlyAuthorization({clinicId:7,calendlyConnectStart:{confirmConnect:true,requestId}},{credentials:'include'});
 await api.completeCalendlyAuthorization({clinicId:7,calendlyConnectComplete:{confirmConnection:true,requestId}},{credentials:'include'});
 await api.disconnectCalendly({clinicId:7,calendlyDisconnect:{confirmDisconnect:true,requestId,expectedVersion:0}});
 assert.ok(calls.every(({options})=>options.headers.Authorization==='Bearer synthetic-token'));
 assert.equal(calls[0].url,'https://api.example.invalid/v1/clinics/7/integrations/calendly');assert.equal(calls[0].options.credentials,undefined);
 assert.equal(calls[1].options.credentials,'include');assert.equal(calls[2].options.credentials,'include');assert.equal(calls[3].options.credentials,undefined);
 assert.deepEqual(JSON.parse(calls[1].options.body),{confirmConnect:true,requestId});assert.deepEqual(JSON.parse(calls[2].options.body),{confirmConnection:true,requestId});assert.deepEqual(JSON.parse(calls[3].options.body),{confirmDisconnect:true,expectedVersion:0,requestId});
 assert.ok(calls.every(({url})=>!url.includes(requestId)));
});
