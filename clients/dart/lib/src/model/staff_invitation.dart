//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'staff_invitation.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class StaffInvitation {
  /// Returns a new [StaffInvitation] instance.
  StaffInvitation({

    required  this.id,

    required  this.email,

    required  this.role,

    required  this.status,

    required  this.expiresAt,
  });

  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final String id;



  @JsonKey(

    name: r'email',
    required: true,
    includeIfNull: false,
  )


  final String email;



  @JsonKey(

    name: r'role',
    required: true,
    includeIfNull: false,
  )


  final StaffInvitationRoleEnum role;



  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final StaffInvitationStatusEnum status;



      /// Unix timestamp in milliseconds.
  @JsonKey(

    name: r'expiresAt',
    required: true,
    includeIfNull: false,
  )


  final int expiresAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffInvitation &&
      other.id == id &&
      other.email == email &&
      other.role == role &&
      other.status == status &&
      other.expiresAt == expiresAt;

    @override
    int get hashCode =>
        id.hashCode +
        email.hashCode +
        role.hashCode +
        status.hashCode +
        expiresAt.hashCode;

  factory StaffInvitation.fromJson(Map<String, dynamic> json) => _$StaffInvitationFromJson(json);

  Map<String, dynamic> toJson() => _$StaffInvitationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum StaffInvitationRoleEnum {
@JsonValue(r'practitioner')
practitioner(r'practitioner'),
@JsonValue(r'receptionist')
receptionist(r'receptionist');

const StaffInvitationRoleEnum(this.value);

final String value;

@override
String toString() => value;
}


enum StaffInvitationStatusEnum {
@JsonValue(r'pending')
pending(r'pending'),
@JsonValue(r'accepted')
accepted(r'accepted'),
@JsonValue(r'revoked')
revoked(r'revoked'),
@JsonValue(r'expired')
expired(r'expired');

const StaffInvitationStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
