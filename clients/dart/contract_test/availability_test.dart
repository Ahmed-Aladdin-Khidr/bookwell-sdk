import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:dio/dio.dart';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';

class PublicSlotTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    return ResponseBody.fromString(
      jsonEncode({
        'id': '11111111-1111-4111-8111-111111111111',
        'publicName': 'Synthetic clinician',
        'publicNameAr': 'ممارس تجريبي',
        'startsAt': 1800000000000,
        'endsAt': 1800001800000,
        'kind': 'clinic',
      }),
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
    'public exact-slot lookup omits configured bearer and preserves the selected slot',
    () async {
      final transport = PublicSlotTransport();
      final dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'))
        ..httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-private-token');
      final response = await sdk.getAvailabilityApi().getPublicSlot(
        slug: 'synthetic-clinic',
        slotId: '11111111-1111-4111-8111-111111111111',
      );
      expect(response.data!.publicNameAr, 'ممارس تجريبي');
      expect(transport.calls, hasLength(1));
      expect(
        transport.calls.single.uri.path,
        '/v1/directory/synthetic-clinic/availability/11111111-1111-4111-8111-111111111111',
      );
      expect(
        transport.calls.single.headers.keys.any(
          (key) => key.toLowerCase() == 'authorization',
        ),
        isFalse,
      );
    },
  );
  test(
    'availability preserves UTC millisecond instants, bilingual labels and null cursor',
    () {
      final slot = <String, dynamic>{
        'id': '11111111-1111-4111-8111-111111111111',
        'publicName': 'Synthetic clinician',
        'publicNameAr': 'ممارس تجريبي',
        'startsAt': 1800000000000,
        'endsAt': 1800001800000,
        'kind': 'clinic',
      };
      final page = PublicSlotPage.fromJson({
        'slots': [slot],
        'nextAfter': null,
      });
      expect(page.toJson(), {
        'slots': [slot],
        'nextAfter': null,
      });
      final managed = ManagedSlot.fromJson({
        ...slot,
        'practitionerId': 12,
        'status': 'open',
      });
      expect(managed.practitionerId, 12);
      expect(managed.status, ManagedSlotStatusEnum.open);
    },
  );
  test(
    'slot creation wire input retains deliberate publication consent and no patient details',
    () {
      final wire = <String, dynamic>{
        'practitionerId': 12,
        'publicName': 'Synthetic clinician',
        'publicNameAr': 'ممارس تجريبي',
        'startsAt': 1800000000000,
        'durationMinutes': 30,
        'kind': 'clinic',
        'confirmPublic': true,
        'requestId': 'synthetic-slot-request-01',
      };
      expect(SlotCreate.fromJson(wire).toJson(), wire);
    },
  );
}
