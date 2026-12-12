import test from 'node:test';import assert from 'node:assert/strict';
import profile from '../validators/profile-update.mjs';import clinic from '../validators/clinic-create.mjs';
test('profile accepts Arabic and rejects client-owned identity/role fields',()=>{
 const body={name:'مستخدم تجريبي',phone:'+20 100 000 0000',language:'ar'};assert.equal(profile(body),true);
 for(const change of [{name:''},{name:'x'.repeat(101)},{phone:'<script>'},{language:'fr'},{uid:'other'},{role:'owner'},{email:'other@example.invalid'}])assert.equal(profile({...body,...change}),false);
});
test('clinic creation requires bounded fields and stable idempotency identifier',()=>{
 const body={name:'Synthetic clinic',timezone:'Africa/Cairo',requestId:'request_1234567890'};assert.equal(clinic(body),true);
 for(const change of [{name:'x'},{name:'x'.repeat(101)},{requestId:'short'},{requestId:'invalid request id'},{ownerId:1},{role:'owner'}])assert.equal(clinic({...body,...change}),false);
});
