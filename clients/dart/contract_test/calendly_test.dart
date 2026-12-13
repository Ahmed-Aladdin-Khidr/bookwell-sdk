import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

const connection = {
  'status': 'not_connected',
  'version': 0,
  'providerName': null,
  'providerEmail': null,
  'connectedAt': null,
  'authorizationExpiresAt': null,
  'revocationPending': false,
};

class CalendlyTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    return ResponseBody.fromString(
      jsonEncode(
        options.path.endsWith('/authorize')
            ? {
                'authorizationUrl':
                    'https://auth.calendly.com/oauth/authorize?state=synthetic',
                'expiresAt': 1800000000000,
              }
            : connection,
      ),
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
    'native connection commands bind current bearer and explicit intent, never codes or credentials in URLs',
    () async {
      final transport = CalendlyTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'))
            ..httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final api = sdk.getCalendlyApi();
      final status = (await api.getCalendlyConnection(clinicId: 7)).data!;
      expect(status.status, CalendlyConnectionStatusEnum.notConnected);
      expect(status.providerEmail, isNull);
      await api.beginCalendlyAuthorization(
        clinicId: 7,
        calendlyConnectStart: CalendlyConnectStart(
          confirmConnect: true,
          requestId: 'synthetic-request-1',
        ),
      );
      await api.completeCalendlyAuthorization(
        clinicId: 7,
        calendlyConnectComplete: CalendlyConnectComplete(
          confirmConnection: true,
          requestId: 'synthetic-request-1',
        ),
      );
      await api.disconnectCalendly(
        clinicId: 7,
        calendlyDisconnect: CalendlyDisconnect(
          confirmDisconnect: true,
          expectedVersion: 0,
          requestId: 'synthetic-request-2',
        ),
      );
      expect(
        transport.calls.every(
          (r) => r.headers['Authorization'] == 'Bearer synthetic-token',
        ),
        true,
      );
      expect(transport.calls.every((r) => r.queryParameters.isEmpty), true);
      final raw = transport.calls.last.data,
          body = raw is String ? jsonDecode(raw) : raw;
      expect(body, {
        'confirmDisconnect': true,
        'expectedVersion': 0,
        'requestId': 'synthetic-request-2',
      });
      expect(
        transport.calls.last.uri.path,
        '/v1/clinics/7/integrations/calendly',
      );
      expect(transport.calls.last.method, 'DELETE');
    },
  );
  test(
    'native own provider identity supports Arabic and known lifecycle states',
    () {
      final parsed = CalendlyConnection.fromJson({
        ...connection,
        'status': 'connected',
        'version': 1,
        'providerName': 'ممارس تجريبي',
        'providerEmail': 'clinician@example.invalid',
        'connectedAt': 1800000000000,
      });
      expect(parsed.providerName, 'ممارس تجريبي');
      expect(parsed.status, CalendlyConnectionStatusEnum.connected);
      expect(
        () => CalendlyConnection.fromJson({...connection, 'status': 'unknown'}),
        throwsA(anything),
      );
    },
  );
}
