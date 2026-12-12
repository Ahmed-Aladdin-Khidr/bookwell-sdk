//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/staff_invitation.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'invitation_created.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class InvitationCreated {
  /// Returns a new [InvitationCreated] instance.
  InvitationCreated({

    required  this.invitation,

    required  this.token,
  });

  @JsonKey(

    name: r'invitation',
    required: true,
    includeIfNull: false,
  )


  final StaffInvitation invitation;



  @JsonKey(

    name: r'token',
    required: true,
    includeIfNull: false,
  )


  final String token;





    @override
    bool operator ==(Object other) => identical(this, other) || other is InvitationCreated &&
      other.invitation == invitation &&
      other.token == token;

    @override
    int get hashCode =>
        invitation.hashCode +
        token.hashCode;

  factory InvitationCreated.fromJson(Map<String, dynamic> json) => _$InvitationCreatedFromJson(json);

  Map<String, dynamic> toJson() => _$InvitationCreatedToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
