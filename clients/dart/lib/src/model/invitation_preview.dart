//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'invitation_preview.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class InvitationPreview {
  /// Returns a new [InvitationPreview] instance.
  InvitationPreview({

    required  this.clinicId,

    required  this.clinicName,

    required  this.role,

    required  this.expiresAt,

    required  this.status,
  });

          // minimum: 1
  @JsonKey(

    name: r'clinicId',
    required: true,
    includeIfNull: false,
  )


  final int clinicId;



  @JsonKey(

    name: r'clinicName',
    required: true,
    includeIfNull: false,
  )


  final String clinicName;



  @JsonKey(

    name: r'role',
    required: true,
    includeIfNull: false,
  )


  final InvitationPreviewRoleEnum role;



  @JsonKey(

    name: r'expiresAt',
    required: true,
    includeIfNull: false,
  )


  final int expiresAt;



  @JsonKey(

    name: r'status',
    required: true,
    includeIfNull: false,
  )


  final InvitationPreviewStatusEnum status;





    @override
    bool operator ==(Object other) => identical(this, other) || other is InvitationPreview &&
      other.clinicId == clinicId &&
      other.clinicName == clinicName &&
      other.role == role &&
      other.expiresAt == expiresAt &&
      other.status == status;

    @override
    int get hashCode =>
        clinicId.hashCode +
        clinicName.hashCode +
        role.hashCode +
        expiresAt.hashCode +
        status.hashCode;

  factory InvitationPreview.fromJson(Map<String, dynamic> json) => _$InvitationPreviewFromJson(json);

  Map<String, dynamic> toJson() => _$InvitationPreviewToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum InvitationPreviewRoleEnum {
@JsonValue(r'practitioner')
practitioner(r'practitioner'),
@JsonValue(r'receptionist')
receptionist(r'receptionist');

const InvitationPreviewRoleEnum(this.value);

final String value;

@override
String toString() => value;
}


enum InvitationPreviewStatusEnum {
@JsonValue(r'pending')
pending(r'pending'),
@JsonValue(r'accepted')
accepted(r'accepted');

const InvitationPreviewStatusEnum(this.value);

final String value;

@override
String toString() => value;
}
