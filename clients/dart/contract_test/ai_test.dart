import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('generated Dart round-trips every tool argument shape without collapsing the union', () {
    final cases = <String, Map<String,dynamic>>{
      'clarify': {'field':'time'},
      'find_clinics': {},
      'find_slots': {'clinicRef':'clinic_ref_01'},
      'prepare_booking': {'slotRef':'slot_ref_01'},
      'read_schedule': {'clinicRef':'clinic_ref_01','day':'2026-12-17'},
    };
    for (final entry in cases.entries) {
      final json=<String,dynamic>{'version':1,'requestId':'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','contextDigest':'a'*64,'tool':entry.key,'arguments':entry.value};
      final plan=AiPlan.fromJson(json);
      expect(plan.toJson(),equals(json),reason:entry.key);
    }
  });
}
