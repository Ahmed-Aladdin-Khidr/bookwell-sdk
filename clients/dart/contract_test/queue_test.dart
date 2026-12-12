import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';
import 'arrival_test.dart' show staffArrival, arrivalId;

const queueBody = {
  'clinicDay': '2027-01-15',
  'waiting': 3,
  'inConsultation': 1,
  'generatedAt': 1800000000000,
  'refreshAfterSeconds': 15,
};

class QueueTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    final path = options.uri.path;
    final Object body = path.contains('/directory/')
        ? queueBody
        : path == '/v1/clinics/7/queue'
        ? {
            'queue': queueBody,
            'arrivalRequests': 2,
            'appointments': [
              {...staffArrival(checked: true), 'canManageConsultation': true},
            ],
            'nextAfter': null,
          }
        : path.endsWith('/queue')
        ? {
            'queue': queueBody,
            'status': 'checked_in',
            'position': 2,
            'practitionerAvailable': true,
            'clinicianInConsultation': true,
            'isCurrentClinicDay': true,
          }
        : {...staffArrival(checked: true), 'canManageConsultation': true};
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
    'public native queue omits bearer while private position and clinician transitions authenticate',
    () async {
      final transport = QueueTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'));
      dio.httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final public = await sdk.getQueueApi().getPublicClinicQueue(
        slug: 'clinic-$arrivalId',
      );
      final mine = await sdk.getQueueApi().getMyAppointmentQueue(
        appointmentId: arrivalId,
      );
      final started = await sdk.getConsultationsApi().startClinicConsultation(
        clinicId: 7,
        appointmentId: arrivalId,
        consultationStart: ConsultationStart(confirmStart: true),
      );
      await sdk.getConsultationsApi().completeClinicConsultation(
        clinicId: 7,
        appointmentId: arrivalId,
        consultationComplete: ConsultationComplete(confirmComplete: true),
      );
      expect(public.data!.waiting, 3);
      expect(started.data!.canManageConsultation, isTrue);
      expect(mine.data!.position, 2);
      expect(
        transport.calls.first.headers.containsKey('Authorization'),
        isFalse,
      );
      expect(
        transport.calls
            .skip(1)
            .every(
              (r) => r.headers['Authorization'] == 'Bearer synthetic-token',
            ),
        isTrue,
      );
      Object? body(int index) {
        final value = transport.calls[index].data;
        return value is String ? jsonDecode(value) : value;
      }

      expect(body(2), {'confirmStart': true});
      expect(body(3), {'confirmComplete': true});
    },
  );
  test(
    'native live staff queue authenticates and keeps unconfirmed arrival count distinct',
    () async {
      final transport = QueueTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'));
      dio.httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final result = await sdk.getQueueApi().getStaffClinicQueue(
        clinicId: 7,
        limit: 20,
        after: 'synthetic-cursor',
      );
      expect(result.data!.arrivalRequests, 2);
      expect(result.data!.queue.waiting, 3);
      expect(result.data!.appointments.single.canManageConsultation, isTrue);
      expect(
        transport.calls.single.headers['Authorization'],
        'Bearer synthetic-token',
      );
      expect(
        transport.calls.single.queryParameters['after'],
        'synthetic-cursor',
      );
    },
  );
}
