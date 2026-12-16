import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

const arrivalId = '11111111-1111-4111-8111-111111111111';
Map<String, dynamic> arrivalAppointment({bool checked = false}) => {
  'id': arrivalId,
  'slotId': arrivalId,
  'clinic': {
    'clinicId': 7,
    'slug': 'clinic-$arrivalId',
    'name': 'Synthetic clinic',
    'nameAr': 'عيادة تجريبية',
    'location': 'Synthetic city',
    'locationAr': 'مدينة تجريبية',
    'publicPhone': '',
    'publicEmail': 'desk@example.invalid',
    'timezone': 'Africa/Cairo',
  },
  'practitioner': {'publicName': 'Synthetic clinician', 'publicNameAr': ''},
  'startsAt': 1800000000000,
  'endsAt': 1800001800000,
  'kind': 'clinic',
  'status': checked ? 'checked_in' : 'scheduled',
  'practitionerAvailable': true,
  'arrivalRequestedAt': 1800000000100,
  'checkedInAt': checked ? 1800000000200 : null,
};
Map<String, dynamic> staffArrival({bool checked = false}) => {
  'appointment': arrivalAppointment(checked: checked),
  'patient': {
    'name': 'Synthetic patient',
    'email': 'patient@example.invalid',
    'phone': '',
  },
};

class ArrivalTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    final body = options.uri.path.endsWith('/arrival')
        ? arrivalAppointment()
        : options.method == 'GET'
        ? {
            'appointments': [staffArrival()],
            'nextAfter': null,
          }
        : staffArrival(checked: true);
    return ResponseBody.fromString(
      jsonEncode(body),
      200,
      headers: {
        Headers.contentTypeHeader: [Headers.jsonContentType],
      },
    );
  }

  @override
  void close({bool force = false}) {}
}

void main() {
  test(
    'generated native arrival is not check-in and private staff contact stays in a separate response',
    () async {
      final transport = ArrivalTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'));
      dio.httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final arrived = await sdk.getAppointmentsApi().requestAppointmentArrival(
        appointmentId: arrivalId,
        arrivalRequest: ArrivalRequest(confirmPresent: true),
      );
      final page = await sdk.getReceptionApi().getClinicAppointments(
        clinicId: 7,
        from: 1800000000000,
        until: 1800086400000,
        limit: 20,
      );
      final checked = await sdk.getReceptionApi().confirmAppointmentCheckIn(
        clinicId: 7,
        appointmentId: arrivalId,
        checkInConfirmation: CheckInConfirmation(confirmPresent: true, patientPhone: "+12025550100"),
      );
      expect(arrived.data!.status, PatientAppointmentStatusEnum.scheduled);
      expect(arrived.data!.arrivalRequestedAt, 1800000000100);
      expect(arrived.data!.checkedInAt, isNull);
      expect(
        page.data!.appointments.single.patient.email,
        'patient@example.invalid',
      );
      expect(
        checked.data!.appointment.status,
        PatientAppointmentStatusEnum.checkedIn,
      );
      expect(checked.data!.appointment.checkedInAt, 1800000000200);
      expect(transport.calls, hasLength(3));
      expect(
        transport.calls.every(
          (call) => call.headers['Authorization'] == 'Bearer synthetic-token',
        ),
        isTrue,
      );
      expect(
        transport.calls.first.uri.path,
        '/v1/me/appointments/$arrivalId/arrival',
      );
      expect(transport.calls[1].uri.queryParameters['from'], '1800000000000');
      expect(
        transport.calls.last.uri.path,
        '/v1/clinics/7/appointments/$arrivalId/check-in',
      );
      for (final call in [transport.calls.first, transport.calls.last]) {
        expect(
          call.data is String ? jsonDecode(call.data as String) : call.data,
          call == transport.calls.last ? {'confirmPresent': true, 'patientPhone': '+12025550100'} : {'confirmPresent': true},
        );
      }
    },
  );
}
