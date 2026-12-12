import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';
void main() {
  test('invitation preview identifies the clinic and role without owner authority', () {
    final wire=<String,dynamic>{'clinicId':1,'clinicName':'عيادة تجريبية','role':'practitioner','expiresAt':1800000000000,'status':'pending'};
    expect(InvitationPreview.fromJson(wire).toJson(),wire);
    expect(() => InvitationPreview.fromJson({...wire,'role':'owner'}),throwsA(anything));
  });
  test('staff pages retain nullable pagination and server-owned roles', () {
    final wire = <String,dynamic>{'members':[{'accountId':2,'name':'موظف تجريبي','email':'qa@example.invalid','role':'receptionist','isOwner':false}],'nextAfter':null};
    expect(StaffPage.fromJson(wire).toJson(),wire);
    expect(() => StaffMember.fromJson({'accountId':2,'name':'QA','email':'qa@example.invalid','role':'admin','isOwner':false}),throwsA(anything));
  });
  test('invitation tokens and acceptance payloads are distinct from metadata', () {
    final metadata=<String,dynamic>{'id':'00000000-0000-0000-0000-000000000000','email':'qa@example.invalid','role':'practitioner','status':'pending','expiresAt':1800000000000};
    expect(StaffInvitation.fromJson(metadata).toJson(),metadata);
    final body=InvitationAccept(token:'a'*43).toJson();
    expect(body.keys, ['token']);
    expect(InvitationsPage.fromJson({'invitations':[metadata],'nextAfter':null}).nextAfter,isNull);
  });
}
