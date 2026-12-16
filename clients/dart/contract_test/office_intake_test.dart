import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';

void main() {
  const id = '11111111-1111-4111-8111-111111111111';
  test('office booking retains private reviewed contact and separates confirmation from presence', () {
    final wire = <String,dynamic>{
      'slotId':id,'contact':{'name':'مريض تجريبي','phone':'+12025550100'},
      'confirmBooking':true,'confirmPresent':false,'requestId':'synthetic-office-request-01',
      'replacement':{'source':'patient','appointmentId':id,'confirmReplacement':true,'confirmPhoneFollowUp':true},
    };
    final booking=OfficeAppointmentCreate.fromJson(wire);
    expect(booking.contact.name,'مريض تجريبي');
    expect(booking.confirmPresent,isFalse);
    expect(booking.toJson(),wire);
    final missing=Map<String,dynamic>.from(wire)..remove('contact');
    expect(()=>OfficeAppointmentCreate.fromJson(missing),throwsA(isA<Exception>()));
  });
  test('manual queue movement retains source, revision and intent without fabricated arrival', () {
    final wire=<String,dynamic>{'source':'office','appointmentId':id,'expectedRevision':12,'requestId':'synthetic-queue-request-01'};
    expect(ClinicQueueMoveNext.fromJson(wire).toJson(),wire);
    final request=BookingConfirmation.fromJson({'confirmBooking':true,'requestId':'synthetic-confirmation-01'});
    expect(request.toJson().containsKey('checkedInAt'),isFalse);
  });
}
