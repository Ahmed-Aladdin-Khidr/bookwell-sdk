import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';
import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:dio/dio.dart';
import 'package:test/test.dart';

const id = '11111111-1111-4111-8111-111111111111';

class VideoTransport implements HttpClientAdapter {
  final calls = <RequestOptions>[];
  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? stream,
    Future<void>? cancel,
  ) async {
    calls.add(options);
    final body = options.uri.path.endsWith('/signals')
        ? options.method == 'GET'
              ? {'signals': [], 'nextAfter': 0, 'generatedAt': 1800000000000}
              : {'id': 1, 'clientId': id, 'epoch': id}
        : {
            'sessionId': id,
            'epoch': id,
            'state': 'waiting',
            'participant': 'patient',
            'expiresAt': 1800000900000,
            'canAdmit': false,
            'canSignal': false,
            'connectivity': 'direct_only',
            'iceServers': [],
            'generatedAt': 1800000000000,
            'refreshAfterSeconds': 3,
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
    'native video client preserves consent, epoch, bounded cursor and bearer on private operations',
    () async {
      final transport = VideoTransport(),
          dio = Dio(BaseOptions(baseUrl: 'https://api.example.invalid/v1'))
            ..httpClientAdapter = transport;
      final sdk = BookwellSdk(dio: dio)
        ..setBearerAuth('FirebaseBearer', 'synthetic-token');
      final api = sdk.getVideoApi();
      final session = (await api.requestVideoConsultation(
        appointmentId: id,
        videoRequest: VideoRequest(
          confirmRequest: true,
          requestId: 'synthetic-request-1',
        ),
      )).data!;
      expect(session.state, VideoSessionStateEnum.waiting);
      expect(session.connectivity, VideoSessionConnectivityEnum.directOnly);
      await api.admitVideoConsultation(
        appointmentId: id,
        clinicId: 7,
        videoAdmission: VideoAdmission(
          confirmAdmission: true,
          requestId: 'synthetic-request-1',
          epoch: id,
        ),
      );
      await api.sendVideoSignal(
        sessionId: id,
        videoSignalCreate: VideoSignalCreate(
          clientId: id,
          epoch: id,
          kind: VideoSignalCreateKindEnum.offer,
          payload: 'v=0\r\n',
        ),
      );
      await api.getVideoSignals(sessionId: id, epoch: id, after: 9);
      await api.endVideoConsultation(
        sessionId: id,
        videoEnd: VideoEnd(confirmEnd: true, epoch: id),
      );
      expect(
        transport.calls.every(
          (call) => call.headers['Authorization'] == 'Bearer synthetic-token',
        ),
        isTrue,
      );
      Object? body(int index) => transport.calls[index].data is String
          ? jsonDecode(transport.calls[index].data as String)
          : transport.calls[index].data;
      expect(body(0), {
        'confirmRequest': true,
        'requestId': 'synthetic-request-1',
      });
      expect(body(2), {
        'clientId': id,
        'epoch': id,
        'kind': 'offer',
        'payload': 'v=0\r\n',
      });
      expect(transport.calls[3].queryParameters, {'epoch': id, 'after': 9});
      expect(body(4), {'confirmEnd': true, 'epoch': id});
      expect(
        transport.calls[1].uri.path,
        '/v1/clinics/7/appointments/$id/video/admit',
      );
    },
  );
}
