import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';
import 'queue_test.dart' show QueueTransport;
import 'arrival_test.dart' show arrivalId;
void main(){test('native notification context uses current private staff authorization',()async{
 final transport=QueueTransport(),dio=Dio(BaseOptions(baseUrl:'https://api.example.invalid/v1'))..httpClientAdapter=transport;
 final sdk=BookwellSdk(dio:dio)..setBearerAuth('FirebaseBearer','synthetic-token');
 final result=(await sdk.getReceptionApi().getClinicAppointment(clinicId:7,appointmentId:arrivalId)).data!;
 expect(result.canManageConsultation,true);expect(transport.calls.single.uri.path,'/v1/clinics/7/appointments/$arrivalId');expect(transport.calls.single.headers['Authorization'],'Bearer synthetic-token');expect(transport.calls.single.queryParameters,isEmpty);
});}
