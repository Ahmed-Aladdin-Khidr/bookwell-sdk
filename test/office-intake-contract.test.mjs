import test from 'node:test';
import assert from 'node:assert/strict';
import validateOffice from '../validators/office-appointment-create.mjs';
import validateBooking from '../validators/appointment-create.mjs';
import validateMove from '../validators/clinic-queue-move-next.mjs';
const id='11111111-1111-4111-8111-111111111111';
const requestId='synthetic-office-intent-01';
const contact={name:'Synthetic patient',phone:'+12025550100'};
const office={slotId:id,contact,confirmBooking:true,confirmPresent:false,requestId};
test('patient booking requires reviewed name and canonical phone without client authority',()=>{
 const booking={slotId:id,patientName:contact.name,patientPhone:contact.phone,confirmClinicAccess:true,requestId};
 assert.equal(validateBooking(booking),true);
 for(const field of ['patientName','patientPhone']){const missing={...booking};delete missing[field];assert.equal(validateBooking(missing),false);assert.equal(validateBooking({...booking,[field]:''}),false);}
 for(const phone of ['12025550100','+٠١٢٠٢٥٥٥٠١٠٠','+0123456789'])assert.equal(validateBooking({...booking,patientPhone:phone}),false);
 assert.equal(validateBooking({...booking,clinicId:99}),false);
});
test('office contact is required and cannot carry account identity or medical notes',()=>{
 assert.equal(validateOffice(office),true);
 for(const value of [{name:'',phone:contact.phone},{name:'   ',phone:contact.phone},{name:contact.name},{...contact,uid:'another-user'},{...contact,medicalNotes:'private'}])assert.equal(validateOffice({...office,contact:value}),false);
 for(const field of ['role','clinicId','createdBy','patientId'])assert.equal(validateOffice({...office,[field]:'client-chosen'}),false);
});
test('slot replacement requires explicit replacement and phone follow-up acknowledgements',()=>{
 const replacement={source:'patient',appointmentId:id,confirmReplacement:true,confirmPhoneFollowUp:true};
 assert.equal(validateOffice({...office,replacement}),true);
 for(const field of ['confirmReplacement','confirmPhoneFollowUp']){const missing={...replacement};delete missing[field];assert.equal(validateOffice({...office,replacement:missing}),false);assert.equal(validateOffice({...office,replacement:{...replacement,[field]:false}}),false);}
});
test('queue commands require bounded revision and forbid fabricated arrival or authority',()=>{
 const move={source:'office',appointmentId:id,expectedRevision:0,requestId};
 assert.equal(validateMove(move),true);
 for(const revision of [-1,0.5,Number.MAX_SAFE_INTEGER])assert.equal(validateMove({...move,expectedRevision:revision}),false);
 for(const field of ['checkedInAt','role','clinicId','queueRank'])assert.equal(validateMove({...move,[field]:1}),false);
});
