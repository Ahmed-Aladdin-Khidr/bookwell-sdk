import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('account wire data retains typed roles, IDs and Arabic profile text', () {
    final wire = <String, dynamic>{
      'user': {'id': 1, 'name': 'اختبار', 'email': 'qa@example.invalid', 'phone': '', 'language': 'ar'},
      'clinics': [
        {'clinicId': 2, 'name': 'QA clinic', 'slug': 'qa-clinic', 'timezone': 'Africa/Cairo', 'role': 'practitioner', 'isOwner': true},
      ],
    };
    final account = Account.fromJson(wire);
    expect(account.user.id, 1);
    expect(account.clinics.single.clinicId, 2);
    expect(account.clinics.single.isOwner, isTrue);
    expect(account.toJson(), wire);
  });
  test('legacy dentist memberships still deserialize during migration', () {
    final membership = ClinicMembership.fromJson({'clinicId': 2, 'name': 'QA', 'slug': 'qa', 'timezone': 'UTC', 'role': 'dentist', 'isOwner': true});
    expect(membership.toJson()['role'], 'dentist');
  });
  test('missing identity and unknown roles are rejected during deserialization', () {
    expect(() => User.fromJson({'name': 'QA'}), throwsA(anything));
    expect(() => ClinicMembership.fromJson({'clinicId': 2, 'name': 'QA', 'slug': 'qa', 'timezone': 'UTC', 'role': 'admin', 'isOwner': false}), throwsA(anything));
  });
}
