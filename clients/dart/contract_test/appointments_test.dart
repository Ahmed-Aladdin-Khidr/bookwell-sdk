import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

const appointmentId = '11111111-1111-4111-8111-111111111111';
Map<String, dynamic> appointmentWire({String status = 'scheduled'}) => {
  'id': appointmentId,
  'slotId': appointmentId,
  'clinic': {
    'clinicId': 7,
    'slug': 'clinic-$appointmentId',
    'name': 'Synthetic public clinic',
    'nameAr': 'عيادة تجريبية',
    'location': 'Synthetic city',
    'locationAr': 'مدينة تجريبية',
    'publicPhone': '',
    'publicEmail': 'desk@example.invalid',
    'timezone': 'Africa/Cairo',
  },
  'practitioner': {
    'publicName': 'Synthetic clinician',
    'publicNameAr': 'ممارس تجريبي',
  },
  'startsAt': 1800000000000,
  'endsAt': 1800001800000,
  'kind': 'clinic',
  'status': status,
  'practitionerAvailable': true,
};

class AppointmentTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    final body =
        options.method == 'GET' && options.uri.path == '/v1/me/appointments'
        ? {
            'appointments': [appointmentWire()],
            'nextAfter': null,
          }
        : appointmentWire(
            status: options.method == 'DELETE' ? 'cancelled' : 'scheduled',
          );
    return ResponseBody.fromString(
      jsonEncode(body),
      options.method == 'POST' ? 201 : 200,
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
    'patient appointment preserves bilingual deliberate snapshots, exact instants and workflow vocabulary',
    () {
      final wire = appointmentWire();
      final appointment = PatientAppointment.fromJson(wire);
      expect(appointment.clinic.nameAr, 'عيادة تجريبية');
      expect(appointment.practitioner.publicNameAr, 'ممارس تجريبي');
      expect(appointment.startsAt, 1800000000000);
      expect(appointment.toJson(), wire);
      final page = {
        'appointments': [wire],
        'nextAfter': null,
      };
      expect(PatientAppointmentPage.fromJson(page).toJson(), page);
      for (final status in [
        'pending_approval',
        'rejected',
        'scheduled',
        'checked_in',
        'in_consultation',
        'completed',
        'cancelled',
        'no_show',
      ])
        expect(
          PatientAppointment.fromJson(
            appointmentWire(status: status),
          ).toJson()['status'],
          status,
        );
      expect(
        () => PatientAppointment.fromJson(appointmentWire(status: 'unknown')),
        throwsA(anything),
      );
    },
  );
  test(
    'generated native booking and patient-owned routes preserve consent, bearer auth and request identity',
    () async {
      final transport = AppointmentTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'));
      dio.httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final api = sdk.getAppointmentsApi();
      final input = {
        'slotId': appointmentId,
        'confirmClinicAccess': true,
        'confirmClinicApproval': true,
        'patientPhone': '+12025550100',
        'requestId': 'synthetic-booking-request-01',
      };
      await api.bookAppointment(
        appointmentCreate: AppointmentCreate.fromJson(input),
      );
      await api.listMyAppointments(limit: 20);
      await api.getMyAppointment(appointmentId: appointmentId);
      final cancelled = await api.cancelMyAppointment(
        appointmentId: appointmentId,
      );
      expect(cancelled.data!.status, PatientAppointmentStatusEnum.cancelled);
      expect(transport.calls, hasLength(4));
      expect(
        transport.calls.every(
          (call) => call.headers['Authorization'] == 'Bearer synthetic-token',
        ),
        isTrue,
      );
      expect(transport.calls.first.uri.path, '/v1/appointments');
      final data = transport.calls.first.data;
      expect(data is String ? jsonDecode(data) : data, input);
      expect(transport.calls[1].uri.path, '/v1/me/appointments');
      expect(transport.calls[1].queryParameters['limit'], 20);
      expect(transport.calls[2].uri.path, '/v1/me/appointments/$appointmentId');
      expect(transport.calls.last.method, 'DELETE');
      expect(transport.calls.last.data, isNull);
    },
  );
}
