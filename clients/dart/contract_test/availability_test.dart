import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';
void main(){
 test('availability preserves UTC millisecond instants, bilingual labels and null cursor',(){
 final slot=<String,dynamic>{'id':'11111111-1111-4111-8111-111111111111','publicName':'Synthetic clinician','publicNameAr':'ممارس تجريبي','startsAt':1800000000000,'endsAt':1800001800000,'kind':'clinic'};
 final page=PublicSlotPage.fromJson({'slots':[slot],'nextAfter':null});
 expect(page.toJson(),{'slots':[slot],'nextAfter':null});
 final managed=ManagedSlot.fromJson({...slot,'practitionerId':12,'status':'open'});
 expect(managed.practitionerId,12);expect(managed.status,ManagedSlotStatusEnum.open);
 });
 test('slot creation wire input retains deliberate publication consent and no patient details',(){
 final wire=<String,dynamic>{'practitionerId':12,'publicName':'Synthetic clinician','publicNameAr':'ممارس تجريبي','startsAt':1800000000000,'durationMinutes':30,'kind':'clinic','confirmPublic':true,'requestId':'synthetic-slot-request-01'};
 expect(SlotCreate.fromJson(wire).toJson(),wire);
 });
}
