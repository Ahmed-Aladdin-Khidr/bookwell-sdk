import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

Map<String, dynamic> platformClinic({bool paused = false}) => {
  'clinicId': 7,
  'name': 'Synthetic clinic',
  'slug': 'synthetic-clinic',
  'timezone': 'Africa/Cairo',
  'published': true,
  'moderationStatus': paused ? 'paused' : 'active',
  'moderationVersion': paused ? 1 : 0,
};

class PlatformTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    final path = options.uri.path;
    final Object body = path.endsWith('/access')
        ? {'role': 'platform_admin'}
        : path.endsWith('/moderation')
        ? platformClinic(paused: true)
        : path.endsWith('/audit')
        ? {'entries': <Object>[], 'nextAfter': null}
        : {
            'clinics': [platformClinic()],
            'nextAfter': null,
          };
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
    'native generated platform operations have separate authority and versioned moderation',
    () async {
      final transport = PlatformTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'));
      dio.httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final api = sdk.getPlatformApi();
      final access = await api.getPlatformAccess();
      final clinics = await api.getPlatformClinics(after: 2, limit: 10);
      final result = await api.updatePlatformClinicModeration(
        clinicId: 7,
        platformModerationUpdate: PlatformModerationUpdate(
          status: PlatformModerationUpdateStatusEnum.paused,
          reason: PlatformModerationUpdateReasonEnum.qualityReview,
          expectedVersion: 0,
          requestId: 'synthetic-request-0001',
        ),
      );
      await api.getPlatformAudit(after: 3, limit: 10);
      expect(access.data!.role, PlatformAccessRoleEnum.platformAdmin);
      expect(clinics.data!.clinics.single.published, isTrue);
      expect(
        result.data!.moderationStatus,
        PlatformClinicModerationStatusEnum.paused,
      );
      expect(result.data!.moderationVersion, 1);
      expect(
        transport.calls.every(
          (r) => r.headers['Authorization'] == 'Bearer synthetic-token',
        ),
        isTrue,
      );
      expect(transport.calls[1].queryParameters['after'], 2);
      expect(transport.calls[3].queryParameters['after'], 3);
      final raw = transport.calls[2].data;
      expect(raw is String ? jsonDecode(raw) : raw, {
        'status': 'paused',
        'reason': 'quality_review',
        'expectedVersion': 0,
        'requestId': 'synthetic-request-0001',
      });
    },
  );
}
