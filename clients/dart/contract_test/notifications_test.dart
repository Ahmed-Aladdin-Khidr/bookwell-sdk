import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

const item = {
  'id': 7,
  'kind': 'patient_checked_in',
  'occurredAt': 1800000000000,
  'readAt': null,
  'clinic': {'clinicId': 1, 'name': 'Synthetic clinic', 'nameAr': ''},
  'appointmentId': '11111111-1111-4111-8111-111111111111',
};

class NotificationTransport implements HttpClientAdapter {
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
        options.method == 'GET'
            ? {
                'notifications': [item],
                'unreadCount': 1,
                'nextAfter': null,
                'generatedAt': 1800000000000,
                'refreshAfterSeconds': 30,
              }
            : {...item, 'readAt': 1800000000100},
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
    'typed native notification inbox binds recipient bearer and explicit read consent',
    () async {
      final transport = NotificationTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'))
            ..httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final page = (await sdk.getNotificationsApi().getMyNotifications(
        limit: 20,
        unreadOnly: true,
      )).data!;
      expect(
        page.notifications.single.kind,
        InboxNotificationKindEnum.patientCheckedIn,
      );
      expect(page.unreadCount, 1);
      expect(page.notifications.single.readAt, isNull);
      final read = (await sdk.getNotificationsApi().markMyNotificationRead(
        notificationId: 7,
        notificationRead: NotificationRead(confirmRead: true),
      )).data!;
      expect(read.readAt, 1800000000100);
      expect(
        transport.calls.every(
          (call) => call.headers['Authorization'] == 'Bearer synthetic-token',
        ),
        true,
      );
      expect(transport.calls.first.queryParameters, {
        'limit': 20,
        'unreadOnly': true,
      });
      final body = transport.calls.last.data;
      expect(body is String ? jsonDecode(body) : body, {'confirmRead': true});
      expect(transport.calls.last.uri.path, '/v1/me/notifications/7/read');
    },
  );
  for (final kind in ['video_requested', 'video_admitted']) {
    test('native typed video notification $kind retains the existing private context', () {
      final notification = InboxNotification.fromJson({...item, 'kind': kind});
      expect(notification.toJson()['kind'], kind);
      expect(notification.appointmentId, item['appointmentId']);
      expect(notification.readAt, isNull);
    });
  }

}
