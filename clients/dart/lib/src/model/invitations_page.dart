//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/staff_invitation.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'invitations_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class InvitationsPage {
  /// Returns a new [InvitationsPage] instance.
  InvitationsPage({

    required  this.invitations,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'invitations',
    required: true,
    includeIfNull: false,
  )


  final List<StaffInvitation> invitations;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final String? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is InvitationsPage &&
      other.invitations == invitations &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        invitations.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory InvitationsPage.fromJson(Map<String, dynamic> json) => _$InvitationsPageFromJson(json);

  Map<String, dynamic> toJson() => _$InvitationsPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
