import test from 'node:test';
import assert from 'node:assert/strict';
import update from '../validators/directory-update.mjs';
import publicClinic from '../validators/public-clinic.mjs';
const profile={name:'Synthetic clinic',nameAr:'عيادة تجريبية',specialty:'General',specialtyAr:'',location:'Synthetic city',locationAr:'',description:'',descriptionAr:'',publicPhone:'+12025550100',publicEmail:''};
test('legacy primary clinic phone remains compatible and additional public numbers are optional',()=>{
 assert.equal(update({published:true,confirmPublic:true,profile}),true);
 const expanded={...profile,additionalPublicPhones:['+12025550101','+12025550102']};
 assert.equal(update({published:true,confirmPublic:true,profile:expanded}),true);
 assert.equal(publicClinic({clinicId:7,slug:'clinic-11111111-1111-4111-8111-111111111111',timezone:'Africa/Cairo',profile:expanded}),true);
});
test('additional clinic phones are bounded, unique and cannot carry URLs or private objects',()=>{
 for(const numbers of [['javascript:alert(1)'],[''],['   '],['+12025550101','+12025550101'],Array(5).fill('+12025550101'),[{phone:'+12025550101',patientId:4}]])assert.equal(update({published:false,profile:{...profile,additionalPublicPhones:numbers}}),false);
 assert.equal(update({published:false,profile:{...profile,additionalPublicPhones:[]}}),true);
});
