import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';

void main() {
  final base = <String, dynamic>{
    'id': '11111111-1111-4111-8111-111111111111',
    'session': '22222222-2222-4222-8222-222222222222',
    'event': 'action_success',
    'screen': 'signup',
    'outcome': 'success',
    'duration': 12,
    'platform': 'android',
    'device': 'mobile',
    'language': 'ar',
    'mode': 'native',
  };
  test(
    'native campaign vocabulary round-trips without identifiers or raw URLs',
    () {
      for (final campaign in [
        'mvp_launch',
        'scheduled_video',
        'notifications',
        'calendly',
        'on_demand',
      ]) {
        final event = UsageEvent.fromJson({...base, 'campaign': campaign});
        expect(event.campaign?.value, campaign);
        expect(event.toJson()['campaign'], campaign);
      }
      expect(UsageEvent.fromJson(base).campaign, isNull);
      expect(
        UsageEvent.fromJson(base).toJson().containsKey('campaign'),
        isFalse,
      );
      for (final campaign in [
        'arbitrary',
        'person@example.invalid',
        'https://private.invalid',
      ]) {
        expect(
          () => UsageEvent.fromJson({...base, 'campaign': campaign}),
          throwsException,
        );
      }
    },
  );
}
