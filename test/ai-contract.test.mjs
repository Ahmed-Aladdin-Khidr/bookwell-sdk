import test from 'node:test';
import assert from 'node:assert/strict';
import validate from '../validators/ai-plan.mjs';
const base={version:1,requestId:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',contextDigest:'a'.repeat(64)};
test('AI envelope permits only bounded typed tool proposals',()=>{
 assert.equal(validate({...base,tool:'find_slots',arguments:{clinicRef:'clinic_ref_01'}}),true);
 assert.equal(validate({...base,tool:'prepare_booking',arguments:{slotRef:'slot_ref_01'}}),true);
 for(const bad of [
  {...base,tool:'execute_booking',arguments:{slotRef:'slot_ref_01'}},
  {...base,tool:'find_slots',arguments:{clinicRef:'https://attacker.invalid/'}},
  {...base,tool:'prepare_booking',arguments:{slotRef:'slot_ref_01',approved:true}},
  {...base,tool:'clarify',arguments:{field:'time'},html:'<button>Submit</button>'},
  {...base,tool:'find_slots',arguments:{clinicId:99}},
  {...base,tool:'find_slots',arguments:{}},
  {...base,tool:'prepare_booking',arguments:{clinicRef:'clinic_ref_01'}},
  {...base,tool:'find_slots',arguments:{clinicRef:'clinic_ref_01'},provider:'other-provider'},
 ])assert.equal(validate(bad),false);
});
