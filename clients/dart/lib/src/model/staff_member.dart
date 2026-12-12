//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'staff_member.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class StaffMember {
  /// Returns a new [StaffMember] instance.
  StaffMember({

    required  this.accountId,

    required  this.name,

    required  this.email,

    required  this.role,

    required  this.isOwner,
  });

          // minimum: 1
  @JsonKey(

    name: r'accountId',
    required: true,
    includeIfNull: false,
  )


  final int accountId;



  @JsonKey(

    name: r'name',
    required: true,
    includeIfNull: false,
  )


  final String name;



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


  final StaffMemberRoleEnum role;



  @JsonKey(

    name: r'isOwner',
    required: true,
    includeIfNull: false,
  )


  final bool isOwner;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffMember &&
      other.accountId == accountId &&
      other.name == name &&
      other.email == email &&
      other.role == role &&
      other.isOwner == isOwner;

    @override
    int get hashCode =>
        accountId.hashCode +
        name.hashCode +
        email.hashCode +
        role.hashCode +
        isOwner.hashCode;

  factory StaffMember.fromJson(Map<String, dynamic> json) => _$StaffMemberFromJson(json);

  Map<String, dynamic> toJson() => _$StaffMemberToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum StaffMemberRoleEnum {
@JsonValue(r'practitioner')
practitioner(r'practitioner'),
@JsonValue(r'dentist')
dentist(r'dentist'),
@JsonValue(r'receptionist')
receptionist(r'receptionist');

const StaffMemberRoleEnum(this.value);

final String value;

@override
String toString() => value;
}
