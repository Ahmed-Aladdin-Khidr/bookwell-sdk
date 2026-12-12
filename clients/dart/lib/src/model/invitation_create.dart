//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'invitation_create.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class InvitationCreate {
  /// Returns a new [InvitationCreate] instance.
  InvitationCreate({

    required  this.email,

    required  this.role,

    required  this.requestId,
  });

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


  final InvitationCreateRoleEnum role;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is InvitationCreate &&
      other.email == email &&
      other.role == role &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        email.hashCode +
        role.hashCode +
        requestId.hashCode;

  factory InvitationCreate.fromJson(Map<String, dynamic> json) => _$InvitationCreateFromJson(json);

  Map<String, dynamic> toJson() => _$InvitationCreateToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum InvitationCreateRoleEnum {
@JsonValue(r'practitioner')
practitioner(r'practitioner'),
@JsonValue(r'receptionist')
receptionist(r'receptionist');

const InvitationCreateRoleEnum(this.value);

final String value;

@override
String toString() => value;
}
