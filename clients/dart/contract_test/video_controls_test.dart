import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';

void main() {
  test(
    'native media controls serialize fixed categories for both mobile platforms',
    () {
      for (final platform in ['android', 'ios']) {
        for (final action in [
          'mute_microphone',
          'unmute_microphone',
          'pause_camera',
          'resume_camera',
        ]) {
          final event = UsageEvent.fromJson({
            'id': '11111111-1111-4111-8111-111111111111',
            'session': '22222222-2222-4222-8222-222222222222',
            'event': 'action_success',
            'screen': 'video',
            'outcome': 'success',
            'duration': 12,
            'platform': platform,
            'device': 'mobile',
            'language': 'ar',
            'mode': 'native',
            'action': action,
          });
          expect(event.action?.value, action);
          expect(event.toJson()['action'], action);
          expect(event.toJson()['platform'], platform);
        }
      }
    },
  );
}
