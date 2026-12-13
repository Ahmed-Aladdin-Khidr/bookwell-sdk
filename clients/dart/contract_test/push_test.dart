import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

const id = '11111111-1111-4111-8111-111111111111';

class PushTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    final value = options.path.endsWith('/configuration')
        ? {
            'webAvailable': true,
            'androidAvailable': true,
            'vapidPublicKey': 'B${'a' * 86}',
          }
        : options.path.endsWith('/test')
        ? {'queued': true}
        : {
            'installationId': id,
            'version': 1,
            'enabled': options.method != 'DELETE',
            'transport': 'webpush',
            'language': 'ar',
            'updatedAt': 1800000000000,
          };
    return ResponseBody.fromString(
      jsonEncode(value),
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
    'generated push client binds current bearer and sends delivery material only in explicit bodies',
    () async {
      final wire = PushTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'))
            ..httpClientAdapter = wire;
      final sdk = BookwellSdk(dio: dio)
            ..setBearerAuth('FirebaseBearer', 'synthetic-token'),
          api = sdk.getPushApi();
      expect((await api.getPushConfiguration()).data!.webAvailable, isTrue);
      await api.registerWebPush(
        webPushRegistration: WebPushRegistration(
          installationId: id,
          requestId: id,
          expectedVersion: 0,
          confirmPermission: true,
          language: WebPushRegistrationLanguageEnum.ar,
          endpoint: 'https://push.example.invalid/delivery/synthetic',
          p256dh: 'B${'a' * 86}',
          auth: 'a' * 22,
        ),
      );
      await api.registerAndroidPush(
        androidPushRegistration: AndroidPushRegistration(
          installationId: id,
          requestId: id,
          expectedVersion: 0,
          confirmPermission: true,
          language: AndroidPushRegistrationLanguageEnum.en,
          token: 'synthetic-device-token-${'a' * 32}',
        ),
      );
      expect(
        (await api.getMyPushInstallation(installationId: id)).data!.version,
        1,
      );
      expect(
        (await api.disableMyPushInstallation(
          installationId: id,
          pushDisable: PushDisable(
            requestId: id,
            expectedVersion: 1,
            confirmDisable: true,
          ),
        )).data!.enabled,
        isFalse,
      );
      expect(
        (await api.testMyPushInstallation(
          installationId: id,
          pushTest: PushTest(requestId: id, confirmTest: true),
        )).data!.queued,
        isTrue,
      );
      for (final request in wire.calls) {
        expect(request.headers['Authorization'], 'Bearer synthetic-token');
        expect(
          request.uri.toString(),
          isNot(contains('synthetic-device-token')),
        );
        expect(request.uri.toString(), isNot(contains('delivery/synthetic')));
      }
    },
  );
  test(
    'an unregistered installation and unavailable provider configuration decode nullable public fields',
    () {
      final value = PushInstallation.fromJson({
        'installationId': id,
        'version': 0,
        'enabled': false,
        'transport': null,
        'language': 'en',
        'updatedAt': null,
      });
      expect(value.transport, isNull);
      expect(value.updatedAt, isNull);
      expect(
        PushConfiguration.fromJson({
          'webAvailable': false,
          'androidAvailable': false,
          'vapidPublicKey': null,
        }).vapidPublicKey,
        isNull,
      );
    },
  );
}
