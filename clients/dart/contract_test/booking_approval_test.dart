import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';
import 'appointments_test.dart' show appointmentId, appointmentWire;
void main() {
 test('native request contact and approval acknowledgement serialize without losing an optional name', () {
  final data={'slotId':appointmentId,'confirmClinicAccess':true,'confirmClinicApproval':true,'patientPhone':'+12025550100','requestId':'synthetic-phone-request-01'};
  final parsed=AppointmentCreate.fromJson(data).toJson();
  expect(parsed['patientPhone'],data['patientPhone']);expect(parsed['confirmClinicApproval'],isTrue);expect(parsed['patientName'],isNull);
 });
 test('native approval command and pending/rejected vocabulary remain distinct from scheduled', () {
  for(final decision in ['approve','reject']) {
   final data={'decision':decision,'requestId':'synthetic-approval-request-01'};
   expect(BookingApprovalDecision.fromJson(data).toJson(),data);
  }
  for(final status in ['pending_approval','rejected','scheduled']) {
   expect(PatientAppointment.fromJson(appointmentWire(status:status)).toJson()['status'],status);
  }
 });
}
